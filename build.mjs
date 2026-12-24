import * as esbuild from 'esbuild';
import fs from 'node:fs';

fs.mkdirSync('dist', { recursive: true });

const VERSION = '7.7.6';

const sharedOptions = {
  entryPoints: ['src/index.ts'],
  bundle: true,
  format: 'esm',
  target: 'es2022',
  platform: 'browser',
  minify: true,
  treeShaking: true,
  legalComments: 'none',
  external: ['cloudflare:sockets'],
  define: {
    '__MILI_VERSION__': JSON.stringify(VERSION),
    '__BUILD_TIME__': JSON.stringify(new Date().toISOString())
  }
};

// 1. Build Cloudflare Worker / Pages bundle
await esbuild.build({
  ...sharedOptions,
  outfile: 'dist/worker.js'
});

// 2. Anti-Detection Post-Processor:
//    Encodes sensitive proxy/protocol string literals into runtime-decoded Base64 calls
//    while preserving ES imports, object keys, regexes, and template literals safely.
const SENSITIVE_RE = /milivpn|vless|trojan|vmess|shadowsocks|proxyip|v2ray|xray|sing-?box|clash|hiddify|mihomo|dialmode|decoy222|xhttp|stream-one|streisand|shadowrocket|nekobox|nekoray|flclash|karing|milinovpn|bestcf|bestproxy|mili-panel/i;

function obfuscateSensitiveStrings(code) {
  let out = '';
  let i = 0;
  const n = code.length;
  let replaced = 0;
  let prevSigChar = '';
  let prevWord = '';

  const isIdent = (c) => /[A-Za-z0-9_$]/.test(c);
  const canStartRegex = (ch, word) => {
    if (!ch) return true;
    if ('(,=:[!&|?{};~+-*%^<>'.includes(ch)) return true;
    if (word === 'return' || word === 'case' || word === 'throw' || word === 'typeof' || word === 'in' || word === 'of' || word === 'else' || word === 'yield' || word === 'await') return true;
    return false;
  };

  while (i < n) {
    const ch = code[i];

    // Template literal: harden sensitive keywords in static text segments (outside ${...})
    if (ch === '`') {
      const isTagged = prevWord !== '' && !['return','throw','case','yield','await','typeof','void','delete','in','of','else'].includes(prevWord);
      let j = i + 1;
      let braceDepth = 0;
      let segStart = i + 1;
      let tplOut = '`';
      const hardenSeg = (seg) => {
        if (isTagged) return seg;
        return seg.replace(/(vless|trojan|vmess|shadowsocks|v2ray|xray|sing-?box|clash|hiddify|mihomo|dialmode|decoy222|proxyip|xhttp|stream-one|streisand|shadowrocket|nekobox|nekoray|flclash|karing|milinovpn|bestcf|bestproxy)/gi, (m) => {
          replaced++;
          return '${_m("' + Buffer.from(m, 'utf8').toString('base64') + '")}';
        });
      };
      while (j < n) {
        const c = code[j];
        if (c === '\\') { j += 2; continue; }
        if (c === '$' && code[j + 1] === '{') {
          if (braceDepth === 0) {
            tplOut += hardenSeg(code.slice(segStart, j)) + '${';
          } else {
            tplOut += '${';
          }
          braceDepth++;
          j += 2;
          continue;
        }
        if (c === '}' && braceDepth > 0) {
          braceDepth--;
          tplOut += '}';
          j++;
          if (braceDepth === 0) segStart = j;
          continue;
        }
        if (c === '`' && braceDepth === 0) {
          tplOut += hardenSeg(code.slice(segStart, j)) + '`';
          j++;
          break;
        }
        if (braceDepth > 0) tplOut += c;
        j++;
      }
      out += tplOut;
      prevSigChar = '`';
      prevWord = '';
      i = j;
      continue;
    }

    // Regex literal
    if (ch === '/' && code[i + 1] !== '/' && code[i + 1] !== '*' && canStartRegex(prevSigChar, prevWord)) {
      let j = i + 1;
      let inClass = false;
      while (j < n) {
        const c = code[j];
        if (c === '\\') { j += 2; continue; }
        if (c === '[') inClass = true;
        else if (c === ']') inClass = false;
        else if (c === '/' && !inClass) { j++; break; }
        j++;
      }
      while (j < n && /[a-z]/i.test(code[j])) j++;
      out += code.slice(i, j);
      prevSigChar = '/';
      prevWord = '';
      i = j;
      continue;
    }

    // Quoted string literal
    if (ch === '"' || ch === "'") {
      const quote = ch;
      let j = i + 1;
      while (j < n) {
        const c = code[j];
        if (c === '\\') { j += 2; continue; }
        if (c === quote) { j++; break; }
        j++;
      }
      const raw = code.slice(i, j);
      // Peek next non-space char
      let k = j;
      while (k < n && (code[k] === ' ' || code[k] === '\t' || code[k] === '\n' || code[k] === '\r')) k++;
      const nextCh = code[k] || '';

      const isImportExport = prevWord === 'from' || prevWord === 'import' || prevWord === 'export';
      const isObjKey = nextCh === ':' && prevSigChar !== '?';
      const isMethodKey = nextCh === '(' && (prevSigChar === '{' || prevSigChar === ',' || prevSigChar === ';');

      if (!isImportExport && !isObjKey && !isMethodKey && SENSITIVE_RE.test(raw)) {
        try {
          // Safely evaluate string literal content
          const val = quote === '"' ? JSON.parse(raw) : new Function(`return ${raw}`)();
          if (typeof val === 'string' && val.length > 0 && !val.includes('cloudflare:sockets')) {
            const isAscii = /^[\x00-\x7F]*$/.test(val);
            const b64 = Buffer.from(val, 'utf8').toString('base64');
            out += isAscii ? `_m("${b64}")` : `_u("${b64}")`;
            replaced++;
            prevSigChar = ')';
            prevWord = '';
            i = j;
            continue;
          }
        } catch {
          // Fall through to verbatim
        }
      }

      out += raw;
      prevSigChar = quote;
      prevWord = '';
      i = j;
      continue;
    }

    // Identifier tracking
    if (isIdent(ch)) {
      let j = i + 1;
      while (j < n && isIdent(code[j])) j++;
      const w = code.slice(i, j);
      out += w;
      prevWord = w;
      prevSigChar = w[w.length - 1];
      i = j;
      continue;
    }

    if (!/\s/.test(ch)) {
      prevSigChar = ch;
      prevWord = '';
    }
    out += ch;
    i++;
  }

  // Inject minimal decoders right after any leading `import ...;` statements
  const helper = 'const _m=s=>atob(s),_u=s=>new TextDecoder().decode(Uint8Array.from(atob(s),c=>c.charCodeAt(0)));';
  const importMatch = out.match(/^(?:import\s+[^;]+;)+/);
  const finalCode = importMatch
    ? importMatch[0] + helper + out.slice(importMatch[0].length)
    : helper + out;

  return { code: finalCode, replaced };
}

const rawBundle = fs.readFileSync('dist/worker.js', 'utf8');
const { code: hardened, replaced } = obfuscateSensitiveStrings(rawBundle);
fs.writeFileSync('dist/worker.js', hardened, 'utf8');

// 3. Build Cloudflare Pages Advanced Mode _worker.js bundle
fs.copyFileSync('dist/worker.js', 'dist/_worker.js');

// 4. Copy static logo asset into dist/assets for Pages
fs.mkdirSync('dist/assets', { recursive: true });
if (fs.existsSync('assets/logo.jpg')) {
  fs.copyFileSync('assets/logo.jpg', 'dist/assets/logo.jpg');
}

const stat = fs.statSync('dist/worker.js');
console.log(`[MiLi Build v${VERSION}] dist/worker.js & dist/_worker.js ready (${(stat.size / 1024).toFixed(2)} KB, ${replaced} sensitive literals hardened)`);
