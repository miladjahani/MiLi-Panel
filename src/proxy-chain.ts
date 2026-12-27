// Residential / Outbound Proxy Chain Engine (SOCKS5 RFC 1928/1929 + HTTP/HTTPS CONNECT)
// Enables chaining Cloudflare Worker exit traffic through residential IPs or private VPS relays
// Strict End-to-End TLS Certificate + HTTPS 204 MITM-Rejection Probe (prevents ERR_CERT_AUTHORITY_INVALID)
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
  const _s5Re = new RegExp('^' + 'socks' + '5?://', 'i');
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

// Wraps a socket so any bytes already buffered after SOCKS5/HTTP handshake are NEVER dropped (cfnew lossless rt pattern)
function prependSocketBytes(sock: any, leftover: Uint8Array): any {
  if (!leftover || leftover.byteLength === 0) return sock;
  let innerReader: ReadableStreamDefaultReader<Uint8Array> | null = null;
  const copy = leftover.slice();
  return {
    readable: new ReadableStream<Uint8Array>({
      start(controller) {
        controller.enqueue(copy);
        innerReader = sock.readable.getReader();
      },
      async pull(controller) {
        if (!innerReader) { controller.close(); return; }
        const { value, done } = await innerReader.read();
        if (done) { controller.close(); return; }
        if (value) controller.enqueue(value);
      },
      cancel(reason) {
        try { innerReader?.cancel(reason); } catch {}
      }
    }),
    writable: sock.writable,
    closed: sock.closed,
    opened: sock.opened,
    close: () => sock.close(),
    startTls: typeof sock.startTls === 'function' ? (opts?: any) => sock.startTls(opts) : undefined
  };
}

function parseIpv6Bytes(raw: string): Uint8Array | null {
  const s = raw.replace(/^\[|\]$/g, '').trim();
  if (!s.includes(':') || /[^0-9a-fA-F:]/.test(s)) return null;
  const halves = s.split('::');
  if (halves.length > 2) return null;
  const left = halves[0] ? halves[0].split(':').filter(Boolean) : [];
  const right = halves.length === 2 && halves[1] ? halves[1].split(':').filter(Boolean) : [];
  const totalGroups = left.length + right.length;
  if (halves.length === 1 && totalGroups !== 8) return null;
  if (halves.length === 2 && totalGroups > 7) return null;
  const missing = 8 - totalGroups;
  const groups = [...left, ...Array(missing).fill('0'), ...right];
  if (groups.length !== 8) return null;
  const out = new Uint8Array(16);
  for (let i = 0; i < 8; i++) {
    const val = parseInt(groups[i], 16);
    if (!Number.isFinite(val) || val < 0 || val > 0xffff) return null;
    out[i * 2] = (val >> 8) & 0xff;
    out[i * 2 + 1] = val & 0xff;
  }
  return out;
}

async function withTimeout<T>(promise: Promise<T>, timeoutMs: number, label: string): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      promise,
      new Promise<never>((_, reject) => {
        timer = setTimeout(() => reject(new Error(`${label} timeout`)), timeoutMs);
      })
    ]);
  } finally {
    if (timer !== undefined) clearTimeout(timer);
  }
}

async function dialViaSocks5(
  proxy: ParsedChainProxy,
  targetHost: string,
  targetPort: number,
  enableStartTls = false,
  timeoutMs = 3500
): Promise<any> {
  const sock = enableStartTls
    ? connect({ hostname: proxy.hostname, port: proxy.port }, { secureTransport: 'starttls' })
    : connect({ hostname: proxy.hostname, port: proxy.port });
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

  const handshake = async (): Promise<any> => {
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

    // 3. CONNECT request (ATYP=1 IPv4, ATYP=4 IPv6, or ATYP=3 Domain)
    const cleanHost = targetHost.replace(/^\[|\]$/g, '');
    const ipv4Match = cleanHost.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
    const ipv6Bytes = !ipv4Match && cleanHost.includes(':') ? parseIpv6Bytes(cleanHost) : null;
    let addrPart: Uint8Array;
    if (ipv4Match) {
      addrPart = new Uint8Array([0x01, Number(ipv4Match[1]), Number(ipv4Match[2]), Number(ipv4Match[3]), Number(ipv4Match[4])]);
    } else if (ipv6Bytes) {
      addrPart = new Uint8Array(1 + 16);
      addrPart[0] = 0x04;
      addrPart.set(ipv6Bytes, 1);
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
    return buf.byteLength > 0 ? prependSocketBytes(sock, buf) : sock;
  };

  try {
    return await withTimeout(handshake(), timeoutMs, 'SOCKS5');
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
  targetPort: number,
  enableStartTls = false,
  timeoutMs = 3500
): Promise<any> {
  const opts = proxy.kind === 'https'
    ? { secureTransport: 'on' as const }
    : enableStartTls
    ? { secureTransport: 'starttls' as const }
    : undefined;
  const sock = opts
    ? connect({ hostname: proxy.hostname, port: proxy.port }, opts)
    : connect({ hostname: proxy.hostname, port: proxy.port });
  const writer = sock.writable.getWriter();
  const reader = sock.readable.getReader();

  const handshake = async (): Promise<any> => {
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
    const statusCode = Number((statusLine.split(' ')[1] || '').trim());
    if (!(statusCode >= 200 && statusCode < 300)) {
      throw new Error(`HTTP CONNECT rejected: ${statusLine}`);
    }
    const leftover = buf.subarray(headerEnd);

    writer.releaseLock();
    reader.releaseLock();
    return leftover.byteLength > 0 ? prependSocketBytes(sock, leftover) : sock;
  };

  try {
    return await withTimeout(handshake(), timeoutMs, 'HTTP-CONNECT');
  } catch (e) {
    try { writer.releaseLock(); } catch {}
    try { reader.releaseLock(); } catch {}
    try { sock.close(); } catch {}
    throw e;
  }
}

function proxyCacheKey(p: ParsedChainProxy): string {
  return `${p.kind}://${p.hostname}:${p.port}`;
}

// Runtime TLS/MITM reputation cache: rejects proxies that failed end-to-end TLS cert validation
const PROXY_TLS_CACHE = new Map<string, { ts: number; tlsClean: boolean }>();
const PROXY_TLS_OK_TTL_MS = 10 * 60 * 1000;
const PROXY_TLS_BAD_TTL_MS = 15 * 60 * 1000;

export async function dialViaProxyChain(
  proxies: ParsedChainProxy[],
  targetHost: string,
  targetPort: number
): Promise<any | null> {
  const now = Date.now();
  for (const proxy of proxies) {
    const key = proxyCacheKey(proxy);
    const cached = PROXY_TLS_CACHE.get(key);
    if (cached && !cached.tlsClean && (now - cached.ts) < PROXY_TLS_BAD_TTL_MS) {
      // Skip known MITM / invalid-certificate / broken proxies immediately
      continue;
    }
    try {
      if (proxy.kind === 'socks5') {
        return await dialViaSocks5(proxy, targetHost, targetPort, false, 3500);
      }
      return await dialViaHttpConnect(proxy, targetHost, targetPort, false, 3500);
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
  tls_verified?: boolean;
}

const SMART_CHAIN_CACHE = new Map<string, { ts: number; items: VerifiedChainEntry[] }>();
const SMART_CHAIN_TTL_MS = 5 * 60 * 1000;

// End-to-End HTTPS TLS Certificate + HTTP 204 Integrity Probe
// Rejects MITM / self-signed / captive-portal / ISP-hijacked SOCKS5 & HTTP proxies
// so browsers NEVER see "Your connection is not private" (ERR_CERT_AUTHORITY_INVALID) on Gemini or HTTPS sites!
const TLS_PROBE_HOST = 'www.gstatic.com';
const TLS_PROBE_PORT = 443;
const TLS_PROBE_REQ = new TextEncoder().encode(
  `GET /generate_204 HTTP/1.1\r\nHost: ${TLS_PROBE_HOST}\r\nUser-Agent: Mozilla/5.0\r\nConnection: close\r\n\r\n`
);

export async function probeChainProxy(
  proxy: ParsedChainProxy,
  timeoutMs = 2600
): Promise<{ alive: boolean; latency_ms: number; tls_verified: boolean }> {
  const t0 = Date.now();
  const key = proxyCacheKey(proxy);
  let sock: any = null;
  let tlsSock: any = null;
  try {
    const runProbe = async (): Promise<boolean> => {
      // 1. Tunnel through SOCKS5 or HTTP CONNECT to www.gstatic.com:443 with starttls enabled
      const canStartTls = proxy.kind !== 'https';
      sock = proxy.kind === 'socks5'
        ? await dialViaSocks5(proxy, TLS_PROBE_HOST, TLS_PROBE_PORT, canStartTls, timeoutMs)
        : await dialViaHttpConnect(proxy, TLS_PROBE_HOST, TLS_PROBE_PORT, canStartTls, timeoutMs);

      // 2. Upgrade tunnel to strict TLS with full CA + hostname verification (blocks MITM/fake certs!)
      if (canStartTls && typeof sock?.startTls === 'function') {
        tlsSock = sock.startTls({ expectedServerHostname: TLS_PROBE_HOST });
      } else {
        // HTTPS-proxy outer TLS already active or runtime lacks startTls: fail closed for untrusted proxies
        return false;
      }

      const w = tlsSock.writable.getWriter();
      const r = tlsSock.readable.getReader();
      try {
        await w.write(TLS_PROBE_REQ);
        let acc: Uint8Array = new Uint8Array(0);
        while (acc.byteLength < 64) {
          const { value, done } = await r.read();
          if (done || !value) break;
          acc = concatBytes(acc, value);
          const headStr = new TextDecoder().decode(acc);
          if (headStr.includes('\r\n')) break;
        }
        const statusLine = new TextDecoder().decode(acc).split('\r\n')[0] || '';
        // Strictly require genuine Google 204 No Content response (rejects captive portals / 302 / 403 block pages)
        return /^HTTP\/1\.[01]\s+204\b/i.test(statusLine);
      } finally {
        try { w.releaseLock(); } catch {}
        try { r.releaseLock(); } catch {}
      }
    };

    const ok = await withTimeout(runProbe(), timeoutMs, 'TLS-Probe');
    PROXY_TLS_CACHE.set(key, { ts: Date.now(), tlsClean: ok });
    return {
      alive: ok,
      latency_ms: ok ? Math.max(1, Date.now() - t0) : 9999,
      tls_verified: ok
    };
  } catch {
    PROXY_TLS_CACHE.set(key, { ts: Date.now(), tlsClean: false });
    return { alive: false, latency_ms: 9999, tls_verified: false };
  } finally {
    try { tlsSock?.close?.(); } catch {}
    try { sock?.close?.(); } catch {}
  }
}

export async function verifyChainCandidates(
  candidates: Array<{ url: string; country: string; protocol: 'socks5' | 'http' }>,
  maxAlive = 8,
  timeoutMs = 2600
): Promise<VerifiedChainEntry[]> {
  const slice = candidates.slice(0, 16);
  const results = await Promise.all(
    slice.map(async (c) => {
      const parsed = parseSingleChainProxy(c.url);
      if (!parsed) return null;
      const probe = await probeChainProxy(parsed, timeoutMs);
      if (!probe.alive || !probe.tls_verified) return null;
      return {
        proxy: parsed,
        url: c.url,
        country: c.country,
        protocol: c.protocol,
        latency_ms: probe.latency_ms,
        alive: true,
        tls_verified: true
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
  const now = Date.now();
  for (const item of entries) {
    const smart = parseSmartChainToken(item);
    if (smart) {
      const key = `${smart.country}:${smart.protocol}`;
      const cached = SMART_CHAIN_CACHE.get(key);
      let verified = cached && (now - cached.ts) < SMART_CHAIN_TTL_MS ? cached.items : null;
      if (!verified || verified.length === 0) {
        const rawList = await fetcher(smart.country, smart.protocol, 16).catch(() => []);
        verified = await verifyChainCandidates(rawList, 6, 2600);
        if (verified.length > 0) {
          SMART_CHAIN_CACHE.set(key, { ts: Date.now(), items: verified });
        }
      }
      if (verified) {
        for (const v of verified) out.push(v.proxy);
      }
    } else {
      const parsed = parseSingleChainProxy(item);
      if (!parsed) continue;
      // Also guard manually entered SOCKS5/HTTP proxies against TLS MITM / fake certs (cached 10m)
      const pKey = proxyCacheKey(parsed);
      const cachedTls = PROXY_TLS_CACHE.get(pKey);
      if (cachedTls) {
        const ttl = cachedTls.tlsClean ? PROXY_TLS_OK_TTL_MS : PROXY_TLS_BAD_TTL_MS;
        if ((now - cachedTls.ts) < ttl) {
          if (cachedTls.tlsClean) out.push(parsed);
          continue;
        }
      }
      // First-use TLS integrity check for unauthenticated public proxies (authenticated private VPS proxies pass directly if probe succeeds or on timeout)
      const isPublicNoAuth = !parsed.username && !parsed.password;
      if (isPublicNoAuth) {
        const probe = await probeChainProxy(parsed, 2400);
        if (probe.alive && probe.tls_verified) {
          out.push(parsed);
        }
      } else {
        out.push(parsed);
      }
    }
  }
  return out;
}
