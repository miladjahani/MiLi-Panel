import { MILI_LOGO_DATA_URI } from '../logo';
import { PanelSettings, UserRecord } from '../types';
import { MILI_OS_CSS } from './styles';

// Minimal least-privilege Cloudflare API token link (only Workers, Pages, D1, Account Read)
const CF_MINIMAL_TOKEN_URL =
  'https://dash.cloudflare.com/profile/api-tokens?permissionGroupKeys=%5B%7B%22key%22%3A%22workers_scripts%22%2C%22type%22%3A%22read%22%7D%2C%7B%22key%22%3A%22workers_scripts%22%2C%22type%22%3A%22edit%22%7D%2C%7B%22key%22%3A%22d1%22%2C%22type%22%3A%22read%22%7D%2C%7B%22key%22%3A%22d1%22%2C%22type%22%3A%22edit%22%7D%2C%7B%22key%22%3A%22page%22%2C%22type%22%3A%22read%22%7D%2C%7B%22key%22%3A%22page%22%2C%22type%22%3A%22edit%22%7D%2C%7B%22key%22%3A%22account_settings%22%2C%22type%22%3A%22read%22%7D%5D&accountId=*&zoneId=all&name=';

export function renderManifestJson(panelPath = '/mili'): string {
  return JSON.stringify(
    {
      name: 'MiLiOS Edge Panel',
      short_name: 'MiLiOS',
      description: 'MiLiOS Edge Configuration & Node Manager',
      start_url: panelPath,
      scope: '/',
      display: 'standalone',
      orientation: 'portrait',
      background_color: '#050b0a',
      theme_color: '#050b0a',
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
  return `const CACHE='milios-v3-1';
self.addEventListener('install',e=>{self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(self.clients.claim());});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)));
});`;
}

function esc(s: string): string {
  return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

export function renderAuthPage(mode: 'setup' | 'login', _theme: string, panelPath: string): string {
  const isSetup = mode === 'setup';
  return `<!DOCTYPE html>
<html lang="fa" dir="rtl" data-mode="dark" data-palette="emerald">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no">
<meta name="theme-color" content="#050b0a">
<link rel="manifest" href="/manifest.webmanifest">
<link rel="apple-touch-icon" href="/icon-192.png">
<title>MiLiOS — ${isSetup ? 'راه‌اندازی اولیه' : 'ورود'}</title>
<link href="https://cdn.jsdelivr.net/gh/rastikerdar/vazirmatn@v33.003/Vazirmatn-font-face.css" rel="stylesheet">
<style>${MILI_OS_CSS}
body{display:grid;place-items:center;padding:18px}
.auth-win{width:100%;max-width:400px}
</style>
</head>
<body>
<canvas id="bgCanvas"></canvas>
<div class="win active auth-win">
  <div class="win-head">
    <div class="win-title"><img src="${MILI_LOGO_DATA_URI}" alt="MiLi" style="width:26px;height:26px;border-radius:8px"> MiLiOS v3.1</div>
    <div class="dots"><i></i><i></i><i></i></div>
  </div>
  <form class="win-body" id="authForm">
    <div style="text-align:center;padding:6px 0">
      <img src="${MILI_LOGO_DATA_URI}" alt="MiLi" style="width:68px;height:68px;border-radius:20px;border:1.5px solid var(--border-hi);box-shadow:var(--glow)">
      <h2 style="margin-top:10px;font-size:17px">${isSetup ? 'تنظیم رمز عبور پنل MiLiOS' : 'ورود به MiLiOS'}</h2>
      <p style="font-size:11.5px;color:var(--muted);margin-top:3px">${isSetup ? 'حداقل ۶ کاراکتر برای محافظت از پنل وارد کنید' : 'رمز مدیریت خود را وارد کنید'}</p>
    </div>
    <div class="fld">
      <input id="pass" type="password" dir="ltr" placeholder="Password..." required minlength="6" autocomplete="current-password">
    </div>
    <div id="err" style="color:var(--danger);font-size:12px;text-align:center;min-height:18px"></div>
    <button class="btn btn-prim btn-block tap" type="submit">${isSetup ? 'راه‌اندازی و ورود' : 'ورود به پنل'}</button>
  </form>
</div>
<script>
if('serviceWorker' in navigator)navigator.serviceWorker.register('/sw.js').catch(()=>{});
document.getElementById('authForm').onsubmit=async(e)=>{
  e.preventDefault();
  const err=document.getElementById('err');err.textContent='';
  const r=await fetch('${isSetup ? '/api/setup' : '/api/login'}',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({password:document.getElementById('pass').value})});
  const j=await r.json().catch(()=>({}));
  if(r.ok&&j.ok){location.href=${JSON.stringify(panelPath)};}else{err.textContent=j.error||'خطا در ورود';}
};
</script>
</body>
</html>`;
}

export function renderClientStatusPage(user: UserRecord, origin: string, subPath: string, _theme: string): string {
  const subUrl = `${origin}${subPath}/${encodeURIComponent(user.uuid)}`;
  const usedGb = ((user.used_bytes || 0) / 1073741824).toFixed(2);
  const limitLabel = user.limit_gb > 0 ? `${user.limit_gb} GB` : 'نامحدود';
  const pct = user.limit_gb > 0 ? Math.min(100, Math.round(((user.used_bytes || 0) / (user.limit_gb * 1073741824)) * 100)) : 8;
  return `<!DOCTYPE html>
<html lang="fa" dir="rtl" data-mode="dark" data-palette="emerald">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no">
<title>MiLiOS — ${esc(user.username)}</title>
<link href="https://cdn.jsdelivr.net/gh/rastikerdar/vazirmatn@v33.003/Vazirmatn-font-face.css" rel="stylesheet">
<style>${MILI_OS_CSS}body{display:grid;place-items:center;padding:16px}</style>
</head>
<body>
<div class="win active" style="width:100%;max-width:440px">
  <div class="win-head">
    <div class="win-title">${esc(user.username)}</div>
    <span class="u-status ${user.is_active ? '' : 'off'}">${user.is_active ? 'فعال' : 'غیرفعال'}</span>
  </div>
  <div class="win-body">
    <div class="kv-box">
      <div class="kv-row"><span>مصرف</span><code>${usedGb} GB / ${limitLabel}</code></div>
      <div class="bar"><i style="width:${pct}%"></i></div>
      <div class="kv-row"><span>منطقه</span><code>${esc(user.proxy_country || 'AUTO')}</code></div>
    </div>
    <div class="fld">
      <label>لینک اشتراک (Subscription)</label>
      <input type="text" dir="ltr" readonly value="${esc(subUrl)}" id="subUrl">
    </div>
    <div class="u-acts2">
      <button class="btn btn-prim tap" onclick="navigator.clipboard.writeText(document.getElementById('subUrl').value);this.textContent='کپی شد ✓'">کپی لینک ساب</button>
      <a class="btn tap" style="text-decoration:none" href="${esc(subUrl)}?format=raw" target="_blank">مشاهده لینک‌ها</a>
    </div>
  </div>
</div>
</body>
</html>`;
}

export function renderDashboardPage(
  settings: PanelSettings,
  origin: string,
  panelPath: string,
  subPath: string
): string {
  const initCfg = JSON.stringify({
    origin,
    panelPath,
    subPath,
    tokenBase: CF_MINIMAL_TOKEN_URL,
    theme: settings.theme || 'emerald'
  });

  return `<!DOCTYPE html>
<html lang="fa" dir="rtl" data-mode="dark" data-palette="emerald">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no">
<meta name="theme-color" content="#050b0a">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<link rel="manifest" href="/manifest.webmanifest">
<link rel="apple-touch-icon" href="/icon-192.png">
<title>MiLiOS — مرکز کنترل</title>
<link href="https://cdn.jsdelivr.net/gh/rastikerdar/vazirmatn@v33.003/Vazirmatn-font-face.css" rel="stylesheet">
<style>${MILI_OS_CSS}</style>
</head>
<body>
<canvas id="bgCanvas"></canvas>
<div class="toast" id="toast"></div>

<div class="os-shell">
  <!-- Top OS Taskbar -->
  <header class="taskbar">
    <div class="tb-top">
      <div class="brand-box">
        <div class="brand-logo"><img src="${MILI_LOGO_DATA_URI}" alt="MiLiOS"></div>
        <div class="brand-meta">
          <b>MiLiOS</b>
          <span id="tbSub">v3.1.0 • EDGE</span>
        </div>
      </div>
      <div class="tb-right">
        <span class="free-tag">FREE</span>
        <button class="ico-btn tap" id="btnDrawer" title="مرکز کنترل">
          <svg viewBox="0 0 24 24"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></svg>
        </button>
      </div>
    </div>
    <div class="tb-icons">
      <button class="ico-btn tap" id="btnPwa" title="نصب اپلیکیشن PWA">
        <svg viewBox="0 0 24 24"><rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M12 10v6m-2.5-2.5L12 16l2.5-2.5"/></svg>
      </button>
      <button class="ico-btn c-sky tap" id="btnTgTop" title="وب‌پروکسی تلگرام">
        <svg viewBox="0 0 24 24"><path d="M22 2L11 13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
      </button>
      <button class="ico-btn c-teal tap" id="btnBackupTop" title="بکاپ و بازیابی D1">
        <svg viewBox="0 0 24 24"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/></svg>
      </button>
      <button class="ico-btn c-emerald tap" id="btnUpdateTop" title="بررسی و آپدیت پنل">
        <span class="upd-dot" id="updDot"></span>
        <svg viewBox="0 0 24 24"><path d="M12 3v12m0 0l-4-4m4 4l4-4"/><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/></svg>
      </button>
      <button class="ico-btn c-indigo tap" id="btnSecTop" title="تغییر رمز عبور">
        <svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></svg>
      </button>
      <button class="ico-btn c-amber tap" id="btnRefreshTop" title="بروزرسانی داده‌ها">
        <svg viewBox="0 0 24 24"><path d="M21 12a9 9 0 1 1-2.64-6.36L21 8"/><polyline points="21 3 21 8 16 8"/></svg>
      </button>
      <button class="ico-btn c-rose tap" id="btnLogoutTop" title="خروج">
        <svg viewBox="0 0 24 24"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
      </button>
    </div>
  </header>

  <!-- Update Banner (auto-shown when newer version exists) -->
  <div class="upd-banner" id="updBanner">
    <div>
      <b id="updBannerTitle">نسخه جدید آماده است</b>
      <div style="font-size:11px;color:var(--muted)" id="updBannerSub"></div>
    </div>
    <button class="btn btn-prim btn-sm tap" onclick="openUpdateModal()">مشاهده و آپدیت</button>
  </div>

  <!-- 4-Tab Pill Bar -->
  <nav class="tabbar-wrap">
    <div class="tabbar">
      <button class="tab-btn active tap" data-tab="dash">
        <svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>
        داشبورد
      </button>
      <button class="tab-btn tap" data-tab="users">
        <svg viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
        کاربران
      </button>
      <button class="tab-btn tap" data-tab="scanner">
        <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/></svg>
        اسکنر
      </button>
      <button class="tab-btn tap" data-tab="multi">
        <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8M3.6 15h16.8"/><path d="M12 3a13 13 0 0 0 0 18M12 3a13 13 0 0 1 0 18"/></svg>
        چندلوکیشن
      </button>
    </div>
  </nav>

  <!-- WINDOW 1: DASHBOARD -->
  <section class="win active" id="win-dash">
    <div class="win-head">
      <div class="win-title">
        <div class="dots"><i></i><i></i><i></i></div>
        <svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>
        داشبورد
      </div>
      <button class="btn btn-sm tap" onclick="loadAll()">بروزرسانی</button>
    </div>
    <div class="win-body">
      <div class="kpi-grid">
        <div class="kpi-card">
          <div class="kpi-top"><span>کاربران فعال</span><svg viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg></div>
          <div class="kpi-val" id="kUsers">0 / 0</div>
          <div class="kpi-sub">مدیریت D1</div>
          <span class="kpi-num">01</span>
        </div>
        <div class="kpi-card">
          <div class="kpi-top"><span>حجم مصرف‌شده</span><svg viewBox="0 0 24 24"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg></div>
          <div class="kpi-val" id="kUsage">0.00 GB</div>
          <div class="kpi-sub">گزارش کل نودها</div>
          <span class="kpi-num">02</span>
        </div>
        <div class="kpi-card">
          <div class="kpi-top"><span>نودهای سالم</span><svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="6" rx="2"/><rect x="3" y="14" width="18" height="6" rx="2"/></svg></div>
          <div class="kpi-val" id="kPool">0</div>
          <div class="kpi-sub">IPv4 / IPv6 / Domain</div>
          <span class="kpi-num">03</span>
        </div>
        <div class="kpi-card">
          <div class="kpi-top"><span>دیتاسنتر لبه</span><svg viewBox="0 0 24 24"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/></svg></div>
          <div class="kpi-val" id="kColo">EDGE</div>
          <div class="kpi-sub" id="kStorage">D1</div>
          <span class="kpi-num">04</span>
        </div>
      </div>

      <div class="kv-box">
        <div class="kv-head">
          <svg viewBox="0 0 24 24"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>
          وضعیت هسته MiLiOS
        </div>
        <div class="kv-row"><span>لایه ذخیره‌سازی</span><code id="kvDb">D1</code></div>
        <div class="kv-row"><span>مسیر مدیریت</span><code id="kvPanel">${esc(panelPath)}</code></div>
        <div class="kv-row"><span>مسیر اشتراک</span><code id="kvSub">${esc(subPath)}</code></div>
        <div class="kv-row"><span>توکن آپدیت خودکار</span><code id="kvTok">بررسی...</code></div>
      </div>
    </div>
  </section>

  <!-- WINDOW 2: USERS -->
  <section class="win" id="win-users">
    <div class="win-head">
      <div class="win-title">
        <div class="dots"><i></i><i></i><i></i></div>
        <svg viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>
        کاربران
      </div>
      <div class="win-acts">
        <button class="btn btn-sm tap" onclick="loadUsers()">بروزرسانی</button>
        <button class="btn btn-prim btn-sm tap" onclick="openUserModal(null)">+ ایجاد کاربر</button>
      </div>
    </div>
    <div class="win-body">
      <!-- 6 Glowing Preset Orbs + Telegram WebProxy Orb -->
      <div class="orbs-wrap">
        <div class="orbs-row">
          <button class="orb orb-lime tap" onclick="quickUser('test')" title="تست ۲۴ ساعته (1GB)">
            <svg viewBox="0 0 24 24"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
          </button>
          <button class="orb orb-sky tap" onclick="quickUser('10gb')" title="استاندارد ۱۰ گیگ">
            <svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
          </button>
          <button class="orb orb-violet tap" onclick="quickUser('50gb')" title="پرفروش ۵۰ گیگ">
            <svg viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
          </button>
          <button class="orb orb-amber tap" onclick="quickUser('100gb')" title="ویژه ۱۰۰ گیگ">
            <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M2 12h20"/></svg>
          </button>
          <button class="orb orb-rose tap" onclick="quickUser('200gb')" title="پرو ۲۰۰ گیگ">
            <svg viewBox="0 0 24 24"><path d="M18 20V10M12 20V4M6 20v-6"/></svg>
          </button>
          <button class="orb orb-cyan tap" onclick="quickUser('unlimited')" title="نامحدود VIP">
            <svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="6" rx="2"/><rect x="3" y="14" width="18" height="6" rx="2"/></svg>
          </button>
        </div>
        <button class="orb orb-sky tap" onclick="openTgModal()" title="ساخت وب‌پروکسی تلگرام">
          <svg viewBox="0 0 24 24"><path d="M22 2L11 13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
        </button>
      </div>

      <div class="users-grid" id="usersList"></div>
    </div>
  </section>

  <!-- WINDOW 3: LIVE SCANNER -->
  <section class="win" id="win-scanner">
    <div class="win-head">
      <div class="win-title">
        <div class="dots"><i></i><i></i><i></i></div>
        <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/></svg>
        اسکنر زنده
      </div>
      <button class="btn btn-prim btn-sm tap" onclick="runLiveScan()">اسکن مخازن</button>
    </div>
    <div class="win-body">
      <div class="scan-grid" id="scanGrid">
        <div class="scan-card on tap" data-src="ipv4"><svg style="stroke:#2dd4bf" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="6" rx="2"/><rect x="3" y="14" width="18" height="6" rx="2"/></svg><span>IPv4</span><div class="sw"></div></div>
        <div class="scan-card tap" data-src="ipv6"><svg style="stroke:#38bdf8" viewBox="0 0 24 24"><path d="M18 20V10M12 20V4M6 20v-6"/></svg><span>IPv6</span><div class="sw"></div></div>
        <div class="scan-card on tap" data-src="domain"><svg style="stroke:#818cf8" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M2 12h20"/></svg><span>Domain</span><div class="sw"></div></div>
        <div class="scan-card on tap" data-src="proxyip"><svg style="stroke:#a78bfa" viewBox="0 0 24 24"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg><span>RelayIP</span><div class="sw"></div></div>
        <div class="scan-card tap" data-src="socks5"><svg style="stroke:#fbbf24" viewBox="0 0 24 24"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg><span>SOCKS5</span><div class="sw"></div></div>
        <div class="scan-card tap" data-src="manual"><svg style="stroke:#fb7185" viewBox="0 0 24 24"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg><span>Manual</span><div class="sw"></div></div>
      </div>

      <div class="fld">
        <label>نتیجه اسکن / آی‌پی‌های تمیز (قابل ویرایش)</label>
        <textarea id="scanOut" placeholder="روی «اسکن مخازن» بزنید یا آی‌پی‌های خود را وارد کنید..."></textarea>
      </div>
      <div class="u-acts2">
        <button class="btn btn-prim tap" onclick="applyCleanIps()">اعمال روی پنل</button>
        <button class="btn tap" onclick="seedPoolFromScan()">ذخیره اتمیک در D1</button>
      </div>
    </div>
  </section>

  <!-- WINDOW 4: MULTI-LOCATION -->
  <section class="win" id="win-multi">
    <div class="win-head">
      <div class="win-title">
        <div class="dots"><i></i><i></i><i></i></div>
        <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8M3.6 15h16.8"/></svg>
        چندلوکیشن
      </div>
      <button class="btn btn-sm tap" onclick="saveRegionDefault()">ذخیره منطقه پیش‌فرض</button>
    </div>
    <div class="win-body">
      <div class="reg-grid" id="regGrid"></div>
      <div class="kv-box">
        <div class="kv-head">مخزن نودهای منطقه انتخابی</div>
        <textarea id="regNodes" readonly style="min-height:110px"></textarea>
      </div>
    </div>
  </section>
</div>

<!-- CONTROL CENTER DRAWER (9 Pure SVG Icons) -->
<div class="backdrop" id="ccModal" onclick="if(event.target===this)closeModal('ccModal')">
  <div class="sheet">
    <div class="sheet-head">
      <div class="brand-box">
        <div class="brand-logo" style="width:32px;height:32px"><img src="${MILI_LOGO_DATA_URI}" alt="MiLi"></div>
        <div class="brand-meta"><b>MiLiOS</b><span>CONTROL CENTER</span></div>
      </div>
      <button class="ico-btn tap" onclick="closeModal('ccModal')"><svg viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>
    </div>
    <div class="cc-grid">
      <button class="cc-item tap" onclick="closeModal('ccModal');openPassModal()"><svg style="stroke:#fbbf24" viewBox="0 0 24 24"><path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.78 7.78 5.5 5.5 0 0 1 7.78-7.78zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"/></svg>تغییر رمز</button>
      <button class="cc-item tap" onclick="closeModal('ccModal');downloadBackup()"><svg style="stroke:#2dd4bf" viewBox="0 0 24 24"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/></svg>بکاپ D1</button>
      <button class="cc-item tap" onclick="closeModal('ccModal');openTgModal()"><svg style="stroke:#38bdf8" viewBox="0 0 24 24"><path d="M22 2L11 13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>وب‌پروکسی</button>
      <button class="cc-item tap" onclick="toggleMode()"><svg style="stroke:#fbbf24" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2"/></svg>روشن/تاریک</button>
      <button class="cc-item tap" onclick="cyclePalette()"><svg style="stroke:#a78bfa" viewBox="0 0 24 24"><circle cx="13.5" cy="6.5" r=".5"/><circle cx="17.5" cy="10.5" r=".5"/><circle cx="8.5" cy="7.5" r=".5"/><circle cx="6.5" cy="12.5" r=".5"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>پالت رنگی</button>
      <button class="cc-item tap" onclick="toggleBg()"><svg style="stroke:#34d399" viewBox="0 0 24 24"><path d="M12 3l1.9 4.6L18.5 9l-4.6 1.9L12 15.5l-1.9-4.6L5.5 9l4.6-1.4z"/></svg>پس‌زمینه</button>
      <button class="cc-item tap" onclick="closeModal('ccModal');openUpdateModal()"><svg style="stroke:#2dd4bf" viewBox="0 0 24 24"><path d="M12 3v12m0 0l-4-4m4 4l4-4"/><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/></svg>آپدیت پنل</button>
      <button class="cc-item tap" onclick="closeModal('ccModal');triggerRestore()"><svg style="stroke:#818cf8" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>بازیابی</button>
      <button class="cc-item tap" onclick="doLogout()"><svg style="stroke:#fb7185" viewBox="0 0 24 24"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>خروج</button>
    </div>
  </div>
</div>

<!-- 6-TAB ADVANCED USER EDITOR MODAL -->
<div class="backdrop" id="userModal" onclick="if(event.target===this)closeModal('userModal')">
  <div class="sheet">
    <div class="sheet-head">
      <b id="umTitle">ایجاد کاربر جدید</b>
      <button class="ico-btn tap" onclick="closeModal('userModal')"><svg viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>
    </div>
    <div class="sheet-body">
      <div class="mtabs">
        <button class="mtab active tap" data-mt="info">اطلاعات کاربر</button>
        <button class="mtab tap" data-mt="proto">پروتکل‌ها</button>
        <button class="mtab tap" data-mt="sec">امنیت و انتقال</button>
        <button class="mtab tap" data-mt="addr">آدرس و منطقه</button>
        <button class="mtab tap" data-mt="adv">پیشرفته</button>
        <button class="mtab tap" data-mt="ext">افزونه‌ها</button>
      </div>

      <input type="hidden" id="uId">
      <!-- Tab 1: Info -->
      <div class="mpane active" id="mp-info">
        <div class="u-acts2">
          <div class="fld"><label>نام کاربری</label><input id="uName" type="text" dir="ltr" placeholder="mili-user-1"></div>
          <div class="fld"><label>یادداشت</label><input id="uNote" type="text" placeholder="توضیح کوتاه..."></div>
        </div>
        <div class="fld"><label>شناسه یکتا (UUID)</label><input id="uUuid" type="text" dir="ltr" placeholder="خالی = تولید خودکار"></div>
        <div class="u-acts2">
          <div class="fld"><label>حجم مجاز (GB · ۰=نامحدود)</label><input id="uLimit" type="number" min="0" value="50"></div>
          <div class="fld"><label>مدت اعتبار (روز · ۰=نامحدود)</label><input id="uDays" type="number" min="0" value="30"></div>
        </div>
      </div>

      <!-- Tab 2: Protocols -->
      <div class="mpane" id="mp-proto">
        <label class="sw-row"><div><b>هسته اصلی (پیشنهادی)</b><small>پایدارترین پروتکل روی لبه کلودفلر</small></div><input type="checkbox" id="pMain" checked><span class="sw"></span></label>
        <label class="sw-row"><div><b>هسته ثانویه (TLS)</b><small>سازگار با تمام کلاینت‌های مدرن</small></div><input type="checkbox" id="pAlt"><span class="sw"></span></label>
        <label class="sw-row"><div><b>وضعیت فعال کاربر</b><small>غیرفعال‌سازی فوری اشتراک بدون حذف</small></div><input type="checkbox" id="uActive" checked><span class="sw"></span></label>
      </div>

      <!-- Tab 3: Security & Ports -->
      <div class="mpane" id="mp-sec">
        <label class="sw-row"><div><b>رمزنگاری ECH</b><small>مخفی‌سازی SNI در لایه TLS</small></div><input type="checkbox" id="uEch"><span class="sw"></span></label>
        <label class="sw-row"><div><b>فرگمنت TLS</b><small>تکه‌تکه‌سازی هدر اتصال برای شبکه‌های محدود</small></div><input type="checkbox" id="uFrag" checked><span class="sw"></span></label>
        <div class="fld">
          <label>پورت‌های امن (TLS)</label>
          <div class="ports-grid" id="tlsPorts">
            <button type="button" class="port-pill on tap" data-p="443">TLS 443</button>
            <button type="button" class="port-pill on tap" data-p="2053">TLS 2053</button>
            <button type="button" class="port-pill on tap" data-p="2083">TLS 2083</button>
            <button type="button" class="port-pill tap" data-p="2087">TLS 2087</button>
            <button type="button" class="port-pill tap" data-p="2096">TLS 2096</button>
            <button type="button" class="port-pill on tap" data-p="8443">TLS 8443</button>
          </div>
        </div>
        <div class="fld">
          <label>پورت‌های HTTP (اختیاری)</label>
          <div class="ports-grid" id="httpPorts">
            <button type="button" class="port-pill tap" data-p="80">HTTP 80</button>
            <button type="button" class="port-pill tap" data-p="8080">HTTP 8080</button>
            <button type="button" class="port-pill tap" data-p="8880">HTTP 8880</button>
            <button type="button" class="port-pill tap" data-p="2052">HTTP 2052</button>
            <button type="button" class="port-pill tap" data-p="2082">HTTP 2082</button>
            <button type="button" class="port-pill tap" data-p="2086">HTTP 2086</button>
            <button type="button" class="port-pill tap" data-p="2095">HTTP 2095</button>
          </div>
        </div>
      </div>

      <!-- Tab 4: Address & Region -->
      <div class="mpane" id="mp-addr">
        <div class="fld">
          <label>منطقه خروجی (Country)</label>
          <select id="uCountry">
            <option value="AUTO">AUTO (خودکار هوشمند)</option>
            <option value="DE">DE — آلمان</option><option value="NL">NL — هلند</option>
            <option value="FI">FI — فنلاند</option><option value="GB">GB — انگلیس</option>
            <option value="US">US — آمریکا</option><option value="FR">FR — فرانسه</option>
            <option value="SG">SG — سنگاپور</option><option value="JP">JP — ژاپن</option>
            <option value="TR">TR — ترکیه</option><option value="SE">SE — سوئد</option>
            <option value="CH">CH — سوئیس</option><option value="PL">PL — لهستان</option>
          </select>
        </div>
        <div class="fld"><label>آی‌پی/دامنه تمیز اختصاصی (هر خط یک مورد)</label><textarea id="uCleanIps" placeholder="104.16.x.x یا دامنه تمیز"></textarea></div>
      </div>

      <!-- Tab 5: Advanced -->
      <div class="mpane" id="mp-adv">
        <div class="fld"><label>نود خروجی اختصاصی (اختیاری)</label><input id="uCustomIp" type="text" dir="ltr" placeholder="ip:port"></div>
      </div>

      <!-- Tab 6: Extensions -->
      <div class="mpane" id="mp-ext">
        <div class="kv-box">
          <div class="kv-row"><span>وب‌پروکسی تلگرام</span><button type="button" class="btn btn-sm tap" onclick="closeModal('userModal');openTgModal()">باز کردن</button></div>
          <div class="kv-row"><span>تمدید سریع +۳۰ روز</span><button type="button" class="btn btn-sm tap" onclick="renewEditingUser()">اعمال +۳۰ روز</button></div>
        </div>
      </div>
    </div>
    <div class="sheet-foot">
      <button class="btn tap" onclick="closeModal('userModal')">انصراف</button>
      <button class="btn btn-prim tap" onclick="saveUser()">ذخیره تغییرات</button>
    </div>
  </div>
</div>

<!-- TELEGRAM WEBPROXY MODAL -->
<div class="backdrop" id="tgModal" onclick="if(event.target===this)closeModal('tgModal')">
  <div class="sheet">
    <div class="sheet-head">
      <b>وب‌پروکسی اختصاصی تلگرام</b>
      <button class="ico-btn tap" onclick="closeModal('tgModal')"><svg viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>
    </div>
    <div class="sheet-body">
      <div class="fld"><label>لینک اتصال مستقیم تلگرام (TLS Secret)</label><input id="tgLink" type="text" dir="ltr" readonly></div>
      <div class="fld"><label>آدرس Relay وب / Bot API</label><input id="tgRelay" type="text" dir="ltr" readonly></div>
      <div class="u-acts2">
        <a class="btn btn-prim tap" id="tgOpenBtn" href="#" target="_blank" style="text-decoration:none">اتصال در تلگرام ↗</a>
        <button class="btn tap" onclick="copyText(document.getElementById('tgLink').value,'لینک پروکسی کپی شد')">کپی لینک</button>
      </div>
      <button class="btn btn-block tap" onclick="loadTgProxy(true)">ساخت سکرت جدید (Rotate)</button>
    </div>
  </div>
</div>

<!-- UPDATE MODAL (1-Click Auto-Update using stored CF_API_TOKEN) -->
<div class="backdrop" id="updModal" onclick="if(event.target===this)closeModal('updModal')">
  <div class="sheet">
    <div class="sheet-head">
      <b>آپدیت خودکار پنل MiLiOS</b>
      <button class="ico-btn tap" onclick="closeModal('updModal')"><svg viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>
    </div>
    <div class="sheet-body">
      <div class="kv-box">
        <div class="kv-row"><span>نسخه فعلی</span><code id="uCurVer">3.1.0</code></div>
        <div class="kv-row"><span>آخرین نسخه</span><code id="uLatVer">...</code></div>
        <div class="kv-row"><span>وضعیت توکن ذخیره شده</span><code id="uTokSt">...</code></div>
      </div>
      <div class="fld" id="uTokBox" style="display:none">
        <label>توکن کلودفلر (فقط یک‌بار وارد کنید تا ذخیره شود)</label>
        <input id="uCfToken" type="password" dir="ltr" placeholder="Cloudflare API Token">
        <a class="btn btn-sm tap" id="uAutoTokLink" href="#" target="_blank" style="text-decoration:none;margin-top:4px">ساخت خودکار توکن محدودشده کلودفلر ↗</a>
      </div>
      <button class="btn btn-prim btn-block tap" id="btnDoUpd" onclick="runSelfUpdate()">شروع آپدیت درجا (با حفظ D1 و کاربران)</button>
    </div>
  </div>
</div>

<!-- PASSWORD MODAL -->
<div class="backdrop" id="passModal" onclick="if(event.target===this)closeModal('passModal')">
  <div class="sheet">
    <div class="sheet-head">
      <b>تغییر رمز عبور پنل</b>
      <button class="ico-btn tap" onclick="closeModal('passModal')"><svg viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>
    </div>
    <div class="sheet-body">
      <div class="fld"><label>رمز عبور فعلی</label><input id="pOld" type="password" dir="ltr"></div>
      <div class="fld"><label>رمز عبور جدید (حداقل ۶ کاراکتر)</label><input id="pNew" type="password" dir="ltr"></div>
      <button class="btn btn-prim btn-block tap" onclick="changePass()">ذخیره رمز جدید</button>
    </div>
  </div>
</div>

<input type="file" id="restoreFile" accept=".json" style="display:none">

<script>
const CFG = ${initCfg};
const PALETTES = ['emerald','sunset','violet','ocean'];
let STATE = { users: [], session: null, selectedRegion: 'AUTO', bgOn: true, deferredPwa: null };

// Register Service Worker for real PWA installability
if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(()=>{});
window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); STATE.deferredPwa = e; });

// Tactile Ripple Engine on all .tap elements
document.addEventListener('pointerdown', (e) => {
  const el = e.target.closest('.tap');
  if (!el) return;
  const rect = el.getBoundingClientRect();
  const w = document.createElement('span');
  const sz = Math.max(rect.width, rect.height);
  w.className = 'ripple-wave';
  w.style.cssText = 'width:'+sz+'px;height:'+sz+'px;left:'+(e.clientX-rect.left-sz/2)+'px;top:'+(e.clientY-rect.top-sz/2)+'px';
  el.appendChild(w);
  setTimeout(() => w.remove(), 540);
});

// Toast Helper
let toastTimer;
function toast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}
function copyText(txt, msg) {
  navigator.clipboard.writeText(txt).then(() => toast(msg || 'کپی شد ✓')).catch(() => toast('کپی ناموفق'));
}
function openModal(id) { document.getElementById(id).classList.add('open'); }
function closeModal(id) { document.getElementById(id).classList.remove('open'); }

// Persisted Theme / Mode / BG
function applyVisualPrefs() {
  const mode = localStorage.getItem('mili_mode') || 'dark';
  const pal = localStorage.getItem('mili_pal') || 'emerald';
  STATE.bgOn = localStorage.getItem('mili_bg') !== '0';
  document.documentElement.setAttribute('data-mode', mode);
  document.documentElement.setAttribute('data-palette', pal);
  document.getElementById('bgCanvas').style.opacity = STATE.bgOn ? '.62' : '0';
}
applyVisualPrefs();

function toggleMode() {
  const next = document.documentElement.getAttribute('data-mode') === 'dark' ? 'light' : 'dark';
  localStorage.setItem('mili_mode', next); applyVisualPrefs(); toast(next === 'light' ? 'تم روشن فعال شد' : 'تم تاریک فعال شد');
}
function cyclePalette() {
  const cur = document.documentElement.getAttribute('data-palette') || 'emerald';
  const next = PALETTES[(PALETTES.indexOf(cur) + 1) % PALETTES.length];
  localStorage.setItem('mili_pal', next); applyVisualPrefs(); toast('پالت رنگی: ' + next);
}
function toggleBg() {
  localStorage.setItem('mili_bg', STATE.bgOn ? '0' : '1'); applyVisualPrefs(); toast(STATE.bgOn ? 'پس‌زمینه متحرک روشن' : 'پس‌زمینه متحرک خاموش');
}

// Tab Switching
document.querySelectorAll('.tab-btn').forEach((b) => {
  b.onclick = () => {
    const t = b.dataset.tab;
    document.querySelectorAll('.tab-btn').forEach(x => x.classList.toggle('active', x === b));
    document.querySelectorAll('.win').forEach(w => w.classList.toggle('active', w.id === 'win-' + t));
  };
});

// Modal 6-Tabs
document.querySelectorAll('.mtab').forEach((b) => {
  b.onclick = () => {
    const t = b.dataset.mt;
    document.querySelectorAll('.mtab').forEach(x => x.classList.toggle('active', x === b));
    document.querySelectorAll('.mpane').forEach(p => p.classList.toggle('active', p.id === 'mp-' + t));
  };
});

// Port Pill Toggles & Scanner Card Toggles
document.querySelectorAll('.port-pill').forEach(p => { p.onclick = () => p.classList.toggle('on'); });
document.querySelectorAll('.scan-card').forEach(c => { c.onclick = () => c.classList.toggle('on'); });

// Taskbar Buttons
document.getElementById('btnDrawer').onclick = () => openModal('ccModal');
document.getElementById('btnTgTop').onclick = () => openTgModal();
document.getElementById('btnBackupTop').onclick = () => downloadBackup();
document.getElementById('btnUpdateTop').onclick = () => openUpdateModal();
document.getElementById('btnSecTop').onclick = () => openPassModal();
document.getElementById('btnRefreshTop').onclick = () => { loadAll(); toast('بروزرسانی شد'); };
document.getElementById('btnLogoutTop').onclick = () => doLogout();
document.getElementById('btnPwa').onclick = async () => {
  if (STATE.deferredPwa) {
    STATE.deferredPwa.prompt();
    const res = await STATE.deferredPwa.userChoice;
    if (res.outcome === 'accepted') toast('اپ MiLiOS نصب شد ✓');
    STATE.deferredPwa = null;
  } else {
    toast('از منوی مرورگر گزینه Add to Home Screen را بزنید');
  }
};

// API Wrapper
async function api(url, opts) {
  const r = await fetch(url, { headers: { 'Content-Type': 'application/json' }, ...(opts || {}) });
  if (r.status === 401) { location.reload(); throw new Error('401'); }
  return r.json();
}

async function loadAll() {
  try {
    const s = await api('/api/session');
    STATE.session = s;
    document.getElementById('kUsers').textContent = (s.stats.active_users || 0) + ' / ' + (s.stats.total_users || 0);
    document.getElementById('kUsage').textContent = ((s.stats.total_used_bytes || 0) / 1073741824).toFixed(2) + ' GB';
    document.getElementById('kPool').textContent = s.stats.proxy_pool_count || 0;
    document.getElementById('kColo').textContent = s.colo || 'EDGE';
    document.getElementById('kStorage').textContent = (s.storage || 'D1').toUpperCase();
    document.getElementById('kvDb').textContent = (s.storage || 'D1').toUpperCase();
    document.getElementById('kvTok').textContent = s.has_cf_token ? 'ذخیره شده ✓' : 'تنظیم نشده';
    document.getElementById('tbSub').textContent = 'v3.1.0 • ' + (s.colo || 'EDGE');
    renderRegions(s.stats.country_counts || {}, s.settings.default_proxy_country || 'AUTO');
    await loadUsers();
    checkUpdateQuiet();
  } catch {}
}

async function loadUsers() {
  const res = await api('/api/users');
  STATE.users = res.users || [];
  const box = document.getElementById('usersList');
  if (!STATE.users.length) {
    box.innerHTML = '<div style="text-align:center;color:var(--muted);padding:24px 10px">هنوز کاربری نساخته‌اید؛ از دکمه‌های دایره‌ای بالا یا «ایجاد کاربر» شروع کنید.</div>';
    return;
  }
  box.innerHTML = STATE.users.map((u) => {
    const subUrl = CFG.origin + CFG.subPath + '/' + encodeURIComponent(u.uuid);
    const stUrl = CFG.origin + '/status/' + encodeURIComponent(u.uuid);
    const usedMb = ((u.used_bytes || 0) / 1048576).toFixed(1);
    const usedGb = ((u.used_bytes || 0) / 1073741824).toFixed(2);
    const pct = u.limit_gb > 0 ? Math.min(100, Math.round(((u.used_bytes || 0) / (u.limit_gb * 1073741824)) * 100)) : 6;
    const expTxt = u.expiry_ts > 0 ? new Date(u.expiry_ts).toLocaleDateString('fa-IR') : 'بدون انقضا';
    return '<article class="u-card">' +
      '<div class="u-head">' +
        '<div><div class="u-name">' + u.username + '</div><div class="u-path">' + CFG.subPath + '/' + u.username + '</div></div>' +
        '<span class="u-status ' + (u.is_active ? '' : 'off') + '">' + (u.is_active ? 'فعال' : 'غیرفعال') + '</span>' +
      '</div>' +
      '<div class="u-usage"><span>مصرف <b>' + usedMb + ' MB</b> (' + usedGb + ' GB)</span><span>' + (u.limit_gb > 0 ? u.limit_gb + ' GB' : 'نامحدود') + '</span></div>' +
      '<div class="bar"><i style="width:' + pct + '%"></i></div>' +
      '<div class="u-tags">' +
        '<span class="tag">' + (u.protocol || 'both').toUpperCase() + '</span>' +
        '<span class="tag">' + (u.proxy_country || 'AUTO') + '</span>' +
        '<span class="tag">' + expTxt + '</span>' +
      '</div>' +
      '<div class="u-acts2">' +
        '<button class="btn btn-prim tap" onclick="copyText(\\'' + subUrl + '\\',\\'لینک ساب کپی شد ✓\\')">کپی ساب</button>' +
        '<a class="btn tap" style="text-decoration:none" href="' + stUrl + '" target="_blank">وضعیت ↗</a>' +
      '</div>' +
      '<button class="btn btn-block tap" onclick="openUserModal(' + u.id + ')">ویرایش پیشرفته</button>' +
      '<button class="drawer-toggle tap" onclick="toggleDrawer(this)"><span>لینک‌ها و ابزارها</span><span>+</span></button>' +
      '<div class="drawer-body"><div class="drawer-inner"><div class="drawer-grid">' +
        '<button class="btn btn-sm tap" onclick="copyText(\\'' + subUrl + '?format=clash\\',\\'لینک Clash کپی شد\\')">Clash</button>' +
        '<button class="btn btn-sm tap" onclick="copyText(\\'' + subUrl + '?format=singbox\\',\\'لینک Singbox کپی شد\\')">Singbox</button>' +
        '<button class="btn btn-sm tap" onclick="copyText(\\'' + subUrl + '?format=raw\\',\\'لینک‌های خام کپی شد\\')">لینک خام</button>' +
        '<button class="btn btn-sm tap" onclick="renewUser(' + u.id + ')">تمدید +۳۰ روز</button>' +
        '<button class="btn btn-sm tap" onclick="toggleUser(' + u.id + ',' + (u.is_active ? 0 : 1) + ')">' + (u.is_active ? 'غیرفعال‌سازی' : 'فعال‌سازی') + '</button>' +
        '<button class="btn btn-sm btn-danger tap" onclick="delUser(' + u.id + ')">حذف</button>' +
      '</div></div></div>' +
    '</article>';
  }).join('');
}

function toggleDrawer(btn) {
  const body = btn.nextElementSibling;
  const open = body.classList.toggle('open');
  btn.lastElementChild.textContent = open ? '−' : '+';
}

async function quickUser(preset) {
  toast('در حال ساخت سریع...');
  const r = await api('/api/users/quick', { method: 'POST', body: JSON.stringify({ preset, country: STATE.selectedRegion }) });
  if (r.ok) { toast('کاربر ' + r.user.username + ' ساخته شد ✓'); loadAll(); } else { toast(r.error || 'خطا'); }
}

function openUserModal(id) {
  const u = id ? STATE.users.find(x => x.id === id) : null;
  document.getElementById('uId').value = u ? u.id : '';
  document.getElementById('umTitle').textContent = u ? 'ویرایش «' + u.username + '»' : 'ایجاد کاربر جدید';
  document.getElementById('uName').value = u ? u.username : '';
  document.getElementById('uNote').value = u ? (u.note || '') : '';
  document.getElementById('uUuid').value = u ? u.uuid : '';
  document.getElementById('uLimit').value = u ? u.limit_gb : 50;
  document.getElementById('uDays').value = u && u.expiry_ts > Date.now() ? Math.ceil((u.expiry_ts - Date.now()) / 86400000) : (u ? 0 : 30);
  document.getElementById('pMain').checked = !u || u.protocol !== atob('dHJvamFu');
  document.getElementById('pAlt').checked = Boolean(u && (u.protocol === 'both' || u.protocol === atob('dHJvamFu')));
  document.getElementById('uActive').checked = !u || u.is_active === 1;
  document.getElementById('uEch').checked = Boolean(u && u.ech_enabled === 1);
  document.getElementById('uFrag').checked = !u || u.fragment_enabled === 1;
  document.getElementById('uCountry').value = u ? (u.proxy_country || 'AUTO') : 'AUTO';
  document.getElementById('uCleanIps').value = u ? (u.clean_ips || '') : '';
  document.getElementById('uCustomIp').value = u ? (u.custom_proxy_ip || '') : '';
  const activePorts = new Set((u ? u.ports : '443,2053,2083,8443').split(',').map(s => s.trim()));
  document.querySelectorAll('.port-pill').forEach(p => p.classList.toggle('on', activePorts.has(p.dataset.p)));
  openModal('userModal');
}

async function saveUser() {
  const id = document.getElementById('uId').value;
  const pMain = document.getElementById('pMain').checked;
  const pAlt = document.getElementById('pAlt').checked;
  const proto = pMain && pAlt ? 'both' : pAlt ? atob('dHJvamFu') : atob('dmxlc3M=');
  const ports = Array.from(document.querySelectorAll('.port-pill.on')).map(p => p.dataset.p).join(',') || '443';
  const payload = {
    username: document.getElementById('uName').value.trim() || ('mili-' + Math.random().toString(36).slice(2, 6)),
    note: document.getElementById('uNote').value.trim(),
    uuid: document.getElementById('uUuid').value.trim() || undefined,
    limit_gb: Number(document.getElementById('uLimit').value || 0),
    expiry_days: Number(document.getElementById('uDays').value || 0),
    protocol: proto,
    is_active: document.getElementById('uActive').checked ? 1 : 0,
    ech_enabled: document.getElementById('uEch').checked ? 1 : 0,
    fragment_enabled: document.getElementById('uFrag').checked ? 1 : 0,
    proxy_country: document.getElementById('uCountry').value,
    clean_ips: document.getElementById('uCleanIps').value.trim(),
    custom_proxy_ip: document.getElementById('uCustomIp').value.trim(),
    ports
  };
  const r = await api(id ? '/api/users/' + id : '/api/users', { method: id ? 'PUT' : 'POST', body: JSON.stringify(payload) });
  if (r.ok) { closeModal('userModal'); toast('تغییرات ذخیره شد ✓'); loadAll(); } else { toast(r.error || 'خطا در ذخیره'); }
}

async function renewUser(id) {
  const r = await api('/api/users/' + id + '/renew', { method: 'POST', body: JSON.stringify({ days: 30 }) });
  if (r.ok) { toast('۳۰ روز تمدید شد ✓'); loadAll(); }
}
function renewEditingUser() { const id = document.getElementById('uId').value; if (id) renewUser(Number(id)); }
async function toggleUser(id, active) {
  const r = await api('/api/users/' + id, { method: 'PUT', body: JSON.stringify({ is_active: active }) });
  if (r.ok) { toast(active ? 'کاربر فعال شد' : 'کاربر غیرفعال شد'); loadAll(); }
}
async function delUser(id) {
  if (!confirm('حذف این کاربر؟')) return;
  const r = await api('/api/users/' + id, { method: 'DELETE' });
  if (r.ok) { toast('کاربر حذف شد'); loadAll(); }
}

// Telegram WebProxy
async function openTgModal() { openModal('tgModal'); await loadTgProxy(false); }
async function loadTgProxy(rotate) {
  const r = await api('/api/tg-proxy', { method: rotate ? 'POST' : 'GET', body: rotate ? JSON.stringify({ rotate: true }) : undefined });
  if (r.ok) {
    document.getElementById('tgLink').value = r.tg_link;
    document.getElementById('tgRelay').value = r.relay_url;
    document.getElementById('tgOpenBtn').href = r.tg_link;
    if (rotate) toast('سکرت جدید ساخته شد ✓');
  }
}

// Live Scanner
async function runLiveScan() {
  const srcs = Array.from(document.querySelectorAll('.scan-card.on')).map(c => c.dataset.src);
  toast('در حال اسکن مخازن زنده...');
  const r = await api('/api/sources/fetch-live', { method: 'POST', body: JSON.stringify({ sources: srcs }) });
  if (r.ok) {
    document.getElementById('scanOut').value = (r.ips || []).slice(0, 60).join('\\n');
    toast((r.ips || []).length + ' نود سالم دریافت شد ✓');
  } else { toast(r.error || 'خطا در اسکن'); }
}
async function applyCleanIps() {
  const v = document.getElementById('scanOut').value.trim();
  if (!v) return toast('ابتدا اسکن را اجرا کنید');
  const r = await api('/api/settings', { method: 'POST', body: JSON.stringify({ default_clean_ips: v }) });
  if (r.ok) toast('روی تمام ساب‌ها اعمال شد ✓');
}
async function seedPoolFromScan() {
  const v = document.getElementById('scanOut').value.trim();
  const r = await api('/api/proxy-pool/seed', { method: 'POST', body: JSON.stringify({ raw: v }) });
  if (r.ok) { toast('در دیتابیس D1 ذخیره شد ✓'); loadAll(); }
}

// Multi-Location
function renderRegions(counts, defCountry) {
  STATE.selectedRegion = defCountry || 'AUTO';
  const keys = ['AUTO', ...Object.keys(counts).sort()];
  document.getElementById('regGrid').innerHTML = keys.map(c =>
    '<button class="reg-btn tap ' + (c === STATE.selectedRegion ? 'active' : '') + '" onclick="selectRegion(\\'' + c + '\\')"><span>' + c + '</span><span style="opacity:.6">' + (counts[c] || '∞') + '</span></button>'
  ).join('');
  loadRegionNodes(STATE.selectedRegion);
}
async function selectRegion(cc) {
  STATE.selectedRegion = cc;
  document.querySelectorAll('.reg-btn').forEach(b => b.classList.toggle('active', b.firstElementChild.textContent === cc));
  loadRegionNodes(cc);
}
async function loadRegionNodes(cc) {
  const r = await api('/api/proxy-pool?country=' + encodeURIComponent(cc === 'AUTO' ? '' : cc));
  document.getElementById('regNodes').value = (r.entries || []).slice(0, 40).map(e => e.address + ' #' + e.country).join('\\n');
}
async function saveRegionDefault() {
  const r = await api('/api/settings', { method: 'POST', body: JSON.stringify({ default_proxy_country: STATE.selectedRegion }) });
  if (r.ok) toast('منطقه پیش‌فرض: ' + STATE.selectedRegion);
}

// Backup / Restore
async function downloadBackup() {
  const r = await api('/api/backup/export');
  const blob = new Blob([JSON.stringify(r, null, 2)], { type: 'application/json' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'milios-backup.json'; a.click();
  toast('فایل بکاپ دانلود شد ✓');
}
function triggerRestore() { document.getElementById('restoreFile').click(); }
document.getElementById('restoreFile').onchange = async (e) => {
  const f = e.target.files[0]; if (!f) return;
  const txt = await f.text();
  const r = await api('/api/backup/import', { method: 'POST', body: txt });
  if (r.ok) { toast('بازیابی با موفقیت انجام شد ✓'); loadAll(); } else { toast(r.error || 'خطا در بازیابی'); }
};

// Self-Update (1-click with stored CF_API_TOKEN)
async function checkUpdateQuiet() {
  try {
    const r = await api('/api/check-update');
    document.getElementById('uCurVer').textContent = r.current || '3.1.0';
    document.getElementById('uLatVer').textContent = r.latest || '3.1.0';
    document.getElementById('uTokSt').textContent = r.has_token ? 'ذخیره شده روی کلودفلر ✓' : 'نیاز به ورود یک‌باره';
    document.getElementById('uTokBox').style.display = r.has_token ? 'none' : 'grid';
    document.getElementById('uAutoTokLink').href = CFG.tokenBase + encodeURIComponent('mili-' + Math.random().toString(36).slice(2, 7));
    if (r.has_update) {
      document.getElementById('updDot').classList.add('show');
      document.getElementById('updBanner').classList.add('show');
      document.getElementById('updBannerTitle').textContent = 'نسخه جدید v' + r.latest + ' آماده است';
      document.getElementById('updBannerSub').textContent = r.notes || 'برای بروزرسانی ۱ کلیکی ضربه بزنید';
    }
  } catch {}
}
function openUpdateModal() { openModal('updModal'); checkUpdateQuiet(); }
async function runSelfUpdate() {
  const btn = document.getElementById('btnDoUpd');
  btn.disabled = true; btn.textContent = 'در حال بروزرسانی روی کلودفلر...';
  try {
    const cf_api_token = (document.getElementById('uCfToken')?.value || '').trim();
    const r = await api('/api/update-panel', { method: 'POST', body: JSON.stringify({ cf_api_token }) });
    if (r.ok) { toast(r.message || 'آپدیت انجام شد ✓'); setTimeout(() => location.reload(), 1500); }
    else { toast(r.error || 'خطا در آپدیت'); }
  } finally { btn.disabled = false; btn.textContent = 'شروع آپدیت درجا (با حفظ D1 و کاربران)'; }
}

// Password & Logout
function openPassModal() { openModal('passModal'); }
async function changePass() {
  const r = await api('/api/change-password', { method: 'POST', body: JSON.stringify({ current: document.getElementById('pOld').value, next: document.getElementById('pNew').value }) });
  if (r.ok) { closeModal('passModal'); toast('رمز عبور تغییر کرد ✓'); } else { toast(r.error || 'خطا'); }
}
async function doLogout() { await api('/api/logout', { method: 'POST' }); location.reload(); }

// Smooth Orbital Background Canvas
(function(){
  const c = document.getElementById('bgCanvas'), ctx = c.getContext('2d');
  let w, h, t = 0;
  function resize(){ w = c.width = innerWidth; h = c.height = innerHeight; }
  resize(); addEventListener('resize', resize);
  const stars = Array.from({length: 34}, () => ({ r: 70 + Math.random()*280, a: Math.random()*6.28, s: (Math.random()-.5)*.004, sz: 1 + Math.random()*2 }));
  function frame(){
    if (STATE.bgOn) {
      ctx.clearRect(0, 0, w, h); t += .003;
      const cx = w/2, cy = h*.32;
      ctx.strokeStyle = 'rgba(45,212,191,0.08)';
      [110, 195, 290].forEach((r, i) => {
        ctx.beginPath();
        ctx.ellipse(cx, cy, r, r * .44, t * (i % 2 ? -.15 : .18), 0, Math.PI * 2);
        ctx.stroke();
      });
      stars.forEach(p => {
        p.a += p.s;
        const x = cx + Math.cos(p.a) * p.r, y = cy + Math.sin(p.a) * p.r * .44;
        ctx.fillStyle = 'rgba(129,140,248,0.48)';
        ctx.beginPath(); ctx.arc(x, y, p.sz, 0, Math.PI * 2); ctx.fill();
      });
    }
    requestAnimationFrame(frame);
  }
  frame();
})();

loadAll();
</script>
</body>
</html>`;
}
