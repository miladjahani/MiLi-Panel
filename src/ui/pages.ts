import { PANEL_VERSION } from '../types';
import { PanelSettings, UserRecord } from '../types';
import type { PanelMetricsSnapshot } from '../db';
import { AI_TRAP_HTML_HEAD, AI_TRAP_BODY_DECOY, CLIENT_ANTI_CLONE_SCRIPT } from '../security-shield';
import { PANEL_STYLES } from './styles';
import { FLAGSHIP_ENGINE_SCRIPT } from './flagship';
import { CLIENT_APP_RELEASES } from '../ip-sources';

function esc(s: string): string {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const SVG = {
  grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
  users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  radar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/><path d="M12 12l6.4-6.4"/></svg>',
  globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18"/><path d="M12 3a14 14 0 0 0 0 18"/></svg>',
  send: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4 20-7z"/></svg>',
  bot: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="11" rx="3"/><path d="M12 8V4"/><circle cx="12" cy="3" r="1"/><circle cx="9" cy="13.5" r="1.2" fill="currentColor"/><circle cx="15" cy="13.5" r="1.2" fill="currentColor"/><path d="M9 17h6"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h16"/></svg>',
  db: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5"/><path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3"/></svg>',
  download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 3v12"/><path d="M7 10l5 5 5-5"/><path d="M5 20h14"/></svg>',
  upload: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 15V3"/><path d="M7 8l5-5 5 5"/><path d="M5 20h14"/></svg>',
  refresh: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><path d="M21 3v6h-6"/></svg>',
  logout: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5"/><path d="M21 12H9"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 5v14"/><path d="M5 12h14"/></svg>',
  close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M18 6L6 18"/><path d="M6 6l12 12"/></svg>',
  copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 3l8 3v6c0 5-3.4 8.2-8 9-4.6-.8-8-4-8-9V6l8-3z"/></svg>',
  bolt: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h4l3-7 4 14 3-7h4"/></svg>',
  stealth: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.5a9.5 9.5 0 0 1 8.2 4.7M21.5 12a9.5 9.5 0 0 1-4.7 8.2M12 21.5a9.5 9.5 0 0 1-8.2-4.7M2.5 12a9.5 9.5 0 0 1 4.7-8.2" opacity="0.48"/><path d="M12 5.2 18.8 12 12 18.8 5.2 12Z"/><circle cx="12" cy="12" r="2" fill="currentColor" stroke="none"/></svg>',
  activity: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M3 12h4l3-7 4 14 3-7h4"/></svg>',
  sliders: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M4 21v-7"/><path d="M4 10V3"/><path d="M12 21v-9"/><path d="M12 8V3"/><path d="M20 21v-5"/><path d="M20 12V3"/><path d="M2 14h4"/><path d="M10 8h4"/><path d="M18 16h4"/></svg>',
  lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
  trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/></svg>',
  palette: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.65-.75 1.65-1.69 0-.43-.18-.83-.44-1.12-.29-.29-.44-.65-.44-1.12a1.64 1.64 0 0 1 1.67-1.67h2c3.05 0 5.55-2.5 5.55-5.55C21.97 6.01 17.46 2 12 2z"/></svg>`,
  layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 12l10 5 10-5"/><path d="M2 17l10 5 10-5"/></svg>',
  ext: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M14 3h7v7"/><path d="M10 14L21 3"/><path d="M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5"/></svg>',
  spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 3v18"/><path d="M3 12h18"/><path d="M5.6 5.6l12.8 12.8"/><path d="M18.4 5.6L5.6 18.4"/></svg>',
  cog: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.01a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h.01a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.01a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
  help: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><circle cx="12" cy="17" r=".8" fill="currentColor"/></svg>',
  wifi: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><circle cx="12" cy="20" r="1" fill="currentColor"/></svg>',
  chev: '<svg class="m3-dd-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg>'
};

const BG_AND_FX_SCRIPT = `
(function(){
  const root = document.documentElement;
  const themeColors = {
    obsidian:'#0b0d12', oled:'#000000', slate:'#0a101d', dusk:'#151110', frost:'#f4f6f9', sand:'#fbf6ee',
    'flagship-amoled':'#000000', 'flagship-tonal':'#0b0e18', 'flagship-ember':'#100c0b', 'flagship-daylight':'#f3f6fb'
  };
  const normTh = (t) => t === 'emerald' ? 'obsidian' : (themeColors[t] ? t : '');
  const isStatusPage = root.hasAttribute('data-status-page');
  const srvTheme = normTh(root.getAttribute('data-theme') || '');
  const srvUi = root.getAttribute('data-ui') || '';
  const lsTheme = normTh(localStorage.getItem('mili_theme') || '');
  const lsUi = localStorage.getItem('mili_ui') || '';
  const finalTheme = isStatusPage ? (srvTheme || lsTheme || 'obsidian') : (srvTheme || lsTheme || 'obsidian');
  const finalUi = isStatusPage ? (srvUi || lsUi || 'expressive') : (srvUi || lsUi || 'expressive');
  const savedFont = localStorage.getItem('mili_font') || 'vazirmatn';
  const savedFs = localStorage.getItem('mili_fs') || '13.5px';
  root.setAttribute('data-theme', finalTheme);
  root.setAttribute('data-ui', finalUi);
  if (!isStatusPage) {
    localStorage.setItem('mili_theme', finalTheme);
    localStorage.setItem('mili_ui', finalUi);
  }
  root.setAttribute('data-font', savedFont);
  root.style.setProperty('--fs', savedFs);
  const meta = document.getElementById('themeMeta');
  if (meta) meta.content = themeColors[finalTheme] || '#0b0d12';
  window.addEventListener('pointerdown', e => { window.__lastPt = { x: e.clientX, y: e.clientY }; }, { passive: true });
})();
`;

export function renderManifestJson(panelPath: string): string {
  return JSON.stringify(
    {
      name: 'MiLiOS Edge Panel',
      short_name: 'MiLiOS',
      description: 'Cloudflare Edge Multi-Protocol Management Panel',
      start_url: panelPath,
      scope: '/',
      display: 'standalone',
      orientation: 'portrait',
      background_color: '#0b0d12',
      theme_color: '#0b0d12',
      icons: [
        { src: '/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any maskable' },
        { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' }
      ]
    },
    null,
    2
  );
}

export function renderServiceWorkerJs(): string {
  return `const CACHE='milios-v6';
self.addEventListener('install',e=>{self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))));self.clients.claim();});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);if(u.pathname==='/icon-192.png'||u.pathname==='/icon-512.png'||u.pathname==='/manifest.webmanifest'){e.respondWith(caches.open(CACHE).then(c=>c.match(e.request).then(r=>r||fetch(e.request).then(nr=>{c.put(e.request,nr.clone());return nr;}))));}});`;
}

export function renderAuthPage(mode: 'setup' | 'login', theme: string, panelPath: string, uiMode?: string, storageMode?: 'd1' | 'kv' | 'memory'): string {
  const isSetup = mode === 'setup';
  const ui = uiMode || 'expressive';
  const eyeSvg = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/></svg>';
  return `<!doctype html>
<html lang="fa" dir="rtl" data-theme="${esc(theme || 'obsidian')}" data-ui="${esc(ui)}">
<head>
<meta charset="utf-8">
${AI_TRAP_HTML_HEAD}
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="robots" content="noindex,nofollow">
<meta name="theme-color" content="#0b0d12" id="themeMeta">
<link rel="manifest" href="/manifest.webmanifest">
<link rel="icon" type="image/png" href="/icon-192.png">
<link href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;500;600;700&display=swap" rel="stylesheet">
<title>MiLiOS v${PANEL_VERSION} | ${isSetup ? 'Initial Setup' : 'Sign In'}</title>
<style>${PANEL_STYLES}
.pw-wrap{position:relative;display:flex;align-items:center}
.pw-wrap input{width:100%;direction:ltr;text-align:left;padding-right:42px;padding-left:12px}
.pw-eye{position:absolute;right:6px;top:50%;transform:translateY(-50%);background:transparent;border:0;color:var(--muted);cursor:pointer;padding:6px;border-radius:8px;display:inline-flex;align-items:center;justify-content:center}
.pw-eye:hover{color:var(--text);background:rgba(255,255,255,.06)}
.auth-link{background:none;border:0;color:var(--accent,#6ee7b7);font-size:12.5px;cursor:pointer;padding:4px 0;text-align:center;width:100%;font-family:inherit;opacity:.9}
.auth-link:hover{opacity:1;text-decoration:underline}
.auth-hint{font-size:11.5px;color:var(--muted);line-height:1.65;margin:0}
.fa-digit-note{font-size:11.5px;color:#fbbf24;display:none;margin-top:4px}
.rec-box{display:none;flex-direction:column;gap:12px}
.rec-box.show{display:flex}
.rec-key-out{background:rgba(0,0,0,.28);border:1px dashed var(--accent,#6ee7b7);border-radius:12px;padding:12px;text-align:center;direction:ltr;font-family:monospace;font-size:14px;letter-spacing:.8px;user-select:all;-webkit-user-select:all;word-break:break-all;cursor:pointer}
</style>
</head>
<body>
<div class="center-wrap">
  <div class="auth-card">
    <div style="display:flex;align-items:center;justify-content:space-between">
      <div class="brand-grp">
        <div class="brand-logo"><img src="/icon-192.png" alt="MiLi"></div>
        <div class="brand-txt">
          <span class="brand-name">MiLiOS v${PANEL_VERSION}</span>
          <span class="brand-sub" id="authSub">${isSetup ? 'EDGE INITIAL SETUP' : 'SECURE CONSOLE'}</span>
        </div>
      </div>
      <button class="hdr-ico ic-lang lang-pill" type="button" onclick="toggleLang()" id="langBtn">EN</button>
    </div>

    <div id="loginPane" style="display:flex;flex-direction:column;gap:12px">
      ${storageMode === 'memory' ? `<div style="background:rgba(245,158,11,.14);border:1px solid rgba(245,158,11,.45);color:#fde68a;border-radius:12px;padding:10px 12px;font-size:12px;line-height:1.7"><strong>هشدار دیتابیس:</strong> هیچ دیتابیس D1 به این ورکر متصل نیست (حالت حافظه موقت). رمز عبور و کاربران ذخیره دائمی نمی‌شوند. در تنظیمات Cloudflare بخش <code>Bindings</code> یک D1 Database با نام <code>DB</code> متصل و مجدد دیپلوی کنید.</div>` : ''}
      <p id="authDesc" style="margin:0;color:var(--muted);font-size:13px">
        ${isSetup ? 'یک رمز عبور امن (حداقل ۶ کاراکتر) برای مدیریت پنل تنظیم کنید.' : 'برای ورود به کنسول مدیریت، رمز عبور پنل را وارد کنید.'}
      </p>
      <div class="field">
        <label id="passLbl" for="pass">${isSetup ? 'رمز عبور جدید' : 'رمز عبور'}</label>
        <div class="pw-wrap">
          <input type="password" id="pass" class="mono" dir="ltr" autocomplete="${isSetup ? 'new-password' : 'current-password'}" placeholder="••••••••" oninput="checkFaDigits(this)">
          <button type="button" class="pw-eye" onclick="togglePw('pass')" aria-label="Show password">${eyeSvg}</button>
        </div>
        <div class="fa-digit-note" id="faDigitNote">اعداد فارسی به صورت خودکار به انگلیسی تبدیل می‌شوند.</div>
      </div>
      ${isSetup ? `<div class="field">
        <label id="passConfirmLbl" for="passConfirm">تکرار رمز عبور</label>
        <div class="pw-wrap">
          <input type="password" id="passConfirm" class="mono" dir="ltr" autocomplete="new-password" placeholder="••••••••" oninput="checkFaDigits(this)">
          <button type="button" class="pw-eye" onclick="togglePw('passConfirm')" aria-label="Show password">${eyeSvg}</button>
        </div>
      </div>` : ''}
      <button class="btn btn-prim" type="button" id="submitBtn" onclick="doAuth()">
        ${SVG.lock} <span id="btnTxt">${isSetup ? 'راه‌اندازی و ورود' : 'ورود به پنل'}</span>
      </button>
      ${isSetup ? '' : `<button type="button" class="auth-link" id="openRecBtn" onclick="toggleRecovery(true)">فراموشی / بازیابی رمز عبور</button>`}
    </div>

    <div id="recoverPane" class="rec-box">
      <p id="recDesc" class="auth-hint">برای تنظیم رمز جدید، کلید بازیابی پنل (MILI-...) یا توکن Cloudflare API متصل به این پنل را وارد کنید.</p>
      <div class="field">
        <label id="recProofLbl" for="recProof">کلید بازیابی یا Cloudflare API Token</label>
        <div class="pw-wrap">
          <input type="password" id="recProof" class="mono" dir="ltr" autocomplete="off" placeholder="MILI-XXXX-... / cfat_...">
          <button type="button" class="pw-eye" onclick="togglePw('recProof')" aria-label="Show token">${eyeSvg}</button>
        </div>
      </div>
      <div class="field">
        <label id="recNewLbl" for="recNew">رمز عبور جدید (حداقل ۶ کاراکتر)</label>
        <div class="pw-wrap">
          <input type="password" id="recNew" class="mono" dir="ltr" autocomplete="new-password" placeholder="••••••••" oninput="checkFaDigits(this)">
          <button type="button" class="pw-eye" onclick="togglePw('recNew')" aria-label="Show password">${eyeSvg}</button>
        </div>
      </div>
      <div class="field">
        <label id="recConfirmLbl" for="recConfirm">تکرار رمز عبور جدید</label>
        <div class="pw-wrap">
          <input type="password" id="recConfirm" class="mono" dir="ltr" autocomplete="new-password" placeholder="••••••••" oninput="checkFaDigits(this)">
          <button type="button" class="pw-eye" onclick="togglePw('recConfirm')" aria-label="Show password">${eyeSvg}</button>
        </div>
      </div>
      <button class="btn btn-prim" type="button" id="recSubmitBtn" onclick="doRecover()">
        ${SVG.lock} <span id="recBtnTxt">تایید و تنظیم رمز جدید</span>
      </button>
      <p id="recCfTip" class="auth-hint">راه دوم: در داشبورد کلودفلر (Settings → Variables) متغیر <code class="mono">ADMIN_PASSWORD</code> را تنظیم کنید و مستقیم با آن وارد شوید.</p>
      <button type="button" class="auth-link" id="backLoginBtn" onclick="toggleRecovery(false)">بازگشت به صفحه ورود</button>
    </div>

    <div id="errBox" style="color:var(--danger);font-size:12px;min-height:18px"></div>
    <div id="okBox" style="display:none;flex-direction:column;gap:8px">
      <div id="okMsg" style="color:var(--accent,#6ee7b7);font-size:12.5px"></div>
      <div class="rec-key-out" id="newRecKeyVal" data-allow-copy="1" onclick="copyNewRecKey()"></div>
      <button class="btn" type="button" id="copyRecKeyBtn" onclick="copyNewRecKey()">
        ${SVG.copy} <span id="copyRecKeyTxt">کپی کلید بازیابی</span>
      </button>
      <button class="btn btn-prim" type="button" onclick="enterPanel()" id="enterPanelBtn">ورود به داشبورد</button>
    </div>
  </div>
</div>
<script>
${BG_AND_FX_SCRIPT}
let LANG = localStorage.getItem('mili_lang') || 'fa';
const IS_SETUP = ${isSetup ? 'true' : 'false'};
const PANEL_URL = ${JSON.stringify(panelPath)};
function enterPanel(){
  const card = document.querySelector('.auth-card');
  if (card && document.documentElement.getAttribute('data-ui') === 'flagship') {
    card.classList.add('m3-leaving');
    setTimeout(() => { location.replace(PANEL_URL); }, 210);
  } else {
    location.replace(PANEL_URL);
  }
}
function normalizePw(s){
  const fa='۰۱۲۳۴۵۶۷۸۹', ar='٠١٢٣٤٥٦٧٨٩';
  return String(s||'').replace(/[\\u200B-\\u200F\\u202A-\\u202E\\u2066-\\u2069\\uFEFF]/g,'')
    .replace(/[۰-۹]/g,d=>String(fa.indexOf(d)))
    .replace(/[٠-٩]/g,d=>String(ar.indexOf(d))).trim();
}
function checkFaDigits(el){
  const note = document.getElementById('faDigitNote');
  if (!note) return;
  const hasFa = /[۰-۹٠-٩]/.test(el.value || '');
  note.style.display = hasFa ? 'block' : 'none';
}
function togglePw(id){
  const el = document.getElementById(id);
  if (!el) return;
  el.type = el.type === 'password' ? 'text' : 'password';
}
function toggleRecovery(show){
  document.getElementById('loginPane').style.display = show ? 'none' : 'flex';
  const rp = document.getElementById('recoverPane');
  if (rp) rp.classList.toggle('show', Boolean(show));
  document.getElementById('errBox').textContent = '';
  document.getElementById('authSub').textContent = show ? 'PASSWORD RECOVERY' : (IS_SETUP ? 'EDGE INITIAL SETUP' : 'SECURE CONSOLE');
}
function applyLang(){
  document.documentElement.lang = LANG;
  document.documentElement.dir = LANG === 'fa' ? 'rtl' : 'ltr';
  document.getElementById('langBtn').textContent = LANG === 'fa' ? 'EN' : 'FA';
  document.getElementById('authDesc').textContent = LANG === 'fa'
    ? (IS_SETUP ? 'یک رمز عبور امن (حداقل ۶ کاراکتر) برای مدیریت پنل تنظیم کنید.' : 'برای ورود به کنسول مدیریت، رمز عبور پنل را وارد کنید.')
    : (IS_SETUP ? 'Set a secure administrator password (minimum 6 characters).' : 'Enter your panel password to access the management console.');
  document.getElementById('passLbl').textContent = LANG === 'fa' ? (IS_SETUP ? 'رمز عبور جدید' : 'رمز عبور') : (IS_SETUP ? 'New Password' : 'Password');
  const pcl = document.getElementById('passConfirmLbl');
  if (pcl) pcl.textContent = LANG === 'fa' ? 'تکرار رمز عبور' : 'Confirm Password';
  document.getElementById('btnTxt').textContent = LANG === 'fa' ? (IS_SETUP ? 'راه‌اندازی و ورود' : 'ورود به پنل') : (IS_SETUP ? 'Initialize & Sign In' : 'Sign In');
  const or = document.getElementById('openRecBtn');
  if (or) or.textContent = LANG === 'fa' ? 'فراموشی / بازیابی رمز عبور' : 'Forgot / Recover Password';
  const rd = document.getElementById('recDesc');
  if (rd) rd.textContent = LANG === 'fa'
    ? 'برای تنظیم رمز جدید، کلید بازیابی پنل (MILI-...) یا توکن Cloudflare API متصل به این پنل را وارد کنید.'
    : 'Enter your panel Recovery Key (MILI-...) or the Cloudflare API Token bound to this panel.';
  const rpl = document.getElementById('recProofLbl');
  if (rpl) rpl.textContent = LANG === 'fa' ? 'کلید بازیابی یا Cloudflare API Token' : 'Recovery Key or Cloudflare API Token';
  const rnl = document.getElementById('recNewLbl');
  if (rnl) rnl.textContent = LANG === 'fa' ? 'رمز عبور جدید (حداقل ۶ کاراکتر)' : 'New Password (min 6 chars)';
  const rcl = document.getElementById('recConfirmLbl');
  if (rcl) rcl.textContent = LANG === 'fa' ? 'تکرار رمز عبور جدید' : 'Confirm New Password';
  const rbt = document.getElementById('recBtnTxt');
  if (rbt) rbt.textContent = LANG === 'fa' ? 'تایید و تنظیم رمز جدید' : 'Verify & Reset Password';
  const bl = document.getElementById('backLoginBtn');
  if (bl) bl.textContent = LANG === 'fa' ? 'بازگشت به صفحه ورود' : 'Back to Sign In';
  const ckt = document.getElementById('copyRecKeyTxt');
  if (ckt) ckt.textContent = LANG === 'fa' ? 'کپی کلید بازیابی' : 'Copy Recovery Key';
  const ep = document.getElementById('enterPanelBtn');
  if (ep) ep.textContent = LANG === 'fa' ? 'ورود به داشبورد' : 'Continue to Dashboard';
}
function copyNewRecKey(){
  const v = String((document.getElementById('newRecKeyVal') || {}).textContent || '').trim();
  if (!v) return;
  const done = () => {
    const txt = document.getElementById('copyRecKeyTxt');
    if (!txt) return;
    txt.textContent = LANG === 'fa' ? 'کلید بازیابی کپی شد' : 'Recovery key copied';
    clearTimeout(window.__recCpT);
    window.__recCpT = setTimeout(() => {
      txt.textContent = LANG === 'fa' ? 'کپی کلید بازیابی' : 'Copy Recovery Key';
    }, 2200);
  };
  const fallback = () => {
    const ta = document.createElement('textarea');
    ta.value = v;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0;pointer-events:none';
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    ta.setSelectionRange(0, v.length);
    let ok = false;
    try { ok = document.execCommand('copy'); } catch {}
    document.body.removeChild(ta);
    if (ok) done();
  };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(v).then(done).catch(fallback);
  } else {
    fallback();
  }
}
function toggleLang(){ LANG = LANG === 'fa' ? 'en' : 'fa'; localStorage.setItem('mili_lang', LANG); applyLang(); }
applyLang();
document.getElementById('pass').addEventListener('keydown', e => { if (e.key === 'Enter') doAuth(); });
const pcEl = document.getElementById('passConfirm');
if (pcEl) pcEl.addEventListener('keydown', e => { if (e.key === 'Enter') doAuth(); });
const rcEl = document.getElementById('recConfirm');
if (rcEl) rcEl.addEventListener('keydown', e => { if (e.key === 'Enter') doRecover(); });
function shakeAuth(){
  const c = document.querySelector('.auth-card');
  if (!c) return;
  c.classList.remove('m3-shake'); void c.offsetWidth; c.classList.add('m3-shake');
}
async function doAuth(){
  const password = normalizePw(document.getElementById('pass').value);
  const err = document.getElementById('errBox');
  const btn = document.getElementById('submitBtn');
  err.textContent = '';
  if (password.length < (IS_SETUP ? 6 : 4)) {
    err.textContent = LANG === 'fa' ? 'رمز عبور کوتاه است (حداقل ۶ کاراکتر)' : 'Password is too short';
    shakeAuth(); return;
  }
  if (IS_SETUP) {
    const confirmPw = normalizePw((document.getElementById('passConfirm') || {}).value || '');
    if (confirmPw !== password) {
      err.textContent = LANG === 'fa' ? 'رمز عبور و تکرار آن یکسان نیستند' : 'Passwords do not match';
      shakeAuth(); return;
    }
  }
  if (btn) btn.classList.add('is-loading');
  try {
    const r = await fetch(IS_SETUP ? '/api/setup' : '/api/login', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ password })
    });
    const j = await r.json().catch(() => ({}));
    if (r.ok && j.ok) {
      sessionStorage.setItem('mili_just_logged_in', '1');
      if (IS_SETUP && j.recovery_key) {
        document.getElementById('loginPane').style.display = 'none';
        document.getElementById('okBox').style.display = 'flex';
        document.getElementById('okMsg').textContent = LANG === 'fa'
          ? 'پنل آماده شد. این کلید بازیابی اضطراری را برای مواقع فراموشی رمز ذخیره کنید:'
          : 'Panel initialized. Save this emergency recovery key:';
        document.getElementById('newRecKeyVal').textContent = j.recovery_key;
        return;
      }
      const card = document.querySelector('.auth-card');
      if (card && document.documentElement.getAttribute('data-ui') === 'flagship') {
        card.classList.add('m3-leaving');
        setTimeout(() => { location.href = ${JSON.stringify(panelPath)}; }, 210);
      } else {
        location.href = ${JSON.stringify(panelPath)};
      }
    } else {
      err.textContent = j.error || (LANG === 'fa' ? 'خطا در احراز هویت' : 'Authentication failed');
      shakeAuth();
    }
  } finally {
    if (btn) btn.classList.remove('is-loading');
  }
}
async function doRecover(){
  const proof = String((document.getElementById('recProof') || {}).value || '').trim();
  const newPass = normalizePw((document.getElementById('recNew') || {}).value || '');
  const confPass = normalizePw((document.getElementById('recConfirm') || {}).value || '');
  const err = document.getElementById('errBox');
  const btn = document.getElementById('recSubmitBtn');
  err.textContent = '';
  if (!proof) { err.textContent = LANG === 'fa' ? 'کلید بازیابی یا توکن کلودفلر را وارد کنید' : 'Enter recovery key or Cloudflare token'; shakeAuth(); return; }
  if (newPass.length < 6) { err.textContent = LANG === 'fa' ? 'رمز جدید باید حداقل ۶ کاراکتر باشد' : 'New password must be at least 6 characters'; shakeAuth(); return; }
  if (newPass !== confPass) { err.textContent = LANG === 'fa' ? 'رمز جدید و تکرار آن یکسان نیستند' : 'Passwords do not match'; shakeAuth(); return; }
  if (btn) btn.classList.add('is-loading');
  try {
    const r = await fetch('/api/recover-password', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ recovery_key: proof, new_password: newPass })
    });
    const j = await r.json().catch(() => ({}));
    if (r.ok && j.ok) {
      sessionStorage.setItem('mili_just_logged_in', '1');
      document.getElementById('recoverPane').classList.remove('show');
      document.getElementById('okBox').style.display = 'flex';
      document.getElementById('okMsg').textContent = LANG === 'fa'
        ? 'رمز عبور جدید ذخیره شد. کلید بازیابی جدید شما:'
        : 'Password reset succeeded. Your new recovery key:';
      document.getElementById('newRecKeyVal').textContent = j.recovery_key || '';
    } else {
      err.textContent = j.error || (LANG === 'fa' ? 'بازیابی رمز ناموفق بود' : 'Recovery failed');
      shakeAuth();
    }
  } finally {
    if (btn) btn.classList.remove('is-loading');
  }
}
</script>
<script>${FLAGSHIP_ENGINE_SCRIPT}</script>
${AI_TRAP_BODY_DECOY}
<script>${CLIENT_ANTI_CLONE_SCRIPT}</script>
</body></html>`;
}

function fmtBytesServer(b: number): string {
  const n = Number(b) || 0;
  if (n < 1024) return n + ' B';
  if (n < 1048576) return (n / 1024).toFixed(1) + ' KB';
  if (n < 1073741824) return (n / 1048576).toFixed(2) + ' MB';
  return (n / 1073741824).toFixed(2) + ' GB';
}

function fmtCompactNum(n: number): string {
  const v = Math.max(0, Math.round(Number(n) || 0));
  if (v >= 1000000) return (v / 1000000).toFixed(2) + 'M';
  if (v >= 1000) return (v / 1000).toFixed(1) + 'K';
  return String(v);
}

export function renderClientStatusPage(
  user: UserRecord,
  origin: string,
  subPath: string,
  theme: string,
  panelMetrics?: PanelMetricsSnapshot,
  uiMode?: string
): string {
  const subBase = `${origin}${subPath}/${encodeURIComponent(user.username)}`;
  const subClash = `${subBase}?format=clash`;
  const subSing = `${subBase}?format=singbox`;
  const subXray = `${subBase}?format=xray`;
  const profileName = `MiLi-${user.username}`;

  // One-tap client deep links (properly encoded for Android, iOS, Windows, macOS)
  const dlV2rayNg = `v2rayng://install-config?url=${encodeURIComponent(subBase)}`;
  const dlHiddify = `hiddify://import/${subBase}#${encodeURIComponent(profileName)}`;
  const dlStreisand = `streisand://import/${subBase}`;
  const dlClash = `clash://install-config?url=${encodeURIComponent(subClash)}&name=${encodeURIComponent(profileName)}`;
  const dlSingBox = `sing-box://import-remote-profile?url=${encodeURIComponent(subSing)}#${encodeURIComponent(profileName)}`;
  const dlHapp = `happ://add/${subBase}`;
  const dlExclave = `sn://subscription?url=${encodeURIComponent(subBase)}&name=${encodeURIComponent(profileName)}`;

  const usedBytes = Number(user.used_bytes) || 0;
  const limitBytes = user.limit_gb > 0 ? user.limit_gb * 1073741824 : 0;
  const usedLabel = fmtBytesServer(usedBytes);
  const limitLabel = user.limit_gb > 0 ? `${user.limit_gb} GB` : 'نامحدود ∞';
  const remainLabel = limitBytes > 0 ? fmtBytesServer(Math.max(0, limitBytes - usedBytes)) : 'نامحدود';
  const pct = limitBytes > 0 ? Math.min(100, Math.round((usedBytes / limitBytes) * 100)) : 12;
  const userEstReq = Math.max(0, Math.round((usedBytes / 1073741824) * 1024));

  const nowMs = Date.now();
  const isExpired = user.expiry_ts > 0 && nowMs > user.expiry_ts;
  const isOverQuota = limitBytes > 0 && usedBytes >= limitBytes;
  const isHealthy = user.is_active === 1 && !isExpired && !isOverQuota;
  const statusLabel = !user.is_active ? 'غیرفعال' : isExpired ? 'منقضی شده' : isOverQuota ? 'اتمام حجم' : 'فعال و آماده اتصال';
  const daysLeft = user.expiry_ts > 0 ? Math.max(0, Math.ceil((user.expiry_ts - nowMs) / 86400000)) : null;
  const expText = user.expiry_ts > 0
    ? `${new Date(user.expiry_ts).toISOString().split('T')[0]} (${daysLeft} روز)`
    : 'بدون انقضا ∞';

  // Panel-wide aggregated metrics across ALL users
  const pTotalUsers = panelMetrics?.total_users ?? 1;
  const pActiveUsers = panelMetrics?.active_users ?? (user.is_active ? 1 : 0);
  const pTotalUsedBytes = panelMetrics?.total_used_bytes ?? usedBytes;
  const pDailyReq = panelMetrics?.effective_daily_requests ?? 0;
  const pDailyLimit = panelMetrics?.daily_limit_requests ?? 100000;
  const pReqPct = Math.min(100, Math.round((pDailyReq / Math.max(1, pDailyLimit)) * 100));
  const pTotalReq = panelMetrics?.estimated_total_requests ?? userEstReq;
  const pDailyEqGb = (pDailyReq / 1024).toFixed(2);

  return `<!doctype html>
<html lang="fa" dir="rtl" data-status-page="1" data-theme="${esc(theme === 'emerald' || !theme ? 'obsidian' : theme)}" data-ui="${esc(uiMode || 'expressive')}">
<head>
<meta charset="utf-8">
${AI_TRAP_HTML_HEAD}
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="robots" content="noindex,nofollow">
<meta name="theme-color" content="#07090f" id="themeMeta">
<link href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<title>${esc(user.username)} | MiLiConfig Status</title>
<style>
${PANEL_STYLES}
/* === MiLi Status v7.2 — Cinematic Fire & Lightning Intro + 60fps Lightweight Reveal === */
body{background:var(--bg);color:var(--text);overflow-x:hidden}
.st-splash{
  position:fixed;inset:0;z-index:9999;display:flex;flex-direction:column;align-items:center;justify-content:center;
  background:radial-gradient(circle at 50% 45%,var(--surface-2) 0%,var(--bg) 70%);
  cursor:pointer;contain:layout paint style;will-change:opacity,transform;
  animation:stSplashOut .45s cubic-bezier(.4,0,.2,1) 1.25s forwards;
}
.st-stage{position:relative;width:154px;height:154px;display:flex;align-items:center;justify-content:center}
.st-fire-ring{
  position:absolute;inset:-10px;border-radius:50%;
  background:conic-gradient(from 0deg,#ff4d00,#ffb703,#ff2a5f,#ff7b00,#38bdf8,#ff4d00);
  -webkit-mask:radial-gradient(farthest-side,transparent calc(100% - 5px),#000 calc(100% - 4px));
  mask:radial-gradient(farthest-side,transparent calc(100% - 5px),#000 calc(100% - 4px));
  will-change:transform,opacity;
  animation:stFireSpin 1.15s linear infinite,stFirePulse .9s ease-in-out infinite alternate;
}
.st-fire-glow{
  position:absolute;inset:-24px;border-radius:50%;
  background:radial-gradient(circle,rgba(255,106,0,.42) 0%,rgba(255,42,95,.2) 45%,rgba(56,189,248,0) 72%);
  will-change:transform,opacity;
  animation:stGlowBurst 1.25s cubic-bezier(.22,1,.36,1) forwards;
}
.st-logo-wrap{
  position:relative;z-index:2;width:104px;height:104px;border-radius:28px;overflow:hidden;
  border:2px solid var(--border-hi);background:var(--surface-1);
  box-shadow:0 0 28px rgba(255,106,0,.38),0 0 12px rgba(56,189,248,.28);
  will-change:transform,opacity;
  animation:stLogoPop .65s cubic-bezier(.22,1.28,.36,1) forwards;
}
.st-logo-wrap img{width:100%;height:100%;object-fit:cover;display:block}
.st-bolts{
  position:absolute;inset:-28px;width:210px;height:210px;z-index:3;pointer-events:none;overflow:visible;
}
.st-bolt-path{
  fill:none;stroke:#e0f2fe;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round;
  stroke-dasharray:120;stroke-dashoffset:120;opacity:0;
  filter:drop-shadow(0 0 6px #38bdf8);
}
.st-bolt-1{animation:stBoltFlash .52s ease-out .38s forwards}
.st-bolt-2{animation:stBoltFlash .48s ease-out .72s forwards;stroke:#fde047;filter:drop-shadow(0 0 6px #f97316)}
.st-sparks{position:absolute;inset:0;pointer-events:none;z-index:2}
.st-sparks i{
  position:absolute;left:50%;top:50%;width:5px;height:5px;border-radius:50%;
  background:linear-gradient(135deg,#fde047,#ff5500);opacity:0;will-change:transform,opacity;
  animation:stSparkUp .95s ease-out var(--sd,0s) forwards;
}
.st-splash-title{
  margin-top:22px;font-size:19px;font-weight:800;letter-spacing:.4px;
  background:linear-gradient(90deg,#fbbf24,#f97316,#38bdf8);
  -webkit-background-clip:text;background-clip:text;color:transparent;
  opacity:0;transform:translateY(10px);
  animation:stTitleIn .48s cubic-bezier(.22,1,.36,1) .28s forwards;
}
.st-splash-sub{
  margin-top:4px;font-size:11.5px;color:#94a3b8;opacity:0;
  animation:stTitleIn .4s ease-out .45s forwards;
}
@keyframes stFireSpin{to{transform:rotate(360deg)}}
@keyframes stFirePulse{from{opacity:.78;transform:scale(.97)}to{opacity:1;transform:scale(1.05)}}
@keyframes stGlowBurst{0%{opacity:0;transform:scale(.6)}45%{opacity:1;transform:scale(1.12)}100%{opacity:.2;transform:scale(1.38)}}
@keyframes stLogoPop{0%{opacity:0;transform:scale(.55) rotate(-8deg)}65%{opacity:1;transform:scale(1.06) rotate(2deg)}100%{opacity:1;transform:scale(1) rotate(0)}}
@keyframes stBoltFlash{
  0%{opacity:0;stroke-dashoffset:120}
  22%{opacity:1;stroke-dashoffset:0}
  55%{opacity:.95;stroke-dashoffset:0}
  100%{opacity:0;stroke-dashoffset:-40}
}
@keyframes stSparkUp{
  0%{opacity:0;transform:translate3d(0,0,0) scale(.6)}
  25%{opacity:1}
  100%{opacity:0;transform:translate3d(var(--sx,0px),var(--sy,-78px),0) scale(.15)}
}
@keyframes stTitleIn{to{opacity:1;transform:translateY(0)}}
@keyframes stSplashOut{to{opacity:0;transform:scale(1.08);pointer-events:none;visibility:hidden}}

/* === Main Content Staggered Transitional Reveal === */
.st-wrap{
  width:min(560px,100%);margin:0 auto;padding:18px 14px 36px;display:flex;flex-direction:column;gap:12px;
}
.st-card{
  background:var(--surface-1);border:1px solid var(--border);border-radius:22px;padding:15px 16px;
  position:relative;overflow:hidden;
  opacity:0;transform:translate3d(0,18px,0) scale(.985);
  transition:opacity .48s cubic-bezier(.22,1,.36,1),transform .52s cubic-bezier(.22,1.12,.36,1);
  transition-delay:calc(var(--d,0) * 70ms);
}
body.st-ready .st-card{opacity:1;transform:translate3d(0,0,0) scale(1)}
.st-hero{
  background:linear-gradient(145deg,var(--accent-soft),var(--surface-1) 68%);
  border-color:var(--border-hi);
}
.st-hero-top{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
.st-id{display:flex;align-items:center;gap:11px;min-width:0}
.st-emblem{
  width:48px;height:48px;border-radius:16px;overflow:hidden;flex:0 0 48px;
  border:1.5px solid var(--accent);background:var(--surface-2);
  box-shadow:0 4px 16px var(--accent-soft);
}
.st-emblem img{width:100%;height:100%;object-fit:cover;display:block}
.st-uname{font-size:17px;font-weight:800;color:var(--text);line-height:1.2;word-break:break-all}
.st-badges{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-top:4px}
.st-dot{
  width:8px;height:8px;border-radius:50%;display:inline-block;background:var(--accent);
  box-shadow:0 0 0 3px var(--accent-soft);
}
.st-dot.off{background:var(--danger);box-shadow:0 0 0 3px color-mix(in srgb,var(--danger) 24%,transparent)}
.st-sec-title{
  display:flex;align-items:center;justify-content:space-between;gap:8px;
  font-size:12.5px;font-weight:700;color:var(--text-2);margin-bottom:10px;
}
.st-sec-title span:first-child{display:inline-flex;align-items:center;gap:6px}
.st-sec-title svg{width:15px;height:15px;color:var(--accent)}
.st-prog-track{
  height:9px;border-radius:999px;background:var(--surface-3);overflow:hidden;position:relative;margin:8px 0 11px;
}
.st-prog-fill{
  height:100%;border-radius:999px;transform-origin:right center;
  background:linear-gradient(90deg,var(--accent),var(--c-tg,var(--accent)));
  transform:scaleX(0);transition:transform .85s cubic-bezier(.22,1,.36,1) .35s;
}
.st-prog-fill.warn{background:linear-gradient(90deg,#f59e0b,#f97316)}
.st-prog-fill.danger{background:linear-gradient(90deg,#fb7185,#e11d48)}
body.st-ready .st-prog-fill{transform:scaleX(1)}
.st-metrics-3{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.st-m-box{
  background:var(--surface-2);border:1px solid var(--border);border-radius:14px;padding:10px 9px;text-align:center;
}
.st-m-val{font-size:14.5px;font-weight:800;color:var(--text);font-variant-numeric:tabular-nums}
.st-m-lbl{font-size:10.5px;color:var(--muted);margin-top:3px}
.st-sub-box{
  display:flex;align-items:center;gap:6px;background:var(--surface-2);border:1px solid var(--border);
  border-radius:14px;padding:6px 8px;margin-bottom:11px;
}
.st-sub-box input{
  flex:1;min-width:0;border:none;background:transparent;color:var(--text);font-family:var(--mono);
  font-size:11.5px;direction:ltr;text-align:left;outline:none;padding:4px;
}
.st-imp-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:10px}
.st-imp-btn{
  display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;
  padding:10px 6px;border-radius:14px;text-decoration:none;color:var(--text);
  background:var(--surface-2);border:1px solid var(--border);font-size:11.5px;font-weight:700;
  transition:transform .16s ease,border-color .16s ease,background .16s ease;
}
.st-imp-btn:hover{transform:translateY(-2px);border-color:var(--accent);background:var(--accent-soft)}
.st-imp-btn:active{transform:scale(.96)}
.st-imp-btn small{font-size:9.5px;font-weight:500;color:var(--muted)}
.st-copy-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:7px}
.st-copy-grid .btn{justify-content:center;font-size:12px;padding:9px 10px}
.st-social-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:9px}
.st-social-btn{
  display:flex;align-items:center;gap:10px;padding:11px 12px;border-radius:16px;text-decoration:none;
  border:1px solid var(--border);background:var(--surface-2);color:var(--text);
  transition:transform .16s ease,border-color .16s ease;
}
.st-social-btn:hover{transform:translateY(-2px)}
.st-social-btn:active{transform:scale(.97)}
.st-social-btn.chan{border-color:color-mix(in srgb,var(--c-chan,var(--accent)) 35%,transparent);background:linear-gradient(135deg,color-mix(in srgb,var(--c-chan,var(--accent)) 14%,transparent),var(--surface-2))}
.st-social-btn.bot{border-color:var(--border-hi);background:linear-gradient(135deg,var(--accent-soft),var(--surface-2))}
.st-social-ico{
  width:36px;height:36px;border-radius:12px;display:flex;align-items:center;justify-content:center;flex:0 0 36px;
}
.st-social-btn.chan .st-social-ico{background:color-mix(in srgb,var(--c-chan,var(--accent)) 18%,transparent);color:var(--c-chan,var(--accent))}
.st-social-btn.bot .st-social-ico{background:var(--accent-soft);color:var(--accent)}
.st-social-ico svg{width:18px;height:18px}
.st-social-txt{display:flex;flex-direction:column;min-width:0}
.st-social-txt b{font-size:12.5px;font-weight:800;direction:ltr;text-align:right}
.st-social-txt span{font-size:10.5px;color:var(--muted)}
.st-note{font-size:11px;color:var(--muted);text-align:center;line-height:1.6}
@media (max-width:420px){
  .st-metrics-3{grid-template-columns:repeat(3,1fr);gap:6px}
  .st-m-val{font-size:13px}
  .st-imp-grid{grid-template-columns:repeat(2,1fr)}
  .st-social-grid{grid-template-columns:1fr}
}
@media (prefers-reduced-motion:reduce){
  .st-splash{display:none!important}
  .st-card,.st-prog-fill{opacity:1!important;transform:none!important;transition:none!important}
}
</style>
</head>
<body>

<!-- Phase 1: Lightweight GPU-Composited Fire & Lightning Logo Splash (auto-unmounts at 1.7s) -->
<div class="st-splash" id="stSplash" onclick="skipIntro()" aria-hidden="true">
  <div class="st-stage">
    <div class="st-fire-glow"></div>
    <div class="st-fire-ring"></div>
    <div class="st-sparks">
      <i style="--sx:-38px;--sy:-74px;--sd:.12s"></i>
      <i style="--sx:36px;--sy:-82px;--sd:.22s"></i>
      <i style="--sx:-54px;--sy:-42px;--sd:.3s"></i>
      <i style="--sx:52px;--sy:-48px;--sd:.18s"></i>
      <i style="--sx:-18px;--sy:-90px;--sd:.35s"></i>
      <i style="--sx:16px;--sy:-86px;--sd:.28s"></i>
    </div>
    <div class="st-logo-wrap"><img src="/icon-192.png" alt="MiLiConfig"></div>
    <svg class="st-bolts" viewBox="0 0 210 210">
      <path class="st-bolt-path st-bolt-1" d="M124 14 L92 84 L118 88 L82 162 L138 96 L110 92 Z"/>
      <path class="st-bolt-path st-bolt-2" d="M46 42 L86 96 L70 104 L114 156"/>
    </svg>
  </div>
  <div class="st-splash-title">MiLiConfig Edge</div>
  <div class="st-splash-sub">@miliconfig · @miliconfigbbot</div>
</div>

<!-- Phase 2: Staggered Smooth Reveal Content -->
<main class="st-wrap">
  <!-- Card 1: Identity & Live Status -->
  <section class="st-card st-hero" style="--d:0">
    <div class="st-hero-top">
      <div class="st-id">
        <div class="st-emblem"><img src="/icon-192.png" alt="MiLi"></div>
        <div style="min-width:0">
          <div class="st-uname">${esc(user.username)}</div>
          <div class="st-badges">
            <span class="pill ${isHealthy ? '' : 'danger'}"><span class="st-dot ${isHealthy ? '' : 'off'}"></span> ${esc(statusLabel)}</span>
            <span class="pill cyan">${esc(user.proxy_country || 'AUTO')}</span>
            <span class="pill">${esc(user.protocol.toUpperCase())}</span>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Card 2: Personal Usage & Quota -->
  <section class="st-card" style="--d:1">
    <div class="st-sec-title">
      <span>${SVG.activity} مصرف و وضعیت اشتراک شما</span>
      <span class="pill">${pct}%</span>
    </div>
    <div class="st-prog-track"><div class="st-prog-fill ${pct >= 90 ? 'danger' : pct >= 70 ? 'warn' : ''}" style="width:${Math.max(4, pct)}%"></div></div>
    <div class="st-metrics-3">
      <div class="st-m-box">
        <div class="st-m-val">${esc(usedLabel)}</div>
        <div class="st-m-lbl">مصرف‌شده</div>
      </div>
      <div class="st-m-box">
        <div class="st-m-val">${esc(limitLabel)}</div>
        <div class="st-m-lbl">سقف حجم</div>
      </div>
      <div class="st-m-box">
        <div class="st-m-val">${esc(remainLabel)}</div>
        <div class="st-m-lbl">باقیمانده</div>
      </div>
    </div>
    <div style="margin-top:10px;border-top:1px solid var(--border);padding-top:8px">
      <div class="kv-row" style="padding:5px 0"><span class="kv-k">تاریخ انقضا</span><span class="kv-v">${esc(expText)}</span></div>
      <div class="kv-row" style="padding:5px 0;border:none"><span class="kv-k">تخمین ریکوئست اشتراک</span><span class="kv-v">~${fmtCompactNum(userEstReq)} req</span></div>
    </div>
  </section>

  <!-- Card 3: Panel-Wide Aggregated Usage (ALL Users) -->
  <section class="st-card" style="--d:2">
    <div class="st-sec-title">
      <span>${SVG.globe} مجموع مصرف کل پنل (همه کاربران)</span>
      <span class="pill cyan">${pActiveUsers} / ${pTotalUsers} کاربر</span>
    </div>
    <div class="st-metrics-3">
      <div class="st-m-box">
        <div class="st-m-val">${esc(fmtBytesServer(pTotalUsedBytes))}</div>
        <div class="st-m-lbl">کل مصرف کاربران</div>
      </div>
      <div class="st-m-box">
        <div class="st-m-val">${fmtCompactNum(pDailyReq)} / 100K</div>
        <div class="st-m-lbl">ریکوئست امروز</div>
      </div>
      <div class="st-m-box">
        <div class="st-m-val">~${fmtCompactNum(pTotalReq)}</div>
        <div class="st-m-lbl">کل ریکوئست پنل</div>
      </div>
    </div>
    <div class="st-prog-track" style="margin:10px 0 6px"><div class="st-prog-fill ${pReqPct >= 85 ? 'danger' : pReqPct >= 60 ? 'warn' : ''}" style="width:${Math.max(3, pReqPct)}%"></div></div>
    <div style="display:flex;justify-content:space-between;font-size:10.5px;color:var(--muted)">
      <span>سهمیه روزانه ورکر: ${pReqPct}% (≈ ${pDailyEqGb} GB امروز)</span>
      <span>نسبت استاندارد: ۱۰ گیگ ≈ ۱۰,۲۴۰ ریکوئست</span>
    </div>
  </section>

  <!-- Card 4: One-Tap Client Import & Copy Links -->
  <section class="st-card" style="--d:3">
    <div class="st-sec-title">
      <span>${SVG.bolt} ورود مستقیم به کلاینت (یک کلیک)</span>
      <span class="pill">Auto-Import</span>
    </div>
    <div class="st-sub-box">
      <input type="text" id="subInput" readonly value="${esc(subBase)}" onclick="this.select()">
      <button class="btn sm btn-prim" type="button" data-copy="${esc(subBase)}">${SVG.copy} کپی</button>
    </div>
    <div class="st-imp-grid">
      <a class="st-imp-btn" href="${esc(dlHiddify)}"><span>Hiddify</span><small>All OS</small></a>
      <a class="st-imp-btn" href="${esc(dlV2rayNg)}"><span>MiLi / v2rayNG</span><small>Android</small></a>
      <a class="st-imp-btn" href="${esc(dlExclave)}"><span>Exclave</span><small>Android</small></a>
      <a class="st-imp-btn" href="${esc(dlClash)}"><span>Clash / Mihomo</span><small>YAML</small></a>
      <a class="st-imp-btn" href="${esc(dlSingBox)}"><span>Sing-Box</span><small>SFA / SFI</small></a>
      <a class="st-imp-btn" href="${esc(dlStreisand)}"><span>Streisand / Happ</span><small>iOS</small></a>
    </div>
    <div class="st-copy-grid">
      <button class="btn btn-prim" type="button" data-copy="${esc(subBase)}">${SVG.copy} کپی لینک ساب</button>
      <button class="btn" type="button" data-copy="${esc(subClash)}">${SVG.layers} کپی Clash YAML</button>
      <button class="btn" type="button" data-copy="${esc(subSing)}">${SVG.bolt} کپی Sing-Box</button>
      <button class="btn" type="button" data-copy="${esc(subXray)}">${SVG.shield} کپی Xray JSON</button>
    </div>
  </section>

  <!-- Card 4.5: Recommended Clients Download -->
  <section class="st-card" style="--d:4">
    <div class="st-sec-title">
      <span>${SVG.download} دانلود کلاینت‌های پیشنهادی</span>
      <span class="pill">Recommended</span>
    </div>
    <div class="app-grid">
      ${CLIENT_APP_RELEASES.map((a) => `<a class="app-link" href="${esc(a.url)}" target="_blank" rel="noopener"><b>${esc(a.name)}</b><span>${esc(a.platform)}</span></a>`).join('')}
    </div>
  </section>

  <!-- Card 5: Official Telegram Channel & Bot -->
  <section class="st-card" style="--d:5">
    <div class="st-sec-title">
      <span>${SVG.send} پشتیبانی و ربات رسمی میلی</span>
      <span class="pill">Telegram</span>
    </div>
    <div class="st-social-grid">
      <a class="st-social-btn chan" href="https://t.me/miliconfig" target="_blank" rel="noopener">
        <span class="st-social-ico">${SVG.send}</span>
        <span class="st-social-txt"><b>@miliconfig</b><span>کانال رسمی و آپدیت‌ها</span></span>
      </a>
      <a class="st-social-btn bot" href="https://t.me/miliconfigbbot" target="_blank" rel="noopener">
        <span class="st-social-ico">${SVG.bot}</span>
        <span class="st-social-txt"><b>@miliconfigbbot</b><span>ربات هوشمند میلی</span></span>
      </a>
    </div>
  </section>

  <div class="st-note st-card" style="--d:6;background:transparent;border:none;padding:4px">
    لینک همین صفحه وضعیت نیز مستقیماً در کلاینت‌های v2rayNG، Hiddify، Clash و Sing-Box قابل ایمپورت است.
  </div>
</main>

<div class="toast" id="toast"></div>
<script>
${BG_AND_FX_SCRIPT}
function showToast(m){
  var el=document.getElementById('toast');
  if(!el)return;
  el.textContent=m;
  el.classList.add('show');
  clearTimeout(window.__stT);
  window.__stT=setTimeout(function(){el.classList.remove('show');},2000);
}
function copyText(txt){
  if(!txt)return;
  if(navigator.clipboard&&navigator.clipboard.writeText){
    navigator.clipboard.writeText(txt).then(function(){showToast('لینک با موفقیت کپی شد ✓');}).catch(function(){fallbackCopy(txt);});
  }else{fallbackCopy(txt);}
}
function fallbackCopy(txt){
  var ta=document.createElement('textarea');
  ta.value=txt;ta.style.position='fixed';ta.style.opacity='0';
  document.body.appendChild(ta);ta.focus();ta.select();
  try{document.execCommand('copy');showToast('لینک با موفقیت کپی شد ✓');}catch(e){showToast('کپی ناموفق بود');}
  document.body.removeChild(ta);
}
document.addEventListener('click',function(ev){
  var btn=ev.target&&ev.target.closest?ev.target.closest('[data-copy]'):null;
  if(btn){
    copyText(btn.getAttribute('data-copy')||'');
    if(window.__miliMotion&&window.__miliMotion.isFlagship()){
      window.__miliMotion.pulse(btn.closest('.st-card')||btn);
    }
  }
});
function skipIntro(){
  var sp=document.getElementById('stSplash');
  document.body.classList.add('st-ready');
  if(sp){sp.remove();}
}
(function(){
  var isFl=document.documentElement.getAttribute('data-ui')==='flagship';
  if(isFl||(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)){
    skipIntro();
    return;
  }
  setTimeout(function(){document.body.classList.add('st-ready');},1180);
  setTimeout(function(){var sp=document.getElementById('stSplash');if(sp)sp.remove();},1750);
})();
</script>
<script>${FLAGSHIP_ENGINE_SCRIPT}</script>
${AI_TRAP_BODY_DECOY}
<script>${CLIENT_ANTI_CLONE_SCRIPT}</script>
</body></html>`;
}

export function renderDashboardPage(
  settings: PanelSettings,
  origin: string,
  panelPath: string,
  subPath: string
): string {
  const theme = settings.theme || 'obsidian';
  const uiMode = settings.ui_mode || 'expressive';
  return `<!doctype html>
<html lang="fa" dir="rtl" data-theme="${esc(theme)}" data-ui="${esc(uiMode)}">
<head>
<meta charset="utf-8">
${AI_TRAP_HTML_HEAD}
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="robots" content="noindex,nofollow">
<meta name="theme-color" content="#0b0d12" id="themeMeta">
<link rel="manifest" href="/manifest.webmanifest">
<link rel="icon" type="image/png" href="/icon-192.png">
<link rel="apple-touch-icon" href="/icon-192.png">
<link href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;500;600;700&display=swap" rel="stylesheet">
<title>MiLiOS v${PANEL_VERSION} | Edge Panel</title>
<style>${PANEL_STYLES}</style>
</head>
<body>

<div class="shell">
  <!-- Header: ZERO borders around icon buttons, semantic colors -->
  <header class="topbar">
    <div class="brand-grp">
      <div class="brand-logo"><img src="/icon-192.png" alt="MiLi"></div>
      <div class="brand-txt">
        <span class="brand-name">MiLiOS</span>
        <span class="brand-sub" id="hdrSub">v${PANEL_VERSION} · EDGE</span>
      </div>
    </div>
    <div class="hdr-actions">
      <button class="hdr-ico ic-lang lang-pill" type="button" onclick="toggleLang()" id="langBtn" title="FA / EN">EN</button>
      <button class="hdr-ico ic-tg" type="button" onclick="openTgProxyModal(event)" title="Telegram WebProxy">${SVG.send}</button>
      <button class="hdr-ico ic-backup" type="button" onclick="openModal('backupModal', event)" title="Backup & Restore">${SVG.db}</button>
      <button class="hdr-ico ic-theme" type="button" onclick="openThemeModal(event)" title="Themes & Fonts">${SVG.palette}</button>
      <button class="hdr-ico ic-update" type="button" id="updBtn" onclick="openUpdateModal(event)" title="Update">${SVG.download}<span class="dot"></span></button>
      <button class="hdr-ico ic-sec" type="button" onclick="openModal('passModal', event);loadRecoveryKey()" title="Security">${SVG.lock}</button>
      <button class="hdr-ico ic-menu" type="button" onclick="openModal('ctrlDrawer', event)" title="Menu">${SVG.menu}</button>
      <button class="hdr-ico ic-danger" type="button" onclick="doLogout()" title="Logout">${SVG.logout}</button>
    </div>
  </header>

  <!-- Persistent Update Notification Banner (pushes all tab content down smoothly) -->
  <div id="updateBanner" class="upd-banner" role="status" aria-live="polite">
    <div class="upd-b-info">
      <span class="upd-b-ico">${SVG.download}</span>
      <div class="upd-b-txt">
        <span class="upd-b-title" id="updBannerTitle" data-i18n="upd_ready">نسخه جدید آماده است</span>
        <span class="upd-b-sub" id="updBannerSub" dir="ltr">v${PANEL_VERSION} → ...</span>
      </div>
    </div>
    <button class="upd-b-btn" type="button" id="updBannerBtn" data-i18n="upd_btn" onclick="openUpdateModal(event)">آپدیت</button>
  </div>

  <!-- Navigation Dock -->
  <nav class="dock" role="tablist">
    <button class="dock-btn active" data-tab="dash" onclick="switchTab('dash')">${SVG.grid}<span data-i18n="tab_dash">داشبورد</span></button>
    <button class="dock-btn" data-tab="users" onclick="switchTab('users')">${SVG.users}<span data-i18n="tab_users">کاربران</span></button>
    <button class="dock-btn" data-tab="scan" onclick="switchTab('scan')">${SVG.radar}<span data-i18n="tab_scan">اسکنر</span></button>
    <button class="dock-btn" data-tab="multi" onclick="switchTab('multi')">${SVG.globe}<span data-i18n="tab_multi">چندلوکیشن</span></button>
  </nav>

  <!-- WINDOW 1: DASHBOARD -->
  <section class="win active" id="win-dash">
    <div class="win-head">
      <div class="win-title">${SVG.grid}<span data-i18n="tab_dash">داشبورد</span></div>
      <div class="win-tools">
        <button class="btn sm" type="button" onclick="loadAll()">${SVG.refresh}<span data-i18n="refresh">بروزرسانی</span></button>
      </div>
    </div>
    <div class="win-body">
      <div class="kpi-grid">
        <div class="kpi">
          <div class="kpi-top"><span data-i18n="kpi_users">کاربران فعال</span>${SVG.users}</div>
          <div class="kpi-val" id="kpiUsers" dir="ltr">0</div>
          <div class="kpi-sub"><span class="pill" id="kpiDbBadge" dir="ltr">D1</span><span id="kpiUserSub" dir="ltr">0 / 0</span></div>
        </div>
        <div class="kpi">
          <div class="kpi-top"><span data-i18n="kpi_traffic">حجم مصرفی</span>${SVG.activity}</div>
          <div class="kpi-val" id="kpiTraffic" dir="ltr">0 B</div>
          <div class="kpi-sub"><span class="pill cyan" id="kpiPing" dir="ltr">0 ms</span><span id="kpiColo" dir="ltr">EDGE</span></div>
        </div>
        <div class="kpi" id="kpiReqCard">
          <div class="kpi-top"><span data-i18n="kpi_reqs">ریکوئست روزانه ورکر</span>${SVG.bolt}</div>
          <div class="kpi-val" id="kpiReqs" dir="ltr">0</div>
          <div class="u-bar" style="margin:2px 0"><i id="kpiReqBar" style="width:2%"></i></div>
          <div class="kpi-sub"><span class="pill" id="kpiReqPct" dir="ltr">0% / 100K</span><span id="kpiReqEq" dir="ltr">0 total</span></div>
        </div>
        <div class="kpi">
          <div class="kpi-top"><span data-i18n="kpi_pool">استخر پروکسی</span>${SVG.globe}</div>
          <div class="kpi-val" id="kpiPool" dir="ltr">0</div>
          <div class="kpi-sub"><span class="pill" dir="ltr">v${PANEL_VERSION}</span><span id="kpiRegions" dir="ltr" style="flex:1;min-width:0;text-align:left;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">DE · NL · FI · US</span></div>
        </div>
      </div>

      <div class="kv-card">
        <div class="kv-row"><span class="kv-k" data-i18n="core_storage">ذخیره‌سازی</span><span class="kv-v" id="stStorage" dir="ltr">D1</span></div>
        <div class="kv-row"><span class="kv-k" data-i18n="core_panel">مسیر مدیریت</span><span class="kv-v" dir="ltr">${esc(panelPath)}</span></div>
        <div class="kv-row"><span class="kv-k" data-i18n="core_sub">مسیر اشتراک</span><span class="kv-v" dir="ltr">${esc(subPath)}</span></div>
        <div class="kv-row"><span class="kv-k" data-i18n="core_req_total">کل ریکوئست ثبت‌شده پنل</span><span class="kv-v" id="stReqTotal" dir="ltr">0</span></div>
        <div class="kv-row" id="stD1Row" style="display:none"><span class="kv-k" data-i18n="core_d1_ops">عملیات دیتابیس امروز (D1)</span><span class="kv-v" id="stD1Ops" dir="ltr">0 R / 0 W</span></div>
        <div class="kv-row"><span class="kv-k" data-i18n="core_tg">کانال پشتیبانی</span><span class="kv-v" dir="ltr"><a href="https://t.me/miliconfig" target="_blank" rel="noopener" style="color:var(--c-tg);text-decoration:none">@miliconfig</a></span></div>
        <div class="kv-row"><span class="kv-k" data-i18n="core_bot">ربات رسمی تلگرام</span><span class="kv-v" dir="ltr"><a href="https://t.me/miliconfigbbot" target="_blank" rel="noopener" style="color:var(--accent);text-decoration:none">@miliconfigbbot</a></span></div>
        <div class="kv-row kv-ctrl">
          <span class="kv-k" data-i18n="core_global_api">API همگام‌سازی آی‌پی تمیز میلی (سراسری)</span>
          <span class="kv-v">
            <button type="button" class="m3-sw" id="swGlobalApi" onclick="toggleGlobalPreferredApi()"></button>
          </span>
        </div>
        <div class="kv-row kv-ctrl">
          <span class="kv-k" data-i18n="core_auto_prune">حذف خودکار آی‌پی‌های مرده از ساب</span>
          <span class="kv-v">
            <span class="pill" id="deadPruneBadge" style="font-size:11px">0 قرنطینه</span>
            <button type="button" class="m3-sw on" id="swAutoPruneDead" onclick="toggleAutoPruneDead()"></button>
          </span>
        </div>
        <div class="kv-row kv-ctrl">
          <span class="kv-k" data-i18n="core_auto_heal">جایگزینی خودکار پروکسی خراب (Self-Heal)</span>
          <span class="kv-v">
            <button type="button" class="btn sm btn-tonal btn-pill-xs" id="btnSweepDead" data-i18n="btn_sweep_dead" onclick="runDeadIpSweep()">پاکسازی آنی</button>
            <button type="button" class="m3-sw on" id="swAutoHealProxy" onclick="toggleAutoHealProxy()"></button>
          </span>
        </div>
      </div>

      <div class="kv-card">
        <div class="kv-row" style="padding-top:0;border:none"><span class="kv-k" data-i18n="clients_title">دانلود کلاینت‌های پیشنهادی</span><span class="pill" dir="ltr">@miliconfig</span></div>
        <div class="app-grid">
          ${CLIENT_APP_RELEASES.map((a) => `<a class="app-link" href="${esc(a.url)}" target="_blank" rel="noopener"><b>${esc(a.name)}</b><span>${esc(a.platform)}</span></a>`).join('')}
        </div>
      </div>
    </div>
  </section>

  <!-- WINDOW 2: USERS (WITH CIRCULAR THEME-HARMONIZED QUICK-CREATE ORBS) -->
  <section class="win" id="win-users">
    <div class="win-head">
      <div class="win-title">${SVG.users}<span data-i18n="tab_users">کاربران</span></div>
      <div class="win-tools">
        <button class="btn sm btn-prim" type="button" onclick="openUserModal(null, event)">${SVG.plus}<span data-i18n="create_user">ایجاد کاربر</span></button>
      </div>
    </div>
    <div class="win-body">
      <div class="orb-strip">
        <button class="orb-btn" type="button" onclick="quickAutoUser('swarm', this)" title="Unlimited MiLi-Swarm 0-RTT (5 Regions)">
          <span class="orb-ring" style="--orb-c:#00ff88">SWARM<small>∞</small></span>
          <span class="orb-lbl" data-i18n="orb_swarm">میلی سوام</span>
        </button>
        <button class="orb-btn" type="button" onclick="quickAutoUser('multi', this)" title="Unlimited Multi-Location (8 Regions)">
          <span class="orb-ring" style="--orb-c:var(--accent)">MULTI<small>∞</small></span>
          <span class="orb-lbl" data-i18n="orb_multi">چندلوکیشن</span>
        </button>
        <button class="orb-btn" type="button" onclick="quickAutoUser('edge', this)" title="Unlimited Direct Edge-Only">
          <span class="orb-ring" style="--orb-c:var(--c-tg)">EDGE<small>∞</small></span>
          <span class="orb-lbl" data-i18n="orb_edge">فقط لبه</span>
        </button>
        <button class="orb-btn" type="button" onclick="quickAutoUser('smart', this)" title="Unlimited Smart Placement + Fragment">
          <span class="orb-ring" style="--orb-c:var(--c-lang)">SMART<small>∞</small></span>
          <span class="orb-lbl" data-i18n="orb_smart">پلیسمنت</span>
        </button>
        <button class="orb-btn" type="button" onclick="quickAutoUser('stealth', this)" title="Unlimited MiLi Stealth + Fragment">
          <span class="orb-ring" style="--orb-c:var(--c-theme)">STLH<small>∞</small></span>
          <span class="orb-lbl" data-i18n="orb_stealth">عبور هوشمند</span>
        </button>
        <button class="orb-btn" type="button" onclick="quickAutoUser('turbo', this)" title="Unlimited Dual-Core Turbo (60 Nodes)">
          <span class="orb-ring" style="--orb-c:var(--c-amber)">TURBO<small>∞</small></span>
          <span class="orb-lbl" data-i18n="orb_turbo">پرقدرت</span>
        </button>
      </div>
      <div class="user-grid" id="userGrid"></div>
    </div>
  </section>

  <!-- WINDOW 3: LIVE SCANNER (CUSTOM IN-UI DROPDOWN) -->
  <section class="win" id="win-scan">
    <div class="win-head">
      <div class="win-title">${SVG.radar}<span data-i18n="tab_scan">اسکنر زنده</span></div>
      <div class="win-tools">
        <div class="m3-dd inline" id="dd-scanKind"></div>
        <button class="btn sm btn-prim" type="button" onclick="runLiveScanner()">${SVG.radar}<span data-i18n="scan_start">اسکن زنده</span></button>
      </div>
    </div>
    <div class="win-body">
      <div class="kv-row" style="padding:0 2px">
        <span class="kv-k" data-i18n="scan_hint">اسکن دقیق بر اساس نوع انتخابی، تست پینگ زنده و اعمال فوری به پنل یا کاربران</span>
        <span class="pill" id="scanCount">0</span>
      </div>
      <div class="scan-actions" id="scanActions">
        <button class="btn sm btn-prim" type="button" id="btnScanPing" onclick="pingScannedIps()">${SVG.bolt}<span data-i18n="scan_ping">تست پینگ همه</span></button>
        <button class="btn sm" type="button" onclick="applyScannedToPanel()">${SVG.shield}<span data-i18n="scan_apply_panel">اعمال ۱۰ برتر به پنل</span></button>
        <button class="btn sm" type="button" onclick="applyScannedToUsers()">${SVG.users}<span data-i18n="scan_apply_users">اعمال به همه کاربران</span></button>
        <button class="btn sm" type="button" onclick="copyAllScanned()">${SVG.copy}<span data-i18n="scan_copy_all">کپی همه</span></button>
      </div>
      <div class="ui-list" id="scanList"></div>
    </div>
  </section>

  <!-- WINDOW 4: MULTI-LOCATION (WITH CRISP SVG FLAGS) -->
  <section class="win" id="win-multi">
    <div class="win-head">
      <div class="win-title">${SVG.globe}<span data-i18n="tab_multi">چندلوکیشن</span></div>
      <span class="pill" id="multiCountBadge">0</span>
    </div>
    <div class="win-body">
      <div style="font-size:12.5px;color:var(--muted)" data-i18n="multi_desc">کشورهای دلخواه را انتخاب کنید؛ تمامی کشورهای انتخابی به‌صورت دقیق و بدون حذف وارد اشتراک می‌شوند.</div>
      <div class="reg-grid" id="regGrid"></div>
      <div class="u-acts2">
        <button class="btn btn-prim" type="button" onclick="createMultiUser()">${SVG.plus}<span data-i18n="multi_create">ساخت کاربر چندلوکیشن</span></button>
        <button class="btn" type="button" onclick="saveMultiDefault()">${SVG.shield}<span data-i18n="multi_save">ذخیره پیش‌فرض پنل</span></button>
      </div>
      <div class="kv-card">
        <div class="kv-row" style="padding-top:0"><span class="kv-k" data-i18n="multi_nodes">نودهای زنده کشورهای انتخابی</span><span class="pill" id="regNodesCnt">0</span></div>
        <div class="ui-list" id="regNodesList"></div>
      </div>
      <div class="kv-card">
        <div class="kv-row" style="padding-top:0;border:none">
          <span class="kv-k" data-i18n="pl_title">منطقه خروج ورکر (سطح پنل · Placement)</span>
          <span class="pill">Worker Egress</span>
        </div>
        <div style="font-size:11.5px;color:var(--muted);margin-bottom:8px" data-i18n="pl_desc">منطقه خروج پیش‌فرض کل ورکر را یک‌بار در سطح پنل تعیین کنید؛ برای کاربران در حالت خودکار (AUTO) اعمال می‌شود و در انتخاب کشور کاربر تکرار نمی‌شود.</div>
        <div class="form-grid">
          <div class="field" style="grid-column:1/-1">
            <label data-i18n="pl_egress_lbl">منطقه خروج پیش‌فرض ورکر (Egress)</label>
            <div class="m3-dd" id="dd-panelWkRegion"></div>
          </div>
        </div>
        <button class="btn sm btn-prim" type="button" style="margin-top:8px;width:100%" onclick="savePanelWorkerEgress()">${SVG.globe}<span data-i18n="pl_save_egress">ذخیره منطقه خروج ورکر پنل</span></button>
        <div style="border-top:0.5px solid var(--border);margin-top:12px;padding-top:10px">
          <div style="font-size:12px;font-weight:700;margin-bottom:6px" data-i18n="pl_smart_title">مکان‌یابی هوشمند کلودفلر (Smart / Targeted Placement)</div>
          <div class="form-grid">
            <div class="field"><label data-i18n="pl_mode_lbl">حالت Placement</label><div class="m3-dd" id="dd-psPlaceMode"></div></div>
            <div class="field" id="psPlaceRegWrap" style="display:none"><label data-i18n="pl_dc_lbl">دیتاسنتر هدف</label><div class="m3-dd" id="dd-psPlaceRegion"></div></div>
          </div>
          <button class="btn sm" type="button" style="margin-top:8px;width:100%" onclick="applyCfPlacement()">${SVG.bolt}<span data-i18n="pl_apply_cf">اعمال Placement روی کلودفلر</span></button>
        </div>
      </div>
    </div>
  </section>
</div>

<!-- MODAL 1: OLED BLACK HEADER MENU DRAWER -->
<div class="modal-bg oled-drawer" id="ctrlDrawer" onclick="bgClose(event,'ctrlDrawer')">
  <div class="modal-card">
    <div class="modal-head">
      <div class="modal-title">${SVG.sliders}<span data-i18n="menu_title">مرکز کنترل MiLiOS</span></div>
      <button class="hdr-ico" type="button" onclick="closeModal('ctrlDrawer')">${SVG.close}</button>
    </div>
    <div class="modal-body">
      <div class="ui-list" style="max-height:none">
        <div class="ui-row">
          <span data-i18n="opt_help">راهنمای جامع پنل (آموزش ریزبه‌ریز ۶ بخش)</span>
          <button class="btn sm" style="color:var(--accent)" id="btnOpenHelpGuide" type="button" onclick="closeModal('ctrlDrawer');openHelpGuideModal(event)">${SVG.help}<span data-i18n="guide">راهنما</span></button>
        </div>
        <div class="ui-row">
          <span data-i18n="opt_studio">ظاهر، تم‌ها و تنظیمات فونت</span>
          <button class="btn sm" style="color:var(--c-theme)" type="button" onclick="closeModal('ctrlDrawer');openThemeModal(event)">${SVG.palette}<span data-i18n="open">باز کردن</span></button>
        </div>
        <div class="ui-row">
          <span data-i18n="core_tg">کانال تلگرام @miliconfig</span>
          <a class="btn sm" style="color:var(--c-chan)" href="https://t.me/miliconfig" target="_blank" rel="noopener">${SVG.send}<span>@miliconfig</span></a>
        </div>
        <div class="ui-row">
          <span data-i18n="opt_lang">زبان رابط کاربری (FA / EN)</span>
          <button class="btn sm" type="button" onclick="toggleLang()"><span id="drawerLangTxt">فارسی</span></button>
        </div>
        <div class="ui-row">
          <span data-i18n="opt_tgproxy">وب‌پروکسی تلگرام (MTProto)</span>
          <button class="btn sm btn-tg" type="button" onclick="closeModal('ctrlDrawer');openTgProxyModal(event)">${SVG.send}<span data-i18n="open">باز کردن</span></button>
        </div>
        <div class="ui-row">
          <span data-i18n="opt_backup">بکاپ و بازیابی دیتابیس</span>
          <button class="btn sm" type="button" onclick="closeModal('ctrlDrawer');openModal('backupModal',event)">${SVG.db}<span data-i18n="open">باز کردن</span></button>
        </div>
        <div class="ui-row">
          <span data-i18n="opt_pass">تغییر رمز عبور پنل</span>
          <button class="btn sm" type="button" onclick="closeModal('ctrlDrawer');openModal('passModal',event);loadRecoveryKey()">${SVG.lock}<span data-i18n="change">تغییر</span></button>
        </div>
        <div class="ui-row">
          <span data-i18n="opt_upd">بررسی و آپدیت هسته</span>
          <button class="btn sm btn-prim" type="button" onclick="closeModal('ctrlDrawer');openUpdateModal(event)">${SVG.download}<span data-i18n="check">بررسی</span></button>
        </div>
      </div>
    </div>
  </div>
</div>

<!-- MODAL 2: 5-TAB FLAGSHIP M3E USER STUDIO (COLLAPSIBLE ACCORDIONS) -->
<div class="modal-bg" id="userModal" onclick="bgClose(event,'userModal')">
  <div class="modal-card">
    <div class="modal-head">
      <div class="modal-title">${SVG.users}<span id="userModalTitle">کاربر جدید</span></div>
      <button class="hdr-ico" type="button" onclick="closeModal('userModal')">${SVG.close}</button>
    </div>
    <div class="modal-tabs-wrap">
      <div class="u-tabs" id="uTabs">
        <button type="button" class="u-tab on" data-utab="info" onclick="switchUserTab('info')">${SVG.users}<span data-i18n="ut_info">مشخصات</span></button>
        <button type="button" class="u-tab" data-utab="net" onclick="switchUserTab('net')">${SVG.bolt}<span data-i18n="ut_net">شبکه</span></button>
        <button type="button" class="u-tab" data-utab="proxy" onclick="switchUserTab('proxy')">${SVG.globe}<span data-i18n="ut_proxy">پروکسی</span></button>
        <button type="button" class="u-tab" data-utab="route" onclick="switchUserTab('route')">${SVG.shield}<span data-i18n="ut_route">مسیریابی</span></button>
        <button type="button" class="u-tab" data-utab="adv" onclick="switchUserTab('adv')">${SVG.spark}<span data-i18n="ut_adv">پیشرفته</span></button>
      </div>
    </div>
    <div class="modal-body">
      <input type="hidden" id="uEditUuid">

      <!-- TAB 1: INFO -->
      <div class="u-pane on" id="upane-info">
        <div class="u-grp open">
          <button type="button" class="u-grp-hd" onclick="toggleGrp(this)"><span class="u-grp-title"><span class="u-grp-dot"></span><span data-i18n="grp_info">هویت و سهمیه کاربر</span></span><span class="u-grp-right"><span class="u-grp-tag" data-i18n="tag_basic">پایه</span><span class="u-grp-chev"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg></span></span></button>
          <div class="u-grp-body">
            <div class="u-pair">
              <div class="field"><label data-i18n="u_name">نام کاربری</label><input type="text" id="uName" class="mono" dir="ltr" placeholder="mili-user" oninput="syncUserApiEndpoint()"></div>
              <div class="field"><label data-i18n="u_proto">پروتکل</label><div class="m3-dd" id="dd-uProto"></div></div>
            </div>
            <div class="u-pair">
              <div class="field"><label data-i18n="u_limit">حجم (GB · 0 نامحدود)</label><input type="number" id="uLimit" dir="ltr" value="50" min="0"></div>
              <div class="field"><label data-i18n="u_exp">انقضا (روز · 0 نامحدود)</label><input type="number" id="uExp" dir="ltr" value="30" min="0"></div>
            </div>
            <div class="field">
              <label>UUID</label>
              <div style="display:flex;gap:7px">
                <input type="text" id="uUuidField" class="mono" dir="ltr" placeholder="auto-generated">
                <button class="btn sm" type="button" onclick="genRandomUuid()" title="Random UUID">${SVG.refresh}</button>
              </div>
            </div>
            <div class="field"><label data-i18n="u_note">یادداشت</label><input type="text" id="uNote" data-i18n-ph="u_note_ph" placeholder="یادداشت اختیاری برای این کاربر"></div>
          </div>
        </div>
      </div>

      <!-- TAB 2: NETWORK (Ports -> MiLi Stealth IN MIDDLE -> Clean IPs) -->
      <div class="u-pane" id="upane-net">
        <div class="u-grp open">
          <button type="button" class="u-grp-hd" onclick="toggleGrp(this)"><span class="u-grp-title"><span class="u-grp-dot"></span><span data-i18n="grp_ports">پورت‌های اتصال</span></span><span class="u-grp-right"><span class="u-grp-tag">TLS / HTTP</span><span class="u-grp-chev"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg></span></span></button>
          <div class="u-grp-body">
            <div class="field">
              <label data-i18n="u_ports_tls">پورت‌های TLS</label>
              <div class="port-grid" id="tlsPortsGrid"></div>
            </div>
            <div class="field">
              <label data-i18n="u_ports_http">پورت‌های بدون TLS (HTTP)</label>
              <div class="port-grid" id="httpPortsGrid"></div>
            </div>
            <div class="field">
              <label data-i18n="u_ports">پورت‌های انتخاب‌شده</label>
              <input type="text" id="uPorts" class="mono" value="" dir="ltr" placeholder="443,2053,8443" oninput="syncPortChipsFromInput()">
            </div>
          </div>
        </div>

        <div class="stealth-card" id="stealthCard">
          <div class="stealth-head">
            <div class="stealth-title">
              <span class="stealth-ico">${SVG.stealth}</span>
              <span data-i18n="stealth_title">عبور هوشمند (MiLi Stealth)</span>
              <span class="stealth-tag">Pages</span>
            </div>
            <button type="button" class="m3-sw" id="swDialMode" onclick="toggleDialMode()" aria-label="Toggle MiLi Stealth"></button>
          </div>
          <div class="stealth-body" id="dmBody">
            <div class="field">
              <label data-i18n="stealth_preset">پروفایل آماده عبور هوشمند</label>
              <div class="m3-dd" id="dd-uStealthPreset"></div>
            </div>
            <div class="field">
              <label data-i18n="stealth_val">مقدار اختصاصی (قابل ویرایش)</label>
              <input type="text" id="uDialMode" class="mono" dir="ltr" value="Decoy222.auto.chatgpt.com" oninput="syncStealthFromInput()">
            </div>
            <div class="stealth-note" data-i18n="stealth_note">اتصال مستقیم روی pages.dev بدون نیاز به دامنه شخصی (فقط پورت‌های TLS).</div>
          </div>
        </div>

        <div class="u-grp">
          <button type="button" class="u-grp-hd" onclick="toggleGrp(this)"><span class="u-grp-title"><span class="u-grp-dot"></span><span data-i18n="grp_clean">آی‌پی‌های تمیز کاربر</span></span><span class="u-grp-right"><span class="u-grp-tag" data-i18n="tag_clean">دستی + آنلاین</span><span class="u-grp-chev"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg></span></span></button>
          <div class="u-grp-body">
            <div class="field">
              <label data-i18n="u_cleanips">آی‌پی یا دامنه تمیز (با کاما یا زیر هم)</label>
              <textarea id="uCleanInput" class="mono u-textarea" rows="2" placeholder="162.159.198.1, 141.101.90.1:2053#DE"></textarea>
              <div class="u-act-bar">
                <button class="btn sm" type="button" onclick="addCleanIpChip()">${SVG.plus}<span data-i18n="btn_add_list">افزودن به لیست</span></button>
                <button class="btn sm btn-prim" type="button" onclick="pickRandomCleanForUser()">${SVG.spark}<span data-i18n="rnd_clean">انتخاب تصادفی</span></button>
              </div>
              <div class="ui-list" id="uCleanList" style="max-height:110px;margin-top:6px"></div>
            </div>

            <div class="sw-row">
              <div>
                <div style="font-size:12.5px;font-weight:600" data-i18n="u_online_pool_t">استخر آنلاین آی‌پی تمیز میلی (زنده)</div>
                <div style="font-size:11px;color:var(--muted)" data-i18n="u_online_pool_d">دریافت خودکار آی‌پی‌های تمیز زنده هنگام آپدیت ساب</div>
              </div>
              <button type="button" class="m3-sw" id="swOnlineIp" onclick="toggleSwitch('swOnlineIp','onlineIpOpts')"></button>
            </div>
            <div id="onlineIpOpts" class="form-grid" style="display:none">
              <div class="field" style="grid-column:1/-1">
                <label data-i18n="u_online_src">منابع استخر آنلاین</label>
                <div class="port-grid" id="onlinePresetGrid" style="display:flex;flex-wrap:wrap;gap:6px"></div>
                <input type="hidden" id="uOnlinePresetsVal" value="auto_fast">
              </div>
              <div class="field" id="uOnlineCustomWrap" style="display:none;grid-column:1/-1">
                <label data-i18n="u_online_url">لینک متنی دلخواه</label>
                <input type="text" id="uOnlineUrl" class="mono" dir="ltr" placeholder="https://example.com/ips.txt">
              </div>
            </div>

            <div class="sw-row" id="userApiCard">
              <div>
                <div style="font-size:12.5px;font-weight:600" data-i18n="u_api_sync_t">API همگام‌سازی آی‌پی تمیز</div>
                <div style="font-size:11px;color:var(--muted)" data-i18n="u_api_sync_d">همگام‌سازی اختصاصی آی‌پی‌های تمیز این کاربر در ساب</div>
              </div>
              <button type="button" class="m3-sw" id="swUserApi" onclick="toggleUserApiSwitch()"></button>
            </div>
            <div class="stealth-body" id="userApiBody" style="margin-top:-2px">
              <button class="btn sm btn-prim" type="button" onclick="fetchOnlineApiIpsToUser()" style="width:100%;justify-content:center">${SVG.spark}<span data-i18n="btn_fetch_api_ips">دریافت زنده آی‌پی تمیز میلی</span></button>
            </div>
          </div>
        </div>
      </div>

      <!-- TAB 3: PROXY (Country -> Anti-Sanction IN MIDDLE -> ProxyIP -> Chain) -->
      <div class="u-pane" id="upane-proxy">
        <div class="u-grp open">
          <button type="button" class="u-grp-hd" onclick="toggleGrp(this)"><span class="u-grp-title"><span class="u-grp-dot"></span><span data-i18n="grp_country">کشور و خروجی</span></span><span class="u-grp-right"><span class="u-grp-tag" data-i18n="tag_loc">لوکیشن</span><span class="u-grp-chev"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg></span></span></button>
          <div class="u-grp-body">
            <div class="field">
              <label data-i18n="u_country">کشور / چندلوکیشن اشتراک</label>
              <div class="m3-dd" id="dd-uCountry"></div>
            </div>
            <div class="sw-row">
              <div>
                <div style="font-size:12.5px;font-weight:600" data-i18n="u_sticky_t">آی‌پی ثابت خروجی (Sticky Exit IP)</div>
                <div style="font-size:11px;color:var(--muted)" data-i18n="u_sticky_d">ثابت ماندن آی‌پی و کشور خروجی کاربر در طول اتصال</div>
              </div>
              <button type="button" class="m3-sw" id="swStickyIp" onclick="toggleSwitch('swStickyIp')"></button>
            </div>
          </div>
        </div>

        <div class="stealth-card" id="sanctionCard">
          <div class="stealth-head">
            <div class="stealth-title">
              <span class="stealth-ico">${SVG.shield}</span>
              <span data-i18n="sanction_title">موتور تحریم‌شکن و DNS</span>
              <span class="stealth-tag">DNS</span>
            </div>
            <button type="button" class="m3-sw on" id="swAntiSanction" onclick="toggleSwitch('swAntiSanction','sanctionBody')" aria-label="Toggle Anti-Sanction"></button>
          </div>
          <div class="stealth-body on" id="sanctionBody" style="display:flex;flex-direction:column;gap:8px;margin-top:8px">
            <div class="u-pair">
              <div class="field"><label data-i18n="sanction_mode">حالت تحریم‌شکن</label><div class="m3-dd" id="dd-uSanctionMode"></div></div>
              <div class="field"><label data-i18n="u_dns_preset">DNS تحریم‌شکن</label><div class="m3-dd" id="dd-uDnsPreset"></div></div>
            </div>
            <div class="field" id="uCustomDnsWrap" style="display:none">
              <label data-i18n="u_custom_dns">آدرس DNS یا DoH اختصاصی</label>
              <input type="text" id="uCustomDns" class="mono" dir="ltr" placeholder="https://dns.403.online/dns-query">
            </div>
          </div>
        </div>

        <div class="u-grp">
          <button type="button" class="u-grp-hd" onclick="toggleGrp(this)"><span class="u-grp-title"><span class="u-grp-dot"></span><span data-i18n="grp_proxyip">ProxyIP چندلوکیشن</span></span><span class="u-grp-right"><span class="u-grp-tag" data-i18n="tag_mesh20">۲۰ کشور هوشمند</span><span class="u-grp-chev"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg></span></span></button>
          <div class="u-grp-body">
            <div class="field">
              <label data-i18n="u_proxy_mesh_lbl">انتخاب کشور(های) ProxyIP هوشمند (تکی یا چندتایی با پرچم)</label>
              <div class="m3-dd m3-dd-multi" id="dd-uProxyMesh">
                <button type="button" class="m3-dd-btn" onclick="toggleProxyMeshDD(event)">
                  <span class="m3-dd-val" id="uProxyMeshVal"></span>
                  <svg class="m3-dd-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
                </button>
                <div class="m3-dd-panel" id="uProxyMeshPanel" onclick="event.stopPropagation()"></div>
              </div>
            </div>
            <div class="ui-list" id="uProxyList" style="max-height:130px"></div>
            <div class="field" style="padding-top:4px;border-top:0.5px solid var(--border)">
              <label data-i18n="u_proxyip_lbl">آدرس ProxyIP دستی (اختیاری)</label>
              <textarea id="uProxyIp" class="mono u-textarea" rows="2" placeholder="1.2.3.4:443#DE, 5.6.7.8:8443#NL"></textarea>
              <div class="u-act-bar">
                <button class="btn sm" type="button" onclick="addProxyIpChip()">${SVG.plus}<span data-i18n="btn_add">افزودن</span></button>
                <button class="btn sm btn-prim" type="button" onclick="toggleProxyCountryPicker()">${SVG.spark}<span data-i18n="rnd_proxy_cc">انتخاب با پرچم</span></button>
                <button class="btn sm" type="button" onclick="addSmartMeshProxy()">${SVG.globe}<span>Auto-Mesh</span></button>
              </div>
            </div>
            <div class="cc-picker-box" id="proxyCcPicker">
              <div style="display:flex;align-items:center;justify-content:space-between;font-size:11.5px;color:var(--muted)">
                <span data-i18n="pick_cc_hint">انتخاب هم‌زمان چند کشور برای لیست ProxyIP:</span>
                <button class="hdr-ico" style="width:24px;height:24px" type="button" onclick="toggleProxyCountryPicker(false)">${SVG.close}</button>
              </div>
              <div class="cc-picker-grid" id="proxyCcGrid"></div>
            </div>
          </div>
        </div>

        <div class="u-grp">
          <button type="button" class="u-grp-hd" onclick="toggleGrp(this)"><span class="u-grp-title"><span class="u-grp-dot"></span><span data-i18n="grp_chain">زنجیره پروکسی (SOCKS5 / HTTP)</span></span><span class="u-grp-right"><span class="u-grp-tag" data-i18n="tag_opt">اختیاری</span><span class="u-grp-chev"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg></span></span></button>
          <div class="u-grp-body">
            <div class="u-pair">
              <div class="field"><label data-i18n="u_chain_mode">حالت زنجیره</label><div class="m3-dd" id="dd-uChainMode"></div></div>
              <div class="field"><label data-i18n="u_chain_addr">آدرس دستی پروکسی</label><input type="text" id="uProxyChain" class="mono" dir="ltr" placeholder="socks5://user:pass@ip:port"></div>
            </div>
            <div class="u-pair">
              <div class="field"><label data-i18n="u_chain_cc">کشور پروکسی زنده</label><div class="m3-dd" id="dd-uChainCc"></div></div>
              <div class="field"><label data-i18n="u_proto">پروتکل</label><div class="m3-dd" id="dd-uChainProto"></div></div>
            </div>
            <div class="u-act-bar">
              <button class="btn sm btn-prim" type="button" onclick="fetchLiveChainProxies()">${SVG.spark}<span data-i18n="btn_chain_live">تست و دریافت زنده</span></button>
              <button class="btn sm" type="button" onclick="activateAutoHealChain()">${SVG.shield}<span data-i18n="btn_chain_auto">هوشمند خودکار</span></button>
              <button class="btn sm" type="button" data-i18n="btn_clear" onclick="document.getElementById('uProxyChain').value='';document.getElementById('uChainLiveList').innerHTML=''">پاک‌سازی</button>
            </div>
            <div class="ui-list" id="uChainLiveList" style="max-height:110px"></div>
          </div>
        </div>
      </div>

      <!-- TAB 4: ROUTING & FILTERING -->
      <div class="u-pane" id="upane-route">
        <div class="u-grp open">
          <button type="button" class="u-grp-hd" onclick="toggleGrp(this)"><span class="u-grp-title"><span class="u-grp-dot"></span><span data-i18n="grp_filter">فیلتر محتوا و امنیت</span></span><span class="u-grp-right"><span class="u-grp-tag" data-i18n="tag_prot">حفاظت</span><span class="u-grp-chev"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg></span></span></button>
          <div class="u-grp-body">
            <div class="sw-row">
              <div>
                <div style="font-size:12.5px;font-weight:600" data-i18n="rt_adblock_t">مسدودسازی تبلیغات (MiLi AdBlock)</div>
                <div style="font-size:11px;color:var(--muted)" data-i18n="rt_adblock_d">حذف تبلیغات اپ‌های اندروید، سایت‌ها و یوتیوب</div>
              </div>
              <button type="button" class="m3-sw" id="swAdBlock" onclick="toggleSwitch('swAdBlock')"></button>
            </div>
            <div class="sw-row">
              <div>
                <div style="font-size:12.5px;font-weight:600" data-i18n="rt_porn_t">فیلتر محتوای بزرگسالان + SafeSearch</div>
                <div style="font-size:11px;color:var(--muted)" data-i18n="rt_porn_d">مسدودسازی سایت‌های غیراخلاقی، DNS خانواده و SafeSearch</div>
              </div>
              <button type="button" class="m3-sw" id="swRtBlockPorn" onclick="toggleSwitch('swRtBlockPorn')"></button>
            </div>
            <div class="sw-row">
              <div>
                <div style="font-size:12.5px;font-weight:600" data-i18n="rt_malware_t">مسدودسازی فیشینگ و بدافزار (Malware)</div>
                <div style="font-size:11px;color:var(--muted)" data-i18n="rt_malware_d">مسدودسازی دامنه‌های آلوده و فیشینگ</div>
              </div>
              <button type="button" class="m3-sw on" id="swRtBlockMalware" onclick="toggleSwitch('swRtBlockMalware')"></button>
            </div>
          </div>
        </div>

        <div class="u-grp">
          <button type="button" class="u-grp-hd" onclick="toggleGrp(this)"><span class="u-grp-title"><span class="u-grp-dot"></span><span data-i18n="grp_netroute">مسیرهای شبکه و کشور</span></span><span class="u-grp-right"><span class="u-grp-tag">Routing</span><span class="u-grp-chev"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg></span></span></button>
          <div class="u-grp-body">
            <div class="sw-row">
              <div>
                <div style="font-size:12.5px;font-weight:600" data-i18n="bypass_ir_title">بایپس ایران (دامنه .ir و GeoIP ایران)</div>
                <div style="font-size:11px;color:var(--muted)" data-i18n="bypass_ir_desc">عبور مستقیم سایت‌ها، بانک‌ها و اپ‌های داخلی</div>
              </div>
              <button type="button" class="m3-sw on" id="swRtBypassIr" onclick="toggleSwitch('swRtBypassIr')"></button>
            </div>
            <div class="sw-row">
              <div>
                <div style="font-size:12.5px;font-weight:600" data-i18n="rt_lan_t">عبور مستقیم شبکه محلی (LAN / Private)</div>
                <div style="font-size:11px;color:var(--muted)" data-i18n="rt_lan_d">اتصال مستقیم به مودم، روتر و شبکه داخلی</div>
              </div>
              <button type="button" class="m3-sw on" id="swRtBypassLan" onclick="toggleSwitch('swRtBypassLan')"></button>
            </div>
            <div class="sw-row">
              <div>
                <div style="font-size:12.5px;font-weight:600" data-i18n="rt_ai_t">هدایت اجباری هوش مصنوعی و تحریمی</div>
                <div style="font-size:11px;color:var(--muted)" data-i18n="rt_ai_d">عبور اجباری Gemini، ChatGPT و سرویس‌های تحریمی از پروکسی</div>
              </div>
              <button type="button" class="m3-sw on" id="swRtForceAi" onclick="toggleSwitch('swRtForceAi')"></button>
            </div>
            <div class="sw-row">
              <div>
                <div style="font-size:12.5px;font-weight:600" data-i18n="rt_sniff_t">شنود هوشمند دامنه (Domain Sniffer)</div>
                <div style="font-size:11px;color:var(--muted)" data-i18n="rt_sniff_d">تشخیص دقیق دامنه واقعی روی HTTP/TLS/QUIC</div>
              </div>
              <button type="button" class="m3-sw on" id="swRtSniffer" onclick="toggleSwitch('swRtSniffer')"></button>
            </div>
          </div>
        </div>

        <div class="u-grp">
          <button type="button" class="u-grp-hd" onclick="toggleGrp(this)"><span class="u-grp-title"><span class="u-grp-dot"></span><span data-i18n="grp_leak">ضدنشت و خودترمیمی</span></span><span class="u-grp-right"><span class="u-grp-tag" data-i18n="tag_stab">پایداری</span><span class="u-grp-chev"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg></span></span></button>
          <div class="u-grp-body">
            <div class="sw-row">
              <div>
                <div style="font-size:12.5px;font-weight:600" data-i18n="rt_quic_t">مسدودسازی QUIC (UDP 443)</div>
                <div style="font-size:11px;color:var(--muted)" data-i18n="rt_quic_d">جلوگیری از نشت UDP و افزایش پایداری مرورگر</div>
              </div>
              <button type="button" class="m3-sw on" id="swRtBlockQuic" onclick="toggleSwitch('swRtBlockQuic')"></button>
            </div>
            <div class="sw-row">
              <div>
                <div style="font-size:12.5px;font-weight:600" data-i18n="rt_webrtc_t">مسدودسازی نشت WebRTC / STUN</div>
                <div style="font-size:11px;color:var(--muted)" data-i18n="rt_webrtc_d">بستن پورت‌های STUN برای جلوگیری از لو رفتن آی‌پی واقعی</div>
              </div>
              <button type="button" class="m3-sw on" id="swRtBlockWebrtc" onclick="toggleSwitch('swRtBlockWebrtc')"></button>
            </div>
            <div class="sw-row">
              <div>
                <div style="font-size:12.5px;font-weight:600" data-i18n="rt_prune_t">حذف خودکار آی‌پی‌های مرده از ساب</div>
                <div style="font-size:11px;color:var(--muted)" data-i18n="rt_prune_d">پاکسازی آی‌پی‌های ازکارافتاده با پشتیبانی آی‌پی مادر</div>
              </div>
              <button type="button" class="m3-sw on" id="swRtAutoPrune" onclick="toggleSwitch('swRtAutoPrune')"></button>
            </div>
            <div class="sw-row">
              <div>
                <div style="font-size:12.5px;font-weight:600" data-i18n="rt_heal_t">جایگزینی خودکار پروکسی خراب</div>
                <div style="font-size:11px;color:var(--muted)" data-i18n="rt_heal_d">تعویض خودکار پروکسی خراب با نود سالم در پس‌زمینه</div>
              </div>
              <button type="button" class="m3-sw on" id="swRtAutoHeal" onclick="toggleSwitch('swRtAutoHeal')"></button>
            </div>
          </div>
        </div>
      </div>

      <!-- TAB 5: ADVANCED -->
      <div class="u-pane" id="upane-adv">
        <div class="u-grp open">
          <button type="button" class="u-grp-hd" onclick="toggleGrp(this)"><span class="u-grp-title"><span class="u-grp-dot"></span><span data-i18n="grp_transport">لایه انتقال و مسیرها</span></span><span class="u-grp-right"><span class="u-grp-tag">Transport</span><span class="u-grp-chev"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg></span></span></button>
          <div class="u-grp-body">
            <div class="u-pair">
              <div class="field"><label>Fingerprint (uTLS)</label><div class="m3-dd" id="dd-uFp"></div></div>
              <div class="field"><label>ALPN</label><div class="m3-dd" id="dd-uAlpn"></div></div>
            </div>
            <div class="u-pair">
              <div class="field"><label>WebSocket Path</label><input type="text" id="uWsPath" class="mono" dir="ltr" value="/?ed=2048"></div>
              <div class="field"><label>XHTTP Path</label><input type="text" id="uXhPath" class="mono" dir="ltr" value="/xhttp/"></div>
            </div>
            <div class="u-pair">
              <div class="field"><label data-i18n="u_nodes_cnt">تعداد نود (0 خودکار)</label><input type="number" id="uNodeCount" dir="ltr" value="0" min="0" max="120"></div>
              <div class="field"><label data-i18n="u_sni_lbl">Custom SNI (اختیاری)</label><input type="text" id="uSni" class="mono" dir="ltr" placeholder="host default"></div>
            </div>
          </div>
        </div>

        <div class="u-grp">
          <button type="button" class="u-grp-hd" onclick="toggleGrp(this)"><span class="u-grp-title"><span class="u-grp-dot"></span><span data-i18n="grp_anticensor">ضدفیلترینگ و رمزنگاری</span></span><span class="u-grp-right"><span class="u-grp-tag">TLS / DPI</span><span class="u-grp-chev"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg></span></span></button>
          <div class="u-grp-body">
            <div class="sw-row">
              <div>
                <div style="font-size:12.5px;font-weight:600">TCP Fast Open + Keep-Alive</div>
                <div style="font-size:11px;color:var(--muted)" data-i18n="adv_tfo_d">شتاب‌دهنده آپلود/دانلود و پایداری اتصال</div>
              </div>
              <button type="button" class="m3-sw on" id="swTfo" onclick="toggleSwitch('swTfo')"></button>
            </div>
            <div class="sw-row">
              <div>
                <div style="font-size:12.5px;font-weight:600">TLS Fragment</div>
                <div style="font-size:11px;color:var(--muted)" data-i18n="adv_frag_d">تکه‌تکه کردن ClientHello برای عبور از فیلترینگ</div>
              </div>
              <button type="button" class="m3-sw" id="swFrag" onclick="toggleSwitch('swFrag','fragOpts')"></button>
            </div>
            <div id="fragOpts" class="u-pair" style="display:none">
              <div class="field"><label>Fragment Length</label><input type="text" id="uFragLen" class="mono" dir="ltr" value="10-20"></div>
              <div class="field"><label>Interval (ms)</label><input type="text" id="uFragInt" class="mono" dir="ltr" value="10-20"></div>
            </div>
            <div class="sw-row">
              <div>
                <div style="font-size:12.5px;font-weight:600">Encrypted Client Hello (ECH)</div>
                <div style="font-size:11px;color:var(--muted)" data-i18n="adv_ech_d">رمزنگاری SNI در اتصال‌های TLS</div>
              </div>
              <button type="button" class="m3-sw" id="swEch" onclick="toggleSwitch('swEch','echOpts')"></button>
            </div>
            <div id="echOpts" class="u-pair" style="display:none">
              <div class="field"><label>ECH Domain</label><input type="text" id="uEchDom" class="mono" dir="ltr" placeholder="cloudflare-ech.com"></div>
              <div class="field"><label>DoH Resolver</label><input type="text" id="uEchDoh" class="mono" dir="ltr" value="https://cloudflare-dns.com/dns-query"></div>
            </div>
            <div class="sw-row">
              <div>
                <div style="font-size:12.5px;font-weight:600" data-i18n="adv_meta_ech_t">تمپلیت ECH هسته‌های جدید (Meta)</div>
                <div style="font-size:11px;color:var(--muted)" data-i18n="adv_meta_ech_d">تولید نودها با تنظیمات بومی ech-opts</div>
              </div>
              <button type="button" class="m3-sw" id="swMetaEch" onclick="toggleSwitch('swMetaEch')"></button>
            </div>
            <div class="sw-row">
              <div>
                <div style="font-size:12.5px;font-weight:600" data-i18n="adv_xpad_t">پدینگ ضد‌فینگرپرینت XHTTP (xPadding)</div>
                <div style="font-size:11px;color:var(--muted)" data-i18n="adv_xpad_d">افزودن پدینگ تصادفی برای عبور بهتر XHTTP از DPI</div>
              </div>
              <button type="button" class="m3-sw" id="swXpad" onclick="toggleSwitch('swXpad','xpadOpts')"></button>
            </div>
            <div id="xpadOpts" class="field" style="display:none">
              <label data-i18n="adv_xpad_bytes">بازه بایت پدینگ (xPaddingBytes)</label>
              <input type="text" id="uXpadBytes" class="mono" dir="ltr" value="100-1000">
            </div>
          </div>
        </div>

        <div class="u-grp">
          <button type="button" class="u-grp-hd" onclick="toggleGrp(this)"><span class="u-grp-title"><span class="u-grp-dot"></span><span data-i18n="grp_helpers">موتورهای کمکی</span></span><span class="u-grp-right"><span class="u-grp-tag" data-i18n="tag_sys">سیستم</span><span class="u-grp-chev"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg></span></span></button>
          <div class="u-grp-body">
            <div class="sw-row">
              <div>
                <div style="font-size:12.5px;font-weight:600" data-i18n="adv_nat64_t">موتور کمکی NAT64 میلی</div>
                <div style="font-size:11px;color:var(--muted)" data-i18n="adv_nat64_d">تبدیل هوشمند IPv4 به IPv6 در خطای اتصال (هماهنگ با سپر AI)</div>
              </div>
              <button type="button" class="m3-sw" id="swNat64" onclick="toggleSwitch('swNat64')"></button>
            </div>
            <div class="sw-row">
              <div>
                <div style="font-size:12.5px;font-weight:600" data-i18n="adv_cpu_t">محافظت Free CPU میلی</div>
                <div style="font-size:11px;color:var(--muted)" data-i18n="adv_cpu_d">جلوگیری از خطای 1102 در پلن رایگان برای کاربران پرمصرف</div>
              </div>
              <button type="button" class="m3-sw" id="swFreeCpu" onclick="toggleSwitch('swFreeCpu')"></button>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="modal-foot">
      <button class="btn btn-prim" type="button" onclick="saveUser()">${SVG.shield}<span data-i18n="save">ذخیره</span></button>
      <button class="btn" type="button" onclick="closeModal('userModal')" data-i18n="cancel">انصراف</button>
    </div>
  </div>
</div>

<!-- MODAL 3: AUTHENTIC TELEGRAM WEBPROXY (MTPROTO OVER WEBSOCKET) -->
<div class="modal-bg" id="tgProxyModal" onclick="bgClose(event,'tgProxyModal')">
  <div class="modal-card">
    <div class="modal-head">
      <div class="modal-title">${SVG.send}<span data-i18n="tgp_title">وب‌پروکسی تلگرام (MTProto)</span></div>
      <button class="hdr-ico" type="button" onclick="closeModal('tgProxyModal')">${SVG.close}</button>
    </div>
    <div class="modal-body">
      <div id="tgpLoading" style="text-align:center;color:var(--muted);padding:18px" data-i18n="loading">در حال دریافت وضعیت...</div>
      <div id="tgpCreateView" style="display:none;flex-direction:column;gap:12px">
        <div style="font-size:12.5px;color:var(--muted)" data-i18n="tgp_intro">پروکسی اختصاصی MTProto روی همین ورکر کلودفلر ساخته می‌شود و مستقیماً به دیتاسنترهای تلگرام متصل می‌گردد.</div>
        <div class="form-grid">
          <div class="field"><label data-i18n="tgp_name">نام پروکسی</label><input type="text" id="tgpName" value="MiLi-Telegram-Proxy"></div>
          <div class="field"><label data-i18n="tgp_secret">سکرت (۳۲ کاراکتر هگزا)</label><input type="text" id="tgpSecretInput" class="mono" readonly></div>
        </div>
        <div class="u-acts2">
          <button class="btn" type="button" onclick="tgpGenSecret('tgpSecretInput')">${SVG.refresh}<span data-i18n="tgp_rnd">تولید سکرت تصادفی</span></button>
          <button class="btn btn-tg" type="button" onclick="tgpCreate()">${SVG.send}<span data-i18n="tgp_create">ساخت و فعال‌سازی</span></button>
        </div>
      </div>
      <div id="tgpManageView" style="display:none;flex-direction:column;gap:12px">
        <div class="kv-card">
          <div class="kv-row"><span class="kv-k" data-i18n="tgp_status">وضعیت پروکسی</span><span class="pill" id="tgpStatusBadge">ACTIVE</span></div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn sm" type="button" onclick="tgpResetStats()">${SVG.refresh}<span data-i18n="tgp_reset">صفر کردن آمار</span></button>
            <button class="btn sm" type="button" id="tgpToggleBtn" onclick="tgpToggle()">${SVG.bolt}<span id="tgpToggleTxt">توقف موقت</span></button>
            <button class="btn sm btn-danger" type="button" onclick="tgpDelete()">${SVG.trash}<span data-i18n="delete">حذف</span></button>
          </div>
        </div>
        <div class="kpi-grid" style="grid-template-columns:repeat(2,1fr)">
          <div class="kpi"><div class="kpi-top"><span data-i18n="tgp_traffic">حجم کل</span>${SVG.db}</div><div class="kpi-val" id="tgpTraffic">0 B</div></div>
          <div class="kpi"><div class="kpi-top"><span data-i18n="tgp_today">ریکوئست امروز</span>${SVG.bolt}</div><div class="kpi-val" id="tgpReqToday">0</div></div>
          <div class="kpi"><div class="kpi-top"><span data-i18n="tgp_total">کل ریکوئست</span>${SVG.activity}</div><div class="kpi-val" id="tgpReqTotal">0</div></div>
          <div class="kpi"><div class="kpi-top"><span data-i18n="tgp_online">اتصال زنده</span>${SVG.wifi}</div><div class="kpi-val" id="tgpOnline">0</div></div>
        </div>
        <div class="kv-card">
          <div class="kv-row"><span class="kv-k" data-i18n="tgp_secret">سکرت</span><span class="kv-v" id="tgpSecretView">—</span></div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn sm" type="button" onclick="cp(STATE.tgp.secret)">${SVG.copy}<span data-i18n="copy">کپی</span></button>
            <button class="btn sm" type="button" onclick="tgpToggleSecretEdit()">${SVG.lock}<span data-i18n="change">تغییر سکرت</span></button>
          </div>
          <div id="tgpSecretEdit" style="display:none;flex-direction:column;gap:8px;padding-top:8px">
            <input type="text" id="tgpNewSecret" class="mono" readonly>
            <div style="display:flex;gap:8px">
              <button class="btn sm" type="button" onclick="tgpGenSecret('tgpNewSecret')">${SVG.refresh}</button>
              <button class="btn sm btn-prim" type="button" onclick="tgpSaveSecret()" data-i18n="save">ذخیره</button>
            </div>
          </div>
        </div>
        <div class="kv-card">
          <div class="field"><label data-i18n="tgp_link">لینک اتصال رسمی تلگرام (t.me/webproxy)</label><input type="text" id="tgpLink" class="mono" readonly></div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn sm" type="button" onclick="cp(STATE.tgp.telegramUrl)">${SVG.copy}<span data-i18n="copy_link">کپی لینک</span></button>
            <a class="btn sm btn-tg" id="tgpConnectLink" href="#" target="_blank" rel="noopener">${SVG.send}<span data-i18n="tgp_connect">اتصال مستقیم در تلگرام</span></a>
            <a class="btn sm" id="tgpPublicLink" href="#" target="_blank" rel="noopener">${SVG.ext}<span data-i18n="tgp_page">صفحه اشتراک</span></a>
            <button class="btn sm" type="button" onclick="tgpCheckHealth()">${SVG.activity}<span data-i18n="tgp_health">تست سلامت</span></button>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>

<!-- MODAL 4: BACKUP EXPORT & IMPORT -->
<div class="modal-bg" id="backupModal" onclick="bgClose(event,'backupModal')">
  <div class="modal-card">
    <div class="modal-head">
      <div class="modal-title">${SVG.db}<span data-i18n="bkp_title">بکاپ و بازیابی دیتابیس</span></div>
      <button class="hdr-ico" type="button" onclick="closeModal('backupModal')">${SVG.close}</button>
    </div>
    <div class="modal-body">
      <div class="kv-card">
        <div style="font-size:12.5px;color:var(--muted)" data-i18n="bkp_exp_desc">خروجی کامل JSON شامل تمام کاربران، تنظیمات و پیکربندی وب‌پروکسی تلگرام.</div>
        <button class="btn btn-prim" type="button" onclick="exportBackup()">${SVG.download}<span data-i18n="bkp_download">دانلود فایل بکاپ JSON</span></button>
      </div>
      <div class="kv-card">
        <div style="font-size:12.5px;color:var(--muted)" data-i18n="bkp_imp_desc">فایل بکاپ JSON را انتخاب کنید یا محتوای آن را جای‌گذاری کرده و بازیابی بزنید.</div>
        <label class="drop-zone" for="bkpFile">
          ${SVG.upload}
          <span id="bkpFileName" data-i18n="bkp_pick">انتخاب فایل بکاپ (.json)</span>
          <input type="file" id="bkpFile" accept=".json,application/json" style="display:none" onchange="onBackupFileSelect(event)">
        </label>
        <textarea id="bkpText" class="mono" rows="4" placeholder='{"users":[...],"settings":{...}}'></textarea>
        <button class="btn btn-prim" type="button" onclick="importBackup()">${SVG.upload}<span data-i18n="bkp_restore">وارد کردن و بازیابی بکاپ</span></button>
      </div>
    </div>
  </div>
</div>

<!-- MODAL 5: CHANGE PASSWORD & RECOVERY KEY -->
<div class="modal-bg" id="passModal" onclick="bgClose(event,'passModal')">
  <div class="modal-card">
    <div class="modal-head">
      <div class="modal-title">${SVG.lock}<span data-i18n="opt_pass">تغییر رمز عبور و کلید بازیابی</span></div>
      <button class="hdr-ico" type="button" onclick="closeModal('passModal')">${SVG.close}</button>
    </div>
    <div class="modal-body" style="display:flex;flex-direction:column;gap:12px">
      <div class="field">
        <label data-i18n="pass_new">رمز عبور جدید (حداقل ۶ کاراکتر)</label>
        <input type="password" id="newPassInput" class="mono" dir="ltr" style="text-align:left;direction:ltr" autocomplete="new-password">
      </div>
      <div class="field">
        <label>تکرار رمز عبور جدید</label>
        <input type="password" id="newPassConfirm" class="mono" dir="ltr" style="text-align:left;direction:ltr" autocomplete="new-password">
      </div>
      <label style="display:flex;align-items:center;gap:6px;font-size:12px;color:var(--muted);cursor:pointer">
        <input type="checkbox" id="showNewPassChk" onchange="toggleDashPassVis(this.checked)"> نمایش رمز عبور
      </label>
      <div class="kv-card" style="padding:10px 12px;display:flex;flex-direction:column;gap:8px">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
          <span style="font-size:12px;color:var(--muted)">کلید بازیابی اضطراری (Recovery Key)</span>
          <div style="display:flex;gap:6px">
            <button class="btn sm" type="button" onclick="copyRecoveryKey()">کپی</button>
            <button class="btn sm" type="button" onclick="regenRecoveryKey()">تولید جدید</button>
          </div>
        </div>
        <div id="dashRecKey" class="mono" dir="ltr" data-allow-copy="1" onclick="copyRecoveryKey()" style="text-align:center;font-size:13px;letter-spacing:.7px;padding:6px;background:rgba(0,0,0,.22);border-radius:8px;user-select:all;-webkit-user-select:all;cursor:pointer">...</div>
      </div>
    </div>
    <div class="modal-foot">
      <button class="btn" type="button" onclick="closeModal('passModal')" data-i18n="cancel">انصراف</button>
      <button class="btn btn-prim" type="button" onclick="changePassword()" data-i18n="save">ذخیره</button>
    </div>
  </div>
</div>

<!-- MODAL 6: SELF-UPDATE -->
<div class="modal-bg" id="updateModal" onclick="bgClose(event,'updateModal')">
  <div class="modal-card">
    <div class="modal-head">
      <div class="modal-title">${SVG.download}<span data-i18n="opt_upd">آپدیت هسته پنل</span></div>
      <button class="hdr-ico" type="button" onclick="closeModal('updateModal')">${SVG.close}</button>
    </div>
    <div class="modal-body">
      <div class="kv-card">
        <div class="kv-row"><span class="kv-k" data-i18n="upd_cur">نسخه فعلی</span><span class="kv-v" id="updCur">v${PANEL_VERSION}</span></div>
        <div class="kv-row"><span class="kv-k" data-i18n="upd_lat">آخرین نسخه</span><span class="kv-v" id="updLat">...</span></div>
      </div>
      <div class="field">
        <label>توکن کلودفلر جدید (اختیاری — فقط در صورت خطای Authentication)</label>
        <input type="password" id="updTokenInput" class="mono" placeholder="cfat_... (خالی بگذارید تا از توکن ذخیره استفاده شود)" autocomplete="off">
      </div>
      <button class="btn btn-prim" id="updApplyBtn" type="button" onclick="applyEdgeUpdate()">${SVG.download}<span data-i18n="upd_apply">اعمال آپدیت خودکار روی کلودفلر</span></button>
    </div>
  </div>
</div>

<!-- MODAL 7: APPEARANCE, THEMES, UI LAYOUT & FONT STUDIO (FIXED INSIDE DASHBOARD!) -->
<div class="modal-bg" id="themeModal" onclick="bgClose(event,'themeModal')">
  <div class="modal-card">
    <div class="modal-head">
      <div class="modal-title">${SVG.palette}<span data-i18n="opt_studio">ظاهر، تم‌ها و تنظیمات فونت</span></div>
      <button class="hdr-ico" type="button" onclick="closeModal('themeModal')">${SVG.close}</button>
    </div>
    <div class="modal-body">
      <div class="field">
        <label data-i18n="ui_select_lbl">انتخاب رابط کاربری (پنل + صفحه وضعیت کاربر)</label>
        <div style="display:flex;flex-direction:column;gap:8px">
          <button class="ui-sec-card" type="button" id="uiClassicBtn" onclick="selectPrimaryUi()">
            <div class="ui-sec-meta">
              <b data-i18n="ui_classic_title">رابط کاربری اصلی (MiLiOS Classic)</b>
              <span data-i18n="ui_classic_desc">طراحی سبک و سریع اصلی با ۶ تم کلاسیک و ۳ چیدمان قابل انتخاب</span>
            </div>
            <span class="ui-sec-tag" data-i18n="ui_classic_tag">اصلی</span>
          </button>
          <button class="ui-sec-card" type="button" id="uiFlagshipBtn" data-ui="flagship" onclick="setUiMode('flagship')">
            <div class="ui-sec-meta">
              <b>Flagship M3E Motion</b>
              <span data-i18n="ui_flagship_desc">موتور فنری ۶۰ فریم، نوار پایین موبایل، نوار کناری دسکتاپ و DigitRoll</span>
            </div>
            <span class="ui-sec-tag" data-i18n="ui_flagship_tag">ثانویه</span>
          </button>
        </div>
      </div>
      <div class="field">
        <label data-i18n="ui_flagship_themes">تم‌های اختصاصی رابط کاربری ثانویه (Flagship M3E)</label>
        <div class="swatch-grid" id="flagshipSwatches">
          <button class="swatch" type="button" data-th="flagship-amoled" onclick="setTheme('flagship-amoled')"><span class="swatch-dot" style="background:#000000;box-shadow:inset 0 0 0 2px #00e599"></span>AMOLED Emerald</button>
          <button class="swatch" type="button" data-th="flagship-tonal" onclick="setTheme('flagship-tonal')"><span class="swatch-dot" style="background:#0b0e18;box-shadow:inset 0 0 0 2px #82a0ff"></span>Tonal Indigo</button>
          <button class="swatch" type="button" data-th="flagship-ember" onclick="setTheme('flagship-ember')"><span class="swatch-dot" style="background:#100c0b;box-shadow:inset 0 0 0 2px #ff8a5b"></span>Carbon Ember</button>
          <button class="swatch" type="button" data-th="flagship-daylight" onclick="setTheme('flagship-daylight')"><span class="swatch-dot" style="background:#f3f6fb;box-shadow:inset 0 0 0 2px #2563eb"></span>M3E Daylight</button>
        </div>
      </div>
      <div class="field">
        <label data-i18n="th_palette">تم‌های رابط کاربری اصلی</label>
        <div class="swatch-grid" id="themeSwatches">
          <button class="swatch" type="button" data-th="obsidian" onclick="setTheme('obsidian')"><span class="swatch-dot" style="background:#10b981"></span>M3E Obsidian</button>
          <button class="swatch" type="button" data-th="oled" onclick="setTheme('oled')"><span class="swatch-dot" style="background:#000000;box-shadow:inset 0 0 0 2px #2dd4bf"></span>Pure OLED</button>
          <button class="swatch" type="button" data-th="slate" onclick="setTheme('slate')"><span class="swatch-dot" style="background:#38bdf8"></span>Liquid Slate</button>
          <button class="swatch" type="button" data-th="dusk" onclick="setTheme('dusk')"><span class="swatch-dot" style="background:#ff9e7d"></span>Expressive Dusk</button>
          <button class="swatch" type="button" data-th="frost" onclick="setTheme('frost')"><span class="swatch-dot" style="background:#f4f6f9;box-shadow:inset 0 0 0 2px #059669"></span>Nordic Light</button>
          <button class="swatch" type="button" data-th="sand" onclick="setTheme('sand')"><span class="swatch-dot" style="background:#fbf6ee;box-shadow:inset 0 0 0 2px #a8330f"></span>Warm Paper</button>
        </div>
      </div>
      <div class="field">
        <label data-i18n="th_layout">سبک رابط کاربری اصلی</label>
        <div class="u-acts4" style="grid-template-columns:repeat(3,1fr)" id="uiModes">
          <button class="btn sm" type="button" data-ui="expressive" onclick="setUiMode('expressive')">M3E Pill</button>
          <button class="btn sm" type="button" data-ui="minimal" onclick="setUiMode('minimal')">Minimal Flat</button>
          <button class="btn sm" type="button" data-ui="compact" onclick="setUiMode('compact')">Compact</button>
        </div>
      </div>
      <div class="form-grid">
        <div class="field">
          <label data-i18n="th_font">فونت رابط کاربری</label>
          <div class="m3-dd" id="dd-fontSelect"></div>
        </div>
        <div class="field">
          <label data-i18n="th_fs">اندازه فونت</label>
          <div class="m3-dd" id="dd-fsSelect"></div>
        </div>
      </div>
    </div>
    <div class="modal-foot">
      <button class="btn btn-prim" type="button" onclick="closeModal('themeModal')" data-i18n="save">ذخیره و بستن</button>
    </div>
  </div>
</div>

<div class="toast" id="toast"></div>


<!-- MODAL 8: 4-TAB PANEL SETTINGS STUDIO (NATIVE MILIOS MOBILE-FIRST UI) -->
<div class="modal-bg" id="helpGuideModal" onclick="bgClose(event,'helpGuideModal')">
  <div class="modal-card">
    <div class="modal-head">
      <div class="modal-title">${SVG.help}<span data-i18n="hg_title">راهنمای جامع MiLiOS</span></div>
      <button class="hdr-ico" type="button" onclick="closeModal('helpGuideModal')">${SVG.close}</button>
    </div>
    <div class="modal-tabs-wrap">
      <div class="u-tabs" id="hgTabs">
        <button type="button" class="u-tab on" data-hgtab="dash" data-i18n="hg_t_dash" onclick="switchHgTab('dash')">۱. داشبورد</button>
        <button type="button" class="u-tab" data-hgtab="users" data-i18n="hg_t_users" onclick="switchHgTab('users')">۲. کاربران</button>
        <button type="button" class="u-tab" data-hgtab="adv" data-i18n="hg_t_adv" onclick="switchHgTab('adv')">۳. پیشرفته</button>
        <button type="button" class="u-tab" data-hgtab="net" data-i18n="hg_t_net" onclick="switchHgTab('net')">۴. NAT64 و اسکنر</button>
        <button type="button" class="u-tab" data-hgtab="sec" data-i18n="hg_t_sec" onclick="switchHgTab('sec')">۵. استتار و آپدیت</button>
        <button type="button" class="u-tab" data-hgtab="fix" data-i18n="hg_t_fix" onclick="switchHgTab('fix')">۶. رفع خطاها</button>
      </div>
    </div>
    <div class="modal-body">
      <div class="u-pane on" id="hgpane-dash"><div class="hg-grid">
        <div class="hg-card"><div class="hg-title"><span>سهمیه ۱۰۰٬۰۰۰ ریکوئست روزانه</span><span class="hg-badge">مهم</span></div><div class="hg-txt">سقف پلن رایگان کلودفلر <b>۱۰۰٬۰۰۰ ریکوئست در روز</b> است (ریست در ۰۰:۰۰ UTC). هر اتصال وب‌سوکت فقط <b>۱ ریکوئست</b> محاسبه می‌شود نه بر اساس حجم؛ میانگین هر ۱۰ گیگابایت مصرف عادی حدود <b>۱۰٬۰۰۰ ریکوئست</b> است.</div></div>
        <div class="hg-card"><div class="hg-title"><span>مصرف کل کاربران و دیتابیس</span><span class="hg-badge">زنده</span></div><div class="hg-txt">کارت <b>حجم مصرفی</b> در داشبورد و صفحه وضعیت مجموع مصرف همه کاربران پنل را نشان می‌دهد. وضعیت <b>D1 / KV</b> نوع ذخیره‌سازی متصل به ورکر را نمایش می‌دهد.</div></div>
        <div class="hg-card"><div class="hg-title"><span>منوی سه خط بالا</span><span class="hg-badge">مرکز کنترل</span></div><div class="hg-txt">شامل <b>راهنمای ۶بخشی</b>، <b>تم و فونت</b>، <b>وب‌پروکسی تلگرام</b>، <b>بکاپ</b>، <b>تغییر رمز</b> و <b>آپدیت هسته</b>.</div></div>
      </div></div>
      <div class="u-pane" id="hgpane-users"><div class="hg-grid">
        <div class="hg-card"><div class="hg-title"><span>۱. ساخت کاربر با کشور و آی‌پی ثابت (گام‌به‌گام)</span><span class="hg-badge">Fixed IP</span></div><div class="hg-txt">
          <b>گام ۱:</b> در تب <b>کاربران</b> روی <b>+ ایجاد کاربر</b> بزنید و نام، حجم و مدت را مشخص کنید.<br>
          <b>گام ۲:</b> وارد تب <b>پروکسی و تحریم‌شکن</b> شوید و از منوی <b>کشور / چندلوکیشن اشتراک</b> یک کشور مشخص (مثلاً <b>آلمان DE</b> یا <b>هلند NL</b> یا <b>آمریکا US</b>) انتخاب کنید.<br>
          <b>گام ۳:</b> کلید <b>آی‌پی ثابت خروجی (Sticky Exit IP)</b> را <b>روشن</b> کنید و <b>موتور تحریم‌شکن</b> را روشن نگه دارید.<br>
          <b>گام ۴:</b> در تب <b>پیشرفته</b>، گزینه‌های Fragment و ECH را <b>خاموش</b> بگذارید و روی <b>ذخیره</b> بزنید. از این لحظه هنگام پینگ و اتصال، آی‌پی و کشور خروجی کاربر همیشه ثابت می‌ماند.
        </div></div>
        <div class="hg-card"><div class="hg-title"><span>۲. ساخت کاربر مولتی‌لوکیشن (گام‌به‌گام)</span><span class="hg-badge">چند کشور</span></div><div class="hg-txt">
          <b>روش سریع (پیشنهادی):</b> وارد تب <b>چندلوکیشن</b> شوید ← روی پرچم کشورهای دلخواه (مثلاً <b>DE، NL، FI، US، GB</b>) کلیک کنید ← دکمه <b>ساخت کاربر چندلوکیشن</b> را بزنید تا نودهای هر کشور به‌صورت تفکیک‌شده ساخته شوند.<br>
          <b>روش دستی در پنجره کاربر:</b> در تب <b>پروکسی و تحریم‌شکن</b>، کشور را روی <b>AUTO</b> بگذارید، روی دکمه <b>افزودن با پرچم</b> بزنید و چند کشور را به لیست <b>ProxyIP اختصاصی</b> اضافه کنید (کلید آی‌پی ثابت را در این حالت خاموش بگذارید تا بین کشورها جابه‌جا شود).
        </div></div>
        <div class="hg-card"><div class="hg-title"><span>۳. ترکیب هوش مصنوعی (Gemini، ChatGPT، Claude) — تک‌کشور و مولتی</span><span class="hg-badge">تضمینی</span></div><div class="hg-txt">
          <b>الف) تک‌کشور + هوش مصنوعی (پیشنهادی برای اکانت‌های حساس):</b> کشور را فقط از لیست امن (<b>US، DE، NL، FI، GB، FR، SE، CH</b>) انتخاب کنید ← <b>آی‌پی ثابت خروجی</b> را <b>روشن</b> کنید ← <b>موتور تحریم‌شکن</b> روی <b>Smart Anti-Sanction</b> و DNS روی <b>هوشمند دوگانه</b> باشد ← <b>بایپس سایت‌های ایرانی</b> روشن باشد.<br>
          <b>ب) مولتی‌لوکیشن + هوش مصنوعی:</b> در تب چندلوکیشن فقط کشورهای امن (<b>DE، NL، FI، US، GB، FR، SE</b> — بدون HK/CN/RU) را انتخاب و کاربر بسازید؛ سپر ضدتحریم به‌طور خودکار ترافیک Gemini، ChatGPT و Claude را روی IPv4 و بدون نشت QUIC عبور می‌دهد.<br>
          <b>نکته حرفه‌ای:</b> برای آی‌پی مسکونی (Residential) در تب ۳ بخش <b>زنجیره پروکسی خانگی</b> را روی حالت <b>AI Only</b> بگذارید تا فقط هوش مصنوعی‌ها از پروکسی خانگی بروند و بقیه ترافیک پرسرعت بماند.
        </div></div>
        <div class="hg-card"><div class="hg-title"><span>۴. ساخت کاربر با زنجیره پروکسی خانگی / هوشمند (گام‌به‌گام)</span><span class="hg-badge">SOCKS5 / HTTP</span></div><div class="hg-txt">
          <b>گام ۱:</b> در تب <b>پروکسی و تحریم‌شکن</b> به بخش <b>زنجیره پروکسی خانگی و هوشمند</b> بروید.<br>
          <b>گام ۲:</b> می‌توانید آدرس پروکسی خانگی/VPS خود را دستی وارد کنید یا از بخش <b>دریافت هوشمند و زنده با تفکیک کشور</b>، کشور و پروتکل (<b>SOCKS5</b> یا <b>HTTP</b>) را انتخاب و روی <b>دریافت زنده هوشمند</b> بزنید و با یک کلیک اضافه کنید.<br>
          <b>گام ۳:</b> حالت زنجیره را انتخاب کنید: <b>AI Only</b> (فقط هوش مصنوعی و تحریم‌ها — بهترین تعادل سرعت و آی‌پی)، <b>Fallback</b> (فقط در خطای اتصال) یا <b>Global</b> (کل ترافیک کاربر).
        </div></div>
        <div class="hg-card"><div class="hg-title"><span>۵. ساخت سریع با گوی‌های آماده و ساخت گروهی (Bulk)</span><span class="hg-badge">۱کلیکی</span></div><div class="hg-txt">
          در بالای تب <b>کاربران</b>، ۵ دکمه گوی‌شکل آماده برای ساخت آنی وجود دارد: <b>MULTI</b> (چندلوکیشن ۸ کشور)، <b>EDGE</b> (اتصال مستقیم لبه)، <b>SMART</b> (پلیسمنت هوشمند)، <b>STLH</b> (عبور هوشمند روی pages.dev) و <b>TURBO</b> (پرقدرت دوهسته‌ای ۶۰ نود). همچنین با دکمه <b>ساخت گروهی</b> می‌توانید چند کاربر هم‌زمان بسازید.
        </div></div>
        <div class="hg-card"><div class="hg-title"><span>۶. عبور هوشمند (MiLi Stealth) و پروتکل‌های XHTTP / SS</span><span class="hg-badge">ضد‌فیلتر</span></div><div class="hg-txt">
          در تب <b>پورت و عبور هوشمند</b>، اگر پنل روی <b>pages.dev</b> است کلید <b>عبور هوشمند</b> را روشن نگه دارید. در تب <b>مشخصات</b> نیز می‌توانید پروتکل کاربر را بین <b>Dual (VL+TR)</b>، <b>All Cores</b>، <b>XHTTP (Stream-One)</b> و <b>Shadowsocks</b> انتخاب کنید (Fragment و ECH پیش‌فرض خاموش‌اند و فقط روی نت‌های خاص روشن شوند).
        </div></div>
        <div class="hg-card"><div class="hg-title"><span>۷. صفحه وضعیت (/status/نام‌کاربر) و کانال رسمی</span><span class="hg-badge">ایمپورت ۱کلیکی</span></div><div class="hg-txt">نمایش حجم باقی‌مانده، تاریخ انقضا، مصرف کل پنل و افزودن ۱کلیکی برای <b>MiLi، هیدیفای و Exclave</b>. کانال <b>@miliconfig</b> و ربات <b>@miliconfigbbot</b> نیز در صفحه وضعیت و داشبورد در دسترس هستند.</div></div>
      </div></div>
      <div class="u-pane" id="hgpane-adv"><div class="hg-grid">
        <div class="hg-card"><div class="hg-title"><span>آی‌پی ثابت خروجی (Sticky Exit IP)</span><span class="hg-badge">جدید</span></div><div class="hg-txt">در تب <b>پروکسی و تحریم‌شکن</b> کاربر قرار دارد؛ با روشن کردن آن، آی‌پی و کشور خروجی کاربر هنگام پینگ و اتصال همیشه ثابت می‌ماند.</div></div>
        <div class="hg-card"><div class="hg-title"><span>موتور کمکی NAT64 میلی</span><span class="hg-badge warn">پیش‌فرض: خاموش</span></div><div class="hg-txt">در تب <b>پیشرفته</b> کاربر قرار دارد و در خطای اتصال، مقصد را از مسیر IPv6 عبور می‌دهد؛ ترافیک هوش مصنوعی (Gemini، ChatGPT، Claude) همیشه از سپر ضدتحریم محافظت می‌شود.</div></div>
        <div class="hg-card"><div class="hg-title"><span>محافظت Free CPU میلی</span><span class="hg-badge warn">پیش‌فرض: خاموش</span></div><div class="hg-txt">در حالت عادی <b>خاموش</b> بگذارید تا سرعت دانلود بهینه باشد. فقط در صورت مشاهده خطای <b>1102</b> یا دانلود سنگین روشن کنید.</div></div>
        <div class="hg-card"><div class="hg-title"><span>فرگمنت، ECH، پدینگ و کلش/میهومو</span><span class="hg-badge warn">پیش‌فرض: خاموش</span></div><div class="hg-txt">تمامی گزینه‌های تکمیلی به‌صورت پیش‌فرض <b>خاموش</b> هستند و فقط در صورت نیاز روی نت خاص می‌توان آن‌ها را فعال کرد.</div></div>
        <div class="hg-card"><div class="hg-title"><span>API همگام‌سازی آی‌پی تمیز میلی</span><span class="hg-badge">امن</span></div><div class="hg-txt">پس از فعال‌سازی سوئیچ سراسری در داشبورد، همگام‌سازی خودکار آی‌پی‌های تمیز برای کاربران مجاز بدون نمایش آدرس حساس فعال می‌شود.</div></div>
      </div></div>
      <div class="u-pane" id="hgpane-net"><div class="hg-grid">
        <div class="hg-card"><div class="hg-title"><span>اسکنر داخلی آی‌پی تمیز</span><span class="hg-badge">پینگ زنده</span></div><div class="hg-txt">تست پینگ آی‌پی‌های تمیز با اینترنت فعلی و اعمال ۱کلیکی روی کاربران.</div></div>
        <div class="hg-card"><div class="hg-title"><span>چندلوکیشن و سپر ضدتحریم</span><span class="hg-badge">۲۰ کشور</span></div><div class="hg-txt">مدیریت استخر آدرس‌های ۲۰ کشور؛ حالت <b>AUTO</b> کشورهای تحریم‌شده را خودکار حذف می‌کند.</div></div>
        <div class="hg-card"><div class="hg-title"><span>منطقه خروج ورکر (سطح پنل)</span><span class="hg-badge">چندلوکیشن</span></div><div class="hg-txt">انتخاب منطقه خروج ورکر و تنظیمات <b>Smart / Targeted Placement</b> به‌صورت یکپارچه در تب <b>چندلوکیشن</b> قرار دارد تا برای کل پنل یک‌بار تنظیم شود.</div></div>
      </div></div>
      <div class="u-pane" id="hgpane-sec"><div class="hg-grid">
        <div class="hg-card"><div class="hg-title"><span>حالت‌های استتار صفحه اصلی</span><span class="hg-badge">مخفی‌سازی</span></div><div class="hg-txt">تنظیم صفحه <span class="hg-code">/</span> روی صفحه وضعیت تمیز، وبلاگ فنی، صفحه وب‌سرور یا <b>پروکسی معکوس سایت دلخواه</b>.</div></div>
        <div class="hg-card"><div class="hg-title"><span>سپر ضدتحریم هوش مصنوعی</span><span class="hg-badge">تضمینی</span></div><div class="hg-txt">سرویس‌های <b>Gemini، ChatGPT و Claude</b> در همه شبکه‌ها از مسیر امن IPv4 و بدون نشت QUIC و بدون کشورهای محدودشده عبور می‌کنند.</div></div>
        <div class="hg-card"><div class="hg-title"><span>آپدیت OTA و Smart Placement</span><span class="hg-badge">کلودفلر</span></div><div class="hg-txt">آپدیت ۱کلیکی هسته از پنجره آپدیت و تنظیم <b>Smart / Targeted Placement</b> در تب چندلوکیشن در دسترس است.</div></div>
      </div></div>
      <div class="u-pane" id="hgpane-fix"><div class="hg-grid">
        <div class="hg-card"><div class="hg-title"><span>Error 1034 (Edge IP Restricted)</span><span class="hg-badge err">workers.dev</span></div><div class="hg-txt">از تداخل اتصال کلودفلری با <span class="hg-code">*.workers.dev</span> است. سرور اتصال را به غیرکلودفلری عوض کنید یا <b>Custom Domain</b> وصل کنید.</div></div>
        <div class="hg-card"><div class="hg-title"><span>Error 1102 (CPU Time Limit)</span><span class="hg-badge warn">پلن رایگان</span></div><div class="hg-txt">در تنظیمات پیشرفته همان کاربر، کلید <b>Free CPU</b> را روشن کنید.</div></div>
        <div class="hg-card"><div class="hg-title"><span>Error 1027 (اتمام سهمیه روزانه)</span><span class="hg-badge warn">۱۰۰٬۰۰۰</span></div><div class="hg-txt">سقف ۱۰۰ هزار ریکوئست روزانه پر شده و ساعت ۰۰:۰۰ UTC خودکار ریست می‌شود.</div></div>
        <div class="hg-card"><div class="hg-title"><span>Authentication / Rate Limited (429)</span><span class="hg-badge err">آپدیت OTA</span></div><div class="hg-txt">برای Authentication توکن معتبر Edit Workers وارد کنید؛ برای Rate Limited دو دقیقه صبر کرده و یک‌بار تلاش کنید.</div></div>
      </div></div>
    </div>
    <div class="modal-foot">
      <button class="btn sm btn-prim" type="button" data-i18n="hg_got_it" onclick="closeModal('helpGuideModal')">متوجه شدم</button>
    </div>
  </div>
</div>


<!-- MODAL 10: NATIVE CONFIRMATION DIALOG (DELETE / RESET TRAFFIC / TOGGLE ACTIVE) -->
<div class="modal-bg" id="confirmActionModal" onclick="bgClose(event,'confirmActionModal')">
  <div class="modal-card">
    <div class="modal-head">
      <div class="modal-title">${SVG.shield}<span id="cfmTitle" data-i18n="cfm_title">تایید عملیات</span></div>
      <button class="hdr-ico" type="button" onclick="closeModal('confirmActionModal')">${SVG.close}</button>
    </div>
    <div class="modal-body">
      <div class="cfm-msg" id="cfmMsg" data-i18n="cfm_msg">آیا از انجام این عملیات مطمئن هستید؟</div>
      <div class="cfm-sub" id="cfmSub"></div>
    </div>
    <div class="modal-foot">
      <button class="btn sm" type="button" data-i18n="cancel" onclick="closeModal('confirmActionModal')">انصراف</button>
      <button class="btn sm btn-danger" id="cfmOkBtn" type="button" data-i18n="cfm_ok" onclick="execConfirmedAction()">تایید و اجرا</button>
    </div>
  </div>
</div>

<script>
${BG_AND_FX_SCRIPT}
const ORIGIN = (typeof location !== "undefined" && location.origin && location.origin !== "null") ? location.origin : ${JSON.stringify(origin)};
const SUB_PATH = ${JSON.stringify(subPath)};
const PANEL_PATH = ${JSON.stringify(panelPath)};
const CHEV_SVG = ${JSON.stringify(SVG.chev)};

const REGIONS = [
  ['DE','Germany'],['NL','Netherlands'],['FI','Finland'],['GB','UK'],['US','USA'],
  ['FR','France'],['SG','Singapore'],['JP','Japan'],['TR','Turkey'],['SE','Sweden'],
  ['CH','Switzerland'],['PL','Poland'],['CA','Canada'],['AU','Australia'],['HK','Hong Kong'],
  ['KR','Korea'],['AE','UAE'],['IT','Italy'],['ES','Spain'],['AT','Austria'],['BR','Brazil']
];

const PROXY_MESH_COUNTRIES = [
  ['DE','آلمان','Germany'],['NL','هلند','Netherlands'],['CH','سوئیس','Switzerland'],['US','آمریکا','United States'],
  ['GB','بریتانیا','United Kingdom'],['FR','فرانسه','France'],['FI','فنلاند','Finland'],['SE','سوئد','Sweden'],
  ['PL','لهستان','Poland'],['CA','کانادا','Canada'],['SG','سنگاپور','Singapore'],['JP','ژاپن','Japan'],
  ['KR','کره جنوبی','South Korea'],['HK','هنگ‌کنگ','Hong Kong'],['TW','تایوان','Taiwan'],['AU','استرالیا','Australia'],
  ['IN','هند','India'],['BR','برزیل','Brazil'],['TR','ترکیه','Turkey'],['AE','امارات','UAE']
];
const TLS_PORTS_LIST = [443, 2053, 2083, 2087, 2096, 8443];
const HTTP_PORTS_LIST = [80, 8080, 8880, 2052, 2082, 2086, 2095];

const DIAL_MODE_PRESETS = [
  'Decoy222.auto.chatgpt.com',
  'Decoy222.auto-ipopt.chatgpt.com',
  'mili.auto.smart',
  'mili.auto.cf',
  'mili.auto.ir',
  'mili.auto.global',
  'mili.dns.cf',
  'mili.swap.auto.smart',
  'mili.get.smart',
  'mili.embed.auto.smart',
  'oob.0,0',
  'oob.0,32',
  'ttl.10',
  'ttl.8',
  ...[
    'kraken.com', 'phantom.app', 'earthlink.net', 'about.com', 'buydomains.com',
    'scmp.com', 'ahrefs.com', 'nustargame.com', 'jhu.edu', 'mashable.com',
    'betano.bet.ar', 'polymarket.com', 'npmjs.org', 'getyourguide.com', 'dpbosssattamatka.com',
    'congress.gov', 'register.com', 'alchemer.com', 'jwplayer.com', 'nodejs.org',
    'squareup.com', 'doordash.com', 'philips.com', 'justice.gov', 'padlet.com',
    'metamask.io', 'permutive.app', 'useinsider.com', 'brevo.com', 'vinted.com',
    'cronolog.org', 'wikia.com', 'vinted.es', 'pcmag.com', 'oaistatic.com',
    'ixl.com', 'dynadot.com', 'affirm.com', 'ilo.org', 'easybrain.com',
    'envato.com', '5movierulz.supplies', 'ably.io', 'nieuwsblad.be', 'medrxiv.org',
    'digitalocean.com', 'piano.io', 'gitlab.io', 'scryfall.com', 'streamlabs.com',
    'cloudflare.com', 'speedtest.net', 'github.com', 'discord.com', 'spotify.com',
    'apple.com', 'microsoft.com', 'openai.com', 'wikipedia.org', 'npmjs.com', 'oracle.com'
  ].map(d => 'Decoy222.auto.' + d)
];

/* Crisp Inline SVG Country Flags (Zero Emojis) */
function svgFlag(cc){
  cc = String(cc || 'AUTO').toUpperCase();
  if (cc.startsWith('MULTI')) cc = 'MULTI';
  const wrap = inner => '<svg class="svg-flag" viewBox="0 0 21 15" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  const h3 = (a,b,c) => wrap('<rect width="21" height="5" fill="'+a+'"/><rect y="5" width="21" height="5" fill="'+b+'"/><rect y="10" width="21" height="5" fill="'+c+'"/>');
  const v3 = (a,b,c) => wrap('<rect width="7" height="15" fill="'+a+'"/><rect x="7" width="7" height="15" fill="'+b+'"/><rect x="14" width="7" height="15" fill="'+c+'"/>');
  const map = {
    DE: h3('#111','#dd0000','#ffce00'),
    NL: h3('#ae1c28','#fff','#21468b'),
    FI: wrap('<rect width="21" height="15" fill="#fff"/><rect x="6" width="3.5" height="15" fill="#003580"/><rect y="5.7" width="21" height="3.5" fill="#003580"/>'),
    GB: wrap('<rect width="21" height="15" fill="#012169"/><path d="M0 0L21 15M21 0L0 15" stroke="#fff" stroke-width="2.5"/><path d="M0 0L21 15M21 0L0 15" stroke="#c8102e" stroke-width="1.1"/><path d="M10.5 0V15M0 7.5H21" stroke="#fff" stroke-width="4"/><path d="M10.5 0V15M0 7.5H21" stroke="#c8102e" stroke-width="2.2"/>'),
    US: wrap('<rect width="21" height="15" fill="#b22234"/><rect y="2.2" width="21" height="1.5" fill="#fff"/><rect y="5.2" width="21" height="1.5" fill="#fff"/><rect y="8.2" width="21" height="1.5" fill="#fff"/><rect y="11.2" width="21" height="1.5" fill="#fff"/><rect width="9.5" height="8.2" fill="#3c3b6e"/>'),
    FR: v3('#002395','#fff','#ed2939'),
    SG: wrap('<rect width="21" height="7.5" fill="#ef3340"/><rect y="7.5" width="21" height="7.5" fill="#fff"/><circle cx="5" cy="3.8" r="2.2" fill="#fff"/><circle cx="5.9" cy="3.8" r="1.9" fill="#ef3340"/>'),
    JP: wrap('<rect width="21" height="15" fill="#fff"/><circle cx="10.5" cy="7.5" r="4" fill="#bc002d"/>'),
    TR: wrap('<rect width="21" height="15" fill="#e30a17"/><circle cx="8.8" cy="7.5" r="3.6" fill="#fff"/><circle cx="9.8" cy="7.5" r="2.9" fill="#e30a17"/><circle cx="13.5" cy="7.5" r="1.1" fill="#fff"/>'),
    SE: wrap('<rect width="21" height="15" fill="#006aa7"/><rect x="6" width="3" height="15" fill="#fecc00"/><rect y="6" width="21" height="3" fill="#fecc00"/>'),
    CH: wrap('<rect width="21" height="15" fill="#d52b1e"/><rect x="9" y="3" width="3" height="9" fill="#fff"/><rect x="6" y="6" width="9" height="3" fill="#fff"/>'),
    PL: wrap('<rect width="21" height="7.5" fill="#fff"/><rect y="7.5" width="21" height="7.5" fill="#dc143c"/>'),
    CA: wrap('<rect width="5.5" height="15" fill="#d80621"/><rect x="5.5" width="10" height="15" fill="#fff"/><rect x="15.5" width="5.5" height="15" fill="#d80621"/><circle cx="10.5" cy="7.5" r="2.5" fill="#d80621"/>'),
    AU: wrap('<rect width="21" height="15" fill="#012169"/><rect width="9" height="6.5" fill="#012169"/><path d="M4.5 0V6.5M0 3.25H9" stroke="#fff" stroke-width="1.6"/><path d="M4.5 0V6.5M0 3.25H9" stroke="#c8102e" stroke-width=".9"/><circle cx="15.5" cy="5" r="1.2" fill="#fff"/><circle cx="15.5" cy="10.5" r="1.4" fill="#fff"/>'),
    HK: wrap('<rect width="21" height="15" fill="#de2910"/><circle cx="10.5" cy="7.5" r="3.3" fill="none" stroke="#fff" stroke-width="1.6"/>'),
    KR: wrap('<rect width="21" height="15" fill="#fff"/><circle cx="10.5" cy="7.5" r="3.5" fill="#cd2e3a"/><path d="M7 7.5a3.5 3.5 0 0 0 7 0z" fill="#0047a0"/>'),
    AE: wrap('<rect x="5" width="16" height="5" fill="#00732f"/><rect x="5" y="5" width="16" height="5" fill="#fff"/><rect x="5" y="10" width="16" height="5" fill="#111"/><rect width="5.5" height="15" fill="#ff0000"/>'),
    IT: v3('#009246','#fff','#ce2b37'),
    ES: wrap('<rect width="21" height="3.8" fill="#aa151b"/><rect y="3.8" width="21" height="7.4" fill="#f1bf00"/><rect y="11.2" width="21" height="3.8" fill="#aa151b"/>'),
    AT: h3('#ed2939','#fff','#ed2939'),
    BR: wrap('<rect width="21" height="15" fill="#009c3b"/><polygon points="10.5,2 18.5,7.5 10.5,13 2.5,7.5" fill="#ffdf00"/><circle cx="10.5" cy="7.5" r="2.7" fill="#002776"/>'),
    MULTI: wrap('<rect width="21" height="15" fill="#1e293b"/><circle cx="7" cy="7.5" r="3.2" fill="#10b981"/><circle cx="14" cy="7.5" r="3.2" fill="#38bdf8" opacity="0.85"/>'),
    AUTO: wrap('<rect width="21" height="15" fill="#0f172a"/><circle cx="10.5" cy="7.5" r="4.5" fill="none" stroke="#38bdf8" stroke-width="1.2"/><path d="M6 7.5H15M10.5 3V12" stroke="#38bdf8" stroke-width="1"/>')
  };
  return map[cc] || map.AUTO;
}

/* Custom In-UI Dropdown Manager (ZERO native OS select) */
const DDS = {};
function mountDD(id, options, value, onChange){
  const el = document.getElementById('dd-' + id);
  if (!el) return;
  DDS[id] = { options, value, onChange };
  renderDD(id);
}
function renderDD(id){
  const el = document.getElementById('dd-' + id);
  const cfg = DDS[id];
  if (!el || !cfg) return;
  const cur = cfg.options.find(o => o.value === cfg.value) || cfg.options[0] || { value: '', label: '—' };
  const btnHtml = '<button type="button" class="m3-dd-btn" onclick="toggleDD(\\''+id+'\\', event)">'
    + '<span class="m3-dd-val">' + (cur.icon || '') + '<span>' + cur.label + '</span></span>' + CHEV_SVG + '</button>';
  const optsHtml = cfg.options.map(o => {
    const on = o.value === cur.value ? ' on' : '';
    const vEsc = String(o.value).replace(/\\\\/g,'\\\\\\\\').replace(/'/g,"\\\\'");
    return '<button type="button" class="m3-dd-opt'+on+'" onclick="pickDD(\\''+id+'\\', \\''+vEsc+'\\')">'
      + '<span class="m3-dd-opt-l">' + (o.icon || '') + '<span>' + o.label + '</span></span><span class="m3-dd-dot"></span></button>';
  }).join('');
  el.innerHTML = btnHtml + '<div class="m3-dd-panel">' + optsHtml + '</div>';
}
function toggleDD(id, ev){
  if (ev) ev.stopPropagation();
  document.querySelectorAll('.m3-dd.open').forEach(d => { if (d.id !== 'dd-' + id) d.classList.remove('open'); });
  const el = document.getElementById('dd-' + id);
  if (el) el.classList.toggle('open');
}
function pickDD(id, val){
  const cfg = DDS[id];
  if (!cfg) return;
  cfg.value = val;
  const el = document.getElementById('dd-' + id);
  if (el) el.classList.remove('open');
  renderDD(id);
  if (cfg.onChange) cfg.onChange(val);
}
function getDD(id){ return DDS[id] ? DDS[id].value : ''; }
function setDD(id, val, ensureLabel){
  const cfg = DDS[id];
  if (!cfg) return;
  if (!cfg.options.some(o => o.value === val)) {
    cfg.options.push({ value: val, label: ensureLabel || val, icon: svgFlag(val) });
  }
  cfg.value = val;
  renderDD(id);
}
document.addEventListener('click', () => {
  document.querySelectorAll('.m3-dd.open').forEach(d => d.classList.remove('open'));
});

const I18N = {
  fa: {
    tab_dash:'داشبورد', tab_users:'کاربران', tab_scan:'اسکنر', tab_multi:'چندلوکیشن',
    refresh:'بروزرسانی', kpi_users:'کاربران فعال', kpi_traffic:'حجم مصرفی', kpi_pool:'استخر پروکسی', kpi_core:'هسته و نسخه',
    core_storage:'ذخیره‌سازی', core_panel:'مسیر مدیریت', core_sub:'مسیر اشتراک', kpi_reqs:'ریکوئست روزانه ورکر', core_req_total:'کل ریکوئست ثبت‌شده پنل', core_bot:'ربات رسمی تلگرام', core_tg:'کانال پشتیبانی',
    clients_title:'دانلود کلاینت‌های پیشنهادی', orb_test:'تست', orb_vip:'نامحدود',
    opt_studio:'ظاهر، تم‌ها و تنظیمات فونت', th_palette:'انتخاب تم مدرن', th_layout:'سبک رابط کاربری', th_font:'فونت رابط کاربری', th_fs:'اندازه فونت',
    create_user:'ایجاد کاربر', scan_start:'اسکن مخازن زنده', scan_hint:'آی‌پی‌های تمیز زنده از مخازن رسمی دریافت و به صورت لیست تعاملی نمایش داده می‌شوند.',
    multi_desc:'کشورهای دلخواه را انتخاب کنید؛ تمامی کشورهای انتخابی به‌صورت دقیق و بدون حذف وارد اشتراک می‌شوند.',
    multi_create:'ساخت کاربر چندلوکیشن', multi_save:'ذخیره پیش‌فرض پنل', multi_nodes:'نودهای زنده کشورهای انتخابی',
    menu_title:'مرکز کنترل MiLiOS', ps_title:'تنظیمات جامع MiLiOS', hg_title:'راهنمای جامع MiLiOS', opt_settings:'تنظیمات جامع پنل', opt_help:'راهنمای جامع (۶ بخش)', guide:'راهنما', opt_lang:'زبان رابط کاربری', opt_tgproxy:'وب‌پروکسی تلگرام (MTProto)',
    opt_backup:'بکاپ و بازیابی دیتابیس', opt_pass:'تغییر رمز عبور پنل', opt_upd:'بررسی و آپدیت هسته',
    open:'باز کردن', change:'تغییر', check:'بررسی',
    ut_info:'مشخصات', ut_net:'شبکه', ut_proxy:'پروکسی', ut_route:'مسیریابی', sanction_title:'تحریم‌شکن (ProxyIP هوشمند)', sanction_mode:'حالت خروج تحریم‌شکن', u_dns_preset:'DNS تحریم‌شکن کاربر', u_custom_dns:'آدرس DNS یا DoH اختصاصی', bypass_ir_title:'بایپس سایت‌های ایرانی (Direct IR)', bypass_ir_desc:'سایت‌های داخلی مستقیم و سرویس‌های تحریمی از نود خارجی', ut_adv:'پیشرفته', orb_swarm:'میلی سوام', orb_multi:'چندلوکیشن', orb_edge:'فقط لبه', orb_smart:'پلیسمنت', orb_stealth:'عبور هوشمند', orb_turbo:'پرقدرت', scan_ping:'تست پینگ همه', scan_apply_panel:'اعمال ۱۰ برتر به پنل', scan_apply_users:'اعمال به همه کاربران', scan_copy_all:'کپی همه', stealth_title:'عبور هوشمند (MiLi Stealth)', stealth_preset:'پروفایل آماده عبور هوشمند', stealth_val:'مقدار اختصاصی (قابل ویرایش)', stealth_note:'اتصال مستقیم روی pages.dev بدون نیاز به دامنه شخصی (فقط روی پورت‌های TLS اعمال می‌شود).',
    u_name:'نام کاربری', u_proto:'پروتکل', u_limit:'حجم مجاز (GB · 0 نامحدود)', u_exp:'انقضا (روز · 0 نامحدود)',
    u_country:'کشور / چندلوکیشن اشتراک', u_ports:'پورت‌های انتخاب‌شده', u_ports_tls:'پورت‌های TLS (کلیک برای انتخاب)',
    u_ports_http:'پورت‌های بدون TLS (HTTP)', u_proxyip:'ProxyIP اختصاصی (اختیاری)',
    rnd_proxy_cc:'تصادفی با انتخاب کشور', pick_cc_hint:'روی پرچم کشور کلیک کنید تا ProxyIP زنده همان کشور انتخاب شود:',
    u_cleanips:'لیست آی‌پی‌های تمیز کاربر', rnd_clean:'تصادفی', u_note:'یادداشت', u_nodes_cnt:'تعداد نود (0 = خودکار)',
    cancel:'انصراف', save:'ذخیره',
    tgp_title:'وب‌پروکسی تلگرام (MTProto)', loading:'در حال دریافت وضعیت...',
    tgp_intro:'پروکسی اختصاصی MTProto روی همین ورکر کلودفلر ساخته می‌شود و مستقیماً به دیتاسنترهای تلگرام متصل می‌گردد.',
    tgp_name:'نام پروکسی', tgp_secret:'سکرت (۳۲ کاراکتر هگزا)', tgp_rnd:'تولید سکرت تصادفی', tgp_create:'ساخت و فعال‌سازی',
    tgp_status:'وضعیت پروکسی', tgp_reset:'صفر کردن آمار', delete:'حذف', tgp_traffic:'حجم کل', tgp_today:'ریکوئست امروز',
    tgp_total:'کل ریکوئست', tgp_online:'اتصال زنده', copy:'کپی', tgp_link:'لینک اتصال رسمی تلگرام (t.me/webproxy)',
    copy_link:'کپی لینک', tgp_connect:'اتصال مستقیم در تلگرام', tgp_page:'صفحه اشتراک', tgp_health:'تست سلامت',
    bkp_title:'بکاپ و بازیابی دیتابیس', bkp_exp_desc:'خروجی کامل JSON شامل تمام کاربران، تنظیمات و وب‌پروکسی تلگرام.',
    bkp_download:'دانلود فایل بکاپ JSON', bkp_imp_desc:'فایل بکاپ JSON را انتخاب یا جای‌گذاری کرده و بازیابی بزنید.',
    bkp_pick:'انتخاب فایل بکاپ (.json)', bkp_restore:'وارد کردن و بازیابی بکاپ', pass_new:'رمز عبور جدید',
    upd_cur:'نسخه فعلی', upd_lat:'آخرین نسخه', upd_apply:'اعمال آپدیت خودکار روی کلودفلر',
    sub:'ساب', status:'وضعیت', edit:'ویرایش', more:'ابزارها', active:'فعال', disabled:'غیرفعال', copied:'کپی شد', region:'منطقه', upd_ready:'نسخه جدید آماده است', upd_btn:'آپدیت', core_d1_ops:'عملیات دیتابیس امروز (D1)', core_global_api:'API همگام‌سازی آی‌پی تمیز میلی (سراسری)', core_auto_prune:'حذف خودکار آی‌پی‌های مرده از ساب', core_auto_heal:'جایگزینی خودکار پروکسی خراب (Self-Heal)', btn_sweep_dead:'پاکسازی آنی', quarantine_unit:'قرنطینه', scanning_lbl:'در حال اسکن...', toast_prune_on:'حذف خودکار آی‌پی‌های مرده فعال شد', toast_prune_off:'حذف خودکار آی‌پی‌های مرده غیرفعال شد', toast_heal_on:'جایگزینی خودکار پروکسی خراب فعال شد', toast_heal_off:'جایگزینی خودکار پروکسی خراب غیرفعال شد', toast_sweep_done:'اسکن انجام شد', toast_sweep_alive:'سالم', toast_sweep_dead:'مرده قرنطینه شد', toast_sweep_err:'خطا در اسکن سلامت', pl_title:'منطقه خروج ورکر (سطح پنل · Placement)', pl_desc:'منطقه خروج پیش‌فرض کل ورکر را یک‌بار در سطح پنل تعیین کنید؛ برای کاربران در حالت خودکار (AUTO) اعمال می‌شود و در انتخاب کشور کاربر تکرار نمی‌شود.', pl_egress_lbl:'منطقه خروج پیش‌فرض ورکر (Egress)', pl_save_egress:'ذخیره منطقه خروج ورکر پنل', pl_smart_title:'مکان‌یابی هوشمند کلودفلر (Smart / Targeted Placement)', pl_mode_lbl:'حالت Placement', pl_dc_lbl:'دیتاسنتر هدف', pl_apply_cf:'اعمال Placement روی کلودفلر', grp_info:'هویت و سهمیه کاربر', tag_basic:'پایه', u_note_ph:'یادداشت اختیاری برای این کاربر', grp_ports:'پورت‌های اتصال', grp_clean:'آی‌پی‌های تمیز کاربر', tag_clean:'دستی + آنلاین', btn_add_list:'افزودن به لیست', u_online_pool_t:'استخر آنلاین آی‌پی تمیز میلی (زنده)', u_online_pool_d:'دریافت خودکار آی‌پی‌های تمیز زنده هنگام آپدیت ساب', u_online_src:'منابع استخر آنلاین', u_online_url:'لینک متنی دلخواه', u_api_sync_t:'API همگام‌سازی آی‌پی تمیز', u_api_sync_d:'همگام‌سازی اختصاصی آی‌پی‌های تمیز این کاربر در ساب', btn_fetch_api_ips:'دریافت زنده آی‌پی تمیز میلی', grp_country:'کشور و خروجی', tag_loc:'لوکیشن', u_sticky_t:'آی‌پی ثابت خروجی (Sticky Exit IP)', u_sticky_d:'ثابت ماندن آی‌پی و کشور خروجی کاربر در طول اتصال', grp_proxyip:'ProxyIP چندلوکیشن', u_proxyip_lbl:'آدرس ProxyIP (با پورت و تگ کشور اختیاری)', btn_add:'افزودن', grp_chain:'زنجیره پروکسی (SOCKS5 / HTTP)', tag_opt:'اختیاری', u_chain_mode:'حالت زنجیره', u_chain_addr:'آدرس دستی پروکسی', u_chain_cc:'کشور پروکسی زنده', btn_chain_live:'تست و دریافت زنده', btn_chain_auto:'هوشمند خودکار', btn_clear:'پاک‌سازی', grp_filter:'فیلتر محتوا و امنیت', tag_prot:'حفاظت', rt_adblock_t:'مسدودسازی تبلیغات (MiLi AdBlock)', rt_adblock_d:'حذف تبلیغات اپ‌های اندروید، سایت‌ها و یوتیوب', rt_porn_t:'فیلتر محتوای بزرگسالان + SafeSearch', rt_porn_d:'مسدودسازی سایت‌های غیراخلاقی، DNS خانواده و SafeSearch', rt_malware_t:'مسدودسازی فیشینگ و بدافزار (Malware)', rt_malware_d:'مسدودسازی دامنه‌های آلوده و فیشینگ', grp_netroute:'مسیرهای شبکه و کشور', rt_lan_t:'عبور مستقیم شبکه محلی (LAN / Private)', rt_lan_d:'اتصال مستقیم به مودم، روتر و شبکه داخلی', rt_ai_t:'هدایت اجباری هوش مصنوعی و تحریمی', rt_ai_d:'عبور اجباری Gemini، ChatGPT و سرویس‌های تحریمی از پروکسی', rt_sniff_t:'شنود هوشمند دامنه (Domain Sniffer)', rt_sniff_d:'تشخیص دقیق دامنه واقعی روی HTTP/TLS/QUIC', grp_leak:'ضدنشت و خودترمیمی', tag_stab:'پایداری', rt_quic_t:'مسدودسازی QUIC (UDP 443)', rt_quic_d:'جلوگیری از نشت UDP و افزایش پایداری مرورگر', rt_webrtc_t:'مسدودسازی نشت WebRTC / STUN', rt_webrtc_d:'بستن پورت‌های STUN برای جلوگیری از لو رفتن آی‌پی واقعی', rt_prune_t:'حذف خودکار آی‌پی‌های مرده از ساب', rt_prune_d:'پاکسازی آی‌پی‌های ازکارافتاده با پشتیبانی آی‌پی مادر', rt_heal_t:'جایگزینی خودکار پروکسی خراب', rt_heal_d:'تعویض خودکار پروکسی خراب با نود سالم در پس‌زمینه', grp_transport:'لایه انتقال و مسیرها', u_sni_lbl:'Custom SNI (اختیاری)', grp_anticensor:'ضدفیلترینگ و رمزنگاری', adv_tfo_d:'شتاب‌دهنده آپلود/دانلود و پایداری اتصال', adv_frag_d:'تکه‌تکه کردن ClientHello برای عبور از فیلترینگ', adv_ech_d:'رمزنگاری SNI در اتصال‌های TLS', adv_meta_ech_t:'تمپلیت ECH هسته‌های جدید (Meta)', adv_meta_ech_d:'تولید نودها با تنظیمات بومی ech-opts', adv_xpad_t:'پدینگ ضد‌فینگرپرینت XHTTP (xPadding)', adv_xpad_d:'افزودن پدینگ تصادفی برای عبور بهتر XHTTP از DPI', adv_xpad_bytes:'بازه بایت پدینگ (xPaddingBytes)', grp_helpers:'موتورهای کمکی', tag_sys:'سیستم', adv_nat64_t:'موتور کمکی NAT64 میلی', adv_nat64_d:'تبدیل هوشمند IPv4 به IPv6 در خطای اتصال (هماهنگ با سپر AI)', adv_cpu_t:'محافظت Free CPU میلی', adv_cpu_d:'جلوگیری از خطای 1102 در پلن رایگان برای کاربران پرمصرف', ui_select_lbl:'انتخاب رابط کاربری (پنل + صفحه وضعیت کاربر)', ui_classic_title:'رابط کاربری اصلی (MiLiOS Classic)', ui_classic_desc:'طراحی سبک و سریع اصلی با ۶ تم کلاسیک و ۳ چیدمان قابل انتخاب', ui_classic_tag:'اصلی', ui_flagship_desc:'موتور فنری ۶۰ فریم، نوار پایین موبایل، نوار کناری دسکتاپ و DigitRoll', ui_flagship_tag:'ثانویه', ui_flagship_themes:'تم‌های اختصاصی رابط کاربری ثانویه (Flagship M3E)', hg_t_dash:'۱. داشبورد', hg_t_users:'۲. کاربران', hg_t_adv:'۳. پیشرفته', hg_t_net:'۴. NAT64 و اسکنر', hg_t_sec:'۵. استتار و آپدیت', hg_t_fix:'۶. رفع خطاها', hg_got_it:'متوجه شدم', cfm_title:'تایید عملیات', cfm_msg:'آیا از انجام این عملیات مطمئن هستید؟', cfm_ok:'تایید و اجرا', tag_mesh20:'۲۰ کشور هوشمند', u_proxy_mesh_lbl:'انتخاب کشور(های) ProxyIP هوشمند (تکی یا چندتایی با پرچم)', mesh_dd_auto:'خودکار (استخر هوشمند ۲۰ کشور)', mesh_dd_selected:'کشور انتخاب‌شده', mesh_all_20:'همه ۲۰ کشور', mesh_empty_hint:'استخر هوشمند ۲۰ کشور فعال است — برای انتخاب تکی یا چندتایی از منوی بالا استفاده کنید'
  },
  en: {
    tab_dash:'Dashboard', tab_users:'Users', tab_scan:'Scanner', tab_multi:'Multi-Location',
    refresh:'Refresh', kpi_users:'Active Users', kpi_traffic:'Total Traffic', kpi_pool:'Proxy Pool', kpi_core:'Core & Version',
    core_storage:'Storage', core_panel:'Panel Path', core_sub:'Sub Path', kpi_reqs:'Daily Worker Requests', core_req_total:'Total Panel Requests', core_bot:'Official Telegram Bot', core_tg:'Support Channel',
    clients_title:'Recommended Client Apps', orb_test:'Test', orb_vip:'Unlimited',
    opt_studio:'Themes, UI Style & Font Studio', th_palette:'Modern Theme Preset', th_layout:'UI Layout Style', th_font:'Font Family', th_fs:'Font Size',
    create_user:'New User', scan_start:'Scan Live Sources', scan_hint:'Live clean Cloudflare endpoints fetched from upstream sources as an interactive list.',
    multi_desc:'Select desired countries; every selected country is guaranteed dedicated nodes in subscriptions.',
    multi_create:'Create Multi-Location User', multi_save:'Save Panel Default', multi_nodes:'Live Nodes for Selected Countries',
    menu_title:'MiLiOS Control Center', ps_title:'MiLiOS Panel Settings', hg_title:'MiLiOS Complete Guide', opt_settings:'Panel Settings Studio', opt_help:'Complete Guide (6 Tabs)', guide:'Guide', opt_lang:'Interface Language', opt_tgproxy:'Telegram WebProxy (MTProto)',
    opt_backup:'Backup & Restore DB', opt_pass:'Change Admin Password', opt_upd:'Check & Update Core',
    open:'Open', change:'Change', check:'Check',
    ut_info:'Profile', ut_net:'Network', ut_proxy:'Proxy', ut_route:'Routing', sanction_title:'Anti-Sanction Engine', sanction_mode:'Exit Routing Mode', u_dns_preset:'User Anti-Sanction DNS', u_custom_dns:'Custom DNS / DoH URL', bypass_ir_title:'Bypass Domestic IR Sites', bypass_ir_desc:'Direct domestic traffic, route sanctioned apps via foreign proxy', ut_adv:'Advanced', orb_swarm:'MiLi-Swarm', orb_multi:'Multi-Loc', orb_edge:'Edge Only', orb_smart:'Placement', orb_stealth:'Stealth', orb_turbo:'Turbo', scan_ping:'Ping All', scan_apply_panel:'Apply Top 10 Panel', scan_apply_users:'Apply All Users', scan_copy_all:'Copy All', stealth_title:'MiLi Stealth Engine', stealth_preset:'Ready Stealth Profile', stealth_val:'Custom Profile Value', stealth_note:'Direct pages.dev connection without a custom domain (TLS ports only).',
    u_name:'Username', u_proto:'Protocol', u_limit:'Quota (GB · 0 Unlimited)', u_exp:'Expiry (Days · 0 Never)',
    u_country:'Subscription Country / Multi', u_ports:'Selected Ports', u_ports_tls:'TLS Ports (Tap to toggle)',
    u_ports_http:'Non-TLS Ports (HTTP)', u_proxyip:'Custom ProxyIP (Optional)',
    rnd_proxy_cc:'Random by Country', pick_cc_hint:'Tap a country flag to fetch a live ProxyIP from that region:',
    u_cleanips:'User Clean IP List', rnd_clean:'Random', u_note:'Note', u_nodes_cnt:'Node Count (0 = Auto)',
    cancel:'Cancel', save:'Save',
    tgp_title:'Telegram WebProxy (MTProto)', loading:'Loading status...',
    tgp_intro:'Creates a dedicated MTProto-over-WebSocket proxy on this Worker connected directly to Telegram DCs.',
    tgp_name:'Proxy Name', tgp_secret:'Secret (32 hex chars)', tgp_rnd:'Random Secret', tgp_create:'Create & Activate',
    tgp_status:'Proxy Status', tgp_reset:'Reset Stats', delete:'Delete', tgp_traffic:'Total Traffic', tgp_today:'Requests Today',
    tgp_total:'Total Requests', tgp_online:'Live Sessions', copy:'Copy', tgp_link:'Official Telegram Link (t.me/webproxy)',
    copy_link:'Copy Link', tgp_connect:'Connect in Telegram', tgp_page:'Share Page', tgp_health:'Health Check',
    bkp_title:'Backup & Restore Database', bkp_exp_desc:'Full JSON export containing users, panel settings, and Telegram WebProxy.',
    bkp_download:'Download JSON Backup', bkp_imp_desc:'Choose a JSON backup file or paste JSON below to restore.',
    bkp_pick:'Choose Backup File (.json)', bkp_restore:'Import & Restore Backup', pass_new:'New Password (min 6 chars)',
    upd_cur:'Current Version', upd_lat:'Latest Version', upd_apply:'Apply 1-Click Cloudflare Update',
    sub:'Sub', status:'Status', edit:'Edit', more:'Tools', active:'Active', disabled:'Disabled', copied:'Copied', region:'Region', upd_ready:'New version available', upd_btn:'Update', core_d1_ops:'Today DB Ops (D1)', core_global_api:'MiLi Clean IP Sync API (Global)', core_auto_prune:'Auto-Prune Dead IPs from Sub', core_auto_heal:'Auto-Heal Dead Proxy (Self-Heal)', btn_sweep_dead:'Sweep Now', quarantine_unit:'quarantined', scanning_lbl:'Scanning...', toast_prune_on:'Auto-prune dead IPs enabled', toast_prune_off:'Auto-prune dead IPs disabled', toast_heal_on:'Auto-heal dead proxy enabled', toast_heal_off:'Auto-heal dead proxy disabled', toast_sweep_done:'Sweep finished', toast_sweep_alive:'alive', toast_sweep_dead:'dead quarantined', toast_sweep_err:'Health sweep failed', pl_title:'Worker Egress Region (Panel · Placement)', pl_desc:'Set the default Worker egress region once at panel level; applies to AUTO users without repeating per user.', pl_egress_lbl:'Default Worker Egress Region', pl_save_egress:'Save Panel Worker Egress', pl_smart_title:'Cloudflare Placement (Smart / Targeted)', pl_mode_lbl:'Placement Mode', pl_dc_lbl:'Target Datacenter', pl_apply_cf:'Apply Placement on Cloudflare', grp_info:'User Identity & Quota', tag_basic:'Basic', u_note_ph:'Optional note for this user', grp_ports:'Connection Ports', grp_clean:'User Clean IPs', tag_clean:'Manual + Live', btn_add_list:'Add to List', u_online_pool_t:'MiLi Live Clean IP Pool', u_online_pool_d:'Automatically fetch live clean IPs on subscription update', u_online_src:'Online Pool Sources', u_online_url:'Custom Plain-Text URL', u_api_sync_t:'Clean IP Sync API', u_api_sync_d:'Dedicated clean IP sync endpoint for this user subscription', btn_fetch_api_ips:'Fetch Live MiLi Clean IPs', grp_country:'Country & Egress', tag_loc:'Location', u_sticky_t:'Sticky Exit IP', u_sticky_d:'Keep the user exit IP and country consistent across sessions', grp_proxyip:'Multi-Location ProxyIP', u_proxyip_lbl:'ProxyIP Address (optional port & country tag)', btn_add:'Add', grp_chain:'Proxy Chain (SOCKS5 / HTTP)', tag_opt:'Optional', u_chain_mode:'Chain Mode', u_chain_addr:'Manual Proxy Address', u_chain_cc:'Live Proxy Country', btn_chain_live:'Test & Fetch Live', btn_chain_auto:'Auto Smart', btn_clear:'Clear', grp_filter:'Content Filter & Security', tag_prot:'Shield', rt_adblock_t:'Ad Blocker (MiLi AdBlock)', rt_adblock_d:'Block Android app ads, web trackers, and video ads', rt_porn_t:'Adult Content Filter + SafeSearch', rt_porn_d:'Block adult domains, enforce Family DNS & SafeSearch', rt_malware_t:'Phishing & Malware Blocker', rt_malware_d:'Block malicious and phishing domains', grp_netroute:'Network & Country Routes', rt_lan_t:'Direct Local Network (LAN / Private)', rt_lan_d:'Direct connection to router, modem, and local subnet', rt_ai_t:'Force Proxy for AI & Sanctioned Apps', rt_ai_d:'Always route Gemini, ChatGPT, and sanctioned services via proxy', rt_sniff_t:'Domain Sniffer', rt_sniff_d:'Detect real target domains over HTTP/TLS/QUIC', grp_leak:'Leak Guard & Self-Healing', tag_stab:'Stability', rt_quic_t:'Block QUIC (UDP 443)', rt_quic_d:'Prevent UDP leaks and improve browser stability', rt_webrtc_t:'Block WebRTC / STUN Leaks', rt_webrtc_d:'Block STUN ports to prevent real IP exposure', rt_prune_t:'Auto-Prune Dead IPs from Sub', rt_prune_d:'Remove dead IPs automatically with Mother-IP fallback', rt_heal_t:'Auto-Heal Dead Proxy', rt_heal_d:'Replace failed proxies with healthy nodes in background', grp_transport:'Transport & Paths', u_sni_lbl:'Custom SNI (Optional)', grp_anticensor:'Anti-DPI & Encryption', adv_tfo_d:'Accelerate upload/download and connection stability', adv_frag_d:'Split TLS ClientHello packets to bypass DPI', adv_ech_d:'Encrypt SNI inside TLS handshakes', adv_meta_ech_t:'Modern Core ECH Template (Meta)', adv_meta_ech_d:'Generate nodes with native ech-opts configuration', adv_xpad_t:'XHTTP Anti-Fingerprint Padding (xPadding)', adv_xpad_d:'Add random padding for stronger XHTTP DPI evasion', adv_xpad_bytes:'Padding Byte Range (xPaddingBytes)', grp_helpers:'Helper Engines', tag_sys:'System', adv_nat64_t:'MiLi NAT64 Helper Engine', adv_nat64_d:'Smart IPv4-to-IPv6 fallback on connection errors (AI Shield synced)', adv_cpu_t:'MiLi Free CPU Guard', adv_cpu_d:'Prevent Cloudflare 1102 errors on Free plan for heavy users', ui_select_lbl:'Select Interface Mode (Panel + User Status Page)', ui_classic_title:'Primary UI (MiLiOS Classic)', ui_classic_desc:'Fast lightweight classic design with 6 themes and 3 layouts', ui_classic_tag:'Primary', ui_flagship_desc:'60fps spring motion, mobile bottom bar, desktop rail & DigitRoll', ui_flagship_tag:'Secondary', ui_flagship_themes:'Secondary UI Exclusive Themes (Flagship M3E)', hg_t_dash:'1. Dashboard', hg_t_users:'2. Users', hg_t_adv:'3. Advanced', hg_t_net:'4. NAT64 & Scanner', hg_t_sec:'5. Stealth & OTA', hg_t_fix:'6. Troubleshooting', hg_got_it:'Got it', cfm_title:'Confirm Action', cfm_msg:'Are you sure you want to proceed?', cfm_ok:'Confirm & Run', tag_mesh20:'20 Smart Countries', u_proxy_mesh_lbl:'Select Smart ProxyIP Country(ies) (Single or Multi with Flags)', mesh_dd_auto:'Auto (20-Country Smart Pool)', mesh_dd_selected:'countries selected', mesh_all_20:'All 20 Countries', mesh_empty_hint:'20-country smart pool is active — use the dropdown above to pick one or multiple countries'
  }
};

const STATE = {
  lang: localStorage.getItem('mili_lang') || 'fa',
  users: [],
  pool: [],
  multiSet: new Set(['DE','NL','FI','GB','US']),
  cleanChips: [],
  proxyChips: [],
  scannedItems: [],
  scanKind: 'ipv4',
  tgp: {}
};

function t(k){ return (I18N[STATE.lang] && I18N[STATE.lang][k]) || I18N.en[k] || k; }

function applyLang(){
  document.documentElement.lang = STATE.lang;
  document.documentElement.dir = STATE.lang === 'fa' ? 'rtl' : 'ltr';
  const lb = document.getElementById('langBtn'); if (lb) lb.textContent = STATE.lang === 'fa' ? 'EN' : 'FA';
  const dl = document.getElementById('drawerLangTxt'); if (dl) dl.textContent = STATE.lang === 'fa' ? 'فارسی' : 'English';
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (key) el.textContent = t(key);
  });
  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    const key = el.getAttribute('data-i18n-ph');
    if (key) el.setAttribute('placeholder', t(key));
  });
  const db = document.getElementById('deadPruneBadge');
  if (db) {
    const cnt = Number(db.dataset.count || 0);
    db.textContent = cnt + ' ' + t('quarantine_unit');
  }
  renderUsers();
  renderMultiGrid();
  if (typeof renderProxyChips === 'function') renderProxyChips();
  if (window.__miliMotion && window.__miliMotion.syncAllPills) {
    requestAnimationFrame(() => window.__miliMotion.syncAllPills());
  }
}
function toggleLang(){ STATE.lang = STATE.lang === 'fa' ? 'en' : 'fa'; localStorage.setItem('mili_lang', STATE.lang); applyLang(); }

function toast(msg){
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(window.__tt);
  window.__tt = setTimeout(() => el.classList.remove('show'), 2400);
}
function cp(text){ if (text) navigator.clipboard.writeText(text).then(() => toast(t('copied'))).catch(() => {}); }

async function api(path, opts = {}){
  const r = await fetch(path, { headers: { 'Content-Type': 'application/json', ...(opts.headers || {}) }, ...opts });
  const raw = await r.text().catch(() => '');
  try {
    const j = JSON.parse(raw);
    if (!r.ok && !j.error) j.error = 'HTTP ' + r.status;
    return j;
  } catch {
    const clean = raw.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 120);
    return { ok: false, error: 'HTTP ' + r.status + (clean ? ' — ' + clean : '') };
  }
}
function fmtBytes(b){
  b = Number(b) || 0;
  if (b < 1024) return b + ' B';
  if (b < 1048576) return (b / 1024).toFixed(1) + ' KB';
  if (b < 1073741824) return (b / 1048576).toFixed(2) + ' MB';
  return (b / 1073741824).toFixed(2) + ' GB';
}

/* Fluid Modal Open from Trigger Button -> Center */
function openModal(id, ev){
  const bg = document.getElementById(id);
  if (!bg) return;
  const card = bg.querySelector('.modal-card');
  if (card) {
    let cx = innerWidth / 2, cy = innerHeight / 2;
    if (ev && ev.currentTarget && ev.currentTarget.getBoundingClientRect) {
      const rect = ev.currentTarget.getBoundingClientRect();
      cx = rect.left + rect.width / 2; cy = rect.top + rect.height / 2;
    } else if (window.__lastPt) { cx = window.__lastPt.x; cy = window.__lastPt.y; }
    card.style.setProperty('--ox', Math.round(cx - innerWidth / 2) + 'px');
    card.style.setProperty('--oy', Math.round(cy - innerHeight / 2) + 'px');
  }
  requestAnimationFrame(() => {
    bg.classList.add('open');
    if (window.__miliMotion) {
      window.__miliMotion.bindSheets();
      window.__miliMotion.syncModalBodyClass();
      setTimeout(() => window.__miliMotion.syncAllPills(), 40);
    }
  });
}
function closeModal(id){
  const bg = document.getElementById(id);
  if (bg) bg.classList.remove('open');
  if (window.__miliMotion) window.__miliMotion.syncModalBodyClass();
}
function bgClose(ev, id){ if (ev.target && ev.target.id === id) closeModal(id); }

const TAB_ORDER = ['dash', 'users', 'scan', 'multi'];
let __prevTab = 'dash';
function switchTab(tab){
  const prevIdx = TAB_ORDER.indexOf(__prevTab);
  const nextIdx = TAB_ORDER.indexOf(tab);
  const isRtl = document.documentElement.dir !== 'ltr';
  const dir = nextIdx >= prevIdx ? (isRtl ? -12 : 12) : (isRtl ? 12 : -12);
  __prevTab = tab;
  document.querySelectorAll('.dock-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
  document.querySelectorAll('.win').forEach(w => {
    const on = w.id === 'win-' + tab;
    if (on) w.style.setProperty('--tab-dx', dir + 'px');
    w.classList.toggle('active', on);
  });
  if (window.__miliMotion) requestAnimationFrame(() => window.__miliMotion.syncAllPills());
  if (tab === 'multi') updateMultiPreview();
}

/* Appearance, Themes & Font Studio */
const THEME_BG = {
  obsidian:'#0b0d12', oled:'#000000', slate:'#0a101d', dusk:'#151110', frost:'#f4f6f9', sand:'#fbf6ee',
  'flagship-amoled':'#000000', 'flagship-tonal':'#0b0e18', 'flagship-ember':'#100c0b', 'flagship-daylight':'#f3f6fb'
};
function openThemeModal(ev){ syncAppearanceUI(); openModal('themeModal', ev); }
function syncAppearanceUI(){
  const th = document.documentElement.getAttribute('data-theme') || 'obsidian';
  const ui = document.documentElement.getAttribute('data-ui') || 'expressive';
  const fn = document.documentElement.getAttribute('data-font') || 'vazirmatn';
  const fs = localStorage.getItem('mili_fs') || '13.5px';
  document.querySelectorAll('#themeSwatches .swatch, #flagshipSwatches .swatch').forEach(b => b.classList.toggle('on', b.dataset.th === th));
  document.querySelectorAll('#uiModes button').forEach(b => b.classList.toggle('btn-prim', b.dataset.ui === ui));
  const flBtn = document.getElementById('uiFlagshipBtn');
  if (flBtn) flBtn.classList.toggle('on', ui === 'flagship');
  const clBtn = document.getElementById('uiClassicBtn');
  if (clBtn) clBtn.classList.toggle('on', ui !== 'flagship');
  setDD('fontSelect', fn);
  setDD('fsSelect', fs);
}
function selectPrimaryUi(){
  const clUi = localStorage.getItem('mili_classic_ui') || 'expressive';
  setUiMode(clUi === 'flagship' ? 'expressive' : clUi);
}
function setTheme(name){
  if (!THEME_BG[name]) name = 'obsidian';
  const isFlTheme = name.startsWith('flagship-');
  document.documentElement.setAttribute('data-theme', name);
  localStorage.setItem('mili_theme', name);
  if (isFlTheme) localStorage.setItem('mili_flagship_theme', name);
  else localStorage.setItem('mili_classic_theme', name);
  const meta = document.getElementById('themeMeta');
  if (meta) meta.content = THEME_BG[name];
  const curUi = document.documentElement.getAttribute('data-ui') || 'expressive';
  const payload = { theme: name, ui_mode: curUi };
  if (isFlTheme && curUi !== 'flagship') {
    document.documentElement.setAttribute('data-ui', 'flagship');
    localStorage.setItem('mili_ui', 'flagship');
    payload.ui_mode = 'flagship';
  } else if (!isFlTheme && curUi === 'flagship') {
    const clUi = localStorage.getItem('mili_classic_ui') || 'expressive';
    const nextUi = clUi === 'flagship' ? 'expressive' : clUi;
    document.documentElement.setAttribute('data-ui', nextUi);
    localStorage.setItem('mili_ui', nextUi);
    payload.ui_mode = nextUi;
  }
  if (payload.ui_mode !== 'flagship') {
    document.querySelectorAll('.m3-pill-ind').forEach(el => el.remove());
  }
  syncAppearanceUI();
  if (window.__miliMotion) {
    requestAnimationFrame(() => window.__miliMotion.syncAllPills());
    window.__miliMotion.syncModalBodyClass();
  }
  api('/api/settings', { method: 'POST', body: JSON.stringify(payload) });
}
function setUiMode(mode){
  document.documentElement.setAttribute('data-ui', mode);
  localStorage.setItem('mili_ui', mode);
  if (mode !== 'flagship') localStorage.setItem('mili_classic_ui', mode);
  const curTh = document.documentElement.getAttribute('data-theme') || 'obsidian';
  const payload = { ui_mode: mode, theme: curTh };
  if (mode === 'flagship' && !curTh.startsWith('flagship-')) {
    const flTh = localStorage.getItem('mili_flagship_theme') || 'flagship-amoled';
    document.documentElement.setAttribute('data-theme', flTh);
    localStorage.setItem('mili_theme', flTh);
    const meta = document.getElementById('themeMeta');
    if (meta) meta.content = THEME_BG[flTh] || '#000000';
    payload.theme = flTh;
  } else if (mode !== 'flagship' && curTh.startsWith('flagship-')) {
    const clTh = localStorage.getItem('mili_classic_theme') || 'obsidian';
    document.documentElement.setAttribute('data-theme', clTh);
    localStorage.setItem('mili_theme', clTh);
    const meta = document.getElementById('themeMeta');
    if (meta) meta.content = THEME_BG[clTh] || '#0b0d12';
    payload.theme = clTh;
  }
  if (mode !== 'flagship') {
    document.querySelectorAll('.m3-pill-ind').forEach(el => el.remove());
  }
  syncAppearanceUI();
  if (window.__miliMotion) {
    requestAnimationFrame(() => {
      window.__miliMotion.syncAllPills();
      window.__miliMotion.syncModalBodyClass();
      if (mode === 'flagship') window.__miliMotion.staggerBento();
    });
  }
  api('/api/settings', { method: 'POST', body: JSON.stringify(payload) });
}
function setFontFamily(f){ document.documentElement.setAttribute('data-font', f); localStorage.setItem('mili_font', f); }
function setFontSize(sz){ document.documentElement.style.setProperty('--fs', sz); localStorage.setItem('mili_fs', sz); }

/* Dashboard & Users */
async function loadAll(){
  const [ov, us, pl] = await Promise.all([api('/api/overview'), api('/api/users'), api('/api/proxy-pool?country=ALL')]);
  if (ov.ok) {
    const st = ov.stats || {};
    const actU = ov.active_users ?? st.active_users ?? 0;
    const totU = ov.total_users ?? st.total_users ?? 0;
    const totBytes = ov.total_traffic_bytes ?? ov.total_used_bytes ?? st.total_used_bytes ?? 0;
    const rawDailyReq = ov.daily_requests ?? st.daily_requests ?? 0;
    const dailyLim = ov.daily_limit_requests ?? st.daily_limit_requests ?? 100000;
    const rawTotalReq = ov.total_requests ?? st.total_requests ?? 0;
    STATE.maxReqToday = Math.max(STATE.maxReqToday || 0, rawDailyReq);
    STATE.maxReqTotal = Math.max(STATE.maxReqTotal || 0, rawTotalReq);
    const dailyReq = STATE.maxReqToday;
    const totalReq = STATE.maxReqTotal;
    const reqPct = Math.min(100, Math.round((dailyReq / Math.max(1, dailyLim)) * 100));
    const fmtK = (n) => n >= 1000000 ? (n / 1000000).toFixed(2) + 'M' : (n >= 1000 ? (n / 1000).toFixed(1) + 'K' : String(n));
    const roll = (id, v) => {
      const el = document.getElementById(id);
      if (!el) return;
      if (window.__miliMotion) window.__miliMotion.rollValue(el, v);
      else el.textContent = String(v);
    };
    roll('kpiUsers', String(actU));
    document.getElementById('kpiUserSub').textContent = actU + ' / ' + totU;
    roll('kpiTraffic', fmtBytes(totBytes));
    document.getElementById('kpiDbBadge').textContent = String(ov.storage || 'D1').toUpperCase();
    roll('kpiPing', (ov.latency_ms ?? 1) + ' ms');
    document.getElementById('kpiColo').textContent = ov.colo || 'EDGE';
    roll('kpiReqs', fmtK(dailyReq));
    const rbEl = document.getElementById('kpiReqBar');
    if (rbEl) {
      rbEl.style.width = Math.max(2, reqPct) + '%';
      rbEl.style.background = dailyReq >= 90000 ? 'var(--bad)' : (dailyReq >= 70000 ? 'var(--warn)' : '');
    }
    const rcEl = document.getElementById('kpiReqCard');
    if (rcEl) rcEl.style.borderColor = dailyReq >= 90000 ? 'rgba(239,68,68,.75)' : '';
    const rpEl = document.getElementById('kpiReqPct');
    if (rpEl) rpEl.textContent = reqPct + '% / 100K';
    const reEl = document.getElementById('kpiReqEq');
    if (reEl) reEl.textContent = fmtK(totalReq) + ' total';
    const rtEl = document.getElementById('stReqTotal');
    if (rtEl) rtEl.textContent = fmtK(totalReq) + (ov.cf_live ? ' (CF Live)' : ' req');
    const d1R = ov.d1_reads || 0, d1W = ov.d1_writes || 0;
    const d1Row = document.getElementById('stD1Row');
    const d1Ops = document.getElementById('stD1Ops');
    if (d1Row && d1Ops && (d1R > 0 || d1W > 0)) {
      d1Row.style.display = '';
      d1Ops.textContent = fmtK(d1R) + ' Read / ' + fmtK(d1W) + ' Write';
    }
    document.getElementById('stStorage').textContent = String(ov.storage || 'D1').toUpperCase();
    const gApiOn = ov.settings && (ov.settings.allow_preferred_api === '1' || ov.settings.allow_preferred_api === 'yes');
    const gApiSw = document.getElementById('swGlobalApi');
    if (gApiSw) gApiSw.classList.toggle('on', Boolean(gApiOn));
    const pruneOn = !ov.settings || ov.settings.auto_prune_dead !== '0';
    const pruneSw = document.getElementById('swAutoPruneDead');
    if (pruneSw) pruneSw.classList.toggle('on', pruneOn);
    const healOn = !ov.settings || ov.settings.auto_heal_proxy !== '0';
    const healSw = document.getElementById('swAutoHealProxy');
    if (healSw) healSw.classList.toggle('on', healOn);
    refreshDeadBadge();
    if (ov.settings && ov.settings.worker_egress_region) setDD('panelWkRegion', ov.settings.worker_egress_region);
    document.getElementById('hdrSub').textContent = 'v${PANEL_VERSION} · ' + (ov.colo || 'EDGE');
  }
  if (pl.ok) {
    STATE.pool = pl.entries || pl.items || [];
    if (window.__miliMotion) window.__miliMotion.rollValue(document.getElementById('kpiPool'), String(STATE.pool.length)); else document.getElementById('kpiPool').textContent = String(STATE.pool.length);
    const regs = (pl.regions || []).slice(0, 6).join(' · ');
    if (regs) document.getElementById('kpiRegions').textContent = regs;
  }
  if (us.ok) { STATE.users = us.users || []; renderUsers(); }
  updateMultiPreview();
}

function renderUsers(){
  const grid = document.getElementById('userGrid');
  if (!grid) return;
  if (!STATE.users.length) {
    grid.innerHTML = '<div class="kv-card" style="text-align:center;color:var(--muted)">No users yet</div>';
    return;
  }
  const doRender = () => { grid.innerHTML = STATE.users.map(u => {
    const subUrl = ORIGIN + SUB_PATH + '/' + encodeURIComponent(u.username);
    const clashUrl = subUrl + '?format=clash';
    const singUrl = subUrl + '?format=singbox';
    const statusUrl = ORIGIN + '/status/' + encodeURIComponent(u.username);
    const pct = u.limit_gb > 0 ? Math.min(100, Math.round((u.used_bytes / (u.limit_gb * 1073741824)) * 100)) : 6;
    const rawCc = u.proxy_country || 'AUTO';
    const regionLabel = rawCc.startsWith('MULTI:') ? 'MULTI (' + rawCc.slice(6).split(',').length + ')' : rawCc;
    let extra = {};
    try { extra = JSON.parse(u.extra_cfg || '{}') || {}; } catch {}
    const dmBadge = (extra.dial_mode_enabled ? '<span class="pill">Stealth</span>' : '') + (extra.sticky_ip ? '<span class="pill">Fixed IP</span>' : '');
    return \`<div class="ucard" data-uid="\${u.username}">
      <div class="u-head">
        <div>
          <div class="u-name">\${u.username}</div>
          <div class="u-path">\${SUB_PATH}/\${u.username}</div>
        </div>
        <span class="pill \${u.is_active ? '' : 'danger'}">\${u.is_active ? t('active') : t('disabled')}</span>
      </div>
      <div class="u-meta">
        <span>\${fmtBytes(u.used_bytes)} / \${u.limit_gb > 0 ? u.limit_gb + ' GB' : '∞'}</span>
        <span>\${u.expiry_ts > 0 ? new Date(u.expiry_ts).toISOString().split('T')[0] : '∞'}</span>
      </div>
      <div class="u-bar"><i style="width:\${pct}%"></i></div>
      <div class="u-tags">
        <span class="pill">\${(u.protocol || 'both').toUpperCase()}</span>
        <span class="pill cyan">\${svgFlag(rawCc)}<span>\${regionLabel}</span></span>
        \${dmBadge}
      </div>
      <div class="u-acts4">
        <button class="btn sm btn-prim" type="button" onclick="cp('\${subUrl}')">\${t('sub')}</button>
        <button class="btn sm" type="button" onclick="cp('\${clashUrl}')">Clash</button>
        <button class="btn sm" type="button" onclick="cp('\${singUrl}')">Singbox</button>
        <a class="btn sm" href="\${statusUrl}" target="_blank" rel="noopener">\${t('status')}</a>
      </div>
      <div class="u-acts2">
        <button class="btn sm" type="button" onclick="openUserModal('\${u.uuid}', event)">\${t('edit')}</button>
        <button class="btn sm" type="button" onclick="this.closest('.ucard').querySelector('.u-more').classList.toggle('open')">\${t('more')}</button>
      </div>
      <div class="u-more">
        <div class="u-acts2">
          <button class="btn sm" type="button" onclick="cp('\${u.uuid}')">UUID</button>
          <button class="btn sm" type="button" onclick="toggleUserActive('\${u.uuid}', \${u.is_active ? 0 : 1})">\${u.is_active ? t('disabled') : t('active')}</button>
          <button class="btn sm" type="button" onclick="resetUserTraffic('\${u.uuid}')">Reset Traffic</button>
          <button class="btn sm btn-danger" type="button" onclick="deleteUser('\${u.uuid}')">\${t('delete')}</button>
        </div>
      </div>
    </div>\`;
  }).join(''); };
  if (window.__miliMotion) window.__miliMotion.flipList(grid, doRender, 'data-uid');
  else doRender();
}

/* 4-Tab User Studio Helpers */
function switchUserTab(tab){
  document.querySelectorAll('#uTabs .u-tab').forEach(b => b.classList.toggle('on', b.dataset.utab === tab));
  document.querySelectorAll('#userModal .u-pane').forEach(p => p.classList.toggle('on', p.id === 'upane-' + tab));
  if (window.__miliMotion) requestAnimationFrame(() => window.__miliMotion.syncPill(document.getElementById('uTabs'), '.u-tab.on'));
}
function genRandomUuid(){
  if (crypto.randomUUID) document.getElementById('uUuidField').value = crypto.randomUUID();
}
function toggleGrp(btn){
  const grp = btn && btn.closest('.u-grp');
  if (grp) grp.classList.toggle('open');
}
function toggleSwitch(swId, boxId, force){
  const sw = document.getElementById(swId);
  const box = document.getElementById(boxId);
  if (!sw) return;
  const on = typeof force === 'boolean' ? force : !sw.classList.contains('on');
  sw.classList.toggle('on', on);
  if (window.__miliMotion) window.__miliMotion.pulse(sw.closest('.sw-row') || sw);
  if (box) box.style.display = on ? (box.classList.contains('form-grid') ? 'grid' : 'flex') : 'none';
}
function toggleDialMode(force){
  toggleSwitch('swDialMode', 'dmBody', force);
  const card = document.getElementById('stealthCard');
  const sw = document.getElementById('swDialMode');
  if (card && sw) card.classList.toggle('on', sw.classList.contains('on'));
}
function renderDialPresets(){
  mountDD('uStealthPreset', DIAL_MODE_PRESETS.map(p => ({ value: p, label: p })), DIAL_MODE_PRESETS[0], val => {
    const inp = document.getElementById('uDialMode');
    if (inp) inp.value = val;
  });
}
function syncStealthFromInput(){
  const cur = (document.getElementById('uDialMode').value || '').trim();
  if (DIAL_MODE_PRESETS.includes(cur)) setDD('uStealthPreset', cur);
}
function highlightDialPreset(){ syncStealthFromInput(); }
function renderPortChips(){
  const tlsBox = document.getElementById('tlsPortsGrid');
  const httpBox = document.getElementById('httpPortsGrid');
  if (tlsBox) tlsBox.innerHTML = TLS_PORTS_LIST.map(p => \`<button type="button" class="port-chip" data-port="\${p}" onclick="togglePortChip(\${p})">\${p}</button>\`).join('');
  if (httpBox) httpBox.innerHTML = HTTP_PORTS_LIST.map(p => \`<button type="button" class="port-chip" data-port="\${p}" onclick="togglePortChip(\${p})">\${p}</button>\`).join('');
}
function syncPortChipsFromInput(){
  const set = new Set((document.getElementById('uPorts').value || '').split(/[\\s,]+/).map(s => Number(s.trim())).filter(Boolean));
  document.querySelectorAll('.port-chip').forEach(b => b.classList.toggle('on', set.has(Number(b.dataset.port))));
}
function togglePortChip(p){
  const cur = (document.getElementById('uPorts').value || '').split(/[\\s,]+/).map(s => Number(s.trim())).filter(Boolean);
  const idx = cur.indexOf(p);
  if (idx >= 0) cur.splice(idx, 1); else cur.push(p);
  document.getElementById('uPorts').value = cur.join(',');
  syncPortChipsFromInput();
}

function renderProxyCcPicker(){
  const grid = document.getElementById('proxyCcGrid');
  if (!grid) return;
  grid.innerHTML = REGIONS.map(([cc, name]) => \`
    <button type="button" class="cc-pick-btn" title="\${name}" onclick="fetchRandomProxyByCountry('\${cc}')">
      \${svgFlag(cc)}<span>\${cc}</span>
    </button>
  \`).join('');
}
function toggleProxyCountryPicker(force){
  const box = document.getElementById('proxyCcPicker');
  if (!box) return;
  const open = typeof force === 'boolean' ? force : !box.classList.contains('open');
  box.classList.toggle('open', open);
}
function getMeshCountryName(cc){
  const code = String(cc || '').toUpperCase();
  const row = PROXY_MESH_COUNTRIES.find(r => r[0] === code);
  if (!row) return code;
  return STATE.lang === 'fa' ? row[1] : row[2];
}
function getSelectedProxyMeshSet(){
  const set = new Set();
  for (const item of STATE.proxyChips) {
    const m = String(item || '').trim().match(/^mesh:([A-Za-z]{2})(?:#([A-Za-z]{2}))?$/i);
    if (m) set.add((m[2] || m[1]).toUpperCase());
  }
  return set;
}
function toggleProxyMeshDD(ev){
  if (ev) ev.stopPropagation();
  const dd = document.getElementById('dd-uProxyMesh');
  if (!dd) return;
  const wasOpen = dd.classList.contains('open');
  document.querySelectorAll('.m3-dd.open').forEach(x => x.classList.remove('open'));
  if (!wasOpen) { renderProxyMeshDD(); dd.classList.add('open'); }
}
function toggleProxyMeshCc(cc){
  const code = String(cc || '').toUpperCase();
  const token = 'mesh:' + code + '#' + code;
  const idx = STATE.proxyChips.findIndex(x => String(x || '').trim().toUpperCase().startsWith('MESH:' + code));
  if (idx >= 0) STATE.proxyChips.splice(idx, 1);
  else STATE.proxyChips.push(token);
  renderProxyChips();
  renderProxyMeshDD();
}
function selectAllProxyMesh(){
  const nonMesh = STATE.proxyChips.filter(x => !/^mesh:[A-Za-z]{2}/i.test(String(x || '').trim()));
  const allMesh = PROXY_MESH_COUNTRIES.map(r => 'mesh:' + r[0] + '#' + r[0]);
  STATE.proxyChips = [...allMesh, ...nonMesh];
  renderProxyChips();
  renderProxyMeshDD();
}
function clearProxyMesh(){
  STATE.proxyChips = STATE.proxyChips.filter(x => !/^mesh:[A-Za-z]{2}/i.test(String(x || '').trim()));
  renderProxyChips();
  renderProxyMeshDD();
}
function renderProxyMeshDD(){
  const valEl = document.getElementById('uProxyMeshVal');
  const panel = document.getElementById('uProxyMeshPanel');
  const sel = getSelectedProxyMeshSet();
  if (valEl) {
    if (sel.size === 0) {
      valEl.innerHTML = '<span>' + t('mesh_dd_auto') + '</span>';
    } else {
      const codes = Array.from(sel);
      const flags = codes.slice(0, 5).map(c => svgFlag(c)).join('');
      const lbl = codes.length === 1
        ? getMeshCountryName(codes[0]) + ' (' + codes[0] + ')'
        : codes.length + ' ' + t('mesh_dd_selected');
      valEl.innerHTML = '<span class="m3-dd-flags">' + flags + '</span><span>' + lbl + '</span>';
    }
  }
  if (!panel) return;
  const bar = '<div class="m3-dd-multi-bar">'
    + '<button type="button" class="btn sm btn-tonal" onclick="selectAllProxyMesh()">' + t('mesh_all_20') + '</button>'
    + '<button type="button" class="btn sm" onclick="clearProxyMesh()">' + t('btn_clear') + '</button>'
    + '</div>';
  panel.innerHTML = bar + PROXY_MESH_COUNTRIES.map(([cc, faName, enName]) => {
    const on = sel.has(cc) ? ' on' : '';
    const nm = STATE.lang === 'fa' ? faName : enName;
    return \`<button type="button" class="m3-dd-opt\${on}" onclick="toggleProxyMeshCc('\${cc}')">
      <span class="m3-dd-opt-l">\${svgFlag(cc)}<span>\${nm}</span><span class="pill" style="font-size:10px;padding:1px 6px">\${cc}</span></span>
      <span class="m3-dd-chk">\${on ? '<svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>' : ''}</span>
    </button>\`;
  }).join('');
}
function renderProxyChips(){
  const box = document.getElementById('uProxyList');
  renderProxyMeshDD();
  if (!box) return;
  if (!STATE.proxyChips.length) {
    box.innerHTML = '<div style="font-size:11px;color:var(--muted);padding:6px">' + t('mesh_empty_hint') + '</div>';
    return;
  }
  box.innerHTML = STATE.proxyChips.map((item, i) => {
    const parts = item.split('#');
    const addr = parts[0] || item;
    const isMesh = /^mesh:/i.test(addr);
    const meshKey = isMesh ? addr.slice(5).trim().toUpperCase() : '';
    const cc = (parts[1] || (meshKey.length === 2 ? meshKey : 'AUTO')).toUpperCase().slice(0, 2);
    const hasCc = Boolean(parts[1]) || (isMesh && meshKey.length === 2);
    const labelHtml = isMesh
      ? '<span>' + (meshKey.length === 2 ? getMeshCountryName(cc) : 'Smart Mesh') + '</span><span class="pill">' + (hasCc ? cc : 'AUTO') + '</span>'
      : '<span dir="ltr">' + addr + '</span>' + (hasCc ? '<span class="pill">' + cc + '</span>' : '');
    return \`<div class="ui-row">
      <span class="ui-row-main" style="display:flex;align-items:center;gap:6px;direction:inherit;font-family:var(--font)">\${svgFlag(hasCc ? cc : 'AUTO')}\${labelHtml}</span>
      <button class="hdr-ico danger" style="width:26px;height:26px" type="button" onclick="removeProxyChip(\${i})">${SVG.close}</button>
    </div>\`;
  }).join('');
}
function stripCleanPortUi(raw){
  const base = (raw || '').split('#')[0].trim();
  if (!base) return '';
  if (base.startsWith('[')) {
    const end = base.indexOf(']');
    return end > 1 ? base.slice(0, end + 1) : '';
  }
  const fc = base.indexOf(':'), lc = base.lastIndexOf(':');
  if (fc > 0 && fc === lc) return base.slice(0, fc).trim();
  return base;
}
function parseCleanInputList(raw){
  return (raw || '').split(/[\\r\\n,;]+/).map(s => s.trim()).filter(Boolean);
}
function isValidProxyWithPort(entry){
  const addr = (entry || '').split('#')[0].trim();
  if (!addr) return false;
  if (/^mesh:/i.test(addr)) return true;
  if (addr.startsWith('[')) {
    const m = addr.match(/^\\[[^\\]]+\\]:(\\d{1,5})$/);
    return !!(m && Number(m[1]) > 0 && Number(m[1]) <= 65535);
  }
  const idx = addr.lastIndexOf(':');
  if (idx <= 0) return false;
  const port = Number(addr.slice(idx + 1));
  return Number.isInteger(port) && port > 0 && port <= 65535;
}
function parseProxyInputList(raw){
  const items = (raw || '').split(/[\\r\\n,;]+/).map(s => s.trim()).filter(Boolean);
  const valid = [], invalid = [];
  for (const it of items) {
    if (isValidProxyWithPort(it)) valid.push(it);
    else invalid.push(it);
  }
  return { valid, invalid };
}
function addProxyIpChip(){
  const inp = document.getElementById('uProxyIp');
  const { valid, invalid } = parseProxyInputList(inp.value || '');
  if (!valid.length && !invalid.length) return;
  let added = 0;
  for (const v of valid) {
    if (!STATE.proxyChips.includes(v)) { STATE.proxyChips.push(v); added++; }
  }
  inp.value = invalid.join('\\n');
  renderProxyChips();
  if (invalid.length) toast('ProxyIP حتماً باید دارای پورت معتبر باشد (مثلاً ip:443): ' + invalid[0]);
  else if (added > 1) toast('+' + added + ' ProxyIP اضافه شد');
}
function removeProxyChip(i){ STATE.proxyChips.splice(i, 1); renderProxyChips(); }
async function fetchRandomProxyByCountry(cc){
  toast('Fetching ' + cc + ' ProxyIP...');
  const r = await api('/api/random-ips?kind=proxy&country=' + encodeURIComponent(cc) + '&count=1');
  if (!r.ok || !r.ips || !r.ips.length) return toast(r.error || 'No ProxyIP for ' + cc);
  const raw = r.ips[0].split('#')[0].trim();
  const tagged = raw + '#' + cc.toUpperCase();
  if (!STATE.proxyChips.includes(tagged)) STATE.proxyChips.push(tagged);
  renderProxyChips();
  toast('+' + cc + ': ' + raw);
}

const ONLINE_PRESET_ITEMS = [
  { value:'auto_fast', label:'IPv4 پرسرعت (هوشمند)' },
  { value:'cf_top20', label:'برترین ۲۰ IPv4' },
  { value:'cf_top100', label:'استخر گسترده IPv4' },
  { value:'edge_domains', label:'دامنه‌های تمیز لبه' },
  { value:'cf_ipv6', label:'استخر IPv6 تمیز' },
  { value:'custom', label:'لینک دلخواه' }
];
function getSelectedOnlinePresets(){
  const raw = (document.getElementById('uOnlinePresetsVal') && document.getElementById('uOnlinePresetsVal').value) || 'auto_fast';
  const arr = raw.split(',').map(s => s.trim()).filter(Boolean);
  return arr.length ? arr : ['auto_fast'];
}
function setSelectedOnlinePresets(raw){
  const list = Array.from(new Set(String(raw || 'auto_fast').split(/[\\s,]+/).map(s => s.trim()).filter(Boolean)));
  const finalList = list.length ? list : ['auto_fast'];
  const hid = document.getElementById('uOnlinePresetsVal');
  if (hid) hid.value = finalList.join(',');
  renderOnlinePresetChips();
}
function renderOnlinePresetChips(){
  const box = document.getElementById('onlinePresetGrid');
  if (!box) return;
  const sel = new Set(getSelectedOnlinePresets());
  box.innerHTML = ONLINE_PRESET_ITEMS.map(it => \`<button type="button" class="port-chip \${sel.has(it.value) ? 'on' : ''}" onclick="toggleOnlinePresetChip('\${it.value}')">\${it.label}</button>\`).join('');
  const w = document.getElementById('uOnlineCustomWrap');
  if (w) w.style.display = sel.has('custom') ? '' : 'none';
}
function toggleOnlinePresetChip(val){
  const cur = getSelectedOnlinePresets();
  const idx = cur.indexOf(val);
  if (idx >= 0) {
    if (cur.length > 1) cur.splice(idx, 1);
  } else {
    cur.push(val);
  }
  setSelectedOnlinePresets(cur.join(','));
}

function renderCleanChips(){
  const box = document.getElementById('uCleanList');
  if (!STATE.cleanChips.length) {
    const isEdit = Boolean(document.getElementById('uEditUuid') && document.getElementById('uEditUuid').value);
    box.innerHTML = isEdit
      ? '<div style="font-size:11.5px;color:var(--muted);padding:6px">لیست آی‌پی تمیز کاربر خالی است</div>'
      : '<div style="font-size:11.5px;color:var(--muted);padding:6px">خالی = اتصال مستقیم روی دامنه ورکر (پورت 443 در صورت خالی بودن پورت)</div>';
    return;
  }
  box.innerHTML = STATE.cleanChips.map((ip, i) => \`
    <div class="ui-row">
      <span class="ui-row-main">\${ip}</span>
      <button class="hdr-ico danger" style="width:26px;height:26px" type="button" onclick="removeCleanChip(\${i})">${SVG.close}</button>
    </div>
  \`).join('');
}
function addCleanIpChip(){
  const inp = document.getElementById('uCleanInput');
  const items = parseCleanInputList(inp.value || '');
  if (!items.length) return;
  let added = 0;
  for (const val of items) {
    if (!STATE.cleanChips.includes(val)) { STATE.cleanChips.push(val); added++; }
  }
  inp.value = '';
  renderCleanChips();
  if (added > 1) toast('+' + added + ' آی‌پی تمیز اضافه شد');
}
function removeCleanChip(i){ STATE.cleanChips.splice(i, 1); renderCleanChips(); }
async function pickRandomCleanForUser(){
  const r = await api('/api/random-ips?kind=clean&country=DE&count=3');
  if (!r.ok || !r.ips || !r.ips.length) return toast(r.error || 'No IPs found');
  let added = 0;
  for (const rawIp of r.ips) {
    const ip = stripCleanPortUi(rawIp);
    if (ip && !STATE.cleanChips.includes(ip)) { STATE.cleanChips.push(ip); added++; }
  }
  renderCleanChips();
  toast('+' + added + ' آی‌پی تمیز بدون پورت اضافه شد');
}

function syncUserApiEndpoint(){}
function toggleUserApiSwitch(force){
  toggleSwitch('swUserApi', 'userApiBody', force);
  const card = document.getElementById('userApiCard');
  const sw = document.getElementById('swUserApi');
  if (card && sw) card.classList.toggle('on', sw.classList.contains('on'));
  syncUserApiEndpoint();
}
async function fetchOnlineApiIpsToUser(){
  toast('در حال دریافت آی‌پی‌های تمیز از API آنلاین...');
  const r = await api('/api/preferred-ips/fetch-online', { method: 'POST', body: JSON.stringify({ kind: 'ipv4', limit: 12 }) });
  if (!r.ok || !r.ips || !r.ips.length) return toast('پاسخی از API آنلاین دریافت نشد');
  let added = 0;
  for (const rawIp of r.ips) {
    const ip = stripCleanPortUi(rawIp);
    if (ip && !STATE.cleanChips.includes(ip)) { STATE.cleanChips.push(ip); added++; }
  }
  renderCleanChips();
  toast('+' + added + ' آی‌پی تمیز از API آنلاین اضافه شد');
}
async function toggleGlobalPreferredApi(){
  const sw = document.getElementById('swGlobalApi');
  if (!sw) return;
  const nextOn = !sw.classList.contains('on');
  sw.classList.toggle('on', nextOn);
  const r = await api('/api/settings', { method: 'POST', body: JSON.stringify({ allow_preferred_api: nextOn ? '1' : '0' }) });
  if (r.ok) toast(nextOn ? 'API مدیریت آی‌پی تمیز فعال شد' : 'API مدیریت آی‌پی تمیز غیرفعال شد');
  else { sw.classList.toggle('on', !nextOn); toast(r.error || 'Error'); }
}
async function refreshDeadBadge(){
  const b = document.getElementById('deadPruneBadge');
  if (!b) return;
  const r = await api('/api/health/dead');
  if (r.ok) {
    const cnt = (r.totalClean || 0) + (r.totalProxy || 0);
    b.dataset.count = String(cnt);
    b.textContent = cnt + ' ' + t('quarantine_unit');
  }
}
async function toggleAutoPruneDead(){
  const sw = document.getElementById('swAutoPruneDead');
  if (!sw) return;
  const nextOn = !sw.classList.contains('on');
  sw.classList.toggle('on', nextOn);
  const r = await api('/api/settings', { method: 'POST', body: JSON.stringify({ auto_prune_dead: nextOn ? '1' : '0' }) });
  if (r.ok) toast(t(nextOn ? 'toast_prune_on' : 'toast_prune_off'));
  else { sw.classList.toggle('on', !nextOn); toast(r.error || 'Error'); }
}
async function toggleAutoHealProxy(){
  const sw = document.getElementById('swAutoHealProxy');
  if (!sw) return;
  const nextOn = !sw.classList.contains('on');
  sw.classList.toggle('on', nextOn);
  const r = await api('/api/settings', { method: 'POST', body: JSON.stringify({ auto_heal_proxy: nextOn ? '1' : '0' }) });
  if (r.ok) toast(t(nextOn ? 'toast_heal_on' : 'toast_heal_off'));
  else { sw.classList.toggle('on', !nextOn); toast(r.error || 'Error'); }
}
async function runDeadIpSweep(){
  const btn = document.getElementById('btnSweepDead');
  if (btn) { btn.disabled = true; btn.textContent = t('scanning_lbl'); }
  try {
    const r = await api('/api/health/sweep', { method: 'POST', body: JSON.stringify({ maxProbe: 10 }) });
    if (r.ok) {
      toast(t('toast_sweep_done') + ': ' + (r.alive || 0) + ' ' + t('toast_sweep_alive') + ' / ' + (r.dead || 0) + ' ' + t('toast_sweep_dead'));
      refreshDeadBadge();
    } else {
      toast(r.error || t('toast_sweep_err'));
    }
  } finally {
    if (btn) { btn.disabled = false; btn.textContent = t('btn_sweep_dead'); }
  }
}
async function fetchLiveChainProxies(){
  const cc = getDD('uChainCc') || 'AUTO';
  const proto = getDD('uChainProto') || 'socks5';
  const box = document.getElementById('uChainLiveList');
  if (box) box.innerHTML = '<div style="padding:8px;text-align:center;color:var(--muted);font-size:11.5px">در حال تست زنده، اعتبارسنجی و سنجش پینگ پروکسی‌های ' + cc + '...</div>';
  const r = await api('/api/proxy-chain/live?country=' + encodeURIComponent(cc) + '&protocol=' + encodeURIComponent(proto) + '&limit=8');
  if (!r.ok || !r.items || !r.items.length) {
    if (box) box.innerHTML = '<div style="padding:8px;text-align:center;color:var(--muted);font-size:11.5px">در این لحظه نود زنده تاییدشده‌ای برای ' + cc + ' پاسخ نداد؛ می‌توانید کشور دیگری انتخاب کنید یا «فعال‌سازی هوشمند خودکار» را بزنید.</div>';
    return;
  }
  if (box) {
    box.innerHTML = r.items.map(it => {
      const tok = (it.token || r.smart_token || ('smart:' + cc + ':' + proto)).replace(/'/g, '');
      return '<div class="ui-row"><span class="ui-row-main" style="font-size:11px;display:flex;align-items:center;gap:6px"><span class="ping-badge ok">زنده · ' + it.latency_ms + 'ms</span><span>' + it.label + '</span></span><button class="btn sm btn-prim" type="button" data-u="' + tok + '" onclick="pickLiveChainProxy(this.dataset.u)">فعال‌سازی</button></div>';
    }).join('');
  }
  toast(r.alive_count + ' نود زنده تاییدشده (' + cc + ') آماده فعال‌سازی است');
}
function activateAutoHealChain(){
  const cc = getDD('uChainCc') || 'AUTO';
  const proto = getDD('uChainProto') || 'socks5';
  pickLiveChainProxy('smart:' + cc + ':' + proto);
}
function pickLiveChainProxy(tok){
  const inp = document.getElementById('uProxyChain');
  if (!inp) return;
  const cur = inp.value.split(',').map(x => x.trim()).filter(Boolean);
  if (!cur.includes(tok)) cur.push(tok);
  inp.value = cur.join(', ');
  if (getDD('uChainMode') === 'off') setDD('uChainMode', 'ai');
  toast('زنجیره هوشمند خودکار (' + tok + ') روی حالت AI فعال شد');
}
function addSmartMeshProxy(){
  const cc = (getDD('uCountry') || 'DE').replace(/^MULTI:/,'').split(',')[0] || 'DE';
  const tok = (cc === 'AUTO' || cc === 'ALL') ? 'mesh:GLOBAL1' : ('mesh:' + cc);
  if (!STATE.proxyChips.includes(tok)) { STATE.proxyChips.push(tok); renderProxyChips(); toast('+ ' + tok); }
  else {
    const fb = 'mesh:GLOBAL1';
    if (!STATE.proxyChips.includes(fb)) { STATE.proxyChips.push(fb); renderProxyChips(); toast('+ ' + fb); }
  }
}
function openUserModal(uuid, ev){
  const u = uuid ? STATE.users.find(x => x.uuid === uuid) : null;
  let extra = {};
  if (u && u.extra_cfg) { try { extra = JSON.parse(u.extra_cfg) || {}; } catch {} }
  switchUserTab('info');
  toggleProxyCountryPicker(false);
  document.getElementById('uEditUuid').value = u ? u.uuid : '';
  document.getElementById('userModalTitle').textContent = u ? (t('edit') + ': ' + u.username) : t('create_user');
  document.getElementById('uName').value = u ? u.username : 'mili-' + Math.random().toString(36).slice(2, 6);
  const uuidEl = document.getElementById('uUuidField');
  uuidEl.value = u ? u.uuid : (crypto.randomUUID ? crypto.randomUUID() : '');
  uuidEl.readOnly = Boolean(u);
  uuidEl.style.opacity = u ? '0.72' : '1';
  setDD('uProto', u ? u.protocol : 'both');
  document.getElementById('uLimit').value = u ? u.limit_gb : 0;
  const expEl = document.getElementById('uExp');
  const initExp = u ? (u.expiry_ts > 0 ? Math.max(0, Math.round((u.expiry_ts - Date.now()) / 86400000)) : 0) : 0;
  expEl.value = initExp;
  expEl.dataset.origExp = String(initExp);
  setDD('uCountry', u ? (u.proxy_country || 'AUTO') : 'AUTO');
  document.getElementById('uPorts').value = u ? (u.ports || '') : '';
  syncPortChipsFromInput();
  document.getElementById('uProxyIp').value = '';
  STATE.proxyChips = u && u.custom_proxy_ip ? u.custom_proxy_ip.split(/[\\n,]+/).map(s => s.trim()).filter(Boolean) : [];
  renderProxyChips();
  document.getElementById('uNote').value = u ? (u.note || '') : '';
  if (document.getElementById('uCleanInput')) document.getElementById('uCleanInput').value = '';
  STATE.cleanChips = u && u.clean_ips ? u.clean_ips.split(/[\\n,]+/).map(s => s.trim()).filter(Boolean) : [];
  renderCleanChips();

  // dialMode & Advanced (Create User starts cleanly from zero; Edit User preserves exact saved nature)
  const isPagesHost = location.hostname.endsWith('.pages.dev');
  const dmOn = u ? (typeof extra.dial_mode_enabled === 'boolean' ? extra.dial_mode_enabled : isPagesHost) : false;
  document.getElementById('uDialMode').value = extra.dial_mode || 'Decoy222.auto.chatgpt.com';
  toggleDialMode(dmOn);
  toggleUserApiSwitch(u ? extra.api_enabled === true : false);
  highlightDialPreset();

  setDD('uFp', extra.fp || 'chrome');
  setDD('uAlpn', extra.alpn || 'http/1.1');
  document.getElementById('uWsPath').value = extra.ws_path || '/?ed=2048';
  document.getElementById('uXhPath').value = (extra.xh_path || extra.xhttp_path) || '/xhttp/';
  toggleSwitch('swTfo', null, u ? extra.tcp_fast_open !== false : false);
  toggleSwitch('swStickyIp', null, u ? extra.sticky_ip === true : false);
  toggleSwitch('swAdBlock', null, u ? extra.adblock_enabled === true : false);
  toggleSwitch('swAntiSanction', 'sanctionBody', u ? extra.anti_sanction !== false : false);
  setDD('uSanctionMode', extra.anti_sanction_mode || 'smart');
  setDD('uDnsPreset', extra.dns_preset || 'smart_anti_sanction');
  document.getElementById('uCustomDns').value = extra.custom_dns || '';
  document.getElementById('uCustomDnsWrap').style.display = (extra.dns_preset === 'custom') ? '' : 'none';
  toggleSwitch('swRtBypassIr', null, u ? extra.bypass_ir !== false : true);
  toggleSwitch('swRtBypassLan', null, u ? extra.route_bypass_lan !== false : true);
  toggleSwitch('swRtBlockQuic', null, u ? extra.route_block_quic !== false : true);
  toggleSwitch('swRtBlockWebrtc', null, u ? extra.route_block_webrtc !== false : true);
  toggleSwitch('swRtBlockMalware', null, u ? extra.route_block_malware !== false : true);
  toggleSwitch('swRtSniffer', null, u ? extra.route_sniffer !== false : true);
  toggleSwitch('swRtForceAi', null, u ? extra.route_force_ai !== false : true);
  toggleSwitch('swRtBlockPorn', null, u ? extra.block_porn === true : false);
  toggleSwitch('swRtAutoPrune', null, u ? extra.auto_prune_dead !== false : true);
  toggleSwitch('swRtAutoHeal', null, u ? extra.auto_heal_proxy !== false : true);
  setDD('uChainMode', extra.proxy_chain_mode || 'off');
  document.getElementById('uProxyChain').value = extra.proxy_chain || '';
  document.getElementById('uNodeCount').value = extra.node_count || 0;
  document.getElementById('uSni').value = extra.sni || '';
  toggleSwitch('swFrag', 'fragOpts', u ? u.fragment_enabled === 1 : false);
  document.getElementById('uFragLen').value = extra.fragment_len || '10-20';
  document.getElementById('uFragInt').value = extra.fragment_interval || '10-20';
  toggleSwitch('swEch', 'echOpts', u ? u.ech_enabled === 1 : false);
  document.getElementById('uEchDom').value = extra.ech_domain || '';
  document.getElementById('uEchDoh').value = (extra.ech_doh && !String(extra.ech_doh).includes('://223.')) ? extra.ech_doh : 'https://cloudflare-dns.com/dns-query';
  toggleSwitch('swNat64', null, extra.nat64_enabled === true);
  toggleSwitch('swFreeCpu', null, extra.free_cpu === true);
  toggleSwitch('swOnlineIp', 'onlineIpOpts', extra.online_ip_enabled === true);
  setSelectedOnlinePresets(extra.online_ip_preset || 'auto_fast');
  document.getElementById('uOnlineUrl').value = extra.online_ip_url || '';
  toggleSwitch('swXpad', 'xpadOpts', extra.xpadding_enabled === true);
  document.getElementById('uXpadBytes').value = extra.xpadding_bytes || '100-1000';
  toggleSwitch('swMetaEch', null, extra.meta_ech_template === true);

  openModal('userModal', ev);
}

async function saveUser(){
  const editUuid = document.getElementById('uEditUuid').value;
  const existingU = editUuid ? STATE.users.find(x => x.uuid === editUuid) : null;
  let prevExtra = {};
  if (existingU && existingU.extra_cfg) { try { prevExtra = JSON.parse(existingU.extra_cfg) || {}; } catch {} }
  const extra_cfg = JSON.stringify({
    ...prevExtra,
    ...(editUuid ? {} : { manual_zero: true }),
    dial_mode_enabled: document.getElementById('swDialMode').classList.contains('on'),
    api_enabled: document.getElementById('swUserApi').classList.contains('on'),
    dial_mode: document.getElementById('uDialMode').value.trim() || 'Decoy222.auto.chatgpt.com',
    fp: getDD('uFp') || 'chrome',
    alpn: getDD('uAlpn') || 'http/1.1',
    ws_path: document.getElementById('uWsPath').value.trim() || '/?ed=2048',
    xh_path: document.getElementById('uXhPath').value.trim() || '/xhttp/',
    xh_mode: 'stream-one',
    tcp_fast_open: document.getElementById('swTfo').classList.contains('on'),
    anti_sanction: document.getElementById('swAntiSanction').classList.contains('on'),
    anti_sanction_mode: getDD('uSanctionMode') || 'smart',
    dns_preset: getDD('uDnsPreset') || 'smart_anti_sanction',
    custom_dns: document.getElementById('uCustomDns').value.trim(),
    bypass_ir: document.getElementById('swRtBypassIr').classList.contains('on'),
    proxy_chain_mode: getDD('uChainMode') || 'off',
    proxy_chain: document.getElementById('uProxyChain').value.trim(),
    node_count: Number(document.getElementById('uNodeCount').value) || 0,
    sni: document.getElementById('uSni').value.trim(),
    fragment_len: document.getElementById('uFragLen').value.trim() || '10-20',
    fragment_interval: document.getElementById('uFragInt').value.trim() || '10-20',
    sticky_ip: document.getElementById('swStickyIp').classList.contains('on'),
    adblock_enabled: document.getElementById('swAdBlock').classList.contains('on'),
    block_porn: document.getElementById('swRtBlockPorn').classList.contains('on'),
    route_bypass_lan: document.getElementById('swRtBypassLan').classList.contains('on'),
    route_block_quic: document.getElementById('swRtBlockQuic').classList.contains('on'),
    route_block_webrtc: document.getElementById('swRtBlockWebrtc').classList.contains('on'),
    route_block_malware: document.getElementById('swRtBlockMalware').classList.contains('on'),
    route_sniffer: document.getElementById('swRtSniffer').classList.contains('on'),
    route_force_ai: document.getElementById('swRtForceAi').classList.contains('on'),
    auto_prune_dead: document.getElementById('swRtAutoPrune').classList.contains('on'),
    auto_heal_proxy: document.getElementById('swRtAutoHeal').classList.contains('on'),
    yt_adfree_exit: document.getElementById('swAdBlock').classList.contains('on'),
    nat64_enabled: document.getElementById('swNat64').classList.contains('on'),
    ech_domain: document.getElementById('uEchDom').value.trim(),
    ech_doh: document.getElementById('uEchDoh').value.trim() || 'https://cloudflare-dns.com/dns-query',
    free_cpu: document.getElementById('swFreeCpu').classList.contains('on'),
    online_ip_enabled: document.getElementById('swOnlineIp').classList.contains('on'),
    online_ip_preset: getSelectedOnlinePresets().join(','),
    online_ip_url: document.getElementById('uOnlineUrl').value.trim(),
    xpadding_enabled: document.getElementById('swXpad').classList.contains('on'),
    xpadding_bytes: document.getElementById('uXpadBytes').value.trim() || '100-1000',
    meta_ech_template: document.getElementById('swMetaEch').classList.contains('on')
  });
  const parsedProxyText = parseProxyInputList((document.getElementById('uProxyIp').value || ''));
  if (parsedProxyText.invalid.length) {
    return toast('ProxyIP حتماً باید دارای پورت معتبر باشد (مثلاً ip:443): ' + parsedProxyText.invalid[0]);
  }
  const expEl = document.getElementById('uExp');
  const expChanged = !editUuid || String(expEl.value) !== String(expEl.dataset.origExp || '');
  const payload = {
    username: document.getElementById('uName').value.trim(),
    uuid: editUuid ? undefined : (document.getElementById('uUuidField').value.trim() || undefined),
    protocol: getDD('uProto') || 'both',
    limit_gb: Number(document.getElementById('uLimit').value) || 0,
    ...(expChanged ? { expiry_days: Number(expEl.value) || 0 } : {}),
    proxy_country: getDD('uCountry') || 'AUTO',
    ports: document.getElementById('uPorts').value.trim(),
    custom_proxy_ip: Array.from(new Set([...STATE.proxyChips, ...parsedProxyText.valid])).join('\\n'),
    clean_ips: Array.from(new Set([...STATE.cleanChips, ...parseCleanInputList((document.getElementById('uCleanInput') && document.getElementById('uCleanInput').value) || '')])).join('\\n'),
    fragment_enabled: document.getElementById('swFrag').classList.contains('on') ? 1 : 0,
    ech_enabled: document.getElementById('swEch').classList.contains('on') ? 1 : 0,
    extra_cfg,
    note: document.getElementById('uNote').value.trim()
  };
  const r = await api(editUuid ? '/api/users/' + editUuid : '/api/users', {
    method: editUuid ? 'PUT' : 'POST',
    body: JSON.stringify(payload)
  });
  if (r.ok) { closeModal('userModal'); toast(t('save')); loadAll(); }
  else toast(r.error || 'Error');
}

let PENDING_CFM_FN = null;
function openConfirmDialog({ title, msg, sub, okText, warn, onConfirm }, ev){
  PENDING_CFM_FN = onConfirm || null;
  const m = document.getElementById('confirmActionModal');
  if (m) m.classList.toggle('warn-mode', !!warn);
  const tEl = document.getElementById('cfmTitle'); if (tEl) tEl.textContent = title || 'تایید عملیات';
  const mEl = document.getElementById('cfmMsg'); if (mEl) mEl.textContent = msg || 'آیا مطمئن هستید؟';
  const sEl = document.getElementById('cfmSub'); if (sEl) sEl.textContent = sub || '';
  const bEl = document.getElementById('cfmOkBtn');
  if (bEl) {
    bEl.textContent = okText || 'تایید';
    bEl.className = warn ? 'btn sm btn-prim' : 'btn sm btn-danger';
  }
  openModal('confirmActionModal', ev);
}
async function execConfirmedAction(){
  const fn = PENDING_CFM_FN;
  PENDING_CFM_FN = null;
  closeModal('confirmActionModal');
  if (typeof fn === 'function') await fn();
}

async function quickAutoUser(preset, btnEl){
  const ring = btnEl ? btnEl.querySelector('.orb-ring') : null;
  if (ring) {
    if (ring.classList.contains('spinning')) return;
    ring.classList.add('spinning');
  }
  const spinWait = new Promise(res => setTimeout(res, 1000));
  const [r] = await Promise.all([
    api('/api/users/quick', { method: 'POST', body: JSON.stringify({ preset: preset || 'multi' }) }).catch(e => ({ ok: false, error: e.message })),
    spinWait
  ]);
  if (ring) ring.classList.remove('spinning');
  if (r && r.ok && r.user) {
    if (btnEl && ring) {
      const drop = document.createElement('span');
      drop.className = 'orb-droplet';
      const c = ring.style.getPropertyValue('--orb-c') || 'var(--accent)';
      drop.style.setProperty('--orb-c', c);
      btnEl.appendChild(drop);
      setTimeout(() => drop.remove(), 600);
    }
    STATE.dripUuid = r.user.uuid;
    toast(r.user.username + ' ساخته شد');
    setTimeout(async () => {
      await loadAll();
      setTimeout(() => { STATE.dripUuid = null; }, 1200);
    }, 340);
  } else {
    toast((r && r.error) || 'خطا در ساخت کاربر', true);
  }
}

function toggleUserActive(uuid, val, ev){
  const u = (STATE.users || []).find(x => x.uuid === uuid);
  const uname = u ? u.username : uuid.slice(0, 8);
  const label = val ? 'فعال‌سازی' : 'غیرفعال‌سازی';
  openConfirmDialog({
    title: label + ' کاربر',
    msg: 'آیا از ' + label + ' کاربر «' + uname + '» مطمئن هستید؟',
    sub: val ? 'اتصال و لینک اشتراک کاربر دوباره فعال می‌شود.' : 'اتصال کاربر تا زمان فعال‌سازی مجدد قطع خواهد شد.',
    okText: 'بله، ' + label,
    warn: true,
    onConfirm: async () => {
      const r = await api('/api/users/' + uuid, { method: 'PUT', body: JSON.stringify({ is_active: val }) });
      if (r.ok) { toast(label + ' انجام شد'); loadAll(); }
    }
  }, ev);
}

function resetUserTraffic(uuid, ev){
  const u = (STATE.users || []).find(x => x.uuid === uuid);
  const uname = u ? u.username : uuid.slice(0, 8);
  openConfirmDialog({
    title: 'صفر کردن مصرف ترافیک',
    msg: 'آیا مطمئن هستید حجم مصرفی کاربر «' + uname + '» صفر شود؟',
    sub: 'شمارنده مصرف این کاربر به 0 B بازنشانی می‌شود.',
    okText: 'بله، ریست شود',
    warn: true,
    onConfirm: async () => {
      const r = await api('/api/users/' + uuid, { method: 'PUT', body: JSON.stringify({ used_bytes: 0 }) });
      if (r.ok) { toast('مصرف کاربر ریست شد'); loadAll(); }
    }
  }, ev);
}

function deleteUser(uuid, ev){
  const u = (STATE.users || []).find(x => x.uuid === uuid);
  const uname = u ? u.username : uuid.slice(0, 8);
  openConfirmDialog({
    title: 'تایید حذف کاربر',
    msg: 'آیا از حذف کامل کاربر «' + uname + '» مطمئن هستید؟',
    sub: 'این عملیات غیرقابل بازگشت است و لینک اشتراک کاربر از کار می‌افتد.',
    okText: 'بله، حذف شود',
    warn: false,
    onConfirm: async () => {
      const r = await api('/api/users/' + uuid, { method: 'DELETE' });
      if (r.ok) { toast('کاربر «' + uname + '» حذف شد'); loadAll(); }
    }
  }, ev);
}

/* Live Scanner + Live Ping Test + Ready Quick Actions */
function renderScannedList(){
  const list = document.getElementById('scanList');
  document.getElementById('scanCount').textContent = String(STATE.scannedItems.length);
  if (!STATE.scannedItems.length) {
    list.innerHTML = '<div style="padding:14px;text-align:center;color:var(--muted)">No endpoints returned</div>';
    return;
  }
  list.innerHTML = STATE.scannedItems.map(item => {
    const ms = item.ms;
    let badge = '<span class="ping-badge">--</span>';
    if (typeof ms === 'number') {
      if (item.ok && ms < 9000) {
        const cls = ms < 130 ? 'ok' : (ms < 280 ? 'mid' : 'bad');
        badge = \`<span class="ping-badge \${cls}">\${ms}ms</span>\`;
      } else {
        badge = '<span class="ping-badge bad">FAIL</span>';
      }
    }
    const safeAddr = item.address.replace(/'/g, '');
    return \`<div class="ui-row">
      <span class="ui-row-main">\${safeAddr}</span>
      <div class="ui-row-acts">
        \${badge}
        <button class="btn sm" type="button" onclick="cp('\${safeAddr}')">\${t('copy')}</button>
        <button class="btn sm btn-prim" type="button" onclick="addScannedIp('\${safeAddr}')">+</button>
      </div>
    </div>\`;
  }).join('');
}

async function runLiveScanner(){
  const list = document.getElementById('scanList');
  list.innerHTML = '<div style="padding:14px;text-align:center;color:var(--muted)">Scanning...</div>';
  const kind = getDD('scanKind') || 'ipv4';
  STATE.scanKind = kind;
  const r = await api('/api/sources/fetch-live', { method: 'POST', body: JSON.stringify({ kind, count: 35 }) });
  const ips = r.ips || [];
  STATE.scannedItems = ips.map(address => ({ address, ok: null, ms: null }));
  renderScannedList();
}

async function pingScannedIps(){
  if (!STATE.scannedItems.length) { await runLiveScanner(); if (!STATE.scannedItems.length) return; }
  const btn = document.getElementById('btnScanPing');
  if (btn) btn.disabled = true;
  toast('Testing latency...');
  const sample = STATE.scannedItems.slice(0, 20).map(x => x.address);
  const r = await api('/api/scanner/ping', { method: 'POST', body: JSON.stringify({ addresses: sample }) });
  if (btn) btn.disabled = false;
  if (!r.ok || !r.results) return toast(r.error || 'Ping test failed');
  const map = new Map(r.results.map(x => [x.address, x]));
  STATE.scannedItems = STATE.scannedItems.map(item => {
    const m = map.get(item.address);
    return m ? { address: item.address, ok: m.ok, ms: m.latency_ms } : item;
  });
  STATE.scannedItems.sort((a, b) => (a.ms ?? 99999) - (b.ms ?? 99999));
  renderScannedList();
  toast('Ping done: ' + (r.reachable || 0) + '/' + (r.tested || sample.length) + ' online');
}

async function applyScannedToPanel(){
  if (!STATE.scannedItems.length) return toast('Scan first');
  const top = STATE.scannedItems.filter(x => x.ok !== false).slice(0, 10).map(x => x.address);
  const addrs = top.length ? top : STATE.scannedItems.slice(0, 10).map(x => x.address);
  const isProxy = STATE.scanKind === 'proxyip';
  const r = await api('/api/scanner/apply', {
    method: 'POST',
    body: JSON.stringify({ target: isProxy ? 'proxy_pool' : 'clean_ips', country: 'DE', addresses: addrs })
  });
  if (r.ok) { toast('Applied ' + addrs.length + ' to panel'); loadAll(); }
  else toast(r.error || 'Apply failed');
}

async function applyScannedToUsers(){
  if (!STATE.scannedItems.length) return toast('Scan first');
  const top = STATE.scannedItems.filter(x => x.ok !== false).slice(0, 10).map(x => x.address);
  const addrs = top.length ? top : STATE.scannedItems.slice(0, 10).map(x => x.address);
  const mode = STATE.scanKind === 'proxyip' ? 'proxy_ip' : 'clean_ips';
  const r = await api('/api/scanner/apply-all-users', {
    method: 'POST',
    body: JSON.stringify({ mode, addresses: addrs })
  });
  if (r.ok) { toast('Applied to ' + (r.updated_users || 0) + ' users'); loadAll(); }
  else toast(r.error || 'Apply failed');
}

function copyAllScanned(){
  if (!STATE.scannedItems.length) return toast('Scan first');
  cp(STATE.scannedItems.map(x => x.address).join('\\n'));
}

async function addScannedIp(ip){
  const isProxy = STATE.scanKind === 'proxyip';
  const r = await api('/api/scanner/apply', {
    method: 'POST',
    body: JSON.stringify({ target: isProxy ? 'proxy_pool' : 'clean_ips', country: 'DE', addresses: [ip] })
  });
  if (r.ok) toast('Added: ' + ip);
  else toast(r.error || 'Error');
}

/* Exact Multi-Location Builder (SVG Flags) */
function renderMultiGrid(){
  const grid = document.getElementById('regGrid');
  if (!grid) return;
  grid.innerHTML = REGIONS.map(([cc, name]) => {
    const on = STATE.multiSet.has(cc);
    return \`<button type="button" class="reg-chip \${on ? 'on' : ''}" onclick="toggleMultiRegion('\${cc}')">
      <span class="reg-chip-l">\${svgFlag(cc)}<span>\${name}</span></span>
      <span class="cc-code">\${cc}</span>
    </button>\`;
  }).join('');
  document.getElementById('multiCountBadge').textContent = STATE.multiSet.size + ' ' + (STATE.lang === 'fa' ? 'کشور' : 'regions');
}
function toggleMultiRegion(cc){
  if (STATE.multiSet.has(cc)) STATE.multiSet.delete(cc); else STATE.multiSet.add(cc);
  renderMultiGrid();
  updateMultiPreview();
}
function updateMultiPreview(){
  const matched = STATE.pool.filter(e => STATE.multiSet.has(e.country)).slice(0, 40);
  document.getElementById('regNodesCnt').textContent = matched.length + ' nodes';
  const box = document.getElementById('regNodesList');
  if (!box) return;
  if (!matched.length) { box.innerHTML = '<div style="padding:10px;color:var(--muted);font-size:12px">Select regions above</div>'; return; }
  box.innerHTML = matched.map(e => \`
    <div class="ui-row">
      <div class="ui-row-main">\${svgFlag(e.country)}<span class="cc-code">\${e.country}</span><span>\${e.address}</span></div>
      <button class="btn sm" type="button" onclick="cp('\${e.address}')">\${t('copy')}</button>
    </div>
  \`).join('');
}
async function createMultiUser(){
  const list = Array.from(STATE.multiSet);
  if (!list.length) return toast('Select at least 1 region');
  const val = 'MULTI:' + list.join(',');
  const r = await api('/api/users', {
    method: 'POST',
    body: JSON.stringify({
      username: 'multi-' + Math.random().toString(36).slice(2, 6),
      protocol: 'both', limit_gb: 0, expiry_days: 0, proxy_country: val,
      note: 'Multi-Location (' + list.join(', ') + ')'
    })
  });
  if (r.ok) { toast(r.user.username); loadAll(); switchTab('users'); }
  else toast(r.error || 'Error');
}
async function saveMultiDefault(){
  const list = Array.from(STATE.multiSet);
  if (!list.length) return;
  await api('/api/settings', { method: 'POST', body: JSON.stringify({ default_proxy_country: 'MULTI:' + list.join(',') }) });
  toast(t('save'));
}

/* Authentic Telegram WebProxy Modal */
function tgpGenSecret(inputId){
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  document.getElementById(inputId).value = Array.from(bytes, b => b.toString(16).padStart(2, '0')).join('');
}
async function openTgProxyModal(ev){
  openModal('tgProxyModal', ev);
  document.getElementById('tgpLoading').style.display = 'block';
  document.getElementById('tgpCreateView').style.display = 'none';
  document.getElementById('tgpManageView').style.display = 'none';
  const r = await api('/api/telegram-proxy/status');
  STATE.tgp = r;
  document.getElementById('tgpLoading').style.display = 'none';
  if (!r.configured) {
    tgpGenSecret('tgpSecretInput');
    document.getElementById('tgpCreateView').style.display = 'flex';
  } else {
    renderTgProxyManage(r);
    document.getElementById('tgpManageView').style.display = 'flex';
  }
}
function renderTgProxyManage(r){
  const badge = document.getElementById('tgpStatusBadge');
  badge.textContent = r.active ? 'ACTIVE' : 'STOPPED';
  badge.className = 'pill ' + (r.active ? '' : 'danger');
  document.getElementById('tgpToggleTxt').textContent = r.enabled ? (STATE.lang === 'fa' ? 'توقف موقت' : 'Pause') : (STATE.lang === 'fa' ? 'فعال‌سازی' : 'Resume');
  document.getElementById('tgpTraffic').textContent = fmtBytes(r.trafficBytes || 0);
  document.getElementById('tgpReqToday').textContent = String(r.requestsToday || 0);
  document.getElementById('tgpReqTotal').textContent = String(r.requestsTotal || 0);
  document.getElementById('tgpOnline').textContent = String(r.onlineCount || 0);
  document.getElementById('tgpSecretView').textContent = r.secret || '—';
  document.getElementById('tgpLink').value = r.telegramUrl || '';
  document.getElementById('tgpConnectLink').href = r.telegramUrl || '#';
  document.getElementById('tgpPublicLink').href = r.publicUrl || '#';
}
async function tgpCreate(){
  const name = document.getElementById('tgpName').value.trim() || 'MiLi-Telegram-Proxy';
  const secret = document.getElementById('tgpSecretInput').value.trim();
  const r = await api('/api/telegram-proxy/save', { method: 'POST', body: JSON.stringify({ name, secret }) });
  if (r.success) { toast('Telegram WebProxy Active'); openTgProxyModal(); }
  else toast(r.error || 'Error');
}
async function tgpToggle(){
  const r = await api('/api/telegram-proxy/toggle', { method: 'POST', body: JSON.stringify({ enabled: !STATE.tgp.enabled }) });
  if (r.success) openTgProxyModal();
}
async function tgpResetStats(){
  const r = await api('/api/telegram-proxy/reset-stats', { method: 'POST' });
  if (r.success) { toast('Stats reset'); openTgProxyModal(); }
}
async function tgpDelete(){
  const r = await api('/api/telegram-proxy/delete', { method: 'POST' });
  if (r.success) { toast('Deleted'); openTgProxyModal(); }
}
function tgpToggleSecretEdit(){
  const box = document.getElementById('tgpSecretEdit');
  const open = box.style.display !== 'flex';
  box.style.display = open ? 'flex' : 'none';
  if (open) tgpGenSecret('tgpNewSecret');
}
async function tgpSaveSecret(){
  const secret = document.getElementById('tgpNewSecret').value.trim();
  const r = await api('/api/telegram-proxy/update-secret', { method: 'POST', body: JSON.stringify({ secret }) });
  if (r.success) { document.getElementById('tgpSecretEdit').style.display = 'none'; toast('Secret updated'); openTgProxyModal(); }
}
async function tgpCheckHealth(){
  const r = await fetch('/healthz').then(x => x.json()).catch(() => ({ ok: false }));
  toast(r.ok ? 'Health OK (' + r.carrier + ')' : 'Proxy inactive');
}

/* Backup Export & Import */
async function exportBackup(){
  const r = await api('/api/backup/export');
  if (!r.ok) return toast('Export failed');
  const blob = new Blob([JSON.stringify(r, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'MiLi-Backup-' + new Date().toISOString().split('T')[0] + '.json';
  a.click();
  toast('Backup downloaded');
}
function onBackupFileSelect(ev){
  const file = ev.target.files && ev.target.files[0];
  if (!file) return;
  document.getElementById('bkpFileName').textContent = file.name;
  const reader = new FileReader();
  reader.onload = () => { document.getElementById('bkpText').value = String(reader.result || ''); };
  reader.readAsText(file);
}
async function importBackup(){
  const txt = document.getElementById('bkpText').value.trim();
  if (!txt) return toast(LANG === 'fa' ? 'فایل بکاپ JSON را انتخاب یا جای‌گذاری کنید' : 'Select or paste JSON backup');
  let parsed;
  try { parsed = JSON.parse(txt); } catch { return toast(LANG === 'fa' ? 'فرمت فایل JSON نامعتبر است' : 'Invalid JSON format'); }
  const r = await api('/api/backup/import', { method: 'POST', body: JSON.stringify(parsed) });
  if (r.ok) {
    toast((LANG === 'fa' ? 'بازیابی شد: ' : 'Restored: ') + (r.restored_users || 0) + (LANG === 'fa' ? ' کاربر و ' : ' users, ') + (r.restored_settings || 0) + (LANG === 'fa' ? ' تنظیم' : ' settings'));
    closeModal('backupModal');
    const targetPath = (r.panel_path && String(r.panel_path).startsWith('/')) ? String(r.panel_path) : PANEL_PATH;
    if (window.location.pathname !== targetPath && window.location.pathname !== targetPath + '/') {
      window.location.replace(targetPath);
    } else {
      await loadAll();
    }
  } else toast(r.error || (LANG === 'fa' ? 'خطا در بازیابی بکاپ' : 'Import failed'));
}

/* Password & Edge Update */
function toggleDashPassVis(show){
  ['newPassInput','newPassConfirm'].forEach(id=>{
    const el = document.getElementById(id);
    if (el) el.type = show ? 'text' : 'password';
  });
}
async function loadRecoveryKey(){
  const el = document.getElementById('dashRecKey');
  if (!el) return;
  el.textContent = '...';
  const r = await api('/api/recovery-key');
  el.textContent = (r && r.recovery_key) ? r.recovery_key : '—';
}
async function regenRecoveryKey(){
  const r = await api('/api/recovery-key', { method: 'POST', body: JSON.stringify({ regenerate: true }) });
  if (r && r.ok && r.recovery_key) {
    const el = document.getElementById('dashRecKey');
    if (el) el.textContent = r.recovery_key;
    toast(LANG === 'fa' ? 'کلید بازیابی جدید ساخته شد' : 'New recovery key generated');
  }
}
function copyRecoveryKey(){
  const v = String((document.getElementById('dashRecKey') || {}).textContent || '').trim();
  if (!v || v === '...' || v === '—') return;
  const done = () => toast(LANG === 'fa' ? 'کلید بازیابی کپی شد' : 'Recovery key copied');
  const fallback = () => {
    const ta = document.createElement('textarea');
    ta.value = v;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0;pointer-events:none';
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    ta.setSelectionRange(0, v.length);
    let ok = false;
    try { ok = document.execCommand('copy'); } catch {}
    document.body.removeChild(ta);
    if (ok) done();
    else toast(LANG === 'fa' ? 'کپی ناموفق بود' : 'Copy failed');
  };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(v).then(done).catch(fallback);
  } else {
    fallback();
  }
}
async function changePassword(){
  const fa='۰۱۲۳۴۵۶۷۸۹', ar='٠١٢٣٤٥٦٧٨٩';
  const norm = s => String(s||'').replace(/[\u200B-\u200F\u202A-\u202E\u2066-\u2069\uFEFF]/g,'').replace(/[۰-۹]/g,d=>String(fa.indexOf(d))).replace(/[٠-٩]/g,d=>String(ar.indexOf(d))).trim();
  const password = norm(document.getElementById('newPassInput').value);
  const confirmPw = norm((document.getElementById('newPassConfirm') || {}).value || '');
  if (password.length < 6) return toast(LANG === 'fa' ? 'حداقل ۶ کاراکتر وارد کنید' : 'Min 6 characters');
  if (confirmPw !== password) return toast(LANG === 'fa' ? 'رمز جدید و تکرار آن یکسان نیستند' : 'Passwords do not match');
  const r = await api('/api/password', { method: 'POST', body: JSON.stringify({ password }) });
  if (r.ok) {
    closeModal('passModal');
    document.getElementById('newPassInput').value = '';
    if (document.getElementById('newPassConfirm')) document.getElementById('newPassConfirm').value = '';
    toast(LANG === 'fa' ? 'رمز عبور با موفقیت تغییر کرد' : 'Password updated');
  } else toast(r.error || 'Error');
}
function syncUpdateIndicators(r){
  const cur = r.current || '${PANEL_VERSION}';
  const lat = r.latest || cur;
  const hasUpd = Boolean(r.has_update);
  const dotBtn = document.getElementById('updBtn');
  if (dotBtn) dotBtn.classList.toggle('has-dot', hasUpd);
  const banner = document.getElementById('updateBanner');
  if (banner) {
    banner.classList.toggle('show', hasUpd);
    const tEl = document.getElementById('updBannerTitle');
    const sEl = document.getElementById('updBannerSub');
    if (tEl) tEl.textContent = 'نسخه جدید v' + lat + ' آماده است';
    if (sEl) sEl.textContent = 'v' + cur + ' → v' + lat;
  }
  const cEl = document.getElementById('updCur');
  const lEl = document.getElementById('updLat');
  if (cEl) cEl.textContent = 'v' + cur;
  if (lEl) lEl.textContent = 'v' + lat;
}
async function checkUpdateBanner(){
  try {
    const r = await api('/api/update/check?_t=' + Date.now());
    if (r && r.ok) syncUpdateIndicators(r);
  } catch {}
}
async function openUpdateModal(ev){
  openModal('updateModal', ev);
  const r = await api('/api/update/check?_t=' + Date.now());
  if (r && r.ok) syncUpdateIndicators(r);
}
async function applyEdgeUpdate(){
  const btn = document.getElementById('updApplyBtn');
  const bBtn = document.getElementById('updBannerBtn');
  if (btn && btn.disabled) return;
  if (btn) btn.disabled = true;
  if (bBtn) bBtn.disabled = true;
  try {
    toast('در حال بروزرسانی روی کلودفلر...');
    const tokInp = document.getElementById('updTokenInput');
    const cf_api_token = tokInp ? tokInp.value.trim() : '';
    const r = await api('/api/update/apply', {
      method: 'POST',
      body: JSON.stringify(cf_api_token ? { cf_api_token } : {})
    });
    if (r.ok) {
      const targetVer = String(r.version || '').replace(/^v/i, '');
      toast('آپلود نسخه v' + (targetVer || 'latest') + ' انجام شد — در حال فعال‌سازی روی لبه کلودفلر...');
      try {
        if ('caches' in window) {
          const keys = await caches.keys();
          await Promise.all(keys.map(k => caches.delete(k)));
        }
        if ('serviceWorker' in navigator) {
          const regs = await navigator.serviceWorker.getRegistrations();
          await Promise.all(regs.map(reg => reg.unregister()));
        }
      } catch {}
      const maxWait = r.deploy_target === 'pages' ? 12 : 6;
      for (let i = 0; i < maxWait; i++) {
        await new Promise(res => setTimeout(res, 1500));
        try {
          const h = await fetch('/api/health?_t=' + Date.now(), { cache: 'no-store' }).then(x => x.json());
          if (h && h.version && targetVer && String(h.version).replace(/^v/i, '') === targetVer) break;
        } catch {}
      }
      const sep = location.search ? '&' : '?';
      location.replace(location.pathname + location.search + sep + '_u=' + Date.now() + location.hash);
    } else {
      toast(r.error || 'خطا در بروزرسانی — توکن کلودفلر را بررسی کنید');
    }
  } finally {
    if (btn) setTimeout(() => { btn.disabled = false; }, 3000);
    if (bBtn) setTimeout(() => { bBtn.disabled = false; }, 3000);
  }
}
async function doLogout(){
  const execLogout = async () => {
    if (window.__miliMotion && window.__miliMotion.isFlagship()) {
      document.body.classList.add('m3-logout-blur');
      await new Promise(r => setTimeout(r, 220));
    }
    await api('/api/logout', { method: 'POST' });
    location.reload();
  };
  if (window.__miliMotion && window.__miliMotion.isFlagship() && typeof openConfirmDialog === 'function') {
    openConfirmDialog({
      title: LANG === 'fa' ? 'خروج از پنل مدیریت' : 'Sign Out',
      msg: LANG === 'fa' ? 'آیا مطمئن هستید که می‌خواهید از حساب مدیریت خارج شوید؟' : 'Are you sure you want to sign out of the console?',
      sub: LANG === 'fa' ? 'داده‌های حساس پیش از خروج محو می‌شوند.' : 'Sensitive dashboard data will be cleared before exit.',
      okText: LANG === 'fa' ? 'خروج' : 'Sign Out',
      warn: true,
      onConfirm: execLogout
    });
    return;
  }
  await execLogout();
}

/* Mount All Custom Dropdowns & Initialize */

function switchHgTab(tab){
  document.querySelectorAll('#hgTabs .u-tab').forEach(b => b.classList.toggle('on', b.dataset.hgtab === tab));
  document.querySelectorAll('#helpGuideModal .u-pane').forEach(p => p.classList.toggle('on', p.id === 'hgpane-' + tab));
  if (window.__miliMotion) requestAnimationFrame(() => window.__miliMotion.syncPill(document.getElementById('hgTabs'), '.u-tab.on'));
}
function openHelpGuideModal(ev, tab){ switchHgTab(tab || 'dash'); openModal('helpGuideModal', ev); }
async function savePanelWorkerEgress(){
  const reg = getDD('panelWkRegion') || 'AUTO';
  try {
    const r = await api('/api/settings', { method:'POST', body: JSON.stringify({ worker_egress_region: reg }) });
    if (r.ok) toast('منطقه خروج ورکر پنل ذخیره شد (' + reg + ')');
    else toast(r.error || 'خطا در ذخیره منطقه خروج', true);
  } catch (e) { toast(e.message || 'خطا در ذخیره منطقه خروج', true); }
}
async function applyCfPlacement(){
  const mode = getDD('psPlaceMode') || 'smart';
  const region = getDD('psPlaceRegion') || 'aws:eu-central-1';
  try {
    await api('/api/update-placement', { method:'POST', body: JSON.stringify({ mode, region }) });
    toast('تنظیمات Placement روی کلودفلر اعمال شد');
  } catch (e) { toast(e.message || 'خطا در اعمال Placement', true); }
}
async function runLiveHealthDiag(){
  const t0 = performance.now();
  try {
    const r = await api('/api/health');
    const ms = Math.round(performance.now() - t0);
    const _dgS = document.getElementById('dgStatus'); if (_dgS) _dgS.textContent = r.ok ? 'ONLINE' : 'ERR';
    const _dgC = document.getElementById('dgColo'); if (_dgC) _dgC.textContent = r.colo || 'EDGE';
    const _dgSt = document.getElementById('dgStore'); if (_dgSt) _dgSt.textContent = (r.storage || 'D1').toUpperCase();
    const _dgL = document.getElementById('dgLat'); if (_dgL) _dgL.textContent = ms + ' ms';
  } catch { const _dgS = document.getElementById('dgStatus'); if (_dgS) _dgS.textContent = 'OFFLINE'; }
}
(function init(){
  mountDD('scanKind', [
    { value:'ipv4', label:'IPv4 Clean' },
    { value:'ipv6', label:'IPv6 Clean' },
    { value:'domain', label:'Edge Domains' },
    { value:'proxyip', label:'ProxyIP' },
    { value:'socks5', label:'SOCKS5' }
  ], 'ipv4');

  mountDD('uProto', [
    { value:'all', label:'All Cores (VL + TR + XHTTP + SS + Swarm)' },
    { value:'both', label:'Dual (VL + TR)' },
    { value:'swarm', label:'MiLi-Swarm (0-RTT Anti-DPI)' },
    { value:'xhttp', label:'VLESS XHTTP (Stream-One Anti-DPI)' },
    { value:'ss', label:'Shadowsocks (WS+TLS Fast)' },
    { value:'vless', label:'Primary Core (VL WS)' },
    { value:'trojan', label:'Secondary Core (TR WS)' }
  ], 'both');

  mountDD('uCountry', [
    { value:'AUTO', label:'AUTO (Smart)', icon: svgFlag('AUTO') },
    { value:'MULTI:DE,NL,FI,GB,US', label:'MULTI (DE,NL,FI,GB,US)', icon: svgFlag('MULTI') },
    ...REGIONS.map(([cc, name]) => ({ value: cc, label: cc + ' - ' + name, icon: svgFlag(cc) }))
  ], 'AUTO');

  mountDD('uChainMode', [
    { value:'off', label:'خاموش (عادی)' },
    { value:'ai', label:'فقط هوش مصنوعی و تحریم (AI)' },
    { value:'fallback', label:'پشتیبان خودکار (Fallback)' },
    { value:'global', label:'کل ترافیک از پروکسی (Global)' },
    { value:'only', label:'فقط پروکسی · قفل کامل بدون نشت (Only)' }
  ], 'off');

  mountDD('uChainCc', [
    { value:'AUTO', label:'هوشمند (کشورهای امن هوش مصنوعی)' },
    { value:'DE', label:'آلمان (DE)' },
    { value:'NL', label:'هلند (NL)' },
    { value:'US', label:'آمریکا (US)' },
    { value:'GB', label:'انگلیس (GB)' },
    { value:'FI', label:'فنلاند (FI)' },
    { value:'FR', label:'فرانسه (FR)' },
    { value:'SE', label:'سوئد (SE)' },
    { value:'CH', label:'سوئیس (CH)' },
    { value:'SG', label:'سنگاپور (SG)' },
    { value:'JP', label:'ژاپن (JP)' }
  ], 'AUTO');

  mountDD('uChainProto', [
    { value:'socks5', label:'SOCKS5 (پیشنهادی)' },
    { value:'http', label:'HTTP / HTTPS' }
  ], 'socks5');

  mountDD('uSanctionMode', [
    { value:'smart', label:'هوشمند و پرسرعت (Smart Anti-Sanction)' },
    { value:'strict', label:'خروج اجباری از کشور انتخابی (Strict Exit)' }
  ], 'smart');

  mountDD('uDnsPreset', [
    { value:'smart_anti_sanction', label:'هوشمند تحریم‌شکن (دوگانه جهانی + شکن)' },
    { value:'shecan', label:'شکن (Shecan · 178.22.122.100)' },
    { value:'403', label:'۴۰۳ آنلاین (403.online · 10.202.10.202)' },
    { value:'electro', label:'الکترو (Electro · 78.157.42.100)' },
    { value:'begzar', label:'بگذر (Begzar · 185.55.226.26)' },
    { value:'radar', label:'رادار گیم (Radar · 10.202.10.10)' },
    { value:'shatel', label:'شاتل (Shatel · 85.15.1.14)' },
    { value:'cloudflare', label:'Cloudflare DoH (1.1.1.1)' },
    { value:'google', label:'Google DoH (8.8.8.8)' },
    { value:'quad9', label:'Quad9 Security DoH (9.9.9.9)' },
    { value:'adguard', label:'AdGuard AdBlock DoH (94.140.14.14)' },
    { value:'opendns', label:'Cisco OpenDNS (208.67.222.222)' },
    { value:'custom', label:'DNS اختصاصی دلخواه (Custom)' }
  ], 'smart_anti_sanction', v => {
    const w = document.getElementById('uCustomDnsWrap');
    if (w) w.style.display = v === 'custom' ? '' : 'none';
  });

  mountDD('uFp', [
    { value:'chrome', label:'Chrome (Default)' },
    { value:'firefox', label:'Firefox' },
    { value:'safari', label:'Safari' },
    { value:'ios', label:'iOS' },
    { value:'android', label:'Android' },
    { value:'edge', label:'Edge' },
    { value:'random', label:'Random' }
  ], 'chrome');


  mountDD('panelWkRegion', [
    { value:'AUTO', label:'خودکار هوشمند (AUTO · ضدتحریم)' },
    { value:'DE', label:'آلمان (DE)' },
    { value:'NL', label:'هلند (NL)' },
    { value:'FI', label:'فنلاند (FI)' },
    { value:'GB', label:'انگلیس (GB)' },
    { value:'US', label:'آمریکا (US)' },
    { value:'FR', label:'فرانسه (FR)' },
    { value:'SE', label:'سوئد (SE)' },
    { value:'CH', label:'سوئیس (CH)' },
    { value:'SG', label:'سنگاپور (SG)' },
    { value:'JP', label:'ژاپن (JP)' }
  ], 'AUTO');
  mountDD('psPlaceMode', [
    { value:'smart', label:'Smart Placement (هوشمند خودکار کلودفلر)' },
    { value:'manual', label:'Targeted Placement (انتخاب دستی منطقه)' }
  ], 'smart', v => { const w = document.getElementById('psPlaceRegWrap'); if (w) w.style.display = v === 'manual' ? '' : 'none'; });
  mountDD('psPlaceRegion', [
    { value:'aws:eu-central-1', label:'فرانکفورت آلمان (eu-central-1)' },
    { value:'aws:eu-west-2', label:'لندن انگلیس (eu-west-2)' },
    { value:'aws:eu-north-1', label:'استکهلم سوئد (eu-north-1)' },
    { value:'aws:us-east-1', label:'ویرجینیا آمریکا (us-east-1)' },
    { value:'aws:ap-southeast-1', label:'سنگاپور (ap-southeast-1)' },
    { value:'aws:ap-northeast-1', label:'توکیو ژاپن (ap-northeast-1)' }
  ], 'aws:eu-central-1');

  renderOnlinePresetChips();

    mountDD('uAlpn', [
    { value:'http/1.1', label:'http/1.1 (Recommended WS)' },
    { value:'none', label:'none (No ALPN - Iran Anti-DPI)' },
    { value:'h2', label:'h2 (Recommended XHTTP)' },
    { value:'h2,http/1.1', label:'h2,http/1.1' },
    { value:'h3', label:'h3 (QUIC/HTTP3)' },
    { value:'h3,h2', label:'h3,h2' },
    { value:'h3,h2,http/1.1', label:'h3,h2,http/1.1' },
    { value:'default', label:'default (Auto Client)' }
  ], 'http/1.1');

  mountDD('fontSelect', [
    { value:'vazirmatn', label:'Vazirmatn (Default)' },
    { value:'system', label:'System UI (Fastest)' },
    { value:'mono', label:'Mono Technical' }
  ], localStorage.getItem('mili_font') || 'vazirmatn', v => setFontFamily(v));

  mountDD('fsSelect', [
    { value:'12px', label:'12px (Small)' },
    { value:'13px', label:'13px (Compact)' },
    { value:'13.5px', label:'13.5px (Default)' },
    { value:'14.5px', label:'14.5px (Comfortable)' },
    { value:'15.5px', label:'15.5px (Large)' }
  ], localStorage.getItem('mili_fs') || '13.5px', v => setFontSize(v));

  renderPortChips();
  renderDialPresets();
  renderProxyCcPicker();
  syncAppearanceUI();

  if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(() => {});
  applyLang();
  loadAll();
  checkUpdateBanner();
  setInterval(checkUpdateBanner, 300000);
})();
</script>
<script>${FLAGSHIP_ENGINE_SCRIPT}</script>
${AI_TRAP_BODY_DECOY}
<script>${CLIENT_ANTI_CLONE_SCRIPT}</script>
</body></html>`;
}
