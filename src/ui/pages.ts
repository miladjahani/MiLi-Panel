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

const SVG = {
  menu: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="14" y2="17"/></svg>',
  dash: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/></svg>',
  users: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  radar: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><line x1="12" y1="12" x2="19" y2="5"/></svg>',
  globe: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
  tg: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 2L11 13"/><path d="M22 2L15 22l-4-9-9-4 20-7z"/></svg>',
  db: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>',
  download: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
  shield: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></svg>',
  refresh: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>',
  logout: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>',
  bolt: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
  lock: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
  signal: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 20h.01"/><path d="M7 20v-4"/><path d="M12 20v-8"/><path d="M17 20V8"/><path d="M22 4v16"/></svg>',
  server: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="8" rx="2"/><rect x="2" y="13" width="20" height="8" rx="2"/><line x1="6" y1="7" x2="6.01" y2="7"/><line x1="6" y1="17" x2="6.01" y2="17"/></svg>',
  key: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="7.5" cy="15.5" r="5.5"/><path d="M21 2l-9.6 9.6"/><path d="M15.5 7.5l3 3L22 7l-3-3"/></svg>',
  sun: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/></svg>',
  palette: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="13.5" cy="6.5" r=".5"/><circle cx="17.5" cy="10.5" r=".5"/><circle cx="8.5" cy="7.5" r=".5"/><circle cx="6.5" cy="12.5" r=".5"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.65-.75 1.65-1.69 0-.43-.18-.83-.44-1.12-.29-.29-.44-.65-.44-1.12a1.64 1.64 0 0 1 1.67-1.67h2c3.05 0 5.55-2.5 5.55-5.55C21.97 6.01 17.46 2 12 2z"/></svg>',
  sparkles: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"/><path d="M19 3l.7 1.8L21.5 5.5l-1.8.7L19 8l-.7-1.8-1.8-.7 1.8-.7L19 3z"/></svg>',
  sliders: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/></svg>',
  copy: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
  ext: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>',
  trash: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>',
  layers: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
  code: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
  link: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>',
  term: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>',
  phone: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>'
};

export function renderAuthPage(mode: 'setup' | 'login' | boolean, theme = 'emerald', _panelPath = '/mili'): string {
  const isSetup = mode === 'setup' || mode === true;
  const title = isSetup ? 'راه‌اندازی اولیه پنل MiLi' : 'MiLiOS Login';
  const endpoint = isSetup ? '/api/setup' : '/api/login';
  const btnText = isSetup ? 'راه‌اندازی اتمیک' : 'ورود';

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
      <h1 style="margin:0 0 14px;font-size:19px;font-weight:800">${title}</h1>
      <form id="authForm" style="text-align:start">
        <div class="field">
          <input id="pwd" type="password" class="input mono" required minlength="6" placeholder="Password (min 6)" />
        </div>
        <div id="errBox" class="err"></div>
        <button id="submitBtn" type="submit" class="btn btn-primary" style="width:100%;height:42px">${btnText}</button>
      </form>
    </div>
  </div>
  <script>
    document.getElementById('authForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = document.getElementById('submitBtn');
      const err = document.getElementById('errBox');
      err.textContent = ''; btn.disabled = true;
      try {
        const res = await fetch('${endpoint}', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ password: document.getElementById('pwd').value }) });
        const data = await res.json();
        if (!res.ok) { err.textContent = data.error || 'Error'; btn.disabled = false; return; }
        location.reload();
      } catch { err.textContent = 'Network Error'; btn.disabled = false; }
    });
  </script>
</body>
</html>`;
}

export function renderClientStatusPage(user: UserRecord, origin: string, subPath = '/sub', theme = 'emerald'): string {
  const cleanSub = subPath.startsWith('/') ? subPath : '/' + subPath;
  const subUrl = `${origin.replace(/\/+$/, '')}${cleanSub.replace(/\/+$/, '')}/${user.uuid}`;
  const usedGb = (user.used_bytes / 1073741824).toFixed(2);
  const limitLabel = user.limit_gb > 0 ? `${user.limit_gb} GB` : '∞';
  const pct = user.limit_gb > 0 ? Math.min(100, Math.round((user.used_bytes / (user.limit_gb * 1073741824)) * 100)) : 8;
  const qr = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${encodeURIComponent(subUrl)}`;

  return `<!DOCTYPE html>
<html lang="fa" dir="rtl" data-theme="${esc(theme)}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${esc(user.username)} — MiLi</title>
  ${FONT_HEAD_TAGS}
  <style>${PANEL_CSS}</style>
</head>
<body>
  <div class="auth-wrap">
    <div class="auth-card" style="max-width:420px;text-align:start">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px">
        <div style="display:flex;align-items:center;gap:10px">
          <img src="${MILI_LOGO_DATA_URI}" alt="MiLi" style="width:42px;height:42px;border-radius:12px;object-fit:cover" />
          <div class="mono" style="font-size:16px;font-weight:800">${esc(user.username)}</div>
        </div>
        <span class="pill ${user.is_active ? 'pill-ok' : 'pill-danger'}">${user.is_active ? 'فعال' : 'متوقف'}</span>
      </div>
      <div style="display:flex;justify-content:space-between;font-size:12px;color:var(--text-muted)">
        <span class="mono">${usedGb} / ${limitLabel}</span>
        <span class="mono">${esc(user.protocol.toUpperCase())}</span>
      </div>
      <div class="progress"><i style="width:${pct}%"></i></div>
      <div style="text-align:center;margin:14px 0">
        <img src="${qr}" alt="QR" style="width:180px;height:180px;border-radius:16px;background:#fff;padding:8px" />
      </div>
      <div style="display:grid;gap:8px">
        <button class="btn btn-primary" onclick="navigator.clipboard.writeText('${esc(subUrl)}')">${SVG.copy} Subscription</button>
        <div class="grid-2">
          <a class="btn" href="${esc(subUrl)}?format=clash">Clash</a>
          <a class="btn" href="${esc(subUrl)}?format=singbox">Singbox</a>
        </div>
      </div>
    </div>
  </div>
</body>
</html>`;
}

export function renderDashboardPage(settings: PanelSettings, origin: string, panelPath = '/mili', _subPath = '/sub'): string {
  const host = origin.replace(/^https?:\/\//, '').replace(/\/+$/, '');
  const regionOptions = ['AUTO', ...REGIONS]
    .map((r) => `<option value="${r}">${r}</option>`)
    .join('');

  return `<!DOCTYPE html>
<html lang="fa" dir="rtl" data-theme="${esc(settings.theme || 'emerald')}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
  <title>مرکز کنترل MiLiOS</title>
  <link rel="manifest" href="/manifest.json" />
  ${FONT_HEAD_TAGS}
  <style>${PANEL_CSS}</style>
</head>
<body>
  <canvas id="bgCanvas"></canvas>
  <div id="toast" class="toast"></div>

  <div class="shell">
    <!-- TOP OS TASKBAR (Matching Screenshots 1-4) -->
    <header class="taskbar">
      <div class="taskbar-row">
        <div class="brand-box">
          <button class="menu-btn" onclick="openDrawer()" title="Control Center">${SVG.menu}</button>
          <img class="brand-logo" src="${MILI_LOGO_DATA_URI}" alt="MiLi" />
        </div>
        <div class="dock-icons">
          <button class="dock-btn" style="--ring:#94a3b8" onclick="installPwa()" title="PWA">${SVG.phone}</button>
          <button class="dock-btn" style="--ring:#38bdf8" onclick="openModal('tgModal')" title="Telegram WebProxy">${SVG.tg}</button>
          <button class="dock-btn" style="--ring:#2dd4bf" onclick="openModal('backupModal')" title="Backup / Restore">${SVG.db}</button>
          <button id="dockUpdate" class="dock-btn" style="--ring:#34d399" onclick="openModal('updateModal')" title="Update Panel">${SVG.download}<span class="dot-alert"></span></button>
          <button class="dock-btn" style="--ring:#818cf8" onclick="openModal('secModal')" title="Security & Settings">${SVG.shield}</button>
          <button class="dock-btn" style="--ring:#f87171" onclick="loadSession()" title="Refresh">${SVG.refresh}</button>
          <button class="dock-btn" style="--ring:#ef4444" onclick="logout()" title="Logout">${SVG.logout}</button>
        </div>
      </div>
    </header>

    <!-- UPDATE BANNER (Screenshot 4) -->
    <div id="updateBanner" class="update-banner">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px">
        <div style="display:flex;align-items:center;gap:8px">
          <span>${SVG.download}</span>
          <div>
            <div style="font-weight:800;font-size:13.5px" id="updBannerTitle">نسخه جدید آماده است</div>
            <div style="font-size:11.5px;color:var(--text-muted)" id="updBannerSub"></div>
          </div>
        </div>
        <button class="btn btn-sm" onclick="document.getElementById('updateBanner').classList.remove('show')">×</button>
      </div>
      <button class="btn btn-primary" style="width:100%" onclick="openModal('updateModal')">${SVG.refresh} مشاهده و بروزرسانی</button>
    </div>

    <!-- 4-TAB FLOATING PILL BAR -->
    <nav class="tabbar-wrap" aria-label="Tabs">
      <button class="tab-pill active" data-tab="dashboard" onclick="switchTab('dashboard')">${SVG.dash}<span>داشبورد</span></button>
      <button class="tab-pill" data-tab="users" onclick="switchTab('users')">${SVG.users}<span>کاربران</span></button>
      <button class="tab-pill" data-tab="scanner" onclick="switchTab('scanner')">${SVG.radar}<span>اسکنر</span></button>
      <button class="tab-pill" data-tab="locations" onclick="switchTab('locations')">${SVG.globe}<span>چندلوکیشن</span></button>
    </nav>

    <!-- WINDOW 1: DASHBOARD (Screenshot 3) -->
    <section id="pane-dashboard" class="pane active">
      <div class="win">
        <div class="win-head">
          <div class="win-title-group">
            <div class="traffic"><i></i><i></i><i></i></div>
            <div class="win-title">${SVG.dash} <span>داشبورد</span></div>
          </div>
          <button class="btn btn-sm" onclick="loadSession()">${SVG.refresh} بروزرسانی</button>
        </div>
        <div class="win-body">
          <div class="metric-grid">
            <div class="metric-card">
              <div class="metric-top"><span>کاربران فعال</span>${SVG.users}</div>
              <div class="metric-val mono" id="kpiUsers">0</div>
              <div class="metric-sub" id="kpiUsersSub">D1 Ready</div>
              <span class="metric-num">01</span>
            </div>
            <div class="metric-card">
              <div class="metric-top"><span>حجم مصرف‌شده</span>${SVG.signal}</div>
              <div class="metric-val mono" id="kpiTraffic">0.00 GB</div>
              <div class="metric-sub">D1 Atomic</div>
              <span class="metric-num">02</span>
            </div>
            <div class="metric-card">
              <div class="metric-top"><span>آی‌پی‌های سالم</span>${SVG.server}</div>
              <div class="metric-val mono" id="kpiPool">0</div>
              <div class="metric-sub">IPv4 · IPv6 · Domain</div>
              <span class="metric-num">03</span>
            </div>
            <div class="metric-card">
              <div class="metric-top"><span>پروتکل‌های فعال</span>${SVG.layers}</div>
              <div class="metric-val mono" style="font-size:17px">VLESS / Trojan</div>
              <div class="metric-sub" id="kpiColo">EDGE</div>
              <span class="metric-num">04</span>
            </div>
          </div>

          <div class="kv-list">
            <div style="display:flex;align-items:center;gap:6px;font-weight:800;margin-bottom:6px">${SVG.term} <span>وضعیت هسته</span></div>
            <div class="kv-row"><span style="color:var(--text-muted)">موتور پروکسی</span><span class="mono">VLESS / Trojan / WS</span></div>
            <div class="kv-row"><span style="color:var(--text-muted)">ذخیره‌سازی</span><span class="mono" id="kvStorage">D1</span></div>
            <div class="kv-row"><span style="color:var(--text-muted)">بایندینگ دیتابیس</span><span class="mono">DB</span></div>
            <div class="kv-row"><span style="color:var(--text-muted)">مسیر مدیریت</span><span class="mono">${esc(panelPath)}</span></div>
            <div class="kv-row"><span style="color:var(--text-muted)">نسخه هسته</span><span class="mono">MiLiOS v3.0.0</span></div>
          </div>
        </div>
      </div>
    </section>

    <!-- WINDOW 2: USERS (Screenshots 1, 2, 4) -->
    <section id="pane-users" class="pane">
      <div class="win">
        <div class="win-head">
          <div class="win-title-group">
            <div class="traffic"><i></i><i></i><i></i></div>
            <div class="win-title">${SVG.users} <span>کاربران</span></div>
          </div>
          <div style="display:flex;gap:6px">
            <button class="btn btn-sm" onclick="loadSession()">${SVG.refresh}</button>
            <button class="btn btn-primary btn-sm" onclick="openCreateUserModal()">+ ایجاد کاربر</button>
          </div>
        </div>
        <div class="win-body">
          <!-- 6 Glowing Circular SVG Quick-Create Preset Orbs + Telegram Orb -->
          <div class="orb-row">
            <button class="orb-btn" style="--orb:#84cc16" onclick="quickCreate('test')" title="تست ۲۴ ساعته (۱ گیگ)">${SVG.bolt}</button>
            <button class="orb-btn" style="--orb:#38bdf8" onclick="quickCreate('10gb')" title="استاندارد ۱۰ گیگ · ۱ ماه">${SVG.shield}</button>
            <button class="orb-btn" style="--orb:#a855f7" onclick="quickCreate('50gb')" title="پرفروش ۵۰ گیگ · ۱ ماه">${SVG.lock}</button>
            <button class="orb-btn" style="--orb:#eab308" onclick="quickCreate('100gb')" title="مولتی‌لوکیشن ۱۰۰ گیگ · ۲ ماه">${SVG.globe}</button>
            <button class="orb-btn" style="--orb:#f43f5e" onclick="quickCreate('200gb')" title="پرو ۲۰۰ گیگ · ۳ ماه">${SVG.signal}</button>
            <button class="orb-btn" style="--orb:#06b6d4" onclick="quickCreate('unlimited')" title="نامحدود VIP">${SVG.server}</button>
            <button class="orb-btn" style="--orb:#0ea5e9" onclick="openModal('tgModal')" title="Telegram WebProxy">${SVG.tg}</button>
          </div>

          <div id="usersList"></div>
        </div>
      </div>
    </section>

    <!-- WINDOW 3: LIVE SCANNER (Screenshot 9) -->
    <section id="pane-scanner" class="pane">
      <div class="win">
        <div class="win-head">
          <div class="win-title-group">
            <div class="traffic"><i></i><i></i><i></i></div>
            <div class="win-title">${SVG.radar} <span>اسکنر زنده</span></div>
          </div>
          <select id="scCountry" class="input mono" style="width:auto;padding:5px 12px;font-size:12px">${regionOptions}</select>
        </div>
        <div class="win-body">
          <div class="scan-grid">
            <div class="scan-card" id="sc-ipv4" onclick="triggerScan('ipv4')">
              <span style="color:#2dd4bf">${SVG.server}</span><span>IPv4</span><div class="switch" id="sw-ipv4"></div>
            </div>
            <div class="scan-card" id="sc-ipv6" onclick="triggerScan('ipv6')">
              <span style="color:#38bdf8">${SVG.signal}</span><span>IPv6</span><div class="switch" id="sw-ipv6"></div>
            </div>
            <div class="scan-card" id="sc-domain" onclick="triggerScan('domain')">
              <span style="color:#818cf8">${SVG.globe}</span><span>Domain</span><div class="switch" id="sw-domain"></div>
            </div>
            <div class="scan-card" id="sc-proxy" onclick="triggerScan('proxy')">
              <span style="color:#a78bfa">${SVG.code}</span><span>ProxyIP</span><div class="switch" id="sw-proxy"></div>
            </div>
            <div class="scan-card" id="sc-socks" onclick="triggerScan('proxy')">
              <span style="color:#fb923c">${SVG.link}</span><span>SOCKS5</span><div class="switch" id="sw-socks"></div>
            </div>
            <div class="scan-card" id="sc-manual" onclick="openModal('secModal')">
              <span style="color:#f472b6">${SVG.term}</span><span>Manual</span><div class="switch" id="sw-manual"></div>
            </div>
          </div>

          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px">
            <button class="btn btn-primary btn-sm" onclick="applyScanned('clean_ips')">اعمال به پنل</button>
            <button class="btn btn-sm" onclick="applyScanned('proxy_pool')">ذخیره در D1</button>
            <button class="btn btn-sm" onclick="copyScanned()">${SVG.copy}</button>
          </div>
          <div id="scanResults" class="kv-list" style="max-height:260px;overflow-y:auto">
            <div style="color:var(--text-muted);text-align:center;font-size:12px">یکی از کارت‌های بالا را روشن کنید</div>
          </div>
        </div>
      </div>
    </section>

    <!-- WINDOW 4: MULTI-LOCATION -->
    <section id="pane-locations" class="pane">
      <div class="win">
        <div class="win-head">
          <div class="win-title-group">
            <div class="traffic"><i></i><i></i><i></i></div>
            <div class="win-title">${SVG.globe} <span>چندلوکیشن</span></div>
          </div>
          <select id="locUser" class="input mono" style="width:auto;padding:5px 12px;font-size:12px" onchange="renderLocations()"></select>
        </div>
        <div class="win-body">
          <div id="locGrid" class="scan-grid"></div>
        </div>
      </div>
    </section>
  </div>

  <!-- CONTROL CENTER SVG DRAWER (Screenshot 10) -->
  <div id="ccDrawer" class="drawer-backdrop" onclick="if(event.target===this)closeDrawer()">
    <div class="control-drawer">
      <div style="display:flex;align-items:center;justify-content:space-between">
        <button class="btn btn-sm" onclick="closeDrawer()">×</button>
        <div style="display:flex;align-items:center;gap:10px">
          <div style="text-align:end">
            <div class="mono" style="font-weight:800;font-size:14px">MiLiOS</div>
            <div class="mono" style="font-size:11px;color:var(--text-muted)">MILI v3.0.0</div>
          </div>
          <img src="${MILI_LOGO_DATA_URI}" alt="MiLi" style="width:36px;height:36px;border-radius:11px;object-fit:cover" />
        </div>
      </div>
      <div class="cc-grid">
        <button class="cc-icon-btn" style="--cc:#f59e0b" onclick="closeDrawer();openModal('passModal')" title="Password">${SVG.key}</button>
        <button class="cc-icon-btn" style="--cc:#2dd4bf" onclick="closeDrawer();openModal('backupModal')" title="Backup D1">${SVG.db}</button>
        <button class="cc-icon-btn" style="--cc:#38bdf8" onclick="closeDrawer();openModal('tgModal')" title="Telegram Proxy">${SVG.tg}</button>
        <button class="cc-icon-btn" style="--cc:#fbbf24" onclick="toggleLightMode()" title="Light / Dark">${SVG.sun}</button>
        <button class="cc-icon-btn" style="--cc:#a78bfa" onclick="cycleTheme()" title="Switch Theme">${SVG.palette}</button>
        <button class="cc-icon-btn" style="--cc:#34d399" onclick="toggleAnimatedBg()" title="Animated BG">${SVG.sparkles}</button>
        <button class="cc-icon-btn" style="--cc:#818cf8" onclick="closeDrawer();openModal('updateModal')" title="Update Panel">${SVG.download}</button>
        <button class="cc-icon-btn" style="--cc:#f87171" onclick="logout()" title="Logout">${SVG.logout}</button>
        <button class="cc-icon-btn" style="--cc:#60a5fa" onclick="closeDrawer();openModal('secModal')" title="Settings">${SVG.sliders}</button>
      </div>
    </div>
  </div>

  <!-- 6-TAB ADVANCED USER MODAL (Screenshots 5, 6, 7, 8) -->
  <div id="userModal" class="modal-backdrop">
    <div class="modal">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px">
        <button class="btn btn-sm" onclick="closeModal('userModal')">×</button>
        <div style="font-weight:800;font-size:14px" id="uModalTitle">ایجاد کاربر جدید</div>
      </div>

      <div class="mtabs">
        <button class="mtab active" data-mt="info" onclick="switchMTab('info')">اطلاعات کاربر</button>
        <button class="mtab" data-mt="proto" onclick="switchMTab('proto')">${SVG.layers} پروتکل‌ها</button>
        <button class="mtab" data-mt="sec" onclick="switchMTab('sec')">امنیت و انتقال</button>
        <button class="mtab" data-mt="addr" onclick="switchMTab('addr')">آدرس‌ها و منطقه</button>
        <button class="mtab" data-mt="adv" onclick="switchMTab('adv')">${SVG.sliders} پیشرفته</button>
        <button class="mtab" data-mt="ext" onclick="switchMTab('ext')">افزونه‌ها</button>
      </div>

      <input type="hidden" id="uId" />

      <!-- Tab 1: Info -->
      <div id="mp-info" class="mpane active">
        <div class="grid-2">
          <div class="field"><label>نام کاربری</label><input id="uName" class="input mono" /></div>
          <div class="field"><label>پریست آماده</label>
            <select id="uPreset" onchange="applyUserPreset(this.value)">
              <option value="">دستی</option>
              <option value="iran">ایران — ضد فیلتر قوی</option>
              <option value="vip">نامحدود VIP</option>
              <option value="test">تست ۲۴ ساعته</option>
            </select>
          </div>
        </div>
        <div class="grid-2">
          <div class="field"><label>یادداشت</label><input id="uNote" class="input" /></div>
          <div class="field"><label>UUID</label><input id="uUuid" class="input mono" placeholder="Auto" /></div>
        </div>
        <div class="grid-2">
          <div class="field"><label>حجم (GB · 0=∞)</label><input id="uLimit" type="number" min="0" value="0" class="input mono" /></div>
          <div class="field"><label>مدت (روز · 0=∞)</label><input id="uDays" type="number" min="0" value="0" class="input mono" /></div>
        </div>
      </div>

      <!-- Tab 2: Protocols -->
      <div id="mp-proto" class="mpane">
        <div class="toggle-line" onclick="toggleBox('pVless')"><span>VLESS</span><div class="switch on" id="pVless"></div></div>
        <div class="toggle-line" onclick="toggleBox('pTrojan')"><span>Trojan</span><div class="switch on" id="pTrojan"></div></div>
        <div class="toggle-line" onclick="toggleBox('pXhttp')"><span>xHTTP</span><div class="switch" id="pXhttp"></div></div>
        <div class="toggle-line" onclick="toggleBox('pSs')"><span>Shadowsocks</span><div class="switch" id="pSs"></div></div>
      </div>

      <!-- Tab 3: Security & Transport (Screenshots 5 & 6) -->
      <div id="mp-sec" class="mpane">
        <div class="toggle-line" onclick="toggleBox('uEch')"><span>ECH Encryption</span><div class="switch" id="uEch"></div></div>
        <div class="toggle-line" onclick="toggleBox('uFrag')"><span>TLS Fragment</span><div class="switch on" id="uFrag"></div></div>
        <div class="field"><label>TLS Ports</label>
          <div class="port-grid" id="tlsPorts">
            <button type="button" class="port-pill on" onclick="this.classList.toggle('on')">443</button>
            <button type="button" class="port-pill on" onclick="this.classList.toggle('on')">2053</button>
            <button type="button" class="port-pill on" onclick="this.classList.toggle('on')">2083</button>
            <button type="button" class="port-pill" onclick="this.classList.toggle('on')">2087</button>
            <button type="button" class="port-pill on" onclick="this.classList.toggle('on')">8443</button>
            <button type="button" class="port-pill" onclick="this.classList.toggle('on')">2096</button>
          </div>
        </div>
        <div class="field"><label>HTTP Ports</label>
          <div class="port-grid" id="httpPorts">
            <button type="button" class="port-pill" onclick="this.classList.toggle('on')">80</button>
            <button type="button" class="port-pill" onclick="this.classList.toggle('on')">8080</button>
            <button type="button" class="port-pill" onclick="this.classList.toggle('on')">8880</button>
            <button type="button" class="port-pill" onclick="this.classList.toggle('on')">2052</button>
            <button type="button" class="port-pill" onclick="this.classList.toggle('on')">2082</button>
            <button type="button" class="port-pill" onclick="this.classList.toggle('on')">2086</button>
            <button type="button" class="port-pill" onclick="this.classList.toggle('on')">2095</button>
          </div>
        </div>
      </div>

      <!-- Tab 4: Addresses & Region -->
      <div id="mp-addr" class="mpane">
        <div class="field"><label>ProxyIP Country</label><select id="uCountry">${regionOptions}</select></div>
        <div class="field"><label>Custom ProxyIP (ip:port)</label><input id="uCustomProxy" class="input mono" placeholder="Auto" /></div>
        <div class="field"><label>Clean IPs (comma separated)</label><textarea id="uCleanIps" rows="3" class="input mono"></textarea></div>
      </div>

      <!-- Tab 5: Advanced -->
      <div id="mp-adv" class="mpane">
        <div class="field"><label>WebSocket Path</label><input id="uWsPath" class="input mono" value="/?ed=2048" /></div>
        <div class="field"><label>TLS Fingerprint</label><select id="uFp"><option value="chrome">Chrome</option><option value="firefox">Firefox</option><option value="safari">Safari</option><option value="randomized">Randomized</option></select></div>
      </div>

      <!-- Tab 6: Extensions -->
      <div id="mp-ext" class="mpane">
        <div class="toggle-line" onclick="toggleBox('uWarp')"><span>WARP / تحریم‌شکن</span><div class="switch on" id="uWarp"></div></div>
        <div class="toggle-line" onclick="toggleBox('uAmnezia')"><span>Amnezia Noise</span><div class="switch" id="uAmnezia"></div></div>
      </div>

      <div class="grid-2" style="margin-top:14px">
        <button class="btn" onclick="closeModal('userModal')">انصراف</button>
        <button class="btn btn-primary" onclick="submitUser()">ذخیره تغییرات</button>
      </div>
    </div>
  </div>

  <!-- TELEGRAM WEBPROXY MODAL -->
  <div id="tgModal" class="modal-backdrop">
    <div class="modal">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
        <button class="btn btn-sm" onclick="closeModal('tgModal')">×</button>
        <div style="font-weight:800">Telegram WebProxy</div>
      </div>
      <div class="field">
        <label>TLS Secret (ee...)</label>
        <div style="display:flex;gap:6px">
          <input id="tgSecret" class="input mono" />
          <button class="btn btn-sm" onclick="genTgSecret()">Random</button>
        </div>
      </div>
      <div class="grid-2">
        <button class="btn btn-primary" onclick="saveTgProxy()">Save</button>
        <a id="tgLink" class="btn" target="_blank" href="#">${SVG.tg} Connect</a>
      </div>
    </div>
  </div>

  <!-- BACKUP / RESTORE MODAL -->
  <div id="backupModal" class="modal-backdrop">
    <div class="modal">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
        <button class="btn btn-sm" onclick="closeModal('backupModal')">×</button>
        <div style="font-weight:800">D1 Backup & Restore</div>
      </div>
      <div class="grid-2">
        <button class="btn btn-primary" onclick="downloadBackup()">${SVG.download} Backup JSON</button>
        <label class="btn" style="cursor:pointer">Restore JSON<input type="file" accept=".json" style="display:none" onchange="restoreBackup(this)" /></label>
      </div>
    </div>
  </div>

  <!-- PANEL SELF-UPDATE MODAL -->
  <div id="updateModal" class="modal-backdrop">
    <div class="modal">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
        <button class="btn btn-sm" onclick="closeModal('updateModal')">×</button>
        <div style="font-weight:800">آپدیت خودکار پنل MiLi</div>
      </div>
      <div id="updStatus" style="font-size:12.5px;color:var(--text-muted);margin-bottom:12px">بررسی نسخه...</div>
      <div class="field">
        <label>Cloudflare API Token (فقط برای آپدیت مستقیم)</label>
        <input id="updToken" type="password" class="input mono" placeholder="cfat_..." />
      </div>
      <div style="display:grid;gap:8px">
        <a id="autoTokenLink" class="btn" target="_blank" href="#">${SVG.key} ساخت خودکار توکن کلودفلر</a>
        <button id="btnSelfUpdate" class="btn btn-primary" onclick="runSelfUpdate()">${SVG.refresh} آپدیت فوری پنل</button>
      </div>
    </div>
  </div>

  <!-- PASSWORD MODAL -->
  <div id="passModal" class="modal-backdrop">
    <div class="modal">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
        <button class="btn btn-sm" onclick="closeModal('passModal')">×</button>
        <div style="font-weight:800">تغییر رمز عبور</div>
      </div>
      <div class="field"><input id="newPass" type="password" class="input mono" placeholder="New Password (min 6)" /></div>
      <button class="btn btn-primary" style="width:100%" onclick="changePassword()">ثبت رمز جدید</button>
    </div>
  </div>

  <!-- SETTINGS & SECURITY MODAL -->
  <div id="secModal" class="modal-backdrop">
    <div class="modal">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
        <button class="btn btn-sm" onclick="closeModal('secModal')">×</button>
        <div style="font-weight:800">تنظیمات هسته و امنیت</div>
      </div>
      <div class="field"><label>Camouflage Mode</label>
        <select id="setCamo"><option value="status">Status Page</option><option value="blog">Tech Docs</option><option value="nginx">Nginx</option><option value="proxy">Redirect</option></select>
      </div>
      <div class="field"><label>ECH Domain</label><input id="setEch" class="input mono" /></div>
      <div class="field"><label>Clean IPs / Domains</label><textarea id="setCleanIps" rows="4" class="input mono"></textarea></div>
      <button class="btn btn-primary" style="width:100%" onclick="saveSettings()">ذخیره</button>
    </div>
  </div>

  <!-- QR MODAL -->
  <div id="qrModal" class="modal-backdrop">
    <div class="modal" style="text-align:center">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
        <button class="btn btn-sm" onclick="closeModal('qrModal')">×</button>
        <div class="mono" style="font-weight:800" id="qrTitle">QR</div>
      </div>
      <img id="qrImg" alt="QR" style="width:210px;height:210px;border-radius:16px;background:#fff;padding:8px;margin-bottom:12px" />
      <input id="qrUrl" class="input mono" readonly style="margin-bottom:10px" />
      <button class="btn btn-primary" style="width:100%" onclick="copyText(document.getElementById('qrUrl').value)">${SVG.copy} Copy</button>
    </div>
  </div>

  <script>
    const ORIGIN = 'https://${esc(host)}';
    const THEMES = ['emerald', 'crimson', 'amber', 'violet', 'midnight'];
    let USERS = [], SETTINGS = {}, SCANNED = [];

    function toast(m) {
      const t = document.getElementById('toast'); t.textContent = m; t.classList.add('show');
      clearTimeout(window.__tt); window.__tt = setTimeout(() => t.classList.remove('show'), 2500);
    }
    function copyText(txt, msg = 'کپی شد') { navigator.clipboard.writeText(txt).then(() => toast(msg)); }
    function openModal(id) { document.getElementById(id).classList.add('open'); }
    function closeModal(id) { document.getElementById(id).classList.remove('open'); }
    function openDrawer() { document.getElementById('ccDrawer').classList.add('open'); }
    function closeDrawer() { document.getElementById('ccDrawer').classList.remove('open'); }
    function toggleBox(id) { document.getElementById(id).classList.toggle('on'); }

    // Auto-token URL with unique random name per user
    (function initAutoToken() {
      const rnd = 'mili-' + Math.random().toString(36).slice(2, 9);
      const perms = encodeURIComponent(JSON.stringify([
        {key:'workers_scripts',type:'read'},{key:'workers_scripts',type:'edit'},
        {key:'workers_kv_storage',type:'read'},{key:'workers_kv_storage',type:'edit'},
        {key:'workers_routes',type:'edit'},{key:'workers_r2',type:'read'},{key:'workers_r2',type:'edit'},
        {key:'d1',type:'read'},{key:'d1',type:'edit'},{key:'page',type:'read'},{key:'page',type:'edit'},
        {key:'zone',type:'read'},{key:'zone_settings',type:'read'},{key:'zone_settings',type:'edit'},
        {key:'dns',type:'read'},{key:'dns',type:'edit'},{key:'ssl_and_certificates',type:'edit'},
        {key:'cache',type:'purge'},{key:'account_settings',type:'read'},{key:'account_analytics',type:'read'},
        {key:'account_api_tokens',type:'read'}
      ]));
      document.getElementById('autoTokenLink').href = 'https://dash.cloudflare.com/profile/api-tokens?permissionGroupKeys=' + perms + '&accountId=*&zoneId=all&name=' + rnd;
    })();

    // Animated Orbital Background Canvas
    let bgOn = localStorage.getItem('mili_fx') !== '0';
    if (!bgOn) document.body.classList.add('fx-off');
    function toggleAnimatedBg() {
      bgOn = !bgOn; localStorage.setItem('mili_fx', bgOn ? '1' : '0');
      document.body.classList.toggle('fx-off', !bgOn);
      toast(bgOn ? 'پس‌زمینه متحرک روشن' : 'پس‌زمینه متحرک خاموش');
    }
    (function runCanvas() {
      const c = document.getElementById('bgCanvas'); const ctx = c.getContext('2d');
      let w, h, pts = [];
      function resize() { w = c.width = innerWidth; h = c.height = innerHeight; }
      resize(); addEventListener('resize', resize);
      for (let i = 0; i < 38; i++) pts.push({ x: Math.random()*w, y: Math.random()*h, vx: (Math.random()-.5)*0.35, vy: (Math.random()-.5)*0.35, r: 1 + Math.random()*1.8 });
      function draw() {
        if (bgOn) {
          ctx.clearRect(0, 0, w, h);
          const accent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#2dd4bf';
          ctx.strokeStyle = accent + '18'; ctx.lineWidth = 1;
          ctx.beginPath(); ctx.ellipse(w*0.5, h*0.55, w*0.58, h*0.26, -0.15, 0, Math.PI*2); ctx.stroke();
          ctx.beginPath(); ctx.ellipse(w*0.5, h*0.55, w*0.42, h*0.18, 0.2, 0, Math.PI*2); ctx.stroke();
          ctx.fillStyle = accent + '88';
          for (const p of pts) {
            p.x = (p.x + p.vx + w) % w; p.y = (p.y + p.vy + h) % h;
            ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI*2); ctx.fill();
          }
        }
        requestAnimationFrame(draw);
      }
      draw();
    })();

    // Theme & Light Mode
    function toggleLightMode() {
      document.body.classList.toggle('light-mode');
      localStorage.setItem('mili_light', document.body.classList.contains('light-mode') ? '1' : '0');
    }
    if (localStorage.getItem('mili_light') === '1') document.body.classList.add('light-mode');
    async function cycleTheme() {
      const cur = document.documentElement.getAttribute('data-theme') || 'emerald';
      const next = THEMES[(THEMES.indexOf(cur) + 1) % THEMES.length];
      document.documentElement.setAttribute('data-theme', next);
      await fetch('/api/settings', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ theme: next }) });
      toast('Theme: ' + next);
    }

    function switchTab(id) {
      document.querySelectorAll('.pane').forEach(p => p.classList.remove('active'));
      document.getElementById('pane-' + id).classList.add('active');
      document.querySelectorAll('.tab-pill').forEach(b => b.classList.toggle('active', b.getAttribute('data-tab') === id));
      if (id === 'locations') renderLocations();
    }

    function switchMTab(id) {
      document.querySelectorAll('.mpane').forEach(p => p.classList.remove('active'));
      document.getElementById('mp-' + id).classList.add('active');
      document.querySelectorAll('.mtab').forEach(b => b.classList.toggle('active', b.getAttribute('data-mt') === id));
    }

    function subUrl(uuid, qs = '') {
      const sp = (SETTINGS.sub_path || '/sub').replace(/\\/+$/, '');
      return ORIGIN + (sp.startsWith('/') ? sp : '/' + sp) + '/' + uuid + qs;
    }

    async function loadSession() {
      const [sRes, uRes] = await Promise.all([fetch('/api/session'), fetch('/api/users')]);
      if (sRes.status === 401) { location.reload(); return; }
      const s = await sRes.json(); const u = await uRes.json();
      USERS = u.users || []; SETTINGS = s.settings || {};
      document.documentElement.setAttribute('data-theme', SETTINGS.theme || 'emerald');
      document.getElementById('kpiUsers').textContent = (s.stats?.active_users || 0) + ' / ' + (s.stats?.total_users || 0);
      document.getElementById('kpiTraffic').textContent = ((s.stats?.total_used_bytes || 0) / 1073741824).toFixed(2) + ' GB';
      document.getElementById('kpiPool').textContent = String(s.stats?.proxy_pool_count || 0);
      document.getElementById('kpiColo').textContent = s.colo || 'EDGE';
      document.getElementById('kvStorage').textContent = (s.storage || 'D1').toUpperCase();
      document.getElementById('tgSecret').value = SETTINGS.tg_proxy_secret || '';
      document.getElementById('setCamo').value = SETTINGS.camouflage_mode || 'status';
      document.getElementById('setEch').value = SETTINGS.ech_domain || 'cloudflare-ech.com';
      document.getElementById('setCleanIps').value = SETTINGS.default_clean_ips || '';
      updateTgHref();

      document.getElementById('locUser').innerHTML = USERS.length
        ? USERS.map(x => '<option value="' + x.uuid + '">' + x.username + '</option>').join('')
        : '<option value="">--</option>';
      renderUsers();
      checkUpdate();
    }

    async function checkUpdate() {
      try {
        const r = await fetch('/api/check-update'); const d = await r.json();
        document.getElementById('updStatus').textContent = 'Current: v' + d.current + ' · Latest: v' + d.latest;
        if (d.has_update) {
          document.getElementById('dockUpdate').classList.add('has-update');
          document.getElementById('updBannerTitle').textContent = 'نسخه جدید v' + d.latest + ' آماده است';
          document.getElementById('updBannerSub').textContent = d.notes || '';
          document.getElementById('updateBanner').classList.add('show');
        }
      } catch {}
    }

    async function runSelfUpdate() {
      const btn = document.getElementById('btnSelfUpdate'); btn.disabled = true;
      const res = await fetch('/api/update-panel', {
        method: 'POST', headers: {'Content-Type':'application/json'},
        body: JSON.stringify({ cf_api_token: document.getElementById('updToken').value.trim() })
      });
      const d = await res.json(); btn.disabled = false;
      toast(d.ok ? 'آپدیت انجام شد' : (d.error || 'خطا'));
      if (d.ok) setTimeout(() => location.reload(), 2000);
    }

    function renderUsers() {
      const box = document.getElementById('usersList');
      if (!USERS.length) {
        box.innerHTML = '<div style="text-align:center;color:var(--text-muted);padding:18px;font-size:12.5px">روی یکی از دکمه‌های دایره‌ای بالا بزنید تا کاربر خودکار ساخته شود</div>';
        return;
      }
      box.innerHTML = USERS.map(u => {
        const mb = ((u.used_bytes || 0) / 1048576).toFixed(2);
        const gb = ((u.used_bytes || 0) / 1073741824).toFixed(2);
        const lim = u.limit_gb > 0 ? u.limit_gb + ' GB' : 'نامحدود';
        const pct = u.limit_gb > 0 ? Math.min(100, Math.round(((u.used_bytes || 0) / (u.limit_gb * 1073741824)) * 100)) : 8;
        const exp = u.expiry_ts > 0 ? Math.max(0, Math.ceil((u.expiry_ts - Date.now()) / 86400000)) + ' روز' : 'بدون انقضا';
        return '<div class="user-card">' +
          '<div class="user-top"><div><div class="user-name mono">' + u.username + '</div><div class="user-subpath mono">/sub/' + u.username + '</div></div>' +
          '<span class="pill ' + (u.is_active ? 'pill-ok' : 'pill-danger') + '">' + (u.is_active ? 'فعال' : 'متوقف') + '</span></div>' +
          '<div style="display:flex;justify-content:space-between;font-size:12px"><span class="mono" style="color:var(--accent)">' + mb + ' MB (' + gb + ' GB)</span><span style="color:var(--text-muted)">' + lim + '</span></div>' +
          '<div class="progress"><i style="width:' + pct + '%"></i></div>' +
          '<div style="display:flex;justify-content:space-between;font-size:11.5px;color:var(--text-muted);margin-bottom:8px"><span>' + exp + '</span><span>' + u.proxy_country + '</span></div>' +
          '<div style="display:flex;gap:6px;flex-wrap:wrap">' +
            '<span class="pill mono">' + u.protocol.toUpperCase() + '</span>' +
            '<span class="pill">' + u.proxy_country + '</span>' +
            (u.fragment_enabled ? '<span class="pill">Fragment</span>' : '') +
            (u.ech_enabled ? '<span class="pill">ECH</span>' : '') +
          '</div>' +
          '<div class="user-actions-2">' +
            '<button class="btn btn-primary" onclick="copyText(subUrl(\\'' + u.uuid + '\\'))">${SVG.copy} ساب</button>' +
            '<a class="btn" target="_blank" href="' + ORIGIN + '/status/' + u.uuid + '">${SVG.ext} وضعیت</a>' +
          '</div>' +
          '<button class="btn" style="width:100%;margin-top:7px" onclick="openEditUser(' + u.id + ')">${SVG.sliders} ویرایش</button>' +
          '<button class="user-tools-toggle" onclick="toggleTools(' + u.id + ', this)"><span>لینک‌ها و ابزارها</span><span>+</span></button>' +
          '<div id="ut-' + u.id + '" class="user-tools-drawer">' +
            '<button class="btn btn-sm" onclick="copyText(subUrl(\\'' + u.uuid + '\\', \\'?format=clash\\'))">${SVG.layers} Clash</button>' +
            '<button class="btn btn-sm" onclick="copyText(subUrl(\\'' + u.uuid + '\\', \\'?format=singbox\\'))">${SVG.bolt} Singbox</button>' +
            '<button class="btn btn-sm" onclick="openQr(\\'' + u.uuid + '\\', \\'' + u.username + '\\')">${SVG.globe} QR</button>' +
            '<button class="btn btn-sm" onclick="renewUser(' + u.id + ')">+30d</button>' +
            '<button class="btn btn-sm" onclick="resetTraffic(' + u.id + ')">${SVG.refresh} ریست</button>' +
            '<button class="btn btn-sm" onclick="toggleUser(' + u.id + ')">' + (u.is_active ? 'توقف' : 'فعال') + '</button>' +
            '<button class="btn btn-sm" onclick="downloadUserBackup(' + u.id + ')">${SVG.download} بکاپ</button>' +
            '<button class="btn btn-sm btn-danger" onclick="removeUser(' + u.id + ')">${SVG.trash} حذف</button>' +
          '</div>' +
        '</div>';
      }).join('');
    }

    function toggleTools(id, btn) {
      const el = document.getElementById('ut-' + id);
      const open = el.classList.toggle('open');
      btn.lastElementChild.textContent = open ? '−' : '+';
    }

    function openQr(uuid, name) {
      const u = subUrl(uuid);
      document.getElementById('qrTitle').textContent = name;
      document.getElementById('qrUrl').value = u;
      document.getElementById('qrImg').src = 'https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=' + encodeURIComponent(u);
      openModal('qrModal');
    }

    async function quickCreate(preset) {
      const res = await fetch('/api/users/quick', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ preset }) });
      const d = await res.json();
      if (!res.ok) return toast(d.error || 'Error');
      toast('ساخته شد: ' + d.user.username);
      await loadSession();
    }

    function openCreateUserModal() {
      document.getElementById('uModalTitle').textContent = 'ایجاد کاربر جدید';
      document.getElementById('uId').value = '';
      document.getElementById('uName').value = 'mili-' + Math.random().toString(36).slice(2, 7);
      document.getElementById('uUuid').value = '';
      document.getElementById('uLimit').value = '0';
      document.getElementById('uDays').value = '0';
      document.getElementById('uNote').value = '';
      document.getElementById('uCountry').value = 'AUTO';
      document.getElementById('uCustomProxy').value = '';
      document.getElementById('uCleanIps').value = '';
      switchMTab('info');
      openModal('userModal');
    }

    function openEditUser(id) {
      const u = USERS.find(x => x.id === id); if (!u) return;
      document.getElementById('uModalTitle').textContent = 'ویرایش «' + u.username + '»';
      document.getElementById('uId').value = String(u.id);
      document.getElementById('uName').value = u.username;
      document.getElementById('uUuid').value = u.uuid;
      document.getElementById('uLimit').value = String(u.limit_gb);
      document.getElementById('uDays').value = u.expiry_ts > 0 ? String(Math.max(0, Math.ceil((u.expiry_ts - Date.now()) / 86400000))) : '0';
      document.getElementById('uNote').value = u.note || '';
      document.getElementById('uCountry').value = u.proxy_country || 'AUTO';
      document.getElementById('uCustomProxy').value = u.custom_proxy_ip || '';
      document.getElementById('uCleanIps').value = u.clean_ips || '';
      document.getElementById('pVless').classList.toggle('on', u.protocol !== 'trojan');
      document.getElementById('pTrojan').classList.toggle('on', u.protocol !== 'vless');
      document.getElementById('uFrag').classList.toggle('on', Boolean(u.fragment_enabled));
      document.getElementById('uEch').classList.toggle('on', Boolean(u.ech_enabled));
      switchMTab('info');
      openModal('userModal');
    }

    function applyUserPreset(val) {
      if (val === 'iran') { document.getElementById('uFrag').classList.add('on'); document.getElementById('uEch').classList.add('on'); }
      if (val === 'vip') { document.getElementById('uLimit').value = '0'; document.getElementById('uDays').value = '0'; }
      if (val === 'test') { document.getElementById('uLimit').value = '1'; document.getElementById('uDays').value = '1'; }
    }

    async function submitUser() {
      const id = document.getElementById('uId').value;
      const vless = document.getElementById('pVless').classList.contains('on');
      const trojan = document.getElementById('pTrojan').classList.contains('on');
      const protocol = vless && trojan ? 'both' : (trojan ? 'trojan' : 'vless');
      const ports = [...document.querySelectorAll('#tlsPorts .port-pill.on, #httpPorts .port-pill.on')].map(b => b.textContent).join(',') || '443';
      const payload = {
        username: document.getElementById('uName').value.trim(),
        uuid: document.getElementById('uUuid').value.trim() || undefined,
        protocol,
        limit_gb: Number(document.getElementById('uLimit').value || 0),
        expiry_days: Number(document.getElementById('uDays').value || 0),
        note: document.getElementById('uNote').value.trim(),
        proxy_country: document.getElementById('uCountry').value,
        custom_proxy_ip: document.getElementById('uCustomProxy').value.trim(),
        clean_ips: document.getElementById('uCleanIps').value.trim(),
        ports,
        fragment_enabled: document.getElementById('uFrag').classList.contains('on'),
        ech_enabled: document.getElementById('uEch').classList.contains('on')
      };
      const res = await fetch(id ? '/api/users/' + id : '/api/users', {
        method: id ? 'PUT' : 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(payload)
      });
      const d = await res.json();
      if (!res.ok) return toast(d.error || 'خطا');
      closeModal('userModal'); toast('ذخیره شد'); await loadSession();
    }

    async function renewUser(id) { await fetch('/api/users/' + id + '/renew', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ days: 30 }) }); toast('+30d'); await loadSession(); }
    async function resetTraffic(id) { await fetch('/api/users/' + id + '/reset-traffic', { method: 'POST' }); toast('ریست شد'); await loadSession(); }
    async function toggleUser(id) { await fetch('/api/users/' + id + '/toggle', { method: 'POST' }); await loadSession(); }
    async function removeUser(id) { if (!confirm('حذف شود؟')) return; await fetch('/api/users/' + id, { method: 'DELETE' }); toast('حذف شد'); await loadSession(); }
    function downloadUserBackup(id) {
      const u = USERS.find(x => x.id === id); if (!u) return;
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([JSON.stringify(u, null, 2)], { type: 'application/json' }));
      a.download = u.username + '.json'; a.click();
    }

    // Scanner
    async function triggerScan(kind) {
      document.querySelectorAll('.scan-card').forEach(c => c.classList.remove('active'));
      document.querySelectorAll('.scan-card .switch').forEach(s => s.classList.remove('on'));
      const card = document.getElementById('sc-' + kind);
      if (card) { card.classList.add('active'); card.querySelector('.switch')?.classList.add('on'); }
      const box = document.getElementById('scanResults');
      box.innerHTML = '<div style="text-align:center;color:var(--text-muted)">Scanning...</div>';
      const cc = document.getElementById('scCountry').value;
      const res = await fetch('/api/scanner/fetch?kind=' + kind + '&country=' + cc + '&limit=30');
      const d = await res.json(); SCANNED = d.items || [];
      box.innerHTML = SCANNED.length
        ? SCANNED.map(it => '<div class="kv-row"><span class="mono">' + it.address + '</span><button class="btn btn-sm" onclick="copyText(\\'' + it.address + '\\')">${SVG.copy}</button></div>').join('')
        : '<div style="text-align:center;color:var(--text-muted)">No items</div>';
      toast(SCANNED.length + ' items');
    }

    async function applyScanned(target) {
      if (!SCANNED.length) return toast('ابتدا اسکن کنید');
      const res = await fetch('/api/scanner/apply', {
        method: 'POST', headers: {'Content-Type':'application/json'},
        body: JSON.stringify({ target, country: document.getElementById('scCountry').value, addresses: SCANNED.map(x => x.address) })
      });
      if (res.ok) { toast('اعمال شد'); await loadSession(); }
    }
    function copyScanned() { if (SCANNED.length) copyText(SCANNED.map(x => x.address).join('\\n')); }

    function renderLocations() {
      const uuid = document.getElementById('locUser')?.value;
      const g = document.getElementById('locGrid');
      if (!uuid) { g.innerHTML = ''; return; }
      const list = ['AUTO', 'DE', 'NL', 'US', 'FI', 'GB', 'SG', 'JP', 'FR', 'SE', 'CH', 'TR'];
      g.innerHTML = list.map(cc => {
        const link = subUrl(uuid, cc === 'AUTO' ? '' : '?country=' + cc);
        return '<div class="scan-card" onclick="copyText(\\'' + link + '\\', \\'' + cc + ' Copied\\')"><span>' + cc + '</span>${SVG.copy}</div>';
      }).join('');
    }

    // Telegram WebProxy
    function genTgSecret() {
      const b = new Uint8Array(16); crypto.getRandomValues(b);
      document.getElementById('tgSecret').value = 'ee' + Array.from(b).map(x => x.toString(16).padStart(2, '0')).join('') + '636c6f7564666c6172652e636f6d';
      updateTgHref();
    }
    function updateTgHref() {
      const sec = document.getElementById('tgSecret').value.trim();
      document.getElementById('tgLink').href = 'https://t.me/webproxy?server=' + encodeURIComponent('${esc(host)}') + '&secret=' + encodeURIComponent(sec);
    }
    async function saveTgProxy() {
      const secret = document.getElementById('tgSecret').value.trim();
      const res = await fetch('/api/telegram-proxy', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ enabled: true, secret }) });
      const d = await res.json();
      if (d.tg_proxy_secret) document.getElementById('tgSecret').value = d.tg_proxy_secret;
      updateTgHref(); toast('Saved');
    }

    async function saveSettings() {
      const res = await fetch('/api/settings', {
        method: 'POST', headers: {'Content-Type':'application/json'},
        body: JSON.stringify({
          camouflage_mode: document.getElementById('setCamo').value,
          ech_domain: document.getElementById('setEch').value,
          default_clean_ips: document.getElementById('setCleanIps').value
        })
      });
      if (res.ok) { closeModal('secModal'); toast('Saved'); }
    }
    async function changePassword() {
      const next = document.getElementById('newPass').value.trim();
      const res = await fetch('/api/change-password', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ next }) });
      if (res.ok) { closeModal('passModal'); toast('رمز تغییر کرد'); } else toast('خطا');
    }
    async function downloadBackup() {
      const res = await fetch('/api/backup');
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([await res.text()], { type: 'application/json' }));
      a.download = 'mili-backup.json'; a.click();
    }
    async function restoreBackup(inp) {
      const f = inp.files?.[0]; if (!f) return;
      const res = await fetch('/api/restore', { method: 'POST', headers: {'Content-Type':'application/json'}, body: await f.text() });
      if (res.ok) { closeModal('backupModal'); toast('بازیابی شد'); await loadSession(); }
    }
    let deferredPrompt = null;
    addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); deferredPrompt = e; });
    function installPwa() { if (deferredPrompt) deferredPrompt.prompt(); else toast('Add to Home Screen'); }
    async function logout() { await fetch('/api/logout', { method: 'POST' }); location.reload(); }

    loadSession();
  </script>
</body>
</html>`;
}

export function renderManifestJson(): string {
  return JSON.stringify({
    name: 'MiLiOS Panel',
    short_name: 'MiLiOS',
    start_url: '/',
    display: 'standalone',
    background_color: '#040b0a',
    theme_color: '#2dd4bf',
    icons: [{ src: MILI_LOGO_DATA_URI, sizes: '128x128', type: 'image/jpeg' }]
  });
}

export function renderServiceWorkerJs(): string {
  return `self.addEventListener('install', () => self.skipWaiting()); self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));`;
}
