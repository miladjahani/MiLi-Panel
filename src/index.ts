import { Env, ExecutionContext } from './types';
import { ensureSchema, getAllSettings, getUserByUuid, listUsers } from './db';
import { handleWebSocketUpgrade } from './proxy-core';
import { serveCamouflage } from './camouflage';
import { handleApiRequest, isAuthenticated, isPasswordConfigured } from './api';
import { buildSubResponse } from './subscription';
import { MILI_LOGO_PNG_B64 } from './logo';
import {
  renderAuthPage,
  renderClientStatusPage,
  renderDashboardPage,
  renderManifestJson,
  renderServiceWorkerJs
} from './ui/pages';

function normalizePath(p: string, fallback: string): string {
  const s = (p || fallback).trim();
  if (!s.startsWith('/')) return '/' + s;
  return s.length > 1 && s.endsWith('/') ? s.slice(0, -1) : s;
}

function base64ToUint8Array(b64: string): Uint8Array {
  const bin = atob(b64);
  const arr = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
  return arr;
}

async function resolveUserByIdentifier(env: Env, identifier: string) {
  const byUuid = await getUserByUuid(env, identifier);
  if (byUuid) return byUuid;
  const all = await listUsers(env);
  return all.find((u) => u.username.toLowerCase() === identifier.toLowerCase()) || null;
}

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    try {
      // 1. WebSocket Edge Relay Upgrade
      const upgradeHeader = request.headers.get('Upgrade');
      if (upgradeHeader && upgradeHeader.toLowerCase() === 'websocket') {
        return await handleWebSocketUpgrade(request, env, ctx);
      }

      const url = new URL(request.url);
      const pathname = url.pathname;
      const settings = await getAllSettings(env);
      const panelPath = normalizePath(settings.panel_path, '/mili');
      const subPath = normalizePath(settings.sub_path, '/sub');

      // 2. Anti-crawler robots.txt
      if (pathname === '/robots.txt') {
        return new Response('User-agent: *\nDisallow: /\n', {
          headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=86400' }
        });
      }

      // 3. Real Installable PWA Assets (Manifest + PNG Icons + Service Worker)
      if (pathname === '/manifest.webmanifest' || pathname === '/manifest.json') {
        return new Response(renderManifestJson(panelPath), {
          headers: { 'Content-Type': 'application/manifest+json; charset=utf-8', 'Cache-Control': 'no-cache' }
        });
      }
      if (pathname === '/icon-192.png' || pathname === '/icon-512.png') {
        return new Response(base64ToUint8Array(MILI_LOGO_PNG_B64).buffer as ArrayBuffer, {
          headers: { 'Content-Type': 'image/png', 'Cache-Control': 'public, max-age=604800' }
        });
      }
      if (pathname === '/sw.js') {
        return new Response(renderServiceWorkerJs(), {
          headers: {
            'Content-Type': 'application/javascript; charset=utf-8',
            'Service-Worker-Allowed': '/',
            'Cache-Control': 'no-cache'
          }
        });
      }

      // 4. Live Telegram WebProxy / Bot API Relay: /tg-relay/:secret/*
      if (pathname.startsWith('/tg-relay/')) {
        const rest = pathname.slice('/tg-relay/'.length);
        const slashIdx = rest.indexOf('/');
        const providedSecret = slashIdx >= 0 ? rest.slice(0, slashIdx) : rest;
        const targetPath = slashIdx >= 0 ? rest.slice(slashIdx) : '/';
        if (!settings.tg_proxy_secret || providedSecret !== settings.tg_proxy_secret) {
          return new Response('Unauthorized Relay', { status: 403 });
        }
        const upstream = `https://api.telegram.org${targetPath}${url.search}`;
        const fwdHeaders = new Headers(request.headers);
        fwdHeaders.delete('host');
        const proxyRes = await fetch(upstream, {
          method: request.method,
          headers: fwdHeaders,
          body: request.method !== 'GET' && request.method !== 'HEAD' ? request.body : undefined
        });
        return new Response(proxyRes.body, {
          status: proxyRes.status,
          headers: {
            'Content-Type': proxyRes.headers.get('Content-Type') || 'application/json',
            'Access-Control-Allow-Origin': '*'
          }
        });
      }

      // 5. REST API
      if (pathname.startsWith('/api/')) {
        return await handleApiRequest(request, env, url);
      }

      // 6. Subscription Endpoint: /sub/:uuid OR /sub/:username
      if (pathname.startsWith(subPath + '/')) {
        const ident = decodeURIComponent(pathname.slice(subPath.length + 1).split('/')[0] || '');
        const user = await resolveUserByIdentifier(env, ident);
        if (!user || !user.is_active) {
          return new Response('Subscription not found or inactive', { status: 404 });
        }
        const fmt = url.searchParams.get('format') || '';
        const ua = request.headers.get('User-Agent') || '';
        return buildSubResponse(user, url.host, settings, fmt, ua);
      }

      // 7. Client Status Page: /status/:uuid OR /status/:username
      if (pathname.startsWith('/status/')) {
        const ident = decodeURIComponent(pathname.slice('/status/'.length).split('/')[0] || '');
        const user = await resolveUserByIdentifier(env, ident);
        if (!user) {
          return new Response('User not found', { status: 404 });
        }
        return new Response(renderClientStatusPage(user, url.origin, subPath, settings.theme), {
          headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow' }
        });
      }

      // 8. MiLiOS Panel UI (Secret Panel Path)
      if (pathname === panelPath || pathname === panelPath + '/') {
        const configured = await isPasswordConfigured(env);
        const secHeaders = {
          'Content-Type': 'text/html; charset=utf-8',
          'Cache-Control': 'no-store',
          'X-Robots-Tag': 'noindex, nofollow'
        };
        if (!configured) {
          return new Response(renderAuthPage('setup', settings.theme, panelPath), { headers: secHeaders });
        }
        const authed = await isAuthenticated(request, env);
        if (!authed) {
          return new Response(renderAuthPage('login', settings.theme, panelPath), { headers: secHeaders });
        }
        return new Response(renderDashboardPage(settings, url.origin, panelPath, subPath), { headers: secHeaders });
      }

      // 9. Default Anti-Abuse Camouflage Layer
      return await serveCamouflage(request, settings);
    } catch {
      return new Response(
        JSON.stringify({ ok: false, error: 'Edge gateway recovered from transient fault' }),
        { status: 500, headers: { 'Content-Type': 'application/json; charset=utf-8' } }
      );
    }
  },

  async scheduled(_event: unknown, env: Env, ctx: ExecutionContext): Promise<void> {
    ctx.waitUntil(
      (async () => {
        try {
          await ensureSchema(env);
          if (env.DB) {
            await env.DB.prepare(`UPDATE users SET is_active = 0 WHERE expiry_ts > 0 AND expiry_ts < ? AND is_active = 1`)
              .bind(Date.now())
              .run();
          }
        } catch {}
      })()
    );
  }
};
