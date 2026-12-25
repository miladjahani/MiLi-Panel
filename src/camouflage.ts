import { PanelSettings } from './types';

/**
 * Anti-Abuse Camouflage Layer
 * Serves a clean, realistic, fast static page on `/` so automated scanners see a standard web service.
 */
export async function serveCamouflage(request: Request, settings: PanelSettings): Promise<Response> {
  const mode = settings.camouflage_mode || 'status';

  if (mode === 'proxy' && settings.camouflage_url && /^https?:\/\//i.test(settings.camouflage_url)) {
    try {
      const target = new URL(settings.camouflage_url);
      const reqUrl = new URL(request.url);
      target.pathname = reqUrl.pathname;
      target.search = reqUrl.search;
      const upstream = await fetch(target.toString(), {
        headers: { 'User-Agent': request.headers.get('User-Agent') || 'Mozilla/5.0' },
        redirect: 'follow'
      });
      const headers = new Headers(upstream.headers);
      headers.delete('content-security-policy');
      headers.delete('x-frame-options');
      return new Response(upstream.body, { status: upstream.status, headers });
    } catch {
      // Fall through cleanly to static status page (never throw 1101)
    }
  }

  if (mode === 'nginx') {
    const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>Edge Static Server</title>
<style>html{color-scheme:light dark}body{width:35em;margin:0 auto;font-family:Tahoma,Verdana,Arial,sans-serif}</style>
</head><body><h1>Edge Static Server</h1>
<p>If you see this page, the edge static service is installed and responding normally. Further configuration is required.</p>
<p><em>Edge Static Delivery Layer</em></p></body></html>`;
    return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'public, max-age=3600', 'X-Robots-Tag': 'noindex, nofollow, noarchive' } });
  }

  if (mode === 'blog') {
    const html = `<!DOCTYPE html>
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
</main></body></html>`;
    return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'public, max-age=3600', 'X-Robots-Tag': 'noindex, nofollow, noarchive' } });
  }

  // Default: Quiet Cloud Status Page (zero suspicious keywords)
  const colo = (request as unknown as { cf?: { colo?: string } }).cf?.colo || 'EDGE';
  const html = `<!DOCTYPE html>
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
<div class="row"><span>Edge Routing Gateway</span><span class="muted">Operational (${colo})</span></div>
<div class="row"><span>Static Asset Delivery</span><span class="muted">99.98% uptime</span></div>
<div class="row"><span>API Edge Cache</span><span class="muted">Operational</span></div>
</div></div></body></html>`;
  return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'public, max-age=120', 'X-Robots-Tag': 'noindex, nofollow, noarchive' } });
}
