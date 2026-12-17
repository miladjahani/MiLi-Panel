import { connect } from 'cloudflare:sockets';
import { Env, ExecutionContext } from './types';
import { getUserByUuid, listUsers, pickProxyIp, recordTraffic } from './db';
import { sha224Hex } from './crypto';

const WS_READY_STATE_OPEN = 1;

function parseHostPort(raw: string): { hostname: string; port: number } {
  const s = raw.trim();
  if (s.startsWith('[')) {
    const end = s.indexOf(']');
    const hostname = s.slice(0, end + 1);
    const portPart = s.slice(end + 2);
    return { hostname, port: Number(portPart) || 443 };
  }
  const idx = s.lastIndexOf(':');
  if (idx > 0) {
    return { hostname: s.slice(0, idx), port: Number(s.slice(idx + 1)) || 443 };
  }
  return { hostname: s, port: 443 };
}

function bytesToUuid(bytes: Uint8Array): string {
  const hex: string[] = [];
  for (let i = 0; i < 16; i++) hex.push(bytes[i].toString(16).padStart(2, '0'));
  return `${hex.slice(0, 4).join('')}-${hex.slice(4, 6).join('')}-${hex.slice(6, 8).join('')}-${hex.slice(8, 10).join('')}-${hex.slice(10, 16).join('')}`;
}

function base64ToUint8Array(b64: string): Uint8Array | null {
  try {
    const normalized = b64.replace(/-/g, '+').replace(/_/g, '/');
    const bin = atob(normalized);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  } catch {
    return null;
  }
}

interface ParsedHeader {
  protocol: 'vless' | 'trojan';
  uuid: string;
  isUdp: boolean;
  address: string;
  port: number;
  payloadOffset: number;
  responsePrefix: Uint8Array | null;
}

function parseVlessHeader(buf: Uint8Array): ParsedHeader | null {
  if (buf.byteLength < 24) return null;
  const version = buf[0];
  const uuid = bytesToUuid(buf.subarray(1, 17));
  const optLen = buf[17];
  const cmdIdx = 18 + optLen;
  if (cmdIdx + 4 > buf.byteLength) return null;
  const cmd = buf[cmdIdx];
  if (cmd !== 1 && cmd !== 2) return null;
  const isUdp = cmd === 2;
  const port = (buf[cmdIdx + 1] << 8) | buf[cmdIdx + 2];
  const addrType = buf[cmdIdx + 3];
  let idx = cmdIdx + 4;
  let address = '';

  if (addrType === 1) {
    if (idx + 4 > buf.byteLength) return null;
    address = `${buf[idx]}.${buf[idx + 1]}.${buf[idx + 2]}.${buf[idx + 3]}`;
    idx += 4;
  } else if (addrType === 2) {
    const len = buf[idx++];
    if (idx + len > buf.byteLength) return null;
    address = new TextDecoder().decode(buf.subarray(idx, idx + len));
    idx += len;
  } else if (addrType === 3) {
    if (idx + 16 > buf.byteLength) return null;
    const parts: string[] = [];
    for (let i = 0; i < 16; i += 2) {
      parts.push(((buf[idx + i] << 8) | buf[idx + i + 1]).toString(16));
    }
    address = `[${parts.join(':')}]`;
    idx += 16;
  } else {
    return null;
  }

  return {
    protocol: 'vless',
    uuid,
    isUdp,
    address,
    port,
    payloadOffset: idx,
    responsePrefix: new Uint8Array([version, 0])
  };
}

async function parseTrojanHeader(buf: Uint8Array, env: Env): Promise<ParsedHeader | null> {
  if (buf.byteLength < 64) return null;
  if (buf[56] !== 0x0d || buf[57] !== 0x0a) return null;
  const hashStr = new TextDecoder().decode(buf.subarray(0, 56)).toLowerCase();
  const users = await listUsers(env);
  let matchedUuid: string | null = null;
  for (const u of users) {
    if (u.protocol === 'vless') continue;
    const h = await sha224Hex(u.uuid);
    if (h === hashStr) {
      matchedUuid = u.uuid;
      break;
    }
  }
  if (!matchedUuid) return null;

  const cmd = buf[58];
  const isUdp = cmd === 3;
  const atyp = buf[59];
  let idx = 60;
  let address = '';

  if (atyp === 1) {
    if (idx + 4 > buf.byteLength) return null;
    address = `${buf[idx]}.${buf[idx + 1]}.${buf[idx + 2]}.${buf[idx + 3]}`;
    idx += 4;
  } else if (atyp === 3) {
    const len = buf[idx++];
    if (idx + len > buf.byteLength) return null;
    address = new TextDecoder().decode(buf.subarray(idx, idx + len));
    idx += len;
  } else if (atyp === 4) {
    if (idx + 16 > buf.byteLength) return null;
    const parts: string[] = [];
    for (let i = 0; i < 16; i += 2) {
      parts.push(((buf[idx + i] << 8) | buf[idx + i + 1]).toString(16));
    }
    address = `[${parts.join(':')}]`;
    idx += 16;
  } else {
    return null;
  }

  if (idx + 4 > buf.byteLength) return null;
  const port = (buf[idx] << 8) | buf[idx + 1];
  idx += 4; // skip port (2) + CRLF (2)

  return {
    protocol: 'trojan',
    uuid: matchedUuid,
    isUdp,
    address,
    port,
    payloadOffset: idx,
    responsePrefix: null
  };
}

function safeCloseWebSocket(ws: WebSocket): void {
  try {
    if (ws.readyState === WS_READY_STATE_OPEN) ws.close(1000, 'closed');
  } catch {}
}

async function handleDnsOverHttps(
  payload: Uint8Array,
  ws: WebSocket,
  prefix: Uint8Array | null
): Promise<void> {
  try {
    // Strip 2-byte UDP length prefix for VLESS DNS packets
    const dnsQuery = payload.byteLength > 2 ? payload.subarray(2) : payload;
    const res = await fetch('https://1.1.1.1/dns-query', {
      method: 'POST',
      headers: { 'content-type': 'application/dns-message' },
      body: dnsQuery as unknown as BodyInit
    });
    const ans = new Uint8Array(await res.arrayBuffer());
    const lenBuf = new Uint8Array([(ans.byteLength >> 8) & 0xff, ans.byteLength & 0xff]);
    const totalLen = (prefix ? prefix.byteLength : 0) + 2 + ans.byteLength;
    const out = new Uint8Array(totalLen);
    let offset = 0;
    if (prefix) {
      out.set(prefix, offset);
      offset += prefix.byteLength;
    }
    out.set(lenBuf, offset);
    out.set(ans, offset + 2);
    if (ws.readyState === WS_READY_STATE_OPEN) ws.send(out);
  } catch {}
}

/**
 * Error-1101-Proof WebSocket Edge Relay Handler (VLESS + Trojan + Country ProxyIP Failover)
 */
export async function handleWebSocketUpgrade(
  request: Request,
  env: Env,
  ctx: ExecutionContext
): Promise<Response> {
  const pair = new WebSocketPair();
  const client = pair[0];
  const server = pair[1];
  server.accept();

  const url = new URL(request.url);
  const queryProxyIp = url.searchParams.get('proxyip') || url.searchParams.get('pyip') || '';
  const queryCc = (url.searchParams.get('cc') || '').trim().toUpperCase();
  const earlyDataHeader = request.headers.get('sec-websocket-protocol') || '';

  let remoteSocket: any = null;
  let remoteWriter: WritableStreamDefaultWriter<Uint8Array> | null = null;
  let activeUuid: string | null = null;
  let initialized = false;
  let closed = false;

  const closeAll = () => {
    if (closed) return;
    closed = true;
    try { remoteWriter?.releaseLock(); } catch {}
    try { remoteSocket?.close(); } catch {}
    safeCloseWebSocket(server);
  };

  const pumpRemoteToWs = async (socket: any, prefix: Uint8Array | null, fallbackProxyIp: string, initialPayload: Uint8Array) => {
    let receivedAny = false;
    let headerSent = false;
    try {
      const reader = socket.readable.getReader();
      while (!closed) {
        const { value, done } = await reader.read();
        if (done) break;
        if (value && value.byteLength > 0) {
          receivedAny = true;
          if (activeUuid) {
            ctx.waitUntil(recordTraffic(env, activeUuid, value.byteLength));
          }
          if (server.readyState !== WS_READY_STATE_OPEN) break;
          if (!headerSent && prefix) {
            const combined = new Uint8Array(prefix.byteLength + value.byteLength);
            combined.set(prefix, 0);
            combined.set(value, prefix.byteLength);
            server.send(combined);
            headerSent = true;
          } else {
            server.send(value);
          }
        }
      }
      try { reader.releaseLock(); } catch {}
    } catch {}

    // Automatic ProxyIP failover if direct connect returned no data (e.g. Cloudflare-to-Cloudflare restriction)
    if (!receivedAny && !closed && fallbackProxyIp) {
      try {
        const target = parseHostPort(fallbackProxyIp);
        const proxySock = connect({ hostname: target.hostname, port: target.port });
        remoteSocket = proxySock;
        remoteWriter = proxySock.writable.getWriter();
        if (initialPayload.byteLength > 0 && remoteWriter) {
          await remoteWriter.write(initialPayload);
        }
        await pumpRemoteToWs(proxySock, prefix, '', new Uint8Array(0));
        return;
      } catch {}
    }
    closeAll();
  };

  const processChunk = async (chunk: Uint8Array) => {
    if (closed || chunk.byteLength === 0) return;

    if (initialized) {
      if (remoteWriter) {
        try {
          await remoteWriter.write(chunk);
          if (activeUuid) ctx.waitUntil(recordTraffic(env, activeUuid, chunk.byteLength));
        } catch {
          closeAll();
        }
      }
      return;
    }

    // Parse initial handshake (try Trojan first if CRLF at 56..57, else VLESS)
    let parsed: ParsedHeader | null = null;
    if (chunk.byteLength >= 64 && chunk[56] === 0x0d && chunk[57] === 0x0a) {
      parsed = await parseTrojanHeader(chunk, env);
    }
    if (!parsed) {
      parsed = parseVlessHeader(chunk);
    }
    if (!parsed) {
      closeAll();
      return;
    }

    // Validate user quota, active flag, expiry
    const user = await getUserByUuid(env, parsed.uuid);
    if (!user || !user.is_active) {
      closeAll();
      return;
    }
    if (user.expiry_ts > 0 && Date.now() > user.expiry_ts) {
      closeAll();
      return;
    }
    if (user.limit_gb > 0 && user.used_bytes >= user.limit_gb * 1024 * 1024 * 1024) {
      closeAll();
      return;
    }

    activeUuid = user.uuid;
    initialized = true;
    const initialPayload = chunk.subarray(parsed.payloadOffset);

    if (parsed.isUdp && parsed.port === 53) {
      await handleDnsOverHttps(initialPayload, server, parsed.responsePrefix);
      closeAll();
      return;
    }

    // Resolve ProxyIP failover target from user preference or MiLi country pool
    const effectiveCountry = queryCc || (
      user.proxy_country.toUpperCase().startsWith('MULTI:')
        ? (user.proxy_country.slice(6).split(',')[0] || 'AUTO').trim().toUpperCase()
        : user.proxy_country
    );
    const fallbackProxyIp = queryProxyIp || (await pickProxyIp(env, effectiveCountry, queryCc ? '' : user.custom_proxy_ip));

    try {
      const sock = connect({ hostname: parsed.address, port: parsed.port });
      remoteSocket = sock;
      remoteWriter = sock.writable.getWriter();
      if (initialPayload.byteLength > 0 && remoteWriter) {
        await remoteWriter.write(initialPayload);
        ctx.waitUntil(recordTraffic(env, activeUuid, initialPayload.byteLength));
      }
      ctx.waitUntil(pumpRemoteToWs(sock, parsed.responsePrefix, fallbackProxyIp, initialPayload));
    } catch {
      // Immediate fallback to ProxyIP if direct connect threw synchronously
      try {
        const target = parseHostPort(fallbackProxyIp);
        const sock = connect({ hostname: target.hostname, port: target.port });
        remoteSocket = sock;
        remoteWriter = sock.writable.getWriter();
        if (initialPayload.byteLength > 0 && remoteWriter) {
          await remoteWriter.write(initialPayload);
        }
        ctx.waitUntil(pumpRemoteToWs(sock, parsed.responsePrefix, '', new Uint8Array(0)));
      } catch {
        closeAll();
      }
    }
  };

  server.addEventListener('message', (event: MessageEvent) => {
    try {
      const data = event.data;
      const bytes = data instanceof ArrayBuffer ? new Uint8Array(data) : new TextEncoder().encode(String(data));
      ctx.waitUntil(processChunk(bytes));
    } catch {
      closeAll();
    }
  });

  server.addEventListener('close', closeAll);
  server.addEventListener('error', closeAll);

  if (earlyDataHeader) {
    const earlyBytes = base64ToUint8Array(earlyDataHeader);
    if (earlyBytes && earlyBytes.byteLength > 0) {
      ctx.waitUntil(processChunk(earlyBytes));
    }
  }

  return new Response(null, { status: 101, webSocket: client } as ResponseInit & { webSocket: WebSocket });
}
