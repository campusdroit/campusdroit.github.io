/* Tutoriel de bienvenue : visite guidée posée sur la vraie interface.
   - S’ouvre seul une seule fois, juste après la création d’un compte (F.inscription dans app.js pose l’état « nouveau »).
   - État rangé dans les données du compte (clé « tuto » de donnees.js), donc aussi dans la sauvegarde :
     '' (ancien compte : rien ne s’ouvre seul), nouveau, encours (i = étape), fini, passe. Les deux derniers sont définitifs.
   - Chaque étape ouvre la page, éclaire l’élément réel (cible) et l’entrée du menu, puis place la bulle là où elle ne cache rien.
   Le mode d’emploi détaillé reste le guide (contenu/guide.js) : ici, seulement la découverte. */
const Tuto = (() => {
  const CADRE = window !== window.top, DEFINITIF = ['fini', 'passe'];
  /* page : adresse ouverte ; nav : entrée du menu ; cible : éléments éclairés (réunis) ; menu : remplace l’entrée du menu. */
  const ETAPES = [
    { page: '', ic: 'accueil', t: 'Ton tableau de bord', cible: ['.tdb .hero'], menu: ['.cote .nav', '.bas'], x: 'Ta journée en un coup d’œil : planning, temps de révision et résultats. Le menu t’emmène partout ailleurs.' },
    { page: 'fiches', nav: 'fiches', ic: 'fiches', t: 'Fiches de révision', cible: ['.ch-liste', '#fl-liste .filtres'], x: 'Cherche un mot, filtre par matière et garde tes favoris. Dans <b>Mes fiches</b>, importe un cours pour en tirer une fiche, ou rédige la tienne.' },
    { page: 'exercices', nav: 'exercices', ic: 'exercices', t: 'Exercices et révisions', cible: ['.types'], x: 'QCM, cas pratiques, questions de cours, oraux : choisis un format et compare avec le corrigé. La page <b>Révisions</b> te repropose tes fiches au bon moment.' },
    { page: 'methodes', nav: 'methodes', ic: 'methode', t: 'Méthodologie', cible: ['#vue .grille'], x: 'Cas pratique, commentaire d’arrêt, dissertation : une méthode claire pour chaque épreuve. Les décisions à connaître sont juste à côté, dans <b>Jurisprudence</b>.' },
    { page: 'planning', nav: 'planning', ic: 'planning', t: 'Planning', cible: ['.sem'], x: 'Ajoute tes cours, tes révisions et tes examens. Une fois tes examens notés, prépare-les dans <b>Révisions</b>, onglet Partiels.' },
    { page: 'performances', nav: 'performances', ic: 'performances', t: 'Ta progression', cible: ['.kpis'], x: 'Temps de travail, moyenne, fiches acquises : tout se remplit au fil de tes révisions. Le <b>diagnostic par matière</b> montre tes points à renforcer.' },
    { page: 'veille', nav: 'veille', ic: 'journal', t: 'Veille juridique', cible: ['.vl-axes'], x: 'L’actualité du droit, classée en cinq axes : textes, décisions et réformes. Mets de côté ce qui t’intéresse dans <b>Favoris</b>.' },
    { page: 'parametres/application', nav: 'parametres', ic: 'parametres', t: 'Ton espace à toi', cible: ['#vue .reglage'], x: 'Couleur, mode sombre, objectif de la semaine. Tes données restent sur cet appareil : télécharge une sauvegarde de temps en temps, dans <b>Mes données</b>.' },
  ];
  const N = ETAPES.length;
  let actif = false, revue = false, i = 0, origine = '#/', zone = null, minuteries = [];

  const etat = () => Donnees.data().tuto || {};
  function noter(e, n = i) { if (!revue) Donnees.maj(d => { if (!DEFINITIF.includes(d.tuto?.etat)) d.tuto = { etat: e, i: n, maj: Date.now() }; }); }

  /* ---------- Ouverture et fermeture ---------- */
  function ouvrir(n = 0) {
    if (actif || CADRE || !Donnees.compte()) return;
    const e = etat().etat; revue = !!Donnees.compte().demo || !['nouveau', 'encours'].includes(e); // revoir le tutoriel ne change pas l’état du compte
    if ($('#dlg').open) $('#dlg').close();
    actif = true; origine = location.hash || '#/';
    zone = document.createElement('div'); zone.id = 'tuto';
    zone.innerHTML = `<svg class="tu-voile" aria-hidden="true"><defs><mask id="tu-m"><rect width="100%" height="100%" fill="#fff"/><rect class="tu-t" rx="18"/><rect class="tu-t" rx="16"/></mask></defs><rect width="100%" height="100%" mask="url(#tu-m)"/></svg><i class="tu-anneau"></i><i class="tu-anneau"></i><section class="tu-b" role="dialog" aria-modal="true" aria-labelledby="tu-h" aria-describedby="tu-x" tabindex="-1"></section>`;
    document.body.append(zone); figer(true); aller(n);
  }
  const figer = v => ['#racine', '#assistant'].forEach(s => { const x = $(s); if (x) x.inert = v; });
  function fermer() {
    if (!actif) return; actif = false; minuteries.forEach(clearTimeout); figer(false);
    const z = zone; zone = null; z.classList.add('sort'); setTimeout(() => z.remove(), 200);
  }
  const afficher = h => { history.replaceState(null, '', h); App.rendre(); }; // la visite ne remplit pas l’historique (bouton Retour)
  function sortir(h) { fermer(); afficher(h || location.hash || '#/'); $('#vue')?.focus({ preventScroll: true }); }

  /* ---------- Contenu ---------- */
  const croix = t => `<button class="tu-x" data-a="tuto-quitter" aria-label="${t}">${ic('fermer')}</button>`;
  function accueil() {
    return `<div class="tu-ciel"><img src="img/logo.svg" alt=""><img class="tu-etu" src="img/etudiant.svg" alt=""></div>${croix('Fermer et reprendre plus tard')}
      <div class="tu-c"><h2 id="tu-h">Bienvenue sur CampusDroit, ${esc(Donnees.compte().prenom)}</h2>
      <p id="tu-x">Fiches, exercices corrigés, méthodes et planning : tout ton M1 est réuni ici. Découvre l’essentiel en ${N} étapes, directement dans l’application.</p>
      <div class="tu-act"><button class="btn" data-a="tuto-suiv">Commencer le tutoriel ${ic('fleche')}</button><button class="btn gris" data-a="tuto-passer">Passer le tutoriel</button></div>
      ${revue ? '' : '<p class="tu-note">Déjà un compte sur un autre appareil ? <button data-a="tuto-import">Importer ma sauvegarde</button></p>'}</div>`;
  }
  const versParcours = () => /^#\/parcours/.test(origine);
  function fin() {
    return `<div class="tu-ciel"><img src="img/logo.svg" alt=""><img class="tu-etu" src="img/etudiant.svg" alt=""></div>${croix('Fermer')}
      <div class="tu-c"><h2 id="tu-h">À toi de jouer</h2>
      <p id="tu-x">Tu connais l’essentiel. Pour un mode d’emploi détaillé, ouvre le guide. Tu peux revoir ce tutoriel dans Paramètres, rubrique Guide et aide.</p>
      <div class="tu-act"><button class="btn" data-a="tuto-finir">${versParcours() ? 'Compléter mon parcours' : 'Aller au tableau de bord'} ${ic('fleche')}</button><button class="btn gris" data-a="tuto-guide">Ouvrir le guide</button></div></div>`;
  }
  const visible = e => !!e && e.getClientRects().length > 0;
  /* Où retrouver la page, selon le menu affiché (menu latéral, barre du bas ou bouton Plus). */
  function chemin(e) {
    if (!e.nav) return '';
    const l = $(`.cote [data-nav="${e.nav}"]`), nom = l?.textContent.trim(); if (!nom) return '';
    const g = visible(l) ? l.closest('.ng')?.querySelector('.ng-t').textContent.trim() : visible($(`.bas [data-nav="${e.nav}"]`)) ? '' : 'Plus';
    return `<p class="tu-ou">${ic('menu')}<span class="sr">Dans le menu : </span>${g ? esc(g) + ' › ' : ''}${esc(nom)}</p>`;
  }
  function bulle(e) {
    return `<div class="tu-h"><span class="pic">${ic(e.ic)}</span><div><small>Étape ${i} sur ${N}</small><h2 id="tu-h">${e.t}</h2></div>${croix('Quitter et reprendre plus tard')}</div>
      <p id="tu-x">${e.x}</p>${chemin(e)}
      <div class="tu-pr" role="progressbar" aria-label="Avancement du tutoriel" aria-valuemin="1" aria-valuemax="${N}" aria-valuenow="${i}">${ETAPES.map((_, k) => `<i${k < i ? ' class="ok"' : ''}></i>`).join('')}</div>
      <div class="tu-p"><button class="tu-passer" data-a="tuto-passer">Passer le tutoriel</button><button class="btn gris" data-a="tuto-prec">Précédent</button><button class="btn" data-a="tuto-suiv">${i === N ? 'Terminer' : 'Suivant'}</button></div>`;
  }

  /* n : 0 = bienvenue, 1 à N = étapes, N + 1 = fin */
  function aller(n) {
    i = Math.max(0, Math.min(N + 1, n)); const e = ETAPES[i - 1], b = $('.tu-b', zone);
    if (i > N) noter('fini', N); else noter('encours');
    if (e) { const h = '#/' + e.page; if ((location.hash || '#/') !== h) afficher(h); }
    zone.classList.toggle('carte-c', !e);
    b.innerHTML = e ? bulle(e) : i ? fin() : accueil(); b.scrollTop = 0;
    b.classList.remove('entre'); void b.offsetWidth; b.classList.add('entre');
    minuteries.forEach(clearTimeout); minuteries = [];
    if (e) { viser(); placer(); minuteries = [80, 280, 700].map(t => setTimeout(placer, t)); } // la page finit de s’afficher (animation, polices, images)
    else b.removeAttribute('style');
    b.focus({ preventScroll: true });
  }

  /* ---------- Placement ---------- */
  const M = 12, ECART = 14;
  const reunir = l => { const r = l.filter(visible).map(x => x.getBoundingClientRect()); return r.length ? { g: Math.min(...r.map(x => x.left)), h: Math.min(...r.map(x => x.top)), d: Math.max(...r.map(x => x.right)), b: Math.max(...r.map(x => x.bottom)) } : null; };
  const cible = () => { const l = ETAPES[i - 1].cible.map(s => $(s)); return reunir(l) || reunir([$('#vue .titre')]); };
  function entree() { const e = ETAPES[i - 1]; return (e.menu || [`.cote [data-nav="${e.nav}"]`, `.bas [data-nav="${e.nav}"]`, '.bas [data-a=plus]']).map(s => $(s)).find(visible); }
  /* Zone utile : sans les encoches, le menu latéral ni la barre du bas. */
  function utile() {
    const s = getComputedStyle(zone), px = k => parseFloat(s[k]) || 0, c = $('.cote'), b = $('.bas');
    return { g: visible(c) ? c.getBoundingClientRect().right + M : M + px('paddingLeft'), h: M + px('paddingTop'), d: innerWidth - M - px('paddingRight'), b: visible(b) ? b.getBoundingClientRect().top - M : innerHeight - M - px('paddingBottom') };
  }
  /* Amène la cible à l’écran : en haut sur petit écran, au plus juste ailleurs. */
  function viser() {
    entree()?.closest('.cote')?.querySelector('.nav') && entree().scrollIntoView({ block: 'nearest', behavior: 'instant' });
    scrollTo({ top: 0, behavior: 'instant' }); const r = cible(); if (!r) return;
    const U = utile(), bh = $('.tu-b', zone).offsetHeight;
    if (r.b + bh + 2 * ECART > U.b) scrollTo({ top: Math.max(0, r.h - U.h - 10), behavior: 'instant' });
  }
  const borner = (r, z) => { const x = { g: Math.max(r.g, z.g), h: Math.max(r.h, z.h), d: Math.min(r.d, z.d), b: Math.min(r.b, z.b) }; return x.d - x.g > 20 && x.b - x.h > 20 ? x : null; };
  const poser = (k, r) => {
    const t = $$('.tu-t', zone)[k], a = $$('.tu-anneau', zone)[k], v = r || { g: innerWidth / 2, h: innerHeight / 2, d: innerWidth / 2, b: innerHeight / 2 };
    const s = { x: v.g, y: v.h, width: v.d - v.g, height: v.b - v.h };
    for (const p in s) { t.setAttribute(p, s[p]); t.style[p] = s[p] + 'px'; }
    Object.assign(a.style, { left: s.x + 'px', top: s.y + 'px', width: s.width + 'px', height: s.height + 'px', opacity: r ? 1 : 0 });
  };
  function placer() {
    const e = actif && ETAPES[i - 1]; if (!e) return;
    const b = $('.tu-b', zone), U = utile(), ecran = { g: 4, h: 4, d: innerWidth - 4, b: innerHeight - 4 };
    b.style.maxHeight = U.b - U.h + 'px';
    const bw = b.offsetWidth, bh = b.offsetHeight, brut = cible(), m = entree()?.getBoundingClientRect();
    const r = brut && borner({ g: brut.g - 8, h: brut.h - 8, d: brut.d + 8, b: brut.b + 8 }, { ...ecran, b: U.b + 4 });
    const cx = v => Math.max(U.g, Math.min(U.d - bw, v)), cy = v => Math.max(U.h, Math.min(U.b - bh, v));
    let x, y, trou = r;
    if (!r) { x = cx((U.g + U.d - bw) / 2); y = cy((U.h + U.b - bh) / 2); }
    else if (U.b - r.b >= bh + ECART) { x = cx((r.g + r.d - bw) / 2); y = r.b + ECART; }
    else if (r.h - U.h >= bh + ECART) { x = cx((r.g + r.d - bw) / 2); y = r.h - ECART - bh; }
    else if (U.d - r.d >= bw + ECART) { x = r.d + ECART; y = cy(r.h); }
    else if (r.g - U.g >= bw + ECART) { x = r.g - ECART - bw; y = cy(r.h); }
    else { // pas assez de place autour : la bulle se range sur un bord et l’éclairage s’arrête avant elle
      const bas = innerHeight < 560 && U.d - U.g > bw * 1.6, z = bas
        ? [{ x: U.d - bw, y: cy(U.h), z: { ...ecran, b: U.b + 4, d: U.d - bw - ECART } }]
        : [{ x: cx((r.g + r.d - bw) / 2), y: U.b - bh, z: { ...ecran, b: U.b - bh - ECART } }, { x: cx((r.g + r.d - bw) / 2), y: U.h, z: { ...ecran, h: U.h + bh + ECART, b: U.b + 4 } }];
      const l = z.map(o => ({ ...o, t: borner(r, o.z) })), haut = o => o.t ? o.t.b - o.t.h : 0, c = l.length > 1 && haut(l[1]) > haut(l[0]) + 40 ? l[1] : l[0];
      ({ x, y, t: trou } = c);
    }
    b.style.transform = `translate(${Math.round(x)}px,${Math.round(y)}px)`;
    poser(0, trou); poser(1, m && borner({ g: m.left - 4, h: m.top - 4, d: m.right + 4, b: m.bottom + 4 }, ecran));
    zone.classList.add('pret');
  }

  /* ---------- Clavier, écran, historique ---------- */
  addEventListener('keydown', ev => {
    if (!actif || $('#dlg').open) return;
    if (ev.key === 'Escape') { ev.preventDefault(); A['tuto-quitter'](); }
    else if (ev.key === 'ArrowRight' && i <= N) { ev.preventDefault(); aller(i + 1); }
    else if (ev.key === 'ArrowLeft' && i > 1 && i <= N) { ev.preventDefault(); aller(i - 1); }
    else if (ev.key === 'Tab') { // le clavier reste dans la bulle
      const l = $$('button', zone), k = l.indexOf(document.activeElement), n = ev.shiftKey ? k - 1 : k + 1;
      ev.preventDefault(); l[(n + l.length) % l.length]?.focus();
    }
  });
  const bloquer = ev => { if (actif && !ev.target.closest?.('.tu-b')) ev.preventDefault(); };
  addEventListener('wheel', bloquer, { passive: false }); addEventListener('touchmove', bloquer, { passive: false });
  let att = 0; const recaler = () => { if (!actif) return; clearTimeout(att); att = setTimeout(() => { if (actif && ETAPES[i - 1]) { $('.tu-ou', zone)?.remove(); $('#tu-x', zone).insertAdjacentHTML('afterend', chemin(ETAPES[i - 1])); viser(); placer(); } }, 160); };
  addEventListener('resize', recaler); addEventListener('orientationchange', recaler);
  addEventListener('scroll', () => actif && placer(), { passive: true });
  addEventListener('popstate', () => { if (actif) { fermer(); App.rendre(); } }); // bouton Retour de l’appareil : visite mise en pause

  const A = {
    'tuto-voir'() { const t = etat(); ouvrir(t.etat === 'encours' ? Math.min(N, t.i || 0) : 0); },
    'tuto-suiv'() { aller(i + 1); },
    'tuto-prec'() { aller(i - 1); },
    'tuto-passer'() { noter('passe'); sortir(); toast('Tutoriel passé. Tu peux le revoir dans Paramètres, rubrique Guide et aide.'); },
    'tuto-quitter'() { if (i > N) return A['tuto-finir'](); const p = !revue; sortir(); if (p) toast('Tutoriel en pause. Reprends-le depuis le tableau de bord.'); },
    'tuto-finir'() { sortir(versParcours() ? origine : '#/'); },
    'tuto-guide'() { sortir('#/guide'); },
    'tuto-import'() { noter('passe'); sortir('#/parametres/donnees'); },
    'tuto-oublier'() { noterHors('passe'); App.rendre(); },
  };
  const noterHors = e => { revue = false; noter(e, etat().i || 0); };

  /* Appelé après chaque affichage : ouvre la visite une seule fois, pour un compte qui vient d’être créé. */
  function apresRendu() { if (!actif && !CADRE && !Donnees.compte().demo && etat().etat === 'nouveau') ouvrir(); }
  const enPause = () => !Donnees.compte()?.demo && etat().etat === 'encours';
  const rappel = p => p === 'accueil' && !actif && !CADRE && enPause() ? `<div class="demo annonce tu-rappel"><span>Ton tutoriel de bienvenue est en pause${etat().i ? ` (étape ${Math.min(N, etat().i)} sur ${N})` : ''}.</span><div class="actions"><button data-a="tuto-oublier">Ne plus proposer</button><button data-a="tuto-voir">Reprendre</button></div></div>` : '';
  const carte = () => `<section class="carte form" style="align-content:start"><h2>Tutoriel de bienvenue</h2><p>Une visite guidée de CampusDroit en ${N} étapes, directement dans l’application.</p><div class="actions"><button class="btn gris" data-a="tuto-voir">${enPause() ? 'Reprendre le tutoriel de bienvenue' : 'Revoir le tutoriel de bienvenue'}</button></div></section>`;
  return { A, apresRendu, rappel, carte };
})();
