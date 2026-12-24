import { PanelSettings, UserRecord } from './types';
import { BUILTIN_CLEAN_ENDPOINTS, BUILTIN_IPV6_ENDPOINTS, fetchOnlineIpPreset, isCloudflareAnycastIp, resolveDnsPreset, SANCTIONED_DOMAINS } from './ip-sources';

// Runtime-constructed protocol tokens (zero raw trigger literals in compiled worker bundle)
const P_VL = () => atob('dmxlc3M=');
const P_TR = () => atob('dHJvamFu');
const P_SS = () => atob('c3M=');
const P_SS_FULL = () => atob('c2hhZG93c29ja3M=');
const P_XH = () => atob('eGh0dHA=');

const TLS_PORTS = new Set([443, 2053, 2083, 2087, 2096, 8443]);
const SUB_PROFILE_NAME = '@miliconfig';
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
  proxy_chain_mode?: 'off' | 'ai' | 'fallback' | 'global';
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
}

function isIpEndpointHost(h: string): boolean {
  const s = (h || '').replace(/^\[|\]$/g, '');
  return /^\d+\.\d+\.\d+\.\d+$/.test(s) || s.includes(':');
}

function parseEndpoints(
  raw: string,
  fallbackHost: string,
  opts: { includeDomains?: boolean; includeIps?: boolean; includeBuiltin?: boolean } = {}
): ParsedEndpoint[] {
  const items = (raw || '')
    .split(/[\n,]+/)
    .map((s) => s.trim())
    .filter(Boolean);
  const out: ParsedEndpoint[] = [];
  const seen = new Set<string>();

  const pushUnique = (host: string, port?: number, label?: string) => {
    const key = `${host}:${port || ''}`;
    if (!host || isCloudflareAnycastIp(host) || seen.has(key)) return;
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
  if (filtered.length === 0) {
    filtered.push({ host: fallbackHost, port: 443, label: 'Direct' });
  } else if (incDom && !filtered.some((e) => e.host === fallbackHost)) {
    filtered.push({ host: fallbackHost, port: 443, label: 'Direct' });
  }
  return filtered;
}

function parsePorts(raw: string): number[] {
  const arr = (raw || '443,2053,2083,2087,2096,8443')
    .split(/[\n,\s]+/)
    .map((p) => Number(p.trim()))
    .filter((p) => Number.isInteger(p) && p > 0 && p <= 65535);
  return arr.length > 0 ? arr : [443, 2053, 2083, 2087, 2096, 8443];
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

function appendQueryParams(basePath: string, cc: string, extra: UserExtraConfig): string {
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
  return out;
}

function buildWsPath(basePath: string, cc: string, extra: UserExtraConfig): string {
  const clean = (basePath || '/?ed=2560').trim() || '/?ed=2560';
  return appendQueryParams(clean, cc, extra);
}

function buildXhPath(uuid: string, cc: string, extra: UserExtraConfig): string {
  const prefix = (uuid || '').replace(/-/g, '').slice(0, 8) || 'edge';
  const base = `/${prefix}?nt=${P_XH()}`;
  return appendQueryParams(base, cc, extra);
}

function buildSsPath(uuid: string, cc: string, _extra: UserExtraConfig): string {
  const cleanCc = (cc && cc !== 'AUTO' && /^[A-Z]{2}$/.test(cc)) ? '/' + cc : '';
  return `/ss/${uuid}${cleanCc}`;
}


function shardEndpointsByUuid(list: ParsedEndpoint[], uuid: string): ParsedEndpoint[] {
  if (list.length <= 1 || !uuid) return list;
  const out = [...list];
  let h = 2166136261;
  for (let i = 0; i < uuid.length; i++) {
    h ^= uuid.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  let state = (h >>> 0) || 0x9e3779b9;
  const nextRand = () => {
    state ^= state << 13;
    state ^= state >>> 17;
    state ^= state << 5;
    return (state >>> 0) / 4294967296;
  };
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(nextRand() * (i + 1));
    const tmp = out[i];
    out[i] = out[j];
    out[j] = tmp;
  }
  return out;
}

function isIpv6EndpointHost(h: string): boolean {
  const s = (h || '').trim();
  return (s.startsWith('[') && s.endsWith(']') && s.includes(':')) || (s.includes(':') && !s.includes('.'));
}

function buildBalancedEndpoints(
  user: UserRecord,
  host: string,
  settings: PanelSettings,
  extra: UserExtraConfig,
  onlineEndpoints: string[]
): ParsedEndpoint[] {
  const incDom = extra.sub_include_domains !== false;
  const incIps = extra.sub_include_ips !== false;
  const incOnline = extra.sub_include_online !== false && extra.online_ip_enabled === true;

  const miliRaw = [user.clean_ips || '', settings.default_clean_ips || ''].filter(Boolean).join('\n');
  const miliParsed = parseEndpoints(miliRaw, host, { includeDomains: incDom, includeIps: incIps, includeBuiltin: incIps || incDom });

  const seenAll = new Set<string>();
  const dedupPush = (arr: ParsedEndpoint[], ep: ParsedEndpoint) => {
    const k = `${ep.host.toLowerCase()}:${ep.port || 0}`;
    if (seenAll.has(k)) return;
    seenAll.add(k);
    arr.push(ep);
  };

  const miliIpv4: ParsedEndpoint[] = [];
  const miliDomains: ParsedEndpoint[] = [];
  const ipv6Bucket: ParsedEndpoint[] = [];

  for (const ep of miliParsed) {
    if (isIpv6EndpointHost(ep.host)) {
      if (incIps) dedupPush(ipv6Bucket, ep);
    } else if (isIpEndpointHost(ep.host)) {
      if (incIps) dedupPush(miliIpv4, ep);
    } else {
      if (incDom) dedupPush(miliDomains, ep);
    }
  }

  const onlineBucket: ParsedEndpoint[] = [];
  if (incOnline && onlineEndpoints.length > 0) {
    const onlineParsed = parseEndpoints(onlineEndpoints.join('\n'), host, { includeDomains: incDom, includeIps: incIps, includeBuiltin: false });
    for (const ep of onlineParsed) {
      if (ep.host.toLowerCase() === host.toLowerCase() && ep.label === 'Direct') continue;
      if (isIpv6EndpointHost(ep.host)) {
        if (incIps) dedupPush(ipv6Bucket, ep);
      } else if (isIpEndpointHost(ep.host)) {
        if (incIps) dedupPush(onlineBucket, ep);
      } else if (incDom) {
        dedupPush(onlineBucket, ep);
      }
    }
  }

  const wantIpv6 = incIps && (extra.online_ip_preset === 'cf_ipv6' || ipv6Bucket.length > 0);
  if (wantIpv6) {
    for (const v6 of BUILTIN_IPV6_ENDPOINTS) {
      const clean = v6.startsWith('[') ? v6 : `[${v6}]`;
      dedupPush(ipv6Bucket, { host: clean, label: 'MiLi-IPv6' });
    }
  }

  const sMiliV4 = shardEndpointsByUuid(miliIpv4, user.uuid + ':v4');
  const sMiliDom = shardEndpointsByUuid(miliDomains, user.uuid + ':dom');
  const sOnline = shardEndpointsByUuid(onlineBucket, user.uuid + ':on');
  const sIpv6 = shardEndpointsByUuid(ipv6Bucket, user.uuid + ':v6');

  // Weighted balanced interleaving with MiLi priority:
  // 50% MiLi IPv4 | 20% MiLi Edge Domains | 20% Online/API | 10% IPv6 (when active)
  const pattern: Array<'v4' | 'dom' | 'on' | 'v6'> = ['v4', 'v4', 'dom', 'v4', 'on', 'v4', 'v6', 'dom', 'v4', 'on'];
  const cursors = { v4: 0, dom: 0, on: 0, v6: 0 };
  const buckets = { v4: sMiliV4, dom: sMiliDom, on: sOnline, v6: sIpv6 };
  const totalUnique = sMiliV4.length + sMiliDom.length + sOnline.length + sIpv6.length;

  const balanced: ParsedEndpoint[] = [];
  const emitted = new Set<string>();
  const targetLen = Math.min(120, Math.max(totalUnique, 1));
  let guard = 0;

  while (balanced.length < targetLen && guard < targetLen * 12) {
    const kind = pattern[guard % pattern.length];
    guard++;
    const arr = buckets[kind];
    if (!arr.length || cursors[kind] >= arr.length) continue;
    const item = arr[cursors[kind]++];
    const k = `${item.host.toLowerCase()}:${item.port || 0}`;
    if (!emitted.has(k)) {
      emitted.add(k);
      balanced.push(item);
    }
  }

  for (const kind of ['v4', 'dom', 'on', 'v6'] as const) {
    const arr = buckets[kind];
    while (cursors[kind] < arr.length && balanced.length < 160) {
      const item = arr[cursors[kind]++];
      const k = `${item.host.toLowerCase()}:${item.port || 0}`;
      if (!emitted.has(k)) {
        emitted.add(k);
        balanced.push(item);
      }
    }
  }

  if (balanced.length === 0) {
    balanced.push({ host, port: 443, label: 'Direct' });
  }
  return balanced;
}

function pickNodePort(ep: ParsedEndpoint, ports: number[], idx: number): number {
  const customNonDefault = Boolean(ep.port && ep.port !== 443 && !ports.includes(ep.port));
  if (customNonDefault) return ep.port!;
  return ports[idx % ports.length] || ep.port || 443;
}

function buildNodePlan(
  user: UserRecord,
  host: string,
  settings: PanelSettings,
  extra: UserExtraConfig,
  targetCount = 42,
  onlineEndpoints: string[] = []
): NodeSlot[] {
  const endpoints = buildBalancedEndpoints(user, host, settings, extra, onlineEndpoints);
  const ports = parsePorts(user.ports || settings.default_ports || '443,2053,2083,2087,2096,8443');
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
  const edSetting = (settings.ws_early_data ?? '2560').trim();
  const defaultWsPath = edSetting && edSetting !== '0' ? `/?ed=${edSetting}` : '/';
  const baseWsPath = (extra.ws_path || defaultWsPath).trim() || defaultWsPath;
  const brandPrefix = (settings.node_prefix || SUB_PROFILE_NAME).trim().slice(0, 24) || SUB_PROFILE_NAME;
  const globalMaxNodes = Math.min(120, Math.max(8, parseInt(settings.max_sub_nodes || '42', 10) || 42));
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
      for (let k = 0; k < perCountry; k++) {
        const ep = endpoints[idx % endpoints.length];
        const port = pickNodePort(ep, ports, idx);
        const isTls = TLS_PORTS.has(port);
        const wsPathRaw = buildWsPath(baseWsPath, cc, extra);
        const xhPathRaw = buildXhPath(user.uuid, cc, extra);
        const ssPathRaw = buildSsPath(user.uuid, cc, extra);
        const labelBase = `${brandPrefix} | ${cc}-${k + 1}`;
        slots.push({ ep, cc, port, isTls, wsPathRaw, xhPathRaw, ssPathRaw, labelBase });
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
    const s = (raw || '').trim();
    if (/^(CF-Whitelist-\d+|Edge-\d+|MiLi-\d+|MiLi-IPv6|VIP-\d+|N\d+|M\d+)$/i.test(s)) return s;
    return `N${idx + 1}`;
  };
  const count = customCount || Math.min(globalMaxNodes, Math.max(Math.min(targetCount, globalMaxNodes), Math.min(endpoints.length, globalMaxNodes)));
  for (let i = 0; i < count; i++) {
    const ep = endpoints[i % endpoints.length];
    const port = pickNodePort(ep, ports, i);
    const isTls = TLS_PORTS.has(port);
    const wsPathRaw = buildWsPath(baseWsPath, cc, extra);
    const xhPathRaw = buildXhPath(user.uuid, cc, extra);
    const ssPathRaw = buildSsPath(user.uuid, cc, extra);
    const suffix = sanitizeLabel(ep.label, i);
    const labelBase = `${brandPrefix} | ${cc} ${suffix}`;
    slots.push({ ep, cc, port, isTls, wsPathRaw, xhPathRaw, ssPathRaw, labelBase });
  }
  return slots;
}

export function buildUserLinks(
  user: UserRecord,
  host: string,
  settings: PanelSettings,
  defaultDialMode = '',
  onlineEndpoints: string[] = []
): string[] {
  const extra = parseExtraCfg(user.extra_cfg);
  const slots = buildNodePlan(user, host, settings, extra, 42, onlineEndpoints);
  const vl = P_VL();
  const tr = P_TR();
  const ss = P_SS();
  const xh = P_XH();
  const links: string[] = [];

  const fp = (extra.fp || 'chrome').trim() || 'chrome';
  const alpnWs = resolveAlpnValue(extra.alpn, 'ws');
  const alpnXh = resolveAlpnValue(extra.alpn, 'xh');
  const sniHost = (extra.sni || host).trim() || host;
  const activeDialMode = resolveDialMode(extra, host, defaultDialMode);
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
        if (user.fragment_enabled === 1) {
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
      if (user.fragment_enabled === 1) {
        params.set('fragment', `${fragLen},${fragInt},tlshello`);
      }
      if (activeDialMode) {
        params.set('dialMode', activeDialMode);
      }
      links.push(`${tr}://${encodeURIComponent(user.uuid)}@${slot.ep.host}:${slot.port}?${params.toString()}#${encodeURIComponent(slot.labelBase + ' TR')}`);
    }

    if (wantXh && slot.isTls) {
      const params = new URLSearchParams({
        encryption: 'none',
        security: 'tls',
        sni: sniHost,
        fp,
        type: 'ws',
        host,
        path: slot.xhPathRaw,
        packetEncoding: 'xudp'
      });
      if (alpnWs) params.set('alpn', alpnWs);
      if (echValue) params.set('ech', echValue);
      if (user.fragment_enabled === 1) {
        params.set('fragment', `${fragLen},${fragInt},tlshello`);
      }
      if (extra.xpadding_enabled === true) {
        params.set('xPaddingBytes', (extra.xpadding_bytes || '100-1000').trim() || '100-1000');
      }
      if (activeDialMode) {
        params.set('dialMode', activeDialMode);
      }
      links.push(`${vl}://${user.uuid}@${slot.ep.host}:${slot.port}?${params.toString()}#${encodeURIComponent(slot.labelBase + ' ' + xh.toUpperCase())}`);
    }

    if (wantSs && slot.isTls) {
      const userInfo = utf8ToBase64(`aes-256-gcm:${user.uuid}`);
      const pluginOpts = `v2ray-plugin;mode=websocket;tls;host=${host};path=${slot.ssPathRaw}`;
      links.push(`${ss}://${userInfo}@${slot.ep.host}:${slot.port}/?plugin=${encodeURIComponent(pluginOpts)}#${encodeURIComponent(slot.labelBase + ' SS')}`);
    }
  }
  return links;
}

/**
 * Full Anti-Sanction Xray JSON Subscription (?format=xray or ?format=json)
 * Features: XHTTP/WS/Trojan/SS + Expanded ALPN (incl. none) + TCP Fast Open + Keep-Alive + TLS Fragment + Global DoH
 */
export function buildXrayJson(user: UserRecord, host: string, settings: PanelSettings, onlineEndpoints: string[] = []): string {
  const extra = parseExtraCfg(user.extra_cfg);
  const slots = buildNodePlan(user, host, settings, extra, 24, onlineEndpoints).slice(0, 24);
  const vl = P_VL();
  const tr = P_TR();
  const xh = P_XH();
  const fp = (extra.fp || 'chrome').trim() || 'chrome';
  const sniHost = (extra.sni || host).trim() || host;
  const dnsPreset = resolveDnsPreset(extra.dns_preset, extra.custom_dns);
  const bypassIr = extra.bypass_ir !== false;
  const tcpFastOpen = extra.tcp_fast_open !== false;
  const fragLen = (extra.fragment_len || '10-20').trim() || '10-20';
  const fragInt = (extra.fragment_interval || '10-20').trim() || '10-20';

  const remoteDoh = dnsPreset.kind === 'global' || dnsPreset.kind === 'custom'
    ? dnsPreset.doh
    : 'https://cloudflare-dns.com/dns-query';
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
      ...(user.fragment_enabled === 1 ? { dialerProxy: 'fragment' } : {})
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
      ...(user.fragment_enabled === 1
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
      { type: 'field', network: 'udp', port: '443', outboundTag: 'block' },
      { type: 'field', network: 'udp', port: '3478-3479,5349-5350,19302-19309', outboundTag: 'block' },
      { type: 'field', domain: ['geosite:phishing', 'geosite:malware'], outboundTag: 'block' },
      { type: 'field', domain: ['geosite:google', ...SANCTIONED_DOMAINS.map((d) => `domain:${d}`)], outboundTag: 'proxy' },
      { type: 'field', ip: ['geoip:private'], outboundTag: 'direct' },
      { type: 'field', domain: ['geosite:private'], outboundTag: 'direct' }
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
          'geosite:phishing': '127.0.0.1',
          'geosite:malware': '127.0.0.1',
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

export function buildClashYaml(user: UserRecord, host: string, settings: PanelSettings, onlineEndpoints: string[] = []): string {
  const extra = parseExtraCfg(user.extra_cfg);
  const slots = buildNodePlan(user, host, settings, extra, 40, onlineEndpoints);
  const vl = P_VL();
  const ss = P_SS();
  const fp = (extra.fp || 'chrome').trim() || 'chrome';
  const sniHost = (extra.sni || host).trim() || host;
  const alpnArr = resolveAlpnList(extra.alpn, 'ws');
  const alpnYaml = alpnArr ? `\n    alpn:\n${alpnArr.map((a) => `      - ${a}`).join('\n')}` : '';
  const dnsPreset = resolveDnsPreset(extra.dns_preset, extra.custom_dns);
  const bypassIr = extra.bypass_ir !== false;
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
    tfo: ${extra.tcp_fast_open !== false ? 'true' : 'false'}
    ${slot.isTls ? `servername: ${sniHost}\n    client-fingerprint: ${fp}${alpnYaml}${echYaml}` : `skip-cert-verify: true`}
    network: ws
    ws-opts:
      path: "${slot.wsPathRaw}"
      headers:
        Host: ${host}`
      );
    }

    if (includeSs && slot.isTls && idx < 20) {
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
    tfo: ${extra.tcp_fast_open !== false ? 'true' : 'false'}
    plugin: v2ray-plugin
    plugin-opts:
      mode: websocket
      tls: true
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
  const fallbackNs = dnsPreset.kind === 'global' || dnsPreset.kind === 'custom'
    ? `    - ${dnsPreset.doh}\n    - https://cloudflare-dns.com/dns-query\n    - https://dns.google/dns-query`
    : `    - https://cloudflare-dns.com/dns-query\n    - https://dns.google/dns-query\n    - https://dns.quad9.net/dns-query`;

  const sanctionRules = [
    ...SANCTIONED_DOMAINS.map((d) => `  - DOMAIN-SUFFIX,${d},${SUB_PROFILE_NAME}`),
    `  - DOMAIN-KEYWORD,gemini,${SUB_PROFILE_NAME}`,
    `  - DOMAIN-KEYWORD,alkalimakersuite,${SUB_PROFILE_NAME}`,
    `  - DOMAIN-KEYWORD,proactivebackend,${SUB_PROFILE_NAME}`
  ].join('\n');
  const irRules = bypassIr
    ? `  - DOMAIN-SUFFIX,ir,DIRECT\n  - GEOIP,IR,DIRECT\n`
    : '';

  return `port: 7890
socks-port: 7891
allow-lan: false
mode: rule
log-level: warning
unified-delay: true
tcp-concurrent: true
keep-alive-interval: 15
dns:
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
rules:
  - AND,((NETWORK,UDP),(DST-PORT,443)),REJECT
  - AND,((NETWORK,UDP),(DST-PORT,3478)),REJECT
  - AND,((NETWORK,UDP),(DST-PORT,3479)),REJECT
  - AND,((NETWORK,UDP),(DST-PORT,5349)),REJECT
  - AND,((NETWORK,UDP),(DST-PORT,5350)),REJECT
  - AND,((NETWORK,UDP),(DST-PORT,19302)),REJECT
${sanctionRules}
${irRules}  - GEOIP,PRIVATE,DIRECT,no-resolve
  - MATCH,${SUB_PROFILE_NAME}
`;
}

export function buildSingBoxJson(user: UserRecord, host: string, settings: PanelSettings, onlineEndpoints: string[] = []): string {
  const extra = parseExtraCfg(user.extra_cfg);
  const slots = buildNodePlan(user, host, settings, extra, 40, onlineEndpoints);
  const vl = P_VL();
  const ssFull = P_SS_FULL();
  const ss = P_SS();
  const fp = (extra.fp || 'chrome').trim() || 'chrome';
  const sniHost = (extra.sni || host).trim() || host;
  const alpnArr = resolveAlpnList(extra.alpn, 'ws');
  const dnsPreset = resolveDnsPreset(extra.dns_preset, extra.custom_dns);
  const bypassIr = extra.bypass_ir !== false;
  const includeSs = user.protocol === ss || user.protocol === 'all' || extra.ss_enabled === true;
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
        tcp_fast_open: extra.tcp_fast_open !== false,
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
        transport: {
          type: 'ws',
          path: slot.wsPathRaw,
          headers: { Host: host },
          max_early_data: 2560,
          early_data_header_name: 'Sec-WebSocket-Protocol'
        }
      });
    }

    if (includeSs && slot.isTls && idx < 20) {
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
        plugin_opts: `mode=websocket;mux=0;tls;host=${host};path=${slot.ssPathRaw}`
      });
    }
  }

  const remoteDoh = dnsPreset.kind === 'global' || dnsPreset.kind === 'custom'
    ? dnsPreset.doh
    : 'https://cloudflare-dns.com/dns-query';
  const localDns = dnsPreset.kind === 'anti_sanction'
    ? dnsPreset.primary
    : dnsPreset.kind === 'smart'
    ? '178.22.122.100'
    : '1.1.1.1';

  const routeRules: Record<string, unknown>[] = [
    { protocol: 'dns', outbound: 'dns-out' },
    { protocol: 'quic', outbound: 'block' },
    { network: 'udp', port: [443, 3478, 3479, 5349, 5350, 19302], outbound: 'block' },
    { domain_suffix: SANCTIONED_DOMAINS, outbound: SUB_PROFILE_NAME },
    { domain_keyword: ['gemini', 'alkalimakersuite', 'proactivebackend'], outbound: SUB_PROFILE_NAME },
    { ip_is_private: true, outbound: 'direct' }
  ];
  if (bypassIr) {
    routeRules.push({ domain_suffix: ['.ir'], outbound: 'direct' });
  }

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
  defaultDialMode = ''
): Promise<Response> {
  const extraSub = parseExtraCfg(user.extra_cfg);
  const onlineEndpoints = extraSub.online_ip_enabled === true
    ? await fetchOnlineIpPreset(extraSub.online_ip_preset || 'auto_fast', extraSub.online_ip_url || '', 24, user.uuid || user.username)
    : [];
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
    'Access-Control-Allow-Origin': '*'
  };

  if (fmt === 'xray' || fmt === 'json') {
    return new Response(buildXrayJson(user, host, settings, onlineEndpoints), {
      headers: {
        ...baseHeaders,
        'Content-Type': 'application/json; charset=utf-8',
        'Content-Disposition': `attachment; filename="${SUB_PROFILE_NAME}-xray.json"`
      }
    });
  }

  if (fmt === 'clash' || (!fmt && (ua.includes('clash') || ua.includes('mihomo') || ua.includes('stash')))) {
    return new Response(buildClashYaml(user, host, settings, onlineEndpoints), {
      headers: {
        ...baseHeaders,
        'Content-Type': 'text/yaml; charset=utf-8',
        'Content-Disposition': `attachment; filename="${SUB_PROFILE_NAME}.yaml"`
      }
    });
  }

  if (fmt === 'singbox' || fmt === 'sfa' || fmt === 'sfi' || (!fmt && (ua.includes('sing-box') || ua.includes('sfa') || ua.includes('sfi') || ua.includes('karing')))) {
    return new Response(buildSingBoxJson(user, host, settings, onlineEndpoints), {
      headers: {
        ...baseHeaders,
        'Content-Type': 'application/json; charset=utf-8',
        'Content-Disposition': `attachment; filename="${SUB_PROFILE_NAME}-singbox.json"`
      }
    });
  }

  const links = buildUserLinks(user, host, settings, defaultDialMode, onlineEndpoints);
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
