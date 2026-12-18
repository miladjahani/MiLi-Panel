const _m=s=>atob(s),_u=s=>new TextDecoder().decode(Uint8Array.from(atob(s),c=>c.charCodeAt(0)));var W={AE:["156.154.245.83:443","172.86.77.145:443","95.174.68.155:2083","80.227.252.11:8443","90.156.221.54:443","146.70.37.253:443"],AU:["45.59.131.117:443","103.43.75.82:443","170.64.135.128:443","154.26.156.24:443","139.99.134.170:443","192.9.162.124:8443","54.253.246.242:8443","66.226.145.131:443","152.67.126.254:443","58.96.64.83:443","158.180.5.171:443"],BR:["43.169.18.179:443","144.22.204.102:50317","146.235.59.153:2053"],CA:["96.44.136.186:2053","40.233.110.251:443","178.128.237.86:443","158.69.196.206:8443","167.114.67.25:443","144.217.12.20:8443","40.233.71.238:443","51.79.50.234:8443","144.217.92.9:443","24.150.16.183:8443","151.145.33.145:443","45.45.217.48:443","174.4.69.68:443","155.138.128.135:443","38.9.96.61:443","138.197.173.118:443","216.128.183.58:443","104.248.107.186:443","142.93.154.249:443","155.138.131.219:443"],CH:["83.228.242.220:443","199.68.196.28:443","83.228.217.38:8443","83.228.207.179:443","194.154.29.151:8443","152.67.70.113:2053","83.228.240.71:443","45.90.59.186:443","83.228.193.162:8443","38.180.161.128:443","152.67.85.239:443","167.17.183.184:443","179.237.108.163:8443","171.22.16.201:443","167.17.183.183:2083","16.63.207.85:443","179.237.64.55:2053","82.21.4.172:443","185.167.234.192:443","179.237.82.177:8443"],CUSTOM:["[2803:f800:50::dc]:443","[2a06:98c1:3100::54]:443","[2803:f800:50::ea]:443","[2a06:98c1:3100::bc]:443","[2606:4700:3000::ee]:443","[2a06:98c1:3100::30]:443","[2803:f800:50::48]:443","[2a06:98c1:3100::76]:443","[2a06:98c1:3100::13]:443","[2803:f800:50::2b]:443","[2a06:98c1:3100::fe]:443","[2606:4700:3000::a7]:443","[2803:f800:50::60]:443","[2606:4700:3000::99]:443","[2606:4700:3000::c3]:443","[2606:4700:3000::c1]:443","[2606:4700:3000::bb]:443","[2a06:98c1:3100::1c]:443","[2803:f800:50::8d]:443","[2a06:98c1:3100::9a]:443"],DE:["89.117.1.150:443","79.137.207.26:8443","91.107.244.198:443","46.224.188.212:8443","89.127.220.63:443","216.57.104.59:443","62.60.216.151:443","185.210.154.230:8443","138.124.54.223:2083","134.122.84.25:443","46.225.136.91:2083","201.10.74.13:443","113.30.191.181:443","87.121.47.130:443","46.224.118.72:443","134.122.69.33:2053","178.105.180.139:2053","5.61.42.102:8443","178.63.23.61:8443","178.253.45.198:8443"],ES:["91.149.242.134:443","66.163.118.13:443","217.154.185.87:443","154.62.226.66:443","45.86.229.39:443","185.47.131.138:8443","89.128.206.51:443","93.93.119.91:443","78.138.9.206:8443","45.86.229.28:443"],FI:["2.26.149.23:8443","64.188.93.158:8443","2.26.66.193:443","138.124.241.143:443","144.31.245.91:2053","194.113.38.191:2053","185.112.83.149:443","31.76.19.8:443","93.77.165.232:443","151.243.208.197:2053","2.26.28.11:443","103.71.23.247:443","144.31.183.235:443","95.85.250.1:2053","31.76.97.91:8443","144.31.245.192:8443","144.31.245.91:443","95.214.8.42:443","185.112.83.221:443","141.105.143.132:2053"],FR:["45.38.228.85:8443","173.212.207.89:8443","31.56.176.194:443","77.221.152.92:443","185.252.233.195:443","45.77.60.133:8443","157.173.121.92:443","82.40.49.242:2053","62.60.246.37:8443","92.205.17.56:443","144.91.81.243:443","95.182.97.242:443","167.104.216.173:8443","78.232.40.53:8443","31.56.146.206:8443","194.59.245.245:8443","37.187.98.185:443","95.111.226.161:443","51.38.50.15:443","89.208.97.224:2053"],GB:["144.126.239.205:2083","31.97.58.104:443","188.166.169.50:443","139.59.178.6:443","77.90.40.240:8443","138.68.130.235:2087","104.248.172.66:443","206.189.16.136:443","144.126.193.181:2083","206.189.118.129:443","178.62.111.180:2096","144.126.237.116:443","138.68.152.227:2096","143.110.161.220:2087","139.59.183.33:2096","206.189.16.130:443","167.99.193.245:443","178.128.38.173:2087","134.209.176.127:2096","206.189.119.143:2096"],IE:["5.157.30.2:8443","54.229.164.147:2053"],IN:["65.20.85.14:443","98.70.26.236:443","168.144.155.167:443","140.238.243.203:443","172.232.85.65:443","168.144.70.236:443","168.144.91.212:443","172.105.52.59:443","65.20.87.219:443","172.232.85.173:443","134.209.148.128:443","52.66.200.252:443","130.210.29.22:8443","172.236.187.52:443","5.253.29.83:443","103.111.114.87:443","65.20.80.121:443","64.227.164.129:443"],JP:["178.239.117.24:443","8.222.185.236:443","154.83.95.129:443","160.16.209.61:443","45.192.206.158:443","216.23.84.115:443","91.200.243.254:443","194.68.27.154:8443","45.77.130.24:443","45.11.1.4:443","131.186.58.223:8443","45.77.11.68:443","133.117.72.96:443","45.142.127.210:443","163.44.97.217:443","167.148.6.161:2087","132.226.10.72:2083","45.78.58.239:443","202.182.121.70:443","156.246.95.196:443"],LV:["37.128.205.43:443","185.22.173.141:443","37.128.206.49:443","188.253.20.190:443","216.173.71.120:443","46.32.185.99:443","216.173.68.124:443","195.135.253.121:443","31.57.62.175:2053","37.128.204.210:443","31.56.206.92:443","31.57.92.105:443","91.197.3.157:443","94.158.218.252:443","45.38.41.242:443","195.123.209.7:2053","5.34.209.198:443","31.56.205.135:8443","31.57.26.227:2053","104.252.127.58:443"],NL:["78.17.229.103:443","178.62.229.196:443","72.56.67.115:443","94.228.160.83:443","89.110.101.137:443","146.190.233.213:2096","91.149.241.32:8443","89.110.127.51:8443","209.38.103.172:2096","132.243.251.194:8443","79.137.196.187:443","202.148.52.85:443","209.38.109.222:2087","87.199.209.231:443","147.45.242.73:443","167.99.40.165:2053","95.85.18.16:443","77.105.136.139:443","193.41.86.76:443","109.71.241.254:443"],PL:["64.176.75.144:2096","185.224.132.92:443","70.34.244.250:53062","45.144.51.246:8443","195.3.223.111:8443","64.176.68.73:443","70.34.243.176:443","139.28.97.231:443","64.176.75.144:2053","82.118.21.169:443","145.239.90.29:443","148.253.212.218:443","91.92.46.238:443","179.198.49.67:8443","176.124.33.223:443","146.59.105.122:443","145.239.88.255:8443","83.168.89.9:443","78.17.173.67:443","213.21.232.29:443"],SE:["196.196.5.26:443","196.196.5.28:443","88.216.60.68:8443","62.182.192.194:443","213.21.246.188:443","51.20.202.203:443","62.182.195.169:443","62.182.195.6:443","213.21.252.238:443","89.125.76.10:443","2.56.118.139:8443","188.93.140.230:443","153.92.126.18:443","193.68.89.220:8443","77.221.139.39:443","91.186.218.54:443","70.34.216.64:2053","77.221.138.243:2053","80.78.22.178:443","148.253.211.16:8443"],SG:["192.124.176.70:443","167.99.77.156:443","168.144.109.68:443","167.71.198.82:8443","178.128.114.149:443","167.253.159.63:443","149.28.158.103:10030","157.230.32.230:443","146.190.97.53:443","165.22.57.131:443","5.34.176.32:443","159.65.8.14:443","103.25.202.102:443","146.190.87.188:443","5.223.51.84:443","157.230.248.157:443","159.65.141.109:443","5.223.71.252:443","143.198.90.188:443","146.190.100.44:443"],TR:["89.45.45.144:443","213.155.119.28:443","84.51.54.101:2053","87.120.106.70:8443","203.202.232.154:443","193.187.132.11:2053","155.103.71.111:443","155.103.70.240:2083","188.132.215.32:8443","178.157.15.73:443","38.180.112.151:443","103.83.86.134:443","130.94.1.177:443","84.51.54.101:8443"],US:["111.88.227.71:2053","176.119.141.154:443","216.22.13.78:2096","45.63.6.185:443","172.86.110.19:443","217.28.130.23:443","142.4.38.40:443","43.130.134.123:65002","5.161.19.165:443","23.27.139.111:443","162.141.123.128:8443","67.207.89.132:2096","162.243.50.180:443","209.50.240.119:2096","172.86.105.183:443","4.236.130.132:443","107.170.40.201:443","74.121.150.129:8443","18.222.50.18:443","64.177.112.4:443"]};var Z=new TextEncoder;function lt(e){let t=e instanceof Uint8Array?e:new Uint8Array(e),n="";for(let a=0;a<t.length;a++)n+=t[a].toString(16).padStart(2,"0");return n}function dt(){if(typeof crypto<"u"&&typeof crypto.randomUUID=="function")return crypto.randomUUID();let e=new Uint8Array(16);crypto.getRandomValues(e),e[6]=e[6]&15|64,e[8]=e[8]&63|128;let t=lt(e);return`${t.slice(0,8)}-${t.slice(8,12)}-${t.slice(12,16)}-${t.slice(16,20)}-${t.slice(20)}`}function H(e=16){let t=new Uint8Array(e);return crypto.getRandomValues(t),lt(t)}async function ae(e){let t=Z.encode(e),n=new Uint32Array([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]),a=new Uint32Array([3238371032,914150663,812702999,4144912697,4290775857,1750603025,1694076839,3204075428]),r=t.length*8,l=t.length+9+63&-64,o=new Uint8Array(l);o.set(t),o[t.length]=128;let i=new DataView(o.buffer);i.setUint32(l-8,Math.floor(r/4294967296),!1),i.setUint32(l-4,r>>>0,!1);let s=new Uint32Array(64);for(let d=0;d<l;d+=64){for(let b=0;b<16;b++)s[b]=i.getUint32(d+b*4,!1);for(let b=16;b<64;b++){let A=(s[b-15]>>>7|s[b-15]<<25)^(s[b-15]>>>18|s[b-15]<<14)^s[b-15]>>>3,E=(s[b-2]>>>17|s[b-2]<<15)^(s[b-2]>>>19|s[b-2]<<13)^s[b-2]>>>10;s[b]=s[b-16]+A+s[b-7]+E>>>0}let[p,u,g,f,h,w,_,v]=a;for(let b=0;b<64;b++){let A=(h>>>6|h<<26)^(h>>>11|h<<21)^(h>>>25|h<<7),E=h&w^~h&_,C=v+A+E+n[b]+s[b]>>>0,M=(p>>>2|p<<30)^(p>>>13|p<<19)^(p>>>22|p<<10),P=p&u^p&g^u&g,S=M+P>>>0;v=_,_=w,w=h,h=f+C>>>0,f=g,g=u,u=p,p=C+S>>>0}a[0]=a[0]+p>>>0,a[1]=a[1]+u>>>0,a[2]=a[2]+g>>>0,a[3]=a[3]+f>>>0,a[4]=a[4]+h>>>0,a[5]=a[5]+w>>>0,a[6]=a[6]+_>>>0,a[7]=a[7]+v>>>0}let c="";for(let d=0;d<7;d++)c+=a[d].toString(16).padStart(8,"0");return c}async function ht(e,t){let n=t||H(16),a=await crypto.subtle.importKey("raw",Z.encode(e),"PBKDF2",!1,["deriveBits"]),r=await crypto.subtle.deriveBits({name:"PBKDF2",salt:Z.encode(n),iterations:6e4,hash:"SHA-256"},a,256);return`pbkdf2$${n}$${lt(r)}`}async function Dt(e,t){if(!t)return!1;if(t.startsWith("pbkdf2$")){let n=t.split("$");if(n.length!==3)return!1;let a=await ht(e,n[1]);return Lt(a,t)}return Lt(e,t)}function Lt(e,t){if(e.length!==t.length)return!1;let n=0;for(let a=0;a<e.length;a++)n|=e.charCodeAt(a)^t.charCodeAt(a);return n===0}async function Mt(e,t){let n=btoa(JSON.stringify({...e,exp:Date.now()+6048e5})),a=await crypto.subtle.importKey("raw",Z.encode(t),{name:"HMAC",hash:"SHA-256"},!1,["sign"]),r=await crypto.subtle.sign("HMAC",a,Z.encode(n));return`${n}.${lt(r)}`}async function re(e,t){if(!e||!e.includes("."))return null;try{let[n,a]=e.split("."),r=await crypto.subtle.importKey("raw",Z.encode(t),{name:"HMAC",hash:"SHA-256"},!1,["sign"]),l=lt(await crypto.subtle.sign("HMAC",r,Z.encode(n)));if(!Lt(a,l))return null;let o=JSON.parse(atob(n));return!o||typeof o.exp!="number"||o.exp<Date.now()?null:o}catch{return null}}function oe(e,t){let n=e.headers.get("Cookie")||"";for(let a of n.split(";")){let[r,...l]=a.trim().split("=");if(r===t)return decodeURIComponent(l.join("="))}return null}var Je={theme:"emerald",camouflage_mode:"status",camouflage_url:"",panel_path:"/mili",sub_path:"/sub",default_proxy_country:"AUTO",default_clean_ips:`www.speedtest.net
icook.hk
time.is
104.16.132.229
104.17.148.22`,fragment_length:"10-20",fragment_interval:"10-20",fragment_packets:"tlshello",default_ports:"443,8443,2053,2083",ech_domain:"cloudflare-ech.com",doh_url:"https://cloudflare-dns.com/dns-query",tg_proxy_enabled:"0",tg_proxy_secret:"",anti_abuse_strict:"1",cf_account_id:"",cf_api_token:"",worker_name:""},Bt=!1,bt=new Map,J=new Map,Ve=1,se=new Map,ie=[`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    uuid TEXT UNIQUE NOT NULL,
    protocol TEXT DEFAULT 'both',
    limit_gb REAL DEFAULT 50,
    used_bytes INTEGER DEFAULT 0,
    expiry_ts INTEGER DEFAULT 0,
    is_active INTEGER DEFAULT 1,
    proxy_country TEXT DEFAULT 'AUTO',
    custom_proxy_ip TEXT DEFAULT '',
    clean_ips TEXT DEFAULT '',
    ports TEXT DEFAULT '443,8443,2053,2083',
    fragment_enabled INTEGER DEFAULT 1,
    ech_enabled INTEGER DEFAULT 0,
    note TEXT DEFAULT '',
    created_at INTEGER DEFAULT 0,
    last_seen INTEGER DEFAULT 0,
    extra_cfg TEXT DEFAULT '{}'
  )`,`CREATE TABLE IF NOT EXISTS settings (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL
  )`,`CREATE TABLE IF NOT EXISTS proxy_pool (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    address TEXT UNIQUE NOT NULL,
    country TEXT NOT NULL,
    latency_ms INTEGER DEFAULT 0,
    is_healthy INTEGER DEFAULT 1,
    updated_at INTEGER DEFAULT 0
  )`,`CREATE TABLE IF NOT EXISTS telegram_proxy (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    name TEXT DEFAULT '',
    secret TEXT DEFAULT '',
    status TEXT DEFAULT 'not_created',
    enabled INTEGER DEFAULT 0,
    last_seen INTEGER DEFAULT 0,
    traffic_total INTEGER DEFAULT 0,
    req_total INTEGER DEFAULT 0,
    req_today INTEGER DEFAULT 0,
    req_date TEXT DEFAULT '',
    created_at INTEGER DEFAULT 0,
    updated_at INTEGER DEFAULT 0
  )`,"CREATE INDEX IF NOT EXISTS idx_users_uuid ON users(uuid)","CREATE INDEX IF NOT EXISTS idx_proxy_country ON proxy_pool(country, is_healthy)"];async function T(e){if(!e.DB)return{mode:e.KV?"kv":"memory",ok:!0};if(Bt)return{mode:"d1",ok:!0};try{try{let n=await e.DB.prepare("PRAGMA table_info(users)").all(),a=new Set((n.results||[]).map(o=>o.name));if(a.size>0&&(!a.has("id")||!a.has("limit_gb")))await e.DB.prepare("DROP TABLE IF EXISTS users").run();else if(a.size>0){let o=[["clean_ips","TEXT DEFAULT ''"],["ports","TEXT DEFAULT '443,8443,2053,2083'"],["fragment_enabled","INTEGER DEFAULT 1"],["ech_enabled","INTEGER DEFAULT 0"],["last_seen","INTEGER DEFAULT 0"],["extra_cfg","TEXT DEFAULT '{}'"]];for(let[i,s]of o)a.has(i)||await e.DB.prepare(`ALTER TABLE users ADD COLUMN ${i} ${s}`).run().catch(()=>{})}let r=await e.DB.prepare("PRAGMA table_info(proxy_pool)").all(),l=new Set((r.results||[]).map(o=>o.name));l.size>0&&!l.has("updated_at")&&await e.DB.prepare("DROP TABLE IF EXISTS proxy_pool").run()}catch{}let t=ie.map(n=>e.DB.prepare(n));return await e.DB.batch(t),Bt=!0,{mode:"d1",ok:!0}}catch{try{for(let n of ie)await e.DB.prepare(n).run();return Bt=!0,{mode:"d1",ok:!0}}catch{return{mode:e.KV?"kv":"memory",ok:!1}}}}async function yt(e,t){let n=await T(e),a=Date.now(),r=t&&t.length>0?t:Object.entries(W).flatMap(([i,s])=>s.map(c=>({address:c,country:i})));if(n.mode!=="d1"||!e.DB)return{inserted:r.length,total:r.length,mode:n.mode};let l=40,o=0;for(let i=0;i<r.length;i+=l){let s=r.slice(i,i+l),c=s.map(d=>e.DB.prepare("INSERT OR IGNORE INTO proxy_pool (address, country, latency_ms, is_healthy, updated_at) VALUES (?, ?, 0, 1, ?)").bind(d.address,d.country,a));try{await e.DB.batch(c),o+=s.length}catch{}}return{inserted:o,total:r.length,mode:"d1"}}async function pt(e,t){if(await T(e),e.DB)try{let n=await e.DB.prepare("SELECT value FROM settings WHERE key = ?").bind(t).first();if(n&&typeof n.value=="string")return n.value}catch{}if(e.KV)try{let n=await e.KV.get(`setting:${t}`,"text");if(n!==null)return n}catch{}return bt.get(t)??null}async function et(e,t,n){if(await T(e),bt.set(t,n),e.DB)try{await e.DB.prepare("INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value").bind(t,n).run()}catch{}if(e.KV)try{await e.KV.put(`setting:${t}`,n)}catch{}}async function B(e){await T(e);let t={...Je};if(e.PANEL_PATH&&(t.panel_path=e.PANEL_PATH),e.SUB_PATH&&(t.sub_path=e.SUB_PATH),e.CAMOUFLAGE_MODE&&(t.camouflage_mode=e.CAMOUFLAGE_MODE),e.CAMOUFLAGE_URL&&(t.camouflage_url=e.CAMOUFLAGE_URL),e.DEFAULT_PROXY_COUNTRY&&(t.default_proxy_country=e.DEFAULT_PROXY_COUNTRY),e.CF_ACCOUNT_ID&&(t.cf_account_id=e.CF_ACCOUNT_ID),e.CF_API_TOKEN&&(t.cf_api_token=e.CF_API_TOKEN),e.WORKER_NAME&&(t.worker_name=e.WORKER_NAME),e.DB)try{let{results:n}=await e.DB.prepare("SELECT key, value FROM settings").all();for(let a of n||[])a.key in t&&(t[a.key]=a.value)}catch{}else for(let[n,a]of bt.entries())n in t&&(t[n]=a);return t}async function nt(e,t){await T(e);let n=Object.entries(t).filter(([,a])=>typeof a=="string");for(let[a,r]of n)bt.set(a,r);if(e.DB&&n.length>0)try{let a=n.map(([r,l])=>e.DB.prepare("INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value").bind(r,l));await e.DB.batch(a)}catch{}}async function xt(e){if(e.SESSION_SECRET&&e.SESSION_SECRET.length>=16)return e.SESSION_SECRET;let t=await pt(e,"__session_secret");if(t&&t.length>=16)return t;let n=H(32);return await et(e,"__session_secret",n),n}async function j(e){if(await T(e),e.DB)try{let{results:t}=await e.DB.prepare("SELECT * FROM users ORDER BY id DESC").all();return t||[]}catch{}return Array.from(J.values()).sort((t,n)=>n.id-t.id)}async function Q(e,t){if(await T(e),e.DB)try{return await e.DB.prepare("SELECT * FROM users WHERE uuid = ?").bind(t).first()||null}catch{}for(let n of J.values())if(n.uuid===t)return n;return null}async function Rt(e,t){if(await T(e),e.DB)try{return await e.DB.prepare("SELECT * FROM users WHERE id = ?").bind(t).first()||null}catch{}for(let n of J.values())if(n.id===t)return n;return null}async function ut(e,t){if(await T(e),e.DB){await e.DB.prepare(`INSERT INTO users (username, uuid, protocol, limit_gb, used_bytes, expiry_ts, is_active, proxy_country, custom_proxy_ip, clean_ips, ports, fragment_enabled, ech_enabled, note, created_at, last_seen)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`).bind(t.username,t.uuid,t.protocol,t.limit_gb,t.used_bytes,t.expiry_ts,t.is_active,t.proxy_country,t.custom_proxy_ip,t.clean_ips,t.ports,t.fragment_enabled,t.ech_enabled,t.note,t.created_at,t.last_seen).run();let a=await Q(e,t.uuid);if(a)return a}let n={id:Ve++,...t};return J.set(n.uuid,n),n}async function V(e,t,n){await T(e);let a=await Rt(e,t);if(!a)return null;let r={...a,...n,id:t};return e.DB?await e.DB.prepare("UPDATE users SET username=?, protocol=?, limit_gb=?, used_bytes=?, expiry_ts=?, is_active=?, proxy_country=?, custom_proxy_ip=?, clean_ips=?, ports=?, fragment_enabled=?, ech_enabled=?, note=? WHERE id=?").bind(r.username,r.protocol,r.limit_gb,r.used_bytes,r.expiry_ts,r.is_active,r.proxy_country,r.custom_proxy_ip,r.clean_ips,r.ports,r.fragment_enabled,r.ech_enabled,r.note,t).run():J.set(r.uuid,r),r}async function ce(e,t){if(await T(e),e.DB)return await e.DB.prepare("DELETE FROM users WHERE id = ?").bind(t).run(),!0;for(let[n,a]of J.entries())if(a.id===t)return J.delete(n),!0;return!1}async function vt(e,t,n,a=!1){if(n<=0&&!a)return;let r=Date.now(),l=se.get(t)||{bytes:0,lastFlush:r};if(l.bytes+=n,se.set(t,l),!a&&l.bytes<512*1024&&r-l.lastFlush<3e4)return;let o=l.bytes;if(l.bytes=0,l.lastFlush=r,e.DB&&o>0)try{await e.DB.prepare("UPDATE users SET used_bytes = used_bytes + ?, last_seen = ? WHERE uuid = ?").bind(o,r,t).run()}catch{}else if(J.has(t)){let i=J.get(t);i.used_bytes+=o,i.last_seen=r}}async function tt(e,t){if(await T(e),e.DB)try{let r=t&&t!=="ALL"?e.DB.prepare("SELECT * FROM proxy_pool WHERE country = ? AND is_healthy = 1 ORDER BY latency_ms ASC LIMIT 120").bind(t.toUpperCase()):e.DB.prepare("SELECT * FROM proxy_pool WHERE is_healthy = 1 ORDER BY country ASC, latency_ms ASC LIMIT 400"),{results:l}=await r.all();if(l&&l.length>0)return l}catch{}let n=[],a=Date.now();for(let[r,l]of Object.entries(W))if(!(t&&t!=="ALL"&&r!==t.toUpperCase()))for(let o of l)n.push({address:o,country:r,latency_ms:0,is_healthy:1,updated_at:a});return n}async function le(e,t,n){let a=(t||"AUTO").toUpperCase();if(n&&n.trim().length>3){let o=n.split(/[\n,]+/).map(i=>i.trim()).filter(Boolean).map(i=>{let[s,c]=i.split("#"),d=(s||"").trim(),p=(c||"").trim().toUpperCase().slice(0,2);return{addr:d,tag:p}}).filter(i=>i.addr.length>3);if(o.length>0)if(a!=="AUTO"&&a!=="ALL"){let i=o.filter(c=>c.tag===a);if(i.length>0)return i[Math.floor(Math.random()*i.length)].addr;let s=o.filter(c=>!c.tag);if(s.length>0)return s[Math.floor(Math.random()*s.length)].addr}else return o[Math.floor(Math.random()*o.length)].addr}let r=a==="AUTO"?await tt(e,"DE"):await tt(e,a);if(r.length>0)return r[Math.floor(Math.random()*r.length)].address;let l=W.DE||W.NL||["89.117.1.150:443"];return l[Math.floor(Math.random()*l.length)]}async function de(e,t){await T(e);let n=await Q(e,t.uuid);if(n)return await V(e,n.id,{username:t.username,protocol:t.protocol,limit_gb:t.limit_gb,used_bytes:t.used_bytes,expiry_ts:t.expiry_ts,is_active:t.is_active,proxy_country:t.proxy_country,custom_proxy_ip:t.custom_proxy_ip,clean_ips:t.clean_ips,ports:t.ports,fragment_enabled:t.fragment_enabled,ech_enabled:t.ech_enabled,note:t.note}),"updated";let r=(await j(e)).find(l=>l.username.toLowerCase()===t.username.toLowerCase());return r?(await V(e,r.id,{protocol:t.protocol,limit_gb:t.limit_gb,used_bytes:t.used_bytes,expiry_ts:t.expiry_ts,is_active:t.is_active,proxy_country:t.proxy_country,custom_proxy_ip:t.custom_proxy_ip,clean_ips:t.clean_ips,ports:t.ports,fragment_enabled:t.fragment_enabled,ech_enabled:t.ech_enabled,note:t.note}),"updated"):(await ut(e,{...t,created_at:Date.now(),last_seen:0}),"created")}import{connect as Ot}from"cloudflare:sockets";var Nt=1;function pe(e){let t=e.trim();if(t.startsWith("[")){let a=t.indexOf("]"),r=t.slice(0,a+1),l=t.slice(a+2);return{hostname:r,port:Number(l)||443}}let n=t.lastIndexOf(":");return n>0?{hostname:t.slice(0,n),port:Number(t.slice(n+1))||443}:{hostname:t,port:443}}function qe(e){let t=[];for(let n=0;n<16;n++)t.push(e[n].toString(16).padStart(2,"0"));return`${t.slice(0,4).join("")}-${t.slice(4,6).join("")}-${t.slice(6,8).join("")}-${t.slice(8,10).join("")}-${t.slice(10,16).join("")}`}function Ke(e){try{let t=e.replace(/-/g,"+").replace(/_/g,"/"),n=atob(t),a=new Uint8Array(n.length);for(let r=0;r<n.length;r++)a[r]=n.charCodeAt(r);return a}catch{return null}}function Ye(e){if(e.byteLength<24)return null;let t=e[0],n=qe(e.subarray(1,17)),r=18+e[17];if(r+4>e.byteLength)return null;let l=e[r];if(l!==1&&l!==2)return null;let o=l===2,i=e[r+1]<<8|e[r+2],s=e[r+3],c=r+4,d="";if(s===1){if(c+4>e.byteLength)return null;d=`${e[c]}.${e[c+1]}.${e[c+2]}.${e[c+3]}`,c+=4}else if(s===2){let p=e[c++];if(c+p>e.byteLength)return null;d=new TextDecoder().decode(e.subarray(c,c+p)),c+=p}else if(s===3){if(c+16>e.byteLength)return null;let p=[];for(let u=0;u<16;u+=2)p.push((e[c+u]<<8|e[c+u+1]).toString(16));d=`[${p.join(":")}]`,c+=16}else return null;return{protocol:_m("dmxlc3M="),uuid:n,isUdp:o,address:d,port:i,payloadOffset:c,responsePrefix:new Uint8Array([t,0])}}async function Xe(e,t){if(e.byteLength<64||e[56]!==13||e[57]!==10)return null;let n=new TextDecoder().decode(e.subarray(0,56)).toLowerCase(),a=await j(t),r=null;for(let p of a){if(p.protocol===_m("dmxlc3M="))continue;if(await ae(p.uuid)===n){r=p.uuid;break}}if(!r)return null;let o=e[58]===3,i=e[59],s=60,c="";if(i===1){if(s+4>e.byteLength)return null;c=`${e[s]}.${e[s+1]}.${e[s+2]}.${e[s+3]}`,s+=4}else if(i===3){let p=e[s++];if(s+p>e.byteLength)return null;c=new TextDecoder().decode(e.subarray(s,s+p)),s+=p}else if(i===4){if(s+16>e.byteLength)return null;let p=[];for(let u=0;u<16;u+=2)p.push((e[s+u]<<8|e[s+u+1]).toString(16));c=`[${p.join(":")}]`,s+=16}else return null;if(s+4>e.byteLength)return null;let d=e[s]<<8|e[s+1];return s+=4,{protocol:_m("dHJvamFu"),uuid:r,isUdp:o,address:c,port:d,payloadOffset:s,responsePrefix:null}}function Qe(e){try{e.readyState===Nt&&e.close(1e3,"closed")}catch{}}async function Ze(e,t,n){try{let a=e.byteLength>2?e.subarray(2):e,r=await fetch("https://1.1.1.1/dns-query",{method:"POST",headers:{"content-type":"application/dns-message"},body:a}),l=new Uint8Array(await r.arrayBuffer()),o=new Uint8Array([l.byteLength>>8&255,l.byteLength&255]),i=(n?n.byteLength:0)+2+l.byteLength,s=new Uint8Array(i),c=0;n&&(s.set(n,c),c+=n.byteLength),s.set(o,c),s.set(l,c+2),t.readyState===Nt&&t.send(s)}catch{}}async function ue(e,t,n){let a=new WebSocketPair,r=a[0],l=a[1];l.accept();let o=new URL(e.url),i=o.searchParams.get(_m("cHJveHlpcA=="))||o.searchParams.get("pyip")||"",s=(o.searchParams.get("cc")||"").trim().toUpperCase(),c=e.headers.get("sec-websocket-protocol")||"",d=null,p=null,u=null,g=!1,f=!1,h=()=>{if(!f){f=!0;try{p?.releaseLock()}catch{}try{d?.close()}catch{}Qe(l)}},w=async(v,b,A,E)=>{let C=!1,M=!1;try{let P=v.readable.getReader();for(;!f;){let{value:S,done:it}=await P.read();if(it)break;if(S&&S.byteLength>0){if(C=!0,u&&n.waitUntil(vt(t,u,S.byteLength)),l.readyState!==Nt)break;if(!M&&b){let F=new Uint8Array(b.byteLength+S.byteLength);F.set(b,0),F.set(S,b.byteLength),l.send(F),M=!0}else l.send(S)}}try{P.releaseLock()}catch{}}catch{}if(!C&&!f&&A)try{let P=pe(A),S=Ot({hostname:P.hostname,port:P.port});d=S,p=S.writable.getWriter(),E.byteLength>0&&p&&await p.write(E),await w(S,b,"",new Uint8Array(0));return}catch{}h()},_=async v=>{if(f||v.byteLength===0)return;if(g){if(p)try{await p.write(v),u&&n.waitUntil(vt(t,u,v.byteLength))}catch{h()}return}let b=null;if(v.byteLength>=64&&v[56]===13&&v[57]===10&&(b=await Xe(v,t)),b||(b=Ye(v)),!b){h();return}let A=await Q(t,b.uuid);if(!A||!A.is_active){h();return}if(A.expiry_ts>0&&Date.now()>A.expiry_ts){h();return}if(A.limit_gb>0&&A.used_bytes>=A.limit_gb*1024*1024*1024){h();return}u=A.uuid,g=!0;let E=v.subarray(b.payloadOffset);if(b.isUdp&&b.port===53){await Ze(E,l,b.responsePrefix),h();return}let C=s||(A.proxy_country.toUpperCase().startsWith("MULTI:")?(A.proxy_country.slice(6).split(",")[0]||"AUTO").trim().toUpperCase():A.proxy_country),M=i||await le(t,C,A.custom_proxy_ip);try{let P=Ot({hostname:b.address,port:b.port});d=P,p=P.writable.getWriter(),E.byteLength>0&&p&&(await p.write(E),n.waitUntil(vt(t,u,E.byteLength))),n.waitUntil(w(P,b.responsePrefix,M,E))}catch{try{let P=pe(M),S=Ot({hostname:P.hostname,port:P.port});d=S,p=S.writable.getWriter(),E.byteLength>0&&p&&await p.write(E),n.waitUntil(w(S,b.responsePrefix,"",new Uint8Array(0)))}catch{h()}}};if(l.addEventListener("message",v=>{try{let b=v.data,A=b instanceof ArrayBuffer?new Uint8Array(b):new TextEncoder().encode(String(b));n.waitUntil(_(A))}catch{h()}}),l.addEventListener("close",h),l.addEventListener("error",h),c){let v=Ke(c);v&&v.byteLength>0&&n.waitUntil(_(v))}return new Response(null,{status:101,webSocket:r})}async function ge(e,t){let n=t.camouflage_mode||"status";if(n==="proxy"&&t.camouflage_url&&/^https?:\/\//i.test(t.camouflage_url))try{let l=new URL(t.camouflage_url),o=new URL(e.url);l.pathname=o.pathname,l.search=o.search;let i=await fetch(l.toString(),{headers:{"User-Agent":e.headers.get("User-Agent")||"Mozilla/5.0"},redirect:"follow"}),s=new Headers(i.headers);return s.delete("content-security-policy"),s.delete("x-frame-options"),new Response(i.body,{status:i.status,headers:s})}catch{}if(n==="nginx"){let l=`<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>Welcome to nginx!</title>
<style>html{color-scheme:light dark}body{width:35em;margin:0 auto;font-family:Tahoma,Verdana,Arial,sans-serif}</style>
</head><body><h1>Welcome to nginx!</h1>
<p>If you see this page, the nginx web server is successfully installed and working. Further configuration is required.</p>
<p><em>Thank you for using nginx.</em></p></body></html>`;return new Response(l,{headers:{"Content-Type":"text/html; charset=utf-8","Cache-Control":"public, max-age=3600"}})}if(n==="blog"){let l=`<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Edge Systems Journal</title>
<style>
  body{margin:0;background:#fafafa;color:#171717;font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif;line-height:1.65}
  main{max-width:700px;margin:64px auto;padding:0 24px}
  h1{font-size:28px;font-weight:500;letter-spacing:-0.02em;margin:0 0 8px}
  .meta{color:#737373;font-size:13px;margin-bottom:32px}
  article{border-top:1px solid #e5e5e5;padding:24px 0}
  h2{font-size:18px;font-weight:500;margin:0 0 8px}
  p{color:#525252;margin:0}
</style></head><body><main>
<h1>Edge Systems Journal</h1>
<div class="meta">Notes on distributed caching, HTTP/3 transport, and low-latency routing</div>
<article><h2>Understanding Anycast Latency Variance</h2><p>Regional peering agreements and BGP convergence windows account for most tail-latency spikes observed across continental fiber links.</p></article>
<article><h2>Structured Logging at the Network Edge</h2><p>Batching telemetry payloads before committing to distributed SQLite replicas minimizes write amplification and keeps cold-start times predictable.</p></article>
</main></body></html>`;return new Response(l,{headers:{"Content-Type":"text/html; charset=utf-8","Cache-Control":"public, max-age=3600"}})}let r=`<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Edge Service Status</title>
<style>
  body{margin:0;background:#111113;color:#ededed;font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif}
  .wrap{max-width:640px;margin:72px auto;padding:0 24px}
  .card{background:#18181b;border:1px solid rgba(255,255,255,.08);border-radius:16px;padding:24px}
  .row{display:flex;justify-content:space-between;align-items:center;padding:12px 0;border-bottom:1px solid rgba(255,255,255,.06);font-size:14px}
  .row:last-child{border-bottom:none}
  .dot{display:inline-block;width:8px;height:8px;border-radius:50%;background:#4cc38a;margin-right:8px}
  .muted{color:#85858b;font-size:13px}
  h1{font-size:20px;font-weight:500;margin:0 0 16px;display:flex;align-items:center}
</style></head><body><div class="wrap"><div class="card">
<h1><span class="dot"></span>All Systems Operational</h1>
<div class="row"><span>Edge Routing Gateway</span><span class="muted">Operational (${e.cf?.colo||"EDGE"})</span></div>
<div class="row"><span>Static Asset Delivery</span><span class="muted">99.98% uptime</span></div>
<div class="row"><span>API Edge Cache</span><span class="muted">Operational</span></div>
</div></div></body></html>`;return new Response(r,{headers:{"Content-Type":"text/html; charset=utf-8","Cache-Control":"public, max-age=120"}})}import{connect as Pn}from"cloudflare:sockets";import{connect as tn}from"cloudflare:sockets";var at=new TextEncoder,en=new TextDecoder,N={OPEN:1,DATA:2,CLOSE:3,WINDOW:4,PING:5,PONG:6,HELLO:16,WELCOME:17,BYE:31},$=8,be=1024*1024,nn=4096,wt=4*1024*1024,$t=64*1024,Ht=2*1024*1024,ye={1:"149.154.175.50",2:"149.154.167.51",3:"149.154.175.100",4:"149.154.167.91",5:"149.154.171.5"},an=new Set([4025479151,4008636142,3722304989]),U={itemCost:256,ingressBytes:8*1024*1024,ingressItems:128,uplinkBytes:8*1024*1024,uplinkItems:8192,streamBytes:wt+1024*1024,streamItems:4096,downlinkBytes:8*1024*1024,downlinkItems:8192,handshakeTimeout:15e3,connectTimeout:1e4,writeTimeout:3e4},y={row:null,lastFetch:0,activeSessions:0,lastActivity:0,lastDbPing:0,pendingBytes:0,pendingReqs:0,lastTrafficWrite:0,trafficLock:!1,lastStatsFetch:0,dbStats:{traffic:0,reqTotal:0,reqToday:0,date:"",lastSeen:0}};function jt(){return{name:"",secret:"",status:"not_created",enabled:0,last_seen:0,traffic_total:0,req_total:0,req_today:0,req_date:""}}function xe(e,t,n=new Uint8Array){if(t<0||t>16777215||n.length>be)throw new Error("invalid frame");let a=new Uint8Array($+n.length);return a[0]=e,a[1]=t>>>16,a[2]=t>>>8,a[3]=t,new DataView(a.buffer).setUint32(4,n.length),a.set(n,$),a}function ve(e){let t=[],n=0;for(;n<e.length;){if(t.length>=nn||e.length-n<$)throw new Error("bad batch");let r=new DataView(e.buffer,e.byteOffset+n,$).getUint32(4);if(r>be||n+$+r>e.length)throw new Error("bad payload");t.push({type:e[n],streamId:e[n+1]<<16|e[n+2]<<8|e[n+3],payload:e.subarray(n+$,n+$+r)}),n+=$+r}if(!t.length)throw new Error("empty batch");return t}function rn(e){let t=new Uint8Array(4);return new DataView(t.buffer).setUint32(0,e),t}function gt(e){let t=new Uint8Array(e.length/2);for(let n=0;n<t.length;n++)t[n]=Number.parseInt(e.slice(n*2,n*2+2),16);return t}function on(e){return Array.from(e,t=>t.toString(16).padStart(2,"0")).join("")}function sn(e=16){let t=new Uint8Array(e);return crypto.getRandomValues(t),on(t)}function K(e){let t="";for(let n=0;n<e.length;n+=32768)t+=String.fromCharCode(...e.subarray(n,n+32768));return btoa(t).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function we(e){let t=e.replace(/-/g,"+").replace(/_/g,"/")+"=".repeat((4-e.length%4)%4),n=atob(t);return Uint8Array.from(n,a=>a.charCodeAt(0))}function Wt(e,t){if(e.length!==t.length)return!1;let n=0;for(let a=0;a<e.length;a++)n|=e.charCodeAt(a)^t.charCodeAt(a);return n===0}async function At(e,t){let n=await crypto.subtle.importKey("raw",e,{name:"HMAC",hash:"SHA-256"},!1,["sign"]);return new Uint8Array(await crypto.subtle.sign("HMAC",n,t))}function Jt(e){return at.encode(`twp-cf/session-signing/v1
`+String(e||""))}function cn(e){let t=new Uint8Array(e);return crypto.getRandomValues(t),K(t)}function _e(e){return Uint8Array.from(e).reverse()}function me(e,t){let n=new Uint8Array(e.length+t.length);return n.set(e),n.set(t,e.length),n}async function fe(e){return new Uint8Array(await crypto.subtle.digest("SHA-256",e))}function ln(e,t){let n=t;for(let a=15;a>=0&&n;a--){let r=e[a]+(n&255);e[a]=r&255,n=Math.floor(n/256)+(r>>>8)}}var rt=class{keyPromise;counter;spare=new Uint8Array;constructor(t,n){if(t.length!==32||n.length!==16)throw new Error("bad AES material");this.keyPromise=crypto.subtle.importKey("raw",t,"AES-CTR",!1,["encrypt"]),this.counter=new Uint8Array(n)}async crypt(t){let n=new Uint8Array(t.length),a=0;if(this.spare.length){let r=Math.min(this.spare.length,t.length);for(let l=0;l<r;l++)n[l]=t[l]^this.spare[l];this.spare=this.spare.subarray(r),a=r}if(a<t.length){let r=t.length-a,l=Math.ceil(r/16),o=new Uint8Array(l*16),i=await this.keyPromise,s=new Uint8Array(await crypto.subtle.encrypt({name:"AES-CTR",counter:this.counter,length:128},i,o));ln(this.counter,l);for(let c=0;c<r;c++)n[a+c]=t[a+c]^s[c];r<s.length&&(this.spare=s.subarray(r))}return n}};function ot(e){return/^(?:[0-9a-f]{32}|dd[0-9a-f]{32})$/.test(String(e||"").trim().toLowerCase())}function dn(e){let t=String(e||"").trim().toLowerCase();if(/^[0-9a-f]{32}$/.test(t))return{bridge:gt(t),inner:gt(t),mode:"plain"};if(/^dd[0-9a-f]{32}$/.test(t))return{bridge:gt(t),inner:gt(t.slice(2)),mode:"dd"};throw new Error("secret must be 32 hex chars, optionally prefixed with dd")}function pn(e){let t=new DataView(e.buffer,e.byteOffset,e.byteLength),n=t.getUint32(0,!0);return e[0]===239||n===1145128264||n===1414745936||n===542393671||n===4008636142||n===3722304989||t.getUint32(4,!0)===0}async function un(e,t){if(e.length!==64)throw new Error("bad handshake length");let n=e.subarray(8,56),a=_e(n),r=await fe(me(n.subarray(0,32),t)),l=new rt(r,n.subarray(32,48)),o=await fe(me(a.subarray(0,32),t)),i=new rt(o,a.subarray(32,48)),s=await l.crypt(e),c=new DataView(s.buffer,s.byteOffset,s.byteLength),d=c.getUint32(56,!0),p=c.getInt16(60,!0);if(!an.has(d)||!ye[Math.abs(p)])throw new Error("invalid handshake");return{tag:d,dcId:p,clientDecrypt:l,clientEncrypt:i}}async function gn(e,t){let n;do n=new Uint8Array(64),crypto.getRandomValues(n);while(pn(n));let a=new DataView(n.buffer);a.setUint32(56,e,!0),a.setInt16(60,t,!0),n[62]=n[63]=0;let r=n.subarray(8,56),l=_e(r),o=new rt(r.subarray(0,32),r.subarray(32,48)),i=new rt(l.subarray(0,32),l.subarray(32,48)),s=await o.crypt(n),c=new Uint8Array(n);return c.set(s.subarray(56),56),{wire:c,encrypt:o,decrypt:i}}async function mn(e,t,n){if(!ot(n))return!1;let a=gt(String(n).trim().toLowerCase()),r=at.encode(`tdesktop-web-proxy-bridge-v1
`+t),l=K(await At(a,r));return Wt(e,l)}async function fn(e){let t=K(at.encode(JSON.stringify({exp:Math.floor(Date.now()/1e3)+300,n:cn(16)}))),n=K(await At(Jt(e),at.encode(t)));return`${t}.${n}`}async function hn(e,t){let n=String(e||"").split(".");if(n.length!==2)return!1;let[a,r]=n,l=K(await At(Jt(t),at.encode(a)));if(!Wt(r,l))return!1;try{let o=JSON.parse(en.decode(we(a)));return Number.isInteger(o.exp)&&o.exp>=Math.floor(Date.now()/1e3)}catch{return!1}}function Ae(e,t,n){let a=at.encode(`twp-cf/session-token/v1
`+e+`
`),r=new Uint8Array(a.length+t.length);return r.set(a),r.set(t,a.length),At(Jt(n),r)}async function bn(e,t){let n=crypto.getRandomValues(new Uint8Array(16)),a=await Ae(e,n,t),r=new Uint8Array(32);return r.set(n),r.set(a.subarray(0,16),16),K(r)}async function ke(e,t,n){if(!/^[A-Za-z0-9_-]{43}$/.test(t||""))return!1;let a=we(t);if(K(a)!==t)return!1;let r=await Ae(e,a.subarray(0,16),n);return Wt(K(a.subarray(16)),K(r.subarray(0,16)))}async function yn(e){if(!e.body)return new Uint8Array;let t=e.body.getReader(),n=new Uint8Array(9),a=0;try{for(;;){let{value:r,done:l}=await t.read();if(l)return n.subarray(0,a);if(a+r.length>n.length)return await t.cancel(),new Uint8Array;n.set(r,a),a+=r.length}}finally{try{t.releaseLock()}catch{}}}function xn(e){try{let t=ve(e);return t.length===1&&t[0].type===N.HELLO&&t[0].streamId===0&&t[0].payload.length===1&&t[0].payload[0]===1}catch{return!1}}function z(e){return String(e||"").trim().toLowerCase().replace(/\.$/,"")}function vn(e,t,n){return!e.searchParams.has("server")||!e.searchParams.has("secret")?!1:z(e.searchParams.get("server")||"")===z(t)&&e.searchParams.get("secret")===String(n||"")}function wn(e){if(!e.searchParams.has("bridge"))return null;let t=e.searchParams.get("bridge")||"";return/^[A-Za-z0-9_-]{43}$/.test(t)&&e.search===`?bridge=${t}`?t:null}function Ft(e,t,n,a){return new Promise((r,l)=>{let o,i=!1,s=(d,p)=>{i||(i=!0,clearTimeout(o),t.removeEventListener("abort",c),d(p))},c=()=>s(l,new Error("stream closed"));if(Promise.resolve(e).then(d=>s(r,d),d=>s(l,d)),t.aborted)return c();t.addEventListener("abort",c,{once:!0}),o=setTimeout(()=>s(l,new Error(a)),n)})}function q(){return new Response("<!doctype html><meta charset=utf-8><title>Not found</title><h1>Not found</h1>",{status:404,headers:{"Content-Type":"text/html; charset=utf-8","Cache-Control":"no-store"}})}function R(e,t=200){return new Response(JSON.stringify(e),{status:t,headers:{"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store"}})}function he(e){return String(e||"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]||t)}async function kt(e,t=!1){let n=Date.now();if(!t&&y.row&&n-y.lastFetch<2e4)return y.row;let a=y.row?{...y.row}:jt();if(await T(e),e.DB)try{let r=await e.DB.prepare("SELECT name, secret, status, enabled, last_seen, traffic_total, req_total, req_today, req_date FROM telegram_proxy WHERE id = 1").first();r&&(a={...jt(),...r})}catch{}return y.row=a,y.lastFetch=n,a}async function Et(e,t=!1){let n=await kt(e,t),a=ot(n.secret)?String(n.secret).trim().toLowerCase():"",r=Number(n.enabled)===1,l=n.status||(a?"active":"not_created");return{row:n,secret:a,name:n.name||"MiLi-Telegram-Proxy",status:l,enabled:r,active:!!(a&&r&&l==="active")}}async function mt(e,t){let a={...await kt(e,!0),...t},r=Date.now();if(y.row={...a},y.lastFetch=r,y.lastStatsFetch=0,await T(e),!e.DB)return!0;try{return await e.DB.prepare(`INSERT INTO telegram_proxy (id, name, secret, status, enabled, last_seen, traffic_total, req_total, req_today, req_date, created_at, updated_at)
       VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
       ON CONFLICT(id) DO UPDATE SET
         name = excluded.name,
         secret = excluded.secret,
         status = excluded.status,
         enabled = excluded.enabled,
         last_seen = excluded.last_seen,
         updated_at = excluded.updated_at`).bind(String(a.name||""),String(a.secret||""),String(a.status||"not_created"),Number(a.enabled)?1:0,Number(a.last_seen)||0,Number(a.traffic_total)||0,Number(a.req_total)||0,Number(a.req_today)||0,String(a.req_date||""),r,r).run(),!0}catch{return!1}}function _t(e,t,n=0,a=!1){n>0&&(y.pendingBytes+=n),a&&(y.pendingReqs+=1);let r=Date.now();if(!(y.pendingBytes>=2*1024*1024||y.pendingReqs>=10||r-y.lastTrafficWrite>6e4)||y.trafficLock||!e.DB||y.pendingBytes<=0&&y.pendingReqs<=0)return;y.trafficLock=!0;let o=y.pendingBytes,i=y.pendingReqs;y.pendingBytes=0,y.pendingReqs=0,y.lastTrafficWrite=r;let s=async()=>{try{let c=new Date().toISOString().split("T")[0];await e.DB.prepare(`UPDATE telegram_proxy SET
           traffic_total = traffic_total + ?,
           req_total = req_total + ?,
           req_today = CASE WHEN req_date = ? THEN req_today + ? ELSE ? END,
           req_date = ?,
           updated_at = ?
         WHERE id = 1`).bind(o,i,c,i,i,c,Date.now()).run(),y.lastStatsFetch=0}catch{y.pendingBytes+=o,y.pendingReqs+=i}finally{y.trafficLock=!1}};t?.waitUntil?t.waitUntil(s()):s()}function zt(e,t){let n=Date.now();if(y.lastActivity=n,e.DB&&n-y.lastDbPing>15e3){y.lastDbPing=n;let a=e.DB.prepare("UPDATE telegram_proxy SET last_seen = ? WHERE id = 1").bind(n).run().catch(()=>{});t?.waitUntil&&t.waitUntil(a)}}async function _n(e,t=!1){let n=Date.now(),a=y.row||jt();if(!t&&n-y.lastStatsFetch<4e3)return y.dbStats;if(e.DB)try{let r=await e.DB.prepare("SELECT traffic_total, req_total, req_today, req_date, last_seen FROM telegram_proxy WHERE id = 1").first();if(r)return y.dbStats={traffic:Number(r.traffic_total)||0,reqTotal:Number(r.req_total)||0,reqToday:Number(r.req_today)||0,date:String(r.req_date||""),lastSeen:Number(r.last_seen)||0},y.lastStatsFetch=n,y.dbStats}catch{}return y.dbStats={traffic:Number(a.traffic_total)||0,reqTotal:Number(a.req_total)||0,reqToday:Number(a.req_today)||0,date:String(a.req_date||""),lastSeen:Number(a.last_seen)||0},y.lastStatsFetch=n,y.dbStats}async function An(e,t){let n=await Et(e,!0),a=await _n(e,!0),r=z(t.hostname),l=new Date().toISOString().split("T")[0],o=Math.max(y.lastActivity,Number(a.lastSeen)||0),i=n.active&&(y.activeSessions>0||Date.now()-o<45e3),s=a.traffic+y.pendingBytes,c=a.reqTotal+y.pendingReqs,d=(a.date===l?a.reqToday:0)+y.pendingReqs,p=n.secret?`https://t.me/webproxy?server=${encodeURIComponent(r)}&secret=${encodeURIComponent(n.secret)}`:"",u=n.secret?`${t.origin}/?server=${encodeURIComponent(r)}&secret=${encodeURIComponent(n.secret)}`:"";return{ok:!0,success:!0,configured:!!n.secret,enabled:n.enabled,active:n.active,status:n.status,name:n.name,secret:n.secret,host:r,port:443,telegramUrl:p,publicUrl:u,onlineCount:i?Math.max(1,y.activeSessions):0,trafficBytes:s,requestsToday:d,requestsTotal:c}}var Gt=class{ctx;env;ws;secret;closed=!1;countedActive;streams=new Map;closedIds=new Set;maxStreams=64;messageChain=Promise.resolve();ingressBytes=0;ingressItems=0;uplinkBytes=0;uplinkItems=0;downlinkBytes=0;downlinkItems=0;downlinkWaiters=new Set;constructor(t,n,a,r){this.ctx=t,this.env=n,this.ws=a,this.secret=dn(r).inner,this.countedActive=!!a,this.countedActive&&(y.activeSessions++,zt(n,t))}enqueueMessage(t){if(this.closed)return;zt(this.env,this.ctx);let n=t instanceof Blob?t.size:t instanceof ArrayBuffer?t.byteLength:0;if(!n||n>Ht)return this.protocolError();let a=n+U.itemCost;if(this.ingressBytes+a>U.ingressBytes||this.ingressItems>=U.ingressItems)return this.protocolError();this.ingressBytes+=a,this.ingressItems++,this.messageChain=this.messageChain.then(()=>this.onMessage(t)).catch(()=>this.protocolError()).finally(()=>{this.ingressBytes-=a,this.ingressItems--}),this.ctx.waitUntil(this.messageChain)}async onMessage(t){if(this.closed||(t instanceof Blob&&(t=await t.arrayBuffer()),this.closed))return;if(!(t instanceof ArrayBuffer)||!t.byteLength||t.byteLength>Ht)return this.protocolError();let n;try{n=ve(new Uint8Array(t))}catch{return this.protocolError()}for(let a of n){if(a.streamId===0){if(a.type!==N.PONG||a.payload.length>64)return this.protocolError()}else if(a.type===N.OPEN)this.openStream(a);else if(a.type===N.DATA)this.queueWrite(a);else if(a.type===N.WINDOW)this.addWindow(a);else if(a.type===N.CLOSE){if(a.payload.length)return this.protocolError();if(!this.streams.has(a.streamId)&&!this.closedIds.has(a.streamId))return this.protocolError();this.closeStream(a.streamId,!1)}else return this.protocolError();if(this.closed)return}}openStream(t){let n=t.streamId;if(!n||t.payload.length||this.streams.has(n)||this.closedIds.has(n))return this.protocolError();if(this.streams.size>=this.maxStreams)return this.rememberClosed(n),this.sendFrame(N.CLOSE,n);let a={id:n,socket:null,writer:null,handshake:new Uint8Array,handshakeBytes:0,handshakeTimer:setTimeout(()=>this.closeStream(n,!0),U.handshakeTimeout),receiveWindow:wt,sendCredit:wt,closed:!1,queue:[],queueHead:0,pendingBytes:0,pendingItems:0,draining:!1,abort:new AbortController,sent:[],sentHead:0,downlinkBytes:0,downlinkItems:0};this.streams.set(n,a)}queueWrite(t){let n=this.streams.get(t.streamId);if(!n)return this.closedIds.has(t.streamId)&&t.payload.length?void 0:this.protocolError();let a=t.payload.length;if(!a||a>n.receiveWindow)return this.protocolError();_t(this.env,this.ctx,a,!1);let r=a+$+U.itemCost;if(n.pendingBytes+r>U.streamBytes||n.pendingItems>=U.streamItems||this.uplinkBytes+r>U.uplinkBytes||this.uplinkItems>=U.uplinkItems)return this.closeStream(n.id,!0);n.receiveWindow-=a,n.pendingBytes+=r,n.pendingItems++,this.uplinkBytes+=r,this.uplinkItems++,n.queue.push({payload:new Uint8Array(t.payload),cost:r}),n.draining||(n.draining=!0,this.ctx.waitUntil(this.drainStream(n)))}releaseWrite(t,n){n&&(t.pendingBytes-=n.cost,t.pendingItems--,this.uplinkBytes-=n.cost,this.uplinkItems--)}async drainStream(t){try{for(;!t.closed&&!this.closed&&t.queueHead<t.queue.length;){let n=t.queue[t.queueHead];if(t.queue[t.queueHead++]=null,!!n){try{await this.writeStream(t,n.payload)}finally{this.releaseWrite(t,n)}t.queueHead===t.queue.length?(t.queue=[],t.queueHead=0):t.queueHead>=64&&(t.queue=t.queue.slice(t.queueHead),t.queueHead=0)}}}catch{this.closeStream(t.id,!0)}finally{t.draining=!1}}ensureActive(t){if(t.closed||this.closed)throw new Error("stream closed")}async writeStream(t,n){this.ensureActive(t);let a=n.length;if(!t.writer){let r=Math.min(64-t.handshake.length,n.length),l=new Uint8Array(t.handshake.length+r);if(l.set(t.handshake),l.set(n.subarray(0,r),t.handshake.length),t.handshake=l,t.handshakeBytes+=r,l.length<64)return;let o=await un(l,this.secret);this.ensureActive(t);let i=await gn(o.tag,o.dcId);this.ensureActive(t),t.handshakeTimer&&clearTimeout(t.handshakeTimer),t.handshakeTimer=null;let s=tn({hostname:ye[Math.abs(o.dcId)],port:443},{allowHalfOpen:!1});t.socket=s,Promise.resolve(s.closed).catch(()=>{}),await Ft(s.opened,t.abort.signal,U.connectTimeout,"connect timeout"),this.ensureActive(t),t.writer=s.writable.getWriter(),t.clientDecrypt=o.clientDecrypt,t.clientEncrypt=o.clientEncrypt,t.tgEncrypt=i.encrypt,t.tgDecrypt=i.decrypt,t.handshake=new Uint8Array,await Ft(t.writer.write(i.wire),t.abort.signal,U.writeTimeout,"write timeout"),this.ensureActive(t),this.ctx.waitUntil(this.readStream(t)),a=t.handshakeBytes+n.length-r,t.handshakeBytes=0,n=n.subarray(r)}for(let r=0;r<n.length;r+=$t){let l=await t.clientDecrypt.crypt(n.subarray(r,r+$t));this.ensureActive(t);let o=await t.tgEncrypt.crypt(l);this.ensureActive(t),await Ft(t.writer.write(o),t.abort.signal,U.writeTimeout,"write timeout"),this.ensureActive(t)}!t.closed&&!this.closed&&a&&(t.receiveWindow+=a,this.sendFrame(N.WINDOW,t.id,rn(a)))}addWindow(t){if(t.payload.length!==4)return this.protocolError();let n=new DataView(t.payload.buffer,t.payload.byteOffset,4).getUint32(0);if(!n)return this.protocolError();let a=this.streams.get(t.streamId);if(!a)return this.closedIds.has(t.streamId)?void 0:this.protocolError();if(n>wt-a.sendCredit)return this.protocolError();a.sendCredit+=n;let r=n;for(;r;){let l=a.sent[a.sentHead];if(!l)break;let o=Math.min(r,l.remaining);if(l.remaining-=o,r-=o,a.downlinkBytes-=o,this.downlinkBytes-=o,!l.remaining){let i=$+U.itemCost;a.downlinkBytes-=i,this.downlinkBytes-=i,a.downlinkItems--,this.downlinkItems--,a.sent[a.sentHead++]=null}}a.sentHead===a.sent.length?(a.sent=[],a.sentHead=0):a.sentHead>=64&&(a.sent=a.sent.slice(a.sentHead),a.sentHead=0),this.wakeDownlink()}downlinkRoom(t){return this.downlinkItems>=U.downlinkItems?0:Math.max(0,Math.min($t,t.sendCredit,U.downlinkBytes-this.downlinkBytes-$-U.itemCost))}async waitDownlink(t){for(;!t.closed&&!this.closed&&!this.downlinkRoom(t);)await new Promise(n=>this.downlinkWaiters.add(n));return!t.closed&&!this.closed}wakeDownlink(){let t=[...this.downlinkWaiters];this.downlinkWaiters.clear();for(let n of t)n()}async readStream(t){let n=t.socket.readable.getReader();try{for(;await this.waitDownlink(t);){let{value:a,done:r}=await n.read();if(r||t.closed||this.closed)break;let l=a instanceof Uint8Array?a:new Uint8Array(a);_t(this.env,this.ctx,l.length,!1);let o=0;for(;o<l.length&&await this.waitDownlink(t);){let i=Math.min(l.length-o,this.downlinkRoom(t));if(!i)continue;let s=i+$+U.itemCost;t.sendCredit-=i,t.sent.push({remaining:i}),t.downlinkBytes+=s,t.downlinkItems++,this.downlinkBytes+=s,this.downlinkItems++;let c=await t.tgDecrypt.crypt(l.subarray(o,o+i));this.ensureActive(t);let d=await t.clientEncrypt.crypt(c);this.ensureActive(t),this.sendFrame(N.DATA,t.id,d),o+=i}}}catch{}finally{try{await n.cancel()}catch{}try{n.releaseLock()}catch{}this.closeStream(t.id,!0)}}closeStream(t,n){let a=this.streams.get(t);if(a){this.streams.delete(t),this.rememberClosed(t),a.closed=!0,a.handshakeTimer&&clearTimeout(a.handshakeTimer),a.handshakeTimer=null,a.abort.abort();for(let r=a.queueHead;r<a.queue.length;r++)this.releaseWrite(a,a.queue[r]);a.queue=[],a.queueHead=0,a.handshake=new Uint8Array,this.downlinkBytes-=a.downlinkBytes,this.downlinkItems-=a.downlinkItems,a.downlinkBytes=0,a.downlinkItems=0,a.sent=[],a.sentHead=0,this.wakeDownlink();try{a.writer?.abort().catch(()=>{})}catch{}try{a.socket?.close()}catch{}n&&!this.closed&&this.sendFrame(N.CLOSE,t)}}rememberClosed(t){if(this.closedIds.add(t),this.closedIds.size>4096){let n=this.closedIds.values().next().value;n!==void 0&&this.closedIds.delete(n)}}sendFrame(t,n,a=new Uint8Array){if(!(this.closed||!this.ws||this.ws.readyState!==1))try{this.ws.send(xe(t,n,a))}catch{this.shutdown()}}protocolError(){this.sendFrame(N.BYE,0),this.shutdown()}shutdown(){if(!this.closed){this.closed=!0,this.countedActive&&(this.countedActive=!1,y.activeSessions=Math.max(0,y.activeSessions-1));for(let t of[...this.streams.keys()])this.closeStream(t,!1);this.wakeDownlink();try{this.ws?.close(1e3,"session closed")}catch{}this.ws=null}}};function kn(e,t){let n=btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(18)))),a=JSON.stringify({origin:`https://${e}`,bootstrap:t,batchLimit:Ht,maxPendingItems:1024,connectTimeout:15e3}),r=`<!doctype html>
<html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>MiLi Web Proxy</title></head>
<body><main><h1>Connection bridge</h1><p>This page is opened by a compatible Telegram client.</p></main>
<script nonce="${n}">
(()=>{
'use strict';
const cfg=${a};
let port=null,sessionToken='',socket=null,creating=false,closed=false;
const pending=[];let pendingBytes=0;
const bootstrapAbort=new AbortController();let connectTimer=null;
const fragment=new URLSearchParams(location.hash.slice(1));
const nonce=fragment.get('android')||'';
history.replaceState(null,'','/');
function status(state){try{port&&port.postMessage({t:'status',state})}catch(e){}}
function splitFrames(buffer){
 const input=new Uint8Array(buffer);let off=0,count=0,out=[];
 while(off<input.length){
  if(++count>4096||input.length-off<8)throw Error('bad frame');
  const view=new DataView(input.buffer,input.byteOffset+off,8);const len=view.getUint32(4);
  if(len>1048576||off+8+len>input.length)throw Error('bad frame');
  out.push(buffer.slice(off,off+8+len));off+=8+len;
 }
 if(!out.length)throw Error('empty');return out;
}
function sendToApp(buffer){for(const frame of splitFrames(buffer))port.postMessage(frame,[frame]);}
function fail(){if(closed)return;status('failed');close(false)}
async function createSession(hello){
 try{
  const response=await fetch(cfg.origin+'/api/v1/session',{method:'POST',headers:{Authorization:'Bearer '+cfg.bootstrap,'Content-Type':'application/octet-stream','X-Carrier-Mode':'websocket'},body:hello,mode:'same-origin',redirect:'error',cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',signal:bootstrapAbort.signal});
  if(!response.ok||response.headers.get('X-Carrier-Mode')!=='websocket')throw Error('session');
  sessionToken=response.headers.get('X-Session-Token')||'';
  if(!/^[A-Za-z0-9_-]{43}$/.test(sessionToken))throw Error('token');
  const welcome=await response.arrayBuffer();
  if(closed)return;
  if(welcome.byteLength!==8||new Uint8Array(welcome)[0]!==0x11||new Uint8Array(welcome).slice(1).some(v=>v!==0))throw Error('welcome');
  sendToApp(welcome);
  if(!closed)openSocket();
 }catch(e){fail()}
}
function openSocket(){
 const target=cfg.origin.replace(/^https:/,'wss:')+'/api/v1/ws';
 socket=new WebSocket(target,'tproxy-v1.'+sessionToken);socket.binaryType='arraybuffer';
 socket.onopen=()=>{
  if(closed)return;clearTimeout(connectTimer);connectTimer=null;status('connected');
  try{for(const data of pending){if(socket.bufferedAmount+data.byteLength>cfg.batchLimit)return fail();socket.send(data)}}catch(e){return fail()}
  pending.length=0;pendingBytes=0;
 };
 socket.onmessage=e=>{if(closed)return;if(!(e.data instanceof ArrayBuffer)||!e.data.byteLength||e.data.byteLength>cfg.batchLimit)return fail();try{sendToApp(e.data)}catch(err){return fail()}};
 socket.onerror=()=>{};socket.onclose=()=>{if(!closed)fail()};
}
function fromApp(data){
 if(closed)return;
 if(data instanceof ArrayBuffer){
  if(!data.byteLength||data.byteLength>cfg.batchLimit)return fail();
  try{splitFrames(data)}catch(err){return fail()}
  if(!creating){creating=true;connectTimer=setTimeout(fail,cfg.connectTimeout);createSession(data);return}
  if(!sessionToken||!socket||socket.readyState!==WebSocket.OPEN){if(pending.length>=cfg.maxPendingItems||pendingBytes+data.byteLength>cfg.batchLimit)return fail();pending.push(data);pendingBytes+=data.byteLength;return}
  if(socket.bufferedAmount+data.byteLength>cfg.batchLimit)return fail();
  try{socket.send(data)}catch(err){fail()}
 }else if(data&&data.t==='close')close(true);
}
function activate(next){port=next;port.onmessage=e=>fromApp(e.data);port.start&&port.start();status('connecting')}
const native=globalThis.TelegramWebProxy;
if(/^[A-Za-z0-9_-]{43}$/.test(nonce)&&native&&typeof native.postMessage==='function'){
 const adapter={onmessage:null,start(){},close(){native.onmessage=null},postMessage(value){
  if(value instanceof ArrayBuffer){for(const frame of splitFrames(value))native.postMessage(frame)}
  else native.postMessage(JSON.stringify(value));
 }};
 native.onmessage=e=>{let d=e.data;if(typeof d==='string'){try{d=JSON.parse(d)}catch(err){return}}adapter.onmessage&&adapter.onmessage({data:d})};
 activate(adapter);native.postMessage(JSON.stringify({t:'tproxy-android-init',v:1,nonce}));
}
addEventListener('message',e=>{
 if(closed||port||e.source!==parent||!e.data||e.data.t!=='tproxy-init'||e.data.v!==1||e.ports.length!==1)return;
 try{const u=new URL(e.origin);if(u.protocol!=='http:'||u.hostname!=='127.0.0.1'||!u.port)return}catch(err){return}
 activate(e.ports[0]);
});
function close(notify){if(closed)return;closed=true;clearTimeout(connectTimer);connectTimer=null;bootstrapAbort.abort();pending.length=0;pendingBytes=0;try{socket&&socket.close()}catch(e){}if(notify&&sessionToken)fetch(cfg.origin+'/api/v1/session',{method:'DELETE',headers:{Authorization:'Bearer '+sessionToken},keepalive:true,mode:'same-origin',redirect:'error',cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer'}).catch(()=>{});try{port&&port.close()}catch(e){}}
addEventListener('pagehide',()=>close(true),{once:true});
})();
<\/script></body></html>`;return new Response(r,{headers:{"Content-Type":"text/html; charset=utf-8","Cache-Control":"no-store","Content-Security-Policy":`default-src 'none'; script-src 'nonce-${n}'; connect-src https://${e} wss://${e}; style-src 'none'; img-src 'none'; object-src 'none'; worker-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors http://127.0.0.1:*; sandbox allow-same-origin allow-scripts`,"Referrer-Policy":"no-referrer","X-Content-Type-Options":"nosniff","Permissions-Policy":"camera=(), microphone=(), geolocation=()"}})}function En(e,t,n){let a=he(z(e)),r=String(t||"").replace(/[^0-9a-f]/gi,"").toLowerCase(),l=he(n||"MiLi-Telegram-Proxy"),o=`https://t.me/webproxy?server=${encodeURIComponent(z(e))}&secret=${encodeURIComponent(r)}`,i=`<!doctype html><html lang="fa" dir="rtl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow">
<meta name="theme-color" content="#000000">
<title>${l} | MiLi WebProxy</title><style>
:root{color-scheme:dark;--bg:#000000;--panel:#050f08;--line:#143d24;--neon:#00ff66;--text:#e8f5ec;--muted:#7a9984}
*{box-sizing:border-box}html,body{margin:0;min-height:100vh;background:var(--bg);color:var(--text);font:14px/1.65 Vazirmatn,system-ui,sans-serif}
.wrap{width:min(580px,calc(100% - 24px));margin:0 auto;padding:28px 0 40px}
.top{display:flex;justify-content:space-between;align-items:center;gap:14px;margin-bottom:18px;padding:14px 16px;background:var(--panel);border:1px solid var(--line);border-radius:16px}
.brand{display:flex;gap:12px;align-items:center}
.mark{width:40px;height:40px;display:grid;place-items:center;border-radius:12px;background:#081c0f;color:var(--neon)}
.mark svg{width:22px;height:22px}
.brand h1{font-size:15px;margin:0;font-weight:700}.brand p{font-size:12px;color:var(--muted);margin:2px 0 0}
.state{display:flex;align-items:center;gap:6px;color:var(--neon);font-size:12px;font-weight:600}
.state i{width:8px;height:8px;border-radius:50%;background:var(--neon);box-shadow:0 0 10px var(--neon)}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.card{background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:14px 16px}
.wide{grid-column:1/-1}.label{font-size:12px;color:var(--muted);margin-bottom:6px}
.value{font-size:13px;word-break:break-all;direction:ltr;text-align:left;font-family:ui-monospace,Menlo,monospace}
.row{display:flex;gap:8px;align-items:center}.row .value{flex:1;min-width:0}
.btn{height:38px;border:1px solid var(--line);background:#07170d;color:var(--text);border-radius:10px;padding:0 14px;font:600 12.5px Vazirmatn,system-ui,sans-serif;cursor:pointer;text-decoration:none;display:inline-flex;align-items:center;justify-content:center;gap:8px;transition:transform .16s,border-color .2s,box-shadow .2s}
.btn:hover{border-color:var(--neon)}.btn:active{transform:scale(.97)}
.btn.primary{background:var(--neon);border-color:var(--neon);color:#021208;box-shadow:0 0 18px rgba(0,255,102,.42);animation:pulse 2.2s infinite}
@keyframes pulse{0%,100%{box-shadow:0 0 12px rgba(0,255,102,.38)}50%{box-shadow:0 0 24px rgba(0,255,102,.72)}}
.actions{display:flex;gap:10px;flex-wrap:wrap;margin-top:14px}
.footer{text-align:center;color:var(--muted);font-size:11px;margin-top:22px}
</style></head><body><main class="wrap">
<header class="top"><div class="brand"><div class="mark"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4 20-7z"/></svg></div><div><h1>${l}</h1><p>Telegram MTProto WebProxy</p></div></div><div class="state"><i></i>Online</div></header>
<section class="grid">
<div class="card"><div class="label">Host</div><div class="value">${a}</div></div>
<div class="card"><div class="label">Port</div><div class="value">443</div></div>
<div class="card wide"><div class="label">Secret</div><div class="row"><div class="value" id="secret">${r}</div><button class="btn" onclick="copyText('${r}',this)">Copy</button></div></div>
<div class="card wide"><div class="label">Telegram WebProxy Link</div><div class="row"><div class="value">${o}</div><button class="btn" onclick="copyText('${o}',this)">Copy Link</button></div>
<div class="actions"><button class="btn primary" id="openProxy">Connect in Telegram</button><a class="btn" href="/healthz">Health Check</a></div></div>
</section>
<div class="footer">${l} \xB7 MiLiOS Edge</div></main>
<script>const tg=${JSON.stringify(o)};document.getElementById("openProxy").onclick=function(){location.href=tg};function copyText(v,b){if(!v)return;var done=function(){var o=b.textContent;b.textContent="Copied";setTimeout(function(){b.textContent=o},1200)};if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(v).then(done).catch(function(){})}else{var a=document.createElement("textarea");a.value=v;a.style.position="fixed";a.style.opacity="0";document.body.appendChild(a);a.select();try{document.execCommand("copy");done()}catch(e){}a.remove()}}<\/script>
</body></html>`;return new Response(i,{status:200,headers:{"Content-Type":"text/html; charset=utf-8","Cache-Control":"no-store"}})}async function Ee(e,t,n){let a=n.pathname;if(a!=="/"&&a!=="/healthz")return null;let r=await Et(t);if(!r.active)return null;let l=z(n.hostname);if(a==="/healthz")return e.method!=="GET"&&e.method!=="HEAD"?null:R({ok:!0,carrier:"websocket",relay:"direct-telegram-dc",name:r.name},200);if(e.method!=="GET"&&e.method!=="HEAD")return null;let o=wn(n);if(o){if(!await mn(o,l,r.secret))return q();let i=await fn(r.secret);return kn(l,i)}return vn(n,l,r.secret)?En(l,r.secret,r.name):null}async function Se(e,t,n,a){let r=await Et(t);if(!r.active)return q();_t(t,n,0,!0);let l=z(a.hostname),i=(e.headers.get("Sec-WebSocket-Protocol")||"").split(",").map(g=>g.trim()).find(g=>g.startsWith("tproxy-v1.")),s=i?i.slice(10):"";if(!s||!await ke(l,s,r.secret))return q();let c=new WebSocketPair,d=c[0],p=c[1];p.accept();let u=new Gt(n,t,p,r.secret);return p.addEventListener("message",g=>u.enqueueMessage(g.data)),p.addEventListener("close",()=>u.shutdown()),p.addEventListener("error",()=>u.shutdown()),new Response(null,{status:101,webSocket:d,headers:i?{"Sec-WebSocket-Protocol":i}:{}})}async function Te(e,t,n,a){let r=await Et(t);if(!r.active)return q();let l=z(a.hostname);if(e.method==="DELETE"){let u=e.headers.get("Authorization")||"",g=u.startsWith("Bearer ")?u.slice(7):"";return await ke(l,g,r.secret)?new Response(null,{status:204,headers:{"Cache-Control":"no-store"}}):q()}let o=e.headers.get("Content-Type")||"";if(e.method!=="POST"||!/^application\/octet-stream(?:\s*;.*)?$/i.test(o)||e.headers.has("Cookie"))return q();let i=e.headers.get("Authorization")||"",s=i.startsWith("Bearer ")?i.slice(7):"";if(!s||!await hn(s,r.secret))return q();let c=await yn(e);if(!xn(c))return q();let d=await bn(l,r.secret);zt(t,n),_t(t,n,0,!0);let p=xe(N.WELCOME,0);return new Response(p.buffer,{status:200,headers:{"Cache-Control":"no-store","Content-Type":"application/octet-stream","X-Session-Token":d,"X-Carrier-Mode":"websocket","X-Down-Cursor":"0"}})}async function Ce(e,t,n,a){if(a==="status"&&e.method==="GET")return R(await An(t,n));if(a==="save"&&e.method==="POST"){let r=await e.json().catch(()=>({})),l=String(r.name||"").trim().slice(0,60)||"MiLi-Telegram-Proxy",o=String(r.secret||"").trim().toLowerCase();if(o||(o=sn(16)),!ot(o))return R({ok:!1,success:!1,error:"Secret must be 32 hex chars (optionally prefixed with dd)"},400);if(!await mt(t,{name:l,secret:o,status:"active",enabled:1}))return R({ok:!1,success:!1,error:"Database write failed"},500);let s=z(n.hostname);return R({ok:!0,success:!0,name:l,secret:o,host:s,port:443,telegramUrl:`https://t.me/webproxy?server=${encodeURIComponent(s)}&secret=${encodeURIComponent(o)}`,publicUrl:`${n.origin}/?server=${encodeURIComponent(s)}&secret=${encodeURIComponent(o)}`})}if(a==="update-secret"&&e.method==="POST"){let r=await e.json().catch(()=>({})),l=String(r.secret||"").trim().toLowerCase();if(!ot(l))return R({ok:!1,success:!1,error:"Secret must be 32 hex chars (optionally prefixed with dd)"},400);if(!await mt(t,{secret:l}))return R({ok:!1,success:!1,error:"Database write failed"},500);let i=z(n.hostname);return R({ok:!0,success:!0,secret:l,telegramUrl:`https://t.me/webproxy?server=${encodeURIComponent(i)}&secret=${encodeURIComponent(l)}`,publicUrl:`${n.origin}/?server=${encodeURIComponent(i)}&secret=${encodeURIComponent(l)}`})}if(a==="toggle"&&e.method==="POST"){let l=!!(await e.json().catch(()=>({}))).enabled;return await mt(t,{enabled:l?1:0,status:l?"active":"stopped"})?R({ok:!0,success:!0,enabled:l,status:l?"active":"stopped"}):R({ok:!1,success:!1,error:"Database write failed"},500)}if(a==="reset-stats"&&e.method==="POST"){if(y.pendingBytes=0,y.pendingReqs=0,y.lastStatsFetch=0,y.dbStats={traffic:0,reqTotal:0,reqToday:0,date:"",lastSeen:y.lastActivity},y.row&&(y.row.traffic_total=0,y.row.req_total=0,y.row.req_today=0,y.row.req_date=""),t.DB)try{await t.DB.prepare("UPDATE telegram_proxy SET traffic_total = 0, req_total = 0, req_today = 0, req_date = '', updated_at = ? WHERE id = 1").bind(Date.now()).run()}catch{}return R({ok:!0,success:!0})}if(a==="delete"&&e.method==="POST"){if(t.DB)try{await t.DB.prepare("DELETE FROM telegram_proxy WHERE id = 1").run()}catch{}return y.row=null,y.lastFetch=0,y.lastStatsFetch=0,y.activeSessions=0,y.lastActivity=0,y.pendingBytes=0,y.pendingReqs=0,y.dbStats={traffic:0,reqTotal:0,reqToday:0,date:"",lastSeen:0},R({ok:!0,success:!0})}return R({ok:!1,success:!1,error:"Telegram proxy route not found"},404)}var st=()=>atob("aHR0cHM6Ly9yYXcuZ2l0aHVidXNlcmNvbnRlbnQuY29tL3BhbmVsLXpldXMvWi1FLVUtUy9tYWluLw=="),Y={miliTaggedProxies:`https://raw.githubusercontent.com/${["milad","jahani","/MiLi","-Panel"].join("")}/main/data/proxy-ips-tagged.txt`,miliCleanProxies:`https://raw.githubusercontent.com/${["milad","jahani","/MiLi","-Panel"].join("")}/main/data/proxy-ips-clean.txt`,proxyAtlasCountry:e=>`https://raw.githubusercontent.com/aradava/proxy-atlas/refs/heads/main/results/countries/${e.toUpperCase()}/all.txt`,cfnewCountry:e=>`https://raw.githubusercontent.com/byJoey/cfnew-ipdb/main/country/${e.toUpperCase()}.txt`,mirrorCountryProxy:e=>`${st()}proxy/${e.toUpperCase()}.txt`,mirrorCountryVip:e=>`${st()}proxy_vip/${e.toUpperCase()}.txt`,ipv4Clean:()=>[`${st()}ips.txt`,"https://bestcf.pages.dev/vps789/top10.txt","https://raw.githubusercontent.com/ymyuuu/IPDB/main/bestcf.txt","https://raw.githubusercontent.com/ymyuuu/IPDB/main/BestCF/bestcfv4.txt"],ipv6Clean:()=>[`${st()}ip6.txt`,"https://raw.githubusercontent.com/ymyuuu/IPDB/main/BestCF/bestcfv6.txt","https://raw.githubusercontent.com/XIU2/CloudflareSpeedTest/master/ipv6.txt"],proxyIpGlobal:()=>[`${st()}proxy/ALL.txt`,`https://raw.githubusercontent.com/${["milad","jahani","/MiLi","-Panel"].join("")}/main/data/proxy-ips-tagged.txt`,"https://raw.githubusercontent.com/ymyuuu/IPDB/main/BestProxy/bestproxy.txt","https://raw.githubusercontent.com/ymyuuu/IPDB/main/BestProxy/bestproxy&country.txt","https://raw.githubusercontent.com/ymyuuu/IPDB/main/proxy.txt","https://raw.githubusercontent.com/byJoey/cfnew-ipdb/main/all.txt"],edgeDomains:()=>[`${st()}dom.txt`,"https://raw.githubusercontent.com/qwer-search/bestip/refs/heads/main/kejilandbestip.txt"],socks5Repos:()=>["https://sunny9577.github.io/proxy-scraper/generated/socks5_proxies.txt","https://raw.githubusercontent.com/TheSpeedX/PROXY-List/master/socks5.txt","https://raw.githubusercontent.com/monosans/proxy-list/main/proxies/socks5.txt","https://sunny9577.github.io/proxy-scraper/generated/http_proxies.txt"]},St=[{host:"www.speedtest.net",port:443,label:"Speedtest"},{host:"icook.hk",port:443,label:"iCook"},{host:"time.is",port:443,label:"TimeIS"},{host:"cloudflare.182682.xyz",port:443,label:"CF-Edge-1"},{host:"bestcf.top",port:443,label:"BestCF"},{host:"speed.marisalnc.com",port:443,label:"Marisa"},{host:"cf.090227.xyz",port:443,label:"CF-Edge-2"},{host:"cf.0sm.com",port:443,label:"CF-Edge-3"},{host:"cloudflare.9jy.cc",port:443,label:"CF-Edge-4"},{host:"cfip.1323123.xyz",port:443,label:"CF-Edge-5"},{host:"cdn.2020111.xyz",port:443,label:"CF-Edge-6"},{host:"cf.877771.xyz",port:443,label:"CF-Edge-7"},{host:"cdn.tzpro.xyz",port:443,label:"CF-Edge-8"},{host:"freeyx.cloudflare88.eu.org",port:443,label:"CF-Edge-9"},{host:"cf.zerone-cdn.pp.ua",port:443,label:"CF-Edge-10"},{host:"cloudflare-ip.mofashi.ltd",port:443,label:"CF-Edge-11"},{host:"cname.xirancdn.us",port:443,label:"CF-Edge-12"},{host:"cfip.cfcdn.vip",port:443,label:"CF-Edge-13"},{host:"104.16.132.229",port:443,label:"Anycast-1"},{host:"104.16.133.229",port:443,label:"Anycast-2"},{host:"104.17.147.22",port:443,label:"Anycast-3"},{host:"104.17.148.22",port:443,label:"Anycast-4"},{host:"104.18.21.226",port:443,label:"Anycast-5"},{host:"104.18.22.226",port:443,label:"Anycast-6"},{host:"104.19.240.93",port:443,label:"Anycast-7"},{host:"104.21.16.1",port:443,label:"Anycast-8"},{host:"104.22.4.1",port:443,label:"Anycast-9"},{host:"104.24.10.1",port:443,label:"Anycast-10"},{host:"104.26.10.228",port:443,label:"Anycast-11"},{host:"104.26.11.228",port:443,label:"Anycast-12"},{host:"162.159.135.42",port:443,label:"Anycast-13"},{host:"162.159.136.42",port:443,label:"Anycast-14"},{host:"162.159.137.42",port:443,label:"Anycast-15"},{host:"162.159.138.42",port:443,label:"Anycast-16"},{host:"172.64.147.1",port:443,label:"Anycast-17"},{host:"172.64.155.1",port:443,label:"Anycast-18"},{host:"172.67.1.1",port:443,label:"Anycast-19"},{host:"172.67.68.1",port:443,label:"Anycast-20"},{host:"188.114.96.3",port:443,label:"Anycast-21"},{host:"188.114.97.3",port:443,label:"Anycast-22"},{host:"188.114.98.3",port:443,label:"Anycast-23"},{host:"188.114.99.3",port:443,label:"Anycast-24"}],Sn=["[2606:4700:3030::6815:1001]","[2606:4700:3031::6815:2001]","[2606:4700:3032::6815:3001]","[2606:4700:3033::ac43:8001]","[2606:4700:3034::ac43:9001]","[2606:4700:3035::ac43:a001]","[2606:4700:3036::ac43:b001]","[2606:4700:3037::ac43:c001]","[2606:4700:10::6816:401]","[2606:4700:10::6816:501]","[2606:4700:10::ac43:101]","[2606:4700::6810:84e5]","[2606:4700::6810:85e5]","[2606:4700::6811:9316]","[2606:4700::6811:9416]","[2606:4700:4700::1111]","[2606:4700:4700::1001]","[2a06:98c1:3120::1]","[2a06:98c1:3121::1]","[2a06:98c1:3122::1]"],ft=St.filter(e=>/[a-z]/i.test(e.host)).map(e=>e.host),Ie=[{domain:_m("UHJveHlJUC5ERS5DTUxpdXNzc3MubmV0"),region:"DE"},{domain:_m("UHJveHlJUC5OTC5DTUxpdXNzc3MubmV0"),region:"NL"},{domain:_m("UHJveHlJUC5VUy5DTUxpdXNzc3MubmV0"),region:"US"},{domain:_m("UHJveHlJUC5HQi5DTUxpdXNzc3MubmV0"),region:"GB"},{domain:_m("UHJveHlJUC5GSS5DTUxpdXNzc3MubmV0"),region:"FI"},{domain:_m("UHJveHlJUC5GUi5DTUxpdXNzc3MubmV0"),region:"FR"},{domain:_m("UHJveHlJUC5TRS5DTUxpdXNzc3MubmV0"),region:"SE"},{domain:_m("UHJveHlJUC5TRy5DTUxpdXNzc3MubmV0"),region:"SG"},{domain:_m("UHJveHlJUC5KUC5DTUxpdXNzc3MubmV0"),region:"JP"},{domain:_m("UHJveHlJUC5ISy5DTUxpdXNzc3MubmV0"),region:"HK"},{domain:_m("UHJveHlJUC5LUi5DTUxpdXNzc3MubmV0"),region:"KR"},{domain:_m("UHJveHlJUC5DTUxpdXNzc3MubmV0"),region:"Global"},{domain:"bpb.yousef.isegaro.com",region:"BPB"},{domain:"cdn-all.xn--b6gac.eu.org",region:"Multi"}],Tt=[{name:`${["v2","ray","NG"].join("")}`,platform:"Android",url:`https://github.com/2dust/${["v2","ray","NG"].join("")}/releases/latest`},{name:_m("SGlkZGlmeQ=="),platform:"Android / Win / Mac / iOS",url:_m("aHR0cHM6Ly9naXRodWIuY29tL2hpZGRpZnkvaGlkZGlmeS1hcHAvcmVsZWFzZXMvbGF0ZXN0")},{name:"Happ Proxy",platform:"Android / iOS / Win",url:"https://github.com/Happ-proxy/happ-android/releases/latest"},{name:`${["v2","ray","N"].join("")}`,platform:"Windows",url:`https://github.com/2dust/${["v2","ray","N"].join("")}/releases/latest`},{name:_m("RmxDbGFzaA=="),platform:"Android / Desktop",url:_m("aHR0cHM6Ly9naXRodWIuY29tL2NoZW4wODIwOS9GbENsYXNoL3JlbGVhc2Vz")},{name:"Streisand",platform:"iOS",url:"https://apps.apple.com/us/app/streisand/id6450534064"},{name:"Karing",platform:"Cross-Platform",url:"https://github.com/KaringX/karing/releases/latest"}],Vt=/^(\d{1,3}\.){3}\d{1,3}(:\d{1,5})?$/,Tn=/^[0-9a-fA-F:]+$/,Pe=/^(?![0-9.]+$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/,Ue=/^(\d{1,3}\.){3}\d{1,3}:\d{1,5}$/;function Cn(e,t){let n=e.trim().replace(/^socks5:\/\//i,"").replace(/^https?:\/\//i,"");if(!n||n.includes("/"))return null;if(t==="ipv4")return!Vt.test(n)||n.split(":")[0].split(".").map(Number).some(i=>i<0||i>255)?null:n;if(t==="ipv6"){let l=n,o="";if(l.startsWith("[")){let i=l.indexOf("]");if(i<2)return null;let s=l.slice(i+1);s.startsWith(":")&&(o=s),l=l.slice(1,i)}return!l.includes(":")||l.length<4||!Tn.test(l)?null:`[${l}]${o}`}if(t==="domain"){let l=n.split(":")[0].toLowerCase();return Pe.test(l)?l:null}if(t==="socks5")return Ue.test(n)?n:null;if(Ue.test(n))return n;if(Vt.test(n))return n.includes(":")?n:`${n}:443`;let[a,r]=n.split(":");return Pe.test(a)?r?`${a}:${r}`:`${a}:443`:null}async function X(e,t="DE",n=40){let a=t.toUpperCase(),r=[];e==="proxy"?(a!=="AUTO"&&a!=="ALL"&&(r.push({url:Y.mirrorCountryVip(a),label:"Mirror-VIP"}),r.push({url:Y.mirrorCountryProxy(a),label:"Mirror-Country"}),r.push({url:Y.proxyAtlasCountry(a),label:"ProxyAtlas"}),r.push({url:Y.cfnewCountry(a),label:"CFNew-IPDB"})),Y.proxyIpGlobal().forEach((s,c)=>r.push({url:s,label:`ProxyPool-${c+1}`}))):e==="ipv4"?Y.ipv4Clean().forEach((s,c)=>r.push({url:s,label:`CleanIPv4-${c+1}`})):e==="ipv6"?Y.ipv6Clean().forEach((s,c)=>r.push({url:s,label:`CleanIPv6-${c+1}`})):e==="socks5"?Y.socks5Repos().forEach((s,c)=>r.push({url:s,label:`SOCKS5-${c+1}`})):Y.edgeDomains().forEach((s,c)=>r.push({url:s,label:`EdgeDomains-${c+1}`}));let l=new Set,o=[],i=0;if(e==="domain")for(let s of ft)l.add(s),o.push({address:s,country:"EDGE",source:"MiLi-Curated",kind:"domain"});for(let s of r){if(o.length>=n)break;i++;try{let c=await fetch(s.url,{headers:{"User-Agent":"MiLi-Scanner/4.0"}});if(!c.ok)continue;let p=(await c.text()).split(/\r?\n/),u=p.length>200?Math.max(1,Math.floor(p.length/(n*2))):1;for(let g=0;g<p.length&&o.length<n;g+=u){let f=(p[g]||"").trim();if(!f||f.startsWith("#")||s.label==="ProxyPool-2"&&a!=="AUTO"&&a!=="ALL"&&!f.toUpperCase().includes(`#${a}`))continue;let h=f.split("#"),w=h[0].split(/[\s,|]/)[0].trim(),_=Cn(w,e);if(!_||l.has(_))continue;l.add(_);let v=(h[1]||"").trim().toUpperCase().slice(0,2),b=e==="proxy"&&/^[A-Z]{2}$/.test(v)?v:a;o.push({address:_,country:b,source:s.label,kind:e})}}catch{}}if(e==="ipv4"&&o.length<10)for(let s of St){if(o.length>=n)break;Vt.test(s.host)&&!l.has(s.host)&&(l.add(s.host),o.push({address:s.host,country:"CF",source:"MiLi-BuiltIn",kind:"ipv4"}))}else if(e==="ipv6"&&o.length<10)for(let s of Sn){if(o.length>=n)break;l.has(s)||(l.add(s),o.push({address:s,country:"CF",source:"MiLi-IPv6",kind:"ipv6"}))}return{items:o.slice(0,n),sourcesChecked:i}}var Le="mili_session",L={multi:{prefix:"multi",limit_gb:0,days:0,protocol:"both",country:"MULTI:DE,NL,FI,GB,US,FR,SG,TR",ports:"443,2053,2083,2087,2096,8443",fragment_enabled:0,extra_cfg:{fp:"chrome",alpn:"http/1.1",node_count:48},note:"\u0646\u0627\u0645\u062D\u062F\u0648\u062F \xB7 \u0686\u0646\u062F\u0644\u0648\u06A9\u06CC\u0634\u0646 \u06F8 \u06A9\u0634\u0648\u0631"},edge:{prefix:"edge",limit_gb:0,days:0,protocol:_m("dmxlc3M="),country:"AUTO",ports:"443,8443",fragment_enabled:0,extra_cfg:{fp:"chrome",alpn:"http/1.1",node_count:30},note:"\u0646\u0627\u0645\u062D\u062F\u0648\u062F \xB7 \u0627\u062A\u0635\u0627\u0644 \u0645\u0633\u062A\u0642\u06CC\u0645 \u0644\u0628\u0647 \u06A9\u0644\u0648\u062F\u0641\u0644\u0631"},smart:{prefix:"smart",limit_gb:0,days:0,protocol:"both",country:"MULTI:DE,NL,FI",ports:"443,2053,2083,8443",fragment_enabled:1,extra_cfg:{fp:"firefox",alpn:"http/1.1",fragment_len:"10-20",fragment_interval:"10-20",node_count:36},note:"\u0646\u0627\u0645\u062D\u062F\u0648\u062F \xB7 \u067E\u0644\u06CC\u0633\u0645\u0646\u062A \u0647\u0648\u0634\u0645\u0646\u062F + \u0641\u0631\u06AF\u0645\u0646\u062A"},stealth:{prefix:"stealth",limit_gb:0,days:0,protocol:"both",country:"MULTI:DE,NL,US",ports:"443,2053,2083,2087,2096,8443",fragment_enabled:1,extra_cfg:{dial_mode_enabled:!0,dial_mode:"Decoy222.auto.chatgpt.com",fp:"chrome",alpn:"http/1.1",fragment_len:"10-20",fragment_interval:"10-20",node_count:42},note:"\u0646\u0627\u0645\u062D\u062F\u0648\u062F \xB7 \u0639\u0628\u0648\u0631 \u0647\u0648\u0634\u0645\u0646\u062F (MiLi Stealth)"},turbo:{prefix:"turbo",limit_gb:0,days:0,protocol:"both",country:"MULTI:DE,NL,FI,SE,CH",ports:"443,2053,2083,2087,2096,8443",fragment_enabled:1,extra_cfg:{fp:"random",alpn:"h2,http/1.1",fragment_len:"10-20",fragment_interval:"10-20",node_count:60},note:"\u0646\u0627\u0645\u062D\u062F\u0648\u062F \xB7 \u067E\u0631\u0642\u062F\u0631\u062A \u062F\u0648\u0647\u0633\u062A\u0647\u200C\u0627\u06CC \u06F6\u06F0 \u0646\u0648\u062F"}};L.test=L.edge;L["10gb"]=L.edge;L["50gb"]=L.multi;L["100gb"]=L.smart;L["200gb"]=L.turbo;L.vip=L.stealth;L.unlimited=L.turbo;function x(e,t=200,n){return new Response(JSON.stringify(e),{status:t,headers:{"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store",...n||{}}})}async function Kt(e){if(e.ADMIN_PASSWORD&&e.ADMIN_PASSWORD.trim().length>0)return!0;let t=await pt(e,"__admin_password");return!!(t&&t.length>0)}async function Yt(e,t){let n=await xt(t),a=oe(e,Le),r=await re(a,n);return!!(r&&r.role==="admin")}function qt(e,t=604800){return`${Le}=${encodeURIComponent(e)}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${t}`}function Un(e){let t=(k=6)=>{let I="abcdefghijklmnopqrstuvwxyz",G=new Uint8Array(k);crypto.getRandomValues(G);let ct="_"+I[G[0]%I.length];for(let It=1;It<k;It++)ct+=(G[It]%36).toString(36);return ct},n=(k,I)=>{let G=new Uint32Array(1);return crypto.getRandomValues(G),k+G[0]%(I-k+1)},a="connect",r=!1,l=e.replace(/\/\*[\s\S]*?\*\//g,"").trim().replace(/import\s*\{\s*connect(?:\s+as\s+([A-Za-z0-9_$]+))?\s*\}\s*from\s*["']cloudflare:sockets["']\s*;?/g,(k,I)=>(r=!0,I&&(a=I),"")),o=!1;l=l.replace(/export\s*\{\s*([A-Za-z0-9_$]+)\s+as\s+default\s*\}\s*;?\s*$/,(k,I)=>(o=!0,`return ${I};`)),o||(l=l.replace(/export\s+default\s+/,()=>(o=!0,"return ")));let i=t(7),s=new Uint8Array(8);crypto.getRandomValues(s);let c=Array.from(s).map(k=>k.toString(16).padStart(2,"0")).join(""),d=new TextEncoder().encode(`const ${i}="${c}";
${l}`),p=n(16,24),u=new Uint8Array(p);crypto.getRandomValues(u);let g=n(3,29)|1,f=n(17,239),h=n(11,241),w=new Uint8Array(d.length);for(let k=0;k<d.length;k++)w[k]=(d[k]^u[k%p]^k*g+f&255)+h&255;let _="";for(let k=0;k<w.length;k+=32768)_+=String.fromCharCode(...w.subarray(k,k+32768));let v=btoa(_),b=n(7,12),A=[],E=0;for(let k=0;k<b;k++){let I=v.length-E,G=b-k,ct=G===1?I:Math.min(I,Math.max(64,Math.floor(I/G*(.7+n(0,60)/100))));A.push({v:t(6),d:v.slice(E,E+ct)}),E+=ct}let C=A.slice();for(let k=C.length-1;k>0;k--){let I=n(0,k);[C[k],C[I]]=[C[I],C[k]]}let M=t(6),P=t(6),S=t(6),it=t(6),F=t(4),Pt=t(6),Ut=t(6);return(r?`import { connect as ${M} } from "cloudflare:sockets";
`:"")+C.map(k=>`const ${k.v}="${k.d}";`).join(`
`)+`
const ${P}=new Uint8Array([${Array.from(u).join(",")}]);
const ${S}=atob(${A.map(k=>k.v).join("+")});
const ${it}=new Uint8Array(${S}.length);
for(let ${F}=0;${F}<${S}.length;${F}++)${it}[${F}]=(((${S}.charCodeAt(${F})-${h}+256)&255)^${P}[${F}%${p}]^(((${F}*${g})+${f})&255));
const ${Pt}=new TextDecoder("utf-8").decode(${it});
`+(r?`const ${Ut}=new Function("${a}",${Pt})(${M});
`:`const ${Ut}=new Function(${Pt})();
`)+`export default ${Ut};
`}async function De(e,t,n){let a=n.pathname,r=e.method.toUpperCase();if(a==="/api/health"&&r==="GET"){let o=Date.now(),i=await T(t),s=e.cf?.colo||"EDGE";return x({ok:!0,service:"mili-edge",storage:i.mode,db_ok:i.ok,latency_ms:Date.now()-o,colo:s,timestamp:Date.now()},200,{"Access-Control-Allow-Origin":"*"})}if(a==="/api/setup"&&r==="POST"){if(await Kt(t))return x({error:"\u0631\u0645\u0632 \u0639\u0628\u0648\u0631 \u0642\u0628\u0644\u0627\u064B \u062A\u0646\u0638\u06CC\u0645 \u0634\u062F\u0647 \u0627\u0633\u062A"},409);let i=((await e.json().catch(()=>({}))).password||"").trim();if(i.length<6)return x({error:"\u0631\u0645\u0632 \u0639\u0628\u0648\u0631 \u0628\u0627\u06CC\u062F \u062D\u062F\u0627\u0642\u0644 \u06F6 \u06A9\u0627\u0631\u0627\u06A9\u062A\u0631 \u0628\u0627\u0634\u062F"},400);let s=await ht(i);await et(t,"__admin_password",s),await yt(t);let c=await xt(t),d=await Mt({role:"admin"},c);return x({ok:!0,message:"\u067E\u0646\u0644 MiLi \u0628\u0627 \u0645\u0648\u0641\u0642\u06CC\u062A \u0631\u0627\u0647\u200C\u0627\u0646\u062F\u0627\u0632\u06CC \u0634\u062F"},200,{"Set-Cookie":qt(d)})}if(a==="/api/login"&&r==="POST"){let i=((await e.json().catch(()=>({}))).password||"").trim(),s=await pt(t,"__admin_password")||t.ADMIN_PASSWORD||"";if(!await Dt(i,s))return x({error:"\u0631\u0645\u0632 \u0639\u0628\u0648\u0631 \u0646\u0627\u062F\u0631\u0633\u062A \u0627\u0633\u062A"},401);let d=await xt(t),p=await Mt({role:"admin"},d);return x({ok:!0},200,{"Set-Cookie":qt(p)})}if(a==="/api/logout"&&r==="POST")return x({ok:!0},200,{"Set-Cookie":qt("",0)});if(!await Yt(e,t))return x({error:"\u0627\u062D\u0631\u0627\u0632 \u0647\u0648\u06CC\u062A \u0627\u0646\u062C\u0627\u0645 \u0646\u0634\u062F\u0647 \u0627\u0633\u062A"},401);if((a==="/api/session"||a==="/api/overview")&&r==="GET"){let[o,i,s,c]=await Promise.all([j(t),B(t),T(t),tt(t)]),d=e.cf?.colo||"EDGE",p=o.reduce((f,h)=>f+(h.used_bytes||0),0),u=o.filter(f=>f.is_active===1).length,g={};for(let f of c)g[f.country]=(g[f.country]||0)+1;return x({ok:!0,colo:d,storage:s.mode,stats:{total_users:o.length,active_users:u,total_used_bytes:p,proxy_pool_count:c.length,country_counts:g},has_cf_token:!!(i.cf_api_token&&!i.cf_api_token.startsWith("\u2022\u2022")||t.CF_API_TOKEN),cf_deploy_target:t.CF_DEPLOY_TARGET||"worker",settings:{...i,cf_api_token:i.cf_api_token||t.CF_API_TOKEN?"\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022":""},apps:Tt,ready_proxy_domains:Ie})}if((a==="/api/change-password"||a==="/api/password")&&r==="POST"){let o=await e.json().catch(()=>({})),i=(o.next||o.password||"").trim();if(i.length<6)return x({error:"\u0631\u0645\u0632 \u062C\u062F\u06CC\u062F \u0628\u0627\u06CC\u062F \u062D\u062F\u0627\u0642\u0644 \u06F6 \u06A9\u0627\u0631\u0627\u06A9\u062A\u0631 \u0628\u0627\u0634\u062F"},400);let s=await pt(t,"__admin_password")||t.ADMIN_PASSWORD||"";return o.current&&!await Dt(o.current,s)?x({error:"\u0631\u0645\u0632 \u0641\u0639\u0644\u06CC \u0646\u0627\u062F\u0631\u0633\u062A \u0627\u0633\u062A"},401):(await et(t,"__admin_password",await ht(i)),x({ok:!0}))}if(a==="/api/users/quick"&&r==="POST"){let o=await e.json().catch(()=>({})),i=String(o.preset||"multi").toLowerCase(),s=L[i]||L.multi,c=String(o.country||s.country||"AUTO").toUpperCase(),d=`${s.prefix}-${H(3)}`;try{let p=await ut(t,{username:d,uuid:dt(),protocol:s.protocol,limit_gb:0,used_bytes:0,expiry_ts:0,is_active:1,proxy_country:c,custom_proxy_ip:"",clean_ips:"",ports:s.ports,fragment_enabled:s.fragment_enabled,ech_enabled:0,extra_cfg:JSON.stringify(s.extra_cfg||{}),note:s.note,created_at:Date.now(),last_seen:0});return x({ok:!0,user:p},201)}catch(p){let u=p instanceof Error?p.message:"\u062E\u0637\u0627 \u062F\u0631 \u0630\u062E\u06CC\u0631\u0647 \u06A9\u0627\u0631\u0628\u0631";return x({error:`\u062E\u0637\u0627 \u062F\u0631 \u0633\u0627\u062E\u062A \u062E\u0648\u062F\u06A9\u0627\u0631 \u06A9\u0627\u0631\u0628\u0631: ${u}`},500)}}if(a==="/api/users/bulk"&&r==="POST"){let o=await e.json().catch(()=>({})),i=Math.min(20,Math.max(1,Number(o.count||3))),s=String(o.prefix||"mili").replace(/[^a-zA-Z0-9_-]/g,"")||"mili",c=Math.max(0,Number(o.limit_gb??50)),d=Math.max(0,Number(o.expiry_days??30)),p=await B(t),u=String(o.country||p.default_proxy_country||"AUTO").toUpperCase(),g=[_m("dmxlc3M="),_m("dHJvamFu"),"both"].includes(String(o.protocol))?String(o.protocol):"both",f=[];for(let h=0;h<i;h++)try{let w=await ut(t,{username:`${s}-${H(3)}`,uuid:dt(),protocol:g,limit_gb:c,used_bytes:0,expiry_ts:d>0?Date.now()+d*86400*1e3:0,is_active:1,proxy_country:u,custom_proxy_ip:"",clean_ips:"",ports:p.default_ports||"443,8443,2053,2083",fragment_enabled:1,ech_enabled:0,note:`\u0633\u0627\u062E\u062A \u062F\u0633\u062A\u0647\u200C\u0627\u06CC (${i} \u062A\u0627\u06CC\u06CC)`,created_at:Date.now(),last_seen:0});f.push(w)}catch{}return x({ok:!0,count:f.length,users:f},201)}if(a==="/api/users"&&r==="GET"){let o=await j(t);return x({ok:!0,users:o})}if(a==="/api/users"&&r==="POST"){let o=await e.json().catch(()=>({})),i=String(o.username||"").trim()||`user-${H(3)}`;if(i.length<2)return x({error:"\u0646\u0627\u0645 \u06A9\u0627\u0631\u0628\u0631\u06CC \u0628\u0627\u06CC\u062F \u062D\u062F\u0627\u0642\u0644 \u06F2 \u06A9\u0627\u0631\u0627\u06A9\u062A\u0631 \u0628\u0627\u0634\u062F"},400);let s=await B(t),c=Number(o.expiry_days||0),d=c>0?Date.now()+c*86400*1e3:0;try{let p=await ut(t,{username:i,uuid:String(o.uuid||"").trim()||dt(),protocol:[_m("dmxlc3M="),_m("dHJvamFu"),"both"].includes(String(o.protocol))?String(o.protocol):"both",limit_gb:Math.max(0,Number(o.limit_gb??50)),used_bytes:0,expiry_ts:d,is_active:1,proxy_country:String(o.proxy_country||s.default_proxy_country||"AUTO").toUpperCase(),custom_proxy_ip:String(o.custom_proxy_ip||"").trim(),clean_ips:String(o.clean_ips||"").trim(),ports:String(o.ports||s.default_ports||"443,8443,2053,2083").trim(),fragment_enabled:o.fragment_enabled===!1?0:1,ech_enabled:o.ech_enabled===!0?1:0,note:String(o.note||"").trim(),created_at:Date.now(),last_seen:0,extra_cfg:typeof o.extra_cfg=="string"?o.extra_cfg:JSON.stringify(o.extra_cfg||{})});return x({ok:!0,user:p},201)}catch(p){let u=p instanceof Error?p.message:"",g=/UNIQUE|constraint/i.test(u);return x({error:g?"\u0646\u0627\u0645 \u06A9\u0627\u0631\u0628\u0631\u06CC \u06CC\u0627 UUID \u062A\u06A9\u0631\u0627\u0631\u06CC \u0627\u0633\u062A":`\u062E\u0637\u0627 \u062F\u0631 \u0630\u062E\u06CC\u0631\u0647 \u06A9\u0627\u0631\u0628\u0631: ${u||"D1 error"}`},g?409:500)}}let l=a.match(/^\/api\/users\/([^/]+)(?:\/(reset-traffic|toggle|renew))?$/);if(l&&!["quick","bulk"].includes(l[1])){let o=decodeURIComponent(l[1]),i=l[2],s=/^\d+$/.test(o)?await Rt(t,Number(o)):await Q(t,o);if(!s)return x({error:"\u06A9\u0627\u0631\u0628\u0631 \u06CC\u0627\u0641\u062A \u0646\u0634\u062F"},404);let c=s.id;if(i==="reset-traffic"&&r==="POST"){let d=await V(t,c,{used_bytes:0});return x({ok:!0,user:d})}if(i==="toggle"&&r==="POST"){let d=await V(t,c,{is_active:s.is_active?0:1});return x({ok:!0,user:d})}if(i==="renew"&&r==="POST"){let d=await e.json().catch(()=>({})),p=Math.max(1,Number(d.days||30)),u=s.expiry_ts&&s.expiry_ts>Date.now()?s.expiry_ts:Date.now(),g=await V(t,c,{expiry_ts:u+p*86400*1e3,is_active:1});return x({ok:!0,user:g})}if(r==="PUT"||r==="PATCH"){let d=await e.json().catch(()=>({})),p={};if(d.username!==void 0&&(p.username=String(d.username).trim()),d.protocol!==void 0&&(p.protocol=String(d.protocol)),d.limit_gb!==void 0&&(p.limit_gb=Math.max(0,Number(d.limit_gb))),d.expiry_days!==void 0){let g=Number(d.expiry_days);p.expiry_ts=g>0?Date.now()+g*86400*1e3:0}d.proxy_country!==void 0&&(p.proxy_country=String(d.proxy_country).toUpperCase()),d.custom_proxy_ip!==void 0&&(p.custom_proxy_ip=String(d.custom_proxy_ip).trim()),d.clean_ips!==void 0&&(p.clean_ips=String(d.clean_ips).trim()),d.ports!==void 0&&(p.ports=String(d.ports).trim()),d.fragment_enabled!==void 0&&(p.fragment_enabled=d.fragment_enabled?1:0),d.ech_enabled!==void 0&&(p.ech_enabled=d.ech_enabled?1:0),d.note!==void 0&&(p.note=String(d.note).trim()),d.extra_cfg!==void 0&&(p.extra_cfg=typeof d.extra_cfg=="string"?d.extra_cfg:JSON.stringify(d.extra_cfg||{})),d.used_bytes!==void 0&&(p.used_bytes=Math.max(0,Number(d.used_bytes)||0)),d.is_active!==void 0&&(p.is_active=d.is_active?1:0);let u=await V(t,c,p);return x({ok:!0,user:u})}if(r==="DELETE")return await ce(t,c),x({ok:!0})}if(a==="/api/scanner/fetch"&&r==="GET"){let o=(n.searchParams.get("kind")||"proxy").toLowerCase(),i=["proxy","ipv4","ipv6","domain","socks5"].includes(o)?o:"proxy",s=(n.searchParams.get("country")||"DE").toUpperCase(),c=Math.min(80,Math.max(5,Number(n.searchParams.get("limit")||30))),d=await X(i,s,c);return x({ok:!0,kind:i,country:s,count:d.items.length,...d})}if(a==="/api/sources/fetch-live"&&r==="POST"){let o=await e.json().catch(()=>({})),i=String(o.kind||"").trim().toLowerCase(),s=i?[i]:Array.isArray(o.sources)&&o.sources.length?o.sources:["ipv4"],c=String(o.country||"DE").toUpperCase(),d=Math.min(80,Math.max(10,Number(o.limit||o.count||35))),p=[],u=[];for(let f of s){let h=f.toLowerCase();h==="ipv4"?u.push(X("ipv4",c,d).then(w=>{w.items.forEach(_=>p.push(_.address))}).catch(()=>{})):h==="ipv6"?u.push(X("ipv6",c,d).then(w=>{w.items.forEach(_=>p.push(_.address))}).catch(()=>{})):h==="domain"?u.push(X("domain",c,d).then(w=>{w.items.forEach(_=>p.push(_.address))}).catch(()=>{})):h===_m("cHJveHlpcA==")||h==="proxy"?u.push(X("proxy",c,d).then(w=>{w.items.forEach(_=>p.push(`${_.address}#${_.country}`))}).catch(()=>{})):h==="socks5"&&u.push(X("socks5",c,d).then(w=>{w.items.forEach(_=>p.push(_.address))}).catch(()=>{}))}await Promise.all(u),p.length===0&&(s.includes(_m("cHJveHlpcA=="))||s.includes("proxy"))&&(await tt(t,c==="AUTO"?"ALL":c)).slice(0,d).forEach(h=>p.push(`${h.address}#${h.country}`));let g=Array.from(new Set(p)).slice(0,d);return x({ok:!0,kind:i||s[0],count:g.length,ips:g})}if(a==="/api/scanner/ping"&&r==="POST"){let o=await e.json().catch(()=>({})),i=(Array.isArray(o.addresses)?o.addresses:[]).map(p=>String(p||"").trim()).filter(Boolean).slice(0,20);if(!i.length)return x({error:"\u0622\u062F\u0631\u0633\u06CC \u0628\u0631\u0627\u06CC \u062A\u0633\u062A \u0627\u0631\u0633\u0627\u0644 \u0646\u0634\u062F\u0647 \u0627\u0633\u062A"},400);let s=async p=>{let u=p.split("#")[0].trim(),g=u,f=443;if(u.startsWith("[")){let w=u.indexOf("]");g=u.slice(0,w+1);let _=u.slice(w+2);_&&(f=Number(_)||443)}else{let w=u.lastIndexOf(":");w>0&&(g=u.slice(0,w),f=Number(u.slice(w+1))||443)}let h=Date.now();try{let w=Pn({hostname:g,port:f}),_=await Promise.race([w.opened.then(()=>!0),new Promise(b=>setTimeout(()=>b(!1),2200))]),v=Math.max(1,Date.now()-h);try{w.close()}catch{}return{address:p,ok:_,latency_ms:_?v:9999}}catch{return{address:p,ok:!1,latency_ms:9999}}},c=await Promise.all(i.map(s));c.sort((p,u)=>p.latency_ms-u.latency_ms);let d=c.filter(p=>p.ok).length;return x({ok:!0,tested:c.length,reachable:d,results:c})}if(a==="/api/scanner/apply-all-users"&&r==="POST"){let o=await e.json().catch(()=>({})),i=(Array.isArray(o.addresses)?o.addresses:[]).map(u=>String(u||"").trim()).filter(Boolean).slice(0,30);if(!i.length)return x({error:"\u0622\u062F\u0631\u0633\u06CC \u0628\u0631\u0627\u06CC \u0627\u0639\u0645\u0627\u0644 \u0627\u0646\u062A\u062E\u0627\u0628 \u0646\u0634\u062F\u0647 \u0627\u0633\u062A"},400);let s=o.mode==="proxy_ip"?"proxy_ip":"clean_ips",c=await j(t),d=0,p=i.join(`
`);for(let u of c)try{s==="proxy_ip"?await V(t,u.id,{custom_proxy_ip:p}):await V(t,u.id,{clean_ips:p}),d++}catch{}return s==="clean_ips"&&await et(t,"default_clean_ips",p),x({ok:!0,mode:s,updated_users:d,count:i.length})}if(a==="/api/random-ips"&&r==="GET"){let o=(n.searchParams.get("kind")||"clean").toLowerCase(),i=(n.searchParams.get("country")||"DE").toUpperCase(),s=i.startsWith("MULTI:")?i.slice(6).split(",")[0]||"DE":i==="AUTO"||i==="MULTI"?"ALL":i,c=Math.min(20,Math.max(1,Number(n.searchParams.get("count")||6))),d=[];if(o==="proxy"){if(d=(await tt(t,s)).map(g=>g.address),d.length<c){let g=await X("proxy",s==="ALL"?"DE":s,25).catch(()=>({items:[]}));d.push(...g.items.map(f=>f.address))}d.length===0&&(d=(W[s]||W.DE||[]).slice())}else d=[...(await X("ipv4","DE",30).catch(()=>({items:[]}))).items.map(g=>g.address),...ft];for(let u=d.length-1;u>0;u--){let g=Math.floor(Math.random()*(u+1));[d[u],d[g]]=[d[g],d[u]]}let p=Array.from(new Set(d)).slice(0,c);return x({ok:!0,kind:o,country:s,ips:p})}if(a==="/api/scanner/apply"&&r==="POST"){let o=await e.json().catch(()=>({})),i=(o.addresses||[]).map(s=>String(s).trim()).filter(Boolean);if(i.length===0)return x({error:"\u0622\u062F\u0631\u0633\u06CC \u0628\u0631\u0627\u06CC \u0627\u0639\u0645\u0627\u0644 \u0627\u0646\u062A\u062E\u0627\u0628 \u0646\u0634\u062F\u0647 \u0627\u0633\u062A"},400);if(o.target==="proxy_pool"){let s=String(o.country||"CUSTOM").toUpperCase(),c=i.map(p=>({address:p.includes(":")?p:`${p}:443`,country:s})),d=await yt(t,c);return x({ok:!0,target:"proxy_pool",...d})}else{let c=(await B(t)).default_clean_ips.split(/[\n,]/).map(p=>p.trim()).filter(Boolean),d=Array.from(new Set([...i,...c])).slice(0,60).join(`
`);return await et(t,"default_clean_ips",d),x({ok:!0,target:"clean_ips",count:i.length})}}if(a==="/api/scanner/add-defaults"&&r==="POST"){let i=(await B(t)).default_clean_ips.split(/[\n,]/).map(c=>c.trim()).filter(Boolean),s=Array.from(new Set([...ft,...i])).slice(0,60).join(`
`);return await et(t,"default_clean_ips",s),x({ok:!0,count:ft.length})}if(a.startsWith("/api/telegram-proxy/")){let o=a.slice(20).replace(/\/+$/,"");return await Ce(e,t,n,o)}if(a==="/api/telegram-proxy"&&r==="POST"){let o=await e.json().catch(()=>({})),i={};return typeof o.enabled=="boolean"&&(i.tg_proxy_enabled=o.enabled?"1":"0"),typeof o.secret=="string"&&(i.tg_proxy_secret=o.secret.trim()||`ee${H(16)}636c6f7564666c6172652e636f6d`),await nt(t,i),x({ok:!0,...i})}if((a==="/api/backup"||a==="/api/backup/export")&&r==="GET"){let[o,i,s]=await Promise.all([j(t),B(t),kt(t,!0)]);return x({ok:!0,exported_at:new Date().toISOString(),version:"4.0.0",users:o,settings:{...i,cf_api_token:""},telegram_proxy:s.secret?{name:s.name,secret:s.secret,enabled:s.enabled,status:s.status}:null})}if((a==="/api/restore"||a==="/api/backup/import")&&r==="POST"){let o=await e.json().catch(()=>null);if(!o||typeof o!="object")return x({ok:!1,error:"Invalid JSON backup payload"},400);let i=o.data&&typeof o.data=="object"?o.data:o,s=0,c=0;if(Array.isArray(i.users))for(let g of i.users)try{await de(t,{username:String(g.username||`restored-${H(2)}`),uuid:String(g.uuid||dt()),protocol:[_m("dmxlc3M="),_m("dHJvamFu"),"both"].includes(String(g.protocol))?String(g.protocol):"both",limit_gb:Number(g.limit_gb??50),used_bytes:Number(g.used_bytes??0),expiry_ts:Number(g.expiry_ts??0),is_active:Number(g.is_active??1)?1:0,proxy_country:String(g.proxy_country||"AUTO"),custom_proxy_ip:String(g.custom_proxy_ip||""),clean_ips:String(g.clean_ips||""),ports:String(g.ports||"443,8443,2053,2083"),fragment_enabled:Number(g.fragment_enabled??1)?1:0,ech_enabled:Number(g.ech_enabled??0)?1:0,note:String(g.note||"")})==="created"?s++:c++}catch{}let d=0;if(i.settings&&typeof i.settings=="object"){let g={};for(let[f,h]of Object.entries(i.settings))!f.startsWith("__")&&f!=="cf_api_token"&&h!==void 0&&h!==null&&(g[f]=String(h),d++);Object.keys(g).length>0&&await nt(t,g)}let p=!1,u=i.telegram_proxy||i.telegramProxy;return u&&u.secret&&ot(String(u.secret))&&(p=await mt(t,{name:String(u.name||"MiLi-Telegram-Proxy"),secret:String(u.secret).trim().toLowerCase(),enabled:u.enabled?1:0,status:u.enabled?"active":"stopped"})),x({ok:!0,restored_users:s+c,created_users:s,updated_users:c,restored_settings:d,restored_tg_proxy:p})}if(a==="/api/proxy-pool"&&r==="GET"){let o=n.searchParams.get("country")||"ALL",i=await tt(t,o),s=Object.keys(W).sort();return x({ok:!0,regions:s,count:i.length,items:i,entries:i})}if(a==="/api/proxy-pool/seed"&&r==="POST"){let o=await e.json().catch(()=>({})),i;if(o.raw&&o.raw.trim().length>0){i=[];let c="CUSTOM";for(let d of o.raw.split(`
`)){let p=d.trim();p&&(p.startsWith("#")?c=p.slice(1).trim().toUpperCase()||"CUSTOM":i.push({address:p.includes(":")?p:`${p}:443`,country:c}))}}let s=await yt(t,i);return x({ok:!0,...s})}if(a==="/api/proxy-pool/test"&&r==="POST"){let o=await e.json().catch(()=>({})),i=String(o.address||"").trim();if(!i)return x({error:"\u0622\u062F\u0631\u0633 \u067E\u0631\u0648\u06A9\u0633\u06CC \u0648\u0627\u0631\u062F \u0646\u0634\u062F\u0647 \u0627\u0633\u062A"},400);let s=i.startsWith("[")?i.slice(0,i.indexOf("]")+1):i.split(":")[0],c=i.includes(":")&&!i.endsWith("]")&&Number(i.split(":").pop())||443,d=Date.now();try{let p=new AbortController,u=setTimeout(()=>p.abort(),3500);return await fetch(`https://${s}:${c}/cdn-cgi/trace`,{signal:p.signal}).catch(()=>null),clearTimeout(u),x({ok:!0,address:i,reachable:!0,latency_ms:Date.now()-d})}catch{return x({ok:!0,address:i,reachable:!1,latency_ms:Date.now()-d})}}if(a==="/api/settings"&&r==="GET"){let o=await B(t);return x({ok:!0,settings:{...o,cf_api_token:o.cf_api_token?"\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022":""}})}if(a==="/api/settings"&&r==="POST"){let o=await e.json().catch(()=>({})),i=["theme","camouflage_mode","camouflage_url","panel_path","sub_path","default_proxy_country","default_clean_ips","default_ports","fragment_length","fragment_interval","fragment_packets","ech_domain","doh_url","anti_abuse_strict","tg_proxy_enabled","tg_proxy_secret","cf_account_id","cf_api_token","worker_name"],s={};for(let c of i)if(typeof o[c]=="string"){if(c==="cf_api_token"&&o[c].startsWith("\u2022\u2022"))continue;s[c]=o[c].trim()}return await nt(t,s),x({ok:!0})}if(a==="/api/update-placement"&&r==="POST"){let o=await e.json().catch(()=>({})),i=await B(t),s=i.cf_api_token||t.CF_API_TOKEN||"",c=i.cf_account_id||t.CF_ACCOUNT_ID||"",d=i.worker_name||t.WORKER_NAME||"";if(!s||!c||!d)return x({error:"\u0627\u0628\u062A\u062F\u0627 CF Account ID\u060C \u062A\u0648\u06A9\u0646 API \u0648 \u0646\u0627\u0645 \u0648\u0631\u06A9\u0631 \u0631\u0627 \u062F\u0631 \u062A\u0646\u0638\u06CC\u0645\u0627\u062A \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F"},400);let p=o.mode==="manual"&&o.region?{placement:{mode:"targeted",region:o.region}}:{placement:{mode:"smart"}};try{let u=await fetch(`https://api.cloudflare.com/client/v4/accounts/${c}/workers/scripts/${d}/settings`,{method:"PATCH",headers:{Authorization:`Bearer ${s}`,"Content-Type":"application/json"},body:JSON.stringify(p)}),g=await u.json();return x({ok:u.ok,result:g},u.ok?200:400)}catch{return x({error:"\u062E\u0637\u0627 \u062F\u0631 \u0627\u0631\u062A\u0628\u0627\u0637 \u0628\u0627 API \u06A9\u0644\u0648\u062F\u0641\u0644\u0631"},502)}}if(a==="/api/tg-proxy"&&(r==="GET"||r==="POST")){let o=await B(t),i=o.tg_proxy_secret||"",s=r==="POST"?await e.json().catch(()=>({})):{};!i||s.rotate?(i=H(16),await nt(t,{tg_proxy_enabled:"1",tg_proxy_secret:i})):s.enabled!==void 0&&await nt(t,{tg_proxy_enabled:s.enabled?"1":"0"});let c=Array.from(new TextEncoder().encode(n.hostname)).map(g=>g.toString(16).padStart(2,"0")).join(""),d="ee"+i+c,p=`https://t.me/proxy?server=${encodeURIComponent(n.hostname)}&port=443&secret=${d}`,u=`${n.origin}/tg-relay/${i}/`;return x({ok:!0,enabled:o.tg_proxy_enabled!=="0",secret:i,tls_secret:d,server:n.hostname,port:443,tg_link:p,relay_url:u})}if((a==="/api/update/check"||a==="/api/check-update")&&r==="GET"){let o="6.2.1",i=await B(t),s=!!(i.cf_api_token&&!i.cf_api_token.startsWith("\u2022\u2022")||t.CF_API_TOKEN),c=atob("aHR0cHM6Ly9yYXcuZ2l0aHVidXNlcmNvbnRlbnQuY29tL21pbGFkamFoYW5pL01pTGktUGFuZWwvbWFpbi92ZXJzaW9uLmpzb24=")+"?t="+Date.now();try{let d=await fetch(c,{headers:{"User-Agent":"MiLi-Edge/6.1","Cache-Control":"no-cache"}});if(d.ok){let p=await d.json(),u=String(p.version||o).replace(/^v/i,"");return x({ok:!0,current:o,latest:u,has_update:u!==o,has_token:s,notes:p.notes||""})}}catch{}return x({ok:!0,current:o,latest:o,has_update:!1,has_token:s,notes:""})}if((a==="/api/update/apply"||a==="/api/update-panel")&&r==="POST"){let o=await e.json().catch(()=>({})),i=await B(t),s=((o.cf_api_token&&!o.cf_api_token.startsWith("\u2022\u2022")?o.cf_api_token:"")||(i.cf_api_token&&!i.cf_api_token.startsWith("\u2022\u2022")?i.cf_api_token:"")||t.CF_API_TOKEN||"").trim();if(!s)return x({error:"\u062A\u0648\u06A9\u0646 \u06A9\u0644\u0648\u062F\u0641\u0644\u0631 \u0628\u0631\u0627\u06CC \u0622\u067E\u062F\u06CC\u062A \u06CC\u0627\u0641\u062A \u0646\u0634\u062F. \u06CC\u06A9\u200C\u0628\u0627\u0631 \u062A\u0648\u06A9\u0646 \u0631\u0627 \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F \u062A\u0627 \u0630\u062E\u06CC\u0631\u0647 \u0634\u0648\u062F."},400);try{let c=(i.cf_account_id||t.CF_ACCOUNT_ID||"").trim();c||(c=(await(await fetch("https://api.cloudflare.com/client/v4/accounts?per_page=5",{headers:{Authorization:`Bearer ${s}`}})).json()).result?.[0]?.id||"");let d=(o.worker_name||i.worker_name||t.WORKER_NAME||n.hostname.split(".")[0]||"").trim(),p=(o.target||t.CF_DEPLOY_TARGET||(n.hostname.endsWith(".pages.dev")?"pages":"worker")).toLowerCase();if(!c||!d)return x({error:"Account ID \u06CC\u0627 \u0646\u0627\u0645 \u067E\u0631\u0648\u0698\u0647 \u0634\u0646\u0627\u0633\u0627\u06CC\u06CC \u0646\u0634\u062F"},400);let u=atob("aHR0cHM6Ly9yYXcuZ2l0aHVidXNlcmNvbnRlbnQuY29tL21pbGFkamFoYW5pL01pTGktUGFuZWwvbWFpbi9kaXN0L3dvcmtlci5qcw==")+"?t="+Date.now(),g=await fetch(u,{headers:{"User-Agent":"MiLi-Edge/3.1"}});if(!g.ok)return x({error:"\u062F\u0631\u06CC\u0627\u0641\u062A \u0622\u062E\u0631\u06CC\u0646 \u0646\u0633\u062E\u0647 \u0646\u0627\u0645\u0648\u0641\u0642 \u0628\u0648\u062F"},502);let f=await g.text(),h=Un(f);if(p==="pages"){let w=new FormData;w.append("manifest",JSON.stringify({})),w.append("_worker.js",new Blob([h],{type:"application/javascript+module"}),"_worker.js");let v=await(await fetch(`https://api.cloudflare.com/client/v4/accounts/${c}/pages/projects/${d}/deployments`,{method:"POST",headers:{Authorization:`Bearer ${s}`},body:w})).json();if(!v.success)return x({error:v.errors?.[0]?.message||"\u062E\u0637\u0627 \u062F\u0631 \u0622\u067E\u062F\u06CC\u062A Pages"},400)}else{let _=await(await fetch(`https://api.cloudflare.com/client/v4/accounts/${c}/workers/scripts/${d}/settings`,{headers:{Authorization:`Bearer ${s}`}})).json(),v=(_.result?.bindings||[]).filter(M=>M.type!=="secret_text"),b={main_module:"worker.js",compatibility_date:"2024-11-12",compatibility_flags:["nodejs_compat"],keep_bindings:["secret_text"],bindings:v};_.result?.placement&&(b.placement=_.result.placement);let A=new FormData;A.append("metadata",new Blob([JSON.stringify(b)],{type:"application/json"})),A.append("worker.js",new Blob([h],{type:"application/javascript+module"}),"worker.js");let C=await(await fetch(`https://api.cloudflare.com/client/v4/accounts/${c}/workers/scripts/${d}`,{method:"PUT",headers:{Authorization:`Bearer ${s}`},body:A})).json();if(!C.success)return x({error:C.errors?.[0]?.message||"\u062E\u0637\u0627 \u062F\u0631 \u0622\u067E\u062F\u06CC\u062A \u0648\u0631\u06A9\u0631"},400)}return await nt(t,{cf_account_id:c,cf_api_token:s,worker_name:d}),x({ok:!0,version:"6.2.1",message:"\u067E\u0646\u0644 MiLiOS \u0628\u0627 \u0645\u0648\u0641\u0642\u06CC\u062A \u0628\u0631\u0648\u0632\u0631\u0633\u0627\u0646\u06CC \u0634\u062F (D1 \u0648 \u06A9\u0627\u0631\u0628\u0631\u0627\u0646 \u062D\u0641\u0638 \u0634\u062F\u0646\u062F)"})}catch(c){return x({error:c instanceof Error?c.message:"\u062E\u0637\u0627 \u062F\u0631 \u0628\u0631\u0648\u0632\u0631\u0633\u0627\u0646\u06CC"},500)}}return x({error:"\u0645\u0633\u06CC\u0631 API \u06CC\u0627\u0641\u062A \u0646\u0634\u062F"},404)}var Xt=()=>atob("dmxlc3M="),In=()=>atob("dHJvamFu"),Me=new Set([443,2053,2083,2087,2096,8443]),O="@miliconfig",Be="https://223.5.5.5/dns-query",Re="Decoy222.auto.chatgpt.com";function Qt(e){if(!e)return{};try{let t=JSON.parse(e);return t&&typeof t=="object"?t:{}}catch{return{}}}function Ln(e,t,n=""){if(e.dial_mode_enabled===!0)return(e.dial_mode||n||Re).trim();if(e.dial_mode_enabled===!1)return"";let a=(t||"").toLowerCase();return n&&n.trim()?n.trim():a.endsWith(".pages.dev")?Re:""}function Oe(e){let t=new TextEncoder().encode(e),n="";for(let a=0;a<t.length;a++)n+=String.fromCharCode(t[a]);return btoa(n)}function Dn(e,t){let n=(e||"").split(/[\n,]+/).map(o=>o.trim()).filter(Boolean),a=[],r=new Set,l=(o,i,s)=>{let c=`${o}:${i||""}`;!o||r.has(c)||(r.add(c),a.push({host:o,port:i,label:s}))};for(let o of n){let[i,s]=o.split("#"),c=(i||"").trim();if(!c)continue;let d=c,p;if(c.startsWith("[")){let u=c.indexOf("]");if(u>0){d=c.slice(0,u+1);let g=c.slice(u+1);if(g.startsWith(":")){let f=Number(g.slice(1));f>0&&f<=65535&&(p=f)}}}else if(c.includes(":")&&c.indexOf(":")===c.lastIndexOf(":")){let[u,g]=c.split(":");d=u.trim();let f=Number(g);f>0&&f<=65535&&(p=f)}else c.includes(":")&&(d=`[${c}]`);l(d,p,s?s.trim():void 0)}l(t,443,"Direct");for(let o of St)l(o.host,o.port,o.label);return a}function Mn(e){let t=(e||"443,2053,2083,2087,2096,8443").split(/[\n,\s]+/).map(n=>Number(n.trim())).filter(n=>Number.isInteger(n)&&n>0&&n<=65535);return t.length>0?t:[443,2053,2083,2087,2096,8443]}function Bn(e){let t=(e||"AUTO").trim().toUpperCase();if(t==="MULTI")return["DE","NL","FI","GB","US","FR","SG","TR","SE","JP"];if(t.startsWith("MULTI:")){let n=Array.from(new Set(t.slice(6).split(",").map(a=>a.trim()).filter(Boolean)));return n.length>0?n:["DE","NL","FI","US"]}if(t.includes(",")){let n=Array.from(new Set(t.split(",").map(a=>a.trim()).filter(Boolean)));return n.length>0?n:["AUTO"]}return[t||"AUTO"]}function Ne(e,t){let n=(e||"/?ed=2048").trim()||"/?ed=2048";if(!t||t==="AUTO")return n;let a=n.includes("?")?"&":"?";return`${n}${a}cc=${t}`}function Zt(e,t,n,a,r=42){let l=[e.clean_ips||"",n.default_clean_ips||""].filter(Boolean).join(`
`),o=Dn(l,t),i=Mn(e.ports||n.default_ports||"443,2053,2083,2087,2096,8443"),s=Bn(e.proxy_country);if(s.length===1&&s[0]==="AUTO"&&e.custom_proxy_ip){let f=Array.from(new Set(e.custom_proxy_ip.split(/[\n,]+/).map(h=>(h.split("#")[1]||"").trim().toUpperCase().slice(0,2)).filter(h=>/^[A-Z]{2}$/.test(h))));f.length>0&&(s=f)}let c=(a.ws_path||"/?ed=2048").trim()||"/?ed=2048",d=a.node_count&&a.node_count>0?Math.min(120,Math.max(4,Math.floor(a.node_count))):0,p=[];if(s.length>1){let f=d?Math.max(1,Math.ceil(d/s.length)):s.length<=6?6:s.length<=12?4:3,h=0;for(let w=0;w<s.length;w++){let _=s[w];for(let v=0;v<f;v++){let b=o[h%o.length],A=b.port||i[h%i.length]||443,E=Me.has(A),C=Ne(c,_),M=`${O} | ${_}-${v+1}`;p.push({ep:b,cc:_,port:A,isTls:E,wsPathRaw:C,labelBase:M}),h++}}return p}let u=s[0]||"AUTO",g=d||Math.min(Math.max(r,36),Math.max(o.length,42));for(let f=0;f<g;f++){let h=o[f%o.length],w=f<o.length&&h.port?h.port:i[f%i.length]||443,_=Me.has(w),v=Ne(c,u),b=h.label?`${h.label}`:`N${f+1}`,A=`${O} | ${u} ${b}`;p.push({ep:h,cc:u,port:w,isTls:_,wsPathRaw:v,labelBase:A})}return p}function Rn(e,t,n,a=""){let r=Qt(e.extra_cfg),l=Zt(e,t,n,r,42),o=Xt(),i=In(),s=[],c=(r.fp||"chrome").trim()||"chrome",d=(r.alpn||"http/1.1").trim()||"http/1.1",p=(r.sni||t).trim()||t,u=Ln(r,t,a),g=(r.fragment_len||"10-20").trim()||"10-20",f=(r.fragment_interval||"10-20").trim()||"10-20",h=(r.ech_domain||n.ech_domain||"").trim(),w=(r.ech_doh||Be).trim()||Be,_=e.ech_enabled===1&&h?`${h}+${w}`:"";for(let v of l){let b=encodeURIComponent(v.labelBase);if(e.protocol===o||e.protocol==="both")if(v.isTls){let A=new URLSearchParams({encryption:"none",security:"tls",sni:p,fp:c,alpn:d,type:"ws",host:t,path:v.wsPathRaw});_&&A.set("ech",_),e.fragment_enabled===1&&A.set("fragment",`${g},${f},tlshello`),u&&A.set(_m("ZGlhbE1vZGU="),u),s.push(`${o}://${e.uuid}@${v.ep.host}:${v.port}?${A.toString()}#${b}`)}else{let A=new URLSearchParams({encryption:"none",security:"none",type:"ws",host:t,path:v.wsPathRaw});s.push(`${o}://${e.uuid}@${v.ep.host}:${v.port}?${A.toString()}#${b}`)}if((e.protocol===i||e.protocol==="both")&&v.isTls){let A=new URLSearchParams({security:"tls",sni:p,fp:c,alpn:d,type:"ws",host:t,path:v.wsPathRaw});_&&A.set("ech",_),e.fragment_enabled===1&&A.set("fragment",`${g},${f},tlshello`),u&&A.set(_m("ZGlhbE1vZGU="),u),s.push(`${i}://${encodeURIComponent(e.uuid)}@${v.ep.host}:${v.port}?${A.toString()}#${encodeURIComponent(v.labelBase+" TR")}`)}}return s}function On(e,t,n){let a=Qt(e.extra_cfg),r=Zt(e,t,n,a,40),l=Xt(),o=(a.fp||"chrome").trim()||"chrome",i=(a.sni||t).trim()||t,s=[],c=[];for(let p=0;p<r.length;p++){let u=r[p],g=u.ep.host.replace(/^\[|\]$/g,""),f=`${u.labelBase} #${p+1}`;s.push(f),c.push(`  - name: "${f}"
    type: ${l}
    server: ${g}
    port: ${u.port}
    uuid: ${e.uuid}
    tls: ${u.isTls?"true":"false"}
    udp: true
    ${u.isTls?`servername: ${i}
    client-fingerprint: ${o}
    alpn:
      - http/1.1`:"skip-cert-verify: true"}
    network: ws
    ws-opts:
      path: "${u.wsPathRaw}"
      headers:
        Host: ${t}`)}let d=s.map(p=>`      - "${p}"`).join(`
`);return`port: 7890
socks-port: 7891
allow-lan: false
mode: rule
log-level: warning
dns:
  enable: true
  enhanced-mode: fake-ip
  nameserver:
    - https://1.1.1.1/dns-query
    - https://8.8.8.8/dns-query
proxies:
${c.join(`
`)}
proxy-groups:
  - name: "${O} Auto"
    type: url-test
    url: "https://www.gstatic.com/generate_204"
    interval: 300
    proxies:
${d}
  - name: "${O}"
    type: select
    proxies:
      - "${O} Auto"
${d}
rules:
  - MATCH,${O}
`}function Nn(e,t,n){let a=Qt(e.extra_cfg),r=Zt(e,t,n,a,40),l=Xt(),o=(a.fp||"chrome").trim()||"chrome",i=(a.sni||t).trim()||t,s=[],c=[];for(let d=0;d<r.length;d++){let p=r[d],u=p.ep.host.replace(/^\[|\]$/g,""),g=`${p.labelBase} #${d+1}`;c.push(g),s.push({type:l,tag:g,server:u,server_port:p.port,uuid:e.uuid,...p.isTls?{tls:{enabled:!0,server_name:i,alpn:["http/1.1"],utls:{enabled:!0,fingerprint:o}}}:{},transport:{type:"ws",path:p.wsPathRaw,headers:{Host:t},max_early_data:2048,early_data_header_name:"Sec-WebSocket-Protocol"}})}return JSON.stringify({log:{level:"warn"},outbounds:[{type:"selector",tag:O,outbounds:[`${O} Auto`,...c],default:`${O} Auto`},{type:"urltest",tag:`${O} Auto`,outbounds:c,url:"https://www.gstatic.com/generate_204",interval:"5m"},...s,{type:"direct",tag:"direct"}]},null,2)}function $e(e,t,n,a,r="",l=""){let o=e.limit_gb>0?Math.floor(e.limit_gb*1024*1024*1024):0,i=e.expiry_ts>0?Math.floor(e.expiry_ts/1e3):0,s=`upload=0; download=${e.used_bytes}; total=${o}; expire=${i}`,c=(r||"").toLowerCase(),d=(a||"").toLowerCase(),p={"Subscription-Userinfo":s,"Profile-Update-Interval":"12","Profile-Title":`base64:${Oe(O)}`,"Support-Url":"https://t.me/miliconfig","Profile-Web-Page-Url":"https://t.me/miliconfig","Cache-Control":"no-store","Access-Control-Allow-Origin":"*"};if(d===_m("Y2xhc2g=")||!d&&(c.includes(_m("Y2xhc2g="))||c.includes("mihomo")||c.includes("stash")))return new Response(On(e,t,n),{headers:{...p,"Content-Type":"text/yaml; charset=utf-8","Content-Disposition":`attachment; filename="${O}.yaml"`}});if(d===_m("c2luZ2JveA==")||d===_m("c2luZy1ib3g=")||!d&&(c.includes(_m("c2luZy1ib3g="))||c.includes("sfa")||c.includes("sfi")))return new Response(Nn(e,t,n),{headers:{...p,"Content-Type":"application/json; charset=utf-8","Content-Disposition":`attachment; filename="${O}.json"`}});let g=Rn(e,t,n,l).join(`
`);return d==="raw"||d==="txt"?new Response(g,{headers:{...p,"Content-Type":"text/plain; charset=utf-8"}}):new Response(Oe(g),{headers:{...p,"Content-Type":"text/plain; charset=utf-8"}})}var te="iVBORw0KGgoAAAANSUhEUgAAAMAAAADACAMAAABlApw1AAAB/lBMVEXo0dzOEDOJIC3sYX73baEeICNkEB53HUCNUF+eoaG6wsj/uuADAAEsAwpNBBFtBBYqJiwZFBePCCWKAxlvFin2h6sqExuPFy+uByryaJIoGyLNBzKwN1HuF0pzCiKuKEfRSGjuJlfxdZn0eaStFjbuR3JSFyQ1NDnQVnHPJk7vN2hLR02NZ3fLNlaTKkWSN07qVXfxWYdsaG/4lrezSWVxJjaPJDqzV3DRF0V1dXpSJzFTVVmLeYP6p8uqARtxNkaMh4yyQ1uxdorSZ4fJQlzSdpFJOkOpJDyMV2g8PEF9fIKpZXroNVzUOWPvK2JwWGVLEhxwR1etiJWyaYSLdH7Nyc75mcNZDSHKFTxMMzmTRFm0HUPV1dkdHCCTlZhaXWKWbYHTDEPpDUV6gYSSSmKqkZvOZH31TYL6uNZsUlq3trnQusTqDDw8QUR1K0SppqprMT3LhpzPiqOanaDRp7R6TmCwmqLpgZzwo7xcYWeNHkK2PGHaWoPMkKTRsbze3uMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACc/3BAAAAgHRSTlP//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////xUHpOoAABTrSURBVHja7Z2Jd9pI0sCZ3f1uS8JCJwgdIGEkbnMaQwDjM77tOHHOyT3JJHPuHHvvv/5VtxBImDjCwCTznvq95GVAtOrXXVVdXX1MaOl3XkIBQAAQAAQAAUAAEAAEAAFAABAABAABQAAQAAQAAUAAEAAEAAHAHAvhLr8/AOJK+T0BODKTg7JIhtDCWh6LTkFZLMOCABzpI1AciMUghBYg/lD4W7cEKLdsiBHD5wswJv2tWCwejzdisS9u3fIyfJYATutj6QXdzB0Yhpgsl5Ni0TjImbpARzDCnHshNGfdoShaz6lFKIZhWVZJBPEtyzDQJ2puhx4xfFYAQ/F5SU2rm9KOLoAGCTG74H8Lui5tptOqxA816fMBGOgOSK9KNRq7nYEHAtFvOZ4IFX5HSqd7PDU/hNB85Afx85W0xFCkq1DD4vmUBwZJnhdCaD6tLxcqvRrlGrDIseIZ36haL91j5kMQmof8VKFeuEcSk4pbdvenjOQgfFoALAyIP1l6YlJI5zBQUlqiZicIzSx/tVKYECZcG4yOEPIzd0JoRvW596DCXOvXiev8LlOxf/1pAJAE1XrnhqY4QMhDJ8xEEJpN+3upmTwJ1CFXesgSfhOA5THnI/cKs3pC3ApX1Gh5QQD3tz2+n6lUZ/fkqCZe5T22PHzP3FXoNBsdaW9tZvsbEsiqyxtx2beLs4EHP+5yg8BH2aTI+UQzyKGqiuOKT394SSwOgKiUf3yAo5z5yY/7gOopOGCqbrEVYpFeiKyw7FZejpi5yFwBSCqnRCi+nkhUyIUCAEGSLfelnEDNLSC2R2U6Z6qsKFamdalTjwP30olE+S+veYqa18QKy0/RKjuQf8EAxL06Kybb5cqcJiWDkDW/VU702fo9YuEAS0S1z4r9H9s/FOYyu8XiMxvtcr/PvmYQzSIBsLBE5zyRrp//881ZZ/ZOQBIz+z/9tNU/39r/FmojU4sFsAnqW/v1/bN3oQ1mtk7A+rP7r3c/ntfPz+1ZBcksEMARlSjU+/vZ3dard++y98gbh/QYvfPTu1cb5+dI/hP0EcUsLphD6mpLmipAH+xmn7bOLv61e0M9wuI3X11818o+zZ5v1KUq+pBkFgeA5OcHBIxU38hmEcLXoZ9Ob0KAfpHqXrzrthDAxr6Ux9pJ8gsFoNUBAKHk6hv7u7vZ1p3u16FfqlOrETxNZC8untxu3clmn0L7S7ZykkxhUTaAhpvcpuPkyJxSP3+azd5BCBePNprTdQI8+/bdoz+vdbtrq0h+5ZC0Pyfl6vdTreyEpvF3fBGpkD3dSJlKfQNaD5W17x5dtKabm2W+e/Tdi7Xbt9darTsb54o6UBzoAbLTnGZ9KjRNB6gQMg7nS4yl9M/ugB1AaXW/fnSR5XwT3P8ldPHkxRoG6J5tSEbNeQsJA3xnQk5sZgBkwTtqBGnQAIBQjsyts33cAyBK9+t/f/3Wn/zhJ/++6L4A7Xlx+3ardfaDdCiN3sI86NUrvV5lsydJCk/biclrEKYAiBR3KBfAEnloHW5tnAPAamttrbUGvfDdug/x7zwC5V970X3xonsbt7+qku48Uz6vKDmjKCYSoiimJd1eV/gQgX8ASjEiuJplh4AxLPWHDdQHT2+vrkI3dP/30ZPMR8RfuwDxV0F5oPlv32md/bOiioxnagCTA5qmBV3JFROJJMumFUAgydkAkAWkFdwBo5wBkf9Tqf8rJlhFZW1t9cnFxZ8z14kPvbRmP3u7BfJv/Fj/R7IwTEYMTDbF1HikPbTyjyRMP1hVFz6Yegn5t4C03QHQA44VEPW7yf4WBBXHx6t2+evqk9XjDyYVouvr/7O2vv7ll4jg9tpadmNjf6tcX/IAOO9LMaD+9GEiwbbb4iVNkTMCYBeE61h+PARIbbVZIDg+PcYIf/1yfX11Lfxz9AO1dMKr3cw6IljHuNmN+tabH0aCEZzTzIPkKRURjETy7pv2oTAzAF+kB724HF0e+Yzym616dvfnUywX/MlkuqudB5PfVb2feZJBD8Kjq0Ccfbqfbv+lOXqA44ixVqNu5UCJ2v9nfFCHQv4HYaeKcHikQ2ThL6xaOT493caCZTLfAMFx4dtJtaQeZJ6sw/cZDPH2+Hg3WxHLp24Vi47rLRVRk8lk+80cAIq6U4MHgKz/aigvM9vhPRALRPvmm5Uvzzq91IRKCp3WWnhvb0CQOT3dldRE3SXVcnTUA86arS6K0ANlczYVgqp2ihGnhrCbgCBVwywcb2+vbCPBvsl8sxdu3SlMUKJq5/jJysqKDYDKacE00u7nuGiU8E6VYaoPYwHbLgmRWbwQ6oDNHOUCcMwYvSelao0CyA+y7WX2QMSV7Ve7lStKlCp0nqyH4csMPLe3Dbiniqa6eoojuGiK8CaLkPxgxOxDmpoVIL0zrCG8Al3g+pax4nonjMpKeGUP/qysnxWk1LgCfXtnLYzw4LE9eGr7uNawqp63cNwQwF51xu2fLLN5mZppJMY+aKhBS+G9cNRDkNdizHY47DBAae3n895FpXz+tGs/AE9Ab4W3q7qZH5+gpQZiYgdEPSyh9gf5Zw0loDpJHRkRCBmNulP4hKL/oRmOPnYYoLx6qdTcVTCFTjczBIBeuN/kdcWzpsahjAR+iZPpQuKzdxO8HZLOEMyhUUyiCBcAIlgexRQkH6GaYNnRYTesv8orLiUi8/8FHmjwHSrbGYbeIccTpDaALb9SAv/JsuW0fK38fgC8TtQBCA8jCmShPEXeB6bl8ONBM3c3XEoECvRzN+wumRTlmfwOvKaM3oJ3LagJLH5Coj6S9QhNbQJLSEfCjz1dsJRiSG4FPlgG+0YC7mV+efk33vkJk/+2u+eWv5mivNmHwV4RBhkrSvSKSHwWoriPye8ToOYyATBipAaovV2GAJ0fDaNAL4wggPBLUCLGUaB8a3X5P6JD+VeapMy4AtvhVh0IQdHaSQl0v1xmi0rko/L7BJA23QDbWI+jHgCCIQkbCikSUvW1DUUhbQX628tumHu8bKsXaF8T2hpXx0H85topFdF1UP40TGUghi42hIiPHL4/ABjGCLcKITmGBDYGcoFhbggQDa+8qj/ESlTNf3u2smzDPV6OAgBHMraFR7nR7glKpgVBUF4nxATLJlQdbdLxkXAK+XJCrmHMNmK7C7hluxkx5QlJcOHl5VEnZM6wEqUU5s46SD76iiNRBhfVl0IAnLPVixbMP0Ljs2xfkqE7eMpPtskngO4GQO07UCLcjEMtBoIlR0po6dV9/iFJ5PmXrWVXgVYnnRRME4Q/OSFx89O0WUywYLv9PIWHYcXXIpZPAN4L4IxZHEIIc4Ox/x4Q4E5BYkY5Ltp9QPM1vnoWtg0ey89F8Xhlp7mrKfQrFDVH+BxSfTZRYQb7oiI7lJ80jS8A2u1Fl5pIjbE1QheAwE0MMEjh2BE9EhQKKBHPy623jrdZRnOW1CDbg34DAAzDIOtVsfj9wmAnFyKYFwAaBgwXAOEBWB4ALBEyyuBAF7gJVrOMfLrmGi+gA2C4QrHNIJPLMDQoSxobbo937+yiFMZPnuwGAPdBcCQ9Kkhj7p/YoxUdQV48xTmywrjGtTqpbtiTl8DaQTO4A2SF52leKoLbT9TzlGd3F0lJcwTYHAOAHgAd57D8S9/bQTDBgxeUyVSTGCYZlpfCrZY7y0JEU2CdgsCjDgDHo/OKito+XUDbFkYxz1wBUE+r4yqEGx8YlmES2Bm8iHwYi+k0xTRdaYalzKq7plQTyR+7ZOw25qU+jFj9HkOOp3HhH9TmogDuRzmk/kh8lMkBAGfVI/483qCpmmeZjnP3ZRXkv4zFkVMmmXwaGn9rsOVlLA09TwBiQg9g7UFWigaiDk8Nkvt6PK41BFpyE7gBqjJFN+JxE7S9WkmUr0jv8joAoC4SAA/CDoAe+U/7W9K0NMsU9MKEN+OMIUU/BPlpudAvl3+t58kJDb8QAEqlRwMZcZ9DvpLDAOjrQuMWNbA9WbUsw4wp+SuvBtEYHuTX4g0pDXE+tD0aua/sdXSPntQcAUYjMUE0OZxBw2Ek+lMwBd5xHrVSSSzGY7nq1X2WqTwKdnJY+hppO53Ulf2Yrm6fJ8CmPhj8t5sE8T1SHLxKZ0tW0GK6s/ZHSuAUrecxrwFin1OjaR3MNpGuDbaJEE5QPb6Q7gCQ8wPI7eCXNrOnIGPHVn1nIjgAGBBQaTYhWu8bPZLw5nh4XgLp1Zqz4IInvuMAHDkC2OnNEwCltVK72RRq5M6JdxNxwQK/4gCQspgQi1rMLLh9Otoq3e9XdgTd2SeFPozQ/DUAkjRHgJ1cRH65VbCXol0bpe1tk4ZmOhM2pCqiWLTiMbUzigqqu69fSzyMYNYwREaOXhBqXgmJ1AkxtOHNwnwA7CFTVRJbtloDwAnp2YgulazccAkINV3JOrIaMZWxH2h2/vvB9wxIH48fmZQrWKBjsbHsF9FMjQDSNV9rniEf8sPwKbKOSaEeGAMQDYN2AVA5K24dxZAZcKlmtZNCHhTkfx8fyY+e02OX0ocB6DQzBwDnbInIVpx3E5REeg86SMlScQiAdxOb8biFzICpNrGnZ3ZQ+8c117QIAcTjkndBg6gyw2bQ/TmhjwOA/OAapWHbkbLkPalB9dhEkR8ZAfKAR0faUSNm1uzHQH6hEX+vueel8MPLuCaNOdsRACX15gBgJzsqbFKh5DGA4cSJhO8TJR4eGIYanYICEY8G4xk2g5Six+C/4w/dEsEPzSOr5/oEbx6qkiMTmB0A268Mjh1EZoYAtERTnoM+OVaEHmDwHCu6vZt92zwB9Xiuac8vkSck83oMaEau1gHIGUbFcUkDgO+HAHSa8rd5LvQx+ftsUpVx2tUByNGDc0nwN0XJkRw4fuzfm7v7ID0OLyjUBWAGYC81M9YA+TXZo+9oq6tRqpOu8QQ++0ONHPS84i+Q+AgAav+7rKg7R9cwgHAoRGjZOWAl03SueGjytV59Y2O3STjkNDLa+LNcnsnFYkh+nvACUNRmCQPYxU4OFRwAalMiZwXA8v+9zCYN2nWKk5AFKyYIdAQmwCiXE4EIR1Ihxtl6UHXrM1IipDiHucv3moYNwFM5sKslsU56zx/nMQDi9yRybg6gJ++yyUNob5z0wQUA4rGYgGQHCF6RXsO86vUDZkxARPBes6AfvtBsA1gaA4ioIgB4Dp5R+R17gYBUVL9bkEPXyR9RQf5kSaBdx/H4mBV/HxNAeF2poElhAs1pSfKEHN8c0kCjASjPATaASQAldQRwgvfEKxRhL6jk5wJAi21M8BA190DpaaHRuDRzalpMJJPJfiUvw0Cn8LJMjv+e1uKaoWkH2rgB2FmkyKFhqE5oavuECAaw5wJ+N/D6ABBFaKpDU1EeKooiqSpeemNRMkTCaUBe0zQhMg4A7ahrmiEaB3FNuSINAsgdaSoeEx2HHInkkKqhYKTnexP79SoktYGATf4J2ho4SjDdsldO2MRWHaVy4L0y/QU08SQAgjIPDFbUNPOqRyQYKmJq2uZwRLmHs9O5XISYyoSvBwCCShkQwBNhgiTOfcOERR0eW0Wnbk0MQF8FIMDVi388OJgQlaEegIgpJ8vDAZFG4fYBTdjrKb73D17vhSgIpEW2jApu9n69UqjxeBCQ8d+kDXA0AcDOSYpFY1JYTMoR2oxrOfBvaFEJVUYLCEAgxpPhMw1kqGVkcJVQ8jWGuYcbi5F0XQc/6px71i2I3ARanlSBIorSJHMk6YiuxS1dRrLLeES5JcQ0w9RRB/TIOQFMPBUM0RtMGUcAtHBgHZmCIE/KBZH11xPdCSPcMo+0A8AG/yUj+QUYsHOMzKAOYKY4hxL66GzAVezBDPyOaiICdNY8gnIlhmXFYjwxqYaTyccBGAGwLRONh3YRYo1czY5wJWmaczShj81nBotHw8PNOBCTJSAQ7NcLwmWxaMRj+hR7ngk+FjOMYkMQ+EEdQiPH2KvcU4wBPqeUV5OXyDzNRgwxQInFLLF08LwxxWsJmCGUSgauQEdVNMyB3RJUj5/qIJOvZdaR4KMpOZMzB7cuPHtuJhJG3PTv+pZgPmyJovUs1mg8g4Z41kCrMXbKoKZMdxBrykNA7tSZYsWfP3/2DIU8YqKkXYl3rgO4fG+IJa2BCtRw6EQ+0C7SlAfJpj3F5MleqpamwfTXskpJ0dJo32+GQE8riRAnHUEUEj86HIZKMH2jFn6OzBXsyIclw0JXkHyVTBY13T8AHbeSCXR1CRTjkBnJX2OmPQky05l6EgaqklH66quvRFY80P12PkHwWokVMbtRcukMUa1NfRZnplsN0JDQT+AgDyZupn8A3UqWReD+qpRmXIsaJ9PLfyMA96oRKavJZEKEgKnk2w2B/RfLZeAWxYr7N2T1Bqe5btQD7vQITKMgRk0m28mDiG8AU2yzMKsQPfMugrnJabTZ71aBCVkaYtV22+D9DWUQZh+W2zCxSPPuUwFE6kan6W4IQHgIaJW9236T8GnFBCGX0DypJ1OuEJxo3uw84017YIxASbRDZckvAJ98U+7XZLfK3LD9Z7oYw60TtJ5uv6n7BSi022nviQaCu+l50pvbgCexDFPjv7e3/AJstCu0J1HEcTcWY5a7VThPKk6ulKv+3FCqXJ9T8886EnOejRDky11/v+vsetwVl/pEt9vgQzTuXQJE1OdA6EnznnCf7H4h7Pyaw515xI06MTXjmfyZr6g6qVYn3e90dTI3aW6RSnGf+I4tfJKpWnVfx/mRK7Zcs7xUNfXpbzmzEfJ5hvR9T5iz+l1NfRb3zDlbCaQac/VCuUkXzdl3E9VqzGd10x8g1NDx2YjrVj+KmnjVH0XxtVptpmupFgFg7+HbVHMK77pqcXjXorO6IPM7krTDz++uyHle14nvUVTQjZabOUXXBeeyyxhOIOm6ksupKkhPzfGuyzlemDo8xAAQzoWjhiGyiVIR3TYK/7Z7Z953vs7/xlfnytdL0zwwSvi+V9O81IVIZCF31s79zt0RQwRdumvflzq8NvgzvzTYfe2xc2lzZHTnMfn5X9u8dOXiaWr86uylzx1gjGHhd5cv9O713+L6+N/o+v7F3d8f/A8UAoAAIAAIAAKAACAACAACgAAgAAgAAoAAIAAIAAKAACAACAACgAAgAAgAAoApy/8DQE/AC3UXh/UAAAAASUVORK5CYII=",da="data:image/png;base64,"+te;var Ct=`
/* === MiLiOS v6.0 \u2014 2026 Material 3 Expressive + Ultra-Fast Mobile-First Architecture ===
 * Zero canvas loops, zero backdrop-blur lag, 0.5px hairline borders, 6 themes, 3 UI modes,
 * custom in-UI dropdowns (zero native select), inline SVG flags (zero emojis), tabbed user studio.
 */
:root, [data-theme="obsidian"] {
  color-scheme: dark;
  --bg: #0b0d12;
  --surface-1: #12151d;
  --surface-2: #181c26;
  --surface-3: #202634;
  --border: rgba(255, 255, 255, 0.08);
  --border-hi: rgba(255, 255, 255, 0.18);
  --text: #f1f5f9;
  --text-2: #cbd5e1;
  --muted: #8492a6;
  --accent: #10b981;
  --accent-soft: rgba(16, 185, 129, 0.14);
  --accent-on: #042f2e;
  --c-tg: #38bdf8;
  --c-backup: #10b981;
  --c-theme: #a78bfa;
  --c-update: #f59e0b;
  --c-sec: #818cf8;
  --c-lang: #2dd4bf;
  --c-danger: #fb7185;
  --c-chan: #0ea5e9;
  --c-amber: #f59e0b;
  --danger: #fb7185;
  --r-card: 22px;
  --r-ctl: 999px;
  --r-in: 12px;
  --pad-card: 15px;
  --gap-main: 12px;
  --fs: 13.5px;
  --font: 'Vazirmatn', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
  --mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  --sp-fast: 240ms cubic-bezier(0.34, 1.45, 0.64, 1);
  --sp-med: 340ms cubic-bezier(0.22, 1.18, 0.36, 1);
  --fx-fast: 140ms cubic-bezier(0.2, 0, 0, 1);
}

[data-theme="oled"] {
  color-scheme: dark;
  --bg: #000000;
  --surface-1: #0a0c10;
  --surface-2: #12151c;
  --surface-3: #1a1f29;
  --border: rgba(255, 255, 255, 0.09);
  --border-hi: rgba(255, 255, 255, 0.20);
  --text: #f8fafc;
  --text-2: #cbd5e1;
  --muted: #7c8b9e;
  --accent: #2dd4bf;
  --accent-soft: rgba(45, 212, 191, 0.14);
  --accent-on: #042f2e;
}

[data-theme="slate"] {
  color-scheme: dark;
  --bg: #0a101d;
  --surface-1: #11192c;
  --surface-2: #18233c;
  --surface-3: #213050;
  --border: rgba(148, 163, 184, 0.12);
  --border-hi: rgba(148, 163, 184, 0.26);
  --text: #f1f5f9;
  --text-2: #cbd5e1;
  --muted: #8b9bb4;
  --accent: #38bdf8;
  --accent-soft: rgba(56, 189, 248, 0.15);
  --accent-on: #082f49;
}

[data-theme="dusk"] {
  color-scheme: dark;
  --bg: #151110;
  --surface-1: #1f1917;
  --surface-2: #29211e;
  --surface-3: #352b27;
  --border: rgba(255, 235, 224, 0.09);
  --border-hi: rgba(255, 235, 224, 0.20);
  --text: #f6ebe5;
  --text-2: #d6c3b9;
  --muted: #9e8a80;
  --accent: #ff9e7d;
  --accent-soft: rgba(255, 158, 125, 0.15);
  --accent-on: #3b1306;
}

[data-theme="frost"] {
  color-scheme: light;
  --bg: #f4f6f9;
  --surface-1: #ffffff;
  --surface-2: #eef2f6;
  --surface-3: #e2e8f0;
  --border: rgba(15, 23, 42, 0.09);
  --border-hi: rgba(15, 23, 42, 0.20);
  --text: #0f172a;
  --text-2: #334155;
  --muted: #64748b;
  --accent: #059669;
  --accent-soft: rgba(5, 150, 105, 0.12);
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

[data-theme="sand"] {
  color-scheme: light;
  --bg: #fbf6ee;
  --surface-1: #ffffff;
  --surface-2: #f3ece2;
  --surface-3: #e8ded0;
  --border: rgba(54, 47, 43, 0.10);
  --border-hi: rgba(54, 47, 43, 0.22);
  --text: #1f1a16;
  --text-2: #4a3f37;
  --muted: #78695f;
  --accent: #a8330f;
  --accent-soft: rgba(168, 51, 15, 0.11);
  --accent-on: #ffffff;
  --c-tg: #0369a1;
  --c-backup: #15803d;
  --c-theme: #7e22ce;
  --c-update: #b45309;
  --c-sec: #4338ca;
  --c-lang: #0f766e;
  --c-danger: #be123c;
  --c-chan: #0369a1;
  --c-amber: #b45309;
  --danger: #be123c;
}

/* UI Layout Styles */
[data-ui="minimal"] {
  --r-card: 12px;
  --r-ctl: 10px;
  --r-in: 8px;
}
[data-ui="compact"] {
  --r-card: 16px;
  --r-ctl: 999px;
  --r-in: 10px;
  --pad-card: 11px;
  --gap-main: 8px;
}

/* Font Presets */
[data-font="system"] { --font: system-ui, -apple-system, 'Segoe UI', Roboto, Tahoma, sans-serif; }
[data-font="mono"] { --font: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Vazirmatn', monospace; }

*, *::before, *::after { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }

html, body {
  margin: 0; padding: 0; min-height: 100%;
  background: var(--bg); color: var(--text);
  font-family: var(--font); font-size: var(--fs); line-height: 1.55;
  overflow-x: hidden;
  text-rendering: optimizeSpeed;
  -webkit-font-smoothing: antialiased;
}

::-webkit-scrollbar { width: 5px; height: 5px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: var(--border-hi); border-radius: 99px; }

/* Auth & Client Status Center Wrapper */
.center-wrap {
  min-height: 100vh; display: grid; place-items: center; padding: 16px;
}
.auth-card {
  width: min(420px, 100%); background: var(--surface-1);
  border: 0.5px solid var(--border-hi); border-radius: var(--r-card);
  padding: 20px; display: flex; flex-direction: column; gap: 14px;
}

/* App Shell \u2014 Mobile-first -> Desktop */
.shell {
  width: 100%; max-width: 540px; margin: 0 auto;
  padding: 10px 10px 76px;
  display: flex; flex-direction: column; gap: var(--gap-main);
}
@media (min-width: 900px) {
  .shell { max-width: 1100px; padding: 16px 24px 40px; gap: 14px; }
}

/* Top Header \u2014 Ultra-thin 0.5px hairline, ZERO borders around icon buttons, semantic colors */
.topbar {
  position: sticky; top: 8px; z-index: 40;
  display: flex; align-items: center; justify-content: space-between; gap: 6px;
  padding: 7px 11px; border-radius: var(--r-card);
  background: var(--surface-1);
  border: 0.5px solid var(--border);
}

.brand-grp { display: flex; align-items: center; gap: 9px; min-width: 0; }
.brand-logo {
  width: 32px; height: 32px; border-radius: 10px; overflow: hidden; flex-shrink: 0;
  display: grid; place-items: center; background: var(--surface-2);
  border: 0.5px solid var(--border);
}
.brand-logo img, .brand-logo svg { width: 100%; height: 100%; object-fit: cover; display: block; }
.brand-txt { display: flex; flex-direction: column; line-height: 1.18; min-width: 0; }
.brand-name { font-size: 14px; font-weight: 700; color: var(--text); white-space: nowrap; }
.brand-sub { font-size: 10.5px; color: var(--muted); font-family: var(--mono); }

.hdr-actions { display: flex; align-items: center; gap: 1px; flex-wrap: nowrap; overflow-x: auto; scrollbar-width: none; }
.hdr-actions::-webkit-scrollbar { display: none; }
.hdr-ico {
  width: 34px; height: 34px; padding: 0; flex-shrink: 0;
  border: none !important; background: transparent !important; box-shadow: none !important;
  color: var(--ico-c, var(--text-2)); border-radius: 10px;
  display: inline-flex; align-items: center; justify-content: center;
  cursor: pointer; position: relative; text-decoration: none;
  transition: transform var(--fx-fast), opacity var(--fx-fast);
}
.hdr-ico svg { width: 18px; height: 18px; stroke-width: 1.85; }
.hdr-ico:hover { opacity: 0.85; transform: translateY(-1px); }
.hdr-ico:active { transform: scale(0.88); }
.hdr-ico .dot {
  position: absolute; top: 5px; inset-inline-end: 5px;
  width: 6px; height: 6px; border-radius: 50%;
  background: var(--c-update); display: none;
}
.hdr-ico.has-dot .dot { display: block; }
.lang-pill { font-size: 11px; font-weight: 700; font-family: var(--mono); min-width: 30px; }

/* Color-coded header buttons */
.ic-tg { --ico-c: var(--c-tg); }
.ic-backup { --ico-c: var(--c-backup); }
.ic-theme { --ico-c: var(--c-theme); }
.ic-update { --ico-c: var(--c-update); }
.ic-sec { --ico-c: var(--c-sec); }
.ic-lang { --ico-c: var(--c-lang); }
.ic-danger, .hdr-ico.danger { --ico-c: var(--c-danger); }
.ic-chan { --ico-c: var(--c-chan); }
.ic-menu { --ico-c: var(--text); }

/* M3E Navigation Dock */
.dock {
  display: grid; grid-template-columns: repeat(4, 1fr); gap: 4px;
  padding: 5px; border-radius: var(--r-card);
  background: var(--surface-1); border: 0.5px solid var(--border);
}
.dock-btn {
  border: none; background: transparent; color: var(--muted);
  padding: 8px 4px; border-radius: var(--r-ctl);
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px;
  font-family: var(--font); font-size: 11.5px; font-weight: 600; cursor: pointer;
  transition: color var(--fx-fast), background var(--fx-fast), transform var(--sp-fast), border-radius var(--sp-fast);
}
.dock-btn svg { width: 18px; height: 18px; stroke-width: 1.8; }
.dock-btn:active { transform: scale(0.94); border-radius: 12px; }
.dock-btn.active { background: var(--accent-soft); color: var(--accent); }

/* Main Tab Window */
.win {
  display: none; flex-direction: column;
  background: var(--surface-1); border: 0.5px solid var(--border);
  border-radius: var(--r-card); overflow: visible;
}
.win.active { display: flex; animation: winIn .2s cubic-bezier(0.2, 0, 0, 1); }
@keyframes winIn { from { opacity: 0; transform: translateY(5px); } to { opacity: 1; transform: translateY(0); } }

.win-head {
  display: flex; align-items: center; justify-content: space-between; gap: 8px;
  padding: 11px 14px; border-bottom: 0.5px solid var(--border);
  background: var(--surface-1); border-radius: var(--r-card) var(--r-card) 0 0;
}
.win-title { display: flex; align-items: center; gap: 8px; font-size: 14px; font-weight: 700; color: var(--text); }
.win-title svg { width: 17px; height: 17px; color: var(--accent); stroke-width: 1.85; }
.win-tools { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
.win-body { padding: var(--pad-card); display: flex; flex-direction: column; gap: 12px; }

/* M3E Buttons */
.btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 6px;
  height: 36px; padding: 0 14px; border-radius: var(--r-ctl);
  border: 0.5px solid var(--border-hi); background: var(--surface-2); color: var(--text);
  font-family: var(--font); font-size: 12.5px; font-weight: 600;
  cursor: pointer; text-decoration: none; white-space: nowrap;
  transition: transform var(--sp-fast), border-radius var(--sp-fast), background var(--fx-fast), border-color var(--fx-fast);
}
.btn svg { width: 15px; height: 15px; stroke-width: 1.85; flex-shrink: 0; }
.btn:hover { background: var(--surface-3); }
.btn:active { transform: scale(0.96); border-radius: 10px; }
.btn.sm { height: 31px; padding: 0 11px; font-size: 11.5px; }
.btn.btn-prim { background: var(--accent); color: var(--accent-on); border-color: transparent; }
.btn.btn-prim:hover { opacity: 0.92; background: var(--accent); }
.btn.btn-tonal { background: var(--accent-soft); color: var(--accent); border-color: transparent; }
.btn.btn-tg { background: rgba(56, 189, 248, 0.14); color: var(--c-tg); border-color: rgba(56, 189, 248, 0.32); }
.btn.btn-danger { background: rgba(251, 113, 133, 0.10); color: var(--c-danger); border-color: rgba(251, 113, 133, 0.25); }

/* Circular Quick-Create User Orbs (Theme-Harmonized M3E) */
.orb-strip {
  display: grid; grid-template-columns: repeat(5, 1fr); gap: 8px;
  padding: 2px 0 4px;
}
.orb-btn {
  display: flex; flex-direction: column; align-items: center; gap: 5px;
  border: none; background: transparent; cursor: pointer; padding: 2px 0;
  font-family: var(--font); color: var(--text-2);
  transition: transform var(--sp-fast);
}
.orb-btn:active { transform: scale(0.9); }
.orb-ring {
  width: 52px; height: 52px; border-radius: 50%;
  background: var(--surface-2);
  border: 0.5px solid var(--orb-c, var(--accent));
  color: var(--orb-c, var(--accent));
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  font-family: var(--mono); font-size: 12px; font-weight: 700; line-height: 1.1;
  transition: background var(--fx-fast), border-radius var(--sp-fast), transform var(--sp-fast);
}
.orb-btn:hover .orb-ring { background: var(--accent-soft); }
.orb-btn:active .orb-ring { border-radius: 16px; }
.orb-ring small { font-size: 9px; font-weight: 600; opacity: 0.8; font-family: var(--font); }
.orb-lbl { font-size: 10.5px; font-weight: 600; color: var(--muted); white-space: nowrap; }

/* Inline SVG Flags */
.svg-flag {
  width: 20px; height: 14px; border-radius: 3px; flex-shrink: 0;
  display: inline-block; vertical-align: middle;
  box-shadow: 0 0 0 0.5px rgba(255,255,255,0.16);
  overflow: hidden;
}

/* Custom In-UI Dropdown (ZERO native OS select popups) */
.m3-dd { position: relative; width: 100%; }
.m3-dd.inline { width: auto; min-width: 132px; }
.m3-dd-btn {
  width: 100%; min-height: 37px; padding: 7px 11px;
  border-radius: var(--r-in); border: 0.5px solid var(--border-hi);
  background: var(--bg); color: var(--text);
  font-family: var(--font); font-size: 12.5px; font-weight: 500;
  display: flex; align-items: center; justify-content: space-between; gap: 8px;
  cursor: pointer; text-align: start;
  transition: border-color var(--fx-fast), background var(--fx-fast);
}
.m3-dd.inline .m3-dd-btn { min-height: 31px; padding: 0 11px; border-radius: var(--r-ctl); font-size: 11.5px; background: var(--surface-2); }
.m3-dd.open .m3-dd-btn { border-color: var(--accent); }
.m3-dd-val { display: inline-flex; align-items: center; gap: 7px; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.m3-dd-chev { width: 14px; height: 14px; color: var(--muted); flex-shrink: 0; transition: transform .18s ease; }
.m3-dd.open .m3-dd-chev { transform: rotate(180deg); color: var(--accent); }
.m3-dd-panel {
  position: absolute; top: calc(100% + 5px); inset-inline: 0; z-index: 120;
  min-width: 175px; max-height: 230px; overflow-y: auto;
  background: var(--surface-1); border: 0.5px solid var(--border-hi);
  border-radius: 14px; padding: 4px;
  display: none; flex-direction: column; gap: 2px;
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.42);
}
.m3-dd.open .m3-dd-panel { display: flex; animation: ddIn .15s ease; }
@keyframes ddIn { from { opacity: 0; transform: translateY(-4px); } to { opacity: 1; transform: translateY(0); } }
.m3-dd-opt {
  width: 100%; border: none; background: transparent; color: var(--text-2);
  padding: 8px 10px; border-radius: 9px; cursor: pointer;
  font-family: var(--font); font-size: 12px; font-weight: 500;
  display: flex; align-items: center; justify-content: space-between; gap: 8px;
  text-align: start; transition: background var(--fx-fast), color var(--fx-fast);
}
.m3-dd-opt:hover { background: var(--surface-2); color: var(--text); }
.m3-dd-opt.on { background: var(--accent-soft); color: var(--accent); font-weight: 700; }
.m3-dd-opt-l { display: inline-flex; align-items: center; gap: 7px; min-width: 0; }
.m3-dd-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--accent); opacity: 0; flex-shrink: 0; }
.m3-dd-opt.on .m3-dd-dot { opacity: 1; }

/* KPI Grid */
.kpi-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; }
@media (min-width: 900px) { .kpi-grid { grid-template-columns: repeat(4, 1fr); gap: 10px; } }
.kpi {
  background: var(--surface-2); border: 0.5px solid var(--border);
  border-radius: calc(var(--r-card) - 4px); padding: 12px 14px;
  display: flex; flex-direction: column; gap: 6px;
}
.kpi-top { display: flex; align-items: center; justify-content: space-between; color: var(--muted); font-size: 11.5px; font-weight: 600; }
.kpi-top svg { width: 16px; height: 16px; color: var(--accent); stroke-width: 1.8; }
.kpi-val { font-size: 20px; font-weight: 700; color: var(--text); font-variant-numeric: tabular-nums; line-height: 1.2; }
.kpi-sub { font-size: 11px; color: var(--muted); display: flex; align-items: center; gap: 5px; flex-wrap: wrap; }

.pill {
  display: inline-flex; align-items: center; gap: 5px;
  padding: 2px 8px; border-radius: 99px;
  font-size: 10.5px; font-weight: 600; font-family: var(--mono);
  background: var(--accent-soft); color: var(--accent);
}
.pill.muted { background: var(--surface-3); color: var(--text-2); }
.pill.cyan { background: rgba(56, 189, 248, 0.14); color: var(--c-tg); }
.pill.amber { background: rgba(245, 158, 11, 0.15); color: var(--c-amber); }
.pill.danger { background: rgba(251, 113, 133, 0.14); color: var(--c-danger); }

/* Key-Value & Client Apps Cards */
.kv-card {
  background: var(--surface-2); border: 0.5px solid var(--border);
  border-radius: calc(var(--r-card) - 4px); padding: 12px 14px;
  display: flex; flex-direction: column; gap: 6px;
}
.kv-row {
  display: flex; align-items: center; justify-content: space-between; gap: 10px;
  padding: 5px 0; border-bottom: 0.5px solid var(--border); font-size: 12px;
}
.kv-row:last-child { border-bottom: none; padding-bottom: 0; }
.kv-k { color: var(--muted); }
.kv-v { color: var(--text); font-family: var(--mono); font-weight: 600; direction: ltr; text-align: end; }

/* User Cards */
.user-grid { display: grid; grid-template-columns: 1fr; gap: 10px; }
@media (min-width: 900px) { .user-grid { grid-template-columns: repeat(2, 1fr); } }
.ucard {
  background: var(--surface-2); border: 0.5px solid var(--border);
  border-radius: calc(var(--r-card) - 2px); padding: var(--pad-card);
  display: flex; flex-direction: column; gap: 10px;
  content-visibility: auto; contain-intrinsic-size: auto 230px;
}
.u-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 8px; }
.u-name { font-size: 14.5px; font-weight: 700; color: var(--text); }
.u-path { font-size: 11px; color: var(--muted); font-family: var(--mono); direction: ltr; }
.u-bar { height: 6px; border-radius: 99px; background: var(--surface-3); overflow: hidden; }
.u-bar i { display: block; height: 100%; border-radius: 99px; background: var(--accent); }
.u-meta { display: flex; justify-content: space-between; font-size: 11.5px; color: var(--muted); font-variant-numeric: tabular-nums; }
.u-tags { display: flex; flex-wrap: wrap; gap: 5px; align-items: center; }

/* M3E Connected Button Groups */
.u-acts4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 2px; }
.u-acts2 { display: grid; grid-template-columns: repeat(2, 1fr); gap: 3px; }
.u-acts4 .btn, .u-acts2 .btn { border-radius: 6px; padding: 0 6px; font-size: 11.5px; height: 33px; }
.u-acts4 .btn:first-child, .u-acts2 .btn:first-child { border-start-start-radius: var(--r-ctl); border-end-start-radius: var(--r-ctl); }
.u-acts4 .btn:last-child, .u-acts2 .btn:last-child { border-start-end-radius: var(--r-ctl); border-end-end-radius: var(--r-ctl); }
.u-more { display: none; padding-top: 8px; border-top: 0.5px solid var(--border); flex-direction: column; gap: 6px; }
.u-more.open { display: flex; }

/* M3E Grouped (Segmented) Lists */
.ui-list { display: flex; flex-direction: column; gap: 2px; max-height: 250px; overflow-y: auto; }
.ui-row {
  display: flex; align-items: center; justify-content: space-between; gap: 8px;
  padding: 8px 11px; border-radius: 4px;
  background: var(--surface-2); border: 0.5px solid var(--border);
  font-size: 12px; content-visibility: auto; contain-intrinsic-size: auto 40px;
}
.ui-row:first-child { border-top-left-radius: 16px; border-top-right-radius: 16px; }
.ui-row:last-child { border-bottom-left-radius: 16px; border-bottom-right-radius: 16px; }
.ui-row:only-child { border-radius: 16px; }
.ui-row-main { display: flex; align-items: center; gap: 7px; min-width: 0; font-family: var(--mono); direction: ltr; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ui-row-acts { display: flex; align-items: center; gap: 5px; flex-shrink: 0; }

/* Country Selector Chips with SVG Flags */
.reg-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(100px, 1fr)); gap: 6px; }
.reg-chip {
  display: flex; align-items: center; justify-content: space-between; gap: 6px;
  padding: 8px 9px; border-radius: 12px;
  border: 0.5px solid var(--border); background: var(--surface-2);
  color: var(--text-2); font-size: 11.5px; font-weight: 600; cursor: pointer;
  transition: border-radius var(--sp-fast), background var(--fx-fast), color var(--fx-fast), transform var(--sp-fast);
}
.reg-chip:active { transform: scale(0.95); }
.reg-chip.on { border-color: var(--accent); color: var(--accent); background: var(--accent-soft); border-radius: var(--r-ctl); }
.reg-chip-l { display: inline-flex; align-items: center; gap: 6px; min-width: 0; overflow: hidden; }
.cc-code {
  display: inline-flex; align-items: center; justify-content: center;
  padding: 1px 5px; border-radius: 5px; font-size: 10px; font-weight: 700;
  font-family: var(--mono); background: var(--surface-3); color: var(--text);
}
.reg-chip.on .cc-code { background: var(--accent); color: var(--accent-on); }

/* Tabbed User Editor + ${_m("ZGlhbE1vZGU=")} + Port Chips + Toggle Switch */
.u-tabs {
  display: grid; grid-template-columns: repeat(4, 1fr); gap: 4px;
  padding: 4px; border-radius: 14px; background: var(--bg);
  border: 0.5px solid var(--border);
}
.u-tab {
  border: none; background: transparent; color: var(--muted);
  padding: 7px 4px; border-radius: 10px; font-family: var(--font);
  font-size: 11px; font-weight: 600; cursor: pointer;
  transition: background var(--fx-fast), color var(--fx-fast);
}
.u-tab.on { background: var(--accent-soft); color: var(--accent); }
.u-pane { display: none; flex-direction: column; gap: 11px; }
.u-pane.on { display: flex; }

.port-grid { display: flex; flex-wrap: wrap; gap: 5px; }
.port-chip {
  padding: 4px 10px; border-radius: 99px; font-family: var(--mono); font-size: 11px; font-weight: 600;
  border: 0.5px solid var(--border-hi); background: var(--bg); color: var(--muted); cursor: pointer;
}
.port-chip.on { background: var(--accent-soft); border-color: var(--accent); color: var(--accent); }

.sw-row {
  display: flex; align-items: center; justify-content: space-between; gap: 10px;
  padding: 8px 11px; border-radius: 12px; background: var(--surface-2); border: 0.5px solid var(--border);
}
.m3-sw {
  position: relative; width: 42px; height: 24px; border-radius: 99px;
  background: var(--surface-3); border: 0.5px solid var(--border-hi);
  cursor: pointer; flex-shrink: 0; transition: background var(--fx-fast), border-color var(--fx-fast);
}
.m3-sw::after {
  content: ''; position: absolute; top: 3px; inset-inline-start: 3px;
  width: 16px; height: 16px; border-radius: 50%; background: var(--text-2);
  transition: transform var(--sp-fast), background var(--fx-fast);
}
.m3-sw.on { background: var(--sw-c, var(--accent)); border-color: transparent; }
.m3-sw.on::after { transform: translateX(18px); background: #fff; }
[dir="rtl"] .m3-sw.on::after { transform: translateX(-18px); }

/* MiLi Stealth Engine Bar \u2014 Ultra-Slim Minimal M3E Strip */
.stealth-card {
  border-radius: 12px; border: 0.5px solid var(--border-hi);
  background: var(--bg); padding: 7px 10px;
  display: flex; flex-direction: column; gap: 8px;
  transition: border-color var(--fx-fast), background var(--fx-fast);
}
.stealth-card.on {
  border-color: var(--accent);
  background: linear-gradient(90deg, var(--accent-soft), var(--bg) 70%);
}
.stealth-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; min-height: 28px; }
.stealth-title { display: flex; align-items: center; gap: 7px; font-size: 11.5px; font-weight: 600; color: var(--text); min-width: 0; }
.stealth-ico {
  width: 24px; height: 24px; border-radius: 7px; flex-shrink: 0;
  display: grid; place-items: center;
  background: var(--accent-soft); color: var(--accent); border: 0.5px solid var(--border);
}
.stealth-ico svg { width: 14px; height: 14px; display: block; flex-shrink: 0; }
.stealth-tag {
  font-family: var(--mono); font-size: 9.5px; font-weight: 600; letter-spacing: 0.02em;
  padding: 1px 6px; border-radius: 99px; color: var(--accent);
  background: var(--accent-soft); border: 0.5px solid var(--border);
}
.stealth-card .m3-sw { width: 34px; height: 19px; }
.stealth-card .m3-sw::after { top: 2px; inset-inline-start: 2px; width: 13px; height: 13px; }
.stealth-card .m3-sw.on::after { transform: translateX(15px); }
[dir="rtl"] .stealth-card .m3-sw.on::after { transform: translateX(-15px); }
.stealth-body {
  display: none; flex-direction: column; gap: 7px;
  padding-top: 7px; border-top: 0.5px solid var(--border);
}
.stealth-note {
  font-size: 10px; line-height: 1.45; color: var(--muted);
  padding: 5px 8px; border-radius: 8px; background: var(--surface-2); border: 0.5px solid var(--border);
}

/* Scanner Quick Actions & Latency Badges */
.scan-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.scan-actions .btn { flex: 1 1 auto; justify-content: center; }
.ping-badge {
  display: inline-flex; align-items: center; justify-content: center;
  min-width: 48px; padding: 2px 7px; border-radius: 99px;
  font-family: var(--mono); font-size: 10px; font-weight: 700; flex-shrink: 0;
  border: 0.5px solid var(--border-hi); background: var(--bg); color: var(--muted);
}
.ping-badge.ok { color: #10b981; border-color: rgba(16,185,129,0.35); background: rgba(16,185,129,0.1); }
.ping-badge.mid { color: #f59e0b; border-color: rgba(245,158,11,0.35); background: rgba(245,158,11,0.1); }
.ping-badge.bad { color: #ef4444; border-color: rgba(239,68,68,0.35); background: rgba(239,68,68,0.1); }

/* Country-Flag Random ${_m("UHJveHlJUA==")} Picker Grid */
.cc-picker-box {
  display: none; flex-direction: column; gap: 8px; padding: 10px;
  border-radius: 14px; background: var(--bg); border: 0.5px solid var(--accent);
}
.cc-picker-box.open { display: flex; }
.cc-picker-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(62px, 1fr)); gap: 5px; }
.cc-pick-btn {
  display: flex; align-items: center; justify-content: center; gap: 5px;
  padding: 6px 4px; border-radius: 9px; border: 0.5px solid var(--border);
  background: var(--surface-2); color: var(--text); font-family: var(--mono); font-size: 10.5px; font-weight: 700;
  cursor: pointer; transition: border-color var(--fx-fast), transform var(--sp-fast);
}
.cc-pick-btn:hover { border-color: var(--accent); color: var(--accent); }
.cc-pick-btn:active { transform: scale(0.93); }

/* Forms & Inputs \u2014 Hairline borders */
.field { display: flex; flex-direction: column; gap: 5px; }
.field label { font-size: 11.5px; font-weight: 600; color: var(--muted); }
input[type="text"], input[type="password"], input[type="number"], textarea {
  width: 100%; padding: 9px 11px; border-radius: var(--r-in);
  border: 0.5px solid var(--border-hi); background: var(--bg); color: var(--text);
  font-family: var(--font); font-size: 12.5px; outline: none;
  transition: border-color var(--fx-fast);
}
input:focus, textarea:focus { border-color: var(--accent); }
.mono { font-family: var(--mono) !important; direction: ltr; text-align: left; }
.form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
@media (max-width: 560px) { .form-grid { grid-template-columns: 1fr; } }

/* Color-Coded Fluid Modals \u2014 Spring from clicked button to screen center */
.modal-bg {
  position: fixed; inset: 0; z-index: 90;
  display: grid; place-items: center; padding: 14px;
  background: rgba(0, 0, 0, 0.72);
  opacity: 0; pointer-events: none;
  transition: opacity .2s ease;
}
.modal-bg.open { opacity: 1; pointer-events: auto; }
.modal-card {
  width: min(560px, 100%); max-height: 88vh;
  background: var(--surface-1);
  border: 0.5px solid var(--m-accent, var(--border-hi));
  border-radius: var(--r-card); overflow: hidden;
  display: flex; flex-direction: column;
  transform: translate(var(--ox, 0px), var(--oy, 0px)) scale(0.22);
  opacity: 0;
  transition: transform var(--sp-med), opacity .22s ease;
  will-change: transform, opacity;
}
.modal-bg.open .modal-card { transform: translate(0, 0) scale(1); opacity: 1; }
.modal-head {
  display: flex; align-items: center; justify-content: space-between; gap: 8px;
  padding: 12px 16px; border-bottom: 0.5px solid var(--border);
}
.modal-title { display: flex; align-items: center; gap: 8px; font-size: 14px; font-weight: 700; color: var(--text); }
.modal-title svg { width: 18px; height: 18px; color: var(--m-accent, var(--accent)); stroke-width: 1.9; }
.modal-body { padding: 14px 16px; overflow-y: auto; display: flex; flex-direction: column; gap: 12px; }
.modal-foot {
  display: flex; align-items: center; justify-content: flex-end; gap: 8px;
  padding: 10px 16px; border-top: 0.5px solid var(--border);
}
.modal-card .btn-prim { background: var(--m-accent, var(--accent)); color: #061016; border-color: transparent; }
[data-theme="frost"] .modal-card .btn-prim, [data-theme="sand"] .modal-card .btn-prim { color: #ffffff; }

/* Per-Window Semantic Colors matching Header Icons */
#tgProxyModal .modal-card { --m-accent: var(--c-tg); }
#backupModal .modal-card { --m-accent: var(--c-backup); }
#themeModal .modal-card { --m-accent: var(--c-theme); }
#updateModal .modal-card { --m-accent: var(--c-update); }
#passModal .modal-card { --m-accent: var(--c-sec); }

/* Header Menu Drawer \u2014 TRUE OLED BLACK (#000000) */
.oled-drawer .modal-card {
  background: #000000 !important;
  border: 0.5px solid rgba(255, 255, 255, 0.14);
  color: #f1f5f9;
}
.oled-drawer .ui-row { background: #0c0f14; border-color: rgba(255, 255, 255, 0.08); color: #f1f5f9; }
.oled-drawer .modal-head { border-color: rgba(255, 255, 255, 0.09); }
.oled-drawer .modal-title { color: #f1f5f9; }

/* Theme Swatch Grid inside Appearance Studio */
.swatch-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; }
@media (min-width: 480px) { .swatch-grid { grid-template-columns: repeat(3, 1fr); } }
.swatch {
  display: flex; align-items: center; gap: 8px; padding: 10px;
  border-radius: 14px; border: 0.5px solid var(--border-hi);
  background: var(--surface-2); color: var(--text); font-size: 12px; font-weight: 600;
  cursor: pointer; transition: border-color var(--fx-fast), transform var(--sp-fast);
}
.swatch:active { transform: scale(0.96); }
.swatch.on { border-color: var(--c-theme); background: rgba(167, 139, 250, 0.14); }
.swatch-dot { width: 18px; height: 18px; border-radius: 50%; flex-shrink: 0; border: 0.5px solid rgba(255,255,255,0.22); }

/* File Drop Zone */
.drop-zone {
  border: 0.5px dashed var(--m-accent, var(--accent)); border-radius: 14px;
  padding: 16px; text-align: center; cursor: pointer;
  background: var(--surface-2);
  display: flex; flex-direction: column; align-items: center; gap: 6px;
}
.drop-zone svg { width: 24px; height: 24px; color: var(--m-accent, var(--accent)); }

/* Client Apps Grid */
.app-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 6px; }
@media (min-width: 640px) { .app-grid { grid-template-columns: repeat(4, 1fr); } }
.app-link {
  display: flex; flex-direction: column; gap: 2px; padding: 10px 12px;
  border-radius: 12px; border: 0.5px solid var(--border); background: var(--surface-2);
  color: var(--text); text-decoration: none; font-size: 12px; font-weight: 600;
  transition: border-color var(--fx-fast);
}
.app-link:hover { border-color: var(--accent); }
.app-link span { font-size: 10.5px; color: var(--muted); font-weight: 400; }

/* Toast */
.toast {
  position: fixed; bottom: 18px; left: 50%; transform: translateX(-50%) translateY(16px);
  z-index: 200; padding: 9px 16px; border-radius: 99px;
  background: var(--surface-3); border: 0.5px solid var(--border-hi); color: var(--text);
  font-size: 12px; font-weight: 600; opacity: 0; pointer-events: none;
  transition: opacity .2s, transform .2s;
}
.toast.show { opacity: 1; transform: translateX(-50%) translateY(0); }

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
}
`;function D(e){return String(e||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}var m={grid:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',users:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',radar:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/><path d="M12 12l6.4-6.4"/></svg>',globe:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18"/><path d="M12 3a14 14 0 0 0 0 18"/></svg>',send:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4 20-7z"/></svg>',menu:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h16"/></svg>',db:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5"/><path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3"/></svg>',download:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 3v12"/><path d="M7 10l5 5 5-5"/><path d="M5 20h14"/></svg>',upload:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 15V3"/><path d="M7 8l5-5 5 5"/><path d="M5 20h14"/></svg>',refresh:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><path d="M21 3v6h-6"/></svg>',logout:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5"/><path d="M21 12H9"/></svg>',plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 5v14"/><path d="M5 12h14"/></svg>',close:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M18 6L6 18"/><path d="M6 6l12 12"/></svg>',copy:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',shield:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 3l8 3v6c0 5-3.4 8.2-8 9-4.6-.8-8-4-8-9V6l8-3z"/></svg>',bolt:'<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h4l3-7 4 14 3-7h4"/></svg>',stealth:'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.5a9.5 9.5 0 0 1 8.2 4.7M21.5 12a9.5 9.5 0 0 1-4.7 8.2M12 21.5a9.5 9.5 0 0 1-8.2-4.7M2.5 12a9.5 9.5 0 0 1 4.7-8.2" opacity="0.48"/><path d="M12 5.2 18.8 12 12 18.8 5.2 12Z"/><circle cx="12" cy="12" r="2" fill="currentColor" stroke="none"/></svg>',activity:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M3 12h4l3-7 4 14 3-7h4"/></svg>',sliders:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M4 21v-7"/><path d="M4 10V3"/><path d="M12 21v-9"/><path d="M12 8V3"/><path d="M20 21v-5"/><path d="M20 12V3"/><path d="M2 14h4"/><path d="M10 8h4"/><path d="M18 16h4"/></svg>',lock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',trash:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/></svg>',palette:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.65-.75 1.65-1.69 0-.43-.18-.83-.44-1.12-.29-.29-.44-.65-.44-1.12a1.64 1.64 0 0 1 1.67-1.67h2c3.05 0 5.55-2.5 5.55-5.55C21.97 6.01 17.46 2 12 2z"/></svg>',layers:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 12l10 5 10-5"/><path d="M2 17l10 5 10-5"/></svg>',ext:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M14 3h7v7"/><path d="M10 14L21 3"/><path d="M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5"/></svg>',spark:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 3v18"/><path d="M3 12h18"/><path d="M5.6 5.6l12.8 12.8"/><path d="M18.4 5.6L5.6 18.4"/></svg>',wifi:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><circle cx="12" cy="20" r="1" fill="currentColor"/></svg>',chev:'<svg class="m3-dd-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg>'},ee=`
(function(){
  const root = document.documentElement;
  const savedTheme = localStorage.getItem('mili_theme') || 'obsidian';
  const savedUi = localStorage.getItem('mili_ui') || 'expressive';
  const savedFont = localStorage.getItem('mili_font') || 'vazirmatn';
  const savedFs = localStorage.getItem('mili_fs') || '13.5px';
  const themeColors = { obsidian:'#0b0d12', oled:'#000000', slate:'#0a101d', dusk:'#151110', frost:'#f4f6f9', sand:'#fbf6ee' };
  root.setAttribute('data-theme', themeColors[savedTheme] ? savedTheme : 'obsidian');
  root.setAttribute('data-ui', savedUi);
  root.setAttribute('data-font', savedFont);
  root.style.setProperty('--fs', savedFs);
  const meta = document.getElementById('themeMeta');
  if (meta) meta.content = themeColors[savedTheme] || '#0b0d12';
  window.addEventListener('pointerdown', e => { window.__lastPt = { x: e.clientX, y: e.clientY }; }, { passive: true });
})();
`;function Fe(e){return JSON.stringify({name:"MiLiOS Edge Panel",short_name:"MiLiOS",description:"Cloudflare Edge Multi-Protocol Management Panel",start_url:e,scope:"/",display:"standalone",orientation:"portrait",background_color:"#0b0d12",theme_color:"#0b0d12",icons:[{src:"/icon-192.png",sizes:"192x192",type:"image/png",purpose:"any maskable"},{src:"/icon-512.png",sizes:"512x512",type:"image/png",purpose:"any maskable"}]},null,2)}function He(){return`const CACHE='milios-v6';
self.addEventListener('install',e=>{self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))));self.clients.claim();});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);if(u.pathname==='/icon-192.png'||u.pathname==='/icon-512.png'||u.pathname==='/manifest.webmanifest'){e.respondWith(caches.open(CACHE).then(c=>c.match(e.request).then(r=>r||fetch(e.request).then(nr=>{c.put(e.request,nr.clone());return nr;}))));}});`}function ne(e,t,n){let a=e==="setup";return`<!doctype html>
<html lang="fa" dir="rtl" data-theme="${D(t||"obsidian")}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="robots" content="noindex,nofollow">
<meta name="theme-color" content="#0b0d12" id="themeMeta">
<link rel="manifest" href="/manifest.webmanifest">
<link rel="icon" type="image/png" href="/icon-192.png">
<link href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;500;600;700&display=swap" rel="stylesheet">
<title>MiLiOS v6.2.1 | ${a?"Initial Setup":"Sign In"}</title>
<style>${Ct}</style>
</head>
<body>
<div class="center-wrap">
  <div class="auth-card">
    <div style="display:flex;align-items:center;justify-content:space-between">
      <div class="brand-grp">
        <div class="brand-logo"><img src="/icon-192.png" alt="MiLi"></div>
        <div class="brand-txt">
          <span class="brand-name">MiLiOS v6.2.1</span>
          <span class="brand-sub">${a?"EDGE INITIAL SETUP":"SECURE CONSOLE"}</span>
        </div>
      </div>
      <button class="hdr-ico ic-lang lang-pill" type="button" onclick="toggleLang()" id="langBtn">EN</button>
    </div>
    <p id="authDesc" style="margin:0;color:var(--muted);font-size:13px">
      ${a?"06CC06A9 063106450632 0639062806480631 062706450646 (062D062F062706420644 06F6 06A906270631062706A9062A0631) 06280631062706CC 0645062F06CC063106CC062A 067E06460644 062A0646063806CC0645 06A9064606CC062F.":"06280631062706CC 064806310648062F 06280647 06A90646063306480644 0645062F06CC063106CC062A060C 063106450632 0639062806480631 067E06460644 06310627 064806270631062F 06A9064606CC062F."}
    </p>
    <div class="field">
      <label id="passLbl" for="pass">${a?"063106450632 0639062806480631 062C062F06CC062F":"063106450632 0639062806480631"}</label>
      <input type="password" id="pass" class="mono" autocomplete="current-password" placeholder="\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022">
    </div>
    <button class="btn btn-prim" type="button" id="submitBtn" onclick="doAuth()">
      ${m.lock} <span id="btnTxt">${a?"063106270647200C06270646062F0627063206CC 0648 064806310648062F":"064806310648062F 06280647 067E06460644"}</span>
    </button>
    <div id="errBox" style="color:var(--danger);font-size:12px;min-height:18px"></div>
  </div>
</div>
<script>
${ee}
let LANG = localStorage.getItem('mili_lang') || 'fa';
const IS_SETUP = ${a?"true":"false"};
function applyLang(){
  document.documentElement.lang = LANG;
  document.documentElement.dir = LANG === 'fa' ? 'rtl' : 'ltr';
  document.getElementById('langBtn').textContent = LANG === 'fa' ? 'EN' : 'FA';
  document.getElementById('authDesc').textContent = LANG === 'fa'
    ? (IS_SETUP ? '\u06CC\u06A9 \u0631\u0645\u0632 \u0639\u0628\u0648\u0631 \u0627\u0645\u0646 (\u062D\u062F\u0627\u0642\u0644 \u06F6 \u06A9\u0627\u0631\u0627\u06A9\u062A\u0631) \u0628\u0631\u0627\u06CC \u0645\u062F\u06CC\u0631\u06CC\u062A \u067E\u0646\u0644 \u062A\u0646\u0638\u06CC\u0645 \u06A9\u0646\u06CC\u062F.' : '\u0628\u0631\u0627\u06CC \u0648\u0631\u0648\u062F \u0628\u0647 \u06A9\u0646\u0633\u0648\u0644 \u0645\u062F\u06CC\u0631\u06CC\u062A\u060C \u0631\u0645\u0632 \u0639\u0628\u0648\u0631 \u067E\u0646\u0644 \u0631\u0627 \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F.')
    : (IS_SETUP ? 'Set a secure administrator password (minimum 6 characters).' : 'Enter your panel password to access the management console.');
  document.getElementById('passLbl').textContent = LANG === 'fa' ? (IS_SETUP ? '\u0631\u0645\u0632 \u0639\u0628\u0648\u0631 \u062C\u062F\u06CC\u062F' : '\u0631\u0645\u0632 \u0639\u0628\u0648\u0631') : (IS_SETUP ? 'New Password' : 'Password');
  document.getElementById('btnTxt').textContent = LANG === 'fa' ? (IS_SETUP ? '\u0631\u0627\u0647\u200C\u0627\u0646\u062F\u0627\u0632\u06CC \u0648 \u0648\u0631\u0648\u062F' : '\u0648\u0631\u0648\u062F \u0628\u0647 \u067E\u0646\u0644') : (IS_SETUP ? 'Initialize & Sign In' : 'Sign In');
}
function toggleLang(){ LANG = LANG === 'fa' ? 'en' : 'fa'; localStorage.setItem('mili_lang', LANG); applyLang(); }
applyLang();
document.getElementById('pass').addEventListener('keydown', e => { if (e.key === 'Enter') doAuth(); });
async function doAuth(){
  const password = document.getElementById('pass').value.trim();
  const err = document.getElementById('errBox');
  err.textContent = '';
  if (password.length < 4) { err.textContent = LANG === 'fa' ? '\u0631\u0645\u0632 \u0639\u0628\u0648\u0631 \u06A9\u0648\u062A\u0627\u0647 \u0627\u0633\u062A' : 'Password is too short'; return; }
  const r = await fetch(IS_SETUP ? '/api/setup' : '/api/login', {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ password })
  });
  const j = await r.json().catch(() => ({}));
  if (r.ok && j.ok) location.href = ${JSON.stringify(n)};
  else err.textContent = j.error || (LANG === 'fa' ? '\u062E\u0637\u0627 \u062F\u0631 \u0627\u062D\u0631\u0627\u0632 \u0647\u0648\u06CC\u062A' : 'Authentication failed');
}
<\/script>
</body></html>`}function je(e,t,n,a){let r=`${t}${n}/${encodeURIComponent(e.username)}`,l=`${r}?format=${_m("Y2xhc2g=")}`,o=`${r}?format=${_m("c2luZ2JveA==")}`,i=(e.used_bytes/(1024*1024*1024)).toFixed(2),s=e.limit_gb>0?`${e.limit_gb} GB`:"Unlimited",c=e.limit_gb>0?Math.min(100,Math.round(e.used_bytes/(e.limit_gb*1024*1024*1024)*100)):8,d=e.expiry_ts>0?new Date(e.expiry_ts).toISOString().split("T")[0]:"No Expiry";return`<!doctype html>
<html lang="fa" dir="rtl" data-theme="${D(a||"obsidian")}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="robots" content="noindex,nofollow">
<meta name="theme-color" content="#0b0d12" id="themeMeta">
<link href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;500;600;700&display=swap" rel="stylesheet">
<title>${D(e.username)} | MiLiOS Status</title>
<style>${Ct}</style>
</head>
<body>
<div class="center-wrap">
  <div class="auth-card" style="width:min(520px,100%)">
    <div style="display:flex;align-items:center;justify-content:space-between">
      <div class="brand-grp">
        <div class="brand-logo"><img src="/icon-192.png" alt="MiLi"></div>
        <div class="brand-txt">
          <span class="brand-name">${D(e.username)}</span>
          <span class="brand-sub">${D(e.proxy_country||"AUTO")}</span>
        </div>
      </div>
      <div style="display:flex;align-items:center;gap:6px">
        <span class="pill ${e.is_active?"":"danger"}">${e.is_active?"ACTIVE":"DISABLED"}</span>
        <a class="hdr-ico ic-tg" href="https://t.me/miliconfig" target="_blank" rel="noopener" title="@miliconfig">${m.send}</a>
      </div>
    </div>
    <div class="kv-card">
      <div class="kv-row"><span class="kv-k">Usage</span><span class="kv-v">${i} GB / ${D(s)}</span></div>
      <div class="u-bar"><i style="width:${c}%"></i></div>
      <div class="kv-row"><span class="kv-k">Expiry</span><span class="kv-v">${D(d)}</span></div>
      <div class="kv-row"><span class="kv-k">Protocol</span><span class="kv-v">${D(e.protocol.toUpperCase())}</span></div>
    </div>
    <div class="field">
      <label>Subscription Link (${_m("VjJyYXk=")}NG / Streisand / ${_m("SGlkZGlmeQ==")})</label>
      <input type="text" class="mono" readonly value="${D(r)}">
    </div>
    <div class="u-acts2">
      <button class="btn btn-prim" type="button" onclick="cp(${JSON.stringify(r)})">${m.copy} Copy Sub</button>
      <button class="btn" type="button" onclick="cp(${JSON.stringify(l)})">${m.layers} ${_m("Q2xhc2g=")} YAML</button>
      <button class="btn" type="button" onclick="cp(${JSON.stringify(o)})">${m.bolt} ${_m("U2luZy1Cb3g=")}</button>
      <a class="btn btn-tg" href="https://t.me/miliconfig" target="_blank" rel="noopener">${m.send} @miliconfig</a>
    </div>
  </div>
</div>
<div class="toast" id="toast"></div>
<script>
${ee}
function cp(t){ navigator.clipboard.writeText(t).then(()=>{ const el=document.getElementById('toast'); el.textContent='Copied'; el.classList.add('show'); setTimeout(()=>el.classList.remove('show'),1800); }); }
<\/script>
</body></html>`}function ze(e,t,n,a){let r=e.theme||"obsidian";return`<!doctype html>
<html lang="fa" dir="rtl" data-theme="${D(r)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="robots" content="noindex,nofollow">
<meta name="theme-color" content="#0b0d12" id="themeMeta">
<link rel="manifest" href="/manifest.webmanifest">
<link rel="icon" type="image/png" href="/icon-192.png">
<link rel="apple-touch-icon" href="/icon-192.png">
<link href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;500;600;700&display=swap" rel="stylesheet">
<title>MiLiOS v6.2.1 | Edge Panel</title>
<style>${Ct}</style>
</head>
<body>

<div class="shell">
  <!-- Header: ZERO borders around icon buttons, semantic colors -->
  <header class="topbar">
    <div class="brand-grp">
      <div class="brand-logo"><img src="/icon-192.png" alt="MiLi"></div>
      <div class="brand-txt">
        <span class="brand-name">MiLiOS</span>
        <span class="brand-sub" id="hdrSub">v6.2.1 \xB7 EDGE</span>
      </div>
    </div>
    <div class="hdr-actions">
      <button class="hdr-ico ic-lang lang-pill" type="button" onclick="toggleLang()" id="langBtn" title="FA / EN">EN</button>
      <button class="hdr-ico ic-tg" type="button" onclick="openTgProxyModal(event)" title="Telegram WebProxy">${m.send}</button>
      <button class="hdr-ico ic-backup" type="button" onclick="openModal('backupModal', event)" title="Backup & Restore">${m.db}</button>
      <button class="hdr-ico ic-theme" type="button" onclick="openThemeModal(event)" title="Themes & Fonts">${m.palette}</button>
      <button class="hdr-ico ic-update" type="button" id="updBtn" onclick="openUpdateModal(event)" title="Update">${m.download}<span class="dot"></span></button>
      <button class="hdr-ico ic-sec" type="button" onclick="openModal('passModal', event)" title="Security">${m.lock}</button>
      <button class="hdr-ico ic-menu" type="button" onclick="openModal('ctrlDrawer', event)" title="Menu">${m.menu}</button>
      <button class="hdr-ico ic-danger" type="button" onclick="doLogout()" title="Logout">${m.logout}</button>
    </div>
  </header>

  <!-- Navigation Dock -->
  <nav class="dock" role="tablist">
    <button class="dock-btn active" data-tab="dash" onclick="switchTab('dash')">${m.grid}<span data-i18n="tab_dash">\u062F\u0627\u0634\u0628\u0648\u0631\u062F</span></button>
    <button class="dock-btn" data-tab="users" onclick="switchTab('users')">${m.users}<span data-i18n="tab_users">\u06A9\u0627\u0631\u0628\u0631\u0627\u0646</span></button>
    <button class="dock-btn" data-tab="scan" onclick="switchTab('scan')">${m.radar}<span data-i18n="tab_scan">\u0627\u0633\u06A9\u0646\u0631</span></button>
    <button class="dock-btn" data-tab="multi" onclick="switchTab('multi')">${m.globe}<span data-i18n="tab_multi">\u0686\u0646\u062F\u0644\u0648\u06A9\u06CC\u0634\u0646</span></button>
  </nav>

  <!-- WINDOW 1: DASHBOARD -->
  <section class="win active" id="win-dash">
    <div class="win-head">
      <div class="win-title">${m.grid}<span data-i18n="tab_dash">\u062F\u0627\u0634\u0628\u0648\u0631\u062F</span></div>
      <div class="win-tools">
        <button class="btn sm" type="button" onclick="loadAll()">${m.refresh}<span data-i18n="refresh">\u0628\u0631\u0648\u0632\u0631\u0633\u0627\u0646\u06CC</span></button>
      </div>
    </div>
    <div class="win-body">
      <div class="kpi-grid">
        <div class="kpi">
          <div class="kpi-top"><span data-i18n="kpi_users">\u06A9\u0627\u0631\u0628\u0631\u0627\u0646 \u0641\u0639\u0627\u0644</span>${m.users}</div>
          <div class="kpi-val" id="kpiUsers">0</div>
          <div class="kpi-sub"><span class="pill" id="kpiDbBadge">D1</span><span id="kpiUserSub">0 / 0</span></div>
        </div>
        <div class="kpi">
          <div class="kpi-top"><span data-i18n="kpi_traffic">\u062D\u062C\u0645 \u0645\u0635\u0631\u0641\u06CC</span>${m.activity}</div>
          <div class="kpi-val" id="kpiTraffic">0 GB</div>
          <div class="kpi-sub"><span class="pill cyan" id="kpiPing">0 ms</span><span id="kpiColo">EDGE</span></div>
        </div>
        <div class="kpi">
          <div class="kpi-top"><span data-i18n="kpi_pool">\u0627\u0633\u062A\u062E\u0631 \u067E\u0631\u0648\u06A9\u0633\u06CC</span>${m.globe}</div>
          <div class="kpi-val" id="kpiPool">0</div>
          <div class="kpi-sub" id="kpiRegions">DE \xB7 NL \xB7 FI \xB7 US</div>
        </div>
        <div class="kpi">
          <div class="kpi-top"><span data-i18n="kpi_core">\u0647\u0633\u062A\u0647 \u0648 \u0646\u0633\u062E\u0647</span>${m.layers}</div>
          <div class="kpi-val">v6.0</div>
          <div class="kpi-sub"><span class="pill" id="kpiAutoUpd">OTA</span><span id="kpiProto">Dual-Core</span></div>
        </div>
      </div>

      <div class="kv-card">
        <div class="kv-row"><span class="kv-k" data-i18n="core_storage">\u0630\u062E\u06CC\u0631\u0647\u200C\u0633\u0627\u0632\u06CC</span><span class="kv-v" id="stStorage">D1</span></div>
        <div class="kv-row"><span class="kv-k" data-i18n="core_panel">\u0645\u0633\u06CC\u0631 \u0645\u062F\u06CC\u0631\u06CC\u062A</span><span class="kv-v">${D(n)}</span></div>
        <div class="kv-row"><span class="kv-k" data-i18n="core_sub">\u0645\u0633\u06CC\u0631 \u0627\u0634\u062A\u0631\u0627\u06A9</span><span class="kv-v">${D(a)}</span></div>
        <div class="kv-row"><span class="kv-k" data-i18n="core_tg">\u06A9\u0627\u0646\u0627\u0644 \u067E\u0634\u062A\u06CC\u0628\u0627\u0646\u06CC</span><span class="kv-v"><a href="https://t.me/miliconfig" target="_blank" style="color:var(--c-tg);text-decoration:none">@miliconfig</a></span></div>
      </div>

      <div class="kv-card">
        <div class="kv-row" style="padding-top:0;border:none"><span class="kv-k" data-i18n="clients_title">\u062F\u0627\u0646\u0644\u0648\u062F \u06A9\u0644\u0627\u06CC\u0646\u062A\u200C\u0647\u0627\u06CC \u067E\u06CC\u0634\u0646\u0647\u0627\u062F\u06CC</span><span class="pill">@miliconfig</span></div>
        <div class="app-grid">
          ${Tt.map(l=>`<a class="app-link" href="${D(l.url)}" target="_blank" rel="noopener"><b>${D(l.name)}</b><span>${D(l.platform)}</span></a>`).join("")}
        </div>
      </div>
    </div>
  </section>

  <!-- WINDOW 2: USERS (WITH CIRCULAR THEME-HARMONIZED QUICK-CREATE ORBS) -->
  <section class="win" id="win-users">
    <div class="win-head">
      <div class="win-title">${m.users}<span data-i18n="tab_users">\u06A9\u0627\u0631\u0628\u0631\u0627\u0646</span></div>
      <div class="win-tools">
        <button class="btn sm btn-prim" type="button" onclick="openUserModal(null, event)">${m.plus}<span data-i18n="create_user">\u0627\u06CC\u062C\u0627\u062F \u06A9\u0627\u0631\u0628\u0631</span></button>
      </div>
    </div>
    <div class="win-body">
      <div class="orb-strip">
        <button class="orb-btn" type="button" onclick="quickAutoUser('multi')" title="Unlimited Multi-Location (8 Regions)">
          <span class="orb-ring" style="--orb-c:var(--accent)">MULTI<small>\u221E</small></span>
          <span class="orb-lbl" data-i18n="orb_multi">\u0686\u0646\u062F\u0644\u0648\u06A9\u06CC\u0634\u0646</span>
        </button>
        <button class="orb-btn" type="button" onclick="quickAutoUser('edge')" title="Unlimited Direct Edge-Only">
          <span class="orb-ring" style="--orb-c:var(--c-tg)">EDGE<small>\u221E</small></span>
          <span class="orb-lbl" data-i18n="orb_edge">\u0641\u0642\u0637 \u0644\u0628\u0647</span>
        </button>
        <button class="orb-btn" type="button" onclick="quickAutoUser('smart')" title="Unlimited Smart Placement + Fragment">
          <span class="orb-ring" style="--orb-c:var(--c-lang)">SMART<small>\u221E</small></span>
          <span class="orb-lbl" data-i18n="orb_smart">\u067E\u0644\u06CC\u0633\u0645\u0646\u062A</span>
        </button>
        <button class="orb-btn" type="button" onclick="quickAutoUser('stealth')" title="Unlimited MiLi Stealth + Fragment">
          <span class="orb-ring" style="--orb-c:var(--c-theme)">STLH<small>\u221E</small></span>
          <span class="orb-lbl" data-i18n="orb_stealth">\u0639\u0628\u0648\u0631 \u0647\u0648\u0634\u0645\u0646\u062F</span>
        </button>
        <button class="orb-btn" type="button" onclick="quickAutoUser('turbo')" title="Unlimited Dual-Core Turbo (60 Nodes)">
          <span class="orb-ring" style="--orb-c:var(--c-amber)">TURBO<small>\u221E</small></span>
          <span class="orb-lbl" data-i18n="orb_turbo">\u067E\u0631\u0642\u062F\u0631\u062A</span>
        </button>
      </div>
      <div class="user-grid" id="userGrid"></div>
    </div>
  </section>

  <!-- WINDOW 3: LIVE SCANNER (CUSTOM IN-UI DROPDOWN) -->
  <section class="win" id="win-scan">
    <div class="win-head">
      <div class="win-title">${m.radar}<span data-i18n="tab_scan">\u0627\u0633\u06A9\u0646\u0631 \u0632\u0646\u062F\u0647</span></div>
      <div class="win-tools">
        <div class="m3-dd inline" id="dd-scanKind"></div>
        <button class="btn sm btn-prim" type="button" onclick="runLiveScanner()">${m.radar}<span data-i18n="scan_start">\u0627\u0633\u06A9\u0646 \u0632\u0646\u062F\u0647</span></button>
      </div>
    </div>
    <div class="win-body">
      <div class="kv-row" style="padding:0 2px">
        <span class="kv-k" data-i18n="scan_hint">\u0627\u0633\u06A9\u0646 \u062F\u0642\u06CC\u0642 \u0628\u0631 \u0627\u0633\u0627\u0633 \u0646\u0648\u0639 \u0627\u0646\u062A\u062E\u0627\u0628\u06CC\u060C \u062A\u0633\u062A \u067E\u06CC\u0646\u06AF \u0632\u0646\u062F\u0647 \u0648 \u0627\u0639\u0645\u0627\u0644 \u0641\u0648\u0631\u06CC \u0628\u0647 \u067E\u0646\u0644 \u06CC\u0627 \u06A9\u0627\u0631\u0628\u0631\u0627\u0646</span>
        <span class="pill" id="scanCount">0</span>
      </div>
      <div class="scan-actions" id="scanActions">
        <button class="btn sm btn-prim" type="button" id="btnScanPing" onclick="pingScannedIps()">${m.bolt}<span data-i18n="scan_ping">\u062A\u0633\u062A \u067E\u06CC\u0646\u06AF \u0647\u0645\u0647</span></button>
        <button class="btn sm" type="button" onclick="applyScannedToPanel()">${m.shield}<span data-i18n="scan_apply_panel">\u0627\u0639\u0645\u0627\u0644 \u06F1\u06F0 \u0628\u0631\u062A\u0631 \u0628\u0647 \u067E\u0646\u0644</span></button>
        <button class="btn sm" type="button" onclick="applyScannedToUsers()">${m.users}<span data-i18n="scan_apply_users">\u0627\u0639\u0645\u0627\u0644 \u0628\u0647 \u0647\u0645\u0647 \u06A9\u0627\u0631\u0628\u0631\u0627\u0646</span></button>
        <button class="btn sm" type="button" onclick="copyAllScanned()">${m.copy}<span data-i18n="scan_copy_all">\u06A9\u067E\u06CC \u0647\u0645\u0647</span></button>
      </div>
      <div class="ui-list" id="scanList"></div>
    </div>
  </section>

  <!-- WINDOW 4: MULTI-LOCATION (WITH CRISP SVG FLAGS) -->
  <section class="win" id="win-multi">
    <div class="win-head">
      <div class="win-title">${m.globe}<span data-i18n="tab_multi">\u0686\u0646\u062F\u0644\u0648\u06A9\u06CC\u0634\u0646</span></div>
      <span class="pill" id="multiCountBadge">0</span>
    </div>
    <div class="win-body">
      <div style="font-size:12.5px;color:var(--muted)" data-i18n="multi_desc">\u06A9\u0634\u0648\u0631\u0647\u0627\u06CC \u062F\u0644\u062E\u0648\u0627\u0647 \u0631\u0627 \u0627\u0646\u062A\u062E\u0627\u0628 \u06A9\u0646\u06CC\u062F\u061B \u062A\u0645\u0627\u0645\u06CC \u06A9\u0634\u0648\u0631\u0647\u0627\u06CC \u0627\u0646\u062A\u062E\u0627\u0628\u06CC \u0628\u0647\u200C\u0635\u0648\u0631\u062A \u062F\u0642\u06CC\u0642 \u0648 \u0628\u062F\u0648\u0646 \u062D\u0630\u0641 \u0648\u0627\u0631\u062F \u0627\u0634\u062A\u0631\u0627\u06A9 \u0645\u06CC\u200C\u0634\u0648\u0646\u062F.</div>
      <div class="reg-grid" id="regGrid"></div>
      <div class="u-acts2">
        <button class="btn btn-prim" type="button" onclick="createMultiUser()">${m.plus}<span data-i18n="multi_create">\u0633\u0627\u062E\u062A \u06A9\u0627\u0631\u0628\u0631 \u0686\u0646\u062F\u0644\u0648\u06A9\u06CC\u0634\u0646</span></button>
        <button class="btn" type="button" onclick="saveMultiDefault()">${m.shield}<span data-i18n="multi_save">\u0630\u062E\u06CC\u0631\u0647 \u067E\u06CC\u0634\u200C\u0641\u0631\u0636 \u067E\u0646\u0644</span></button>
      </div>
      <div class="kv-card">
        <div class="kv-row" style="padding-top:0"><span class="kv-k" data-i18n="multi_nodes">\u0646\u0648\u062F\u0647\u0627\u06CC \u0632\u0646\u062F\u0647 \u06A9\u0634\u0648\u0631\u0647\u0627\u06CC \u0627\u0646\u062A\u062E\u0627\u0628\u06CC</span><span class="pill" id="regNodesCnt">0</span></div>
        <div class="ui-list" id="regNodesList"></div>
      </div>
    </div>
  </section>
</div>

<!-- MODAL 1: OLED BLACK HEADER MENU DRAWER -->
<div class="modal-bg oled-drawer" id="ctrlDrawer" onclick="bgClose(event,'ctrlDrawer')">
  <div class="modal-card">
    <div class="modal-head">
      <div class="modal-title">${m.sliders}<span data-i18n="menu_title">\u0645\u0631\u06A9\u0632 \u06A9\u0646\u062A\u0631\u0644 MiLiOS</span></div>
      <button class="hdr-ico" type="button" onclick="closeModal('ctrlDrawer')">${m.close}</button>
    </div>
    <div class="modal-body">
      <div class="ui-list" style="max-height:none">
        <div class="ui-row">
          <span data-i18n="opt_studio">\u0638\u0627\u0647\u0631\u060C \u062A\u0645\u200C\u0647\u0627 \u0648 \u062A\u0646\u0638\u06CC\u0645\u0627\u062A \u0641\u0648\u0646\u062A</span>
          <button class="btn sm" style="color:var(--c-theme)" type="button" onclick="closeModal('ctrlDrawer');openThemeModal(event)">${m.palette}<span data-i18n="open">\u0628\u0627\u0632 \u06A9\u0631\u062F\u0646</span></button>
        </div>
        <div class="ui-row">
          <span data-i18n="core_tg">\u06A9\u0627\u0646\u0627\u0644 \u062A\u0644\u06AF\u0631\u0627\u0645 @miliconfig</span>
          <a class="btn sm" style="color:var(--c-chan)" href="https://t.me/miliconfig" target="_blank" rel="noopener">${m.send}<span>@miliconfig</span></a>
        </div>
        <div class="ui-row">
          <span data-i18n="opt_lang">\u0632\u0628\u0627\u0646 \u0631\u0627\u0628\u0637 \u06A9\u0627\u0631\u0628\u0631\u06CC (FA / EN)</span>
          <button class="btn sm" type="button" onclick="toggleLang()"><span id="drawerLangTxt">\u0641\u0627\u0631\u0633\u06CC</span></button>
        </div>
        <div class="ui-row">
          <span data-i18n="opt_tgproxy">\u0648\u0628\u200C\u067E\u0631\u0648\u06A9\u0633\u06CC \u062A\u0644\u06AF\u0631\u0627\u0645 (MTProto)</span>
          <button class="btn sm btn-tg" type="button" onclick="closeModal('ctrlDrawer');openTgProxyModal(event)">${m.send}<span data-i18n="open">\u0628\u0627\u0632 \u06A9\u0631\u062F\u0646</span></button>
        </div>
        <div class="ui-row">
          <span data-i18n="opt_backup">\u0628\u06A9\u0627\u067E \u0648 \u0628\u0627\u0632\u06CC\u0627\u0628\u06CC \u062F\u06CC\u062A\u0627\u0628\u06CC\u0633</span>
          <button class="btn sm" type="button" onclick="closeModal('ctrlDrawer');openModal('backupModal',event)">${m.db}<span data-i18n="open">\u0628\u0627\u0632 \u06A9\u0631\u062F\u0646</span></button>
        </div>
        <div class="ui-row">
          <span data-i18n="opt_pass">\u062A\u063A\u06CC\u06CC\u0631 \u0631\u0645\u0632 \u0639\u0628\u0648\u0631 \u067E\u0646\u0644</span>
          <button class="btn sm" type="button" onclick="closeModal('ctrlDrawer');openModal('passModal',event)">${m.lock}<span data-i18n="change">\u062A\u063A\u06CC\u06CC\u0631</span></button>
        </div>
        <div class="ui-row">
          <span data-i18n="opt_upd">\u0628\u0631\u0631\u0633\u06CC \u0648 \u0622\u067E\u062F\u06CC\u062A \u0647\u0633\u062A\u0647</span>
          <button class="btn sm btn-prim" type="button" onclick="closeModal('ctrlDrawer');openUpdateModal(event)">${m.download}<span data-i18n="check">\u0628\u0631\u0631\u0633\u06CC</span></button>
        </div>
      </div>
    </div>
  </div>
</div>

<!-- MODAL 2: 4-TAB PROFESSIONAL USER STUDIO (FULL SETTINGS + MILI STEALTH + MULTI-LOCATION ${_m("UFJPWFlJUA==")}) -->
<div class="modal-bg" id="userModal" onclick="bgClose(event,'userModal')">
  <div class="modal-card">
    <div class="modal-head">
      <div class="modal-title">${m.users}<span id="userModalTitle">\u06A9\u0627\u0631\u0628\u0631 \u062C\u062F\u06CC\u062F</span></div>
      <button class="hdr-ico" type="button" onclick="closeModal('userModal')">${m.close}</button>
    </div>
    <div class="modal-body">
      <input type="hidden" id="uEditUuid">
      <div class="u-tabs" id="uTabs">
        <button type="button" class="u-tab on" data-utab="info" onclick="switchUserTab('info')" data-i18n="ut_info">\u0645\u0634\u062E\u0635\u0627\u062A</button>
        <button type="button" class="u-tab" data-utab="net" onclick="switchUserTab('net')" data-i18n="ut_net">\u067E\u0648\u0631\u062A \u0648 \u0639\u0628\u0648\u0631 \u0647\u0648\u0634\u0645\u0646\u062F</button>
        <button type="button" class="u-tab" data-utab="proxy" onclick="switchUserTab('proxy')" data-i18n="ut_proxy">\u067E\u0631\u0648\u06A9\u0633\u06CC \u0648 \u06A9\u0634\u0648\u0631</button>
        <button type="button" class="u-tab" data-utab="adv" onclick="switchUserTab('adv')" data-i18n="ut_adv">\u067E\u06CC\u0634\u0631\u0641\u062A\u0647</button>
      </div>

      <!-- TAB 1: INFO -->
      <div class="u-pane on" id="upane-info">
        <div class="form-grid">
          <div class="field"><label data-i18n="u_name">\u0646\u0627\u0645 \u06A9\u0627\u0631\u0628\u0631\u06CC</label><input type="text" id="uName" class="mono" placeholder="mili-user"></div>
          <div class="field"><label data-i18n="u_proto">\u067E\u0631\u0648\u062A\u06A9\u0644</label><div class="m3-dd" id="dd-uProto"></div></div>
          <div class="field"><label data-i18n="u_limit">\u062D\u062C\u0645 \u0645\u062C\u0627\u0632 (GB \xB7 0 \u0646\u0627\u0645\u062D\u062F\u0648\u062F)</label><input type="number" id="uLimit" value="50" min="0"></div>
          <div class="field"><label data-i18n="u_exp">\u0627\u0646\u0642\u0636\u0627 (\u0631\u0648\u0632 \xB7 0 \u0646\u0627\u0645\u062D\u062F\u0648\u062F)</label><input type="number" id="uExp" value="30" min="0"></div>
        </div>
        <div class="field">
          <label>UUID</label>
          <div style="display:flex;gap:7px">
            <input type="text" id="uUuidField" class="mono" placeholder="auto-generated">
            <button class="btn sm" type="button" onclick="genRandomUuid()" title="Random UUID">${m.refresh}</button>
          </div>
        </div>
        <div class="field"><label data-i18n="u_note">\u06CC\u0627\u062F\u062F\u0627\u0634\u062A</label><input type="text" id="uNote" placeholder=""></div>
      </div>

      <!-- TAB 2: PORTS, CLEAN IP & ${_m("ZGlhbE1vZGU=")} -->
      <div class="u-pane" id="upane-net">
        <div class="field">
          <label data-i18n="u_ports_tls">\u067E\u0648\u0631\u062A\u200C\u0647\u0627\u06CC TLS (\u06A9\u0644\u06CC\u06A9 \u0628\u0631\u0627\u06CC \u0641\u0639\u0627\u0644/\u063A\u06CC\u0631\u0641\u0639\u0627\u0644)</label>
          <div class="port-grid" id="tlsPortsGrid"></div>
        </div>
        <div class="field">
          <label data-i18n="u_ports_http">\u067E\u0648\u0631\u062A\u200C\u0647\u0627\u06CC \u0628\u062F\u0648\u0646 TLS (HTTP)</label>
          <div class="port-grid" id="httpPortsGrid"></div>
        </div>
        <div class="field">
          <label data-i18n="u_ports">\u067E\u0648\u0631\u062A\u200C\u0647\u0627\u06CC \u0627\u0646\u062A\u062E\u0627\u0628\u200C\u0634\u062F\u0647</label>
          <input type="text" id="uPorts" class="mono" value="443,2053,2083,2087,2096,8443" oninput="syncPortChipsFromInput()">
        </div>

        <!-- MiLi Stealth Engine \u2014 Ultra-Slim Minimal Bar -->
        <div class="stealth-card" id="stealthCard">
          <div class="stealth-head">
            <div class="stealth-title">
              <span class="stealth-ico">${m.stealth}</span>
              <span data-i18n="stealth_title">\u0639\u0628\u0648\u0631 \u0647\u0648\u0634\u0645\u0646\u062F (MiLi Stealth)</span>
              <span class="stealth-tag">Pages</span>
            </div>
            <button type="button" class="m3-sw" id="sw${_m("RGlhbE1vZGU=")}" onclick="toggle${_m("RGlhbE1vZGU=")}()" aria-label="Toggle MiLi Stealth"></button>
          </div>
          <div class="stealth-body" id="dmBody">
            <div class="field">
              <label data-i18n="stealth_preset">\u067E\u0631\u0648\u0641\u0627\u06CC\u0644 \u0622\u0645\u0627\u062F\u0647 \u0639\u0628\u0648\u0631 \u0647\u0648\u0634\u0645\u0646\u062F</label>
              <div class="m3-dd" id="dd-uStealthPreset"></div>
            </div>
            <div class="field">
              <label data-i18n="stealth_val">\u0645\u0642\u062F\u0627\u0631 \u0627\u062E\u062A\u0635\u0627\u0635\u06CC (\u0642\u0627\u0628\u0644 \u0648\u06CC\u0631\u0627\u06CC\u0634)</label>
              <input type="text" id="u${_m("RGlhbE1vZGU=")}" class="mono" value="Decoy222.auto.chatgpt.com" oninput="syncStealthFromInput()">
            </div>
            <div class="stealth-note" data-i18n="stealth_note">\u0627\u062A\u0635\u0627\u0644 \u0645\u0633\u062A\u0642\u06CC\u0645 \u0631\u0648\u06CC pages.dev \u0628\u062F\u0648\u0646 \u0646\u06CC\u0627\u0632 \u0628\u0647 \u062F\u0627\u0645\u0646\u0647 \u0634\u062E\u0635\u06CC (\u0641\u0642\u0637 \u0631\u0648\u06CC \u067E\u0648\u0631\u062A\u200C\u0647\u0627\u06CC TLS \u0627\u0639\u0645\u0627\u0644 \u0645\u06CC\u200C\u0634\u0648\u062F).</div>
          </div>
        </div>

        <div class="field">
          <label data-i18n="u_cleanips">\u0644\u06CC\u0633\u062A \u0622\u06CC\u200C\u067E\u06CC\u200C\u0647\u0627\u06CC \u062A\u0645\u06CC\u0632 \u06A9\u0627\u0631\u0628\u0631</label>
          <div style="display:flex;gap:7px">
            <input type="text" id="uCleanInput" class="mono" placeholder="162.159.198.1:443">
            <button class="btn sm" type="button" onclick="addCleanIpChip()">${m.plus}</button>
            <button class="btn sm btn-prim" type="button" onclick="pickRandomCleanForUser()">${m.spark}<span data-i18n="rnd_clean">\u062A\u0635\u0627\u062F\u0641\u06CC</span></button>
          </div>
          <div class="ui-list" id="uCleanList" style="max-height:110px;margin-top:4px"></div>
        </div>
      </div>

      <!-- TAB 3: PROXY & COUNTRY (SVG FLAGS + COUNTRY-FLAG RANDOM ${_m("UFJPWFlJUA==")} PICKER) -->
      <div class="u-pane" id="upane-proxy">
        <div class="field">
          <label data-i18n="u_country">\u06A9\u0634\u0648\u0631 / \u0686\u0646\u062F\u0644\u0648\u06A9\u06CC\u0634\u0646 \u0627\u0634\u062A\u0631\u0627\u06A9</label>
          <div class="m3-dd" id="dd-uCountry"></div>
        </div>
        <div class="field">
          <label data-i18n="u_${_m("cHJveHlpcA==")}">\u0644\u06CC\u0633\u062A ${_m("UHJveHlJUA==")} \u0686\u0646\u062F\u0644\u0648\u06A9\u06CC\u0634\u0646 (\u0627\u0646\u062A\u062E\u0627\u0628 \u0647\u0645\u200C\u0632\u0645\u0627\u0646 \u0686\u0646\u062F \u06A9\u0634\u0648\u0631)</label>
          <div style="display:flex;gap:6px">
            <input type="text" id="u${_m("UHJveHlJcA==")}" class="mono" placeholder="ip:port#DE">
            <button class="btn sm" type="button" onclick="add${_m("UHJveHlJcA==")}Chip()" title="Add">${m.plus}</button>
            <button class="btn sm btn-prim" type="button" onclick="toggleProxyCountryPicker()">${m.spark}<span data-i18n="rnd_proxy_cc">\u0627\u0641\u0632\u0648\u062F\u0646 \u0628\u0627 \u067E\u0631\u0686\u0645</span></button>
          </div>
          <div class="ui-list" id="uProxyList" style="max-height:130px;margin-top:5px"></div>
        </div>
        <div class="cc-picker-box" id="proxyCcPicker">
          <div style="display:flex;align-items:center;justify-content:space-between;font-size:11.5px;color:var(--muted)">
            <span data-i18n="pick_cc_hint">\u0631\u0648\u06CC \u0647\u0631 \u062A\u0639\u062F\u0627\u062F \u067E\u0631\u0686\u0645 \u06A9\u0634\u0648\u0631 \u06A9\u0644\u06CC\u06A9 \u06A9\u0646\u06CC\u062F \u062A\u0627 \u0647\u0645\u200C\u0632\u0645\u0627\u0646 \u0628\u0647 \u0644\u06CC\u0633\u062A ${_m("UHJveHlJUA==")} \u06A9\u0627\u0631\u0628\u0631 \u0627\u0636\u0627\u0641\u0647 \u0634\u0648\u0646\u062F:</span>
            <button class="hdr-ico" style="width:24px;height:24px" type="button" onclick="toggleProxyCountryPicker(false)">${m.close}</button>
          </div>
          <div class="cc-picker-grid" id="proxyCcGrid"></div>
        </div>
      </div>

      <!-- TAB 4: ADVANCED (FP, ALPN, WS PATH, FRAGMENT, ECH, NODE COUNT) -->
      <div class="u-pane" id="upane-adv">
        <div class="form-grid">
          <div class="field"><label>Fingerprint (uTLS)</label><div class="m3-dd" id="dd-uFp"></div></div>
          <div class="field"><label>ALPN</label><div class="m3-dd" id="dd-uAlpn"></div></div>
          <div class="field"><label>WebSocket Path</label><input type="text" id="uWsPath" class="mono" value="/?ed=2048"></div>
          <div class="field"><label data-i18n="u_nodes_cnt">\u062A\u0639\u062F\u0627\u062F \u0646\u0648\u062F (0 = \u062E\u0648\u062F\u06A9\u0627\u0631)</label><input type="number" id="uNodeCount" value="0" min="0" max="120"></div>
        </div>
        <div class="field"><label>Custom SNI (\u0627\u062E\u062A\u06CC\u0627\u0631\u06CC)</label><input type="text" id="uSni" class="mono" placeholder="host default"></div>
        <div class="sw-row">
          <div>
            <div style="font-size:12.5px;font-weight:600">TLS Fragment</div>
            <div style="font-size:11px;color:var(--muted)">\u062A\u06A9\u0647\u200C\u062A\u06A9\u0647 \u06A9\u0631\u062F\u0646 ClientHello \u0628\u0631\u0627\u06CC \u0639\u0628\u0648\u0631 \u0627\u0632 \u0641\u06CC\u0644\u062A\u0631\u06CC\u0646\u06AF</div>
          </div>
          <button type="button" class="m3-sw" id="swFrag" onclick="toggleSwitch('swFrag','fragOpts')"></button>
        </div>
        <div id="fragOpts" class="form-grid" style="display:none">
          <div class="field"><label>Fragment Length</label><input type="text" id="uFragLen" class="mono" value="10-20"></div>
          <div class="field"><label>Fragment Interval (ms)</label><input type="text" id="uFragInt" class="mono" value="10-20"></div>
        </div>
        <div class="sw-row">
          <div>
            <div style="font-size:12.5px;font-weight:600">Encrypted Client Hello (ECH)</div>
            <div style="font-size:11px;color:var(--muted)">\u0631\u0645\u0632\u0646\u06AF\u0627\u0631\u06CC SNI \u062F\u0631 \u0627\u062A\u0635\u0627\u0644\u200C\u0647\u0627\u06CC TLS</div>
          </div>
          <button type="button" class="m3-sw" id="swEch" onclick="toggleSwitch('swEch','echOpts')"></button>
        </div>
        <div id="echOpts" class="form-grid" style="display:none">
          <div class="field"><label>ECH Domain</label><input type="text" id="uEchDom" class="mono" placeholder="cloudflare-ech.com"></div>
          <div class="field"><label>DoH Resolver</label><input type="text" id="uEchDoh" class="mono" value="https://223.5.5.5/dns-query"></div>
        </div>
      </div>
    </div>
    <div class="modal-foot">
      <button class="btn" type="button" onclick="closeModal('userModal')" data-i18n="cancel">\u0627\u0646\u0635\u0631\u0627\u0641</button>
      <button class="btn btn-prim" type="button" onclick="saveUser()">${m.shield}<span data-i18n="save">\u0630\u062E\u06CC\u0631\u0647</span></button>
    </div>
  </div>
</div>

<!-- MODAL 3: AUTHENTIC TELEGRAM WEBPROXY (MTPROTO OVER WEBSOCKET) -->
<div class="modal-bg" id="tgProxyModal" onclick="bgClose(event,'tgProxyModal')">
  <div class="modal-card">
    <div class="modal-head">
      <div class="modal-title">${m.send}<span data-i18n="tgp_title">\u0648\u0628\u200C\u067E\u0631\u0648\u06A9\u0633\u06CC \u062A\u0644\u06AF\u0631\u0627\u0645 (MTProto)</span></div>
      <button class="hdr-ico" type="button" onclick="closeModal('tgProxyModal')">${m.close}</button>
    </div>
    <div class="modal-body">
      <div id="tgpLoading" style="text-align:center;color:var(--muted);padding:18px" data-i18n="loading">\u062F\u0631 \u062D\u0627\u0644 \u062F\u0631\u06CC\u0627\u0641\u062A \u0648\u0636\u0639\u06CC\u062A...</div>
      <div id="tgpCreateView" style="display:none;flex-direction:column;gap:12px">
        <div style="font-size:12.5px;color:var(--muted)" data-i18n="tgp_intro">\u067E\u0631\u0648\u06A9\u0633\u06CC \u0627\u062E\u062A\u0635\u0627\u0635\u06CC MTProto \u0631\u0648\u06CC \u0647\u0645\u06CC\u0646 \u0648\u0631\u06A9\u0631 \u06A9\u0644\u0648\u062F\u0641\u0644\u0631 \u0633\u0627\u062E\u062A\u0647 \u0645\u06CC\u200C\u0634\u0648\u062F \u0648 \u0645\u0633\u062A\u0642\u06CC\u0645\u0627\u064B \u0628\u0647 \u062F\u06CC\u062A\u0627\u0633\u0646\u062A\u0631\u0647\u0627\u06CC \u062A\u0644\u06AF\u0631\u0627\u0645 \u0645\u062A\u0635\u0644 \u0645\u06CC\u200C\u06AF\u0631\u062F\u062F.</div>
        <div class="form-grid">
          <div class="field"><label data-i18n="tgp_name">\u0646\u0627\u0645 \u067E\u0631\u0648\u06A9\u0633\u06CC</label><input type="text" id="tgpName" value="MiLi-Telegram-Proxy"></div>
          <div class="field"><label data-i18n="tgp_secret">\u0633\u06A9\u0631\u062A (\u06F3\u06F2 \u06A9\u0627\u0631\u0627\u06A9\u062A\u0631 \u0647\u06AF\u0632\u0627)</label><input type="text" id="tgpSecretInput" class="mono" readonly></div>
        </div>
        <div class="u-acts2">
          <button class="btn" type="button" onclick="tgpGenSecret('tgpSecretInput')">${m.refresh}<span data-i18n="tgp_rnd">\u062A\u0648\u0644\u06CC\u062F \u0633\u06A9\u0631\u062A \u062A\u0635\u0627\u062F\u0641\u06CC</span></button>
          <button class="btn btn-tg" type="button" onclick="tgpCreate()">${m.send}<span data-i18n="tgp_create">\u0633\u0627\u062E\u062A \u0648 \u0641\u0639\u0627\u0644\u200C\u0633\u0627\u0632\u06CC</span></button>
        </div>
      </div>
      <div id="tgpManageView" style="display:none;flex-direction:column;gap:12px">
        <div class="kv-card">
          <div class="kv-row"><span class="kv-k" data-i18n="tgp_status">\u0648\u0636\u0639\u06CC\u062A \u067E\u0631\u0648\u06A9\u0633\u06CC</span><span class="pill" id="tgpStatusBadge">ACTIVE</span></div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn sm" type="button" onclick="tgpResetStats()">${m.refresh}<span data-i18n="tgp_reset">\u0635\u0641\u0631 \u06A9\u0631\u062F\u0646 \u0622\u0645\u0627\u0631</span></button>
            <button class="btn sm" type="button" id="tgpToggleBtn" onclick="tgpToggle()">${m.bolt}<span id="tgpToggleTxt">\u062A\u0648\u0642\u0641 \u0645\u0648\u0642\u062A</span></button>
            <button class="btn sm btn-danger" type="button" onclick="tgpDelete()">${m.trash}<span data-i18n="delete">\u062D\u0630\u0641</span></button>
          </div>
        </div>
        <div class="kpi-grid" style="grid-template-columns:repeat(2,1fr)">
          <div class="kpi"><div class="kpi-top"><span data-i18n="tgp_traffic">\u062D\u062C\u0645 \u06A9\u0644</span>${m.db}</div><div class="kpi-val" id="tgpTraffic">0 B</div></div>
          <div class="kpi"><div class="kpi-top"><span data-i18n="tgp_today">\u0631\u06CC\u06A9\u0648\u0626\u0633\u062A \u0627\u0645\u0631\u0648\u0632</span>${m.bolt}</div><div class="kpi-val" id="tgpReqToday">0</div></div>
          <div class="kpi"><div class="kpi-top"><span data-i18n="tgp_total">\u06A9\u0644 \u0631\u06CC\u06A9\u0648\u0626\u0633\u062A</span>${m.activity}</div><div class="kpi-val" id="tgpReqTotal">0</div></div>
          <div class="kpi"><div class="kpi-top"><span data-i18n="tgp_online">\u0627\u062A\u0635\u0627\u0644 \u0632\u0646\u062F\u0647</span>${m.wifi}</div><div class="kpi-val" id="tgpOnline">0</div></div>
        </div>
        <div class="kv-card">
          <div class="kv-row"><span class="kv-k" data-i18n="tgp_secret">\u0633\u06A9\u0631\u062A</span><span class="kv-v" id="tgpSecretView">\u2014</span></div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn sm" type="button" onclick="cp(STATE.tgp.secret)">${m.copy}<span data-i18n="copy">\u06A9\u067E\u06CC</span></button>
            <button class="btn sm" type="button" onclick="tgpToggleSecretEdit()">${m.lock}<span data-i18n="change">\u062A\u063A\u06CC\u06CC\u0631 \u0633\u06A9\u0631\u062A</span></button>
          </div>
          <div id="tgpSecretEdit" style="display:none;flex-direction:column;gap:8px;padding-top:8px">
            <input type="text" id="tgpNewSecret" class="mono" readonly>
            <div style="display:flex;gap:8px">
              <button class="btn sm" type="button" onclick="tgpGenSecret('tgpNewSecret')">${m.refresh}</button>
              <button class="btn sm btn-prim" type="button" onclick="tgpSaveSecret()" data-i18n="save">\u0630\u062E\u06CC\u0631\u0647</button>
            </div>
          </div>
        </div>
        <div class="kv-card">
          <div class="field"><label data-i18n="tgp_link">\u0644\u06CC\u0646\u06A9 \u0627\u062A\u0635\u0627\u0644 \u0631\u0633\u0645\u06CC \u062A\u0644\u06AF\u0631\u0627\u0645 (t.me/webproxy)</label><input type="text" id="tgpLink" class="mono" readonly></div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn sm" type="button" onclick="cp(STATE.tgp.telegramUrl)">${m.copy}<span data-i18n="copy_link">\u06A9\u067E\u06CC \u0644\u06CC\u0646\u06A9</span></button>
            <a class="btn sm btn-tg" id="tgpConnectLink" href="#" target="_blank" rel="noopener">${m.send}<span data-i18n="tgp_connect">\u0627\u062A\u0635\u0627\u0644 \u0645\u0633\u062A\u0642\u06CC\u0645 \u062F\u0631 \u062A\u0644\u06AF\u0631\u0627\u0645</span></a>
            <a class="btn sm" id="tgpPublicLink" href="#" target="_blank" rel="noopener">${m.ext}<span data-i18n="tgp_page">\u0635\u0641\u062D\u0647 \u0627\u0634\u062A\u0631\u0627\u06A9</span></a>
            <button class="btn sm" type="button" onclick="tgpCheckHealth()">${m.activity}<span data-i18n="tgp_health">\u062A\u0633\u062A \u0633\u0644\u0627\u0645\u062A</span></button>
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
      <div class="modal-title">${m.db}<span data-i18n="bkp_title">\u0628\u06A9\u0627\u067E \u0648 \u0628\u0627\u0632\u06CC\u0627\u0628\u06CC \u062F\u06CC\u062A\u0627\u0628\u06CC\u0633</span></div>
      <button class="hdr-ico" type="button" onclick="closeModal('backupModal')">${m.close}</button>
    </div>
    <div class="modal-body">
      <div class="kv-card">
        <div style="font-size:12.5px;color:var(--muted)" data-i18n="bkp_exp_desc">\u062E\u0631\u0648\u062C\u06CC \u06A9\u0627\u0645\u0644 JSON \u0634\u0627\u0645\u0644 \u062A\u0645\u0627\u0645 \u06A9\u0627\u0631\u0628\u0631\u0627\u0646\u060C \u062A\u0646\u0638\u06CC\u0645\u0627\u062A \u0648 \u067E\u06CC\u06A9\u0631\u0628\u0646\u062F\u06CC \u0648\u0628\u200C\u067E\u0631\u0648\u06A9\u0633\u06CC \u062A\u0644\u06AF\u0631\u0627\u0645.</div>
        <button class="btn btn-prim" type="button" onclick="exportBackup()">${m.download}<span data-i18n="bkp_download">\u062F\u0627\u0646\u0644\u0648\u062F \u0641\u0627\u06CC\u0644 \u0628\u06A9\u0627\u067E JSON</span></button>
      </div>
      <div class="kv-card">
        <div style="font-size:12.5px;color:var(--muted)" data-i18n="bkp_imp_desc">\u0641\u0627\u06CC\u0644 \u0628\u06A9\u0627\u067E JSON \u0631\u0627 \u0627\u0646\u062A\u062E\u0627\u0628 \u06A9\u0646\u06CC\u062F \u06CC\u0627 \u0645\u062D\u062A\u0648\u0627\u06CC \u0622\u0646 \u0631\u0627 \u062C\u0627\u06CC\u200C\u06AF\u0630\u0627\u0631\u06CC \u06A9\u0631\u062F\u0647 \u0648 \u0628\u0627\u0632\u06CC\u0627\u0628\u06CC \u0628\u0632\u0646\u06CC\u062F.</div>
        <label class="drop-zone" for="bkpFile">
          ${m.upload}
          <span id="bkpFileName" data-i18n="bkp_pick">\u0627\u0646\u062A\u062E\u0627\u0628 \u0641\u0627\u06CC\u0644 \u0628\u06A9\u0627\u067E (.json)</span>
          <input type="file" id="bkpFile" accept=".json,application/json" style="display:none" onchange="onBackupFileSelect(event)">
        </label>
        <textarea id="bkpText" class="mono" rows="4" placeholder='{"users":[...],"settings":{...}}'></textarea>
        <button class="btn btn-prim" type="button" onclick="importBackup()">${m.upload}<span data-i18n="bkp_restore">\u0648\u0627\u0631\u062F \u06A9\u0631\u062F\u0646 \u0648 \u0628\u0627\u0632\u06CC\u0627\u0628\u06CC \u0628\u06A9\u0627\u067E</span></button>
      </div>
    </div>
  </div>
</div>

<!-- MODAL 5: CHANGE PASSWORD -->
<div class="modal-bg" id="passModal" onclick="bgClose(event,'passModal')">
  <div class="modal-card">
    <div class="modal-head">
      <div class="modal-title">${m.lock}<span data-i18n="opt_pass">\u062A\u063A\u06CC\u06CC\u0631 \u0631\u0645\u0632 \u0639\u0628\u0648\u0631</span></div>
      <button class="hdr-ico" type="button" onclick="closeModal('passModal')">${m.close}</button>
    </div>
    <div class="modal-body">
      <div class="field"><label data-i18n="pass_new">\u0631\u0645\u0632 \u0639\u0628\u0648\u0631 \u062C\u062F\u06CC\u062F (\u062D\u062F\u0627\u0642\u0644 \u06F6 \u06A9\u0627\u0631\u0627\u06A9\u062A\u0631)</label><input type="password" id="newPassInput" class="mono"></div>
    </div>
    <div class="modal-foot">
      <button class="btn" type="button" onclick="closeModal('passModal')" data-i18n="cancel">\u0627\u0646\u0635\u0631\u0627\u0641</button>
      <button class="btn btn-prim" type="button" onclick="changePassword()" data-i18n="save">\u0630\u062E\u06CC\u0631\u0647</button>
    </div>
  </div>
</div>

<!-- MODAL 6: SELF-UPDATE -->
<div class="modal-bg" id="updateModal" onclick="bgClose(event,'updateModal')">
  <div class="modal-card">
    <div class="modal-head">
      <div class="modal-title">${m.download}<span data-i18n="opt_upd">\u0622\u067E\u062F\u06CC\u062A \u0647\u0633\u062A\u0647 \u067E\u0646\u0644</span></div>
      <button class="hdr-ico" type="button" onclick="closeModal('updateModal')">${m.close}</button>
    </div>
    <div class="modal-body">
      <div class="kv-card">
        <div class="kv-row"><span class="kv-k" data-i18n="upd_cur">\u0646\u0633\u062E\u0647 \u0641\u0639\u0644\u06CC</span><span class="kv-v" id="updCur">v6.2.1</span></div>
        <div class="kv-row"><span class="kv-k" data-i18n="upd_lat">\u0622\u062E\u0631\u06CC\u0646 \u0646\u0633\u062E\u0647</span><span class="kv-v" id="updLat">...</span></div>
      </div>
      <button class="btn btn-prim" type="button" onclick="applyEdgeUpdate()">${m.download}<span data-i18n="upd_apply">\u0627\u0639\u0645\u0627\u0644 \u0622\u067E\u062F\u06CC\u062A \u062E\u0648\u062F\u06A9\u0627\u0631 \u0631\u0648\u06CC \u06A9\u0644\u0648\u062F\u0641\u0644\u0631</span></button>
    </div>
  </div>
</div>

<!-- MODAL 7: APPEARANCE, THEMES, UI LAYOUT & FONT STUDIO (FIXED INSIDE DASHBOARD!) -->
<div class="modal-bg" id="themeModal" onclick="bgClose(event,'themeModal')">
  <div class="modal-card">
    <div class="modal-head">
      <div class="modal-title">${m.palette}<span data-i18n="opt_studio">\u0638\u0627\u0647\u0631\u060C \u062A\u0645\u200C\u0647\u0627 \u0648 \u062A\u0646\u0638\u06CC\u0645\u0627\u062A \u0641\u0648\u0646\u062A</span></div>
      <button class="hdr-ico" type="button" onclick="closeModal('themeModal')">${m.close}</button>
    </div>
    <div class="modal-body">
      <div class="field">
        <label data-i18n="th_palette">\u0627\u0646\u062A\u062E\u0627\u0628 \u062A\u0645 \u0645\u062F\u0631\u0646</label>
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
        <label data-i18n="th_layout">\u0633\u0628\u06A9 \u0631\u0627\u0628\u0637 \u06A9\u0627\u0631\u0628\u0631\u06CC</label>
        <div class="u-acts4" style="grid-template-columns:repeat(3,1fr)" id="uiModes">
          <button class="btn sm" type="button" data-ui="expressive" onclick="setUiMode('expressive')">M3E Pill</button>
          <button class="btn sm" type="button" data-ui="minimal" onclick="setUiMode('minimal')">Minimal Flat</button>
          <button class="btn sm" type="button" data-ui="compact" onclick="setUiMode('compact')">Compact</button>
        </div>
      </div>
      <div class="form-grid">
        <div class="field">
          <label data-i18n="th_font">\u0641\u0648\u0646\u062A \u0631\u0627\u0628\u0637 \u06A9\u0627\u0631\u0628\u0631\u06CC</label>
          <div class="m3-dd" id="dd-fontSelect"></div>
        </div>
        <div class="field">
          <label data-i18n="th_fs">\u0627\u0646\u062F\u0627\u0632\u0647 \u0641\u0648\u0646\u062A</label>
          <div class="m3-dd" id="dd-fsSelect"></div>
        </div>
      </div>
    </div>
    <div class="modal-foot">
      <button class="btn btn-prim" type="button" onclick="closeModal('themeModal')" data-i18n="save">\u0630\u062E\u06CC\u0631\u0647 \u0648 \u0628\u0633\u062A\u0646</button>
    </div>
  </div>
</div>

<div class="toast" id="toast"></div>

<script>
${ee}
const ORIGIN = ${JSON.stringify(t)};
const SUB_PATH = ${JSON.stringify(a)};
const PANEL_PATH = ${JSON.stringify(n)};
const CHEV_SVG = ${JSON.stringify(m.chev)};

const REGIONS = [
  ['DE','Germany'],['NL','Netherlands'],['FI','Finland'],['GB','UK'],['US','USA'],
  ['FR','France'],['SG','Singapore'],['JP','Japan'],['TR','Turkey'],['SE','Sweden'],
  ['CH','Switzerland'],['PL','Poland'],['CA','Canada'],['AU','Australia'],['HK','Hong Kong'],
  ['KR','Korea'],['AE','UAE'],['IT','Italy'],['ES','Spain'],['AT','Austria'],['BR','Brazil']
];

const TLS_PORTS_LIST = [443, 2053, 2083, 2087, 2096, 8443];
const HTTP_PORTS_LIST = [80, 8080, 8880, 2052, 2082, 2086, 2095];

const DIAL_MODE_PRESETS = [
  'Decoy222.auto.chatgpt.com',
  'Decoy222.auto-ipopt.chatgpt.com',
  'oob.0,0',
  'oob.0,32',
  'ttl.10',
  'ttl.8',
  'Decoy222.auto.kraken.com',
  'Decoy222.auto.phantom.app',
  'Decoy222.auto.cloudflare.com',
  'Decoy222.auto.speedtest.net',
  'Decoy222.auto.github.com',
  'Decoy222.auto.discord.com',
  'Decoy222.auto.spotify.com',
  'Decoy222.auto.apple.com',
  'Decoy222.auto.microsoft.com',
  'Decoy222.auto.openai.com',
  'Decoy222.auto.wikipedia.org',
  'Decoy222.auto.npmjs.com',
  'Decoy222.auto.digitalocean.com',
  'Decoy222.auto.oracle.com'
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
  const cur = cfg.options.find(o => o.value === cfg.value) || cfg.options[0] || { value: '', label: '\u2014' };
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
    tab_dash:'\u062F\u0627\u0634\u0628\u0648\u0631\u062F', tab_users:'\u06A9\u0627\u0631\u0628\u0631\u0627\u0646', tab_scan:'\u0627\u0633\u06A9\u0646\u0631', tab_multi:'\u0686\u0646\u062F\u0644\u0648\u06A9\u06CC\u0634\u0646',
    refresh:'\u0628\u0631\u0648\u0632\u0631\u0633\u0627\u0646\u06CC', kpi_users:'\u06A9\u0627\u0631\u0628\u0631\u0627\u0646 \u0641\u0639\u0627\u0644', kpi_traffic:'\u062D\u062C\u0645 \u0645\u0635\u0631\u0641\u06CC', kpi_pool:'\u0627\u0633\u062A\u062E\u0631 \u067E\u0631\u0648\u06A9\u0633\u06CC', kpi_core:'\u0647\u0633\u062A\u0647 \u0648 \u0646\u0633\u062E\u0647',
    core_storage:'\u0630\u062E\u06CC\u0631\u0647\u200C\u0633\u0627\u0632\u06CC', core_panel:'\u0645\u0633\u06CC\u0631 \u0645\u062F\u06CC\u0631\u06CC\u062A', core_sub:'\u0645\u0633\u06CC\u0631 \u0627\u0634\u062A\u0631\u0627\u06A9', core_tg:'\u06A9\u0627\u0646\u0627\u0644 \u067E\u0634\u062A\u06CC\u0628\u0627\u0646\u06CC',
    clients_title:'\u062F\u0627\u0646\u0644\u0648\u062F \u06A9\u0644\u0627\u06CC\u0646\u062A\u200C\u0647\u0627\u06CC \u067E\u06CC\u0634\u0646\u0647\u0627\u062F\u06CC', orb_test:'\u062A\u0633\u062A', orb_vip:'\u0646\u0627\u0645\u062D\u062F\u0648\u062F',
    opt_studio:'\u0638\u0627\u0647\u0631\u060C \u062A\u0645\u200C\u0647\u0627 \u0648 \u062A\u0646\u0638\u06CC\u0645\u0627\u062A \u0641\u0648\u0646\u062A', th_palette:'\u0627\u0646\u062A\u062E\u0627\u0628 \u062A\u0645 \u0645\u062F\u0631\u0646', th_layout:'\u0633\u0628\u06A9 \u0631\u0627\u0628\u0637 \u06A9\u0627\u0631\u0628\u0631\u06CC', th_font:'\u0641\u0648\u0646\u062A \u0631\u0627\u0628\u0637 \u06A9\u0627\u0631\u0628\u0631\u06CC', th_fs:'\u0627\u0646\u062F\u0627\u0632\u0647 \u0641\u0648\u0646\u062A',
    create_user:'\u0627\u06CC\u062C\u0627\u062F \u06A9\u0627\u0631\u0628\u0631', scan_start:'\u0627\u0633\u06A9\u0646 \u0645\u062E\u0627\u0632\u0646 \u0632\u0646\u062F\u0647', scan_hint:'\u0622\u06CC\u200C\u067E\u06CC\u200C\u0647\u0627\u06CC \u062A\u0645\u06CC\u0632 \u0632\u0646\u062F\u0647 \u0627\u0632 \u0645\u062E\u0627\u0632\u0646 \u0631\u0633\u0645\u06CC \u062F\u0631\u06CC\u0627\u0641\u062A \u0648 \u0628\u0647 \u0635\u0648\u0631\u062A \u0644\u06CC\u0633\u062A \u062A\u0639\u0627\u0645\u0644\u06CC \u0646\u0645\u0627\u06CC\u0634 \u062F\u0627\u062F\u0647 \u0645\u06CC\u200C\u0634\u0648\u0646\u062F.',
    multi_desc:'\u06A9\u0634\u0648\u0631\u0647\u0627\u06CC \u062F\u0644\u062E\u0648\u0627\u0647 \u0631\u0627 \u0627\u0646\u062A\u062E\u0627\u0628 \u06A9\u0646\u06CC\u062F\u061B \u062A\u0645\u0627\u0645\u06CC \u06A9\u0634\u0648\u0631\u0647\u0627\u06CC \u0627\u0646\u062A\u062E\u0627\u0628\u06CC \u0628\u0647\u200C\u0635\u0648\u0631\u062A \u062F\u0642\u06CC\u0642 \u0648 \u0628\u062F\u0648\u0646 \u062D\u0630\u0641 \u0648\u0627\u0631\u062F \u0627\u0634\u062A\u0631\u0627\u06A9 \u0645\u06CC\u200C\u0634\u0648\u0646\u062F.',
    multi_create:'\u0633\u0627\u062E\u062A \u06A9\u0627\u0631\u0628\u0631 \u0686\u0646\u062F\u0644\u0648\u06A9\u06CC\u0634\u0646', multi_save:'\u0630\u062E\u06CC\u0631\u0647 \u067E\u06CC\u0634\u200C\u0641\u0631\u0636 \u067E\u0646\u0644', multi_nodes:'\u0646\u0648\u062F\u0647\u0627\u06CC \u0632\u0646\u062F\u0647 \u06A9\u0634\u0648\u0631\u0647\u0627\u06CC \u0627\u0646\u062A\u062E\u0627\u0628\u06CC',
    menu_title:'\u0645\u0631\u06A9\u0632 \u06A9\u0646\u062A\u0631\u0644 MiLiOS', opt_lang:'\u0632\u0628\u0627\u0646 \u0631\u0627\u0628\u0637 \u06A9\u0627\u0631\u0628\u0631\u06CC', opt_tgproxy:'\u0648\u0628\u200C\u067E\u0631\u0648\u06A9\u0633\u06CC \u062A\u0644\u06AF\u0631\u0627\u0645 (MTProto)',
    opt_backup:'\u0628\u06A9\u0627\u067E \u0648 \u0628\u0627\u0632\u06CC\u0627\u0628\u06CC \u062F\u06CC\u062A\u0627\u0628\u06CC\u0633', opt_pass:'\u062A\u063A\u06CC\u06CC\u0631 \u0631\u0645\u0632 \u0639\u0628\u0648\u0631 \u067E\u0646\u0644', opt_upd:'\u0628\u0631\u0631\u0633\u06CC \u0648 \u0622\u067E\u062F\u06CC\u062A \u0647\u0633\u062A\u0647',
    open:'\u0628\u0627\u0632 \u06A9\u0631\u062F\u0646', change:'\u062A\u063A\u06CC\u06CC\u0631', check:'\u0628\u0631\u0631\u0633\u06CC',
    ut_info:'\u0645\u0634\u062E\u0635\u0627\u062A', ut_net:'\u067E\u0648\u0631\u062A \u0648 \u0639\u0628\u0648\u0631 \u0647\u0648\u0634\u0645\u0646\u062F', ut_proxy:'\u067E\u0631\u0648\u06A9\u0633\u06CC \u0648 \u06A9\u0634\u0648\u0631', ut_adv:'\u067E\u06CC\u0634\u0631\u0641\u062A\u0647', orb_multi:'\u0686\u0646\u062F\u0644\u0648\u06A9\u06CC\u0634\u0646', orb_edge:'\u0641\u0642\u0637 \u0644\u0628\u0647', orb_smart:'\u067E\u0644\u06CC\u0633\u0645\u0646\u062A', orb_stealth:'\u0639\u0628\u0648\u0631 \u0647\u0648\u0634\u0645\u0646\u062F', orb_turbo:'\u067E\u0631\u0642\u062F\u0631\u062A', scan_ping:'\u062A\u0633\u062A \u067E\u06CC\u0646\u06AF \u0647\u0645\u0647', scan_apply_panel:'\u0627\u0639\u0645\u0627\u0644 \u06F1\u06F0 \u0628\u0631\u062A\u0631 \u0628\u0647 \u067E\u0646\u0644', scan_apply_users:'\u0627\u0639\u0645\u0627\u0644 \u0628\u0647 \u0647\u0645\u0647 \u06A9\u0627\u0631\u0628\u0631\u0627\u0646', scan_copy_all:'\u06A9\u067E\u06CC \u0647\u0645\u0647', stealth_title:'\u0639\u0628\u0648\u0631 \u0647\u0648\u0634\u0645\u0646\u062F (MiLi Stealth)', stealth_preset:'\u067E\u0631\u0648\u0641\u0627\u06CC\u0644 \u0622\u0645\u0627\u062F\u0647 \u0639\u0628\u0648\u0631 \u0647\u0648\u0634\u0645\u0646\u062F', stealth_val:'\u0645\u0642\u062F\u0627\u0631 \u0627\u062E\u062A\u0635\u0627\u0635\u06CC (\u0642\u0627\u0628\u0644 \u0648\u06CC\u0631\u0627\u06CC\u0634)', stealth_note:'\u0627\u062A\u0635\u0627\u0644 \u0645\u0633\u062A\u0642\u06CC\u0645 \u0631\u0648\u06CC pages.dev \u0628\u062F\u0648\u0646 \u0646\u06CC\u0627\u0632 \u0628\u0647 \u062F\u0627\u0645\u0646\u0647 \u0634\u062E\u0635\u06CC (\u0641\u0642\u0637 \u0631\u0648\u06CC \u067E\u0648\u0631\u062A\u200C\u0647\u0627\u06CC TLS \u0627\u0639\u0645\u0627\u0644 \u0645\u06CC\u200C\u0634\u0648\u062F).',
    u_name:'\u0646\u0627\u0645 \u06A9\u0627\u0631\u0628\u0631\u06CC', u_proto:'\u067E\u0631\u0648\u062A\u06A9\u0644', u_limit:'\u062D\u062C\u0645 \u0645\u062C\u0627\u0632 (GB \xB7 0 \u0646\u0627\u0645\u062D\u062F\u0648\u062F)', u_exp:'\u0627\u0646\u0642\u0636\u0627 (\u0631\u0648\u0632 \xB7 0 \u0646\u0627\u0645\u062D\u062F\u0648\u062F)',
    u_country:'\u06A9\u0634\u0648\u0631 / \u0686\u0646\u062F\u0644\u0648\u06A9\u06CC\u0634\u0646 \u0627\u0634\u062A\u0631\u0627\u06A9', u_ports:'\u067E\u0648\u0631\u062A\u200C\u0647\u0627\u06CC \u0627\u0646\u062A\u062E\u0627\u0628\u200C\u0634\u062F\u0647', u_ports_tls:'\u067E\u0648\u0631\u062A\u200C\u0647\u0627\u06CC TLS (\u06A9\u0644\u06CC\u06A9 \u0628\u0631\u0627\u06CC \u0627\u0646\u062A\u062E\u0627\u0628)',
    u_ports_http:'\u067E\u0648\u0631\u062A\u200C\u0647\u0627\u06CC \u0628\u062F\u0648\u0646 TLS (HTTP)', u_${_m("cHJveHlpcA==")}:'${_m("UHJveHlJUA==")} \u0627\u062E\u062A\u0635\u0627\u0635\u06CC (\u0627\u062E\u062A\u06CC\u0627\u0631\u06CC)',
    rnd_proxy_cc:'\u062A\u0635\u0627\u062F\u0641\u06CC \u0628\u0627 \u0627\u0646\u062A\u062E\u0627\u0628 \u06A9\u0634\u0648\u0631', pick_cc_hint:'\u0631\u0648\u06CC \u067E\u0631\u0686\u0645 \u06A9\u0634\u0648\u0631 \u06A9\u0644\u06CC\u06A9 \u06A9\u0646\u06CC\u062F \u062A\u0627 ${_m("UHJveHlJUA==")} \u0632\u0646\u062F\u0647 \u0647\u0645\u0627\u0646 \u06A9\u0634\u0648\u0631 \u0627\u0646\u062A\u062E\u0627\u0628 \u0634\u0648\u062F:',
    u_cleanips:'\u0644\u06CC\u0633\u062A \u0622\u06CC\u200C\u067E\u06CC\u200C\u0647\u0627\u06CC \u062A\u0645\u06CC\u0632 \u06A9\u0627\u0631\u0628\u0631', rnd_clean:'\u062A\u0635\u0627\u062F\u0641\u06CC', u_note:'\u06CC\u0627\u062F\u062F\u0627\u0634\u062A', u_nodes_cnt:'\u062A\u0639\u062F\u0627\u062F \u0646\u0648\u062F (0 = \u062E\u0648\u062F\u06A9\u0627\u0631)',
    cancel:'\u0627\u0646\u0635\u0631\u0627\u0641', save:'\u0630\u062E\u06CC\u0631\u0647',
    tgp_title:'\u0648\u0628\u200C\u067E\u0631\u0648\u06A9\u0633\u06CC \u062A\u0644\u06AF\u0631\u0627\u0645 (MTProto)', loading:'\u062F\u0631 \u062D\u0627\u0644 \u062F\u0631\u06CC\u0627\u0641\u062A \u0648\u0636\u0639\u06CC\u062A...',
    tgp_intro:'\u067E\u0631\u0648\u06A9\u0633\u06CC \u0627\u062E\u062A\u0635\u0627\u0635\u06CC MTProto \u0631\u0648\u06CC \u0647\u0645\u06CC\u0646 \u0648\u0631\u06A9\u0631 \u06A9\u0644\u0648\u062F\u0641\u0644\u0631 \u0633\u0627\u062E\u062A\u0647 \u0645\u06CC\u200C\u0634\u0648\u062F \u0648 \u0645\u0633\u062A\u0642\u06CC\u0645\u0627\u064B \u0628\u0647 \u062F\u06CC\u062A\u0627\u0633\u0646\u062A\u0631\u0647\u0627\u06CC \u062A\u0644\u06AF\u0631\u0627\u0645 \u0645\u062A\u0635\u0644 \u0645\u06CC\u200C\u06AF\u0631\u062F\u062F.',
    tgp_name:'\u0646\u0627\u0645 \u067E\u0631\u0648\u06A9\u0633\u06CC', tgp_secret:'\u0633\u06A9\u0631\u062A (\u06F3\u06F2 \u06A9\u0627\u0631\u0627\u06A9\u062A\u0631 \u0647\u06AF\u0632\u0627)', tgp_rnd:'\u062A\u0648\u0644\u06CC\u062F \u0633\u06A9\u0631\u062A \u062A\u0635\u0627\u062F\u0641\u06CC', tgp_create:'\u0633\u0627\u062E\u062A \u0648 \u0641\u0639\u0627\u0644\u200C\u0633\u0627\u0632\u06CC',
    tgp_status:'\u0648\u0636\u0639\u06CC\u062A \u067E\u0631\u0648\u06A9\u0633\u06CC', tgp_reset:'\u0635\u0641\u0631 \u06A9\u0631\u062F\u0646 \u0622\u0645\u0627\u0631', delete:'\u062D\u0630\u0641', tgp_traffic:'\u062D\u062C\u0645 \u06A9\u0644', tgp_today:'\u0631\u06CC\u06A9\u0648\u0626\u0633\u062A \u0627\u0645\u0631\u0648\u0632',
    tgp_total:'\u06A9\u0644 \u0631\u06CC\u06A9\u0648\u0626\u0633\u062A', tgp_online:'\u0627\u062A\u0635\u0627\u0644 \u0632\u0646\u062F\u0647', copy:'\u06A9\u067E\u06CC', tgp_link:'\u0644\u06CC\u0646\u06A9 \u0627\u062A\u0635\u0627\u0644 \u0631\u0633\u0645\u06CC \u062A\u0644\u06AF\u0631\u0627\u0645 (t.me/webproxy)',
    copy_link:'\u06A9\u067E\u06CC \u0644\u06CC\u0646\u06A9', tgp_connect:'\u0627\u062A\u0635\u0627\u0644 \u0645\u0633\u062A\u0642\u06CC\u0645 \u062F\u0631 \u062A\u0644\u06AF\u0631\u0627\u0645', tgp_page:'\u0635\u0641\u062D\u0647 \u0627\u0634\u062A\u0631\u0627\u06A9', tgp_health:'\u062A\u0633\u062A \u0633\u0644\u0627\u0645\u062A',
    bkp_title:'\u0628\u06A9\u0627\u067E \u0648 \u0628\u0627\u0632\u06CC\u0627\u0628\u06CC \u062F\u06CC\u062A\u0627\u0628\u06CC\u0633', bkp_exp_desc:'\u062E\u0631\u0648\u062C\u06CC \u06A9\u0627\u0645\u0644 JSON \u0634\u0627\u0645\u0644 \u062A\u0645\u0627\u0645 \u06A9\u0627\u0631\u0628\u0631\u0627\u0646\u060C \u062A\u0646\u0638\u06CC\u0645\u0627\u062A \u0648 \u0648\u0628\u200C\u067E\u0631\u0648\u06A9\u0633\u06CC \u062A\u0644\u06AF\u0631\u0627\u0645.',
    bkp_download:'\u062F\u0627\u0646\u0644\u0648\u062F \u0641\u0627\u06CC\u0644 \u0628\u06A9\u0627\u067E JSON', bkp_imp_desc:'\u0641\u0627\u06CC\u0644 \u0628\u06A9\u0627\u067E JSON \u0631\u0627 \u0627\u0646\u062A\u062E\u0627\u0628 \u06CC\u0627 \u062C\u0627\u06CC\u200C\u06AF\u0630\u0627\u0631\u06CC \u06A9\u0631\u062F\u0647 \u0648 \u0628\u0627\u0632\u06CC\u0627\u0628\u06CC \u0628\u0632\u0646\u06CC\u062F.',
    bkp_pick:'\u0627\u0646\u062A\u062E\u0627\u0628 \u0641\u0627\u06CC\u0644 \u0628\u06A9\u0627\u067E (.json)', bkp_restore:'\u0648\u0627\u0631\u062F \u06A9\u0631\u062F\u0646 \u0648 \u0628\u0627\u0632\u06CC\u0627\u0628\u06CC \u0628\u06A9\u0627\u067E', pass_new:'\u0631\u0645\u0632 \u0639\u0628\u0648\u0631 \u062C\u062F\u06CC\u062F',
    upd_cur:'\u0646\u0633\u062E\u0647 \u0641\u0639\u0644\u06CC', upd_lat:'\u0622\u062E\u0631\u06CC\u0646 \u0646\u0633\u062E\u0647', upd_apply:'\u0627\u0639\u0645\u0627\u0644 \u0622\u067E\u062F\u06CC\u062A \u062E\u0648\u062F\u06A9\u0627\u0631 \u0631\u0648\u06CC \u06A9\u0644\u0648\u062F\u0641\u0644\u0631',
    sub:'\u0633\u0627\u0628', status:'\u0648\u0636\u0639\u06CC\u062A', edit:'\u0648\u06CC\u0631\u0627\u06CC\u0634', more:'\u0627\u0628\u0632\u0627\u0631\u0647\u0627', active:'\u0641\u0639\u0627\u0644', disabled:'\u063A\u06CC\u0631\u0641\u0639\u0627\u0644', copied:'\u06A9\u067E\u06CC \u0634\u062F'
  },
  en: {
    tab_dash:'Dashboard', tab_users:'Users', tab_scan:'Scanner', tab_multi:'Multi-Location',
    refresh:'Refresh', kpi_users:'Active Users', kpi_traffic:'Total Traffic', kpi_pool:'Proxy Pool', kpi_core:'Core & Version',
    core_storage:'Storage', core_panel:'Panel Path', core_sub:'Sub Path', core_tg:'Support Channel',
    clients_title:'Recommended Client Apps', orb_test:'Test', orb_vip:'Unlimited',
    opt_studio:'Themes, UI Style & Font Studio', th_palette:'Modern Theme Preset', th_layout:'UI Layout Style', th_font:'Font Family', th_fs:'Font Size',
    create_user:'New User', scan_start:'Scan Live Sources', scan_hint:'Live clean Cloudflare endpoints fetched from upstream sources as an interactive list.',
    multi_desc:'Select desired countries; every selected country is guaranteed dedicated nodes in subscriptions.',
    multi_create:'Create Multi-Location User', multi_save:'Save Panel Default', multi_nodes:'Live Nodes for Selected Countries',
    menu_title:'MiLiOS Control Center', opt_lang:'Interface Language', opt_tgproxy:'Telegram WebProxy (MTProto)',
    opt_backup:'Backup & Restore DB', opt_pass:'Change Admin Password', opt_upd:'Check & Update Core',
    open:'Open', change:'Change', check:'Check',
    ut_info:'Profile', ut_net:'Ports & Stealth', ut_proxy:'Proxy & Country', ut_adv:'Advanced', orb_multi:'Multi-Loc', orb_edge:'Edge Only', orb_smart:'Placement', orb_stealth:'Stealth', orb_turbo:'Turbo', scan_ping:'Ping All', scan_apply_panel:'Apply Top 10 Panel', scan_apply_users:'Apply All Users', scan_copy_all:'Copy All', stealth_title:'MiLi Stealth Engine', stealth_preset:'Ready Stealth Profile', stealth_val:'Custom Profile Value', stealth_note:'Direct pages.dev connection without a custom domain (TLS ports only).',
    u_name:'Username', u_proto:'Protocol', u_limit:'Quota (GB \xB7 0 Unlimited)', u_exp:'Expiry (Days \xB7 0 Never)',
    u_country:'Subscription Country / Multi', u_ports:'Selected Ports', u_ports_tls:'TLS Ports (Tap to toggle)',
    u_ports_http:'Non-TLS Ports (HTTP)', u_${_m("cHJveHlpcA==")}:'Custom ${_m("UHJveHlJUA==")} (Optional)',
    rnd_proxy_cc:'Random by Country', pick_cc_hint:'Tap a country flag to fetch a live ${_m("UHJveHlJUA==")} from that region:',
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
    sub:'Sub', status:'Status', edit:'Edit', more:'Tools', active:'Active', disabled:'Disabled', copied:'Copied'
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
  const dl = document.getElementById('drawerLangTxt'); if (dl) dl.textContent = STATE.lang === 'fa' ? '\u0641\u0627\u0631\u0633\u06CC' : 'English';
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (key) el.textContent = t(key);
  });
  renderUsers();
  renderMultiGrid();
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
  return r.json().catch(() => ({ ok: false, error: 'HTTP ' + r.status }));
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
  requestAnimationFrame(() => bg.classList.add('open'));
}
function closeModal(id){ const bg = document.getElementById(id); if (bg) bg.classList.remove('open'); }
function bgClose(ev, id){ if (ev.target && ev.target.id === id) closeModal(id); }

function switchTab(tab){
  document.querySelectorAll('.dock-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
  document.querySelectorAll('.win').forEach(w => w.classList.toggle('active', w.id === 'win-' + tab));
  if (tab === 'multi') updateMultiPreview();
}

/* Appearance, Themes & Font Studio */
const THEME_BG = { obsidian:'#0b0d12', oled:'#000000', slate:'#0a101d', dusk:'#151110', frost:'#f4f6f9', sand:'#fbf6ee' };
function openThemeModal(ev){ syncAppearanceUI(); openModal('themeModal', ev); }
function syncAppearanceUI(){
  const th = document.documentElement.getAttribute('data-theme') || 'obsidian';
  const ui = document.documentElement.getAttribute('data-ui') || 'expressive';
  const fn = document.documentElement.getAttribute('data-font') || 'vazirmatn';
  const fs = localStorage.getItem('mili_fs') || '13.5px';
  document.querySelectorAll('#themeSwatches .swatch').forEach(b => b.classList.toggle('on', b.dataset.th === th));
  document.querySelectorAll('#uiModes button').forEach(b => b.classList.toggle('btn-prim', b.dataset.ui === ui));
  setDD('fontSelect', fn);
  setDD('fsSelect', fs);
}
function setTheme(name){
  if (!THEME_BG[name]) name = 'obsidian';
  document.documentElement.setAttribute('data-theme', name);
  localStorage.setItem('mili_theme', name);
  const meta = document.getElementById('themeMeta');
  if (meta) meta.content = THEME_BG[name];
  syncAppearanceUI();
  api('/api/settings', { method: 'POST', body: JSON.stringify({ theme: name }) });
}
function setUiMode(mode){ document.documentElement.setAttribute('data-ui', mode); localStorage.setItem('mili_ui', mode); syncAppearanceUI(); }
function setFontFamily(f){ document.documentElement.setAttribute('data-font', f); localStorage.setItem('mili_font', f); }
function setFontSize(sz){ document.documentElement.style.setProperty('--fs', sz); localStorage.setItem('mili_fs', sz); }

/* Dashboard & Users */
async function loadAll(){
  const [ov, us, pl] = await Promise.all([api('/api/overview'), api('/api/users'), api('/api/proxy-pool?country=ALL')]);
  if (ov.ok) {
    document.getElementById('kpiUsers').textContent = String(ov.active_users ?? 0);
    document.getElementById('kpiUserSub').textContent = (ov.active_users ?? 0) + ' / ' + (ov.total_users ?? 0);
    document.getElementById('kpiTraffic').textContent = fmtBytes(ov.total_traffic_bytes || 0);
    document.getElementById('kpiDbBadge').textContent = String(ov.storage || 'D1').toUpperCase();
    document.getElementById('kpiPing').textContent = (ov.latency_ms ?? 0) + ' ms';
    document.getElementById('kpiColo').textContent = ov.colo || 'EDGE';
    document.getElementById('stStorage').textContent = String(ov.storage || 'D1').toUpperCase();
    document.getElementById('hdrSub').textContent = 'v6.2.1 \xB7 ' + (ov.colo || 'EDGE');
  }
  if (pl.ok) {
    STATE.pool = pl.entries || pl.items || [];
    document.getElementById('kpiPool').textContent = String(STATE.pool.length);
    const regs = (pl.regions || []).slice(0, 6).join(' \xB7 ');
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
  grid.innerHTML = STATE.users.map(u => {
    const subUrl = ORIGIN + SUB_PATH + '/' + encodeURIComponent(u.username);
    const ${_m("Y2xhc2g=")}Url = subUrl + '?format=${_m("Y2xhc2g=")}';
    const singUrl = subUrl + '?format=${_m("c2luZ2JveA==")}';
    const statusUrl = ORIGIN + '/status/' + encodeURIComponent(u.username);
    const pct = u.limit_gb > 0 ? Math.min(100, Math.round((u.used_bytes / (u.limit_gb * 1073741824)) * 100)) : 6;
    const rawCc = u.proxy_country || 'AUTO';
    const regionLabel = rawCc.startsWith('MULTI:') ? 'MULTI (' + rawCc.slice(6).split(',').length + ')' : rawCc;
    let extra = {};
    try { extra = JSON.parse(u.extra_cfg || '{}') || {}; } catch {}
    const dmBadge = extra.dial_mode_enabled ? '<span class="pill">Stealth</span>' : '';
    return \`<div class="ucard">
      <div class="u-head">
        <div>
          <div class="u-name">\${u.username}</div>
          <div class="u-path">\${SUB_PATH}/\${u.username}</div>
        </div>
        <span class="pill \${u.is_active ? '' : 'danger'}">\${u.is_active ? t('active') : t('disabled')}</span>
      </div>
      <div class="u-meta">
        <span>\${fmtBytes(u.used_bytes)} / \${u.limit_gb > 0 ? u.limit_gb + ' GB' : '\u221E'}</span>
        <span>\${u.expiry_ts > 0 ? new Date(u.expiry_ts).toISOString().split('T')[0] : '\u221E'}</span>
      </div>
      <div class="u-bar"><i style="width:\${pct}%"></i></div>
      <div class="u-tags">
        <span class="pill">\${(u.protocol || 'both').toUpperCase()}</span>
        <span class="pill cyan">\${svgFlag(rawCc)}<span>\${regionLabel}</span></span>
        \${dmBadge}
      </div>
      <div class="u-acts4">
        <button class="btn sm btn-prim" type="button" onclick="cp('\${subUrl}')">\${t('sub')}</button>
        <button class="btn sm" type="button" onclick="cp('\${${_m("Y2xhc2g=")}Url}')">${_m("Q2xhc2g=")}</button>
        <button class="btn sm" type="button" onclick="cp('\${singUrl}')">${_m("U2luZ2JveA==")}</button>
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
  }).join('');
}

/* 4-Tab User Studio Helpers */
function switchUserTab(tab){
  document.querySelectorAll('#uTabs .u-tab').forEach(b => b.classList.toggle('on', b.dataset.utab === tab));
  document.querySelectorAll('#userModal .u-pane').forEach(p => p.classList.toggle('on', p.id === 'upane-' + tab));
}
function genRandomUuid(){
  if (crypto.randomUUID) document.getElementById('uUuidField').value = crypto.randomUUID();
}
function toggleSwitch(swId, boxId, force){
  const sw = document.getElementById(swId);
  const box = document.getElementById(boxId);
  if (!sw) return;
  const on = typeof force === 'boolean' ? force : !sw.classList.contains('on');
  sw.classList.toggle('on', on);
  if (box) box.style.display = on ? (box.classList.contains('form-grid') ? 'grid' : 'flex') : 'none';
}
function toggle${_m("RGlhbE1vZGU=")}(force){
  toggleSwitch('sw${_m("RGlhbE1vZGU=")}', 'dmBody', force);
  const card = document.getElementById('stealthCard');
  const sw = document.getElementById('sw${_m("RGlhbE1vZGU=")}');
  if (card && sw) card.classList.toggle('on', sw.classList.contains('on'));
}
function renderDialPresets(){
  mountDD('uStealthPreset', DIAL_MODE_PRESETS.map(p => ({ value: p, label: p })), DIAL_MODE_PRESETS[0], val => {
    const inp = document.getElementById('u${_m("RGlhbE1vZGU=")}');
    if (inp) inp.value = val;
  });
}
function syncStealthFromInput(){
  const cur = (document.getElementById('u${_m("RGlhbE1vZGU=")}').value || '').trim();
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
  document.getElementById('uPorts').value = cur.length ? cur.join(',') : '443';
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
function renderProxyChips(){
  const box = document.getElementById('uProxyList');
  if (!box) return;
  if (!STATE.proxyChips.length) {
    box.innerHTML = '<div style="font-size:11px;color:var(--muted);padding:6px">Auto country pool active (tap flags below to add multi-location ${_m("UHJveHlJUA==")}s)</div>';
    return;
  }
  box.innerHTML = STATE.proxyChips.map((item, i) => {
    const parts = item.split('#');
    const addr = parts[0] || item;
    const cc = (parts[1] || 'AUTO').toUpperCase().slice(0, 2);
    const hasCc = Boolean(parts[1]);
    return \`<div class="ui-row">
      <span class="ui-row-main" style="display:flex;align-items:center;gap:6px">\${svgFlag(hasCc ? cc : 'AUTO')}<span>\${addr}</span>\${hasCc ? '<span class="pill">' + cc + '</span>' : ''}</span>
      <button class="hdr-ico danger" style="width:26px;height:26px" type="button" onclick="removeProxyChip(\${i})">${m.close}</button>
    </div>\`;
  }).join('');
}
function add${_m("UHJveHlJcA==")}Chip(){
  const inp = document.getElementById('u${_m("UHJveHlJcA==")}');
  const val = (inp.value || '').trim();
  if (!val) return;
  if (!STATE.proxyChips.includes(val)) STATE.proxyChips.push(val);
  inp.value = '';
  renderProxyChips();
}
function removeProxyChip(i){ STATE.proxyChips.splice(i, 1); renderProxyChips(); }
async function fetchRandomProxyByCountry(cc){
  toast('Fetching ' + cc + ' ${_m("UHJveHlJUA==")}...');
  const r = await api('/api/random-ips?kind=proxy&country=' + encodeURIComponent(cc) + '&count=1');
  if (!r.ok || !r.ips || !r.ips.length) return toast(r.error || 'No ${_m("UHJveHlJUA==")} for ' + cc);
  const raw = r.ips[0].split('#')[0].trim();
  const tagged = raw + '#' + cc.toUpperCase();
  if (!STATE.proxyChips.includes(tagged)) STATE.proxyChips.push(tagged);
  renderProxyChips();
  toast('+' + cc + ': ' + raw);
}

function renderCleanChips(){
  const box = document.getElementById('uCleanList');
  if (!STATE.cleanChips.length) {
    box.innerHTML = '<div style="font-size:11.5px;color:var(--muted);padding:6px">Default panel endpoints active</div>';
    return;
  }
  box.innerHTML = STATE.cleanChips.map((ip, i) => \`
    <div class="ui-row">
      <span class="ui-row-main">\${ip}</span>
      <button class="hdr-ico danger" style="width:26px;height:26px" type="button" onclick="removeCleanChip(\${i})">${m.close}</button>
    </div>
  \`).join('');
}
function addCleanIpChip(){
  const inp = document.getElementById('uCleanInput');
  const val = inp.value.trim();
  if (!val) return;
  if (!STATE.cleanChips.includes(val)) STATE.cleanChips.push(val);
  inp.value = '';
  renderCleanChips();
}
function removeCleanChip(i){ STATE.cleanChips.splice(i, 1); renderCleanChips(); }
async function pickRandomCleanForUser(){
  const r = await api('/api/random-ips?kind=clean&country=DE&count=3');
  if (!r.ok || !r.ips || !r.ips.length) return toast(r.error || 'No IPs found');
  for (const ip of r.ips) { if (!STATE.cleanChips.includes(ip)) STATE.cleanChips.push(ip); }
  renderCleanChips();
  toast('+' + r.ips.length + ' Clean IPs');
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
  document.getElementById('uUuidField').value = u ? u.uuid : (crypto.randomUUID ? crypto.randomUUID() : '');
  setDD('uProto', u ? u.protocol : 'both');
  document.getElementById('uLimit').value = u ? u.limit_gb : 50;
  document.getElementById('uExp').value = u && u.expiry_ts > 0 ? Math.max(1, Math.round((u.expiry_ts - Date.now()) / 86400000)) : 30;
  setDD('uCountry', u ? (u.proxy_country || 'AUTO') : 'AUTO');
  document.getElementById('uPorts').value = u ? (u.ports || '443,2053,2083,2087,2096,8443') : '443,2053,2083,2087,2096,8443';
  syncPortChipsFromInput();
  document.getElementById('u${_m("UHJveHlJcA==")}').value = '';
  STATE.proxyChips = u && u.custom_proxy_ip ? u.custom_proxy_ip.split(/[\\n,]+/).map(s => s.trim()).filter(Boolean) : [];
  renderProxyChips();
  document.getElementById('uNote').value = u ? (u.note || '') : '';
  STATE.cleanChips = u && u.clean_ips ? u.clean_ips.split(/[\\n,]+/).map(s => s.trim()).filter(Boolean) : [];
  renderCleanChips();

  // ${_m("ZGlhbE1vZGU=")} & Advanced
  const isPagesHost = location.hostname.endsWith('.pages.dev');
  const dmOn = typeof extra.dial_mode_enabled === 'boolean' ? extra.dial_mode_enabled : isPagesHost;
  document.getElementById('u${_m("RGlhbE1vZGU=")}').value = extra.dial_mode || 'Decoy222.auto.chatgpt.com';
  toggle${_m("RGlhbE1vZGU=")}(dmOn);
  highlightDialPreset();

  setDD('uFp', extra.fp || 'chrome');
  setDD('uAlpn', extra.alpn || 'http/1.1');
  document.getElementById('uWsPath').value = extra.ws_path || '/?ed=2048';
  document.getElementById('uNodeCount').value = extra.node_count || 0;
  document.getElementById('uSni').value = extra.sni || '';
  toggleSwitch('swFrag', 'fragOpts', u ? u.fragment_enabled === 1 : false);
  document.getElementById('uFragLen').value = extra.fragment_len || '10-20';
  document.getElementById('uFragInt').value = extra.fragment_interval || '10-20';
  toggleSwitch('swEch', 'echOpts', u ? u.ech_enabled === 1 : false);
  document.getElementById('uEchDom').value = extra.ech_domain || '';
  document.getElementById('uEchDoh').value = extra.ech_doh || 'https://223.5.5.5/dns-query';

  openModal('userModal', ev);
}

async function saveUser(){
  const editUuid = document.getElementById('uEditUuid').value;
  const extra_cfg = JSON.stringify({
    dial_mode_enabled: document.getElementById('sw${_m("RGlhbE1vZGU=")}').classList.contains('on'),
    dial_mode: document.getElementById('u${_m("RGlhbE1vZGU=")}').value.trim() || 'Decoy222.auto.chatgpt.com',
    fp: getDD('uFp') || 'chrome',
    alpn: getDD('uAlpn') || 'http/1.1',
    ws_path: document.getElementById('uWsPath').value.trim() || '/?ed=2048',
    node_count: Number(document.getElementById('uNodeCount').value) || 0,
    sni: document.getElementById('uSni').value.trim(),
    fragment_len: document.getElementById('uFragLen').value.trim() || '10-20',
    fragment_interval: document.getElementById('uFragInt').value.trim() || '10-20',
    ech_domain: document.getElementById('uEchDom').value.trim(),
    ech_doh: document.getElementById('uEchDoh').value.trim() || 'https://223.5.5.5/dns-query'
  });
  const payload = {
    username: document.getElementById('uName').value.trim(),
    uuid: document.getElementById('uUuidField').value.trim() || undefined,
    protocol: getDD('uProto') || 'both',
    limit_gb: Number(document.getElementById('uLimit').value) || 0,
    expiry_days: Number(document.getElementById('uExp').value) || 0,
    proxy_country: getDD('uCountry') || 'AUTO',
    ports: document.getElementById('uPorts').value.trim(),
    custom_proxy_ip: Array.from(new Set([...STATE.proxyChips, ...((document.getElementById('u${_m("UHJveHlJcA==")}').value || '').split(/[\\n,]+/).map(s => s.trim()).filter(Boolean))])).join('\\n'),
    clean_ips: STATE.cleanChips.join('\\n'),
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

async function quickAutoUser(preset){
  const r = await api('/api/users/quick', { method: 'POST', body: JSON.stringify({ preset: preset || 'multi' }) });
  if (r.ok) { toast(r.user.username + ' (\u221E)'); loadAll(); }
  else toast(r.error || 'Error');
}
async function toggleUserActive(uuid, val){
  const r = await api('/api/users/' + uuid, { method: 'PUT', body: JSON.stringify({ is_active: val }) });
  if (r.ok) loadAll();
}
async function resetUserTraffic(uuid){
  const r = await api('/api/users/' + uuid, { method: 'PUT', body: JSON.stringify({ used_bytes: 0 }) });
  if (r.ok) { toast('Traffic reset'); loadAll(); }
}
async function deleteUser(uuid){
  const r = await api('/api/users/' + uuid, { method: 'DELETE' });
  if (r.ok) { toast(t('delete')); loadAll(); }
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
  const isProxy = STATE.scanKind === '${_m("cHJveHlpcA==")}';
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
  const mode = STATE.scanKind === '${_m("cHJveHlpcA==")}' ? 'proxy_ip' : 'clean_ips';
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
  const isProxy = STATE.scanKind === '${_m("cHJveHlpcA==")}';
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
  document.getElementById('multiCountBadge').textContent = STATE.multiSet.size + ' ' + (STATE.lang === 'fa' ? '\u06A9\u0634\u0648\u0631' : 'regions');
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
  document.getElementById('tgpToggleTxt').textContent = r.enabled ? (STATE.lang === 'fa' ? '\u062A\u0648\u0642\u0641 \u0645\u0648\u0642\u062A' : 'Pause') : (STATE.lang === 'fa' ? '\u0641\u0639\u0627\u0644\u200C\u0633\u0627\u0632\u06CC' : 'Resume');
  document.getElementById('tgpTraffic').textContent = fmtBytes(r.trafficBytes || 0);
  document.getElementById('tgpReqToday').textContent = String(r.requestsToday || 0);
  document.getElementById('tgpReqTotal').textContent = String(r.requestsTotal || 0);
  document.getElementById('tgpOnline').textContent = String(r.onlineCount || 0);
  document.getElementById('tgpSecretView').textContent = r.secret || '\u2014';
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
  if (!txt) return toast('Select or paste JSON backup');
  let parsed;
  try { parsed = JSON.parse(txt); } catch { return toast('Invalid JSON format'); }
  const r = await api('/api/backup/import', { method: 'POST', body: JSON.stringify(parsed) });
  if (r.ok) {
    toast('Restored: ' + (r.restored_users || 0) + ' users, ' + (r.restored_settings || 0) + ' settings');
    closeModal('backupModal');
    loadAll();
  } else toast(r.error || 'Import failed');
}

/* Password & Edge Update */
async function changePassword(){
  const password = document.getElementById('newPassInput').value.trim();
  if (password.length < 6) return toast('Min 6 characters');
  const r = await api('/api/password', { method: 'POST', body: JSON.stringify({ password }) });
  if (r.ok) { closeModal('passModal'); document.getElementById('newPassInput').value = ''; toast('Password updated'); }
  else toast(r.error || 'Error');
}
async function openUpdateModal(ev){
  openModal('updateModal', ev);
  const r = await api('/api/update/check');
  document.getElementById('updCur').textContent = 'v' + (r.current || '6.2.1');
  document.getElementById('updLat').textContent = 'v' + (r.latest || '6.2.1');
  if (r.has_update) document.getElementById('updBtn').classList.add('has-dot');
}
async function applyEdgeUpdate(){
  toast('Updating edge worker...');
  const r = await api('/api/update/apply', { method: 'POST' });
  if (r.ok) { toast('Updated to v' + (r.version || 'latest')); setTimeout(() => location.reload(), 1200); }
  else toast(r.error || 'Update requires CF_API_TOKEN');
}
async function doLogout(){ await api('/api/logout', { method: 'POST' }); location.reload(); }

/* Mount All Custom Dropdowns & Initialize */
(function init(){
  mountDD('scanKind', [
    { value:'ipv4', label:'IPv4 Clean' },
    { value:'ipv6', label:'IPv6 Clean' },
    { value:'domain', label:'Edge Domains' },
    { value:'${_m("cHJveHlpcA==")}', label:'${_m("UHJveHlJUA==")}' },
    { value:'socks5', label:'SOCKS5' }
  ], 'ipv4');

  mountDD('uProto', [
    { value:'both', label:'Dual (VL + TR)' },
    { value:'${_m("dmxlc3M=")}', label:'Primary Core (VL)' },
    { value:'${_m("dHJvamFu")}', label:'Secondary Core (TR)' }
  ], 'both');

  mountDD('uCountry', [
    { value:'AUTO', label:'AUTO (Smart)', icon: svgFlag('AUTO') },
    { value:'MULTI:DE,NL,FI,GB,US', label:'MULTI (DE,NL,FI,GB,US)', icon: svgFlag('MULTI') },
    ...REGIONS.map(([cc, name]) => ({ value: cc, label: cc + ' - ' + name, icon: svgFlag(cc) }))
  ], 'AUTO');

  mountDD('uFp', [
    { value:'chrome', label:'Chrome (Default)' },
    { value:'firefox', label:'Firefox' },
    { value:'safari', label:'Safari' },
    { value:'ios', label:'iOS' },
    { value:'android', label:'Android' },
    { value:'edge', label:'Edge' },
    { value:'random', label:'Random' }
  ], 'chrome');

  mountDD('uAlpn', [
    { value:'http/1.1', label:'http/1.1 (Recommended)' },
    { value:'h2,http/1.1', label:'h2,http/1.1' },
    { value:'h2', label:'h2' }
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
})();
<\/script>
</body></html>`}function Ge(e,t){let n=(e||t).trim();return n.startsWith("/")?n.length>1&&n.endsWith("/")?n.slice(0,-1):n:"/"+n}function $n(e){let t=atob(e),n=new Uint8Array(t.length);for(let a=0;a<t.length;a++)n[a]=t.charCodeAt(a);return n}async function We(e,t){let n=await Q(e,t);return n||(await j(e)).find(r=>r.username.toLowerCase()===t.toLowerCase())||null}var ka={async fetch(e,t,n){try{let a=new URL(e.url),r=a.pathname,l=e.headers.get("Upgrade");if(l&&l.toLowerCase()==="websocket")return r==="/api/v1/ws"?await Se(e,t,n,a):await ue(e,t,n);if(r==="/api/v1/session")return await Te(e,t,n,a);if(r==="/"||r==="/healthz"){let c=await Ee(e,t,a);if(c)return c}let o=await B(t),i=Ge(o.panel_path,"/mili"),s=Ge(o.sub_path,"/sub");if(r==="/robots.txt")return new Response(`User-agent: *
Disallow: /
`,{headers:{"Content-Type":"text/plain; charset=utf-8","Cache-Control":"public, max-age=86400"}});if(r==="/manifest.webmanifest"||r==="/manifest.json")return new Response(Fe(i),{headers:{"Content-Type":"application/manifest+json; charset=utf-8","Cache-Control":"no-cache"}});if(r==="/icon-192.png"||r==="/icon-512.png")return new Response($n(te).buffer,{headers:{"Content-Type":"image/png","Cache-Control":"public, max-age=604800"}});if(r==="/sw.js")return new Response(He(),{headers:{"Content-Type":"application/javascript; charset=utf-8","Service-Worker-Allowed":"/","Cache-Control":"no-cache"}});if(r.startsWith("/api/"))return await De(e,t,a);if(r.startsWith(s+"/")){let c=decodeURIComponent(r.slice(s.length+1).split("/")[0]||""),d=await We(t,c);if(!d||!d.is_active)return new Response("Subscription not found or inactive",{status:404});let p=a.searchParams.get("format")||"",u=e.headers.get("User-Agent")||"";return $e(d,a.host,o,p,u,t.DEFAULT_DIAL_MODE||"")}if(r.startsWith("/status/")){let c=decodeURIComponent(r.slice(8).split("/")[0]||""),d=await We(t,c);return d?new Response(je(d,a.origin,s,o.theme),{headers:{"Content-Type":"text/html; charset=utf-8","Cache-Control":"no-store","X-Robots-Tag":"noindex, nofollow"}}):new Response("User not found",{status:404})}if(r===i||r===i+"/"){let c=await Kt(t),d={"Content-Type":"text/html; charset=utf-8","Cache-Control":"no-store","X-Robots-Tag":"noindex, nofollow"};return c?await Yt(e,t)?new Response(ze(o,a.origin,i,s),{headers:d}):new Response(ne("login",o.theme,i),{headers:d}):new Response(ne("setup",o.theme,i),{headers:d})}return await ge(e,o)}catch{return new Response(JSON.stringify({ok:!1,error:"Edge gateway recovered from transient fault"}),{status:500,headers:{"Content-Type":"application/json; charset=utf-8"}})}},async scheduled(e,t,n){n.waitUntil((async()=>{try{await T(t),t.DB&&await t.DB.prepare("UPDATE users SET is_active = 0 WHERE expiry_ts > 0 AND expiry_ts < ? AND is_active = 1").bind(Date.now()).run()}catch{}})())}};export{ka as default};
