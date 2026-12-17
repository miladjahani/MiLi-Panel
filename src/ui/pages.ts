import { MILI_LOGO_DATA_URI } from '../logo';
import { DEFAULT_PROXY_POOL } from '../proxy-data';
import { PanelSettings, UserRecord } from '../types';
import { FONT_HEAD_TAGS, PANEL_CSS } from './styles';

const REGIONS = Object.keys(DEFAULT_PROXY_POOL).sort();

function esc(s: string): string {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function renderAuthPage(mode: 'setup' | 'login' | boolean, theme = 'crimson', _panelPath = '/mili'): string {
  const isSetup = mode === 'setup' || mode === true;
  const title = isSetup ? 'راه‌اندازی اولیه پنل MiLi' : 'ورود به مرکز کنترل MiLi';
  const sub = isSetup
    ? 'رمز عبور ادمین را تعیین کنید تا پنل و مخزن پروکسی ۲۱ کشور به صورت اتمیک راه‌اندازی شوند.'
    : 'برای مدیریت کاربران، اسکنر زنده و تنظیمات وارد شوید.';
  const endpoint = isSetup ? '/api/setup' : '/api/login';
  const btnText = isSetup ? 'ثبت رمز و راه‌اندازی اتمیک' : 'ورود به پنل';

  return `<!DOCTYPE html>
<html lang="fa" dir="rtl" data-theme="${esc(theme)}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${title}</title>
  ${FONT_HEAD_TAGS}
  <style>${PANEL_CSS}</style>
</head>
<body>
  <div class="auth-wrap">
    <div class="auth-card">
      <img class="auth-logo" src="${MILI_LOGO_DATA_URI}" alt="MiLi" />
      <h1 style="margin:0 0 6px;font-size:20px;font-weight:800">${title}</h1>
      <p style="margin:0 0 20px;font-size:13px;color:var(--text-muted)">${sub}</p>
      <form id="authForm" style="text-align:start">
        <div class="field">
          <label>رمز عبور مدیریت (حداقل ۶ کاراکتر)</label>
          <input id="pwd" type="password" class="input mono" required minlength="6" autocomplete="current-password" placeholder="••••••••" />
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
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ password: document.getElementById('pwd').value })
        });
        const data = await res.json();
        if (!res.ok) { err.textContent = data.error || 'خطا در احراز هویت'; btn.disabled = false; return; }
        location.reload();
      } catch {
        err.textContent = 'خطای ارتباط با سرور';
        btn.disabled = false;
      }
    });
  </script>
</body>
</html>`;
}

export function renderClientStatusPage(user: UserRecord, origin: string, subPath = '/sub', theme = 'crimson'): string {
  const cleanSub = subPath.startsWith('/') ? subPath : '/' + subPath;
  const subUrl = `${origin.replace(/\/+$/, '')}${cleanSub.replace(/\/+$/, '')}/${user.uuid}`;
  const usedGb = (user.used_bytes / 1073741824).toFixed(2);
  const limitLabel = user.limit_gb > 0 ? `${user.limit_gb} GB` : 'نامحدود';
  const pct = user.limit_gb > 0 ? Math.min(100, Math.round((user.used_bytes / (user.limit_gb * 1073741824)) * 100)) : 8;
  const daysLeft = user.expiry_ts > 0 ? Math.max(0, Math.ceil((user.expiry_ts - Date.now()) / 86400000)) : -1;
  const expiryLabel = daysLeft === -1 ? 'بدون محدودیت زمانی' : `${daysLeft} روز باقی‌مانده`;
  const qr = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${encodeURIComponent(subUrl)}`;

  return `<!DOCTYPE html>
<html lang="fa" dir="rtl" data-theme="${esc(theme)}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>وضعیت اشتراک ${esc(user.username)} — MiLi</title>
  ${FONT_HEAD_TAGS}
  <style>${PANEL_CSS}</style>
</head>
<body>
  <div class="auth-wrap">
    <div class="auth-card" style="max-width:440px;text-align:start">
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:16px">
        <img src="${MILI_LOGO_DATA_URI}" alt="MiLi" style="width:46px;height:46px;border-radius:14px;object-fit:cover" />
        <div>
          <div style="font-size:17px;font-weight:800">${esc(user.username)}</div>
          <span class="badge ${user.is_active ? 'badge-ok' : 'badge-danger'}">${user.is_active ? 'فعال و متصل' : 'غیرفعال'}</span>
        </div>
      </div>
      <div class="kpi-grid" style="grid-template-columns:1fr 1fr;margin-bottom:12px">
        <div class="kpi" style="padding:12px">
          <div class="kpi-label">مصرف / سقف</div>
          <div class="kpi-value" style="font-size:16px">${usedGb} / ${limitLabel}</div>
        </div>
        <div class="kpi" style="padding:12px">
          <div class="kpi-label">اعتبار</div>
          <div class="kpi-value" style="font-size:15px">${expiryLabel}</div>
        </div>
      </div>
      <div class="progress" style="margin-bottom:16px"><i style="width:${pct}%"></i></div>
      <div style="text-align:center;margin-bottom:14px">
        <img src="${qr}" alt="QR" style="width:180px;height:180px;border-radius:16px;background:#fff;padding:8px" />
      </div>
      <div style="display:grid;gap:8px">
        <button class="btn btn-primary" onclick="navigator.clipboard.writeText('${esc(subUrl)}').then(()=>alert('لینک سابسکریپشن کپی شد'))">کپی لینک اشتراک هوشمند</button>
        <a class="btn" href="${esc(subUrl)}?format=clash">دانلود کانفیگ Clash / Mihomo</a>
        <a class="btn" href="${esc(subUrl)}?format=singbox">دانلود کانفیگ Sing-Box / Hiddify</a>
      </div>
    </div>
  </div>
</body>
</html>`;
}

export function renderDashboardPage(settings: PanelSettings, origin: string, _panelPath = '/mili', _subPath = '/sub'): string {
  const host = origin.replace(/^https?:\/\//, '').replace(/\/+$/, '');
  const regionOptions = ['AUTO', ...REGIONS]
    .map((r) => `<option value="${r}">${r === 'AUTO' ? 'خودکار (بهترین لبه)' : r}</option>`)
    .join('');

  return `<!DOCTYPE html>
<html lang="fa" dir="rtl" data-theme="${esc(settings.theme || 'crimson')}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
  <title>مرکز کنترل MiLi</title>
  ${FONT_HEAD_TAGS}
  <style>${PANEL_CSS}</style>
</head>
<body>
  <div id="toast" class="toast"></div>

  <div class="shell">
    <!-- Top Glass Header -->
    <header class="topbar">
      <div class="brand">
        <img class="brand-logo" src="${MILI_LOGO_DATA_URI}" alt="MiLi" />
        <div>
          <div class="brand-name">مرکز کنترل MiLi <span class="brand-ver">v2.0</span></div>
          <div class="brand-sub" id="edgeMeta">در حال اتصال به لبه کلودفلر...</div>
        </div>
      </div>
      <div class="top-actions">
        <div class="theme-bar" title="انتخاب تم">
          <button class="swatch" style="background:#e11d48" data-theme-pick="crimson" onclick="setTheme('crimson')"></button>
          <button class="swatch" style="background:#0ea5e9" data-theme-pick="midnight" onclick="setTheme('midnight')"></button>
          <button class="swatch" style="background:#10b981" data-theme-pick="emerald" onclick="setTheme('emerald')"></button>
          <button class="swatch" style="background:#8b5cf6" data-theme-pick="violet" onclick="setTheme('violet')"></button>
          <button class="swatch" style="background:#f59e0b" data-theme-pick="amber" onclick="setTheme('amber')"></button>
          <button class="swatch" style="background:#f8fafc" data-theme-pick="light" onclick="setTheme('light')"></button>
        </div>
        <button class="btn btn-primary btn-sm" onclick="openCreateUserModal()">+ کاربر جدید</button>
        <button class="btn btn-sm" onclick="loadSession()">بروزرسانی</button>
        <button class="btn btn-danger btn-sm" onclick="logout()">خروج</button>
      </div>
    </header>

    <!-- TAB 1: DASHBOARD -->
    <section id="pane-dashboard" class="pane active">
      <div class="kpi-grid">
        <div class="kpi">
          <div class="kpi-label">کل کاربران</div>
          <div class="kpi-value" id="kpiTotal">0</div>
          <div class="kpi-meta" id="kpiActive">0 فعال</div>
        </div>
        <div class="kpi">
          <div class="kpi-label">ترافیک مصرف‌شده</div>
          <div class="kpi-value" id="kpiTraffic">0 GB</div>
          <div class="kpi-meta">ثبت دسته‌ای D1</div>
        </div>
        <div class="kpi">
          <div class="kpi-label">پروکسی آی‌پی‌های سالم</div>
          <div class="kpi-value" id="kpiPool">0</div>
          <div class="kpi-meta">۲۱ منطقه فعال</div>
        </div>
        <div class="kpi">
          <div class="kpi-label">دیتاسنتر و دیتابیس</div>
          <div class="kpi-value mono" id="kpiColo">EDGE</div>
          <div class="kpi-meta" id="kpiStorage">D1</div>
        </div>
      </div>

      <!-- Quick 1-Click Auto-User Creation -->
      <div class="card">
        <div class="card-head">
          <div>
            <h2 class="card-title">ساخت کاربر خودکار و فوری (یک کلیک)</h2>
            <div class="card-sub">ساخت آنی با نام کاربری و UUID تصادفی، آماده کپی و اشتراک‌گذاری</div>
          </div>
          <div class="chip-row">
            <button class="btn btn-soft btn-sm" onclick="bulkQuickCreate(3)">ساخت ۳ کاربر همزمان</button>
            <button class="btn btn-soft btn-sm" onclick="bulkQuickCreate(5)">ساخت ۵ کاربر همزمان</button>
          </div>
        </div>
        <div class="preset-grid">
          <button class="preset-card" onclick="quickCreate('test')">
            <span class="badge badge-warn">تست سریع</span>
            <span class="preset-title">اکانت تست ۲۴ ساعته</span>
            <span class="preset-sub">۱ گیگابایت · ۱ روز · VLESS</span>
          </button>
          <button class="preset-card" onclick="quickCreate('10gb')">
            <span class="badge badge-accent">استاندارد</span>
            <span class="preset-title">اشتراک ۱۰ گیگ · ۱ ماه</span>
            <span class="preset-sub">۱۰ گیگابایت · ۳۰ روز · دوپروتکله</span>
          </button>
          <button class="preset-card" onclick="quickCreate('50gb')">
            <span class="badge badge-ok">پرفروش</span>
            <span class="preset-title">اشتراک ۵۰ گیگ · ۱ ماه</span>
            <span class="preset-sub">۵۰ گیگابایت · ۳۰ روز · دوپروتکله</span>
          </button>
          <button class="preset-card" onclick="quickCreate('100gb')">
            <span class="badge badge-accent">ویژه</span>
            <span class="preset-title">اشتراک ۱۰۰ گیگ · ۲ ماه</span>
            <span class="preset-sub">۱۰۰ گیگابایت · ۶۰ روز · دوپروتکله</span>
          </button>
          <button class="preset-card" onclick="quickCreate('200gb')">
            <span class="badge badge-accent">حرفه‌ای</span>
            <span class="preset-title">اشتراک ۲۰۰ گیگ · ۳ ماه</span>
            <span class="preset-sub">۲۰۰ گیگابایت · ۹۰ روز · دوپروتکله</span>
          </button>
          <button class="preset-card" onclick="quickCreate('unlimited')">
            <span class="badge badge-ok">VIP</span>
            <span class="preset-title">اشتراک نامحدود VIP</span>
            <span class="preset-sub">حجم و زمان نامحدود · دوپروتکله</span>
          </button>
        </div>
      </div>

      <!-- Recent Users -->
      <div class="card">
        <div class="card-head">
          <h2 class="card-title">آخرین کاربران ساخته‌شده</h2>
          <button class="btn btn-sm" onclick="switchTab('users')">مشاهده همه کاربران</button>
        </div>
        <div id="recentUsers" class="user-grid"></div>
      </div>
    </section>

    <!-- TAB 2: USERS -->
    <section id="pane-users" class="pane">
      <div class="card">
        <div class="card-head">
          <div>
            <h2 class="card-title">مدیریت کاربران و اشتراک‌ها</h2>
            <div class="card-sub">جستجو، تمدید، صفر کردن آمار، QR کد و لینک ساب هوشمند</div>
          </div>
          <div class="chip-row">
            <button class="btn btn-primary btn-sm" onclick="openCreateUserModal()">+ کاربر دستی</button>
            <button class="btn btn-soft btn-sm" onclick="quickCreate('50gb')">ساخت فوری ۵۰ گیگ</button>
            <button class="btn btn-sm" onclick="openModal('bulkModal')">ساخت دسته‌ای</button>
          </div>
        </div>
        <div class="grid-2" style="margin-bottom:14px">
          <input id="userSearch" class="input" placeholder="جستجو بر اساس نام کاربری، UUID یا یادداشت..." oninput="renderUsers()" />
          <div class="chip-row" style="align-items:center">
            <button class="chip active" data-filter="all" onclick="setUserFilter('all')">همه</button>
            <button class="chip" data-filter="active" onclick="setUserFilter('active')">فعال</button>
            <button class="chip" data-filter="inactive" onclick="setUserFilter('inactive')">غیرفعال</button>
            <button class="chip" data-filter="expired" onclick="setUserFilter('expired')">منقضی</button>
          </div>
        </div>
        <div id="usersList" class="user-grid"></div>
      </div>
    </section>

    <!-- TAB 3: LIVE SCANNER & GITHUB REPOS -->
    <section id="pane-scanner" class="pane">
      <div class="card">
        <div class="card-head">
          <div>
            <h2 class="card-title">اسکنر زنده و مخازن آی‌پی گیت‌هاب</h2>
            <div class="card-sub">دریافت زنده از مخازن ProxyAtlas، IPDB، CFNew و مخزن اختصاصی MiLi</div>
          </div>
          <div class="chip-row">
            <button class="btn btn-soft btn-sm" onclick="addDefaultCfDomains()">افزودن دامنه‌های پیش‌فرض کلودفلر</button>
            <button class="btn btn-sm" onclick="seedDefaultPool()">تزریق اتمیک مخزن ۳۴۴ پروکسی به D1</button>
          </div>
        </div>

        <div class="grid-2">
          <div class="field">
            <label>نوع مخزن</label>
            <select id="scKind">
              <option value="proxy">پروکسی آی‌پی کشوری (ProxyIP)</option>
              <option value="ipv4">آی‌پی تمیز IPv4 کلودفلر</option>
              <option value="ipv6">آی‌پی تمیز IPv6 کلودفلر</option>
              <option value="domain">دامنه‌های لبه کلودفلر (Edge Domains)</option>
            </select>
          </div>
          <div class="field">
            <label>کشور / منطقه</label>
            <select id="scCountry">${regionOptions}</select>
          </div>
        </div>

        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px">
          <button id="btnScan" class="btn btn-primary" onclick="runLiveScan()">شروع اسکن و دریافت زنده</button>
          <button class="btn btn-ok" onclick="applyScanned('clean_ips')">اعمال نتایج به آی‌پی‌های تمیز پنل</button>
          <button class="btn btn-soft" onclick="applyScanned('proxy_pool')">ذخیره اتمیک نتایج در D1</button>
          <button class="btn" onclick="copyScanned()">کپی همه نتایج</button>
        </div>

        <div class="table-wrap">
          <table>
            <thead>
              <tr><th>آدرس</th><th>کشور</th><th>منبع</th><th>عملیات</th></tr>
            </thead>
            <tbody id="scannerBody">
              <tr><td colspan="4" style="text-align:center;color:var(--text-muted)">روی «شروع اسکن و دریافت زنده» بزنید</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <div class="card-head">
          <h2 class="card-title">دامنه‌های آماده ProxyIP (عبور سریع کلودفلر)</h2>
        </div>
        <div id="readyProxyDomains" class="chip-row"></div>
      </div>
    </section>

    <!-- TAB 4: MULTI-LOCATION & APPS -->
    <section id="pane-locations" class="pane">
      <div class="card">
        <div class="card-head">
          <div>
            <h2 class="card-title">ساب‌لینک چندلوکیشن (به تفکیک کشور)</h2>
            <div class="card-sub">یک کاربر انتخاب کنید و لینک اشتراک اختصاصی هر کشور را با یک کلیک کپی کنید</div>
          </div>
        </div>
        <div class="field">
          <label>انتخاب کاربر</label>
          <select id="locUser" onchange="renderLocationLinks()"></select>
        </div>
        <div id="locGrid" class="preset-grid"></div>
      </div>

      <div class="card">
        <div class="card-head">
          <h2 class="card-title">مرکز دانلود اپلیکیشن‌های کلاینت رسمی</h2>
        </div>
        <div id="appsGrid" class="preset-grid"></div>
      </div>
    </section>

    <!-- TAB 5: TELEGRAM WEBPROXY -->
    <section id="pane-telegram" class="pane">
      <div class="card">
        <div class="card-head">
          <div>
            <h2 class="card-title">پروکسی مستقیم تلگرام (WebProxy / TLS Secret)</h2>
            <div class="card-sub">ساخت سکرت امن و لینک اتصال یک‌کلیک تلگرام روی دامنه همین پنل</div>
          </div>
        </div>
        <div class="field">
          <label>سکرت اختصاصی پروکسی (فرمت ee...)</label>
          <div style="display:flex;gap:8px">
            <input id="tgSecret" class="input mono" placeholder="ee..." />
            <button class="btn btn-soft" onclick="genTgSecret()">تولید تصادفی</button>
          </div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">
          <button class="btn btn-primary" onclick="saveTgProxy(true)">ذخیره و فعال‌سازی</button>
          <a id="tgConnectBtn" class="btn btn-ok" target="_blank" href="#">اتصال مستقیم به تلگرام</a>
          <button class="btn" onclick="copyTgLink()">کپی لینک پروکسی</button>
        </div>
      </div>
    </section>

    <!-- TAB 6: SETTINGS & BACKUP -->
    <section id="pane-settings" class="pane">
      <div class="grid-2">
        <div class="card">
          <div class="card-head"><h2 class="card-title">تنظیمات هسته، فرگمنت و ECH</h2></div>
          <div class="field">
            <label>کشور پیش‌فرض ProxyIP</label>
            <select id="setCountry">${regionOptions}</select>
          </div>
          <div class="field">
            <label>پورت‌های پیش‌فرض TLS/HTTP</label>
            <input id="setPorts" class="input mono" placeholder="443,8443,2053,2083" />
          </div>
          <div class="grid-2">
            <div class="field"><label>Fragment Length</label><input id="setFragLen" class="input mono" /></div>
            <div class="field"><label>Fragment Interval</label><input id="setFragInt" class="input mono" /></div>
          </div>
          <div class="field">
            <label>دامنه ECH و DNS over HTTPS</label>
            <input id="setEch" class="input mono" style="margin-bottom:8px" placeholder="cloudflare-ech.com" />
            <input id="setDoh" class="input mono" placeholder="https://cloudflare-dns.com/dns-query" />
          </div>
          <div class="field">
            <label>آی‌پی‌ها و دامنه‌های تمیز پیش‌فرض (هر خط یک مورد)</label>
            <textarea id="setCleanIps" rows="4" class="input mono"></textarea>
          </div>
          <button class="btn btn-primary" style="width:100%" onclick="saveSettings()">ذخیره تنظیمات هسته</button>
        </div>

        <div class="card">
          <div class="card-head"><h2 class="card-title">استتار ضدابیوس، Placement و امنیت</h2></div>
          <div class="field">
            <label>حالت استتار صفحه اصلی (/)</label>
            <select id="setCamo">
              <option value="status">صفحه وضعیت سرویس (Status Page)</option>
              <option value="blog">صفحه فنی / مستندات</option>
              <option value="nginx">صفحه پیش‌فرض Nginx</option>
              <option value="proxy">ریدایرکت به آدرس دلخواه</option>
            </select>
          </div>
          <div class="field">
            <label>آدرس استتار سفارشی (فقط در حالت ریدایرکت)</label>
            <input id="setCamoUrl" class="input mono" placeholder="https://example.com" />
          </div>
          <div class="field">
            <label>تغییر رمز عبور ادمین</label>
            <div style="display:flex;gap:8px">
              <input id="newAdminPass" type="password" class="input mono" placeholder="رمز جدید (حداقل ۶ کاراکتر)" />
              <button class="btn btn-soft" onclick="changePassword()">تغییر رمز</button>
            </div>
          </div>
          <div class="field">
            <label>پشتیبان‌گیری و بازیابی کامل دیتابیس D1</label>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <button class="btn btn-ok" onclick="downloadBackup()">دانلود فایل بکاپ JSON</button>
              <label class="btn" style="cursor:pointer">
                بازیابی از JSON
                <input type="file" accept=".json" style="display:none" onchange="restoreBackup(this)" />
              </label>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>

  <!-- Floating Pill Bottom Navigation -->
  <div class="tabbar">
    <nav class="tabbar-pill" aria-label="ناوبری پنل MiLi">
      <button class="tab-btn active" data-tab="dashboard" onclick="switchTab('dashboard')">داشبورد</button>
      <button class="tab-btn" data-tab="users" onclick="switchTab('users')">کاربران</button>
      <button class="tab-btn" data-tab="scanner" onclick="switchTab('scanner')">اسکنر زنده</button>
      <button class="tab-btn" data-tab="locations" onclick="switchTab('locations')">چندلوکیشن</button>
      <button class="tab-btn" data-tab="telegram" onclick="switchTab('telegram')">پروکسی تلگرام</button>
      <button class="tab-btn" data-tab="settings" onclick="switchTab('settings')">تنظیمات</button>
    </nav>
  </div>

  <!-- Create / Edit User Modal -->
  <div id="userModal" class="modal-backdrop">
    <div class="modal">
      <div class="card-head">
        <h3 class="card-title" id="userModalTitle">ایجاد کاربر جدید</h3>
        <button class="btn btn-sm" onclick="closeModal('userModal')">بستن</button>
      </div>
      <input type="hidden" id="uId" />
      <div class="field">
        <label>نام کاربری</label>
        <div style="display:flex;gap:8px">
          <input id="uName" class="input mono" placeholder="مثلاً milad-vip" />
          <button class="btn btn-soft btn-sm" onclick="genRandomUsername()">تولید تصادفی</button>
        </div>
      </div>
      <div class="grid-2">
        <div class="field">
          <label>پروتکل</label>
          <select id="uProto">
            <option value="both">VLESS + Trojan (دوپروتکله)</option>
            <option value="vless">فقط VLESS</option>
            <option value="trojan">فقط Trojan</option>
          </select>
        </div>
        <div class="field">
          <label>منطقه ProxyIP</label>
          <select id="uCountry">${regionOptions}</select>
        </div>
      </div>
      <div class="field">
        <label>حجم مجاز (GB — صفر برای نامحدود)</label>
        <input id="uLimit" type="number" min="0" class="input mono" value="50" />
        <div class="chip-row" style="margin-top:6px">
          <button type="button" class="chip" onclick="document.getElementById('uLimit').value=10">۱۰ گیگ</button>
          <button type="button" class="chip" onclick="document.getElementById('uLimit').value=50">۵۰ گیگ</button>
          <button type="button" class="chip" onclick="document.getElementById('uLimit').value=100">۱۰۰ گیگ</button>
          <button type="button" class="chip" onclick="document.getElementById('uLimit').value=0">نامحدود</button>
        </div>
      </div>
      <div class="field">
        <label>مدت اعتبار (روز — صفر برای بدون انقضا)</label>
        <input id="uDays" type="number" min="0" class="input mono" value="30" />
        <div class="chip-row" style="margin-top:6px">
          <button type="button" class="chip" onclick="document.getElementById('uDays').value=30">۱ ماه</button>
          <button type="button" class="chip" onclick="document.getElementById('uDays').value=60">۲ ماه</button>
          <button type="button" class="chip" onclick="document.getElementById('uDays').value=90">۳ ماه</button>
          <button type="button" class="chip" onclick="document.getElementById('uDays').value=0">نامحدود</button>
        </div>
      </div>
      <div class="field">
        <label>یادداشت (اختیاری)</label>
        <input id="uNote" class="input" placeholder="موبایل، مشتری ویژه..." />
      </div>
      <div style="display:flex;gap:14px;margin-bottom:14px">
        <label style="display:flex;align-items:center;gap:6px;font-size:13px"><input type="checkbox" id="uFrag" checked /> فرگمنت ضد فیلتر</label>
        <label style="display:flex;align-items:center;gap:6px;font-size:13px"><input type="checkbox" id="uEch" /> پشتیبانی ECH</label>
      </div>
      <button class="btn btn-primary" style="width:100%;height:44px" onclick="submitUser()">ذخیره کاربر</button>
    </div>
  </div>

  <!-- Bulk Create Modal -->
  <div id="bulkModal" class="modal-backdrop">
    <div class="modal">
      <div class="card-head">
        <h3 class="card-title">ساخت دسته‌ای کاربران</h3>
        <button class="btn btn-sm" onclick="closeModal('bulkModal')">بستن</button>
      </div>
      <div class="grid-2">
        <div class="field"><label>تعداد کاربر (۱ تا ۲۰)</label><input id="bCount" type="number" min="1" max="20" value="5" class="input mono" /></div>
        <div class="field"><label>پیشوند نام کاربری</label><input id="bPrefix" value="mili" class="input mono" /></div>
        <div class="field"><label>حجم هر کاربر (GB)</label><input id="bLimit" type="number" min="0" value="50" class="input mono" /></div>
        <div class="field"><label>مدت (روز)</label><input id="bDays" type="number" min="0" value="30" class="input mono" /></div>
      </div>
      <button class="btn btn-primary" style="width:100%;height:44px" onclick="submitBulkUsers()">ساخت دسته‌ای</button>
    </div>
  </div>

  <!-- Subscription & QR Modal -->
  <div id="subModal" class="modal-backdrop">
    <div class="modal">
      <div class="card-head">
        <h3 class="card-title" id="subModalTitle">لینک اشتراک و QR</h3>
        <button class="btn btn-sm" onclick="closeModal('subModal')">بستن</button>
      </div>
      <div style="text-align:center;margin-bottom:14px">
        <img id="subQrImg" alt="QR" style="width:200px;height:200px;border-radius:16px;background:#fff;padding:8px" />
      </div>
      <div class="field">
        <label>لینک سابسکریپشن هوشمند (v2rayNG / Hiddify / Happ / Streisand)</label>
        <input id="subUrlBox" class="input mono" readonly />
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
        <button class="btn btn-primary" onclick="copySub('base64')">کپی لینک اصلی</button>
        <button class="btn btn-soft" onclick="copySub('clash')">کپی Clash / Mihomo</button>
        <button class="btn btn-soft" onclick="copySub('singbox')">کپی Sing-Box</button>
        <a id="subStatusLink" class="btn" target="_blank" href="#">صفحه وضعیت کاربر</a>
      </div>
    </div>
  </div>

  <script>
    const ORIGIN = 'https://${esc(host)}';
    let USERS = [];
    let SETTINGS = {};
    let SCANNED = [];
    let USER_FILTER = 'all';
    let CURRENT_SUB_UUID = '';

    function toast(msg) {
      const t = document.getElementById('toast');
      t.textContent = msg;
      t.classList.add('show');
      clearTimeout(window.__tt);
      window.__tt = setTimeout(() => t.classList.remove('show'), 2800);
    }

    function copyText(text, label = 'کپی شد') {
      navigator.clipboard.writeText(text).then(() => toast(label));
    }

    function openModal(id) { document.getElementById(id).classList.add('open'); }
    function closeModal(id) { document.getElementById(id).classList.remove('open'); }

    function switchTab(id) {
      document.querySelectorAll('.pane').forEach(p => p.classList.remove('active'));
      document.getElementById('pane-' + id).classList.add('active');
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.toggle('active', b.getAttribute('data-tab') === id));
      if (id === 'locations') renderLocationLinks();
    }

    function highlightTheme(th) {
      document.documentElement.setAttribute('data-theme', th);
      document.querySelectorAll('[data-theme-pick]').forEach(el => el.classList.toggle('active', el.getAttribute('data-theme-pick') === th));
    }

    async function setTheme(th) {
      highlightTheme(th);
      await fetch('/api/settings', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ theme: th }) });
      toast('تم جدید اعمال شد');
    }

    async function loadSession() {
      const [sRes, uRes] = await Promise.all([fetch('/api/session'), fetch('/api/users')]);
      if (sRes.status === 401) { location.reload(); return; }
      const s = await sRes.json();
      const u = await uRes.json();
      USERS = u.users || [];
      SETTINGS = s.settings || {};

      highlightTheme(SETTINGS.theme || 'crimson');
      document.getElementById('edgeMeta').textContent = 'لبه ' + (s.colo || 'EDGE') + ' · ذخیره‌سازی ' + (s.storage || 'D1').toUpperCase();
      document.getElementById('kpiTotal').textContent = String(s.stats?.total_users || 0);
      document.getElementById('kpiActive').textContent = String(s.stats?.active_users || 0) + ' فعال';
      document.getElementById('kpiTraffic').textContent = ((s.stats?.total_used_bytes || 0) / 1073741824).toFixed(2) + ' GB';
      document.getElementById('kpiPool').textContent = String(s.stats?.proxy_pool_count || 0);
      document.getElementById('kpiColo').textContent = s.colo || 'EDGE';
      document.getElementById('kpiStorage').textContent = 'دیتابیس ' + (s.storage || 'D1').toUpperCase();

      // Hydrate settings inputs
      document.getElementById('setCountry').value = SETTINGS.default_proxy_country || 'AUTO';
      document.getElementById('setPorts').value = SETTINGS.default_ports || '443,8443,2053,2083';
      document.getElementById('setFragLen').value = SETTINGS.fragment_length || '10-20';
      document.getElementById('setFragInt').value = SETTINGS.fragment_interval || '10-20';
      document.getElementById('setEch').value = SETTINGS.ech_domain || 'cloudflare-ech.com';
      document.getElementById('setDoh').value = SETTINGS.doh_url || 'https://cloudflare-dns.com/dns-query';
      document.getElementById('setCleanIps').value = SETTINGS.default_clean_ips || '';
      document.getElementById('setCamo').value = SETTINGS.camouflage_mode || 'status';
      document.getElementById('setCamoUrl').value = SETTINGS.camouflage_url || '';
      document.getElementById('tgSecret').value = SETTINGS.tg_proxy_secret || '';
      updateTgConnectHref();

      // Hydrate Ready Proxy Domains & Client Apps
      document.getElementById('readyProxyDomains').innerHTML = (s.ready_proxy_domains || []).map(d =>
        '<button class="chip mono" onclick="copyText(\\'' + d.domain + '\\', \\'کپی شد: ' + d.domain + '\\')">' + d.region + ' · ' + d.domain + '</button>'
      ).join('');

      document.getElementById('appsGrid').innerHTML = (s.apps || []).map(a =>
        '<a class="preset-card" style="text-decoration:none" target="_blank" href="' + a.url + '"><span class="badge badge-accent">' + a.platform + '</span><span class="preset-title">' + a.name + '</span><span class="preset-sub">دانلود آخرین نسخه رسمی</span></a>'
      ).join('');

      // Hydrate Location User selector
      const locSel = document.getElementById('locUser');
      locSel.innerHTML = USERS.length
        ? USERS.map(x => '<option value="' + x.uuid + '">' + x.username + ' (' + x.protocol + ')</option>').join('')
        : '<option value="">ابتدا یک کاربر بسازید</option>';

      renderUsers();
      renderLocationLinks();
    }

    function setUserFilter(f) {
      USER_FILTER = f;
      document.querySelectorAll('[data-filter]').forEach(c => c.classList.toggle('active', c.getAttribute('data-filter') === f));
      renderUsers();
    }

    function userCardHtml(u) {
      const usedGb = ((u.used_bytes || 0) / 1073741824).toFixed(2);
      const lim = u.limit_gb > 0 ? u.limit_gb + ' GB' : 'نامحدود';
      const pct = u.limit_gb > 0 ? Math.min(100, Math.round(((u.used_bytes || 0) / (u.limit_gb * 1073741824)) * 100)) : 6;
      const expired = u.expiry_ts > 0 && u.expiry_ts < Date.now();
      const days = u.expiry_ts > 0 ? Math.max(0, Math.ceil((u.expiry_ts - Date.now()) / 86400000)) + ' روز' : 'نامحدود';
      const stBadge = expired ? '<span class="badge badge-danger">منقضی</span>' : (u.is_active ? '<span class="badge badge-ok">فعال</span>' : '<span class="badge badge-warn">متوقف</span>');
      return '<div class="user-card">' +
        '<div class="user-head"><div class="user-name">' + u.username + ' ' + stBadge + '</div><span class="badge badge-accent">' + u.proxy_country + ' · ' + u.protocol + '</span></div>' +
        '<div style="display:flex;justify-content:space-between;font-size:12px;color:var(--text-muted)"><span>مصرف: ' + usedGb + ' / ' + lim + '</span><span>اعتبار: ' + days + '</span></div>' +
        '<div class="progress"><i style="width:' + pct + '%"></i></div>' +
        '<div style="display:flex;gap:6px;flex-wrap:wrap">' +
          '<button class="btn btn-primary btn-sm" onclick="openSubModal(\\'' + u.uuid + '\\', \\'' + u.username + '\\')">لینک و QR</button>' +
          '<button class="btn btn-soft btn-sm" onclick="quickCopySub(\\'' + u.uuid + '\\')">کپی سریع</button>' +
          '<button class="btn btn-sm" onclick="renewUser(' + u.id + ')">+۳۰ روز</button>' +
          '<button class="btn btn-sm" onclick="resetTraffic(' + u.id + ')">صفر آمار</button>' +
          '<button class="btn btn-sm" onclick="toggleUser(' + u.id + ')">' + (u.is_active ? 'توقف' : 'فعال') + '</button>' +
          '<button class="btn btn-sm" onclick="openEditUser(' + u.id + ')">ویرایش</button>' +
          '<button class="btn btn-danger btn-sm" onclick="removeUser(' + u.id + ')">حذف</button>' +
        '</div></div>';
    }

    function renderUsers() {
      const q = (document.getElementById('userSearch')?.value || '').trim().toLowerCase();
      const filtered = USERS.filter(u => {
        const expired = u.expiry_ts > 0 && u.expiry_ts < Date.now();
        if (USER_FILTER === 'active' && (!u.is_active || expired)) return false;
        if (USER_FILTER === 'inactive' && u.is_active) return false;
        if (USER_FILTER === 'expired' && !expired) return false;
        if (q && !(u.username.toLowerCase().includes(q) || u.uuid.toLowerCase().includes(q) || (u.note || '').toLowerCase().includes(q))) return false;
        return true;
      });
      const empty = '<div style="color:var(--text-muted);font-size:13px">کاربری یافت نشد. از دکمه‌های ساخت خودکار بالا یک کاربر بسازید.</div>';
      document.getElementById('usersList').innerHTML = filtered.length ? filtered.map(userCardHtml).join('') : empty;
      document.getElementById('recentUsers').innerHTML = USERS.length ? USERS.slice(0, 4).map(userCardHtml).join('') : empty;
    }

    async function quickCreate(preset) {
      const res = await fetch('/api/users/quick', {
        method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ preset })
      });
      const d = await res.json();
      if (!res.ok) return toast(d.error || 'خطا در ساخت کاربر');
      toast('کاربر ' + d.user.username + ' ساخته شد');
      await loadSession();
      openSubModal(d.user.uuid, d.user.username);
    }

    async function bulkQuickCreate(count) {
      const res = await fetch('/api/users/bulk', {
        method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ count, limit_gb: 50, expiry_days: 30 })
      });
      const d = await res.json();
      if (!res.ok) return toast(d.error || 'خطا در ساخت دسته‌ای');
      toast(d.count + ' کاربر جدید با موفقیت ساخته شد');
      await loadSession();
    }

    async function submitBulkUsers() {
      const payload = {
        count: Number(document.getElementById('bCount').value || 5),
        prefix: document.getElementById('bPrefix').value || 'mili',
        limit_gb: Number(document.getElementById('bLimit').value || 50),
        expiry_days: Number(document.getElementById('bDays').value || 30)
      };
      const res = await fetch('/api/users/bulk', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(payload) });
      const d = await res.json();
      if (!res.ok) return toast(d.error || 'خطا');
      closeModal('bulkModal');
      toast(d.count + ' کاربر ساخته شد');
      await loadSession();
    }

    function genRandomUsername() {
      document.getElementById('uName').value = 'mili-' + Math.random().toString(36).slice(2, 7);
    }

    function openCreateUserModal() {
      document.getElementById('userModalTitle').textContent = 'ایجاد کاربر جدید';
      document.getElementById('uId').value = '';
      document.getElementById('uName').value = 'mili-' + Math.random().toString(36).slice(2, 7);
      document.getElementById('uProto').value = 'both';
      document.getElementById('uCountry').value = SETTINGS.default_proxy_country || 'AUTO';
      document.getElementById('uLimit').value = '50';
      document.getElementById('uDays').value = '30';
      document.getElementById('uNote').value = '';
      document.getElementById('uFrag').checked = true;
      document.getElementById('uEch').checked = false;
      openModal('userModal');
    }

    function openEditUser(id) {
      const u = USERS.find(x => x.id === id);
      if (!u) return;
      document.getElementById('userModalTitle').textContent = 'ویرایش ' + u.username;
      document.getElementById('uId').value = String(u.id);
      document.getElementById('uName').value = u.username;
      document.getElementById('uProto').value = u.protocol;
      document.getElementById('uCountry').value = u.proxy_country || 'AUTO';
      document.getElementById('uLimit').value = String(u.limit_gb);
      document.getElementById('uDays').value = u.expiry_ts > 0 ? String(Math.max(0, Math.ceil((u.expiry_ts - Date.now()) / 86400000))) : '0';
      document.getElementById('uNote').value = u.note || '';
      document.getElementById('uFrag').checked = Boolean(u.fragment_enabled);
      document.getElementById('uEch').checked = Boolean(u.ech_enabled);
      openModal('userModal');
    }

    async function submitUser() {
      const id = document.getElementById('uId').value;
      const payload = {
        username: document.getElementById('uName').value.trim(),
        protocol: document.getElementById('uProto').value,
        proxy_country: document.getElementById('uCountry').value,
        limit_gb: Number(document.getElementById('uLimit').value || 0),
        expiry_days: Number(document.getElementById('uDays').value || 0),
        note: document.getElementById('uNote').value.trim(),
        fragment_enabled: document.getElementById('uFrag').checked,
        ech_enabled: document.getElementById('uEch').checked
      };
      const res = await fetch(id ? '/api/users/' + id : '/api/users', {
        method: id ? 'PUT' : 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify(payload)
      });
      const d = await res.json();
      if (!res.ok) return toast(d.error || 'خطا در ذخیره کاربر');
      closeModal('userModal');
      toast(id ? 'کاربر بروزرسانی شد' : 'کاربر جدید با موفقیت ساخته شد');
      await loadSession();
    }

    async function renewUser(id) {
      const res = await fetch('/api/users/' + id + '/renew', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ days: 30 }) });
      if (res.ok) { toast('۳۰ روز تمدید شد'); await loadSession(); }
    }

    async function resetTraffic(id) {
      const res = await fetch('/api/users/' + id + '/reset-traffic', { method: 'POST' });
      if (res.ok) { toast('آمار مصرف صفر شد'); await loadSession(); }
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

    function subBase(uuid) {
      const sp = (SETTINGS.sub_path || '/sub').replace(/\\/+$/, '');
      return ORIGIN + (sp.startsWith('/') ? sp : '/' + sp) + '/' + uuid;
    }

    function quickCopySub(uuid) { copyText(subBase(uuid), 'لینک اشتراک کپی شد'); }

    function openSubModal(uuid, username) {
      CURRENT_SUB_UUID = uuid;
      const link = subBase(uuid);
      document.getElementById('subModalTitle').textContent = 'اشتراک ' + username;
      document.getElementById('subUrlBox').value = link;
      document.getElementById('subQrImg').src = 'https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=' + encodeURIComponent(link);
      document.getElementById('subStatusLink').href = ORIGIN + '/status/' + uuid;
      openModal('subModal');
    }

    function copySub(fmt) {
      const base = subBase(CURRENT_SUB_UUID);
      const url = fmt === 'base64' ? base : base + '?format=' + fmt;
      copyText(url, 'لینک ' + fmt + ' کپی شد');
    }

    // Live GitHub Scanner
    async function runLiveScan() {
      const btn = document.getElementById('btnScan');
      const kind = document.getElementById('scKind').value;
      const country = document.getElementById('scCountry').value;
      btn.disabled = true; btn.textContent = 'در حال دریافت زنده...';
      try {
        const res = await fetch('/api/scanner/fetch?kind=' + encodeURIComponent(kind) + '&country=' + encodeURIComponent(country) + '&limit=35');
        const d = await res.json();
        SCANNED = d.items || [];
        document.getElementById('scannerBody').innerHTML = SCANNED.length
          ? SCANNED.map(it =>
              '<tr><td class="mono">' + it.address + '</td><td><span class="badge badge-accent">' + it.country + '</span></td><td>' + it.source + '</td>' +
              '<td><button class="btn btn-sm" onclick="copyText(\\'' + it.address + '\\')">کپی</button></td></tr>'
            ).join('')
          : '<tr><td colspan="4" style="text-align:center;color:var(--text-muted)">موردی یافت نشد</td></tr>';
        toast(SCANNED.length + ' آدرس زنده دریافت شد');
      } finally {
        btn.disabled = false; btn.textContent = 'شروع اسکن و دریافت زنده';
      }
    }

    async function applyScanned(target) {
      if (!SCANNED.length) return toast('ابتدا اسکن زنده را اجرا کنید');
      const res = await fetch('/api/scanner/apply', {
        method: 'POST', headers: {'Content-Type':'application/json'},
        body: JSON.stringify({ target, country: document.getElementById('scCountry').value, addresses: SCANNED.map(x => x.address) })
      });
      const d = await res.json();
      if (res.ok) { toast('با موفقیت اعمال شد'); await loadSession(); }
      else toast(d.error || 'خطا');
    }

    function copyScanned() {
      if (!SCANNED.length) return toast('نتیجه‌ای برای کپی وجود ندارد');
      copyText(SCANNED.map(x => x.address).join('\\n'), 'همه آدرس‌ها کپی شدند');
    }

    async function addDefaultCfDomains() {
      const res = await fetch('/api/scanner/add-defaults', { method: 'POST' });
      if (res.ok) { toast('دامنه‌های پیش‌فرض کلودفلر اضافه شدند'); await loadSession(); }
    }

    async function seedDefaultPool() {
      toast('در حال تزریق اتمیک به D1...');
      const res = await fetch('/api/proxy-pool/seed', { method: 'POST', headers: {'Content-Type':'application/json'}, body: '{}' });
      const d = await res.json();
      toast('تزریق اتمیک انجام شد (' + (d.inserted || 0) + ' آی‌پی)');
      await loadSession();
    }

    // Multi-Location Links
    function renderLocationLinks() {
      const uuid = document.getElementById('locUser')?.value;
      const grid = document.getElementById('locGrid');
      if (!uuid) { grid.innerHTML = '<div style="color:var(--text-muted)">ابتدا یک کاربر بسازید</div>'; return; }
      const topRegions = ['AUTO', 'DE', 'NL', 'US', 'FI', 'GB', 'SG', 'JP', 'FR', 'SE', 'CH', 'TR'];
      grid.innerHTML = topRegions.map(cc => {
        const link = subBase(uuid) + (cc === 'AUTO' ? '' : '?country=' + cc);
        return '<button class="preset-card" onclick="copyText(\\'' + link + '\\', \\'لینک ' + cc + ' کپی شد\\')"><span class="badge badge-accent">' + cc + '</span><span class="preset-title">اشتراک منطقه ' + cc + '</span><span class="preset-sub">کلیک برای کپی ساب‌لینک</span></button>';
      }).join('');
    }

    // Telegram WebProxy
    function genTgSecret() {
      const b = new Uint8Array(16); crypto.getRandomValues(b);
      const hex = Array.from(b).map(x => x.toString(16).padStart(2, '0')).join('');
      document.getElementById('tgSecret').value = 'ee' + hex + '636c6f7564666c6172652e636f6d';
      updateTgConnectHref();
    }
    function tgProxyUrl() {
      const sec = document.getElementById('tgSecret').value.trim();
      return 'https://t.me/webproxy?server=' + encodeURIComponent('${esc(host)}') + '&secret=' + encodeURIComponent(sec);
    }
    function updateTgConnectHref() {
      document.getElementById('tgConnectBtn').href = tgProxyUrl();
    }
    async function saveTgProxy(enabled) {
      const secret = document.getElementById('tgSecret').value.trim();
      const res = await fetch('/api/telegram-proxy', {
        method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ enabled, secret })
      });
      const d = await res.json();
      if (d.tg_proxy_secret) document.getElementById('tgSecret').value = d.tg_proxy_secret;
      updateTgConnectHref();
      toast('پروکسی تلگرام ذخیره و فعال شد');
    }
    function copyTgLink() { copyText(tgProxyUrl(), 'لینک پروکسی تلگرام کپی شد'); }

    // Settings & Backup
    async function saveSettings() {
      const payload = {
        default_proxy_country: document.getElementById('setCountry').value,
        default_ports: document.getElementById('setPorts').value,
        fragment_length: document.getElementById('setFragLen').value,
        fragment_interval: document.getElementById('setFragInt').value,
        ech_domain: document.getElementById('setEch').value,
        doh_url: document.getElementById('setDoh').value,
        default_clean_ips: document.getElementById('setCleanIps').value,
        camouflage_mode: document.getElementById('setCamo').value,
        camouflage_url: document.getElementById('setCamoUrl').value
      };
      const res = await fetch('/api/settings', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(payload) });
      toast(res.ok ? 'تنظیمات با موفقیت ذخیره شد' : 'خطا در ذخیره تنظیمات');
    }

    async function changePassword() {
      const next = document.getElementById('newAdminPass').value.trim();
      if (next.length < 6) return toast('رمز باید حداقل ۶ کاراکتر باشد');
      const res = await fetch('/api/change-password', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ next }) });
      if (res.ok) { document.getElementById('newAdminPass').value = ''; toast('رمز عبور ادمین تغییر کرد'); }
      else toast('خطا در تغییر رمز');
    }

    async function downloadBackup() {
      const res = await fetch('/api/backup');
      const blob = new Blob([await res.text()], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'mili-panel-backup.json';
      a.click();
      toast('فایل بکاپ دانلود شد');
    }

    async function restoreBackup(input) {
      const file = input.files?.[0];
      if (!file) return;
      const text = await file.text();
      const res = await fetch('/api/restore', { method: 'POST', headers: {'Content-Type':'application/json'}, body: text });
      const d = await res.json();
      if (res.ok) { toast('بازیابی انجام شد (' + (d.restored_users || 0) + ' کاربر)'); await loadSession(); }
      else toast('خطا در فایل بکاپ');
    }

    async function logout() {
      await fetch('/api/logout', { method: 'POST' });
      location.reload();
    }

    loadSession();
  </script>
</body>
</html>`;
}


export function renderManifestJson(): string {
  return JSON.stringify({
    name: 'MiLi Panel',
    short_name: 'MiLi',
    start_url: '/',
    display: 'standalone',
    background_color: '#07080c',
    theme_color: '#e11d48',
    icons: [{ src: MILI_LOGO_DATA_URI, sizes: '128x128', type: 'image/jpeg' }]
  });
}

export function renderServiceWorkerJs(): string {
  return `self.addEventListener('install', () => self.skipWaiting()); self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));`;
}
