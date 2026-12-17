import * as esbuild from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';

fs.mkdirSync('dist', { recursive: true });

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
    '__MILI_VERSION__': JSON.stringify('1.0.0'),
    '__BUILD_TIME__': JSON.stringify(new Date().toISOString())
  }
};

// 1. Build Cloudflare Worker bundle
await esbuild.build({
  ...sharedOptions,
  outfile: 'dist/worker.js'
});

// 2. Build Cloudflare Pages Advanced Mode _worker.js bundle
fs.copyFileSync('dist/worker.js', 'dist/_worker.js');

// 3. Copy static logo asset into dist/assets for Pages
fs.mkdirSync('dist/assets', { recursive: true });
if (fs.existsSync('assets/logo.jpg')) {
  fs.copyFileSync('assets/logo.jpg', 'dist/assets/logo.jpg');
}

const stat = fs.statSync('dist/worker.js');
console.log(`[MiLi Build] dist/worker.js & dist/_worker.js ready (${(stat.size / 1024).toFixed(2)} KB minified)`);
