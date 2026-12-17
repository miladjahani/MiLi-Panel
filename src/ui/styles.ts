export const PANEL_STYLES = `
/* === MiLiOS v5.0 — 2026 Material 3 Expressive + Ultra-Fast Mobile-First Architecture ===
 * Zero canvas loops, zero backdrop-blur lag, 0.5px hairline borders, 6 themes, 3 UI modes, custom fonts.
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
  --r-card: 22px;
  --r-ctl: 999px;
  --r-in: 12px;
  --pad-card: 15px;
  --gap-main: 12px;
  --fs: 13.5px;
  --font: 'Vazirmatn', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
  --mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  --sp-fast: 260ms cubic-bezier(0.34, 1.45, 0.64, 1);
  --sp-med: 360ms cubic-bezier(0.22, 1.18, 0.36, 1);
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

/* App Shell — Mobile-first -> Desktop */
.shell {
  width: 100%; max-width: 540px; margin: 0 auto;
  padding: 10px 10px 76px;
  display: flex; flex-direction: column; gap: var(--gap-main);
}
@media (min-width: 900px) {
  .shell { max-width: 1100px; padding: 16px 24px 40px; gap: 14px; }
}

/* Top Header — Ultra-thin 0.5px hairline, ZERO borders around icon buttons, each icon has its own semantic color */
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
  position: absolute; top: 5px; inset-inline-end: 5px;
  width: 6px; height: 6px; border-radius: 50%;
  background: var(--c-update); display: none;
}
.hdr-ico.has-dot .dot { display: block; }
.lang-pill {
  font-size: 11px; font-weight: 700; font-family: var(--mono);
  min-width: 30px;
}

/* Color-coded header buttons */
.ic-tg { --ico-c: var(--c-tg); }
.ic-backup { --ico-c: var(--c-backup); }
.ic-theme { --ico-c: var(--c-theme); }
.ic-update { --ico-c: var(--c-update); }
.ic-sec { --ico-c: var(--c-sec); }
.ic-lang { --ico-c: var(--c-lang); }
.ic-danger { --ico-c: var(--c-danger); }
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
.dock-btn.active {
  background: var(--accent-soft);
  color: var(--accent);
}

/* Main Tab Window */
.win {
  display: none; flex-direction: column;
  background: var(--surface-1); border: 0.5px solid var(--border);
  border-radius: var(--r-card); overflow: hidden;
}
.win.active { display: flex; animation: winIn .22s cubic-bezier(0.2, 0, 0, 1); }
@keyframes winIn { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }

.win-head {
  display: flex; align-items: center; justify-content: space-between; gap: 8px;
  padding: 11px 14px; border-bottom: 0.5px solid var(--border);
  background: var(--surface-1);
}
.win-title { display: flex; align-items: center; gap: 8px; font-size: 14px; font-weight: 700; color: var(--text); }
.win-title svg { width: 17px; height: 17px; color: var(--accent); stroke-width: 1.85; }
.win-tools { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
.win-body { padding: var(--pad-card); display: flex; flex-direction: column; gap: 12px; }

/* M3E Buttons — Shape Morph on Press, Hairline Borders, Zero Bloat */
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
.btn.btn-prim {
  background: var(--accent); color: var(--accent-on); border-color: transparent;
}
.btn.btn-prim:hover { opacity: 0.92; background: var(--accent); }
.btn.btn-tonal {
  background: var(--accent-soft); color: var(--accent); border-color: transparent;
}
.btn.btn-danger {
  background: rgba(251, 113, 133, 0.10); color: var(--c-danger);
  border-color: rgba(251, 113, 133, 0.25);
}

/* Single Ready Quick-Create Banner in Users Tab */
.quick-cta {
  width: 100%; height: 42px;
  background: var(--accent-soft); color: var(--accent);
  border: 0.5px solid var(--accent); border-radius: var(--r-ctl);
  display: flex; align-items: center; justify-content: center; gap: 8px;
  font-family: var(--font); font-size: 13px; font-weight: 700; cursor: pointer;
  transition: transform var(--sp-fast), border-radius var(--sp-fast), background var(--fx-fast);
}
.quick-cta svg { width: 17px; height: 17px; stroke-width: 2; }
.quick-cta:active { transform: scale(0.97); border-radius: 12px; }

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
  display: inline-flex; align-items: center; gap: 4px;
  padding: 2px 8px; border-radius: 99px;
  font-size: 10.5px; font-weight: 600; font-family: var(--mono);
  background: var(--accent-soft); color: var(--accent);
}
.pill.muted { background: var(--surface-3); color: var(--text-2); }
.pill.cyan { background: rgba(56, 189, 248, 0.14); color: var(--c-tg); }
.pill.danger { background: rgba(251, 113, 133, 0.14); color: var(--c-danger); }

/* Key-Value & Client Apps Cards */
.kv-card {
  background: var(--surface-2); border: 0.5px solid var(--border);
  border-radius: calc(var(--r-card) - 4px); padding: 12px 14px;
  display: flex; flex-direction: column; gap: 6px;
}
.kv-row {
  display: flex; align-items: center; justify-content: space-between; gap: 10px;
  padding: 5px 0; border-bottom: 0.5px solid var(--border);
  font-size: 12px;
}
.kv-row:last-child { border-bottom: none; padding-bottom: 0; }
.kv-k { color: var(--muted); }
.kv-v { color: var(--text); font-family: var(--mono); font-weight: 600; direction: ltr; text-align: end; }

/* User Cards — Optimized with content-visibility for 60fps on weak phones */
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
.u-tags { display: flex; flex-wrap: wrap; gap: 5px; }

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

/* Country Selector Chips */
.reg-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(86px, 1fr)); gap: 6px; }
.reg-chip {
  display: flex; align-items: center; justify-content: space-between; gap: 4px;
  padding: 8px 9px; border-radius: 12px;
  border: 0.5px solid var(--border); background: var(--surface-2);
  color: var(--text-2); font-size: 11.5px; font-weight: 600; cursor: pointer;
  transition: border-radius var(--sp-fast), background var(--fx-fast), color var(--fx-fast), transform var(--sp-fast);
}
.reg-chip:active { transform: scale(0.95); }
.reg-chip.on {
  border-color: var(--accent); color: var(--accent);
  background: var(--accent-soft); border-radius: var(--r-ctl);
}
.cc-code {
  display: inline-flex; align-items: center; justify-content: center;
  padding: 1px 5px; border-radius: 5px; font-size: 10.5px; font-weight: 700;
  font-family: var(--mono); background: var(--surface-3); color: var(--text);
}
.reg-chip.on .cc-code { background: var(--accent); color: var(--accent-on); }

/* Forms & Inputs — Hairline borders */
.field { display: flex; flex-direction: column; gap: 5px; }
.field label { font-size: 11.5px; font-weight: 600; color: var(--muted); }
input[type="text"], input[type="password"], input[type="number"], select, textarea {
  width: 100%; padding: 9px 11px; border-radius: var(--r-in);
  border: 0.5px solid var(--border-hi); background: var(--bg); color: var(--text);
  font-family: var(--font); font-size: 12.5px; outline: none;
  transition: border-color var(--fx-fast);
}
input:focus, select:focus, textarea:focus { border-color: var(--accent); }
.mono { font-family: var(--mono) !important; direction: ltr; text-align: left; }
.form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
@media (max-width: 560px) { .form-grid { grid-template-columns: 1fr; } }

/* Color-Coded Fluid Modals — Spring from clicked button to screen center, ZERO heavy blur */
.modal-bg {
  position: fixed; inset: 0; z-index: 90;
  display: grid; place-items: center; padding: 14px;
  background: rgba(0, 0, 0, 0.72);
  opacity: 0; pointer-events: none;
  transition: opacity .2s ease;
}
.modal-bg.open { opacity: 1; pointer-events: auto; }
.modal-card {
  width: min(540px, 100%); max-height: 88vh;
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
.modal-body { padding: 14px 16px; overflow-y: auto; display: flex; flex-direction: column; gap: 12px; }
.modal-foot {
  display: flex; align-items: center; justify-content: flex-end; gap: 8px;
  padding: 10px 16px; border-top: 0.5px solid var(--border);
}
/* Modal accent button inherits the window's unique color */
.modal-card .btn-prim {
  background: var(--m-accent, var(--accent));
  color: #061016;
  border-color: transparent;
}
[data-theme="frost"] .modal-card .btn-prim, [data-theme="sand"] .modal-card .btn-prim { color: #ffffff; }

/* Per-Window Semantic Colors matching Header Icons */
#tgProxyModal .modal-card { --m-accent: var(--c-tg); }
#backupModal .modal-card { --m-accent: var(--c-backup); }
#themeModal .modal-card { --m-accent: var(--c-theme); }
#updateModal .modal-card { --m-accent: var(--c-update); }
#passModal .modal-card { --m-accent: var(--c-sec); }

/* Header Menu Drawer — TRUE OLED BLACK (#000000) */
.oled-drawer .modal-card {
  background: #000000 !important;
  border: 0.5px solid rgba(255, 255, 255, 0.14);
  color: #f1f5f9;
}
.oled-drawer .ui-row { background: #0c0f14; border-color: rgba(255, 255, 255, 0.08); color: #f1f5f9; }
.oled-drawer .modal-head { border-color: rgba(255, 255, 255, 0.09); }
.oled-drawer .modal-title { color: #f1f5f9; }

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
  z-index: 200; padding: 9px 16px; border-radius: 99px;
  background: var(--surface-3); border: 0.5px solid var(--border-hi); color: var(--text);
  font-size: 12px; font-weight: 600; opacity: 0; pointer-events: none;
  transition: opacity .2s, transform .2s;
}
.toast.show { opacity: 1; transform: translateX(-50%) translateY(0); }

/* Reduced Motion */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
}
`;
