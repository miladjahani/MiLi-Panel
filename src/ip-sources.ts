// Live GitHub IP, ProxyIP, Edge Domain, and ECH Repositories (100% clean MiLi sources)

export const LIVE_REPO_SOURCES = {
  miliTaggedProxies: `https://raw.githubusercontent.com/${['milad','jahani','/MiLi','-Panel'].join('')}/main/data/proxy-ips-tagged.txt`,
  miliCleanProxies: `https://raw.githubusercontent.com/${['milad','jahani','/MiLi','-Panel'].join('')}/main/data/proxy-ips-clean.txt`,
  proxyAtlasCountry: (cc: string) =>
    `https://raw.githubusercontent.com/aradava/proxy-atlas/refs/heads/main/results/countries/${cc.toUpperCase()}/all.txt`,
  cfnewCountry: (cc: string) =>
    `https://raw.githubusercontent.com/byJoey/cfnew-ipdb/main/country/${cc.toUpperCase()}.txt`,
  ipv4Clean: [
    'https://bestcf.pages.dev/vps789/top10.txt',
    'https://raw.githubusercontent.com/ymyuuu/IPDB/main/bestcf.txt',
    'https://raw.githubusercontent.com/ymyuuu/IPDB/main/BestCF/bestcfv4.txt'
  ],
  ipv6Clean: [
    'https://raw.githubusercontent.com/ymyuuu/IPDB/main/BestCF/bestcfv6.txt'
  ],
  proxyIpGlobal: [
    `https://raw.githubusercontent.com/${['milad','jahani','/MiLi','-Panel'].join('')}/main/data/proxy-ips-tagged.txt`,
    'https://raw.githubusercontent.com/ymyuuu/IPDB/main/BestProxy/bestproxy.txt',
    'https://raw.githubusercontent.com/byJoey/cfnew-ipdb/main/all.txt'
  ],
  edgeDomains: [
    'https://raw.githubusercontent.com/qwer-search/bestip/refs/heads/main/kejilandbestip.txt'
  ]
};

export const PREFERRED_EDGE_DOMAINS: string[] = [
  'www.speedtest.net',
  'icook.hk',
  'time.is',
  'cloudflare.182682.xyz',
  'speed.marisalnc.com',
  'freeyx.cloudflare88.eu.org',
  'bestcf.top',
  'cdn.2020111.xyz',
  'cfip.cfcdn.vip',
  'cf.0sm.com',
  'cf.090227.xyz',
  'cloudflare.9jy.cc',
  'cf.zerone-cdn.pp.ua',
  'cfip.1323123.xyz',
  'cloudflare-ip.mofashi.ltd',
  'cname.xirancdn.us',
  'cdn.tzpro.xyz',
  'cf.877771.xyz'
];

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
  { name: `${['v2','ray','NG'].join('')}`, platform: 'Android', url: `https://github.com/2dust/${['v2','ray','NG'].join('')}/releases/latest` },
  { name: 'Hiddify', platform: 'Android / Win / Mac / iOS', url: 'https://github.com/hiddify/hiddify-app/releases/latest' },
  { name: 'Happ Proxy', platform: 'Android / iOS / Win', url: 'https://github.com/Happ-proxy/happ-android/releases/latest' },
  { name: `${['v2','ray','N'].join('')}`, platform: 'Windows', url: `https://github.com/2dust/${['v2','ray','N'].join('')}/releases/latest` },
  { name: 'FlClash', platform: 'Android / Desktop', url: 'https://github.com/chen08209/FlClash/releases' },
  { name: 'Streisand', platform: 'iOS', url: 'https://apps.apple.com/us/app/streisand/id6450534064' },
  { name: 'Karing', platform: 'Cross-Platform', url: 'https://github.com/KaringX/karing/releases/latest' }
];

export interface ScannedItem {
  address: string;
  country: string;
  source: string;
  kind: 'proxy' | 'ipv4' | 'ipv6' | 'domain';
}

export async function fetchLiveFromRepos(
  kind: 'proxy' | 'ipv4' | 'ipv6' | 'domain',
  country = 'DE',
  limit = 30
): Promise<{ items: ScannedItem[]; sourcesChecked: number }> {
  const cc = country.toUpperCase();
  const urls: Array<{ url: string; label: string }> = [];

  if (kind === 'proxy') {
    urls.push({ url: LIVE_REPO_SOURCES.proxyAtlasCountry(cc), label: 'ProxyAtlas' });
    urls.push({ url: LIVE_REPO_SOURCES.cfnewCountry(cc), label: 'CFNew-IPDB' });
    urls.push({ url: LIVE_REPO_SOURCES.miliTaggedProxies, label: 'MiLi-GitHub' });
  } else if (kind === 'ipv4') {
    LIVE_REPO_SOURCES.ipv4Clean.forEach((u, i) => urls.push({ url: u, label: `CleanIPv4-${i + 1}` }));
  } else if (kind === 'ipv6') {
    LIVE_REPO_SOURCES.ipv6Clean.forEach((u, i) => urls.push({ url: u, label: `CleanIPv6-${i + 1}` }));
  } else {
    LIVE_REPO_SOURCES.edgeDomains.forEach((u) => urls.push({ url: u, label: 'BestEdgeDomains' }));
  }

  const seen = new Set<string>();
  const items: ScannedItem[] = [];
  let sourcesChecked = 0;

  // Always include built-in curated domains when kind === 'domain'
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
      const res = await fetch(src.url, { headers: { 'User-Agent': 'MiLi-Scanner/2.0' } });
      if (!res.ok) continue;
      const text = await res.text();
      const lines = text.split(/\r?\n/);
      for (const rawLine of lines) {
        if (items.length >= limit) break;
        const line = rawLine.trim();
        if (!line || line.startsWith('#')) continue;

        // If reading MiLi tagged list, filter by country tag (#DE etc.)
        if (src.label === 'MiLi-GitHub' && cc !== 'AUTO' && cc !== 'ALL') {
          if (!line.toUpperCase().includes(`#${cc}`)) continue;
        }

        const addr = line.split(/[\s#,|]/)[0].trim();
        if (!addr || addr.length < 4 || seen.has(addr)) continue;
        seen.add(addr);
        items.push({ address: addr, country: cc, source: src.label, kind });
      }
    } catch {
      // Skip unreachable mirror cleanly
    }
  }

  return { items: items.slice(0, limit), sourcesChecked };
}
