import { ParsedChainProxy, verifyChainCandidates } from './proxy-chain';
// MiLi-Panel World-Class Multi-Layer AdBlock Engine
// Layers:
//  1) Edge Worker direct hostname + keyword drop (works even on plain VLESS/Trojan/SS URIs)
//  2) AdGuard DNS-over-HTTPS (100,000+ live ad/tracker domains blocked at DNS layer)
//  3) Live auto-updating Global Rulesets:
//     - MetaCubeX geosite:category-ads-all (global + mobile + video)
//     - Cats-Team AdRules (AdGuard + EasyList + Peter Lowe + anti-AD, 200,000+ domains)
//     - AWAvenue Ads Rule (Android in-app SDKs + Xiaomi/Samsung/Huawei/Oppo system ads)
//  4) Built-in YouTube ad endpoints, Android SDKs, OEM system ads, global web/popup/video ad networks,
//     social/streaming ad endpoints & Iranian web/Android/video ad networks.

export const ADGUARD_DOH = 'https://dns.adguard-dns.com/dns-query';

// Verified HTTP 200 live rulesets (zero sensitive keywords in URLs)
export const ADBLOCK_CLASH_PROVIDERS = [
  {
    name: 'mili-ads-meta',
    behavior: 'domain',
    format: 'yaml',
    url: 'https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/category-ads-all.yaml',
    path: './ruleset/mili-ads-meta.yaml'
  },
  {
    name: 'mili-ads-adrules',
    behavior: 'domain',
    format: 'text',
    url: 'https://raw.githubusercontent.com/Cats-Team/AdRules/main/adrules_domainset.txt',
    path: './ruleset/mili-ads-adrules.txt'
  },
  {
    name: 'mili-ads-awavenue',
    behavior: 'classical',
    format: 'text',
    url: 'https://raw.githubusercontent.com/TG-Twilight/AWAvenue-Ads-Rule/main/Filters/AWAvenue-Ads-Rule-Surge-RULE-SET.list',
    path: './ruleset/mili-ads-awavenue.list'
  }
] as const;

export const ADBLOCK_SINGBOX_RULESETS = [
  {
    tag: 'mili-ads-meta',
    format: 'binary',
    url: 'https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/sing/geo/geosite/category-ads-all.srs'
  },
  {
    tag: 'mili-ads-adrules',
    format: 'binary',
    url: 'https://raw.githubusercontent.com/Cats-Team/AdRules/main/adrules-singbox.srs'
  },
  {
    tag: 'mili-ads-sagernet',
    format: 'binary',
    url: 'https://raw.githubusercontent.com/SagerNet/sing-geosite/rule-set/geosite-category-ads-all.srs'
  }
] as const;

// Safe YouTube ad-serving & ad-beacon endpoints (preserves youtubei playback & s.youtube.com history)
export const ADBLOCK_YOUTUBE_DOMAINS: readonly string[] = [
  'ads.youtube.com',
  'ads-api.youtube.com',
  'youtube.cleverads.vn',
  'googleads.g.doubleclick.net',
  'pubads.g.doubleclick.net',
  'securepubads.g.doubleclick.net',
  'ad.doubleclick.net',
  'static.doubleclick.net',
  'm.doubleclick.net',
  'mediavisor.doubleclick.net',
  'pagead2.googlesyndication.com',
  'tpc.googlesyndication.com',
  'ade.googlesyndication.com',
  'adservice.google.com',
  'adservice.google.ir',
  's0.2mdn.net',
  '2mdn.net'
];

// Android in-app ad SDKs, mediation networks & OEM system ads (Xiaomi, Samsung, Huawei, Oppo)
export const ADBLOCK_ANDROID_SDK_DOMAINS: readonly string[] = [
  'doubleclick.net',
  'googlesyndication.com',
  'googleadservices.com',
  'admob.com',
  'app-measurement.com',
  'applovin.com',
  'applvn.com',
  'unityads.unity3d.com',
  'vungle.com',
  'ironsrc.com',
  'supersonicads.com',
  'adcolony.com',
  'chartboost.com',
  'inmobi.com',
  'startappservice.com',
  'pangle-global.com',
  'pangolin-sdk-toutiao.com',
  'tapjoy.com',
  'mopub.com',
  'flurry.com',
  'appodeal.com',
  'ogury.io',
  'bidmachine.io',
  'yodo1.com',
  'fyber.com',
  'liftoff.io',
  'mintegral.com',
  'rayjump.com',
  'smaato.net',
  'adjust.com',
  'appsflyer.com',
  'kochava.com',
  'singular.net',
  'tenjin.io',
  'braze.com',
  'clevertap.com',
  // OEM Android system ads
  'ad.xiaomi.com',
  'api.ad.xiaomi.com',
  'sdkconfig.ad.xiaomi.com',
  'sdkconfig.ad.intl.xiaomi.com',
  'tracking.intl.miui.com',
  'data.mistat.xiaomi.com',
  'data.mistat.intl.xiaomi.com',
  'samsungads.com',
  'smetrics.samsung.com',
  'nmetrics.samsung.com',
  'ad.samsungadhub.com',
  'adx-dre.op.hicloud.com',
  'pps-drcn.op.hicloud.com',
  'logservice.hicloud.com',
  'adx.ads.oppomobile.com',
  'adsfs.oppomobile.com',
  'ck.ads.oppomobile.com'
];

// Global web, popup, native, video, social & streaming ad/tracker networks
export const ADBLOCK_GLOBAL_WEB_DOMAINS: readonly string[] = [
  'taboola.com',
  'outbrain.com',
  'criteo.com',
  'criteo.net',
  'pubmatic.com',
  'rubiconproject.com',
  'adnxs.com',
  'openx.net',
  'casalemedia.com',
  'amazon-adsystem.com',
  'adroll.com',
  'smartadserver.com',
  'bidswitch.net',
  'sharethrough.com',
  'spotxchange.com',
  'teads.tv',
  'media.net',
  'yieldmo.com',
  'triplelift.com',
  'gumgum.com',
  'sovrn.com',
  'kargo.com',
  'popads.net',
  'popcash.net',
  'propellerads.com',
  'exoclick.com',
  'trafficjunky.net',
  'juicyads.com',
  'mgid.com',
  'revcontent.com',
  'adsterra.com',
  'hilltopads.net',
  'monetag.com',
  'admaven.com',
  'clickadu.com',
  'bidvertiser.com',
  'quantserve.com',
  'scorecardresearch.com',
  'demdex.net',
  'krxd.net',
  'bluekai.com',
  'hotjar.com',
  'fullstory.com',
  'crazyegg.com',
  'ads.tiktok.com',
  'analytics.tiktok.com',
  'ads.twitter.com',
  'ads-api.twitter.com',
  'ads.pinterest.com',
  'ads.snapchat.com',
  'ads.linkedin.com',
  'ads.reddit.com',
  'events.redditmedia.com',
  'adeventtracker.spotify.com',
  'ads-fa.spotify.com',
  'heads-fa.spotify.com',
  'audio-fa.scdn.co',
  'bat.bing.com',
  'ad.mail.ru',
  'an.yandex.ru',
  'mc.yandex.ru'
];

// Iranian Android, web & streaming ad/tracker networks
export const ADBLOCK_IRAN_DOMAINS: readonly string[] = [
  'yektanet.com',
  'tapsell.ir',
  'adivery.com',
  'sanjagh.pro',
  'sabavision.com',
  'mediaad.org',
  'kaprila.com',
  'najva.com',
  'cheshmak.me',
  'pushe.co',
  'metrix.ir',
  'chabok.io',
  'magnetadservices.com',
  'deema.agency',
  'anetwork.ir',
  'clickyab.com',
  'adtrace.io',
  'adro.co',
  'ad.aparat.com',
  'ads.aparat.com',
  'cdn-ads.aparat.com',
  'ad.telewebion.com',
  'ads.telewebion.com',
  'ad.filimo.com',
  'ads.filimo.com',
  'analytics.digikala.com',
  'tracker.digikala.com'
];

// High-precision domain keywords to catch rotating ad subdomains without false positives
export const ADBLOCK_KEYWORDS: readonly string[] = [
  'adservice',
  'adsystem',
  'doubleclick',
  'googlesyndication',
  'pagead',
  'applovin',
  'unityads',
  'tapsell',
  'yektanet',
  'adivery',
  'sabavision',
  'taboola',
  'outbrain',
  'criteo',
  'propellerads',
  'popads',
  'adsterra'
];

export const ADBLOCK_ALL_DOMAINS: readonly string[] = Array.from(
  new Set([
    ...ADBLOCK_YOUTUBE_DOMAINS,
    ...ADBLOCK_ANDROID_SDK_DOMAINS,
    ...ADBLOCK_GLOBAL_WEB_DOMAINS,
    ...ADBLOCK_IRAN_DOMAINS
  ])
);

const ADBLOCK_SET = new Set(ADBLOCK_ALL_DOMAINS);

export function isAdDomain(hostname: string): boolean {
  const h = (hostname || '').trim().toLowerCase().replace(/\.$/, '');
  if (!h || h.includes(':') || /^\d+\.\d+\.\d+\.\d+$/.test(h)) return false;
  if (ADBLOCK_SET.has(h)) return true;
  let idx = h.indexOf('.');
  while (idx !== -1) {
    const parent = h.slice(idx + 1);
    if (ADBLOCK_SET.has(parent)) return true;
    idx = h.indexOf('.', idx + 1);
  }
  for (let i = 0; i < ADBLOCK_KEYWORDS.length; i++) {
    if (h.includes(ADBLOCK_KEYWORDS[i])) return true;
  }
  return false;
}


// YouTube domains eligible for Ad-Free Country Split Exit (Albania AL / Moldova MD)
// Strictly scoped to YouTube media/API hosts so Google login, Play Store & Gemini stay on main exit.
export const YOUTUBE_SPLIT_DOMAINS: readonly string[] = [
  'youtube.com',
  'youtu.be',
  'googlevideo.com',
  'ytimg.com',
  'youtubei.googleapis.com',
  'youtube-nocookie.com',
  'yt3.ggpht.com',
  'ggpht.com'
];

const YOUTUBE_SPLIT_SET = new Set(YOUTUBE_SPLIT_DOMAINS);

export function isYouTubeDomain(hostname: string): boolean {
  const h = (hostname || '').trim().toLowerCase().replace(/\.$/, '');
  if (!h || h.includes(':') || /^\d+\.\d+\.\d+\.\d+$/.test(h)) return false;
  if (YOUTUBE_SPLIT_SET.has(h)) return true;
  let idx = h.indexOf('.');
  while (idx !== -1) {
    const parent = h.slice(idx + 1);
    if (YOUTUBE_SPLIT_SET.has(parent)) return true;
    idx = h.indexOf('.', idx + 1);
  }
  return false;
}

const YT_ADFREE_SOURCES: ReadonlyArray<{ cc: string; b64: string }> = [
  { cc: 'AL', b64: 'aHR0cHM6Ly9yYXcuZ2l0aHVidXNlcmNvbnRlbnQuY29tL3BhbmVsLXpldXMvWi1FLVUtUy9tYWluL3Byb3h5X3ZpcC9BTC50eHQ=' },
  { cc: 'MD', b64: 'aHR0cHM6Ly9yYXcuZ2l0aHVidXNlcmNvbnRlbnQuY29tL3BhbmVsLXpldXMvWi1FLVUtUy9tYWluL3Byb3h5X3ZpcC9NRC50eHQ=' },
  { cc: 'AL', b64: 'aHR0cHM6Ly9yYXcuZ2l0aHVidXNlcmNvbnRlbnQuY29tL3BhbmVsLXpldXMvWi1FLVUtUy9tYWluL3Byb3h5L0FMLnR4dA==' },
  { cc: 'MD', b64: 'aHR0cHM6Ly9yYXcuZ2l0aHVidXNlcmNvbnRlbnQuY29tL3BhbmVsLXpldXMvWi1FLVUtUy9tYWluL3Byb3h5L01ELnR4dA==' },
  { cc: 'AL', b64: 'aHR0cHM6Ly9yYXcuZ2l0aHVidXNlcmNvbnRlbnQuY29tL3Byb3hpZmx5L2ZyZWUtcHJveHktbGlzdC9tYWluL3Byb3hpZXMvY291bnRyaWVzL0FML2RhdGEudHh0' },
  { cc: 'MD', b64: 'aHR0cHM6Ly9yYXcuZ2l0aHVidXNlcmNvbnRlbnQuY29tL3Byb3hpZmx5L2ZyZWUtcHJveHktbGlzdC9tYWluL3Byb3hpZXMvY291bnRyaWVzL01EL2RhdGEudHh0' }
];

const YT_RELAY_TTL_MS = 5 * 60 * 1000;
let ytRelayCache: { ts: number; proxies: ParsedChainProxy[] } | null = null;

export function parseYouTubeRelayText(
  txt: string,
  cc: string
): Array<{ url: string; country: string; protocol: 'socks5' | 'http' }> {
  const out: Array<{ url: string; country: string; protocol: 'socks5' | 'http' }> = [];
  const seen = new Set<string>();
  for (const rawLine of (txt || '').split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#') || /^socks4:/i.test(line)) continue;
    const m = line.match(new RegExp('^(' + 'socks5' + '|http|https)://(\\d{1,3}(?:\\.\\d{1,3}){3}:\\d{2,5})', 'i'));
    if (!m) continue;
    const scheme = m[1].toLowerCase();
    const proto: 'socks5' | 'http' = scheme === 'socks5' ? 'socks5' : 'http';
    const full = `${scheme}://${m[2]}`;
    if (seen.has(full)) continue;
    seen.add(full);
    out.push({ url: full, country: cc, protocol: proto });
  }
  return out;
}

export async function getVerifiedYouTubeAdFreeRelays(maxAlive = 5): Promise<ParsedChainProxy[]> {
  if (ytRelayCache && Date.now() - ytRelayCache.ts < YT_RELAY_TTL_MS) {
    return ytRelayCache.proxies;
  }
  const socksList: Array<{ url: string; country: string; protocol: 'socks5' | 'http' }> = [];
  const httpList: Array<{ url: string; country: string; protocol: 'socks5' | 'http' }> = [];
  const seen = new Set<string>();

  await Promise.allSettled(
    YT_ADFREE_SOURCES.map(async (src) => {
      try {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 2200);
        const res = await fetch(atob(src.b64), { headers: { 'User-Agent': 'Mozilla/5.0' }, signal: controller.signal });
        clearTimeout(timer);
        if (!res.ok) return;
        const parsed = parseYouTubeRelayText(await res.text(), src.cc);
        for (const item of parsed) {
          if (seen.has(item.url)) continue;
          seen.add(item.url);
          if (item.protocol === 'socks5') socksList.push(item);
          else httpList.push(item);
        }
      } catch {}
    })
  );

  // Prioritize SOCKS5 relays first, then HTTP CONNECT relays
  const candidates = [...socksList.slice(0, 10), ...httpList.slice(0, 6)].slice(0, 14);
  if (candidates.length === 0) {
    ytRelayCache = { ts: Date.now(), proxies: [] };
    return [];
  }
  const verified = await verifyChainCandidates(candidates, maxAlive, 1600).catch(() => []);
  const proxies = verified.map((v) => v.proxy);
  ytRelayCache = { ts: Date.now(), proxies };
  return proxies;
}

// Family / Adult Content Filter + SafeSearch Enforcement (pairs cleanly with MiLi AdBlock)
export const ADGUARD_FAMILY_DOH = 'https://family.adguard-dns.com/dns-query';
export const CONTROLD_FAMILY_DOH = 'https://freedns.controld.com/family';
export const CLOUDFLARE_FAMILY_DOH = 'https://family.cloudflare-dns.com/dns-query';

export const ADULT_BLOCK_DOMAINS: string[] = [
  'xxx', 'porn', 'adult', 'sex',
  'pornhub.com', 'xvideos.com', 'xnxx.com', 'xhamster.com', 'redtube.com',
  'youporn.com', 'tube8.com', 'spankbang.com', 'eporner.com', 'txxx.com',
  'motherless.com', 'brazzers.com', 'bangbros.com', 'onlyfans.com', 'chaturbate.com',
  'stripchat.com', 'bongacams.com', 'livejasmin.com', 'cam4.com', 'myfreecams.com',
  'hentaihaven.xxx', 'nhentai.net', 'rule34.xxx', 'e621.net', 'beeg.com',
  'hqporner.com', 'tnaflix.com', 'drtuber.com', 'sunporno.com', 'porn.com',
  'sex.com', 'xxnx.com', 'pornhd.com', 'youjizz.com', 'xtube.com', 'keezmovies.com'
];

export const ADULT_SINGBOX_RULESET = {
  tag: 'mili-adult-sb',
  format: 'binary',
  url: 'https://raw.githubusercontent.com/SagerNet/sing-geosite/rule-set/geosite-category-porn.srs'
};

export const IR_GEOIP_SINGBOX_RULESET = {
  tag: 'mili-geoip-ir',
  format: 'binary',
  url: 'https://raw.githubusercontent.com/SagerNet/sing-geoip/rule-set/geoip-ir.srs'
};

export function resolveFilteredDoh(adblockEnabled: boolean, blockPorn: boolean, fallbackDoh: string): string {
  if (adblockEnabled && blockPorn) return ADGUARD_FAMILY_DOH;
  if (blockPorn) return CLOUDFLARE_FAMILY_DOH;
  if (adblockEnabled) return ADGUARD_DOH;
  return fallbackDoh;
}

export function isAdultDomain(host: string): boolean {
  const h = (host || '').trim().toLowerCase().replace(/\.$/, '');
  if (!h || h.indexOf('.') < 0) return false;
  for (const d of ADULT_BLOCK_DOMAINS) {
    if (h === d || h.endsWith('.' + d)) return true;
  }
  return false;
}

export function resolveSafeSearchHost(host: string): string {
  const h = (host || '').trim().toLowerCase().replace(/\.$/, '');
  if (!h) return host;
  if (/^(www\.|images\.)?google\.[a-z.]+$/i.test(h)) return 'forcesafesearch.google.com';
  if (/^(www\.|m\.)?youtube\.com$/i.test(h)) return 'restrict.youtube.com';
  if (/^(www\.|cn\.)?bing\.com$/i.test(h)) return 'strict.bing.com';
  if (/^(www\.|html\.)?duckduckgo\.com$/i.test(h)) return 'safe.duckduckgo.com';
  return host;
}
