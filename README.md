<p align="center">
  <img src="./assets/logo.jpg" width="128" alt="MiLi Logo">
</p>

<h1 align="center">MiLi Edge Panel (v8.1.11)</h1>

<p align="center">
  A TypeScript-built <b>Cloudflare Workers &amp; Pages</b> multi-user edge relay panel with an Android 17/18 Material Expressive RTL UI, Atomic D1 provisioning, Anti-Abuse camouflage, MiLi-Swarm user parity, and built-in password recovery.
</p>

<p align="center">
  <a href="./README.fa.md">مستندات فارسی (Persian README)</a> ·
  <a href="https://github.com/miladjahani/MiLi-Panel/releases/tag/v8.1.11">Latest Release (v8.1.11)</a> ·
  <a href="https://github.com/miladjahani/MiLi-Bot">MiLi-Bot</a>
</p>

## Highlights

- **Android 17/18 Material Expressive + Unslop RTL UI:** Dynamic themes (`Crimson MiLi`, `Graphite`, `Emerald`, `Cobalt`, `Warm Light`, `Pure Light`), mobile floating pill navigation, LTR password fields with eye toggle, and `Vazirmatn` + `JetBrains Mono` typography.
- **Secure Authentication & Password Recovery:** HMAC session cookies, automatic Persian/Arabic digit normalization (`۰-۹` / `٠-٩`) on mobile keyboards, one-tap copyable emergency **Recovery Key** (`MILI-XXXX-...`) with mobile WebView/Custom Tab fallback, **Cloudflare API Token** verification, and `ADMIN_PASSWORD` environment variable override.
- **Zero Error-1101 Single-File Bundle:** Written in strict TypeScript and bundled with `esbuild` into self-contained `dist/worker.js` and `dist/_worker.js` with hoisted ESM, global exception shielding, and graceful D1/KV/memory fallback.
- **Atomic D1 Seeding & ProxyIP Pool:** Chunked atomic D1 batch inserts for the curated multi-region ProxyIP pool (`data/proxy-ips-tagged.txt` & `data/proxy-ips-clean.txt`) with automated 6-hour IP refresh workflows.
- **Anti-Abuse Camouflage & Security Shield:** Root path `/` serves a clean service status page, engineering blog, Nginx default, or custom reverse proxy, keeping the panel hidden behind a configurable path (`/mili`).
- **Multi-Protocol Subscriptions & MiLi-Swarm Parity:** VLESS, Trojan, XHTTP (`stream-one`), and Shadowsocks (WS+TLS) with expiry, GB quota, live traffic accounting, sticky IP, sanction mode, custom SNI, dialMode, multi-layer AdBlock, YouTube Ad-Free split exit, and Base64/Raw (v2rayNG, Hiddify, Happ), Clash Meta YAML, and Sing-Box JSON exports.
- **One-Click Self-Update & Bot Deployment:** Built-in in-panel updater (`/api/update/check`) and automated multi-user Workers/Pages deployment via **[MiLi-Bot](https://github.com/miladjahani/MiLi-Bot)**.

## What's New in v8.1.11

- **One-Tap Recovery Key Copy:** Added a dedicated Copy Recovery Key button and tap-to-copy box on initial setup, password recovery, and the dashboard password modal, with an `execCommand('copy')` fallback for mobile browsers and Custom Tabs.
- **Native Mobile Copy Menu Fix:** Allowed the native browser copy context menu on recovery key boxes and copyable code elements without weakening page anti-clone protection.
- **v8.1.9 Auth & Recovery Suite Included:** Full `/api/recover-password` and `/api/recovery-key` endpoints, Persian/Arabic numeral rescue with legacy hash migration, confirm-password fields, and LTR password inputs with visibility toggle.

## Password Recovery Options

If you forget your panel password, you can reset it directly from the login screen using any of these three methods:

1. **Emergency Recovery Key:** Enter the `MILI-XXXX-XXXX-XXXX-XXXX` key shown during setup (also viewable and regenerable anytime inside the dashboard password modal).
2. **Cloudflare API Token:** Enter the Cloudflare API Token bound to your panel.
3. **Environment Variable Override:** Set `ADMIN_PASSWORD` in Cloudflare Dashboard (`Settings -> Variables and Secrets`) and sign in directly with it.

## Quick Start

```bash
npm install
npm run typecheck
npm run build
npm test
# Deploy to Cloudflare Workers
npx wrangler deploy
# Or deploy to Cloudflare Pages
npx wrangler pages deploy dist
```

See [README.fa.md](./README.fa.md) for full Persian documentation.
