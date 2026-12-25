/* === MiLiOS Secondary UI — Flagship M3E Standard Motion & Adaptive Shell ===
 * Strictly scoped to [data-ui="flagship"] + 4 dedicated Flagship themes.
 * Zero external deps, 60 FPS GPU-composited (transform/opacity), full RTL/LTR & multi-screen support.
 */

export const FLAGSHIP_THEMES_MAP = {
  'flagship-amoled': '#000000',
  'flagship-tonal': '#0b0e18',
  'flagship-ember': '#100c0b',
  'flagship-daylight': '#f3f6fb',
} as const;

export const FLAGSHIP_STYLES = `
/* === Secondary UI Dedicated Themes (Flagship M3E Surface Ladder) === */
[data-theme="flagship-amoled"] {
  color-scheme: dark;
  --bg: #000000;
  --surface-1: #090c10;
  --surface-2: #11161e;
  --surface-3: #18202c;
  --border: rgba(255, 255, 255, 0.085);
  --border-hi: rgba(0, 229, 153, 0.28);
  --text: #f4f8fb;
  --text-2: #c9d4e0;
  --muted: #7a8a9e;
  --accent: #00e599;
  --accent-soft: rgba(0, 229, 153, 0.14);
  --accent-on: #022016;
  --c-tg: #38bdf8;
  --c-backup: #00e599;
  --c-theme: #a78bfa;
  --c-update: #fbbf24;
  --c-sec: #818cf8;
  --c-lang: #2dd4bf;
  --c-danger: #fb7185;
  --c-chan: #38bdf8;
  --c-amber: #fbbf24;
  --danger: #fb7185;
}

[data-theme="flagship-tonal"] {
  color-scheme: dark;
  --bg: #0b0e18;
  --surface-1: #131829;
  --surface-2: #1b2238;
  --surface-3: #242e4a;
  --border: rgba(165, 180, 252, 0.11);
  --border-hi: rgba(130, 160, 255, 0.30);
  --text: #eef2ff;
  --text-2: #c7d2fe;
  --muted: #8b98bc;
  --accent: #82a0ff;
  --accent-soft: rgba(130, 160, 255, 0.16);
  --accent-on: #091334;
  --c-tg: #38bdf8;
  --c-backup: #34d399;
  --c-theme: #c084fc;
  --c-update: #fbbf24;
  --c-sec: #82a0ff;
  --c-lang: #2dd4bf;
  --c-danger: #fb7185;
  --c-chan: #38bdf8;
  --c-amber: #fbbf24;
  --danger: #fb7185;
}

[data-theme="flagship-ember"] {
  color-scheme: dark;
  --bg: #100c0b;
  --surface-1: #1a1412;
  --surface-2: #241c19;
  --surface-3: #302521;
  --border: rgba(255, 224, 210, 0.09);
  --border-hi: rgba(255, 138, 91, 0.30);
  --text: #fbf0eb;
  --text-2: #dcc7bd;
  --muted: #a18b81;
  --accent: #ff8a5b;
  --accent-soft: rgba(255, 138, 91, 0.15);
  --accent-on: #2c0d02;
  --c-tg: #38bdf8;
  --c-backup: #34d399;
  --c-theme: #f472b6;
  --c-update: #fbbf24;
  --c-sec: #a78bfa;
  --c-lang: #2dd4bf;
  --c-danger: #fb7185;
  --c-chan: #38bdf8;
  --c-amber: #fbbf24;
  --danger: #fb7185;
}

[data-theme="flagship-daylight"] {
  color-scheme: light;
  --bg: #f3f6fb;
  --surface-1: #ffffff;
  --surface-2: #eaeff7;
  --surface-3: #dde5f0;
  --border: rgba(15, 23, 42, 0.085);
  --border-hi: rgba(37, 99, 235, 0.26);
  --text: #0f172a;
  --text-2: #334155;
  --muted: #64748b;
  --accent: #2563eb;
  --accent-soft: rgba(37, 99, 235, 0.12);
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
[data-theme="flagship-daylight"] .modal-card .btn-prim { color: #ffffff; }

/* View Transitions for smooth cross-page login/logout where supported */
@view-transition { navigation: auto; }

/* === Flagship Secondary UI — M3E Standard Spring Tokens === */
[data-ui="flagship"] {
  --m3-sp-fast-ease: cubic-bezier(0.2, 0.9, 0.3, 1.02);
  --m3-sp-def-ease: cubic-bezier(0.18, 0.89, 0.28, 1.015);
  --m3-sp-slow-ease: cubic-bezier(0.16, 0.88, 0.26, 1.01);
  --sp-fast: 360ms var(--m3-sp-fast-ease);
  --sp-default: 430ms var(--m3-sp-def-ease);
  --sp-med: 430ms var(--m3-sp-def-ease);
  --sp-slow: 600ms var(--m3-sp-slow-ease);
  --fx-fast: 150ms cubic-bezier(0.2, 0, 0, 1);
  --fx-default: 230ms cubic-bezier(0.2, 0, 0, 1);
  --fx-slow: 330ms cubic-bezier(0.2, 0, 0, 1);
  --rail-w: 96px;
}

@supports (animation-timing-function: linear(0, 1)) {
  [data-ui="flagship"] {
    /* M3E Standard Scheme: damping ~0.9 (minimal overshoot), crisp weighted settle */
    --m3-sp-fast-ease: linear(0, 0.21 8%, 0.64 20%, 0.92 35%, 1.014 52%, 1.008 68%, 1 100%);
    --m3-sp-def-ease: linear(0, 0.18 8%, 0.59 20%, 0.89 35%, 1.012 54%, 1.006 72%, 1 100%);
    --m3-sp-slow-ease: linear(0, 0.15 8%, 0.54 20%, 0.86 36%, 1.01 56%, 1.004 75%, 1 100%);
  }
}

[data-ui="flagship"][data-rail="expanded"] { --rail-w: 240px; }

/* === 1. Persistent Shell & Multi-Screen Adaptive Navigation === */
/* Never set transform / filter / will-change:transform on .shell, otherwise it traps position:fixed .dock! */
[data-ui="flagship"] .shell {
  transition: padding-inline-start var(--sp-default);
}
[data-ui="flagship"] .shell > :not(.dock) {
  transition: transform var(--sp-default), opacity var(--fx-default), filter var(--fx-default);
}
[data-ui="flagship"] body.m3-modal-open .shell > :not(.dock) {
  transform: scale(0.97);
  opacity: 0.82;
}
[data-ui="flagship"] body.m3-modal-open .dock {
  opacity: 0.82;
}
[data-ui="flagship"] body.m3-logout-blur .shell > *,
[data-ui="flagship"] body.m3-logout-blur .st-wrap {
  opacity: 0;
  filter: blur(10px);
  transform: scale(0.975);
  transition: opacity 220ms cubic-bezier(0.4, 0, 1, 1), filter 220ms cubic-bezier(0.4, 0, 1, 1), transform 220ms cubic-bezier(0.4, 0, 1, 1);
}

/* Rail toggle & gliding pill indicator (hidden outside Flagship UI so CSS grids stay 4-column) */
.rail-toggle,
.m3-pill-ind { display: none; }
[data-ui="flagship"] .dock {
  position: relative;
  isolation: isolate;
}
[data-ui="flagship"] .dock .m3-pill-ind,
[data-ui="flagship"] .u-tabs .m3-pill-ind,
[data-ui="flagship"] #uiModes .m3-pill-ind {
  display: block;
  position: absolute;
  inset-block-start: 0;
  inset-inline-start: 0;
  border-radius: 999px;
  background: var(--accent-soft);
  border: 0.5px solid var(--border-hi);
  pointer-events: none;
  z-index: 0;
  opacity: 0;
  will-change: transform, width, height, opacity;
  transition: transform var(--sp-fast), width var(--sp-fast), height var(--sp-fast), opacity var(--fx-fast);
}
[data-ui="flagship"] .dock-btn,
[data-ui="flagship"] .u-tab {
  position: relative;
  z-index: 1;
}
[data-ui="flagship"] .dock-btn.active {
  background: transparent;
  color: var(--accent);
}
[data-ui="flagship"] .u-tabs {
  position: relative;
  isolation: isolate;
}
[data-ui="flagship"] .u-tab.on,
[data-ui="flagship"] .modal-tabs-wrap .u-tab.on {
  background: transparent;
  border-color: transparent;
  box-shadow: none;
  color: var(--accent);
}

/* Mobile (< 640px): Fixed Bottom NavigationBar */
@media (max-width: 639px) {
  [data-ui="flagship"] .shell {
    max-width: 100%;
    padding: 10px 10px calc(84px + env(safe-area-inset-bottom, 0px));
  }
  [data-ui="flagship"] .dock {
    position: fixed !important;
    left: 10px;
    right: 10px;
    bottom: calc(10px + env(safe-area-inset-bottom, 0px));
    z-index: 55;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.42);
    border-color: var(--border-hi);
    transform: translateZ(0);
  }
  [data-ui="flagship"] .toast {
    bottom: calc(82px + env(safe-area-inset-bottom, 0px));
  }
}

/* Tablet (640px - 1023px): Balanced 2-Column Layout */
@media (min-width: 640px) and (max-width: 1023px) {
  [data-ui="flagship"] .shell {
    max-width: 840px;
    padding: 14px 18px 36px;
  }
  [data-ui="flagship"] .kpi-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  [data-ui="flagship"] .user-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

/* Desktop / Windows (>= 1024px): Adaptive Collapsible NavigationRail (96px <-> 240px) */
@media (min-width: 1024px) {
  [data-ui="flagship"] .shell {
    max-width: 1280px;
    padding: 16px 24px 40px;
    padding-inline-start: calc(var(--rail-w) + 28px);
  }
  [data-ui="flagship"] .dock {
    position: fixed;
    top: 16px;
    bottom: 16px;
    inset-inline-start: 14px;
    width: var(--rail-w);
    z-index: 50;
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: 6px;
    padding: 10px 8px;
    border-radius: 24px;
    transition: width var(--sp-default);
    will-change: width;
  }
  [data-ui="flagship"] .rail-toggle {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    height: 38px;
    border-radius: 999px;
    border: 0.5px solid var(--border);
    background: var(--surface-2);
    color: var(--text-2);
    cursor: pointer;
    margin-bottom: 6px;
    font-family: var(--font);
    font-size: 12px;
    font-weight: 600;
    transition: transform var(--sp-fast), border-radius var(--sp-fast), background var(--fx-fast), color var(--fx-fast);
  }
  [data-ui="flagship"] .rail-toggle:hover { background: var(--surface-3); color: var(--text); }
  [data-ui="flagship"] .rail-toggle:active { transform: scale(0.96); border-radius: 12px; }
  [data-ui="flagship"] .rail-toggle svg { width: 17px; height: 17px; transition: transform var(--sp-default); }
  [data-ui="flagship"][data-rail="expanded"] .rail-toggle svg { transform: rotate(180deg); }
  [data-ui="flagship"] .rail-toggle .rail-lbl { display: none; white-space: nowrap; }
  [data-ui="flagship"][data-rail="expanded"] .rail-toggle .rail-lbl { display: inline; }
  [data-ui="flagship"] .dock-btn {
    flex-direction: column;
    padding: 11px 6px;
    gap: 4px;
    min-height: 54px;
    overflow: hidden;
    white-space: nowrap;
  }
  [data-ui="flagship"][data-rail="expanded"] .dock-btn {
    flex-direction: row;
    justify-content: flex-start;
    padding: 11px 16px;
    gap: 12px;
    min-height: 46px;
    font-size: 13px;
  }
  [data-ui="flagship"] .kpi-grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
  [data-ui="flagship"] .user-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

/* === 2. Micro-Interactions: Shape Morph, Bento Press & State-Change Pulse === */
[data-ui="flagship"] .btn {
  transition: transform 80ms cubic-bezier(0.2, 0, 0, 1), border-radius var(--sp-fast), background var(--fx-fast), color var(--fx-fast), border-color var(--fx-fast), opacity var(--fx-fast);
}
[data-ui="flagship"] .btn:active {
  transform: scale(0.97);
  border-radius: 13px;
}
[data-ui="flagship"] .btn:not(:active) {
  transition: transform var(--sp-fast), border-radius var(--sp-fast), background var(--fx-fast), color var(--fx-fast), border-color var(--fx-fast), opacity var(--fx-fast);
}

/* Spring Bento Cards */
[data-ui="flagship"] .kpi,
[data-ui="flagship"] .ucard,
[data-ui="flagship"] .kv-card,
[data-ui="flagship"] .st-card,
[data-ui="flagship"] .st-m-box,
[data-ui="flagship"] .swatch {
  transition: transform 240ms var(--m3-sp-fast-ease), border-color var(--fx-fast), background var(--fx-fast), opacity var(--fx-default);
}
[data-ui="flagship"] .kpi:active,
[data-ui="flagship"] .ucard:active,
[data-ui="flagship"] .st-m-box:active,
[data-ui="flagship"] .swatch:active {
  transform: scale(0.972);
  transition-duration: 160ms;
}

/* State-Change Pulse (0.96 scale pulse via spatial-default) */
@keyframes m3StatePulse {
  0% { transform: scale(1); }
  32% { transform: scale(0.96); }
  100% { transform: scale(1); }
}
[data-ui="flagship"] .m3-pulse {
  animation: m3StatePulse var(--sp-default) both;
}

/* Live Hero Morph for Scanner Action & Status Pill */
@keyframes m3RadarRipple {
  0% { transform: scale(0.92); opacity: 0.55; }
  100% { transform: scale(1.65); opacity: 0; }
}
@keyframes m3SpinArc {
  to { transform: rotate(360deg); }
}
[data-ui="flagship"] .m3-hero-ctl {
  position: relative;
  border-radius: 22px;
  transition: transform var(--sp-default), border-radius var(--sp-default), background var(--fx-default), color var(--fx-default);
}
[data-ui="flagship"] .m3-hero-ctl.is-busy {
  border-radius: 999px;
}
[data-ui="flagship"] .m3-hero-ctl.is-busy svg {
  animation: m3SpinArc 1s linear infinite;
}
[data-ui="flagship"] .m3-hero-ctl.is-done {
  border-radius: 999px;
}
[data-ui="flagship"] .m3-hero-ctl.is-done::after {
  content: '';
  position: absolute;
  inset: -4px;
  border-radius: inherit;
  border: 1.5px solid var(--accent);
  pointer-events: none;
  animation: m3RadarRipple 1.6s cubic-bezier(0.2, 0, 0, 1) 1 forwards;
}

/* GPU-Only Update Banner in Flagship */
[data-ui="flagship"] .upd-banner {
  transition: transform var(--sp-default), opacity var(--fx-default);
  transform: translate3d(0, -10px, 0) scale(0.98);
}
[data-ui="flagship"] .upd-banner.show {
  transform: translate3d(0, 0, 0) scale(1);
}

/* === 3. RTL-Aware Tab & List Choreography === */
@keyframes m3WinSlideIn {
  from { opacity: 0; transform: translate3d(var(--tab-dx, 12px), 0, 0); }
  to { opacity: 1; transform: translate3d(0, 0, 0); }
}
@keyframes m3HeroSettle {
  from { opacity: 0; transform: translate3d(0, 10px, 0) scale(0.985); }
  to { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
}
@keyframes m3StaggerIn {
  from { opacity: 0; transform: translate3d(0, 12px, 0) scale(0.985); }
  to { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
}
[data-ui="flagship"] .win.active {
  animation: m3WinSlideIn var(--fx-default) both;
}
[data-ui="flagship"] .win.active .win-head {
  animation: m3HeroSettle var(--sp-slow) both;
}
[data-ui="flagship"] .m3-stagger {
  animation: m3StaggerIn var(--sp-default) both;
  animation-delay: calc(var(--st-i, 0) * 40ms);
}

/* DigitRoll Odometer Metrics */
.m3-droll {
  display: inline-flex;
  align-items: baseline;
  direction: ltr;
  font-variant-numeric: tabular-nums;
  line-height: 1.15;
}
.m3-droll-slot {
  display: inline-block;
  overflow: hidden;
  height: 1.15em;
  vertical-align: bottom;
}
.m3-droll-col {
  display: flex;
  flex-direction: column;
  transform: translate3d(0, 0, 0);
  transition: transform var(--sp-default);
  will-change: transform;
}
.m3-droll-col i {
  font-style: normal;
  height: 1.15em;
  line-height: 1.15em;
  display: block;
}

/* === 4. Desktop Modals & Mobile Swipe Bottom Sheets === */
.sheet-handle { display: none; }
[data-ui="flagship"] .modal-bg {
  background: rgba(0, 0, 0, 0.58);
  transition: opacity var(--fx-fast);
}
[data-ui="flagship"] .modal-card {
  transform: translate3d(0, 8px, 0) scale(0.95);
  opacity: 0;
  transition: transform 160ms cubic-bezier(0.4, 0, 1, 1), opacity 160ms cubic-bezier(0.4, 0, 1, 1);
  will-change: transform, opacity;
}
[data-ui="flagship"] .modal-bg.open .modal-card {
  transform: translate3d(0, 0, 0) scale(1);
  opacity: 1;
  transition: transform var(--sp-default), opacity var(--fx-default);
}

@media (max-width: 639px) {
  [data-ui="flagship"] .modal-bg {
    align-items: end;
    justify-items: stretch;
    padding: 0;
  }
  [data-ui="flagship"] #userModal .modal-card,
  [data-ui="flagship"] #helpGuideModal .modal-card {
    height: 84vh;
  }
  [data-ui="flagship"] .modal-card {
    width: 100% !important;
    max-width: 100%;
    max-height: 88vh;
    border-radius: 26px 26px 0 0;
    border-bottom: none;
    padding-bottom: env(safe-area-inset-bottom, 0px);
    transform: translate3d(0, 100%, 0);
    opacity: 1;
    transition: transform 180ms cubic-bezier(0.4, 0, 1, 1);
  }
  [data-ui="flagship"] .modal-bg.open .modal-card {
    transform: translate3d(0, 0, 0);
    transition: transform var(--sp-default);
  }
  [data-ui="flagship"] .modal-card.is-dragging {
    transition: none !important;
  }
  [data-ui="flagship"] .sheet-handle {
    display: block;
    width: 40px;
    height: 4px;
    border-radius: 99px;
    background: var(--border-hi);
    margin: 9px auto 2px;
    flex-shrink: 0;
    touch-action: none;
    cursor: grab;
  }
}

/* === 5. Seamless Login Card & Auth Shake === */
@keyframes m3Shake {
  0%, 100% { transform: translate3d(0, 0, 0); }
  20% { transform: translate3d(-8px, 0, 0); }
  40% { transform: translate3d(7px, 0, 0); }
  60% { transform: translate3d(-5px, 0, 0); }
  80% { transform: translate3d(3px, 0, 0); }
}
[data-ui="flagship"] .auth-card {
  transition: transform var(--sp-default), opacity var(--fx-default);
  animation: m3HeroSettle var(--sp-slow) both;
}
[data-ui="flagship"] .auth-card.m3-shake {
  animation: m3Shake 360ms cubic-bezier(0.36, 0.07, 0.19, 0.97) both;
}
[data-ui="flagship"] .auth-card.m3-leaving {
  opacity: 0;
  transform: scale(0.96);
  transition: transform var(--fx-default), opacity var(--fx-default);
}
[data-ui="flagship"] #submitBtn.is-loading {
  border-radius: 999px;
  pointer-events: none;
  opacity: 0.9;
}
[data-ui="flagship"] #submitBtn.is-loading svg {
  animation: m3SpinArc 0.9s linear infinite;
}

/* === 6. User Status Page (Flagship Secondary UI + Multi-Screen) === */
[data-ui="flagship"] body { background: var(--bg) !important; }
[data-ui="flagship"] .st-splash {
  display: none !important;
}
[data-ui="flagship"] .st-wrap {
  width: min(560px, 100%);
  transition: opacity var(--fx-default), transform var(--sp-default);
}
@media (min-width: 768px) {
  [data-ui="flagship"] .st-wrap {
    width: min(920px, 100%);
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 14px;
    align-items: start;
    padding: 24px 20px 44px;
  }
  [data-ui="flagship"] .st-wrap .st-hero,
  [data-ui="flagship"] .st-wrap .st-note {
    grid-column: 1 / -1;
  }
}
[data-ui="flagship"] .st-card {
  opacity: 0;
  transform: translate3d(0, 14px, 0) scale(0.985);
  transition: opacity var(--fx-default), transform var(--sp-default);
  transition-delay: calc(min(var(--d, 0), 5) * 40ms);
}
[data-ui="flagship"] body.st-ready .st-card {
  opacity: 1;
  transform: translate3d(0, 0, 0) scale(1);
}
[data-ui="flagship"] .st-hero {
  background: linear-gradient(145deg, var(--accent-soft), var(--surface-1) 68%);
  border-color: var(--border-hi);
}
/* Max 1 subtle ambient loop on User Status Page: concentric radar ripple on healthy dot */
[data-ui="flagship"] .st-dot:not(.off) {
  position: relative;
}
[data-ui="flagship"] .st-dot:not(.off)::after {
  content: '';
  position: absolute;
  inset: -4px;
  border-radius: 50%;
  border: 1.5px solid var(--accent);
  animation: m3RadarRipple 2.4s cubic-bezier(0.2, 0, 0, 1) infinite;
}
[data-ui="flagship"] .st-prog-fill {
  transition: transform var(--sp-slow) 140ms;
}
[data-ui="flagship"] .st-imp-btn,
[data-ui="flagship"] .st-social-btn {
  transition: transform var(--sp-fast), border-radius var(--sp-fast), border-color var(--fx-fast), background var(--fx-fast);
}
[data-ui="flagship"] .st-imp-btn:active,
[data-ui="flagship"] .st-social-btn:active {
  transform: scale(0.97);
  border-radius: 11px;
}

/* Appearance Studio Flagship Section Badge */
.ui-sec-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 12px;
  border-radius: 16px;
  border: 0.5px solid var(--border-hi);
  background: var(--surface-2);
  cursor: pointer;
  text-align: start;
  width: 100%;
  color: var(--text);
  font-family: var(--font);
  transition: transform var(--sp-fast), border-color var(--fx-fast), background var(--fx-fast);
}
.ui-sec-card:active { transform: scale(0.972); }
.ui-sec-card.on {
  border-color: var(--accent);
  background: var(--accent-soft);
}
.ui-sec-meta { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.ui-sec-meta b { font-size: 12.5px; font-weight: 700; color: var(--text); }
.ui-sec-meta span { font-size: 10.5px; color: var(--muted); }
.ui-sec-tag {
  font-size: 10px;
  font-weight: 700;
  padding: 3px 8px;
  border-radius: 999px;
  background: var(--accent);
  color: var(--accent-on);
  flex-shrink: 0;
}

/* === 7. Reduced-Motion Guardrail (Opacity Fade Only, Zero Spatial Motion/Loops) === */
@media (prefers-reduced-motion: reduce) {
  [data-ui="flagship"] *,
  [data-ui="flagship"] *::before,
  [data-ui="flagship"] *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-property: opacity, background-color, border-color, color !important;
    transition-duration: 160ms !important;
    transition-timing-function: ease !important;
  }
  [data-ui="flagship"] .st-dot::after,
  [data-ui="flagship"] .m3-hero-ctl::after {
    display: none !important;
  }
  [data-ui="flagship"] .win.active,
  [data-ui="flagship"] .m3-stagger,
  [data-ui="flagship"] .auth-card {
    animation: none !important;
    transform: none !important;
  }
}
`;

export const FLAGSHIP_ENGINE_SCRIPT = `
(function(){
  const REDUCED = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isFlagship = () => document.documentElement.getAttribute('data-ui') === 'flagship';

  /* 1. Shared-Layout FLIP Gliding Pill Indicator for Connected Tabs / Dock */
  function syncPill(container, activeSel){
    if (!container || !isFlagship()) return;
    let ind = container.querySelector(':scope > .m3-pill-ind');
    if (!ind) {
      ind = document.createElement('span');
      ind.className = 'm3-pill-ind';
      ind.setAttribute('aria-hidden', 'true');
      container.insertBefore(ind, container.firstChild);
    }
    const active = container.querySelector(activeSel);
    if (!active) { ind.style.opacity = '0'; return; }
    const cr = container.getBoundingClientRect();
    const ar = active.getBoundingClientRect();
    if (!ar.width || !ar.height) return;
    const isRtl = getComputedStyle(container).direction === 'rtl';
    const dx = isRtl ? (ar.right - cr.right) : (ar.left - cr.left);
    const dy = ar.top - cr.top;
    ind.style.width = ar.width + 'px';
    ind.style.height = ar.height + 'px';
    ind.style.transform = 'translate3d(' + dx + 'px,' + dy + 'px,0)';
    ind.style.opacity = '1';
  }

  function syncAllPills(){
    if (!isFlagship()) return;
    syncPill(document.querySelector('.dock'), '.dock-btn.active');
    syncPill(document.getElementById('uTabs'), '.u-tab.on');
    syncPill(document.getElementById('hgTabs'), '.u-tab.on');
  }

  /* 2. DigitRoll Vertical Odometer (tabular-nums, 30ms RTL stagger) */
  function rollValue(el, nextText){
    if (!el) return;
    const str = String(nextText ?? '');
    if (!isFlagship() || REDUCED()) { el.textContent = str; return; }
    if (el.dataset.m3Val === str) return;
    el.dataset.m3Val = str;
    const wrap = document.createElement('span');
    wrap.className = 'm3-droll';
    const chars = Array.from(str);
    let digitIdx = 0;
    const digitTotal = chars.filter(c => c >= '0' && c <= '9').length;
    chars.forEach(ch => {
      if (ch >= '0' && ch <= '9') {
        const d = Number(ch);
        const slot = document.createElement('span');
        slot.className = 'm3-droll-slot';
        const col = document.createElement('span');
        col.className = 'm3-droll-col';
        const delayMs = Math.max(0, (digitTotal - 1 - digitIdx) * 30);
        col.style.transitionDelay = delayMs + 'ms';
        for (let n = 0; n <= 9; n++) {
          const it = document.createElement('i');
          it.textContent = String(n);
          col.appendChild(it);
        }
        slot.appendChild(col);
        wrap.appendChild(slot);
        digitIdx++;
        requestAnimationFrame(() => {
          col.style.transform = 'translate3d(0,' + (-d * 1.15) + 'em,0)';
        });
      } else {
        const s = document.createElement('span');
        s.textContent = ch;
        wrap.appendChild(s);
      }
    });
    el.textContent = '';
    el.appendChild(wrap);
  }

  /* 3. State-Change Pulse */
  function pulse(el){
    if (!el || !isFlagship() || REDUCED()) return;
    el.classList.remove('m3-pulse');
    void el.offsetWidth;
    el.classList.add('m3-pulse');
  }

  /* 4. FLIP List Reorder & Stagger (capped at 6 items, 40ms interval) */
  function flipList(container, mutateFn, keyAttr){
    if (!container || !isFlagship() || REDUCED()) { mutateFn(); return; }
    const before = new Map();
    Array.from(container.children).forEach((ch, idx) => {
      const k = (keyAttr && ch.getAttribute(keyAttr)) || ch.dataset.uid || ('i' + idx);
      before.set(k, ch.getBoundingClientRect());
    });
    mutateFn();
    Array.from(container.children).forEach((ch, idx) => {
      const k = (keyAttr && ch.getAttribute(keyAttr)) || ch.dataset.uid || ('i' + idx);
      const prev = before.get(k);
      if (prev) {
        const cur = ch.getBoundingClientRect();
        const dx = prev.left - cur.left;
        const dy = prev.top - cur.top;
        if (Math.abs(dx) > 1 || Math.abs(dy) > 1) {
          ch.style.transition = 'none';
          ch.style.transform = 'translate3d(' + dx + 'px,' + dy + 'px,0)';
          requestAnimationFrame(() => {
            ch.style.transition = 'transform var(--sp-default)';
            ch.style.transform = 'translate3d(0,0,0)';
          });
        }
      } else if (idx < 6) {
        ch.style.setProperty('--st-i', String(idx));
        ch.classList.add('m3-stagger');
      }
    });
  }

  /* 5. Mobile Bottom Sheet Velocity-Aware Swipe-to-Dismiss + Rubber-Band */
  function bindSheets(){
    document.querySelectorAll('.modal-bg .modal-card').forEach(card => {
      if (card.dataset.m3SheetBound) return;
      card.dataset.m3SheetBound = '1';
      let handle = card.querySelector('.sheet-handle');
      if (!handle) {
        handle = document.createElement('div');
        handle.className = 'sheet-handle';
        card.insertBefore(handle, card.firstChild);
      }
      const head = card.querySelector('.modal-head');
      const dragTargets = [handle, head].filter(Boolean);
      let startY = 0, lastY = 0, lastT = 0, vy = 0, dragging = false;

      function onDown(e){
        if (!isFlagship() || window.innerWidth >= 640) return;
        if (e.target && e.target.closest && e.target.closest('button,input,a')) return;
        dragging = true;
        startY = lastY = e.clientY;
        lastT = performance.now();
        vy = 0;
        card.classList.add('is-dragging');
        if (e.pointerId != null && card.setPointerCapture) {
          try { card.setPointerCapture(e.pointerId); } catch {}
        }
      }
      function onMove(e){
        if (!dragging) return;
        const now = performance.now();
        const dy = e.clientY - startY;
        const dt = Math.max(1, now - lastT);
        vy = (e.clientY - lastY) / dt;
        lastY = e.clientY;
        lastT = now;
        const offset = dy < 0 ? dy * 0.22 : dy;
        card.style.transform = 'translate3d(0,' + offset.toFixed(1) + 'px,0)';
      }
      function onUp(){
        if (!dragging) return;
        dragging = false;
        card.classList.remove('is-dragging');
        const dy = lastY - startY;
        card.style.transform = '';
        const bg = card.closest('.modal-bg');
        if (bg && (dy > 110 || vy > 0.55)) {
          if (typeof window.closeModal === 'function') window.closeModal(bg.id);
          else bg.classList.remove('open');
        }
      }
      dragTargets.forEach(t => t.addEventListener('pointerdown', onDown, { passive: true }));
      card.addEventListener('pointermove', onMove, { passive: true });
      card.addEventListener('pointerup', onUp, { passive: true });
      card.addEventListener('pointercancel', onUp, { passive: true });
    });
  }

  /* 6. Adaptive Desktop NavigationRail Toggle */
  function initRail(){
    const saved = localStorage.getItem('mili_rail') || 'collapsed';
    document.documentElement.setAttribute('data-rail', saved);
    const dock = document.querySelector('.dock');
    if (dock && !dock.querySelector('.rail-toggle')) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'rail-toggle';
      btn.setAttribute('aria-label', 'Toggle Navigation Rail');
      btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M15 18l-6-6 6-6"/></svg><span class="rail-lbl">بستن منو</span>';
      btn.addEventListener('click', () => {
        const cur = document.documentElement.getAttribute('data-rail') === 'expanded' ? 'collapsed' : 'expanded';
        document.documentElement.setAttribute('data-rail', cur);
        localStorage.setItem('mili_rail', cur);
        setTimeout(syncAllPills, 60);
        setTimeout(syncAllPills, 380);
      });
      dock.insertBefore(btn, dock.firstChild);
    }
  }

  /* 7. Stagger Bento Entrance on Post-Login or Initial Flagship Load */
  function staggerBento(){
    if (!isFlagship() || REDUCED()) return;
    const items = document.querySelectorAll('#win-dash .kpi, #win-dash .kv-card');
    items.forEach((el, idx) => {
      if (idx < 6) {
        el.style.setProperty('--st-i', String(idx));
        el.classList.add('m3-stagger');
      }
    });
  }

  /* 8. Modal Background Push-Back Sync */
  function syncModalBodyClass(){
    const anyOpen = !!document.querySelector('.modal-bg.open');
    document.body.classList.toggle('m3-modal-open', anyOpen && isFlagship());
  }

  window.__miliMotion = {
    syncPill,
    syncAllPills,
    rollValue,
    pulse,
    flipList,
    bindSheets,
    syncModalBodyClass,
    staggerBento,
    isFlagship
  };

  function boot(){
    initRail();
    bindSheets();
    if (sessionStorage.getItem('mili_just_logged_in') === '1') {
      sessionStorage.removeItem('mili_just_logged_in');
      staggerBento();
    }
    requestAnimationFrame(() => {
      syncAllPills();
      if (isFlagship() && document.querySelector('.st-wrap')) {
        document.body.classList.add('st-ready');
        document.querySelectorAll('.st-m-val').forEach(el => {
          const txt = el.textContent || '';
          if (/\\d/.test(txt)) rollValue(el, txt);
        });
      }
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
  window.addEventListener('resize', () => { requestAnimationFrame(syncAllPills); }, { passive: true });
})();
`;
