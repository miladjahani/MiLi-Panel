import { getVerifiedYouTubeAdFreeRelays, isAdDomain, isAdultDomain, isYouTubeDomain, resolveFilteredDoh, resolveSafeSearchHost } from './adblock';
import { connect } from 'cloudflare:sockets';
import { Env, ExecutionContext } from './types';
import { getAllSettings, getUserByUuid, listUsers, pickProxyFailoverChain, recordPanelRequest, recordTraffic } from './db';
import { sha224Hex } from './crypto';
import { resolveDnsPreset, resolveMeshToken, SANCTIONED_DOMAINS } from './ip-sources';
import { SsAeadDecoder, SsAeadEncoder, SsCipher } from './ss-aead';
import { dialViaProxyChain, parseProxyChainList, resolveSmartChainProxies } from './proxy-chain';
import { recordProxyFailureAndHeal } from './health-engine';
import { fetchLiveProxyChainByCountry } from './ip-sources';
import { parseExtraCfg } from './subscription';

const WS_READY_STATE_OPEN = 1;
const TRAFFIC_FLUSH_BYTES = 262144; // 256 KB batch threshold for high-throughput upload/download
const TRAFFIC_FLUSH_MS = 5000;

function ipv4ToNat64(ipv4: string, prefixRaw: string): string | null {
  const m = ipv4.trim().match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (!m) return null;
  const o = [Number(m[1]), Number(m[2]), Number(m[3]), Number(m[4])];
  if (o.some((n) => n < 0 || n > 255)) return null;
  const hi = ((o[0] << 8) | o[1]).toString(16);
  const lo = ((o[2] << 8) | o[3]).toString(16);
  let p = (prefixRaw || '2602:fc59:b0:64::').trim();
  if (!p.endsWith('::') && !p.endsWith(':')) p += ':';
  return `${p}${hi}:${lo}`;
}

async function resolveNat64Target(host: string, port: number, prefixRaw: string): Promise<string | null> {
  try {
    const direct = ipv4ToNat64(host, prefixRaw);
    if (direct) return `[${direct}]:${port}`;
    if (host.includes(':')) return null;
    const res = await fetch(`https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(host)}&type=A`, {
      headers: { Accept: 'application/dns-json' }
    });
    if (!res.ok) return null;
    const j = (await res.json()) as { Answer?: Array<{ type?: number; data?: string }> };
    const a = (j.Answer || []).find((x) => x.type === 1 && typeof x.data === 'string');
    if (!a?.data) return null;
    const v6 = ipv4ToNat64(a.data, prefixRaw);
    return v6 ? `[${v6}]:${port}` : null;
  } catch {
    return null;
  }
}

function parseHostPort(raw: string): { hostname: string; port: number } {
  const s = resolveMeshToken(raw).trim();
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

function isTlsClientHello(buf: Uint8Array): boolean {
  return buf.byteLength >= 5 && buf[0] === 0x16 && buf[1] === 0x03;
}

// Only domains genuinely hosted behind Cloudflare CDN should dial a CF Reverse ProxyIP first.
// Non-Cloudflare domains (google.com, youtube.com, github.com, etc.) MUST dial direct first,
// otherwise a CF Reverse ProxyIP returns TLS Alert 40 (ERR_SSL_VERSION_OR_CIPHER_MISMATCH).
const CF_PROXIED_HOSTS = [
  'openai.com', 'chatgpt.com', 'oaistatic.com', 'oaiusercontent.com',
  'anthropic.com', 'claude.ai', 'claude.com', 'api.anthropic.com', 'discord.com', 'discordapp.com',
  'perplexity.ai', 'cursor.sh', 'cursor.com', 'midjourney.com',
  'grok.com', 'x.ai', 'npmjs.org', 'gitlab.com', 'canva.com',
  'binance.com', 'coinbase.com', 'tradingview.com', 'speedtest.net',
  'cp.cloudflare.com', 'cloudflare.com'
];

function isCfProxiedHost(host: string): boolean {
  const h = (host || '').toLowerCase();
  if (!h || /^\d+\.\d+\.\d+\.\d+$/.test(h)) return false;
  for (const dom of CF_PROXIED_HOSTS) {
    if (h === dom || h.endsWith('.' + dom)) return true;
  }
  return false;
}

function isAiOrSanctionedHost(host: string): boolean {
  const h = (host || '').toLowerCase();
  if (!h || /^\d+\.\d+\.\d+\.\d+$/.test(h)) return false;
  for (const dom of SANCTIONED_DOMAINS) {
    if (h === dom || h.endsWith('.' + dom)) return true;
  }
  return false;
}

function isTlsFatalAlert(buf: Uint8Array): boolean {
  // TLS Record: ContentType=Alert(0x15), Version=0x03 0x01..0x04, Level=Fatal(0x02)
  return buf.byteLength >= 7 && buf[0] === 0x15 && buf[1] === 0x03 && buf[5] === 0x02;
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

const FREE_CPU_MAX_BYTES = 393216; // 384 KiB combined budget per connection
const FREE_CPU_MAX_CHUNKS = 96;

function createTrafficBatcher(env: Env, ctx: ExecutionContext) {
  let uuid: string | null = null;
  let pending = 0;
  let lastFlush = Date.now();
  let freeCpu = false;
  let totalBytes = 0;
  let totalChunks = 0;
  let onLimit: (() => void) | null = null;

  const flush = (force = false) => {
    if (!uuid || pending <= 0) return;
    const now = Date.now();
    if (!force && pending < TRAFFIC_FLUSH_BYTES && now - lastFlush < TRAFFIC_FLUSH_MS) return;
    const toWrite = pending;
    pending = 0;
    lastFlush = now;
    ctx?.waitUntil?.(recordTraffic(env, uuid, toWrite, force));
  };

  return {
    setUuid(u: string) {
      uuid = u;
    },
    enableFreeCpu(cb: () => void) {
      freeCpu = true;
      onLimit = cb;
    },
    add(bytes: number) {
      if (bytes <= 0) return;
      pending += bytes;
      totalBytes += bytes;
      totalChunks++;
      if (pending >= TRAFFIC_FLUSH_BYTES || Date.now() - lastFlush >= TRAFFIC_FLUSH_MS) {
        flush(true);
      }
      if (freeCpu && (totalBytes >= FREE_CPU_MAX_BYTES || totalChunks >= FREE_CPU_MAX_CHUNKS)) {
        flush(true);
        if (onLimit) onLimit();
      }
    },
    flushFinal() {
      flush(true);
    }
  };
}

interface ParsedHeader {
  protocol: 'vless' | 'trojan' | 'ss';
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
    if (idx + 1 > buf.byteLength) return null;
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
    if (u.protocol === 'vless' || u.protocol === 'xhttp' || u.protocol === 'ss') continue;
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
    if (idx + 1 > buf.byteLength) return null;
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
  idx += 4;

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

/**
 * Shadowsocks over TLS+WebSocket (v2ray-plugin, cipher=none) parser.
 * Authenticated via UUID in path (/ss/<uuid>) or query (?ss=<uuid> | ?id=<uuid>).
 * Frame starts directly with SOCKS5 address header: [ATYP][ADDR][PORT_HI][PORT_LO][PAYLOAD...]
 */
function parseShadowsocksHeader(buf: Uint8Array, ssUuid: string): ParsedHeader | null {
  if (!ssUuid || buf.byteLength < 7) return null;
  const atyp = buf[0];
  let idx = 1;
  let address = '';

  if (atyp === 1) {
    if (idx + 4 + 2 > buf.byteLength) return null;
    address = `${buf[idx]}.${buf[idx + 1]}.${buf[idx + 2]}.${buf[idx + 3]}`;
    idx += 4;
  } else if (atyp === 3) {
    if (idx + 1 > buf.byteLength) return null;
    const len = buf[idx++];
    if (len === 0 || idx + len + 2 > buf.byteLength) return null;
    address = new TextDecoder().decode(buf.subarray(idx, idx + len));
    idx += len;
  } else if (atyp === 4) {
    if (idx + 16 + 2 > buf.byteLength) return null;
    const parts: string[] = [];
    for (let i = 0; i < 16; i += 2) {
      parts.push(((buf[idx + i] << 8) | buf[idx + i + 1]).toString(16));
    }
    address = `[${parts.join(':')}]`;
    idx += 16;
  } else {
    return null;
  }

  const port = (buf[idx] << 8) | buf[idx + 1];
  if (port <= 0 || port > 65535) return null;
  idx += 2;

  return {
    protocol: 'ss',
    uuid: ssUuid,
    isUdp: false,
    address,
    port,
    payloadOffset: idx,
    responsePrefix: null
  };
}

function extractSsFromUrl(url: URL): { uuid: string; cc: string } {
  const q = (url.searchParams.get('ss') || url.searchParams.get('id') || '').trim();
  if (q && q.length >= 16) return { uuid: q, cc: '' };
  const m = url.pathname.match(/^\/ss\/([0-9a-fA-F-]{16,64})(?:\/([A-Za-z]{2}))?/);
  return m ? { uuid: m[1], cc: (m[2] || '').toUpperCase() } : { uuid: '', cc: '' };
}

function safeCloseWebSocket(ws: WebSocket): void {
  try {
    if (ws.readyState === WS_READY_STATE_OPEN) ws.close(1000, 'closed');
  } catch {}
}

async function resolveDohBytes(payload: Uint8Array, preferredDohUrl?: string): Promise<Uint8Array | null> {
  const dnsQuery = payload.byteLength > 2 ? payload.subarray(2) : payload;
  const resolvers = Array.from(new Set([
    preferredDohUrl && /^https:\/\//i.test(preferredDohUrl) ? preferredDohUrl : '',
    'https://cloudflare-dns.com/dns-query',
    'https://dns.google/dns-query'
  ].filter(Boolean)));

  for (const dohUrl of resolvers) {
    try {
      const res = await fetch(dohUrl, {
        method: 'POST',
        headers: { 'content-type': 'application/dns-message' },
        body: dnsQuery as unknown as BodyInit
      });
      if (!res.ok) continue;
      const ans = new Uint8Array(await res.arrayBuffer());
      if (ans.byteLength < 4) continue;
      return ans;
    } catch {}
  }
  return null;
}

async function handleDnsOverHttps(
  payload: Uint8Array,
  ws: WebSocket,
  prefix: Uint8Array | null,
  preferredDohUrl?: string
): Promise<void> {
  const ans = await resolveDohBytes(payload, preferredDohUrl);
  if (!ans) return;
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
}

/**
 * Error-1101-Proof High-Throughput WebSocket Edge Relay Handler
 * VLESS + Trojan + Shadowsocks (WS+TLS) + Batched Traffic Accounting + 4-Tier ProxyIP Failover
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
  const ssFromUrl = extractSsFromUrl(url);
  const queryCc = (url.searchParams.get('cc') || ssFromUrl.cc || '').trim().toUpperCase();
  const ssUuidFromUrl = ssFromUrl.uuid;
  const earlyDataHeader = request.headers.get('sec-websocket-protocol') || '';

  const traffic = createTrafficBatcher(env, ctx);
  let remoteSocket: any = null;
  let remoteWriter: WritableStreamDefaultWriter<Uint8Array> | null = null;
  let initialized = false;
  let closed = false;
  let ssDecoder: SsAeadDecoder | null = null;
  let ssEncoder: SsAeadEncoder | null = null;
  let ssInitBuf = new Uint8Array(0);
  let wsQueue: Promise<void> = Promise.resolve();

  const closeAll = () => {
    if (closed) return;
    closed = true;
    traffic.flushFinal();
    try { remoteWriter?.releaseLock(); } catch {}
    try { remoteSocket?.close(); } catch {}
    safeCloseWebSocket(server);
  };

  const pumpRemoteToWs = async (
    socket: any,
    prefix: Uint8Array | null,
    remainingProxies: string[],
    initialPayload: Uint8Array,
    chainFallback: ReturnType<typeof parseProxyChainList> = [],
    targetHost = '',
    targetPort = 443
  ): Promise<void> => {
    let receivedAny = false;
    let headerSent = false;
    try {
      const reader = socket.readable.getReader();
      while (!closed) {
        const { value, done } = await reader.read();
        if (done) break;
        if (value && value.byteLength > 0) {
          if (!receivedAny && remainingProxies.length > 0 && isTlsFatalAlert(value)) {
            break;
          }
          receivedAny = true;
          traffic.add(value.byteLength);
          if (server.readyState !== WS_READY_STATE_OPEN) break;
          if (ssEncoder) {
            const enc = await ssEncoder.encode(value);
            if (server.readyState !== WS_READY_STATE_OPEN) break;
            server.send(enc);
          } else if (!headerSent && prefix) {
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

    if (!receivedAny && !closed && remainingProxies.length > 0) {
      const [nextProxy, ...rest] = remainingProxies;
      if (nextProxy === '__CHAIN__' && chainFallback.length > 0 && targetHost) {
        try {
          try { remoteWriter?.releaseLock(); } catch {}
          try { remoteSocket?.close(); } catch {}
          const chainSock = await dialViaProxyChain(chainFallback, targetHost, targetPort);
          if (chainSock) {
            remoteSocket = chainSock;
            remoteWriter = chainSock.writable.getWriter();
            if (initialPayload.byteLength > 0 && remoteWriter) {
              await remoteWriter.write(initialPayload);
            }
            await pumpRemoteToWs(chainSock, prefix, rest, initialPayload, [], targetHost, targetPort);
            return;
          }
        } catch {}
        if (rest.length > 0 && !closed) {
          await pumpRemoteToWs(
            { readable: { getReader: () => ({ read: async () => ({ done: true, value: undefined }), releaseLock() {} }) } },
            prefix,
            rest,
            initialPayload,
            [],
            targetHost,
            targetPort
          );
          return;
        }
      } else if (nextProxy !== '__CHAIN__') {
        try {
          try { remoteWriter?.releaseLock(); } catch {}
          try { remoteSocket?.close(); } catch {}
          const target = parseHostPort(nextProxy);
          const proxySock = connect({ hostname: target.hostname, port: target.port });
          remoteSocket = proxySock;
          remoteWriter = proxySock.writable.getWriter();
          if (initialPayload.byteLength > 0 && remoteWriter) {
            await remoteWriter.write(initialPayload);
          }
          await pumpRemoteToWs(proxySock, prefix, rest, initialPayload, chainFallback, targetHost, targetPort);
          return;
        } catch {
          if (rest.length > 0 && !closed) {
            await pumpRemoteToWs(
              { readable: { getReader: () => ({ read: async () => ({ done: true, value: undefined }), releaseLock() {} }) } },
              prefix,
              rest,
              initialPayload,
              chainFallback,
              targetHost,
              targetPort
            );
            return;
          }
        }
      }
    }
    closeAll();
  };

  const processChunk = async (chunk: Uint8Array) => {
    if (closed || chunk.byteLength === 0) return;

    if (initialized) {
      if (remoteWriter) {
        try {
          const outChunk = ssDecoder ? await ssDecoder.push(chunk) : chunk;
          if (outChunk.byteLength > 0) {
            await remoteWriter.write(outChunk);
            traffic.add(outChunk.byteLength);
          }
        } catch {
          closeAll();
        }
      }
      return;
    }

    let parsed: ParsedHeader | null = null;
    let effectiveChunk = chunk;
    if (ssUuidFromUrl) {
      // Accumulate initial WS frames (clients often send 32-byte AEAD salt in frame #1 and header+payload in frame #2)
      const mergedSs = new Uint8Array(ssInitBuf.byteLength + chunk.byteLength);
      mergedSs.set(ssInitBuf, 0);
      mergedSs.set(chunk, ssInitBuf.byteLength);
      ssInitBuf = mergedSs;

      let needMoreData = false;
      for (const cipher of ['aes-256-gcm', 'aes-128-gcm'] as SsCipher[]) {
        const minFirstChunk = (cipher === 'aes-256-gcm' ? 32 : 16) + 2 + 16 + 7 + 16;
        if (ssInitBuf.byteLength < minFirstChunk) {
          needMoreData = true;
          continue;
        }
        try {
          const dec = new SsAeadDecoder(ssUuidFromUrl, cipher);
          const plain = await dec.push(ssInitBuf);
          if (plain.byteLength === 0) {
            needMoreData = true;
            continue;
          }
          const aeadParsed = parseShadowsocksHeader(plain, ssUuidFromUrl);
          if (aeadParsed) {
            parsed = aeadParsed;
            effectiveChunk = plain;
            ssDecoder = dec;
            ssEncoder = new SsAeadEncoder(ssUuidFromUrl, cipher);
            ssInitBuf = new Uint8Array(0);
            break;
          }
        } catch {}
      }
      if (!parsed && needMoreData && ssInitBuf.byteLength < 512) {
        return; // Wait for next WebSocket frame instead of closing prematurely!
      }
      if (!parsed) {
        parsed = parseShadowsocksHeader(ssInitBuf, ssUuidFromUrl);
        if (parsed) {
          effectiveChunk = ssInitBuf;
          ssInitBuf = new Uint8Array(0);
        }
      }
    }
    if (!parsed && chunk.byteLength >= 64 && chunk[56] === 0x0d && chunk[57] === 0x0a) {
      parsed = await parseTrojanHeader(chunk, env);
    }
    if (!parsed) {
      parsed = parseVlessHeader(chunk);
    }
    if (!parsed) {
      closeAll();
      return;
    }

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

    traffic.setUuid(user.uuid);
    ctx?.waitUntil?.(recordPanelRequest(env, 1, 0, false));
    initialized = true;
    const initialPayload = effectiveChunk.subarray(parsed.payloadOffset);
    const extra = parseExtraCfg(user.extra_cfg);
    if (extra.free_cpu === true) traffic.enableFreeCpu(closeAll);

    if (parsed.isUdp && parsed.port === 53) {
      const dnsPreset = resolveDnsPreset(extra.dns_preset, extra.custom_dns);
      const baseWorkerDoh = dnsPreset.kind === 'global' || dnsPreset.kind === 'custom' ? dnsPreset.doh : 'https://cloudflare-dns.com/dns-query';
      const workerDoh = resolveFilteredDoh(extra.adblock_enabled === true, extra.block_porn === true, baseWorkerDoh);
      await handleDnsOverHttps(initialPayload, server, parsed.responsePrefix, workerDoh);
      closeAll();
      return;
    }

    if (extra.adblock_enabled === true && isAdDomain(parsed.address)) {
      closeAll();
      return;
    }
    if (extra.block_porn === true) {
      if (isAdultDomain(parsed.address)) {
        closeAll();
        return;
      }
      parsed.address = resolveSafeSearchHost(parsed.address);
    }

    const panelSettings = await getAllSettings(env);
    const panelWkRegion = (panelSettings?.worker_egress_region || 'AUTO').trim().toUpperCase();
    const userCcNorm = user.proxy_country.toUpperCase().startsWith('MULTI:')
      ? (user.proxy_country.slice(6).split(',')[0] || 'DE').trim().toUpperCase()
      : (user.proxy_country || 'AUTO').trim().toUpperCase();
    const effectiveCountry =
      queryCc ||
      (userCcNorm !== 'AUTO' ? userCcNorm : (panelWkRegion !== 'AUTO' ? panelWkRegion : 'AUTO'));
    const stickyEnabled = extra.sticky_ip === true || url.searchParams.get('st') === '1';
    const stickyKey = stickyEnabled ? `${user.uuid}:${effectiveCountry}` : '';
    const baseChain = await pickProxyFailoverChain(env, effectiveCountry, user.custom_proxy_ip, 5, stickyKey);
    const baseFailover = queryProxyIp
      ? [resolveMeshToken(queryProxyIp), ...baseChain.filter((x) => x !== resolveMeshToken(queryProxyIp))].slice(0, 5)
      : [...baseChain];
    // Per-user MiLi NAT64 fallback (OFF by default) — strictly bypassed for AI/sanctioned domains to protect Gemini/ChatGPT/Claude
    if (extra.nat64_enabled === true && !isAiOrSanctionedHost(parsed.address)) {
      const natEp = await resolveNat64Target(parsed.address, parsed.port, panelSettings?.nat64_prefix || '2602:fc59:b0:64::');
      if (natEp && !baseFailover.includes(natEp)) baseFailover.push(natEp);
    }
    const failoverChain = baseFailover;

    // YouTube Ad-Free Split Exit (AL / MD SOCKS5 & HTTP with 2.2s cap + instant fallback to main exit)
    if (extra.adblock_enabled === true && extra.yt_adfree_exit !== false && isYouTubeDomain(parsed.address)) {
      try {
        const customYt = extra.yt_proxy ? parseProxyChainList(extra.yt_proxy) : [];
        const ytRelays = customYt.length > 0 ? customYt : await getVerifiedYouTubeAdFreeRelays(5);
        if (ytRelays.length > 0) {
          const ytSock = await Promise.race([
            dialViaProxyChain(ytRelays.slice(0, 3), parsed.address, parsed.port),
            new Promise<null>((resolve) => setTimeout(() => resolve(null), 2200))
          ]);
          if (ytSock) {
            remoteSocket = ytSock;
            remoteWriter = ytSock.writable.getWriter();
            if (initialPayload.byteLength > 0 && remoteWriter) {
              await remoteWriter.write(initialPayload);
              traffic.add(initialPayload.byteLength);
            }
            ctx?.waitUntil?.(pumpRemoteToWs(ytSock, parsed.responsePrefix, failoverChain, initialPayload));
            return;
          }
        }
      } catch {}
    }

    const chainProxies = await resolveSmartChainProxies(extra.proxy_chain, fetchLiveProxyChainByCountry);
    const chainMode = extra.proxy_chain_mode || (chainProxies.length > 0 ? 'fallback' : 'off');
    const useChainFirst =
      chainProxies.length > 0 &&
      (chainMode === 'global' || (chainMode === 'ai' && isAiOrSanctionedHost(parsed.address)));

    const autoHealEnabled = panelSettings?.auto_heal_proxy !== '0' && extra.auto_heal_proxy !== false;
    if (useChainFirst) {
      const chainSock = await dialViaProxyChain(chainProxies, parsed.address, parsed.port);
      if (chainSock) {
        remoteSocket = chainSock;
        remoteWriter = chainSock.writable.getWriter();
        if (initialPayload.byteLength > 0 && remoteWriter) {
          await remoteWriter.write(initialPayload);
          traffic.add(initialPayload.byteLength);
        }
        ctx?.waitUntil?.(pumpRemoteToWs(chainSock, parsed.responsePrefix, chainMode === 'global' ? [] : failoverChain, initialPayload));
        return;
      }
      if (autoHealEnabled && chainProxies[0]) {
        const failedChainUrl = `${chainProxies[0].kind}://${chainProxies[0].hostname}:${chainProxies[0].port}`;
        void recordProxyFailureAndHeal(env, ctx, user, failedChainUrl, 'chain', effectiveCountry, true);
      }
    }

    const antiSanctionEnabled = extra.anti_sanction !== false;
    const isCfTarget = isCfProxiedHost(parsed.address);
    const hasChainFallback = chainProxies.length > 0 && chainMode !== 'off' && !useChainFirst;
    // Clean/Ready IPs are strictly Entry/Ping; actual exit ALWAYS routes via ProxyIP / SOCKS5 / HTTP first!
    const activeProxyChain = isCfTarget ? failoverChain : failoverChain.slice(0, 2);
    const preferProxyFirst = antiSanctionEnabled && activeProxyChain.length > 0;

    const tryDial = async (hostname: string, port: number, restProxies: string[]) => {
      const sock = connect({ hostname, port });
      remoteSocket = sock;
      remoteWriter = sock.writable.getWriter();
      if (initialPayload.byteLength > 0 && remoteWriter) {
        await remoteWriter.write(initialPayload);
        traffic.add(initialPayload.byteLength);
      }
      ctx?.waitUntil?.(
        pumpRemoteToWs(
          sock,
          parsed!.responsePrefix,
          restProxies,
          initialPayload,
          hasChainFallback ? chainProxies : [],
          parsed!.address,
          parsed!.port
        )
      );
    };

    if (preferProxyFirst) {
      const [firstProxy, ...rest] = activeProxyChain;
      const tailChain = hasChainFallback
        ? [...rest, '__CHAIN__', `${parsed.address}:${parsed.port}`]
        : [...rest, `${parsed.address}:${parsed.port}`];
      try {
        const target = parseHostPort(firstProxy);
        await tryDial(target.hostname, target.port, tailChain);
        return;
      } catch {}
    }

    if (hasChainFallback) {
      const chainSock = await dialViaProxyChain(chainProxies, parsed.address, parsed.port);
      if (chainSock) {
        remoteSocket = chainSock;
        remoteWriter = chainSock.writable.getWriter();
        if (initialPayload.byteLength > 0 && remoteWriter) {
          await remoteWriter.write(initialPayload);
          traffic.add(initialPayload.byteLength);
        }
        ctx?.waitUntil?.(
          pumpRemoteToWs(chainSock, parsed.responsePrefix, [`${parsed.address}:${parsed.port}`], initialPayload, [], parsed.address, parsed.port)
        );
        return;
      }
    }

    try {
      await tryDial(parsed.address, parsed.port, failoverChain);
    } catch {
      if (chainProxies.length > 0 && chainMode !== 'off') {
        const chainSock = await dialViaProxyChain(chainProxies, parsed.address, parsed.port);
        if (chainSock) {
          remoteSocket = chainSock;
          remoteWriter = chainSock.writable.getWriter();
          if (initialPayload.byteLength > 0 && remoteWriter) {
            await remoteWriter.write(initialPayload);
            traffic.add(initialPayload.byteLength);
          }
          ctx?.waitUntil?.(pumpRemoteToWs(chainSock, parsed.responsePrefix, [], initialPayload));
          return;
        }
      }
      for (let i = 0; i < failoverChain.length; i++) {
        try {
          const target = parseHostPort(failoverChain[i]);
          await tryDial(target.hostname, target.port, failoverChain.slice(i + 1));
          return;
        } catch {
          if (autoHealEnabled && user.custom_proxy_ip && user.custom_proxy_ip.includes(failoverChain[i])) {
            void recordProxyFailureAndHeal(env, ctx, user, failoverChain[i], 'custom', effectiveCountry, true);
          }
        }
      }
      closeAll();
    }
  };

  server.addEventListener('message', (event: MessageEvent) => {
    try {
      const data = event.data;
      const bytes = data instanceof ArrayBuffer ? new Uint8Array(data) : new TextEncoder().encode(String(data));
      wsQueue = wsQueue.then(() => processChunk(bytes)).catch(() => closeAll());
      ctx?.waitUntil?.(wsQueue);
    } catch {
      closeAll();
    }
  });

  server.addEventListener('close', closeAll);
  server.addEventListener('error', closeAll);

  if (earlyDataHeader) {
    const earlyBytes = base64ToUint8Array(earlyDataHeader);
    if (earlyBytes && earlyBytes.byteLength > 0) {
      wsQueue = wsQueue.then(() => processChunk(earlyBytes)).catch(() => closeAll());
      ctx?.waitUntil?.(wsQueue);
    }
  }

  return new Response(null, { status: 101, webSocket: client } as ResponseInit & { webSocket: WebSocket });
}

/**
 * Native VLESS XHTTP (stream-one) Handler over HTTP/2 Streaming POST
 * Works on Cloudflare Workers & Pages WITHOUT Durable Objects.
 * Full-duplex streaming with batched traffic accounting + 4-tier ProxyIP failover.
 */
export async function handleXhttpRequest(
  request: Request,
  env: Env,
  ctx: ExecutionContext
): Promise<Response> {
  if (!request.body) {
    return new Response('Bad Request', { status: 400 });
  }

  const url = new URL(request.url);
  const queryProxyIp = url.searchParams.get('proxyip') || url.searchParams.get('pyip') || '';
  const pathCcMatch = url.pathname.match(/\/([A-Za-z]{2})\/?$/);
  const queryCc = (url.searchParams.get('cc') || (pathCcMatch ? pathCcMatch[1] : '') || '').trim().toUpperCase();

  const bodyReader = request.body.getReader();
  const traffic = createTrafficBatcher(env, ctx);

  // CFnew-style non-blocking ReadableStream over HTTP/2 POST (stream-one) with X-Accel-Buffering: no
  const readable = new ReadableStream<Uint8Array>({
    start(controller) {
      ctx?.waitUntil?.(
        (async () => {
          let remoteSocket: any = null;
          let remoteWriter: any = null;
          let closed = false;

          const closeAll = () => {
            if (closed) return;
            closed = true;
            traffic.flushFinal();
            try { bodyReader.releaseLock(); } catch {}
            try { remoteWriter?.releaseLock(); } catch {}
            try { remoteSocket?.close(); } catch {}
            try { controller.close(); } catch {}
          };

          try {
            // 1. Read VLESS header from HTTP/2 streaming request body
            let headBuf = new Uint8Array(0);
            let parsed: ParsedHeader | null = null;
            while (headBuf.byteLength < 1024) {
              const { value, done } = await bodyReader.read();
              if (value && value.byteLength > 0) {
                const merged = new Uint8Array(headBuf.byteLength + value.byteLength);
                merged.set(headBuf, 0);
                merged.set(value, headBuf.byteLength);
                headBuf = merged;
                parsed = parseVlessHeader(headBuf);
                if (parsed) break;
              }
              if (done) break;
            }

            if (!parsed) {
              closeAll();
              return;
            }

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

            traffic.setUuid(user.uuid);
            ctx?.waitUntil?.(recordPanelRequest(env, 1, 0, false));
            const initialPayload = headBuf.subarray(parsed.payloadOffset);
            const extra = parseExtraCfg(user.extra_cfg);
            if (extra.free_cpu === true) traffic.enableFreeCpu(closeAll);
            const responsePrefix = parsed.responsePrefix || new Uint8Array([0, 0]);

            // 2. UDP:53 DoH over XHTTP
            if (parsed.isUdp && parsed.port === 53) {
              const dnsPreset = resolveDnsPreset(extra.dns_preset, extra.custom_dns);
              const baseWorkerDoh = dnsPreset.kind === 'global' || dnsPreset.kind === 'custom' ? dnsPreset.doh : 'https://cloudflare-dns.com/dns-query';
              const workerDoh = resolveFilteredDoh(extra.adblock_enabled === true, extra.block_porn === true, baseWorkerDoh);
              const ans = await resolveDohBytes(initialPayload, workerDoh);
              if (ans) {
                const out = new Uint8Array(responsePrefix.byteLength + 2 + ans.byteLength);
                out.set(responsePrefix, 0);
                out[responsePrefix.byteLength] = (ans.byteLength >> 8) & 0xff;
                out[responsePrefix.byteLength + 1] = ans.byteLength & 0xff;
                out.set(ans, responsePrefix.byteLength + 2);
                controller.enqueue(out);
                traffic.add(initialPayload.byteLength + out.byteLength);
              }
              closeAll();
              return;
            }

            if (extra.adblock_enabled === true && isAdDomain(parsed.address)) {
              closeAll();
              return;
            }
            if (extra.block_porn === true) {
              if (isAdultDomain(parsed.address)) {
                closeAll();
                return;
              }
              parsed.address = resolveSafeSearchHost(parsed.address);
            }

            // 2.5 YouTube Ad-Free Split Exit (AL / MD SOCKS5 & HTTP with 2.2s cap + instant fallback)
            let ytPreconnectedSock: any = null;
            if (extra.adblock_enabled === true && extra.yt_adfree_exit !== false && isYouTubeDomain(parsed.address)) {
              try {
                const customYt = extra.yt_proxy ? parseProxyChainList(extra.yt_proxy) : [];
                const ytRelays = customYt.length > 0 ? customYt : await getVerifiedYouTubeAdFreeRelays(5);
                if (ytRelays.length > 0) {
                  ytPreconnectedSock = await Promise.race([
                    dialViaProxyChain(ytRelays.slice(0, 3), parsed.address, parsed.port),
                    new Promise<null>((resolve) => setTimeout(() => resolve(null), 2200))
                  ]);
                }
              } catch {}
            }

            // 3. Residential Proxy Chain (SOCKS5 / HTTP / HTTPS) + 4-Tier ProxyIP Failover
            const chainProxies = await resolveSmartChainProxies(extra.proxy_chain, fetchLiveProxyChainByCountry);
            const chainMode = extra.proxy_chain_mode || (chainProxies.length > 0 ? 'fallback' : 'off');
            const useChainFirst =
              chainProxies.length > 0 &&
              (chainMode === 'global' || (chainMode === 'ai' && isAiOrSanctionedHost(parsed.address)));

            const startUplink = () => {
              ctx?.waitUntil?.(
                (async () => {
                  try {
                    while (!closed) {
                      const { value, done } = await bodyReader.read();
                      if (done) break;
                      if (value && value.byteLength > 0 && remoteWriter) {
                        await remoteWriter.write(value);
                        traffic.add(value.byteLength);
                      }
                    }
                  } catch {}
                })()
              );
            };

            let uplinkStarted = false;
            const pumpSocket = async (sock: any, allowTlsAlertRetry: boolean): Promise<boolean> => {
              remoteSocket = sock;
              remoteWriter = sock.writable.getWriter();
              if (initialPayload.byteLength > 0) {
                await remoteWriter.write(initialPayload);
                traffic.add(initialPayload.byteLength);
              }
              if (!uplinkStarted) {
                uplinkStarted = true;
                startUplink();
              }
              let receivedAny = false;
              let headerSent = false;
              const reader = sock.readable.getReader();
              while (!closed) {
                const { value, done } = await reader.read();
                if (done) break;
                if (value && value.byteLength > 0) {
                  if (!receivedAny && allowTlsAlertRetry && isTlsFatalAlert(value)) {
                    break;
                  }
                  receivedAny = true;
                  traffic.add(value.byteLength);
                  if (!headerSent) {
                    const combined = new Uint8Array(responsePrefix.byteLength + value.byteLength);
                    combined.set(responsePrefix, 0);
                    combined.set(value, responsePrefix.byteLength);
                    controller.enqueue(combined);
                    headerSent = true;
                  } else {
                    controller.enqueue(value);
                  }
                }
              }
              try { reader.releaseLock(); } catch {}
              return receivedAny;
            };

            if (ytPreconnectedSock) {
              try {
                if (await pumpSocket(ytPreconnectedSock, false)) return;
              } catch {}
            }

            if (useChainFirst) {
              const chainSock = await dialViaProxyChain(chainProxies, parsed.address, parsed.port);
              if (chainSock) {
                const ok = await pumpSocket(chainSock, false);
                if (ok || chainMode === 'global') {
                  closeAll();
                  return;
                }
                try { remoteWriter?.releaseLock(); } catch {}
                try { remoteSocket?.close(); } catch {}
              }
            }

            const panelSettings = await getAllSettings(env);
            const panelWkRegion = (panelSettings?.worker_egress_region || 'AUTO').trim().toUpperCase();
            const userCcNorm = user.proxy_country.toUpperCase().startsWith('MULTI:')
              ? (user.proxy_country.slice(6).split(',')[0] || 'DE').trim().toUpperCase()
              : (user.proxy_country || 'AUTO').trim().toUpperCase();
            const effectiveCountry =
              queryCc ||
              (userCcNorm !== 'AUTO' ? userCcNorm : (panelWkRegion !== 'AUTO' ? panelWkRegion : 'AUTO'));
            const stickyEnabled = extra.sticky_ip === true || url.searchParams.get('st') === '1';
            const stickyKey = stickyEnabled ? `${user.uuid}:${effectiveCountry}` : '';
            const baseChain = await pickProxyFailoverChain(env, effectiveCountry, user.custom_proxy_ip, 5, stickyKey);
            const baseFailover = queryProxyIp
              ? [resolveMeshToken(queryProxyIp), ...baseChain.filter((x) => x !== resolveMeshToken(queryProxyIp))].slice(0, 5)
              : [...baseChain];
            if (extra.nat64_enabled === true && !isAiOrSanctionedHost(parsed.address)) {
              const natEp = await resolveNat64Target(parsed.address, parsed.port, panelSettings?.nat64_prefix || '2602:fc59:b0:64::');
              if (natEp && !baseFailover.includes(natEp)) baseFailover.push(natEp);
            }
            const failoverChain = baseFailover;

            const antiSanctionEnabled = extra.anti_sanction !== false;
            const isCfTarget = isCfProxiedHost(parsed.address);
            const hasChainFallback = chainProxies.length > 0 && chainMode !== 'off' && !useChainFirst;
            const activeProxyChain = isCfTarget ? failoverChain : failoverChain.slice(0, 2);
            const preferProxyFirst = antiSanctionEnabled && activeProxyChain.length > 0;

            let succeeded = false;
            if (preferProxyFirst) {
              for (let i = 0; i < activeProxyChain.length && !closed; i++) {
                const tgt = parseHostPort(activeProxyChain[i]);
                try {
                  const sock = connect({ hostname: tgt.hostname, port: tgt.port });
                  if (await pumpSocket(sock, true)) {
                    succeeded = true;
                    break;
                  }
                } catch {}
                try { remoteWriter?.releaseLock(); } catch {}
                try { remoteSocket?.close(); } catch {}
              }
            }

            // Try SOCKS5 / HTTP Proxy Chain BEFORE falling back to Direct Worker IP
            if (!succeeded && !closed && hasChainFallback) {
              const chainSock = await dialViaProxyChain(chainProxies, parsed.address, parsed.port);
              if (chainSock) {
                if (await pumpSocket(chainSock, true)) {
                  succeeded = true;
                } else {
                  try { remoteWriter?.releaseLock(); } catch {}
                  try { remoteSocket?.close(); } catch {}
                }
              }
            }

            // Last-resort Direct connect (so connections never deadlock if all proxies fail)
            if (!succeeded && !closed) {
              try {
                const sock = connect({ hostname: parsed.address, port: parsed.port });
                await pumpSocket(sock, false);
              } catch {}
            }
          } catch {}
          closeAll();
        })()
      );
    }
  });

  return new Response(readable, {
    status: 200,
    headers: {
      'Content-Type': 'application/grpc',
      'Cache-Control': 'no-store',
      'X-Accel-Buffering': 'no'
    }
  });
}
