import { connect } from 'cloudflare:sockets';
import { Env, PanelSettings, UserRecord } from './types';
import { getSetting, setSetting, updateUser } from './db';
import { DEFAULT_PROXY_POOL } from './proxy-data';
import { fetchLiveProxyChainByCountry, ensureMeshCatalogLoaded, getCountryDynamicProxies, OFFICIAL_MOTHER_IPV4 } from './ip-sources';
import { verifyChainCandidates } from './proxy-chain';

export interface QuarantineEntry {
  fails: number;
  quarantinedUntil: number;
  lastChecked: number;
  reason: string;
}

export interface QuarantineStore {
  clean: Record<string, QuarantineEntry>;
  proxy: Record<string, QuarantineEntry>;
  updatedAt: number;
}

export interface SweepEndpointResult {
  endpoint: string;
  host: string;
  port: number;
  alive: boolean;
  latencyMs: number;
  reason: string;
}

export interface SweepReport {
  tested: number;
  alive: number;
  dead: number;
  newlyQuarantined: string[];
  recovered: string[];
  quarantinedCount: number;
  durationMs: number;
  results: SweepEndpointResult[];
}

const SETTING_KEY = '__dead_quarantine';
const CLEAN_TTL_MS = 2 * 60 * 60 * 1000; // 2 hours
const PROXY_TTL_MS = 60 * 60 * 1000; // 1 hour
const CACHE_TTL_MS = 60 * 1000; // 60s isolate RAM cache
const PERSIST_MIN_INTERVAL_MS = 20 * 1000; // throttle D1 writes
const BG_SWEEP_COOLDOWN_MS = 10 * 60 * 1000; // 10 min per isolate
const MAX_STORE_ENTRIES = 120;

let memStore: QuarantineStore | null = null;
let memLoadedAt = 0;
let lastPersistedAt = 0;
let lastBgSweepAt = 0;
const healLocks = new Set<string>();

type TcpProbeFn = (host: string, port: number, timeoutMs: number) => Promise<{ alive: boolean; latencyMs: number; reason: string }>;
let customProbeOverride: TcpProbeFn | null = null;

export function setCustomTcpProbeForTest(fn: TcpProbeFn | null): void {
  customProbeOverride = fn;
}

export function resetHealthEngineMemoryForTest(): void {
  memStore = null;
  memLoadedAt = 0;
  lastPersistedAt = 0;
  lastBgSweepAt = 0;
  healLocks.clear();
}

export function normalizeEndpointKey(raw: string): string {
  const s = (raw || '').trim().split('#')[0].trim().toLowerCase();
  if (!s) return '';
  if (s.startsWith('[')) {
    const close = s.indexOf(']');
    if (close > 1) return s.slice(1, close);
  }
  const colonIdx = s.lastIndexOf(':');
  if (colonIdx > 0 && s.indexOf(':') === colonIdx) {
    const host = s.slice(0, colonIdx).trim();
    const portNum = parseInt(s.slice(colonIdx + 1), 10);
    if (portNum > 0 && portNum <= 65535 && portNum !== 443) {
      return `${host}:${portNum}`;
    }
    return host;
  }
  return s;
}

export function parseEndpointHostPort(raw: string): { host: string; port: number; key: string } | null {
  const clean = (raw || '').trim().split('#')[0].trim();
  if (!clean) return null;
  let host = clean;
  let port = 443;
  if (clean.startsWith('[')) {
    const close = clean.indexOf(']');
    if (close > 1) {
      host = clean.slice(1, close).trim();
      const rest = clean.slice(close + 1);
      if (rest.startsWith(':')) {
        const p = parseInt(rest.slice(1), 10);
        if (p > 0 && p <= 65535) port = p;
      }
    }
  } else {
    const colonIdx = clean.lastIndexOf(':');
    if (colonIdx > 0 && clean.indexOf(':') === colonIdx) {
      host = clean.slice(0, colonIdx).trim();
      const p = parseInt(clean.slice(colonIdx + 1), 10);
      if (p > 0 && p <= 65535) port = p;
    }
  }
  host = host.toLowerCase();
  if (!host || host.length > 253 || /[\s/\\]/.test(host)) return null;
  const key = port !== 443 ? `${host}:${port}` : host;
  return { host, port, key };
}

function pruneExpired(store: QuarantineStore, now = Date.now()): QuarantineStore {
  const trimBucket = (bucket: Record<string, QuarantineEntry>): Record<string, QuarantineEntry> => {
    const active = Object.entries(bucket).filter(([, v]) => {
      if (!v || typeof v.lastChecked !== 'number') return false;
      // Keep quarantined entries until TTL expires, or recent failure counters for 15m
      return v.quarantinedUntil > now || (v.fails > 0 && now - v.lastChecked < 15 * 60 * 1000);
    });
    active.sort((a, b) => b[1].lastChecked - a[1].lastChecked);
    return Object.fromEntries(active.slice(0, MAX_STORE_ENTRIES));
  };
  return {
    clean: trimBucket(store.clean || {}),
    proxy: trimBucket(store.proxy || {}),
    updatedAt: now
  };
}

export async function loadQuarantineStore(env: Env, forceRefresh = false): Promise<QuarantineStore> {
  const now = Date.now();
  if (!forceRefresh && memStore && now - memLoadedAt < CACHE_TTL_MS) {
    return memStore;
  }
  const empty: QuarantineStore = { clean: {}, proxy: {}, updatedAt: now };
  try {
    const raw = await getSetting(env, SETTING_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<QuarantineStore>;
      memStore = pruneExpired(
        {
          clean: parsed.clean && typeof parsed.clean === 'object' ? parsed.clean : {},
          proxy: parsed.proxy && typeof parsed.proxy === 'object' ? parsed.proxy : {},
          updatedAt: typeof parsed.updatedAt === 'number' ? parsed.updatedAt : now
        },
        now
      );
      memLoadedAt = now;
      return memStore;
    }
  } catch {}
  memStore = empty;
  memLoadedAt = now;
  return memStore;
}

export async function saveQuarantineStore(env: Env, store: QuarantineStore, forcePersist = false): Promise<void> {
  const now = Date.now();
  const pruned = pruneExpired(store, now);
  memStore = pruned;
  memLoadedAt = now;
  if (!forcePersist && now - lastPersistedAt < PERSIST_MIN_INTERVAL_MS) return;
  lastPersistedAt = now;
  try {
    await setSetting(env, SETTING_KEY, JSON.stringify(pruned));
  } catch {}
}

export async function getActiveDeadCleanSet(env: Env): Promise<Set<string>> {
  const store = await loadQuarantineStore(env);
  const now = Date.now();
  const set = new Set<string>();
  for (const [key, entry] of Object.entries(store.clean)) {
    if (entry && entry.quarantinedUntil > now) {
      set.add(key.toLowerCase());
    }
  }
  return set;
}

export async function getActiveDeadProxySet(env: Env): Promise<Set<string>> {
  const store = await loadQuarantineStore(env);
  const now = Date.now();
  const set = new Set<string>();
  for (const [key, entry] of Object.entries(store.proxy)) {
    if (entry && entry.quarantinedUntil > now) {
      set.add(key.toLowerCase());
    }
  }
  return set;
}

export async function markCleanEndpointDead(
  env: Env,
  rawEndpoint: string,
  reason = 'tcp_timeout',
  ttlMs = CLEAN_TTL_MS,
  forcePersist = false
): Promise<void> {
  const key = normalizeEndpointKey(rawEndpoint);
  if (!key) return;
  const store = await loadQuarantineStore(env);
  const now = Date.now();
  const prev = store.clean[key];
  store.clean[key] = {
    fails: (prev?.fails || 0) + 1,
    quarantinedUntil: now + ttlMs,
    lastChecked: now,
    reason
  };
  await saveQuarantineStore(env, store, forcePersist);
}

export async function markCleanEndpointAlive(env: Env, rawEndpoint: string, forcePersist = false): Promise<boolean> {
  const key = normalizeEndpointKey(rawEndpoint);
  if (!key) return false;
  const store = await loadQuarantineStore(env);
  if (!(key in store.clean)) return false;
  delete store.clean[key];
  await saveQuarantineStore(env, store, forcePersist);
  return true;
}

export async function clearQuarantine(env: Env, target?: string): Promise<{ cleared: number }> {
  const store = await loadQuarantineStore(env, true);
  if (!target || target === 'all') {
    const count = Object.keys(store.clean).length + Object.keys(store.proxy).length;
    store.clean = {};
    store.proxy = {};
    await saveQuarantineStore(env, store, true);
    return { cleared: count };
  }
  const key = normalizeEndpointKey(target);
  let cleared = 0;
  if (key in store.clean) {
    delete store.clean[key];
    cleared++;
  }
  const rawLow = target.trim().toLowerCase();
  if (rawLow in store.proxy) {
    delete store.proxy[rawLow];
    cleared++;
  }
  if (key in store.proxy) {
    delete store.proxy[key];
    cleared++;
  }
  await saveQuarantineStore(env, store, true);
  return { cleared };
}

export async function getQuarantineSnapshot(env: Env): Promise<{
  clean: Array<{ key: string; fails: number; remainingSec: number; reason: string; lastChecked: number }>;
  proxy: Array<{ key: string; fails: number; remainingSec: number; reason: string; lastChecked: number }>;
  totalClean: number;
  totalProxy: number;
}> {
  const store = await loadQuarantineStore(env);
  const now = Date.now();
  const clean = Object.entries(store.clean)
    .filter(([, v]) => v.quarantinedUntil > now)
    .map(([key, v]) => ({
      key,
      fails: v.fails,
      remainingSec: Math.max(0, Math.round((v.quarantinedUntil - now) / 1000)),
      reason: v.reason,
      lastChecked: v.lastChecked
    }))
    .sort((a, b) => b.lastChecked - a.lastChecked);
  const proxy = Object.entries(store.proxy)
    .filter(([, v]) => v.quarantinedUntil > now)
    .map(([key, v]) => ({
      key,
      fails: v.fails,
      remainingSec: Math.max(0, Math.round((v.quarantinedUntil - now) / 1000)),
      reason: v.reason,
      lastChecked: v.lastChecked
    }))
    .sort((a, b) => b.lastChecked - a.lastChecked);
  return { clean, proxy, totalClean: clean.length, totalProxy: proxy.length };
}

export async function probeEndpointTcp(
  host: string,
  port = 443,
  timeoutMs = 1400
): Promise<{ alive: boolean; latencyMs: number; reason: string }> {
  if (customProbeOverride) {
    return await customProbeOverride(host, port, timeoutMs);
  }
  const start = Date.now();
  let sock: ReturnType<typeof connect> | null = null;
  let timer: ReturnType<typeof setTimeout> | null = null;
  try {
    sock = connect({ hostname: host, port });
    const opened = await Promise.race([
      sock.opened.then(() => 'ok' as const),
      new Promise<'timeout'>((resolve) => {
        timer = setTimeout(() => resolve('timeout'), timeoutMs);
      })
    ]);
    if (timer) clearTimeout(timer);
    if (opened === 'ok') {
      return { alive: true, latencyMs: Date.now() - start, reason: 'ok' };
    }
    return { alive: false, latencyMs: Date.now() - start, reason: 'tcp_timeout' };
  } catch (e) {
    if (timer) clearTimeout(timer);
    const msg = e instanceof Error ? e.message.slice(0, 60) : 'tcp_error';
    return { alive: false, latencyMs: Date.now() - start, reason: msg || 'tcp_error' };
  } finally {
    try {
      sock?.close();
    } catch {}
  }
}

export async function sweepCleanEndpoints(
  env: Env,
  rawEndpoints: string[],
  options?: { maxProbe?: number; concurrency?: number; timeoutMs?: number; forcePersist?: boolean }
): Promise<SweepReport> {
  const started = Date.now();
  const maxProbe = Math.min(16, Math.max(1, options?.maxProbe ?? 10));
  const concurrency = Math.min(6, Math.max(1, options?.concurrency ?? 4));
  const timeoutMs = Math.min(3500, Math.max(500, options?.timeoutMs ?? 1400));
  const motherSet = new Set(OFFICIAL_MOTHER_IPV4.map((m) => m.host.toLowerCase()));

  const seen = new Set<string>();
  const parsedList: Array<{ raw: string; host: string; port: number; key: string; isMother: boolean }> = [];
  for (const item of rawEndpoints) {
    const p = parseEndpointHostPort(item);
    if (!p || seen.has(p.key)) continue;
    seen.add(p.key);
    parsedList.push({ raw: item.trim(), ...p, isMother: motherSet.has(p.host) });
  }
  // Prioritize non-mother custom/online endpoints first so user-supplied dead IPs are caught first
  parsedList.sort((a, b) => Number(a.isMother) - Number(b.isMother));
  const toProbe = parsedList.slice(0, maxProbe);

  const store = await loadQuarantineStore(env);
  const results: SweepEndpointResult[] = [];
  const newlyQuarantined: string[] = [];
  const recovered: string[] = [];
  let cursor = 0;

  const worker = async () => {
    while (cursor < toProbe.length) {
      const idx = cursor++;
      const target = toProbe[idx];
      const res = await probeEndpointTcp(target.host, target.port, timeoutMs);
      results.push({
        endpoint: target.raw,
        host: target.host,
        port: target.port,
        alive: res.alive,
        latencyMs: res.latencyMs,
        reason: res.reason
      });
      const now = Date.now();
      if (res.alive) {
        if (store.clean[target.key] && store.clean[target.key].quarantinedUntil > now) {
          recovered.push(target.key);
        }
        delete store.clean[target.key];
      } else {
        const prev = store.clean[target.key];
        const wasQuarantined = Boolean(prev && prev.quarantinedUntil > now);
        store.clean[target.key] = {
          fails: (prev?.fails || 0) + 1,
          quarantinedUntil: now + CLEAN_TTL_MS,
          lastChecked: now,
          reason: res.reason
        };
        if (!wasQuarantined) newlyQuarantined.push(target.key);
      }
    }
  };

  await Promise.all(Array.from({ length: Math.min(concurrency, toProbe.length) }, () => worker()));
  await saveQuarantineStore(env, store, options?.forcePersist ?? true);

  const now = Date.now();
  const quarantinedCount = Object.values(store.clean).filter((v) => v.quarantinedUntil > now).length;
  const aliveCount = results.filter((r) => r.alive).length;
  return {
    tested: results.length,
    alive: aliveCount,
    dead: results.length - aliveCount,
    newlyQuarantined,
    recovered,
    quarantinedCount,
    durationMs: Date.now() - started,
    results
  };
}

export function maybeScheduleBackgroundSweep(
  env: Env,
  ctx: { waitUntil(p: Promise<unknown>): void } | undefined,
  rawEndpoints: string[],
  enabled = true
): boolean {
  if (!enabled || !ctx || rawEndpoints.length === 0) return false;
  const now = Date.now();
  if (now - lastBgSweepAt < BG_SWEEP_COOLDOWN_MS) return false;
  lastBgSweepAt = now;
  ctx?.waitUntil?.(
    sweepCleanEndpoints(env, rawEndpoints, { maxProbe: 8, concurrency: 4, timeoutMs: 1400, forcePersist: false }).catch(
      () => {}
    )
  );
  return true;
}

export async function recordProxyFailureAndHeal(
  env: Env,
  ctx: { waitUntil(p: Promise<unknown>): void } | undefined,
  user: UserRecord,
  failedProxy: string,
  proxyKind: 'chain' | 'custom',
  effectiveCountry: string,
  enabled = true
): Promise<boolean> {
  const cleanFailed = (failedProxy || '').trim();
  if (!cleanFailed) return false;
  const key = cleanFailed.toLowerCase();
  const store = await loadQuarantineStore(env);
  const now = Date.now();
  const prev = store.proxy[key];
  const fails = (prev?.fails || 0) + 1;
  store.proxy[key] = {
    fails,
    quarantinedUntil: fails >= 2 ? now + PROXY_TTL_MS : prev?.quarantinedUntil || 0,
    lastChecked: now,
    reason: 'runtime_connect_fail'
  };
  await saveQuarantineStore(env, store, false);

  if (!enabled || fails < 2) return false;
  const lockKey = `${user.id}:${proxyKind}`;
  if (healLocks.has(lockKey)) return false;
  healLocks.add(lockKey);

  const task = (async () => {
    try {
      const cc = (effectiveCountry && effectiveCountry !== 'AUTO' ? effectiveCountry : 'DE').toUpperCase().slice(0, 2);
      const deadSet = await getActiveDeadProxySet(env);

      if (proxyKind === 'chain') {
        let extraObj: Record<string, unknown> = {};
        try {
          extraObj = user.extra_cfg ? JSON.parse(user.extra_cfg) : {};
        } catch {}
        const currentChainRaw = typeof extraObj.proxy_chain === 'string' ? extraObj.proxy_chain : '';
        const failedHostPort = cleanFailed.replace(/^[a-z0-9]+:\/\//i, '').split('@').pop() || cleanFailed;
        if (!currentChainRaw || (!currentChainRaw.includes(cleanFailed) && !currentChainRaw.includes(failedHostPort))) return;
        const liveCandidates = await fetchLiveProxyChainByCountry(cc);
        const filtered = liveCandidates
          .filter((c) => c.url !== cleanFailed && !c.url.includes(failedHostPort) && !deadSet.has(c.url.toLowerCase()))
          .slice(0, 6);
        if (filtered.length === 0) return;
        const verified = await Promise.race([
          verifyChainCandidates(filtered, 1, 2500),
          new Promise<[]>((resolve) => setTimeout(() => resolve([]), 2800))
        ]);
        const winner = verified[0]?.url;
        if (!winner) return;
        const updatedLines = currentChainRaw
          .split(/[\n,]+/)
          .map((l) => {
            const t = l.trim();
            return (t === cleanFailed || t.includes(failedHostPort)) ? winner : t;
          })
          .filter(Boolean);
        extraObj.proxy_chain = Array.from(new Set(updatedLines)).join('\n');
        await updateUser(env, user.id, { extra_cfg: JSON.stringify(extraObj) });
        return;
      }

      // proxyKind === 'custom' (user.custom_proxy_ip)
      const currentCustom = (user.custom_proxy_ip || '').trim();
      if (!currentCustom || !currentCustom.includes(cleanFailed)) return;
      await ensureMeshCatalogLoaded();
      const poolCandidates = [
        ...getCountryDynamicProxies(cc),
        ...(DEFAULT_PROXY_POOL[cc] || []),
        ...getCountryDynamicProxies('DE'),
        ...(DEFAULT_PROXY_POOL.DE || [])
      ]
        .map((c) => c.trim())
        .filter((c) => c && c !== cleanFailed && !deadSet.has(c.toLowerCase()));
      const uniqueCandidates = Array.from(new Set(poolCandidates)).slice(0, 6);
      if (uniqueCandidates.length === 0) return;

      const winner = await Promise.any(
        uniqueCandidates.map(async (cand) => {
          const parsed = parseEndpointHostPort(cand);
          if (!parsed) throw new Error('bad');
          const res = await probeEndpointTcp(parsed.host, parsed.port, 2500);
          if (!res.alive) throw new Error('dead');
          return cand;
        })
      ).catch(() => null);

      if (!winner) return;
      const updatedCustom = currentCustom
        .split(/[\n,]+/)
        .map((l) => (l.trim().split('#')[0].trim() === cleanFailed ? `${winner}#${cc}` : l.trim()))
        .filter(Boolean);
      await updateUser(env, user.id, { custom_proxy_ip: Array.from(new Set(updatedCustom)).join('\n') });
    } catch {
      // Never impact live traffic on background self-heal error
    } finally {
      healLocks.delete(lockKey);
    }
  })();

  if (ctx) {
    ctx?.waitUntil?.(task);
  } else {
    await task;
  }
  return true;
}

export function collectPanelCleanEndpoints(settings: PanelSettings): string[] {
  const out: string[] = [];
  if (settings.default_clean_ips) {
    for (const line of settings.default_clean_ips.split(/[\n,]+/)) {
      const s = line.trim();
      if (s) out.push(s);
    }
  }
  return Array.from(new Set(out));
}
