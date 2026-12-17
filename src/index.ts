import { Env, ExecutionContext } from './types';
import { ensureSchema, getAllSettings, getUserByUuid, listUsers } from './db';
import { handleWebSocketUpgrade } from './proxy-core';
import { serveCamouflage } from './camouflage';
import { handleApiRequest, isAuthenticated, isPasswordConfigured } from './api';
import { buildSubResponse } from './subscription';
import { MILI_LOGO_PNG_B64 } from './logo';
import {
  handleTelegramProxyGenericRequest,
  handleTelegramProxySessionRequest,
  handleTelegramProxyWs
} from './telegram-proxy';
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
      const url = new URL(request.url);
      const pathname = url.pathname;

      // 1. WebSocket Upgrade: Telegram WebProxy (/api/v1/ws) vs Edge Relay
      const upgradeHeader = request.headers.get('Upgrade');
      if (upgradeHeader && upgradeHeader.toLowerCase() === 'websocket') {
        if (pathname === '/api/v1/ws') {
          return await handleTelegramProxyWs(request, env, ctx, url);
        }
        return await handleWebSocketUpgrade(request, env, ctx);
      }

      // 2. Official Telegram WebProxy Session Endpoint (/api/v1/session)
      if (pathname === '/api/v1/session') {
        return await handleTelegramProxySessionRequest(request, env, ctx, url);
      }

      // 3. Official Telegram WebProxy Bridge / Public Share Page / Healthz
      if (pathname === '/' || pathname === '/healthz') {
        const tgRes = await handleTelegramProxyGenericRequest(request, env, url);
        if (tgRes) return tgRes;
      }

      const settings = await getAllSettings(env);
      const panelPath = normalizePath(settings.panel_path, '/mili');
      const subPath = normalizePath(settings.sub_path, '/sub');

      // 4. Anti-crawler robots.txt
      if (pathname === '/robots.txt') {
        return new Response('User-agent: *\nDisallow: /\n', {
          headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=86400' }
        });
      }

      // 5. Real Installable PWA Assets (Manifest + PNG Icons + Service Worker)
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

      // 6. REST API
      if (pathname.startsWith('/api/')) {
        return await handleApiRequest(request, env, url);
      }

      // 7. Subscription Endpoint: /sub/:uuid OR /sub/:username
      if (pathname.startsWith(subPath + '/')) {
        const ident = decodeURIComponent(pathname.slice(subPath.length + 1).split('/')[0] || '');
        const user = await resolveUserByIdentifier(env, ident);
        if (!user || !user.is_active) {
          return new Response('Subscription not found or inactive', { status: 404 });
        }
        const fmt = url.searchParams.get('format') || '';
        const ua = request.headers.get('User-Agent') || '';
        return buildSubResponse(user, url.host, settings, fmt, ua, env.DEFAULT_DIAL_MODE || '');
      }

      // 8. Client Status Page: /status/:uuid OR /status/:username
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

      // 9. MiLiOS Panel UI (Secret Panel Path)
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

      // 10. Default Anti-Abuse Camouflage Layer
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
