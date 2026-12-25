/* Service worker. Built by vite.config.ts, which fills in the version and the app-shell file list. */
const VERSION = '__VERSION__';
const SHELL = __SHELL__;
const SHELL_CACHE = 'shell-' + VERSION;
const AUDIO_PREFIX = 'audio-'; // one cache per unit: audio-u1, audio-u2 ...

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(SHELL_CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k.startsWith('shell-') && k !== SHELL_CACHE).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

function unitOf(url) {
  const m = url.match(/\/audio\/(u\d)\//);
  return m ? m[1] : null;
}

/** Serve a byte range from a full cached response (iPhone Safari asks for ranges). */
async function rangeResponse(request, response) {
  const range = request.headers.get('range');
  if (!range) return response;
  const buf = await response.arrayBuffer();
  const m = /bytes=(\d*)-(\d*)/.exec(range);
  if (!m) return new Response(buf, { status: 200, headers: response.headers });
  const size = buf.byteLength;
  let start = m[1] === '' ? size - Number(m[2]) : Number(m[1]);
  let end = m[1] !== '' && m[2] !== '' ? Number(m[2]) : size - 1;
  start = Math.max(0, start);
  end = Math.min(size - 1, end);
  return new Response(buf.slice(start, end + 1), {
    status: 206,
    headers: {
      'Content-Type': response.headers.get('Content-Type') || 'audio/mpeg',
      'Content-Range': `bytes ${start}-${end}/${size}`,
      'Content-Length': String(end - start + 1),
      'Accept-Ranges': 'bytes',
    },
  });
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  const unit = unitOf(url.pathname);
  if (unit) {
    // Audio and timing files: cache first, only cached once the unit was opened.
    event.respondWith(
      (async () => {
        const cache = await caches.open(AUDIO_PREFIX + unit);
        const plain = new Request(url.href);
        const hit = await cache.match(plain, { ignoreVary: true });
        if (hit) return rangeResponse(req, hit);
        try {
          return await fetch(req);
        } catch (e) {
          return new Response('', { status: 504 });
        }
      })()
    );
    return;
  }

  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req).catch(() => caches.match('./', { ignoreSearch: true, ignoreVary: true }).then((r) => r || caches.match(new URL('./', self.location).href, { ignoreVary: true })))
    );
    return;
  }

  event.respondWith(
    caches.match(req, { ignoreSearch: true, ignoreVary: true }).then((hit) => hit || fetch(req))
  );
});

/** Page asks: {type:'cache-unit', unit:'u1', urls:[...]} → reply on the port with progress. */
self.addEventListener('message', (event) => {
  const data = event.data || {};
  const port = event.ports && event.ports[0];
  if (data.type === 'cache-unit') {
    event.waitUntil(
      (async () => {
        const cache = await caches.open(AUDIO_PREFIX + data.unit);
        let done = 0;
        let failed = 0;
        for (const u of data.urls) {
          try {
            const req = new Request(new URL(u, self.location).href);
            if (!(await cache.match(req, { ignoreVary: true }))) {
              const res = await fetch(req);
              if (res.ok) await cache.put(req, res);
              else failed++;
            }
          } catch (e) {
            failed++;
          }
          done++;
          if (port) port.postMessage({ done, total: data.urls.length, failed });
        }
      })()
    );
  } else if (data.type === 'unit-status') {
    event.waitUntil(
      (async () => {
        const cache = await caches.open(AUDIO_PREFIX + data.unit);
        let have = 0;
        for (const u of data.urls) if (await cache.match(new URL(u, self.location).href, { ignoreVary: true })) have++;
        if (port) port.postMessage({ have, total: data.urls.length });
      })()
    );
  }
});
