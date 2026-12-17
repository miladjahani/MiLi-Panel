import { MILI_LOGO_DATA_URI } from '../logo';
import { PanelSettings, UserRecord } from '../types';
import { MILI_STYLES } from './styles';

const FONTS_LINK = `<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&family=Vazirmatn:wght@400;500;600&display=swap" rel="stylesheet">`;

const ICONS = {
  grid: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/></svg>`,
  users: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  globe: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
  sliders: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/></svg>`,
  plus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
  shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
  database: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>`,
  cloud: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>`,
  activity: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>`,
  logout: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>`
};

export function renderManifestJson(): string {
  return JSON.stringify(
    {
      name: 'پنل MiLi',
      short_name: 'MiLi',
      start_url: '/mili',
      display: 'standalone',
      background_color: '#111114',
      theme_color: '#e11d48',
      icons: [{ src: MILI_LOGO_DATA_URI, sizes: '128x128', type: 'image/jpeg' }]
    },
    null,
    2
  );
}

export function renderServiceWorkerJs(): string {
  return `self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));`;
}

export function renderAuthPage(mode: 'setup' | 'login', theme: string, panelPath: string): string {
  const isSetup = mode === 'setup';
  const title = isSetup ? 'راه‌اندازی اولیه پنل MiLi' : 'ورود به پنل MiLi';
  const subtitle = isSetup
    ? 'یک رمز عبور امن (حداقل ۶ کاراکتر) تعیین کنید تا دیتابیس D1 و مخزن پروکسی آی‌پی به‌صورت اتمیک آماده شوند'
    : 'برای دسترسی به مدیریت کاربران و تنظیمات لبه، رمز عبور پنل را وارد کنید';
  const btnText = isSetup ? 'تنظیم رمز و راه‌اندازی اتمیک' : 'ورود به پنل';
  const endpoint = isSetup ? '/api/setup' : '/api/login';

  return `<!DOCTYPE html>
<html lang="fa" dir="rtl" data-theme="${theme}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${title}</title>
  <link rel="manifest" href="/manifest.json">
  ${FONTS_LINK}
  <style>${MILI_STYLES}
    .auth-wrap{min-height:100vh;display:flex;align-items:center;justify-content:center;padding:24px}
    .auth-card{width:100%;max-width:420px;background:var(--bg-card);border:1px solid var(--hairline-strong);border-radius:28px;padding:32px}
    .auth-logo{width:64px;height:64px;border-radius:18px;object-fit:cover;border:1px solid var(--hairline-strong);margin-bottom:20px}
    .err{color:var(--negative);font-size:13px;min-height:20px;margin-bottom:12px}
  </style>
</head>
<body>
  <div class="auth-wrap">
    <div class="auth-card">
      <img class="auth-logo" src="${MILI_LOGO_DATA_URI}" alt="MiLi">
      <h1 style="margin:0 0 8px;font-size:22px;font-weight:500">${title}</h1>
      <p style="margin:0 0 24px;font-size:14px;color:var(--text-secondary)">${subtitle}</p>
      <form id="authForm">
        <div class="field">
          <label for="pwd">رمز عبور مدیریت</label>
          <input id="pwd" type="password" class="input ltr-input" required minlength="6" autocomplete="${isSetup ? 'new-password' : 'current-password'}" placeholder="••••••••">
        </div>
        <div id="errBox" class="err"></div>
        <button id="submitBtn" type="submit" class="btn btn-primary" style="width:100%;height:44px">${btnText}</button>
      </form>
    </div>
  </div>
  <script>
    document.getElementById('authForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = document.getElementById('submitBtn');
      const err = document.getElementById('errBox');
      err.textContent = '';
      btn.disabled = true;
      try {
        const res = await fetch('${endpoint}', {
          method: 'POST',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify({ password: document.getElementById('pwd').value })
        });
        const data = await res.json();
        if (!res.ok) { err.textContent = data.error || 'خطا در ورود'; btn.disabled = false; return; }
        location.href = '${panelPath}';
      } catch {
        err.textContent = 'خطا در ارتباط با سرور';
        btn.disabled = false;
      }
    });
  </script>
</body>
</html>`;
}

export function renderClientStatusPage(user: UserRecord, origin: string, subPath: string, theme: string): string {
  const usedGb = (user.used_bytes / (1024 ** 3)).toFixed(2);
  const limitGb = user.limit_gb > 0 ? user.limit_gb.toFixed(1) : 'نامحدود';
  const pct = user.limit_gb > 0 ? Math.min(100, Math.round((user.used_bytes / (user.limit_gb * 1024 ** 3)) * 100)) : 8;
  const subUrl = `${origin}${subPath}/${user.uuid}`;
  const clashUrl = `${subUrl}?format=clash`;
  const singboxUrl = `${subUrl}?format=singbox`;
  const statusText = user.is_active ? 'فعال' : 'غیرفعال';
  const expireText = user.expiry_ts > 0 ? new Date(user.expiry_ts).toLocaleDateString('fa-IR') : 'نامحدود';

  return `<!DOCTYPE html>
<html lang="fa" dir="rtl" data-theme="${theme}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>وضعیت اشتراک MiLi</title>
  ${FONTS_LINK}
  <style>${MILI_STYLES}
    .st-wrap{max-width:560px;margin:40px auto;padding:0 16px}
    .qr-img{width:176px;height:176px;border-radius:16px;background:#fff;padding:8px;display:block;margin:16px auto}
  </style>
</head>
<body>
  <div class="st-wrap">
    <div class="card">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:20px">
        <div style="display:flex;align-items:center;gap:12px">
          <img class="brand-logo" src="${MILI_LOGO_DATA_URI}" alt="MiLi">
          <div>
            <div style="font-size:17px;font-weight:500"><bdi>${user.username}</bdi></div>
            <div style="font-size:12px;color:var(--text-muted)">سرویس MiLi Edge · منطقه <bdi class="mono">${user.proxy_country}</bdi></div>
          </div>
        </div>
        <span class="pill ${user.is_active ? 'pill-ok' : 'pill-off'}">${statusText}</span>
      </div>

      <div style="margin-bottom:20px">
        <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:8px">
          <span style="color:var(--text-secondary)">حجم مصرفی</span>
          <span class="mono">${usedGb} / ${limitGb} GB</span>
        </div>
        <div class="bar-track" style="height:10px"><div class="bar-fill" style="width:${pct}%"></div></div>
        <div style="display:flex;justify-content:space-between;font-size:12px;color:var(--text-muted);margin-top:8px">
          <span>انقضا: ${expireText}</span>
          <span>پروتکل: <bdi class="mono">${user.protocol.toUpperCase()}</bdi></span>
        </div>
      </div>

      <img class="qr-img" src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(subUrl)}" alt="QR">

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:16px">
        <button class="btn btn-primary" onclick="copyText('${subUrl}')">کپی لینک v2rayNG / Hiddify</button>
        <button class="btn" onclick="copyText('${clashUrl}')">کپی لینک Clash Meta</button>
        <button class="btn" onclick="copyText('${singboxUrl}')">کپی لینک Sing-Box</button>
        <button class="btn" onclick="copyText('${subUrl}?format=raw')">کپی لینک‌های خام</button>
      </div>
    </div>
  </div>
  <div id="toast" class="toast">کپی شد</div>
  <script>
    function copyText(t){navigator.clipboard.writeText(t).then(()=>{const el=document.getElementById('toast');el.classList.add('show');setTimeout(()=>el.classList.remove('show'),1800);});}
  </script>
</body>
</html>`;
}

export function renderDashboardPage(
  settings: PanelSettings,
  origin: string,
  panelPath: string,
  subPath: string
): string {
  return `<!DOCTYPE html>
<html lang="fa" dir="rtl" data-theme="${settings.theme || 'crimson'}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>پنل مدیریت MiLi</title>
  <link rel="manifest" href="/manifest.json">
  ${FONTS_LINK}
  <style>${MILI_STYLES}</style>
</head>
<body>
  <div class="shell">
    <!-- Desktop Material 3 Expressive Navigation Rail -->
    <aside class="rail">
      <div class="brand-row">
        <img class="brand-logo" src="${MILI_LOGO_DATA_URI}" alt="MiLi">
        <div>
          <div class="brand-title">پنل MiLi</div>
          <div class="brand-sub"><span class="live-dot"></span><span id="railColo" class="mono">EDGE</span></div>
        </div>
      </div>

      <div class="nav-group">
        <div class="nav-label">مدیریت</div>
        <button class="nav-item active" data-view="overview" onclick="switchView('overview')">${ICONS.grid}<span>نمای کلی</span></button>
        <button class="nav-item" data-view="users" onclick="switchView('users')">${ICONS.users}<span>کاربران و اشتراک</span></button>
        <button class="nav-item" data-view="proxies" onclick="switchView('proxies')">${ICONS.globe}<span>مخزن پروکسی آی‌پی</span></button>
        <button class="nav-item" data-view="settings" onclick="switchView('settings')">${ICONS.sliders}<span>تنظیمات و تم</span></button>
      </div>

      <div style="margin-top:auto" class="nav-group">
        <button class="nav-item" onclick="openPlacementModal()">${ICONS.cloud}<span>منطقه استقرار (Placement)</span></button>
        <button class="nav-item" onclick="logout()">${ICONS.logout}<span>خروج</span></button>
      </div>
    </aside>

    <!-- Main Content -->
    <main class="main">
      <!-- OVERVIEW VIEW -->
      <section id="view-overview" class="view active">
        <div class="topbar">
          <div>
            <h1 class="page-title">نمای کلی MiLi</h1>
            <div class="page-meta">وضعیت هسته لبه، دیتابیس اتمیک D1 و استخر پروکسی آی‌پی</div>
          </div>
          <div style="display:flex;gap:10px">
            <button class="btn" onclick="runHealthCheck()">بررسی سلامت</button>
            <button class="btn btn-primary" onclick="openUserModal()">${ICONS.plus}<span>کاربر جدید</span></button>
          </div>
        </div>

        <div class="stats-grid">
          <div class="stat-card">
            <div class="stat-label">کاربران فعال</div>
            <div id="stActive" class="stat-value mono">0</div>
            <div id="stTotal" class="stat-delta">از مجموع ۰ کاربر</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">ترافیک کل ثبت‌شده</div>
            <div id="stTraffic" class="stat-value mono">0.00 GB</div>
            <div class="stat-delta">ثبت بهینه دسته‌ای در D1</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">پروکسی آی‌پی آماده</div>
            <div id="stProxies" class="stat-value mono">0</div>
            <div class="stat-delta">۲۱ منطقه فعال کلودفلر</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">حالت ذخیره‌سازی</div>
            <div id="stStorage" class="stat-value mono">D1</div>
            <div id="stColo" class="stat-delta">مرکز داده لبه: EDGE</div>
          </div>
        </div>

        <!-- Specialized Android 17/18 Quick-Action Control Deck -->
        <div class="quick-deck">
          <button class="q-tile" onclick="openUserModal()">
            <span class="q-icon">${ICONS.plus}</span>
            <div><div class="q-title">ساخت اشتراک فوری</div><div class="q-sub">VLESS + Trojan + فرگمنت</div></div>
          </button>
          <button class="q-tile" onclick="atomicSeedD1()">
            <span class="q-icon">${ICONS.database}</span>
            <div><div class="q-title">سید اتمیک D1</div><div class="q-sub">پرکردن امن پروکسی آی‌پی</div></div>
          </button>
          <button class="q-tile" onclick="openPlacementModal()">
            <span class="q-icon">${ICONS.cloud}</span>
            <div><div class="q-title">پلایسمنت کلودفلر</div><div class="q-sub">انتخاب Smart / GCP / AWS</div></div>
          </button>
          <button class="q-tile" onclick="switchView('settings')">
            <span class="q-icon">${ICONS.shield}</span>
            <div><div class="q-title">استتار ضد ابیوس</div><div class="q-sub">صفحه اصلی امن و مخفی</div></div>
          </button>
        </div>

        <div class="content-grid">
          <div class="card">
            <div class="card-head">
              <h2 class="card-title">آخرین کاربران</h2>
              <button class="btn btn-sm" onclick="switchView('users')">مشاهده همه</button>
            </div>
            <div class="table-wrap">
              <table>
                <thead><tr><th>نام کاربری</th><th>منطقه</th><th>مصرف</th><th>وضعیت</th><th>عملیات</th></tr></thead>
                <tbody id="recentUsersBody"></tbody>
              </table>
            </div>
          </div>

          <div class="card">
            <div class="card-head">
              <h2 class="card-title">توزیع مخزن پروکسی</h2>
              <span class="pill mono">21 Region</span>
            </div>
            <div id="countryBars" class="bar-list"></div>
          </div>
        </div>
      </section>

      <!-- USERS VIEW -->
      <section id="view-users" class="view">
        <div class="topbar">
          <div>
            <h1 class="page-title">کاربران و لینک‌های اشتراک</h1>
            <div class="page-meta">مدیریت حجم، انقضا، کشور پروکسی آی‌پی و خروجی v2rayNG / Clash / Sing-Box</div>
          </div>
          <button class="btn btn-primary" onclick="openUserModal()">${ICONS.plus}<span>افزودن کاربر</span></button>
        </div>
        <div class="card">
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>نام کاربری</th>
                  <th>پروتکل</th>
                  <th>پروکسی کشور</th>
                  <th>حجم مصرفی</th>
                  <th>وضعیت</th>
                  <th>عملیات</th>
                </tr>
              </thead>
              <tbody id="allUsersBody"></tbody>
            </table>
          </div>
        </div>
      </section>

      <!-- PROXIES VIEW -->
      <section id="view-proxies" class="view">
        <div class="topbar">
          <div>
            <h1 class="page-title">مخزن پروکسی آی‌پی MiLi</h1>
            <div class="page-meta">آی‌پی‌های اسکن‌شده بر اساس کشور با قابلیت تست زنده و تزریق اتمیک به D1</div>
          </div>
          <div style="display:flex;gap:10px;flex-wrap:wrap">
            <select id="proxyCountryFilter" class="input" style="width:140px" onchange="loadProxies()">
              <option value="ALL">همه کشورها</option>
            </select>
            <button class="btn btn-primary" onclick="atomicSeedD1()">سید اتمیک به D1</button>
          </div>
        </div>

        <div class="card" style="margin-bottom:16px">
          <div class="card-head">
            <h2 class="card-title">تست سریع پروکسی آی‌پی</h2>
          </div>
          <div style="display:flex;gap:10px;flex-wrap:wrap">
            <input id="testProxyInput" class="input ltr-input" style="flex:1;min-width:220px" placeholder="89.117.1.150:443">
            <button class="btn btn-primary" onclick="testSingleProxy()">سنجش تاخیر</button>
          </div>
          <div id="testProxyResult" style="margin-top:10px;font-size:13px;color:var(--text-secondary)"></div>
        </div>

        <div class="card">
          <div class="table-wrap">
            <table>
              <thead><tr><th>آدرس پروکسی</th><th>کشور</th><th>وضعیت</th><th>عملیات</th></tr></thead>
              <tbody id="proxyTableBody"></tbody>
            </table>
          </div>
        </div>
      </section>

      <!-- SETTINGS & THEMES VIEW -->
      <section id="view-settings" class="view">
        <div class="topbar">
          <div>
            <h1 class="page-title">تنظیمات هسته و ظاهر</h1>
            <div class="page-meta">انتخاب تم اندروید ۱۷ و ۱۸، استتار ضد ابیوس، فرگمنت و اتصال API کلودفلر</div>
          </div>
          <button class="btn btn-primary" onclick="saveSettings()">ذخیره تنظیمات</button>
        </div>

        <div class="content-grid">
          <div class="card">
            <h2 class="card-title" style="margin-bottom:16px">تم‌های پویا (Android 17/18 Expressive)</h2>
            <div class="theme-grid" style="margin-bottom:24px">
              <button class="theme-chip" data-th="crimson" onclick="pickTheme('crimson')"><span class="swatch" style="background:#e11d48"></span><span>کریمسون MiLi</span></button>
              <button class="theme-chip" data-th="graphite" onclick="pickTheme('graphite')"><span class="swatch" style="background:#ededf0"></span><span>گرافیت خالص</span></button>
              <button class="theme-chip" data-th="emerald" onclick="pickTheme('emerald')"><span class="swatch" style="background:#10b981"></span><span>زمرد سیگنال</span></button>
              <button class="theme-chip" data-th="cobalt" onclick="pickTheme('cobalt')"><span class="swatch" style="background:#3b82f6"></span><span>کبالت دقیق</span></button>
              <button class="theme-chip" data-th="warm-light" onclick="pickTheme('warm-light')"><span class="swatch" style="background:#f7f4ee"></span><span>روشن گرم</span></button>
              <button class="theme-chip" data-th="pure-light" onclick="pickTheme('pure-light')"><span class="swatch" style="background:#ffffff"></span><span>روشن خالص</span></button>
            </div>

            <h2 class="card-title" style="margin-bottom:14px">استتار ضد ابیوس و مسیرها</h2>
            <div class="form-grid-2">
              <div class="field">
                <label>حالت صفحه اصلی (Camouflage)</label>
                <select id="setCamoMode">
                  <option value="status">صفحه وضعیت سرویس (توصیه‌شده)</option>
                  <option value="blog">وبلاگ مهندسی شبکه</option>
                  <option value="nginx">صفحه پیش‌فرض Nginx</option>
                  <option value="proxy">پروکسی معکوس آدرس دلخواه</option>
                </select>
              </div>
              <div class="field">
                <label>آدرس سایت جایگزین (در حالت پروکسی)</label>
                <input id="setCamoUrl" class="input ltr-input" placeholder="https://example.com">
              </div>
              <div class="field">
                <label>مسیر مخفی پنل</label>
                <input id="setPanelPath" class="input ltr-input" value="${panelPath}">
              </div>
              <div class="field">
                <label>مسیر لینک اشتراک</label>
                <input id="setSubPath" class="input ltr-input" value="${subPath}">
              </div>
            </div>

            <div class="field">
              <label>آی‌پی‌های تمیز پیش‌فرض (هر خط یک دامنه یا آی‌پی)</label>
              <textarea id="setCleanIps" rows="4" class="ltr-input"></textarea>
            </div>
          </div>

          <div class="card">
            <h2 class="card-title" style="margin-bottom:14px">تنظیمات فرگمنت، ECH و کلودفلر</h2>
            <div class="field"><label>طول فرگمنت (Fragment Length)</label><input id="setFragLen" class="input ltr-input" placeholder="10-20"></div>
            <div class="field"><label>فاصله فرگمنت (Interval ms)</label><input id="setFragInt" class="input ltr-input" placeholder="10-20"></div>
            <div class="field"><label>دامنه ECH</label><input id="setEchDomain" class="input ltr-input" placeholder="cloudflare-ech.com"></div>
            <div class="field"><label>Cloudflare Account ID</label><input id="setCfAcc" class="input ltr-input" placeholder="32-char hex"></div>
            <div class="field"><label>Cloudflare API Token</label><input id="setCfTok" type="password" class="input ltr-input" placeholder="Bearer Token"></div>
            <div class="field"><label>نام ورکر (برای Placement)</label><input id="setWorkerName" class="input ltr-input" placeholder="mili-edge-hub"></div>
          </div>
        </div>
      </section>
    </main>
  </div>

  <!-- Mobile Android 17/18 Floating Pill Bottom Navigation -->
  <nav class="bottom-nav">
    <button class="bnav-btn active" data-view="overview" onclick="switchView('overview')">${ICONS.grid}<span>نمای کلی</span></button>
    <button class="bnav-btn" data-view="users" onclick="switchView('users')">${ICONS.users}<span>کاربران</span></button>
    <button class="bnav-btn" data-view="proxies" onclick="switchView('proxies')">${ICONS.globe}<span>پروکسی</span></button>
    <button class="bnav-btn" data-view="settings" onclick="switchView('settings')">${ICONS.sliders}<span>تنظیمات</span></button>
  </nav>

  <!-- Create/Edit User Modal -->
  <div id="userModal" class="modal-backdrop">
    <div class="modal">
      <div class="card-head">
        <h2 id="userModalTitle" class="card-title">ایجاد کاربر جدید</h2>
        <button class="btn btn-sm" onclick="closeModal('userModal')">بستن</button>
      </div>
      <input type="hidden" id="uId">
      <div class="form-grid-2">
        <div class="field"><label>نام کاربری</label><input id="uName" class="input" placeholder="ali-mobile"></div>
        <div class="field">
          <label>پروتکل</label>
          <select id="uProto">
            <option value="both">VLESS + Trojan</option>
            <option value="vless">فقط VLESS</option>
            <option value="trojan">فقط Trojan</option>
          </select>
        </div>
        <div class="field"><label>حجم مجاز (GB · ۰ = نامحدود)</label><input id="uLimit" type="number" class="input ltr-input" value="50"></div>
        <div class="field"><label>مدت اعتبار (روز · ۰ = نامحدود)</label><input id="uDays" type="number" class="input ltr-input" value="30"></div>
        <div class="field">
          <label>کشور پروکسی آی‌پی</label>
          <select id="uCountry">
            <option value="AUTO">خودکار (بهینه)</option>
            <option value="DE">آلمان (DE)</option>
            <option value="NL">هلند (NL)</option>
            <option value="US">آمریکا (US)</option>
            <option value="FI">فنلاند (FI)</option>
            <option value="GB">انگلیس (GB)</option>
            <option value="SG">سنگاپور (SG)</option>
            <option value="JP">ژاپن (JP)</option>
            <option value="FR">فرانسه (FR)</option>
            <option value="CH">سوئیس (CH)</option>
            <option value="SE">سوئد (SE)</option>
            <option value="PL">لهستان (PL)</option>
            <option value="LV">لتونی (LV)</option>
            <option value="CA">کانادا (CA)</option>
            <option value="TR">ترکیه (TR)</option>
            <option value="AE">امارات (AE)</option>
          </select>
        </div>
        <div class="field"><label>پورت‌ها</label><input id="uPorts" class="input ltr-input" value="443,8443,2053,2083"></div>
      </div>
      <div class="field"><label>پروکسی آی‌پی اختصاصی (اختیاری)</label><input id="uCustomProxy" class="input ltr-input" placeholder="89.117.1.150:443"></div>
      <div class="field"><label>آی‌پی تمیز اختصاصی (اختیاری)</label><input id="uCleanIps" class="input ltr-input" placeholder="www.speedtest.net,104.16.132.229"></div>
      <div style="display:flex;gap:16px;margin-bottom:16px;font-size:13px">
        <label style="display:flex;align-items:center;gap:6px"><input id="uFrag" type="checkbox" checked> فعال‌سازی فرگمنت</label>
        <label style="display:flex;align-items:center;gap:6px"><input id="uEch" type="checkbox"> فعال‌سازی ECH</label>
      </div>
      <button class="btn btn-primary" style="width:100%;height:44px" onclick="submitUser()">ذخیره کاربر</button>
    </div>
  </div>

  <!-- Subscription & QR Modal -->
  <div id="subModal" class="modal-backdrop">
    <div class="modal">
      <div class="card-head">
        <h2 id="subModalTitle" class="card-title">لینک اشتراک کاربر</h2>
        <button class="btn btn-sm" onclick="closeModal('subModal')">بستن</button>
      </div>
      <div style="text-align:center">
        <img id="subQrImg" style="width:184px;height:184px;border-radius:16px;background:#fff;padding:8px" alt="QR">
      </div>
      <div class="field" style="margin-top:14px">
        <label>لینک اشتراک هوشمند</label>
        <input id="subUrlField" class="input ltr-input" readonly>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
        <button class="btn btn-primary" onclick="copyFromId('subUrlField')">کپی v2rayNG / Hiddify</button>
        <button class="btn" onclick="copySubFormat('clash')">کپی Clash Meta</button>
        <button class="btn" onclick="copySubFormat('singbox')">کپی Sing-Box</button>
        <button class="btn" onclick="openStatusPage()">صفحه وضعیت کاربر</button>
      </div>
    </div>
  </div>

  <!-- Cloudflare Placement Modal -->
  <div id="placementModal" class="modal-backdrop">
    <div class="modal">
      <div class="card-head">
        <h2 class="card-title">منطقه استقرار کلودفلر (Placement)</h2>
        <button class="btn btn-sm" onclick="closeModal('placementModal')">بستن</button>
      </div>
      <p style="font-size:13px;color:var(--text-secondary);margin-top:0">تغییر محل اجرای ورکر برای کاهش پینگ و بهبود مسیرهای خروجی</p>
      <div class="field">
        <label>حالت اجرا</label>
        <select id="plMode">
          <option value="smart">Smart Placement (خودکار و بهینه)</option>
          <option value="manual">انتخاب دستی منطقه (Targeted)</option>
        </select>
      </div>
      <div class="field">
        <label>منطقه هدف (در حالت دستی)</label>
        <select id="plRegion" class="ltr-input">
          <option value="aws:eu-central-1">AWS Frankfurt (eu-central-1)</option>
          <option value="aws:eu-west-1">AWS Ireland (eu-west-1)</option>
          <option value="aws:eu-north-1">AWS Stockholm (eu-north-1)</option>
          <option value="gcp:europe-west3">GCP Frankfurt (europe-west3)</option>
          <option value="gcp:europe-west4">GCP Netherlands (europe-west4)</option>
          <option value="gcp:europe-north1">GCP Finland (europe-north1)</option>
          <option value="azure:westeurope">Azure West Europe</option>
          <option value="aws:us-east-1">AWS Virginia (us-east-1)</option>
          <option value="aws:ap-southeast-1">AWS Singapore (ap-southeast-1)</option>
        </select>
      </div>
      <button class="btn btn-primary" style="width:100%;height:44px" onclick="applyPlacement()">اعمال تنظیمات Placement</button>
    </div>
  </div>

  <div id="toast" class="toast"></div>

  <script>
    const ORIGIN = ${JSON.stringify(origin)};
    const SUB_PATH = ${JSON.stringify(subPath)};
    let USERS = [];
    let SETTINGS = {};
    let CURRENT_SUB_UUID = '';

    function toast(msg) {
      const el = document.getElementById('toast');
      el.textContent = msg;
      el.classList.add('show');
      setTimeout(() => el.classList.remove('show'), 2400);
    }

    function switchView(name) {
      document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
      const target = document.getElementById('view-' + name);
      if (target) target.classList.add('active');
      document.querySelectorAll('[data-view]').forEach(b => b.classList.toggle('active', b.dataset.view === name));
      if (name === 'proxies') loadProxies();
    }

    function openModal(id) { document.getElementById(id).classList.add('open'); }
    function closeModal(id) { document.getElementById(id).classList.remove('open'); }
    function openPlacementModal() { openModal('placementModal'); }

    function formatGb(bytes) { return ((bytes || 0) / 1073741824).toFixed(2) + ' GB'; }

    async function loadSession() {
      const [sRes, uRes] = await Promise.all([fetch('/api/session'), fetch('/api/users')]);
      if (sRes.status === 401) { location.reload(); return; }
      const s = await sRes.json();
      const u = await uRes.json();
      USERS = u.users || [];
      SETTINGS = s.settings || {};

      document.getElementById('railColo').textContent = s.colo || 'EDGE';
      document.getElementById('stActive').textContent = s.stats.active_users;
      document.getElementById('stTotal').textContent = 'از مجموع ' + s.stats.total_users + ' کاربر';
      document.getElementById('stTraffic').textContent = formatGb(s.stats.total_used_bytes);
      document.getElementById('stProxies').textContent = s.stats.proxy_pool_count;
      document.getElementById('stStorage').textContent = (s.storage || 'D1').toUpperCase();
      document.getElementById('stColo').textContent = 'مرکز داده لبه: ' + (s.colo || 'EDGE');

      // Render country distribution bars
      const counts = s.stats.country_counts || {};
      const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 8);
      const maxVal = sorted.length ? sorted[0][1] : 1;
      document.getElementById('countryBars').innerHTML = sorted.map(([cc, n]) =>
        '<div class="bar-row"><span class="mono">' + cc + '</span><div class="bar-track"><div class="bar-fill" style="width:' + Math.round((n / maxVal) * 100) + '%"></div></div><span class="mono" style="text-align:end">' + n + '</span></div>'
      ).join('');

      // Fill settings inputs
      document.getElementById('setCamoMode').value = SETTINGS.camouflage_mode || 'status';
      document.getElementById('setCamoUrl').value = SETTINGS.camouflage_url || '';
      document.getElementById('setPanelPath').value = SETTINGS.panel_path || '/mili';
      document.getElementById('setSubPath').value = SETTINGS.sub_path || '/sub';
      document.getElementById('setCleanIps').value = SETTINGS.default_clean_ips || '';
      document.getElementById('setFragLen').value = SETTINGS.fragment_length || '10-20';
      document.getElementById('setFragInt').value = SETTINGS.fragment_interval || '10-20';
      document.getElementById('setEchDomain').value = SETTINGS.ech_domain || 'cloudflare-ech.com';
      document.getElementById('setCfAcc').value = SETTINGS.cf_account_id || '';
      document.getElementById('setCfTok').value = SETTINGS.cf_api_token || '';
      document.getElementById('setWorkerName').value = SETTINGS.worker_name || '';
      highlightTheme(SETTINGS.theme || 'crimson');

      renderUsers();
    }

    function renderUsers() {
      const rowHtml = (u, compact) => {
        const pill = u.is_active ? '<span class="pill pill-ok">فعال</span>' : '<span class="pill pill-off">غیرفعال</span>';
        const used = formatGb(u.used_bytes) + (u.limit_gb > 0 ? ' / ' + u.limit_gb + 'G' : '');
        if (compact) {
          return '<tr><td><bdi>' + u.username + '</bdi></td><td class="mono">' + u.proxy_country + '</td><td class="mono">' + used + '</td><td>' + pill + '</td><td><button class="btn btn-sm" onclick="openSubModal(\\'' + u.uuid + '\\',\\'' + u.username + '\\')">اشتراک</button></td></tr>';
        }
        return '<tr><td><bdi style="font-weight:500">' + u.username + '</bdi><div class="mono" style="font-size:11px;color:var(--text-muted)">' + u.uuid.slice(0, 13) + '...</div></td>' +
          '<td class="mono">' + u.protocol.toUpperCase() + '</td>' +
          '<td class="mono">' + u.proxy_country + '</td>' +
          '<td class="mono">' + used + '</td>' +
          '<td>' + pill + '</td>' +
          '<td style="display:flex;gap:6px;flex-wrap:wrap">' +
          '<button class="btn btn-sm btn-primary" onclick="openSubModal(\\'' + u.uuid + '\\',\\'' + u.username + '\\')">لینک و QR</button>' +
          '<button class="btn btn-sm" onclick="editUser(' + u.id + ')">ویرایش</button>' +
          '<button class="btn btn-sm" onclick="toggleUser(' + u.id + ')">' + (u.is_active ? 'توقف' : 'فعال') + '</button>' +
          '<button class="btn btn-sm btn-danger" onclick="removeUser(' + u.id + ')">حذف</button>' +
          '</td></tr>';
      };
      document.getElementById('recentUsersBody').innerHTML = USERS.length
        ? USERS.slice(0, 5).map(u => rowHtml(u, true)).join('')
        : '<tr><td colspan="5" style="color:var(--text-muted);text-align:center;padding:24px">هنوز کاربری ایجاد نشده است</td></tr>';
      document.getElementById('allUsersBody').innerHTML = USERS.length
        ? USERS.map(u => rowHtml(u, false)).join('')
        : '<tr><td colspan="6" style="color:var(--text-muted);text-align:center;padding:24px">کاربری ثبت نشده است</td></tr>';
    }

    function openUserModal() {
      document.getElementById('uId').value = '';
      document.getElementById('userModalTitle').textContent = 'ایجاد کاربر جدید';
      document.getElementById('uName').value = '';
      document.getElementById('uProto').value = 'both';
      document.getElementById('uLimit').value = '50';
      document.getElementById('uDays').value = '30';
      document.getElementById('uCountry').value = 'AUTO';
      document.getElementById('uPorts').value = '443,8443,2053,2083';
      document.getElementById('uCustomProxy').value = '';
      document.getElementById('uCleanIps').value = '';
      document.getElementById('uFrag').checked = true;
      document.getElementById('uEch').checked = false;
      openModal('userModal');
    }

    function editUser(id) {
      const u = USERS.find(x => x.id === id);
      if (!u) return;
      document.getElementById('uId').value = u.id;
      document.getElementById('userModalTitle').textContent = 'ویرایش کاربر ' + u.username;
      document.getElementById('uName').value = u.username;
      document.getElementById('uProto').value = u.protocol;
      document.getElementById('uLimit').value = u.limit_gb;
      document.getElementById('uDays').value = u.expiry_ts > 0 ? Math.max(0, Math.ceil((u.expiry_ts - Date.now()) / 86400000)) : 0;
      document.getElementById('uCountry').value = u.proxy_country || 'AUTO';
      document.getElementById('uPorts').value = u.ports || '443,8443';
      document.getElementById('uCustomProxy').value = u.custom_proxy_ip || '';
      document.getElementById('uCleanIps').value = u.clean_ips || '';
      document.getElementById('uFrag').checked = Boolean(u.fragment_enabled);
      document.getElementById('uEch').checked = Boolean(u.ech_enabled);
      openModal('userModal');
    }

    async function submitUser() {
      const id = document.getElementById('uId').value;
      const payload = {
        username: document.getElementById('uName').value,
        protocol: document.getElementById('uProto').value,
        limit_gb: Number(document.getElementById('uLimit').value),
        expiry_days: Number(document.getElementById('uDays').value),
        proxy_country: document.getElementById('uCountry').value,
        ports: document.getElementById('uPorts').value,
        custom_proxy_ip: document.getElementById('uCustomProxy').value,
        clean_ips: document.getElementById('uCleanIps').value,
        fragment_enabled: document.getElementById('uFrag').checked,
        ech_enabled: document.getElementById('uEch').checked
      };
      const res = await fetch(id ? '/api/users/' + id : '/api/users', {
        method: id ? 'PUT' : 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (!res.ok) { toast(data.error || 'خطا در ذخیره'); return; }
      closeModal('userModal');
      toast(id ? 'کاربر بروزرسانی شد' : 'کاربر جدید ایجاد شد');
      await loadSession();
    }

    async function toggleUser(id) {
      await fetch('/api/users/' + id + '/toggle', { method: 'POST' });
      toast('وضعیت کاربر تغییر کرد');
      await loadSession();
    }

    async function removeUser(id) {
      if (!confirm('این کاربر حذف شود؟')) return;
      await fetch('/api/users/' + id, { method: 'DELETE' });
      toast('کاربر حذف شد');
      await loadSession();
    }

    function openSubModal(uuid, username) {
      CURRENT_SUB_UUID = uuid;
      const subUrl = ORIGIN + SUB_PATH + '/' + uuid;
      document.getElementById('subModalTitle').textContent = 'اشتراک ' + username;
      document.getElementById('subUrlField').value = subUrl;
      document.getElementById('subQrImg').src = 'https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=' + encodeURIComponent(subUrl);
      openModal('subModal');
    }

    function copyFromId(id) {
      navigator.clipboard.writeText(document.getElementById(id).value);
      toast('لینک اشتراک کپی شد');
    }
    function copySubFormat(fmt) {
      navigator.clipboard.writeText(ORIGIN + SUB_PATH + '/' + CURRENT_SUB_UUID + '?format=' + fmt);
      toast('لینک ' + fmt + ' کپی شد');
    }
    function openStatusPage() { window.open(ORIGIN + '/status/' + CURRENT_SUB_UUID, '_blank'); }

    async function loadProxies() {
      const sel = document.getElementById('proxyCountryFilter');
      const cc = sel.value || 'ALL';
      const res = await fetch('/api/proxy-pool?country=' + encodeURIComponent(cc));
      const data = await res.json();
      if (sel.options.length <= 1 && data.regions) {
        data.regions.forEach(r => {
          const opt = document.createElement('option');
          opt.value = r; opt.textContent = r;
          sel.appendChild(opt);
        });
      }
      document.getElementById('proxyTableBody').innerHTML = (data.items || []).slice(0, 80).map(p =>
        '<tr><td class="mono">' + p.address + '</td><td class="mono">' + p.country + '</td><td><span class="pill pill-ok">آماده</span></td>' +
        '<td><button class="btn btn-sm" onclick="navigator.clipboard.writeText(\\'' + p.address + '\\');toast(\\'کپی شد\\')">کپی</button></td></tr>'
      ).join('');
    }

    async function atomicSeedD1() {
      toast('در حال تزریق اتمیک مخزن پروکسی به D1...');
      const res = await fetch('/api/proxy-pool/seed', { method: 'POST', headers: {'Content-Type':'application/json'}, body: '{}' });
      const data = await res.json();
      toast('تزریق اتمیک انجام شد (' + (data.inserted || 0) + ' آی‌پی · ' + (data.mode || 'D1') + ')');
      await loadSession();
    }

    async function testSingleProxy() {
      const addr = document.getElementById('testProxyInput').value.trim();
      if (!addr) return;
      document.getElementById('testProxyResult').textContent = 'در حال بررسی...';
      const res = await fetch('/api/proxy-pool/test', {
        method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ address: addr })
      });
      const d = await res.json();
      document.getElementById('testProxyResult').textContent = d.reachable
        ? 'پاسخ‌گو · تاخیر ' + d.latency_ms + ' میلی‌ثانیه'
        : 'پاسخ دریافت نشد (' + d.latency_ms + ' ms)';
    }

    async function runHealthCheck() {
      const res = await fetch('/api/health');
      const d = await res.json();
      toast('سالم · ' + d.storage.toUpperCase() + ' · ' + d.latency_ms + 'ms · ' + d.colo);
    }

    function highlightTheme(th) {
      document.documentElement.setAttribute('data-theme', th);
      document.querySelectorAll('.theme-chip').forEach(c => c.classList.toggle('active', c.dataset.th === th));
    }

    async function pickTheme(th) {
      highlightTheme(th);
      await fetch('/api/settings', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ theme: th }) });
      toast('تم جدید اعمال شد');
    }

    async function saveSettings() {
      const payload = {
        camouflage_mode: document.getElementById('setCamoMode').value,
        camouflage_url: document.getElementById('setCamoUrl').value,
        panel_path: document.getElementById('setPanelPath').value,
        sub_path: document.getElementById('setSubPath').value,
        default_clean_ips: document.getElementById('setCleanIps').value,
        fragment_length: document.getElementById('setFragLen').value,
        fragment_interval: document.getElementById('setFragInt').value,
        ech_domain: document.getElementById('setEchDomain').value,
        cf_account_id: document.getElementById('setCfAcc').value,
        cf_api_token: document.getElementById('setCfTok').value,
        worker_name: document.getElementById('setWorkerName').value
      };
      const res = await fetch('/api/settings', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(payload) });
      if (res.ok) toast('تنظیمات با موفقیت ذخیره شد');
      else toast('خطا در ذخیره تنظیمات');
    }

    async function applyPlacement() {
      const res = await fetch('/api/update-placement', {
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify({ mode: document.getElementById('plMode').value, region: document.getElementById('plRegion').value })
      });
      const d = await res.json();
      if (res.ok) { closeModal('placementModal'); toast('پلایسمنت کلودفلر بروزرسانی شد'); }
      else toast(d.error || 'خطا در اعمال Placement');
    }

    async function logout() {
      await fetch('/api/logout', { method: 'POST' });
      location.reload();
    }

    if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(() => {});
    loadSession();
  </script>
</body>
</html>`;
}
