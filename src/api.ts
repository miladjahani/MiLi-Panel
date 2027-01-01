import { verifyChainCandidates } from './proxy-chain';
import { clearQuarantine, collectPanelCleanEndpoints, getQuarantineSnapshot, sweepCleanEndpoints } from './health-engine';
import { connect } from 'cloudflare:sockets';
import { handleTelegramProxyAdminApi, tgpLoadRow, tgpSaveRow, tgpIsValidSecret } from './telegram-proxy';
import { Env, PANEL_VERSION } from './types';
import {
  atomicSeedProxyPool,
  createUser,
  deleteUser,
  ensureSchema,
  getAllSettings,
  getPanelMetrics,
  getProxyPool,
  getSessionSecret,
  getSetting,
  getUserById,
  getUserByUuid,
  listUsers,
  setSetting,
  setSettingsBulk,
  updateUser,
  upsertUser
} from './db';
import {
  generateRecoveryKey,
  generateUUID,
  getCookie,
  hashPassword,
  normalizePasswordInput,
  randomHex,
  signSessionToken,
  timingSafeEqual,
  verifyPasswordFlexible,
  verifySessionToken
} from './crypto';

const RECOVERY_ATTEMPTS = new Map<string, { count: number; resetAt: number }>();
const RECOVERY_MAX_ATTEMPTS = 5;
const RECOVERY_WINDOW_MS = 15 * 60 * 1000;

function normalizeRecoveryProof(raw: string): string {
  return String(raw || '').trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
}

async function ensureRecoveryKey(env: Env): Promise<string> {
  const existing = await getSetting(env, '__recovery_key');
  if (existing && existing.trim().length >= 12) return existing.trim();
  const fresh = generateRecoveryKey();
  await setSetting(env, '__recovery_key', fresh);
  return fresh;
}
import { DEFAULT_PROXY_POOL } from './proxy-data';
import { ANTI_SANCTION_DNS_PRESETS, CLIENT_APP_RELEASES, fetchLiveFromRepos,
  fetchSignedEdgeApiIps,
  stripEndpointPort,
  fetchLiveProxyChainByCountry, PREFERRED_EDGE_DOMAINS, READY_PROXY_DOMAINS , OFFICIAL_MOTHER_IPV4 } from './ip-sources';

const COOKIE_NAME = 'mili_session';

interface QuickPresetDef {
  prefix: string;
  limit_gb: number;
  days: number;
  protocol: 'vless' | 'trojan' | 'xhttp' | 'ss' | 'swarm' | 'both' | 'all';
  country: string;
  ports: string;
  fragment_enabled: number;
  extra_cfg: Record<string, unknown>;
  note: string;
}

const QUICK_PRESETS: Record<string, QuickPresetDef> = {
  swarm: {
    prefix: 'swarm',
    limit_gb: 0,
    days: 0,
    protocol: 'swarm',
    country: 'MULTI:DE,NL,FI,GB,US',
    ports: '443',
    fragment_enabled: 1,
    extra_cfg: { fragment_len: '20-60', fragment_interval: '10-20', anti_sanction: true, anti_sanction_mode: 'smart', dns_preset: 'smart_anti_sanction', bypass_ir: true },
    note: 'نامحدود · MiLi-Swarm 0-RTT (۵ کشور)'
  },
  multi: {
    prefix: 'multi',
    limit_gb: 0,
    days: 0,
    protocol: 'both',
    country: 'MULTI:DE,NL,FI,GB,US,FR,SG,TR',
    ports: '443,2053,2083,2087,2096,8443',
    fragment_enabled: 0,
    extra_cfg: { fp: 'chrome', alpn: 'http/1.1', ws_path: '/?ed=2048', node_count: 48, anti_sanction: true, anti_sanction_mode: 'smart', dns_preset: 'smart_anti_sanction', bypass_ir: true, no_anycast: true },
    note: 'نامحدود · چندلوکیشن ۸ کشور'
  },
  edge: {
    prefix: 'edge',
    limit_gb: 0,
    days: 0,
    protocol: 'vless',
    country: 'MULTI:DE,NL,FI,US',
    ports: '443,8443',
    fragment_enabled: 0,
    extra_cfg: { fp: 'chrome', alpn: 'http/1.1', ws_path: '/?ed=2048', node_count: 30, anti_sanction: true, anti_sanction_mode: 'smart', dns_preset: 'smart_anti_sanction', bypass_ir: true },
    note: 'نامحدود · آی‌پی آماده پینگ + خروج شبکه رله'
  },
  smart: {
    prefix: 'smart',
    limit_gb: 0,
    days: 0,
    protocol: 'both',
    country: 'MULTI:DE,NL,FI',
    ports: '443,2053,2083,8443',
    fragment_enabled: 1,
    extra_cfg: { fp: 'firefox', alpn: 'http/1.1', ws_path: '/?ed=2048', fragment_len: '10-20', fragment_interval: '10-20', node_count: 36, anti_sanction: true, anti_sanction_mode: 'strict', dns_preset: 'smart_anti_sanction', bypass_ir: true },
    note: 'نامحدود · پلیسمنت هوشمند + فرگمنت'
  },
  stealth: {
    prefix: 'stealth',
    limit_gb: 0,
    days: 0,
    protocol: 'both',
    country: 'MULTI:DE,NL,US',
    ports: '443,2053,2083,2087,2096,8443',
    fragment_enabled: 0,
    extra_cfg: {
      dial_mode_enabled: true,
      dial_mode: 'Decoy222.auto.chatgpt.com',
      fp: 'chrome',
      alpn: 'http/1.1',
      fragment_len: '10-20',
      fragment_interval: '10-20',
      ws_path: '/?ed=2048',
      node_count: 42,
      anti_sanction: true,
      anti_sanction_mode: 'strict',
      dns_preset: 'smart_anti_sanction',
      bypass_ir: true
    },
    note: 'نامحدود · عبور هوشمند (MiLi Stealth)'
  },
  turbo: {
    prefix: 'turbo',
    limit_gb: 0,
    days: 0,
    protocol: 'both',
    country: 'MULTI:DE,NL,FI,SE,CH',
    ports: '443,2053,2083,2087,2096,8443',
    fragment_enabled: 0,
    extra_cfg: { fp: 'chrome', alpn: 'http/1.1', ws_path: '/?ed=2048', fragment_len: '10-20', fragment_interval: '10-20', node_count: 60, anti_sanction: true, anti_sanction_mode: 'smart', dns_preset: 'smart_anti_sanction', bypass_ir: true },
    note: 'نامحدود · پرقدرت دوهسته‌ای ۶۰ نود'
  },
  iran_ios: {
    prefix: 'ios',
    limit_gb: 0,
    days: 0,
    protocol: 'vless',
    country: 'MULTI:DE,NL,FI,GB,US',
    ports: '443,2053,2083,8443,80,2086,2095',
    fragment_enabled: 1,
    extra_cfg: { fp: 'chrome', alpn: 'http/1.1', ws_path: '/?ed=2048', fragment_len: '10-20', fragment_interval: '10-20', node_count: 36, anti_sanction: true, anti_sanction_mode: 'smart', dns_preset: 'smart_anti_sanction', bypass_ir: true },
    note: 'نامحدود · ضد فیلتر ایران + آیفون (Fragment + پورت ۸۰)'
  }
};
QUICK_PRESETS.ios = QUICK_PRESETS.iran_ios;
QUICK_PRESETS.iran = QUICK_PRESETS.iran_ios;
QUICK_PRESETS.test = QUICK_PRESETS.edge;
QUICK_PRESETS['10gb'] = QUICK_PRESETS.edge;
QUICK_PRESETS['50gb'] = QUICK_PRESETS.multi;
QUICK_PRESETS['100gb'] = QUICK_PRESETS.smart;
QUICK_PRESETS['200gb'] = QUICK_PRESETS.turbo;
QUICK_PRESETS.vip = QUICK_PRESETS.stealth;
QUICK_PRESETS.unlimited = QUICK_PRESETS.turbo;

export function jsonResponse(data: unknown, status = 200, extraHeaders?: Record<string, string>): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...(extraHeaders || {})
    }
  });
}

export async function isPasswordConfigured(env: Env): Promise<boolean> {
  if (env.ADMIN_PASSWORD && env.ADMIN_PASSWORD.trim().length > 0) return true;
  const saved = await getSetting(env, '__admin_password');
  return Boolean(saved && saved.length > 0);
}

export async function isAuthenticated(request: Request, env: Env): Promise<boolean> {
  const secret = await getSessionSecret(env);
  const token = getCookie(request, COOKIE_NAME);
  const payload = await verifySessionToken(token, secret);
  return Boolean(payload && payload.role === 'admin');
}

function buildSessionCookie(token: string, maxAge = 604800): string {
  return `${COOKIE_NAME}=${encodeURIComponent(token)}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${maxAge}`;
}


function buildUniqueBundle(sourceCode: string): string {
  const randId = (n = 6): string => {
    const letters = 'abcdefghijklmnopqrstuvwxyz';
    const b = new Uint8Array(n);
    crypto.getRandomValues(b);
    let o = '_' + letters[b[0] % letters.length];
    for (let i = 1; i < n; i++) o += (b[i] % 36).toString(36);
    return o;
  };
  const randInt = (min: number, max: number): number => {
    const b = new Uint32Array(1);
    crypto.getRandomValues(b);
    return min + (b[0] % (max - min + 1));
  };
  let code = sourceCode.trim();
  const keyLen = randInt(12, 20);
  const key = new Uint8Array(keyLen);
  crypto.getRandomValues(key);
  const mult = randInt(3, 29) | 1;
  const salt = randInt(19, 233);
  const shift = randInt(13, 239);
  const vKey = randId(6), vDecA = randId(6), vDecU = randId(6), vXor = randId(6);
  const encB64 = (plainB64: string): string => {
    const bin = atob(plainB64);
    const enc = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) enc[i] = ((bin.charCodeAt(i) ^ key[i % keyLen] ^ (((i * mult) + salt) & 255)) + shift) & 255;
    let out = '';
    for (let i = 0; i < enc.length; i += 0x8000) out += String.fromCharCode(...enc.subarray(i, i + 0x8000));
    return btoa(out);
  };
  const oldHdr = 'const _m=s=>atob(s),_u=s=>new TextDecoder().decode(Uint8Array.from(atob(s),c=>c.charCodeAt(0)));';
  const newHdr =
    `const ${vKey}=new Uint8Array([${Array.from(key).join(',')}]);` +
    `const ${vXor}=s=>{const r=atob(s),o=new Uint8Array(r.length);for(let i=0;i<r.length;i++)o[i]=(((r.charCodeAt(i)-${shift}+256)&255)^${vKey}[i%${keyLen}]^(((i*${mult})+${salt})&255));return o;};` +
    `const ${vDecA}=s=>String.fromCharCode(...${vXor}(s)),${vDecU}=s=>new TextDecoder().decode(${vXor}(s));`;
  if (code.includes(oldHdr)) {
    code = code.replace(oldHdr, newHdr);
    code = code.replace(/\b_(m|u)\("([A-Za-z0-9+/=]+)"\)/g, (_m, k: string, b64: string) => {
      try { return `${k === 'm' ? vDecA : vDecU}("${encB64(b64)}")`; } catch { return `${k === 'm' ? vDecA : vDecU}("${b64}")`; }
    });
  }
  const nb = new Uint8Array(8);
  crypto.getRandomValues(nb);
  const buildId = Array.from(nb).map((x) => x.toString(16).padStart(2, '0')).join('');
  const vBuild = randId(7), vStamp = randId(7);
  const impMatch = code.match(/^(?:import\s*[^;]+;)+/);
  const stampLine = `const ${vBuild}="${buildId}",${vStamp}=${Date.now() + randInt(1, 99999)};\n`;
  return impMatch ? `${impMatch[0]}\n${stampLine}${code.slice(impMatch[0].length)}\n` : `${stampLine}${code}\n`;
}

export async function handleApiRequest(request: Request, env: Env, url: URL): Promise<Response> {
  const path = url.pathname;
  const method = request.method.toUpperCase();

  // Public health endpoint (non-revealing)
  if (path === '/api/health' && method === 'GET') {
    const t0 = Date.now();
    const dbInfo = await ensureSchema(env);
    const colo = (request as unknown as { cf?: { colo?: string } }).cf?.colo || 'EDGE';
    return jsonResponse({
      ok: true,
      service: 'mili-edge',
      version: PANEL_VERSION,
      storage: dbInfo.mode,
      db_ok: dbInfo.ok,
      latency_ms: Date.now() - t0,
      colo,
      timestamp: Date.now()
    }, 200, { 'Access-Control-Allow-Origin': '*' });
  }

  // Initial setup password
  if (path === '/api/setup' && method === 'POST') {
    if (await isPasswordConfigured(env)) {
      return jsonResponse({ error: 'رمز عبور قبلاً تنظیم شده است' }, 409);
    }
    const body = (await request.json().catch(() => ({}))) as { password?: string };
    const pass = normalizePasswordInput(body.password || '');
    if (pass.length < 6) {
      return jsonResponse({ error: 'رمز عبور باید حداقل ۶ کاراکتر باشد' }, 400);
    }
    const hashed = await hashPassword(pass);
    await setSetting(env, '__admin_password', hashed);
    const recoveryKey = await ensureRecoveryKey(env);
    await atomicSeedProxyPool(env);
    const secret = await getSessionSecret(env);
    const token = await signSessionToken({ role: 'admin' }, secret);
    return jsonResponse(
      { ok: true, message: 'پنل MiLi با موفقیت راه‌اندازی شد', recovery_key: recoveryKey },
      200,
      { 'Set-Cookie': buildSessionCookie(token) }
    );
  }

  // Login (supports Persian/Arabic digit normalization, auto-migration & Cloudflare ADMIN_PASSWORD override)
  if (path === '/api/login' && method === 'POST') {
    const body = (await request.json().catch(() => ({}))) as { password?: string };
    const rawPass = String(body.password || '');
    const storedD1 = (await getSetting(env, '__admin_password')) || '';
    const envPass = (env.ADMIN_PASSWORD || '').trim();

    let authenticated = false;
    if (storedD1) {
      const checkD1 = await verifyPasswordFlexible(rawPass, storedD1);
      if (checkD1.ok) {
        authenticated = true;
        if (checkD1.needsMigration) {
          await setSetting(env, '__admin_password', await hashPassword(checkD1.canonical)).catch(() => {});
        }
      }
    }
    if (!authenticated && envPass) {
      const checkEnv = await verifyPasswordFlexible(rawPass, envPass);
      if (checkEnv.ok) {
        authenticated = true;
      }
    }
    if (!authenticated) {
      return jsonResponse({ error: 'رمز عبور نادرست است' }, 401);
    }
    await ensureRecoveryKey(env).catch(() => {});
    const secret = await getSessionSecret(env);
    const token = await signSessionToken({ role: 'admin' }, secret);
    return jsonResponse({ ok: true }, 200, { 'Set-Cookie': buildSessionCookie(token) });
  }

  // Password recovery (verified via Recovery Key, Cloudflare API Token, SESSION_SECRET, or env.ADMIN_PASSWORD)
  if (path === '/api/recover-password' && method === 'POST') {
    const ip = request.headers.get('cf-connecting-ip') || 'unknown';
    const now = Date.now();
    const rec = RECOVERY_ATTEMPTS.get(ip);
    if (rec && rec.resetAt > now && rec.count >= RECOVERY_MAX_ATTEMPTS) {
      const mins = Math.max(1, Math.ceil((rec.resetAt - now) / 60000));
      return jsonResponse(
        { error: `تلاش‌های ناموفق زیاد بود. لطفاً ${mins} دقیقه دیگر دوباره امتحان کنید.` },
        429
      );
    }

    const body = (await request.json().catch(() => ({}))) as {
      recovery_key?: string;
      proof?: string;
      new_password?: string;
      password?: string;
    };
    const proof = String(body.recovery_key || body.proof || '').trim();
    const newPass = normalizePasswordInput(body.new_password || body.password || '');
    if (!proof) {
      return jsonResponse({ error: 'کلید بازیابی یا توکن کلودفلر را وارد کنید' }, 400);
    }
    if (newPass.length < 6) {
      return jsonResponse({ error: 'رمز عبور جدید باید حداقل ۶ کاراکتر باشد' }, 400);
    }

    const savedKey = ((await getSetting(env, '__recovery_key')) || '').trim();
    const settings = await getAllSettings(env);
    const cfTokenEnv = (env.CF_API_TOKEN || '').trim();
    const cfTokenDb = (settings.cf_api_token || '').trim();
    const sessionEnv = (env.SESSION_SECRET || '').trim();
    const adminEnv = (env.ADMIN_PASSWORD || '').trim();

    let verified = false;
    if (savedKey && savedKey.length >= 12) {
      const pNorm = normalizeRecoveryProof(proof);
      const sNorm = normalizeRecoveryProof(savedKey);
      if (pNorm.length >= 12 && timingSafeEqual(pNorm, sNorm)) verified = true;
    }
    if (!verified && cfTokenEnv.length >= 16 && timingSafeEqual(proof, cfTokenEnv)) verified = true;
    if (!verified && cfTokenDb.length >= 16 && !cfTokenDb.startsWith('••') && timingSafeEqual(proof, cfTokenDb)) verified = true;
    if (!verified && sessionEnv.length >= 16 && timingSafeEqual(proof, sessionEnv)) verified = true;
    if (!verified && adminEnv.length >= 6) {
      const checkEnv = await verifyPasswordFlexible(proof, adminEnv);
      if (checkEnv.ok) verified = true;
    }

    if (!verified) {
      const nextCount = rec && rec.resetAt > now ? rec.count + 1 : 1;
      RECOVERY_ATTEMPTS.set(ip, { count: nextCount, resetAt: now + RECOVERY_WINDOW_MS });
      return jsonResponse({ error: 'کلید بازیابی یا توکن کلودفلر نامعتبر است' }, 401);
    }

    RECOVERY_ATTEMPTS.delete(ip);
    await setSetting(env, '__admin_password', await hashPassword(newPass));
    const nextRecoveryKey = generateRecoveryKey();
    await setSetting(env, '__recovery_key', nextRecoveryKey);
    const secret = await getSessionSecret(env);
    const token = await signSessionToken({ role: 'admin' }, secret);
    return jsonResponse(
      {
        ok: true,
        message: 'رمز عبور با موفقیت بازیابی و تنظیم شد',
        recovery_key: nextRecoveryKey
      },
      200,
      { 'Set-Cookie': buildSessionCookie(token) }
    );
  }

  // Logout
  if (path === '/api/logout' && method === 'POST') {
    return jsonResponse({ ok: true }, 200, { 'Set-Cookie': buildSessionCookie('', 0) });
  }


  // External / Internal Preferred Clean-IP REST API (/api/preferred-ips)
  // Supports global panel clean IPs (when allow_preferred_api='1') OR per-user clean IPs (?user=username|uuid when user extra_cfg.api_enabled=true)
  if (path === '/api/preferred-ips' || path.endsWith('/api/preferred-ips')) {
    if (method === 'OPTIONS') {
      return jsonResponse({ ok: true }, 200, {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization'
      });
    }
    const corsHeaders = { 'Access-Control-Allow-Origin': '*' };
    const isAdmin = await isAuthenticated(request, env);
    const settings = await getAllSettings(env);
    const userIdent = (url.searchParams.get('user') || url.searchParams.get('u') || '').trim();
    const targetUser = userIdent
      ? ((await getUserByUuid(env, userIdent)) || (await listUsers(env)).find((u) => u.username.toLowerCase() === userIdent.toLowerCase()) || null)
      : null;
    if (userIdent && !targetUser) {
      return jsonResponse({ ok: false, error: 'کاربر مورد نظر یافت نشد' }, 404, corsHeaders);
    }

    let userApiAllowed = false;
    if (targetUser && targetUser.extra_cfg) {
      try {
        const parsed = JSON.parse(targetUser.extra_cfg) as { api_enabled?: boolean };
        userApiAllowed = parsed?.api_enabled === true;
      } catch {}
    }
    const globalAllowed = settings.allow_preferred_api === '1' || settings.allow_preferred_api === 'yes';

    if (!isAdmin && !(targetUser ? (userApiAllowed || globalAllowed) : globalAllowed)) {
      return jsonResponse({
        ok: false,
        error: 'API غیرفعال است',
        message: 'برای استفاده از API خارجی، گزینه «اجازه مدیریت API» را در تنظیمات کاربر یا پنل فعال کنید.'
      }, 403, corsHeaders);
    }

    const parseRawList = (raw: string) =>
      (raw || '')
        .split(/[\r\n,]+/)
        .map((s) => s.trim())
        .filter(Boolean);

    const toStructured = (rawList: string[]) =>
      rawList.map((entry) => {
        const [addrPart, namePart] = entry.split('#');
        const clean = (addrPart || '').trim();
        let ip = clean;
        let port = 443;
        if (clean.startsWith('[')) {
          const end = clean.indexOf(']');
          if (end > 0) {
            ip = clean.slice(0, end + 1);
            const rest = clean.slice(end + 1);
            if (rest.startsWith(':')) port = Number(rest.slice(1)) || 443;
          }
        } else if (clean.includes(':') && clean.indexOf(':') === clean.lastIndexOf(':')) {
          const [h, p] = clean.split(':');
          ip = h.trim();
          port = Number(p) || 443;
        }
        return { ip, port, name: (namePart || '').trim() || `${ip}:${port}`, raw: entry };
      });

    const saveList = async (nextList: string[]) => {
      const joined = Array.from(new Set(nextList)).slice(0, 120).join('\n');
      if (targetUser) {
        await updateUser(env, targetUser.id, { clean_ips: joined });
      } else {
        await setSetting(env, 'default_clean_ips', joined);
      }
      return joined.split('\n').filter(Boolean);
    };

    const currentRaw = parseRawList(targetUser ? targetUser.clean_ips : settings.default_clean_ips);

    if (method === 'GET') {
      return jsonResponse({
        ok: true,
        target: targetUser ? targetUser.username : 'global',
        count: currentRaw.length,
        data: toStructured(currentRaw)
      }, 200, corsHeaders);
    }

    if (method === 'POST') {
      const body = (await request.json().catch(() => null)) as unknown;
      if (!body) return jsonResponse({ ok: false, error: 'بدنه درخواست JSON نامعتبر است' }, 400, corsHeaders);
      const rawItems: unknown[] = Array.isArray(body)
        ? body
        : Array.isArray((body as { ips?: unknown[] }).ips)
        ? (body as { ips: unknown[] }).ips
        : [body];

      const existingSet = new Set(currentRaw.map((x) => x.split('#')[0].trim().toLowerCase()));
      const added: string[] = [];
      const skipped: string[] = [];

      for (const item of rawItems) {
        let entryStr = '';
        if (typeof item === 'string') {
          entryStr = item.trim();
        } else if (item && typeof item === 'object') {
          const obj = item as { ip?: string; domain?: string; host?: string; port?: number | string; name?: string };
          const h = String(obj.ip || obj.domain || obj.host || '').trim();
          if (!h) continue;
          const p = Number(obj.port || 443) || 443;
          const base = h.includes(':') && !h.startsWith('[') ? `[${h}]:${p}` : (h.includes(':') ? h : `${h}:${p}`);
          entryStr = obj.name ? `${base}#${String(obj.name).trim()}` : base;
        }
        if (!entryStr || entryStr.length < 4) continue;
        const key = entryStr.split('#')[0].trim().toLowerCase();
        if (existingSet.has(key)) {
          skipped.push(entryStr);
          continue;
        }
        existingSet.add(key);
        added.push(entryStr);
      }

      const finalList = await saveList([...added, ...currentRaw]);
      return jsonResponse({
        ok: true,
        target: targetUser ? targetUser.username : 'global',
        added: added.length,
        skipped: skipped.length,
        total: finalList.length
      }, 200, corsHeaders);
    }

    if (method === 'DELETE') {
      const clearAll = url.searchParams.get('all') === '1' || url.searchParams.get('all') === 'true';
      const targetIp = (url.searchParams.get('ip') || '').trim().toLowerCase();
      if (clearAll) {
        await saveList([]);
        return jsonResponse({ ok: true, target: targetUser ? targetUser.username : 'global', cleared: true, total: 0 }, 200, corsHeaders);
      }
      if (!targetIp) {
        return jsonResponse({ ok: false, error: 'پارامتر ip یا all=1 الزامی است' }, 400, corsHeaders);
      }
      const next = currentRaw.filter((entry) => {
        const addr = entry.split('#')[0].trim().toLowerCase();
        const hostOnly = addr.replace(/:\d+$/, '');
        return addr !== targetIp && hostOnly !== targetIp;
      });
      const finalList = await saveList(next);
      return jsonResponse({
        ok: true,
        target: targetUser ? targetUser.username : 'global',
        removed: currentRaw.length - finalList.length,
        total: finalList.length
      }, 200, corsHeaders);
    }

    return jsonResponse({ ok: false, error: 'Method not allowed' }, 405, corsHeaders);
  }

  // Protected routes below
  if (!(await isAuthenticated(request, env))) {
    return jsonResponse({ error: 'احراز هویت انجام نشده است' }, 401);
  }

  // Session overview
  if ((path === '/api/session' || path === '/api/overview') && method === 'GET') {
    const t0 = Date.now();
    const [users, settings, dbInfo, pool] = await Promise.all([
      listUsers(env),
      getAllSettings(env),
      ensureSchema(env),
      getProxyPool(env)
    ]);
    const metrics = await getPanelMetrics(env, users);
    const colo = (request as unknown as { cf?: { colo?: string } }).cf?.colo || 'EDGE';
    const latencyMs = Math.max(1, Date.now() - t0);
    const countryCounts: Record<string, number> = {};
    for (const p of pool) {
      countryCounts[p.country] = (countryCounts[p.country] || 0) + 1;
    }
    return jsonResponse({
      ok: true,
      version: PANEL_VERSION,
      colo,
      storage: dbInfo.mode,
      latency_ms: latencyMs,
      total_users: metrics.total_users,
      active_users: metrics.active_users,
      total_traffic_bytes: metrics.total_used_bytes,
      total_used_bytes: metrics.total_used_bytes,
      daily_requests: metrics.effective_daily_requests,
      raw_daily_requests: metrics.req_today,
      total_requests: metrics.estimated_total_requests,
      daily_limit_requests: metrics.daily_limit_requests,
      daily_bytes: metrics.bytes_today,
      requests_per_gb: metrics.requests_per_gb,
      d1_reads: metrics.d1_reads,
      d1_writes: metrics.d1_writes,
      cf_live: metrics.cf_live,
      stats: {
        total_users: metrics.total_users,
        active_users: metrics.active_users,
        total_used_bytes: metrics.total_used_bytes,
        daily_requests: metrics.effective_daily_requests,
        total_requests: metrics.estimated_total_requests,
        daily_limit_requests: metrics.daily_limit_requests,
        daily_bytes: metrics.bytes_today,
        requests_per_gb: metrics.requests_per_gb,
        proxy_pool_count: pool.length,
        country_counts: countryCounts
      },
      has_cf_token: Boolean((settings.cf_api_token && !settings.cf_api_token.startsWith('••')) || env.CF_API_TOKEN),
      cf_deploy_target: env.CF_DEPLOY_TARGET || 'worker',
      settings: {
        ...settings,
        cf_api_token: (settings.cf_api_token || env.CF_API_TOKEN) ? '••••••••' : ''
      },
      apps: CLIENT_APP_RELEASES,
      ready_proxy_domains: READY_PROXY_DOMAINS,
      dns_presets: ANTI_SANCTION_DNS_PRESETS
    });
  }

  // Change password
  if ((path === '/api/change-password' || path === '/api/password') && method === 'POST') {
    const body = (await request.json().catch(() => ({}))) as { current?: string; next?: string; password?: string };
    const nextPass = normalizePasswordInput(body.next || body.password || '');
    if (nextPass.length < 6) {
      return jsonResponse({ error: 'رمز جدید باید حداقل ۶ کاراکتر باشد' }, 400);
    }
    const stored = (await getSetting(env, '__admin_password')) || env.ADMIN_PASSWORD || '';
    if (body.current) {
      const checkCur = await verifyPasswordFlexible(body.current, stored);
      if (!checkCur.ok) {
        return jsonResponse({ error: 'رمز فعلی نادرست است' }, 401);
      }
    }
    await setSetting(env, '__admin_password', await hashPassword(nextPass));
    const recoveryKey = await ensureRecoveryKey(env);
    return jsonResponse({ ok: true, recovery_key: recoveryKey });
  }

  // Recovery key view / regenerate (authenticated)
  if (path === '/api/recovery-key' && (method === 'GET' || method === 'POST')) {
    if (method === 'POST') {
      const fresh = generateRecoveryKey();
      await setSetting(env, '__recovery_key', fresh);
      return jsonResponse({ ok: true, recovery_key: fresh });
    }
    const recoveryKey = await ensureRecoveryKey(env);
    const settings = await getAllSettings(env);
    const hasCfToken = Boolean(
      (env.CF_API_TOKEN && env.CF_API_TOKEN.trim().length >= 16) ||
      (settings.cf_api_token && settings.cf_api_token.trim().length >= 16 && !settings.cf_api_token.startsWith('••'))
    );
    return jsonResponse({ ok: true, recovery_key: recoveryKey, has_cf_token: hasCfToken });
  }

  // Quick 1-click Auto-User creation (ALL Unlimited Quota & Time, distinct technical profiles)
  if (path === '/api/users/quick' && method === 'POST') {
    const body = (await request.json().catch(() => ({}))) as { preset?: string; country?: string };
    const key = String(body.preset || 'multi').toLowerCase();
    const preset = QUICK_PRESETS[key] || QUICK_PRESETS.multi;
    const country = String(body.country || preset.country || 'AUTO').toUpperCase();
    const username = `${preset.prefix}-${randomHex(3)}`;
    // v8.0.1: Quick auto-create uses 80% ProxyIP list + 20% CF Official Mother IPs as entry endpoints,
    // and pairs custom_proxy_ip with CMLiussss Anti-Sanction Mesh + the same ProxyIP list.
    const targetCcs = country.startsWith('MULTI:')
      ? country.slice(6).split(',').map((c) => c.trim().toUpperCase()).filter(Boolean)
      : (country && country !== 'AUTO' && country !== 'ALL' ? [country] : ['DE', 'NL', 'FI', 'GB', 'US']);
    const countryPools: Record<string, string[]> = {};
    for (const cc of targetCcs) {
      const dbPool = await getProxyPool(env, cc);
      const list = dbPool.length > 0 ? dbPool.map((p) => p.address) : (DEFAULT_PROXY_POOL[cc] || []);
      const sorted = [...list.filter((a) => a.endsWith(':443')), ...list.filter((a) => !a.endsWith(':443'))];
      if (sorted.length > 0) countryPools[cc] = sorted;
    }
    const proxyEntryList: string[] = [];
    const seenProxy = new Set<string>();
    const proxyTargetCount = 20; // 80% ProxyIPs
    const motherTargetCount = 5; // 20% CF Official Mother IPs
    const activeCcs = Object.keys(countryPools);
    let round = 0;
    while (proxyEntryList.length < proxyTargetCount && activeCcs.length > 0 && round < 20) {
      let addedAny = false;
      for (const cc of activeCcs) {
        if (proxyEntryList.length >= proxyTargetCount) break;
        const arr = countryPools[cc];
        if (round < arr.length) {
          const addr = arr[round];
          if (!seenProxy.has(addr)) {
            seenProxy.add(addr);
            proxyEntryList.push(`${addr}#${cc}`);
            addedAny = true;
          }
        }
      }
      if (!addedAny) break;
      round++;
    }
    const motherList = OFFICIAL_MOTHER_IPV4.slice(0, motherTargetCount).map((m) => `${m.host}:443#${m.label}`);
    // Interleave 4 ProxyIPs : 1 CF Mother IP -> exact 80% ProxyIP / 20% CF Mother ratio across any node count
    const interleavedClean: string[] = [];
    let pi = 0, mi = 0;
    while (pi < proxyEntryList.length || mi < motherList.length) {
      for (let k = 0; k < 4 && pi < proxyEntryList.length; k++) interleavedClean.push(proxyEntryList[pi++]);
      if (mi < motherList.length) interleavedClean.push(motherList[mi++]);
    }
    const cmliuMeshTokens = [
      ...targetCcs.slice(0, 4).map((cc) => `mesh:${cc}#${cc}`),
      'mesh:GLOBAL2',
      'mesh:CORE1',
      'mesh:CORE2'
    ];
    const quickCustomProxy = [...cmliuMeshTokens, ...proxyEntryList.slice(0, 12)].join('\n');
    try {
      const created = await createUser(env, {
        username,
        uuid: generateUUID(),
        protocol: preset.protocol,
        limit_gb: 0,
        used_bytes: 0,
        expiry_ts: 0,
        is_active: 1,
        proxy_country: country,
        // v8.0.8 (v7.7.2 Multi Stability): multi keeps clean_ips & custom_proxy_ip empty so it
        // always pulls live non-Anycast ProxyIPs + Edge Domains + live top-ranked ProxyIP pool.
        custom_proxy_ip: (key === 'multi' || key === 'swarm') ? '' : quickCustomProxy,
        clean_ips: (key === 'multi' || key === 'swarm') ? '' : interleavedClean.join('\n'),
        ports: preset.ports,
        fragment_enabled: preset.fragment_enabled,
        ech_enabled: 0,
        extra_cfg: JSON.stringify(preset.extra_cfg || {}),
        note: preset.note,
        created_at: Date.now(),
        last_seen: 0
      });
      return jsonResponse({ ok: true, user: created }, 201);
    } catch (e: unknown) {
      const detail = e instanceof Error ? e.message : 'خطا در ذخیره کاربر';
      return jsonResponse({ error: `خطا در ساخت خودکار کاربر: ${detail}` }, 500);
    }
  }

  // Bulk Auto-User creation (2..20 users in 1 click)
  if (path === '/api/users/bulk' && method === 'POST') {
    const body = (await request.json().catch(() => ({}))) as {
      count?: number;
      prefix?: string;
      limit_gb?: number;
      expiry_days?: number;
      country?: string;
      protocol?: 'vless' | 'trojan' | 'xhttp' | 'ss' | 'swarm' | 'both' | 'all';
    };
    const count = Math.min(20, Math.max(1, Number(body.count || 3)));
    const prefix = String(body.prefix || 'mili').replace(/[^a-zA-Z0-9_-]/g, '') || 'mili';
    const limitGb = Math.max(0, Number(body.limit_gb ?? 50));
    const days = Math.max(0, Number(body.expiry_days ?? 30));
    const settings = await getAllSettings(env);
    const country = String(body.country || settings.default_proxy_country || 'AUTO').toUpperCase();
    const protocol = (['vless', 'trojan', 'xhttp', 'ss', 'swarm', 'both', 'all'].includes(String(body.protocol)) ? String(body.protocol) : 'both') as 'vless' | 'trojan' | 'xhttp' | 'ss' | 'swarm' | 'both' | 'all';

    const created = [];
    for (let i = 0; i < count; i++) {
      try {
        const u = await createUser(env, {
          username: `${prefix}-${randomHex(3)}`,
          uuid: generateUUID(),
          protocol,
          limit_gb: limitGb,
          used_bytes: 0,
          expiry_ts: days > 0 ? Date.now() + days * 86400 * 1000 : 0,
          is_active: 1,
          proxy_country: country,
          custom_proxy_ip: '',
          clean_ips: '',
          ports: settings.default_ports || '443,2053,2083,8443,80,2086,2095',
          fragment_enabled: 0,
          ech_enabled: 0,
          note: `ساخت دسته‌ای (${count} تایی)`,
          created_at: Date.now(),
          last_seen: 0
        });
        created.push(u);
      } catch {}
    }
    return jsonResponse({ ok: true, count: created.length, users: created }, 201);
  }

  // Users: GET list / POST create
  if (path === '/api/users' && method === 'GET') {
    const users = await listUsers(env);
    return jsonResponse({ ok: true, users });
  }

  if (path === '/api/users' && method === 'POST') {
    const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;
    const username = String(body.username || '').trim() || `user-${randomHex(3)}`;
    if (username.length < 2) {
      return jsonResponse({ error: 'نام کاربری باید حداقل ۲ کاراکتر باشد' }, 400);
    }
    const settings = await getAllSettings(env);
    const expiryDays = Number(body.expiry_days || 0);
    const expiryTs = expiryDays > 0 ? Date.now() + expiryDays * 86400 * 1000 : 0;
    try {
      const created = await createUser(env, {
        username,
        uuid: String(body.uuid || '').trim() || generateUUID(),
        protocol: (['vless', 'trojan', 'xhttp', 'ss', 'swarm', 'both', 'all'].includes(String(body.protocol)) ? String(body.protocol) : 'both') as 'vless' | 'trojan' | 'xhttp' | 'ss' | 'swarm' | 'both' | 'all',
        limit_gb: Math.max(0, Number(body.limit_gb ?? 50)),
        used_bytes: 0,
        expiry_ts: expiryTs,
        is_active: 1,
        proxy_country: String(body.proxy_country || settings.default_proxy_country || 'AUTO').toUpperCase(),
        custom_proxy_ip: String(body.custom_proxy_ip || '').trim(),
        clean_ips: String(body.clean_ips || '').trim(),
        ports: body.ports !== undefined ? String(body.ports).trim() : String(settings.default_ports || '443,2053,2083,8443,80,2086,2095').trim(),
        fragment_enabled: (body.fragment_enabled === true || body.fragment_enabled === 1) ? 1 : 0,
        ech_enabled: (body.ech_enabled === true || body.ech_enabled === 1) ? 1 : 0,
        note: String(body.note || '').trim(),
        created_at: Date.now(),
        last_seen: 0,
        extra_cfg: typeof body.extra_cfg === 'string' ? body.extra_cfg : JSON.stringify(body.extra_cfg || {})
      });
      return jsonResponse({ ok: true, user: created }, 201);
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : '';
      const isDup = /UNIQUE|constraint/i.test(msg);
      return jsonResponse(
        { error: isDup ? 'نام کاربری یا UUID تکراری است' : `خطا در ذخیره کاربر: ${msg || 'D1 error'}` },
        isDup ? 409 : 500
      );
    }
  }

  // Single user routes: /api/users/:id_or_uuid
  const userMatch = path.match(/^\/api\/users\/([^/]+)(?:\/(reset-traffic|toggle|renew))?$/);
  if (userMatch && !['quick', 'bulk'].includes(userMatch[1])) {
    const rawIdent = decodeURIComponent(userMatch[1]);
    const action = userMatch[2];
    const existing = /^\d+$/.test(rawIdent)
      ? await getUserById(env, Number(rawIdent))
      : await getUserByUuid(env, rawIdent);
    if (!existing) return jsonResponse({ error: 'کاربر یافت نشد' }, 404);
    const id = existing.id;

    if (action === 'reset-traffic' && method === 'POST') {
      const updated = await updateUser(env, id, { used_bytes: 0 });
      return jsonResponse({ ok: true, user: updated });
    }
    if (action === 'toggle' && method === 'POST') {
      const updated = await updateUser(env, id, { is_active: existing.is_active ? 0 : 1 });
      return jsonResponse({ ok: true, user: updated });
    }
    if (action === 'renew' && method === 'POST') {
      const body = (await request.json().catch(() => ({}))) as { days?: number };
      const days = Math.max(1, Number(body.days || 30));
      const base = existing.expiry_ts && existing.expiry_ts > Date.now() ? existing.expiry_ts : Date.now();
      const updated = await updateUser(env, id, { expiry_ts: base + days * 86400 * 1000, is_active: 1 });
      return jsonResponse({ ok: true, user: updated });
    }
    if (method === 'PUT' || method === 'PATCH') {
      const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;
      const patch: Record<string, unknown> = {};
      if (body.username !== undefined) patch.username = String(body.username).trim();
      if (body.protocol !== undefined) patch.protocol = String(body.protocol);
      if (body.limit_gb !== undefined) patch.limit_gb = Math.max(0, Number(body.limit_gb));
      if (body.expiry_days !== undefined) {
        const d = Number(body.expiry_days);
        patch.expiry_ts = d > 0 ? Date.now() + d * 86400 * 1000 : 0;
      }
      if (body.proxy_country !== undefined) patch.proxy_country = String(body.proxy_country).toUpperCase();
      if (body.custom_proxy_ip !== undefined) patch.custom_proxy_ip = String(body.custom_proxy_ip).trim();
      if (body.clean_ips !== undefined) patch.clean_ips = String(body.clean_ips).trim();
      if (body.ports !== undefined) patch.ports = String(body.ports).trim();
      if (body.fragment_enabled !== undefined) patch.fragment_enabled = body.fragment_enabled ? 1 : 0;
      if (body.ech_enabled !== undefined) patch.ech_enabled = body.ech_enabled ? 1 : 0;
      if (body.note !== undefined) patch.note = String(body.note).trim();
      if (body.extra_cfg !== undefined) patch.extra_cfg = typeof body.extra_cfg === 'string' ? body.extra_cfg : JSON.stringify(body.extra_cfg || {});
      if (body.used_bytes !== undefined) patch.used_bytes = Math.max(0, Number(body.used_bytes) || 0);
      if (body.is_active !== undefined) patch.is_active = body.is_active ? 1 : 0;
      try {
        const updated = await updateUser(env, id, patch);
        return jsonResponse({ ok: true, user: updated });
      } catch (e: unknown) {
        const msg = e instanceof Error ? e.message : '';
        const isDup = /UNIQUE|constraint/i.test(msg);
        return jsonResponse(
          { error: isDup ? 'نام کاربری یا UUID تکراری است' : `خطا در ویرایش کاربر: ${msg || 'D1 error'}` },
          isDup ? 409 : 500
        );
      }
    }
    if (method === 'DELETE') {
      await deleteUser(env, id);
      return jsonResponse({ ok: true });
    }
  }

  // Live GitHub Scanner (ProxyIP / Clean IPv4 / Clean IPv6 / Edge Domains)
  if (path === '/api/scanner/fetch' && method === 'GET') {
    const rawKind = (url.searchParams.get('kind') || 'proxy').toLowerCase();
    const kind = (['proxy', 'ipv4', 'ipv6', 'domain', 'socks5'].includes(rawKind) ? rawKind : 'proxy') as 'proxy' | 'ipv4' | 'ipv6' | 'domain' | 'socks5';
    const country = (url.searchParams.get('country') || 'DE').toUpperCase();
    const limit = Math.min(80, Math.max(5, Number(url.searchParams.get('limit') || 30)));
    const result = await fetchLiveFromRepos(kind, country, limit);
    return jsonResponse({ ok: true, kind, country, count: result.items.length, ...result });
  }

  // Unified Live Multi-Source Scanner (POST /api/sources/fetch-live)
  if (path === '/api/sources/fetch-live' && method === 'POST') {
    const body = (await request.json().catch(() => ({}))) as {
      kind?: string;
      sources?: string[];
      country?: string;
      limit?: number;
      count?: number;
    };
    const requestedKind = String(body.kind || '').trim().toLowerCase();
    const sources = requestedKind
      ? [requestedKind]
      : (Array.isArray(body.sources) && body.sources.length ? body.sources : ['ipv4']);
    const cc = String(body.country || 'DE').toUpperCase();
    const limit = Math.min(80, Math.max(10, Number(body.limit || body.count || 35)));
    const gathered: string[] = [];
    const tasks: Promise<void>[] = [];

    for (const s of sources) {
      const k = s.toLowerCase();
      if (k === 'ipv4') {
        tasks.push(fetchLiveFromRepos('ipv4', cc, limit).then((r) => { r.items.forEach((x) => gathered.push(x.address)); }).catch(() => {}));
      } else if (k === 'ipv6') {
        tasks.push(fetchLiveFromRepos('ipv6', cc, limit).then((r) => { r.items.forEach((x) => gathered.push(x.address)); }).catch(() => {}));
      } else if (k === 'domain') {
        tasks.push(fetchLiveFromRepos('domain', cc, limit).then((r) => { r.items.forEach((x) => gathered.push(x.address)); }).catch(() => {}));
      } else if (k === 'proxyip' || k === 'proxy') {
        tasks.push(fetchLiveFromRepos('proxy', cc, limit).then((r) => { r.items.forEach((x) => gathered.push(`${x.address}#${x.country}`)); }).catch(() => {}));
      } else if (k === 'socks5') {
        tasks.push(fetchLiveFromRepos('socks5', cc, limit).then((r) => { r.items.forEach((x) => gathered.push(x.address)); }).catch(() => {}));
      }
    }
    await Promise.all(tasks);
    if (gathered.length === 0 && (sources.includes('proxyip') || sources.includes('proxy'))) {
      const pool = await getProxyPool(env, cc === 'AUTO' ? 'ALL' : cc);
      pool.slice(0, limit).forEach((p) => gathered.push(`${p.address}#${p.country}`));
    }
    const unique = Array.from(new Set(gathered)).slice(0, limit);
    return jsonResponse({ ok: true, kind: requestedKind || sources[0], count: unique.length, ips: unique });
  }

  // Live Edge Latency / Ping Test for Scanned Endpoints (POST /api/scanner/ping)
  if (path === '/api/scanner/ping' && method === 'POST') {
    const body = (await request.json().catch(() => ({}))) as { addresses?: string[] };
    const list = (Array.isArray(body.addresses) ? body.addresses : [])
      .map((s) => String(s || '').trim())
      .filter(Boolean)
      .slice(0, 20);
    if (!list.length) return jsonResponse({ error: 'آدرسی برای تست ارسال نشده است' }, 400);

    const probeOne = async (raw: string): Promise<{ address: string; ok: boolean; latency_ms: number }> => {
      const bare = raw.split('#')[0].trim();
      let host = bare;
      let port = 443;
      if (bare.startsWith('[')) {
        const end = bare.indexOf(']');
        host = bare.slice(0, end + 1);
        const after = bare.slice(end + 2);
        if (after) port = Number(after) || 443;
      } else {
        const idx = bare.lastIndexOf(':');
        if (idx > 0) {
          host = bare.slice(0, idx);
          port = Number(bare.slice(idx + 1)) || 443;
        }
      }
      const t0 = Date.now();
      try {
        const sock = connect({ hostname: host, port });
        const opened = await Promise.race([
          sock.opened.then(() => true),
          new Promise<boolean>((resolve) => setTimeout(() => resolve(false), 2200))
        ]);
        const ms = Math.max(1, Date.now() - t0);
        try { sock.close(); } catch {}
        return { address: raw, ok: opened, latency_ms: opened ? ms : 9999 };
      } catch {
        return { address: raw, ok: false, latency_ms: 9999 };
      }
    };

    const results = await Promise.all(list.map(probeOne));
    results.sort((a, b) => a.latency_ms - b.latency_ms);
    const reachable = results.filter((r) => r.ok).length;
    return jsonResponse({ ok: true, tested: results.length, reachable, results });
  }

  // Apply Scanned Endpoints Directly to All Users (POST /api/scanner/apply-all-users)
  if (path === '/api/scanner/apply-all-users' && method === 'POST') {
    const body = (await request.json().catch(() => ({}))) as {
      addresses?: string[];
      mode?: 'clean_ips' | 'proxy_ip';
    };
    const addrs = (Array.isArray(body.addresses) ? body.addresses : [])
      .map((s) => String(s || '').trim())
      .filter(Boolean)
      .slice(0, 30);
    if (!addrs.length) return jsonResponse({ error: 'آدرسی برای اعمال انتخاب نشده است' }, 400);
    const mode = body.mode === 'proxy_ip' ? 'proxy_ip' : 'clean_ips';
    const users = await listUsers(env);
    let updated = 0;
    const joined = addrs.join('\n');
    for (const u of users) {
      try {
        if (mode === 'proxy_ip') {
          await updateUser(env, u.id, { custom_proxy_ip: joined });
        } else {
          await updateUser(env, u.id, { clean_ips: joined });
        }
        updated++;
      } catch {}
    }
    if (mode === 'clean_ips') {
      await setSetting(env, 'default_clean_ips', joined);
    }
    return jsonResponse({ ok: true, mode, updated_users: updated, count: addrs.length });
  }


  // Live-verified country-categorized SOCKS5 / HTTP smart proxy chain (/api/proxy-chain/live)
  if (path === '/api/proxy-chain/live' && method === 'GET') {
    const cc = (url.searchParams.get('country') || 'AUTO').trim().toUpperCase();
    const proto = url.searchParams.get('protocol') === 'http' ? 'http' : 'socks5';
    const limit = Math.min(12, Math.max(3, Number(url.searchParams.get('limit') || 8)));
    const candidates = await fetchLiveProxyChainByCountry(cc, proto, 14);
    const verified = await verifyChainCandidates(candidates, limit, 2600);
    const smartToken = `smart:${cc}:${proto}`;
    const safeItems = verified.map((v, idx) => ({
      id: `${v.country}-${idx + 1}`,
      label: `MiLi Smart ${v.protocol.toUpperCase()} · ${v.country} #${idx + 1}`,
      country: v.country,
      protocol: v.protocol,
      latency_ms: v.latency_ms,
      alive: true,
      token: smartToken
    }));
    return jsonResponse({
      ok: true,
      country: cc,
      protocol: proto,
      smart_token: smartToken,
      tested: candidates.length,
      alive_count: safeItems.length,
      items: safeItems
    });
  }

  // Fetch live clean IPs from built-in signed online API
  if (path === '/api/preferred-ips/fetch-online' && method === 'POST') {
    const body = (await request.json().catch(() => ({}))) as { kind?: 'ipv4' | 'ipv6' | 'all'; limit?: number };
    const kind = body.kind === 'ipv6' || body.kind === 'ipv4' ? body.kind : 'ipv4';
    const limit = Math.min(40, Math.max(4, Number(body.limit || 16)));
    let items = await fetchSignedEdgeApiIps(kind, limit);
    if (items.length === 0) {
      const fb = await fetchLiveFromRepos(kind, 'DE', limit);
      items = fb.items;
    }
    return jsonResponse({
      ok: true,
      count: items.length,
      ips: Array.from(new Set(items.map((x) => stripEndpointPort(x.address)).filter(Boolean))),
      items
    });
  }

  // Random Clean IP or Country-Matched ProxyIP picker for User Editor
  if (path === '/api/random-ips' && method === 'GET') {
    const kind = (url.searchParams.get('kind') || 'clean').toLowerCase();
    const rawCc = (url.searchParams.get('country') || 'DE').toUpperCase();
    const cc = rawCc.startsWith('MULTI:') ? rawCc.slice(6).split(',')[0] || 'DE' : (rawCc === 'AUTO' || rawCc === 'MULTI' ? 'ALL' : rawCc);
    const count = Math.min(20, Math.max(1, Number(url.searchParams.get('count') || 6)));
    let candidates: string[] = [];
    if (kind === 'proxy') {
      const pool = await getProxyPool(env, cc);
      candidates = pool.map((p) => p.address);
      if (candidates.length < count) {
        const live = await fetchLiveFromRepos('proxy', cc === 'ALL' ? 'DE' : cc, 25).catch(() => ({ items: [] }));
        candidates.push(...live.items.map((x) => x.address));
      }
      if (candidates.length === 0) {
        candidates = (DEFAULT_PROXY_POOL[cc] || DEFAULT_PROXY_POOL.DE || []).slice();
      }
    } else {
      const live = await fetchLiveFromRepos('ipv4', 'DE', 30).catch(() => ({ items: [] }));
      candidates = [...live.items.map((x) => stripEndpointPort(x.address)), ...PREFERRED_EDGE_DOMAINS.map(stripEndpointPort)].filter(Boolean);
    }
    // Fisher-Yates shuffle
    for (let i = candidates.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [candidates[i], candidates[j]] = [candidates[j], candidates[i]];
    }
    const picked = Array.from(new Set(candidates)).slice(0, count);
    return jsonResponse({ ok: true, kind, country: cc, ips: picked });
  }

  // Apply scanned IPs/domains directly to Panel Clean IPs or D1 Proxy Pool
  if (path === '/api/scanner/apply' && method === 'POST') {
    const body = (await request.json().catch(() => ({}))) as {
      target?: 'clean_ips' | 'proxy_pool';
      country?: string;
      addresses?: string[];
    };
    const addrs = (body.addresses || []).map((a) => String(a).trim()).filter(Boolean);
    if (addrs.length === 0) return jsonResponse({ error: 'آدرسی برای اعمال انتخاب نشده است' }, 400);

    if (body.target === 'proxy_pool') {
      const cc = String(body.country || 'CUSTOM').toUpperCase();
      const entries = addrs.map((a) => ({ address: a.includes(':') ? a : `${a}:443`, country: cc }));
      const seeded = await atomicSeedProxyPool(env, entries);
      return jsonResponse({ ok: true, target: 'proxy_pool', ...seeded });
    } else {
      const settings = await getAllSettings(env);
      const existing = settings.default_clean_ips.split(/[\n,]/).map((s) => s.trim()).filter(Boolean);
      const merged = Array.from(new Set([...addrs, ...existing])).slice(0, 60).join('\n');
      await setSetting(env, 'default_clean_ips', merged);
      return jsonResponse({ ok: true, target: 'clean_ips', count: addrs.length });
    }
  }

  // Quick add default CF domains
  if (path === '/api/scanner/add-defaults' && method === 'POST') {
    const settings = await getAllSettings(env);
    const existing = settings.default_clean_ips.split(/[\n,]/).map((s) => s.trim()).filter(Boolean);
    const merged = Array.from(new Set([...PREFERRED_EDGE_DOMAINS, ...existing])).slice(0, 60).join('\n');
    await setSetting(env, 'default_clean_ips', merged);
    return jsonResponse({ ok: true, count: PREFERRED_EDGE_DOMAINS.length });
  }

  // Authentic Telegram WebProxy (MTProto over WebSocket) Admin API
  if (path.startsWith('/api/telegram-proxy/')) {
    const action = path.slice('/api/telegram-proxy/'.length).replace(/\/+$/, '');
    return await handleTelegramProxyAdminApi(request, env, url, action);
  }

  // Telegram WebProxy settings
  if (path === '/api/telegram-proxy' && method === 'POST') {
    const body = (await request.json().catch(() => ({}))) as { enabled?: boolean; secret?: string };
    const updates: Record<string, string> = {};
    if (typeof body.enabled === 'boolean') updates.tg_proxy_enabled = body.enabled ? '1' : '0';
    if (typeof body.secret === 'string') {
      updates.tg_proxy_secret = body.secret.trim() || `ee${randomHex(16)}636c6f7564666c6172652e636f6d`;
    }
    await setSettingsBulk(env, updates);
    return jsonResponse({ ok: true, ...updates });
  }

  // Backup & Restore JSON (Full Export + Upsert Import including Telegram Proxy)
  if ((path === '/api/backup' || path === '/api/backup/export') && method === 'GET') {
    const [users, settings, tgRow] = await Promise.all([listUsers(env), getAllSettings(env), tgpLoadRow(env, true)]);
    return jsonResponse({
      ok: true,
      exported_at: new Date().toISOString(),
      version: '4.0.0',
      users,
      settings: { ...settings, cf_api_token: '' },
      telegram_proxy: tgRow.secret ? { name: tgRow.name, secret: tgRow.secret, enabled: tgRow.enabled, status: tgRow.status } : null
    });
  }

  if ((path === '/api/restore' || path === '/api/backup/import') && method === 'POST') {
    const raw = (await request.json().catch(() => null)) as Record<string, unknown> | null;
    if (!raw || typeof raw !== 'object') {
      return jsonResponse({ ok: false, error: 'Invalid JSON backup payload' }, 400);
    }
    const payload = (raw.data && typeof raw.data === 'object' ? raw.data : raw) as {
      users?: Array<Record<string, unknown>>;
      settings?: Record<string, unknown>;
      telegram_proxy?: { name?: string; secret?: string; enabled?: number | boolean; status?: string } | null;
      telegramProxy?: { name?: string; secret?: string; enabled?: number | boolean; status?: string } | null;
    };
    let createdUsers = 0;
    let updatedUsers = 0;
    if (Array.isArray(payload.users)) {
      for (const u of payload.users) {
        try {
          const res = await upsertUser(env, {
            username: String(u.username || `restored-${randomHex(2)}`),
            uuid: String(u.uuid || generateUUID()),
            protocol: (['vless', 'trojan', 'xhttp', 'ss', 'swarm', 'both', 'all'].includes(String(u.protocol)) ? String(u.protocol) : 'both') as 'vless' | 'trojan' | 'xhttp' | 'ss' | 'swarm' | 'both' | 'all',
            limit_gb: Number(u.limit_gb ?? 50),
            used_bytes: Number(u.used_bytes ?? 0),
            expiry_ts: Number(u.expiry_ts ?? 0),
            is_active: Number(u.is_active ?? 1) ? 1 : 0,
            proxy_country: String(u.proxy_country || 'AUTO'),
            custom_proxy_ip: String(u.custom_proxy_ip || ''),
            clean_ips: String(u.clean_ips || ''),
            ports: String(u.ports || '443,2053,2083,8443,80,2086,2095'),
            fragment_enabled: Number(u.fragment_enabled ?? 0) ? 1 : 0,
            ech_enabled: Number(u.ech_enabled ?? 0) ? 1 : 0,
            note: String(u.note || '')
          });
          if (res === 'created') createdUsers++;
          else updatedUsers++;
        } catch {}
      }
    }
    const PRESERVED_LOCAL_KEYS = new Set([
      'panel_path', 'sub_path', 'cf_api_token', 'cf_account_id',
      'worker_name', 'deploy_target', 'password_hash', 'session_secret'
    ]);
    let restoredSettings = 0;
    if (payload.settings && typeof payload.settings === 'object') {
      const safe: Record<string, string> = {};
      for (const [k, v] of Object.entries(payload.settings)) {
        if (!k.startsWith('__') && !PRESERVED_LOCAL_KEYS.has(k) && v !== undefined && v !== null) {
          safe[k] = String(v);
          restoredSettings++;
        }
      }
      if (Object.keys(safe).length > 0) await setSettingsBulk(env, safe);
    }
    const activeSettings = await getAllSettings(env);
    let restoredTgProxy = false;
    const tp = payload.telegram_proxy || payload.telegramProxy;
    if (tp && tp.secret && tgpIsValidSecret(String(tp.secret))) {
      restoredTgProxy = await tgpSaveRow(env, {
        name: String(tp.name || 'MiLi-Telegram-Proxy'),
        secret: String(tp.secret).trim().toLowerCase(),
        enabled: tp.enabled ? 1 : 0,
        status: tp.enabled ? 'active' : 'stopped'
      });
    }
    return jsonResponse({
      ok: true,
      restored_users: createdUsers + updatedUsers,
      created_users: createdUsers,
      updated_users: updatedUsers,
      restored_settings: restoredSettings,
      restored_tg_proxy: restoredTgProxy,
      panel_path: activeSettings.panel_path || '/mili',
      sub_path: activeSettings.sub_path || '/sub'
    });
  }

  // ProxyIP pool endpoints
  if (path === '/api/proxy-pool' && method === 'GET') {
    const country = url.searchParams.get('country') || 'ALL';
    const items = await getProxyPool(env, country);
    const regions = Object.keys(DEFAULT_PROXY_POOL).sort();
    return jsonResponse({ ok: true, regions, count: items.length, items, entries: items });
  }

  if (path === '/api/proxy-pool/seed' && method === 'POST') {
    const body = (await request.json().catch(() => ({}))) as { raw?: string };
    let customEntries: Array<{ address: string; country: string }> | undefined;
    if (body.raw && body.raw.trim().length > 0) {
      customEntries = [];
      let cur = 'CUSTOM';
      for (const line of body.raw.split('\n')) {
        const s = line.trim();
        if (!s) continue;
        if (s.startsWith('#')) {
          cur = s.slice(1).trim().toUpperCase() || 'CUSTOM';
        } else {
          customEntries.push({ address: s.includes(':') ? s : `${s}:443`, country: cur });
        }
      }
    }
    const res = await atomicSeedProxyPool(env, customEntries);
    return jsonResponse({ ok: true, ...res });
  }

  // Live ProxyIP tester
  if (path === '/api/proxy-pool/test' && method === 'POST') {
    const body = (await request.json().catch(() => ({}))) as { address?: string };
    const addr = String(body.address || '').trim();
    if (!addr) return jsonResponse({ error: 'آدرس پروکسی وارد نشده است' }, 400);
    const host = addr.startsWith('[') ? addr.slice(0, addr.indexOf(']') + 1) : addr.split(':')[0];
    const port = addr.includes(':') && !addr.endsWith(']') ? Number(addr.split(':').pop()) || 443 : 443;
    const t0 = Date.now();
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 3500);
      await fetch(`https://${host}:${port}/cdn-cgi/trace`, { signal: controller.signal }).catch(() => null);
      clearTimeout(timer);
      return jsonResponse({ ok: true, address: addr, reachable: true, latency_ms: Date.now() - t0 });
    } catch {
      return jsonResponse({ ok: true, address: addr, reachable: false, latency_ms: Date.now() - t0 });
    }
  }

  // Dead-IP & Self-Healing Health Engine Endpoints
  if (path === '/api/health/dead' && method === 'GET') {
    const settings = await getAllSettings(env);
    const snap = await getQuarantineSnapshot(env);
    return jsonResponse({
      ok: true,
      auto_prune_dead: settings.auto_prune_dead !== '0',
      auto_heal_proxy: settings.auto_heal_proxy !== '0',
      ...snap
    });
  }

  if (path === '/api/health/sweep' && method === 'POST') {
    const body = (await request.json().catch(() => ({}))) as { endpoints?: string[]; maxProbe?: number };
    const settings = await getAllSettings(env);
    const list = Array.isArray(body.endpoints) && body.endpoints.length > 0
      ? body.endpoints.map((x) => String(x || '').trim()).filter(Boolean)
      : collectPanelCleanEndpoints(settings);
    const report = await sweepCleanEndpoints(env, list, {
      maxProbe: typeof body.maxProbe === 'number' ? body.maxProbe : 10,
      concurrency: 4,
      timeoutMs: 1400,
      forcePersist: true
    });
    return jsonResponse({ ok: true, ...report });
  }

  if (path === '/api/health/clear' && method === 'POST') {
    const body = (await request.json().catch(() => ({}))) as { target?: string };
    const res = await clearQuarantine(env, body.target);
    return jsonResponse({ ok: true, ...res });
  }

  // Settings
  if (path === '/api/settings' && method === 'GET') {
    const settings = await getAllSettings(env);
    return jsonResponse({
      ok: true,
      settings: { ...settings, cf_api_token: settings.cf_api_token ? '••••••••' : '' }
    });
  }

  if (path === '/api/settings' && method === 'POST') {
    const body = (await request.json().catch(() => ({}))) as Record<string, string>;
    const allowed = [
      'theme', 'ui_mode', 'camouflage_mode', 'camouflage_url', 'panel_path', 'sub_path',
      'default_proxy_country', 'default_clean_ips', 'default_ports', 'fragment_length',
      'fragment_interval', 'fragment_packets', 'ech_domain', 'doh_url', 'anti_abuse_strict',
      'tg_proxy_enabled', 'tg_proxy_secret', 'cf_account_id', 'cf_api_token', 'worker_name',
      'allow_preferred_api', 'nat64_enabled', 'nat64_prefix', 'ws_early_data', 'node_prefix', 'max_sub_nodes', 'block_scanners', 'worker_egress_region', 'auto_prune_dead', 'auto_heal_proxy'
    ];
    const clean: Record<string, string> = {};
    for (const k of allowed) {
      if (typeof body[k] === 'string') {
        if (k === 'cf_api_token' && body[k].startsWith('••')) continue;
        clean[k] = body[k].trim();
      }
    }
    await setSettingsBulk(env, clean);
    return jsonResponse({ ok: true });
  }

  // Cloudflare Worker Placement API
  if (path === '/api/update-placement' && method === 'POST') {
    const body = (await request.json().catch(() => ({}))) as { mode?: string; region?: string };
    const settings = await getAllSettings(env);
    const token = settings.cf_api_token || env.CF_API_TOKEN || '';
    const accountId = settings.cf_account_id || env.CF_ACCOUNT_ID || '';
    const workerName = settings.worker_name || env.WORKER_NAME || '';
    if (!token || !accountId || !workerName) {
      return jsonResponse({ error: 'ابتدا CF Account ID، توکن API و نام ورکر را در تنظیمات وارد کنید' }, 400);
    }
    const placementPayload =
      body.mode === 'manual' && body.region
        ? { placement: { mode: 'targeted', region: body.region } }
        : { placement: { mode: 'smart' } };
    try {
      const cfRes = await fetch(
        `https://api.cloudflare.com/client/v4/accounts/${accountId}/workers/scripts/${workerName}/settings`,
        {
          method: 'PATCH',
          headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
          body: JSON.stringify(placementPayload)
        }
      );
      const cfJson = await cfRes.json();
      return jsonResponse({ ok: cfRes.ok, result: cfJson }, cfRes.ok ? 200 : 400);
    } catch {
      return jsonResponse({ error: 'خطا در ارتباط با API کلودفلر' }, 502);
    }
  }


  // Telegram WebProxy Generator & Status (/api/tg-proxy)
  if (path === '/api/tg-proxy' && (method === 'GET' || method === 'POST')) {
    const settings = await getAllSettings(env);
    let secret = settings.tg_proxy_secret || '';
    const body = method === 'POST' ? ((await request.json().catch(() => ({}))) as { rotate?: boolean; enabled?: boolean }) : {};
    if (!secret || body.rotate) {
      secret = randomHex(16);
      await setSettingsBulk(env, { tg_proxy_enabled: '1', tg_proxy_secret: secret });
    } else if (body.enabled !== undefined) {
      await setSettingsBulk(env, { tg_proxy_enabled: body.enabled ? '1' : '0' });
    }
    const hostHex = Array.from(new TextEncoder().encode(url.hostname))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
    const tlsSecret = 'ee' + secret + hostHex;
    const tgLink = `https://t.me/proxy?server=${encodeURIComponent(url.hostname)}&port=443&secret=${tlsSecret}`;
    const relayUrl = `${url.origin}/tg-relay/${secret}/`;
    return jsonResponse({
      ok: true,
      enabled: settings.tg_proxy_enabled !== '0',
      secret,
      tls_secret: tlsSecret,
      server: url.hostname,
      port: 443,
      tg_link: tgLink,
      relay_url: relayUrl
    });
  }

  // Check for newer MiLi-Panel release
  if ((path === '/api/update/check' || path === '/api/check-update') && method === 'GET') {
    const current = PANEL_VERSION;
    const settings = await getAllSettings(env);
    const hasToken = Boolean((settings.cf_api_token && !settings.cf_api_token.startsWith('••')) || env.CF_API_TOKEN);
    const ghRepo = atob('bWlsYWRqYWhhbmkvTWlMaS1QYW5lbA==');
    const noCacheHdrs = { 'User-Agent': 'MiLi-Edge/8.0', 'Cache-Control': 'no-cache, no-store', 'Pragma': 'no-cache' };
    try {
      let ref = 'main';
      try {
        const cRes = await fetch(`https://api.github.com/repos/${ghRepo}/commits/main?t=${Date.now()}`, {
          headers: { ...noCacheHdrs, Accept: 'application/vnd.github+json' },
          cf: { cacheTtl: 0, cacheEverything: false }
        } as RequestInit);
        if (cRes.ok) {
          const cj = (await cRes.json()) as { sha?: string };
          if (cj?.sha && /^[0-9a-f]{7,40}$/i.test(cj.sha)) ref = cj.sha;
        }
      } catch {}
      const verUrl = `https://raw.githubusercontent.com/${ghRepo}/${ref}/version.json?t=${Date.now()}`;
      const r = await fetch(verUrl, {
        headers: noCacheHdrs,
        cf: { cacheTtl: 0, cacheEverything: false }
      } as RequestInit);
      if (r.ok) {
        const j = (await r.json()) as { version?: string; notes?: string };
        const rawLatest = String(j.version || current).replace(/^v/i, '');
        const cmp = (() => {
          const a = rawLatest.split('.').map((n) => parseInt(n, 10) || 0);
          const b = current.split('.').map((n) => parseInt(n, 10) || 0);
          for (let i = 0; i < Math.max(a.length, b.length); i++) {
            if ((a[i] || 0) !== (b[i] || 0)) return (a[i] || 0) - (b[i] || 0);
          }
          return 0;
        })();
        const isNewer = cmp > 0;
        const latest = cmp >= 0 ? rawLatest : current;
        return jsonResponse({ ok: true, current, latest, has_update: isNewer, has_token: hasToken, notes: j.notes || '' });
      }
    } catch {}
    return jsonResponse({ ok: true, current, latest: current, has_update: false, has_token: hasToken, notes: '' });
  }

  // Self-update panel directly from inside MiLiOS (uses stored CF_API_TOKEN automatically!)
  if ((path === '/api/update/apply' || path === '/api/update-panel') && method === 'POST') {
    const body = (await request.json().catch(() => ({}))) as { cf_api_token?: string; worker_name?: string; target?: string };
    const settings = await getAllSettings(env);
    const token = (
      (body.cf_api_token && !body.cf_api_token.startsWith('••') ? body.cf_api_token : '') ||
      (settings.cf_api_token && !settings.cf_api_token.startsWith('••') ? settings.cf_api_token : '') ||
      env.CF_API_TOKEN ||
      ''
    ).trim();
    if (!token) {
      return jsonResponse({ error: 'توکن کلودفلر برای آپدیت یافت نشد. یک‌بار توکن را وارد کنید تا ذخیره شود.' }, 400);
    }
    try {
      let accountId = (settings.cf_account_id || env.CF_ACCOUNT_ID || '').trim();
      if (!accountId) {
        const accRes = await fetch('https://api.cloudflare.com/client/v4/accounts?per_page=5', {
          headers: { Authorization: `Bearer ${token}` }
        });
        const accJson = (await accRes.json()) as { result?: Array<{ id: string }> };
        accountId = accJson.result?.[0]?.id || '';
      }
      const scriptName = (body.worker_name || settings.worker_name || env.WORKER_NAME || url.hostname.split('.')[0] || '').trim();
      const deployTarget = (body.target || env.CF_DEPLOY_TARGET || (url.hostname.endsWith('.pages.dev') ? 'pages' : 'worker')).toLowerCase();
      if (!accountId || !scriptName) {
        return jsonResponse({ error: 'Account ID یا نام پروژه شناسایی نشد' }, 400);
      }

      const ghRepo = atob('bWlsYWRqYWhhbmkvTWlMaS1QYW5lbA==');
      const noCacheInit = {
        headers: { 'User-Agent': 'MiLi-Edge/8.0', 'Cache-Control': 'no-cache, no-store', 'Pragma': 'no-cache' },
        cf: { cacheTtl: 0, cacheEverything: false }
      } as RequestInit;
      // Resolve immutable commit SHA first so Fastly/GitHub raw CDN NEVER serves a 5-min stale worker.js!
      let ref = 'main';
      try {
        const cRes = await fetch(`https://api.github.com/repos/${ghRepo}/commits/main?t=${Date.now()}`, {
          headers: { 'User-Agent': 'MiLi-Edge/8.0', Accept: 'application/vnd.github+json', 'Cache-Control': 'no-cache, no-store' },
          cf: { cacheTtl: 0, cacheEverything: false }
        } as RequestInit);
        if (cRes.ok) {
          const cj = (await cRes.json()) as { sha?: string };
          if (cj?.sha && /^[0-9a-f]{7,40}$/i.test(cj.sha)) ref = cj.sha;
        }
      } catch {}
      const verUrl = `https://raw.githubusercontent.com/${ghRepo}/${ref}/version.json?t=${Date.now()}`;
      const bundleUrl = `https://raw.githubusercontent.com/${ghRepo}/${ref}/dist/worker.js?t=${Date.now()}`;
      const [verRes, srcRes] = await Promise.all([
        fetch(verUrl, noCacheInit).catch(() => null),
        fetch(bundleUrl, noCacheInit)
      ]);
      if (!srcRes.ok) return jsonResponse({ error: 'دریافت آخرین نسخه از گیت‌هاب ناموفق بود' }, 502);
      const rawCode = await srcRes.text();
      if (!rawCode || rawCode.length < 50000 || !rawCode.includes('export')) {
        return jsonResponse({ error: 'فایل دریافتی ناقص است؛ لطفاً چند ثانیه بعد دوباره تلاش کنید.' }, 502);
      }
      let deployedVersion = '';
      if (verRes && verRes.ok) {
        try {
          const vj = (await verRes.json()) as { version?: string };
          deployedVersion = String(vj.version || '').replace(/^v/i, '').trim();
        } catch {}
      }
      if (!deployedVersion) {
        const vm = rawCode.match(/MiLi Build v([0-9]+\.[0-9]+\.[0-9]+)/) || rawCode.match(/version:["']([0-9]+\.[0-9]+\.[0-9]+)["']/);
        deployedVersion = vm ? vm[1] : 'latest';
      }
      const code = buildUniqueBundle(rawCode);

      const formatCfErr = (status: number, msg?: string) => {
        const raw = msg || '';
        if (status === 429 || /rate limit/i.test(raw)) {
          return 'محدودیت موقت کلودفلر (Rate Limit): ۱ تا ۲ دقیقه صبر کنید و دوباره یک‌بار بزنید.';
        }
        if (status === 401 || status === 403 || /authentication/i.test(raw)) {
          return 'خطای احراز هویت توکن کلودفلر (Authentication Error): توکن ذخیره‌شده منقضی یا بدون دسترسی است؛ توکن جدید را در کادر بالا وارد کنید.';
        }
        return raw || 'خطا در بروزرسانی کلودفلر';
      };
      if (deployTarget === 'pages') {
        const form = new FormData();
        form.append('manifest', JSON.stringify({}));
        form.append('_worker.js', new Blob([code], { type: 'application/javascript+module' }), '_worker.js');
        const up = await fetch(`https://api.cloudflare.com/client/v4/accounts/${accountId}/pages/projects/${scriptName}/deployments`, {
          method: 'POST',
          headers: { Authorization: `Bearer ${token}` },
          body: form
        });
        const upJson = (await up.json()) as { success?: boolean; errors?: Array<{ message: string }> };
        if (!upJson.success) return jsonResponse({ error: formatCfErr(up.status, upJson.errors?.[0]?.message) }, up.status === 429 ? 429 : 400);
      } else {
        const setRes = await fetch(`https://api.cloudflare.com/client/v4/accounts/${accountId}/workers/scripts/${scriptName}/settings`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        const setJson = (await setRes.json()) as { result?: { bindings?: Array<Record<string, unknown>>; placement?: unknown } };
        const nonSecretBindings = (setJson.result?.bindings || []).filter((b) => b.type !== 'secret_text');
        const metadata: Record<string, unknown> = {
          main_module: 'worker.js',
          compatibility_date: '2024-11-12',
          compatibility_flags: ['nodejs_compat'],
          keep_bindings: ['secret_text'],
          bindings: nonSecretBindings
        };
        if (setJson.result?.placement) metadata.placement = setJson.result.placement;

        const form = new FormData();
        form.append('metadata', new Blob([JSON.stringify(metadata)], { type: 'application/json' }));
        form.append('worker.js', new Blob([code], { type: 'application/javascript+module' }), 'worker.js');

        const up = await fetch(`https://api.cloudflare.com/client/v4/accounts/${accountId}/workers/scripts/${scriptName}`, {
          method: 'PUT',
          headers: { Authorization: `Bearer ${token}` },
          body: form
        });
        const upJson = (await up.json()) as { success?: boolean; errors?: Array<{ message: string }> };
        if (!upJson.success) return jsonResponse({ error: formatCfErr(up.status, upJson.errors?.[0]?.message) }, up.status === 429 ? 429 : 400);
      }

      await setSettingsBulk(env, { cf_account_id: accountId, cf_api_token: token, worker_name: scriptName });
      return jsonResponse({ ok: true, version: deployedVersion, ref: ref.slice(0, 7), deploy_target: deployTarget, message: 'پنل MiLiOS با موفقیت بروزرسانی شد (D1 و کاربران حفظ شدند)' });
    } catch (e: unknown) {
      return jsonResponse({ error: e instanceof Error ? e.message : 'خطا در بروزرسانی' }, 500);
    }
  }

  return jsonResponse({ error: 'مسیر API یافت نشد' }, 404);
}
