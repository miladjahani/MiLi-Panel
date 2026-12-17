export const MILI_OS_CSS = `
:root{
  --bg:#050b0a;--bg2:#081210;--surface:rgba(10,22,20,.86);--surface-solid:#0b1715;
  --surface2:rgba(16,33,30,.76);--border:rgba(45,212,191,.16);--border-hi:rgba(45,212,191,.42);
  --text:#e8f5f1;--muted:#7da097;--accent:#2dd4bf;--accent2:#818cf8;
  --grad:linear-gradient(135deg,#2dd4bf 0%,#60a5fa 55%,#818cf8 100%);
  --glow:0 0 18px rgba(45,212,191,.24);--shadow:0 12px 32px rgba(0,0,0,.42);
  --ok:#10b981;--warn:#f59e0b;--danger:#f43f5e;--info:#38bdf8;
  --r-win:18px;--r-card:13px;--r-pill:999px;
  --mono:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;
  --ease:cubic-bezier(.22,1,.36,1)
}
[data-palette="sunset"]{
  --bg:#0d0806;--bg2:#160d0a;--surface:rgba(28,17,13,.88);--surface-solid:#1b110d;
  --surface2:rgba(40,24,18,.78);--border:rgba(244,151,108,.18);--border-hi:rgba(244,151,108,.45);
  --accent:#f4976c;--accent2:#fb7185;--grad:linear-gradient(135deg,#f4976c 0%,#fb7185 100%);
  --glow:0 0 18px rgba(244,151,108,.26)
}
[data-palette="violet"]{
  --bg:#08060f;--bg2:#100c1d;--surface:rgba(20,15,34,.88);--surface-solid:#140f22;
  --surface2:rgba(30,22,50,.78);--border:rgba(167,139,250,.18);--border-hi:rgba(167,139,250,.45);
  --accent:#a78bfa;--accent2:#38bdf8;--grad:linear-gradient(135deg,#a78bfa 0%,#38bdf8 100%);
  --glow:0 0 18px rgba(167,139,250,.26)
}
[data-palette="ocean"]{
  --bg:#050a12;--bg2:#091322;--surface:rgba(11,23,40,.88);--surface-solid:#0b1728;
  --surface2:rgba(17,34,58,.78);--border:rgba(56,189,248,.18);--border-hi:rgba(56,189,248,.45);
  --accent:#38bdf8;--accent2:#34d399;--grad:linear-gradient(135deg,#38bdf8 0%,#34d399 100%);
  --glow:0 0 18px rgba(56,189,248,.26)
}
[data-mode="light"]{
  --bg:#edf4f2;--bg2:#e3efec;--surface:rgba(255,255,255,.9);--surface-solid:#ffffff;
  --surface2:rgba(241,248,246,.92);--border:rgba(15,118,110,.15);--border-hi:rgba(15,118,110,.36);
  --text:#091c19;--muted:#527169;--shadow:0 10px 26px rgba(9,28,25,.09)
}
*{box-sizing:border-box;margin:0;padding:0;-webkit-tap-highlight-color:transparent}
html,body{height:100%;overflow-x:hidden}
body{
  font-family:'Vazirmatn',system-ui,-apple-system,sans-serif;
  font-feature-settings:"ss01";font-size:11.5px;line-height:1.5;
  background:radial-gradient(ellipse 80% 45% at 50% -10%,color-mix(in srgb,var(--accent) 14%,transparent),transparent 70%),var(--bg);
  color:var(--text);min-height:100vh;padding:8px 8px 76px;
  transition:background .3s var(--ease),color .25s ease
}
#bgCanvas{position:fixed;inset:0;width:100%;height:100%;z-index:0;pointer-events:none;opacity:.55;transition:opacity .35s ease}
.os-shell{position:relative;z-index:2;width:100%;max-width:440px;margin:0 auto;display:grid;gap:9px}

/* Tactile Ripple */
.tap{position:relative;overflow:hidden;transition:transform .14s var(--ease),box-shadow .2s ease,border-color .2s ease,background .2s ease}
.tap:active{transform:scale(.95)}
.ripple-wave{
  position:absolute;border-radius:50%;transform:scale(0);pointer-events:none;
  background:radial-gradient(circle,color-mix(in srgb,var(--accent) 42%,white) 0%,transparent 70%);
  animation:rippleOut .48s var(--ease) forwards
}
@keyframes rippleOut{to{transform:scale(3.2);opacity:0}}
@keyframes winIn{from{opacity:0;transform:translateY(8px) scale(.988)}to{opacity:1;transform:none}}
@keyframes pulseDot{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(1.3);opacity:.65}}

/* Compact Top OS Taskbar */
.taskbar{
  background:var(--surface);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);
  border:1px solid var(--border);border-radius:var(--r-win);padding:8px 10px;
  box-shadow:var(--shadow);display:grid;gap:7px
}
.tb-top{display:flex;align-items:center;justify-content:space-between;gap:8px}
.brand-box{display:flex;align-items:center;gap:8px}
.brand-logo{
  width:30px;height:30px;border-radius:10px;overflow:hidden;
  border:1px solid var(--border-hi);box-shadow:var(--glow);flex-shrink:0
}
.brand-logo img{width:100%;height:100%;object-fit:cover;display:block}
.brand-meta b{display:block;font-size:12.5px;font-weight:800;line-height:1.15}
.brand-meta span{font-size:9.5px;color:var(--muted);font-family:var(--mono)}
.tb-right{display:flex;align-items:center;gap:6px}
.free-tag{
  font-size:9px;font-weight:800;padding:2px 7px;border-radius:var(--r-pill);
  background:rgba(16,185,129,.14);color:#34d399;border:1px solid rgba(16,185,129,.3)
}

/* 7 Compact Circular Taskbar Icons */
.tb-icons{display:flex;align-items:center;justify-content:space-between;gap:5px}
.ico-btn{
  width:34px;height:34px;border-radius:50%;border:1px solid var(--border);
  background:var(--surface2);color:var(--text);display:grid;place-items:center;
  cursor:pointer;position:relative;flex-shrink:0;text-decoration:none
}
.ico-btn svg{width:15px;height:15px;stroke:currentColor;fill:none;stroke-width:1.85;stroke-linecap:round;stroke-linejoin:round}
.ico-btn:hover{border-color:var(--border-hi);box-shadow:var(--glow)}
.ico-btn.c-teal{color:#2dd4bf;border-color:rgba(45,212,191,.32);background:rgba(45,212,191,.08)}
.ico-btn.c-sky{color:#38bdf8;border-color:rgba(56,189,248,.32);background:rgba(56,189,248,.08)}
.ico-btn.c-emerald{color:#34d399;border-color:rgba(52,211,153,.32);background:rgba(52,211,153,.08)}
.ico-btn.c-indigo{color:#818cf8;border-color:rgba(129,140,248,.32);background:rgba(129,140,248,.08)}
.ico-btn.c-amber{color:#fbbf24;border-color:rgba(251,191,36,.32);background:rgba(251,191,36,.08)}
.ico-btn.c-rose{color:#fb7185;border-color:rgba(251,113,133,.32);background:rgba(251,113,133,.08)}
.upd-dot{
  position:absolute;top:5px;right:5px;width:7px;height:7px;border-radius:50%;
  background:#fbbf24;box-shadow:0 0 7px #fbbf24;animation:pulseDot 1.6s infinite;display:none
}
.upd-dot.show{display:block}

/* Update Banner */
.upd-banner{
  display:none;background:var(--surface);backdrop-filter:blur(16px);
  border:1px solid var(--border-hi);border-radius:var(--r-card);padding:9px 11px;
  align-items:center;justify-content:space-between;gap:8px;animation:winIn .25s var(--ease)
}
.upd-banner.show{display:flex}

/* Compact 4-Tab Pill Bar */
.tabbar-wrap{position:fixed;bottom:8px;left:8px;right:8px;z-index:40;max-width:440px;margin:0 auto}
.tabbar{
  background:color-mix(in srgb,var(--surface-solid) 94%,transparent);
  backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);
  border:1px solid var(--border);border-radius:var(--r-pill);padding:4px;
  display:grid;grid-template-columns:repeat(4,1fr);gap:3px;box-shadow:0 10px 28px rgba(0,0,0,.5)
}
.tab-btn{
  border:none;background:transparent;color:var(--muted);border-radius:var(--r-pill);
  padding:6px 4px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;
  font-family:inherit;font-size:10px;font-weight:700;cursor:pointer
}
.tab-btn svg{width:15px;height:15px;stroke:currentColor;fill:none;stroke-width:1.85;stroke-linecap:round;stroke-linejoin:round}
.tab-btn.active{background:var(--grad);color:#041210;box-shadow:var(--glow)}

/* Compact Window Frame */
.win{
  display:none;background:var(--surface);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);
  border:1px solid var(--border);border-radius:var(--r-win);overflow:hidden;box-shadow:var(--shadow)
}
.win.active{display:block;animation:winIn .28s var(--ease)}
.win-head{
  display:flex;align-items:center;justify-content:space-between;gap:8px;
  padding:9px 12px;border-bottom:1px solid var(--border);
  background:linear-gradient(90deg,color-mix(in srgb,var(--accent) 5%,transparent),transparent)
}
.win-title{display:flex;align-items:center;gap:7px;font-size:12.5px;font-weight:800}
.win-title svg{width:15px;height:15px;stroke:var(--accent);fill:none;stroke-width:2}
.dots{display:flex;gap:4px;align-items:center}
.dots i{width:7px;height:7px;border-radius:50%;display:block}
.dots i:nth-child(1){background:#2dd4bf}.dots i:nth-child(2){background:#fbbf24}.dots i:nth-child(3){background:#fb7185}
.win-acts{display:flex;align-items:center;gap:6px}
.win-body{padding:10px;display:grid;gap:9px}

/* Compact Buttons */
.btn{
  display:inline-flex;align-items:center;justify-content:center;gap:5px;
  padding:6px 10px;border-radius:var(--r-pill);border:1px solid var(--border);
  background:var(--surface2);color:var(--text);font-family:inherit;font-size:11px;font-weight:700;
  cursor:pointer;white-space:nowrap;text-decoration:none
}
.btn svg{width:13px;height:13px;stroke:currentColor;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.btn:hover{border-color:var(--border-hi)}
.btn-prim{background:var(--grad);color:#041210;border-color:transparent;box-shadow:var(--glow)}
.btn-soft{background:color-mix(in srgb,var(--accent) 10%,var(--surface2));border-color:var(--border-hi);color:var(--accent)}
.btn-danger{color:#fb7185;border-color:rgba(251,113,133,.3);background:rgba(251,113,133,.07)}
.btn-xs{padding:5px 9px;font-size:10.5px}
.btn-block{width:100%;padding:8px 11px;border-radius:11px}

/* Compact Dynamic Dashboard KPI Grid */
.kpi-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.kpi-card{
  position:relative;overflow:hidden;padding:10px 11px;border-radius:var(--r-card);
  background:var(--surface2);border:1px solid var(--border);display:grid;gap:5px;min-height:82px
}
.kpi-top{display:flex;align-items:center;justify-content:space-between;color:var(--muted);font-size:10.5px;font-weight:700}
.kpi-top svg{width:14px;height:14px;stroke:var(--accent);fill:none;stroke-width:1.9}
.kpi-val{font-size:18px;font-weight:800;letter-spacing:-.2px;line-height:1.15;direction:ltr;text-align:right}
.kpi-dyn{display:flex;align-items:center;justify-content:space-between;gap:4px;font-size:10px;color:var(--muted)}
.kpi-pill{
  font-size:9.5px;font-weight:700;padding:1.5px 6px;border-radius:var(--r-pill);
  background:rgba(45,212,191,.1);border:1px solid var(--border);color:var(--accent);font-family:var(--mono)
}
.kpi-flags{font-size:12px;letter-spacing:1.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}

/* Compact Core Status Box */
.kv-box{background:var(--surface2);border:1px solid var(--border);border-radius:var(--r-card);padding:9px 11px;display:grid;gap:6px}
.kv-head{display:flex;align-items:center;justify-content:space-between;gap:6px;font-size:11.5px;font-weight:800;padding-bottom:5px;border-bottom:1px solid var(--border)}
.kv-head svg{width:14px;height:14px;stroke:var(--accent);fill:none;stroke-width:2}
.kv-row{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:11px}
.kv-row span:first-child{color:var(--muted)}
.kv-row code{font-family:var(--mono);font-size:10.5px;color:var(--text);direction:ltr}

/* 6 Compact Glowing Preset Orbs + Telegram WebProxy Orb */
.orbs-wrap{display:grid;gap:7px;justify-items:center;padding:2px 0}
.orbs-row{display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap}
.orb{
  width:38px;height:38px;border-radius:50%;border:1.5px solid currentColor;
  display:grid;place-items:center;cursor:pointer;background:rgba(255,255,255,.025)
}
.orb svg{width:16px;height:16px;stroke:currentColor;fill:none;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
.orb-lime{color:#a3e635;box-shadow:0 0 13px rgba(163,230,53,.32)}
.orb-sky{color:#38bdf8;box-shadow:0 0 13px rgba(56,189,248,.32)}
.orb-violet{color:#a78bfa;box-shadow:0 0 13px rgba(167,139,250,.32)}
.orb-amber{color:#fbbf24;box-shadow:0 0 13px rgba(251,191,36,.32)}
.orb-rose{color:#fb7185;box-shadow:0 0 13px rgba(251,113,133,.32)}
.orb-cyan{color:#22d3ee;box-shadow:0 0 13px rgba(34,211,238,.32)}
.orb:hover{transform:translateY(-1.5px) scale(1.06)}

/* Compact User Cards */
.users-grid{display:grid;gap:8px}
.u-card{
  background:var(--surface2);border:1px solid var(--border);border-radius:var(--r-card);
  padding:10px 11px;display:grid;gap:7px;transition:border-color .2s ease
}
.u-card:hover{border-color:var(--border-hi)}
.u-head{display:flex;align-items:flex-start;justify-content:space-between;gap:6px}
.u-name{font-size:13px;font-weight:800;direction:ltr;text-align:right;line-height:1.2}
.u-path{font-size:10px;color:var(--muted);font-family:var(--mono);direction:ltr;text-align:right}
.u-status{
  font-size:10px;font-weight:700;padding:2px 8px;border-radius:var(--r-pill);
  border:1px solid rgba(16,185,129,.32);background:rgba(16,185,129,.12);color:#34d399;white-space:nowrap
}
.u-status.off{border-color:rgba(244,63,94,.32);background:rgba(244,63,94,.12);color:#fb7185}
.u-usage{display:flex;align-items:center;justify-content:space-between;font-size:10.5px;color:var(--muted)}
.u-usage b{color:var(--accent);font-family:var(--mono);font-size:11px}
.bar{height:4px;border-radius:99px;background:rgba(255,255,255,.07);overflow:hidden}
.bar i{display:block;height:100%;border-radius:99px;background:var(--grad);transition:width .35s var(--ease)}
.u-tags{display:flex;flex-wrap:wrap;gap:4px}
.tag{
  display:inline-flex;align-items:center;gap:3px;font-size:9.5px;font-weight:700;
  padding:2px 7px;border-radius:var(--r-pill);background:rgba(45,212,191,.08);
  border:1px solid var(--border);color:var(--text)
}
.u-acts2{display:grid;grid-template-columns:1fr 1fr;gap:6px}
.u-acts4{display:grid;grid-template-columns:repeat(4,1fr);gap:5px}

/* Smooth Animated Drawer */
.drawer-toggle{
  width:100%;display:flex;align-items:center;justify-content:space-between;
  padding:6px 10px;border-radius:10px;border:1px solid var(--border);
  background:rgba(255,255,255,.02);color:var(--muted);font-family:inherit;font-size:10.5px;font-weight:700;cursor:pointer
}
.drawer-body{display:grid;grid-template-rows:0fr;transition:grid-template-rows .26s var(--ease)}
.drawer-body.open{grid-template-rows:1fr}
.drawer-inner{overflow:hidden}
.drawer-grid{display:grid;grid-template-columns:1fr 1fr;gap:6px;padding-top:7px}

/* Compact Live Scanner 6-Card Grid */
.scan-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:7px}
.scan-card{
  padding:10px 6px;border-radius:var(--r-card);background:var(--surface2);
  border:1px solid var(--border);display:grid;justify-items:center;gap:6px;cursor:pointer
}
.scan-card.on{border-color:var(--border-hi);box-shadow:var(--glow);background:color-mix(in srgb,var(--accent) 9%,var(--surface2))}
.scan-card svg{width:18px;height:18px;fill:none;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
.scan-card span{font-size:10.5px;font-weight:700;font-family:var(--mono)}
.sw{
  width:34px;height:18px;border-radius:99px;background:rgba(255,255,255,.12);
  border:1px solid var(--border);position:relative;transition:background .22s ease
}
.sw::after{
  content:'';position:absolute;top:2px;left:2px;width:12px;height:12px;border-radius:50%;
  background:#94a3b8;transition:transform .22s var(--ease),background .22s ease
}
.on .sw,input:checked+.sw{background:color-mix(in srgb,var(--accent) 30%,transparent);border-color:var(--accent)}
.on .sw::after,input:checked+.sw::after{transform:translateX(16px);background:var(--accent);box-shadow:0 0 8px var(--accent)}

/* Compact Inputs & Selects */
.fld{display:grid;gap:4px}
.fld label{font-size:10.5px;color:var(--muted);font-weight:600}
input[type="text"],input[type="password"],input[type="number"],select,textarea{
  width:100%;padding:8px 10px;border-radius:10px;border:1px solid var(--border);
  background:rgba(0,0,0,.22);color:var(--text);font-family:inherit;font-size:11.5px;outline:none;
  transition:border-color .18s ease,box-shadow .18s ease
}
[data-mode="light"] input,[data-mode="light"] select,[data-mode="light"] textarea{background:#f5faf8}
input:focus,select:focus,textarea:focus{border-color:var(--accent);box-shadow:0 0 0 2.5px color-mix(in srgb,var(--accent) 18%,transparent)}
textarea{font-family:var(--mono);direction:ltr;min-height:72px;resize:vertical;font-size:11px}
.sw-row{
  display:flex;align-items:center;justify-content:space-between;gap:8px;
  padding:8px 10px;border-radius:11px;border:1px solid var(--border);background:rgba(255,255,255,.02);cursor:pointer
}
.sw-row input{display:none}
.sw-row b{display:block;font-size:11.5px}
.sw-row small{display:block;font-size:9.5px;color:var(--muted)}

/* Port Pills */
.ports-grid{display:flex;flex-wrap:wrap;gap:5px}
.port-pill{
  padding:4px 9px;border-radius:9px;border:1px solid var(--border);
  background:rgba(255,255,255,.02);color:var(--muted);font-family:var(--mono);font-size:10.5px;cursor:pointer
}
.port-pill.on{border-color:var(--accent);color:var(--accent);background:color-mix(in srgb,var(--accent) 14%,transparent)}

/* Compact Modals & Control Center Sheet */
.backdrop{
  position:fixed;inset:0;z-index:80;background:rgba(2,7,6,.72);backdrop-filter:blur(9px);
  display:none;align-items:flex-end;justify-content:center;padding:8px
}
.backdrop.open{display:flex;animation:fadeIn .18s ease}
@keyframes fadeIn{from{opacity:0}to{opacity:1}}
.sheet{
  width:100%;max-width:480px;max-height:88vh;overflow-y:auto;
  background:var(--surface-solid);border:1px solid var(--border-hi);border-radius:18px;
  box-shadow:0 20px 50px rgba(0,0,0,.62);display:grid;animation:sheetUp .24s var(--ease)
}
@keyframes sheetUp{from{transform:translateY(22px) scale(.97);opacity:0}to{transform:none;opacity:1}}
.sheet-head{
  position:sticky;top:0;z-index:5;background:var(--surface-solid);
  display:flex;align-items:center;justify-content:space-between;padding:10px 13px;border-bottom:1px solid var(--border);font-size:12.5px
}
.sheet-body{padding:11px 13px;display:grid;gap:9px}
.sheet-foot{
  position:sticky;bottom:0;z-index:5;background:var(--surface-solid);
  display:grid;grid-template-columns:1fr 1.4fr;gap:7px;padding:9px 13px;border-top:1px solid var(--border)
}

/* 6-Tab Modal Pills */
.mtabs{display:grid;grid-template-columns:repeat(3,1fr);gap:5px}
.mtab{
  padding:6px 5px;border-radius:var(--r-pill);border:1px solid var(--border);
  background:var(--surface2);color:var(--muted);font-family:inherit;font-size:10px;font-weight:700;cursor:pointer
}
.mtab.active{border-color:var(--accent);color:var(--accent);background:color-mix(in srgb,var(--accent) 13%,transparent)}
.mpane{display:none;gap:8px}
.mpane.active{display:grid;animation:winIn .2s var(--ease)}

/* Control Center 9-Icon Drawer */
.cc-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;padding:12px}
.cc-item{
  padding:12px 6px;border-radius:14px;border:1px solid var(--border);background:var(--surface2);
  display:grid;justify-items:center;gap:5px;cursor:pointer;color:var(--text);font-family:inherit;font-size:10px;font-weight:700
}
.cc-item svg{width:20px;height:20px;fill:none;stroke-width:1.85;stroke-linecap:round;stroke-linejoin:round}
.cc-item:hover{border-color:var(--border-hi);box-shadow:var(--glow)}

/* Multi-Location Country Flag Chips */
.reg-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
.reg-btn{
  padding:7px 8px;border-radius:11px;border:1px solid var(--border);background:var(--surface2);
  color:var(--text);font-family:var(--mono);font-size:11px;font-weight:700;cursor:pointer;
  display:flex;align-items:center;justify-content:space-between;gap:4px
}
.reg-btn.active{border-color:var(--accent);background:color-mix(in srgb,var(--accent) 14%,transparent);color:var(--accent);box-shadow:0 0 10px color-mix(in srgb,var(--accent) 22%,transparent)}

/* Toast */
.toast{
  position:fixed;top:12px;left:50%;transform:translateX(-50%) translateY(-70px);z-index:120;
  background:var(--surface-solid);border:1px solid var(--border-hi);color:var(--text);
  padding:7px 14px;border-radius:var(--r-pill);font-size:11.5px;font-weight:700;
  box-shadow:0 10px 26px rgba(0,0,0,.48);transition:transform .26s var(--ease);pointer-events:none
}
.toast.show{transform:translateX(-50%) translateY(0)}

/* Desktop Layout (>= 860px) */
@media(min-width:860px){
  body{padding:14px 20px 28px}
  .os-shell{max-width:1020px;gap:12px}
  .taskbar{display:flex;align-items:center;justify-content:space-between;padding:9px 14px}
  .tb-icons{gap:6px}
  .tabbar-wrap{position:static;max-width:540px;margin:0 auto}
  .kpi-grid{grid-template-columns:repeat(4,1fr);gap:10px}
  .users-grid{grid-template-columns:repeat(2,1fr);gap:10px}
  .scan-grid{grid-template-columns:repeat(6,1fr);gap:8px}
  .reg-grid{grid-template-columns:repeat(7,1fr)}
  .backdrop{align-items:center}
  .sheet{max-width:560px}
}
`;
