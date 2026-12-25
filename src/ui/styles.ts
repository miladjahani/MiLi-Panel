import { FLAGSHIP_STYLES } from './flagship';

export const PANEL_STYLES = `
/* === MiLiOS v6.0 — 2026 Material 3 Expressive + Ultra-Fast Mobile-First Architecture ===
 * Zero canvas loops, zero backdrop-blur lag, 0.5px hairline borders, 6 themes, 3 UI modes,
 * custom in-UI dropdowns (zero native select), inline SVG flags (zero emojis), tabbed user studio.
 */
:root, [data-theme="obsidian"] {
  color-scheme: dark;
  --bg: #0b0d12;
  --surface-1: #12151d;
  --surface-2: #181c26;
  --surface-3: #202634;
  --border: rgba(255, 255, 255, 0.08);
  --border-hi: rgba(255, 255, 255, 0.18);
  --text: #f1f5f9;
  --text-2: #cbd5e1;
  --muted: #8492a6;
  --accent: #10b981;
  --accent-soft: rgba(16, 185, 129, 0.14);
  --accent-on: #042f2e;
  --c-tg: #38bdf8;
  --c-backup: #10b981;
  --c-theme: #a78bfa;
  --c-update: #f59e0b;
  --c-sec: #818cf8;
  --c-lang: #2dd4bf;
  --c-danger: #fb7185;
  --c-chan: #0ea5e9;
  --c-amber: #f59e0b;
  --danger: #fb7185;
  --r-card: 22px;
  --r-ctl: 999px;
  --r-in: 12px;
  --pad-card: 15px;
  --gap-main: 12px;
  --fs: 13.5px;
  --font: 'Vazirmatn', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
  --mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  --sp-fast: 240ms cubic-bezier(0.34, 1.45, 0.64, 1);
  --sp-med: 340ms cubic-bezier(0.22, 1.18, 0.36, 1);
  --fx-fast: 140ms cubic-bezier(0.2, 0, 0, 1);
}

[data-theme="oled"] {
  color-scheme: dark;
  --bg: #000000;
  --surface-1: #0a0c10;
  --surface-2: #12151c;
  --surface-3: #1a1f29;
  --border: rgba(255, 255, 255, 0.09);
  --border-hi: rgba(255, 255, 255, 0.20);
  --text: #f8fafc;
  --text-2: #cbd5e1;
  --muted: #7c8b9e;
  --accent: #2dd4bf;
  --accent-soft: rgba(45, 212, 191, 0.14);
  --accent-on: #042f2e;
}

[data-theme="slate"] {
  color-scheme: dark;
  --bg: #0a101d;
  --surface-1: #11192c;
  --surface-2: #18233c;
  --surface-3: #213050;
  --border: rgba(148, 163, 184, 0.12);
  --border-hi: rgba(148, 163, 184, 0.26);
  --text: #f1f5f9;
  --text-2: #cbd5e1;
  --muted: #8b9bb4;
  --accent: #38bdf8;
  --accent-soft: rgba(56, 189, 248, 0.15);
  --accent-on: #082f49;
}

[data-theme="dusk"] {
  color-scheme: dark;
  --bg: #151110;
  --surface-1: #1f1917;
  --surface-2: #29211e;
  --surface-3: #352b27;
  --border: rgba(255, 235, 224, 0.09);
  --border-hi: rgba(255, 235, 224, 0.20);
  --text: #f6ebe5;
  --text-2: #d6c3b9;
  --muted: #9e8a80;
  --accent: #ff9e7d;
  --accent-soft: rgba(255, 158, 125, 0.15);
  --accent-on: #3b1306;
}

[data-theme="frost"] {
  color-scheme: light;
  --bg: #f4f6f9;
  --surface-1: #ffffff;
  --surface-2: #eef2f6;
  --surface-3: #e2e8f0;
  --border: rgba(15, 23, 42, 0.09);
  --border-hi: rgba(15, 23, 42, 0.20);
  --text: #0f172a;
  --text-2: #334155;
  --muted: #64748b;
  --accent: #059669;
  --accent-soft: rgba(5, 150, 105, 0.12);
  --accent-on: #ffffff;
  --c-tg: #0284c7;
  --c-backup: #059669;
  --c-theme: #7c3aed;
  --c-update: #d97706;
  --c-sec: #4f46e5;
  --c-lang: #0d9488;
  --c-danger: #e11d48;
  --c-chan: #0284c7;
  --c-amber: #d97706;
  --danger: #e11d48;
}

[data-theme="sand"] {
  color-scheme: light;
  --bg: #fbf6ee;
  --surface-1: #ffffff;
  --surface-2: #f3ece2;
  --surface-3: #e8ded0;
  --border: rgba(54, 47, 43, 0.10);
  --border-hi: rgba(54, 47, 43, 0.22);
  --text: #1f1a16;
  --text-2: #4a3f37;
  --muted: #78695f;
  --accent: #a8330f;
  --accent-soft: rgba(168, 51, 15, 0.11);
  --accent-on: #ffffff;
  --c-tg: #0369a1;
  --c-backup: #15803d;
  --c-theme: #7e22ce;
  --c-update: #b45309;
  --c-sec: #4338ca;
  --c-lang: #0f766e;
  --c-danger: #be123c;
  --c-chan: #0369a1;
  --c-amber: #b45309;
  --danger: #be123c;
}

/* UI Layout Styles */
[data-ui="minimal"] {
  --r-card: 12px;
  --r-ctl: 10px;
  --r-in: 8px;
}
[data-ui="compact"] {
  --r-card: 16px;
  --r-ctl: 999px;
  --r-in: 10px;
  --pad-card: 11px;
  --gap-main: 8px;
}

/* Font Presets */
[data-font="system"] { --font: system-ui, -apple-system, 'Segoe UI', Roboto, Tahoma, sans-serif; }
[data-font="mono"] { --font: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Vazirmatn', monospace; }

*, *::before, *::after { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }

html, body {
  margin: 0; padding: 0; min-height: 100%;
  background: var(--bg); color: var(--text);
  font-family: var(--font); font-size: var(--fs); line-height: 1.55;
  overflow-x: hidden;
  text-rendering: optimizeSpeed;
  -webkit-font-smoothing: antialiased;
}

::-webkit-scrollbar { width: 5px; height: 5px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: var(--border-hi); border-radius: 99px; }

/* Auth & Client Status Center Wrapper */
.center-wrap {
  min-height: 100vh; display: grid; place-items: center; padding: 16px;
}
.auth-card {
  width: min(420px, 100%); background: var(--surface-1);
  border: 0.5px solid var(--border-hi); border-radius: var(--r-card);
  padding: 20px; display: flex; flex-direction: column; gap: 14px;
}

/* App Shell — Mobile-first -> Desktop */
.shell {
  width: 100%; max-width: 540px; margin: 0 auto;
  padding: 10px 10px 76px;
  display: flex; flex-direction: column; gap: var(--gap-main);
}
@media (min-width: 900px) {
  .shell { max-width: 1100px; padding: 16px 24px 40px; gap: 14px; }
}

/* Top Header — Ultra-thin 0.5px hairline, ZERO borders around icon buttons, semantic colors */
.topbar {
  position: sticky; top: 8px; z-index: 40;
  display: flex; align-items: center; justify-content: space-between; gap: 6px;
  padding: 7px 11px; border-radius: var(--r-card);
  background: var(--surface-1);
  border: 0.5px solid var(--border);
}

.brand-grp { display: flex; align-items: center; gap: 9px; min-width: 0; }
.brand-logo {
  width: 32px; height: 32px; border-radius: 10px; overflow: hidden; flex-shrink: 0;
  display: grid; place-items: center; background: var(--surface-2);
  border: 0.5px solid var(--border);
}
.brand-logo img, .brand-logo svg { width: 100%; height: 100%; object-fit: cover; display: block; }
.brand-txt { display: flex; flex-direction: column; line-height: 1.18; min-width: 0; }
.brand-name { font-size: 14px; font-weight: 700; color: var(--text); white-space: nowrap; }
.brand-sub { font-size: 10.5px; color: var(--muted); font-family: var(--mono); }

.hdr-actions { display: flex; align-items: center; gap: 1px; flex-wrap: nowrap; overflow-x: auto; scrollbar-width: none; }
.hdr-actions::-webkit-scrollbar { display: none; }
.hdr-ico {
  width: 34px; height: 34px; padding: 0; flex-shrink: 0;
  border: none !important; background: transparent !important; box-shadow: none !important;
  color: var(--ico-c, var(--text-2)); border-radius: 10px;
  display: inline-flex; align-items: center; justify-content: center;
  cursor: pointer; position: relative; text-decoration: none;
  transition: transform var(--fx-fast), opacity var(--fx-fast);
}
.hdr-ico svg { width: 18px; height: 18px; stroke-width: 1.85; }
.hdr-ico:hover { opacity: 0.85; transform: translateY(-1px); }
.hdr-ico:active { transform: scale(0.88); }
.hdr-ico .dot {
  position: absolute; top: 4px; inset-inline-end: 4px;
  width: 7px; height: 7px; border-radius: 50%;
  background: #f59e0b; box-shadow: 0 0 0 2px var(--surface-1);
  display: none;
}
.hdr-ico.has-dot .dot { display: block; animation: updDotPulse 1.8s ease-in-out infinite; }
@keyframes updDotPulse { 0%,100% { transform: scale(1); opacity: 1; } 50% { transform: scale(1.28); opacity: .75; } }

/* Persistent smooth push-down update notification banner */
.upd-banner {
  max-height: 0; opacity: 0; overflow: hidden;
  margin: 0; padding: 0 12px;
  border: 0 solid rgba(245,158,11,0.38);
  border-radius: calc(var(--r-card) - 2px);
  background: linear-gradient(135deg, rgba(245,158,11,0.14), rgba(245,158,11,0.06));
  display: flex; align-items: center; justify-content: space-between; gap: 10px;
  pointer-events: none;
  transition: max-height .4s cubic-bezier(.22,1,.36,1), opacity .28s ease, margin .35s ease, padding .35s ease, border-width .25s ease;
}
.upd-banner.show {
  max-height: 92px; opacity: 1;
  margin: 0 0 10px; padding: 9px 12px;
  border-width: 1px; pointer-events: auto;
}
.upd-b-info { display: flex; align-items: center; gap: 9px; min-width: 0; }
.upd-b-ico { width: 28px; height: 28px; border-radius: 9px; background: rgba(245,158,11,0.2); color: #f59e0b; display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0; }
.upd-b-ico svg { width: 15px; height: 15px; stroke-width: 2; }
.upd-b-txt { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
.upd-b-title { font-size: 12px; font-weight: 700; color: var(--text); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.upd-b-sub { font-size: 10.5px; color: var(--muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; unicode-bidi: isolate; }
.upd-b-btn {
  flex-shrink: 0; border: 0; border-radius: 10px;
  background: #f59e0b; color: #161106; font-weight: 700; font-size: 11.5px;
  padding: 6px 12px; cursor: pointer; white-space: nowrap; font-family: inherit;
  transition: transform .15s ease, opacity .15s ease;
}
.upd-b-btn:active { transform: scale(.94); }
.upd-b-btn:disabled { opacity: .6; cursor: wait; }
.lang-pill { font-size: 11px; font-weight: 700; font-family: var(--mono); min-width: 30px; }

/* Color-coded header buttons */
.ic-tg { --ico-c: var(--c-tg); }
.ic-backup { --ico-c: var(--c-backup); }
.ic-theme { --ico-c: var(--c-theme); }
.ic-update { --ico-c: var(--c-update); }
.ic-sec { --ico-c: var(--c-sec); }
.ic-lang { --ico-c: var(--c-lang); }
.ic-danger, .hdr-ico.danger { --ico-c: var(--c-danger); }
.ic-chan { --ico-c: var(--c-chan); }
.ic-menu { --ico-c: var(--text); }

/* M3E Navigation Dock */
.dock {
  display: grid; grid-template-columns: repeat(4, 1fr); gap: 4px;
  padding: 5px; border-radius: var(--r-card);
  background: var(--surface-1); border: 0.5px solid var(--border);
}
.dock-btn {
  border: none; background: transparent; color: var(--muted);
  padding: 8px 4px; border-radius: var(--r-ctl);
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px;
  font-family: var(--font); font-size: 11.5px; font-weight: 600; cursor: pointer;
  transition: color var(--fx-fast), background var(--fx-fast), transform var(--sp-fast), border-radius var(--sp-fast);
}
.dock-btn svg { width: 18px; height: 18px; stroke-width: 1.8; }
.dock-btn:active { transform: scale(0.94); border-radius: 12px; }
.dock-btn.active { background: var(--accent-soft); color: var(--accent); }

/* Main Tab Window */
.win {
  display: none; flex-direction: column;
  background: var(--surface-1); border: 0.5px solid var(--border);
  border-radius: var(--r-card); overflow: visible;
}
.win.active { display: flex; animation: winIn .2s cubic-bezier(0.2, 0, 0, 1); }
@keyframes winIn { from { opacity: 0; transform: translateY(5px); } to { opacity: 1; transform: translateY(0); } }

.win-head {
  display: flex; align-items: center; justify-content: space-between; gap: 8px;
  padding: 11px 14px; border-bottom: 0.5px solid var(--border);
  background: var(--surface-1); border-radius: var(--r-card) var(--r-card) 0 0;
}
.win-title { display: flex; align-items: center; gap: 8px; font-size: 14px; font-weight: 700; color: var(--text); }
.win-title svg { width: 17px; height: 17px; color: var(--accent); stroke-width: 1.85; }
.win-tools { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
.win-body { padding: var(--pad-card); display: flex; flex-direction: column; gap: 12px; }

/* M3E Buttons */
.btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 6px;
  height: 36px; padding: 0 14px; border-radius: var(--r-ctl);
  border: 0.5px solid var(--border-hi); background: var(--surface-2); color: var(--text);
  font-family: var(--font); font-size: 12.5px; font-weight: 600;
  cursor: pointer; text-decoration: none; white-space: nowrap;
  transition: transform var(--sp-fast), border-radius var(--sp-fast), background var(--fx-fast), border-color var(--fx-fast);
}
.btn svg { width: 15px; height: 15px; stroke-width: 1.85; flex-shrink: 0; }
.btn:hover { background: var(--surface-3); }
.btn:active { transform: scale(0.96); border-radius: 10px; }
.btn.sm { height: 31px; padding: 0 11px; font-size: 11.5px; }
.btn.btn-prim { background: var(--accent); color: var(--accent-on); border-color: transparent; }
.btn.btn-prim:hover { opacity: 0.92; background: var(--accent); }
.btn.btn-tonal { background: var(--accent-soft); color: var(--accent); border-color: transparent; }
.btn.btn-tg { background: rgba(56, 189, 248, 0.14); color: var(--c-tg); border-color: rgba(56, 189, 248, 0.32); }
.btn.btn-danger { background: rgba(251, 113, 133, 0.10); color: var(--c-danger); border-color: rgba(251, 113, 133, 0.25); }

/* Circular Quick-Create User Orbs (Theme-Harmonized M3E) */
.orb-strip {
  display: grid; grid-template-columns: repeat(5, 1fr); gap: 8px;
  padding: 2px 0 4px;
}
.orb-btn {
  display: flex; flex-direction: column; align-items: center; gap: 5px;
  border: none; background: transparent; cursor: pointer; padding: 2px 0;
  font-family: var(--font); color: var(--text-2);
  transition: transform var(--sp-fast);
}
.orb-btn:active { transform: scale(0.9); }
.orb-btn { position: relative; overflow: visible !important; }
.orb-ring {
  position: relative;
  width: 54px; height: 54px; border-radius: 50%;
  background: radial-gradient(circle at 32% 26%,
    color-mix(in srgb, var(--orb-c, var(--accent)) 34%, #ffffff 10%),
    color-mix(in srgb, var(--orb-c, var(--accent)) 14%, var(--surface-2)) 56%,
    rgba(0, 0, 0, 0.52) 100%);
  border: 1.5px solid color-mix(in srgb, var(--orb-c, var(--accent)) 84%, #ffffff 16%);
  color: color-mix(in srgb, var(--orb-c, var(--accent)) 88%, #ffffff 12%);
  text-shadow: 0 0 8px color-mix(in srgb, var(--orb-c, var(--accent)) 55%, transparent);
  box-shadow:
    0 0 14px color-mix(in srgb, var(--orb-c, var(--accent)) 42%, transparent),
    0 6px 14px rgba(0, 0, 0, 0.44),
    inset 0 2px 5px rgba(255, 255, 255, 0.28),
    inset 0 -4px 8px rgba(0, 0, 0, 0.45);
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  font-family: var(--mono); font-size: 11.5px; font-weight: 800; line-height: 1.1;
  will-change: transform;
  animation: orbWave 3.2s ease-in-out infinite;
  transition: box-shadow .22s ease, filter .22s ease;
}
.orb-btn:nth-child(1) .orb-ring { animation-delay: 0s; }
.orb-btn:nth-child(2) .orb-ring { animation-delay: 0.28s; }
.orb-btn:nth-child(3) .orb-ring { animation-delay: 0.56s; }
.orb-btn:nth-child(4) .orb-ring { animation-delay: 0.84s; }
.orb-btn:nth-child(5) .orb-ring { animation-delay: 1.12s; }
.orb-btn:hover .orb-ring {
  box-shadow:
    0 0 20px color-mix(in srgb, var(--orb-c, var(--accent)) 65%, transparent),
    0 8px 18px rgba(0, 0, 0, 0.5),
    inset 0 2px 6px rgba(255, 255, 255, 0.36),
    inset 0 -4px 8px rgba(0, 0, 0, 0.45);
}
.orb-ring.spinning {
  animation: orbSpin1s 1s cubic-bezier(0.22, 1, 0.36, 1) forwards !important;
  box-shadow:
    0 0 26px color-mix(in srgb, var(--orb-c, var(--accent)) 85%, transparent),
    0 0 42px color-mix(in srgb, var(--orb-c, var(--accent)) 45%, transparent),
    inset 0 2px 7px rgba(255, 255, 255, 0.42) !important;
}
@keyframes orbWave {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-3.5px); }
}
@keyframes orbSpin1s {
  0% { transform: rotate(0deg) scale(1); }
  45% { transform: rotate(210deg) scale(1.09); }
  85% { transform: rotate(350deg) scale(1.03); }
  100% { transform: rotate(360deg) scale(1); }
}
.orb-droplet {
  position: absolute; left: 50%; top: 50px; z-index: 30; pointer-events: none;
  width: 12px; height: 17px; margin-left: -6px;
  border-radius: 50% 50% 50% 50% / 62% 62% 38% 38%;
  background: radial-gradient(circle at 38% 35%, #ffffff 0%, var(--orb-c, var(--accent)) 55%, color-mix(in srgb, var(--orb-c, var(--accent)) 70%, #000) 100%);
  box-shadow: 0 0 14px var(--orb-c, var(--accent)), 0 0 24px color-mix(in srgb, var(--orb-c, var(--accent)) 60%, transparent);
  animation: orbDropFall 0.56s cubic-bezier(0.32, 0, 0.67, 0) forwards;
}
@keyframes orbDropFall {
  0% { opacity: 0; transform: translateY(-6px) scale(0.45); }
  22% { opacity: 1; transform: translateY(6px) scale(1.05, 1.2); }
  85% { opacity: 1; transform: translateY(44px) scale(0.92, 1.28); }
  100% { opacity: 0; transform: translateY(62px) scale(1.35, 0.42); }
}
.ucard.drip-in {
  animation: cardDripReveal 0.62s cubic-bezier(0.22, 1, 0.36, 1) both;
  box-shadow: 0 0 0 1px var(--accent), 0 0 22px color-mix(in srgb, var(--accent) 32%, transparent);
}
@keyframes cardDripReveal {
  0% { opacity: 0; transform: translateY(-22px) scale(0.92); filter: brightness(1.25); }
  65% { opacity: 1; transform: translateY(3px) scale(1.01); filter: brightness(1.08); }
  100% { opacity: 1; transform: translateY(0) scale(1); filter: brightness(1); }
}
.orb-ring small { font-size: 9px; font-weight: 600; opacity: 0.8; font-family: var(--font); }
.orb-lbl { font-size: 10.5px; font-weight: 600; color: var(--muted); white-space: nowrap; }

/* Inline SVG Flags */
.svg-flag {
  width: 20px; height: 14px; border-radius: 3px; flex-shrink: 0;
  display: inline-block; vertical-align: middle;
  box-shadow: 0 0 0 0.5px rgba(255,255,255,0.16);
  overflow: hidden;
}

/* Custom In-UI Dropdown (ZERO native OS select popups) */
.m3-dd { position: relative; width: 100%; }
.m3-dd.inline { width: auto; min-width: 132px; }
.m3-dd-btn {
  width: 100%; min-height: 37px; padding: 7px 11px;
  border-radius: var(--r-in); border: 0.5px solid var(--border-hi);
  background: var(--bg); color: var(--text);
  font-family: var(--font); font-size: 12.5px; font-weight: 500;
  display: flex; align-items: center; justify-content: space-between; gap: 8px;
  cursor: pointer; text-align: start;
  transition: border-color var(--fx-fast), background var(--fx-fast);
}
.m3-dd.inline .m3-dd-btn { min-height: 31px; padding: 0 11px; border-radius: var(--r-ctl); font-size: 11.5px; background: var(--surface-2); }
.m3-dd.open .m3-dd-btn { border-color: var(--accent); }
.m3-dd-val { display: inline-flex; align-items: center; gap: 7px; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.m3-dd-chev { width: 14px; height: 14px; color: var(--muted); flex-shrink: 0; transition: transform .18s ease; }
.m3-dd.open .m3-dd-chev { transform: rotate(180deg); color: var(--accent); }
.m3-dd-panel {
  position: absolute; top: calc(100% + 5px); inset-inline: 0; z-index: 120;
  min-width: 175px; max-height: 230px; overflow-y: auto;
  background: var(--surface-1); border: 0.5px solid var(--border-hi);
  border-radius: 14px; padding: 4px;
  display: none; flex-direction: column; gap: 2px;
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.42);
}
.m3-dd.open .m3-dd-panel { display: flex; animation: ddIn .15s ease; }
@keyframes ddIn { from { opacity: 0; transform: translateY(-4px); } to { opacity: 1; transform: translateY(0); } }
.m3-dd-opt {
  width: 100%; border: none; background: transparent; color: var(--text-2);
  padding: 8px 10px; border-radius: 9px; cursor: pointer;
  font-family: var(--font); font-size: 12px; font-weight: 500;
  display: flex; align-items: center; justify-content: space-between; gap: 8px;
  text-align: start; transition: background var(--fx-fast), color var(--fx-fast);
}
.m3-dd-opt:hover { background: var(--surface-2); color: var(--text); }
.m3-dd-opt.on { background: var(--accent-soft); color: var(--accent); font-weight: 700; }
.m3-dd-opt-l { display: inline-flex; align-items: center; gap: 7px; min-width: 0; }
.m3-dd-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--accent); opacity: 0; flex-shrink: 0; }
.m3-dd-opt.on .m3-dd-dot { opacity: 1; }
.m3-dd-multi .m3-dd-panel { max-height: 256px; overflow-y: auto; padding: 6px; gap: 3px; }
.m3-dd-multi-bar { display: flex; align-items: center; justify-content: space-between; gap: 6px; padding: 2px 2px 6px; border-bottom: 0.5px solid var(--border); margin-bottom: 3px; }
.m3-dd-multi-bar .btn { flex: 1; justify-content: center; height: 26px; font-size: 11px; }
.m3-dd-chk { width: 16px; height: 16px; border-radius: 5px; border: 1px solid var(--border-hi); display: grid; place-items: center; flex-shrink: 0; font-size: 10px; color: transparent; transition: background var(--fx-fast), border-color var(--fx-fast), color var(--fx-fast); }
.m3-dd-opt.on .m3-dd-chk { background: var(--accent); border-color: var(--accent); color: var(--accent-on); }
.m3-dd-flags { display: inline-flex; align-items: center; gap: 4px; overflow: hidden; }
.m3-dd-flags svg { width: 16px; height: 12px; border-radius: 2px; flex-shrink: 0; }

/* KPI Grid */
.kpi-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; }
@media (min-width: 900px) { .kpi-grid { grid-template-columns: repeat(4, 1fr); gap: 10px; } }
.kpi {
  background: var(--surface-2); border: 0.5px solid var(--border);
  border-radius: calc(var(--r-card) - 4px); padding: 12px 14px;
  display: flex; flex-direction: column; gap: 6px;
}
.kpi-top { display: flex; align-items: center; justify-content: space-between; color: var(--muted); font-size: 11.5px; font-weight: 600; }
.kpi-top svg { width: 16px; height: 16px; color: var(--accent); stroke-width: 1.8; }
.kpi-val { font-size: 20px; font-weight: 700; color: var(--text); font-variant-numeric: tabular-nums; line-height: 1.2; }
.kpi-sub { font-size: 11px; color: var(--muted); display: flex; align-items: center; gap: 5px; flex-wrap: wrap; }

.pill {
  display: inline-flex; align-items: center; gap: 5px;
  padding: 2px 8px; border-radius: 99px;
  font-size: 10.5px; font-weight: 600; font-family: var(--mono);
  background: var(--accent-soft); color: var(--accent);
}
.pill.muted { background: var(--surface-3); color: var(--text-2); }
.pill.cyan { background: rgba(56, 189, 248, 0.14); color: var(--c-tg); }
.pill.amber { background: rgba(245, 158, 11, 0.15); color: var(--c-amber); }
.pill.danger { background: rgba(251, 113, 133, 0.14); color: var(--c-danger); }

/* Key-Value & Client Apps Cards */
.kv-card {
  background: var(--surface-2); border: 0.5px solid var(--border);
  border-radius: calc(var(--r-card) - 4px); padding: 12px 14px;
  display: flex; flex-direction: column; gap: 6px;
}
.kv-row {
  display: flex; align-items: center; justify-content: space-between; gap: 10px;
  padding: 5px 0; border-bottom: 0.5px solid var(--border); font-size: 12px;
}
.kv-row:last-child { border-bottom: none; padding-bottom: 0; }
.kv-k { color: var(--muted); }
.kv-v { color: var(--text); font-family: var(--mono); font-weight: 600; direction: ltr; text-align: end; }

/* User Cards */
.user-grid { display: grid; grid-template-columns: 1fr; gap: 10px; }
@media (min-width: 900px) { .user-grid { grid-template-columns: repeat(2, 1fr); } }
.ucard {
  background: var(--surface-2); border: 0.5px solid var(--border);
  border-radius: calc(var(--r-card) - 2px); padding: var(--pad-card);
  display: flex; flex-direction: column; gap: 10px;
  content-visibility: auto; contain-intrinsic-size: auto 230px;
}
.u-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 8px; }
.u-name { font-size: 14.5px; font-weight: 700; color: var(--text); }
.u-path { font-size: 11px; color: var(--muted); font-family: var(--mono); direction: ltr; }
.u-bar { height: 6px; border-radius: 99px; background: var(--surface-3); overflow: hidden; }
.u-bar i { display: block; height: 100%; border-radius: 99px; background: var(--accent); }
.u-meta { display: flex; justify-content: space-between; font-size: 11.5px; color: var(--muted); font-variant-numeric: tabular-nums; }
.u-tags { display: flex; flex-wrap: wrap; gap: 5px; align-items: center; }

/* M3E Connected Button Groups */
.u-acts4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 2px; }
.u-acts2 { display: grid; grid-template-columns: repeat(2, 1fr); gap: 3px; }
.u-acts4 .btn, .u-acts2 .btn { border-radius: 6px; padding: 0 6px; font-size: 11.5px; height: 33px; }
.u-acts4 .btn:first-child, .u-acts2 .btn:first-child { border-start-start-radius: var(--r-ctl); border-end-start-radius: var(--r-ctl); }
.u-acts4 .btn:last-child, .u-acts2 .btn:last-child { border-start-end-radius: var(--r-ctl); border-end-end-radius: var(--r-ctl); }
.u-more { display: none; padding-top: 8px; border-top: 0.5px solid var(--border); flex-direction: column; gap: 6px; }
.u-more.open { display: flex; }

/* M3E Grouped (Segmented) Lists */
.ui-list { display: flex; flex-direction: column; gap: 2px; max-height: 250px; overflow-y: auto; }
.ui-row {
  display: flex; align-items: center; justify-content: space-between; gap: 8px;
  padding: 8px 11px; border-radius: 4px;
  background: var(--surface-2); border: 0.5px solid var(--border);
  font-size: 12px; content-visibility: auto; contain-intrinsic-size: auto 40px;
}
.ui-row:first-child { border-top-left-radius: 16px; border-top-right-radius: 16px; }
.ui-row:last-child { border-bottom-left-radius: 16px; border-bottom-right-radius: 16px; }
.ui-row:only-child { border-radius: 16px; }
.ui-row-main { display: flex; align-items: center; gap: 7px; min-width: 0; font-family: var(--mono); direction: ltr; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ui-row-acts { display: flex; align-items: center; gap: 5px; flex-shrink: 0; }

/* Country Selector Chips with SVG Flags */
.reg-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(100px, 1fr)); gap: 6px; }
.reg-chip {
  display: flex; align-items: center; justify-content: space-between; gap: 6px;
  padding: 8px 9px; border-radius: 12px;
  border: 0.5px solid var(--border); background: var(--surface-2);
  color: var(--text-2); font-size: 11.5px; font-weight: 600; cursor: pointer;
  transition: border-radius var(--sp-fast), background var(--fx-fast), color var(--fx-fast), transform var(--sp-fast);
}
.reg-chip:active { transform: scale(0.95); }
.reg-chip.on { border-color: var(--accent); color: var(--accent); background: var(--accent-soft); border-radius: var(--r-ctl); }
.reg-chip-l { display: inline-flex; align-items: center; gap: 6px; min-width: 0; overflow: hidden; }
.cc-code {
  display: inline-flex; align-items: center; justify-content: center;
  padding: 1px 5px; border-radius: 5px; font-size: 10px; font-weight: 700;
  font-family: var(--mono); background: var(--surface-3); color: var(--text);
}
.reg-chip.on .cc-code { background: var(--accent); color: var(--accent-on); }

/* Tabbed User Editor + dialMode + Port Chips + Toggle Switch */
.u-tabs {
  display: grid; grid-template-columns: repeat(4, 1fr); gap: 4px;
  padding: 4px; border-radius: 14px; background: var(--bg);
  border: 0.5px solid var(--border);
}
.u-tab {
  border: none; background: transparent; color: var(--muted);
  padding: 7px 4px; border-radius: 10px; font-family: var(--font);
  font-size: 11px; font-weight: 600; cursor: pointer;
  transition: background var(--fx-fast), color var(--fx-fast);
}
.u-tab.on { background: var(--accent-soft); color: var(--accent); }
.u-pane { display: none; flex-direction: column; gap: 11px; }
.u-pane.on { display: flex; }

.port-grid { display: flex; flex-wrap: wrap; gap: 5px; }
.port-chip {
  padding: 4px 10px; border-radius: 99px; font-family: var(--mono); font-size: 11px; font-weight: 600;
  border: 0.5px solid var(--border-hi); background: var(--bg); color: var(--muted); cursor: pointer;
}
.port-chip.on { background: var(--accent-soft); border-color: var(--accent); color: var(--accent); }

.sw-row {
  display: flex; align-items: center; justify-content: space-between; gap: 10px;
  padding: 8px 11px; border-radius: 12px; background: var(--surface-2); border: 0.5px solid var(--border);
}
.m3-sw {
  position: relative; width: 42px; height: 24px; border-radius: 99px;
  padding: 0; margin: 0; appearance: none; -webkit-appearance: none;
  display: inline-block; vertical-align: middle; box-sizing: border-box;
  background: var(--surface-3); border: 0.5px solid var(--border-hi);
  cursor: pointer; flex-shrink: 0; transition: background var(--fx-fast), border-color var(--fx-fast);
}
.m3-sw::after {
  content: ''; position: absolute; top: 50%; margin-top: -8px; left: 3px; right: auto;
  width: 16px; height: 16px; border-radius: 50%; background: var(--text-2);
  transition: transform var(--sp-fast), background var(--fx-fast);
}
[dir="rtl"] .m3-sw::after { left: auto; right: 3px; }
.m3-sw.on { background: var(--sw-c, var(--accent)); border-color: transparent; }
.m3-sw.on::after { transform: translateX(19px); background: #fff; }
[dir="rtl"] .m3-sw.on::after { transform: translateX(-19px); }

/* MiLi Stealth Engine Bar — Ultra-Slim Minimal M3E Strip */
.stealth-card {
  border-radius: 12px; border: 0.5px solid var(--border-hi);
  background: var(--bg); padding: 7px 10px;
  display: flex; flex-direction: column; gap: 8px;
  transition: border-color var(--fx-fast), background var(--fx-fast);
}
.stealth-card.on {
  border-color: var(--accent);
  background: linear-gradient(90deg, var(--accent-soft), var(--bg) 70%);
}
.stealth-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; min-height: 28px; }
.stealth-title { display: flex; align-items: center; gap: 7px; font-size: 11.5px; font-weight: 600; color: var(--text); min-width: 0; }
.stealth-ico {
  width: 24px; height: 24px; border-radius: 7px; flex-shrink: 0;
  display: grid; place-items: center;
  background: var(--accent-soft); color: var(--accent); border: 0.5px solid var(--border);
}
.stealth-ico svg { width: 14px; height: 14px; display: block; flex-shrink: 0; }
.stealth-tag {
  font-family: var(--mono); font-size: 9.5px; font-weight: 600; letter-spacing: 0.02em;
  padding: 1px 6px; border-radius: 99px; color: var(--accent);
  background: var(--accent-soft); border: 0.5px solid var(--border);
}
.stealth-card .m3-sw { width: 34px; height: 19px; }
.stealth-card .m3-sw::after { top: 50%; margin-top: -6.5px; left: 2px; right: auto; width: 13px; height: 13px; }
[dir="rtl"] .stealth-card .m3-sw::after { left: auto; right: 2px; }
.stealth-card .m3-sw.on::after { transform: translateX(16px); }
[dir="rtl"] .stealth-card .m3-sw.on::after { transform: translateX(-16px); }
.stealth-body {
  display: none; flex-direction: column; gap: 7px;
  padding-top: 7px; border-top: 0.5px solid var(--border);
}
.stealth-note {
  font-size: 10px; line-height: 1.45; color: var(--muted);
  padding: 5px 8px; border-radius: 8px; background: var(--surface-2); border: 0.5px solid var(--border);
}

/* Scanner Quick Actions & Latency Badges */
.scan-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.scan-actions .btn { flex: 1 1 auto; justify-content: center; }
.ping-badge {
  display: inline-flex; align-items: center; justify-content: center;
  min-width: 48px; padding: 2px 7px; border-radius: 99px;
  font-family: var(--mono); font-size: 10px; font-weight: 700; flex-shrink: 0;
  border: 0.5px solid var(--border-hi); background: var(--bg); color: var(--muted);
}
.ping-badge.ok { color: #10b981; border-color: rgba(16,185,129,0.35); background: rgba(16,185,129,0.1); }
.ping-badge.mid { color: #f59e0b; border-color: rgba(245,158,11,0.35); background: rgba(245,158,11,0.1); }
.ping-badge.bad { color: #ef4444; border-color: rgba(239,68,68,0.35); background: rgba(239,68,68,0.1); }

/* Country-Flag Random ProxyIP Picker Grid */
.cc-picker-box {
  display: none; flex-direction: column; gap: 8px; padding: 10px;
  border-radius: 14px; background: var(--bg); border: 0.5px solid var(--accent);
}
.cc-picker-box.open { display: flex; }
.cc-picker-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(62px, 1fr)); gap: 5px; }
.cc-pick-btn {
  display: flex; align-items: center; justify-content: center; gap: 5px;
  padding: 6px 4px; border-radius: 9px; border: 0.5px solid var(--border);
  background: var(--surface-2); color: var(--text); font-family: var(--mono); font-size: 10.5px; font-weight: 700;
  cursor: pointer; transition: border-color var(--fx-fast), transform var(--sp-fast);
}
.cc-pick-btn:hover { border-color: var(--accent); color: var(--accent); }
.cc-pick-btn:active { transform: scale(0.93); }

/* Forms & Inputs — Hairline borders */
.field { display: flex; flex-direction: column; gap: 5px; }
.field label { font-size: 11.5px; font-weight: 600; color: var(--muted); }
input[type="text"], input[type="password"], input[type="number"], textarea {
  width: 100%; padding: 9px 11px; border-radius: var(--r-in);
  border: 0.5px solid var(--border-hi); background: var(--bg); color: var(--text);
  font-family: var(--font); font-size: 12.5px; outline: none;
  transition: border-color var(--fx-fast);
}
input:focus, textarea:focus { border-color: var(--accent); }
.mono { font-family: var(--mono) !important; direction: ltr; text-align: left; }
.form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
@media (max-width: 560px) { .form-grid { grid-template-columns: 1fr; } }

/* Color-Coded Fluid Modals — Spring from clicked button to screen center */
.modal-bg {
  position: fixed; inset: 0; z-index: 90;
  display: grid; place-items: center; padding: 14px;
  background: rgba(0, 0, 0, 0.72);
  opacity: 0; pointer-events: none;
  transition: opacity .2s ease;
}
.modal-bg.open { opacity: 1; pointer-events: auto; }
.modal-card {
  width: min(520px, calc(100vw - 28px)); max-width: 100%; max-height: 86vh;
  background: var(--surface-1);
  border: 0.5px solid var(--m-accent, var(--border-hi));
  border-radius: var(--r-card); overflow: hidden;
  display: flex; flex-direction: column;
  transform: translate(var(--ox, 0px), var(--oy, 0px)) scale(0.22);
  opacity: 0;
  transition: transform var(--sp-med), opacity .22s ease;
  will-change: transform, opacity;
}
.modal-bg.open .modal-card { transform: translate(0, 0) scale(1); opacity: 1; }
.modal-head {
  display: flex; align-items: center; justify-content: space-between; gap: 8px;
  padding: 12px 16px; border-bottom: 0.5px solid var(--border);
}
.modal-title { display: flex; align-items: center; gap: 8px; font-size: 14px; font-weight: 700; color: var(--text); }
.modal-title svg { width: 18px; height: 18px; color: var(--m-accent, var(--accent)); stroke-width: 1.9; }
.modal-body { padding: 12px 14px; overflow-y: auto; overflow-x: hidden; display: flex; flex-direction: column; gap: 10px; }
.modal-foot {
  display: flex; align-items: center; justify-content: flex-end; gap: 8px;
  padding: 10px 16px; border-top: 0.5px solid var(--border);
}
.modal-card .btn-prim { background: var(--m-accent, var(--accent)); color: #061016; border-color: transparent; }
[data-theme="frost"] .modal-card .btn-prim, [data-theme="sand"] .modal-card .btn-prim { color: #ffffff; }

/* Per-Window Semantic Colors matching Header Icons */
#tgProxyModal .modal-card { --m-accent: var(--c-tg); }
#backupModal .modal-card { --m-accent: var(--c-backup); }
#themeModal .modal-card { --m-accent: var(--c-theme); }
#updateModal .modal-card { --m-accent: var(--c-update); }
#passModal .modal-card { --m-accent: var(--c-sec); }

/* Header Menu Drawer — Synced with Active Theme Tokens */
.oled-drawer .modal-card {
  background: var(--surface-1);
  border: 0.5px solid var(--border);
  color: var(--text);
}
.oled-drawer .ui-row { background: var(--surface-2); border-color: var(--border); color: var(--text); }
.oled-drawer .modal-head { border-color: var(--border); }
.oled-drawer .modal-title { color: var(--text); }

/* Theme Swatch Grid inside Appearance Studio */
.swatch-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; }
@media (min-width: 480px) { .swatch-grid { grid-template-columns: repeat(3, 1fr); } }
.swatch {
  display: flex; align-items: center; gap: 8px; padding: 10px;
  border-radius: 14px; border: 0.5px solid var(--border-hi);
  background: var(--surface-2); color: var(--text); font-size: 12px; font-weight: 600;
  cursor: pointer; transition: border-color var(--fx-fast), transform var(--sp-fast);
}
.swatch:active { transform: scale(0.96); }
.swatch.on { border-color: var(--c-theme); background: rgba(167, 139, 250, 0.14); }
.swatch-dot { width: 18px; height: 18px; border-radius: 50%; flex-shrink: 0; border: 0.5px solid rgba(255,255,255,0.22); }

/* File Drop Zone */
.drop-zone {
  border: 0.5px dashed var(--m-accent, var(--accent)); border-radius: 14px;
  padding: 16px; text-align: center; cursor: pointer;
  background: var(--surface-2);
  display: flex; flex-direction: column; align-items: center; gap: 6px;
}
.drop-zone svg { width: 24px; height: 24px; color: var(--m-accent, var(--accent)); }

/* Client Apps Grid */
.app-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 6px; }
@media (min-width: 640px) { .app-grid { grid-template-columns: repeat(4, 1fr); } }
.app-link {
  display: flex; flex-direction: column; gap: 2px; padding: 10px 12px;
  border-radius: 12px; border: 0.5px solid var(--border); background: var(--surface-2);
  color: var(--text); text-decoration: none; font-size: 12px; font-weight: 600;
  transition: border-color var(--fx-fast);
}
.app-link:hover { border-color: var(--accent); }
.app-link span { font-size: 10.5px; color: var(--muted); font-weight: 400; }

/* Toast */
.toast {
  position: fixed; bottom: 18px; left: 50%; transform: translateX(-50%) translateY(16px);
  z-index: 200; padding: 9px 16px; border-radius: 18px;
  max-width: min(92vw, 380px); text-align: center; line-height: 1.45;
  background: var(--surface-3); border: 0.5px solid var(--border-hi); color: var(--text);
  font-size: 12px; font-weight: 600; opacity: 0; pointer-events: none;
  transition: opacity .2s, transform .2s;
}
.toast.show { opacity: 1; transform: translateX(-50%) translateY(0); }

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
}

/* v7.5.1 Help Guide & Settings Studio — Native MiLiOS Mobile-First UI */
#helpGuideModal .modal-card { --m-accent: var(--c-theme, var(--accent)); }
#helpGuideModal .u-tabs {
  display: flex; flex-wrap: nowrap; overflow-x: auto; gap: 5px;
  scrollbar-width: none; -webkit-overflow-scrolling: touch; padding: 4px;
}
#helpGuideModal .u-tabs::-webkit-scrollbar { display: none; }
#helpGuideModal .u-tab {
  flex: 0 0 auto; white-space: nowrap; font-size: calc(var(--fs, 13.5px) - 2px); padding: 6px 10px;
}
.hg-grid { display: flex; flex-direction: column; gap: 8px; }
.hg-card {
  background: var(--surface-2); border: 0.5px solid var(--border);
  border-radius: 13px; padding: 10px 12px; transition: border-color .18s ease;
}
.hg-card:hover { border-color: color-mix(in srgb, var(--m-accent, var(--accent)) 45%, transparent); }
.hg-title {
  display: flex; align-items: center; justify-content: space-between; gap: 6px; flex-wrap: wrap;
  font-size: calc(var(--fs, 13.5px) - 1px); font-weight: 700; margin-bottom: 5px; color: var(--text);
}
.hg-badge {
  font-size: 10px; font-weight: 600; padding: 2px 7px; border-radius: 999px;
  background: color-mix(in srgb, var(--m-accent, var(--accent)) 16%, transparent);
  color: var(--m-accent, var(--accent)); white-space: nowrap;
}
.hg-badge.warn { background: rgba(245, 158, 11, 0.16); color: #f59e0b; }
.hg-badge.err { background: rgba(239, 68, 68, 0.16); color: #ef4444; }
.hg-txt { font-size: calc(var(--fs, 13.5px) - 1.8px); line-height: 1.72; color: var(--muted); word-break: break-word; }
.hg-txt b { color: var(--text); font-weight: 600; }
.hg-code {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 10.5px;
  padding: 1px 5px; border-radius: 5px; background: var(--surface-3, rgba(128,128,128,.16));
  color: var(--text); direction: ltr; display: inline-block; max-width: 100%; overflow-wrap: anywhere;
}
.diag-box { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 7px; margin-top: 8px; }
.diag-item {
  background: var(--surface-1); border: 0.5px solid var(--border);
  border-radius: 11px; padding: 8px 6px; text-align: center; min-width: 0;
}
.diag-lbl { font-size: 10.5px; color: var(--muted); margin-bottom: 3px; }
.diag-val { font-size: calc(var(--fs, 13.5px) - 0.5px); font-weight: 700; color: var(--text); direction: ltr; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
@media (max-width: 520px) {
  .modal-bg { padding: 10px; }
  .modal-card { width: calc(100vw - 24px); max-height: 85vh; }
  .modal-head { padding: 10px 12px; }
  .modal-title { font-size: calc(var(--fs, 13.5px) - 0.5px); }
  .modal-body { padding: 10px 12px; gap: 9px; }
  .modal-foot { padding: 9px 12px; }
}

/* v7.5.2 Pinned Modal Tabs & Confirmation Dialog */
.modal-tabs-wrap {
  flex-shrink: 0;
  padding: 8px 12px 6px;
  border-bottom: 0.5px solid var(--border);
  background: var(--surface-1);
}
.modal-tabs-wrap .u-tabs {
  margin: 0;
  flex-shrink: 0;
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 4px;
  padding: 4px;
  border-radius: 16px;
  background: var(--bg);
  border: 1px solid var(--border-hi);
}
.modal-tabs-wrap .u-tab {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 3px;
  padding: 7px 2px;
  border-radius: 12px;
  font-family: var(--font);
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: -0.01em;
  white-space: nowrap;
  border: 1px solid transparent;
  color: var(--muted);
  transition: background var(--fx-fast), color var(--fx-fast), border-color var(--fx-fast), box-shadow var(--fx-fast), transform var(--fx-fast);
}
.modal-tabs-wrap .u-tab svg { width: 15px; height: 15px; opacity: 0.78; transition: opacity var(--fx-fast), transform var(--fx-fast); }
.modal-tabs-wrap .u-tab {
  border-radius: 999px;
}
.modal-tabs-wrap .u-tab.on {
  background: var(--accent-soft);
  color: var(--accent);
  border-color: transparent;
  box-shadow: none;
}
.modal-tabs-wrap .u-tab.on svg { opacity: 1; transform: translateY(-0.5px); }
.u-pane { gap: 11px; }
.u-grp {
  background: linear-gradient(180deg, var(--surface-2), color-mix(in srgb, var(--surface-2) 65%, var(--bg)));
  border: 1px solid var(--border-hi);
  border-radius: 16px;
  padding: 11px 13px;
  display: flex;
  flex-direction: column;
  gap: 0;
  transition: border-color var(--fx-fast);
}
.u-grp.open {
  border-color: color-mix(in srgb, var(--accent) 28%, var(--border-hi));
}
.u-grp-hd {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  cursor: pointer;
  user-select: none;
  padding: 2px 0;
  border: none;
  background: transparent;
  width: 100%;
  text-align: start;
  font-family: var(--font);
}
.u-grp.open > .u-grp-hd {
  padding-bottom: 9px;
  border-bottom: 1px solid var(--border);
}
.u-grp-right {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  flex-shrink: 0;
}
.u-grp-chev {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border-radius: 999px;
  background: var(--bg);
  border: 1px solid var(--border);
  color: var(--muted);
  transition: transform var(--fx-fast), color var(--fx-fast), border-color var(--fx-fast);
}
.u-grp-chev svg { width: 13px; height: 13px; }
.u-grp.open > .u-grp-hd .u-grp-chev {
  transform: rotate(180deg);
  color: var(--accent);
  border-color: color-mix(in srgb, var(--accent) 35%, transparent);
}
.u-grp-body {
  display: none;
  flex-direction: column;
  gap: 10px;
  padding-top: 10px;
}
.u-grp.open > .u-grp-body {
  display: flex;
}
.u-grp-title {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 12.5px;
  font-weight: 700;
  color: var(--text);
}
.u-grp-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 8px color-mix(in srgb, var(--accent) 65%, transparent);
  flex-shrink: 0;
}
.u-grp-hd .u-grp-tag {
  font-size: 10px;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 999px;
  background: var(--accent-soft);
  color: var(--accent);
  border: 1px solid color-mix(in srgb, var(--accent) 26%, transparent);
  letter-spacing: 0.01em;
}
.u-grp-body > .sw-row {
  margin: 0;
  padding: 8px 2px;
  background: transparent;
  border: none;
  border-radius: 0;
  border-bottom: 1px solid var(--border);
}
.u-grp-body > .sw-row:last-child {
  border-bottom: none;
  padding-bottom: 2px;
}
.u-pair {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 9px;
}
.u-act-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 6px;
}
.u-act-bar .btn {
  flex: 1 1 auto;
  justify-content: center;
  min-height: 32px;
  border-radius: 10px;
  font-size: 11.5px;
}
.u-textarea {
  width: 100%;
  min-height: 56px;
  padding: 10px 12px;
  border-radius: 12px;
  resize: vertical;
  line-height: 1.55;
  font-size: 12px;
  direction: ltr;
  text-align: left;
}
#userModal .port-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(56px, 1fr));
  gap: 6px;
}
#userModal .port-chip {
  text-align: center;
  padding: 6px 4px;
  border-radius: 10px;
  font-size: 11.5px;
  transition: background var(--fx-fast), border-color var(--fx-fast), color var(--fx-fast);
}
#userModal .modal-foot {
  display: flex;
  gap: 8px;
  padding: 12px 16px;
  border-top: 1px solid var(--border);
}
#userModal .modal-foot .btn-prim { flex: 1; justify-content: center; min-height: 40px; border-radius: 12px; }
#userModal .modal-foot .btn:not(.btn-prim) { min-width: 92px; justify-content: center; min-height: 40px; border-radius: 12px; }
#userModal .modal-card, #helpGuideModal .modal-card { height: min(620px, 84vh); }
#userModal .modal-body, #helpGuideModal .modal-body { flex: 1 1 auto; min-height: 0; }
@media (max-width: 520px) { #userModal .modal-card, #helpGuideModal .modal-card { height: 82vh; } }
#confirmActionModal .modal-card { width: min(400px, calc(100vw - 28px)); --m-accent: var(--danger, #ef4444); }
#confirmActionModal.warn-mode .modal-card { --m-accent: var(--c-amber, #f59e0b); }
.cfm-msg { font-size: calc(var(--fs, 13.5px) - 0.5px); line-height: 1.75; color: var(--text); }
.cfm-sub { font-size: calc(var(--fs, 13.5px) - 1.5px); color: var(--muted); margin-top: 4px; }

/* v7.6.6 Dashboard Polish — strict equal columns, compact mobile fit */
.kpi-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
@media (min-width:900px){.kpi-grid{grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}}
.kpi{min-width:0;max-width:100%;overflow:hidden;padding:10px 11px;display:flex;flex-direction:column;justify-content:space-between;min-height:102px;gap:5px}
.kpi-top{font-size:11px;gap:6px;min-width:0}
.kpi-top span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.kpi-top svg{width:14px;height:14px;flex-shrink:0}
.kpi-val{font-size:18px;text-align:right;unicode-bidi:isolate;letter-spacing:-.02em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
html[dir="ltr"] .kpi-val{text-align:left}
.kpi-sub{font-size:10px;flex-wrap:nowrap;justify-content:space-between;gap:4px;white-space:nowrap;min-width:0}
.kpi-sub .pill{font-size:9.5px;padding:2px 6px;flex-shrink:0;line-height:1.25}
.kpi-sub > span:last-child{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.kv-row{gap:12px}
.kv-k{white-space:nowrap;flex-shrink:0}
.kv-v{unicode-bidi:isolate;text-align:left;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
html[dir="ltr"] .kv-v{text-align:right}
.kv-row.kv-ctrl{align-items:center;gap:10px;padding:7px 0}
.kv-row.kv-ctrl .kv-k{white-space:normal;flex:1 1 auto;min-width:0;line-height:1.4}
.kv-row.kv-ctrl .kv-v{display:inline-flex;align-items:center;gap:8px;flex-shrink:0;overflow:visible;white-space:nowrap;direction:inherit;font-family:var(--font);text-align:start}
.btn.btn-pill-xs{height:26px;padding:0 10px;font-size:11px;border-radius:99px;line-height:1}
${FLAGSHIP_STYLES}`;
