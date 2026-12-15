importScripts('/dy/config.js?v=4')
importScripts('/dy/worker.js?v=4')
importScripts('/m/bundle.js?v=4')
importScripts('/m/config.js?v=4')
importScripts(__uv$config.sw || '/m/sw.js?v=4')

const uv = new UVServiceWorker()
const dynamic = new Dynamic()

let userKey = new URL(location).searchParams.get('userkey')
self.dynamic = dynamic

function errPage(msg, url){
  const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>zentro · proxy error</title>
<style>
body{margin:0;min-height:100vh;background:#0a0514;color:#f5f3ff;font-family:system-ui,sans-serif;display:grid;place-items:center;padding:40px}
.wrap{max-width:560px;text-align:center}
.z{font-size:48px;font-weight:900;background:linear-gradient(135deg,#fff,#c084fc,#9333ea);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:8px}
.t{font-size:20px;font-weight:700;color:#e9d5ff;margin-bottom:8px}
.m{color:#c4b5fd;line-height:1.5;margin-bottom:24px}
.u{display:inline-block;padding:10px 16px;background:rgba(168,85,247,.14);border:1px solid rgba(168,85,247,.35);border-radius:8px;color:#e9d5ff;font-family:ui-monospace,monospace;font-size:12px;word-break:break-all;max-width:100%}
.b{margin-top:20px}
.b a{display:inline-block;padding:11px 20px;background:linear-gradient(135deg,#a855f7,#7c3aed);color:#fff;border-radius:999px;text-decoration:none;font-weight:600;font-size:14px;margin:0 4px}
.b a.g{background:transparent;border:1px solid rgba(168,85,247,.35);color:#c4b5fd}
.hint{color:#8b7bb8;font-size:12px;margin-top:20px;line-height:1.5}
</style></head><body><div class="wrap">
<div class="z">zentro</div>
<div class="t">couldn't reach that site</div>
<div class="m">${msg}</div>
<div class="u">${url}</div>
<div class="b"><a href="/">home</a><a href="/g" class="g">games</a></div>
<div class="hint">proxy backend on vercel can't hold websockets · sites with live connections (youtube, discord, google) stall · static sites and most html5 games work · for full coverage host the backend on render/railway/vps</div>
</div></body></html>`;
  return new Response(html, {status: 200, headers: {'Content-Type':'text/html; charset=utf-8'}});
}

self.addEventListener('fetch', (event) => {
  event.respondWith(
    (async function () {
      try {
        if (await dynamic.route(event)) {
          return await dynamic.fetch(event);
        }
        if (event.request.url.startsWith(location.origin + '/a/')) {
          try {
            return await uv.fetch(event);
          } catch (e) {
            console.warn('[zentro] UV fetch failed:', e);
            return errPage(e && e.message ? e.message : 'The upstream request failed. The proxy backend may be unreachable or the site may block proxying.', event.request.url);
          }
        }
        return await fetch(event.request);
      } catch (e) {
        console.warn('[zentro] SW error:', e);
        return errPage(e && e.message ? e.message : 'Service worker error', event.request.url);
      }
    })()
  );
});
