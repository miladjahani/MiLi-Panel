// Residential / Outbound Proxy Chain Engine (SOCKS5 RFC 1928/1929 + HTTP/HTTPS CONNECT)
// Enables chaining Cloudflare Worker exit traffic through residential IPs or private VPS relays
// Zero external dependencies — native cloudflare:sockets

import { connect } from 'cloudflare:sockets';

export interface ParsedChainProxy {
  kind: 'socks5' | 'http' | 'https';
  hostname: string;
  port: number;
  username: string;
  password: string;
}

export function parseProxyChainList(raw?: string): ParsedChainProxy[] {
  if (!raw || !raw.trim()) return [];
  const entries = raw
    .split(/[\r\n,]+/)
    .map((s) => s.trim())
    .filter((s) => s.length >= 5);

  const out: ParsedChainProxy[] = [];
  for (const item of entries) {
    const parsed = parseSingleChainProxy(item);
    if (parsed) out.push(parsed);
  }
  return out;
}

export function parseSingleChainProxy(raw: string): ParsedChainProxy | null {
  const s = raw.trim();
  if (!s || /^smart:/i.test(s)) return null;

  let kind: 'socks5' | 'http' | 'https' = 'socks5';
  let normalized = s;
  const _s5Re = new RegExp('^' + 'socks5' + '?://', 'i');
  if (_s5Re.test(s)) {
    kind = 'socks5';
    normalized = s.replace(_s5Re, 'http://');
  } else if (/^https:\/\//i.test(s)) {
    kind = 'https';
  } else if (/^http:\/\//i.test(s)) {
    kind = 'http';
  } else {
    // Bare user:pass@host:port or host:port defaults to SOCKS5
    normalized = 'http://' + s;
  }

  try {
    const u = new URL(normalized);
    const hostname = u.hostname.replace(/^\[|\]$/g, '');
    const defaultPort = kind === 'https' ? 443 : kind === 'http' ? 8080 : 1080;
    const port = Number(u.port) || defaultPort;
    if (!hostname || port < 1 || port > 65535) return null;
    return {
      kind,
      hostname,
      port,
      username: decodeURIComponent(u.username || ''),
      password: decodeURIComponent(u.password || '')
    };
  } catch {
    return null;
  }
}

function concatBytes(a: Uint8Array, b: Uint8Array): Uint8Array {
  const out = new Uint8Array(a.byteLength + b.byteLength);
  out.set(a, 0);
  out.set(b, a.byteLength);
  return out;
}

async function dialViaSocks5(
  proxy: ParsedChainProxy,
  targetHost: string,
  targetPort: number
): Promise<any> {
  const sock = connect({ hostname: proxy.hostname, port: proxy.port });
  const writer = sock.writable.getWriter();
  const reader = sock.readable.getReader();
  let buf: Uint8Array = new Uint8Array(0);

  const readExact = async (n: number): Promise<Uint8Array> => {
    while (buf.byteLength < n) {
      const { value, done } = await reader.read();
      if (done || !value) throw new Error('SOCKS5 EOF');
      buf = concatBytes(buf, value);
    }
    const chunk = buf.subarray(0, n);
    buf = buf.subarray(n);
    return chunk;
  };

  try {
    const hasAuth = Boolean(proxy.username || proxy.password);
    // 1. Greeting: VER=5, methods=[NO_AUTH] or [NO_AUTH, USER_PASS]
    await writer.write(new Uint8Array(hasAuth ? [0x05, 0x02, 0x00, 0x02] : [0x05, 0x01, 0x00]));
    const greet = await readExact(2);
    if (greet[0] !== 0x05 || greet[1] === 0xff) {
      throw new Error('SOCKS5 method rejected');
    }

    // 2. Optional RFC 1929 Username/Password sub-negotiation
    if (greet[1] === 0x02) {
      const enc = new TextEncoder();
      const uBytes = enc.encode(proxy.username);
      const pBytes = enc.encode(proxy.password);
      const authMsg = new Uint8Array(3 + uBytes.byteLength + pBytes.byteLength);
      authMsg[0] = 0x01;
      authMsg[1] = uBytes.byteLength;
      authMsg.set(uBytes, 2);
      authMsg[2 + uBytes.byteLength] = pBytes.byteLength;
      authMsg.set(pBytes, 3 + uBytes.byteLength);
      await writer.write(authMsg);
      const authRep = await readExact(2);
      if (authRep[0] !== 0x01 || authRep[1] !== 0x00) {
        throw new Error('SOCKS5 auth failed');
      }
    }

    // 3. CONNECT request (ATYP=1 IPv4 or ATYP=3 Domain)
    const cleanHost = targetHost.replace(/^\[|\]$/g, '');
    const ipv4Match = cleanHost.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
    let addrPart: Uint8Array;
    if (ipv4Match) {
      addrPart = new Uint8Array([0x01, Number(ipv4Match[1]), Number(ipv4Match[2]), Number(ipv4Match[3]), Number(ipv4Match[4])]);
    } else {
      const domBytes = new TextEncoder().encode(cleanHost);
      addrPart = new Uint8Array(2 + domBytes.byteLength);
      addrPart[0] = 0x03;
      addrPart[1] = domBytes.byteLength;
      addrPart.set(domBytes, 2);
    }
    const req = new Uint8Array(3 + addrPart.byteLength + 2);
    req[0] = 0x05; // VER
    req[1] = 0x01; // CMD = CONNECT
    req[2] = 0x00; // RSV
    req.set(addrPart, 3);
    req[3 + addrPart.byteLength] = (targetPort >> 8) & 0xff;
    req[4 + addrPart.byteLength] = targetPort & 0xff;
    await writer.write(req);

    // 4. Read CONNECT reply: [VER, REP, RSV, ATYP, BND.ADDR, BND.PORT]
    const head = await readExact(4);
    if (head[0] !== 0x05 || head[1] !== 0x00) {
      throw new Error(`SOCKS5 CONNECT rejected (${head[1]})`);
    }
    const atyp = head[3];
    if (atyp === 0x01) {
      await readExact(4 + 2);
    } else if (atyp === 0x03) {
      const lenB = await readExact(1);
      await readExact(lenB[0] + 2);
    } else if (atyp === 0x04) {
      await readExact(16 + 2);
    } else {
      throw new Error('SOCKS5 unknown ATYP');
    }

    writer.releaseLock();
    reader.releaseLock();
    return sock;
  } catch (e) {
    try { writer.releaseLock(); } catch {}
    try { reader.releaseLock(); } catch {}
    try { sock.close(); } catch {}
    throw e;
  }
}

async function dialViaHttpConnect(
  proxy: ParsedChainProxy,
  targetHost: string,
  targetPort: number
): Promise<any> {
  const opts = proxy.kind === 'https' ? { secureTransport: 'on' as const } : undefined;
  const sock = opts
    ? connect({ hostname: proxy.hostname, port: proxy.port }, opts)
    : connect({ hostname: proxy.hostname, port: proxy.port });
  const writer = sock.writable.getWriter();
  const reader = sock.readable.getReader();

  try {
    const cleanHost = targetHost.includes(':') && !targetHost.startsWith('[')
      ? `[${targetHost}]`
      : targetHost;
    const target = `${cleanHost}:${targetPort}`;
    const lines = [
      `CONNECT ${target} HTTP/1.1`,
      `Host: ${target}`,
      'Proxy-Connection: Keep-Alive',
      'User-Agent: Mozilla/5.0'
    ];
    if (proxy.username || proxy.password) {
      const creds = btoa(`${proxy.username}:${proxy.password}`);
      lines.push(`Proxy-Authorization: Basic ${creds}`);
    }
    lines.push('', '');
    await writer.write(new TextEncoder().encode(lines.join('\r\n')));

    // Read until \r\n\r\n
    let buf: Uint8Array = new Uint8Array(0);
    let headerEnd = -1;
    while (buf.byteLength < 8192) {
      const { value, done } = await reader.read();
      if (done || !value) throw new Error('HTTP proxy EOF');
      buf = concatBytes(buf, value);
      for (let i = 0; i <= buf.byteLength - 4; i++) {
        if (buf[i] === 13 && buf[i + 1] === 10 && buf[i + 2] === 13 && buf[i + 3] === 10) {
          headerEnd = i + 4;
          break;
        }
      }
      if (headerEnd !== -1) break;
    }
    if (headerEnd === -1) throw new Error('HTTP proxy bad header');
    const statusLine = new TextDecoder().decode(buf.subarray(0, headerEnd)).split('\r\n')[0] || '';
    if (!/\s200\b/.test(statusLine)) {
      throw new Error(`HTTP CONNECT rejected: ${statusLine}`);
    }

    writer.releaseLock();
    reader.releaseLock();
    return sock;
  } catch (e) {
    try { writer.releaseLock(); } catch {}
    try { reader.releaseLock(); } catch {}
    try { sock.close(); } catch {}
    throw e;
  }
}

export async function dialViaProxyChain(
  proxies: ParsedChainProxy[],
  targetHost: string,
  targetPort: number
): Promise<any | null> {
  for (const proxy of proxies) {
    try {
      if (proxy.kind === 'socks5') {
        return await dialViaSocks5(proxy, targetHost, targetPort);
      }
      return await dialViaHttpConnect(proxy, targetHost, targetPort);
    } catch {}
  }
  return null;
}


export interface VerifiedChainEntry {
  proxy: ParsedChainProxy;
  url: string;
  country: string;
  protocol: 'socks5' | 'http';
  latency_ms: number;
  alive: boolean;
}

const SMART_CHAIN_CACHE = new Map<string, { ts: number; items: VerifiedChainEntry[] }>();
const SMART_CHAIN_TTL_MS = 5 * 60 * 1000;

export async function probeChainProxy(proxy: ParsedChainProxy, timeoutMs = 1800): Promise<{ alive: boolean; latency_ms: number }> {
  const t0 = Date.now();
  try {
    const timer = new Promise<never>((_, rej) => setTimeout(() => rej(new Error('timeout')), timeoutMs));
    const dialPromise =
      proxy.kind === 'socks5'
        ? dialViaSocks5(proxy, '1.1.1.1', 80)
        : dialViaHttpConnect(proxy, '1.1.1.1', 80);
    const sock = await Promise.race([dialPromise, timer]);
    try { sock?.close?.(); } catch {}
    return { alive: true, latency_ms: Math.max(1, Date.now() - t0) };
  } catch {
    return { alive: false, latency_ms: 9999 };
  }
}

export async function verifyChainCandidates(
  candidates: Array<{ url: string; country: string; protocol: 'socks5' | 'http' }>,
  maxAlive = 8,
  timeoutMs = 1800
): Promise<VerifiedChainEntry[]> {
  const slice = candidates.slice(0, 14);
  const results = await Promise.all(
    slice.map(async (c) => {
      const parsed = parseSingleChainProxy(c.url);
      if (!parsed) return null;
      const probe = await probeChainProxy(parsed, timeoutMs);
      if (!probe.alive) return null;
      return {
        proxy: parsed,
        url: c.url,
        country: c.country,
        protocol: c.protocol,
        latency_ms: probe.latency_ms,
        alive: true
      } as VerifiedChainEntry;
    })
  );
  return results
    .filter((x): x is VerifiedChainEntry => x !== null)
    .sort((a, b) => a.latency_ms - b.latency_ms)
    .slice(0, maxAlive);
}

export function isSmartChainToken(raw: string): boolean {
  return new RegExp('^smart:[a-z]{2,4}(?::(?:' + 'socks5' + '|http))?$', 'i').test((raw || '').trim());
}

export function parseSmartChainToken(raw: string): { country: string; protocol: 'socks5' | 'http' } | null {
  const m = (raw || '').trim().match(new RegExp('^smart:([a-z]{2,4})(?::(' + 'socks5' + '|http))?$', 'i'));
  if (!m) return null;
  return {
    country: m[1].toUpperCase(),
    protocol: (m[2]?.toLowerCase() === 'http' ? 'http' : 'socks5')
  };
}

export async function resolveSmartChainProxies(
  raw: string | undefined,
  fetcher: (cc: string, proto: 'socks5' | 'http', limit: number) => Promise<Array<{ url: string; country: string; protocol: 'socks5' | 'http' }>>
): Promise<ParsedChainProxy[]> {
  if (!raw || !raw.trim()) return [];
  const entries = raw.split(/[\r\n,]+/).map((s) => s.trim()).filter((s) => s.length >= 5);
  const out: ParsedChainProxy[] = [];
  for (const item of entries) {
    const smart = parseSmartChainToken(item);
    if (smart) {
      const key = `${smart.country}:${smart.protocol}`;
      const cached = SMART_CHAIN_CACHE.get(key);
      let verified = cached && (Date.now() - cached.ts) < SMART_CHAIN_TTL_MS ? cached.items : null;
      if (!verified || verified.length === 0) {
        const rawList = await fetcher(smart.country, smart.protocol, 14).catch(() => []);
        verified = await verifyChainCandidates(rawList, 6, 1700);
        if (verified.length > 0) {
          SMART_CHAIN_CACHE.set(key, { ts: Date.now(), items: verified });
        }
      }
      if (verified) {
        for (const v of verified) out.push(v.proxy);
      }
    } else {
      const parsed = parseSingleChainProxy(item);
      if (parsed) out.push(parsed);
    }
  }
  return out;
}
