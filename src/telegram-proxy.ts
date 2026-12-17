import { connect } from 'cloudflare:sockets';
import { Env, ExecutionContext } from './types';
import { ensureSchema } from './db';

const TGP_ENC = new TextEncoder();
const TGP_DEC = new TextDecoder();

const TGP_FRAME = {
  OPEN: 0x01,
  DATA: 0x02,
  CLOSE: 0x03,
  WINDOW: 0x04,
  PING: 0x05,
  PONG: 0x06,
  HELLO: 0x10,
  WELCOME: 0x11,
  BYE: 0x1f
} as const;

const TGP_HEADER_SIZE = 8;
const TGP_MAX_PAYLOAD = 1024 * 1024;
const TGP_MAX_BATCH_FRAMES = 4096;
const TGP_INITIAL_WINDOW = 4 * 1024 * 1024;
const TGP_DATA_CHUNK = 64 * 1024;
const TGP_MAX_WS_MESSAGE = 2 * 1024 * 1024;

const TGP_DCS: Record<number, string> = {
  1: '149.154.175.50',
  2: '149.154.167.51',
  3: '149.154.175.100',
  4: '149.154.167.91',
  5: '149.154.171.5'
};

const TGP_TAGS = new Set([0xefefefef, 0xeeeeeeee, 0xdddddddd]);

const TGP_LIMITS = {
  itemCost: 256,
  ingressBytes: 8 * 1024 * 1024,
  ingressItems: 128,
  uplinkBytes: 8 * 1024 * 1024,
  uplinkItems: 8192,
  streamBytes: TGP_INITIAL_WINDOW + 1024 * 1024,
  streamItems: 4096,
  downlinkBytes: 8 * 1024 * 1024,
  downlinkItems: 8192,
  handshakeTimeout: 15000,
  connectTimeout: 10000,
  writeTimeout: 30000
};

export interface TelegramProxyRow {
  name: string;
  secret: string;
  status: string;
  enabled: number;
  last_seen: number;
  traffic_total: number;
  req_total: number;
  req_today: number;
  req_date: string;
}

const TGP_MEM = {
  row: null as TelegramProxyRow | null,
  lastFetch: 0,
  activeSessions: 0,
  lastActivity: 0,
  lastDbPing: 0,
  pendingBytes: 0,
  pendingReqs: 0,
  lastTrafficWrite: 0,
  trafficLock: false,
  lastStatsFetch: 0,
  dbStats: { traffic: 0, reqTotal: 0, reqToday: 0, date: '', lastSeen: 0 }
};

function tgpDefaultRow(): TelegramProxyRow {
  return {
    name: '',
    secret: '',
    status: 'not_created',
    enabled: 0,
    last_seen: 0,
    traffic_total: 0,
    req_total: 0,
    req_today: 0,
    req_date: ''
  };
}

function tgpEncodeFrame(type: number, streamId: number, payload: Uint8Array = new Uint8Array()): Uint8Array {
  if (streamId < 0 || streamId > 0xffffff || payload.length > TGP_MAX_PAYLOAD) throw new Error('invalid frame');
  const out = new Uint8Array(TGP_HEADER_SIZE + payload.length);
  out[0] = type;
  out[1] = streamId >>> 16;
  out[2] = streamId >>> 8;
  out[3] = streamId;
  new DataView(out.buffer).setUint32(4, payload.length);
  out.set(payload, TGP_HEADER_SIZE);
  return out;
}

function tgpParseFrames(input: Uint8Array): Array<{ type: number; streamId: number; payload: Uint8Array }> {
  const frames: Array<{ type: number; streamId: number; payload: Uint8Array }> = [];
  let offset = 0;
  while (offset < input.length) {
    if (frames.length >= TGP_MAX_BATCH_FRAMES || input.length - offset < TGP_HEADER_SIZE) throw new Error('bad batch');
    const view = new DataView(input.buffer, input.byteOffset + offset, TGP_HEADER_SIZE);
    const length = view.getUint32(4);
    if (length > TGP_MAX_PAYLOAD || offset + TGP_HEADER_SIZE + length > input.length) throw new Error('bad payload');
    frames.push({
      type: input[offset],
      streamId: (input[offset + 1] << 16) | (input[offset + 2] << 8) | input[offset + 3],
      payload: input.subarray(offset + TGP_HEADER_SIZE, offset + TGP_HEADER_SIZE + length)
    });
    offset += TGP_HEADER_SIZE + length;
  }
  if (!frames.length) throw new Error('empty batch');
  return frames;
}

function tgpU32(value: number): Uint8Array {
  const out = new Uint8Array(4);
  new DataView(out.buffer).setUint32(0, value);
  return out;
}

function tgpHexToBytes(hex: string): Uint8Array {
  const out = new Uint8Array(hex.length / 2);
  for (let i = 0; i < out.length; i++) out[i] = Number.parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  return out;
}

function tgpBytesToHex(bytes: Uint8Array): string {
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

export function tgpRandomHex(byteLength = 16): string {
  const value = new Uint8Array(byteLength);
  crypto.getRandomValues(value);
  return tgpBytesToHex(value);
}

function tgpBase64url(bytes: Uint8Array): string {
  let s = '';
  for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function tgpBase64urlDecode(value: string): Uint8Array {
  const padded = value.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - (value.length % 4)) % 4);
  const raw = atob(padded);
  return Uint8Array.from(raw, (c) => c.charCodeAt(0));
}

function tgpConstantTimeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

async function tgpHmac(keyBytes: Uint8Array, data: Uint8Array): Promise<Uint8Array> {
  const key = await crypto.subtle.importKey('raw', keyBytes as any, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return new Uint8Array(await crypto.subtle.sign('HMAC', key, data as any));
}

function tgpSigningKey(secret: string): Uint8Array {
  return TGP_ENC.encode('twp-cf/session-signing/v1\n' + String(secret || ''));
}

function tgpRandomToken(bytes: number): string {
  const value = new Uint8Array(bytes);
  crypto.getRandomValues(value);
  return tgpBase64url(value);
}

function tgpReverse(bytes: Uint8Array): Uint8Array {
  return Uint8Array.from(bytes).reverse();
}

function tgpConcat(a: Uint8Array, b: Uint8Array): Uint8Array {
  const out = new Uint8Array(a.length + b.length);
  out.set(a);
  out.set(b, a.length);
  return out;
}

async function tgpSha256(bytes: Uint8Array): Promise<Uint8Array> {
  return new Uint8Array(await crypto.subtle.digest('SHA-256', bytes as any));
}

function tgpAddBlocks(counter: Uint8Array, blocks: number): void {
  let carry = blocks;
  for (let i = 15; i >= 0 && carry; i--) {
    const sum = counter[i] + (carry & 255);
    counter[i] = sum & 255;
    carry = Math.floor(carry / 256) + (sum >>> 8);
  }
}

class TgpAesCtrStream {
  private keyPromise: Promise<CryptoKey>;
  private counter: Uint8Array;
  private spare: Uint8Array = new Uint8Array();

  constructor(keyBytes: Uint8Array, ivBytes: Uint8Array) {
    if (keyBytes.length !== 32 || ivBytes.length !== 16) throw new Error('bad AES material');
    this.keyPromise = crypto.subtle.importKey('raw', keyBytes as any, 'AES-CTR', false, ['encrypt']);
    this.counter = new Uint8Array(ivBytes);
  }

  async crypt(input: Uint8Array): Promise<Uint8Array> {
    const out = new Uint8Array(input.length);
    let pos = 0;
    if (this.spare.length) {
      const n = Math.min(this.spare.length, input.length);
      for (let i = 0; i < n; i++) out[i] = input[i] ^ this.spare[i];
      this.spare = this.spare.subarray(n);
      pos = n;
    }
    if (pos < input.length) {
      const need = input.length - pos;
      const blocks = Math.ceil(need / 16);
      const zeros = new Uint8Array(blocks * 16);
      const key = await this.keyPromise;
      const ks = new Uint8Array(
        await crypto.subtle.encrypt({ name: 'AES-CTR', counter: this.counter as any, length: 128 }, key, zeros)
      );
      tgpAddBlocks(this.counter, blocks);
      for (let i = 0; i < need; i++) out[pos + i] = input[pos + i] ^ ks[i];
      if (need < ks.length) this.spare = ks.subarray(need);
    }
    return out;
  }
}

export function tgpIsValidSecret(value: string): boolean {
  return /^(?:[0-9a-f]{32}|dd[0-9a-f]{32})$/.test(String(value || '').trim().toLowerCase());
}

function tgpSecretBytes(value: string): { bridge: Uint8Array; inner: Uint8Array; mode: 'plain' | 'dd' } {
  const s = String(value || '').trim().toLowerCase();
  if (/^[0-9a-f]{32}$/.test(s)) return { bridge: tgpHexToBytes(s), inner: tgpHexToBytes(s), mode: 'plain' };
  if (/^dd[0-9a-f]{32}$/.test(s)) return { bridge: tgpHexToBytes(s), inner: tgpHexToBytes(s.slice(2)), mode: 'dd' };
  throw new Error('secret must be 32 hex chars, optionally prefixed with dd');
}

function tgpReserved(n: Uint8Array): boolean {
  const v = new DataView(n.buffer, n.byteOffset, n.byteLength);
  const x = v.getUint32(0, true);
  return (
    n[0] === 0xef ||
    x === 0x44414548 ||
    x === 0x54534f50 ||
    x === 0x20544547 ||
    x === 0xeeeeeeee ||
    x === 0xdddddddd ||
    v.getUint32(4, true) === 0
  );
}

async function tgpAcceptClientHandshake(packet: Uint8Array, secret: Uint8Array) {
  if (packet.length !== 64) throw new Error('bad handshake length');
  const material = packet.subarray(8, 56);
  const rev = tgpReverse(material);
  const decKey = await tgpSha256(tgpConcat(material.subarray(0, 32), secret));
  const dec = new TgpAesCtrStream(decKey, material.subarray(32, 48));
  const encKey = await tgpSha256(tgpConcat(rev.subarray(0, 32), secret));
  const enc = new TgpAesCtrStream(encKey, rev.subarray(32, 48));
  const plain = await dec.crypt(packet);
  const view = new DataView(plain.buffer, plain.byteOffset, plain.byteLength);
  const tag = view.getUint32(56, true);
  const dcId = view.getInt16(60, true);
  if (!TGP_TAGS.has(tag) || !TGP_DCS[Math.abs(dcId)]) throw new Error('invalid handshake');
  return { tag, dcId, clientDecrypt: dec, clientEncrypt: enc };
}

async function tgpCreateTelegramHandshake(tag: number, dcId: number) {
  let nonce: Uint8Array;
  do {
    nonce = new Uint8Array(64);
    crypto.getRandomValues(nonce);
  } while (tgpReserved(nonce));
  const v = new DataView(nonce.buffer);
  v.setUint32(56, tag, true);
  v.setInt16(60, dcId, true);
  nonce[62] = nonce[63] = 0;
  const material = nonce.subarray(8, 56);
  const rev = tgpReverse(material);
  const encrypt = new TgpAesCtrStream(material.subarray(0, 32), material.subarray(32, 48));
  const decrypt = new TgpAesCtrStream(rev.subarray(0, 32), rev.subarray(32, 48));
  const encrypted = await encrypt.crypt(nonce);
  const wire = new Uint8Array(nonce);
  wire.set(encrypted.subarray(56), 56);
  return { wire, encrypt, decrypt };
}

async function tgpCapabilityMatches(candidate: string, host: string, hexSecret: string): Promise<boolean> {
  if (!tgpIsValidSecret(hexSecret)) return false;
  const secret = tgpHexToBytes(String(hexSecret).trim().toLowerCase());
  const context = TGP_ENC.encode('tdesktop-web-proxy-bridge-v1\n' + host);
  const expected = tgpBase64url(await tgpHmac(secret, context));
  return tgpConstantTimeEqual(candidate, expected);
}

async function tgpCreateBootstrap(secret: string): Promise<string> {
  const payload = tgpBase64url(
    TGP_ENC.encode(JSON.stringify({ exp: Math.floor(Date.now() / 1000) + 300, n: tgpRandomToken(16) }))
  );
  const signature = tgpBase64url(await tgpHmac(tgpSigningKey(secret), TGP_ENC.encode(payload)));
  return `${payload}.${signature}`;
}

async function tgpVerifyBootstrap(token: string, secret: string): Promise<boolean> {
  const parts = String(token || '').split('.');
  if (parts.length !== 2) return false;
  const [payload, signature] = parts;
  const expected = tgpBase64url(await tgpHmac(tgpSigningKey(secret), TGP_ENC.encode(payload)));
  if (!tgpConstantTimeEqual(signature, expected)) return false;
  try {
    const data = JSON.parse(TGP_DEC.decode(tgpBase64urlDecode(payload))) as { exp?: number };
    return Number.isInteger(data.exp) && (data.exp as number) >= Math.floor(Date.now() / 1000);
  } catch {
    return false;
  }
}

function tgpSessionMac(host: string, nonce: Uint8Array, secret: string): Promise<Uint8Array> {
  const context = TGP_ENC.encode('twp-cf/session-token/v1\n' + host + '\n');
  const bytes = new Uint8Array(context.length + nonce.length);
  bytes.set(context);
  bytes.set(nonce, context.length);
  return tgpHmac(tgpSigningKey(secret), bytes);
}

async function tgpCreateSessionToken(host: string, secret: string): Promise<string> {
  const nonce = crypto.getRandomValues(new Uint8Array(16));
  const mac = await tgpSessionMac(host, nonce, secret);
  const bytes = new Uint8Array(32);
  bytes.set(nonce);
  bytes.set(mac.subarray(0, 16), 16);
  return tgpBase64url(bytes);
}

async function tgpVerifySessionToken(host: string, token: string, secret: string): Promise<boolean> {
  if (!/^[A-Za-z0-9_-]{43}$/.test(token || '')) return false;
  const bytes = tgpBase64urlDecode(token);
  if (tgpBase64url(bytes) !== token) return false;
  const mac = await tgpSessionMac(host, bytes.subarray(0, 16), secret);
  return tgpConstantTimeEqual(tgpBase64url(bytes.subarray(16)), tgpBase64url(mac.subarray(0, 16)));
}

async function tgpReadHello(request: Request): Promise<Uint8Array> {
  if (!request.body) return new Uint8Array();
  const reader = request.body.getReader();
  const bytes = new Uint8Array(9);
  let length = 0;
  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) return bytes.subarray(0, length);
      if (length + value.length > bytes.length) {
        await reader.cancel();
        return new Uint8Array();
      }
      bytes.set(value, length);
      length += value.length;
    }
  } finally {
    try {
      reader.releaseLock();
    } catch {}
  }
}

function tgpIsHello(bytes: Uint8Array): boolean {
  try {
    const frames = tgpParseFrames(bytes);
    return (
      frames.length === 1 &&
      frames[0].type === TGP_FRAME.HELLO &&
      frames[0].streamId === 0 &&
      frames[0].payload.length === 1 &&
      frames[0].payload[0] === 1
    );
  } catch {
    return false;
  }
}

function tgpCanonicalHost(value: string): string {
  return String(value || '').trim().toLowerCase().replace(/\.$/, '');
}

function tgpExactTelegramQuery(url: URL, host: string, secret: string): boolean {
  if (!url.searchParams.has('server') || !url.searchParams.has('secret')) return false;
  return (
    tgpCanonicalHost(url.searchParams.get('server') || '') === tgpCanonicalHost(host) &&
    url.searchParams.get('secret') === String(secret || '')
  );
}

function tgpExactBridgeQuery(url: URL): string | null {
  if (!url.searchParams.has('bridge')) return null;
  const value = url.searchParams.get('bridge') || '';
  return /^[A-Za-z0-9_-]{43}$/.test(value) && url.search === `?bridge=${value}` ? value : null;
}

function tgpWaitFor<T>(promise: Promise<T>, signal: AbortSignal, timeout: number, reason: string): Promise<T> {
  return new Promise((resolve, reject) => {
    let timer: ReturnType<typeof setTimeout>;
    let settled = false;
    const finish = (fn: (v: any) => void, val: any) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      signal.removeEventListener('abort', aborted);
      fn(val);
    };
    const aborted = () => finish(reject, new Error('stream closed'));
    Promise.resolve(promise).then(
      (v) => finish(resolve, v),
      (e) => finish(reject, e)
    );
    if (signal.aborted) return aborted();
    signal.addEventListener('abort', aborted, { once: true });
    timer = setTimeout(() => finish(reject, new Error(reason)), timeout);
  });
}

function tgpCamouflage(): Response {
  return new Response('<!doctype html><meta charset=utf-8><title>Not found</title><h1>Not found</h1>', {
    status: 404,
    headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' }
  });
}

function tgpJson(payload: unknown, status = 200): Response {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }
  });
}

function tgpEscapeHtml(value: string): string {
  return String(value || '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] || c));
}

// ============================================================================
// Storage (D1 telegram_proxy table + isolate memory fallback)
// ============================================================================
export async function tgpLoadRow(env: Env, force = false): Promise<TelegramProxyRow> {
  const now = Date.now();
  if (!force && TGP_MEM.row && now - TGP_MEM.lastFetch < 20000) return TGP_MEM.row;
  let row: TelegramProxyRow = TGP_MEM.row ? { ...TGP_MEM.row } : tgpDefaultRow();
  await ensureSchema(env);
  if (env.DB) {
    try {
      const res = await env.DB.prepare(
        'SELECT name, secret, status, enabled, last_seen, traffic_total, req_total, req_today, req_date FROM telegram_proxy WHERE id = 1'
      ).first<TelegramProxyRow>();
      if (res) row = { ...tgpDefaultRow(), ...res };
    } catch {}
  }
  TGP_MEM.row = row;
  TGP_MEM.lastFetch = now;
  return row;
}

export async function tgpGetConfig(env: Env, force = false) {
  const row = await tgpLoadRow(env, force);
  const secret = tgpIsValidSecret(row.secret) ? String(row.secret).trim().toLowerCase() : '';
  const enabled = Number(row.enabled) === 1;
  const status = row.status || (secret ? 'active' : 'not_created');
  return {
    row,
    secret,
    name: row.name || 'MiLi-Telegram-Proxy',
    status,
    enabled,
    active: Boolean(secret && enabled && status === 'active')
  };
}

export async function tgpSaveRow(env: Env, patch: Partial<TelegramProxyRow>): Promise<boolean> {
  const base = await tgpLoadRow(env, true);
  const row: TelegramProxyRow = { ...base, ...patch };
  const now = Date.now();
  TGP_MEM.row = { ...row };
  TGP_MEM.lastFetch = now;
  TGP_MEM.lastStatsFetch = 0;
  await ensureSchema(env);
  if (!env.DB) return true;
  try {
    await env.DB.prepare(
      `INSERT INTO telegram_proxy (id, name, secret, status, enabled, last_seen, traffic_total, req_total, req_today, req_date, created_at, updated_at)
       VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
       ON CONFLICT(id) DO UPDATE SET
         name = excluded.name,
         secret = excluded.secret,
         status = excluded.status,
         enabled = excluded.enabled,
         last_seen = excluded.last_seen,
         updated_at = excluded.updated_at`
    )
      .bind(
        String(row.name || ''),
        String(row.secret || ''),
        String(row.status || 'not_created'),
        Number(row.enabled) ? 1 : 0,
        Number(row.last_seen) || 0,
        Number(row.traffic_total) || 0,
        Number(row.req_total) || 0,
        Number(row.req_today) || 0,
        String(row.req_date || ''),
        now,
        now
      )
      .run();
    return true;
  } catch {
    return false;
  }
}

function tgpTrackTraffic(env: Env, ctx: ExecutionContext | undefined, bytes = 0, isReq = false): void {
  if (bytes > 0) TGP_MEM.pendingBytes += bytes;
  if (isReq) TGP_MEM.pendingReqs += 1;
  const now = Date.now();
  const shouldFlush =
    TGP_MEM.pendingBytes >= 2 * 1024 * 1024 || TGP_MEM.pendingReqs >= 10 || now - TGP_MEM.lastTrafficWrite > 60000;
  if (!shouldFlush || TGP_MEM.trafficLock || !env.DB) return;
  if (TGP_MEM.pendingBytes <= 0 && TGP_MEM.pendingReqs <= 0) return;
  TGP_MEM.trafficLock = true;
  const commitBytes = TGP_MEM.pendingBytes;
  const commitReqs = TGP_MEM.pendingReqs;
  TGP_MEM.pendingBytes = 0;
  TGP_MEM.pendingReqs = 0;
  TGP_MEM.lastTrafficWrite = now;
  const task = async () => {
    try {
      const today = new Date().toISOString().split('T')[0];
      await env.DB!.prepare(
        `UPDATE telegram_proxy SET
           traffic_total = traffic_total + ?,
           req_total = req_total + ?,
           req_today = CASE WHEN req_date = ? THEN req_today + ? ELSE ? END,
           req_date = ?,
           updated_at = ?
         WHERE id = 1`
      )
        .bind(commitBytes, commitReqs, today, commitReqs, commitReqs, today, Date.now())
        .run();
      TGP_MEM.lastStatsFetch = 0;
    } catch {
      TGP_MEM.pendingBytes += commitBytes;
      TGP_MEM.pendingReqs += commitReqs;
    } finally {
      TGP_MEM.trafficLock = false;
    }
  };
  if (ctx?.waitUntil) ctx.waitUntil(task());
  else void task();
}

function tgpMarkActive(env: Env, ctx: ExecutionContext | undefined): void {
  const now = Date.now();
  TGP_MEM.lastActivity = now;
  if (env.DB && now - TGP_MEM.lastDbPing > 15000) {
    TGP_MEM.lastDbPing = now;
    const task = env.DB.prepare('UPDATE telegram_proxy SET last_seen = ? WHERE id = 1').bind(now).run().catch(() => {});
    if (ctx?.waitUntil) ctx.waitUntil(task);
  }
}

async function tgpReadStats(env: Env, force = false) {
  const now = Date.now();
  const row = TGP_MEM.row || tgpDefaultRow();
  if (!force && now - TGP_MEM.lastStatsFetch < 4000) return TGP_MEM.dbStats;
  if (env.DB) {
    try {
      const res = await env.DB.prepare(
        'SELECT traffic_total, req_total, req_today, req_date, last_seen FROM telegram_proxy WHERE id = 1'
      ).first<TelegramProxyRow>();
      if (res) {
        TGP_MEM.dbStats = {
          traffic: Number(res.traffic_total) || 0,
          reqTotal: Number(res.req_total) || 0,
          reqToday: Number(res.req_today) || 0,
          date: String(res.req_date || ''),
          lastSeen: Number(res.last_seen) || 0
        };
        TGP_MEM.lastStatsFetch = now;
        return TGP_MEM.dbStats;
      }
    } catch {}
  }
  TGP_MEM.dbStats = {
    traffic: Number(row.traffic_total) || 0,
    reqTotal: Number(row.req_total) || 0,
    reqToday: Number(row.req_today) || 0,
    date: String(row.req_date || ''),
    lastSeen: Number(row.last_seen) || 0
  };
  TGP_MEM.lastStatsFetch = now;
  return TGP_MEM.dbStats;
}

export async function tgpStatusPayload(env: Env, url: URL) {
  const config = await tgpGetConfig(env, true);
  const stats = await tgpReadStats(env, true);
  const host = tgpCanonicalHost(url.hostname);
  const today = new Date().toISOString().split('T')[0];
  const lastSeen = Math.max(TGP_MEM.lastActivity, Number(stats.lastSeen) || 0);
  const online = config.active && (TGP_MEM.activeSessions > 0 || Date.now() - lastSeen < 45000);
  const trafficBytes = stats.traffic + TGP_MEM.pendingBytes;
  const requestsTotal = stats.reqTotal + TGP_MEM.pendingReqs;
  const requestsToday = (stats.date === today ? stats.reqToday : 0) + TGP_MEM.pendingReqs;
  const telegramUrl = config.secret
    ? `https://t.me/webproxy?server=${encodeURIComponent(host)}&secret=${encodeURIComponent(config.secret)}`
    : '';
  const publicUrl = config.secret
    ? `${url.origin}/?server=${encodeURIComponent(host)}&secret=${encodeURIComponent(config.secret)}`
    : '';
  return {
    ok: true,
    success: true,
    configured: Boolean(config.secret),
    enabled: config.enabled,
    active: config.active,
    status: config.status,
    name: config.name,
    secret: config.secret,
    host,
    port: 443,
    telegramUrl,
    publicUrl,
    onlineCount: online ? Math.max(1, TGP_MEM.activeSessions) : 0,
    trafficBytes,
    requestsToday,
    requestsTotal
  };
}

// ============================================================================
// MTProto-over-WebSocket Relay Session
// ============================================================================
interface TgpStream {
  id: number;
  socket: any;
  writer: WritableStreamDefaultWriter<Uint8Array> | null;
  handshake: Uint8Array;
  handshakeBytes: number;
  handshakeTimer: ReturnType<typeof setTimeout> | null;
  receiveWindow: number;
  sendCredit: number;
  closed: boolean;
  queue: Array<{ payload: Uint8Array; cost: number } | null>;
  queueHead: number;
  pendingBytes: number;
  pendingItems: number;
  draining: boolean;
  abort: AbortController;
  sent: Array<{ remaining: number } | null>;
  sentHead: number;
  downlinkBytes: number;
  downlinkItems: number;
  clientDecrypt?: TgpAesCtrStream;
  clientEncrypt?: TgpAesCtrStream;
  tgEncrypt?: TgpAesCtrStream;
  tgDecrypt?: TgpAesCtrStream;
}

class TgpRelaySession {
  private ctx: ExecutionContext;
  private env: Env;
  private ws: WebSocket | null;
  private secret: Uint8Array;
  private closed = false;
  private countedActive: boolean;
  private streams = new Map<number, TgpStream>();
  private closedIds = new Set<number>();
  private maxStreams = 64;
  private messageChain: Promise<void> = Promise.resolve();
  private ingressBytes = 0;
  private ingressItems = 0;
  private uplinkBytes = 0;
  private uplinkItems = 0;
  private downlinkBytes = 0;
  private downlinkItems = 0;
  private downlinkWaiters = new Set<() => void>();

  constructor(ctx: ExecutionContext, env: Env, ws: WebSocket, secret: string) {
    this.ctx = ctx;
    this.env = env;
    this.ws = ws;
    this.secret = tgpSecretBytes(secret).inner;
    this.countedActive = Boolean(ws);
    if (this.countedActive) {
      TGP_MEM.activeSessions++;
      tgpMarkActive(env, ctx);
    }
  }

  enqueueMessage(data: unknown): void {
    if (this.closed) return;
    tgpMarkActive(this.env, this.ctx);
    const length = data instanceof Blob ? data.size : data instanceof ArrayBuffer ? data.byteLength : 0;
    if (!length || length > TGP_MAX_WS_MESSAGE) return this.protocolError();
    const cost = length + TGP_LIMITS.itemCost;
    if (this.ingressBytes + cost > TGP_LIMITS.ingressBytes || this.ingressItems >= TGP_LIMITS.ingressItems) {
      return this.protocolError();
    }
    this.ingressBytes += cost;
    this.ingressItems++;
    this.messageChain = this.messageChain
      .then(() => this.onMessage(data))
      .catch(() => this.protocolError())
      .finally(() => {
        this.ingressBytes -= cost;
        this.ingressItems--;
      });
    this.ctx.waitUntil(this.messageChain);
  }

  private async onMessage(data: unknown): Promise<void> {
    if (this.closed) return;
    if (data instanceof Blob) data = await data.arrayBuffer();
    if (this.closed) return;
    if (!(data instanceof ArrayBuffer) || !data.byteLength || data.byteLength > TGP_MAX_WS_MESSAGE) {
      return this.protocolError();
    }
    let frames;
    try {
      frames = tgpParseFrames(new Uint8Array(data));
    } catch {
      return this.protocolError();
    }
    for (const frame of frames) {
      if (frame.streamId === 0) {
        if (frame.type !== TGP_FRAME.PONG || frame.payload.length > 64) return this.protocolError();
      } else if (frame.type === TGP_FRAME.OPEN) this.openStream(frame);
      else if (frame.type === TGP_FRAME.DATA) this.queueWrite(frame);
      else if (frame.type === TGP_FRAME.WINDOW) this.addWindow(frame);
      else if (frame.type === TGP_FRAME.CLOSE) {
        if (frame.payload.length) return this.protocolError();
        if (!this.streams.has(frame.streamId) && !this.closedIds.has(frame.streamId)) return this.protocolError();
        this.closeStream(frame.streamId, false);
      } else return this.protocolError();
      if (this.closed) return;
    }
  }

  private openStream(frame: { streamId: number; payload: Uint8Array }): void {
    const id = frame.streamId;
    if (!id || frame.payload.length || this.streams.has(id) || this.closedIds.has(id)) return this.protocolError();
    if (this.streams.size >= this.maxStreams) {
      this.rememberClosed(id);
      return this.sendFrame(TGP_FRAME.CLOSE, id);
    }
    const stream: TgpStream = {
      id,
      socket: null,
      writer: null,
      handshake: new Uint8Array(),
      handshakeBytes: 0,
      handshakeTimer: setTimeout(() => this.closeStream(id, true), TGP_LIMITS.handshakeTimeout),
      receiveWindow: TGP_INITIAL_WINDOW,
      sendCredit: TGP_INITIAL_WINDOW,
      closed: false,
      queue: [],
      queueHead: 0,
      pendingBytes: 0,
      pendingItems: 0,
      draining: false,
      abort: new AbortController(),
      sent: [],
      sentHead: 0,
      downlinkBytes: 0,
      downlinkItems: 0
    };
    this.streams.set(id, stream);
  }

  private queueWrite(frame: { streamId: number; payload: Uint8Array }): void {
    const stream = this.streams.get(frame.streamId);
    if (!stream) {
      if (this.closedIds.has(frame.streamId) && frame.payload.length) return;
      return this.protocolError();
    }
    const length = frame.payload.length;
    if (!length || length > stream.receiveWindow) return this.protocolError();
    tgpTrackTraffic(this.env, this.ctx, length, false);
    const cost = length + TGP_HEADER_SIZE + TGP_LIMITS.itemCost;
    if (
      stream.pendingBytes + cost > TGP_LIMITS.streamBytes ||
      stream.pendingItems >= TGP_LIMITS.streamItems ||
      this.uplinkBytes + cost > TGP_LIMITS.uplinkBytes ||
      this.uplinkItems >= TGP_LIMITS.uplinkItems
    ) {
      return this.closeStream(stream.id, true);
    }
    stream.receiveWindow -= length;
    stream.pendingBytes += cost;
    stream.pendingItems++;
    this.uplinkBytes += cost;
    this.uplinkItems++;
    stream.queue.push({ payload: new Uint8Array(frame.payload), cost });
    if (!stream.draining) {
      stream.draining = true;
      this.ctx.waitUntil(this.drainStream(stream));
    }
  }

  private releaseWrite(stream: TgpStream, item: { cost: number } | null): void {
    if (!item) return;
    stream.pendingBytes -= item.cost;
    stream.pendingItems--;
    this.uplinkBytes -= item.cost;
    this.uplinkItems--;
  }

  private async drainStream(stream: TgpStream): Promise<void> {
    try {
      while (!stream.closed && !this.closed && stream.queueHead < stream.queue.length) {
        const item = stream.queue[stream.queueHead];
        stream.queue[stream.queueHead++] = null;
        if (!item) continue;
        try {
          await this.writeStream(stream, item.payload);
        } finally {
          this.releaseWrite(stream, item);
        }
        if (stream.queueHead === stream.queue.length) {
          stream.queue = [];
          stream.queueHead = 0;
        } else if (stream.queueHead >= 64) {
          stream.queue = stream.queue.slice(stream.queueHead);
          stream.queueHead = 0;
        }
      }
    } catch {
      this.closeStream(stream.id, true);
    } finally {
      stream.draining = false;
    }
  }

  private ensureActive(stream: TgpStream): void {
    if (stream.closed || this.closed) throw new Error('stream closed');
  }

  private async writeStream(stream: TgpStream, payload: Uint8Array): Promise<void> {
    this.ensureActive(stream);
    let grant = payload.length;
    if (!stream.writer) {
      const take = Math.min(64 - stream.handshake.length, payload.length);
      const joined = new Uint8Array(stream.handshake.length + take);
      joined.set(stream.handshake);
      joined.set(payload.subarray(0, take), stream.handshake.length);
      stream.handshake = joined;
      stream.handshakeBytes += take;
      if (joined.length < 64) return;
      const client = await tgpAcceptClientHandshake(joined, this.secret);
      this.ensureActive(stream);
      const tg = await tgpCreateTelegramHandshake(client.tag, client.dcId);
      this.ensureActive(stream);
      if (stream.handshakeTimer) clearTimeout(stream.handshakeTimer);
      stream.handshakeTimer = null;
      const socket: any = connect({ hostname: TGP_DCS[Math.abs(client.dcId)], port: 443 }, { allowHalfOpen: false } as any);
      stream.socket = socket;
      Promise.resolve(socket.closed).catch(() => {});
      await tgpWaitFor(socket.opened, stream.abort.signal, TGP_LIMITS.connectTimeout, 'connect timeout');
      this.ensureActive(stream);
      stream.writer = socket.writable.getWriter();
      stream.clientDecrypt = client.clientDecrypt;
      stream.clientEncrypt = client.clientEncrypt;
      stream.tgEncrypt = tg.encrypt;
      stream.tgDecrypt = tg.decrypt;
      stream.handshake = new Uint8Array();
      await tgpWaitFor(stream.writer!.write(tg.wire), stream.abort.signal, TGP_LIMITS.writeTimeout, 'write timeout');
      this.ensureActive(stream);
      this.ctx.waitUntil(this.readStream(stream));
      grant = stream.handshakeBytes + payload.length - take;
      stream.handshakeBytes = 0;
      payload = payload.subarray(take);
    }
    for (let offset = 0; offset < payload.length; offset += TGP_DATA_CHUNK) {
      const plain = await stream.clientDecrypt!.crypt(payload.subarray(offset, offset + TGP_DATA_CHUNK));
      this.ensureActive(stream);
      const encrypted = await stream.tgEncrypt!.crypt(plain);
      this.ensureActive(stream);
      await tgpWaitFor(stream.writer!.write(encrypted), stream.abort.signal, TGP_LIMITS.writeTimeout, 'write timeout');
      this.ensureActive(stream);
    }
    if (!stream.closed && !this.closed && grant) {
      stream.receiveWindow += grant;
      this.sendFrame(TGP_FRAME.WINDOW, stream.id, tgpU32(grant));
    }
  }

  private addWindow(frame: { streamId: number; payload: Uint8Array }): void {
    if (frame.payload.length !== 4) return this.protocolError();
    const amount = new DataView(frame.payload.buffer, frame.payload.byteOffset, 4).getUint32(0);
    if (!amount) return this.protocolError();
    const stream = this.streams.get(frame.streamId);
    if (!stream) {
      if (this.closedIds.has(frame.streamId)) return;
      return this.protocolError();
    }
    if (amount > TGP_INITIAL_WINDOW - stream.sendCredit) return this.protocolError();
    stream.sendCredit += amount;
    let remaining = amount;
    while (remaining) {
      const item = stream.sent[stream.sentHead];
      if (!item) break;
      const used = Math.min(remaining, item.remaining);
      item.remaining -= used;
      remaining -= used;
      stream.downlinkBytes -= used;
      this.downlinkBytes -= used;
      if (!item.remaining) {
        const overhead = TGP_HEADER_SIZE + TGP_LIMITS.itemCost;
        stream.downlinkBytes -= overhead;
        this.downlinkBytes -= overhead;
        stream.downlinkItems--;
        this.downlinkItems--;
        stream.sent[stream.sentHead++] = null;
      }
    }
    if (stream.sentHead === stream.sent.length) {
      stream.sent = [];
      stream.sentHead = 0;
    } else if (stream.sentHead >= 64) {
      stream.sent = stream.sent.slice(stream.sentHead);
      stream.sentHead = 0;
    }
    this.wakeDownlink();
  }

  private downlinkRoom(stream: TgpStream): number {
    if (this.downlinkItems >= TGP_LIMITS.downlinkItems) return 0;
    return Math.max(
      0,
      Math.min(
        TGP_DATA_CHUNK,
        stream.sendCredit,
        TGP_LIMITS.downlinkBytes - this.downlinkBytes - TGP_HEADER_SIZE - TGP_LIMITS.itemCost
      )
    );
  }

  private async waitDownlink(stream: TgpStream): Promise<boolean> {
    while (!stream.closed && !this.closed && !this.downlinkRoom(stream)) {
      await new Promise<void>((resolve) => this.downlinkWaiters.add(resolve));
    }
    return !stream.closed && !this.closed;
  }

  private wakeDownlink(): void {
    const waiters = [...this.downlinkWaiters];
    this.downlinkWaiters.clear();
    for (const resolve of waiters) resolve();
  }

  private async readStream(stream: TgpStream): Promise<void> {
    const reader = stream.socket.readable.getReader();
    try {
      while (await this.waitDownlink(stream)) {
        const { value, done } = await reader.read();
        if (done || stream.closed || this.closed) break;
        const bytes = value instanceof Uint8Array ? value : new Uint8Array(value);
        tgpTrackTraffic(this.env, this.ctx, bytes.length, false);
        let offset = 0;
        while (offset < bytes.length && (await this.waitDownlink(stream))) {
          const size = Math.min(bytes.length - offset, this.downlinkRoom(stream));
          if (!size) continue;
          const cost = size + TGP_HEADER_SIZE + TGP_LIMITS.itemCost;
          stream.sendCredit -= size;
          stream.sent.push({ remaining: size });
          stream.downlinkBytes += cost;
          stream.downlinkItems++;
          this.downlinkBytes += cost;
          this.downlinkItems++;
          const plain = await stream.tgDecrypt!.crypt(bytes.subarray(offset, offset + size));
          this.ensureActive(stream);
          const encrypted = await stream.clientEncrypt!.crypt(plain);
          this.ensureActive(stream);
          this.sendFrame(TGP_FRAME.DATA, stream.id, encrypted);
          offset += size;
        }
      }
    } catch {
    } finally {
      try {
        await reader.cancel();
      } catch {}
      try {
        reader.releaseLock();
      } catch {}
      this.closeStream(stream.id, true);
    }
  }

  private closeStream(id: number, notify: boolean): void {
    const stream = this.streams.get(id);
    if (!stream) return;
    this.streams.delete(id);
    this.rememberClosed(id);
    stream.closed = true;
    if (stream.handshakeTimer) clearTimeout(stream.handshakeTimer);
    stream.handshakeTimer = null;
    stream.abort.abort();
    for (let i = stream.queueHead; i < stream.queue.length; i++) this.releaseWrite(stream, stream.queue[i]);
    stream.queue = [];
    stream.queueHead = 0;
    stream.handshake = new Uint8Array();
    this.downlinkBytes -= stream.downlinkBytes;
    this.downlinkItems -= stream.downlinkItems;
    stream.downlinkBytes = 0;
    stream.downlinkItems = 0;
    stream.sent = [];
    stream.sentHead = 0;
    this.wakeDownlink();
    try {
      stream.writer?.abort().catch(() => {});
    } catch {}
    try {
      stream.socket?.close();
    } catch {}
    if (notify && !this.closed) this.sendFrame(TGP_FRAME.CLOSE, id);
  }

  private rememberClosed(id: number): void {
    this.closedIds.add(id);
    if (this.closedIds.size > 4096) {
      const first = this.closedIds.values().next().value;
      if (first !== undefined) this.closedIds.delete(first);
    }
  }

  private sendFrame(type: number, streamId: number, payload: Uint8Array = new Uint8Array()): void {
    if (this.closed || !this.ws || this.ws.readyState !== 1) return;
    try {
      this.ws.send(tgpEncodeFrame(type, streamId, payload));
    } catch {
      this.shutdown();
    }
  }

  private protocolError(): void {
    this.sendFrame(TGP_FRAME.BYE, 0);
    this.shutdown();
  }

  shutdown(): void {
    if (this.closed) return;
    this.closed = true;
    if (this.countedActive) {
      this.countedActive = false;
      TGP_MEM.activeSessions = Math.max(0, TGP_MEM.activeSessions - 1);
    }
    for (const id of [...this.streams.keys()]) this.closeStream(id, false);
    this.wakeDownlink();
    try {
      this.ws?.close(1000, 'session closed');
    } catch {}
    this.ws = null;
  }
}

// ============================================================================
// Official Telegram WebProxy Bridge Page (loaded inside Telegram WebView)
// ============================================================================
function tgpBridgePage(host: string, bootstrap: string): Response {
  const scriptNonce = btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(18))));
  const config = JSON.stringify({
    origin: `https://${host}`,
    bootstrap,
    batchLimit: TGP_MAX_WS_MESSAGE,
    maxPendingItems: 1024,
    connectTimeout: 15000
  });
  const html = `<!doctype html>
<html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>MiLi Web Proxy</title></head>
<body><main><h1>Connection bridge</h1><p>This page is opened by a compatible Telegram client.</p></main>
<script nonce="${scriptNonce}">
(()=>{
'use strict';
const cfg=${config};
let port=null,sessionToken='',socket=null,creating=false,closed=false;
const pending=[];let pendingBytes=0;
const bootstrapAbort=new AbortController();let connectTimer=null;
const fragment=new URLSearchParams(location.hash.slice(1));
const nonce=fragment.get('android')||'';
history.replaceState(null,'','/');
function status(state){try{port&&port.postMessage({t:'status',state})}catch(e){}}
function splitFrames(buffer){
 const input=new Uint8Array(buffer);let off=0,count=0,out=[];
 while(off<input.length){
  if(++count>4096||input.length-off<8)throw Error('bad frame');
  const view=new DataView(input.buffer,input.byteOffset+off,8);const len=view.getUint32(4);
  if(len>1048576||off+8+len>input.length)throw Error('bad frame');
  out.push(buffer.slice(off,off+8+len));off+=8+len;
 }
 if(!out.length)throw Error('empty');return out;
}
function sendToApp(buffer){for(const frame of splitFrames(buffer))port.postMessage(frame,[frame]);}
function fail(){if(closed)return;status('failed');close(false)}
async function createSession(hello){
 try{
  const response=await fetch(cfg.origin+'/api/v1/session',{method:'POST',headers:{Authorization:'Bearer '+cfg.bootstrap,'Content-Type':'application/octet-stream','X-Carrier-Mode':'websocket'},body:hello,mode:'same-origin',redirect:'error',cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',signal:bootstrapAbort.signal});
  if(!response.ok||response.headers.get('X-Carrier-Mode')!=='websocket')throw Error('session');
  sessionToken=response.headers.get('X-Session-Token')||'';
  if(!/^[A-Za-z0-9_-]{43}$/.test(sessionToken))throw Error('token');
  const welcome=await response.arrayBuffer();
  if(closed)return;
  if(welcome.byteLength!==8||new Uint8Array(welcome)[0]!==0x11||new Uint8Array(welcome).slice(1).some(v=>v!==0))throw Error('welcome');
  sendToApp(welcome);
  if(!closed)openSocket();
 }catch(e){fail()}
}
function openSocket(){
 const target=cfg.origin.replace(/^https:/,'wss:')+'/api/v1/ws';
 socket=new WebSocket(target,'tproxy-v1.'+sessionToken);socket.binaryType='arraybuffer';
 socket.onopen=()=>{
  if(closed)return;clearTimeout(connectTimer);connectTimer=null;status('connected');
  try{for(const data of pending){if(socket.bufferedAmount+data.byteLength>cfg.batchLimit)return fail();socket.send(data)}}catch(e){return fail()}
  pending.length=0;pendingBytes=0;
 };
 socket.onmessage=e=>{if(closed)return;if(!(e.data instanceof ArrayBuffer)||!e.data.byteLength||e.data.byteLength>cfg.batchLimit)return fail();try{sendToApp(e.data)}catch(err){return fail()}};
 socket.onerror=()=>{};socket.onclose=()=>{if(!closed)fail()};
}
function fromApp(data){
 if(closed)return;
 if(data instanceof ArrayBuffer){
  if(!data.byteLength||data.byteLength>cfg.batchLimit)return fail();
  try{splitFrames(data)}catch(err){return fail()}
  if(!creating){creating=true;connectTimer=setTimeout(fail,cfg.connectTimeout);createSession(data);return}
  if(!sessionToken||!socket||socket.readyState!==WebSocket.OPEN){if(pending.length>=cfg.maxPendingItems||pendingBytes+data.byteLength>cfg.batchLimit)return fail();pending.push(data);pendingBytes+=data.byteLength;return}
  if(socket.bufferedAmount+data.byteLength>cfg.batchLimit)return fail();
  try{socket.send(data)}catch(err){fail()}
 }else if(data&&data.t==='close')close(true);
}
function activate(next){port=next;port.onmessage=e=>fromApp(e.data);port.start&&port.start();status('connecting')}
const native=globalThis.TelegramWebProxy;
if(/^[A-Za-z0-9_-]{43}$/.test(nonce)&&native&&typeof native.postMessage==='function'){
 const adapter={onmessage:null,start(){},close(){native.onmessage=null},postMessage(value){
  if(value instanceof ArrayBuffer){for(const frame of splitFrames(value))native.postMessage(frame)}
  else native.postMessage(JSON.stringify(value));
 }};
 native.onmessage=e=>{let d=e.data;if(typeof d==='string'){try{d=JSON.parse(d)}catch(err){return}}adapter.onmessage&&adapter.onmessage({data:d})};
 activate(adapter);native.postMessage(JSON.stringify({t:'tproxy-android-init',v:1,nonce}));
}
addEventListener('message',e=>{
 if(closed||port||e.source!==parent||!e.data||e.data.t!=='tproxy-init'||e.data.v!==1||e.ports.length!==1)return;
 try{const u=new URL(e.origin);if(u.protocol!=='http:'||u.hostname!=='127.0.0.1'||!u.port)return}catch(err){return}
 activate(e.ports[0]);
});
function close(notify){if(closed)return;closed=true;clearTimeout(connectTimer);connectTimer=null;bootstrapAbort.abort();pending.length=0;pendingBytes=0;try{socket&&socket.close()}catch(e){}if(notify&&sessionToken)fetch(cfg.origin+'/api/v1/session',{method:'DELETE',headers:{Authorization:'Bearer '+sessionToken},keepalive:true,mode:'same-origin',redirect:'error',cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer'}).catch(()=>{});try{port&&port.close()}catch(e){}}
addEventListener('pagehide',()=>close(true),{once:true});
})();
</script></body></html>`;
  return new Response(html, {
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store',
      'Content-Security-Policy': `default-src 'none'; script-src 'nonce-${scriptNonce}'; connect-src https://${host} wss://${host}; style-src 'none'; img-src 'none'; object-src 'none'; worker-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors http://127.0.0.1:*; sandbox allow-same-origin allow-scripts`,
      'Referrer-Policy': 'no-referrer',
      'X-Content-Type-Options': 'nosniff',
      'Permissions-Policy': 'camera=(), microphone=(), geolocation=()'
    }
  });
}

// ============================================================================
// Public Share Page (AMOLED Neon Green, Zero Emojis)
// ============================================================================
function tgpPublicPage(host: string, secret: string, name: string): Response {
  const safeHost = tgpEscapeHtml(tgpCanonicalHost(host));
  const safeSecret = String(secret || '').replace(/[^0-9a-f]/gi, '').toLowerCase();
  const safeName = tgpEscapeHtml(name || 'MiLi-Telegram-Proxy');
  const telegramUrl = `https://t.me/webproxy?server=${encodeURIComponent(tgpCanonicalHost(host))}&secret=${encodeURIComponent(safeSecret)}`;
  const html = `<!doctype html><html lang="fa" dir="rtl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow">
<meta name="theme-color" content="#000000">
<title>${safeName} | MiLi WebProxy</title><style>
:root{color-scheme:dark;--bg:#000000;--panel:#050f08;--line:#143d24;--neon:#00ff66;--text:#e8f5ec;--muted:#7a9984}
*{box-sizing:border-box}html,body{margin:0;min-height:100vh;background:var(--bg);color:var(--text);font:14px/1.65 Vazirmatn,system-ui,sans-serif}
.wrap{width:min(580px,calc(100% - 24px));margin:0 auto;padding:28px 0 40px}
.top{display:flex;justify-content:space-between;align-items:center;gap:14px;margin-bottom:18px;padding:14px 16px;background:var(--panel);border:1px solid var(--line);border-radius:16px}
.brand{display:flex;gap:12px;align-items:center}
.mark{width:40px;height:40px;display:grid;place-items:center;border-radius:12px;background:#081c0f;color:var(--neon)}
.mark svg{width:22px;height:22px}
.brand h1{font-size:15px;margin:0;font-weight:700}.brand p{font-size:12px;color:var(--muted);margin:2px 0 0}
.state{display:flex;align-items:center;gap:6px;color:var(--neon);font-size:12px;font-weight:600}
.state i{width:8px;height:8px;border-radius:50%;background:var(--neon);box-shadow:0 0 10px var(--neon)}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.card{background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:14px 16px}
.wide{grid-column:1/-1}.label{font-size:12px;color:var(--muted);margin-bottom:6px}
.value{font-size:13px;word-break:break-all;direction:ltr;text-align:left;font-family:ui-monospace,Menlo,monospace}
.row{display:flex;gap:8px;align-items:center}.row .value{flex:1;min-width:0}
.btn{height:38px;border:1px solid var(--line);background:#07170d;color:var(--text);border-radius:10px;padding:0 14px;font:600 12.5px Vazirmatn,system-ui,sans-serif;cursor:pointer;text-decoration:none;display:inline-flex;align-items:center;justify-content:center;gap:8px;transition:transform .16s,border-color .2s,box-shadow .2s}
.btn:hover{border-color:var(--neon)}.btn:active{transform:scale(.97)}
.btn.primary{background:var(--neon);border-color:var(--neon);color:#021208;box-shadow:0 0 18px rgba(0,255,102,.42);animation:pulse 2.2s infinite}
@keyframes pulse{0%,100%{box-shadow:0 0 12px rgba(0,255,102,.38)}50%{box-shadow:0 0 24px rgba(0,255,102,.72)}}
.actions{display:flex;gap:10px;flex-wrap:wrap;margin-top:14px}
.footer{text-align:center;color:var(--muted);font-size:11px;margin-top:22px}
</style></head><body><main class="wrap">
<header class="top"><div class="brand"><div class="mark"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4 20-7z"/></svg></div><div><h1>${safeName}</h1><p>Telegram MTProto WebProxy</p></div></div><div class="state"><i></i>Online</div></header>
<section class="grid">
<div class="card"><div class="label">Host</div><div class="value">${safeHost}</div></div>
<div class="card"><div class="label">Port</div><div class="value">443</div></div>
<div class="card wide"><div class="label">Secret</div><div class="row"><div class="value" id="secret">${safeSecret}</div><button class="btn" onclick="copyText('${safeSecret}',this)">Copy</button></div></div>
<div class="card wide"><div class="label">Telegram WebProxy Link</div><div class="row"><div class="value">${telegramUrl}</div><button class="btn" onclick="copyText('${telegramUrl}',this)">Copy Link</button></div>
<div class="actions"><button class="btn primary" id="openProxy">Connect in Telegram</button><a class="btn" href="/healthz">Health Check</a></div></div>
</section>
<div class="footer">${safeName} · MiLiOS Edge</div></main>
<script>const tg=${JSON.stringify(telegramUrl)};document.getElementById("openProxy").onclick=function(){location.href=tg};function copyText(v,b){if(!v)return;var done=function(){var o=b.textContent;b.textContent="Copied";setTimeout(function(){b.textContent=o},1200)};if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(v).then(done).catch(function(){})}else{var a=document.createElement("textarea");a.value=v;a.style.position="fixed";a.style.opacity="0";document.body.appendChild(a);a.select();try{document.execCommand("copy");done()}catch(e){}a.remove()}}</script>
</body></html>`;
  return new Response(html, {
    status: 200,
    headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' }
  });
}

// ============================================================================
// Public Protocol Handlers (Bridge, Session, WS, Healthz, Share Page)
// ============================================================================
export async function handleTelegramProxyGenericRequest(
  request: Request,
  env: Env,
  url: URL
): Promise<Response | null> {
  const path = url.pathname;
  if (path !== '/' && path !== '/healthz') return null;
  const config = await tgpGetConfig(env);
  if (!config.active) return null;
  const expectedHost = tgpCanonicalHost(url.hostname);

  if (path === '/healthz') {
    if (request.method !== 'GET' && request.method !== 'HEAD') return null;
    return tgpJson({ ok: true, carrier: 'websocket', relay: 'direct-telegram-dc', name: config.name }, 200);
  }
  if (request.method !== 'GET' && request.method !== 'HEAD') return null;

  const capability = tgpExactBridgeQuery(url);
  if (capability) {
    if (!(await tgpCapabilityMatches(capability, expectedHost, config.secret))) return tgpCamouflage();
    const bootstrap = await tgpCreateBootstrap(config.secret);
    return tgpBridgePage(expectedHost, bootstrap);
  }
  if (tgpExactTelegramQuery(url, expectedHost, config.secret)) {
    return tgpPublicPage(expectedHost, config.secret, config.name);
  }
  return null;
}

export async function handleTelegramProxyWs(
  request: Request,
  env: Env,
  ctx: ExecutionContext,
  url: URL
): Promise<Response> {
  const config = await tgpGetConfig(env);
  if (!config.active) return tgpCamouflage();
  tgpTrackTraffic(env, ctx, 0, true);
  const expectedHost = tgpCanonicalHost(url.hostname);
  const protocols = (request.headers.get('Sec-WebSocket-Protocol') || '').split(',').map((v) => v.trim());
  const protocol = protocols.find((v) => v.startsWith('tproxy-v1.'));
  const token = protocol ? protocol.slice('tproxy-v1.'.length) : '';
  if (!token || !(await tgpVerifySessionToken(expectedHost, token, config.secret))) return tgpCamouflage();

  const pair = new WebSocketPair();
  const client = pair[0];
  const server = pair[1];
  server.accept();
  const session = new TgpRelaySession(ctx, env, server, config.secret);
  server.addEventListener('message', (event) => session.enqueueMessage(event.data));
  server.addEventListener('close', () => session.shutdown());
  server.addEventListener('error', () => session.shutdown());
  return new Response(null, {
    status: 101,
    webSocket: client,
    headers: protocol ? { 'Sec-WebSocket-Protocol': protocol } : {}
  } as any);
}

export async function handleTelegramProxySessionRequest(
  request: Request,
  env: Env,
  ctx: ExecutionContext,
  url: URL
): Promise<Response> {
  const config = await tgpGetConfig(env);
  if (!config.active) return tgpCamouflage();
  const expectedHost = tgpCanonicalHost(url.hostname);

  if (request.method === 'DELETE') {
    const auth = request.headers.get('Authorization') || '';
    const token = auth.startsWith('Bearer ') ? auth.slice(7) : '';
    if (!(await tgpVerifySessionToken(expectedHost, token, config.secret))) return tgpCamouflage();
    return new Response(null, { status: 204, headers: { 'Cache-Control': 'no-store' } });
  }
  const ct = request.headers.get('Content-Type') || '';
  if (request.method !== 'POST' || !/^application\/octet-stream(?:\s*;.*)?$/i.test(ct)) return tgpCamouflage();
  if (request.headers.has('Cookie')) return tgpCamouflage();
  const auth = request.headers.get('Authorization') || '';
  const bootstrap = auth.startsWith('Bearer ') ? auth.slice(7) : '';
  if (!bootstrap || !(await tgpVerifyBootstrap(bootstrap, config.secret))) return tgpCamouflage();
  const hello = await tgpReadHello(request);
  if (!tgpIsHello(hello)) return tgpCamouflage();

  const sessionToken = await tgpCreateSessionToken(expectedHost, config.secret);
  tgpMarkActive(env, ctx);
  tgpTrackTraffic(env, ctx, 0, true);
  const welcome = tgpEncodeFrame(TGP_FRAME.WELCOME, 0);
  return new Response(welcome.buffer as ArrayBuffer, {
    status: 200,
    headers: {
      'Cache-Control': 'no-store',
      'Content-Type': 'application/octet-stream',
      'X-Session-Token': sessionToken,
      'X-Carrier-Mode': 'websocket',
      'X-Down-Cursor': '0'
    }
  });
}

// ============================================================================
// Admin API (/api/telegram-proxy/*)
// ============================================================================
export async function handleTelegramProxyAdminApi(
  request: Request,
  env: Env,
  url: URL,
  action: string
): Promise<Response> {
  if (action === 'status' && request.method === 'GET') {
    return tgpJson(await tgpStatusPayload(env, url));
  }

  if (action === 'save' && request.method === 'POST') {
    const body = (await request.json().catch(() => ({}))) as { name?: string; secret?: string };
    const name = String(body.name || '').trim().slice(0, 60) || 'MiLi-Telegram-Proxy';
    let secret = String(body.secret || '').trim().toLowerCase();
    if (!secret) secret = tgpRandomHex(16);
    if (!tgpIsValidSecret(secret)) {
      return tgpJson({ ok: false, success: false, error: 'Secret must be 32 hex chars (optionally prefixed with dd)' }, 400);
    }
    const ok = await tgpSaveRow(env, { name, secret, status: 'active', enabled: 1 });
    if (!ok) return tgpJson({ ok: false, success: false, error: 'Database write failed' }, 500);
    const host = tgpCanonicalHost(url.hostname);
    return tgpJson({
      ok: true,
      success: true,
      name,
      secret,
      host,
      port: 443,
      telegramUrl: `https://t.me/webproxy?server=${encodeURIComponent(host)}&secret=${encodeURIComponent(secret)}`,
      publicUrl: `${url.origin}/?server=${encodeURIComponent(host)}&secret=${encodeURIComponent(secret)}`
    });
  }

  if (action === 'update-secret' && request.method === 'POST') {
    const body = (await request.json().catch(() => ({}))) as { secret?: string };
    const secret = String(body.secret || '').trim().toLowerCase();
    if (!tgpIsValidSecret(secret)) {
      return tgpJson({ ok: false, success: false, error: 'Secret must be 32 hex chars (optionally prefixed with dd)' }, 400);
    }
    const ok = await tgpSaveRow(env, { secret });
    if (!ok) return tgpJson({ ok: false, success: false, error: 'Database write failed' }, 500);
    const host = tgpCanonicalHost(url.hostname);
    return tgpJson({
      ok: true,
      success: true,
      secret,
      telegramUrl: `https://t.me/webproxy?server=${encodeURIComponent(host)}&secret=${encodeURIComponent(secret)}`,
      publicUrl: `${url.origin}/?server=${encodeURIComponent(host)}&secret=${encodeURIComponent(secret)}`
    });
  }

  if (action === 'toggle' && request.method === 'POST') {
    const body = (await request.json().catch(() => ({}))) as { enabled?: boolean };
    const willEnable = Boolean(body.enabled);
    const ok = await tgpSaveRow(env, { enabled: willEnable ? 1 : 0, status: willEnable ? 'active' : 'stopped' });
    if (!ok) return tgpJson({ ok: false, success: false, error: 'Database write failed' }, 500);
    return tgpJson({ ok: true, success: true, enabled: willEnable, status: willEnable ? 'active' : 'stopped' });
  }

  if (action === 'reset-stats' && request.method === 'POST') {
    TGP_MEM.pendingBytes = 0;
    TGP_MEM.pendingReqs = 0;
    TGP_MEM.lastStatsFetch = 0;
    TGP_MEM.dbStats = { traffic: 0, reqTotal: 0, reqToday: 0, date: '', lastSeen: TGP_MEM.lastActivity };
    if (TGP_MEM.row) {
      TGP_MEM.row.traffic_total = 0;
      TGP_MEM.row.req_total = 0;
      TGP_MEM.row.req_today = 0;
      TGP_MEM.row.req_date = '';
    }
    if (env.DB) {
      try {
        await env.DB.prepare(
          `UPDATE telegram_proxy SET traffic_total = 0, req_total = 0, req_today = 0, req_date = '', updated_at = ? WHERE id = 1`
        )
          .bind(Date.now())
          .run();
      } catch {}
    }
    return tgpJson({ ok: true, success: true });
  }

  if (action === 'delete' && request.method === 'POST') {
    if (env.DB) {
      try {
        await env.DB.prepare('DELETE FROM telegram_proxy WHERE id = 1').run();
      } catch {}
    }
    TGP_MEM.row = null;
    TGP_MEM.lastFetch = 0;
    TGP_MEM.lastStatsFetch = 0;
    TGP_MEM.activeSessions = 0;
    TGP_MEM.lastActivity = 0;
    TGP_MEM.pendingBytes = 0;
    TGP_MEM.pendingReqs = 0;
    TGP_MEM.dbStats = { traffic: 0, reqTotal: 0, reqToday: 0, date: '', lastSeen: 0 };
    return tgpJson({ ok: true, success: true });
  }

  return tgpJson({ ok: false, success: false, error: 'Telegram proxy route not found' }, 404);
}
