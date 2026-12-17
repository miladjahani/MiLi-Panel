// Android 17 & 18 Material 3 Expressive + Unslop RTL Design System
// Strict 4px grid, Vazirmatn + JetBrains Mono, zero glow/gradient slop, 6 dynamic themes.

export const MILI_STYLES = `
:root {
  --bg-deep: #0b0b0d;
  --bg-page: #111114;
  --bg-card: #17171b;
  --bg-raised: #202026;
  --hairline: rgba(237, 237, 240, 0.08);
  --hairline-strong: rgba(237, 237, 240, 0.14);
  --text-primary: #ededf0;
  --text-secondary: #a1a1aa;
  --text-muted: #7e7e88;
  --accent: #e11d48;
  --accent-soft: rgba(225, 29, 72, 0.14);
  --accent-ink: #ffffff;
  --positive: #4cc38a;
  --positive-soft: rgba(76, 195, 138, 0.14);
  --negative: #e5484d;
  --negative-soft: rgba(229, 72, 77, 0.14);
  --r-sm: 10px;
  --r-md: 16px;
  --r-lg: 24px;
  --r-pill: 999px;
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
}

[data-theme="graphite"] {
  --bg-deep: #0d0d0f;
  --bg-page: #141416;
  --bg-card: #1a1a1d;
  --bg-raised: #242429;
  --accent: #ededf0;
  --accent-soft: rgba(237, 237, 240, 0.12);
  --accent-ink: #111114;
}

[data-theme="emerald"] {
  --bg-deep: #090c0a;
  --bg-page: #0f1311;
  --bg-card: #151b18;
  --bg-raised: #1e2622;
  --accent: #10b981;
  --accent-soft: rgba(16, 185, 129, 0.15);
  --accent-ink: #04130d;
}

[data-theme="cobalt"] {
  --bg-deep: #080a0f;
  --bg-page: #0d1018;
  --bg-card: #131824;
  --bg-raised: #1c2333;
  --accent: #3b82f6;
  --accent-soft: rgba(59, 130, 246, 0.16);
  --accent-ink: #ffffff;
}

[data-theme="warm-light"] {
  --bg-deep: #efeae0;
  --bg-page: #f7f4ee;
  --bg-card: #fdfbf7;
  --bg-raised: #f1ece2;
  --hairline: rgba(31, 27, 22, 0.08);
  --hairline-strong: rgba(31, 27, 22, 0.15);
  --text-primary: #1f1b16;
  --text-secondary: #5e554a;
  --text-muted: #7b7266;
  --accent: #be123c;
  --accent-soft: rgba(190, 18, 60, 0.10);
  --accent-ink: #ffffff;
  --positive: #16a34a;
  --negative: #dc2626;
}

[data-theme="pure-light"] {
  --bg-deep: #f0f1f4;
  --bg-page: #fafafa;
  --bg-card: #ffffff;
  --bg-raised: #f3f4f6;
  --hairline: rgba(23, 23, 23, 0.08);
  --hairline-strong: rgba(23, 23, 23, 0.15);
  --text-primary: #171717;
  --text-secondary: #525252;
  --text-muted: #737373;
  --accent: #e11d48;
  --accent-soft: rgba(225, 29, 72, 0.10);
  --accent-ink: #ffffff;
  --positive: #16a34a;
  --negative: #dc2626;
}

*, *::before, *::after { box-sizing: border-box; }

html, body {
  margin: 0;
  padding: 0;
  background: var(--bg-page);
  color: var(--text-primary);
  font-family: 'Vazirmatn', system-ui, -apple-system, sans-serif;
  font-size: 15px;
  line-height: 1.65;
  letter-spacing: 0;
  -webkit-font-smoothing: antialiased;
  min-height: 100%;
}

.mono {
  font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, monospace;
  font-variant-numeric: tabular-nums;
  direction: ltr;
  unicode-bidi: isolate;
}

.tabular { font-variant-numeric: tabular-nums; }

/* App Shell — Android 17/18 Expressive Desktop Rail + Mobile Bottom Pill */
.shell {
  display: grid;
  grid-template-columns: 260px 1fr;
  min-height: 100vh;
}

.rail {
  background: var(--bg-deep);
  border-inline-end: 1px solid var(--hairline);
  padding: 20px 16px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  position: sticky;
  top: 0;
  height: 100vh;
}

.brand-row {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 4px 8px;
}

.brand-logo {
  width: 40px;
  height: 40px;
  border-radius: 12px;
  object-fit: cover;
  border: 1px solid var(--hairline-strong);
}

.brand-title {
  font-size: 18px;
  font-weight: 600;
  line-height: 1.2;
}

.brand-sub {
  font-size: 12px;
  color: var(--text-muted);
  display: flex;
  align-items: center;
  gap: 6px;
}

.live-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--positive);
  display: inline-block;
  flex-shrink: 0;
}

.nav-group {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.nav-label {
  font-size: 12px;
  color: var(--text-muted);
  padding: 8px 12px 4px;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 12px;
  height: 44px;
  padding: 0 14px;
  border-radius: var(--r-pill);
  border: 1px solid transparent;
  background: transparent;
  color: var(--text-secondary);
  font: inherit;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  text-align: start;
  transition: background 150ms var(--ease), color 150ms var(--ease), border-color 150ms var(--ease), transform 120ms var(--ease);
}

.nav-item:hover {
  background: var(--bg-raised);
  color: var(--text-primary);
}

.nav-item:active { transform: scale(0.98); }

.nav-item.active {
  background: var(--accent-soft);
  color: var(--text-primary);
  border-color: var(--hairline-strong);
}

.nav-item.active svg { color: var(--accent); }

.nav-item svg {
  width: 18px;
  height: 18px;
  flex-shrink: 0;
  color: var(--text-muted);
}

.main {
  padding: 24px 32px 96px;
  max-width: 1440px;
  width: 100%;
  margin-inline: auto;
}

.topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 24px;
  flex-wrap: wrap;
}

.page-title {
  margin: 0;
  font-size: 26px;
  font-weight: 500;
  line-height: 1.3;
}

.page-meta {
  font-size: 13px;
  color: var(--text-muted);
  margin-top: 2px;
}

/* Android 17/18 Expressive Buttons & Quick-Action Tiles */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 40px;
  padding: 0 18px;
  border-radius: var(--r-pill);
  border: 1px solid var(--hairline-strong);
  background: var(--bg-raised);
  color: var(--text-primary);
  font: inherit;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: background 150ms var(--ease), border-color 150ms var(--ease), transform 120ms var(--ease);
}

.btn:hover { background: var(--bg-card); border-color: var(--text-muted); }
.btn:active { transform: scale(0.97); }

.btn-primary {
  background: var(--accent);
  color: var(--accent-ink);
  border-color: transparent;
}

.btn-primary:hover { filter: brightness(1.08); background: var(--accent); border-color: transparent; }

.btn-sm { height: 34px; padding: 0 14px; font-size: 13px; }
.btn-danger { color: var(--negative); border-color: rgba(229, 72, 77, 0.25); background: var(--negative-soft); }

/* Stat Grid */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
  margin-bottom: 24px;
}

.stat-card {
  background: var(--bg-card);
  border: 1px solid var(--hairline);
  border-radius: var(--r-lg);
  padding: 20px;
}

.stat-label { font-size: 13px; color: var(--text-muted); margin-bottom: 8px; }
.stat-value { font-size: 28px; font-weight: 500; line-height: 1.1; }
.stat-delta { font-size: 12px; color: var(--text-secondary); margin-top: 8px; }

/* Android 17/18 Quick-Action Control Deck */
.quick-deck {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
  margin-bottom: 24px;
}

.q-tile {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  background: var(--bg-card);
  border: 1px solid var(--hairline);
  border-radius: var(--r-lg);
  color: var(--text-primary);
  font: inherit;
  cursor: pointer;
  text-align: start;
  transition: background 150ms var(--ease), border-color 150ms var(--ease), transform 120ms var(--ease);
}

.q-tile:hover { background: var(--bg-raised); border-color: var(--hairline-strong); }
.q-tile:active { transform: scale(0.98); }

.q-icon {
  width: 40px;
  height: 40px;
  border-radius: 14px;
  background: var(--bg-raised);
  border: 1px solid var(--hairline);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  color: var(--accent);
}

.q-title { font-size: 14px; font-weight: 500; line-height: 1.3; }
.q-sub { font-size: 12px; color: var(--text-muted); }

/* Asymmetric Content Grid */
.content-grid {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 16px;
  margin-bottom: 24px;
}

.card {
  background: var(--bg-card);
  border: 1px solid var(--hairline);
  border-radius: var(--r-lg);
  padding: 20px 24px;
}

.card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 16px;
}

.card-title { margin: 0; font-size: 16px; font-weight: 500; }

/* Table */
.table-wrap { overflow-x: auto; }
table { width: 100%; border-collapse: collapse; font-size: 14px; }
th {
  text-align: start;
  font-size: 12px;
  font-weight: 500;
  color: var(--text-muted);
  padding: 10px 12px;
  border-bottom: 1px solid var(--hairline);
}
td {
  padding: 14px 12px;
  border-bottom: 1px solid var(--hairline);
  vertical-align: middle;
}
tr:last-child td { border-bottom: none; }
tbody tr:hover { background: var(--bg-raised); }

.pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 3px 10px;
  border-radius: var(--r-pill);
  font-size: 12px;
  background: var(--bg-raised);
  color: var(--text-secondary);
  border: 1px solid var(--hairline);
}

.pill-ok { background: var(--positive-soft); color: var(--positive); border-color: transparent; }
.pill-off { background: var(--negative-soft); color: var(--negative); border-color: transparent; }

/* Bars Chart */
.bar-list { display: flex; flex-direction: column; gap: 12px; }
.bar-row { display: grid; grid-template-columns: 44px 1fr 48px; align-items: center; gap: 12px; font-size: 13px; }
.bar-track { height: 8px; background: var(--bg-raised); border-radius: var(--r-pill); overflow: hidden; }
.bar-fill { height: 100%; background: var(--accent); border-radius: var(--r-pill); transition: width 350ms var(--ease); }

/* Inputs & Forms */
.field { display: flex; flex-direction: column; gap: 6px; margin-bottom: 14px; }
.field label { font-size: 13px; color: var(--text-secondary); }
.input, select, textarea {
  width: 100%;
  background: var(--bg-raised);
  border: 1px solid var(--hairline-strong);
  border-radius: 12px;
  padding: 10px 14px;
  color: var(--text-primary);
  font: inherit;
  font-size: 14px;
  outline: none;
  transition: border-color 150ms var(--ease);
}
.input:focus, select:focus, textarea:focus { border-color: var(--accent); }
.ltr-input { direction: ltr; text-align: end; font-family: 'JetBrains Mono', monospace; font-size: 13px; }

/* Segmented Control (Android 18 Pill) */
.segmented {
  display: inline-flex;
  background: var(--bg-deep);
  border: 1px solid var(--hairline);
  border-radius: var(--r-pill);
  padding: 4px;
  gap: 4px;
}
.seg-btn {
  padding: 6px 14px;
  border-radius: var(--r-pill);
  border: none;
  background: transparent;
  color: var(--text-secondary);
  font: inherit;
  font-size: 13px;
  cursor: pointer;
}
.seg-btn.active { background: var(--bg-raised); color: var(--text-primary); }

/* Modal Bottom Sheet (Android 17/18 style) */
.modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.65);
  display: none;
  align-items: center;
  justify-content: center;
  padding: 20px;
  z-index: 50;
}
.modal-backdrop.open { display: flex; }
.modal {
  background: var(--bg-card);
  border: 1px solid var(--hairline-strong);
  border-radius: 28px;
  width: 100%;
  max-width: 560px;
  max-height: 90vh;
  overflow-y: auto;
  padding: 24px;
}

.form-grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }

/* Theme Swatches */
.theme-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
.theme-chip {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px;
  border-radius: 16px;
  border: 1px solid var(--hairline-strong);
  background: var(--bg-raised);
  color: var(--text-primary);
  font: inherit;
  font-size: 13px;
  cursor: pointer;
}
.theme-chip.active { border-color: var(--accent); background: var(--accent-soft); }
.swatch { width: 16px; height: 16px; border-radius: 50%; flex-shrink: 0; border: 1px solid var(--hairline-strong); }

/* Mobile Bottom Pill Navigation (Android 17/18) */
.bottom-nav {
  display: none;
  position: fixed;
  bottom: 14px;
  inset-inline: 14px;
  background: var(--bg-deep);
  border: 1px solid var(--hairline-strong);
  border-radius: 28px;
  padding: 6px;
  z-index: 40;
  justify-content: space-around;
}
.bnav-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  padding: 6px 12px;
  border-radius: 20px;
  border: none;
  background: transparent;
  color: var(--text-muted);
  font: inherit;
  font-size: 11px;
  cursor: pointer;
}
.bnav-btn.active { background: var(--accent-soft); color: var(--text-primary); }
.bnav-btn.active svg { color: var(--accent); }

/* Toast */
.toast {
  position: fixed;
  bottom: 84px;
  inset-inline-start: 50%;
  transform: translateX(50%) translateY(16px);
  background: var(--bg-raised);
  border: 1px solid var(--hairline-strong);
  color: var(--text-primary);
  padding: 10px 18px;
  border-radius: var(--r-pill);
  font-size: 13px;
  opacity: 0;
  pointer-events: none;
  transition: opacity 180ms var(--ease), transform 180ms var(--ease);
  z-index: 80;
}
.toast.show { opacity: 1; transform: translateX(50%) translateY(0); }

.view { display: none; }
.view.active { display: block; animation: fadeIn 220ms var(--ease); }
@keyframes fadeIn { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }

@media (max-width: 960px) {
  .shell { grid-template-columns: 1fr; }
  .rail { display: none; }
  .bottom-nav { display: flex; }
  .main { padding: 18px 16px 104px; }
  .stats-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .quick-deck { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .content-grid { grid-template-columns: 1fr; }
  .form-grid-2 { grid-template-columns: 1fr; }
  .theme-grid { grid-template-columns: repeat(2, 1fr); }
}
`;
