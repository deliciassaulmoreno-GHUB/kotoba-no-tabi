'use strict';
// Modo sin conexión: guarda el juego entero la primera vez y lo sirve desde el dispositivo.
// La versión llega en la dirección (sw.js?v=N); al subirla se descarga todo de nuevo.
const V = new URL(self.location).searchParams.get('v') || '0', CACHE = 'kotoba-' + V, FONTS = 'kotoba-fuentes', VOICES = 'kotoba-voces', MUSIC = 'kotoba-musica';
const JS = ['pixel', 'vocab', 'vocab3', 'vocab2', 'vocab1', 'vocab4', 'vocab5', 'vocab6', 'vocab7', 'ejemplos', 'sinonimos', 'kanji', 'grammar', 'grammar2', 'tokio', 'japon', 'japon2', 'japon3', 'data', 'lecturas', 'niveles', 'escuchas', 'largas', 'n2', 'n3', 'n1', 'n54', 'n321', 'cuentos', 'cuentos2', 'charlas', 'charlas2', 'oido', 'temas', 'papeles', 'cartas', 'historia', 'maps', 'voces', 'planos', 'planos2', 'planos3', 'layouts', 'scenery', 'monumentos', 'monumentos2', 'monumentos3', 'sprites', 'musica', 'viajes', 'estaciones', 'practica', 'simulacro', 'plan', 'vida', 'repaso', 'recados', 'hablar', 'ruidos', 'calle', 'charla', 'textos', 'reales', 'progreso', 'trazos', 'orden', 'mano', 'banda', 'modelos', 'escenas', 'tres', 'blindaje', 'game'];
const FILES = ['./', 'css/style.css?v=' + V, ...JS.map(f => `js/${f}.js?v=${V}`), 'manifest.webmanifest', 'img/icono-180.png', 'img/icono-540.png'];

self.addEventListener('install', e => e.waitUntil(
  caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('kotoba-') && k !== CACHE && k !== FONTS && k !== VOICES && k !== MUSIC).map(k => caches.delete(k)))).then(() => self.clients.claim())));

async function fromCache(name, req) {
  const c = await caches.open(name), hit = await c.match(req);
  if (hit) return hit;
  const r = await fetch(req);
  if (r.ok || r.type === 'opaque') c.put(req, r.clone()).catch(() => { });
  return r;
}
// La página se pide a internet para enterarse de las novedades; sin red (o si tarda), vale la guardada
async function page(req) {
  const c = await caches.open(CACHE), saved = await c.match('./');
  const net = fetch(req);
  if (!saved) return net;
  try { const r = await Promise.race([net, new Promise((_, no) => setTimeout(no, 3000))]); return r.ok ? r : saved; } catch (e) { net.catch(() => { }); return saved; }
}
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || /\/(audio|musica)\//.test(u.pathname)) return;   // las voces y la música las guarda el propio juego (js/game.js)
  if (/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) e.respondWith(fromCache(FONTS, e.request));
  else if (u.origin !== self.location.origin) return;
  else if (e.request.mode === 'navigate') { if (u.pathname === new URL('./', self.location).pathname || u.pathname.endsWith('/index.html')) e.respondWith(page(e.request)); }
  else e.respondWith(fromCache(CACHE, e.request));
});
