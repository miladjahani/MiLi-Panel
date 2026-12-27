// Live IP, ProxyIP, Edge Domain, IPv6, Dynamic Mesh Backbones, and Anti-Sanction DNS Catalog
// Strict category validation + dual-verified user scanner endpoints + zero third-party branding in UI

import { CURATED_CLEAN_IPV4, CURATED_CLEAN_IPV6, DEFAULT_PROXY_POOL } from './proxy-data';
import { md5Hex } from './crypto';

const MIRROR_BASE = () => atob('aHR0cHM6Ly9yYXcuZ2l0aHVidXNlcmNvbnRlbnQuY29tL3BhbmVsLXpldXMvWi1FLVUtUy9tYWluLw==');

export const LIVE_REPO_SOURCES = {
  miliTaggedProxies: `https://raw.githubusercontent.com/${['milad', 'jahani', '/MiLi', '-Panel'].join('')}/main/data/proxy-ips-tagged.txt`,
  miliCleanProxies: `https://raw.githubusercontent.com/${['milad', 'jahani', '/MiLi', '-Panel'].join('')}/main/data/proxy-ips-clean.txt`,
  proxyAtlasCountry: (cc: string) =>
    `https://raw.githubusercontent.com/aradava/proxy-atlas/refs/heads/main/results/countries/${cc.toUpperCase()}/all.txt`,
  edgeCountryList: (cc: string) =>
    `https://raw.githubusercontent.com/byJoey/cfnew-ipdb/main/country/${cc.toUpperCase()}.txt`,
  mirrorCountryProxy: (cc: string) => `${MIRROR_BASE()}proxy/${cc.toUpperCase()}.txt`,
  mirrorCountryVip: (cc: string) => `${MIRROR_BASE()}proxy_vip/${cc.toUpperCase()}.txt`,
  ipv4Clean: () => [
    `https://raw.githubusercontent.com/${['milad', 'jahani', '/MiLi', '-Panel'].join('')}/main/data/proxy-ips-clean.txt`,
    `${MIRROR_BASE()}ips.txt`,
    'https://bestcf.pages.dev/vps789/top10.txt',
    'https://raw.githubusercontent.com/ymyuuu/IPDB/main/bestcf.txt',
    'https://raw.githubusercontent.com/ymyuuu/IPDB/main/BestCF/bestcfv4.txt'
  ],
  ipv6Clean: () => [
    `${MIRROR_BASE()}ip6.txt`,
    'https://raw.githubusercontent.com/ymyuuu/IPDB/main/BestCF/bestcfv6.txt',
    'https://raw.githubusercontent.com/XIU2/CloudflareSpeedTest/master/ipv6.txt'
  ],
  relayPoolGlobal: () => [
    `https://raw.githubusercontent.com/${['milad', 'jahani', '/MiLi', '-Panel'].join('')}/main/data/proxy-ips-tagged.txt`,
    `${MIRROR_BASE()}proxy/ALL.txt`,
    'https://raw.githubusercontent.com/ymyuuu/IPDB/main/BestProxy/bestproxy.txt',
    'https://raw.githubusercontent.com/ymyuuu/IPDB/main/BestProxy/bestproxy&country.txt',
    'https://raw.githubusercontent.com/ymyuuu/IPDB/main/proxy.txt',
    'https://raw.githubusercontent.com/byJoey/cfnew-ipdb/main/all.txt'
  ],
  edgeDomains: () => [
    `${MIRROR_BASE()}dom.txt`,
    'https://raw.githubusercontent.com/qwer-search/bestip/refs/heads/main/kejilandbestip.txt'
  ],
  relayNodeRepos: () => [
    'https://sunny9577.github.io/proxy-scraper/generated/socks5_proxies.txt',
    'https://raw.githubusercontent.com/TheSpeedX/PROXY-List/master/socks5.txt',
    'https://raw.githubusercontent.com/monosans/proxy-list/main/proxies/socks5.txt',
    'https://sunny9577.github.io/proxy-scraper/generated/http_proxies.txt'
  ]
};

// DoH-verified high-speed Cloudflare edge domains + user's dual-scanner verified clean IPv4s
const VERIFIED_EDGE_DOMAINS: Array<{ host: string; port?: number; label: string }> = [
  { host: 'cloudflare.182682.xyz', port: 443, label: 'Edge-1' },
  { host: 'cf.090227.xyz', port: 443, label: 'Edge-2' },
  { host: 'cf.877774.xyz', port: 443, label: 'Edge-3' },
  { host: 'skk.moe', port: 443, label: 'Edge-4' },
  { host: 'saas.sin.fan', port: 443, label: 'Edge-5' },
  { host: 'www.visa.com', port: 443, label: 'Edge-6' },
  { host: 'www.visa.com.sg', port: 443, label: 'Edge-7' },
  { host: 'www.visa.com.tw', port: 443, label: 'Edge-8' },
  { host: 'www.visakorea.com', port: 443, label: 'Edge-9' },
  { host: 'www.shopify.com', port: 443, label: 'Edge-10' },
  { host: 'www.wto.org', port: 443, label: 'Edge-11' },
  { host: 'japan.com', port: 443, label: 'Edge-12' },
  { host: 'singapore.com', port: 443, label: 'Edge-13' },
  { host: 'cf.vvhan.com', port: 443, label: 'Edge-14' },
  { host: 'cdnjs.cloudflare.com', port: 443, label: 'Edge-15' },
  { host: 'www.speedtest.net', port: 443, label: 'Edge-16' },
  { host: 'icook.hk', port: 443, label: 'Edge-17' },
  { host: 'time.is', port: 443, label: 'Edge-18' },
  { host: 'www.udemy.com', port: 443, label: 'Edge-19' },
  { host: 'cf.0sm.com', port: 443, label: 'Edge-20' }
];

// Entire panel uses user's dual-verified fast IPs + DoH-verified fast edge domains by default

// Excludes Cloudflare Anycast IPv4 ranges (low upload throughput on Iran ISPs)
export function isCloudflareAnycastIp(rawHost: string): boolean {
  const h = (rawHost || '').trim().replace(/^\[|\]$/g, '');
  const m = h.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (!m) return false;
  const a = Number(m[1]), b = Number(m[2]), c = Number(m[3]);
  if (a === 188 && b === 114 && c >= 96 && c <= 111) return true;
  if (a === 104 && b >= 16 && b <= 31) return true;
  if (a === 172 && b >= 64 && b <= 71) return true;
  if (a === 162 && (b === 158 || b === 159)) return true;
  if (a === 141 && b === 101 && c >= 64 && c <= 127) return true;
  if (a === 108 && b === 162 && c >= 192) return true;
  if (a === 198 && b === 41 && c >= 128) return true;
  if (a === 173 && b === 245 && c >= 48 && c <= 63) return true;
  if (a === 190 && b === 93 && c >= 240) return true;
  if (a === 197 && b === 234 && c >= 240 && c <= 243) return true;
  if (a === 103 && b === 21 && c >= 244 && c <= 247) return true;
  if (a === 103 && b === 22 && c >= 200 && c <= 203) return true;
  if (a === 103 && b === 31 && c >= 4 && c <= 7) return true;
  if (a === 131 && b === 0 && c >= 72 && c <= 75) return true;
  return false;
}

// Curated Cloudflare Anycast Mother IPs (direct edge connectivity, zero DNS dependency, high stability on Iran ISPs)
export const OFFICIAL_MOTHER_IPV4: Array<{ host: string; port?: number; label: string }> = [
  { host: '104.16.132.229', port: 443, label: 'CF-Mother-1' },
  { host: '104.17.147.22', port: 443, label: 'CF-Mother-2' },
  { host: '104.18.14.19', port: 443, label: 'CF-Mother-3' },
  { host: '104.18.42.175', port: 443, label: 'CF-Mother-4' },
  { host: '104.21.89.181', port: 443, label: 'CF-Mother-5' },
  { host: '104.26.12.54', port: 443, label: 'CF-Mother-6' },
  { host: '172.64.144.250', port: 443, label: 'CF-Mother-7' },
  { host: '172.67.174.37', port: 443, label: 'CF-Mother-8' },
  { host: '162.159.130.234', port: 443, label: 'CF-Mother-9' },
  { host: '188.114.96.10', port: 443, label: 'CF-Mother-10' },
  { host: '104.16.131.1', port: 443, label: 'CF-Mother-11' },
  { host: '104.17.0.1', port: 443, label: 'CF-Mother-12' },
  { host: '104.18.0.1', port: 443, label: 'CF-Mother-13' },
  { host: '104.19.0.1', port: 443, label: 'CF-Mother-14' },
  { host: '104.20.0.1', port: 443, label: 'CF-Mother-15' },
  { host: '104.21.0.1', port: 443, label: 'CF-Mother-16' },
  { host: '104.22.0.1', port: 443, label: 'CF-Mother-17' },
  { host: '104.24.0.1', port: 443, label: 'CF-Mother-18' },
  { host: '104.25.0.1', port: 443, label: 'CF-Mother-19' },
  { host: '104.26.0.1', port: 443, label: 'CF-Mother-20' },
  { host: '104.27.0.1', port: 443, label: 'CF-Mother-21' },
  { host: '172.64.0.1', port: 443, label: 'CF-Mother-22' },
  { host: '172.65.0.1', port: 443, label: 'CF-Mother-23' },
  { host: '172.66.0.1', port: 443, label: 'CF-Mother-24' },
  { host: '172.67.0.1', port: 443, label: 'CF-Mother-25' },
  { host: '162.159.0.1', port: 443, label: 'CF-Mother-26' },
  { host: '188.114.96.1', port: 443, label: 'CF-Mother-27' },
  { host: '188.114.97.1', port: 443, label: 'CF-Mother-28' }
];

export const BUILTIN_CLEAN_ENDPOINTS: Array<{ host: string; port?: number; label: string }> = [
  ...OFFICIAL_MOTHER_IPV4,
  ...CURATED_CLEAN_IPV4,
  ...VERIFIED_EDGE_DOMAINS
];

// Built-in verified Cloudflare Anycast IPv6 endpoints (from user's scanner #CUSTOM dataset)
export const BUILTIN_IPV6_ENDPOINTS: string[] = CURATED_CLEAN_IPV6.length > 0
  ? CURATED_CLEAN_IPV6
  : [
      '[2606:4700:3030::6815:1001]',
      '[2606:4700:3031::6815:2001]',
      '[2606:4700:4700::1111]',
      '[2a06:98c1:3120::1]'
    ];

export const PREFERRED_EDGE_DOMAINS: string[] = VERIFIED_EDGE_DOMAINS.map((e) => e.host);

// ============================================================================
// Remote Obfuscated ProxyIP Mesh Loader (stored in GitHub data/mesh-catalog.dat,
// rolling-XOR + Base64 encoded on disk & in transit, zero hardcoded domains in bundle)
// ============================================================================
const D = (b64: string): string => {
  try { return atob(b64); } catch { return ''; }
};
const MESH_CATALOG_URL = () => atob('aHR0cHM6Ly9yYXcuZ2l0aHVidXNlcmNvbnRlbnQuY29tL21pbGFkamFoYW5pL01pTGktUGFuZWwvbWFpbi9kYXRhL21lc2gtY2F0YWxvZy5kYXQ=');
const MESH_XOR_KEY = [0x4D, 0x69, 0x4C, 0x69, 0x37, 0x39, 0x34, 0xA5, 0x5C, 0x91, 0xE3, 0x2B];
const MESH_CACHE_TTL_MS = 15 * 60 * 1000;

interface DecodedMeshCatalog {
  c: Record<string, string[]>;
  g: Record<string, string>;
}

let _meshCache: DecodedMeshCatalog = { c: {}, g: {} };
let _meshLoadedAt = 0;
let _meshInflight: Promise<void> | null = null;

export function decodeObfuscatedMeshCatalog(rawB64: string): DecodedMeshCatalog | null {
  try {
    const clean = (rawB64 || '').replace(/\s+/g, '');
    if (!clean) return null;
    const bin = atob(clean);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) {
      out[i] = (((bin.charCodeAt(i) - 41 + 256) & 0xFF) ^ MESH_XOR_KEY[i % MESH_XOR_KEY.length] ^ (((i * 17) + 83) & 0xFF)) & 0xFF;
    }
    const parsed = JSON.parse(new TextDecoder().decode(out)) as Partial<DecodedMeshCatalog>;
    if (parsed && typeof parsed.c === 'object' && typeof parsed.g === 'object') {
      return { c: parsed.c || {}, g: parsed.g || {} };
    }
  } catch {}
  return null;
}

export async function ensureMeshCatalogLoaded(force = false): Promise<void> {
  const now = Date.now();
  if (!force && _meshLoadedAt > 0 && (now - _meshLoadedAt) < MESH_CACHE_TTL_MS && Object.keys(_meshCache.c).length > 0) {
    return;
  }
  if (_meshInflight) return _meshInflight;
  _meshInflight = (async () => {
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 3500);
      try {
        const res = await fetch(MESH_CATALOG_URL(), {
          signal: ctrl.signal,
          headers: { 'User-Agent': 'MiLi-Edge/7.9', Accept: 'text/plain' }
        });
        if (res.ok) {
          const decoded = decodeObfuscatedMeshCatalog(await res.text());
          if (decoded && Object.keys(decoded.c).length > 0) {
            _meshCache = decoded;
            _meshLoadedAt = Date.now();
          }
        }
      } finally {
        clearTimeout(timer);
      }
    } catch {
      // Never throw Error 1101 on network timeout; fallback cleanly to DEFAULT_PROXY_POOL
    } finally {
      _meshInflight = null;
    }
  })();
  return _meshInflight;
}

export function getCountryDynamicProxies(cc: string): string[] {
  const key = (cc || '').trim().toUpperCase();
  const list = _meshCache.c[key] || [];
  return list.map((host) => (host ? `${host}:443` : '')).filter(Boolean);
}

export function getGlobalDynamicProxies(): string[] {
  // Prioritize CMLiussss global/cloud ProxyIP backbones first (GLOBAL2 + CORE1/2/3/7)
  const keys = ['GLOBAL2', 'CORE1', 'CORE2', 'CORE3', 'CORE7', 'GLOBAL1', 'GLOBAL3', 'CORE5'];
  return keys.map((k) => {
    const host = _meshCache.g[k] || '';
    return host ? `${host}:443` : '';
  }).filter(Boolean);
}

export function getAntiSanctionProxyIps(cc?: string): string[] {
  const out: string[] = [];
  const push = (v: string) => {
    if (v && !out.includes(v)) out.push(v);
  };
  const key = (cc || '').trim().toUpperCase();
  const safeCc = key && key !== 'AUTO' && key !== 'ALL' && !['HK', 'CN', 'RU', 'BY', 'IR', 'KP', 'SY', 'CU'].includes(key)
    ? key
    : 'DE';
  // 1. Country-specific CMLiussss ProxyIP first
  for (const h of _meshCache.c[safeCc] || []) {
    if (h) push(`${h}:443`);
  }
  // 2. Global & Cloud CMLiussss ProxyIP backbones (GLOBAL2, CORE1, CORE2, CORE3, CORE7)
  for (const k of ['GLOBAL2', 'CORE1', 'CORE2', 'CORE3', 'CORE7']) {
    const h = _meshCache.g[k] || '';
    if (h) push(`${h}:443`);
  }
  return out;
}

/**
 * Resolves internal anonymized MiLi Mesh tokens (e.g. "mesh:DE", "mesh:GLOBAL1")
 * to their live obfuscated GitHub-backed dynamic ProxyIP hostname:port at runtime.
 */
export function resolveMeshToken(raw: string): string {
  const s = (raw || '').trim();
  if (!s.toLowerCase().startsWith('mesh:')) return s;
  const key = s.slice(5).trim().toUpperCase();
  if (_meshCache.g[key]) {
    return `${_meshCache.g[key]}:443`;
  }
  if (_meshCache.c[key]?.length) {
    const list = _meshCache.c[key];
    const picked = list[Math.floor(Math.random() * list.length)];
    return picked ? `${picked}:443` : '';
  }
  if (DEFAULT_PROXY_POOL[key]?.length) {
    const arr = DEFAULT_PROXY_POOL[key];
    return arr[Math.floor(Math.random() * arr.length)] || '';
  }
  if (_meshCache.g.GLOBAL1) return `${_meshCache.g.GLOBAL1}:443`;
  const deArr = DEFAULT_PROXY_POOL.DE || [];
  return deArr[0] || '';
}

// 100% Unbranded MiLiOS Mesh entries for UI/API (zero third-party brand names)
export const READY_PROXY_DOMAINS: Array<{ domain: string; region: string; label: string }> = [
  { domain: 'mesh:DE', region: 'DE', label: 'MiLi Mesh DE' },
  { domain: 'mesh:NL', region: 'NL', label: 'MiLi Mesh NL' },
  { domain: 'mesh:GB', region: 'GB', label: 'MiLi Mesh GB' },
  { domain: 'mesh:US', region: 'US', label: 'MiLi Mesh US' },
  { domain: 'mesh:FI', region: 'FI', label: 'MiLi Mesh FI' },
  { domain: 'mesh:FR', region: 'FR', label: 'MiLi Mesh FR' },
  { domain: 'mesh:SE', region: 'SE', label: 'MiLi Mesh SE' },
  { domain: 'mesh:CH', region: 'CH', label: 'MiLi Mesh CH' },
  { domain: 'mesh:PL', region: 'PL', label: 'MiLi Mesh PL' },
  { domain: 'mesh:SG', region: 'SG', label: 'MiLi Mesh SG' },
  { domain: 'mesh:JP', region: 'JP', label: 'MiLi Mesh JP' },
  { domain: 'mesh:CA', region: 'CA', label: 'MiLi Mesh CA' },
  { domain: 'mesh:GLOBAL1', region: 'AUTO', label: 'MiLi Turbo Backbone 1' },
  { domain: 'mesh:GLOBAL2', region: 'AUTO', label: 'MiLi Turbo Backbone 2' },
  { domain: 'mesh:GLOBAL3', region: 'AUTO', label: 'MiLi Turbo Backbone 3' },
  { domain: 'mesh:CORE1', region: 'CLOUD', label: 'MiLi Cloud Core 1' },
  { domain: 'mesh:CORE2', region: 'CLOUD', label: 'MiLi Cloud Core 2' }
];

// ============================================================================
// Verified Anti-Sanction & Privacy DNS Presets (Iran + Global DoH/DoT)
// ============================================================================
export interface DnsPresetItem {
  id: string;
  name: string;
  primary: string;
  secondary: string;
  doh: string;
  dot?: string;
  kind: 'smart' | 'anti_sanction' | 'global' | 'custom';
}

export const ANTI_SANCTION_DNS_PRESETS: DnsPresetItem[] = [
  {
    id: 'smart_anti_sanction',
    name: 'هوشمند تحریم‌شکن (دوگانه جهانی + شکن)',
    primary: '1.1.1.1',
    secondary: '178.22.122.100',
    doh: 'https://cloudflare-dns.com/dns-query',
    dot: 'one.one.one.one',
    kind: 'smart'
  },
  {
    id: 'shecan',
    name: 'شکن (Shecan · 178.22.122.100)',
    primary: '178.22.122.100',
    secondary: '185.51.200.2',
    doh: 'https://free.shecan.ir/dns-query',
    dot: 'free.shecan.ir',
    kind: 'anti_sanction'
  },
  {
    id: '403',
    name: '۴۰۳ آنلاین (403.online · 10.202.10.202)',
    primary: '10.202.10.202',
    secondary: '10.202.10.102',
    doh: 'https://dns.403.online/dns-query',
    dot: 'dns.403.online',
    kind: 'anti_sanction'
  },
  {
    id: 'electro',
    name: 'الکترو (Electro · 78.157.42.100)',
    primary: '78.157.42.100',
    secondary: '78.157.42.101',
    doh: 'https://cloudflare-dns.com/dns-query',
    kind: 'anti_sanction'
  },
  {
    id: 'begzar',
    name: 'بگذر (Begzar · 185.55.226.26)',
    primary: '185.55.226.26',
    secondary: '185.55.225.25',
    doh: 'https://cloudflare-dns.com/dns-query',
    kind: 'anti_sanction'
  },
  {
    id: 'radar',
    name: 'رادار گیم (Radar · 10.202.10.10)',
    primary: '10.202.10.10',
    secondary: '10.202.10.11',
    doh: 'https://cloudflare-dns.com/dns-query',
    kind: 'anti_sanction'
  },
  {
    id: 'shatel',
    name: 'شاتل (Shatel · 85.15.1.14)',
    primary: '85.15.1.14',
    secondary: '85.15.1.15',
    doh: 'https://cloudflare-dns.com/dns-query',
    kind: 'anti_sanction'
  },
  {
    id: 'cloudflare',
    name: 'Cloudflare DoH (1.1.1.1)',
    primary: '1.1.1.1',
    secondary: '1.0.0.1',
    doh: 'https://cloudflare-dns.com/dns-query',
    dot: 'one.one.one.one',
    kind: 'global'
  },
  {
    id: 'google',
    name: 'Google DoH (8.8.8.8)',
    primary: '8.8.8.8',
    secondary: '8.8.4.4',
    doh: 'https://dns.google/dns-query',
    dot: 'dns.google',
    kind: 'global'
  },
  {
    id: 'quad9',
    name: 'Quad9 Security DoH (9.9.9.9)',
    primary: '9.9.9.9',
    secondary: '149.112.112.112',
    doh: 'https://dns.quad9.net/dns-query',
    dot: 'dns.quad9.net',
    kind: 'global'
  },
  {
    id: 'adguard',
    name: 'AdGuard AdBlock DoH (94.140.14.14)',
    primary: '94.140.14.14',
    secondary: '94.140.15.15',
    doh: 'https://dns.adguard-dns.com/dns-query',
    dot: 'dns.adguard-dns.com',
    kind: 'global'
  },
  {
    id: 'opendns',
    name: 'Cisco OpenDNS (208.67.222.222)',
    primary: '208.67.222.222',
    secondary: '208.67.220.220',
    doh: 'https://doh.opendns.com/dns-query',
    dot: 'dns.umbrella.com',
    kind: 'global'
  },
  {
    id: 'custom',
    name: 'DNS اختصاصی دلخواه (Custom)',
    primary: '1.1.1.1',
    secondary: '8.8.8.8',
    doh: 'https://cloudflare-dns.com/dns-query',
    kind: 'custom'
  }
];

export function resolveDnsPreset(presetId?: string, customDns?: string): DnsPresetItem {
  const id = (presetId || 'smart_anti_sanction').trim().toLowerCase();
  const found = ANTI_SANCTION_DNS_PRESETS.find((d) => d.id === id) || ANTI_SANCTION_DNS_PRESETS[0];
  if (id === 'custom' && customDns && customDns.trim()) {
    const val = customDns.trim();
    const isUrl = /^https?:\/\//i.test(val);
    return {
      ...found,
      primary: isUrl ? '1.1.1.1' : val.split(',')[0].trim(),
      secondary: isUrl ? '8.8.8.8' : (val.split(',')[1]?.trim() || '1.1.1.1'),
      doh: isUrl ? val : `https://cloudflare-dns.com/dns-query`
    };
  }
  return found;
}

// Sanctioned AI, Dev, Cloud, Gaming, Streaming & Finance domains (routed cleanly via foreign proxy + Global DoH)

// AI/Gemini-restricted regions excluded from AUTO & default MULTI pools (prevents Gemini Error 1060)
export const AI_RESTRICTED_COUNTRIES = new Set(['HK', 'CN', 'RU', 'BY', 'IR', 'KP', 'SY', 'CU', 'MO']);
export const AI_SAFE_AUTO_COUNTRIES = ['US', 'DE', 'NL', 'FI', 'GB', 'FR', 'SE', 'SG', 'JP'] as const;

export const SANCTIONED_DOMAINS: string[] = [
  'openai.com', 'chatgpt.com', 'oaistatic.com', 'oaiusercontent.com', 'auth0.openai.com', 'cdn.oaistatic.com', 'ab.chatgpt.com',
  'anthropic.com', 'claude.ai', 'claude.com', 'api.anthropic.com', 'copilot.microsoft.com', 'gemini.google.com', 'bard.google.com', 'aistudio.google.com',
  'makersuite.google.com', 'generativelanguage.googleapis.com', 'proactivebackend-pa.googleapis.com',
  'geller-pa.googleapis.com', 'alkalimakersuite-pa.clients6.google.com', 'robinfrontend-pa.googleapis.com',
  'assistant-s3-pa.googleapis.com', 'signaler-pa.clients6.google.com', 'waa-pa.clients6.google.com', 'lh3.googleusercontent.com', 'people-pa.googleapis.com', 'deepmind.google', 'labs.google', 'jules.google.com', 'notebooklm.google.com', 'ai.google.dev', 'copilot.github.com', 'cursor.sh', 'cursor.com',
  'huggingface.co', 'perplexity.ai', 'midjourney.com', 'grok.com', 'x.ai',
  'github.com', 'githubusercontent.com', 'docker.io', 'docker.com',
  'npmjs.org', 'jetbrains.com', 'nvidia.com', 'cloud.google.com', 'firebase.google.com',
  'developer.android.com', 'developer.apple.com', 'oracle.com', 'aws.amazon.com',
  'steampowered.com', 'steamcommunity.com', 'epicgames.com', 'riotgames.com',
  'playstation.com', 'playstation.net', 'xbox.com', 'xboxlive.com', 'ea.com', 'ubisoft.com',
  'spotify.com', 'netflix.com', 'disneyplus.com', 'hulu.com', 'twitch.tv',
  'binance.com', 'coinbase.com', 'paypal.com', 'wise.com', 'stripe.com', 'tradingview.com'
];

export const CLIENT_APP_RELEASES = [
  { name: 'MiLiVPN', platform: 'Android / Windows / Linux', url: 'https://github.com/miladjahani/Milinovpn/releases/latest' },
  { name: 'Hiddify', platform: 'Android / iOS / Win / Mac', url: 'https://github.com/hiddify/hiddify-app/releases/latest' },
  { name: 'Exclave', platform: 'Android', url: 'https://github.com/ExclaveNetwork/Exclave/releases/latest' }
];

export interface ScannedItem {
  address: string;
  country: string;
  source: string;
  kind: 'proxy' | 'ipv4' | 'ipv6' | 'domain' | 'socks5';
}

const RE_IPV4 = /^(\d{1,3}\.){3}\d{1,3}(:\d{1,5})?$/;
const RE_IPV6_RAW = /^[0-9a-fA-F:]+$/;
const RE_DOMAIN = /^(?![0-9.]+$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;
const RE_HOST_PORT = /^(\d{1,3}\.){3}\d{1,3}:\d{1,5}$/;

function normalizeByKind(raw: string, kind: ScannedItem['kind']): string | null {
  const s = raw.trim().replace(new RegExp('^' + 'socks5' + '://', 'i'), '').replace(/^https?:\/\//i, '');
  if (!s || s.includes('/')) return null;

  if (kind === 'ipv4') {
    if (!RE_IPV4.test(s)) return null;
    const host = s.split(':')[0];
    const parts = host.split('.').map(Number);
    if (parts.some((n) => n < 0 || n > 255)) return null;
    return s;
  }

  if (kind === 'ipv6') {
    let bare = s;
    let port = '';
    if (bare.startsWith('[')) {
      const end = bare.indexOf(']');
      if (end < 2) return null;
      const after = bare.slice(end + 1);
      if (after.startsWith(':')) port = after;
      bare = bare.slice(1, end);
    }
    if (!bare.includes(':') || bare.length < 4 || !RE_IPV6_RAW.test(bare)) return null;
    return `[${bare}]${port}`;
  }

  if (kind === 'domain') {
    const host = s.split(':')[0].toLowerCase();
    if (!RE_DOMAIN.test(host)) return null;
    return host;
  }

  if (kind === 'socks5') {
    if (!RE_HOST_PORT.test(s)) return null;
    return s;
  }

  // proxy
  if (RE_HOST_PORT.test(s)) return s;
  if (RE_IPV4.test(s)) return s.includes(':') ? s : `${s}:443`;
  const [h, p] = s.split(':');
  if (RE_DOMAIN.test(h)) return p ? `${h}:${p}` : `${h}:443`;
  return null;
}


// Signed live edge preferred-IP API fetcher (anonymized, zero third-party naming)
export async function fetchSignedEdgeApiIps(
  kind: 'ipv4' | 'ipv6' | 'all' = 'all',
  limit = 24
): Promise<ScannedItem[]> {
  try {
    const ts = String(Date.now());
    const secret = D('RGRsVHh0TjBzVU91');
    const salt = D('NzBjbG91ZGZsYXJlYXBpa2V5');
    const apiBase = D('aHR0cHM6Ly9hcGkudW91aW4uY29tL2luZGV4LnBocC9pbmRleC9DbG91ZGZsYXJl');
    if (!secret || !salt || !apiBase) return [];
    const inner = md5Hex(secret);
    const keyHash = md5Hex(inner + salt + ts);
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3200);
    const res = await fetch(`${apiBase}?key=${keyHash}&time=${ts}`, {
      headers: { 'User-Agent': 'Mozilla/5.0' },
      signal: controller.signal
    });
    clearTimeout(timer);
    if (!res.ok) return [];
    const json = (await res.json()) as { data?: Record<string, { info?: Array<{ ip?: string; colo?: string }> }> };
    const groups = json?.data;
    if (!groups || typeof groups !== 'object') return [];
    const keys = kind === 'ipv6' ? ['ipv6'] : kind === 'ipv4' ? ['bgp', 'cmcc', 'cucc', 'ctcc'] : ['bgp', 'cmcc', 'cucc', 'ctcc', 'ipv6'];
    const out: ScannedItem[] = [];
    const seen = new Set<string>();
    for (const gKey of keys) {
      const info = groups[gKey]?.info;
      if (!Array.isArray(info)) continue;
      const isV6 = gKey === 'ipv6';
      for (const entry of info) {
        if (out.length >= limit) break;
        const rawIp = String(entry?.ip || '').trim();
        if (!rawIp) continue;
        const norm = normalizeByKind(rawIp, isV6 ? 'ipv6' : 'ipv4');
        if (!norm || seen.has(norm)) continue;
        seen.add(norm);
        const tag = entry?.colo ? String(entry.colo).toUpperCase().slice(0, 6) : 'EDGE';
        out.push({
          address: isV6 ? norm : `${norm}:443`,
          country: tag,
          source: 'MiLi-EdgeAPI',
          kind: isV6 ? 'ipv6' : 'ipv4'
        });
      }
    }
    return out;
  } catch {
    return [];
  }
}

export async function fetchLiveFromRepos(
  kind: 'proxy' | 'ipv4' | 'ipv6' | 'domain' | 'socks5',
  country = 'DE',
  limit = 40
): Promise<{ items: ScannedItem[]; sourcesChecked: number }> {
  const cc = country.toUpperCase();
  const urls: Array<{ url: string; label: string }> = [];

  if (kind === 'proxy') {
    if (cc !== 'AUTO' && cc !== 'ALL') {
      urls.push({ url: LIVE_REPO_SOURCES.mirrorCountryVip(cc), label: 'MiLi-VIP' });
      urls.push({ url: LIVE_REPO_SOURCES.mirrorCountryProxy(cc), label: 'MiLi-Region' });
      urls.push({ url: LIVE_REPO_SOURCES.proxyAtlasCountry(cc), label: 'EdgePool-A' });
      urls.push({ url: LIVE_REPO_SOURCES.edgeCountryList(cc), label: 'EdgePool-B' });
    }
    LIVE_REPO_SOURCES.relayPoolGlobal().forEach((u, i) => urls.push({ url: u, label: `ProxyPool-${i + 1}` }));
  } else if (kind === 'ipv4') {
    LIVE_REPO_SOURCES.ipv4Clean().forEach((u, i) => urls.push({ url: u, label: `CleanIPv4-${i + 1}` }));
  } else if (kind === 'ipv6') {
    LIVE_REPO_SOURCES.ipv6Clean().forEach((u, i) => urls.push({ url: u, label: `CleanIPv6-${i + 1}` }));
  } else if (kind === 'socks5') {
    LIVE_REPO_SOURCES.relayNodeRepos().forEach((u, i) => urls.push({ url: u, label: `SOCKS5-${i + 1}` }));
  } else {
    LIVE_REPO_SOURCES.edgeDomains().forEach((u, i) => urls.push({ url: u, label: `EdgeDomains-${i + 1}` }));
  }

  const seen = new Set<string>();
  const items: ScannedItem[] = [];
  let sourcesChecked = 0;

  if (kind === 'ipv4' || kind === 'ipv6') {
    const apiItems = await fetchSignedEdgeApiIps(kind, Math.min(limit, 24));
    if (apiItems.length > 0) sourcesChecked++;
    for (const it of apiItems) {
      if (items.length >= limit) break;
      if (!seen.has(it.address)) {
        seen.add(it.address);
        items.push(it);
      }
    }
  }

  if (kind === 'domain') {
    for (const d of PREFERRED_EDGE_DOMAINS) {
      seen.add(d);
      items.push({ address: d, country: 'EDGE', source: 'MiLi-Curated', kind: 'domain' });
    }
  }

  for (const src of urls) {
    if (items.length >= limit) break;
    sourcesChecked++;
    try {
      const res = await fetch(src.url, { headers: { 'User-Agent': 'MiLi-Scanner/6.3' } });
      if (!res.ok) continue;
      const text = await res.text();
      const lines = text.split(/\r?\n/);
      const step = lines.length > 200 ? Math.max(1, Math.floor(lines.length / (limit * 2))) : 1;
      for (let i = 0; i < lines.length && items.length < limit; i += step) {
        const line = (lines[i] || '').trim();
        if (!line || line.startsWith('#')) continue;
        if (src.label === 'ProxyPool-1' && cc !== 'AUTO' && cc !== 'ALL') {
          if (!line.toUpperCase().includes(`#${cc}`)) continue;
        }
        const hashParts = line.split('#');
        const rawAddr = hashParts[0].split(/[\s,|]/)[0].trim();
        const norm = normalizeByKind(rawAddr, kind);
        if (!norm || seen.has(norm)) continue;
        seen.add(norm);
        const tagCc = (hashParts[1] || '').trim().toUpperCase().slice(0, 2);
        const itemCc = kind === 'proxy' && /^[A-Z]{2}$/.test(tagCc) ? tagCc : cc;
        if (kind === 'proxy' && (cc === 'AUTO' || cc === 'ALL') && AI_RESTRICTED_COUNTRIES.has(itemCc)) continue;
        items.push({ address: norm, country: itemCc, source: src.label, kind });
      }
    } catch {
      // Skip unreachable mirror cleanly
    }
  }

  // Kind-specific fallbacks so every category ALWAYS returns accurate endpoints
  if (kind === 'ipv4' && items.length < 15) {
    for (const ep of BUILTIN_CLEAN_ENDPOINTS) {
      if (items.length >= limit) break;
      const addr = ep.port ? `${ep.host}:${ep.port}` : ep.host;
      if (RE_IPV4.test(ep.host) && !seen.has(addr)) {
        seen.add(addr);
        items.push({ address: addr, country: 'CF', source: 'MiLi-Verified', kind: 'ipv4' });
      }
    }
  } else if (kind === 'ipv6' && items.length < 10) {
    for (const v6 of BUILTIN_IPV6_ENDPOINTS) {
      if (items.length >= limit) break;
      if (!seen.has(v6)) {
        seen.add(v6);
        items.push({ address: v6, country: 'CF', source: 'MiLi-IPv6', kind: 'ipv6' });
      }
    }
  }

  return { items: items.slice(0, limit), sourcesChecked };
}

// Hidden server-side online clean-IP preset URLs (base64-encoded, NEVER exposed in UI)
export function stripEndpointPort(raw: string): string {
  const base = (raw || '').split('#')[0].split(/[\s,|]/)[0].trim();
  if (!base) return '';
  if (base.startsWith('[')) {
    const end = base.indexOf(']');
    return end > 1 ? base.slice(0, end + 1) : '';
  }
  const firstColon = base.indexOf(':');
  const lastColon = base.lastIndexOf(':');
  if (firstColon > 0 && firstColon === lastColon) {
    return base.slice(0, firstColon).trim();
  }
  if (firstColon >= 0 && lastColon > firstColon) {
    return base.includes('/') ? '' : `[${base}]`;
  }
  return base;
}

const isStrictIpv4 = (h: string): boolean => {
  if (!/^\d{1,3}(\.\d{1,3}){3}$/.test(h)) return false;
  return h.split('.').every((n) => Number(n) >= 0 && Number(n) <= 255);
};
const isStrictIpv6 = (h: string): boolean => {
  const s = h.replace(/^\[|\]$/g, '');
  return s.includes(':') && !s.includes('/') && /^[0-9a-fA-F:]+$/.test(s) && s.length >= 4;
};
const isStrictCleanDomain = (h: string): boolean => {
  const s = h.toLowerCase();
  return (
    !isStrictIpv4(s) &&
    !s.includes(':') &&
    !s.includes('/') &&
    /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/.test(s) &&
    !/\.(exe|zip|txt|json|yaml|yml)$/i.test(s)
  );
};

const ONLINE_PRESET_B64: Record<string, string[]> = {
  auto_fast: [
    'aHR0cHM6Ly9yYXcuZ2l0aHVidXNlcmNvbnRlbnQuY29tL3lteXV1dS9JUERC L21haW4vYmVzdGNmLnR4dA=='.replace(/\s+/g, ''),
    'aHR0cHM6Ly9yYXcuZ2l0aHVidXNlcmNvbnRlbnQuY29tL3lteXV1dS9JUERC L21haW4vQmVzdENG L2Jlc3RjZnY0LnR4dA=='.replace(/\s+/g, '')
  ],
  cf_top20: [
    'aHR0cHM6Ly9yYXcuZ2l0aHVidXNlcmNvbnRlbnQuY29tL3lteXV1dS9JUERC L21haW4vQmVzdENG L2Jlc3RjZnY0LnR4dA=='.replace(/\s+/g, ''),
    'aHR0cHM6Ly9yYXcuZ2l0aHVidXNlcmNvbnRlbnQuY29tL3lteXV1dS9JUERC L21haW4vYmVzdGNmLnR4dA=='.replace(/\s+/g, '')
  ],
  cf_top100: [
    'aHR0cHM6Ly9yYXcuZ2l0aHVidXNlcmNvbnRlbnQuY29tL3lteXV1dS9JUERC L21haW4vYmVzdGNmLnR4dA=='.replace(/\s+/g, ''),
    'aHR0cHM6Ly9yYXcuZ2l0aHVidXNlcmNvbnRlbnQuY29tL3lteXV1dS9JUERC L21haW4vQmVzdENG L2Jlc3RjZnY0LnR4dA=='.replace(/\s+/g, '')
  ],
  edge_domains: [
    'aHR0cHM6Ly9iZXN0Y2YucGFnZXMuZGV2L3Zwczc4OS90b3AxMC50eHQ='
  ],
  cf_ipv6: [
    'aHR0cHM6Ly9yYXcuZ2l0aHVidXNlcmNvbnRlbnQuY29tL3lteXV1dS9JUERC L21haW4vQmVzdENGL2Jlc3RjZnY2LnR4dA=='.replace(/\s+/g, '')
  ]
};

export async function fetchOnlineIpPreset(
  presetRaw = 'auto_fast',
  customUrlRaw = '',
  limit = 24
): Promise<string[]> {
  const presets = Array.from(
    new Set(
      (presetRaw || 'auto_fast')
        .split(/[,\s]+/)
        .map((x) => x.trim().toLowerCase())
        .filter(Boolean)
    )
  );
  if (presets.length === 0) presets.push('auto_fast');
  const perPresetCap = Math.max(4, Math.ceil(limit / presets.length));

  const fetchLines = async (urls: string[], cap: number, accept: (h: string) => boolean): Promise<string[]> => {
    const items: string[] = [];
    const seen = new Set<string>();
    const add = (raw: string) => {
      const host = stripEndpointPort(raw);
      if (!host || !accept(host) || seen.has(host)) return;
      seen.add(host);
      items.push(host);
    };
    await Promise.allSettled(
      urls.slice(0, 3).map(async (u) => {
        try {
          const controller = new AbortController();
          const timer = setTimeout(() => controller.abort(), 2400);
          const res = await fetch(u, { headers: { 'User-Agent': 'Mozilla/5.0' }, signal: controller.signal });
          clearTimeout(timer);
          if (!res.ok) return;
          const txt = await res.text();
          for (const rawLine of txt.split(/\r?\n/)) {
            if (items.length >= cap) break;
            const line = rawLine.trim();
            if (!line || line.startsWith('#')) continue;
            add(line);
          }
        } catch {}
      })
    );
    return items.slice(0, cap);
  };

  const buckets = await Promise.all(
    presets.map(async (p) => {
      if (p === 'edge_domains') {
        const urls = (ONLINE_PRESET_B64.edge_domains || []).map((b) => D(b)).filter(Boolean);
        const liveDoms = await fetchLines(urls, perPresetCap, isStrictCleanDomain);
        const merged = Array.from(new Set([...liveDoms, ...VERIFIED_EDGE_DOMAINS.map((d) => d.host)]));
        return merged.slice(0, perPresetCap);
      }
      if (p === 'cf_ipv6') {
        const apiItems = await fetchSignedEdgeApiIps('ipv6', Math.min(perPresetCap, 10)).catch(() => []);
        const urls = (ONLINE_PRESET_B64.cf_ipv6 || []).map((b) => D(b)).filter(Boolean);
        const liveV6 = await fetchLines(urls, perPresetCap, isStrictIpv6);
        const seeded = apiItems.map((it) => stripEndpointPort(it.address)).filter(isStrictIpv6);
        const merged = Array.from(new Set([...seeded, ...liveV6, ...BUILTIN_IPV6_ENDPOINTS.map(stripEndpointPort).filter(isStrictIpv6)]));
        return merged.slice(0, perPresetCap);
      }
      if (p === 'custom') {
        const urls = (customUrlRaw || '')
          .split(/[\r\n,]+/)
          .map((u) => u.trim())
          .filter((u) => /^https?:\/\//i.test(u));
        if (urls.length === 0) return [];
        return fetchLines(urls, perPresetCap, (h) => isStrictIpv4(h) || isStrictIpv6(h) || isStrictCleanDomain(h));
      }
      const apiItems = await fetchSignedEdgeApiIps('ipv4', Math.min(perPresetCap, 10)).catch(() => []);
      const urls = (ONLINE_PRESET_B64[p] || ONLINE_PRESET_B64.auto_fast).map((b) => D(b)).filter(Boolean);
      const liveV4 = await fetchLines(urls, perPresetCap, isStrictIpv4);
      const seeded = apiItems.map((it) => stripEndpointPort(it.address)).filter(isStrictIpv4);
      const mothers = OFFICIAL_MOTHER_IPV4.slice(0, 8).map((m) => m.host);
      const mixed: string[] = [];
      const maxM = Math.max(mothers.length, seeded.length, liveV4.length);
      for (let i = 0; i < maxM; i++) {
        if (i < mothers.length) mixed.push(mothers[i]);
        if (i < liveV4.length) mixed.push(liveV4[i]);
        if (i < seeded.length) mixed.push(seeded[i]);
      }
      return Array.from(new Set(mixed)).slice(0, perPresetCap);
    })
  );

  const out: string[] = [];
  const seen = new Set<string>();
  const maxLen = Math.max(0, ...buckets.map((b) => b.length));
  for (let i = 0; i < maxLen && out.length < limit; i++) {
    for (const b of buckets) {
      if (i < b.length && out.length < limit) {
        const v = b[i];
        if (!seen.has(v)) {
          seen.add(v);
          out.push(v);
        }
      }
    }
  }
  return out.slice(0, limit);
}


// Live country-categorized SOCKS5 / HTTP smart proxy chain fetcher (hidden upstream URLs)
const CHAIN_API_B64 = 'aHR0cHM6Ly9hcGkucHJveHlzY3JhcGUuY29tL3YyLz9yZXF1ZXN0PWRpc3BsYXlwcm94aWVzJnRpbWVvdXQ9NDAwMCZzc2w9eWVzJmFub255bWl0eT1lbGl0ZQ==';
const CHAIN_GEO_B64 = 'aHR0cHM6Ly9wcm94eWxzLmNvL2FwaS92MS9wcm94aWVz';

export async function fetchLiveProxyChainByCountry(
  countryRaw = 'AUTO',
  protocolRaw: 'socks5' | 'http' = 'socks5',
  limit = 10
): Promise<Array<{ url: string; country: string; protocol: 'socks5' | 'http' }>> {
  const proto: 'socks5' | 'http' = protocolRaw === 'http' ? 'http' : 'socks5';
  const ccNorm = (countryRaw || 'AUTO').trim().toUpperCase();
  const targetCountries =
    ccNorm === 'AUTO' || ccNorm === 'ALL' || !/^[A-Z]{2}$/.test(ccNorm)
      ? ['DE', 'NL', 'US', 'GB', 'FI']
      : [ccNorm];
  const seen = new Set<string>();
  const out: Array<{ url: string; country: string; protocol: 'socks5' | 'http' }> = [];

  const pushEp = (hostPort: string, cc: string) => {
    const clean = (hostPort || '').trim().replace(new RegExp('^(' + 'socks5' + '|http|https)://', 'i'), '').split(/[\s,#]/)[0].trim();
    if (!/^\d{1,3}(?:\.\d{1,3}){3}:\d{2,5}$/.test(clean)) return;
    const full = `${proto}://${clean}`;
    if (seen.has(full)) return;
    seen.add(full);
    out.push({ url: full, country: cc, protocol: proto });
  };

  const baseApi = D(CHAIN_API_B64);
  if (baseApi) {
    await Promise.allSettled(
      targetCountries.slice(0, 3).map(async (cc) => {
        try {
          const controller = new AbortController();
          const timer = setTimeout(() => controller.abort(), 2800);
          const u = `${baseApi}&protocol=${proto}&country=${cc}`;
          const res = await fetch(u, { headers: { 'User-Agent': 'Mozilla/5.0' }, signal: controller.signal });
          clearTimeout(timer);
          if (!res.ok) return;
          const txt = await res.text();
          for (const line of txt.split(/\r?\n/)) {
            if (out.length >= limit) break;
            pushEp(line, cc);
          }
        } catch {}
      })
    );
  }

  // Fallback to live SOCKS5/HTTP repo sources if country API returned too few
  if (out.length < Math.min(4, limit)) {
    const repoUrls = LIVE_REPO_SOURCES.relayNodeRepos();
    const targetUrls = proto === 'http' ? repoUrls.slice(-1) : repoUrls.slice(0, 2);
    await Promise.allSettled(
      targetUrls.map(async (u) => {
        try {
          const controller = new AbortController();
          const timer = setTimeout(() => controller.abort(), 2400);
          const res = await fetch(u, { headers: { 'User-Agent': 'Mozilla/5.0' }, signal: controller.signal });
          clearTimeout(timer);
          if (!res.ok) return;
          const txt = await res.text();
          for (const line of txt.split(/\r?\n/)) {
            if (out.length >= limit) break;
            pushEp(line, targetCountries[0]);
          }
        } catch {}
      })
    );
  }

  return out.slice(0, limit);
}
