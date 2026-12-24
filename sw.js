// Keeps the app on this computer, so it runs with the wifi off.
const NAME = 'app-my26v8i3'
const FILES = ["./","./apple-touch-icon.png","./art/bean.webp","./art/earth.webp","./art/mask/moodeng.webp","./art/mask/popcat.webp","./art/mask/wif.webp","./art/pixel.png","./art/props.glb","./art/tiger.webp","./art/toast.webp","./art/yeti.webp","./assets/face.worker-_sZjk9-u.js","./assets/index-BXgS8oMy.css","./assets/index-DsNaPYFC.js","./assets/schibsted-grotesk-latin-ext-wght-normal-hsMS0n0O.woff2","./assets/schibsted-grotesk-latin-wght-normal-Bb8VGrTG.woff2","./assets/vision_bundle-C7HGPGZX.js","./credits.html","./favicon.svg","./icon-512.png","./index.html","./logo.svg","./take.json","./voice.js"]
self.addEventListener('install', (e) => e.waitUntil((async () => { const c = await caches.open(NAME); await Promise.all(FILES.map((f) => c.add(f).catch(() => {}))); await self.skipWaiting() })()))
self.addEventListener('activate', (e) => e.waitUntil((async () => { for (const k of await caches.keys()) if (k !== NAME) await caches.delete(k); await self.clients.claim() })()))
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url)
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.includes('/api/') || e.request.headers.has('range')) return
  const fresh = e.request.mode === 'navigate' || u.pathname.endsWith('config.json')
  e.respondWith((async () => {
    const c = await caches.open(NAME), old = await c.match(e.request, { ignoreSearch: true })
    if (old && !fresh) return old
    try { const r = await fetch(e.request); if (r.ok) void c.put(e.request, r.clone()); return r } catch (err) { if (old) return old; throw err }
  })())
})
