import { D1Database, Env, PanelSettings, ProxyPoolEntry, UserRecord } from './types';
import { CURATED_CLEAN_IPV4, DEFAULT_PROXY_POOL } from './proxy-data';
import { AI_RESTRICTED_COUNTRIES, AI_SAFE_AUTO_COUNTRIES, ensureMeshCatalogLoaded, getAntiSanctionProxyIps, getCountryDynamicProxies, getGlobalDynamicProxies, isCloudflareAnycastIp, resolveMeshToken } from './ip-sources';
import { randomHex } from './crypto';

export const DEFAULT_SETTINGS: PanelSettings = {
  theme: 'emerald',
  ui_mode: 'expressive',
  camouflage_mode: 'status',
  camouflage_url: '',
  panel_path: '/mili',
  sub_path: '/sub',
  default_proxy_country: 'AUTO',
  default_clean_ips: [...CURATED_CLEAN_IPV4.filter((x) => isCloudflareAnycastIp(x.host)).slice(0, 8).map((x) => `${x.host}:${x.port}`), 'cloudflare.182682.xyz', 'cf.090227.xyz', 'www.speedtest.net'].join('\n'),
  fragment_length: '10-20',
  fragment_interval: '10-20',
  fragment_packets: 'tlshello',
  default_ports: '443,2053,2083,8443,80,2086,2095',
  ech_domain: 'cloudflare-ech.com',
  doh_url: 'https://cloudflare-dns.com/dns-query',
  tg_proxy_enabled: '0',
  tg_proxy_secret: '',
  anti_abuse_strict: '1',
  cf_account_id: '',
  cf_api_token: '',
  worker_name: '',
  allow_preferred_api: '0',
  nat64_enabled: '0',
  nat64_prefix: '2602:fc59:b0:64::',
  ws_early_data: '2048',
  node_prefix: 'MiLi',
  max_sub_nodes: '64',
  block_scanners: '1',
  worker_egress_region: 'AUTO',
  auto_prune_dead: '1',
  auto_heal_proxy: '1'
};

// In-isolate safety caches & memory fallback (prevents Error 1101 when D1 is unbound)
let schemaInitialized = false;
const memSettings = new Map<string, string>();
const memUsers = new Map<string, UserRecord>();
let memAutoId = 1;
const trafficBuffer = new Map<string, { bytes: number; lastFlush: number }>();

const SCHEMA_STATEMENTS = [
  `CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    uuid TEXT UNIQUE NOT NULL,
    protocol TEXT DEFAULT 'both',
    limit_gb REAL DEFAULT 50,
    used_bytes INTEGER DEFAULT 0,
    expiry_ts INTEGER DEFAULT 0,
    is_active INTEGER DEFAULT 1,
    proxy_country TEXT DEFAULT 'AUTO',
    custom_proxy_ip TEXT DEFAULT '',
    clean_ips TEXT DEFAULT '',
    ports TEXT DEFAULT '443,8443,2053,2083',
    fragment_enabled INTEGER DEFAULT 0,
    ech_enabled INTEGER DEFAULT 0,
    note TEXT DEFAULT '',
    created_at INTEGER DEFAULT 0,
    last_seen INTEGER DEFAULT 0,
    extra_cfg TEXT DEFAULT '{}'
  )`,
  `CREATE TABLE IF NOT EXISTS settings (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS proxy_pool (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    address TEXT UNIQUE NOT NULL,
    country TEXT NOT NULL,
    latency_ms INTEGER DEFAULT 0,
    is_healthy INTEGER DEFAULT 1,
    updated_at INTEGER DEFAULT 0
  )`,
  `CREATE TABLE IF NOT EXISTS panel_metrics (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    req_date TEXT DEFAULT '',
    req_today INTEGER DEFAULT 0,
    req_total INTEGER DEFAULT 0,
    bytes_today INTEGER DEFAULT 0,
    updated_at INTEGER DEFAULT 0
  )`,
  `CREATE TABLE IF NOT EXISTS telegram_proxy (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    name TEXT DEFAULT '',
    secret TEXT DEFAULT '',
    status TEXT DEFAULT 'not_created',
    enabled INTEGER DEFAULT 0,
    last_seen INTEGER DEFAULT 0,
    traffic_total INTEGER DEFAULT 0,
    req_total INTEGER DEFAULT 0,
    req_today INTEGER DEFAULT 0,
    req_date TEXT DEFAULT '',
    created_at INTEGER DEFAULT 0,
    updated_at INTEGER DEFAULT 0
  )`,
  `CREATE INDEX IF NOT EXISTS idx_users_uuid ON users(uuid)`,
  `CREATE INDEX IF NOT EXISTS idx_proxy_country ON proxy_pool(country, is_healthy)`
];

export function resolveD1(env: Env): D1Database | undefined {
  if (env.DB && typeof (env.DB as unknown as { prepare?: unknown }).prepare === 'function') {
    return env.DB;
  }
  if (!env || typeof env !== 'object') return undefined;
  for (const val of Object.values(env as unknown as Record<string, unknown>)) {
    if (
      val &&
      typeof val === 'object' &&
      typeof (val as { prepare?: unknown }).prepare === 'function' &&
      typeof (val as { batch?: unknown }).batch === 'function'
    ) {
      env.DB = val as D1Database;
      return env.DB;
    }
  }
  return undefined;
}

export async function ensureSchema(env: Env): Promise<{ mode: 'd1' | 'kv' | 'memory'; ok: boolean }> {
  resolveD1(env);
  if (!env.DB) {
    return { mode: env.KV ? 'kv' : 'memory', ok: true };
  }
  if (schemaInitialized) {
    return { mode: 'd1', ok: true };
  }
  try {
    // Self-healing check: if users or proxy_pool was pre-created with an older/incompatible schema, repair it cleanly
    try {
      const uCols = await env.DB.prepare(`PRAGMA table_info(users)`).all<{ name: string }>();
      const uNames = new Set((uCols.results || []).map((c) => c.name));
      if (uNames.size > 0 && (!uNames.has('id') || !uNames.has('limit_gb'))) {
        await env.DB.prepare(`DROP TABLE IF EXISTS users`).run();
      } else if (uNames.size > 0) {
        const expectedCols: Array<[string, string]> = [
          ['clean_ips', "TEXT DEFAULT ''"],
          ['ports', "TEXT DEFAULT '443,8443,2053,2083'"],
          ['fragment_enabled', 'INTEGER DEFAULT 0'],
          ['ech_enabled', 'INTEGER DEFAULT 0'],
          ['last_seen', 'INTEGER DEFAULT 0'],
          ['extra_cfg', "TEXT DEFAULT '{}'"]
        ];
        for (const [col, def] of expectedCols) {
          if (!uNames.has(col)) {
            await env.DB.prepare(`ALTER TABLE users ADD COLUMN ${col} ${def}`).run().catch(() => {});
          }
        }
      }
      const pCols = await env.DB.prepare(`PRAGMA table_info(proxy_pool)`).all<{ name: string }>();
      const pNames = new Set((pCols.results || []).map((c) => c.name));
      if (pNames.size > 0 && !pNames.has('updated_at')) {
        await env.DB.prepare(`DROP TABLE IF EXISTS proxy_pool`).run();
      }
    } catch {}

    const stmts = SCHEMA_STATEMENTS.map((sql) => env.DB!.prepare(sql));
    await env.DB.batch(stmts);
    schemaInitialized = true;
    return { mode: 'd1', ok: true };
  } catch (err) {
    // Retry statement-by-statement for older D1 compatibility without throwing 1101
    try {
      for (const sql of SCHEMA_STATEMENTS) {
        await env.DB.prepare(sql).run();
      }
      schemaInitialized = true;
      return { mode: 'd1', ok: true };
    } catch {
      return { mode: env.KV ? 'kv' : 'memory', ok: false };
    }
  }
}

/**
 * Atomic chunked D1 seeding for the curated ProxyIP pool.
 * Splits into 40-row atomic batches so D1 never hits statement/payload limits.
 */
export async function atomicSeedProxyPool(
  env: Env,
  customEntries?: Array<{ address: string; country: string }>
): Promise<{ inserted: number; total: number; mode: string }> {
  const status = await ensureSchema(env);
  const now = Date.now();
  const list: Array<{ address: string; country: string }> = customEntries && customEntries.length > 0
    ? customEntries
    : Object.entries(DEFAULT_PROXY_POOL).flatMap(([country, addrs]) =>
        addrs.map((address) => ({ address, country }))
      );

  if (status.mode !== 'd1' || !env.DB) {
    return { inserted: list.length, total: list.length, mode: status.mode };
  }

  const CHUNK_SIZE = 40;
  let inserted = 0;
  for (let i = 0; i < list.length; i += CHUNK_SIZE) {
    const chunk = list.slice(i, i + CHUNK_SIZE);
    const stmts = chunk.map((item) =>
      env.DB!.prepare(
        `INSERT OR IGNORE INTO proxy_pool (address, country, latency_ms, is_healthy, updated_at) VALUES (?, ?, 0, 1, ?)`
      ).bind(item.address, item.country, now)
    );
    try {
      await env.DB.batch(stmts);
      inserted += chunk.length;
    } catch {
      // Continue safely on partial contention
    }
  }
  return { inserted, total: list.length, mode: 'd1' };
}

export async function getSetting(env: Env, key: string): Promise<string | null> {
  await ensureSchema(env);
  if (env.DB) {
    try {
      const row = await env.DB.prepare(`SELECT value FROM settings WHERE key = ?`).bind(key).first<{ value: string }>();
      if (row && typeof row.value === 'string') return row.value;
    } catch {}
  }
  if (env.KV) {
    try {
      const val = await env.KV.get(`setting:${key}`, 'text');
      if (val !== null) return val;
    } catch {}
  }
  return memSettings.get(key) ?? null;
}

export async function setSetting(env: Env, key: string, value: string): Promise<void> {
  await ensureSchema(env);
  memSettings.set(key, value);
  if (env.DB) {
    try {
      await env.DB.prepare(
        `INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value`
      ).bind(key, value).run();
    } catch {}
  }
  if (env.KV) {
    try {
      await env.KV.put(`setting:${key}`, value);
    } catch {}
  }
}

export async function getAllSettings(env: Env): Promise<PanelSettings> {
  await ensureSchema(env);
  const merged: Record<string, string> = { ...DEFAULT_SETTINGS };
  if (env.PANEL_PATH) merged.panel_path = env.PANEL_PATH;
  if (env.SUB_PATH) merged.sub_path = env.SUB_PATH;
  if (env.CAMOUFLAGE_MODE) merged.camouflage_mode = env.CAMOUFLAGE_MODE;
  if (env.CAMOUFLAGE_URL) merged.camouflage_url = env.CAMOUFLAGE_URL;
  if (env.DEFAULT_PROXY_COUNTRY) merged.default_proxy_country = env.DEFAULT_PROXY_COUNTRY;
  if (env.CF_ACCOUNT_ID) merged.cf_account_id = env.CF_ACCOUNT_ID;
  if (env.CF_API_TOKEN) merged.cf_api_token = env.CF_API_TOKEN;
  if (env.WORKER_NAME) merged.worker_name = env.WORKER_NAME;

  if (env.DB) {
    try {
      const { results } = await env.DB.prepare(`SELECT key, value FROM settings`).all<{ key: string; value: string }>();
      for (const r of results || []) {
        if (r.key in merged) merged[r.key] = r.value;
      }
    } catch {}
  } else {
    for (const [k, v] of memSettings.entries()) {
      if (k in merged) merged[k] = v;
    }
  }
  return merged as unknown as PanelSettings;
}

export async function setSettingsBulk(env: Env, updates: Record<string, string>): Promise<void> {
  await ensureSchema(env);
  const entries = Object.entries(updates).filter(([, v]) => typeof v === 'string');
  for (const [k, v] of entries) memSettings.set(k, v);
  if (env.DB && entries.length > 0) {
    try {
      const stmts = entries.map(([k, v]) =>
        env.DB!.prepare(
          `INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value`
        ).bind(k, v)
      );
      await env.DB.batch(stmts);
    } catch {}
  }
}

export async function getSessionSecret(env: Env): Promise<string> {
  if (env.SESSION_SECRET && env.SESSION_SECRET.length >= 16) return env.SESSION_SECRET;
  const existing = await getSetting(env, '__session_secret');
  if (existing && existing.length >= 16) return existing;
  const created = randomHex(32);
  await setSetting(env, '__session_secret', created);
  return created;
}

export async function listUsers(env: Env): Promise<UserRecord[]> {
  await ensureSchema(env);
  if (env.DB) {
    try {
      const { results } = await env.DB.prepare(`SELECT * FROM users ORDER BY id DESC`).all<UserRecord>();
      return results || [];
    } catch {}
  }
  return Array.from(memUsers.values()).sort((a, b) => b.id - a.id);
}

export async function getUserByUuid(env: Env, uuid: string): Promise<UserRecord | null> {
  await ensureSchema(env);
  if (env.DB) {
    try {
      const row = await env.DB.prepare(`SELECT * FROM users WHERE uuid = ?`).bind(uuid).first<UserRecord>();
      return row || null;
    } catch {}
  }
  for (const u of memUsers.values()) {
    if (u.uuid === uuid) return u;
  }
  return null;
}

export async function getUserById(env: Env, id: number): Promise<UserRecord | null> {
  await ensureSchema(env);
  if (env.DB) {
    try {
      const row = await env.DB.prepare(`SELECT * FROM users WHERE id = ?`).bind(id).first<UserRecord>();
      return row || null;
    } catch {}
  }
  for (const u of memUsers.values()) {
    if (u.id === id) return u;
  }
  return null;
}

export async function createUser(env: Env, user: Omit<UserRecord, 'id'>): Promise<UserRecord> {
  await ensureSchema(env);
  if (env.DB) {
    const runInsert = () => env.DB!.prepare(
      `INSERT INTO users (username, uuid, protocol, limit_gb, used_bytes, expiry_ts, is_active, proxy_country, custom_proxy_ip, clean_ips, ports, fragment_enabled, ech_enabled, note, created_at, last_seen, extra_cfg)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).bind(
      user.username, user.uuid, user.protocol, user.limit_gb, user.used_bytes,
      user.expiry_ts, user.is_active, user.proxy_country, user.custom_proxy_ip,
      user.clean_ips, user.ports, user.fragment_enabled, user.ech_enabled,
      user.note, user.created_at, user.last_seen, user.extra_cfg || '{}'
    ).run();
    try {
      await runInsert();
    } catch (e: unknown) {
      if (/no such (column|table)/i.test(e instanceof Error ? e.message : '')) {
        schemaInitialized = false;
        await ensureSchema(env);
        await runInsert();
      } else {
        throw e;
      }
    }
    const created = await getUserByUuid(env, user.uuid);
    if (created) return created;
  }
  const rec: UserRecord = { id: memAutoId++, ...user };
  memUsers.set(rec.uuid, rec);
  return rec;
}

export async function updateUser(env: Env, id: number, patch: Partial<UserRecord>): Promise<UserRecord | null> {
  await ensureSchema(env);
  const existing = await getUserById(env, id);
  if (!existing) return null;
  const merged: UserRecord = { ...existing, ...patch, id };
  if (env.DB) {
    const runUpdate = () => env.DB!.prepare(
      `UPDATE users SET username=?, protocol=?, limit_gb=?, used_bytes=?, expiry_ts=?, is_active=?, proxy_country=?, custom_proxy_ip=?, clean_ips=?, ports=?, fragment_enabled=?, ech_enabled=?, note=?, extra_cfg=? WHERE id=?`
    ).bind(
      merged.username, merged.protocol, merged.limit_gb, merged.used_bytes,
      merged.expiry_ts, merged.is_active, merged.proxy_country, merged.custom_proxy_ip,
      merged.clean_ips, merged.ports, merged.fragment_enabled, merged.ech_enabled,
      merged.note, merged.extra_cfg || '{}', id
    ).run();
    try {
      await runUpdate();
    } catch (e: unknown) {
      if (/no such (column|table)/i.test(e instanceof Error ? e.message : '')) {
        schemaInitialized = false;
        await ensureSchema(env);
        await runUpdate();
      } else {
        throw e;
      }
    }
  } else {
    memUsers.set(merged.uuid, merged);
  }
  return merged;
}

export async function deleteUser(env: Env, id: number): Promise<boolean> {
  await ensureSchema(env);
  if (env.DB) {
    try {
      const u = await env.DB.prepare(`SELECT uuid, used_bytes FROM users WHERE id = ?`).bind(id).first<{ uuid: string; used_bytes: number }>();
      if (u) {
        const pending = trafficBuffer.get(u.uuid)?.bytes || 0;
        trafficBuffer.delete(u.uuid);
        const keepBytes = Math.max(0, Number(u.used_bytes || 0) + pending);
        if (keepBytes > 0) {
          await env.DB.prepare(
            `INSERT INTO settings (key, value) VALUES ('deleted_used_bytes', ?)
             ON CONFLICT(key) DO UPDATE SET value = CAST(COALESCE(CAST(value AS INTEGER), 0) + ? AS TEXT)`
          ).bind(String(keepBytes), keepBytes).run();
        }
      }
    } catch {}
    await env.DB.prepare(`DELETE FROM users WHERE id = ?`).bind(id).run();
    return true;
  }
  for (const [k, v] of memUsers.entries()) {
    if (v.id === id) {
      const pending = trafficBuffer.get(v.uuid)?.bytes || 0;
      trafficBuffer.delete(v.uuid);
      const prevDel = Number(memSettings.get('deleted_used_bytes') || 0);
      memSettings.set('deleted_used_bytes', String(prevDel + Math.max(0, Number(v.used_bytes || 0) + pending)));
      memUsers.delete(k);
      return true;
    }
  }
  return false;
}

/**
 * Debounced traffic accounting to protect D1 from excessive write IOPS and prevent CPU 1101 spikes.
 */
export const CF_DAILY_REQUEST_LIMIT = 100000;
export const REQUESTS_PER_GB = 1024; // ~10 GB ≈ 10,240 Worker requests (blended WS/XHTTP flows)

const metricsBuffer = {
  date: '',
  pendingReq: 0,
  pendingBytes: 0,
  lastFlush: 0,
  memReqToday: 0,
  memReqTotal: 0,
  memBytesToday: 0
};

function utcDateKey(): string {
  return new Date().toISOString().slice(0, 10);
}

export async function recordPanelRequest(
  env: Env,
  deltaReq = 1,
  deltaBytes = 0,
  force = false
): Promise<void> {
  if (deltaReq <= 0 && deltaBytes <= 0 && !force) return;
  const today = utcDateKey();
  const now = Date.now();
  if (metricsBuffer.date !== today) {
    metricsBuffer.date = today;
    metricsBuffer.memReqToday = 0;
    metricsBuffer.memBytesToday = 0;
  }
  metricsBuffer.pendingReq += Math.max(0, deltaReq);
  metricsBuffer.pendingBytes += Math.max(0, deltaBytes);
  metricsBuffer.memReqToday += Math.max(0, deltaReq);
  metricsBuffer.memReqTotal += Math.max(0, deltaReq);
  metricsBuffer.memBytesToday += Math.max(0, deltaBytes);

  resolveD1(env);
  if (!env.DB) return;
  const shouldFlush =
    force ||
    metricsBuffer.pendingReq >= 200 ||
    metricsBuffer.pendingBytes >= 16777216 ||
    now - metricsBuffer.lastFlush >= 90000;
  if (!shouldFlush) return;

  const reqToWrite = metricsBuffer.pendingReq;
  const bytesToWrite = metricsBuffer.pendingBytes;
  if (reqToWrite <= 0 && bytesToWrite <= 0) return;
  metricsBuffer.pendingReq = 0;
  metricsBuffer.pendingBytes = 0;
  metricsBuffer.lastFlush = now;

  try {
    await ensureSchema(env);
    await env.DB.prepare(
      `INSERT INTO panel_metrics (id, req_date, req_today, req_total, bytes_today, updated_at)
       VALUES (1, ?, ?, ?, ?, ?)
       ON CONFLICT(id) DO UPDATE SET
         req_today = CASE WHEN panel_metrics.req_date = excluded.req_date THEN panel_metrics.req_today + excluded.req_today ELSE excluded.req_today END,
         bytes_today = CASE WHEN panel_metrics.req_date = excluded.req_date THEN panel_metrics.bytes_today + excluded.bytes_today ELSE excluded.bytes_today END,
         req_total = panel_metrics.req_total + excluded.req_total,
         req_date = excluded.req_date,
         updated_at = excluded.updated_at`
    ).bind(today, reqToWrite, reqToWrite, bytesToWrite, now).run();
  } catch {}
}

export interface PanelMetricsSnapshot {
  req_date: string;
  req_today: number;
  req_total: number;
  bytes_today: number;
  daily_limit_requests: number;
  requests_per_gb: number;
  total_users: number;
  active_users: number;
  total_used_bytes: number;
  effective_daily_requests: number;
  estimated_total_requests: number;
  d1_reads: number;
  d1_writes: number;
  cf_live: boolean;
}

let cfUsageCache: { today: number; total: number; d1Reads: number; d1Writes: number; live: boolean } | null = null;
let cfUsageLastFetch = 0;
let cfUsageCacheDate = '';

async function fetchCfAnalytics(env: Env): Promise<{ today: number; total: number; d1Reads: number; d1Writes: number; live: boolean }> {
  const todayStr = utcDateKey();
  const nowTime = Date.now();
  if (cfUsageCache && cfUsageCacheDate === todayStr && (nowTime - cfUsageLastFetch) < 120_000) {
    return cfUsageCache;
  }
  const settings = await getAllSettings(env);
  const apiToken = (settings.cf_api_token && !settings.cf_api_token.startsWith('••') ? settings.cf_api_token : '') || env.CF_API_TOKEN || '';
  const accountId = settings.cf_account_id || env.CF_ACCOUNT_ID || '';
  if (!apiToken || !accountId) {
    return cfUsageCache || { today: 0, total: 0, d1Reads: 0, d1Writes: 0, live: false };
  }
  try {
    const now = new Date();
    const startOfDay = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate())).toISOString();
    const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000).toISOString();
    const q = `query {
      viewer {
        accounts(filter: {accountTag: "${accountId}"}) {
          today: workersInvocationsAdaptive(limit: 10, filter: {datetime_geq: "${startOfDay}"}) {
            sum { requests }
          }
          total: workersInvocationsAdaptive(limit: 10, filter: {datetime_geq: "${thirtyDaysAgo}"}) {
            sum { requests }
          }
          d1: d1AnalyticsAdaptiveGroups(limit: 10, filter: {datetime_geq: "${startOfDay}"}) {
            sum { rowsRead rowsWritten }
          }
        }
      }
    }`;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3000);
    const res = await fetch('https://api.cloudflare.com/client/v4/graphql', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + apiToken, 'Content-Type': 'application/json' },
      body: JSON.stringify({ query: q }),
      signal: controller.signal
    });
    clearTimeout(timer);
    if (!res.ok) return cfUsageCache || { today: 0, total: 0, d1Reads: 0, d1Writes: 0, live: false };
    const j = (await res.json()) as any;
    const acc = j?.data?.viewer?.accounts?.[0];
    const todayReqs = Number(acc?.today?.[0]?.sum?.requests || 0);
    const totalReqs = Number(acc?.total?.[0]?.sum?.requests || todayReqs);
    const d1Reads = Number(acc?.d1?.[0]?.sum?.rowsRead || 0);
    const d1Writes = Number(acc?.d1?.[0]?.sum?.rowsWritten || 0);
    cfUsageCache = { today: todayReqs, total: totalReqs, d1Reads, d1Writes, live: Boolean(acc) };
    cfUsageLastFetch = nowTime;
    cfUsageCacheDate = todayStr;
    return cfUsageCache;
  } catch {
    return cfUsageCache || { today: 0, total: 0, d1Reads: 0, d1Writes: 0, live: false };
  }
}

export async function getPanelMetrics(env: Env, preloadedUsers?: UserRecord[]): Promise<PanelMetricsSnapshot> {
  await ensureSchema(env);
  const today = utcDateKey();
  if (metricsBuffer.date !== today) {
    metricsBuffer.date = today;
    metricsBuffer.memReqToday = 0;
    metricsBuffer.memBytesToday = 0;
  }

  // Flush any pending metrics first so D1 reflects live hits immediately
  if (env.DB && (metricsBuffer.pendingReq > 0 || metricsBuffer.pendingBytes > 0)) {
    await recordPanelRequest(env, 0, 0, true);
  }

  const users = preloadedUsers || (await listUsers(env));
  let bufferedUserBytes = 0;
  for (const [, v] of trafficBuffer.entries()) bufferedUserBytes += v.bytes;

  let deletedUsedBytes = Number(memSettings.get('deleted_used_bytes') || 0);
  if (env.DB) {
    try {
      const delRow = await env.DB.prepare(`SELECT value FROM settings WHERE key = 'deleted_used_bytes'`).first<{ value: string }>();
      if (delRow) deletedUsedBytes = Number(delRow.value || 0);
    } catch {}
  }

  const totalUsedBytes = deletedUsedBytes + users.reduce((acc, u) => acc + (Number(u.used_bytes) || 0), 0) + bufferedUserBytes;
  const activeUsers = users.filter((u) => u.is_active === 1).length;

  let reqToday = metricsBuffer.memReqToday;
  let reqTotal = metricsBuffer.memReqTotal;
  let bytesToday = metricsBuffer.memBytesToday;

  if (env.DB) {
    try {
      const row = await env.DB.prepare(
        `SELECT req_date, req_today, req_total, bytes_today FROM panel_metrics WHERE id = 1`
      ).first<{ req_date: string; req_today: number; req_total: number; bytes_today: number }>();
      if (row) {
        reqToday = row.req_date === today ? Number(row.req_today || 0) : 0;
        reqTotal = Number(row.req_total || 0);
        bytesToday = row.req_date === today ? Number(row.bytes_today || 0) : 0;
      }
    } catch {}
  }

  // Reconcile with live Cloudflare GraphQL Analytics (live Worker + D1 reconciliation)
  const liveCf = await fetchCfAnalytics(env);
  if (liveCf.today > reqToday) {
    reqToday = liveCf.today;
    if (env.DB) {
      try {
        await env.DB.prepare(
          `INSERT INTO panel_metrics (id, req_date, req_today, req_total, bytes_today, updated_at)
           VALUES (1, ?, ?, ?, ?, ?)
           ON CONFLICT(id) DO UPDATE SET req_date = excluded.req_date, req_today = MAX(panel_metrics.req_today, excluded.req_today), updated_at = excluded.updated_at`
        ).bind(today, reqToday, Math.max(reqTotal, liveCf.total), bytesToday, Date.now()).run();
      } catch {}
    }
  }
  if (liveCf.total > reqTotal) {
    reqTotal = liveCf.total;
    if (env.DB) {
      try {
        await env.DB.prepare(
          `UPDATE panel_metrics SET req_total = MAX(req_total, ?), updated_at = ? WHERE id = 1`
        ).bind(reqTotal, Date.now()).run();
      } catch {}
    }
  }

  const effectiveDaily = reqToday + metricsBuffer.pendingReq;
  const estimatedTotal = Math.max(reqTotal + metricsBuffer.pendingReq, effectiveDaily);

  return {
    req_date: today,
    req_today: reqToday,
    req_total: reqTotal,
    bytes_today: bytesToday,
    daily_limit_requests: CF_DAILY_REQUEST_LIMIT,
    requests_per_gb: REQUESTS_PER_GB,
    total_users: users.length,
    active_users: activeUsers,
    total_used_bytes: totalUsedBytes,
    effective_daily_requests: effectiveDaily,
    estimated_total_requests: estimatedTotal,
    d1_reads: liveCf.d1Reads,
    d1_writes: liveCf.d1Writes,
    cf_live: liveCf.live
  };
}

export async function recordTraffic(env: Env, uuid: string, deltaBytes: number, force = false): Promise<void> {
  if (deltaBytes <= 0 && !force) return;
  const now = Date.now();
  const entry = trafficBuffer.get(uuid) || { bytes: 0, lastFlush: now };
  entry.bytes += deltaBytes;
  trafficBuffer.set(uuid, entry);

  if (!force && entry.bytes < 8388608 && now - entry.lastFlush < 60000) {
    return;
  }
  const toFlush = entry.bytes;
  entry.bytes = 0;
  entry.lastFlush = now;

  if (toFlush <= 0) return;

  if (env.DB) {
    try {
      await env.DB.prepare(
        `UPDATE users SET used_bytes = used_bytes + ?, last_seen = ? WHERE uuid = ?`
      ).bind(toFlush, now, uuid).run();
    } catch {}
  } else if (memUsers.has(uuid)) {
    const u = memUsers.get(uuid)!;
    u.used_bytes += toFlush;
    u.last_seen = now;
  }
  await recordPanelRequest(env, 0, toFlush, false);
}

export async function getProxyPool(env: Env, country?: string): Promise<ProxyPoolEntry[]> {
  await ensureSchema(env);
  if (env.DB) {
    try {
      const q = country && country !== 'ALL'
        ? env.DB.prepare(`SELECT * FROM proxy_pool WHERE country = ? AND is_healthy = 1 ORDER BY latency_ms ASC LIMIT 120`).bind(country.toUpperCase())
        : env.DB.prepare(`SELECT * FROM proxy_pool WHERE is_healthy = 1 ORDER BY country ASC, latency_ms ASC LIMIT 400`);
      const { results } = await q.all<ProxyPoolEntry>();
      if (results && results.length > 0) return results;
    } catch {}
  }
  // Fallback seamlessly to curated embedded pool
  const out: ProxyPoolEntry[] = [];
  const now = Date.now();
  for (const [cc, list] of Object.entries(DEFAULT_PROXY_POOL)) {
    if (country && country !== 'ALL' && cc !== country.toUpperCase()) continue;
    for (const address of list) {
      out.push({ address, country: cc, latency_ms: 0, is_healthy: 1, updated_at: now });
    }
  }
  return out;
}


function deterministicHash(seed: string): number {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export async function pickProxyFailoverChain(
  env: Env,
  preferredCountry: string,
  customProxyIp?: string,
  maxCandidates = 5,
  stickyKey = ''
): Promise<string[]> {
  const ccRaw = (preferredCountry || 'AUTO').toUpperCase();
  const isAutoMode = ccRaw === 'AUTO' || ccRaw === 'ALL' || ccRaw === 'MULTI';
  const multiSafeFirst = ccRaw.startsWith('MULTI:')
    ? (ccRaw.slice(6).split(',').map((x) => x.trim().toUpperCase()).find((x) => x && !AI_RESTRICTED_COUNTRIES.has(x)) || 'DE')
    : ccRaw;
  const cc = ccRaw.startsWith('MULTI:') ? multiSafeFirst : ccRaw;
  const autoCandidates = AI_SAFE_AUTO_COUNTRIES.slice(0, 5); // US, DE, NL, FI, GB
  const isSticky = stickyKey.trim().length > 0;
  const seedHash = isSticky ? deterministicHash(stickyKey.trim()) : 0;
  const pickIdx = (len: number, salt = 0) =>
    len <= 1 ? 0 : isSticky ? ((seedHash + salt * 31) >>> 0) % len : Math.floor(Math.random() * len);
  const effectiveCc = isAutoMode ? autoCandidates[pickIdx(autoCandidates.length, 1)] : cc;
  const chain: string[] = [];
  const pushUnique = (raw: string) => {
    const resolved = resolveMeshToken(raw);
    if (!resolved || resolved.length < 4 || chain.includes(resolved)) return;
    chain.push(resolved);
  };

  // Tier 1: Explicit user custom ProxyIP (supports ip:port#CC and mesh:XX tokens)
  if (customProxyIp && customProxyIp.trim().length > 3) {
    const parsed = customProxyIp
      .split(/[\n,]+/)
      .map((s) => s.trim())
      .filter(Boolean)
      .map((entry) => {
        const [rawAddr, rawTag] = entry.split('#');
        return {
          addr: (rawAddr || '').trim(),
          tag: (rawTag || '').trim().toUpperCase().slice(0, 2)
        };
      })
      .filter((x) => x.addr.length > 3);

    const safeParsed = isAutoMode ? parsed.filter((x) => !x.tag || !AI_RESTRICTED_COUNTRIES.has(x.tag)) : parsed;
    const exact = safeParsed.filter((x) => x.tag === effectiveCc);
    const untagged = safeParsed.filter((x) => !x.tag);
    const chosen = exact.length > 0 ? exact : untagged.length > 0 ? untagged : safeParsed;
    if (chosen.length > 0) {
      const start = pickIdx(chosen.length, 2);
      pushUnique(chosen[start].addr);
      if (chosen.length > 1) pushUnique(chosen[(start + 1) % chosen.length].addr);
    }
  }

  await ensureMeshCatalogLoaded();

  // Tier 2 (Primary Anti-Sanction): Country + Global CMLiussss ProxyIP mesh
  const antiSanctionDynamic = getAntiSanctionProxyIps(effectiveCc);
  for (const dyn of antiSanctionDynamic) {
    if (chain.length >= maxCandidates) break;
    pushUnique(dyn);
  }
  const countryDynamic = getCountryDynamicProxies(effectiveCc);
  for (const dyn of countryDynamic) {
    if (chain.length >= maxCandidates) break;
    pushUnique(dyn);
  }

  // Tier 3 (Fast Backup / Primary for non-mesh regions like TR, AE, ES, IE): Dual-verified static ProxyIP pool
  const pool = await getProxyPool(env, effectiveCc);
  if (pool.length > 0 && chain.length < maxCandidates) {
    const topSlice = pool.slice(0, Math.min(10, pool.length));
    const idx1 = pickIdx(topSlice.length, 3);
    pushUnique(topSlice[idx1].address);
    if (topSlice.length > 1 && chain.length < maxCandidates) {
      pushUnique(topSlice[(idx1 + 1) % topSlice.length].address);
    }
  } else if (DEFAULT_PROXY_POOL[effectiveCc]?.length && chain.length < maxCandidates) {
    const arr = DEFAULT_PROXY_POOL[effectiveCc];
    const sliceLen = Math.min(8, arr.length);
    pushUnique(arr[pickIdx(sliceLen, 4)]);
  }

  // Tier 4: Geographic Proximity Region Failover Graph (cfnew-inspired, AI-safe regions only)
  const NEARBY_REGIONS: Record<string, string[]> = {
    DE: ['NL', 'GB', 'SE', 'FI', 'FR'],
    NL: ['DE', 'GB', 'SE', 'FI', 'FR'],
    FI: ['SE', 'DE', 'NL', 'GB'],
    SE: ['DE', 'NL', 'FI', 'GB'],
    GB: ['DE', 'NL', 'SE', 'FI', 'FR'],
    FR: ['DE', 'NL', 'GB', 'CH'],
    CH: ['DE', 'FR', 'NL', 'GB'],
    PL: ['DE', 'NL', 'SE', 'FI'],
    TR: ['DE', 'NL', 'GB', 'FI'],
    US: ['SG', 'JP', 'GB', 'DE'],
    CA: ['US', 'GB', 'DE', 'NL'],
    SG: ['JP', 'US', 'DE', 'NL'],
    JP: ['SG', 'US', 'DE', 'NL']
  };
  const nearbyList = (NEARBY_REGIONS[effectiveCc] || ['DE', 'NL', 'US', 'FI', 'GB']).filter(
    (c) => c !== effectiveCc && !AI_RESTRICTED_COUNTRIES.has(c)
  );
  for (const safeCc of nearbyList) {
    if (chain.length >= maxCandidates) break;
    for (const dyn of getCountryDynamicProxies(safeCc)) {
      if (chain.length >= maxCandidates) break;
      pushUnique(dyn);
    }
    if (chain.length < maxCandidates && DEFAULT_PROXY_POOL[safeCc]?.length) {
      pushUnique(DEFAULT_PROXY_POOL[safeCc][pickIdx(Math.min(6, DEFAULT_PROXY_POOL[safeCc].length), 5)]);
    }
  }
  const globalDynamic = getGlobalDynamicProxies();
  if (globalDynamic.length > 0) {
    const offset = Math.floor(Math.random() * globalDynamic.length);
    for (let i = 0; i < globalDynamic.length && chain.length < maxCandidates; i++) {
      pushUnique(globalDynamic[(offset + i) % globalDynamic.length]);
    }
  }

  if (chain.length === 0) {
    const fb = DEFAULT_PROXY_POOL.DE || DEFAULT_PROXY_POOL.NL || ['89.117.1.150:443'];
    pushUnique(fb[0]);
  }
  return chain.slice(0, maxCandidates);
}

export async function pickProxyIp(env: Env, preferredCountry: string, customProxyIp?: string): Promise<string> {
  const cc = (preferredCountry || 'AUTO').toUpperCase();
  if (customProxyIp && customProxyIp.trim().length > 3) {
    const parsed = customProxyIp
      .split(/[\n,]+/)
      .map((s) => s.trim())
      .filter(Boolean)
      .map((entry) => {
        const [rawAddr, rawTag] = entry.split('#');
        const addr = (rawAddr || '').trim();
        const tag = (rawTag || '').trim().toUpperCase().slice(0, 2);
        return { addr, tag };
      })
      .filter((x) => x.addr.length > 3);

    if (parsed.length > 0) {
      if (cc !== 'AUTO' && cc !== 'ALL') {
        const exact = parsed.filter((x) => x.tag === cc);
        if (exact.length > 0) {
          return exact[Math.floor(Math.random() * exact.length)].addr;
        }
        const untagged = parsed.filter((x) => !x.tag);
        if (untagged.length > 0) {
          return untagged[Math.floor(Math.random() * untagged.length)].addr;
        }
      } else {
        const aiSafe = parsed.filter((x) => !x.tag || !AI_RESTRICTED_COUNTRIES.has(x.tag));
        const src = aiSafe.length > 0 ? aiSafe : parsed;
        return src[Math.floor(Math.random() * src.length)].addr;
      }
    }
  }
  await ensureMeshCatalogLoaded();
  const dynCc = cc === 'AUTO' || cc === 'ALL' ? 'DE' : cc;
  const dynList = getCountryDynamicProxies(dynCc);
  if (dynList.length > 0) return dynList[0];
  const candidates = cc === 'AUTO'
    ? await getProxyPool(env, 'DE')
    : await getProxyPool(env, cc);

  if (candidates.length > 0) {
    return candidates[Math.floor(Math.random() * candidates.length)].address;
  }
  const fallback = DEFAULT_PROXY_POOL.DE || DEFAULT_PROXY_POOL.NL || ['89.117.1.150:443'];
  return fallback[Math.floor(Math.random() * fallback.length)];
}


export async function upsertUser(
  env: Env,
  input: Omit<UserRecord, 'id' | 'created_at' | 'last_seen'>
): Promise<'created' | 'updated'> {
  await ensureSchema(env);
  const existingByUuid = await getUserByUuid(env, input.uuid);
  if (existingByUuid) {
    await updateUser(env, existingByUuid.id, {
      username: input.username,
      protocol: input.protocol,
      limit_gb: input.limit_gb,
      used_bytes: input.used_bytes,
      expiry_ts: input.expiry_ts,
      is_active: input.is_active,
      proxy_country: input.proxy_country,
      custom_proxy_ip: input.custom_proxy_ip,
      clean_ips: input.clean_ips,
      ports: input.ports,
      fragment_enabled: input.fragment_enabled,
      ech_enabled: input.ech_enabled,
      note: input.note,
      extra_cfg: input.extra_cfg || '{}'
    });
    return 'updated';
  }
  const all = await listUsers(env);
  const existingByName = all.find((u) => u.username.toLowerCase() === input.username.toLowerCase());
  if (existingByName) {
    await updateUser(env, existingByName.id, {
      protocol: input.protocol,
      limit_gb: input.limit_gb,
      used_bytes: input.used_bytes,
      expiry_ts: input.expiry_ts,
      is_active: input.is_active,
      proxy_country: input.proxy_country,
      custom_proxy_ip: input.custom_proxy_ip,
      clean_ips: input.clean_ips,
      ports: input.ports,
      fragment_enabled: input.fragment_enabled,
      ech_enabled: input.ech_enabled,
      note: input.note,
      extra_cfg: input.extra_cfg || '{}'
    });
    return 'updated';
  }
  await createUser(env, { ...input, created_at: Date.now(), last_seen: 0 });
  return 'created';
}
