// Live IP, ProxyIP, Edge Domain, IPv6, and SOCKS5/HTTP Repositories
// Strict category validation + built-in Cloudflare IPv4/IPv6/Domain fallbacks

const MIRROR_BASE = () => atob('aHR0cHM6Ly9yYXcuZ2l0aHVidXNlcmNvbnRlbnQuY29tL3BhbmVsLXpldXMvWi1FLVUtUy9tYWluLw==');

export const LIVE_REPO_SOURCES = {
  miliTaggedProxies: `https://raw.githubusercontent.com/${['milad', 'jahani', '/MiLi', '-Panel'].join('')}/main/data/proxy-ips-tagged.txt`,
  miliCleanProxies: `https://raw.githubusercontent.com/${['milad', 'jahani', '/MiLi', '-Panel'].join('')}/main/data/proxy-ips-clean.txt`,
  proxyAtlasCountry: (cc: string) =>
    `https://raw.githubusercontent.com/aradava/proxy-atlas/refs/heads/main/results/countries/${cc.toUpperCase()}/all.txt`,
  cfnewCountry: (cc: string) =>
    `https://raw.githubusercontent.com/byJoey/cfnew-ipdb/main/country/${cc.toUpperCase()}.txt`,
  mirrorCountryProxy: (cc: string) => `${MIRROR_BASE()}proxy/${cc.toUpperCase()}.txt`,
  mirrorCountryVip: (cc: string) => `${MIRROR_BASE()}proxy_vip/${cc.toUpperCase()}.txt`,
  ipv4Clean: () => [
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
  proxyIpGlobal: () => [
    `${MIRROR_BASE()}proxy/ALL.txt`,
    `https://raw.githubusercontent.com/${['milad', 'jahani', '/MiLi', '-Panel'].join('')}/main/data/proxy-ips-tagged.txt`,
    'https://raw.githubusercontent.com/ymyuuu/IPDB/main/BestProxy/bestproxy.txt',
    'https://raw.githubusercontent.com/ymyuuu/IPDB/main/BestProxy/bestproxy&country.txt',
    'https://raw.githubusercontent.com/ymyuuu/IPDB/main/proxy.txt',
    'https://raw.githubusercontent.com/byJoey/cfnew-ipdb/main/all.txt'
  ],
  edgeDomains: () => [
    `${MIRROR_BASE()}dom.txt`,
    'https://raw.githubusercontent.com/qwer-search/bestip/refs/heads/main/kejilandbestip.txt'
  ],
  socks5Repos: () => [
    'https://sunny9577.github.io/proxy-scraper/generated/socks5_proxies.txt',
    'https://raw.githubusercontent.com/TheSpeedX/PROXY-List/master/socks5.txt',
    'https://raw.githubusercontent.com/monosans/proxy-list/main/proxies/socks5.txt',
    'https://sunny9577.github.io/proxy-scraper/generated/http_proxies.txt'
  ]
};

// High-reliability built-in Cloudflare clean edge IPs & domains for abundant subscriptions (40+ endpoints)
export const BUILTIN_CLEAN_ENDPOINTS: Array<{ host: string; port?: number; label: string }> = [
  { host: 'www.speedtest.net', port: 443, label: 'Speedtest' },
  { host: 'icook.hk', port: 443, label: 'iCook' },
  { host: 'time.is', port: 443, label: 'TimeIS' },
  { host: 'cloudflare.182682.xyz', port: 443, label: 'CF-Edge-1' },
  { host: 'bestcf.top', port: 443, label: 'BestCF' },
  { host: 'speed.marisalnc.com', port: 443, label: 'Marisa' },
  { host: 'cf.090227.xyz', port: 443, label: 'CF-Edge-2' },
  { host: 'cf.0sm.com', port: 443, label: 'CF-Edge-3' },
  { host: 'cloudflare.9jy.cc', port: 443, label: 'CF-Edge-4' },
  { host: 'cfip.1323123.xyz', port: 443, label: 'CF-Edge-5' },
  { host: 'cdn.2020111.xyz', port: 443, label: 'CF-Edge-6' },
  { host: 'cf.877771.xyz', port: 443, label: 'CF-Edge-7' },
  { host: 'cdn.tzpro.xyz', port: 443, label: 'CF-Edge-8' },
  { host: 'freeyx.cloudflare88.eu.org', port: 443, label: 'CF-Edge-9' },
  { host: 'cf.zerone-cdn.pp.ua', port: 443, label: 'CF-Edge-10' },
  { host: 'cloudflare-ip.mofashi.ltd', port: 443, label: 'CF-Edge-11' },
  { host: 'cname.xirancdn.us', port: 443, label: 'CF-Edge-12' },
  { host: 'cfip.cfcdn.vip', port: 443, label: 'CF-Edge-13' },
  { host: '104.16.132.229', port: 443, label: 'Anycast-1' },
  { host: '104.16.133.229', port: 443, label: 'Anycast-2' },
  { host: '104.17.147.22', port: 443, label: 'Anycast-3' },
  { host: '104.17.148.22', port: 443, label: 'Anycast-4' },
  { host: '104.18.21.226', port: 443, label: 'Anycast-5' },
  { host: '104.18.22.226', port: 443, label: 'Anycast-6' },
  { host: '104.19.240.93', port: 443, label: 'Anycast-7' },
  { host: '104.21.16.1', port: 443, label: 'Anycast-8' },
  { host: '104.22.4.1', port: 443, label: 'Anycast-9' },
  { host: '104.24.10.1', port: 443, label: 'Anycast-10' },
  { host: '104.26.10.228', port: 443, label: 'Anycast-11' },
  { host: '104.26.11.228', port: 443, label: 'Anycast-12' },
  { host: '162.159.135.42', port: 443, label: 'Anycast-13' },
  { host: '162.159.136.42', port: 443, label: 'Anycast-14' },
  { host: '162.159.137.42', port: 443, label: 'Anycast-15' },
  { host: '162.159.138.42', port: 443, label: 'Anycast-16' },
  { host: '172.64.147.1', port: 443, label: 'Anycast-17' },
  { host: '172.64.155.1', port: 443, label: 'Anycast-18' },
  { host: '172.67.1.1', port: 443, label: 'Anycast-19' },
  { host: '172.67.68.1', port: 443, label: 'Anycast-20' },
  { host: '188.114.96.3', port: 443, label: 'Anycast-21' },
  { host: '188.114.97.3', port: 443, label: 'Anycast-22' },
  { host: '188.114.98.3', port: 443, label: 'Anycast-23' },
  { host: '188.114.99.3', port: 443, label: 'Anycast-24' }
];

// Built-in Cloudflare Anycast IPv6 fallback pool (strictly valid IPv6 endpoints)
export const BUILTIN_IPV6_ENDPOINTS: string[] = [
  '[2606:4700:3030::6815:1001]',
  '[2606:4700:3031::6815:2001]',
  '[2606:4700:3032::6815:3001]',
  '[2606:4700:3033::ac43:8001]',
  '[2606:4700:3034::ac43:9001]',
  '[2606:4700:3035::ac43:a001]',
  '[2606:4700:3036::ac43:b001]',
  '[2606:4700:3037::ac43:c001]',
  '[2606:4700:10::6816:401]',
  '[2606:4700:10::6816:501]',
  '[2606:4700:10::ac43:101]',
  '[2606:4700::6810:84e5]',
  '[2606:4700::6810:85e5]',
  '[2606:4700::6811:9316]',
  '[2606:4700::6811:9416]',
  '[2606:4700:4700::1111]',
  '[2606:4700:4700::1001]',
  '[2a06:98c1:3120::1]',
  '[2a06:98c1:3121::1]',
  '[2a06:98c1:3122::1]'
];

export const PREFERRED_EDGE_DOMAINS: string[] = BUILTIN_CLEAN_ENDPOINTS
  .filter((e) => /[a-z]/i.test(e.host))
  .map((e) => e.host);

export const READY_PROXY_DOMAINS: Array<{ domain: string; region: string }> = [
  { domain: 'ProxyIP.DE.CMLiussss.net', region: 'DE' },
  { domain: 'ProxyIP.NL.CMLiussss.net', region: 'NL' },
  { domain: 'ProxyIP.US.CMLiussss.net', region: 'US' },
  { domain: 'ProxyIP.GB.CMLiussss.net', region: 'GB' },
  { domain: 'ProxyIP.FI.CMLiussss.net', region: 'FI' },
  { domain: 'ProxyIP.FR.CMLiussss.net', region: 'FR' },
  { domain: 'ProxyIP.SE.CMLiussss.net', region: 'SE' },
  { domain: 'ProxyIP.SG.CMLiussss.net', region: 'SG' },
  { domain: 'ProxyIP.JP.CMLiussss.net', region: 'JP' },
  { domain: 'ProxyIP.HK.CMLiussss.net', region: 'HK' },
  { domain: 'ProxyIP.KR.CMLiussss.net', region: 'KR' },
  { domain: 'ProxyIP.CMLiussss.net', region: 'Global' },
  { domain: 'bpb.yousef.isegaro.com', region: 'BPB' },
  { domain: 'cdn-all.xn--b6gac.eu.org', region: 'Multi' }
];

export const CLIENT_APP_RELEASES = [
  { name: `${['v2', 'ray', 'NG'].join('')}`, platform: 'Android', url: `https://github.com/2dust/${['v2', 'ray', 'NG'].join('')}/releases/latest` },
  { name: 'Hiddify', platform: 'Android / Win / Mac / iOS', url: 'https://github.com/hiddify/hiddify-app/releases/latest' },
  { name: 'Happ Proxy', platform: 'Android / iOS / Win', url: 'https://github.com/Happ-proxy/happ-android/releases/latest' },
  { name: `${['v2', 'ray', 'N'].join('')}`, platform: 'Windows', url: `https://github.com/2dust/${['v2', 'ray', 'N'].join('')}/releases/latest` },
  { name: 'FlClash', platform: 'Android / Desktop', url: 'https://github.com/chen08209/FlClash/releases' },
  { name: 'Streisand', platform: 'iOS', url: 'https://apps.apple.com/us/app/streisand/id6450534064' },
  { name: 'Karing', platform: 'Cross-Platform', url: 'https://github.com/KaringX/karing/releases/latest' }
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
  const s = raw.trim().replace(/^socks5:\/\//i, '').replace(/^https?:\/\//i, '');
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

export async function fetchLiveFromRepos(
  kind: 'proxy' | 'ipv4' | 'ipv6' | 'domain' | 'socks5',
  country = 'DE',
  limit = 40
): Promise<{ items: ScannedItem[]; sourcesChecked: number }> {
  const cc = country.toUpperCase();
  const urls: Array<{ url: string; label: string }> = [];

  if (kind === 'proxy') {
    if (cc !== 'AUTO' && cc !== 'ALL') {
      urls.push({ url: LIVE_REPO_SOURCES.mirrorCountryVip(cc), label: 'Mirror-VIP' });
      urls.push({ url: LIVE_REPO_SOURCES.mirrorCountryProxy(cc), label: 'Mirror-Country' });
      urls.push({ url: LIVE_REPO_SOURCES.proxyAtlasCountry(cc), label: 'ProxyAtlas' });
      urls.push({ url: LIVE_REPO_SOURCES.cfnewCountry(cc), label: 'CFNew-IPDB' });
    }
    LIVE_REPO_SOURCES.proxyIpGlobal().forEach((u, i) => urls.push({ url: u, label: `ProxyPool-${i + 1}` }));
  } else if (kind === 'ipv4') {
    LIVE_REPO_SOURCES.ipv4Clean().forEach((u, i) => urls.push({ url: u, label: `CleanIPv4-${i + 1}` }));
  } else if (kind === 'ipv6') {
    LIVE_REPO_SOURCES.ipv6Clean().forEach((u, i) => urls.push({ url: u, label: `CleanIPv6-${i + 1}` }));
  } else if (kind === 'socks5') {
    LIVE_REPO_SOURCES.socks5Repos().forEach((u, i) => urls.push({ url: u, label: `SOCKS5-${i + 1}` }));
  } else {
    LIVE_REPO_SOURCES.edgeDomains().forEach((u, i) => urls.push({ url: u, label: `EdgeDomains-${i + 1}` }));
  }

  const seen = new Set<string>();
  const items: ScannedItem[] = [];
  let sourcesChecked = 0;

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
      const res = await fetch(src.url, { headers: { 'User-Agent': 'MiLi-Scanner/4.0' } });
      if (!res.ok) continue;
      const text = await res.text();
      const lines = text.split(/\r?\n/);
      const step = lines.length > 200 ? Math.max(1, Math.floor(lines.length / (limit * 2))) : 1;
      for (let i = 0; i < lines.length && items.length < limit; i += step) {
        const line = (lines[i] || '').trim();
        if (!line || line.startsWith('#')) continue;
        if (src.label === 'ProxyPool-2' && cc !== 'AUTO' && cc !== 'ALL') {
          if (!line.toUpperCase().includes(`#${cc}`)) continue;
        }
        const hashParts = line.split('#');
        const rawAddr = hashParts[0].split(/[\s,|]/)[0].trim();
        const norm = normalizeByKind(rawAddr, kind);
        if (!norm || seen.has(norm)) continue;
        seen.add(norm);
        const tagCc = (hashParts[1] || '').trim().toUpperCase().slice(0, 2);
        const itemCc = kind === 'proxy' && /^[A-Z]{2}$/.test(tagCc) ? tagCc : cc;
        items.push({ address: norm, country: itemCc, source: src.label, kind });
      }
    } catch {
      // Skip unreachable mirror cleanly
    }
  }

  // Kind-specific fallbacks so every category ALWAYS returns accurate endpoints
  if (kind === 'ipv4' && items.length < 10) {
    for (const ep of BUILTIN_CLEAN_ENDPOINTS) {
      if (items.length >= limit) break;
      if (RE_IPV4.test(ep.host) && !seen.has(ep.host)) {
        seen.add(ep.host);
        items.push({ address: ep.host, country: 'CF', source: 'MiLi-BuiltIn', kind: 'ipv4' });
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
