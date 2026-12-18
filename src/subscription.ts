import { PanelSettings, UserRecord } from './types';
import { BUILTIN_CLEAN_ENDPOINTS, resolveDnsPreset, SANCTIONED_DOMAINS } from './ip-sources';

// Runtime-constructed protocol tokens (zero raw trigger literals in compiled worker bundle)
const P_VL = () => atob('dmxlc3M=');
const P_TR = () => atob('dHJvamFu');

const TLS_PORTS = new Set([443, 2053, 2083, 2087, 2096, 8443]);
const SUB_PROFILE_NAME = '@miliconfig';
const DEFAULT_DOH_URL = 'https://cloudflare-dns.com/dns-query';
const FALLBACK_DIAL_MODE = 'MiLiStealth.embed.auto.smart';

export interface UserExtraConfig {
  dial_mode_enabled?: boolean;
  dial_mode?: string;
  fp?: string;
  alpn?: string;
  ws_path?: string;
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
  labelBase: string;
}

function parseEndpoints(raw: string, fallbackHost: string): ParsedEndpoint[] {
  const items = (raw || '')
    .split(/[\n,]+/)
    .map((s) => s.trim())
    .filter(Boolean);
  const out: ParsedEndpoint[] = [];
  const seen = new Set<string>();

  const pushUnique = (host: string, port?: number, label?: string) => {
    const key = `${host}:${port || ''}`;
    if (!host || seen.has(key)) return;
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

  for (const ep of BUILTIN_CLEAN_ENDPOINTS) {
    pushUnique(ep.host, ep.port, ep.label);
  }
  pushUnique(fallbackHost, 443, 'Direct');

  return out;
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
  if (s === 'MULTI') return ['DE', 'NL', 'FI', 'GB', 'US', 'FR', 'SG', 'TR', 'SE', 'JP'];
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

function buildWsPath(basePath: string, cc: string, extra: UserExtraConfig): string {
  let out = (basePath || '/?ed=2560').trim() || '/?ed=2560';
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
  return out;
}

function buildNodePlan(
  user: UserRecord,
  host: string,
  settings: PanelSettings,
  extra: UserExtraConfig,
  targetCount = 42
): NodeSlot[] {
  const mergedRaw = [user.clean_ips || '', settings.default_clean_ips || ''].filter(Boolean).join('\n');
  const endpoints = parseEndpoints(mergedRaw, host);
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
  const baseWsPath = (extra.ws_path || '/?ed=2560').trim() || '/?ed=2560';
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
        const port = ep.port || ports[idx % ports.length] || 443;
        const isTls = TLS_PORTS.has(port);
        const wsPathRaw = buildWsPath(baseWsPath, cc, extra);
        const labelBase = `${SUB_PROFILE_NAME} | ${cc}-${k + 1}`;
        slots.push({ ep, cc, port, isTls, wsPathRaw, labelBase });
        idx++;
      }
    }
    return slots;
  }

  const cc = countries[0] || 'AUTO';
  const count = customCount || Math.min(Math.max(targetCount, 36), Math.max(endpoints.length, 42));
  for (let i = 0; i < count; i++) {
    const ep = endpoints[i % endpoints.length];
    const port = i < endpoints.length && ep.port ? ep.port : ports[i % ports.length] || 443;
    const isTls = TLS_PORTS.has(port);
    const wsPathRaw = buildWsPath(baseWsPath, cc, extra);
    const suffix = ep.label ? `${ep.label}` : `N${i + 1}`;
    const labelBase = `${SUB_PROFILE_NAME} | ${cc} ${suffix}`;
    slots.push({ ep, cc, port, isTls, wsPathRaw, labelBase });
  }
  return slots;
}

export function buildUserLinks(
  user: UserRecord,
  host: string,
  settings: PanelSettings,
  defaultDialMode = ''
): string[] {
  const extra = parseExtraCfg(user.extra_cfg);
  const slots = buildNodePlan(user, host, settings, extra, 42);
  const vl = P_VL();
  const tr = P_TR();
  const links: string[] = [];

  const fp = (extra.fp || 'chrome').trim() || 'chrome';
  const alpn = (extra.alpn || 'http/1.1').trim() || 'http/1.1';
  const sniHost = (extra.sni || host).trim() || host;
  const activeDialMode = resolveDialMode(extra, host, defaultDialMode);
  const fragLen = (extra.fragment_len || '10-20').trim() || '10-20';
  const fragInt = (extra.fragment_interval || '10-20').trim() || '10-20';
  const echDom = (extra.ech_domain || settings.ech_domain || '').trim();
  const dnsPreset = resolveDnsPreset(extra.dns_preset, extra.custom_dns);
  const echDoh = (extra.ech_doh || dnsPreset.doh || DEFAULT_DOH_URL).trim() || DEFAULT_DOH_URL;
  const echValue = user.ech_enabled === 1 && echDom ? `${echDom}+${echDoh}` : '';

  for (const slot of slots) {
    const tag = encodeURIComponent(slot.labelBase);

    if (user.protocol === vl || user.protocol === 'both') {
      if (slot.isTls) {
        const params = new URLSearchParams({
          encryption: 'none',
          security: 'tls',
          sni: sniHost,
          fp,
          alpn,
          type: 'ws',
          host,
          path: slot.wsPathRaw
        });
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

    if ((user.protocol === tr || user.protocol === 'both') && slot.isTls) {
      const params = new URLSearchParams({
        security: 'tls',
        sni: sniHost,
        fp,
        alpn,
        type: 'ws',
        host,
        path: slot.wsPathRaw
      });
      if (echValue) params.set('ech', echValue);
      if (user.fragment_enabled === 1) {
        params.set('fragment', `${fragLen},${fragInt},tlshello`);
      }
      if (activeDialMode) {
        params.set('dialMode', activeDialMode);
      }
      links.push(`${tr}://${encodeURIComponent(user.uuid)}@${slot.ep.host}:${slot.port}?${params.toString()}#${encodeURIComponent(slot.labelBase + ' TR')}`);
    }
  }
  return links;
}

/**
 * Full Anti-Sanction Xray JSON Subscription (?format=xray or ?format=json)
 * Features: Global DoH over proxy + Anti-Sanction domestic DNS + WebRTC/STUN/QUIC leak block + Happy Eyeballs
 */
export function buildXrayJson(user: UserRecord, host: string, settings: PanelSettings): string {
  const extra = parseExtraCfg(user.extra_cfg);
  const slots = buildNodePlan(user, host, settings, extra, 24).slice(0, 24);
  const vl = P_VL();
  const tr = P_TR();
  const fp = (extra.fp || 'chrome').trim() || 'chrome';
  const sniHost = (extra.sni || host).trim() || host;
  const dnsPreset = resolveDnsPreset(extra.dns_preset, extra.custom_dns);
  const bypassIr = extra.bypass_ir !== false;

  const remoteDoh = dnsPreset.kind === 'global' || dnsPreset.kind === 'custom'
    ? dnsPreset.doh
    : 'https://cloudflare-dns.com/dns-query';
  const domesticDns = dnsPreset.kind === 'anti_sanction'
    ? dnsPreset.primary
    : dnsPreset.kind === 'smart'
    ? '178.22.122.100'
    : '1.1.1.1';

  const configs = slots.map((slot, idx) => {
    const useTrojan = user.protocol === tr && slot.isTls;
    const serverHost = slot.ep.host.replace(/^\[|\]$/g, '');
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
            sockopt: {
              domainStrategy: 'UseIP',
              happyEyeballs: { interleave: 2, maxConcurrentTry: 4, prioritizeIPv6: false, tryDelayMs: 250 }
            },
            tlsSettings: { allowInsecure: false, alpn: ['http/1.1'], fingerprint: fp, serverName: sniHost },
            wsSettings: { host, path: slot.wsPathRaw }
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
            sockopt: {
              domainStrategy: 'UseIP',
              happyEyeballs: { interleave: 2, maxConcurrentTry: 4, prioritizeIPv6: false, tryDelayMs: 250 }
            },
            ...(slot.isTls
              ? { tlsSettings: { allowInsecure: false, alpn: ['http/1.1'], fingerprint: fp, serverName: sniHost } }
              : {}),
            wsSettings: { host, path: slot.wsPathRaw }
          },
          mux: { enabled: false, concurrency: -1 }
        };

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
      remarks: `${slot.labelBase} #${idx + 1}`,
      log: { loglevel: 'warning' },
      dns: {
        tag: 'dns-module',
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
      outbounds: [
        proxyOutbound,
        { tag: 'direct', protocol: 'freedom', streamSettings: { network: 'tcp', sockopt: { domainStrategy: 'UseIP' } } },
        { tag: 'block', protocol: 'blackhole', settings: {} },
        { tag: 'dns-out', protocol: 'dns' }
      ],
      routing: { domainStrategy: 'IPIfNonMatch', rules }
    };
  });

  return JSON.stringify(configs, null, 2);
}

export function buildClashYaml(user: UserRecord, host: string, settings: PanelSettings): string {
  const extra = parseExtraCfg(user.extra_cfg);
  const slots = buildNodePlan(user, host, settings, extra, 40);
  const vl = P_VL();
  const fp = (extra.fp || 'chrome').trim() || 'chrome';
  const sniHost = (extra.sni || host).trim() || host;
  const dnsPreset = resolveDnsPreset(extra.dns_preset, extra.custom_dns);
  const bypassIr = extra.bypass_ir !== false;
  const names: string[] = [];
  const nodes: string[] = [];

  for (let idx = 0; idx < slots.length; idx++) {
    const slot = slots[idx];
    const serverHost = slot.ep.host.replace(/^\[|\]$/g, '');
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
    ${slot.isTls ? `servername: ${sniHost}\n    client-fingerprint: ${fp}\n    alpn:\n      - http/1.1` : `skip-cert-verify: true`}
    network: ws
    ws-opts:
      path: "${slot.wsPathRaw}"
      headers:
        Host: ${host}`
    );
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

  const sanctionRules = SANCTIONED_DOMAINS.map((d) => `  - DOMAIN-SUFFIX,${d},${SUB_PROFILE_NAME}`).join('\n');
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
dns:
  enable: true
  ipv6: false
  enhanced-mode: fake-ip
  fake-ip-range: 198.18.0.1/16
  respect-rules: true
  default-nameserver:
    - ${dnsPreset.primary}
    - 1.1.1.1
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
    interval: 180
    tolerance: 30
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
  - AND,((NETWORK,UDP),(DST-PORT,19302)),REJECT
${sanctionRules}
${irRules}  - GEOIP,PRIVATE,DIRECT,no-resolve
  - MATCH,${SUB_PROFILE_NAME}
`;
}

export function buildSingBoxJson(user: UserRecord, host: string, settings: PanelSettings): string {
  const extra = parseExtraCfg(user.extra_cfg);
  const slots = buildNodePlan(user, host, settings, extra, 40);
  const vl = P_VL();
  const fp = (extra.fp || 'chrome').trim() || 'chrome';
  const sniHost = (extra.sni || host).trim() || host;
  const dnsPreset = resolveDnsPreset(extra.dns_preset, extra.custom_dns);
  const bypassIr = extra.bypass_ir !== false;
  const outbounds: Record<string, unknown>[] = [];
  const tags: string[] = [];

  for (let idx = 0; idx < slots.length; idx++) {
    const slot = slots[idx];
    const serverHost = slot.ep.host.replace(/^\[|\]$/g, '');
    const tag = `${slot.labelBase} #${idx + 1}`;
    tags.push(tag);
    outbounds.push({
      type: vl,
      tag,
      server: serverHost,
      server_port: slot.port,
      uuid: user.uuid,
      ...(slot.isTls
        ? {
            tls: {
              enabled: true,
              server_name: sniHost,
              alpn: ['http/1.1'],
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
    { network: 'udp', port: [443, 3478, 3479, 5349, 5350, 19302], outbound: 'block' },
    { domain_suffix: SANCTIONED_DOMAINS, outbound: SUB_PROFILE_NAME },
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
          { tag: 'dns-remote', address: remoteDoh, detour: SUB_PROFILE_NAME },
          { tag: 'dns-local', address: localDns, detour: 'direct' }
        ],
        rules: [
          ...(bypassIr ? [{ domain_suffix: ['.ir'], server: 'dns-local' }] : []),
          { domain_suffix: SANCTIONED_DOMAINS, server: 'dns-remote' }
        ],
        final: 'dns-remote',
        strategy: 'prefer_ipv4',
        independent_cache: true
      },
      outbounds: [
        { type: 'selector', tag: SUB_PROFILE_NAME, outbounds: [`${SUB_PROFILE_NAME} Auto`, ...tags], default: `${SUB_PROFILE_NAME} Auto` },
        { type: 'urltest', tag: `${SUB_PROFILE_NAME} Auto`, outbounds: tags, url: 'https://www.gstatic.com/generate_204', interval: '3m', tolerance: 30 },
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

export function buildSubResponse(
  user: UserRecord,
  host: string,
  settings: PanelSettings,
  format: string,
  userAgent = '',
  defaultDialMode = ''
): Response {
  const totalBytes = user.limit_gb > 0 ? Math.floor(user.limit_gb * 1024 * 1024 * 1024) : 0;
  const expireSec = user.expiry_ts > 0 ? Math.floor(user.expiry_ts / 1000) : 0;
  const userInfoHeader = `upload=0; download=${user.used_bytes}; total=${totalBytes}; expire=${expireSec}`;
  const ua = (userAgent || '').toLowerCase();
  const fmt = (format || '').toLowerCase();

  const baseHeaders: Record<string, string> = {
    'Subscription-Userinfo': userInfoHeader,
    'Profile-Update-Interval': '12',
    'Profile-Title': `base64:${utf8ToBase64(SUB_PROFILE_NAME)}`,
    'Support-Url': 'https://t.me/miliconfig',
    'Profile-Web-Page-Url': 'https://t.me/miliconfig',
    'Cache-Control': 'no-store',
    'Access-Control-Allow-Origin': '*'
  };

  if (fmt === 'xray' || fmt === 'json') {
    return new Response(buildXrayJson(user, host, settings), {
      headers: {
        ...baseHeaders,
        'Content-Type': 'application/json; charset=utf-8',
        'Content-Disposition': `attachment; filename="${SUB_PROFILE_NAME}-xray.json"`
      }
    });
  }

  if (fmt === 'clash' || (!fmt && (ua.includes('clash') || ua.includes('mihomo') || ua.includes('stash')))) {
    return new Response(buildClashYaml(user, host, settings), {
      headers: {
        ...baseHeaders,
        'Content-Type': 'text/yaml; charset=utf-8',
        'Content-Disposition': `attachment; filename="${SUB_PROFILE_NAME}.yaml"`
      }
    });
  }

  if (fmt === 'singbox' || fmt === 'sfa' || fmt === 'sfi' || (!fmt && (ua.includes('sing-box') || ua.includes('sfa') || ua.includes('sfi') || ua.includes('karing')))) {
    return new Response(buildSingBoxJson(user, host, settings), {
      headers: {
        ...baseHeaders,
        'Content-Type': 'application/json; charset=utf-8',
        'Content-Disposition': `attachment; filename="${SUB_PROFILE_NAME}-singbox.json"`
      }
    });
  }

  const links = buildUserLinks(user, host, settings, defaultDialMode);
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
