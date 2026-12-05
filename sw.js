/* Service worker — lecture hors connexion (fichier généré par build.py) */
'use strict';
const VERSION = 'e36869de3a0a';
const CACHE = 'majalis-ramadan-' + VERSION;
const FILES = [
 "./",
 "./assets/app.js",
 "./assets/icons/apple-touch-icon.png",
 "./assets/icons/favicon-32.png",
 "./assets/icons/icon-192.png",
 "./assets/icons/icon-512.png",
 "./assets/icons/icon-maskable-192.png",
 "./assets/icons/icon-maskable-512.png",
 "./assets/style.css",
 "./assets/theme.js",
 "./assets/toc.js",
 "./chapitres/d00.html",
 "./chapitres/d01.html",
 "./chapitres/d02.html",
 "./chapitres/d03.html",
 "./chapitres/d04.html",
 "./chapitres/d05.html",
 "./chapitres/d06.html",
 "./chapitres/d07.html",
 "./chapitres/d08.html",
 "./chapitres/d09.html",
 "./chapitres/d10.html",
 "./chapitres/d11.html",
 "./chapitres/d12.html",
 "./chapitres/d13.html",
 "./chapitres/d14.html",
 "./chapitres/d15.html",
 "./chapitres/d16.html",
 "./chapitres/d17.html",
 "./chapitres/d18.html",
 "./chapitres/d19.html",
 "./chapitres/d20.html",
 "./chapitres/d21.html",
 "./chapitres/d22.html",
 "./chapitres/d23.html",
 "./chapitres/d24.html",
 "./chapitres/d25.html",
 "./chapitres/d26.html",
 "./chapitres/d27.html",
 "./chapitres/d28.html",
 "./chapitres/d29.html",
 "./chapitres/d30.html",
 "./chapitres/d31.html",
 "./chapitres/m00.html",
 "./chapitres/m01.html",
 "./chapitres/m02.html",
 "./chapitres/m03.html",
 "./chapitres/m04.html",
 "./chapitres/m05.html",
 "./chapitres/m06.html",
 "./chapitres/m07.html",
 "./chapitres/m08.html",
 "./chapitres/m09.html",
 "./chapitres/m10.html",
 "./chapitres/m11.html",
 "./chapitres/m12.html",
 "./chapitres/m13.html",
 "./chapitres/m14.html",
 "./chapitres/m15.html",
 "./chapitres/m16.html",
 "./chapitres/m17.html",
 "./chapitres/m18.html",
 "./chapitres/m19.html",
 "./chapitres/m20.html",
 "./chapitres/m21.html",
 "./chapitres/m22.html",
 "./chapitres/m23.html",
 "./chapitres/m24.html",
 "./chapitres/m25.html",
 "./chapitres/m26.html",
 "./chapitres/m27.html",
 "./chapitres/m28.html",
 "./chapitres/m29.html",
 "./chapitres/m30.html",
 "./fonts/amiri-arabic-400-italic.woff2",
 "./fonts/amiri-arabic-400-normal.woff2",
 "./fonts/amiri-arabic-700-normal.woff2",
 "./fonts/amiri-latin-400-italic.woff2",
 "./fonts/amiri-latin-400-normal.woff2",
 "./fonts/amiri-latin-700-normal.woff2",
 "./fonts/amiri-latin-ext-400-italic.woff2",
 "./fonts/amiri-latin-ext-400-normal.woff2",
 "./fonts/amiri-latin-ext-700-normal.woff2",
 "./fonts/amiri-quran-arabic-400-normal.woff2",
 "./fonts/amiri-quran-latin-400-normal.woff2",
 "./fonts/eb-garamond-cyrillic-400-italic.woff2",
 "./fonts/eb-garamond-cyrillic-400-normal.woff2",
 "./fonts/eb-garamond-cyrillic-500-normal.woff2",
 "./fonts/eb-garamond-cyrillic-600-normal.woff2",
 "./fonts/eb-garamond-cyrillic-ext-400-italic.woff2",
 "./fonts/eb-garamond-cyrillic-ext-400-normal.woff2",
 "./fonts/eb-garamond-cyrillic-ext-500-normal.woff2",
 "./fonts/eb-garamond-cyrillic-ext-600-normal.woff2",
 "./fonts/eb-garamond-greek-400-italic.woff2",
 "./fonts/eb-garamond-greek-400-normal.woff2",
 "./fonts/eb-garamond-greek-500-normal.woff2",
 "./fonts/eb-garamond-greek-600-normal.woff2",
 "./fonts/eb-garamond-greek-ext-400-italic.woff2",
 "./fonts/eb-garamond-greek-ext-400-normal.woff2",
 "./fonts/eb-garamond-greek-ext-500-normal.woff2",
 "./fonts/eb-garamond-greek-ext-600-normal.woff2",
 "./fonts/eb-garamond-latin-400-italic.woff2",
 "./fonts/eb-garamond-latin-400-normal.woff2",
 "./fonts/eb-garamond-latin-500-normal.woff2",
 "./fonts/eb-garamond-latin-600-normal.woff2",
 "./fonts/eb-garamond-latin-ext-400-italic.woff2",
 "./fonts/eb-garamond-latin-ext-400-normal.woff2",
 "./fonts/eb-garamond-latin-ext-500-normal.woff2",
 "./fonts/eb-garamond-latin-ext-600-normal.woff2",
 "./fonts/eb-garamond-vietnamese-400-italic.woff2",
 "./fonts/eb-garamond-vietnamese-400-normal.woff2",
 "./fonts/eb-garamond-vietnamese-500-normal.woff2",
 "./fonts/eb-garamond-vietnamese-600-normal.woff2",
 "./fonts/fonts.css",
 "./index.html",
 "./manifest.webmanifest"
];

/* Téléchargement d'un fichier, avec nouvelles tentatives en cas d'échec réseau ou serveur */
async function grab(cache, f, tries = 4){
  for (let i = 0; i < tries; i++) {
    try {
      const res = await fetch(new Request(f, {cache: 'reload'}));
      if (res.ok && !res.redirected) { await cache.put(f, res); return true; }
      if (res.status === 404) return false;
    } catch (e) {}
    await new Promise(r => setTimeout(r, 600 * (i + 1)));
  }
  return false;
}

/* Liste des fichiers absents du cache */
async function missing(cache){
  const have = new Set((await cache.keys()).map(r => new URL(r.url).pathname));
  return FILES.filter(f => !have.has(new URL(f, self.registration.scope).pathname));
}

/* Remplit le cache : 6 téléchargements à la fois, fichier par fichier (un échec ne bloque pas les autres) */
let filling = null;
function fill(){
  if (filling) return filling;
  filling = (async () => {
    const cache = await caches.open(CACHE);
    const todo = await missing(cache);
    let done = FILES.length - todo.length;
    broadcast({type: 'progress', done, total: FILES.length});
    let i = 0;
    const worker = async () => {
      while (i < todo.length) {
        const f = todo[i++];
        if (await grab(cache, f)) done++;
        broadcast({type: 'progress', done, total: FILES.length});
      }
    };
    await Promise.all(Array.from({length: 6}, worker));
    return done;
  })().finally(() => { filling = null; });
  return filling;
}

/* Installation : mise en cache de tout le site */
self.addEventListener('install', event => {
  event.waitUntil(fill().then(() => self.skipWaiting()));
});

/* Activation : suppression des anciens caches, puis complément des fichiers éventuellement manquants */
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith('majalis-ramadan-') && k !== CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
    fill();
  })());
});

async function broadcast(msg){
  const cl = await self.clients.matchAll({includeUncontrolled: true, type: 'window'});
  cl.forEach(c => c.postMessage(msg));
}

/* État du cache demandé par une page ; s'il manque des fichiers, on les télécharge */
self.addEventListener('message', event => {
  if (event.data && event.data.type === 'status') {
    event.waitUntil((async () => {
      const cache = await caches.open(CACHE);
      const n = FILES.length - (await missing(cache)).length;
      event.source.postMessage({type: 'status', done: n, total: FILES.length, version: VERSION});
      if (n < FILES.length) await fill();
    })());
  }
});

/* Cache d'abord, puis réseau (paramètres d'URL ignorés) ; repli sur index.html hors ligne */
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(req, {ignoreSearch: true});
    if (hit) return hit;
    try {
      const res = await fetch(req);
      if (res && res.ok && res.type === 'basic' && !res.redirected) cache.put(req, res.clone());
      return res;
    } catch (e) {
      if (req.mode === 'navigate' || (req.headers.get('accept') || '').includes('text/html')) {
        /* page inconnue hors ligne : redirection vers l'accueil (les chemins relatifs restent justes) */
        return Response.redirect(new URL('./index.html', self.registration.scope).href, 302);
      }
      return new Response('Hors connexion', {status: 503, headers: {'Content-Type': 'text/plain; charset=utf-8'}});
    }
  })());
});
