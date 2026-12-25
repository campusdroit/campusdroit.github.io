/* CampusDroit installable : ce fichier ne touche jamais aux comptes ni aux données de révision (elles restent dans le navigateur).
   Il garde seulement une copie des fichiers publics du site, pour ouvrir l'application sans connexion.
   Règle : le réseau d'abord. En ligne, l'étudiant reçoit toujours la dernière version publiée ; la copie ne sert que hors connexion. */
const CACHE = 'campusdroit-fichiers', NOTIFS = 'campusdroit-notifs';
/* D’autres applications peuvent être publiées sous la même adresse : elles ne sont jamais copiées, vidées ni ouvertes d’ici. */
const AILLEURS = /^\/tatakae(\/|$)/;

/* Notifications : le serveur envoie un simple « réveil », sans texte. Le texte vient de la copie locale préparée par js/notifs.js.
   Veille juridique : si l’appareil l’a demandée, on interroge le serveur (/veille) sur la dernière veille annoncée (titre public). */
self.addEventListener('push', e => e.waitUntil((async () => {
  const c = await caches.open(NOTIFS), u = new URL('notifs-miroir.json', self.registration.scope).href, r = await c.match(u);
  const m = r ? await r.json().catch(() => ({})) : {}, now = Date.now(), vus = m.vus || [];
  const l = (m.l || []).filter(x => x.t <= now + 5 * 6e4 && x.t >= now - 3 * 36e5 && !vus.includes(x.t)).slice(-3);
  let vue = m.veilleVue || '';
  if (m.veille && /^https:\/\/[\w.-]+$/.test(m.serveur || '')) {
    const v = await fetch(m.serveur + '/veille', { cache: 'no-store' }).then(x => x.ok ? x.json() : {}).catch(() => ({}));
    if (/^\d{4}-\d{2}-\d{2}-[a-z0-9-]{1,60}$/.test(v.id || '') && v.id !== vue && v.t > now - 12 * 36e5) {
      l.push({ t: 'veille-' + v.id, titre: 'Nouvelle veille juridique', corps: String(v.titre || 'Une nouvelle veille juridique est disponible.').slice(0, 180), url: '#/veille/' + v.id }); vue = v.id;
    }
  }
  if (!l.length) l.push(m.veille && !m.rappels ? { t: 0, titre: 'Veille juridique', corps: 'Retrouve les dernières publications de la veille juridique.', url: '#/veille' } : { t: 0, titre: 'CampusDroit', corps: 'C’est le moment de reprendre tes révisions.', url: '#/' });
  await c.put(u, new Response(JSON.stringify({ ...m, veilleVue: vue, vus: vus.concat(l.map(x => x.t).filter(t => typeof t === 'number')).slice(-60) }), { headers: { 'Content-Type': 'application/json' } }));
  await Promise.all(l.map(x => self.registration.showNotification(x.titre, { body: x.corps, icon: 'img/app/icon-192.png', tag: 'cd-' + (x.t || now), data: { url: x.url } })));
})()));
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const h = /^#\/[\w/-]*$/.test(e.notification.data?.url || '') ? e.notification.data.url : '#/';
  e.waitUntil((async () => {
    const w = (await self.clients.matchAll({ type: 'window', includeUncontrolled: true })).find(x => !AILLEURS.test(new URL(x.url).pathname));
    if (w) { await w.focus().catch(() => {}); w.postMessage({ ouvrir: h }); return; }
    await self.clients.openWindow(new URL(h, self.registration.scope).href);
  })());
});

self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(CACHE), r = await fetch('./', { cache: 'no-cache' });
  if (!r.ok) return self.skipWaiting();
  const html = await r.clone().text(), l = [...html.matchAll(/(?:src|href)="([^"#:]+\.(?:js|css|svg|png|webmanifest)(?:\?[^"#]*)?)"/g)].map(m => m[1]);
  await c.put('./', r);
  await Promise.allSettled([...new Set(l)].map(u => fetch(u, { cache: 'no-cache' }).then(x => x.ok && c.put(u, x))));
  self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k !== CACHE && k !== NOTIFS && !k.startsWith('elan-')) await caches.delete(k);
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
  if (!local) return; // GitHub, formulaires, modèles de transcription : non concernés
  if (AILLEURS.test(u.pathname)) return;
  if (local && u.pathname.endsWith('/sw.js')) return;
  if (u.pathname.includes('/videos/')) return; // vidéos : lues en continu depuis le site, jamais copiées sur l’appareil
  e.respondWith((async () => {
    const cle = q.mode === 'navigate' ? './' : q;
    try {
      const r = await fetch(q, local ? { cache: 'no-cache' } : {});
      if (r.ok && local) { const c = r.clone(); ranger(cle, c, local && q.mode !== 'navigate' ? u : null); }
      return r;
    } catch (err) {
      const r = await caches.match(cle, { ignoreSearch: q.mode === 'navigate' });
      if (r) return r;
      throw err;
    }
  })());
});
