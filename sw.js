/* CampusDroit installable : ce fichier ne touche jamais aux comptes ni aux données de révision (elles restent dans le navigateur).
   Il garde seulement une copie des fichiers publics du site, pour ouvrir l'application sans connexion.
   Règle : le réseau d'abord. En ligne, l'étudiant reçoit toujours la dernière version publiée ; la copie ne sert que hors connexion. */
const CACHE = 'campusdroit-fichiers';
const POLICES = /^https:\/\/fonts\.(googleapis|gstatic)\.com\//;

self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(CACHE), r = await fetch('./', { cache: 'no-cache' });
  if (!r.ok) return self.skipWaiting();
  const html = await r.clone().text(), l = [...html.matchAll(/(?:src|href)="([^"#:]+\.(?:js|css|svg|png|webmanifest)(?:\?[^"#]*)?)"/g)].map(m => m[1]);
  await c.put('./', r);
  await Promise.allSettled([...new Set(l)].map(u => fetch(u, { cache: 'no-cache' }).then(x => x.ok && c.put(u, x))));
  self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k !== CACHE) await caches.delete(k);
  await self.clients.claim();
})()));

/* Une seule copie par fichier : la nouvelle version (?v=…) remplace l’ancienne. */
async function ranger(cle, rep, u) {
  const c = await caches.open(CACHE); await c.put(cle, rep);
  if (u) for (const k of await c.keys()) { const x = new URL(k.url); if (x.pathname === u.pathname && x.search !== u.search) c.delete(k); }
}

self.addEventListener('fetch', e => {
  const q = e.request, u = new URL(q.url);
  if (q.method !== 'GET') return; // envois (avis, IA) : jamais interceptés
  const local = u.origin === location.origin;
  if (!local && !POLICES.test(q.url)) return; // GitHub, formulaires, modèles de transcription : non concernés
  if (local && u.pathname.endsWith('/sw.js')) return;
  e.respondWith((async () => {
    const cle = q.mode === 'navigate' ? './' : q;
    try {
      const r = await fetch(q, local ? { cache: 'no-cache' } : {});
      if (r.ok && (local || r.type === 'cors')) { const c = r.clone(); ranger(cle, c, local && q.mode !== 'navigate' ? u : null); }
      return r;
    } catch (err) {
      const r = await caches.match(cle, { ignoreSearch: q.mode === 'navigate' });
      if (r) return r;
      throw err;
    }
  })());
});
