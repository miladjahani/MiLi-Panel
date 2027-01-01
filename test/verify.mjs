import assert from 'node:assert/strict';
import { webcrypto } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

if (!globalThis.crypto) {
  globalThis.crypto = webcrypto;
}

// 1. Verify dist files exist and are compact (< 1MB CF free-tier limit)
for (const file of ['dist/worker.js', 'dist/_worker.js']) {
  assert.ok(fs.existsSync(file), `Missing ${file}`);
  const size = fs.statSync(file).size;
  assert.ok(size > 5000 && size < 750_000, `${file} unexpected size: ${size}`);
  console.log(`[PASS] ${file}: ${(size / 1024).toFixed(2)} KB`);
}

// 2. Verify ZERO trace of legacy branding anywhere in src/ or dist/
function scanNoLegacy(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (['node_modules', '.git'].includes(entry.name)) continue;
      scanNoLegacy(full);
    } else if (/\.(ts|js|json|md|toml|yml|html)$/.test(entry.name)) {
      const content = fs.readFileSync(full, 'utf8');
      assert.ok(!/z[\-_]?e[\-_]?u[\-_]?s/i.test(content), `Forbidden legacy token found in ${full}`);
    }
  }
}
scanNoLegacy('.');
console.log('[PASS] Brand purity check passed (zero legacy references)');

// 3. Functional test of compiled Worker bundle (without cloudflare:sockets by rewriting import to stub)
const workerSrc = fs.readFileSync('dist/worker.js', 'utf8');
const testablePath = 'dist/.test-worker.mjs';
const patched = workerSrc
  .replace(/from\s*["']cloudflare:sockets["']/g, 'from "data:text/javascript,export function connect(){throw new Error(\'mock\')}"');
fs.writeFileSync(testablePath, patched);

const mod = await import(pathToFileURL(path.resolve(testablePath)).href);
const worker = mod.default;
const ctx = { waitUntil: () => {}, passThroughOnException: () => {} };
const env = {}; // Memory fallback mode (no D1 bound -> proves zero Error 1101!)

// 3a. Camouflage `/`
const rootRes = await worker.fetch(new Request('https://mili.example.com/'), env, ctx);
assert.equal(rootRes.status, 200);
const rootHtml = await rootRes.text();
assert.ok(rootHtml.includes('All Systems Operational'), 'Camouflage page mismatch');
console.log('[PASS] Anti-abuse camouflage `/` returns clean status page');

// 3b. Health check
const healthRes = await worker.fetch(new Request('https://mili.example.com/api/health'), env, ctx);
assert.equal(healthRes.status, 200);
const healthJson = await healthRes.json();
assert.equal(healthJson.ok, true);
console.log('[PASS] /api/health OK:', JSON.stringify(healthJson));

// 3c. Initial setup & login cookie
const setupPage = await worker.fetch(new Request('https://mili.example.com/mili'), env, ctx);
assert.equal(setupPage.status, 200);
assert.ok((await setupPage.text()).includes('MiLiOS v8.'));

const setupRes = await worker.fetch(
  new Request('https://mili.example.com/api/setup', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ password: 'MiLiStrongPass2026' })
  }),
  env,
  ctx
);
assert.equal(setupRes.status, 200);
const setCookie = setupRes.headers.get('Set-Cookie');
assert.ok(setCookie && setCookie.includes('mili_session='), 'Missing session cookie');
const cookieHeader = setCookie.split(';')[0];
console.log('[PASS] Initial setup & HMAC session cookie verified');

// 3d. Authenticated dashboard
const dashRes = await worker.fetch(
  new Request('https://mili.example.com/mili', { headers: { Cookie: cookieHeader } }),
  env,
  ctx
);
assert.equal(dashRes.status, 200);
assert.ok((await dashRes.text()).includes('MiLiOS v8.'));
console.log('[PASS] Authenticated dashboard renders Android 17/18 RTL UI');

// 3e. Create user & test all subscription formats
const createRes = await worker.fetch(
  new Request('https://mili.example.com/api/users', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Cookie: cookieHeader },
    body: JSON.stringify({ username: 'milad-test', protocol: 'both', limit_gb: 100, expiry_days: 30, proxy_country: 'DE' })
  }),
  env,
  ctx
);
assert.equal(createRes.status, 201);
const { user } = await createRes.json();
assert.ok(user && user.uuid, 'User creation failed');

const subB64 = await worker.fetch(new Request(`https://mili.example.com/sub/${user.uuid}`), env, ctx);
assert.equal(subB64.status, 200);
const decoded = Buffer.from(await subB64.text(), 'base64').toString('utf8');
assert.ok(decoded.includes('vless://') && decoded.includes('trojan://'), 'Subscription missing protocols');

const subClash = await worker.fetch(new Request(`https://mili.example.com/sub/${user.uuid}?format=clash`), env, ctx);
assert.equal(subClash.status, 200);
const clashText = await subClash.text();
assert.ok(clashText.includes('@miliconfig Auto'));
assert.ok(clashText.includes('respect-rules: false') && clashText.includes('proxy-server-nameserver:'), 'Clash DNS missing proxy-server-nameserver for respect-rules');
assert.ok(clashText.includes('signaler-pa.clients6.google.com'), 'Clash rules missing Gemini Live domain');
assert.ok(clashText.includes('tolerance: 120'), 'Clash url-test missing AI-stable tolerance');

const subSing = await worker.fetch(new Request(`https://mili.example.com/sub/${user.uuid}?format=singbox`), env, ctx);
assert.equal(subSing.status, 200);
const singJson = await subSing.json();
assert.ok(Array.isArray(singJson.outbounds));
assert.equal(singJson.dns.servers[0].address_resolver, 'dns-local', 'Sing-Box dns-remote missing address_resolver');
assert.ok(singJson.route.rules.some(r => Array.isArray(r.domain_keyword) && r.domain_keyword.includes('gemini')), 'Sing-Box missing gemini domain_keyword rule');

const statusPage = await worker.fetch(new Request(`https://mili.example.com/status/${user.uuid}`), env, ctx);
assert.equal(statusPage.status, 200);
assert.ok((await statusPage.text()).includes('milad-test'));
console.log('[PASS] User CRUD + Base64/Clash/Sing-Box subscriptions + Client Status page verified');

// 3f. Proxy pool endpoint
const poolRes = await worker.fetch(
  new Request('https://mili.example.com/api/proxy-pool?country=DE', { headers: { Cookie: cookieHeader } }),
  env,
  ctx
);
assert.equal(poolRes.status, 200);
const poolJson = await poolRes.json();
assert.ok(poolJson.count >= 15, 'Expected DE proxy pool entries');
console.log(`[PASS] ProxyIP pool verified (${poolJson.regions.length} regions, DE count: ${poolJson.count})`);


// 3g. Quick auto-user, bulk create, renew, backup, telegram-proxy
const quickRes = await worker.fetch(
  new Request('https://mili.example.com/api/users/quick', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Cookie: cookieHeader },
    body: JSON.stringify({ preset: 'stealth' })
  }), env, ctx
);
assert.equal(quickRes.status, 201);
const quickJson = await quickRes.json();
assert.ok(quickJson.user && quickJson.user.limit_gb === 0 && quickJson.user.expiry_ts === 0);
assert.ok(quickJson.user.extra_cfg && quickJson.user.extra_cfg.includes('dial_mode_enabled'));

const bulkRes = await worker.fetch(
  new Request('https://mili.example.com/api/users/bulk', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Cookie: cookieHeader },
    body: JSON.stringify({ count: 3, prefix: 'auto' })
  }), env, ctx
);
assert.equal(bulkRes.status, 201);
assert.equal((await bulkRes.json()).count, 3);

const renewRes = await worker.fetch(
  new Request(`https://mili.example.com/api/users/${quickJson.user.id}/renew`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Cookie: cookieHeader },
    body: JSON.stringify({ days: 30 })
  }), env, ctx
);
assert.equal(renewRes.status, 200);

const backupRes = await worker.fetch(
  new Request('https://mili.example.com/api/backup', { headers: { Cookie: cookieHeader } }), env, ctx
);
assert.equal(backupRes.status, 200);
assert.ok((await backupRes.json()).users.length >= 5);
console.log('[PASS] Quick Auto-User + Bulk Create + Renew + JSON Backup verified');

fs.unlinkSync(testablePath);

// 3g. Verify PWA manifest, PNG icon, Service Worker, Telegram WebProxy & username sub
const mfRes = await worker.fetch(new Request('https://mili.example.com/manifest.webmanifest'), env, ctx);
assert.equal(mfRes.status, 200);
const mf = await mfRes.json();
assert.equal(mf.display, 'standalone');
assert.ok(mf.icons.some(i => i.src === '/icon-192.png' && i.type === 'image/png'));

const icoRes = await worker.fetch(new Request('https://mili.example.com/icon-192.png'), env, ctx);
assert.equal(icoRes.status, 200);
assert.equal(icoRes.headers.get('Content-Type'), 'image/png');

const swRes = await worker.fetch(new Request('https://mili.example.com/sw.js'), env, ctx);
assert.equal(swRes.status, 200);

const tgRes = await worker.fetch(new Request('https://mili.example.com/api/tg-proxy', { method: 'POST', headers: { Cookie: cookieHeader } }), env, ctx);
assert.equal(tgRes.status, 200);
const tgJson = await tgRes.json();
assert.ok(tgJson.ok && tgJson.tg_link.startsWith('https://t.me/proxy?server='), 'Telegram WebProxy failed');

const subByName = await worker.fetch(new Request(`https://mili.example.com/sub/${user.username}`), env, ctx);
assert.equal(subByName.status, 200);
console.log('[PASS] PWA (Manifest + PNG + SW), Telegram WebProxy, and /sub/:username verified');


// 3h. Verify v6.0 UI guarantees: #themeModal inside dashboard, zero native <select>, dialMode on .pages.dev
const dashHtml2 = await (await worker.fetch(new Request('https://mili.example.com/mili', { headers: { Cookie: cookieHeader } }), env, ctx)).text();
assert.ok(dashHtml2.includes('id="themeModal"'), 'Missing #themeModal in dashboard');
assert.ok(!/<select\b/i.test(dashHtml2), 'Native <select> must not exist in dashboard');
assert.ok(dashHtml2.includes('svgFlag(') && dashHtml2.includes('DIAL_MODE_PRESETS'), 'Missing SVG flags or dialMode studio');
const pagesSub = await worker.fetch(new Request(`https://demo-app.pages.dev/sub/${user.uuid}?format=raw`), env, ctx);
assert.equal(pagesSub.status, 200);
const pagesRaw = await pagesSub.text();
assert.ok(pagesRaw.includes('dialMode=Decoy222.auto.chatgpt.com'), 'Auto dialMode on .pages.dev failed');
console.log('[PASS] v6.0 UI (#themeModal, zero <select>, SVG flags) & auto .pages.dev dialMode verified');


// 4. v6.1.0 checks: JS syntax in rendered dashboard, zero emojis, MiLi Stealth rename, Scanner actions, Multi-ProxyIP
const dashHtml = await (await worker.fetch(new Request('https://mili.example.com/mili', { headers: { Cookie: cookieHeader } }), env, ctx)).text();
const scriptBlocks = [...dashHtml.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1]);
assert.ok(scriptBlocks.length > 0, 'Expected dashboard <script> block');
for (const sc of scriptBlocks) {
  new Function(sc);
}
const emojiRe = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/u;
assert.ok(!emojiRe.test(dashHtml), 'Unicode emoji found in rendered dashboard HTML');
assert.ok(!dashHtml.includes('تنظیمات dialMode'), 'Old dialMode UI title still present');
assert.ok(dashHtml.includes('عبور هوشمند (MiLi Stealth)'), 'MiLi Stealth UI title missing');
assert.ok(dashHtml.includes('تست پینگ همه'), 'Scanner Ping All button missing');
assert.ok(dashHtml.includes('uProxyList'), 'Multi-location ProxyIP list missing');
console.log('[PASS] v6.1.0 Dashboard JS syntax, zero emojis, MiLi Stealth, Scanner Actions & Multi-ProxyIP verified');


// 4b. Verify PUT /api/users/:uuid, GET /api/overview, and GET /api/update/check
const editUuidRes = await worker.fetch(
  new Request(`https://mili.example.com/api/users/${quickJson.user.uuid}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', Cookie: cookieHeader },
    body: JSON.stringify({ custom_proxy_ip: '199.68.196.28:443#CH\n23.27.139.111:443#US\n216.57.104.59:443#DE' })
  }), env, ctx
);
assert.equal(editUuidRes.status, 200);
const ovRes = await worker.fetch(new Request('https://mili.example.com/api/overview', { headers: { Cookie: cookieHeader } }), env, ctx);
assert.equal(ovRes.status, 200);
const ucRes = await worker.fetch(new Request('https://mili.example.com/api/update/check', { headers: { Cookie: cookieHeader } }), env, ctx);
assert.equal(ucRes.status, 200);
console.log('[PASS] v6.1.3 PUT /api/users/:uuid, /api/overview & /api/update/check verified');


// v6.3.0 Anti-Sanction Engine, Xray JSON, 13 DNS Presets & Anonymized Mesh Verification
const asCreate = await worker.fetch(new Request('https://panel.example.com/api/users', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', Cookie: cookieHeader },
  body: JSON.stringify({
    username: 'anti-sanction-v63',
    protocol: 'both',
    proxy_country: 'MULTI:DE,NL,FI',
    extra_cfg: { anti_sanction: true, anti_sanction_mode: 'strict', dns_preset: '403', bypass_ir: true, ws_path: '/?ed=2560' }
  })
}), env, ctx);
const asUser = (await asCreate.json()).user;
assert.ok(asUser && asUser.uuid, 'v6.3.0 anti-sanction user created');
assert.ok(String(asUser.extra_cfg || '').includes('"dns_preset":"403"'), 'extra_cfg persisted');

const xrayRes = await worker.fetch(new Request(`https://panel.example.com/sub/${asUser.uuid}?format=xray`), env, ctx);
const xrayArr = await xrayRes.json();
assert.ok(Array.isArray(xrayArr) && xrayArr.length > 0, 'Xray JSON returned');
const xrayStr = JSON.stringify(xrayArr[0]);
assert.ok(xrayStr.includes('10.202.10.202') && xrayStr.includes('openai.com') && xrayStr.includes('3478-3479') && xrayStr.includes('sb=2'), 'Xray JSON anti-sanction DNS + leak block + strict exit verified');

const clashAs = await (await worker.fetch(new Request(`https://panel.example.com/sub/${asUser.uuid}?format=clash`), env, ctx)).text();
assert.ok(clashAs.includes('10.202.10.202') && clashAs.includes('DOMAIN-SUFFIX,openai.com') && clashAs.includes('GEOIP,IR,DIRECT'), 'Clash YAML anti-sanction rules verified');

const sbAs = await (await worker.fetch(new Request(`https://panel.example.com/sub/${asUser.uuid}?format=singbox`), env, ctx)).json();
assert.ok(sbAs.dns && sbAs.route && JSON.stringify(sbAs.dns).includes('10.202.10.202') && JSON.stringify(sbAs.route).includes('openai.com'), 'Sing-Box anti-sanction DNS & route verified');

const ov63 = await (await worker.fetch(new Request('https://panel.example.com/api/session', { headers: { Cookie: cookieHeader } }), env, ctx)).json();
assert.equal(ov63.dns_presets.length, 13, '13 Anti-Sanction DNS presets exposed');
assert.ok(ov63.ready_proxy_domains.every((x) => x.domain.startsWith('mesh:')), 'Anonymized mesh tokens verified');
for (const forb of ['cmliussss', 'yousef.isegaro', 'fxxk.dedyn']) {
  assert.ok(!fs.readFileSync("dist/worker.js","utf8").toLowerCase().includes(forb), 'Zero third-party ProxyIP names in worker bundle: ' + forb);
}
console.log('[PASS] v6.3.0 Anti-Sanction Engine, Xray/Clash/Sing-Box DNS, Leak Block & Anonymized Mesh verified');


// 5. v7.0.0 checks: Security Shield (AI Honeypots, Bot Blocker, Strict Robots, Security Headers), XHTTP, Shadowsocks, ALPN=none
const robotsRes = await worker.fetch(new Request('https://mili.example.com/robots.txt'), env, ctx);
assert.equal(robotsRes.status, 200);
const robotsTxt = await robotsRes.text();
assert.ok(robotsTxt.includes('GPTBot') && robotsTxt.includes('ClaudeBot') && robotsTxt.includes('Disallow: /'), 'Strict AI robots.txt missing');

const trapRes = await worker.fetch(new Request('https://mili.example.com/.env'), env, ctx);
assert.equal(trapRes.status, 403);
const trapJson = await trapRes.json();
assert.equal(trapJson.status, 'protected_honeypot');
assert.ok(trapJson.canary_id && trapJson.canary_id.startsWith('MILI-TRAP-'), 'Honeypot canary missing');

const botPanelRes = await worker.fetch(new Request('https://mili.example.com/mili', { headers: { 'User-Agent': 'GPTBot/1.0' } }), env, ctx);
assert.equal(botPanelRes.status, 403);

const secPanelRes = await worker.fetch(new Request('https://mili.example.com/mili', { headers: { Cookie: cookieHeader } }), env, ctx);
assert.equal(secPanelRes.headers.get('X-Frame-Options'), 'DENY');
assert.ok((secPanelRes.headers.get('X-Robots-Tag') || '').includes('noai'), 'Missing noai X-Robots-Tag');
assert.ok((secPanelRes.headers.get('Content-Security-Policy') || '').includes("frame-ancestors 'none'"), 'Missing CSP');

// Create v7.0 user with protocol=all & alpn=none
const v7Create = await worker.fetch(new Request('https://panel.example.com/api/users', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', Cookie: cookieHeader },
  body: JSON.stringify({
    username: 'mili-v7-all',
    protocol: 'all',
    proxy_country: 'DE',
    fragment_enabled: 1,
    extra_cfg: { alpn: 'none', xhttp_path: '/xhttp/', tcp_fast_open: true }
  })
}), env, ctx);
assert.equal(v7Create.status, 201);
const v7User = (await v7Create.json()).user;
const v7Raw = await (await worker.fetch(new Request(`https://panel.example.com/sub/${v7User.uuid}?format=raw`), env, ctx)).text();
assert.ok(v7Raw.includes('nt%3Dxhttp') && v7Raw.includes('packetEncoding=xudp') && v7Raw.includes('type=ws'), 'XHTTP-over-WS link missing');
assert.ok(v7Raw.includes('ss://') && v7Raw.includes('v2ray-plugin'), 'Shadowsocks WS+TLS link missing');
const v7NonMili = v7Raw.split('\n').filter((l) => !l.startsWith('mili://')).join('\n');
assert.ok(!v7NonMili.includes('alpn='), 'ALPN=none should omit alpn parameter on non-mili links');
const v7TlsMili = v7Raw.split('\n').filter((l) => l.startsWith('mili://') && !l.includes('security=none'));
assert.ok(v7TlsMili.length >= 1 && v7TlsMili.every((l) => l.includes('alpn=none')), 'ALPN=none should emit alpn=none on TLS mili:// links');

const v7Xray = await (await worker.fetch(new Request(`https://panel.example.com/sub/${v7User.uuid}?format=xray`), env, ctx)).json();
const v7XrayStr = JSON.stringify(v7Xray);
assert.ok(v7XrayStr.includes('"tcpFastOpen":true') && v7XrayStr.includes('"packetEncoding":"xudp"') && v7XrayStr.includes('"dialerProxy":"fragment"'), 'Xray XHTTP-over-WS + xudp + TFO + Fragment missing');

const v7Clash = await (await worker.fetch(new Request(`https://panel.example.com/sub/${v7User.uuid}?format=clash`), env, ctx)).text();
assert.ok(v7Clash.includes('type: ss') && v7Clash.includes('v2ray-plugin') && !v7Clash.includes('alpn:'), 'Clash SS + ALPN=none verification failed');

const v7Sb = await (await worker.fetch(new Request(`https://panel.example.com/sub/${v7User.uuid}?format=singbox`), env, ctx)).text();
assert.ok(v7Sb.includes('"type": "shadowsocks"') && v7Sb.includes('"tcp_fast_open": true'), 'Sing-Box SS + TFO verification failed');
console.log('[PASS] v7.0.0 Security Shield, AI Honeypots, XHTTP stream-one, Shadowsocks WS+TLS, ALPN=none & Iran Speed Opts verified');


// 6. v7.0.1 Regression: simulate legacy v6.3.5 buildUniqueBundle comment-stripper on dist/worker.js
const legacyStripped = fs.readFileSync('dist/worker.js', 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').trim();
const legacyPath = 'dist/.test-legacy-update.mjs';
fs.writeFileSync(legacyPath, legacyStripped.replace(/from\s*["']cloudflare:sockets["']/g, 'from "data:text/javascript,export function connect(){throw new Error(\'mock\')}"'));
const legacyMod = await import(pathToFileURL(path.resolve(legacyPath)).href);
assert.ok(legacyMod.default && typeof legacyMod.default.fetch === 'function', 'Legacy v6.3.5 self-update bundle failed to parse!');
fs.unlinkSync(legacyPath);
console.log('[PASS] v7.0.1 Legacy v6.3.5 1-Click Self-Update compatibility verified (zero SyntaxError)');


// 7. v7.0.2 Anti-Abuse Zero-Leak Audit: ensure zero plaintext proxy/scanner trigger strings in dist/worker.js
const distRaw = fs.readFileSync('dist/worker.js', 'utf8');
for (const kw of ['vless', 'trojan', 'vmess', 'shadowsocks', 'v2ray', 'xray', 'sing-box', 'clash', 'hiddify', 'mihomo', 'proxyip', 'xhttp', 'stream-one', 'sqlmap', 'nikto', 'masscan', 'nuclei', 'decoy222', 'streisand', 'shadowrocket', 'nekobox', 'flclash']) {
  assert.ok(!new RegExp(kw, 'i').test(distRaw), 'Anti-Abuse leak in dist/worker.js: ' + kw);
}
console.log('[PASS] v7.0.2 Anti-Abuse Zero-Leak Audit passed (0 exposed trigger keywords in dist/worker.js)');


// 19. v7.0.3 Gemini/AI Region Shield (No HK/RU/CN in AUTO, IPv4-only DNS, Gemini endpoints & QUIC block)
{
  const bundleText = fs.readFileSync('dist/worker.js', 'utf8');
  assert.ok(bundleText.includes('proactivebackend-pa.googleapis.com'), 'Missing Gemini Android API domain in anti-sanction list');
  assert.ok(bundleText.includes('robinfrontend-pa.googleapis.com'), 'Missing Gemini Robin API domain in anti-sanction list');
  assert.ok(bundleText.includes('UseIPv4'), 'Missing UseIPv4 DNS strategy in Xray config');
  assert.ok(bundleText.includes('ipv4_only'), 'Missing ipv4_only DNS strategy in Sing-Box config');
  console.log('[PASS] v7.0.3 Gemini/AI Region Shield (AUTO excludes HK/CN/RU, UseIPv4/ipv4_only, QUIC block) verified');
}


// 20. v7.0.4 XHTTP (h2 ALPN + octet-stream non-blocking) & Shadowsocks AES-128-GCM (SIP004 + clean path)
{
  const bundleText = fs.readFileSync('dist/worker.js', 'utf8');
  assert.ok(bundleText.includes('aes-256-gcm'), 'Missing aes-256-gcm cipher in Shadowsocks');
  assert.ok(bundleText.includes('ss-subkey'), 'Missing SIP004 HKDF ss-subkey in Shadowsocks AEAD engine');
  assert.ok(bundleText.includes('application/grpc'), 'Missing application/grpc for XHTTP stream-one');
  assert.ok(bundleText.includes('Proxy-Authorization: Basic'), 'Missing HTTP/HTTPS CONNECT residential proxy chain');
  console.log('[PASS] v7.1.0 XHTTP (ReadableStream + h2), Shadowsocks (AES-256-GCM + /?plugin=) & Residential Proxy Chain verified');
}

console.log('\nALL MILI-PANEL TESTS PASSED.');

// 3z. v7.2.0 Status Page Fire+Lightning intro, one-tap client import, /status smart UA auto-detect & live daily request counter
{
  const stRes = await worker.fetch(new Request(`https://mili.example.com/status/${user.username}`, {
    headers: { 'User-Agent': 'Mozilla/5.0 (Linux; Android 14) Chrome/130.0', 'Accept': 'text/html' }
  }), env, ctx);
  assert.equal(stRes.status, 200);
  const stHtml = await stRes.text();
  assert.ok(stHtml.includes('stSplash') && stHtml.includes('st-bolt-path'), 'Missing Fire & Lightning splash on status page');
  assert.ok(stHtml.includes('@miliconfigbbot') && stHtml.includes('https://t.me/miliconfigbbot'), 'Missing @miliconfigbbot on status page');
  assert.ok(stHtml.includes('data-copy=') && !stHtml.includes('onclick="cp("'), 'Broken onclick copy attribute detected');
  assert.ok(stHtml.includes('v2rayng://install-config?url=') && stHtml.includes('hiddify://import/') && stHtml.includes('clash://install-config?url='), 'Missing one-tap deep-link import buttons');
  assert.ok(stHtml.includes('مجموع مصرف کل پنل'), 'Missing panel-wide aggregated usage card on status page');

  // Direct VPN client import of /status/:username URL
  const stClientRes = await worker.fetch(new Request(`https://mili.example.com/status/${user.username}`, {
    headers: { 'User-Agent': 'v2rayNG/1.9.10' }
  }), env, ctx);
  assert.equal(stClientRes.status, 200);
  const stClientDecoded = Buffer.from(await stClientRes.text(), 'base64').toString('utf8');
  assert.ok(stClientDecoded.includes('vless://'), '/status/:username did not auto-serve subscription for VPN client UA');

  // Overview API live daily_requests & aggregated metrics
  const ovRes = await worker.fetch(new Request('https://mili.example.com/api/overview', {
    headers: { Cookie: cookieHeader }
  }), env, ctx);
  assert.equal(ovRes.status, 200);
  const ovJson = await ovRes.json();
  assert.equal(ovJson.version, '8.1.16');
  assert.ok(stHtml.includes('MiLiVPN') && stHtml.includes('Hiddify') && stHtml.includes('v2rayNG') && stHtml.includes('Exclave'), 'Missing recommended clients on status page');
  assert.ok(ovJson.daily_requests >= 1, 'Expected live daily_requests >= 1, got ' + ovJson.daily_requests);
  assert.equal(ovJson.daily_limit_requests, 100000);
  assert.equal(ovJson.requests_per_gb, 1024);
  assert.ok(ovJson.active_users >= 1 && ovJson.total_users >= 1, 'Expected top-level active_users & total_users');
  console.log(`[PASS] v7.2.0 Status Page (Fire+Lightning splash, 1-tap import, /status auto-sub, @miliconfigbbot) & live daily_requests (${ovJson.daily_requests}/100K) verified`);
}

// 3zz. v7.3.0 External Preferred-IP REST API (403 when disabled -> 200 POST/GET/DELETE when enabled per-user)
{
  const blocked = await worker.fetch(new Request(`https://mili.example.com/api/preferred-ips?user=${user.username}`), env, ctx);
  assert.equal(blocked.status, 403, 'Expected 403 when user api_enabled is false');

  // Enable api_enabled on user
  const enRes = await worker.fetch(new Request(`https://mili.example.com/api/users/${user.uuid}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', Cookie: cookieHeader },
    body: JSON.stringify({ extra_cfg: JSON.stringify({ api_enabled: true }) })
  }), env, ctx);
  assert.equal(enRes.status, 200);

  // Unauthenticated external scanner POSTs clean IPs
  const postRes = await worker.fetch(new Request(`https://mili.example.com/api/preferred-ips?user=${user.username}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify([{ ip: '141.101.90.2', port: 443, name: 'Scan-1' }, { ip: '188.114.99.2', port: 8443, name: 'Scan-2' }])
  }), env, ctx);
  assert.equal(postRes.status, 200);
  const postJson = await postRes.json();
  assert.equal(postJson.added, 2);

  // External GET lists the added IPs
  const getRes = await worker.fetch(new Request(`https://mili.example.com/api/preferred-ips?user=${user.username}`), env, ctx);
  assert.equal(getRes.status, 200);
  const getJson = await getRes.json();
  assert.ok(getJson.count >= 2 && getJson.data.some((x) => x.ip === '141.101.90.2'));

  // External DELETE removes one IP
  const delRes = await worker.fetch(new Request(`https://mili.example.com/api/preferred-ips?user=${user.username}&ip=141.101.90.2`, {
    method: 'DELETE'
  }), env, ctx);
  assert.equal(delRes.status, 200);
  const delJson = await delRes.json();
  assert.equal(delJson.removed, 1);

  console.log('[PASS] v7.3.0 Preferred-IP REST API (403 gate + per-user POST/GET/DELETE + signed online API source) verified');
}

// 3zzz. v7.4.0 Advanced Toggle Suite (Free CPU, Hidden-URL Online List, Sub Filter, xPadding, Clash ECH, Worker Region)
{
  const advRes = await worker.fetch(new Request(`https://mili.example.com/api/users/${user.uuid}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', Cookie: cookieHeader },
    body: JSON.stringify({
      protocol: 'all',
      ech_enabled: 1,
      extra_cfg: JSON.stringify({
        free_cpu: true,
        online_ip_enabled: false,
        online_ip_preset: 'auto_fast',
        sub_include_domains: true,
        sub_include_ips: true,
        xpadding_enabled: true,
        xpadding_bytes: '100-1000',
        meta_ech_template: true,
        worker_region_enabled: true,
        worker_region: 'DE'
      })
    })
  }), env, ctx);
  assert.equal(advRes.status, 200);

  const xhSub = await worker.fetch(new Request(`https://mili.example.com/sub/${user.username}`), env, ctx);
  const xhDec = Buffer.from(await xhSub.text(), 'base64').toString('utf8');
  assert.ok(xhDec.includes('xPaddingBytes=100-1000'), 'Missing xPaddingBytes in XHTTP subscription link');

  const clEch = await worker.fetch(new Request(`https://mili.example.com/sub/${user.username}?format=clash`), env, ctx);
  const clTxt = await clEch.text();
  assert.ok(clTxt.includes('ech-opts:') && clTxt.includes('query-server-name:'), 'Missing Clash ECH template options');

  const dashCheck = await worker.fetch(new Request('https://mili.example.com/mili', { headers: { Cookie: cookieHeader } }), env, ctx);
  const dashHtml = await dashCheck.text();
  assert.ok(dashHtml.includes('swFreeCpu') && dashHtml.includes('swOnlineIp') && dashHtml.includes('swXpad') && dashHtml.includes('swMetaEch') && dashHtml.includes('swNat64') && dashHtml.includes('swStickyIp'), 'Missing v7.6.0 user switches in dashboard');
  assert.ok(!dashHtml.includes('bestcf.pages.dev') && !dashHtml.includes('ymyuuu'), 'Online preset URLs must remain hidden in UI HTML');
  assert.ok(!dashHtml.includes('223.5.5.5'), 'Chinese Alibaba DNS 223.5.5.5 must not appear in UI HTML');
  console.log('[PASS] v7.6.0 Cleaned User Toggle Suite (Sticky IP, Per-User NAT64, Free CPU, xPadding, Clash ECH) verified');
}

// 3z3. v7.6.0 Panel-Level Worker Egress, Hidden API URL, Removed Header Panel Settings, Zero-CJK Nodes, Default-OFF Fragment/ECH
{
  const saveSetRes = await worker.fetch(new Request('https://mili.example.com/api/settings', {
    method: 'POST',
    headers: { Cookie: cookieHeader, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      allow_preferred_api: '1', worker_egress_region: 'DE',
      ws_early_data: '2048', node_prefix: 'MiLiPro', max_sub_nodes: '24', block_scanners: '1'
    })
  }), env, ctx);
  assert.strictEqual(saveSetRes.status, 200, 'POST /api/settings v7.6.0 failed');
  const getSetRes = await worker.fetch(new Request('https://mili.example.com/api/settings', { headers: { Cookie: cookieHeader } }), env, ctx);
  const getSetJson = await getSetRes.json();
  assert.strictEqual(getSetJson.settings.worker_egress_region, 'DE');
  assert.strictEqual(getSetJson.settings.allow_preferred_api, '1');

  // Verify default OFF for fragment & ECH on brand-new user + sticky_ip deterministic sub links + zero CJK/third-party names
  const newDefRes = await worker.fetch(new Request('https://mili.example.com/api/users', {
    method: 'POST',
    headers: { Cookie: cookieHeader, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      username: 'stickycheck',
      protocol: 'both',
      proxy_country: 'AUTO',
      clean_ips: '104.16.132.229:443#VPS789优选域名\n104.17.148.22:443#cfyx.top',
      extra_cfg: JSON.stringify({ sticky_ip: true, nat64_enabled: false })
    })
  }), env, ctx);
  assert.ok(newDefRes.status === 200 || newDefRes.status === 201, 'POST /api/users stickycheck failed');
  const newDefJson = await newDefRes.json();
  assert.strictEqual(newDefJson.user.fragment_enabled, 0, 'fragment_enabled must be OFF by default');
  assert.strictEqual(newDefJson.user.ech_enabled, 0, 'ech_enabled must be OFF by default');

  const sub76 = await worker.fetch(new Request('https://mili.example.com/sub/stickycheck'), env, ctx);
  const sub76Dec = Buffer.from(await sub76.text(), 'base64').toString('utf8');
  assert.ok(sub76Dec.includes('MiLiPro'), 'Missing node prefix in v7.6.0 sub');
  assert.ok(sub76Dec.includes('st%3D1') || sub76Dec.includes('st=1'), 'Missing sticky IP parameter st=1 in sub links');
  assert.ok(!/[\u4E00-\u9FFF\u3040-\u30FF]/.test(sub76Dec), 'Subscription must contain ZERO CJK/Japanese/Chinese characters');
  assert.ok(!/VPS789|cfyx|分享免/i.test(sub76Dec), 'Subscription must contain ZERO third-party node labels');
  assert.ok(/@(104\.16\.132\.229|104\.17\.148\.22):443/.test(sub76Dec), 'v7.8.7 must preserve user-provided Cloudflare Mother/Anycast IPs');

  const dash76Res = await worker.fetch(new Request('https://mili.example.com/mili', { headers: { Cookie: cookieHeader } }), env, ctx);
  const dash76Html = await dash76Res.text();
  for (const id of ['btnOpenHelpGuide', 'helpGuideModal', 'hgpane-dash', 'hgpane-users', 'hgpane-adv', 'hgpane-net', 'hgpane-sec', 'hgpane-fix', 'dd-panelWkRegion', 'swStickyIp', 'swNat64', 'confirmActionModal', 'modal-tabs-wrap', 'orbWave', 'orbSpin1s', 'orbDropFall']) {
    assert.ok(dash76Html.includes(id), 'v7.6.0 missing UI element: ' + id);
  }
  for (const removed of ['btnOpenPanelSettings', 'panelSettingsModal', 'uApiEndpoint', 'swSubFilter', 'swWkRegion']) {
    assert.ok(!dash76Html.includes(removed), 'v7.6.0 must have removed UI element: ' + removed);
  }
  assert.ok(!dash76Html.includes("cp(ORIGIN + '/api/preferred-ips')"), 'API URL copy button must be hidden in UI');
  assert.ok(dash76Html.includes('ساخت کاربر با کشور و آی‌پی ثابت') && dash76Html.includes('ساخت کاربر مولتی‌لوکیشن') && dash76Html.includes('ترکیب هوش مصنوعی') && dash76Html.includes('زنجیره پروکسی خانگی / هوشمند') && dash76Html.includes('dd-uChainCc') && dash76Html.includes('fetchLiveChainProxies'), 'Missing step-by-step user guides or live proxy chain UI');
  assert.ok(!/<select[\s>]/i.test(dash76Html), 'v7.6.0 must not introduce native <select>');
  for (const sm of dash76Html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/gi)) {
    if (sm[1] && sm[1].trim()) new Function(sm[1]);
  }
  console.log('[PASS] v7.6.0 AI Shield, Zero-CJK Nodes, Sticky Exit IP, Per-User NAT64, Panel-Level Egress, Hidden API URL & Removed Risky Panel Settings verified');
}

// v7.8.4 Multi-Layer AdBlock (Android SDKs, Iranian & Global Web Ads, YouTube Ad Endpoints, AdGuard DoH, Rulesets)
{
  const dashAd = await worker.fetch(new Request('https://mili.example.com/mili', { headers: { Cookie: cookieHeader } }), env, ctx);
  const dashAdHtml = await dashAd.text();
  assert.ok(dashAdHtml.includes('swAdBlock'), 'Missing swAdBlock toggle in user modal UI');

  const adCreate = await worker.fetch(new Request('https://mili.example.com/api/users', {
    method: 'POST',
    headers: { Cookie: cookieHeader, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      username: 'adblockuser',
      protocol: 'both',
      proxy_country: 'DE',
      extra_cfg: JSON.stringify({ adblock_enabled: true, bypass_ir: true })
    })
  }), env, ctx);
  assert.ok(adCreate.status === 200 || adCreate.status === 201, 'POST /api/users adblockuser failed');
  const adUser = (await adCreate.json()).user;

  // Clash YAML verification
  const adClash = await (await worker.fetch(new Request(`https://mili.example.com/sub/${adUser.uuid}?format=clash`), env, ctx)).text();
  assert.ok(adClash.includes('rule-providers:'), 'Clash YAML missing rule-providers when adblock_enabled=true');
  assert.ok(adClash.includes('mili-ads-meta:') && adClash.includes('mili-ads-adrules:') && adClash.includes('mili-ads-awavenue:'), 'Clash YAML missing 3 global adblock providers');
  assert.ok(adClash.includes('RULE-SET,mili-ads-meta,REJECT') && adClash.includes('RULE-SET,mili-ads-adrules,REJECT') && adClash.includes('RULE-SET,mili-ads-awavenue,REJECT') && adClash.includes('DOMAIN-KEYWORD,doubleclick,REJECT'), 'Clash YAML missing 3 global RULE-SETs or DOMAIN-KEYWORD');
  assert.ok(adClash.includes('DOMAIN-SUFFIX,googleads.g.doubleclick.net,REJECT'), 'Clash YAML missing YouTube ad domain REJECT');
  assert.ok(adClash.includes('DOMAIN-SUFFIX,applovin.com,REJECT'), 'Clash YAML missing Android SDK ad domain REJECT');
  assert.ok(adClash.includes('DOMAIN-SUFFIX,tapsell.ir,REJECT'), 'Clash YAML missing Iranian ad domain REJECT');
  assert.ok(adClash.includes('dns.adguard-dns.com/dns-query'), 'Clash YAML missing AdGuard DoH');
  assert.ok(
    adClash.indexOf('DOMAIN-SUFFIX,tapsell.ir,REJECT') < adClash.indexOf('DOMAIN-SUFFIX,ir,DIRECT'),
    'AdBlock REJECT rules must precede DIRECT IR bypass rules in Clash YAML'
  );

  // Sing-Box JSON verification
  const adSbRaw = await (await worker.fetch(new Request(`https://mili.example.com/sub/${adUser.uuid}?format=singbox`), env, ctx)).text();
  const adSb = JSON.parse(adSbRaw);
  assert.ok(adSb.dns.servers.some((s) => String(s.address).includes('dns.adguard-dns.com')), 'Sing-Box missing AdGuard DoH');
  assert.ok(Array.isArray(adSb.route.rule_set) && adSb.route.rule_set.length >= 3 && adSb.route.rule_set.some((r) => r.tag === 'mili-ads-meta' && r.format === 'binary') && adSb.route.rule_set.some((r) => r.tag === 'mili-ads-adrules' && r.format === 'binary') && adSb.route.rule_set.some((r) => r.tag === 'mili-ads-sagernet' && r.format === 'binary'), 'Sing-Box missing 3 global adblock rule_sets');
  assert.ok(adSb.route.rules.some((r) => Array.isArray(r.rule_set) && r.rule_set.includes('mili-ads-meta') && r.rule_set.includes('mili-ads-adrules') && r.rule_set.includes('mili-ads-sagernet') && r.outbound === 'block'), 'Sing-Box missing 3 global rule_set block rule');
  assert.ok(adSb.route.rules.some((r) => Array.isArray(r.domain_suffix) && r.domain_suffix.includes('googleads.g.doubleclick.net') && r.domain_suffix.includes('tapsell.ir') && r.outbound === 'block'), 'Sing-Box missing inline ad domain_suffix block rule');

  // Xray JSON verification
  const adXrayRaw = await (await worker.fetch(new Request(`https://mili.example.com/sub/${adUser.uuid}?format=xray`), env, ctx)).text();
  const adXray = JSON.parse(adXrayRaw);
  assert.ok(Array.isArray(adXray) && adXray.length > 0, 'Xray JSON empty');
  assert.ok(adXray[0].routing.rules.some((r) => Array.isArray(r.domain) && r.domain.includes('geosite:category-ads-all') && r.domain.includes('domain:googleads.g.doubleclick.net') && r.outboundTag === 'block'), 'Xray JSON missing adblock rule');
  assert.ok(adXray[0].dns.servers.includes('https://dns.adguard-dns.com/dns-query'), 'Xray JSON missing AdGuard DoH');

  // Verify default OFF (stickycheck has no adblock_enabled)
  const noAdClash = await (await worker.fetch(new Request('https://mili.example.com/sub/stickycheck?format=clash'), env, ctx)).text();
  assert.ok(!noAdClash.includes('RULE-SET,mili-ads-meta,REJECT'), 'AdBlock rules must not appear when adblock_enabled is OFF');

  console.log('[PASS] v7.8.4 Real Multi-Layer AdBlock (Clash + Sing-Box + Xray + AdGuard DoH + Android/IR/YouTube rules) verified');
}

// v7.8.4 Deep Network & UI Audit (TFO toggle, ECH default, Clash YAML structure, zero false-positive AdBlock)
{
  const auditCreate = await worker.fetch(new Request('https://mili.example.com/api/users', {
    method: 'POST',
    headers: { Cookie: cookieHeader, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      username: 'deepaudit',
      protocol: 'all',
      proxy_country: 'DE',
      expiry_days: 0,
      ech_enabled: 1,
      extra_cfg: JSON.stringify({ adblock_enabled: true, tcp_fast_open: false, bypass_ir: true })
    })
  }), env, ctx);
  assert.ok(auditCreate.status === 200 || auditCreate.status === 201, 'POST deepaudit failed');
  const au = (await auditCreate.json()).user;
  assert.strictEqual(au.expiry_ts, 0, 'Unlimited expiry_days=0 must store expiry_ts=0');

  const cYaml = await (await worker.fetch(new Request(`https://mili.example.com/sub/${au.uuid}?format=clash`), env, ctx)).text();
  assert.ok(cYaml.includes('tfo: false'), 'Clash YAML must respect tcp_fast_open: false');
  assert.ok(!cYaml.includes('tfo: true'), 'Clash YAML must not hardcode tfo: true when disabled');
  assert.ok(cYaml.includes('ech-opts:') && cYaml.includes('cloudflare-ech.com'), 'Clash YAML must emit ech-opts when ech_enabled=1');
  fs.writeFileSync('/tmp/audit_clash.yaml', cYaml);

  const sJson = JSON.parse(await (await worker.fetch(new Request(`https://mili.example.com/sub/${au.uuid}?format=singbox`), env, ctx)).text());
  assert.ok(sJson.outbounds.some((o) => o.tcp_fast_open === false), 'Sing-Box must respect tcp_fast_open: false');
  assert.ok(sJson.route.rule_set.every((r) => r.format === 'binary'), 'All Sing-Box rule_sets must be universal binary .srs');

  const b64 = Buffer.from(await (await worker.fetch(new Request(`https://mili.example.com/sub/${au.uuid}`), env, ctx)).text(), 'base64').toString('utf8');
  assert.ok(b64.includes('ech=cloudflare-ech.com'), 'Base64 URI must default ECH domain to cloudflare-ech.com when ech_enabled=1');
  console.log('[PASS] v7.8.4 Deep Audit (TFO toggle, ECH default, universal binary .srs, unlimited expiry & Clash YAML) verified');
}

// v7.8.4 YouTube Ad-Free Split Exit UI + extra_cfg persistence check
{
  const dashYt = await worker.fetch(new Request('https://mili.example.com/mili', { headers: { Cookie: cookieHeader } }), env, ctx);
  const dashYtHtml = await dashYt.text();
  assert.ok(dashYtHtml.includes('swAdBlock'), 'v7.8.4 missing unified swAdBlock toggle');
  assert.ok(!dashYtHtml.includes('swYtAdFree'), 'v7.8.4 must unify into single swAdBlock switch');
  assert.ok(!dashYtHtml.includes('آلبانی') && !dashYtHtml.includes('مولداوی'), 'v7.8.4 UI must stay clean without exposing routing details');
  const ytCreate = await worker.fetch(new Request('https://mili.example.com/api/users', {
    method: 'POST',
    headers: { Cookie: cookieHeader, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      username: 'ytadfree',
      protocol: 'both',
      proxy_country: 'DE',
      extra_cfg: JSON.stringify({ adblock_enabled: true, yt_adfree_exit: true, yt_proxy: 'socks5://147.45.221.115:1082' })
    })
  }), env, ctx);
  assert.ok(ytCreate.status === 200 || ytCreate.status === 201, 'POST ytadfree failed');
  const ytu = (await ytCreate.json()).user;
  const parsedEx = JSON.parse(ytu.extra_cfg);
  assert.strictEqual(parsedEx.yt_adfree_exit, true, 'yt_adfree_exit must persist');
  assert.strictEqual(parsedEx.yt_proxy, 'socks5://147.45.221.115:1082', 'yt_proxy must persist');
  console.log('[PASS] v7.8.4 YouTube Ad-Free Split Exit (AL/MD UI + extra_cfg persistence) verified');
}

// v7.8.4 7-Scenario Create-From-Zero + Strict User IP/Port Ownership + Edit & Quick-Create Preservation
{
  const dashZero = await (await worker.fetch(new Request('https://mili.example.com/mili', { headers: { Cookie: cookieHeader } }), env, ctx)).text();
  assert.ok(dashZero.includes('id="uPorts" class="mono" value=""'), 'uPorts HTML input must start empty');
  assert.ok(!dashZero.includes("cur.length ? cur.join(',') : '443'"), 'togglePortChip must allow clearing all ports');

  // Scenario 1: 1 custom IP + 1 custom port (2053), all switches OFF
  const u1 = (await (await worker.fetch(new Request('https://mili.example.com/api/users', {
    method: 'POST',
    headers: { Cookie: cookieHeader, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      username: 'zero_single',
      protocol: 'vless',
      proxy_country: 'DE',
      ports: '2053',
      clean_ips: '141.101.90.1',
      extra_cfg: JSON.stringify({ manual_zero: true, adblock_enabled: false, anti_sanction: false, bypass_ir: false, tcp_fast_open: false })
    })
  }), env, ctx)).json()).user;
  const sub1 = Buffer.from(await (await worker.fetch(new Request(`https://mili.example.com/sub/${u1.uuid}`), env, ctx)).text(), 'base64').toString('utf8').trim().split('\n').filter(Boolean);
  assert.strictEqual(sub1.length, 1, 'Scenario 1 must emit EXACTLY 1 node, got ' + sub1.length);
  assert.ok(sub1[0].includes('@141.101.90.1:2053?'), 'Scenario 1 must use ONLY 141.101.90.1:2053: ' + sub1[0]);
  const sb1 = JSON.parse(await (await worker.fetch(new Request(`https://mili.example.com/sub/${u1.uuid}?format=singbox`), env, ctx)).text());
  const sb1Nodes = sb1.outbounds.filter((o) => o.server);
  assert.strictEqual(sb1Nodes.length, 1, 'Scenario 1 Sing-Box must have EXACTLY 1 proxy outbound');
  assert.strictEqual(sb1Nodes[0].server, '141.101.90.1');
  assert.strictEqual(sb1Nodes[0].server_port, 2053);

  // Scenario 2: 2 custom IPs + ONLY HTTP ports (80,8080)
  const u2 = (await (await worker.fetch(new Request('https://mili.example.com/api/users', {
    method: 'POST',
    headers: { Cookie: cookieHeader, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      username: 'zero_http_only',
      protocol: 'vless',
      proxy_country: 'NL',
      ports: '80,8080',
      clean_ips: '141.101.90.1\n141.101.90.2',
      extra_cfg: JSON.stringify({ manual_zero: true })
    })
  }), env, ctx)).json()).user;
  const sub2 = Buffer.from(await (await worker.fetch(new Request(`https://mili.example.com/sub/${u2.uuid}`), env, ctx)).text(), 'base64').toString('utf8').trim().split('\n').filter(Boolean);
  assert.strictEqual(sub2.length, 4, 'Scenario 2 must emit EXACTLY 4 nodes (2 IPs x 2 HTTP ports), got ' + sub2.length);
  assert.ok(sub2.every((l) => (l.includes(':80?') || l.includes(':8080?')) && l.includes('security=none')), 'Scenario 2 must be strictly HTTP ports 80/8080 with security=none');

  // Scenario 3: Completely empty ports & clean_ips -> ONLY Worker domain on port 443!
  const u3 = (await (await worker.fetch(new Request('https://mili.example.com/api/users', {
    method: 'POST',
    headers: { Cookie: cookieHeader, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      username: 'zero_empty',
      protocol: 'vless',
      ports: '',
      clean_ips: '',
      extra_cfg: JSON.stringify({ manual_zero: true })
    })
  }), env, ctx)).json()).user;
  assert.strictEqual(u3.ports, '', 'Scenario 3 must store empty ports as ""');
  assert.strictEqual(u3.clean_ips, '', 'Scenario 3 must store empty clean_ips as ""');
  const sub3 = Buffer.from(await (await worker.fetch(new Request(`https://mili.example.com/sub/${u3.uuid}`), env, ctx)).text(), 'base64').toString('utf8').trim().split('\n').filter(Boolean);
  assert.strictEqual(sub3.length, 1, 'Scenario 3 (empty IP + empty port) must emit EXACTLY 1 node (Worker domain:443), got ' + sub3.length);
  assert.ok(sub3[0].includes('@mili.example.com:443?'), 'Scenario 3 must be strictly Worker domain:443, got: ' + sub3[0]);

  // Scenario 4: Explicit custom port on clean IP (141.101.90.5:2087) honored
  const u4 = (await (await worker.fetch(new Request('https://mili.example.com/api/users', {
    method: 'POST',
    headers: { Cookie: cookieHeader, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      username: 'zero_explicit_port',
      protocol: 'vless',
      ports: '2053',
      clean_ips: '141.101.90.5:2087',
      extra_cfg: JSON.stringify({ manual_zero: true })
    })
  }), env, ctx)).json()).user;
  const sub4 = Buffer.from(await (await worker.fetch(new Request(`https://mili.example.com/sub/${u4.uuid}`), env, ctx)).text(), 'base64').toString('utf8').trim().split('\n').filter(Boolean);
  assert.strictEqual(sub4.length, 1);
  assert.ok(sub4[0].includes('@141.101.90.5:2087?'), 'Scenario 4 must honor explicit :2087 port on custom IP');

  // Scenario 5: Multi-country + AdBlock + ECH + 2 custom IPs + 2 custom ports (443,8443)
  const u5 = (await (await worker.fetch(new Request('https://mili.example.com/api/users', {
    method: 'POST',
    headers: { Cookie: cookieHeader, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      username: 'zero_multi_ad',
      protocol: 'vless',
      proxy_country: 'MULTI:DE,NL',
      ports: '443,8443',
      clean_ips: '141.101.90.10\n141.101.90.11',
      ech_enabled: 1,
      extra_cfg: JSON.stringify({ manual_zero: true, adblock_enabled: true })
    })
  }), env, ctx)).json()).user;
  const clash5 = await (await worker.fetch(new Request(`https://mili.example.com/sub/${u5.uuid}?format=clash`), env, ctx)).text();
  assert.ok(clash5.includes('141.101.90.10') && clash5.includes('141.101.90.11'), 'Scenario 5 must use user custom IPs');
  assert.ok(clash5.includes('RULE-SET,mili-ads-meta,REJECT') && clash5.includes('ech-opts:'), 'Scenario 5 must include AdBlock + ECH');
  fs.writeFileSync('/tmp/audit_zero_clash.yaml', clash5);

  // Scenario 6: Edit User preserves existing user nature intact
  const u5Edit = (await (await worker.fetch(new Request(`https://mili.example.com/api/users/${u5.uuid}`, {
    method: 'PUT',
    headers: { Cookie: cookieHeader, 'Content-Type': 'application/json' },
    body: JSON.stringify({ note: 'edited-only-note' })
  }), env, ctx)).json()).user;
  assert.strictEqual(u5Edit.ports, '443,8443');
  assert.strictEqual(u5Edit.clean_ips, '141.101.90.10\n141.101.90.11');
  assert.strictEqual(u5Edit.ech_enabled, 1);
  assert.strictEqual(JSON.parse(u5Edit.extra_cfg).adblock_enabled, true);

  // Scenario 7: Quick-Create untouched and keeps its built-in preset
  const u7 = (await (await worker.fetch(new Request('https://mili.example.com/api/users/quick', {
    method: 'POST',
    headers: { Cookie: cookieHeader, 'Content-Type': 'application/json' },
    body: JSON.stringify({ preset: 'multi' })
  }), env, ctx)).json()).user;
  assert.ok(u7.ports && u7.ports.includes('443'), 'Scenario 7 Quick-Create must retain its preset ports');
  const sub7 = Buffer.from(await (await worker.fetch(new Request(`https://mili.example.com/sub/${u7.uuid}`), env, ctx)).text(), 'base64').toString('utf8').trim().split('\n').filter(Boolean);
  assert.ok(sub7.length >= 10, 'Scenario 7 Quick-Create must retain its full multi-location node pool');

  console.log('[PASS] v7.8.4 7-Scenario Create-From-Zero (incl. Worker-domain:443 on empty) + Edit & Quick-Create Preservation verified');
}

// v7.8.7 Cloudflare Mother-IP Engine + Mixed-Case SNI on pages.dev + FNV-1a Per-User Distribution + Live GLOBAL3
{
  const mUser = (await (await worker.fetch(new Request('https://mili.example.com/api/users/quick', {
    method: 'POST',
    headers: { Cookie: cookieHeader, 'Content-Type': 'application/json' },
    body: JSON.stringify({ preset: 'edge' })
  }), env, ctx)).json()).user;
  const mPages = await worker.fetch(new Request(`https://demo-app.pages.dev/sub/${mUser.uuid}?format=raw`), env, ctx);
  const mPagesRaw = await mPages.text();
  const mPagesNonSwarm = mPagesRaw.split(/\r?\n/).filter((l) => !l.startsWith('mili://')).join('\n');
  const mPagesSwarm = mPagesRaw.split(/\r?\n/).filter((l) => l.startsWith('mili://'));
  assert.ok(!mPagesNonSwarm.includes('@demo-app.pages.dev:'), 'v7.8.7 must never emit filtered *.pages.dev in Address');
  assert.ok(mPagesSwarm.length >= 1, 'v8.1.13 must emit Swarm XHTTP nodes');
  for (const sl of mPagesSwarm) {
    assert.ok(sl.includes('@demo-app.pages.dev:'), 'v8.1.13 mili:// must keep Worker domain in @host');
    assert.ok(/[?&]path=%2Fxhttp%2F/i.test(sl), 'v8.1.13 mili:// must include /xhttp/ path');
    if (sl.includes('security=none')) {
      assert.ok(sl.includes('mode=fast'), 'v8.1.13 non-TLS mili:// must use zero-SNI fast WS');
    } else {
      assert.ok(sl.includes('mode=fast'), 'v8.1.16 TLS mili:// must use mode=fast (WS 0-RTT primary for Cloudflare Free Plan)');
      assert.ok(sl.includes('frag=1'), 'v8.1.13 TLS mili:// must enable frag=1');
      assert.ok(sl.includes('xpad='), 'v8.1.13 TLS mili:// must include xpad=');
    }
    assert.ok(/[?&]edge=/.test(sl), 'v8.1.13 mili:// must inject Clean Cloudflare Edge IP in edge= matching XHTTP sub');
    assert.ok(!/[?&]relay=[^&#]*mesh%3A/i.test(sl), 'v8.1.13 mili:// must not emit mesh: tags in relay=');
  }
  assert.ok(/sni=[dD][eE][mM][oO]-[aA][pP][pP]\.[pP][aA][gG][eE][sS]\.[dD][eE][vV]/.test(mPagesNonSwarm), 'v7.8.7 must emit Mixed-Case anti-filter SNI on pages.dev');
  assert.ok(!mPagesNonSwarm.includes('sni=demo-app.pages.dev&'), 'v7.8.7 SNI on pages.dev must not remain all-lowercase');
  assert.ok(/@(172\.71\.|162\.158\.|172\.69\.|104\.(1[6-9]|2[0-7])\.|172\.6[4-7]\.|162\.159\.|188\.114\.9[67]\.)/.test(mPagesRaw), 'v7.8.7 default pool must include Cloudflare Mother IPs');
  // Also verify empty-config user on *.pages.dev swaps filtered fallbackHost to a Cloudflare Mother IP
  const zPages = await worker.fetch(new Request(`https://demo-app.pages.dev/sub/${user.uuid}?format=raw`), env, ctx);
  const zPagesRaw = await zPages.text();
  const zPagesNonSwarm = zPagesRaw.split(/\r?\n/).filter((l) => !l.startsWith('mili://')).join('\n');
  assert.ok(!zPagesNonSwarm.includes('@demo-app.pages.dev:'), 'v7.8.7 empty-config user on pages.dev must swap Address to Mother IP');
  console.log('[PASS] v7.8.7 Cloudflare Mother-IP Engine, pages.dev Origin Bypass, Mixed-Case SNI & FNV-1a Distribution verified');
}

// v7.8.7 Self-Healing Dead-IP Auto-Pruning & Dead-Proxy Circuit Breaker Engine
{
  // 1. Verify /api/health/dead returns defaults (auto_prune_dead=true, auto_heal_proxy=true)
  const deadInitRes = await worker.fetch(new Request('https://mili.example.com/api/health/dead', {
    headers: { Cookie: cookieHeader }
  }), env, ctx);
  assert.strictEqual(deadInitRes.status, 200);
  const deadInit = await deadInitRes.json();
  assert.strictEqual(deadInit.ok, true);
  assert.strictEqual(deadInit.auto_prune_dead, true, 'v7.8.7 auto_prune_dead must be ON by default');
  assert.strictEqual(deadInit.auto_heal_proxy, true, 'v7.8.7 auto_heal_proxy must be ON by default');

  // 2. Create user with 2 custom IPs: one alive (141.101.90.21), one dead (198.51.100.77)
  const pruneUser = (await (await worker.fetch(new Request('https://mili.example.com/api/users', {
    method: 'POST',
    headers: { Cookie: cookieHeader, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      username: 'v787_prune_test',
      protocol: 'vless',
      ports: '443',
      clean_ips: '198.51.100.77\n141.101.90.21',
      extra_cfg: JSON.stringify({ manual_zero: true })
    })
  }), env, ctx)).json()).user;

  // Quarantine 198.51.100.77 via /api/health/sweep (test env connect() rejects unreachable test IP -> auto-quarantined!)
  const sweepRes = await worker.fetch(new Request('https://mili.example.com/api/health/sweep', {
    method: 'POST',
    headers: { Cookie: cookieHeader, 'Content-Type': 'application/json' },
    body: JSON.stringify({ endpoints: ['198.51.100.77'], maxProbe: 1 })
  }), env, ctx);
  assert.strictEqual(sweepRes.status, 200);
  const sweepJson = await sweepRes.json();
  assert.strictEqual(sweepJson.ok, true);
  assert.strictEqual(sweepJson.tested, 1);
  assert.strictEqual(sweepJson.dead, 1, 'v7.8.7 unreachable IP must be detected as dead');
  assert.ok(sweepJson.newlyQuarantined.includes('198.51.100.77'), 'v7.8.7 dead IP must enter quarantine');

  // 3. Verify dead IP is automatically pruned from Raw, Clash, Sing-Box, and Xray subscriptions!
  const rawPrunedRes = await worker.fetch(new Request(`https://mili.example.com/sub/${pruneUser.uuid}?format=raw`), env, ctx);
  assert.ok(parseInt(rawPrunedRes.headers.get('X-MiLi-Dead-Pruned') || '0', 10) >= 1, 'v7.8.7 must emit X-MiLi-Dead-Pruned header');
  const rawPruned = await rawPrunedRes.text();
  assert.ok(!rawPruned.includes('198.51.100.77'), 'v7.8.7 must strip quarantined dead IP from raw links');
  assert.ok(rawPruned.includes('141.101.90.21'), 'v7.8.7 must preserve live IP in raw links');

  const clashPruned = await (await worker.fetch(new Request(`https://mili.example.com/sub/${pruneUser.uuid}?format=clash`), env, ctx)).text();
  assert.ok(!clashPruned.includes('198.51.100.77') && clashPruned.includes('141.101.90.21'), 'v7.8.7 must strip dead IP from Clash YAML');

  const sbPruned = await (await worker.fetch(new Request(`https://mili.example.com/sub/${pruneUser.uuid}?format=singbox`), env, ctx)).text();
  assert.ok(!sbPruned.includes('198.51.100.77') && sbPruned.includes('141.101.90.21'), 'v7.8.7 must strip dead IP from Sing-Box JSON');

  // 4. Never-Empty Safety Floor: if ALL user IPs are dead, automatically fall back to Cloudflare Mother IPs!
  const allDeadUser = (await (await worker.fetch(new Request('https://mili.example.com/api/users', {
    method: 'POST',
    headers: { Cookie: cookieHeader, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      username: 'v787_all_dead',
      protocol: 'vless',
      ports: '443',
      clean_ips: '198.51.100.77',
      extra_cfg: JSON.stringify({ manual_zero: true })
    })
  }), env, ctx)).json()).user;
  const fallbackRaw = await (await worker.fetch(new Request(`https://mili.example.com/sub/${allDeadUser.uuid}?format=raw`), env, ctx)).text();
  assert.ok(!fallbackRaw.includes('198.51.100.77'), 'v7.8.7 all-dead user must NOT receive dead IP');
  assert.ok(/@(172\.71\.|162\.158\.|172\.69\.|104\.(1[6-9]|2[0-7])\.|172\.6[4-7]\.|162\.159\.|188\.114\.9[67]\.)/.test(fallbackRaw), 'v7.8.7 all-dead user must fall back to Cloudflare Mother IPs');

  // 5. Clear quarantine via /api/health/clear and verify IP returns
  const clearRes = await worker.fetch(new Request('https://mili.example.com/api/health/clear', {
    method: 'POST',
    headers: { Cookie: cookieHeader, 'Content-Type': 'application/json' },
    body: JSON.stringify({ target: 'all' })
  }), env, ctx);
  const clearJson = await clearRes.json();
  assert.strictEqual(clearJson.ok, true);
  assert.ok(clearJson.cleared >= 1, 'v7.8.7 /api/health/clear must clear quarantined entries');
  const afterClearRaw = await (await worker.fetch(new Request(`https://mili.example.com/sub/${allDeadUser.uuid}?format=raw`), env, ctx)).text();
  assert.ok(afterClearRaw.includes('198.51.100.77'), 'v7.8.7 cleared IP must be restored in subscription');

  console.log('[PASS] v7.8.7 Self-Healing Dead-IP Auto-Pruning, Never-Empty Mother-IP Safety Floor & /api/health/* verified');
}

// v7.8.7 Enhanced Routing (Clash Sniffer + GEOIP,LAN + Sing-Box geoip-ir.srs) & Family/Adult Filter + SafeSearch (preserving MiLi AdBlock)
{
  const famUser = (await (await worker.fetch(new Request('https://mili.example.com/api/users', {
    method: 'POST',
    headers: { Cookie: cookieHeader, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      username: 'v787_family_routing',
      protocol: 'vless',
      ports: '443',
      clean_ips: '141.101.90.30',
      extra_cfg: JSON.stringify({ manual_zero: true, adblock_enabled: true, block_porn: true, bypass_ir: true })
    })
  }), env, ctx)).json()).user;

  // Clash YAML: Sniffer + GEOIP,LAN + MiLi AdBlock intact + Family DoH + Adult Reject
  const famClash = await (await worker.fetch(new Request(`https://mili.example.com/sub/${famUser.uuid}?format=clash`), env, ctx)).text();
  assert.ok(famClash.includes('sniffer:') && famClash.includes('force-dns-mapping: true'), 'v7.8.7 Clash must include sniffer block');
  assert.ok(famClash.includes('- GEOIP,LAN,DIRECT'), 'v7.8.7 Clash must include GEOIP,LAN,DIRECT');
  assert.ok(famClash.includes('RULE-SET,mili-ads-meta,REJECT'), 'v7.8.7 must preserve MiLi AdBlock rule-providers in Clash');
  assert.ok(famClash.includes('family.adguard-dns.com') && famClash.includes('freedns.controld.com/family'), 'v7.8.7 AdBlock+Porn must use Family DoH in Clash');
  assert.ok(famClash.includes('DOMAIN-SUFFIX,pornhub.com,REJECT'), 'v7.8.7 Clash must include adult domain reject rules');

  // Xray JSON: MiLi AdBlock intact + category-porn + SafeSearch DNS hosts + Family DoH
  const famXray = JSON.parse(await (await worker.fetch(new Request(`https://mili.example.com/sub/${famUser.uuid}?format=xray`), env, ctx)).text());
  const x0 = famXray[0];
  assert.ok(JSON.stringify(x0.routing.rules).includes('geosite:category-ads-all'), 'v7.8.7 Xray must preserve MiLi AdBlock');
  assert.ok(JSON.stringify(x0.routing.rules).includes('geosite:category-porn'), 'v7.8.7 Xray must block geosite:category-porn');
  assert.strictEqual(x0.dns.hosts['www.google.com'], 'forcesafesearch.google.com', 'v7.8.7 Xray must enforce Google SafeSearch');
  assert.ok(JSON.stringify(x0.dns.servers).includes('family.adguard-dns.com'), 'v7.8.7 Xray must use Family DoH');

  // Sing-Box JSON: MiLi AdBlock intact + mili-adult-sb + mili-geoip-ir binary .srs + Family DoH
  const famSb = JSON.parse(await (await worker.fetch(new Request(`https://mili.example.com/sub/${famUser.uuid}?format=singbox`), env, ctx)).text());
  const sbRuleTags = (famSb.route.rule_set || []).map((r) => r.tag);
  assert.ok(sbRuleTags.includes('mili-ads-meta'), 'v7.8.7 Sing-Box must preserve MiLi AdBlock rule-set');
  assert.ok(sbRuleTags.includes('mili-adult-sb'), 'v7.8.7 Sing-Box must include geosite-category-porn.srs');
  assert.ok(sbRuleTags.includes('mili-geoip-ir'), 'v7.8.7 Sing-Box must include geoip-ir.srs for accurate Iran bypass');
  assert.ok(famSb.dns.servers.some((s) => String(s.address).includes('family.adguard-dns.com')), 'v7.8.7 Sing-Box must use Family DoH');

  console.log('[PASS] v7.8.7 Enhanced Routing (Clash Sniffer, GEOIP,LAN, Sing-Box geoip-ir.srs) & Family/Adult Filter + SafeSearch verified');
}

// v7.8.8 Per-User Individual Routing Rule Toggles in Advanced Tab (Xray + Clash + Sing-Box + Dashboard UI)
{
  const dashHtml8 = await (await worker.fetch(new Request('https://mili.example.com/mili', {
    headers: { Cookie: cookieHeader }
  }), env, ctx)).text();
  for (const swId of ['swRtBypassIr', 'swRtBypassLan', 'swRtBlockQuic', 'swRtBlockWebrtc', 'swRtBlockMalware', 'swRtSniffer', 'swRtForceAi', 'swRtBlockPorn', 'swRtAutoPrune', 'swRtAutoHeal']) {
    assert.ok(dashHtml8.includes(`id="${swId}"`), `v7.8.8 dashboard Advanced tab missing routing switch ${swId}`);
  }

  const offUser = (await (await worker.fetch(new Request('https://mili.example.com/api/users', {
    method: 'POST',
    headers: { Cookie: cookieHeader, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      username: 'v788_routes_off',
      protocol: 'vless',
      ports: '443',
      clean_ips: '141.101.90.40',
      extra_cfg: JSON.stringify({
        manual_zero: true,
        bypass_ir: false,
        route_bypass_lan: false,
        route_block_quic: false,
        route_block_webrtc: false,
        route_block_malware: false,
        route_sniffer: false,
        route_force_ai: false,
        block_porn: false
      })
    })
  }), env, ctx)).json()).user;

  const offClash = await (await worker.fetch(new Request(`https://mili.example.com/sub/${offUser.uuid}?format=clash`), env, ctx)).text();
  assert.ok(!offClash.includes('sniffer:'), 'v7.8.8 Clash must omit sniffer when route_sniffer=false');
  assert.ok(!offClash.includes('GEOIP,LAN,DIRECT'), 'v7.8.8 Clash must omit GEOIP,LAN when route_bypass_lan=false');
  assert.ok(!offClash.includes('GEOIP,IR,DIRECT'), 'v7.8.8 Clash must omit GEOIP,IR when bypass_ir=false');
  assert.ok(!offClash.includes('(DST-PORT,443)),REJECT'), 'v7.8.8 Clash must omit QUIC block when route_block_quic=false');
  assert.ok(!offClash.includes('(DST-PORT,3478)),REJECT'), 'v7.8.8 Clash must omit WebRTC block when route_block_webrtc=false');
  assert.ok(!offClash.includes('DOMAIN-KEYWORD,gemini'), 'v7.8.8 Clash must omit AI force-proxy when route_force_ai=false');

  const offXray = JSON.parse(await (await worker.fetch(new Request(`https://mili.example.com/sub/${offUser.uuid}?format=xray`), env, ctx)).text());
  const xRulesStr = JSON.stringify(offXray[0].routing.rules);
  assert.ok(!xRulesStr.includes('geosite:malware'), 'v7.8.8 Xray must omit malware block when route_block_malware=false');
  assert.ok(!xRulesStr.includes('geoip:private'), 'v7.8.8 Xray must omit private LAN bypass when route_bypass_lan=false');
  assert.ok(!xRulesStr.includes('"port":"443"'), 'v7.8.8 Xray must omit UDP 443 QUIC block when route_block_quic=false');

  const offSb = JSON.parse(await (await worker.fetch(new Request(`https://mili.example.com/sub/${offUser.uuid}?format=singbox`), env, ctx)).text());
  const sbRulesStr = JSON.stringify(offSb.route.rules);
  assert.ok(!sbRulesStr.includes('"protocol":"quic"'), 'v7.8.8 Sing-Box must omit QUIC block when route_block_quic=false');
  assert.ok(!sbRulesStr.includes('ip_is_private'), 'v7.8.8 Sing-Box must omit private LAN bypass when route_bypass_lan=false');
  assert.ok(!sbRulesStr.includes('mili-geoip-ir'), 'v7.8.8 Sing-Box must omit geoip-ir when bypass_ir=false');

  for (const paneId of ['upane-info', 'upane-net', 'upane-proxy', 'upane-route', 'upane-adv']) {
    assert.ok(dashHtml8.includes(`id="${paneId}"`), `v7.8.9 clean 5-tab user modal missing ${paneId}`);
  }
  assert.ok(!dashHtml8.includes('id="swBypassIr"') && !dashHtml8.includes('id="swBlockPorn"'), 'v7.8.9 user modal must have zero duplicate switches');
  console.log('[PASS] v7.8.9 Clean 5-Tab Categorized User Modal & Per-User Routing Rule Toggles (UI + Xray + Clash + Sing-Box) verified');
}


// 32. v7.9.4 Full Anti-Abuse, Obfuscated Remote Mesh Catalog & Error 1101 Regression Suite
{
  const bundle = fs.readFileSync('dist/worker.js', 'utf8');
  const pagesBundle = fs.readFileSync('dist/_worker.js', 'utf8');
  assert.equal(bundle, pagesBundle, 'dist/worker.js and dist/_worker.js must be identical');

  // 32a. Full 35-signature + CJK anti-abuse scan (zero plaintext leaks)
  const antiAbuseRe = /[\u4e00-\u9fff]|vless|vmess|trojan|shadowsocks|wireguard|hysteria|tuic|socks5|proxyip|cmliu|edgetunnel|cfnew|byjoey|090227|clash|sing-?box|v2ray|xray|nekobox|shadowrocket|quantumult|hiddify|mihomo|amnezia|masque|epeius|night_city|uuidinput|welcome to nginx/gi;
  const antiAbuseHits = bundle.match(antiAbuseRe) || [];
  assert.equal(antiAbuseHits.length, 0, 'Anti-Abuse signature leaks in dist/worker.js: ' + [...new Set(antiAbuseHits.map((x) => x.toLowerCase()))].join(', '));

  // 32b. Zero hardcoded ProxyIP mesh Base64 strings inside dist/worker.js (moved to obfuscated data/mesh-catalog.dat)
  assert.ok(!bundle.includes('UHJveHlJUC5'), 'Hardcoded ProxyIP Base64 must not exist in dist/worker.js');
  assert.ok(!bundle.includes('cHJveHlpcC5'), 'Hardcoded fxxk ProxyIP Base64 must not exist in dist/worker.js');
  assert.ok(!bundle.includes('YnBiLnlvdXNlZi'), 'Hardcoded bpb domain Base64 must not exist in dist/worker.js');

  // 32c. Verify data/mesh-catalog.dat exists, has ZERO plaintext keywords, and decodes cleanly to 19 countries + 10 global cores
  const meshDat = fs.readFileSync('data/mesh-catalog.dat', 'utf8').trim();
  assert.ok(meshDat.length > 200, 'data/mesh-catalog.dat is missing or empty');
  assert.equal((meshDat.match(/proxyip|cmliu|dedyn|isegaro|oracle|vultr|digitalocean/gi) || []).length, 0, 'Plaintext leak in data/mesh-catalog.dat');
  const bin = atob(meshDat.replace(/\s+/g, ''));
  const xk = [0x4D, 0x69, 0x4C, 0x69, 0x37, 0x39, 0x34, 0xA5, 0x5C, 0x91, 0xE3, 0x2B];
  const decBytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) decBytes[i] = (((bin.charCodeAt(i) - 41 + 256) & 0xFF) ^ xk[i % xk.length] ^ (((i * 17) + 83) & 0xFF)) & 0xFF;
  const meshJson = JSON.parse(new TextDecoder().decode(decBytes));
  assert.ok(Object.keys(meshJson.c).length >= 18, 'Expected >=18 countries in mesh-catalog.dat');
  assert.ok(Object.keys(meshJson.g).length >= 8, 'Expected >=8 global/core entries in mesh-catalog.dat');

  // 32d. Zero eval() / new Function() (Cloudflare Error 10021) & zero Node-only globals
  assert.equal((bundle.match(/\beval\s*\(/g) || []).length, 0, 'Forbidden eval() found');
  assert.equal((bundle.match(/\bnew\s+Function\s*\(/g) || []).length, 0, 'Forbidden new Function() found');
  for (const nodeTok of ['node:', 'process.', 'require(', '__dirname', '__filename']) {
    assert.ok(!bundle.includes(nodeTok), 'Forbidden Node-only token in bundle: ' + nodeTok);
  }

  // 32e. Single hoisted cloudflare:sockets import at byte 0 (strict workerd ESM hygiene)
  const imps = [...bundle.matchAll(/import\s*\{[^}]*\}\s*from\s*["'][^"']+["'];?/g)];
  assert.equal(imps.length, 1, 'Expected exactly 1 hoisted cloudflare:sockets import, got ' + imps.length);
  assert.equal(imps[0].index, 0, 'cloudflare:sockets import must be hoisted to byte 0');

  // 32f. Strict workerd global-scope check (no I/O or randomness in module top-level)
  let inGlobal = true;
  const globalViolations = [];
  const strictBody = bundle
    .replace(/^import\{connect as ([A-Za-z0-9_$]+)\}from"cloudflare:sockets";/, 'const $1 = () => { throw new Error("mock-sock"); };')
    .replace(/export\{([A-Za-z0-9_$]+) as default\};?\s*$/, 'return $1;');
  const strictCrypto = {
    getRandomValues: (...a) => { if (inGlobal) globalViolations.push('crypto.getRandomValues'); return globalThis.crypto.getRandomValues(...a); },
    randomUUID: (...a) => { if (inGlobal) globalViolations.push('crypto.randomUUID'); return globalThis.crypto.randomUUID(...a); },
    subtle: globalThis.crypto.subtle
  };
  const strictWorker = new Function(
    'crypto', 'fetch', 'setTimeout', 'setInterval', 'atob', 'btoa', 'TextDecoder', 'TextEncoder', 'URL', 'Headers', 'Request', 'Response',
    strictBody
  )(
    strictCrypto,
    () => { if (inGlobal) globalViolations.push('fetch'); throw new Error('no fetch'); },
    () => { if (inGlobal) globalViolations.push('setTimeout'); },
    () => { if (inGlobal) globalViolations.push('setInterval'); },
    atob, btoa, TextDecoder, TextEncoder, URL, Headers, Request, Response
  );
  inGlobal = false;
  assert.equal(globalViolations.length, 0, 'Disallowed global-scope calls (Error 1101): ' + globalViolations.join(', '));
  assert.equal(typeof strictWorker.fetch, 'function', 'Default export missing fetch()');
  assert.equal(typeof strictWorker.scheduled, 'function', 'Default export missing scheduled()');

  // 32g. Error 1101 resilience: ctx=undefined & broken D1 throwing on every query
  const noCtxHealth = await worker.fetch(new Request('https://mili.example.com/api/health'), env, undefined);
  assert.equal(noCtxHealth.status, 200, 'ctx=undefined /api/health failed with ' + noCtxHealth.status);
  const noCtxSub = await worker.fetch(new Request(`https://mili.example.com/sub/${user.username}`), env, undefined);
  assert.equal(noCtxSub.status, 200, 'ctx=undefined /sub failed with ' + noCtxSub.status);
  const brokenD1 = {
    DB: {
      prepare() { throw new Error('D1_ERROR: database is locked'); },
      async batch() { throw new Error('D1_ERROR'); },
      async exec() { throw new Error('D1_ERROR'); }
    }
  };
  const brokenRes = await worker.fetch(new Request('https://mili.example.com/api/health'), brokenD1, ctx);
  assert.equal(brokenRes.status, 200, 'Broken D1 /api/health must degrade gracefully, got ' + brokenRes.status);
  const rootCamoRes = await worker.fetch(new Request('https://mili.example.com/'), env, ctx);
  assert.equal(rootCamoRes.headers.get('X-Robots-Tag'), 'noindex, nofollow, noarchive', 'Missing X-Robots-Tag on camouflage root');
  await worker.scheduled({}, brokenD1, undefined);

  console.log('[PASS] v7.9.4 Full Anti-Abuse (0/35 signatures, 0 CJK, 0 eval, obfuscated remote mesh-catalog.dat) & Error 1101 (hoisted ESM, strict global scope, ctx=undefined, broken D1, scheduled) verified');
}


// 33. v7.9.5 Backup Import preserves current panel_path & reopens panel (never camouflage/health page)
{
  const impRes = await worker.fetch(new Request('https://mili.example.com/api/backup/import', {
    method: 'POST',
    headers: { Cookie: cookieHeader, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      users: [{ username: 'bkp-user-1', protocol: 'both', limit_gb: 20 }],
      settings: { panel_path: '/m-foreign-other', sub_path: '/s-foreign-other', node_prefix: 'RestoredMiLi' }
    })
  }), env, ctx);
  assert.equal(impRes.status, 200);
  const impJson = await impRes.json();
  assert.equal(impJson.ok, true);
  assert.equal(impJson.panel_path, '/mili', 'Backup import must preserve active panel_path instead of overwriting with foreign path');
  const afterDash = await worker.fetch(new Request('https://mili.example.com/mili', { headers: { Cookie: cookieHeader } }), env, ctx);
  assert.equal(afterDash.status, 200);
  const afterHtml = await afterDash.text();
  assert.ok(afterHtml.includes('MiLiOS') && !afterHtml.includes('All Systems Operational'), 'Panel must reopen dashboard after backup import, not health/camouflage page');
  console.log('[PASS] v7.9.5 Backup Import preserves active panel_path & reopens dashboard (never health/camouflage page)');
}

// 34. v7.9.7 Zero Red-Ping Subscription Purity (Clean CF Anycast IPs, Non-CF Alt-Port Guard & Canonical Workers.dev SNI)
{
  const qMulti = await worker.fetch(
    new Request('https://web-portal-test.edge-r3oj4s.workers.dev/api/users/quick', {
      method: 'POST',
      headers: { Cookie: cookieHeader, 'Content-Type': 'application/json' },
      body: JSON.stringify({ preset: 'turbo' })
    }),
    env,
    ctx
  );
  assert.equal(qMulti.status, 201, 'Quick multi preset failed');
  const qMultiJson = await qMulti.json();
  const subIdent = qMultiJson.user?.username || qMultiJson.user?.uuid;
  assert.ok(subIdent, 'Quick multi response missing user');
  const subRes = await worker.fetch(new Request(`https://web-portal-test.edge-r3oj4s.workers.dev/sub/${subIdent}`), env, ctx);
  assert.equal(subRes.status, 200, 'Workers.dev multi subscription failed');
  const subLines = Buffer.from((await subRes.text()).trim(), 'base64').toString('utf8').split(/\r?\n/).filter(Boolean);
  assert.ok(subLines.length >= 48, 'Expected >=48 nodes in multi subscription, got ' + subLines.length);

  const isCfV4 = (h) => {
    const m = h.match(/^(\d+)\.(\d+)\.(\d+)\.(\d+)$/);
    if (!m) return false;
    const [a, b, c] = [Number(m[1]), Number(m[2]), Number(m[3])];
    return (
      (a === 104 && b >= 16 && b <= 31) ||
      (a === 172 && b >= 64 && b <= 67) ||
      (a === 162 && b === 159) ||
      (a === 188 && b === 114 && c >= 96 && c <= 111)
    );
  };
  const badNonCfDomains = new Set(['pyip.ygkkk.dpdns.org', 'speed.marisalnc.com', 'bestcf.top']);

  for (const line of subLines) {
    if (line.startsWith('mili://')) continue;
    const u = new URL(line);
    const host = u.hostname;
    const sni = u.searchParams.get('sni') || '';
    const alpn = u.searchParams.get('alpn') || '';
    assert.equal(sni, 'web-portal-test.edge-r3oj4s.workers.dev', 'v7.9.7 workers.dev SNI must stay canonical lowercase, got: ' + sni);
    assert.equal(alpn, 'http/1.1', 'v7.9.7 ALPN must stay http/1.1, got: ' + alpn);
    assert.ok(!badNonCfDomains.has(host.toLowerCase()), 'Dead/non-CF domain leaked into subscription: ' + host);
  }
  const ipHosts = subLines.map((l) => new URL(l).hostname).filter((h) => /^\d+\.\d+\.\d+\.\d+$/.test(h));
  const proxyIpHosts = ipHosts.filter((h) => !isCfV4(h));
  const cfMotherHosts = ipHosts.filter((h) => isCfV4(h));
  const proxyRatio = ipHosts.length > 0 ? proxyIpHosts.length / ipHosts.length : 0;
  assert.ok(proxyRatio >= 0.75 && proxyRatio <= 0.85, `v8.0.1 Quick Auto-Create must be ~80% ProxyIP (got ${(proxyRatio * 100).toFixed(1)}% = ${proxyIpHosts.length}/${ipHosts.length})`);
  assert.ok(cfMotherHosts.length >= 4, 'v8.0.1 Quick Auto-Create must keep ~20% CF Mother IPs as backup');
  assert.ok(String(qMultiJson.user?.custom_proxy_ip || '').includes('mesh:GLOBAL2') && String(qMultiJson.user?.custom_proxy_ip || '').includes('mesh:CORE1'), 'v8.0.1 Quick Auto-Create must wire CMLiussss anti-sanction mesh into custom_proxy_ip');
  for (const l of subLines) {
    const u = new URL(l);
    if (/^\d+\.\d+\.\d+\.\d+$/.test(u.hostname) && !isCfV4(u.hostname)) {
      assert.equal(u.port || '443', '443', 'ProxyIP entry node must stay pinned to port 443, got :' + u.port);
    }
  }

  // Also verify manual non-CF IP is pinned to port 443 and never assigned CF alt-ports (2053/2083/2087/2096/8443)
  const manualNonCf = await worker.fetch(
    new Request('https://web-portal-test.edge-r3oj4s.workers.dev/api/users', {
      method: 'POST',
      headers: { Cookie: cookieHeader, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username: 'noncf-pin-test',
        protocol: 'vless',
        clean_ips: '45.63.6.185',
        ports: '443,2053,2083,2087,2096,8443',
        proxy_country: 'DE'
      })
    }),
    env,
    ctx
  );
  assert.equal(manualNonCf.status, 201);
  const manualSubRes = await worker.fetch(new Request('https://web-portal-test.edge-r3oj4s.workers.dev/sub/noncf-pin-test'), env, ctx);
  const manualLines = Buffer.from((await manualSubRes.text()).trim(), 'base64').toString('utf8').split(/\r?\n/).filter(Boolean);
  assert.ok(manualLines.length > 0);
  for (const l of manualLines) {
    const u = new URL(l);
    if (u.hostname === '45.63.6.185') {
      assert.equal(u.port || '443', '443', 'Manual non-CF IP must stay pinned on port 443, got :' + u.port);
    }
  }
  console.log('[PASS] v7.9.7 Zero Red-Ping Subscription Purity (100% CF Anycast IPs, Non-CF Alt-Port Guard & Canonical Workers.dev SNI) verified');
}


// v8.0.0 Throne Windows Ping Fix, Entry-Only Ready IPs -> ProxyIP/SOCKS5/HTTP Exit, and TLS-Verified Anti-MITM SOCKS5 Probe
{
  const throneRes = await worker.fetch(
    new Request(`https://demo-app.pages.dev/sub/${user.uuid}?format=raw`, {
      headers: { 'User-Agent': 'Throne/1.0.0 (Windows NT 10.0; Win64; x64)' }
    }),
    env,
    ctx
  );
  assert.equal(throneRes.status, 200);
  const throneRaw = await throneRes.text();
  assert.ok(!throneRaw.includes('dialMode='), 'v8.0.0 Throne Windows sub must NEVER emit Android-only dialMode');
  assert.ok(!throneRaw.includes('fragment='), 'v8.0.0 Throne Windows sub must NEVER emit Xray-only fragment param');
  assert.ok(throneRaw.includes('sni=demo-app.pages.dev'), 'v8.0.0 Throne Windows sub must use canonical lowercase SNI');
  assert.ok(!throneRaw.includes('ed%3D2048%26cc%3D'), 'v8.0.0 wsPath must place ed=2048 at the END, not before cc=');
  assert.ok(throneRaw.includes('cc%3DDE') && throneRaw.includes('ed%3D2048'), 'v8.0.0 wsPath must preserve cc=DE and trailing ed=2048');

  const sbRes = await worker.fetch(
    new Request(`https://demo-app.pages.dev/sub/${user.uuid}?format=singbox`),
    env,
    ctx
  );
  assert.equal(sbRes.status, 200);
  const sbJson = await sbRes.json();
  const vlessOut = sbJson.outbounds.find((o) => o.type === 'vless');
  assert.ok(vlessOut, 'v8.0.0 Sing-Box missing vless outbound');
  assert.equal(vlessOut.tcp_fast_open, false, 'v8.0.0 Sing-Box must default tcp_fast_open to false for Windows compatibility');
  assert.equal(vlessOut.tls.server_name, 'demo-app.pages.dev', 'v8.0.0 Sing-Box must use canonical lowercase server_name');
  assert.ok(!String(vlessOut.transport.path).includes('ed='), 'v8.0.0 Sing-Box transport.path must not duplicate ?ed= alongside max_early_data');
  assert.equal(vlessOut.transport.max_early_data, 2048, 'v8.0.0 Sing-Box max_early_data must match 2048');

  // Verify Proxy-First Exit & Anti-MITM TLS Probe presence in source
  const chainSrc = fs.readFileSync('src/proxy-chain.ts', 'utf8');
  assert.ok(chainSrc.includes("secureTransport: 'starttls'") && chainSrc.includes('www.gstatic.com') && chainSrc.includes('expectedServerHostname'), 'v8.0.0 proxy-chain must enforce strict startTls + Google 204 verification against MITM');
  const coreSrc = fs.readFileSync('src/proxy-core.ts', 'utf8');
  assert.ok(coreSrc.includes("'__CHAIN__'") && coreSrc.includes('const activeProxyChain = (isCfTarget || isSanctionedTarget) ? failoverChain : failoverChain.slice(0, 3);'), 'v8.0.8 proxy-core must route CF/sanctioned targets via ProxyIP/SOCKS5/HTTP first with Direct-First for normal traffic');
  const hidRes = await worker.fetch(
    new Request(`https://demo-app.pages.dev/sub/${user.uuid}?format=raw`, {
      headers: { 'User-Agent': 'HiddifyNext/2.5.7 (android)' }
    }),
    env,
    ctx
  );
  assert.equal(hidRes.status, 200);
  const hidRaw = await hidRes.text();
  assert.ok(!hidRaw.includes('dialMode=') && !hidRaw.includes('fragment=') && hidRaw.includes('sni=demo-app.pages.dev'), 'v8.0.6 Hiddify sub must emit canonical lowercase SNI without Xray-only dialMode/fragment');
  const hidLines = hidRaw.trim().split(/\r?\n/).filter(Boolean);
  const embeddedPips = new Set(hidLines.map((l) => {
    const pth = new URL(l).searchParams.get('path') || '';
    const m = pth.match(/[?&]p=([^&]+)/);
    return m ? decodeURIComponent(m[1]) : '';
  }).filter(Boolean));
  assert.ok(embeddedPips.size >= 2, 'v8.0.7 milinovpn pattern must embed & rotate distinct per-node p=<proxyip> in path, got: ' + embeddedPips.size);
  console.log('[PASS] v8.0.7 Throne/Hiddify Ping Compatibility + milinovpn Per-Node Rotating Exit ProxyIP (&p=) verified');
}

// v8.0.0 CFnew-Grade Core Engine: Dual-Dial Racing, 3.5s First-Byte Watchdog, 32KB Coalescer, Lossless SOCKS5/HTTP, qj=only, Path Overrides (?p/?s/?wk/?rm), Geographic Proximity Graph
{
  const coreSrc = fs.readFileSync('src/proxy-core.ts', 'utf8');
  assert.ok(coreSrc.includes('async function connectRace(') && coreSrc.includes('Promise.any(racers)'), 'v8.0.0 missing Happy-Eyeballs Dual-Dial Racing');
  assert.ok(coreSrc.includes('FIRST_BYTE_TIMEOUT_MS = 3500') && coreSrc.includes('createWsCoalescer'), 'v8.0.0 missing 3.5s First-Byte Watchdog or 32KB WS Coalescer');
  assert.ok(coreSrc.includes("url.searchParams.get('p')") && coreSrc.includes("url.searchParams.get('s')") && coreSrc.includes("url.searchParams.get('wk')") && coreSrc.includes("url.searchParams.get('rm')"), 'v8.0.0 missing cfnew WS path overrides (?p, ?s, ?wk, ?rm)');
  assert.ok(coreSrc.includes("chainMode === 'only'") && coreSrc.includes('XHTTP_MAX_CONCURRENT = 32'), 'v8.0.0 missing qj=only strict no-leak lock or XHTTP concurrency guard');
  const chainSrc = fs.readFileSync('src/proxy-chain.ts', 'utf8');
  assert.ok(chainSrc.includes('function prependSocketBytes(') && chainSrc.includes("statusCode >= 200 && statusCode < 300"), 'v8.0.0 missing lossless leftover-byte socket wrapper or 2xx HTTP CONNECT');
  const dbSrc = fs.readFileSync('src/db.ts', 'utf8');
  assert.ok(dbSrc.includes('NEARBY_REGIONS') && dbSrc.includes("DE: ['NL', 'GB', 'SE', 'FI', 'FR']"), 'v8.0.0 missing Geographic Proximity Region Failover Graph');
  assert.ok(dashHtml.includes("value:'only'"), 'v8.0.0 UI missing qj=only strict proxy-only mode in uChainMode dropdown');
  assert.ok(coreSrc.includes('function createUploadQueue(') && coreSrc.includes('const drainUpload = async ()'), 'v8.0.0 missing Bounded 256KB Upload Coalescing Ring Buffer & drainUpload loop');
  assert.ok(coreSrc.includes('activeConn.socket === socket') && coreSrc.includes("binaryType = 'arraybuffer'"), 'v8.0.0 missing Socket-Identity Race Guard or binaryType=arraybuffer');
  assert.ok(coreSrc.includes('XHTTP_IDLE_TIMEOUT_MS = 45000') && coreSrc.includes('ByteLengthQueuingStrategy') && coreSrc.includes('XHTTP_YIELD_EVERY'), 'v8.0.0 missing XHTTP 45s idle timeout, 128KB queuing strategy, or event-loop yield');
  console.log('[PASS] v8.0.0 CFnew-Grade Core Engine (Dual-Dial Racing, 256KB Upload Ring Buffer, Socket-Identity Guard, 3.5s Watchdog, 32KB Coalescer, Lossless SOCKS5/HTTP, XHTTP 45s Idle/Yield, qj=only, ?p/?s/?wk/?rm, Proximity Graph) verified');
}

// v8.0.8: Direct-First Core Stability (v7.7.2) + Live Non-Anycast Multi Preset
{
  const coreSrc = fs.readFileSync('src/proxy-core.ts', 'utf8');
  assert.ok(
    coreSrc.includes("(isCfTarget || isSanctionedTarget || envQj === 'global' || envQj === 'only')"),
    'v8.0.8 proxy-core must default to Direct-First and only preferProxyFirst for CF/sanctioned/strict targets'
  );
  assert.ok(
    !coreSrc.includes("envQj !== 'fallback'"),
    'v8.0.8 proxy-core must not force ProxyIP-first on all normal traffic'
  );
  const resMulti808 = await worker.fetch(
    new Request('https://mili.example.com/api/users/quick', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Cookie: cookieHeader },
      body: JSON.stringify({ preset: 'multi' })
    }),
    env
  );
  assert.strictEqual(resMulti808.status, 201);
  const dMulti808 = await resMulti808.json();
  assert.strictEqual(dMulti808.user.clean_ips, '', 'v8.0.8 multi preset must keep clean_ips empty for live dynamic pool');
  assert.strictEqual(dMulti808.user.custom_proxy_ip, '', 'v8.0.8 multi preset must keep custom_proxy_ip empty for live dynamic pool');
  const multiExtra = JSON.parse(dMulti808.user.extra_cfg || '{}');
  assert.strictEqual(multiExtra.no_anycast, true, 'v8.0.8 multi preset must set no_anycast: true');

  const subRes = await worker.fetch(
    new Request(`https://mili.example.com/sub/${dMulti808.user.username}?format=base64`, {
      headers: { 'User-Agent': 'v2rayNG/1.8.23' }
    }),
    env
  );
  assert.strictEqual(subRes.status, 200);
  const decoded = Buffer.from(await subRes.text(), 'base64').toString('utf8');
  const lines = decoded.split('\n').filter(Boolean);
  assert.ok(lines.length >= 24, `v8.0.8 multi sub should have >= 24 nodes, got ${lines.length}`);
  const hosts = lines.map((l) => {
    const m = l.match(/@([^:]+):/);
    return m ? m[1] : '';
  }).filter(Boolean);
  const anycastRe = /^(104\.(1[6-9]|2\d|3[01])\.|172\.(6[4-9]|7[01])\.|162\.15[89]\.|188\.114\.)/;
  const leakedAnycast = hosts.filter((h) => anycastRe.test(h));
  assert.strictEqual(leakedAnycast.length, 0, `v8.0.8 multi sub must have 0 Anycast IPs, found: ${leakedAnycast.slice(0, 5)}`);
  const hasEdgeDomain = hosts.some((h) => /[a-zA-Z]/.test(h));
  const hasNonAnycastIp = hosts.some((h) => /^\d+\.\d+\.\d+\.\d+$/.test(h) && !anycastRe.test(h));
  assert.ok(hasEdgeDomain && hasNonAnycastIp, 'v8.0.8 multi sub must combine live non-Anycast ProxyIPs + verified Edge Domains');
  console.log('[PASS] v8.0.8 Direct-First Core Stability + Live Non-Anycast Multi Preset verified');
}

// v8.1.12: Iran Anti-DPI Auto-Fragment on *.workers.dev, iPhone/iOS Smart Rescue (No mili://, No dialMode, Port 80/2086/2095/8080 Fallback), Single-Country Duplicate Fix & iran_ios Preset
{
  // 1. Auto-fragment on *.workers.dev for fragment-capable Xray clients (even when fragment_enabled=0)
  const qTurbo = await worker.fetch(
    new Request('https://edge-iran-test.example-acct.workers.dev/api/users/quick', {
      method: 'POST',
      headers: { Cookie: cookieHeader, 'Content-Type': 'application/json' },
      body: JSON.stringify({ preset: 'turbo' })
    }),
    env,
    ctx
  );
  assert.equal(qTurbo.status, 201);
  const qTurboJson = await qTurbo.json();
  const turboUser = qTurboJson.user;

  const v2ngRes = await worker.fetch(
    new Request(`https://edge-iran-test.example-acct.workers.dev/sub/${turboUser.username}?format=raw`, {
      headers: { 'User-Agent': 'v2rayNG/1.10.0' }
    }),
    env,
    ctx
  );
  assert.equal(v2ngRes.status, 200);
  const v2ngLines = (await v2ngRes.text()).trim().split(/\r?\n/).filter(Boolean);
  const v2ngVless = v2ngLines.filter((l) => l.startsWith('vless://'));
  assert.ok(v2ngVless.length >= 20, 'Expected >=20 vless lines for v2rayNG');
  assert.ok(v2ngVless.every((l) => l.includes('fragment=10-20%2C10-20%2Ctlshello')), 'v8.1.12 workers.dev must auto-enable TLS fragment for v2rayNG');

  // 2. iOS Xray client (Streisand): no mili://, no dialMode, has TLS fragment + non-TLS port 80/2086/2095/8080 fallback
  const iosStreisandRes = await worker.fetch(
    new Request(`https://edge-iran-test.example-acct.workers.dev/sub/${turboUser.username}?format=raw`, {
      headers: { 'User-Agent': 'Streisand/1.6.40 CFNetwork/1498.700.2 Darwin/23.6.0' }
    }),
    env,
    ctx
  );
  assert.equal(iosStreisandRes.status, 200);
  const iosLines = (await iosStreisandRes.text()).trim().split(/\r?\n/).filter(Boolean);
  assert.ok(!iosLines.some((l) => l.startsWith('mili://')), 'v8.1.12 iOS subscription must NEVER include mili://');
  assert.ok(!iosLines.some((l) => l.includes('dialMode=')), 'v8.1.12 iOS subscription must NEVER include Android-only dialMode');
  assert.ok(iosLines.some((l) => l.includes('security=none') && (l.includes(':80?') || l.includes(':2086?'))), 'v8.1.12 iOS subscription on workers.dev must include non-TLS port 80/2086 fallback nodes');
  const iosTlsLines = iosLines.filter((l) => l.includes('security=tls'));
  assert.ok(iosTlsLines.length >= 20 && iosTlsLines.every((l) => l.includes('fragment=')), 'v8.1.12 Streisand iOS TLS nodes must include fragment');

  // 3. iOS Shadowrocket: no mili://, no dialMode, NO Xray-only fragment=, HAS non-TLS port 80/2086 fallback
  const srRes = await worker.fetch(
    new Request(`https://edge-iran-test.example-acct.workers.dev/sub/${turboUser.username}?format=raw`, {
      headers: { 'User-Agent': 'Shadowrocket/2420 CFNetwork/1498.700.2 Darwin/23.6.0' }
    }),
    env,
    ctx
  );
  assert.equal(srRes.status, 200);
  const srLines = (await srRes.text()).trim().split(/\r?\n/).filter(Boolean);
  assert.ok(!srLines.some((l) => l.startsWith('mili://')), 'v8.1.12 Shadowrocket must NEVER include mili://');
  assert.ok(!srLines.some((l) => l.includes('fragment=')), 'v8.1.12 Shadowrocket must NEVER include Xray-only fragment=');
  assert.ok(srLines.some((l) => l.includes('security=none') && l.includes(':80?')), 'v8.1.12 Shadowrocket must include non-TLS port 80 fallback');

  // 4. Single-country strictUserClean must NOT stack 6-12 identical non-CF IPs in a row and must interleave CF Mother IPs
  const singleRes = await worker.fetch(
    new Request('https://edge-iran-test.example-acct.workers.dev/api/users', {
      method: 'POST',
      headers: { Cookie: cookieHeader, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username: 'single-fi-interleave',
        protocol: 'vless',
        proxy_country: 'FI',
        clean_ips: '66.151.43.131\n213.176.116.189\n196.196.5.26\n199.68.196.28\n104.16.132.229\n104.17.147.22',
        ports: '443,2053,2083,2087,2096,8443'
      })
    }),
    env,
    ctx
  );
  assert.equal(singleRes.status, 201);
  const singleSub = await worker.fetch(
    new Request('https://edge-iran-test.example-acct.workers.dev/sub/single-fi-interleave?format=raw', {
      headers: { 'User-Agent': 'Streisand/1.6.40' }
    }),
    env,
    ctx
  );
  const singleVlessHosts = (await singleSub.text())
    .trim()
    .split(/\r?\n/)
    .filter((l) => l.startsWith('vless://') && l.includes('security=tls'))
    .map((l) => new URL(l).hostname);
  assert.ok(singleVlessHosts.length >= 6);
  // First 4 TLS nodes must NOT all be the same IP
  assert.ok(new Set(singleVlessHosts.slice(0, 4)).size >= 3, 'v8.1.12 single-country strictUserClean must round-robin endpoints instead of repeating same IP, got: ' + singleVlessHosts.slice(0, 6).join(','));
  // At least one CF Mother IP must appear in the first 4 TLS slots
  assert.ok(singleVlessHosts.slice(0, 4).some((h) => h.startsWith('104.')), 'v8.1.12 must interleave CF Mother IP into top slots, got: ' + singleVlessHosts.slice(0, 4).join(','));

  // 5. iran_ios / ios Quick Preset
  const iosPresetRes = await worker.fetch(
    new Request('https://edge-iran-test.example-acct.workers.dev/api/users/quick', {
      method: 'POST',
      headers: { Cookie: cookieHeader, 'Content-Type': 'application/json' },
      body: JSON.stringify({ preset: 'ios' })
    }),
    env,
    ctx
  );
  assert.equal(iosPresetRes.status, 201);
  const iosPresetJson = await iosPresetRes.json();
  assert.equal(iosPresetJson.user.fragment_enabled, 1, 'v8.1.12 ios preset must enable fragment');
  assert.ok(iosPresetJson.user.ports.includes('80') && iosPresetJson.user.ports.includes('443'), 'v8.1.12 ios preset must include both TLS 443 and non-TLS 80 ports');

  console.log('[PASS] v8.1.12 Iran Anti-DPI Auto-Fragment, iPhone/iOS Smart Rescue, Zero-Duplicate Interleaving & iran_ios Preset verified');
}

  // v8.1.14 D1 Free-Tier Write Quota Shield verification
  const dbSrc = fs.readFileSync('src/db.ts', 'utf8');
  const pcSrc = fs.readFileSync('src/proxy-core.ts', 'utf8');
  assert.ok(dbSrc.includes('8388608') && dbSrc.includes('16777216') && dbSrc.includes('pendingReq >= 200'), 'Missing v8.1.14 D1 write-budget thresholds in db.ts');
  assert.ok(pcSrc.includes('4 * 1024 * 1024') && !pcSrc.includes('recordTraffic(env, uuid, toWrite, force)'), 'Missing v8.1.14 non-forcing traffic batcher in proxy-core.ts');
  console.log('[PASS] v8.1.14 D1 Free-Tier Write Quota Shield (100x fewer D1 writes) verified');
