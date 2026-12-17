// MiLiOS v3.0 — Window-Based SVG-First Design System (inspired by milizeroooo + Android 17/18)
// Animated background canvas, glowing circular SVG taskbar, macOS traffic-light window frames,
// 6 dynamic themes + Light/Dark mode toggle, Iran-proof Vazirmatn font.

export const FONT_HEAD_TAGS = `
  <link rel="preconnect" href="https://cdn.jsdelivr.net" crossorigin />
  <link href="https://cdn.jsdelivr.net/gh/rastikerdar/vazirmatn@v33.003/Vazirmatn-font-face.css" rel="stylesheet" />
`;

export const PANEL_CSS = `
:root {
  --bg: #040b0a;
  --bg-soft: #061311;
  --surface: rgba(8, 22, 19, 0.86);
  --surface-2: rgba(11, 30, 26, 0.90);
  --surface-3: rgba(16, 42, 36, 0.94);
  --border: rgba(45, 212, 191, 0.16);
  --border-strong: rgba(45, 212, 191, 0.32);
  --text: #ecfdf5;
  --text-muted: #86a7a1;
  --accent: #2dd4bf;
  --accent-2: #818cf8;
  --accent-grad: linear-gradient(135deg, #2dd4bf 0%, #818cf8 100%);
  --accent-soft: rgba(45, 212, 191, 0.14);
  --accent-fg: #031512;
  --ok: #34d399;
  --warn: #fbbf24;
  --danger: #f87171;
  --r-sm: 12px;
  --r-md: 18px;
  --r-lg: 24px;
  --r-pill: 999px;
  --shadow: 0 14px 36px rgba(0, 0, 0, 0.48);
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
  --font: 'Vazirmatn', Tahoma, system-ui, -apple-system, sans-serif;
  --mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
}

[data-theme="crimson"] {
  --bg: #0b0507; --bg-soft: #15090d; --surface: rgba(24, 11, 16, 0.88); --surface-2: rgba(34, 15, 22, 0.92); --surface-3: rgba(48, 20, 30, 0.95);
  --border: rgba(244, 63, 94, 0.18); --border-strong: rgba(244, 63, 94, 0.36);
  --text: #fff1f2; --text-muted: #b58d95;
  --accent: #f43f5e; --accent-2: #fb923c; --accent-grad: linear-gradient(135deg, #f43f5e 0%, #fb923c 100%);
  --accent-soft: rgba(244, 63, 94, 0.15); --accent-fg: #ffffff;
}
[data-theme="amber"] {
  --bg: #0d0805; --bg-soft: #18100a; --surface: rgba(28, 19, 13, 0.88); --surface-2: rgba(39, 26, 18, 0.92); --surface-3: rgba(54, 36, 24, 0.95);
  --border: rgba(245, 158, 11, 0.18); --border-strong: rgba(245, 158, 11, 0.36);
  --text: #fef3c7; --text-muted: #b89e82;
  --accent: #f59e0b; --accent-2: #f97316; --accent-grad: linear-gradient(135deg, #fb923c 0%, #f59e0b 100%);
  --accent-soft: rgba(245, 158, 11, 0.15); --accent-fg: #180e04;
}
[data-theme="violet"] {
  --bg: #070512; --bg-soft: #100b24; --surface: rgba(19, 14, 38, 0.88); --surface-2: rgba(28, 20, 54, 0.92); --surface-3: rgba(38, 28, 72, 0.95);
  --border: rgba(167, 139, 250, 0.18); --border-strong: rgba(167, 139, 250, 0.36);
  --text: #f5f3ff; --text-muted: #9d94b8;
  --accent: #a78bfa; --accent-2: #38bdf8; --accent-grad: linear-gradient(135deg, #a78bfa 0%, #38bdf8 100%);
  --accent-soft: rgba(167, 139, 250, 0.15); --accent-fg: #0b071c;
}
[data-theme="midnight"] {
  --bg: #040914; --bg-soft: #081224; --surface: rgba(11, 22, 42, 0.88); --surface-2: rgba(16, 30, 56, 0.92); --surface-3: rgba(22, 40, 74, 0.95);
  --border: rgba(56, 189, 248, 0.18); --border-strong: rgba(56, 189, 248, 0.36);
  --text: #f0f9ff; --text-muted: #8ea9c4;
  --accent: #38bdf8; --accent-2: #818cf8; --accent-grad: linear-gradient(135deg, #38bdf8 0%, #818cf8 100%);
  --accent-soft: rgba(56, 189, 248, 0.15); --accent-fg: #041222;
}
[data-theme="light"], body.light-mode {
  --bg: #eef3f1; --bg-soft: #f7faf9; --surface: rgba(255, 255, 255, 0.90); --surface-2: rgba(241, 246, 244, 0.95); --surface-3: rgba(226, 236, 232, 0.98);
  --border: rgba(15, 23, 42, 0.10); --border-strong: rgba(15, 23, 42, 0.20);
  --text: #0f172a; --text-muted: #475569;
  --accent: #0d9488; --accent-2: #6366f1; --accent-grad: linear-gradient(135deg, #0d9488 0%, #6366f1 100%);
  --accent-soft: rgba(13, 148, 136, 0.12); --accent-fg: #ffffff;
  --shadow: 0 12px 30px rgba(15, 23, 42, 0.08);
}

*, *::before, *::after { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
html, body {
  margin: 0; padding: 0; min-height: 100dvh; background: var(--bg); color: var(--text);
  font-family: var(--font); font-size: 13.5px; line-height: 1.6; letter-spacing: 0;
  font-variant-numeric: tabular-nums; overflow-x: hidden;
}
.mono { font-family: var(--mono); direction: ltr; unicode-bidi: isolate; }

/* Animated Orbital Canvas Background */
#bgCanvas { position: fixed; inset: 0; width: 100%; height: 100%; z-index: 0; pointer-events: none; opacity: 0.65; transition: opacity 0.3s; }
body.fx-off #bgCanvas { opacity: 0; }

.shell { position: relative; z-index: 2; max-width: 720px; margin: 0 auto; padding: 12px 12px 92px; }

/* Top OS Taskbar */
.taskbar {
  background: var(--surface); backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px);
  border: 1px solid var(--border); border-radius: var(--r-lg); padding: 10px 12px;
  margin-bottom: 12px; box-shadow: var(--shadow);
  display: flex; flex-direction: column; gap: 10px;
}
.taskbar-row { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.brand-box { display: flex; align-items: center; gap: 10px; }
.brand-logo { width: 38px; height: 38px; border-radius: 12px; object-fit: cover; border: 1.5px solid var(--border-strong); }
.menu-btn {
  width: 40px; height: 40px; border-radius: 14px; border: 1px solid var(--border);
  background: var(--surface-2); color: var(--text); display: grid; place-items: center; cursor: pointer;
}
.dock-icons { display: flex; align-items: center; justify-content: flex-end; gap: 7px; flex-wrap: wrap; }
.dock-btn {
  position: relative; width: 36px; height: 36px; border-radius: 50%;
  border: 1.5px solid var(--ring, var(--border-strong)); background: var(--surface-2); color: var(--ring, var(--text));
  display: grid; place-items: center; cursor: pointer; transition: transform 0.16s var(--ease), box-shadow 0.2s;
}
.dock-btn:hover { transform: translateY(-2px); box-shadow: 0 0 14px var(--ring, var(--accent-soft)); }
.dock-btn .dot-alert {
  position: absolute; top: 1px; right: 1px; width: 8px; height: 8px; border-radius: 50%;
  background: #fbbf24; box-shadow: 0 0 8px #fbbf24; display: none;
}
.dock-btn.has-update .dot-alert { display: block; }

/* Update Banner */
.update-banner {
  display: none; background: var(--surface); border: 1px solid var(--border-strong);
  border-radius: var(--r-lg); padding: 12px 14px; margin-bottom: 12px;
}
.update-banner.show { display: block; }

/* 4-Tab Floating Pill Bar */
.tabbar-wrap {
  background: var(--surface); backdrop-filter: blur(18px);
  border: 1px solid var(--border); border-radius: var(--r-pill);
  padding: 5px; margin-bottom: 14px; display: grid; grid-template-columns: repeat(4, 1fr); gap: 4px;
}
.tab-pill {
  border: 0; background: transparent; color: var(--text-muted); font-family: inherit;
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px;
  padding: 8px 6px; border-radius: var(--r-pill); font-size: 11.5px; font-weight: 700; cursor: pointer;
  transition: all 0.22s var(--ease);
}
.tab-pill.active { background: var(--accent-grad); color: var(--accent-fg); box-shadow: 0 6px 20px var(--accent-soft); }

/* OS Window Frame */
.win {
  background: var(--surface); backdrop-filter: blur(18px);
  border: 1px solid var(--border); border-radius: var(--r-lg);
  overflow: hidden; box-shadow: var(--shadow); margin-bottom: 14px;
}
.win-head {
  display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap;
  padding: 12px 14px; border-bottom: 1px solid var(--border); background: var(--surface-2);
}
.win-title-group { display: flex; align-items: center; gap: 8px; }
.traffic { display: flex; gap: 5px; }
.traffic i { width: 9px; height: 9px; border-radius: 50%; display: block; }
.traffic i:nth-child(1) { background: #ef4444; }
.traffic i:nth-child(2) { background: #f59e0b; }
.traffic i:nth-child(3) { background: #22c55e; }
.win-title { font-size: 14px; font-weight: 800; display: flex; align-items: center; gap: 6px; }
.win-body { padding: 14px; }

/* Dashboard Numbered Cards (01..04) */
.metric-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; margin-bottom: 14px; }
.metric-card {
  position: relative; overflow: hidden; padding: 14px; border-radius: var(--r-md);
  background: var(--surface-2); border: 1px solid var(--border);
  min-height: 116px; display: flex; flex-direction: column; justify-content: space-between;
}
.metric-top { display: flex; align-items: center; justify-content: space-between; color: var(--text-muted); font-size: 12px; font-weight: 600; }
.metric-val { font-size: 23px; font-weight: 800; margin: 8px 0 4px; }
.metric-sub { font-size: 11px; color: var(--text-muted); }
.metric-num { position: absolute; bottom: -4px; left: 10px; font-size: 38px; font-weight: 900; opacity: 0.08; pointer-events: none; font-family: var(--mono); }

.kv-list { background: var(--surface-2); border: 1px solid var(--border); border-radius: var(--r-md); padding: 12px 14px; }
.kv-row { display: flex; align-items: center; justify-content: space-between; padding: 7px 0; border-bottom: 1px solid var(--border); font-size: 12.5px; }
.kv-row:last-child { border-bottom: 0; }

/* Glowing Circular SVG Preset Orbs (Screenshot 1 & 4) */
.orb-row { display: flex; align-items: center; justify-content: center; gap: 10px; flex-wrap: wrap; margin: 4px 0 14px; }
.orb-btn {
  width: 48px; height: 48px; border-radius: 50%; cursor: pointer;
  border: 2px solid var(--orb, var(--accent)); background: var(--surface-2); color: var(--orb, var(--accent));
  display: grid; place-items: center;
  box-shadow: 0 0 16px color-mix(in srgb, var(--orb, var(--accent)) 35%, transparent);
  transition: transform 0.16s var(--ease), box-shadow 0.2s;
}
.orb-btn:hover { transform: scale(1.1); box-shadow: 0 0 24px color-mix(in srgb, var(--orb, var(--accent)) 55%, transparent); }
.orb-btn:active { transform: scale(0.94); }

/* User Card (Screenshots 1 & 2) */
.user-card {
  background: var(--surface-2); border: 1px solid var(--border); border-radius: var(--r-md);
  padding: 14px; margin-bottom: 12px;
}
.user-top { display: flex; align-items: flex-start; justify-content: space-between; gap: 8px; margin-bottom: 8px; }
.user-name { font-size: 15px; font-weight: 800; }
.user-subpath { font-size: 11px; color: var(--text-muted); }
.pill {
  display: inline-flex; align-items: center; gap: 5px; padding: 3px 10px;
  border-radius: var(--r-pill); font-size: 11px; font-weight: 700;
  border: 1px solid var(--border-strong); background: var(--surface-3); color: var(--text);
}
.pill-ok { border-color: rgba(52, 211, 153, 0.45); color: var(--ok); background: rgba(52, 211, 153, 0.10); }
.pill-danger { border-color: rgba(248, 113, 113, 0.45); color: var(--danger); background: rgba(248, 113, 113, 0.10); }
.progress { height: 5px; border-radius: var(--r-pill); background: var(--surface-3); overflow: hidden; margin: 6px 0 8px; }
.progress > i { display: block; height: 100%; background: var(--accent-grad); border-radius: var(--r-pill); }

.btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 6px;
  border: 1px solid var(--border-strong); background: var(--surface-2); color: var(--text);
  font-family: inherit; font-size: 12.5px; font-weight: 700; padding: 9px 13px;
  border-radius: var(--r-pill); cursor: pointer; text-decoration: none;
  transition: transform 0.14s var(--ease), background 0.18s;
}
.btn:hover { background: var(--surface-3); }
.btn:active { transform: scale(0.97); }
.btn-primary { background: var(--accent-grad); color: var(--accent-fg); border-color: transparent; }
.btn-sm { padding: 6px 11px; font-size: 12px; }
.btn-danger { color: var(--danger); border-color: rgba(248, 113, 113, 0.35); }

.user-actions-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 10px; }
.user-tools-toggle {
  width: 100%; margin-top: 8px; padding: 8px 12px; border-radius: var(--r-sm);
  border: 1px solid var(--border); background: var(--surface); color: var(--text-muted);
  display: flex; align-items: center; justify-content: space-between; font-family: inherit; font-size: 12px; font-weight: 600; cursor: pointer;
}
.user-tools-drawer { display: none; grid-template-columns: 1fr 1fr; gap: 7px; margin-top: 8px; }
.user-tools-drawer.open { display: grid; }

/* Scanner 6 Toggle Cards (Screenshot 9) */
.scan-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-bottom: 12px; }
@media (max-width: 480px) { .scan-grid { grid-template-columns: repeat(2, 1fr); } }
.scan-card {
  background: var(--surface-2); border: 1px solid var(--border); border-radius: var(--r-md);
  padding: 14px 10px; display: flex; flex-direction: column; align-items: center; gap: 8px; cursor: pointer;
  transition: border-color 0.2s, transform 0.15s;
}
.scan-card.active { border-color: var(--accent); box-shadow: 0 0 18px var(--accent-soft); }
.scan-card span { font-family: var(--mono); font-size: 12.5px; font-weight: 700; }

/* Switch Toggle */
.switch {
  width: 40px; height: 22px; border-radius: var(--r-pill); background: var(--surface-3);
  border: 1px solid var(--border-strong); position: relative; transition: background 0.2s; flex-shrink: 0;
}
.switch::after {
  content: ''; position: absolute; top: 2px; left: 2px; width: 16px; height: 16px;
  border-radius: 50%; background: var(--text-muted); transition: transform 0.2s var(--ease), background 0.2s;
}
.switch.on { background: var(--accent-soft); border-color: var(--accent); }
.switch.on::after { transform: translateX(18px); background: var(--accent); }

/* Control Center Icon Drawer (Screenshot 10) */
.drawer-backdrop {
  position: fixed; inset: 0; z-index: 70; background: rgba(0, 0, 0, 0.65); backdrop-filter: blur(8px);
  display: none; align-items: flex-start; justify-content: center; padding: 12px;
}
.drawer-backdrop.open { display: flex; }
.control-drawer {
  width: 100%; max-width: 520px; background: var(--surface); border: 1px solid var(--border-strong);
  border-radius: var(--r-lg); padding: 16px; box-shadow: var(--shadow);
}
.cc-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-top: 14px; }
.cc-icon-btn {
  height: 62px; border-radius: var(--r-md); border: 1px solid var(--border);
  background: var(--surface-2); color: var(--cc, var(--accent));
  display: grid; place-items: center; cursor: pointer; transition: transform 0.16s, border-color 0.2s;
}
.cc-icon-btn:hover { transform: translateY(-2px); border-color: var(--cc, var(--accent)); }

/* 6-Tab Modal (Screenshots 5, 6, 7, 8) */
.modal-backdrop {
  position: fixed; inset: 0; z-index: 65; background: rgba(0, 0, 0, 0.72); backdrop-filter: blur(8px);
  display: none; align-items: center; justify-content: center; padding: 12px;
}
.modal-backdrop.open { display: flex; }
.modal {
  width: 100%; max-width: 540px; max-height: 92dvh; overflow-y: auto;
  background: var(--surface); border: 1px solid var(--border-strong);
  border-radius: var(--r-lg); padding: 16px; box-shadow: var(--shadow);
}
.mtabs { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; margin-bottom: 12px; }
.mtab {
  border: 1px solid var(--border); background: var(--surface-2); color: var(--text-muted);
  font-family: inherit; font-size: 11.5px; font-weight: 700; padding: 8px 6px;
  border-radius: var(--r-pill); cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 5px;
}
.mtab.active { border-color: var(--accent); color: var(--accent); background: var(--accent-soft); }
.mpane { display: none; }
.mpane.active { display: block; }

.port-grid { display: flex; flex-wrap: wrap; gap: 6px; margin: 8px 0; }
.port-pill {
  border: 1px solid var(--border-strong); background: var(--surface-2); color: var(--text-muted);
  font-family: var(--mono); font-size: 11.5px; font-weight: 700; padding: 6px 12px;
  border-radius: var(--r-pill); cursor: pointer;
}
.port-pill.on { border-color: var(--accent); color: var(--accent); background: var(--accent-soft); }

.toggle-line {
  display: flex; align-items: center; justify-content: space-between; gap: 10px;
  padding: 10px 12px; background: var(--surface-2); border: 1px solid var(--border);
  border-radius: var(--r-md); margin-bottom: 8px; cursor: pointer;
}

.field { margin-bottom: 10px; }
.field label { display: block; font-size: 11.5px; font-weight: 600; color: var(--text-muted); margin-bottom: 5px; }
.input, select, textarea {
  width: 100%; padding: 10px 12px; border-radius: var(--r-pill);
  border: 1px solid var(--border-strong); background: var(--surface-2); color: var(--text);
  font-family: inherit; font-size: 13px; outline: none;
}
textarea.input { border-radius: var(--r-md); }
.input:focus, select:focus, textarea:focus { border-color: var(--accent); }
.grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.pane { display: none; }
.pane.active { display: block; }

.toast {
  position: fixed; inset-inline: 16px; top: 16px; max-width: 400px; margin: 0 auto; z-index: 90;
  background: var(--surface-3); color: var(--text); border: 1px solid var(--border-strong);
  border-radius: var(--r-pill); padding: 10px 16px; text-align: center; font-size: 12.5px; font-weight: 700;
  opacity: 0; pointer-events: none; transform: translateY(-10px); transition: all 0.2s var(--ease);
}
.toast.show { opacity: 1; transform: translateY(0); }

.auth-wrap { position: relative; z-index: 2; min-height: 100dvh; display: grid; place-items: center; padding: 20px; }
.auth-card { width: 100%; max-width: 390px; background: var(--surface); border: 1px solid var(--border-strong); border-radius: 26px; padding: 26px 22px; text-align: center; box-shadow: var(--shadow); }
.auth-logo { width: 72px; height: 72px; border-radius: 20px; object-fit: cover; border: 1.5px solid var(--border-strong); margin-bottom: 12px; }
.err { color: var(--danger); font-size: 12px; min-height: 18px; margin-bottom: 8px; }
`;
