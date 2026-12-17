// MiLi Panel v2.0 — Mature Design System inspired by Milizeroooo + Android 17/18 Material 3 Expressive
// Iran-proof Vazirmatn font (jsdelivr CDN), layered depth, crisp typography, 6 dynamic themes, zero slop.

export const FONT_HEAD_TAGS = `
  <link rel="preconnect" href="https://cdn.jsdelivr.net" crossorigin />
  <link href="https://cdn.jsdelivr.net/gh/rastikerdar/vazirmatn@v33.003/Vazirmatn-font-face.css" rel="stylesheet" />
`;

export const PANEL_CSS = `
:root {
  --bg: #07080c;
  --bg-soft: #0d0f16;
  --surface: #12151f;
  --surface-2: #181c28;
  --surface-3: #202636;
  --glass: rgba(18, 21, 31, 0.82);
  --border: rgba(255, 255, 255, 0.075);
  --border-strong: rgba(255, 255, 255, 0.16);
  --text: #f1f5f9;
  --text-muted: #94a3b8;
  --accent: #e11d48;
  --accent-2: #fb7185;
  --accent-soft: rgba(225, 29, 72, 0.14);
  --accent-ring: rgba(225, 29, 72, 0.32);
  --accent-fg: #ffffff;
  --ok: #22c55e;
  --ok-soft: rgba(34, 197, 94, 0.14);
  --warn: #f59e0b;
  --warn-soft: rgba(245, 158, 11, 0.14);
  --danger: #ef4444;
  --danger-soft: rgba(239, 68, 68, 0.14);
  --r-sm: 12px;
  --r-md: 16px;
  --r-lg: 22px;
  --r-pill: 999px;
  --shadow: 0 12px 32px rgba(0, 0, 0, 0.34);
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
  --font: 'Vazirmatn', Tahoma, system-ui, -apple-system, sans-serif;
  --mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
}

[data-theme="midnight"] {
  --bg: #060a12; --bg-soft: #0b111e; --surface: #101829; --surface-2: #162136; --surface-3: #1e2c46;
  --glass: rgba(16, 24, 41, 0.84);
  --accent: #0ea5e9; --accent-2: #38bdf8; --accent-soft: rgba(14, 165, 233, 0.15); --accent-ring: rgba(14, 165, 233, 0.32);
}
[data-theme="emerald"] {
  --bg: #040b08; --bg-soft: #081510; --surface: #0e1e18; --surface-2: #142a22; --surface-3: #1b382d;
  --glass: rgba(14, 30, 24, 0.84);
  --accent: #10b981; --accent-2: #34d399; --accent-soft: rgba(16, 185, 129, 0.15); --accent-ring: rgba(16, 185, 129, 0.32);
}
[data-theme="violet"] {
  --bg: #080612; --bg-soft: #100c20; --surface: #16112b; --surface-2: #1f193a; --surface-3: #2a224d;
  --glass: rgba(22, 17, 43, 0.84);
  --accent: #8b5cf6; --accent-2: #a78bfa; --accent-soft: rgba(139, 92, 246, 0.16); --accent-ring: rgba(139, 92, 246, 0.32);
}
[data-theme="amber"] {
  --bg: #0b0804; --bg-soft: #140f07; --surface: #1b150b; --surface-2: #251d10; --surface-3: #332816;
  --glass: rgba(27, 21, 11, 0.86);
  --accent: #f59e0b; --accent-2: #fbbf24; --accent-soft: rgba(245, 158, 11, 0.15); --accent-ring: rgba(245, 158, 11, 0.32); --accent-fg: #110c04;
}
[data-theme="light"] {
  --bg: #eef2f6; --bg-soft: #f6f8fb; --surface: #ffffff; --surface-2: #f1f5f9; --surface-3: #e2e8f0;
  --glass: rgba(255, 255, 255, 0.86);
  --border: rgba(15, 23, 42, 0.08); --border-strong: rgba(15, 23, 42, 0.16);
  --text: #0f172a; --text-muted: #475569;
  --accent: #be123c; --accent-2: #e11d48; --accent-soft: rgba(190, 18, 60, 0.10); --accent-ring: rgba(190, 18, 60, 0.25);
  --shadow: 0 10px 28px rgba(15, 23, 42, 0.08);
}

*, *::before, *::after { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }

html, body {
  margin: 0; padding: 0; min-height: 100dvh;
  background: radial-gradient(900px 420px at 85% -10%, var(--accent-soft), transparent 60%), linear-gradient(180deg, var(--bg-soft) 0%, var(--bg) 100%);
  background-attachment: fixed;
  color: var(--text);
  font-family: var(--font);
  font-size: 14px;
  line-height: 1.65;
  letter-spacing: 0;
  font-variant-numeric: tabular-nums;
}

.mono { font-family: var(--mono); direction: ltr; unicode-bidi: isolate; }

.shell { max-width: 1120px; margin: 0 auto; padding: 14px 16px 104px; }

/* Top Glass Bar */
.topbar {
  position: sticky; top: 10px; z-index: 30;
  display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap;
  padding: 10px 16px; margin-bottom: 18px;
  background: var(--glass); backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px);
  border: 1px solid var(--border); border-radius: var(--r-lg); box-shadow: var(--shadow);
}
.brand { display: flex; align-items: center; gap: 12px; }
.brand-logo {
  width: 40px; height: 40px; border-radius: 13px; object-fit: cover;
  border: 1px solid var(--border-strong); flex-shrink: 0;
}
.brand-name { font-size: 16px; font-weight: 800; line-height: 1.2; display: flex; align-items: center; gap: 8px; }
.brand-ver {
  font-size: 11px; font-weight: 700; padding: 2px 8px; border-radius: var(--r-pill);
  background: var(--accent-soft); color: var(--accent-2);
}
.brand-sub { font-size: 12px; color: var(--text-muted); }

.top-actions { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.theme-bar { display: flex; align-items: center; gap: 6px; padding: 4px 8px; background: var(--surface-2); border-radius: var(--r-pill); border: 1px solid var(--border); }
.swatch {
  width: 18px; height: 18px; border-radius: 50%; border: 2px solid transparent; cursor: pointer;
  transition: transform 0.18s var(--ease), border-color 0.18s var(--ease);
}
.swatch.active { border-color: var(--text); transform: scale(1.16); }

/* Floating Pill Navigation */
.tabbar {
  position: fixed; inset-inline: 12px; bottom: 12px; z-index: 40;
  display: flex; justify-content: center; pointer-events: none;
}
.tabbar-pill {
  pointer-events: auto;
  display: flex; align-items: center; gap: 4px; padding: 6px;
  background: var(--glass); backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px);
  border: 1px solid var(--border-strong); border-radius: var(--r-pill); box-shadow: var(--shadow);
  max-width: 100%; overflow-x: auto; scrollbar-width: none;
}
.tabbar-pill::-webkit-scrollbar { display: none; }
.tab-btn {
  border: 0; background: transparent; color: var(--text-muted); font-family: inherit;
  display: inline-flex; align-items: center; gap: 7px; padding: 9px 14px;
  border-radius: var(--r-pill); font-size: 13px; font-weight: 600; white-space: nowrap;
  cursor: pointer; transition: background 0.2s var(--ease), color 0.2s var(--ease), transform 0.15s var(--ease);
}
.tab-btn:hover { color: var(--text); background: var(--surface-2); }
.tab-btn.active { background: var(--accent); color: var(--accent-fg); }

/* Cards & Grids */
.card {
  background: var(--surface); border: 1px solid var(--border);
  border-radius: var(--r-lg); padding: 18px; margin-bottom: 14px;
  transition: border-color 0.2s var(--ease);
}
.card:hover { border-color: var(--border-strong); }
.card-head { display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; margin-bottom: 14px; }
.card-title { font-size: 15px; font-weight: 700; margin: 0; display: flex; align-items: center; gap: 8px; }
.card-sub { font-size: 12px; color: var(--text-muted); margin-top: 2px; }

.kpi-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; margin-bottom: 14px; }
@media (max-width: 760px) { .kpi-grid { grid-template-columns: repeat(2, 1fr); } }
.kpi {
  background: var(--surface); border: 1px solid var(--border);
  border-radius: var(--r-lg); padding: 15px 16px; position: relative; overflow: hidden;
}
.kpi-label { font-size: 12px; color: var(--text-muted); font-weight: 500; }
.kpi-value { font-size: 22px; font-weight: 800; line-height: 1.25; margin-top: 4px; }
.kpi-meta { font-size: 11px; color: var(--text-muted); margin-top: 4px; }

/* Quick Auto-User Preset Grid */
.preset-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
@media (max-width: 720px) { .preset-grid { grid-template-columns: repeat(2, 1fr); } }
.preset-card {
  display: flex; flex-direction: column; align-items: flex-start; gap: 4px;
  padding: 13px 14px; border-radius: var(--r-md);
  background: var(--surface-2); border: 1px solid var(--border); color: var(--text);
  font-family: inherit; cursor: pointer; text-align: start;
  transition: transform 0.16s var(--ease), border-color 0.18s var(--ease), background 0.18s var(--ease);
}
.preset-card:hover { border-color: var(--accent); background: var(--surface-3); transform: translateY(-2px); }
.preset-card:active { transform: scale(0.98); }
.preset-title { font-size: 13px; font-weight: 700; }
.preset-sub { font-size: 11px; color: var(--text-muted); }

/* Buttons & Inputs */
.btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 7px;
  border: 1px solid var(--border-strong); background: var(--surface-2); color: var(--text);
  font-family: inherit; font-size: 13px; font-weight: 600; padding: 9px 15px;
  border-radius: var(--r-pill); cursor: pointer; text-decoration: none;
  transition: transform 0.14s var(--ease), background 0.18s var(--ease), border-color 0.18s var(--ease);
}
.btn:hover { background: var(--surface-3); }
.btn:active { transform: scale(0.97); }
.btn:disabled { opacity: 0.55; cursor: not-allowed; }
.btn-primary { background: var(--accent); color: var(--accent-fg); border-color: transparent; }
.btn-primary:hover { filter: brightness(1.08); background: var(--accent); }
.btn-soft { background: var(--accent-soft); color: var(--accent-2); border-color: transparent; }
.btn-danger { background: var(--danger-soft); color: var(--danger); border-color: transparent; }
.btn-ok { background: var(--ok-soft); color: var(--ok); border-color: transparent; }
.btn-sm { padding: 6px 11px; font-size: 12px; }
.btn-icon { width: 34px; height: 34px; padding: 0; border-radius: 11px; }

.chip-row { display: flex; gap: 6px; flex-wrap: wrap; }
.chip {
  border: 1px solid var(--border-strong); background: var(--surface-2); color: var(--text-muted);
  font-family: inherit; font-size: 12px; font-weight: 600; padding: 5px 11px;
  border-radius: var(--r-pill); cursor: pointer; transition: all 0.16s var(--ease);
}
.chip:hover, .chip.active { background: var(--accent-soft); color: var(--accent-2); border-color: var(--accent-ring); }

.grid-2 { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }
@media (max-width: 720px) { .grid-2 { grid-template-columns: 1fr; } }
.field { margin-bottom: 12px; }
.field label { display: block; font-size: 12px; font-weight: 600; color: var(--text-muted); margin-bottom: 6px; }
.input, select, textarea {
  width: 100%; padding: 10px 13px; border-radius: var(--r-sm);
  border: 1px solid var(--border-strong); background: var(--surface-2); color: var(--text);
  font-family: inherit; font-size: 13px; outline: none; transition: border-color 0.18s var(--ease), box-shadow 0.18s var(--ease);
}
.input:focus, select:focus, textarea:focus { border-color: var(--accent); box-shadow: 0 0 0 3px var(--accent-soft); }

/* User Cards */
.user-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }
@media (max-width: 780px) { .user-grid { grid-template-columns: 1fr; } }
.user-card {
  background: var(--surface-2); border: 1px solid var(--border); border-radius: var(--r-md);
  padding: 14px 15px; display: flex; flex-direction: column; gap: 10px;
}
.user-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.user-name { font-size: 14px; font-weight: 700; display: flex; align-items: center; gap: 8px; }
.badge {
  display: inline-flex; align-items: center; padding: 2px 9px; border-radius: var(--r-pill);
  font-size: 11px; font-weight: 700; background: var(--surface-3); color: var(--text-muted);
}
.badge-ok { background: var(--ok-soft); color: var(--ok); }
.badge-warn { background: var(--warn-soft); color: var(--warn); }
.badge-danger { background: var(--danger-soft); color: var(--danger); }
.badge-accent { background: var(--accent-soft); color: var(--accent-2); }

.progress { width: 100%; height: 6px; border-radius: var(--r-pill); background: var(--surface-3); overflow: hidden; }
.progress > i { display: block; height: 100%; background: var(--accent); border-radius: var(--r-pill); transition: width 0.3s var(--ease); }

/* Table */
.table-wrap { overflow-x: auto; border: 1px solid var(--border); border-radius: var(--r-md); }
table { width: 100%; border-collapse: collapse; font-size: 13px; }
th, td { padding: 10px 12px; text-align: start; border-bottom: 1px solid var(--border); }
th { background: var(--surface-2); color: var(--text-muted); font-size: 12px; font-weight: 700; }
tr:last-child td { border-bottom: 0; }

/* Panes & Modals */
.pane { display: none; animation: fadeSlide 0.22s var(--ease); }
.pane.active { display: block; }
@keyframes fadeSlide { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }

.modal-backdrop {
  position: fixed; inset: 0; z-index: 60; background: rgba(0, 0, 0, 0.65);
  backdrop-filter: blur(6px); display: none; align-items: center; justify-content: center; padding: 16px;
}
.modal-backdrop.open { display: flex; }
.modal {
  width: 100%; max-width: 520px; max-height: 90dvh; overflow-y: auto;
  background: var(--surface); border: 1px solid var(--border-strong);
  border-radius: var(--r-lg); padding: 20px; box-shadow: var(--shadow);
  animation: fadeSlide 0.2s var(--ease);
}

.toast {
  position: fixed; inset-inline: 16px; top: 18px; max-width: 440px; margin: 0 auto; z-index: 80;
  background: var(--surface-3); color: var(--text); border: 1px solid var(--border-strong);
  border-radius: var(--r-pill); padding: 10px 18px; text-align: center; font-size: 13px; font-weight: 600;
  box-shadow: var(--shadow); opacity: 0; pointer-events: none; transform: translateY(-10px);
  transition: all 0.22s var(--ease);
}
.toast.show { opacity: 1; transform: translateY(0); }

/* Auth Screen */
.auth-wrap { min-height: 100dvh; display: grid; place-items: center; padding: 20px; }
.auth-card {
  width: 100%; max-width: 400px; background: var(--surface); border: 1px solid var(--border-strong);
  border-radius: 26px; padding: 28px 24px; box-shadow: var(--shadow); text-align: center;
}
.auth-logo { width: 72px; height: 72px; border-radius: 20px; object-fit: cover; border: 1px solid var(--border-strong); margin-bottom: 14px; }
.err { color: var(--danger); font-size: 12px; min-height: 20px; margin-bottom: 8px; }
`;
