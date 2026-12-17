export const MILI_OS_CSS = `
:root{
  --bg:#050b0a;--bg2:#081210;--surface:rgba(10,22,20,.84);--surface-solid:#0b1715;
  --surface2:rgba(16,33,30,.78);--border:rgba(45,212,191,.17);--border-hi:rgba(45,212,191,.42);
  --text:#eaf6f2;--muted:#7da097;--accent:#2dd4bf;--accent2:#818cf8;
  --grad:linear-gradient(135deg,#2dd4bf 0%,#60a5fa 55%,#818cf8 100%);
  --glow:0 0 22px rgba(45,212,191,.28);--shadow:0 16px 42px rgba(0,0,0,.45);
  --ok:#10b981;--warn:#f59e0b;--danger:#f43f5e;--info:#38bdf8;
  --r-win:24px;--r-card:18px;--r-pill:999px;
  --mono:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;
  --ease:cubic-bezier(.22,1,.36,1)
}
[data-palette="sunset"]{
  --bg:#0d0806;--bg2:#160d0a;--surface:rgba(28,17,13,.86);--surface-solid:#1b110d;
  --surface2:rgba(40,24,18,.8);--border:rgba(244,151,108,.2);--border-hi:rgba(244,151,108,.48);
  --accent:#f4976c;--accent2:#fb7185;--grad:linear-gradient(135deg,#f4976c 0%,#fb7185 100%);
  --glow:0 0 22px rgba(244,151,108,.3)
}
[data-palette="violet"]{
  --bg:#08060f;--bg2:#100c1d;--surface:rgba(20,15,34,.86);--surface-solid:#140f22;
  --surface2:rgba(30,22,50,.8);--border:rgba(167,139,250,.2);--border-hi:rgba(167,139,250,.48);
  --accent:#a78bfa;--accent2:#38bdf8;--grad:linear-gradient(135deg,#a78bfa 0%,#38bdf8 100%);
  --glow:0 0 22px rgba(167,139,250,.3)
}
[data-palette="ocean"]{
  --bg:#050a12;--bg2:#091322;--surface:rgba(11,23,40,.86);--surface-solid:#0b1728;
  --surface2:rgba(17,34,58,.8);--border:rgba(56,189,248,.2);--border-hi:rgba(56,189,248,.48);
  --accent:#38bdf8;--accent2:#34d399;--grad:linear-gradient(135deg,#38bdf8 0%,#34d399 100%);
  --glow:0 0 22px rgba(56,189,248,.3)
}
[data-mode="light"]{
  --bg:#edf4f2;--bg2:#e3efec;--surface:rgba(255,255,255,.88);--surface-solid:#ffffff;
  --surface2:rgba(241,248,246,.92);--border:rgba(15,118,110,.16);--border-hi:rgba(15,118,110,.38);
  --text:#091c19;--muted:#527169;--shadow:0 12px 32px rgba(9,28,25,.1)
}
*{box-sizing:border-box;margin:0;padding:0;-webkit-tap-highlight-color:transparent}
html,body{height:100%;overflow-x:hidden}
body{
  font-family:'Vazirmatn',system-ui,-apple-system,sans-serif;
  font-feature-settings:"ss01";font-size:13px;line-height:1.6;
  background:radial-gradient(ellipse 80% 50% at 50% -10%,color-mix(in srgb,var(--accent) 16%,transparent),transparent 70%),var(--bg);
  color:var(--text);min-height:100vh;padding:10px 10px 92px;
  transition:background .35s var(--ease),color .25s ease
}
#bgCanvas{position:fixed;inset:0;width:100%;height:100%;z-index:0;pointer-events:none;opacity:.62;transition:opacity .4s ease}
.os-shell{position:relative;z-index:2;width:100%;max-width:480px;margin:0 auto;display:grid;gap:12px}

/* Tactile Ripple */
.tap{position:relative;overflow:hidden;transition:transform .16s var(--ease),box-shadow .22s ease,border-color .22s ease,background .22s ease}
.tap:active{transform:scale(.95)}
.ripple-wave{
  position:absolute;border-radius:50%;transform:scale(0);pointer-events:none;
  background:radial-gradient(circle,color-mix(in srgb,var(--accent) 42%,white) 0%,transparent 70%);
  animation:rippleOut .52s var(--ease) forwards
}
@keyframes rippleOut{to{transform:scale(3.4);opacity:0}}
@keyframes winIn{from{opacity:0;transform:translateY(10px) scale(.985)}to{opacity:1;transform:none}}
@keyframes pulseDot{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(1.35);opacity:.65}}
@keyframes spin{to{transform:rotate(360deg)}}

/* Top OS Taskbar */
.taskbar{
  background:var(--surface);backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);
  border:1px solid var(--border);border-radius:var(--r-win);padding:10px 12px;
  box-shadow:var(--shadow);display:grid;gap:10px
}
.tb-top{display:flex;align-items:center;justify-content:space-between;gap:10px}
.brand-box{display:flex;align-items:center;gap:10px}
.brand-logo{
  width:38px;height:38px;border-radius:13px;overflow:hidden;
  border:1.5px solid var(--border-hi);box-shadow:var(--glow);flex-shrink:0
}
.brand-logo img{width:100%;height:100%;object-fit:cover;display:block}
.brand-meta b{display:block;font-size:14px;font-weight:800;letter-spacing:.2px;line-height:1.2}
.brand-meta span{font-size:10px;color:var(--muted);font-family:var(--mono)}
.tb-right{display:flex;align-items:center;gap:8px}
.free-tag{
  font-size:10px;font-weight:800;padding:3px 9px;border-radius:var(--r-pill);
  background:rgba(16,185,129,.14);color:#34d399;border:1px solid rgba(16,185,129,.32)
}

/* 7 Circular Glowing Taskbar SVG Icons */
.tb-icons{display:flex;align-items:center;justify-content:space-between;gap:6px;padding-top:2px}
.ico-btn{
  width:40px;height:40px;border-radius:50%;border:1px solid var(--border);
  background:var(--surface2);color:var(--text);display:grid;place-items:center;
  cursor:pointer;position:relative;flex-shrink:0
}
.ico-btn svg{width:18px;height:18px;stroke:currentColor;fill:none;stroke-width:1.85;stroke-linecap:round;stroke-linejoin:round}
.ico-btn:hover{border-color:var(--border-hi);box-shadow:var(--glow)}
.ico-btn.c-teal{color:#2dd4bf;border-color:rgba(45,212,191,.35);background:rgba(45,212,191,.09)}
.ico-btn.c-sky{color:#38bdf8;border-color:rgba(56,189,248,.35);background:rgba(56,189,248,.09)}
.ico-btn.c-emerald{color:#34d399;border-color:rgba(52,211,153,.35);background:rgba(52,211,153,.09)}
.ico-btn.c-indigo{color:#818cf8;border-color:rgba(129,140,248,.35);background:rgba(129,140,248,.09)}
.ico-btn.c-amber{color:#fbbf24;border-color:rgba(251,191,36,.35);background:rgba(251,191,36,.09)}
.ico-btn.c-rose{color:#fb7185;border-color:rgba(251,113,133,.35);background:rgba(251,113,133,.09)}
.upd-dot{
  position:absolute;top:6px;right:7px;width:8px;height:8px;border-radius:50%;
  background:#fbbf24;box-shadow:0 0 8px #fbbf24;animation:pulseDot 1.6s infinite;display:none
}
.upd-dot.show{display:block}

/* Update Banner */
.upd-banner{
  display:none;background:var(--surface);backdrop-filter:blur(18px);
  border:1px solid var(--border-hi);border-radius:var(--r-card);padding:12px 14px;
  align-items:center;justify-content:space-between;gap:10px;animation:winIn .3s var(--ease)
}
.upd-banner.show{display:flex}

/* 4-Tab Floating Pill Bar (Bottom Fixed on Mobile, Top Inline on Desktop) */
.tabbar-wrap{
  position:fixed;bottom:10px;left:10px;right:10px;z-index:40;max-width:480px;margin:0 auto
}
.tabbar{
  background:color-mix(in srgb,var(--surface-solid) 92%,transparent);
  backdrop-filter:blur(22px);-webkit-backdrop-filter:blur(22px);
  border:1px solid var(--border);border-radius:var(--r-pill);padding:5px;
  display:grid;grid-template-columns:repeat(4,1fr);gap:4px;box-shadow:0 12px 34px rgba(0,0,0,.55)
}
.tab-btn{
  border:none;background:transparent;color:var(--muted);border-radius:var(--r-pill);
  padding:8px 4px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;
  font-family:inherit;font-size:11px;font-weight:700;cursor:pointer
}
.tab-btn svg{width:18px;height:18px;stroke:currentColor;fill:none;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
.tab-btn.active{background:var(--grad);color:#041210;box-shadow:var(--glow)}

/* Window Frame */
.win{
  display:none;background:var(--surface);backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);
  border:1px solid var(--border);border-radius:var(--r-win);overflow:hidden;box-shadow:var(--shadow)
}
.win.active{display:block;animation:winIn .32s var(--ease)}
.win-head{
  display:flex;align-items:center;justify-content:space-between;gap:10px;
  padding:13px 15px;border-bottom:1px solid var(--border);
  background:linear-gradient(90deg,color-mix(in srgb,var(--accent) 6%,transparent),transparent)
}
.win-title{display:flex;align-items:center;gap:9px;font-size:14px;font-weight:800}
.win-title svg{width:18px;height:18px;stroke:var(--accent);fill:none;stroke-width:2}
.dots{display:flex;gap:6px;align-items:center}
.dots i{width:9px;height:9px;border-radius:50%;display:block}
.dots i:nth-child(1){background:#2dd4bf}.dots i:nth-child(2){background:#fbbf24}.dots i:nth-child(3){background:#fb7185}
.win-acts{display:flex;align-items:center;gap:7px}
.win-body{padding:14px;display:grid;gap:13px}

/* Buttons */
.btn{
  display:inline-flex;align-items:center;justify-content:center;gap:6px;
  padding:9px 14px;border-radius:var(--r-pill);border:1px solid var(--border);
  background:var(--surface2);color:var(--text);font-family:inherit;font-size:12px;font-weight:700;
  cursor:pointer;white-space:nowrap
}
.btn svg{width:15px;height:15px;stroke:currentColor;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.btn:hover{border-color:var(--border-hi)}
.btn-prim{background:var(--grad);color:#041210;border-color:transparent;box-shadow:var(--glow)}
.btn-danger{color:#fb7185;border-color:rgba(251,113,133,.32);background:rgba(251,113,133,.08)}
.btn-sm{padding:7px 12px;font-size:11.5px}
.btn-block{width:100%;padding:11px 14px;border-radius:14px}

/* Dashboard 01-04 KPI Grid */
.kpi-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.kpi-card{
  position:relative;overflow:hidden;padding:14px;border-radius:var(--r-card);
  background:var(--surface2);border:1px solid var(--border);display:grid;gap:8px;min-height:112px
}
.kpi-top{display:flex;align-items:center;justify-content:space-between;color:var(--muted);font-size:12px;font-weight:600}
.kpi-top svg{width:18px;height:18px;stroke:var(--accent);fill:none;stroke-width:1.9}
.kpi-val{font-size:24px;font-weight:800;letter-spacing:-.3px;line-height:1.15;direction:ltr;text-align:right}
.kpi-sub{font-size:11px;color:var(--muted)}
.kpi-num{
  position:absolute;left:12px;bottom:6px;font-size:34px;font-weight:900;
  color:color-mix(in srgb,var(--accent) 12%,transparent);font-family:var(--mono);pointer-events:none;line-height:1
}

/* Core Status Box */
.kv-box{background:var(--surface2);border:1px solid var(--border);border-radius:var(--r-card);padding:13px 15px;display:grid;gap:9px}
.kv-head{display:flex;align-items:center;gap:7px;font-size:13px;font-weight:800;padding-bottom:6px;border-bottom:1px solid var(--border)}
.kv-head svg{width:16px;height:16px;stroke:var(--accent);fill:none;stroke-width:2}
.kv-row{display:flex;align-items:center;justify-content:space-between;gap:10px;font-size:12px}
.kv-row span:first-child{color:var(--muted)}
.kv-row code{font-family:var(--mono);font-size:11.5px;color:var(--text);direction:ltr}

/* 6 Glowing Preset Orbs + Telegram Orb */
.orbs-wrap{display:grid;gap:10px;justify-items:center;padding:4px 0 6px}
.orbs-row{display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap}
.orb{
  width:46px;height:46px;border-radius:50%;border:1.5px solid currentColor;
  display:grid;place-items:center;cursor:pointer;background:rgba(255,255,255,.03);
  position:relative
}
.orb svg{width:20px;height:20px;stroke:currentColor;fill:none;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
.orb-lime{color:#a3e635;box-shadow:0 0 18px rgba(163,230,53,.35)}
.orb-sky{color:#38bdf8;box-shadow:0 0 18px rgba(56,189,248,.35)}
.orb-violet{color:#a78bfa;box-shadow:0 0 18px rgba(167,139,250,.35)}
.orb-amber{color:#fbbf24;box-shadow:0 0 18px rgba(251,191,36,.35)}
.orb-rose{color:#fb7185;box-shadow:0 0 18px rgba(251,113,133,.35)}
.orb-cyan{color:#22d3ee;box-shadow:0 0 18px rgba(34,211,238,.35)}
.orb:hover{transform:translateY(-2px) scale(1.06)}

/* User Cards */
.users-grid{display:grid;gap:11px}
.u-card{
  background:var(--surface2);border:1px solid var(--border);border-radius:var(--r-card);
  padding:14px;display:grid;gap:10px;transition:border-color .2s ease
}
.u-card:hover{border-color:var(--border-hi)}
.u-head{display:flex;align-items:flex-start;justify-content:space-between;gap:8px}
.u-name{font-size:15px;font-weight:800;direction:ltr;text-align:right;line-height:1.25}
.u-path{font-size:11px;color:var(--muted);font-family:var(--mono);direction:ltr;text-align:right}
.u-status{
  font-size:11px;font-weight:700;padding:3px 11px;border-radius:var(--r-pill);
  border:1px solid rgba(16,185,129,.35);background:rgba(16,185,129,.12);color:#34d399;white-space:nowrap
}
.u-status.off{border-color:rgba(244,63,94,.35);background:rgba(244,63,94,.12);color:#fb7185}
.u-usage{display:flex;align-items:center;justify-content:space-between;font-size:11.5px;color:var(--muted)}
.u-usage b{color:var(--accent);font-family:var(--mono);font-size:12px}
.bar{height:5px;border-radius:99px;background:rgba(255,255,255,.07);overflow:hidden}
.bar i{display:block;height:100%;border-radius:99px;background:var(--grad);transition:width .4s var(--ease)}
.u-tags{display:flex;flex-wrap:wrap;gap:6px}
.tag{
  display:inline-flex;align-items:center;gap:4px;font-size:10.5px;font-weight:700;
  padding:3px 9px;border-radius:var(--r-pill);background:rgba(45,212,191,.09);
  border:1px solid var(--border);color:var(--text)
}
.tag svg{width:12px;height:12px;stroke:var(--accent);fill:none;stroke-width:2}
.u-acts2{display:grid;grid-template-columns:1fr 1fr;gap:8px}

/* Smooth Animated Drawer for Links & Tools */
.drawer-toggle{
  width:100%;display:flex;align-items:center;justify-content:space-between;
  padding:9px 13px;border-radius:13px;border:1px solid var(--border);
  background:rgba(255,255,255,.02);color:var(--muted);font-family:inherit;font-size:12px;font-weight:700;cursor:pointer
}
.drawer-body{display:grid;grid-template-rows:0fr;transition:grid-template-rows .28s var(--ease)}
.drawer-body.open{grid-template-rows:1fr}
.drawer-inner{overflow:hidden}
.drawer-grid{display:grid;grid-template-columns:1fr 1fr;gap:7px;padding-top:9px}

/* Live Scanner 6-Card Grid */
.scan-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:9px}
.scan-card{
  padding:14px 8px;border-radius:var(--r-card);background:var(--surface2);
  border:1px solid var(--border);display:grid;justify-items:center;gap:9px;cursor:pointer
}
.scan-card.on{border-color:var(--border-hi);box-shadow:var(--glow);background:color-mix(in srgb,var(--accent) 10%,var(--surface2))}
.scan-card svg{width:22px;height:22px;fill:none;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
.scan-card span{font-size:12px;font-weight:700;font-family:var(--mono)}
.sw{
  width:40px;height:22px;border-radius:99px;background:rgba(255,255,255,.12);
  border:1px solid var(--border);position:relative;transition:background .25s ease
}
.sw::after{
  content:'';position:absolute;top:2px;left:2px;width:16px;height:16px;border-radius:50%;
  background:#94a3b8;transition:transform .25s var(--ease),background .25s ease
}
.on .sw,input:checked+.sw{background:color-mix(in srgb,var(--accent) 30%,transparent);border-color:var(--accent)}
.on .sw::after,input:checked+.sw::after{transform:translateX(18px);background:var(--accent);box-shadow:0 0 10px var(--accent)}

/* Inputs & Selects */
.fld{display:grid;gap:5px}
.fld label{font-size:11.5px;color:var(--muted);font-weight:600}
input[type="text"],input[type="password"],input[type="number"],select,textarea{
  width:100%;padding:10px 12px;border-radius:13px;border:1px solid var(--border);
  background:rgba(0,0,0,.22);color:var(--text);font-family:inherit;font-size:12.5px;outline:none;
  transition:border-color .2s ease,box-shadow .2s ease
}
[data-mode="light"] input,[data-mode="light"] select,[data-mode="light"] textarea{background:#f5faf8}
input:focus,select:focus,textarea:focus{border-color:var(--accent);box-shadow:0 0 0 3px color-mix(in srgb,var(--accent) 18%,transparent)}
textarea{font-family:var(--mono);direction:ltr;min-height:84px;resize:vertical}
.sw-row{
  display:flex;align-items:center;justify-content:space-between;gap:10px;
  padding:11px 13px;border-radius:14px;border:1px solid var(--border);background:rgba(255,255,255,.02);cursor:pointer
}
.sw-row input{display:none}
.sw-row b{display:block;font-size:12.5px}
.sw-row small{display:block;font-size:10.5px;color:var(--muted)}

/* Port Pills */
.ports-grid{display:flex;flex-wrap:wrap;gap:6px}
.port-pill{
  padding:6px 11px;border-radius:11px;border:1px solid var(--border);
  background:rgba(255,255,255,.02);color:var(--muted);font-family:var(--mono);font-size:11.5px;cursor:pointer
}
.port-pill.on{border-color:var(--accent);color:var(--accent);background:color-mix(in srgb,var(--accent) 14%,transparent)}

/* Modals & Control Center Sheet */
.backdrop{
  position:fixed;inset:0;z-index:80;background:rgba(2,7,6,.72);backdrop-filter:blur(10px);
  display:none;align-items:flex-end;justify-content:center;padding:10px
}
.backdrop.open{display:flex;animation:fadeIn .2s ease}
@keyframes fadeIn{from{opacity:0}to{opacity:1}}
.sheet{
  width:100%;max-width:520px;max-height:88vh;overflow-y:auto;
  background:var(--surface-solid);border:1px solid var(--border-hi);border-radius:24px;
  box-shadow:0 24px 60px rgba(0,0,0,.65);display:grid;animation:sheetUp .28s var(--ease)
}
@keyframes sheetUp{from{transform:translateY(28px) scale(.97);opacity:0}to{transform:none;opacity:1}}
.sheet-head{
  position:sticky;top:0;z-index:5;background:var(--surface-solid);
  display:flex;align-items:center;justify-content:space-between;padding:14px 16px;border-bottom:1px solid var(--border)
}
.sheet-body{padding:14px 16px;display:grid;gap:12px}
.sheet-foot{
  position:sticky;bottom:0;z-index:5;background:var(--surface-solid);
  display:grid;grid-template-columns:1fr 1.4fr;gap:8px;padding:12px 16px;border-top:1px solid var(--border)
}

/* 6-Tab Modal Pills */
.mtabs{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
.mtab{
  padding:8px 6px;border-radius:var(--r-pill);border:1px solid var(--border);
  background:var(--surface2);color:var(--muted);font-family:inherit;font-size:11px;font-weight:700;cursor:pointer
}
.mtab.active{border-color:var(--accent);color:var(--accent);background:color-mix(in srgb,var(--accent) 13%,transparent)}
.mpane{display:none;gap:10px}
.mpane.active{display:grid;animation:winIn .22s var(--ease)}

/* Control Center 9-Icon Drawer */
.cc-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;padding:16px}
.cc-item{
  padding:16px 8px;border-radius:18px;border:1px solid var(--border);background:var(--surface2);
  display:grid;justify-items:center;gap:7px;cursor:pointer;color:var(--text);font-family:inherit;font-size:11px;font-weight:700
}
.cc-item svg{width:24px;height:24px;fill:none;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
.cc-item:hover{border-color:var(--border-hi);box-shadow:var(--glow)}

/* Multi-Location Region Chips */
.reg-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.reg-btn{
  padding:10px 8px;border-radius:14px;border:1px solid var(--border);background:var(--surface2);
  color:var(--text);font-family:var(--mono);font-size:12px;font-weight:700;cursor:pointer;
  display:flex;align-items:center;justify-content:space-between
}
.reg-btn.active{border-color:var(--accent);background:color-mix(in srgb,var(--accent) 14%,transparent);color:var(--accent)}

/* Toast */
.toast{
  position:fixed;top:14px;left:50%;transform:translateX(-50%) translateY(-80px);z-index:120;
  background:var(--surface-solid);border:1px solid var(--border-hi);color:var(--text);
  padding:10px 18px;border-radius:var(--r-pill);font-size:12.5px;font-weight:700;
  box-shadow:0 12px 32px rgba(0,0,0,.5);transition:transform .3s var(--ease);pointer-events:none
}
.toast.show{transform:translateX(-50%) translateY(0)}

/* Desktop Layout (>= 860px) */
@media(min-width:860px){
  body{padding:18px 24px 36px}
  .os-shell{max-width:1080px;gap:16px}
  .taskbar{display:flex;align-items:center;justify-content:space-between;padding:12px 18px}
  .tb-icons{padding-top:0;gap:8px}
  .tabbar-wrap{position:static;max-width:620px;margin:0 auto}
  .tabbar{box-shadow:var(--shadow)}
  .kpi-grid{grid-template-columns:repeat(4,1fr);gap:14px}
  .users-grid{grid-template-columns:repeat(2,1fr);gap:14px}
  .scan-grid{grid-template-columns:repeat(6,1fr);gap:12px}
  .reg-grid{grid-template-columns:repeat(7,1fr)}
  .backdrop{align-items:center}
  .sheet{max-width:620px}
}
`;
