import { connect } from 'cloudflare:sockets';
import { Env, ExecutionContext, UserRecord } from './types';
import { listUsers, recordTraffic } from './db';

const CHANNEL_LABEL = 'mili-swarm-v1';
const KDF_INFO = 'msw1-session';
const FAST_TAG = 0x11;
const HEAD_MASK_BYTES = 64;
const ANTI_REPLAY_MAX = 512;

const textEnc = new TextEncoder();
const textDec = new TextDecoder();

const seenTokens = new Set<string>();
const seenQueue: string[] = [];

function recordTokenOnce(hex: string): boolean {
  if (seenTokens.has(hex)) return false;
  seenTokens.add(hex);
  seenQueue.push(hex);
  if (seenQueue.length > ANTI_REPLAY_MAX) {
    const oldest = seenQueue.shift();
    if (oldest) seenTokens.delete(oldest);
  }
  return true;
}

function parseUuidBytes(uuidStr: string): Uint8Array | null {
  const clean = (uuidStr || '').replace(/-/g, '').trim();
  if (!/^[0-9a-fA-F]{32}$/.test(clean)) return null;
  const out = new Uint8Array(16);
  for (let i = 0; i < 16; i++) {
    out[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16);
  }
  return out;
}

function concatBytes(...arrays: Uint8Array[]): Uint8Array {
  let total = 0;
  for (const a of arrays) total += a.length;
  const out = new Uint8Array(total);
  let off = 0;
  for (const a of arrays) {
    out.set(a, off);
    off += a.length;
  }
  return out;
}

function uint64BE(val: number): Uint8Array {
  const buf = new Uint8Array(8);
  new DataView(buf.buffer).setBigUint64(0, BigInt(val), false);
  return buf;
}

function timingSafeEqual(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i];
  return diff === 0;
}

function b64UrlDecode(str: string): Uint8Array | null {
  if (!str || !/^[A-Za-z0-9_-]+$/.test(str)) return null;
  const pad = (4 - (str.length % 4)) % 4;
  const b64 = str.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat(pad);
  try {
    const bin = atob(b64);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  } catch {
    return null;
  }
}

async function deriveMasterSecret(uuidBytes: Uint8Array): Promise<Uint8Array> {
  const digest = await crypto.subtle.digest('SHA-256', concatBytes(uuidBytes, textEnc.encode(CHANNEL_LABEL)) as BufferSource);
  return new Uint8Array(digest);
}

interface SessionKeys {
  authKey: Uint8Array;
  c2sKey: Uint8Array;
  c2sIV: Uint8Array;
  s2cKey: Uint8Array;
  s2cIV: Uint8Array;
}

async function deriveSessionKeys(masterSecret: Uint8Array, nonce: Uint8Array, w: number): Promise<SessionKeys> {
  const salt = concatBytes(nonce, uint64BE(w));
  const baseKey = await crypto.subtle.importKey('raw', masterSecret as BufferSource, 'HKDF', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits(
    { name: 'HKDF', hash: 'SHA-256', salt: salt as BufferSource, info: textEnc.encode(KDF_INFO) as BufferSource },
    baseKey,
    96 * 8
  );
  const km = new Uint8Array(bits);
  return {
    authKey: km.slice(0, 32),
    c2sKey: km.slice(32, 48),
    c2sIV: km.slice(48, 64),
    s2cKey: km.slice(64, 80),
    s2cIV: km.slice(80, 96)
  };
}

async function computeHmac16(keyBytes: Uint8Array, data: Uint8Array): Promise<Uint8Array> {
  const key = await crypto.subtle.importKey('raw', keyBytes as BufferSource, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sig = await crypto.subtle.sign('HMAC', key, data as BufferSource);
  return new Uint8Array(sig).slice(0, 16);
}

function addCounterBE128(counter: Uint8Array, blocks: number): void {
  let carry = blocks;
  for (let i = 15; i >= 0 && carry > 0; i--) {
    const sum = counter[i] + (carry & 0xff);
    counter[i] = sum & 0xff;
    carry = (carry >>> 8) + (sum >>> 8);
  }
}

class CtrMask {
  private counter: Uint8Array;
  private keyBytes: Uint8Array;
  private cryptoKey: CryptoKey | null = null;
  private buf = new Uint8Array(0);
  private pos = 0;

  constructor(keyBytes: Uint8Array, iv: Uint8Array) {
    this.keyBytes = keyBytes;
    this.counter = new Uint8Array(iv);
  }

  private async refill(minBytes: number): Promise<void> {
    if (!this.cryptoKey) {
      this.cryptoKey = await crypto.subtle.importKey('raw', this.keyBytes as BufferSource, 'AES-CTR', false, ['encrypt']);
    }
    const size = Math.max(65536, Math.ceil(minBytes / 16) * 16);
    const encrypted = await crypto.subtle.encrypt(
      { name: 'AES-CTR', counter: new Uint8Array(this.counter), length: 128 },
      this.cryptoKey,
      new Uint8Array(size)
    );
    addCounterBE128(this.counter, size / 16);
    this.buf = new Uint8Array(encrypted);
    this.pos = 0;
  }

  async xorInPlace(target: Uint8Array, offset = 0, len = target.length - offset): Promise<void> {
    let rem = len;
    let idx = offset;
    while (rem > 0) {
      if (this.buf.length - this.pos === 0) await this.refill(rem);
      const take = Math.min(rem, this.buf.length - this.pos);
      for (let i = 0; i < take; i++) target[idx + i] ^= this.buf[this.pos + i];
      this.pos += take;
      idx += take;
      rem -= take;
    }
  }
}

function createHeadMasker(mask: CtrMask) {
  let rem = HEAD_MASK_BYTES;
  return async (chunk: Uint8Array): Promise<Uint8Array> => {
    if (rem <= 0 || chunk.length === 0) return chunk;
    const n = Math.min(rem, chunk.length);
    const out = new Uint8Array(chunk);
    await mask.xorInPlace(out, 0, n);
    rem -= n;
    return out;
  };
}

interface EarlySpec {
  routeHint: number;
  host: string;
  port: number;
  hint: string;
  initData: Uint8Array;
}

function decodeBody(body: Uint8Array): EarlySpec | null {
  if (body.length < 7) return null;
  const routeHint = body[0];
  const atyp = body[1];
  let off = 2;
  let host = '';

  if (atyp === 1) {
    if (body.length < off + 7) return null;
    host = `${body[off]}.${body[off + 1]}.${body[off + 2]}.${body[off + 3]}`;
    off += 4;
  } else if (atyp === 2) {
    const len = body[off++];
    if (body.length < off + len + 3) return null;
    host = textDec.decode(body.subarray(off, off + len));
    off += len;
  } else if (atyp === 3) {
    if (body.length < off + 19) return null;
    const parts: string[] = [];
    const view = new DataView(body.buffer, body.byteOffset + off, 16);
    for (let i = 0; i < 8; i++) parts.push(view.getUint16(i * 2, false).toString(16));
    host = `[${parts.join(':')}]`;
    off += 16;
  } else {
    return null;
  }

  const port = (body[off] << 8) | body[off + 1];
  off += 2;
  const hintLen = body[off++];
  if (body.length < off + hintLen) return null;
  const hint = hintLen > 0 ? textDec.decode(body.subarray(off, off + hintLen)) : '';
  off += hintLen;

  return { routeHint, host, port, hint, initData: body.slice(off) };
}

const SWARM_CF_PROXIED_HOSTS = [
  'openai.com', 'chatgpt.com', 'oaistatic.com', 'oaiusercontent.com',
  'anthropic.com', 'claude.ai', 'claude.com', 'api.anthropic.com',
  'discord.com', 'discordapp.com', 'perplexity.ai', 'cursor.sh', 'cursor.com',
  'midjourney.com', 'grok.com', 'x.ai', 'npmjs.org', 'gitlab.com', 'canva.com',
  'binance.com', 'coinbase.com', 'tradingview.com', 'speedtest.net',
  'cp.cloudflare.com', 'cloudflare.com', 'workers.dev', 'pages.dev'
];

function isSwarmIpLiteral(host: string): boolean {
  const h = (host || '').replace(/^\[|\]$/g, '').trim();
  if (!h) return false;
  if (h.includes(':')) return true;
  return /^\d{1,3}(\.\d{1,3}){3}$/.test(h);
}

function isSwarmCfProxiedHost(host: string): boolean {
  const h = (host || '').toLowerCase().trim();
  if (!h || isSwarmIpLiteral(h)) return false;
  for (const dom of SWARM_CF_PROXIED_HOSTS) {
    if (h === dom || h.endsWith('.' + dom)) return true;
  }
  return false;
}

function parseEndpoint(raw: string): { host: string; port: number } | null {
  const t = (raw || '').trim();
  if (!t) return null;
  if (t.startsWith('[')) {
    const end = t.indexOf(']');
    if (end === -1) return null;
    const host = t.slice(1, end);
    const rest = t.slice(end + 1);
    const port = rest.startsWith(':') ? parseInt(rest.slice(1), 10) : 443;
    return host ? { host, port: port > 0 && port <= 65535 ? port : 443 } : null;
  }
  const idx = t.lastIndexOf(':');
  if (idx > 0 && t.indexOf(':') === idx) {
    const host = t.slice(0, idx).trim();
    const port = parseInt(t.slice(idx + 1), 10);
    return host ? { host, port: port > 0 && port <= 65535 ? port : 443 } : null;
  }
  return { host: t, port: 443 };
}

const masterCache = new Map<string, Uint8Array>();
async function getMasterForUuid(uuid: string): Promise<Uint8Array | null> {
  const key = uuid.toLowerCase();
  const cached = masterCache.get(key);
  if (cached) return cached;
  const raw = parseUuidBytes(uuid);
  if (!raw) return null;
  const ms = await deriveMasterSecret(raw);
  if (masterCache.size > 256) masterCache.clear();
  masterCache.set(key, ms);
  return ms;
}

async function verifyEarlyForUsers(rawPacket: Uint8Array, users: UserRecord[]) {
  if (rawPacket.length < 39) return null;
  const nonce = rawPacket.slice(0, 16);
  const authTag = rawPacket.slice(16, 32);
  const wNow = Math.floor(Date.now() / 1000 / 30);

  const nowMs = Date.now();
  for (const u of users) {
    if (!u.is_active) continue;
    if (u.expiry_ts && u.expiry_ts > 0) {
      const expMs = u.expiry_ts > 1e12 ? u.expiry_ts : u.expiry_ts * 1000;
      if (nowMs > expMs) continue;
    }
    if (u.limit_gb && u.limit_gb > 0) {
      const limitBytes = u.limit_gb * 1024 * 1024 * 1024;
      if ((u.used_bytes || 0) >= limitBytes) continue;
    }
    const ms = await getMasterForUuid(u.uuid);
    if (!ms) continue;
    for (const w of [wNow, wNow - 1, wNow + 1]) {
      if (w < 0) continue;
      const keys = await deriveSessionKeys(ms, nonce, w);
      const macIn = concatBytes(nonce, uint64BE(w), new Uint8Array([FAST_TAG]));
      const expected = await computeHmac16(keys.authKey, macIn);
      if (timingSafeEqual(authTag, expected)) {
        const c2sMask = new CtrMask(keys.c2sKey, keys.c2sIV);
        const s2cMask = new CtrMask(keys.s2cKey, keys.s2cIV);
        const body = rawPacket.slice(32);
        await c2sMask.xorInPlace(body, 0, body.length);
        const spec = decodeBody(body);
        if (!spec) return null;
        const ackTag = await computeHmac16(keys.authKey, concatBytes(textEnc.encode('ack11'), nonce));
        return { user: u, nonce, c2sMask, s2cMask, ackTag, spec };
      }
    }
  }
  return null;
}

export async function tryHandleSwarmChannel(request: Request, env: Env, ctx?: ExecutionContext): Promise<Response | null> {
  const earlyHdr = request.headers.get('sec-websocket-protocol');
  if (!earlyHdr) return null;
  const rawPacket = b64UrlDecode(earlyHdr.trim());
  if (!rawPacket || rawPacket.length < 39) return null;

  let users: UserRecord[] = [];
  try {
    users = await listUsers(env);
  } catch {
    return null;
  }
  if (!users.length) return null;

  const auth = await verifyEarlyForUsers(rawPacket, users);
  if (!auth) return null;

  const nonceHex = Array.from(auth.nonce, (b) => b.toString(16).padStart(2, '0')).join('');
  if (!recordTokenOnce(nonceHex)) return new Response('OK', { status: 200 });

  const pair = new WebSocketPair();
  const [clientSide, serverSide] = Object.values(pair);
  serverSide.accept();

  const runPipe = async () => {
    const { spec, c2sMask, s2cMask, ackTag, user } = auth;
    const maskIn = createHeadMasker(c2sMask);
    const maskOut = createHeadMasker(s2cMask);

    let extraCfg: Record<string, any> = {};
    try {
      if (user.extra_cfg) extraCfg = JSON.parse(user.extra_cfg) || {};
    } catch {}
    const stickyIp = extraCfg.sticky_ip === true;
    const sanctionMode = String(extraCfg.sanction_mode || '').toLowerCase();

    const explicitRelays: Array<{ host: string; port: number }> = [];
    const defaultFallbacks: Array<{ host: string; port: number }> = [];
    const pushInto = (target: Array<{ host: string; port: number }>, raw?: string) => {
      if (!raw) return;
      for (const p of raw.split(',')) {
        const cleaned = p.split('#')[0].trim();
        if (!cleaned || /^mesh:/i.test(cleaned)) continue;
        const ep = parseEndpoint(cleaned);
        if (ep && !target.some((x) => x.host === ep.host && x.port === ep.port)) {
          target.push(ep);
        }
      }
    };
    pushInto(explicitRelays, spec.hint);
    pushInto(explicitRelays, user.custom_proxy_ip);
    pushInto(defaultFallbacks, env.DEFAULT_PROXY_IP || env.P || env.p || '');
    const rawFallback = [...explicitRelays, ...defaultFallbacks];
    const fallbackList = stickyIp && rawFallback.length > 0 ? [rawFallback[0]] : rawFallback;

    let closed = false;
    let remoteSocket: any = null;
    let wsController: ReadableStreamDefaultController<Uint8Array> | null = null;
    const cleanup = () => {
      if (closed) return;
      closed = true;
      try { wsController?.close(); } catch {}
      try { remoteSocket?.close?.().catch(() => {}); } catch {}
      try { serverSide.close(1000); } catch {}
    };

    const wsReadable = new ReadableStream<Uint8Array>({
      start(controller) {
        wsController = controller;
        serverSide.addEventListener('message', (ev: any) => {
          if (closed || typeof ev.data === 'string') return;
          const raw = ev.data instanceof ArrayBuffer
            ? new Uint8Array(ev.data)
            : new Uint8Array(ev.data.buffer || ev.data);
          if (raw.length > 0) {
            try { controller.enqueue(raw); } catch {}
          }
        });
        serverSide.addEventListener('close', () => {
          try { controller.close(); } catch {}
          cleanup();
        });
        serverSide.addEventListener('error', () => {
          try { controller.close(); } catch {}
          cleanup();
        });
      },
      cancel() { cleanup(); }
    });

    const tryDial = async (host: string, port: number, timeoutMs = 4500) => {
      const s = connect({ hostname: host, port });
      let timer: any = null;
      try {
        await Promise.race([
          s.opened,
          new Promise<never>((_, reject) => {
            timer = setTimeout(() => reject(new Error('dial_timeout')), timeoutMs);
          })
        ]);
        return s;
      } catch (e) {
        try { s.close?.().catch(() => {}); } catch {}
        throw e;
      } finally {
        if (timer !== null) clearTimeout(timer);
      }
    };

    try {
      // Direct-first for IP literals (e.g. 8.8.8.8 DoH) and non-Cloudflare HTTPS hosts so
      // Cloudflare Reverse ProxyIPs never MITM TLS with mismatched certs (x509 / Alert 40).
      // Use ProxyIP relays first only for Cloudflare-proxied or explicit AI/sanctioned hosts (routeHint === 2).
      const forceDirect = spec.routeHint === 1 || sanctionMode === 'direct' || sanctionMode === 'direct_only';
      const forceProxy = spec.routeHint === 2 || sanctionMode === 'always' || sanctionMode === 'always_proxy';
      const preferRelay = fallbackList.length > 0 &&
        !forceDirect &&
        !isSwarmIpLiteral(spec.host) &&
        (forceProxy || isSwarmCfProxiedHost(spec.host));
      if (preferRelay && spec.routeHint !== 1) {
        let lastErr: unknown = null;
        for (const fb of fallbackList) {
          try {
            remoteSocket = await tryDial(fb.host, fb.port, 2500);
            lastErr = null;
            break;
          } catch (e) { lastErr = e; }
        }
        if (lastErr) remoteSocket = await tryDial(spec.host, spec.port);
      } else {
        try {
          remoteSocket = await tryDial(spec.host, spec.port);
        } catch {
          if (spec.routeHint === 1 || fallbackList.length === 0) throw new Error('dial_failed');
          let lastErr: unknown = null;
          for (const fb of fallbackList) {
            try {
              remoteSocket = await tryDial(fb.host, fb.port, 2500);
              lastErr = null;
              break;
            } catch (e) { lastErr = e; }
          }
          if (lastErr) throw lastErr;
        }
      }
    } catch {
      cleanup();
      return;
    }

    if (closed) {
      try { remoteSocket.close?.().catch(() => {}); } catch {}
      return;
    }

    try { serverSide.send(ackTag); } catch { cleanup(); return; }

    if (spec.initData.length > 0) {
      try {
        const w = remoteSocket.writable.getWriter();
        await w.write(spec.initData);
        w.releaseLock();
      } catch { cleanup(); return; }
    }

    let transferredBytes = spec.initData.length;
    const maskTransform = new TransformStream<Uint8Array, Uint8Array>({
      async transform(chunk, controller) {
        transferredBytes += chunk.length;
        controller.enqueue(await maskIn(chunk));
      }
    });

    const up = wsReadable.pipeThrough(maskTransform).pipeTo(remoteSocket.writable).catch(() => {});
    const down = remoteSocket.readable.pipeTo(new WritableStream<Uint8Array>({
      async write(chunk) {
        if (closed || !chunk || chunk.length === 0) return;
        transferredBytes += chunk.length;
        serverSide.send(await maskOut(chunk));
      },
      close() { cleanup(); },
      abort() { cleanup(); }
    })).catch(() => {});

    await Promise.allSettled([up, down]);
    if (transferredBytes > 0) {
      try { await recordTraffic(env, user.uuid, transferredBytes); } catch {}
    }
    cleanup();
  };

  const p = runPipe();
  if (ctx && typeof ctx.waitUntil === 'function') ctx.waitUntil(p);
  return new Response(null, { status: 101, webSocket: clientSide } as any);
}

export const SWARM_XHTTP_MAGIC_0 = 0x4d; // 'M'
export const SWARM_XHTTP_MAGIC_1 = 0x53; // 'S'
const SWARM_XHTTP_YIELD_EVERY = 8;
const SWARM_FIRST_BYTE_TIMEOUT_MS = 2800;

function isSwarmTlsFatalAlert(chunk: Uint8Array): boolean {
  return Boolean(chunk && chunk.byteLength >= 7 && chunk[0] === 0x15 && chunk[1] === 0x03 && chunk[5] === 0x02);
}

export function parseSwarmXhttpFrame(buf: Uint8Array): { incomplete?: boolean; invalid?: boolean; packet?: Uint8Array; remainder?: Uint8Array } {
  if (!buf || buf.byteLength < 4) return { incomplete: true };
  if (buf[0] !== SWARM_XHTTP_MAGIC_0 || buf[1] !== SWARM_XHTTP_MAGIC_1) return { invalid: true };
  const pktLen = (buf[2] << 8) | buf[3];
  if (pktLen < 39 || pktLen > 16384) return { invalid: true };
  if (buf.byteLength < 4 + pktLen) return { incomplete: true };
  return {
    packet: buf.subarray(4, 4 + pktLen),
    remainder: buf.subarray(4 + pktLen)
  };
}

/**
 * Full-duplex MiLi-Swarm XHTTP (stream-one) handler sharing MiLi-Panel's /xhttp POST endpoint.
 * Reads in-body [0x4D, 0x53, lenHi, lenLo, earlyPacket...] frame, authenticates against D1 users,
 * enforces quota/expiry, dials Direct or ProxyIP with TLS Fatal Alert retry, and streams with V8 yields.
 */
export async function pumpSwarmXhttpStream(
  bodyReader: ReadableStreamDefaultReader<Uint8Array>,
  initialHeadBuf: Uint8Array,
  controller: ReadableStreamDefaultController<Uint8Array>,
  env: Env,
  ctx: ExecutionContext | undefined,
  touchIdle: () => void
): Promise<void> {
  let headBuf = initialHeadBuf;
  let packet: Uint8Array | null = null;
  let remainder: Uint8Array = new Uint8Array(0);

  while (headBuf.byteLength < 16400) {
    const parsed = parseSwarmXhttpFrame(headBuf);
    if (parsed.invalid) return;
    if (parsed.packet) {
      packet = parsed.packet;
      remainder = parsed.remainder || new Uint8Array(0);
      break;
    }
    const { value, done } = await bodyReader.read();
    if (value && value.byteLength > 0) {
      const merged = new Uint8Array(headBuf.byteLength + value.byteLength);
      merged.set(headBuf, 0);
      merged.set(value, headBuf.byteLength);
      headBuf = merged;
    }
    if (done) break;
  }
  if (!packet) return;

  let users: UserRecord[] = [];
  try {
    users = await listUsers(env);
  } catch {
    return;
  }
  if (!users.length) return;

  const auth = await verifyEarlyForUsers(packet, users);
  if (!auth) return;

  const nonceHex = Array.from(auth.nonce, (b) => b.toString(16).padStart(2, '0')).join('');
  if (!recordTokenOnce(nonceHex)) return;

  const { spec, c2sMask, s2cMask, ackTag, user } = auth;
  const maskIn = createHeadMasker(c2sMask);
  const maskOut = createHeadMasker(s2cMask);

  let extraCfg: Record<string, any> = {};
  try {
    if (user.extra_cfg) extraCfg = JSON.parse(user.extra_cfg) || {};
  } catch {}
  const stickyIp = extraCfg.sticky_ip === true;
  const sanctionMode = String(extraCfg.sanction_mode || '').toLowerCase();

  const explicitRelays: Array<{ host: string; port: number }> = [];
  const defaultFallbacks: Array<{ host: string; port: number }> = [];
  const pushInto = (target: Array<{ host: string; port: number }>, raw?: string) => {
    if (!raw) return;
    for (const p of raw.split(',')) {
      const cleaned = p.split('#')[0].trim();
      if (!cleaned || /^mesh:/i.test(cleaned)) continue;
      const ep = parseEndpoint(cleaned);
      if (ep && !target.some((x) => x.host === ep.host && x.port === ep.port)) {
        target.push(ep);
      }
    }
  };
  pushInto(explicitRelays, spec.hint);
  pushInto(explicitRelays, user.custom_proxy_ip);
  pushInto(defaultFallbacks, env.DEFAULT_PROXY_IP || env.P || env.p || '');
  const rawFallback = [...explicitRelays, ...defaultFallbacks];
  const fallbackList = stickyIp && rawFallback.length > 0 ? [rawFallback[0]] : rawFallback;

  let transferredBytes = spec.initData.length;
  let remoteSocket: any = null;
  let remoteWriter: any = null;
  let uplinkStarted = false;
  let closed = false;

  const tryDial = async (host: string, port: number, timeoutMs = 4500) => {
    const s = connect({ hostname: host, port });
    let timer: any = null;
    try {
      await Promise.race([
        s.opened,
        new Promise<never>((_, reject) => {
          timer = setTimeout(() => reject(new Error('dial_timeout')), timeoutMs);
        })
      ]);
      return s;
    } catch (e) {
      try { s.close?.().catch(() => {}); } catch {}
      throw e;
    } finally {
      if (timer !== null) clearTimeout(timer);
    }
  };

  const startUplink = () => {
    const upTask = (async () => {
      try {
        if (remainder.byteLength > 0 && remoteWriter) {
          transferredBytes += remainder.byteLength;
          await remoteWriter.write(await maskIn(remainder));
        }
        while (!closed) {
          const { value, done } = await bodyReader.read();
          if (done) break;
          if (value && value.byteLength > 0 && remoteWriter) {
            touchIdle();
            transferredBytes += value.byteLength;
            await remoteWriter.write(await maskIn(value));
          }
        }
      } catch {}
    })();
    if (ctx && typeof ctx.waitUntil === 'function') ctx.waitUntil(upTask);
  };

  const pumpSocket = async (sock: any, allowRetry: boolean): Promise<boolean> => {
    remoteSocket = sock;
    remoteWriter = sock.writable.getWriter();
    if (spec.initData.length > 0) {
      await remoteWriter.write(spec.initData);
    }
    if (!uplinkStarted) {
      uplinkStarted = true;
      startUplink();
    }
    let receivedAny = false;
    let ackSent = false;
    let chunkCount = 0;
    const reader = sock.readable.getReader();
    // Only defer ackTag/watchdog when early initData was already sent; otherwise client is
    // waiting for HTTP 200 + ackTag before sending its first bytes (prevents H2 stream-one deadlock).
    const canInspectFirstByte = allowRetry && spec.initData.length > 0;
    const watchdog = canInspectFirstByte
      ? setTimeout(() => {
          if (!receivedAny && !closed && remoteSocket === sock) {
            try { sock.close?.().catch(() => {}); } catch {}
          }
        }, SWARM_FIRST_BYTE_TIMEOUT_MS)
      : null;

    const ensureAck = () => {
      if (!ackSent) {
        controller.enqueue(ackTag);
        ackSent = true;
      }
    };
    if (!canInspectFirstByte) ensureAck();

    try {
      while (!closed) {
        const { value, done } = await reader.read();
        if (done) break;
        if (value && value.byteLength > 0) {
          touchIdle();
          if (!receivedAny && canInspectFirstByte && isSwarmTlsFatalAlert(value)) {
            break;
          }
          if (!receivedAny) {
            receivedAny = true;
            if (watchdog) clearTimeout(watchdog);
          }
          ensureAck();
          transferredBytes += value.byteLength;
          controller.enqueue(await maskOut(value));
          if (++chunkCount % SWARM_XHTTP_YIELD_EVERY === 0) {
            await new Promise((r) => setTimeout(r, 0));
          }
        }
      }
    } catch {} finally {
      if (watchdog) clearTimeout(watchdog);
      try { reader.releaseLock(); } catch {}
    }
    return receivedAny || ackSent;
  };

  try {
    const forceDirect = spec.routeHint === 1 || sanctionMode === 'direct' || sanctionMode === 'direct_only';
    const forceProxy = spec.routeHint === 2 || sanctionMode === 'always' || sanctionMode === 'always_proxy';
    const preferRelay = fallbackList.length > 0 &&
      !forceDirect &&
      !isSwarmIpLiteral(spec.host) &&
      (forceProxy || isSwarmCfProxiedHost(spec.host));

    let succeeded = false;
    if (preferRelay) {
      for (let i = 0; i < fallbackList.length && !closed; i++) {
        const fb = fallbackList[i];
        try {
          const sock = await tryDial(fb.host, fb.port, 2500);
          if (await pumpSocket(sock, true)) {
            succeeded = true;
            break;
          }
        } catch {}
        try { remoteWriter?.releaseLock(); } catch {}
        try { remoteSocket?.close?.().catch(() => {}); } catch {}
      }
    }

    if (!succeeded && !closed) {
      try {
        const sock = await tryDial(spec.host, spec.port, 4500);
        const allowRetry = !forceDirect && fallbackList.length > 0 && !preferRelay;
        if (await pumpSocket(sock, allowRetry)) {
          succeeded = true;
        }
      } catch {}
      if (!succeeded) {
        try { remoteWriter?.releaseLock(); } catch {}
        try { remoteSocket?.close?.().catch(() => {}); } catch {}
      }
    }

    if (!succeeded && !closed && !preferRelay && !forceDirect) {
      for (let i = 0; i < fallbackList.length && !closed; i++) {
        const fb = fallbackList[i];
        const isLast = i === fallbackList.length - 1;
        try {
          const sock = await tryDial(fb.host, fb.port, 2500);
          if (await pumpSocket(sock, !isLast)) {
            succeeded = true;
            break;
          }
        } catch {}
        try { remoteWriter?.releaseLock(); } catch {}
        try { remoteSocket?.close?.().catch(() => {}); } catch {}
      }
    }
  } finally {
    closed = true;
    try { remoteWriter?.releaseLock(); } catch {}
    try { remoteSocket?.close?.().catch(() => {}); } catch {}
    if (transferredBytes > 0) {
      try { await recordTraffic(env, user.uuid, transferredBytes); } catch {}
    }
  }
}
