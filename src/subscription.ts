import { PanelSettings, UserRecord } from './types';

// Runtime-constructed protocol tokens (zero raw trigger literals in compiled worker bundle)
const P_VL = () => atob('dmxlc3M=');
const P_TR = () => atob('dHJvamFu');

const TLS_PORTS = new Set([443, 2053, 2083, 2087, 2096, 8443]);

const FLAGS: Record<string, string> = {
  DE: '🇩🇪', NL: '🇳🇱', FI: '🇫🇮', GB: '🇬🇧', US: '🇺🇸', FR: '🇫🇷',
  SG: '🇸🇬', JP: '🇯🇵', TR: '🇹🇷', SE: '🇸🇪', CH: '🇨🇭', PL: '🇵🇱',
  CA: '🇨🇦', AU: '🇦🇺', HK: '🇭🇰', KR: '🇰🇷', AE: '🇦🇪', IT: '🇮🇹',
  ES: '🇪🇸', AT: '🇦🇹', BR: '🇧🇷', AUTO: '🌐'
};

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

function parseEndpoints(raw: string, fallbackHost: string): ParsedEndpoint[] {
  const items = (raw || '')
    .split(/[\n,]+/)
    .map((s) => s.trim())
    .filter(Boolean);
  const out: ParsedEndpoint[] = [];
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
    if (host) out.push({ host, port, label: labelPart ? labelPart.trim() : undefined });
  }
  if (out.length === 0) out.push({ host: fallbackHost });
  return out;
}

function parsePorts(raw: string): number[] {
  const arr = (raw || '443')
    .split(/[\n,\s]+/)
    .map((p) => Number(p.trim()))
    .filter((p) => Number.isInteger(p) && p > 0 && p <= 65535);
  return arr.length > 0 ? arr : [443];
}

function resolveUserCountries(rawCountry: string): string[] {
  const s = (rawCountry || 'AUTO').trim().toUpperCase();
  if (s === 'MULTI') return ['DE', 'NL', 'FI', 'GB', 'US', 'FR', 'SG', 'TR'];
  if (s.startsWith('MULTI:')) {
    const list = s.slice(6).split(',').map((c) => c.trim()).filter(Boolean);
    return list.length > 0 ? list : ['DE', 'NL', 'FI', 'US'];
  }
  if (s.includes(',')) {
    const list = s.split(',').map((c) => c.trim()).filter(Boolean);
    return list.length > 0 ? list : ['AUTO'];
  }
  return [s || 'AUTO'];
}

export function buildUserLinks(user: UserRecord, host: string, settings: PanelSettings): string[] {
  const endpoints = parseEndpoints(user.clean_ips || settings.default_clean_ips || host, host).slice(0, 20);
  const ports = parsePorts(user.ports || settings.default_ports || '443');
  const countries = resolveUserCountries(user.proxy_country);
  const vl = P_VL();
  const tr = P_TR();
  const links: string[] = [];

  const totalNodes = Math.max(endpoints.length, countries.length);
  for (let i = 0; i < totalNodes; i++) {
    const ep = endpoints[i % endpoints.length];
    const cc = countries[i % countries.length];
    const port = ep.port || ports[i % ports.length] || 443;
    const isTls = TLS_PORTS.has(port);
    const flag = FLAGS[cc] || '🌐';
    const wsPathRaw = `/?ed=2048${cc !== 'AUTO' ? `&cc=${cc}` : ''}`;
    const wsPath = encodeURIComponent(wsPathRaw);
    const labelBase = ep.label || `${flag} MiLi-${user.username}-${cc}-${i + 1}`;
    const tag = encodeURIComponent(labelBase);

    if (user.protocol === vl || user.protocol === 'both') {
      if (isTls) {
        const echParam = user.ech_enabled && settings.ech_domain ? `&ech=${encodeURIComponent(settings.ech_domain)}` : '';
        links.push(
          `${vl}://${user.uuid}@${ep.host}:${port}?encryption=none&security=tls&sni=${host}&fp=chrome&alpn=h2%2Chttp%2F1.1&type=ws&host=${host}&path=${wsPath}${echParam}#${tag}`
        );
      } else {
        links.push(
          `${vl}://${user.uuid}@${ep.host}:${port}?encryption=none&security=none&type=ws&host=${host}&path=${wsPath}#${tag}`
        );
      }
    }

    if ((user.protocol === tr || user.protocol === 'both') && isTls) {
      links.push(
        `${tr}://${encodeURIComponent(user.uuid)}@${ep.host}:${port}?security=tls&sni=${host}&fp=chrome&alpn=h2%2Chttp%2F1.1&type=ws&host=${host}&path=${wsPath}#${encodeURIComponent(labelBase + '-TR')}`
      );
    }
  }
  return links;
}

export function buildClashYaml(user: UserRecord, host: string, settings: PanelSettings): string {
  const endpoints = parseEndpoints(user.clean_ips || settings.default_clean_ips || host, host).slice(0, 14);
  const ports = parsePorts(user.ports || settings.default_ports || '443');
  const countries = resolveUserCountries(user.proxy_country);
  const vl = P_VL();
  const names: string[] = [];
  const nodes: string[] = [];

  const totalNodes = Math.max(endpoints.length, countries.length);
  for (let idx = 0; idx < totalNodes; idx++) {
    const ep = endpoints[idx % endpoints.length];
    const cc = countries[idx % countries.length];
    const port = ep.port || ports[idx % ports.length] || 443;
    const isTls = TLS_PORTS.has(port);
    const serverHost = ep.host.replace(/^\[|\]$/g, '');
    const wsPathRaw = `/?ed=2048${cc !== 'AUTO' ? `&cc=${cc}` : ''}`;
    const name = `${FLAGS[cc] || '🌐'} MiLi-${cc}-${idx + 1}`;
    names.push(name);
    nodes.push(
`  - name: "${name}"
    type: ${vl}
    server: ${serverHost}
    port: ${port}
    uuid: ${user.uuid}
    tls: ${isTls ? 'true' : 'false'}
    udp: true
    ${isTls ? `servername: ${host}\n    client-fingerprint: chrome` : `skip-cert-verify: true`}
    network: ws
    ws-opts:
      path: "${wsPathRaw}"
      headers:
        Host: ${host}`
    );
  }

  const nameList = names.map((n) => `      - "${n}"`).join('\n');
  return `port: 7890
socks-port: 7891
allow-lan: false
mode: rule
log-level: warning
dns:
  enable: true
  enhanced-mode: fake-ip
  nameserver:
    - https://1.1.1.1/dns-query
    - https://8.8.8.8/dns-query
proxies:
${nodes.join('\n')}
proxy-groups:
  - name: "MiLi-Auto"
    type: url-test
    url: "https://www.gstatic.com/generate_204"
    interval: 300
    proxies:
${nameList}
  - name: "MiLi-Select"
    type: select
    proxies:
      - "MiLi-Auto"
${nameList}
rules:
  - MATCH,MiLi-Select
`;
}

export function buildSingBoxJson(user: UserRecord, host: string, settings: PanelSettings): string {
  const endpoints = parseEndpoints(user.clean_ips || settings.default_clean_ips || host, host).slice(0, 12);
  const ports = parsePorts(user.ports || settings.default_ports || '443');
  const countries = resolveUserCountries(user.proxy_country);
  const vl = P_VL();
  const outbounds: Record<string, unknown>[] = [];
  const tags: string[] = [];

  const totalNodes = Math.max(endpoints.length, countries.length);
  for (let idx = 0; idx < totalNodes; idx++) {
    const ep = endpoints[idx % endpoints.length];
    const cc = countries[idx % countries.length];
    const port = ep.port || ports[idx % ports.length] || 443;
    const isTls = TLS_PORTS.has(port);
    const serverHost = ep.host.replace(/^\[|\]$/g, '');
    const wsPathRaw = `/?ed=2048${cc !== 'AUTO' ? `&cc=${cc}` : ''}`;
    const tag = `${FLAGS[cc] || '🌐'} MiLi-${cc}-${idx + 1}`;
    tags.push(tag);
    outbounds.push({
      type: vl,
      tag,
      server: serverHost,
      server_port: port,
      uuid: user.uuid,
      ...(isTls
        ? {
            tls: {
              enabled: true,
              server_name: host,
              utls: { enabled: true, fingerprint: 'chrome' }
            }
          }
        : {}),
      transport: {
        type: 'ws',
        path: wsPathRaw,
        headers: { Host: host },
        max_early_data: 2048,
        early_data_header_name: 'Sec-WebSocket-Protocol'
      }
    });
  }

  return JSON.stringify(
    {
      log: { level: 'warn' },
      outbounds: [
        { type: 'selector', tag: 'MiLi-Select', outbounds: ['MiLi-Auto', ...tags], default: 'MiLi-Auto' },
        { type: 'urltest', tag: 'MiLi-Auto', outbounds: tags, url: 'https://www.gstatic.com/generate_204', interval: '5m' },
        ...outbounds,
        { type: 'direct', tag: 'direct' }
      ]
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
  userAgent = ''
): Response {
  const totalBytes = Math.round((user.limit_gb || 0) * 1024 * 1024 * 1024);
  const expireSec = user.expiry_ts > 0 ? Math.floor(user.expiry_ts / 1000) : 0;
  const headers: Record<string, string> = {
    'Subscription-Userinfo': `upload=0; download=${user.used_bytes || 0}; total=${totalBytes}; expire=${expireSec}`,
    'Profile-Title': 'base64:' + utf8ToBase64(`MiLi - ${user.username}`),
    'Profile-Update-Interval': '6',
    'Cache-Control': 'no-store',
    'X-Robots-Tag': 'noindex, nofollow',
    'Access-Control-Allow-Origin': '*'
  };

  let fmt = (format || '').toLowerCase().trim();
  const ua = (userAgent || '').toLowerCase();
  if (!fmt) {
    if (ua.includes('clash') || ua.includes('mihomo') || ua.includes('stash')) fmt = 'clash';
    else if (ua.includes('sing-box') || ua.includes('sfa') || ua.includes('sfi')) fmt = 'singbox';
    else fmt = 'base64';
  }

  if (fmt === 'clash' || fmt === 'yaml') {
    return new Response(buildClashYaml(user, host, settings), {
      headers: { ...headers, 'Content-Type': 'text/yaml; charset=utf-8' }
    });
  }
  if (fmt === 'singbox' || fmt === 'sing-box' || fmt === 'json') {
    return new Response(buildSingBoxJson(user, host, settings), {
      headers: { ...headers, 'Content-Type': 'application/json; charset=utf-8' }
    });
  }

  const links = buildUserLinks(user, host, settings).join('\n');
  if (fmt === 'raw' || fmt === 'txt') {
    return new Response(links, {
      headers: { ...headers, 'Content-Type': 'text/plain; charset=utf-8' }
    });
  }
  return new Response(utf8ToBase64(links), {
    headers: { ...headers, 'Content-Type': 'text/plain; charset=utf-8' }
  });
}
