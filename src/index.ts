import { Env, ExecutionContext } from './types';
import { ensureSchema, getAllSettings, getUserByUuid, listUsers, getPanelMetrics, recordPanelRequest } from './db';
import { handleWebSocketUpgrade, handleXhttpRequest } from './proxy-core';
import { tryHandleSwarmChannel } from './swarm-core';
import { serveCamouflage } from './camouflage';
import { handleApiRequest, isAuthenticated, isPasswordConfigured } from './api';
import { buildSubResponse } from './subscription';
import { collectPanelCleanEndpoints, sweepCleanEndpoints } from './health-engine';
import { MILI_LOGO_PNG_B64 } from './logo';
import {
  applySecurityHeaders,
  buildBotBlockedResponse,
  buildStrictRobotsTxt,
  checkHoneypotTrap,
  isBlockedBotOrAiUa
} from './security-shield';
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

function safeWaitUntil(ctx: ExecutionContext | undefined, p: Promise<unknown>): void {
  if (ctx && typeof ctx.waitUntil === 'function') {
    ctx.waitUntil(Promise.resolve(p).catch(() => {}));
  } else {
    Promise.resolve(p).catch(() => {});
  }
}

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


function isEdgeClientUa(ua: string): boolean {
  const s = (ua || '').toLowerCase();
  const pat = new RegExp('v2ray|xray|hiddify|clash|mihomo|stash|sing-?box|\\bsfa\\b|\\bsfi\\b|streisand|shadowrocket|happ|nekobox|nekoray|karing|v2box|flclash|loon|quantumult|surge|miliconfig|milinovpn|milivpn|aras|exclave|sagernet|concord|dart/|okhttp|go-http-client|curl/', 'i');
  return pat.test(s);
}

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    try {
      const url = new URL(request.url);
      const pathname = url.pathname;
      const ua = request.headers.get('User-Agent') || '';

      // 1. WebSocket Upgrade: Telegram WebProxy (/api/v1/ws) vs Edge Relay (VLESS / Trojan / Shadowsocks)
      const upgradeHeader = request.headers.get('Upgrade');
      if (upgradeHeader && upgradeHeader.toLowerCase() === 'websocket') {
        if (pathname === '/api/v1/ws') {
          return await handleTelegramProxyWs(request, env, ctx, url);
        }
        const swarmRes = await tryHandleSwarmChannel(request, env, ctx);
        if (swarmRes) return swarmRes;
        return await handleWebSocketUpgrade(request, env, ctx);
      }

      // 1b. Native VLESS XHTTP (stream-one) over HTTP/2 Streaming POST
      if (
        request.method === 'POST' &&
        !pathname.startsWith('/api/') &&
        (pathname.startsWith(atob('L3hodHRw')) ||
          (request.headers.get('Content-Type') || '').toLowerCase().includes('application/grpc'))
      ) {
        return await handleXhttpRequest(request, env, ctx);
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

      // 3b. AI & Scraper Honeypot Trap (Decoy endpoints for source/config stealers)
      const trapRes = checkHoneypotTrap(request, pathname);
      if (trapRes) return trapRes;

      // 4. Strict Anti-AI & Anti-Crawler robots.txt
      if (pathname === '/robots.txt') {
        return new Response(buildStrictRobotsTxt(), {
          headers: applySecurityHeaders({
            'Content-Type': 'text/plain; charset=utf-8',
            'Cache-Control': 'public, max-age=86400'
          })
        });
      }

      const settings = await getAllSettings(env);
      const panelPath = normalizePath(settings.panel_path, '/mili');
      const subPath = normalizePath(settings.sub_path, '/sub');

      // 5. Real Installable PWA Assets (Manifest + PNG Icons + Service Worker)
      if (pathname === '/manifest.webmanifest' || pathname === '/manifest.json') {
        return new Response(renderManifestJson(panelPath), {
          headers: applySecurityHeaders({
            'Content-Type': 'application/manifest+json; charset=utf-8',
            'Cache-Control': 'no-cache'
          })
        });
      }
      if (pathname === '/icon-192.png' || pathname === '/icon-512.png') {
        return new Response(base64ToUint8Array(MILI_LOGO_PNG_B64).buffer as ArrayBuffer, {
          headers: { 'Content-Type': 'image/png', 'Cache-Control': 'public, max-age=604800' }
        });
      }
      if (pathname === '/sw.js') {
        return new Response(renderServiceWorkerJs(), {
          headers: applySecurityHeaders({
            'Content-Type': 'application/javascript; charset=utf-8',
            'Service-Worker-Allowed': '/',
            'Cache-Control': 'no-cache'
          })
        });
      }

      // 6. REST API (Block AI scrapers & automated crawlers while keeping normal browsers & panel intact)
      if (pathname.startsWith('/api/')) {
        safeWaitUntil(ctx, recordPanelRequest(env, 1, 0, false));
        if (pathname !== '/api/health' && isBlockedBotOrAiUa(ua)) {
          return buildBotBlockedResponse(ua);
        }
        return await handleApiRequest(request, env, url);
      }

      // 7. Subscription Endpoint: /sub/:uuid OR /sub/:username (Always allow VPN clients!)
      if (pathname.startsWith(subPath + '/')) {
        safeWaitUntil(ctx, recordPanelRequest(env, 1, 0, false));
        const ident = decodeURIComponent(pathname.slice(subPath.length + 1).split('/')[0] || '');
        const user = await resolveUserByIdentifier(env, ident);
        if (!user || !user.is_active) {
          return new Response('Subscription not found or inactive', { status: 404 });
        }
        const fmt = url.searchParams.get('format') || '';
        return await buildSubResponse(user, url.host, settings, fmt, ua, env.DEFAULT_DIAL_MODE || '', env, ctx);
      }

      const resolvePublicOrigin = (): string => {
        const raw = (request.headers.get('x-edge-origin') || '').trim();
        if (/^https:\/\/[a-z0-9][a-z0-9.-]{1,250}(?::\d{1,5})?$/i.test(raw)) {
          return raw.toLowerCase();
        }
        return url.origin;
      };
      const publicOrigin = resolvePublicOrigin();

      // 8. Client Status Page: /status/:uuid OR /status/:username
      //    Smart Client Auto-Detect: if opened by a VPN client (v2rayNG, Hiddify, Clash, Sing-Box, Streisand, Happ, etc.)
      //    or with ?format=..., serve the subscription directly so pasting /status/:user into ANY client works!
      if (pathname.startsWith('/status/')) {
        safeWaitUntil(ctx, recordPanelRequest(env, 1, 0, false));
        const ident = decodeURIComponent(pathname.slice('/status/'.length).split('/')[0] || '');
        const user = await resolveUserByIdentifier(env, ident);
        if (!user) {
          return new Response('User not found', { status: 404 });
        }
        const fmt = url.searchParams.get('format') || '';
        const accept = (request.headers.get('Accept') || '').toLowerCase();
        if (fmt || (isEdgeClientUa(ua) && !accept.includes('text/html'))) {
          if (!user.is_active) {
            return new Response('Subscription inactive', { status: 404 });
          }
          return await buildSubResponse(user, url.host, settings, fmt, ua, env.DEFAULT_DIAL_MODE || '', env, ctx);
        }
        if (isBlockedBotOrAiUa(ua)) return buildBotBlockedResponse(ua);
        const panelMetrics = await getPanelMetrics(env);
        return new Response(renderClientStatusPage(user, publicOrigin, subPath, settings.theme, panelMetrics, settings.ui_mode), {
          headers: applySecurityHeaders(
            { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' },
            { isHtml: true }
          )
        });
      }

      // 9. MiLiOS Panel UI (Secret Panel Path — Hardened against AI bots, scrapers & cloning)
      if (pathname === panelPath || pathname === panelPath + '/') {
        if (isBlockedBotOrAiUa(ua)) return buildBotBlockedResponse(ua);
        const dbStatus = await ensureSchema(env);
        const configured = await isPasswordConfigured(env);
        const secHeaders = applySecurityHeaders(
          { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' },
          { isHtml: true }
        );
        if (!configured) {
          return new Response(renderAuthPage('setup', settings.theme, panelPath, settings.ui_mode, dbStatus.mode), { headers: secHeaders });
        }
        const authed = await isAuthenticated(request, env);
        if (!authed) {
          return new Response(renderAuthPage('login', settings.theme, panelPath, settings.ui_mode, dbStatus.mode), { headers: secHeaders });
        }
        return new Response(renderDashboardPage(settings, publicOrigin, panelPath, subPath), { headers: secHeaders });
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
    safeWaitUntil(ctx, 
      (async () => {
        try {
          await ensureSchema(env);
          if (env.DB) {
            await env.DB.prepare(`UPDATE users SET is_active = 0 WHERE expiry_ts > 0 AND expiry_ts < ? AND is_active = 1`)
              .bind(Date.now())
              .run();
          }
          const cronSettings = await getAllSettings(env);
          if (cronSettings.auto_prune_dead !== '0') {
            const cleanList = collectPanelCleanEndpoints(cronSettings);
            if (cleanList.length > 0) {
              await sweepCleanEndpoints(env, cleanList, { maxProbe: 10, concurrency: 4, timeoutMs: 1400, forcePersist: true });
            }
          }
        } catch {}
      })()
    );
  }
};
