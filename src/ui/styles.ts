export const PANEL_STYLES = `
:root {
  color-scheme: dark;
  --bg: #000000;
  --bg-2: #040c07;
  --surface: rgba(7, 18, 11, 0.90);
  --surface-2: rgba(11, 27, 17, 0.94);
  --surface-3: rgba(15, 36, 22, 0.96);
  --oled: #000000;
  --border: rgba(0, 255, 102, 0.16);
  --border-hi: rgba(0, 255, 102, 0.42);
  --text: #eef7f1;
  --text-2: #b8cfc0;
  --muted: #789482;
  --neon: #00ff66;
  --neon-2: #39ff14;
  --cyan: #38bdf8;
  --amber: #f59e0b;
  --danger: #ff4d6d;
  --r-sm: 10px;
  --r-md: 14px;
  --r-lg: 20px;
  --font: 'Vazirmatn', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
  --mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
}

[data-theme="light"] {
  color-scheme: light;
  --bg: #f3f7f4;
  --bg-2: #e7efe9;
  --surface: rgba(255, 255, 255, 0.94);
  --surface-2: rgba(244, 249, 246, 0.98);
  --surface-3: rgba(232, 243, 236, 0.98);
  --oled: #000000;
  --border: rgba(5, 150, 105, 0.18);
  --border-hi: rgba(5, 150, 105, 0.45);
  --text: #0b1f13;
  --text-2: #2e4d3a;
  --muted: #587563;
  --neon: #059669;
  --neon-2: #10b981;
  --cyan: #0284c7;
  --danger: #e11d48;
}

*, *::before, *::after { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }

html, body {
  margin: 0; padding: 0; min-height: 100%;
  background: var(--bg); color: var(--text);
  font-family: var(--font); font-size: 13.5px; line-height: 1.6;
  overflow-x: hidden;
  scrollbar-color: rgba(0,255,102,0.32) transparent;
  scrollbar-width: thin;
}

::selection { background: rgba(0, 255, 102, 0.28); color: #ffffff; }
::-webkit-scrollbar { width: 6px; height: 6px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: rgba(0, 255, 102, 0.28); border-radius: 99px; }
::-webkit-scrollbar-thumb:hover { background: rgba(0, 255, 102, 0.55); }

#bgCanvas {
  position: fixed; inset: 0; width: 100%; height: 100%;
  z-index: 0; pointer-events: none; opacity: 0.72;
  transition: opacity 0.35s ease;
}
html.gfx-off #bgCanvas, html.gfx-off .cursor-fx { display: none !important; }

/* Physics Cursor & Touch Ripple */
.cursor-dot {
  position: fixed; width: 7px; height: 7px; border-radius: 50%;
  background: var(--neon); box-shadow: 0 0 12px var(--neon);
  pointer-events: none; z-index: 9999; transform: translate(-50%,-50%);
  opacity: 0; transition: opacity .2s;
}
.cursor-ring {
  position: fixed; width: 32px; height: 32px; border-radius: 50%;
  border: 1.5px solid rgba(0, 255, 102, 0.45);
  pointer-events: none; z-index: 9998; transform: translate(-50%,-50%);
  opacity: 0; transition: width .18s, height .18s, border-color .18s, opacity .2s;
}
@media (pointer: coarse) { .cursor-dot, .cursor-ring { display: none !important; } }

.touch-ripple {
  position: fixed; width: 14px; height: 14px; border-radius: 50%;
  border: 1.5px solid var(--neon); pointer-events: none; z-index: 9997;
  transform: translate(-50%,-50%) scale(0.4); opacity: 0.9;
  animation: rippleOut .52s cubic-bezier(.16,1,.3,1) forwards;
}
@keyframes rippleOut {
  to { transform: translate(-50%,-50%) scale(4.8); opacity: 0; }
}

/* App Shell: Mobile-first -> Desktop responsive */
.shell {
  position: relative; z-index: 2;
  width: 100%; max-width: 520px; margin: 0 auto;
  padding: 12px 12px 84px;
  display: flex; flex-direction: column; gap: 12px;
}
@media (min-width: 900px) {
  .shell { max-width: 1080px; padding: 18px 24px 44px; gap: 16px; }
}

/* Top Header — ZERO borders around icon buttons */
.topbar {
  position: sticky; top: 8px; z-index: 40;
  display: flex; align-items: center; justify-content: space-between; gap: 8px;
  padding: 8px 12px; border-radius: var(--r-lg);
  background: rgba(3, 10, 6, 0.84);
  backdrop-filter: blur(18px) saturate(140%);
  border: 1px solid var(--border);
}
[data-theme="light"] .topbar { background: rgba(255, 255, 255, 0.88); }

.brand-grp { display: flex; align-items: center; gap: 10px; min-width: 0; }
.brand-logo {
  width: 34px; height: 34px; border-radius: 10px; overflow: hidden; flex-shrink: 0;
  display: grid; place-items: center; background: #031108;
  box-shadow: 0 0 14px rgba(0, 255, 102, 0.25);
}
.brand-logo img, .brand-logo svg { width: 100%; height: 100%; object-fit: cover; display: block; }
.brand-txt { display: flex; flex-direction: column; line-height: 1.2; }
.brand-name { font-size: 14.5px; font-weight: 700; letter-spacing: -0.01em; color: var(--text); }
.brand-sub { font-size: 11px; color: var(--muted); font-family: var(--mono); }

.hdr-actions { display: flex; align-items: center; gap: 2px; flex-wrap: nowrap; }
.hdr-ico {
  width: 36px; height: 36px; padding: 0;
  border: none !important; background: transparent !important; box-shadow: none !important;
  color: var(--text-2); border-radius: 10px;
  display: inline-flex; align-items: center; justify-content: center;
  cursor: pointer; position: relative; text-decoration: none;
  transition: color .18s ease, transform .18s ease, filter .18s ease;
}
.hdr-ico svg { width: 19px; height: 19px; stroke-width: 1.75; }
.hdr-ico:hover { color: var(--neon); transform: translateY(-1px); filter: drop-shadow(0 0 8px rgba(0,255,102,0.55)); }
.hdr-ico:active { transform: scale(0.90); }
.hdr-ico.tg { color: var(--cyan); }
.hdr-ico.tg:hover { color: #7dd3fc; filter: drop-shadow(0 0 8px rgba(56,189,248,0.65)); }
.hdr-ico.danger:hover { color: var(--danger); filter: drop-shadow(0 0 8px rgba(255,77,109,0.55)); }
.hdr-ico .dot {
  position: absolute; top: 6px; inset-inline-end: 6px;
  width: 7px; height: 7px; border-radius: 50%;
  background: var(--neon); box-shadow: 0 0 8px var(--neon);
  display: none;
}
.hdr-ico.has-dot .dot { display: block; }
.lang-pill {
  font-size: 11px; font-weight: 700; font-family: var(--mono);
  color: var(--neon); padding: 4px 6px; min-width: 32px;
}

/* Tab Navigation Dock */
.dock {
  display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px;
  padding: 6px; border-radius: var(--r-lg);
  background: var(--surface); border: 1px solid var(--border);
  backdrop-filter: blur(16px);
}
.dock-btn {
  border: none; background: transparent; color: var(--muted);
  padding: 9px 6px; border-radius: 14px;
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px;
  font-family: var(--font); font-size: 12px; font-weight: 600; cursor: pointer;
  transition: color .2s, background .22s, transform .18s, box-shadow .22s;
}
.dock-btn svg { width: 18px; height: 18px; stroke-width: 1.75; }
.dock-btn:hover { color: var(--text); }
.dock-btn:active { transform: scale(0.95); }
.dock-btn.active {
  background: linear-gradient(135deg, rgba(0, 255, 102, 0.22), rgba(56, 189, 248, 0.16));
  color: var(--text);
  box-shadow: inset 0 0 0 1px rgba(0, 255, 102, 0.45), 0 0 18px rgba(0, 255, 102, 0.22);
}
.dock-btn.active svg { color: var(--neon); }

/* Window Frame */
.win {
  display: none; flex-direction: column;
  background: var(--surface); border: 1px solid var(--border);
  border-radius: var(--r-lg); overflow: hidden;
  backdrop-filter: blur(18px);
}
.win.active { display: flex; animation: winEnter .32s cubic-bezier(.22, 1.15, .36, 1); }
@keyframes winEnter {
  from { opacity: 0; transform: translateY(10px) scale(0.985); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}

.win-head {
  display: flex; align-items: center; justify-content: space-between; gap: 10px;
  padding: 12px 16px; border-bottom: 1px solid var(--border);
  background: rgba(0, 255, 102, 0.03);
}
.win-title {
  display: flex; align-items: center; gap: 10px;
  font-size: 14.5px; font-weight: 700; color: var(--text);
}
.win-title svg { width: 18px; height: 18px; color: var(--neon); stroke-width: 1.75; }
.win-dots { display: flex; gap: 5px; }
.win-dots i { width: 8px; height: 8px; border-radius: 50%; display: block; opacity: 0.8; }
.win-dots i:nth-child(1) { background: #ff5f56; }
.win-dots i:nth-child(2) { background: #ffbd2e; }
.win-dots i:nth-child(3) { background: #00ff66; }
.win-tools { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.win-body { padding: 16px; display: flex; flex-direction: column; gap: 14px; }

/* Pulsing Neon Ready Buttons */
@keyframes neonPulse {
  0%, 100% { box-shadow: 0 0 10px rgba(0, 255, 102, 0.34), inset 0 0 0 1px rgba(0, 255, 102, 0.55); }
  50% { box-shadow: 0 0 22px rgba(0, 255, 102, 0.72), inset 0 0 0 1px rgba(0, 255, 102, 0.92); }
}
@keyframes cyanPulse {
  0%, 100% { box-shadow: 0 0 10px rgba(56, 189, 248, 0.32), inset 0 0 0 1px rgba(56, 189, 248, 0.55); }
  50% { box-shadow: 0 0 22px rgba(56, 189, 248, 0.70), inset 0 0 0 1px rgba(56, 189, 248, 0.92); }
}

.btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 7px;
  height: 38px; padding: 0 14px; border-radius: var(--r-sm);
  border: 1px solid var(--border); background: var(--surface-2); color: var(--text);
  font-family: var(--font); font-size: 12.5px; font-weight: 600;
  cursor: pointer; text-decoration: none; white-space: nowrap;
  transition: transform .16s ease, border-color .18s ease, background .18s ease, box-shadow .18s ease;
}
.btn svg { width: 16px; height: 16px; stroke-width: 1.75; flex-shrink: 0; }
.btn:hover { border-color: var(--border-hi); background: var(--surface-3); }
.btn:active { transform: scale(0.96); }
.btn.sm { height: 32px; padding: 0 11px; font-size: 12px; }
.btn.btn-prim, .btn.btn-ready {
  background: linear-gradient(135deg, rgba(0, 255, 102, 0.22), rgba(16, 185, 129, 0.18));
  border-color: rgba(0, 255, 102, 0.65); color: var(--text);
  animation: neonPulse 2.4s ease-in-out infinite;
}
[data-theme="light"] .btn.btn-prim, [data-theme="light"] .btn.btn-ready {
  background: #059669; color: #ffffff; border-color: #059669;
}
.btn.btn-tg {
  background: linear-gradient(135deg, rgba(56, 189, 248, 0.22), rgba(2, 132, 199, 0.18));
  border-color: rgba(56, 189, 248, 0.65); color: var(--text);
  animation: cyanPulse 2.4s ease-in-out infinite;
}
.btn.btn-danger {
  border-color: rgba(255, 77, 109, 0.42); color: #ff8097;
  background: rgba(255, 77, 109, 0.08);
}
.btn.btn-danger:hover { border-color: var(--danger); background: rgba(255, 77, 109, 0.16); }

/* KPI Dashboard Grid */
.kpi-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }
@media (min-width: 900px) { .kpi-grid { grid-template-columns: repeat(4, 1fr); } }
.kpi {
  background: var(--surface-2); border: 1px solid var(--border);
  border-radius: var(--r-md); padding: 14px 16px;
  display: flex; flex-direction: column; gap: 8px;
  transition: border-color .2s, transform .2s;
}
.kpi:hover { border-color: var(--border-hi); transform: translateY(-2px); }
.kpi-top { display: flex; align-items: center; justify-content: space-between; color: var(--muted); font-size: 12px; font-weight: 600; }
.kpi-top svg { width: 17px; height: 17px; color: var(--neon); stroke-width: 1.75; }
.kpi-val { font-size: 22px; font-weight: 700; color: var(--text); font-variant-numeric: tabular-nums; line-height: 1.2; }
.kpi-sub { font-size: 11.5px; color: var(--muted); display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }

.pill {
  display: inline-flex; align-items: center; gap: 5px;
  padding: 3px 9px; border-radius: 99px;
  font-size: 11px; font-weight: 600; font-family: var(--mono);
  background: rgba(0, 255, 102, 0.10); border: 1px solid rgba(0, 255, 102, 0.25);
  color: var(--neon);
}
.pill.cyan { background: rgba(56, 189, 248, 0.10); border-color: rgba(56, 189, 248, 0.28); color: var(--cyan); }
.pill.muted { background: var(--surface-3); border-color: var(--border); color: var(--text-2); }
.pill.danger { background: rgba(255, 77, 109, 0.12); border-color: rgba(255, 77, 109, 0.32); color: #ff8097; }

/* Key-Value List Cards */
.kv-card {
  background: var(--surface-2); border: 1px solid var(--border);
  border-radius: var(--r-md); padding: 14px 16px;
  display: flex; flex-direction: column; gap: 10px;
}
.kv-row {
  display: flex; align-items: center; justify-content: space-between; gap: 12px;
  padding: 6px 0; border-bottom: 1px solid rgba(255,255,255,0.05);
  font-size: 12.5px;
}
.kv-row:last-child { border-bottom: none; padding-bottom: 0; }
.kv-k { color: var(--muted); }
.kv-v { color: var(--text); font-family: var(--mono); font-weight: 600; direction: ltr; text-align: end; }

/* Quick Action Orbs Row */
.orbs {
  display: flex; align-items: center; justify-content: center; gap: 12px; flex-wrap: wrap;
  padding: 6px 0;
}
.orb {
  width: 46px; height: 46px; border-radius: 50%;
  border: 1.5px solid var(--orb-c, var(--neon));
  background: rgba(0, 255, 102, 0.07);
  color: var(--orb-c, var(--neon));
  display: grid; place-items: center; cursor: pointer;
  box-shadow: 0 0 14px color-mix(in srgb, var(--orb-c, var(--neon)) 32%, transparent);
  transition: transform .18s ease, box-shadow .2s ease;
  animation: neonPulse 2.8s ease-in-out infinite;
}
.orb svg { width: 20px; height: 20px; stroke-width: 1.8; }
.orb:hover { transform: translateY(-2px) scale(1.06); }
.orb:active { transform: scale(0.92); }
.orb.orb-tg { --orb-c: #38bdf8; background: rgba(56, 189, 248, 0.10); animation-name: cyanPulse; }
.orb.orb-amber { --orb-c: #f59e0b; background: rgba(245, 158, 11, 0.09); }
.orb.orb-violet { --orb-c: #a78bfa; background: rgba(167, 139, 250, 0.09); }
.orb.orb-rose { --orb-c: #fb7185; background: rgba(251, 113, 133, 0.09); }

/* User Cards */
.user-grid { display: grid; grid-template-columns: 1fr; gap: 12px; }
@media (min-width: 900px) { .user-grid { grid-template-columns: repeat(2, 1fr); } }
.ucard {
  background: var(--surface-2); border: 1px solid var(--border);
  border-radius: var(--r-md); padding: 16px;
  display: flex; flex-direction: column; gap: 12px;
  transition: border-color .2s;
}
.ucard:hover { border-color: var(--border-hi); }
.u-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 10px; }
.u-name { font-size: 15px; font-weight: 700; color: var(--text); }
.u-path { font-size: 11.5px; color: var(--muted); font-family: var(--mono); direction: ltr; }
.u-bar { height: 6px; border-radius: 99px; background: rgba(255,255,255,0.08); overflow: hidden; }
.u-bar i { display: block; height: 100%; border-radius: 99px; background: linear-gradient(90deg, var(--neon), var(--cyan)); }
.u-meta { display: flex; justify-content: space-between; font-size: 12px; color: var(--muted); }
.u-tags { display: flex; flex-wrap: wrap; gap: 6px; }
.u-acts4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; }
.u-acts2 { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; }
.u-more { display: none; padding-top: 8px; border-top: 1px solid var(--border); flex-direction: column; gap: 8px; }
.u-more.open { display: flex; }

/* Integrated UI Lists (Clean IPs, Scanner, Multi-Location Nodes) */
.ui-list {
  display: flex; flex-direction: column; gap: 6px;
  max-height: 260px; overflow-y: auto; padding: 2px;
}
.ui-row {
  display: flex; align-items: center; justify-content: space-between; gap: 10px;
  padding: 9px 12px; border-radius: var(--r-sm);
  background: var(--surface-3); border: 1px solid var(--border);
  font-size: 12.5px; transition: border-color .16s;
}
.ui-row:hover { border-color: var(--border-hi); }
.ui-row-main { display: flex; align-items: center; gap: 8px; min-width: 0; font-family: var(--mono); direction: ltr; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ui-row-acts { display: flex; align-items: center; gap: 6px; flex-shrink: 0; }

/* Country Selector Chips (Zero Emojis — crisp SVG code badges) */
.reg-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(92px, 1fr)); gap: 8px; }
.reg-chip {
  display: flex; align-items: center; justify-content: space-between; gap: 6px;
  padding: 9px 10px; border-radius: var(--r-sm);
  border: 1px solid var(--border); background: var(--surface-2);
  color: var(--text-2); font-size: 12px; font-weight: 600; cursor: pointer;
  transition: border-color .18s, background .18s, transform .15s, box-shadow .18s;
}
.reg-chip:active { transform: scale(0.95); }
.reg-chip.on {
  border-color: var(--neon); color: var(--text);
  background: rgba(0, 255, 102, 0.14);
  box-shadow: 0 0 14px rgba(0, 255, 102, 0.25);
}
.cc-code {
  display: inline-flex; align-items: center; justify-content: center;
  padding: 2px 6px; border-radius: 6px; font-size: 11px; font-weight: 700;
  font-family: var(--mono); background: rgba(0, 255, 102, 0.14); color: var(--neon);
}

/* Forms & Inputs */
.field { display: flex; flex-direction: column; gap: 6px; }
.field label { font-size: 12px; font-weight: 600; color: var(--text-2); }
input[type="text"], input[type="password"], input[type="number"], select, textarea {
  width: 100%; padding: 10px 12px; border-radius: var(--r-sm);
  border: 1px solid var(--border); background: var(--bg-2); color: var(--text);
  font-family: var(--font); font-size: 13px; outline: none;
  transition: border-color .18s, box-shadow .18s;
}
input:focus, select:focus, textarea:focus {
  border-color: var(--neon); box-shadow: 0 0 0 3px rgba(0, 255, 102, 0.14);
}
.mono { font-family: var(--mono) !important; direction: ltr; text-align: left; }
.form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
@media (max-width: 560px) { .form-grid { grid-template-columns: 1fr; } }

/* Fluid Liquid-Morph Modals (Originating from clicked button -> Screen Center) */
.modal-bg {
  position: fixed; inset: 0; z-index: 90;
  display: grid; place-items: center; padding: 16px;
  background: rgba(0, 0, 0, 0.72); backdrop-filter: blur(10px);
  opacity: 0; pointer-events: none;
  transition: opacity .26s ease;
}
.modal-bg.open { opacity: 1; pointer-events: auto; }
.modal-card {
  width: min(560px, 100%); max-height: 88vh;
  background: #040d07; border: 1px solid var(--border-hi);
  border-radius: 22px; overflow: hidden;
  display: flex; flex-direction: column;
  box-shadow: 0 24px 64px rgba(0, 0, 0, 0.75), 0 0 28px rgba(0, 255, 102, 0.14);
  transform: translate(var(--ox, 0px), var(--oy, 0px)) scale(0.18);
  opacity: 0;
  transition: transform .42s cubic-bezier(0.22, 1.24, 0.36, 1), opacity .28s ease, border-radius .42s ease;
  will-change: transform, opacity;
}
[data-theme="light"] .modal-card { background: #ffffff; }
.modal-bg.open .modal-card {
  transform: translate(0px, 0px) scale(1);
  opacity: 1;
}
.modal-head {
  display: flex; align-items: center; justify-content: space-between; gap: 10px;
  padding: 14px 18px; border-bottom: 1px solid var(--border);
}
.modal-title { display: flex; align-items: center; gap: 9px; font-size: 15px; font-weight: 700; }
.modal-title svg { width: 19px; height: 19px; color: var(--neon); stroke-width: 1.8; }
.modal-body { padding: 16px 18px; overflow-y: auto; display: flex; flex-direction: column; gap: 14px; }
.modal-foot {
  display: flex; align-items: center; justify-content: flex-end; gap: 10px;
  padding: 12px 18px; border-top: 1px solid var(--border);
}

/* Header Menu Drawer — TRUE OLED BLACK (#000000) */
.oled-drawer .modal-card {
  background: #000000 !important;
  border: 1px solid rgba(0, 255, 102, 0.28);
  color: #eef7f1;
}
.oled-drawer .kv-card, .oled-drawer .ui-row {
  background: #050a07; border-color: rgba(0, 255, 102, 0.18);
}

/* File Drop Zone for Backup Import */
.drop-zone {
  border: 1.5px dashed var(--border-hi); border-radius: var(--r-md);
  padding: 18px; text-align: center; cursor: pointer;
  background: rgba(0, 255, 102, 0.04);
  display: flex; flex-direction: column; align-items: center; gap: 8px;
  transition: border-color .2s, background .2s;
}
.drop-zone:hover { border-color: var(--neon); background: rgba(0, 255, 102, 0.09); }
.drop-zone svg { width: 26px; height: 26px; color: var(--neon); }

/* Toast */
.toast {
  position: fixed; bottom: 22px; left: 50%; transform: translateX(-50%) translateY(20px);
  z-index: 200; padding: 10px 18px; border-radius: 99px;
  background: #031209; border: 1px solid var(--neon); color: #eef7f1;
  font-size: 12.5px; font-weight: 600;
  box-shadow: 0 10px 30px rgba(0,0,0,0.6), 0 0 18px rgba(0,255,102,0.3);
  opacity: 0; pointer-events: none; transition: opacity .22s, transform .25s cubic-bezier(.22,1.2,.36,1);
}
.toast.show { opacity: 1; transform: translateX(-50%) translateY(0); }

/* Auth & Client Status Pages */
.center-wrap {
  position: relative; z-index: 2; min-height: 100vh;
  display: grid; place-items: center; padding: 20px;
}
.auth-card {
  width: min(420px, 100%); background: var(--surface);
  border: 1px solid var(--border-hi); border-radius: 22px;
  padding: 26px 22px; display: flex; flex-direction: column; gap: 16px;
  box-shadow: 0 20px 60px rgba(0,0,0,0.65), 0 0 28px rgba(0,255,102,0.12);
}
.sub-tabs { display: flex; gap: 6px; flex-wrap: wrap; }
.sub-tab {
  border: 1px solid var(--border); background: var(--surface-2); color: var(--text-2);
  padding: 6px 12px; border-radius: 9px; font-size: 12px; font-weight: 600; cursor: pointer;
}
.sub-tab.active { border-color: var(--neon); color: var(--neon); background: rgba(0,255,102,0.12); }

/* === Material 3 Expressive (M3E) Behaviours & Spring Tokens === */
:root {
  --shape-xs: 4px;
  --shape-sm: 8px;
  --shape-md: 12px;
  --shape-lg: 16px;
  --shape-xl: 26px;
  --shape-full: 999px;
  --motion-spatial-fast: 340ms cubic-bezier(0.34, 1.56, 0.64, 1);
  --motion-spatial-default: 430ms cubic-bezier(0.34, 1.4, 0.64, 1);
  --motion-effects-fast: 150ms cubic-bezier(0.2, 0, 0, 1);
}

/* Containers: M3E shape-xl */
.topbar, .dock, .win, .modal-card { border-radius: var(--shape-xl); }
.ucard, .kpi, .kv-card { border-radius: 22px; }

/* Pressable Pill Buttons with M3E Shape Morph on Press */
.btn {
  border-radius: var(--shape-full);
  transition: transform var(--motion-spatial-fast), border-radius var(--motion-spatial-fast),
              border-color var(--motion-effects-fast), background var(--motion-effects-fast), box-shadow var(--motion-effects-fast);
}
.btn:active {
  transform: scale(0.96);
  border-radius: var(--shape-md);
}

/* M3E Connected Button Groups (2px inner gap, large outer / small inner corners) */
.u-acts4, .u-acts2 { gap: 3px; }
.u-acts4 .btn, .u-acts2 .btn { border-radius: var(--shape-sm); }
.u-acts4 .btn:first-child, .u-acts2 .btn:first-child {
  border-start-start-radius: var(--shape-full);
  border-end-start-radius: var(--shape-full);
}
.u-acts4 .btn:last-child, .u-acts2 .btn:last-child {
  border-start-end-radius: var(--shape-full);
  border-end-end-radius: var(--shape-full);
}
.u-acts4 .btn:active, .u-acts2 .btn:active { border-radius: var(--shape-md); }

/* M3E Navigation Dock Active Pill Indicator + Spring */
.dock-btn {
  border-radius: var(--shape-full);
  transition: color var(--motion-effects-fast), background var(--motion-spatial-fast),
              transform var(--motion-spatial-fast), border-radius var(--motion-spatial-fast), box-shadow var(--motion-effects-fast);
}
.dock-btn:active { border-radius: var(--shape-md); transform: scale(0.94); }

/* M3E Grouped (Segmented) List Containment */
.ui-list { gap: 2px; }
.ui-row {
  border-radius: var(--shape-xs);
  transition: border-color var(--motion-effects-fast), border-radius var(--motion-spatial-fast), transform var(--motion-spatial-fast);
}
.ui-row:first-child { border-top-left-radius: 18px; border-top-right-radius: 18px; }
.ui-row:last-child { border-bottom-left-radius: 18px; border-bottom-right-radius: 18px; }
.ui-row:only-child { border-radius: 18px; }

/* M3E Country Chips Shape Morph on Selection */
.reg-chip {
  border-radius: var(--shape-md);
  transition: border-radius var(--motion-spatial-fast), border-color var(--motion-effects-fast),
              background var(--motion-effects-fast), transform var(--motion-spatial-fast), box-shadow var(--motion-effects-fast);
}
.reg-chip.on { border-radius: var(--shape-full); }
.reg-chip:active { border-radius: var(--shape-sm); transform: scale(0.95); }

/* M3E Wavy Progress Bar */
@keyframes m3eWave { from { background-position-x: 0; } to { background-position-x: 24px; } }
.u-bar { height: 8px; border-radius: var(--shape-full); }
.u-bar i {
  position: relative;
  background: linear-gradient(90deg, var(--neon), var(--cyan));
  background-size: 200% 100%;
  -webkit-mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='8' viewBox='0 0 24 8'%3E%3Cpath d='M0 4 Q6 0 12 4 T24 4' fill='none' stroke='%23000' stroke-width='4.5' stroke-linecap='round'/%3E%3C/svg%3E");
  mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='8' viewBox='0 0 24 8'%3E%3Cpath d='M0 4 Q6 0 12 4 T24 4' fill='none' stroke='%23000' stroke-width='4.5' stroke-linecap='round'/%3E%3C/svg%3E");
  -webkit-mask-repeat: repeat-x; mask-repeat: repeat-x;
  -webkit-mask-size: 24px 8px; mask-size: 24px 8px;
  animation: m3eWave 1.4s linear infinite;
}

/* M3E Spatial Spring Modal Morph */
.modal-card {
  transition: transform var(--motion-spatial-default), opacity 240ms cubic-bezier(0.2, 0, 0, 1), border-radius var(--motion-spatial-default);
}

/* M3E Reduced Motion Accessibility */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; }
  #bgCanvas { display: none !important; }
}

`;
