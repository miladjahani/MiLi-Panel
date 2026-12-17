<p align="center">
  <img src="./assets/logo.jpg" width="128" alt="MiLi Logo">
</p>

<h1 align="center">MiLi Edge Panel</h1>

<p align="center">
  A lightweight, TypeScript-built <b>Cloudflare Workers &amp; Pages</b> multi-user edge relay panel with an Android 17/18 Material Expressive RTL UI, Atomic D1 provisioning, Anti-Abuse camouflage, and a 3,876-IP country-tagged ProxyIP pool across 21 regions.
</p>

## Highlights

- **Android 17/18 Material Expressive + Unslop RTL UI:** 6 dynamic themes (`Crimson MiLi`, `Graphite`, `Emerald`, `Cobalt`, `Warm Light`, `Pure Light`), mobile floating pill navigation, specialized quick-action control deck, Vazirmatn + JetBrains Mono typography.
- **Zero Error-1101 Architecture:** Written in strict TypeScript and bundled with `esbuild` into ultra-minified single-file `dist/worker.js` and `dist/_worker.js` (< 50 KB), with global exception shielding and graceful D1/KV/memory fallback.
- **Atomic D1 Seeding & ProxyIP Pool:** Chunked atomic D1 batch inserts for the curated 21-region ProxyIP pool (`data/proxy-ips-tagged.txt` & `data/proxy-ips-clean.txt`).
- **Anti-Abuse Camouflage:** Root path `/` serves a clean service status page, engineering blog, Nginx default, or custom reverse proxy, keeping the panel hidden behind a configurable path (`/mili`).
- **Multi-Format Subscriptions:** VLESS + Trojan over WebSocket with automatic ProxyIP country failover, Base64/Raw (v2rayNG, Hiddify, Happ), Clash Meta YAML, Sing-Box JSON, Fragment & ECH.
- **One-Click Multi-User Deployment:** Pair with **[MiLi-Bot](https://github.com/miladjahani/MiLi-Bot)** for automated Workers & Pages deployment via Telegram Bot & Mini App.

## Quick Start

```bash
npm install
npm run typecheck
npm run build
npm test
npx wrangler deploy
```

See [README.fa.md](./README.fa.md) for Persian documentation.
