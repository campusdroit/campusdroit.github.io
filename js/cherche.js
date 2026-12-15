/* Recherche d’un mot ou d’une expression dans les fiches : une seule logique pour la liste des fiches, la recherche générale
   et la recherche à l’intérieur d’une fiche ouverte.
   - Sans accent ni majuscule : « cedant » trouve « cédant » ; un mot tapé avec accent ne trouve que la forme accentuée.
   - Rien n’est écrit dans la fiche : les résultats sont surlignés par le navigateur (CSS Custom Highlight), à part des
     surlignages et notes de l’étudiant, qui ne sont ni modifiés ni effacés. Sans cette fonction (anciens navigateurs),
     l’occurrence en cours est sélectionnée. */
const Cherche = (() => {
  const plier = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’‘]/g, "'").toLowerCase();
  /* Comparaison : sans accent si le terme n’en contient pas ; sinon accents respectés. */
  const cle = t => { const a = /[\u00c0-\u017f]/.test(t); return { a, t: a ? t.toLowerCase().replace(/[’‘]/g, "'") : plier(t) }; };
  const forme = (s, a) => a ? s.toLowerCase().replace(/[’‘]/g, "'") : plier(s);

  /* ---------- Texte intégral d’une fiche (toutes versions : classique, schéma, tableau) ---------- */
  const deco = document.createElement('textarea');
  const brut = h => { deco.innerHTML = String(h).replace(/<[^>]+>/g, ' '); return deco.value.replace(/\s+/g, ' '); };
  const IGNORE = new Set(['id', 'matiere', 'fiche', 'source', 'duree', 'niv', 'perso', 'gen', 'slug', 'url', 'u', 'lien']);
  const cache = new Map();
  const lireTout = o => { const l = [], lire = (x, c) => { if (typeof x === 'string') { if (!IGNORE.has(c)) l.push(x); } else if (Array.isArray(x)) x.forEach(y => lire(y, c)); else if (x && typeof x === 'object') for (const y in x) lire(x[y], y); }; lire(o); return brut(l.join(' • ')); };
  /* Texte de la fiche (version classique) ; alt : texte des versions Schéma et Tableau. */
  function texte(f, alt) {
    const k = f.id + ':' + (f.maj || '') + ':' + f.plan?.length + ':' + !!alt, c = cache.get(k); if (c !== undefined) return c;
    const t = alt ? (CD.formats?.[f.id] ? lireTout(CD.formats[f.id]) : '') : lireTout(f); cache.set(k, t); return t;
  }
  /* Fiches contenant le terme, avec le nombre d’occurrences et un extrait autour de la première. */
  function fiches(terme, liste = CD.fiches) {
    const T = terme.trim(); if (T.length < 2) return [];
    const { a, t } = cle(T);
    const compter = x => { let n = 0, i = x.indexOf(t); while (i >= 0 && n < 999) { n++; i = x.indexOf(t, i + t.length); } return n; };
    return liste.map(f => {
      /* Le terme est cherché dans la fiche ; s’il n’y est pas, dans ses versions Schéma et Tableau. */
      let brutF = texte(f), x = forme(brutF, a), n = compter(x), alt = false;
      if (!n) { brutF = texte(f, 1); x = forme(brutF, a); n = compter(x); alt = true; }
      if (!n) return null; const p = x.indexOf(t);
      const d = Math.max(0, p - 60), e = Math.min(brutF.length, p + t.length + 80);
      return { f, n, alt, titre: forme(f.titre, a).includes(t), extrait: [(d ? '…' : '') + brutF.slice(d, p), brutF.substr(p, t.length), brutF.slice(p + t.length, e) + (e < brutF.length ? '…' : '')] };
    }).filter(Boolean).sort((x, y) => y.titre - x.titre || y.n - x.n);
  }
  const extraitHtml = r => `${esc(r.extrait[0])}<mark class="ch-ext">${esc(r.extrait[1])}</mark>${esc(r.extrait[2])}`;

  /* ---------- Recherche dans la fiche ouverte ---------- */
  const HL = typeof Highlight === 'function' && CSS.highlights;
  let R = [], i = -1, terme = '';
  const zone = () => $('.prose[data-annot^="fiche:"]');
  const visible = n => { const e = n.parentElement; return e && !e.closest('[hidden], .fiche-outils, .ch-barre, script, style') && (e.checkVisibility ? e.checkVisibility() : e.offsetParent !== null); };
  /* Occurrences dans les nœuds de texte visibles de la fiche (version affichée seulement). */
  function trouver(z, T) {
    const { a, t } = cle(T), r = [], w = document.createTreeWalker(z, NodeFilter.SHOW_TEXT);
    for (let n = w.nextNode(); n; n = w.nextNode()) {
      if (!visible(n)) continue;
      const v = n.data, x = forme(v, a);
      /* plier() garde la longueur des lettres latines courantes : les positions restent celles du texte affiché. */
      if (x.length !== v.length) continue;
      for (let k = x.indexOf(t); k >= 0; k = x.indexOf(t, k + t.length)) { const g = document.createRange(); g.setStart(n, k); g.setEnd(n, k + t.length); r.push(g); }
    }
    return r;
  }
  function peindre() {
    if (HL) { CSS.highlights.set('ch-tout', new Highlight(...R)); if (R[i]) CSS.highlights.set('ch-actif', new Highlight(R[i])); else CSS.highlights.delete('ch-actif'); }
    else if (R[i]) { const s = getSelection(); s.removeAllRanges(); s.addRange(R[i]); }
  }
  function effacer() { R = []; i = -1; if (HL) { CSS.highlights.delete('ch-tout'); CSS.highlights.delete('ch-actif'); } }
  function montrer() {
    const g = R[i]; if (!g) return; const r = g.getBoundingClientRect(), haut = 110;
    if (r.top < haut || r.bottom > innerHeight - 120) scrollBy({ top: r.top - Math.max(haut, innerHeight * .3), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }
  function etat() {
    const b = $('.ch-barre'); if (!b) return; const c = b.querySelector('.ch-n'), alt = b.querySelector('.ch-alt');
    c.textContent = !terme.trim() ? '' : R.length ? `${i + 1} sur ${R.length}` : 'Aucun résultat';
    b.querySelectorAll('[data-a=ch-prec],[data-a=ch-suiv]').forEach(x => { x.disabled = R.length < 2; });
    /* Rien dans la version affichée : proposer la version (schéma, tableau, classique) qui contient le terme. */
    alt.innerHTML = '';
    if (terme.trim().length > 1 && !R.length) {
      const z = zone(), V = [...z.querySelectorAll('.f-classique[hidden], .f-alt[hidden]')].filter(v => trouverCache(v));
      if (V.length) alt.innerHTML = V.map(v => { const k = v.classList.contains('f-classique') ? 'classique' : v.dataset.vue; return `<button class="chip" data-a="format" data-v="${k}">Voir dans la version ${k === 'classique' ? 'classique' : k}</button>`; }).join('');
    }
  }
  const trouverCache = v => { const { a, t } = cle(terme); return forme(v.textContent, a).includes(t); };
  function lancer(T, garder) {
    terme = T; const z = zone(); effacer(); if (!z || T.trim().length < 2) { etat(); return; }
    R = trouver(z, T.trim()); i = R.length ? Math.min(garder ? Math.max(i, 0) : 0, R.length - 1) : -1;
    peindre(); etat(); montrer();
  }
  function aller(d) { if (!R.length) return; i = (i + d + R.length) % R.length; peindre(); etat(); montrer(); }
  function barre(T = '') {
    return `<div class="ch-barre noprint" role="search"><label class="ch-q">${ic('recherche')}<span class="sr">Rechercher dans la fiche</span><input type="search" data-ch value="${esc(T)}" placeholder="Rechercher dans la fiche" autocomplete="off" enterkeyhint="search"></label>
      <span class="ch-n" aria-live="polite"></span><button class="puce" data-a="ch-prec" aria-label="Occurrence précédente" data-bulle="Précédente">${ic('haut')}</button><button class="puce" data-a="ch-suiv" aria-label="Occurrence suivante" data-bulle="Suivante">${ic('bas')}</button><button class="puce" data-a="ch-fermer" aria-label="Fermer la recherche" data-bulle="Effacer et fermer">${ic('fermer')}</button><div class="ch-alt"></div></div>`;
  }
  function ouvrir(T = '', focus = true) {
    const z = zone(); if (!z) return; let b = $('.ch-barre');
    if (!b) { z.querySelector('.fiche-outils').insertAdjacentHTML('afterend', barre(T)); b = $('.ch-barre'); }
    $('[data-a=ch-ouvrir]')?.setAttribute('aria-expanded', 'true');
    const inp = b.querySelector('input'); if (T) inp.value = T;
    if (focus) inp.focus({ preventScroll: true });
    if (inp.value) lancer(inp.value);
  }
  function fermer() { effacer(); terme = ''; $('.ch-barre')?.remove(); $('[data-a=ch-ouvrir]')?.setAttribute('aria-expanded', 'false'); }

  /* Saisie : recherche après une courte pause ; Entrée = suivante, Maj + Entrée = précédente, Échap = fermer. */
  let tmp;
  document.addEventListener('input', e => { if (!e.target.matches('[data-ch]')) return; clearTimeout(tmp); tmp = setTimeout(() => lancer(e.target.value), 180); });
  document.addEventListener('keydown', e => {
    if (!e.target.matches?.('[data-ch]')) return;
    if (e.key === 'Enter') { e.preventDefault(); if (e.target.value !== terme) lancer(e.target.value); else aller(e.shiftKey ? -1 : 1); }
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); fermer(); $('[data-a=ch-ouvrir]')?.focus(); }
  });
  /* Ctrl/Cmd + F dans une fiche ouverte : la recherche de la fiche plutôt que celle du navigateur. */
  document.addEventListener('keydown', e => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'f' && zone() && !$('#dlg').open) { e.preventDefault(); ouvrir($('.ch-barre input')?.value || ''); } });

  /* Après l’affichage d’une fiche : ouverture automatique si l’adresse contient ?q= (venue d’un résultat de recherche). */
  function apresRendu(p, q) { effacer(); terme = ''; if (p === 'fiche' && q?.get('q')) setTimeout(() => ouvrir(q.get('q'), false), 60); }
  /* Changement de version (classique, schéma, tableau) : la recherche repart sur la version affichée. */
  const relancer = () => { const v = $('.ch-barre input')?.value; if (v) lancer(v); };

  return { fiches, extraitHtml, texte, plier, ouvrir, fermer, aller, apresRendu, relancer };
})();
