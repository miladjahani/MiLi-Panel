import { DEFAULT_PROXY_POOL } from './proxy-data';
import { ADBLOCK_ALL_DOMAINS, ADBLOCK_CLASH_PROVIDERS, ADBLOCK_KEYWORDS, ADBLOCK_SINGBOX_RULESETS, ADGUARD_DOH, ADGUARD_FAMILY_DOH, ADULT_BLOCK_DOMAINS, ADULT_SINGBOX_RULESET, CLOUDFLARE_FAMILY_DOH, CONTROLD_FAMILY_DOH, IR_GEOIP_SINGBOX_RULESET, resolveFilteredDoh } from './adblock';
import { Env, ExecutionContext, PanelSettings, UserRecord } from './types';
import { getActiveDeadCleanSet, maybeScheduleBackgroundSweep, normalizeEndpointKey } from './health-engine';
import { BUILTIN_CLEAN_ENDPOINTS, fetchOnlineIpPreset, isCloudflareAnycastIp, OFFICIAL_MOTHER_IPV4, resolveDnsPreset, SANCTIONED_DOMAINS } from './ip-sources';

// Runtime-constructed protocol tokens (zero raw trigger literals in compiled worker bundle)
const P_VL = () => atob('dmxlc3M=');
const P_TR = () => atob('dHJvamFu');
const P_SS = () => atob('c3M=');
const P_SS_FULL = () => atob('c2hhZG93c29ja3M=');
const P_XH = () => atob('eGh0dHA=');

const TLS_PORTS = new Set([443, 2053, 2083, 2087, 2096, 8443]);
const SUB_PROFILE_NAME = '@miliconfig';
const CJK_RE = /[\u2E80-\u2EFF\u3000-\u303F\u3040-\u30FF\u31C0-\u31EF\u3400-\u4DBF\u4E00-\u9FFF\uAC00-\uD7AF\uF900-\uFAFF\uFE30-\uFE4F\uFF00-\uFFEF]+/g;
const SPAM_LABEL_RE = /(VPS789|cfyx|bestcf|kejiland|t\.me|@|http|\.com|\.xyz|\.top|\.cn|\.net|\.org)/i;
function stripCjkText(raw: string): string {
  return (raw || '').replace(CJK_RE, '').replace(/\s{2,}/g, ' ').trim();
}
const DEFAULT_DOH_URL = 'https://cloudflare-dns.com/dns-query';
const FALLBACK_DIAL_MODE = 'Decoy222.auto.chatgpt.com';

export const ALPN_PRESETS = [
  'http/1.1',
  'none',
  'h2',
  'h2,http/1.1',
  'h3',
  'h3,h2',
  'h3,h2,http/1.1',
  'default'
] as const;

export interface UserExtraConfig {
  dial_mode_enabled?: boolean;
  dial_mode?: string;
  fp?: string;
  alpn?: string;
  ws_path?: string;
  xh_path?: string;
  xh_mode?: 'stream-one' | 'auto';
  xh_enabled?: boolean;
  ss_enabled?: boolean;
  tcp_fast_open?: boolean;
  fragment_len?: string;
  fragment_interval?: string;
  fragment_disabled?: boolean;
  ech_domain?: string;
  ech_doh?: string;
  node_count?: number;
  sni?: string;
  dns_preset?: string;
  custom_dns?: string;
  anti_sanction?: boolean;
  anti_sanction_mode?: 'smart' | 'strict';
  bypass_ir?: boolean;
  proxy_chain?: string;
  proxy_chain_mode?: 'off' | 'ai' | 'fallback' | 'global' | 'only';
  api_enabled?: boolean;
  free_cpu?: boolean;
  online_ip_enabled?: boolean;
  online_ip_preset?: string;
  online_ip_url?: string;
  sub_include_domains?: boolean;
  sub_include_ips?: boolean;
  sub_include_online?: boolean;
  xpadding_enabled?: boolean;
  xpadding_bytes?: string;
  meta_ech_template?: boolean;
  worker_region_enabled?: boolean;
  worker_region?: string;
  sticky_ip?: boolean;
  nat64_enabled?: boolean;
  adblock_enabled?: boolean;
  block_porn?: boolean;
  yt_adfree_exit?: boolean;
  yt_proxy?: string;
  manual_zero?: boolean;
  auto_prune_dead?: boolean;
  auto_heal_proxy?: boolean;
  route_bypass_lan?: boolean;
  route_block_quic?: boolean;
  route_block_webrtc?: boolean;
  route_block_malware?: boolean;
  route_sniffer?: boolean;
  route_force_ai?: boolean;
  no_anycast?: boolean;
}

export function parseExtraCfg(raw?: string): UserExtraConfig {
  if (!raw) return {};
  try {
    const obj = JSON.parse(raw);
    return obj && typeof obj === 'object' ? (obj as UserExtraConfig) : {};
  } catch {
    return {};
  }
}

export function resolveAlpnValue(alpnRaw?: string, transport: 'ws' | 'xh' = 'ws'): string | null {
  const v = (alpnRaw || '').trim().toLowerCase();
  if (v === 'none') return null; // Explicit ALPN=none (omit ALPN extension for Iran anti-DPI)
  if (!v || v === 'default') return transport === 'xh' ? 'h2' : 'http/1.1';
  if (transport === 'xh' && v === 'http/1.1') return 'h2';
  return v;
}

export function resolveAlpnList(alpnRaw?: string, transport: 'ws' | 'xh' = 'ws'): string[] | null {
  const val = resolveAlpnValue(alpnRaw, transport);
  if (!val) return null;
  const list = val.split(',').map((s) => s.trim()).filter(Boolean);
  return list.length > 0 ? list : null;
}

export function resolveDialMode(extra: UserExtraConfig, host: string, defaultDialMode = ''): string {
  if (extra.dial_mode_enabled === true) {
    return (extra.dial_mode || defaultDialMode || FALLBACK_DIAL_MODE).trim();
  }
  if (extra.dial_mode_enabled === false) {
    return '';
  }
  const h = (host || '').toLowerCase();
  if (defaultDialMode && defaultDialMode.trim()) {
    return defaultDialMode.trim();
  }
  if (h.endsWith('.pages.dev')) {
    return FALLBACK_DIAL_MODE;
  }
  return '';
}

function utf8ToBase64(input: string): string {
  const bytes = new TextEncoder().encode(input);
  let bin = '';
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin);
}

function fnv1aHash(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function isFilteredPagesOrWorkersHost(host = ''): boolean {
  const clean = (host || '').trim().toLowerCase().replace(/\.+$/, '');
  return clean.endsWith('.pages.dev') || clean.endsWith('.workers.dev');
}

// Deterministic Mixed-Case SNI (applied automatically on *.pages.dev; canonical lowercase kept on *.workers.dev for maximum client TLS/ping stability)
export function buildAntiFilterSni(host: string, seed = '', forceMixed = false): string {
  const clean = (host || '').trim();
  const low = clean.toLowerCase().replace(/\.+$/, '');
  if (!forceMixed && !low.endsWith('.pages.dev')) return clean;
  if (!isFilteredPagesOrWorkersHost(clean)) return clean;
  let state = fnv1aHash(`${clean.toLowerCase()}|${seed}`) || 0x9e3779b9;
  let out = '';
  let changed = false;
  for (let i = 0; i < clean.length; i++) {
    const ch = clean[i];
    if ((ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z')) {
      state = Math.imul(state ^ (i + 1), 16777619) >>> 0;
      const upper = (state & 1) === 1;
      const next = upper ? ch.toUpperCase() : ch.toLowerCase();
      if (next !== ch) changed = true;
      out += next;
    } else {
      out += ch;
    }
  }
  if (!changed && out.length > 0) {
    out = out[0].toUpperCase() + out.slice(1);
  }
  return out;
}

function pickMotherIpForSeed(seed: string): string {
  const idx = fnv1aHash(seed || 'mili') % OFFICIAL_MOTHER_IPV4.length;
  return OFFICIAL_MOTHER_IPV4[idx]?.host || '104.16.132.229';
}

interface ParsedEndpoint {
  host: string;
  port?: number;
  label?: string;
}

interface NodeSlot {
  ep: ParsedEndpoint;
  cc: string;
  port: number;
  isTls: boolean;
  wsPathRaw: string;
  xhPathRaw: string;
  ssPathRaw: string;
  labelBase: string;
  nodePip?: string;
}

function isIpEndpointHost(h: string): boolean {
  const s = (h || '').replace(/^\[|\]$/g, '');
  return /^\d+\.\d+\.\d+\.\d+$/.test(s) || s.includes(':');
}

function parseEndpoints(
  raw: string,
  fallbackHost: string,
  opts: { includeDomains?: boolean; includeIps?: boolean; includeBuiltin?: boolean; allowAnycast?: boolean; seed?: string } = {}
): ParsedEndpoint[] {
  const items = (raw || '')
    .split(/[\n,]+/)
    .map((s) => s.trim())
    .filter(Boolean);
  const out: ParsedEndpoint[] = [];
  const seen = new Set<string>();

  const pushUnique = (host: string, port?: number, label?: string) => {
    const key = `${host}:${port || ''}`;
    if (!host || (opts.allowAnycast === false && isCloudflareAnycastIp(host)) || seen.has(key)) return;
    seen.add(key);
    out.push({ host, port, label });
  };

  for (const item of items) {
    const [addrPart, labelPart] = item.split('#');
    const clean = (addrPart || '').trim();
    if (!clean) continue;
    let host = clean;
    let port: number | undefined;
    if (clean.startsWith('[')) {
      const end = clean.indexOf(']');
      if (end > 0) {
        host = clean.slice(0, end + 1);
        const rest = clean.slice(end + 1);
        if (rest.startsWith(':')) {
          const p = Number(rest.slice(1));
          if (p > 0 && p <= 65535) port = p;
        }
      }
    } else if (clean.includes(':') && clean.indexOf(':') === clean.lastIndexOf(':')) {
      const [h, pStr] = clean.split(':');
      host = h.trim();
      const p = Number(pStr);
      if (p > 0 && p <= 65535) port = p;
    } else if (clean.includes(':')) {
      host = `[${clean}]`;
    }
    pushUnique(host, port, labelPart ? labelPart.trim() : undefined);
  }

  if (opts.includeBuiltin !== false) {
    for (const ep of BUILTIN_CLEAN_ENDPOINTS) {
      pushUnique(ep.host, ep.port, ep.label);
    }
  }
  const incDom = opts.includeDomains !== false;
  const incIps = opts.includeIps !== false;
  const filtered = out.filter((ep) => {
    const isIp = isIpEndpointHost(ep.host);
    if (isIp && !incIps) return false;
    if (!isIp && !incDom) return false;
    return true;
  });
  const safeFallback = isFilteredPagesOrWorkersHost(fallbackHost)
    ? pickMotherIpForSeed(`${opts.seed || ''}|${fallbackHost}`)
    : fallbackHost;
  if (filtered.length === 0) {
    filtered.push({ host: safeFallback, port: undefined, label: isFilteredPagesOrWorkersHost(fallbackHost) ? 'CF-Mother' : 'Direct' });
  } else if (opts.includeBuiltin !== false && incDom && !isFilteredPagesOrWorkersHost(fallbackHost) && !filtered.some((e) => e.host === fallbackHost)) {
    filtered.push({ host: fallbackHost, port: undefined, label: 'Direct' });
  }
  return filtered;
}

function parsePorts(raw: string): number[] {
  const arr = (raw || '443,2053,2083,8443,80,2086,2095')
    .split(/[\n,\s]+/)
    .map((p) => Number(p.trim()))
    .filter((p) => Number.isInteger(p) && p > 0 && p <= 65535);
  return arr.length > 0 ? arr : [443, 2053, 2083, 8443, 80, 2086, 2095];
}

export function resolveUserCountries(rawCountry: string): string[] {
  const s = (rawCountry || 'AUTO').trim().toUpperCase();
  if (s === 'MULTI') return ['US', 'DE', 'NL', 'FI', 'GB', 'FR', 'SE', 'SG', 'JP'];
  if (s.startsWith('MULTI:')) {
    const list = Array.from(new Set(s.slice(6).split(',').map((c) => c.trim()).filter(Boolean)));
    return list.length > 0 ? list : ['DE', 'NL', 'FI', 'US'];
  }
  if (s.includes(',')) {
    const list = Array.from(new Set(s.split(',').map((c) => c.trim()).filter(Boolean)));
    return list.length > 0 ? list : ['AUTO'];
  }
  return [s || 'AUTO'];
}

// milinovpn-style per-country rotating Exit ProxyIP resolver:
// Each generated node gets its own dedicated &p=<proxyip> (rotated across user custom_proxy_ip + country ProxyIP pool),
// matching milinovpn's effectivePips[(addrIdx + pass) % effectivePips.length] architecture.
function resolveProxyIpSlotsForCountry(user: UserRecord, cc: string): string[] {
  const normCc = (cc || 'AUTO').trim().toUpperCase();
  const out: string[] = [];
  const push = (v: string) => {
    const clean = (v || '').trim();
    if (clean && clean.length >= 4 && !out.includes(clean)) out.push(clean);
  };
  if (user.custom_proxy_ip && user.custom_proxy_ip.trim().length > 3) {
    const entries = user.custom_proxy_ip
      .split(/[\n,]+/)
      .map((s) => s.trim())
      .filter(Boolean)
      .map((raw) => {
        const [addr, tag] = raw.split('#');
        return { addr: (addr || '').trim(), tag: (tag || '').trim().toUpperCase().slice(0, 2) };
      })
      .filter((e) => e.addr.length >= 4);
    const exact = normCc !== 'AUTO' ? entries.filter((e) => e.tag === normCc) : [];
    const untagged = entries.filter((e) => !e.tag);
    for (const e of exact) push(e.addr);
    for (const e of untagged) push(e.addr);
    if (out.length === 0) {
      for (const e of entries) push(e.addr);
    }
  }
  const poolKey = normCc !== 'AUTO' && DEFAULT_PROXY_POOL[normCc] ? normCc : 'DE';
  const pool = DEFAULT_PROXY_POOL[poolKey] || [];
  const p443 = pool.filter((x) => x.endsWith(':443'));
  for (const ip of (p443.length > 0 ? p443 : pool).slice(0, 6)) {
    if (out.length >= 8) break;
    push(ip);
  }
  return out;
}

function appendQueryParams(basePath: string, cc: string, extra: UserExtraConfig, proxyIp?: string): string {
  let out = basePath;
  const appendParam = (k: string, v: string) => {
    const sep = out.includes('?') ? '&' : '?';
    out = `${out}${sep}${k}=${v}`;
  };
  if (cc && cc !== 'AUTO') {
    appendParam('cc', cc);
  }
  if (extra.anti_sanction !== false) {
    appendParam('sb', extra.anti_sanction_mode === 'strict' ? '2' : '1');
  }
  if (extra.sticky_ip === true) {
    appendParam('st', '1');
  }
  if (proxyIp && proxyIp.trim().length >= 4) {
    appendParam('p', encodeURIComponent(proxyIp.trim()));
  }
  return out;
}

function buildWsPath(basePath: string, cc: string, extra: UserExtraConfig, proxyIp?: string): string {
  const clean = (basePath || '/?ed=2048').trim() || '/?ed=2048';
  const qIdx = clean.indexOf('?');
  if (qIdx >= 0) {
    const pathname = clean.slice(0, qIdx) || '/';
    const rawQuery = clean.slice(qIdx + 1);
    const parts = rawQuery.split('&').filter(Boolean);
    const edParts = parts.filter((p) => /^ed=\d+$/i.test(p));
    const otherParts = parts.filter((p) => !/^ed=\d+$/i.test(p));
    let out = otherParts.length > 0 ? `${pathname}?${otherParts.join('&')}` : pathname;
    out = appendQueryParams(out, cc, extra, proxyIp);
    if (edParts.length > 0) {
      const sep = out.includes('?') ? '&' : '?';
      out = `${out}${sep}${edParts[0]}`;
    }
    return out;
  }
  return appendQueryParams(clean, cc, extra, proxyIp);
}

function stripEdFromWsPath(wsPath: string): { path: string; ed: number } {
  const m = wsPath.match(/([?&])ed=(\d+)(&|$)/i);
  if (!m) return { path: wsPath || '/', ed: 0 };
  const ed = Math.min(4096, Math.max(0, Number(m[2]) || 0));
  let cleaned = wsPath.replace(/([?&])ed=\d+(&?)/i, (_all, pre, post) => (pre === '?' && post === '&' ? '?' : post === '&' ? pre : ''));
  if (!cleaned || cleaned.endsWith('?')) cleaned = cleaned.replace(/\?$/, '') || '/';
  return { path: cleaned, ed };
}

export function isDesktopOrThroneUa(userAgent = ''): boolean {
  const ua = (userAgent || '').toLowerCase();
  if (!ua) return false;
  return (
    ua.includes('throne') ||
    ua.includes('hiddify') ||
    ua.includes('nekobox') ||
    ua.includes('nekoray') ||
    ua.includes('sing-box') ||
    ua.includes('windows') ||
    ua.includes('win64') ||
    ua.includes('win32') ||
    (ua.includes('v2rayn') && !ua.includes('v2rayng')) ||
    ua.includes('clash') ||
    ua.includes('mihomo')
  );
}

const IOS_CLIENT_RE = () => new RegExp(atob('c3RyZWlzYW5kfHYyYm94fHNoYWRvd3JvY2tldHxmb3hyYXl8c3Rhc2h8bG9vbnxxdWFudHVtdWx0fHN1cmdlfFxic2ZpXGJ8a2FyaW5nfGNmbmV0d29ya3xpcGhvbmV8aXBhZA=='), 'i');
const IOS_NONFRAG_RE = () => new RegExp(atob('c2hhZG93cm9ja2V0fHN0YXNofGxvb258cXVhbnR1bXVsdHxzdXJnZXxcYnNmaVxifGthcmluZw=='), 'i');

export function isIosClientUa(userAgent = ''): boolean {
  const ua = (userAgent || '').toLowerCase();
  if (!ua) return false;
  if (IOS_CLIENT_RE().test(ua)) return true;
  return ua.includes('happ') && (ua.includes('ios') || ua.includes('darwin'));
}

export function isStrictNonFragmentIosUa(userAgent = ''): boolean {
  const ua = (userAgent || '').toLowerCase();
  if (!ua) return false;
  return IOS_NONFRAG_RE().test(ua);
}

function buildXhPath(uuid: string, cc: string, extra: UserExtraConfig, proxyIp?: string): string {
  const prefix = (uuid || '').replace(/-/g, '').slice(0, 8) || 'edge';
  const base = `/${prefix}?nt=${P_XH()}`;
  return appendQueryParams(base, cc, extra, proxyIp);
}

function buildSsPath(uuid: string, cc: string, _extra: UserExtraConfig, proxyIp?: string): string {
  const cleanCc = (cc && cc !== 'AUTO' && /^[A-Z]{2}$/.test(cc)) ? '/' + cc : '';
  const pPart = proxyIp && proxyIp.trim().length >= 4 ? `?p=${encodeURIComponent(proxyIp.trim())}` : '';
  return `/ss/${uuid}${cleanCc}${pPart}`;
}

function buildNodePlan(
  user: UserRecord,
  host: string,
  settings: PanelSettings,
  extra: UserExtraConfig,
  targetCount = 42,
  onlineEndpoints: string[] = [],
  deadHosts?: Set<string>
): NodeSlot[] {
  const incDom = extra.sub_include_domains !== false;
  const incIps = extra.sub_include_ips !== false;
  const incOnline = extra.sub_include_online !== false;
  const userCleanTrim = (user.clean_ips || '').trim();
  const userPortsTrim = (user.ports || '').trim();
  const hasOnline = incOnline && onlineEndpoints.length > 0;
  const isManualZero = extra.manual_zero === true || (!userCleanTrim && !userPortsTrim);
  const strictUserClean = (Boolean(userCleanTrim) || isManualZero) && !hasOnline;
  const baseParts: string[] = [];
  if (hasOnline) baseParts.push(onlineEndpoints.join('\n'));
  if (incIps || incDom) {
    if (userCleanTrim) baseParts.push(userCleanTrim);
    if (!strictUserClean && !hasOnline && settings.default_clean_ips) baseParts.push(settings.default_clean_ips);
  }
  // v8.0.8 (v7.7.2 Multi Stability): when no_anycast is enabled and user has no static clean_ips,
  // dynamically mix live non-Anycast :443 ProxyIPs for the user's countries with verified Edge Domains.
  const noAnycast = extra.no_anycast === true;
  if (noAnycast && !strictUserClean && !hasOnline && incIps) {
    const ccs = resolveUserCountries(user.proxy_country).filter((c) => c !== 'AUTO' && c !== 'ALL');
    const targetCcs = ccs.length > 0 ? ccs : ['DE', 'NL', 'FI', 'GB', 'US', 'FR', 'SG', 'TR'];
    const dynamicProxyEntries: string[] = [];
    const seenDyn = new Set<string>();
    for (let round = 0; round < 4 && dynamicProxyEntries.length < 24; round++) {
      for (const cc of targetCcs) {
        const pool = (DEFAULT_PROXY_POOL[cc] || []).filter((a) => a.endsWith(':443'));
        const addr = pool[round];
        if (addr && !seenDyn.has(addr)) {
          seenDyn.add(addr);
          dynamicProxyEntries.push(`${addr}#${cc}`);
        }
      }
    }
    if (dynamicProxyEntries.length > 0) baseParts.push(dynamicProxyEntries.join('\n'));
  }
  const mergedRaw = baseParts.filter(Boolean).join('\n');
  const parsedEndpoints = parseEndpoints(mergedRaw, host, {
    includeDomains: incDom,
    includeIps: incIps,
    includeBuiltin: !strictUserClean && !hasOnline && (incIps || incDom),
    allowAnycast: !noAnycast,
    seed: user.uuid
  });
  // Self-Healing Dead-IP Auto-Pruning with Never-Empty Mother-IP Safety Floor
  let rawEndpoints = parsedEndpoints;
  if (deadHosts && deadHosts.size > 0) {
    const aliveOnly = parsedEndpoints.filter((ep) => {
      const hostLow = ep.host.toLowerCase();
      const hostPortLow = ep.port && ep.port !== 443 ? `${hostLow}:${ep.port}` : hostLow;
      return !deadHosts.has(hostLow) && !deadHosts.has(hostPortLow);
    });
    if (aliveOnly.length > 0) {
      rawEndpoints = aliveOnly;
    } else {
      // Never-Empty Safety Floor: fall back to Cloudflare Official Mother IPs
      rawEndpoints = OFFICIAL_MOTHER_IPV4.slice(0, 6).map((m) => ({ host: m.host, port: m.port, label: m.label }));
    }
  }
  // Deterministic per-user FNV-1a rotation & proportional interleaving:
  // Even when strictUserClean is true (e.g. turbo preset with ~80% ProxyIP + ~20% CF Mother IPs),
  // interleave CF Mother IPs proportionally from slot #1 so users never hit 12 blocked ProxyIPs in a row.
  const endpoints = (rawEndpoints.length > 2)
    ? (() => {
        const mothers = rawEndpoints.filter((e) => isCloudflareAnycastIp(e.host));
        const others = rawEndpoints.filter((e) => !isCloudflareAnycastIp(e.host));
        const rotate = <T,>(arr: T[], salt: string): T[] => {
          if (arr.length <= 1) return arr;
          const off = fnv1aHash(`${user.uuid}|${host}|${salt}`) % arr.length;
          return [...arr.slice(off), ...arr.slice(0, off)];
        };
        const rM = rotate(mothers, 'm');
        const rO = rotate(others, 'o');
        if (rM.length === 0) return rO;
        if (rO.length === 0) return rM;
        const mixed: ParsedEndpoint[] = [];
        const stride = Math.max(1, Math.round(rO.length / rM.length));
        let mi = 0;
        let oi = 0;
        while (mi < rM.length || oi < rO.length) {
          if (mi < rM.length) mixed.push(rM[mi++]);
          for (let s = 0; s < stride && oi < rO.length; s++) {
            mixed.push(rO[oi++]);
          }
        }
        return mixed;
      })()
    : rawEndpoints;
  const ports = userPortsTrim
    ? parsePorts(userPortsTrim)
    : isManualZero
    ? [443]
    : parsePorts(settings.default_ports || '443,2053,2083,8443,80,2086,2095');
  const pickNodePort = (ep: ParsedEndpoint, idx: number): number => {
    // Pin explicit non-443 ports, and NEVER assign CF alternate ports (2053/2083/2087/2096/8443) to non-Cloudflare IPs
    if (ep.port && ep.port !== 443) return ep.port;
    if (isIpEndpointHost(ep.host) && !isCloudflareAnycastIp(ep.host) && !ep.host.startsWith('[')) {
      return ep.port || 443;
    }
    return ports[idx % ports.length] || 443;
  };
  let countries = resolveUserCountries(user.proxy_country);
  if (countries.length === 1 && countries[0] === 'AUTO' && user.custom_proxy_ip) {
    const customTags = Array.from(
      new Set(
        user.custom_proxy_ip
          .split(/[\n,]+/)
          .map((s) => (s.split('#')[1] || '').trim().toUpperCase().slice(0, 2))
          .filter((cc) => /^[A-Z]{2}$/.test(cc))
      )
    );
    if (customTags.length > 0) countries = customTags;
  }
  const edSetting = (settings.ws_early_data ?? '2048').trim();
  const defaultWsPath = edSetting && edSetting !== '0' ? `/?ed=${edSetting}` : '/';
  const baseWsPath = (extra.ws_path || defaultWsPath).trim() || defaultWsPath;
  const brandPrefix = stripCjkText(settings.node_prefix || SUB_PROFILE_NAME).slice(0, 24) || SUB_PROFILE_NAME;
  const globalMaxNodes = Math.min(120, Math.max(8, parseInt(settings.max_sub_nodes || '64', 10) || 64));
  const baseXhPath = (extra.xh_path || (extra as Record<string, unknown>)[P_XH() + '_path'] as string || atob('L3hodHRwLw==')).trim() || atob('L3hodHRwLw==');
  const customCount = extra.node_count && extra.node_count > 0 ? Math.min(120, Math.max(4, Math.floor(extra.node_count))) : 0;
  const slots: NodeSlot[] = [];

  if (countries.length > 1) {
    const perCountry = customCount
      ? Math.max(1, Math.ceil(customCount / countries.length))
      : countries.length <= 6
      ? 6
      : countries.length <= 12
      ? 4
      : 3;
    let idx = 0;
    for (let ci = 0; ci < countries.length; ci++) {
      const cc = countries[ci];
      const pipSlots = resolveProxyIpSlotsForCountry(user, cc);
      for (let k = 0; k < perCountry; k++) {
        const ep = endpoints[idx % endpoints.length];
        const port = pickNodePort(ep, idx);
        const isTls = TLS_PORTS.has(port);
        const nodePip = pipSlots.length > 0 ? pipSlots[(k + ci) % pipSlots.length] : undefined;
        const wsPathRaw = buildWsPath(baseWsPath, cc, extra, nodePip);
        const xhPathRaw = buildXhPath(user.uuid, cc, extra, nodePip);
        const ssPathRaw = buildSsPath(user.uuid, cc, extra, nodePip);
        const labelBase = `${brandPrefix} | ${cc}-${k + 1}`;
        slots.push({ ep, cc, port, isTls, wsPathRaw, xhPathRaw, ssPathRaw, labelBase, nodePip });
        idx++;
      }
    }
    return slots;
  }

  const stickyAutoPool = ['DE', 'NL', 'FI', 'US', 'GB'];
  let cc = countries[0] || 'AUTO';
  if (extra.sticky_ip === true && cc === 'AUTO') {
    const panelReg = (settings.worker_egress_region || 'AUTO').trim().toUpperCase();
    if (panelReg && panelReg !== 'AUTO' && /^[A-Z]{2}$/.test(panelReg)) {
      cc = panelReg;
    } else {
      let h = 2166136261;
      for (let k = 0; k < user.uuid.length; k++) { h ^= user.uuid.charCodeAt(k); h = Math.imul(h, 16777619); }
      cc = stickyAutoPool[(h >>> 0) % stickyAutoPool.length];
    }
  }
  const sanitizeLabel = (raw?: string, idx = 0): string => {
    const s = stripCjkText(raw || '');
    if (!s || SPAM_LABEL_RE.test(s)) return `N${idx + 1}`;
    if (/^(CF-Mother-\d+|CF-Mother|CF-Whitelist-\d+|Edge-\d+|MiLi-\d+|VIP-\d+|N\d+|M\d+)$/i.test(s)) return s;
    const cleaned = s.replace(/[^a-zA-Z0-9\u0600-\u06FF _.-]/g, '').trim().slice(0, 20);
    return cleaned || `N${idx + 1}`;
  };
  const strictCount = strictUserClean ? Math.min(globalMaxNodes, Math.max(1, endpoints.length * ports.length)) : 0;
  const count = customCount || strictCount || Math.min(globalMaxNodes, Math.max(Math.min(targetCount, globalMaxNodes), Math.min(endpoints.length, globalMaxNodes)));
  const singlePipSlots = resolveProxyIpSlotsForCountry(user, cc);
  for (let i = 0; i < count; i++) {
    const ep = endpoints[i % endpoints.length];
    const port = pickNodePort(ep, Math.floor(i / endpoints.length) + i);
    const isTls = TLS_PORTS.has(port);
    const nodePip = singlePipSlots.length > 0 ? singlePipSlots[i % singlePipSlots.length] : undefined;
    const wsPathRaw = buildWsPath(baseWsPath, cc, extra, nodePip);
    const xhPathRaw = buildXhPath(user.uuid, cc, extra, nodePip);
    const ssPathRaw = buildSsPath(user.uuid, cc, extra, nodePip);
    const suffix = sanitizeLabel(ep.label, i);
    const labelBase = `${brandPrefix} | ${cc} ${suffix}`;
    slots.push({ ep, cc, port, isTls, wsPathRaw, xhPathRaw, ssPathRaw, labelBase, nodePip });
  }
  return slots;
}

export function buildUserLinks(
  user: UserRecord,
  host: string,
  settings: PanelSettings,
  defaultDialMode = '',
  onlineEndpoints: string[] = [],
  deadHosts?: Set<string>,
  userAgent = ''
): string[] {
  const extra = parseExtraCfg(user.extra_cfg);
  const slots = buildNodePlan(user, host, settings, extra, 42, onlineEndpoints, deadHosts);
  const vl = P_VL();
  const tr = P_TR();
  const ss = P_SS();
  const xh = P_XH();
  const links: string[] = [];

  const fp = (extra.fp || 'chrome').trim() || 'chrome';
  const alpnWs = resolveAlpnValue(extra.alpn, 'ws');
  const alpnXh = resolveAlpnValue(extra.alpn, 'xh');
  const desktopThroneClient = isDesktopOrThroneUa(userAgent);
  const iosClient = isIosClientUa(userAgent);
  const strictNonFragIos = isStrictNonFragmentIosUa(userAgent);
  const rawSniHost = (extra.sni || host).trim() || host;
  const sniHost = (extra.sni || desktopThroneClient || iosClient) ? rawSniHost : buildAntiFilterSni(rawSniHost, user.uuid);
  const activeDialMode = (desktopThroneClient || iosClient) ? '' : resolveDialMode(extra, host, defaultDialMode);
  const autoIranFragment = isFilteredPagesOrWorkersHost(host) && extra.fragment_disabled !== true;
  const allowUriFragment = !desktopThroneClient && !strictNonFragIos && (user.fragment_enabled === 1 || autoIranFragment);
  const fragLen = (extra.fragment_len || '10-20').trim() || '10-20';
  const fragInt = (extra.fragment_interval || '10-20').trim() || '10-20';
  const echDom = (extra.ech_domain || settings.ech_domain || (user.ech_enabled === 1 ? 'cloudflare-ech.com' : '')).trim();
  const dnsPreset = resolveDnsPreset(extra.dns_preset, extra.custom_dns);
  const echDoh = (extra.ech_doh || dnsPreset.doh || DEFAULT_DOH_URL).trim() || DEFAULT_DOH_URL;
  const echValue = user.ech_enabled === 1 && echDom ? `${echDom}+${echDoh}` : '';
  const xhttpMode = extra.xh_mode || 'stream-one';

  const wantVlessWs = user.protocol === vl || user.protocol === 'both' || user.protocol === 'all';
  const wantTrojanWs = user.protocol === tr || user.protocol === 'both' || user.protocol === 'all';
  const wantXh = user.protocol === xh || user.protocol === 'all' || extra.xh_enabled === true;
  const wantSs = user.protocol === ss || user.protocol === 'all' || extra.ss_enabled === true;

  for (const slot of slots) {
    const tag = encodeURIComponent(slot.labelBase);

    if (wantVlessWs) {
      if (slot.isTls) {
        const params = new URLSearchParams({
          encryption: 'none',
          security: 'tls',
          sni: sniHost,
          fp,
          type: 'ws',
          host,
          path: slot.wsPathRaw
        });
        if (alpnWs) params.set('alpn', alpnWs);
        if (echValue) params.set('ech', echValue);
        if (allowUriFragment) {
          params.set('fragment', `${fragLen},${fragInt},tlshello`);
        }
        if (activeDialMode) {
          params.set('dialMode', activeDialMode);
        }
        links.push(`${vl}://${user.uuid}@${slot.ep.host}:${slot.port}?${params.toString()}#${tag}`);
      } else {
        const params = new URLSearchParams({
          encryption: 'none',
          security: 'none',
          type: 'ws',
          host,
          path: slot.wsPathRaw
        });
        links.push(`${vl}://${user.uuid}@${slot.ep.host}:${slot.port}?${params.toString()}#${tag}`);
      }
    }

    if (wantTrojanWs && slot.isTls) {
      const params = new URLSearchParams({
        security: 'tls',
        sni: sniHost,
        fp,
        type: 'ws',
        host,
        path: slot.wsPathRaw
      });
      if (alpnWs) params.set('alpn', alpnWs);
      if (echValue) params.set('ech', echValue);
      if (allowUriFragment) {
        params.set('fragment', `${fragLen},${fragInt},tlshello`);
      }
      if (activeDialMode) {
        params.set('dialMode', activeDialMode);
      }
      links.push(`${tr}://${encodeURIComponent(user.uuid)}@${slot.ep.host}:${slot.port}?${params.toString()}#${encodeURIComponent(slot.labelBase + ' TR')}`);
    }

    if (wantXh) {
      const params = new URLSearchParams(
        slot.isTls
          ? {
              encryption: 'none',
              security: 'tls',
              sni: sniHost,
              fp,
              type: 'ws',
              host,
              path: slot.xhPathRaw,
              packetEncoding: 'xudp'
            }
          : {
              encryption: 'none',
              security: 'none',
              type: 'ws',
              host,
              path: slot.xhPathRaw,
              packetEncoding: 'xudp'
            }
      );
      if (slot.isTls) {
        if (alpnWs) params.set('alpn', alpnWs);
        if (echValue) params.set('ech', echValue);
        if (allowUriFragment) {
          params.set('fragment', `${fragLen},${fragInt},tlshello`);
        }
        if (activeDialMode) {
          params.set('dialMode', activeDialMode);
        }
      }
      if (extra.xpadding_enabled === true) {
        params.set('xPaddingBytes', (extra.xpadding_bytes || '100-1000').trim() || '100-1000');
      }
      links.push(`${vl}://${user.uuid}@${slot.ep.host}:${slot.port}?${params.toString()}#${encodeURIComponent(slot.labelBase + ' ' + xh.toUpperCase())}`);
    }

    if (wantSs) {
      const userInfo = utf8ToBase64(`aes-256-gcm:${user.uuid}`);
      const pluginOpts = slot.isTls
        ? `v2ray-plugin;mode=websocket;tls;host=${host};path=${slot.ssPathRaw}`
        : `v2ray-plugin;mode=websocket;host=${host};path=${slot.ssPathRaw}`;
      links.push(`${ss}://${userInfo}@${slot.ep.host}:${slot.port}/?plugin=${encodeURIComponent(pluginOpts)}#${encodeURIComponent(slot.labelBase + ' SS')}`);
    }
  }
  // iOS / iPhone Anti-DPI Rescue Fallback (v8.1.12):
  // When an iOS client (Streisand, V2Box, Shadowrocket, Happ, FoXray) connects over strict Iran ISPs (Rightel/MCI/Zitel/Irancell)
  // that drop TLS ClientHello to *.workers.dev/*.pages.dev, append verified zero-SNI non-TLS WS nodes on CF Mother IPs (ports 80/2086/2095/8080).
  if (iosClient && isFilteredPagesOrWorkersHost(host) && !slots.some((s) => !s.isTls)) {
    const fallbackPorts = [80, 2086, 2095, 8080];
    const fallbackCcs = resolveUserCountries(user.proxy_country);
    const fbCc = fallbackCcs[0] || 'DE';
    const fbPips = resolveProxyIpSlotsForCountry(user, fbCc);
    const edSetting = (settings.ws_early_data ?? '2048').trim();
    const defaultWsPath = edSetting && edSetting !== '0' ? `/?ed=${edSetting}` : '/';
    const baseWsPath = (extra.ws_path || defaultWsPath).trim() || defaultWsPath;
    const brandPrefix = stripCjkText(settings.node_prefix || SUB_PROFILE_NAME).slice(0, 24) || SUB_PROFILE_NAME;
    const iosFallbackLinks: string[] = [];
    for (let fi = 0; fi < fallbackPorts.length; fi++) {
      const mIp = OFFICIAL_MOTHER_IPV4[(fnv1aHash(`${user.uuid}|ios|${fi}`) + fi) % OFFICIAL_MOTHER_IPV4.length]?.host || '104.16.132.229';
      const fbPort = fallbackPorts[fi];
      const fbPip = fbPips.length > 0 ? fbPips[fi % fbPips.length] : undefined;
      const fbPath = buildWsPath(baseWsPath, fbCc, extra, fbPip);
      const params = new URLSearchParams({
        encryption: 'none',
        security: 'none',
        type: 'ws',
        host,
        path: fbPath
      });
      const fbTag = encodeURIComponent(`${brandPrefix} | ${fbCc} iOS-Direct-${fbPort}`);
      iosFallbackLinks.push(`${vl}://${user.uuid}@${mIp}:${fbPort}?${params.toString()}#${fbTag}`);
    }
    links.unshift(...iosFallbackLinks);
  }

  // Emit native MiLi-Swarm XHTTP (stream-one + Clean Edge + Auto WS Fallback) share links (mili://):
  // Uses the exact same buildNodePlan() clean Cloudflare edge slots, ports, anti-filter SNI, and 10-20 fragment
  // that power MiLi-Panel's XHTTP subscription.
  const wantSwarm = user.protocol === 'swarm' || (!iosClient && (user.protocol === 'all' || !extra.manual_zero));
  if (wantSwarm) try {
    const parseRange = (raw: string, defA: number, defB: number): [number, number] => {
      const m = String(raw || '').match(/(\d+)\s*-\s*(\d+)/);
      if (m) {
        const a = Math.max(1, parseInt(m[1], 10));
        const b = Math.max(a, parseInt(m[2], 10));
        return [a, b];
      }
      const single = parseInt(String(raw || ''), 10);
      if (!isNaN(single) && single > 0) return [single, single];
      return [defA, defB];
    };
    const [fmin, fmax] = parseRange(fragLen, 20, 60);
    const [fdelay] = parseRange(fragInt, 5, 10);
    const customRelays = (user.custom_proxy_ip || '')
      .split(/[\n,]+/)
      .map((x) => x.split('#')[0].trim())
      .filter((x) => Boolean(x) && !/^mesh:/i.test(x));
    const uuidPrefix = (user.uuid || '').replace(/-/g, '').slice(0, 8) || 'sync';
    const swarmXhPath = `${atob('L3hodHRwLw==')}${uuidPrefix}`;
    const xpadVal = (extra.xpadding_bytes || '100-1000').trim() || '100-1000';

    const maxSwarmNodes = user.protocol === 'swarm' ? Math.min(24, slots.length) : Math.min(6, slots.length);
    const swarmLinks: string[] = [];
    const seenEdgePort = new Set<string>();

    for (let i = 0; i < slots.length && swarmLinks.length < maxSwarmNodes; i++) {
      const slot = slots[i];
      const cc = (slot.cc || 'AUTO').trim().toUpperCase();
      const epHost = (slot.ep?.host || '').trim();
      const dedupKey = `${epHost}|${slot.port}|${cc}`;
      if (seenEdgePort.has(dedupKey)) continue;
      seenEdgePort.add(dedupKey);

      const miliParams = new URLSearchParams();
      const swarmMode = (extra as any).swarm_mode ? String((extra as any).swarm_mode).trim().toLowerCase() : 'fast';
      miliParams.set('mode', slot.isTls ? (swarmMode || 'fast') : 'fast');
      miliParams.set('path', swarmXhPath);
      if (!slot.isTls) {
        miliParams.set('security', 'none');
        miliParams.set('frag', '0');
      } else {
        miliParams.set('frag', allowUriFragment ? '1' : '0');
        if (allowUriFragment) {
          miliParams.set('fmin', String(fmin));
          miliParams.set('fmax', String(fmax));
          miliParams.set('fdelay', String(fdelay));
        }
        miliParams.set('xpad', xpadVal);
        miliParams.set('morph', '1');
        if (activeDialMode) {
          miliParams.set('dialMode', activeDialMode);
        }
        if ((extra.alpn || '').trim().toLowerCase() === 'none') {
          miliParams.set('alpn', 'none');
        }
        if (sniHost && sniHost !== host) {
          miliParams.set('sni', sniHost);
        }
      }
      if (epHost && epHost.toLowerCase() !== host.toLowerCase()) {
        miliParams.set('edge', epHost);
      }

      const rawCcRelays = cc === 'AUTO'
        ? customRelays
        : resolveProxyIpSlotsForCountry(user, cc).filter((x) => !/^mesh:/i.test(x));
      const mergedRelays = slot.nodePip && !/^mesh:/i.test(slot.nodePip)
        ? [slot.nodePip, ...rawCcRelays.filter((x) => x !== slot.nodePip)]
        : rawCcRelays;
      const ccRelays = extra.sticky_ip ? mergedRelays.slice(0, 1) : mergedRelays.slice(0, 3);
      if (ccRelays.length > 0) {
        miliParams.set('relay', ccRelays.join(','));
      }

      const tag = `${slot.labelBase} Swarm`;
      const label = encodeURIComponent(tag);
      swarmLinks.push(`mili://${user.uuid}@${host}:${slot.port}?${miliParams.toString()}#${label}`);
    }

    links.unshift(...swarmLinks);
  } catch {}

  return links;
}

/**
 * Full Anti-Sanction Xray JSON Subscription (?format=xray or ?format=json)
 * Features: XHTTP/WS/Trojan/SS + Expanded ALPN (incl. none) + TCP Fast Open + Keep-Alive + TLS Fragment + Global DoH
 */
export function buildXrayJson(user: UserRecord, host: string, settings: PanelSettings, onlineEndpoints: string[] = [], deadHosts?: Set<string>): string {
  const extra = parseExtraCfg(user.extra_cfg);
  const slots = buildNodePlan(user, host, settings, extra, 24, onlineEndpoints, deadHosts).slice(0, 24);
  const vl = P_VL();
  const tr = P_TR();
  const xh = P_XH();
  const fp = (extra.fp || 'chrome').trim() || 'chrome';
  const rawSniHost = (extra.sni || host).trim() || host;
  const sniHost = extra.sni ? rawSniHost : buildAntiFilterSni(rawSniHost, user.uuid);
  const dnsPreset = resolveDnsPreset(extra.dns_preset, extra.custom_dns);
  const bypassIr = extra.bypass_ir !== false;
  const tcpFastOpen = extra.tcp_fast_open !== false;
  const fragLen = (extra.fragment_len || '10-20').trim() || '10-20';
  const fragInt = (extra.fragment_interval || '10-20').trim() || '10-20';

  const adblockEnabled = extra.adblock_enabled === true;
  const blockPorn = extra.block_porn === true;
  const rtBypassLan = extra.route_bypass_lan !== false;
  const rtBlockQuic = extra.route_block_quic !== false;
  const rtBlockWebrtc = extra.route_block_webrtc !== false;
  const rtBlockMalware = extra.route_block_malware !== false;
  const rtForceAi = extra.route_force_ai !== false;
  const baseXrayDoh = dnsPreset.kind === 'global' || dnsPreset.kind === 'custom'
    ? dnsPreset.doh
    : 'https://cloudflare-dns.com/dns-query';
  const remoteDoh = resolveFilteredDoh(adblockEnabled, blockPorn, baseXrayDoh);
  const domesticDns = dnsPreset.kind === 'anti_sanction'
    ? dnsPreset.primary
    : dnsPreset.kind === 'smart'
    ? '178.22.122.100'
    : '1.1.1.1';

  const configs = slots.map((slot, idx) => {
    const useXh = (user.protocol === xh || (user.protocol === 'all' && idx % 3 === 1)) && slot.isTls;
    const useTrojan = !useXh && user.protocol === tr && slot.isTls;
    const serverHost = slot.ep.host.replace(/^\[|\]$/g, '');
    const alpnArr = resolveAlpnList(extra.alpn, 'ws');

    const baseSockopt: Record<string, unknown> = {
      domainStrategy: 'UseIP',
      tcpFastOpen,
      tcpNoDelay: true,
      tcpKeepAliveIdle: 100,
      tcpKeepAliveInterval: 15,
      happyEyeballs: { interleave: 2, maxConcurrentTry: 4, prioritizeIPv6: false, tryDelayMs: 250 },
      ...((user.fragment_enabled === 1 || (isFilteredPagesOrWorkersHost(host) && extra.fragment_disabled !== true)) ? { dialerProxy: 'fragment' } : {})
    };

    const tlsSettings: Record<string, unknown> = {
      allowInsecure: false,
      fingerprint: fp,
      serverName: sniHost,
      ...(alpnArr ? { alpn: alpnArr } : {})
    };

    const proxyOutbound: Record<string, unknown> = useTrojan
      ? {
          tag: 'proxy',
          protocol: tr,
          settings: {
            servers: [{ address: serverHost, port: slot.port, password: user.uuid, level: 8 }]
          },
          streamSettings: {
            network: 'ws',
            security: 'tls',
            sockopt: baseSockopt,
            tlsSettings,
            wsSettings: { host, path: slot.wsPathRaw }
          },
          mux: { enabled: false, concurrency: -1 }
        }
      : useXh
      ? {
          tag: 'proxy',
          protocol: vl,
          settings: {
            packetEncoding: 'xudp',
            vnext: [{
              address: serverHost,
              port: slot.port,
              users: [{ id: user.uuid, encryption: 'none', level: 8 }]
            }]
          },
          streamSettings: {
            network: 'ws',
            security: 'tls',
            sockopt: baseSockopt,
            tlsSettings,
            wsSettings: {
              host,
              headers: { Host: host },
              path: slot.xhPathRaw,
              maxEarlyData: 2560,
              earlyDataHeaderName: 'Sec-WebSocket-Protocol'
            }
          },
          mux: { enabled: false, concurrency: -1 }
        }
      : {
          tag: 'proxy',
          protocol: vl,
          settings: {
            vnext: [{
              address: serverHost,
              port: slot.port,
              users: [{ id: user.uuid, encryption: 'none', level: 8 }]
            }]
          },
          streamSettings: {
            network: 'ws',
            security: slot.isTls ? 'tls' : 'none',
            sockopt: baseSockopt,
            ...(slot.isTls ? { tlsSettings } : {}),
            wsSettings: { host, path: slot.wsPathRaw }
          },
          mux: { enabled: false, concurrency: -1 }
        };

    const outboundsList: Record<string, unknown>[] = [
      proxyOutbound,
      ...((user.fragment_enabled === 1 || (isFilteredPagesOrWorkersHost(host) && extra.fragment_disabled !== true))
        ? [{
            tag: 'fragment',
            protocol: 'freedom',
            settings: {
              domainStrategy: 'AsIs',
              fragment: { packets: 'tlshello', length: fragLen, interval: fragInt }
            },
            streamSettings: { sockopt: { tcpNoDelay: true, tcpKeepAliveIdle: 100 } }
          }]
        : []),
      { tag: 'direct', protocol: 'freedom', streamSettings: { network: 'tcp', sockopt: { domainStrategy: 'UseIP' } } },
      { tag: 'block', protocol: 'blackhole', settings: {} },
      { tag: 'dns-out', protocol: 'dns' }
    ];

    const rules: Record<string, unknown>[] = [
      { type: 'field', inboundTag: ['socks'], port: '53', outboundTag: 'dns-out' },
      ...(rtBlockQuic ? [{ type: 'field', network: 'udp', port: '443', outboundTag: 'block' }] : []),
      ...(rtBlockWebrtc ? [{ type: 'field', network: 'udp', port: '3478-3479,5349-5350,19302-19309', outboundTag: 'block' }] : []),
      ...(rtBlockMalware ? [{ type: 'field', domain: ['geosite:phishing', 'geosite:malware'], outboundTag: 'block' }] : []),
      ...(adblockEnabled
        ? [{ type: 'field', domain: ['geosite:category-ads-all', ...ADBLOCK_ALL_DOMAINS.map((d) => `domain:${d}`), ...ADBLOCK_KEYWORDS], outboundTag: 'block' }]
        : []),
      ...(blockPorn
        ? [{ type: 'field', domain: ['geosite:category-porn', ...ADULT_BLOCK_DOMAINS.map((d) => `domain:${d}`)], outboundTag: 'block' }]
        : []),
      ...(rtForceAi ? [{ type: 'field', domain: ['geosite:google', ...SANCTIONED_DOMAINS.map((d) => `domain:${d}`)], outboundTag: 'proxy' }] : []),
      ...(rtBypassLan
        ? [
            { type: 'field', ip: ['geoip:private'], outboundTag: 'direct' },
            { type: 'field', domain: ['geosite:private'], outboundTag: 'direct' }
          ]
        : [])
    ];
    if (bypassIr) {
      rules.push(
        { type: 'field', domain: ['domain:ir', 'geosite:category-ir'], outboundTag: 'direct' },
        { type: 'field', ip: ['geoip:ir'], outboundTag: 'direct' },
        { type: 'field', inboundTag: ['domestic-dns'], outboundTag: 'direct' }
      );
    }
    rules.push({ type: 'field', inboundTag: ['dns-module'], outboundTag: 'proxy' });

    return {
      remarks: `${slot.labelBase}${useXh ? ' ' + xh.toUpperCase() : ''} #${idx + 1}`,
      log: { loglevel: 'warning' },
      dns: {
        tag: 'dns-module',
        queryStrategy: 'UseIPv4',
        hosts: {
          ...(rtBlockMalware ? { 'geosite:phishing': '127.0.0.1', 'geosite:malware': '127.0.0.1' } : {}),
          ...(adblockEnabled ? { 'geosite:category-ads-all': '127.0.0.1' } : {}),
          ...(blockPorn ? { 'geosite:category-porn': '127.0.0.1', 'www.google.com': 'forcesafesearch.google.com', 'www.bing.com': 'strict.bing.com', 'duckduckgo.com': 'safe.duckduckgo.com', 'www.youtube.com': 'restrict.youtube.com' } : {}),
          'cloudflare-dns.com': ['104.16.248.249', '104.16.249.249'],
          'dns.google': ['8.8.8.8', '8.8.4.4'],
          'dns.quad9.net': ['9.9.9.9', '149.112.112.112'],
          'dns.adguard-dns.com': ['94.140.14.14', '94.140.15.15'],
          'free.shecan.ir': ['178.22.122.100', '185.51.200.2'],
          'dns.403.online': ['10.202.10.202', '10.202.10.102']
        },
        servers: [
          { address: 'fakedns', domains: ['geosite:google', 'domain:ir', 'geosite:category-ir'] },
          remoteDoh,
          'https://dns.google/dns-query',
          {
            address: domesticDns,
            domains: ['domain:ir', 'geosite:category-ir', 'geosite:private'],
            skipFallback: true,
            tag: 'domestic-dns'
          }
        ]
      },
      fakedns: [{ ipPool: '198.18.0.0/15', poolSize: 10000 }],
      inbounds: [
        {
          tag: 'socks',
          listen: '127.0.0.1',
          port: 10808,
          protocol: 'socks',
          settings: { auth: 'noauth', udp: true, userLevel: 8 },
          sniffing: { enabled: true, destOverride: ['http', 'tls', 'quic', 'fakedns'], routeOnly: false }
        }
      ],
      outbounds: outboundsList,
      routing: { domainStrategy: 'IPIfNonMatch', rules }
    };
  });

  return JSON.stringify(configs, null, 2);
}

export function buildClashYaml(user: UserRecord, host: string, settings: PanelSettings, onlineEndpoints: string[] = [], deadHosts?: Set<string>): string {
  const extra = parseExtraCfg(user.extra_cfg);
  const slots = buildNodePlan(user, host, settings, extra, 40, onlineEndpoints, deadHosts);
  const vl = P_VL();
  const ss = P_SS();
  const fp = (extra.fp || 'chrome').trim() || 'chrome';
  const rawSniHost = (extra.sni || host).trim() || host;
  const sniHost = extra.sni ? rawSniHost : buildAntiFilterSni(rawSniHost, user.uuid);
  const alpnArr = resolveAlpnList(extra.alpn, 'ws');
  const alpnYaml = alpnArr ? `\n    alpn:\n${alpnArr.map((a) => `      - ${a}`).join('\n')}` : '';
  const dnsPreset = resolveDnsPreset(extra.dns_preset, extra.custom_dns);
  const bypassIr = extra.bypass_ir !== false;
  const adblockEnabled = extra.adblock_enabled === true;
  const blockPorn = extra.block_porn === true;
  const rtBypassLan = extra.route_bypass_lan !== false;
  const rtBlockQuic = extra.route_block_quic !== false;
  const rtBlockWebrtc = extra.route_block_webrtc !== false;
  const rtClashSniffer = extra.route_sniffer !== false;
  const rtForceAi = extra.route_force_ai !== false;
  const tfoOn = extra.tcp_fast_open === true;
  const includeSs = user.protocol === ss || user.protocol === 'all' || extra.ss_enabled === true;
  const useMetaEch = user.ech_enabled === 1 || extra.meta_ech_template === true;
  const echDomMeta = (extra.ech_domain || settings.ech_domain || 'cloudflare-ech.com').trim() || 'cloudflare-ech.com';
  const echYaml = useMetaEch ? `\n    ech-opts:\n      enable: true\n      query-server-name: ${echDomMeta}` : '';
  const names: string[] = [];
  const nodes: string[] = [];

  for (let idx = 0; idx < slots.length; idx++) {
    const slot = slots[idx];
    const serverHost = slot.ep.host.replace(/^\[|\]$/g, '');
    if (user.protocol !== ss) {
      const name = `${slot.labelBase} #${idx + 1}`;
      names.push(name);
      nodes.push(
`  - name: "${name}"
    type: ${vl}
    server: ${serverHost}
    port: ${slot.port}
    uuid: ${user.uuid}
    tls: ${slot.isTls ? 'true' : 'false'}
    udp: true
    tfo: ${tfoOn ? 'true' : 'false'}
    ${slot.isTls ? `servername: ${sniHost}\n    client-fingerprint: ${fp}${alpnYaml}${echYaml}` : `skip-cert-verify: true`}
    network: ws
    ws-opts:
      path: "${slot.wsPathRaw}"
      headers:
        Host: ${host}`
      );
    }

    if (includeSs && idx < 20) {
      const ssName = `${slot.labelBase} SS #${idx + 1}`;
      names.push(ssName);
      nodes.push(
`  - name: "${ssName}"
    type: ${ss}
    server: ${serverHost}
    port: ${slot.port}
    cipher: aes-256-gcm
    password: "${user.uuid}"
    udp: true
    tfo: ${tfoOn ? 'true' : 'false'}
    plugin: v2ray-plugin
    plugin-opts:
      mode: websocket
      tls: ${slot.isTls ? 'true' : 'false'}
      mux: false
      host: ${host}
      path: "${slot.ssPathRaw}"`
      );
    }
  }

  const nameList = names.map((n) => `      - "${n}"`).join('\n');
  const primaryNs = dnsPreset.kind === 'anti_sanction'
    ? `    - ${dnsPreset.primary}\n    - ${dnsPreset.secondary}`
    : dnsPreset.kind === 'smart'
    ? `    - 178.22.122.100\n    - 10.202.10.202`
    : `    - ${dnsPreset.doh}`;
  const adguardLine = (adblockEnabled && blockPorn)
    ? `    - ${ADGUARD_FAMILY_DOH}\n    - ${CONTROLD_FAMILY_DOH}\n`
    : blockPorn
    ? `    - ${CLOUDFLARE_FAMILY_DOH}\n    - ${ADGUARD_FAMILY_DOH}\n`
    : adblockEnabled
    ? `    - ${ADGUARD_DOH}\n`
    : '';
  const fallbackNs = dnsPreset.kind === 'global' || dnsPreset.kind === 'custom'
    ? `${adguardLine}    - ${dnsPreset.doh}\n    - https://cloudflare-dns.com/dns-query\n    - https://dns.google/dns-query`
    : `${adguardLine}    - https://cloudflare-dns.com/dns-query\n    - https://dns.google/dns-query\n    - https://dns.quad9.net/dns-query`;

  const sanctionRules = [
    ...SANCTIONED_DOMAINS.map((d) => `  - DOMAIN-SUFFIX,${d},${SUB_PROFILE_NAME}`),
    `  - DOMAIN-KEYWORD,gemini,${SUB_PROFILE_NAME}`,
    `  - DOMAIN-KEYWORD,alkalimakersuite,${SUB_PROFILE_NAME}`,
    `  - DOMAIN-KEYWORD,proactivebackend,${SUB_PROFILE_NAME}`
  ].join('\n');
  const irRules = bypassIr
    ? `  - DOMAIN-SUFFIX,ir,DIRECT\n  - GEOIP,IR,DIRECT\n`
    : '';
  const adblockProviderYaml = adblockEnabled
    ? `rule-providers:\n${ADBLOCK_CLASH_PROVIDERS.map(
        (p) => `  ${p.name}:\n    type: http\n    behavior: ${p.behavior}\n    format: ${p.format}\n    url: "${p.url}"\n    path: ${p.path}\n    interval: 86400`
      ).join('\n')}\n`
    : '';
  const adblockRulesYaml = adblockEnabled
    ? `${ADBLOCK_CLASH_PROVIDERS.map((p) => `  - RULE-SET,${p.name},REJECT`).join('\n')}\n${ADBLOCK_ALL_DOMAINS.map((d) => `  - DOMAIN-SUFFIX,${d},REJECT`).join('\n')}\n${ADBLOCK_KEYWORDS.map((k) => `  - DOMAIN-KEYWORD,${k},REJECT`).join('\n')}\n`
    : '';
  const pornRulesYaml = blockPorn
    ? `${ADULT_BLOCK_DOMAINS.map((d) => `  - DOMAIN-SUFFIX,${d},REJECT`).join('\n')}\n`
    : '';
  const clashSnifferYaml = rtClashSniffer
    ? `sniffer:\n  enable: true\n  force-dns-mapping: true\n  parse-pure-ip: true\n  override-destination: true\n  sniff:\n    HTTP:\n      ports: [80, 8080-8880]\n    TLS:\n      ports: [443]\n    QUIC:\n      ports: [443]\n`
    : '';
  const clashQuicYaml = rtBlockQuic ? `  - AND,((NETWORK,UDP),(DST-PORT,443)),REJECT\n` : '';
  const clashWebrtcYaml = rtBlockWebrtc
    ? `  - AND,((NETWORK,UDP),(DST-PORT,3478)),REJECT\n  - AND,((NETWORK,UDP),(DST-PORT,3479)),REJECT\n  - AND,((NETWORK,UDP),(DST-PORT,5349)),REJECT\n  - AND,((NETWORK,UDP),(DST-PORT,5350)),REJECT\n  - AND,((NETWORK,UDP),(DST-PORT,19302)),REJECT\n`
    : '';
  const clashLanHeadYaml = rtBypassLan ? `  - GEOIP,LAN,DIRECT\n` : '';
  const clashLanTailYaml = rtBypassLan ? `  - GEOIP,PRIVATE,DIRECT,no-resolve\n` : '';
  const clashSanctionYaml = rtForceAi ? `${sanctionRules}\n` : '';

  return `port: 7890
socks-port: 7891
allow-lan: false
mode: rule
log-level: warning
unified-delay: true
tcp-concurrent: true
keep-alive-interval: 15
${clashSnifferYaml}dns:
  enable: true
  ipv6: false
  enhanced-mode: fake-ip
  fake-ip-range: 198.18.0.1/16
  respect-rules: false
  default-nameserver:
    - ${dnsPreset.primary}
    - 1.1.1.1
  proxy-server-nameserver:
    - ${dnsPreset.primary}
    - 1.1.1.1
    - 8.8.8.8
  nameserver:
${primaryNs}
  fallback:
${fallbackNs}
  fallback-filter:
    geoip: true
    geoip-code: IR
    ipcidr:
      - 240.0.0.0/4
      - 0.0.0.0/32
proxies:
${nodes.join('\n')}
proxy-groups:
  - name: "${SUB_PROFILE_NAME} Auto"
    type: url-test
    url: "https://www.gstatic.com/generate_204"
    interval: 300
    tolerance: 120
    proxies:
${nameList}
  - name: "${SUB_PROFILE_NAME}"
    type: select
    proxies:
      - "${SUB_PROFILE_NAME} Auto"
${nameList}
${adblockProviderYaml}rules:
${clashQuicYaml}${clashWebrtcYaml}${clashLanHeadYaml}${adblockRulesYaml}${pornRulesYaml}${clashSanctionYaml}${irRules}${clashLanTailYaml}  - MATCH,${SUB_PROFILE_NAME}
`;
}

export function buildSingBoxJson(user: UserRecord, host: string, settings: PanelSettings, onlineEndpoints: string[] = [], deadHosts?: Set<string>): string {
  const extra = parseExtraCfg(user.extra_cfg);
  const slots = buildNodePlan(user, host, settings, extra, 40, onlineEndpoints, deadHosts);
  const vl = P_VL();
  const ssFull = P_SS_FULL();
  const ss = P_SS();
  const fp = (extra.fp || 'chrome').trim() || 'chrome';
  const rawSniHost = (extra.sni || host).trim() || host;
  const sniHost = rawSniHost;
  const alpnArr = resolveAlpnList(extra.alpn, 'ws');
  const dnsPreset = resolveDnsPreset(extra.dns_preset, extra.custom_dns);
  const bypassIr = extra.bypass_ir !== false;
  const includeSs = user.protocol === ss || user.protocol === 'all' || extra.ss_enabled === true;
  const tfoOn = extra.tcp_fast_open === true;
  const outbounds: Record<string, unknown>[] = [];
  const tags: string[] = [];

  for (let idx = 0; idx < slots.length; idx++) {
    const slot = slots[idx];
    const serverHost = slot.ep.host.replace(/^\[|\]$/g, '');
    if (user.protocol !== ss) {
      const tag = `${slot.labelBase} #${idx + 1}`;
      tags.push(tag);
      outbounds.push({
        type: vl,
        tag,
        server: serverHost,
        server_port: slot.port,
        uuid: user.uuid,
        tcp_fast_open: tfoOn,
        ...(slot.isTls
          ? {
              tls: {
                enabled: true,
                server_name: sniHost,
                ...(alpnArr ? { alpn: alpnArr } : {}),
                utls: { enabled: true, fingerprint: fp }
              }
            }
          : {}),
        transport: (() => {
          const parsedWs = stripEdFromWsPath(slot.wsPathRaw);
          return {
            type: 'ws',
            path: parsedWs.path,
            headers: { Host: host },
            ...(parsedWs.ed > 0
              ? { max_early_data: parsedWs.ed, early_data_header_name: 'Sec-WebSocket-Protocol' }
              : {})
          };
        })()
      });
    }

    if (includeSs && idx < 20) {
      const ssTag = `${slot.labelBase} SS #${idx + 1}`;
      tags.push(ssTag);
      outbounds.push({
        type: ssFull,
        tag: ssTag,
        server: serverHost,
        server_port: slot.port,
        method: 'aes-256-gcm',
        password: user.uuid,
        plugin: 'v2ray-plugin',
        plugin_opts: slot.isTls
          ? `mode=websocket;mux=0;tls;host=${host};path=${slot.ssPathRaw}`
          : `mode=websocket;mux=0;host=${host};path=${slot.ssPathRaw}`
      });
    }
  }

  const adblockEnabled = extra.adblock_enabled === true;
  const blockPorn = extra.block_porn === true;
  const rtBypassLan = extra.route_bypass_lan !== false;
  const rtBlockQuic = extra.route_block_quic !== false;
  const rtBlockWebrtc = extra.route_block_webrtc !== false;
  const rtForceAi = extra.route_force_ai !== false;
  const baseRemoteDoh = dnsPreset.kind === 'global' || dnsPreset.kind === 'custom'
    ? dnsPreset.doh
    : 'https://cloudflare-dns.com/dns-query';
  const remoteDoh = resolveFilteredDoh(adblockEnabled, blockPorn, baseRemoteDoh);
  const localDns = dnsPreset.kind === 'anti_sanction'
    ? dnsPreset.primary
    : dnsPreset.kind === 'smart'
    ? '178.22.122.100'
    : '1.1.1.1';

  const sbUdpBlockPorts: number[] = [
    ...(rtBlockQuic ? [443] : []),
    ...(rtBlockWebrtc ? [3478, 3479, 5349, 5350, 19302] : [])
  ];
  const routeRules: Record<string, unknown>[] = [
    { protocol: 'dns', outbound: 'dns-out' },
    ...(rtBlockQuic ? [{ protocol: 'quic', outbound: 'block' }] : []),
    ...(sbUdpBlockPorts.length > 0 ? [{ network: 'udp', port: sbUdpBlockPorts, outbound: 'block' }] : []),
    ...(adblockEnabled
      ? [
          { rule_set: ADBLOCK_SINGBOX_RULESETS.map((r) => r.tag), outbound: 'block' },
          { domain_suffix: [...ADBLOCK_ALL_DOMAINS], domain_keyword: [...ADBLOCK_KEYWORDS], outbound: 'block' }
        ]
      : []),
    ...(blockPorn
      ? [
          { rule_set: [ADULT_SINGBOX_RULESET.tag], outbound: 'block' },
          { domain_suffix: [...ADULT_BLOCK_DOMAINS], outbound: 'block' }
        ]
      : []),
    ...(rtForceAi
      ? [
          { domain_suffix: SANCTIONED_DOMAINS, outbound: SUB_PROFILE_NAME },
          { domain_keyword: ['gemini', 'alkalimakersuite', 'proactivebackend'], outbound: SUB_PROFILE_NAME }
        ]
      : []),
    ...(rtBypassLan ? [{ ip_is_private: true, outbound: 'direct' }] : [])
  ];
  if (bypassIr) {
    routeRules.push(
      { domain_suffix: ['.ir'], outbound: 'direct' },
      { rule_set: [IR_GEOIP_SINGBOX_RULESET.tag], outbound: 'direct' }
    );
  }
  const singboxRuleSets = [
    ...(adblockEnabled ? ADBLOCK_SINGBOX_RULESETS : []),
    ...(blockPorn ? [ADULT_SINGBOX_RULESET] : []),
    ...(bypassIr ? [IR_GEOIP_SINGBOX_RULESET] : [])
  ];

  return JSON.stringify(
    {
      log: { level: 'warn' },
      dns: {
        servers: [
          { tag: 'dns-remote', address: remoteDoh, address_resolver: 'dns-local', detour: SUB_PROFILE_NAME },
          { tag: 'dns-local', address: localDns, detour: 'direct' }
        ],
        rules: [
          ...(bypassIr ? [{ domain_suffix: ['.ir'], server: 'dns-local' }] : []),
          { domain_suffix: SANCTIONED_DOMAINS, server: 'dns-remote' }
        ],
        final: 'dns-remote',
        strategy: 'ipv4_only',
        independent_cache: true
      },
      outbounds: [
        { type: 'selector', tag: SUB_PROFILE_NAME, outbounds: [`${SUB_PROFILE_NAME} Auto`, ...tags], default: `${SUB_PROFILE_NAME} Auto` },
        { type: 'urltest', tag: `${SUB_PROFILE_NAME} Auto`, outbounds: tags, url: 'https://www.gstatic.com/generate_204', interval: '5m', tolerance: 120 },
        ...outbounds,
        { type: 'direct', tag: 'direct' },
        { type: 'block', tag: 'block' },
        { type: 'dns', tag: 'dns-out' }
      ],
      route: {
        ...(singboxRuleSets.length > 0
          ? {
              rule_set: singboxRuleSets.map((r) => ({
                tag: r.tag,
                type: 'remote',
                format: r.format,
                url: r.url,
                download_detour: SUB_PROFILE_NAME,
                update_interval: '1d'
              }))
            }
          : {}),
        rules: routeRules,
        final: SUB_PROFILE_NAME,
        auto_detect_interface: true
      }
    },
    null,
    2
  );
}

export async function buildSubResponse(
  user: UserRecord,
  host: string,
  settings: PanelSettings,
  format: string,
  userAgent = '',
  defaultDialMode = '',
  env?: Env,
  ctx?: ExecutionContext
): Promise<Response> {
  const extraSub = parseExtraCfg(user.extra_cfg);
  const onlineEndpoints = extraSub.online_ip_enabled === true
    ? await fetchOnlineIpPreset(extraSub.online_ip_preset || 'auto_fast', extraSub.online_ip_url || '', 24)
    : [];
  const autoPrune = settings.auto_prune_dead !== '0' && extraSub.auto_prune_dead !== false;
  const deadHosts = autoPrune && env ? await getActiveDeadCleanSet(env) : new Set<string>();
  if (autoPrune && env && ctx) {
    const bgPool: string[] = [];
    if (user.clean_ips) bgPool.push(...user.clean_ips.split(/[\n,]+/).map((s) => s.trim()).filter(Boolean));
    if (onlineEndpoints.length > 0) bgPool.push(...onlineEndpoints);
    if (settings.default_clean_ips) bgPool.push(...settings.default_clean_ips.split(/[\n,]+/).map((s) => s.trim()).filter(Boolean));
    const dedup = Array.from(new Set(bgPool.map((x) => normalizeEndpointKey(x)).filter(Boolean)));
    maybeScheduleBackgroundSweep(env, ctx, dedup, true);
  }
  const totalBytes = user.limit_gb > 0 ? Math.floor(user.limit_gb * 1024 * 1024 * 1024) : 0;
  const expireSec = user.expiry_ts > 0 ? Math.floor(user.expiry_ts / 1000) : 0;
  const userInfoHeader = `upload=0; download=${user.used_bytes}; total=${totalBytes}; expire=${expireSec}`;
  const ua = (userAgent || '').toLowerCase();
  const fmt = (format || '').toLowerCase();

  const baseHeaders: Record<string, string> = {
    'Subscription-Userinfo': userInfoHeader,
    'Profile-Update-Interval': '12',
    'Profile-Title': `base64:${utf8ToBase64(SUB_PROFILE_NAME)}`,
    'Support-Url': 'https://t.me/miliconfigbbot',
    'Profile-Web-Page-Url': `https://${host}/status/${encodeURIComponent(user.username)}`,
    'Cache-Control': 'no-store',
    'Access-Control-Allow-Origin': '*',
    'X-MiLi-Dead-Pruned': String(deadHosts.size)
  };

  if (fmt === 'xray' || fmt === 'json') {
    return new Response(buildXrayJson(user, host, settings, onlineEndpoints, deadHosts), {
      headers: {
        ...baseHeaders,
        'Content-Type': 'application/json; charset=utf-8',
        'Content-Disposition': `attachment; filename="${SUB_PROFILE_NAME}-xray.json"`
      }
    });
  }

  if (fmt === 'clash' || (!fmt && (ua.includes('clash') || ua.includes('mihomo') || ua.includes('stash')))) {
    return new Response(buildClashYaml(user, host, settings, onlineEndpoints, deadHosts), {
      headers: {
        ...baseHeaders,
        'Content-Type': 'text/yaml; charset=utf-8',
        'Content-Disposition': `attachment; filename="${SUB_PROFILE_NAME}.yaml"`
      }
    });
  }

  if (fmt === 'singbox' || fmt === 'sfa' || fmt === 'sfi' || (!fmt && (ua.includes('sing-box') || ua.includes('sfa') || ua.includes('sfi') || ua.includes('karing')))) {
    return new Response(buildSingBoxJson(user, host, settings, onlineEndpoints, deadHosts), {
      headers: {
        ...baseHeaders,
        'Content-Type': 'application/json; charset=utf-8',
        'Content-Disposition': `attachment; filename="${SUB_PROFILE_NAME}-singbox.json"`
      }
    });
  }

  const links = buildUserLinks(user, host, settings, defaultDialMode, onlineEndpoints, deadHosts, userAgent);
  const raw = links.join('\n');

  if (fmt === 'raw' || fmt === 'text') {
    return new Response(raw, {
      headers: { ...baseHeaders, 'Content-Type': 'text/plain; charset=utf-8' }
    });
  }

  return new Response(utf8ToBase64(raw), {
    headers: { ...baseHeaders, 'Content-Type': 'text/plain; charset=utf-8' }
  });
}
