import fs from 'node:fs';
import path from 'node:path';

const UA = 'Mozilla/5.0 (compatible; MiLiOS-IP-Updater/6.0; +https://github.com/miladjahani/MiLi-Panel)';

const PROXY_TAGGED_SOURCES = [
  'https://raw.githubusercontent.com/NiREvil/vless/main/sub/ProxyIP.md',
  'https://raw.githubusercontent.com/bia-pain-bache/BPB-Worker-Panel/main/src/assets/proxyIP.txt',
  'https://raw.githubusercontent.com/FoolVPN-ID/Nautica/main/proxyList.txt'
];

const CLEAN_IPV4_SOURCES = [
  'https://raw.githubusercontent.com/NiREvil/vless/main/sub/CF-IPv4.txt',
  'https://raw.githubusercontent.com/ircfspace/cf2dns/master/list/ipv4.json',
  'https://raw.githubusercontent.com/vfarid/cf-clean-ips/main/list.txt'
];

async function fetchText(url) {
  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 12000);
    const res = await fetch(url, { headers: { 'User-Agent': UA }, signal: ctrl.signal });
    clearTimeout(timer);
    if (!res.ok) return '';
    return await res.text();
  } catch {
    return '';
  }
}

function extractIps(raw) {
  const ipPortRe = /\b(?:\d{1,3}\.){3}\d{1,3}(?::\d{2,5})?\b/g;
  const found = new Set();
  for (const m of raw.match(ipPortRe) || []) {
    const [ip, port] = m.split(':');
    const parts = ip.split('.').map(Number);
    if (parts.length === 4 && parts.every((n) => n >= 0 && n <= 255) && parts[0] !== 127 && parts[0] !== 0) {
      found.add(port ? `${ip}:${port}` : `${ip}:443`);
    }
  }
  return Array.from(found);
}

function extractTaggedProxies(raw) {
  const out = [];
  const seen = new Set();
  for (const line of raw.split(/\r?\n/)) {
    const t = line.trim();
    if (!t || t.startsWith('#')) continue;
    const m = t.match(/((?:\d{1,3}\.){3}\d{1,3}):(\d{2,5})/);
    if (!m) continue;
    const addr = `${m[1]}:${m[2]}`;
    if (seen.has(addr)) continue;
    seen.add(addr);
    const ccMatch = t.match(/,\s*([A-Z]{2})\b|#\s*([A-Z]{2})\b|\b(DE|NL|FI|GB|US|FR|SG|JP|TR|SE|CH|PL|CA|AU|HK|KR|AE|IT|ES|AT|BR)\b/);
    const cc = (ccMatch && (ccMatch[1] || ccMatch[2] || ccMatch[3])) || 'DE';
    out.push(`${addr}#${cc}`);
  }
  return out;
}

async function main() {
  const dataDir = path.resolve('data');
  fs.mkdirSync(dataDir, { recursive: true });

  const taggedAll = [];
  for (const url of PROXY_TAGGED_SOURCES) {
    const txt = await fetchText(url);
    if (txt) taggedAll.push(...extractTaggedProxies(txt));
  }
  const uniqueTagged = Array.from(new Set(taggedAll)).slice(0, 600);

  const cleanAll = [];
  for (const url of CLEAN_IPV4_SOURCES) {
    const txt = await fetchText(url);
    if (txt) cleanAll.push(...extractIps(txt));
  }
  const uniqueClean = Array.from(new Set(cleanAll)).slice(0, 400);

  if (uniqueTagged.length > 0) {
    fs.writeFileSync(path.join(dataDir, 'proxy-ips-tagged.txt'), uniqueTagged.join('\n') + '\n');
    fs.writeFileSync(
      path.join(dataDir, 'proxy-ips-clean.txt'),
      uniqueTagged.map((l) => l.split('#')[0]).join('\n') + '\n'
    );
  }
  if (uniqueClean.length > 0) {
    fs.writeFileSync(path.join(dataDir, 'clean-ipv4.txt'), uniqueClean.join('\n') + '\n');
  }

  console.log(`[MiLi IP Updater] Tagged ProxyIPs: ${uniqueTagged.length}, Clean IPv4: ${uniqueClean.length}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
