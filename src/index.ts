import { Env, ExecutionContext } from './types';
import { ensureSchema, getAllSettings, getUserByUuid } from './db';
import { handleWebSocketUpgrade } from './proxy-core';
import { serveCamouflage } from './camouflage';
import { handleApiRequest, isAuthenticated, isPasswordConfigured } from './api';
import { buildSubResponse } from './subscription';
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

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    try {
      // 1. WebSocket Edge Relay Upgrade (VLESS / Trojan)
      const upgradeHeader = request.headers.get('Upgrade');
      if (upgradeHeader && upgradeHeader.toLowerCase() === 'websocket') {
        return await handleWebSocketUpgrade(request, env, ctx);
      }

      const url = new URL(request.url);
      const pathname = url.pathname;
      const settings = await getAllSettings(env);
      const panelPath = normalizePath(settings.panel_path, '/mili');
      const subPath = normalizePath(settings.sub_path, '/sub');

      // 2. PWA Assets
      if (pathname === '/manifest.json') {
        return new Response(renderManifestJson(), {
          headers: { 'Content-Type': 'application/manifest+json; charset=utf-8', 'Cache-Control': 'public, max-age=3600' }
        });
      }
      if (pathname === '/sw.js') {
        return new Response(renderServiceWorkerJs(), {
          headers: { 'Content-Type': 'application/javascript; charset=utf-8', 'Cache-Control': 'no-cache' }
        });
      }

      // 3. REST API
      if (pathname.startsWith('/api/')) {
        return await handleApiRequest(request, env, url);
      }

      // 4. Subscription Endpoint: /sub/:uuid
      if (pathname.startsWith(subPath + '/')) {
        const uuid = decodeURIComponent(pathname.slice(subPath.length + 1).split('/')[0] || '');
        const user = await getUserByUuid(env, uuid);
        if (!user || !user.is_active) {
          return new Response('Subscription not found or inactive', { status: 404 });
        }
        const fmt = url.searchParams.get('format') || 'base64';
        return buildSubResponse(user, url.host, settings, fmt);
      }

      // 5. Client Status Page: /status/:uuid
      if (pathname.startsWith('/status/')) {
        const uuid = decodeURIComponent(pathname.slice('/status/'.length).split('/')[0] || '');
        const user = await getUserByUuid(env, uuid);
        if (!user) {
          return new Response('User not found', { status: 404 });
        }
        return new Response(renderClientStatusPage(user, url.origin, subPath, settings.theme), {
          headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' }
        });
      }

      // 6. MiLi Panel UI (Secret Panel Path)
      if (pathname === panelPath || pathname === panelPath + '/') {
        const configured = await isPasswordConfigured(env);
        if (!configured) {
          return new Response(renderAuthPage('setup', settings.theme, panelPath), {
            headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' }
          });
        }
        const authed = await isAuthenticated(request, env);
        if (!authed) {
          return new Response(renderAuthPage('login', settings.theme, panelPath), {
            headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' }
          });
        }
        return new Response(renderDashboardPage(settings, url.origin, panelPath, subPath), {
          headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' }
        });
      }

      // 7. Default Anti-Abuse Camouflage Layer
      return await serveCamouflage(request, settings);
    } catch (err) {
      // Global Error-1101 Shield: Never allow uncaught exceptions to crash the Worker isolate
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
            // Auto-deactivate expired accounts daily
            await env.DB.prepare(`UPDATE users SET is_active = 0 WHERE expiry_ts > 0 AND expiry_ts < ? AND is_active = 1`)
              .bind(Date.now())
              .run();
          }
        } catch {}
      })()
    );
  }
};
