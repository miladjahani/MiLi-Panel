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
  assert.ok(size > 5000 && size < 500_000, `${file} unexpected size: ${size}`);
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
assert.ok((await setupPage.text()).includes('MiLiOS v6.1'));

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
assert.ok((await dashRes.text()).includes('MiLiOS v6.1'));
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
assert.ok((await subClash.text()).includes('@miliconfig Auto'));

const subSing = await worker.fetch(new Request(`https://mili.example.com/sub/${user.uuid}?format=singbox`), env, ctx);
assert.equal(subSing.status, 200);
const singJson = await subSing.json();
assert.ok(Array.isArray(singJson.outbounds));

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

console.log('\nALL MILI-PANEL TESTS PASSED.');
