import { PanelSettings, UserRecord } from './types';

function parseList(raw: string): string[] {
  return raw
    .split(/[\n,]+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

export function buildUserLinks(user: UserRecord, host: string, settings: PanelSettings): string[] {
  const cleanIps = parseList(user.clean_ips || settings.default_clean_ips || host);
  const endpoints = cleanIps.length > 0 ? cleanIps.slice(0, 12) : [host];
  const ports = parseList(user.ports || '443').map((p) => Number(p) || 443);
  const wsPath = encodeURIComponent(`/?ed=2048${user.proxy_country && user.proxy_country !== 'AUTO' ? `&cc=${user.proxy_country}` : ''}`);
  const links: string[] = [];

  for (let i = 0; i < endpoints.length; i++) {
    const addr = endpoints[i];
    const port = ports[i % ports.length] || 443;
    const tag = encodeURIComponent(`MiLi-${user.username}-${user.proxy_country || 'AUTO'}-${i + 1}`);

    if (user.protocol === 'vless' || user.protocol === 'both') {
      const echParam = user.ech_enabled && settings.ech_domain ? `&ech=${encodeURIComponent(settings.ech_domain)}` : '';
      links.push(
        `vless://${user.uuid}@${addr}:${port}?encryption=none&security=tls&sni=${host}&fp=chrome&alpn=h2,http/1.1&type=ws&host=${host}&path=${wsPath}${echParam}#${tag}`
      );
    }
    if (user.protocol === 'trojan' || user.protocol === 'both') {
      links.push(
        `trojan://${user.uuid}@${addr}:${port}?security=tls&sni=${host}&fp=chrome&alpn=h2,http/1.1&type=ws&host=${host}&path=${wsPath}#${tag}-TR`
      );
    }
  }
  return links;
}

export function buildClashYaml(user: UserRecord, host: string, settings: PanelSettings): string {
  const cleanIps = parseList(user.clean_ips || settings.default_clean_ips || host).slice(0, 10);
  const ports = parseList(user.ports || '443').map((p) => Number(p) || 443);
  const names: string[] = [];
  const proxies: string[] = [];

  cleanIps.forEach((addr, idx) => {
    const port = ports[idx % ports.length] || 443;
    const name = `MiLi-${user.proxy_country || 'AUTO'}-${idx + 1}`;
    names.push(name);
    proxies.push(
`  - name: "${name}"
    type: vless
    server: ${addr}
    port: ${port}
    uuid: ${user.uuid}
    tls: true
    udp: true
    servername: ${host}
    client-fingerprint: chrome
    network: ws
    ws-opts:
      path: "/?ed=2048"
      headers:
        Host: ${host}`
    );
  });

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
${proxies.join('\n')}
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
  const cleanIps = parseList(user.clean_ips || settings.default_clean_ips || host).slice(0, 8);
  const ports = parseList(user.ports || '443').map((p) => Number(p) || 443);
  const outbounds: Record<string, unknown>[] = [];
  const tags: string[] = [];

  cleanIps.forEach((addr, idx) => {
    const port = ports[idx % ports.length] || 443;
    const tag = `MiLi-${user.proxy_country || 'AUTO'}-${idx + 1}`;
    tags.push(tag);
    outbounds.push({
      type: 'vless',
      tag,
      server: addr,
      server_port: port,
      uuid: user.uuid,
      tls: {
        enabled: true,
        server_name: host,
        utls: { enabled: true, fingerprint: 'chrome' },
        ...(user.fragment_enabled ? { fragment: true } : {})
      },
      transport: {
        type: 'ws',
        path: '/?ed=2048',
        headers: { Host: host },
        max_early_data: 2048,
        early_data_header_name: 'Sec-WebSocket-Protocol'
      }
    });
  });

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
  format: string
): Response {
  const totalBytes = Math.round((user.limit_gb || 0) * 1024 * 1024 * 1024);
  const expireSec = user.expiry_ts > 0 ? Math.floor(user.expiry_ts / 1000) : 0;
  const headers: Record<string, string> = {
    'Subscription-Userinfo': `upload=0; download=${user.used_bytes}; total=${totalBytes}; expire=${expireSec}`,
    'Profile-Title': 'base64:' + btoa(`MiLi - ${user.username}`),
    'Profile-Update-Interval': '6',
    'Cache-Control': 'no-store'
  };

  const fmt = (format || 'base64').toLowerCase();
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
  return new Response(btoa(unescape(encodeURIComponent(links))), {
    headers: { ...headers, 'Content-Type': 'text/plain; charset=utf-8' }
  });
}
