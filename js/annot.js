/* Surlignages, annotations et reprise de lecture : annotations personnelles rangées dans le compte (annot, lecture),
   donc dans la sauvegarde. Les fiches elles-mêmes ne sont jamais modifiées.
   Un passage est retrouvé par son texte et quelques caractères avant et après : si la fiche change, il reste dans le carnet. */
const Annot = (() => {
  const COUL = { jaune: 'Jaune', vert: 'Vert', bleu: 'Bleu', rose: 'Rose' };
  const NOTES = ['À retenir absolument', 'Je ne comprends pas cette notion', 'Question à poser en TD', 'Important pour le partiel'];
  const EXCLU = '.noprint,.actions,.tags,button,textarea,input,select,nav,#flash,#qcm,summary,.an-bulle,[data-sans-annot]';
  const D = () => Donnees.data(), zone = () => document.querySelector('[data-annot]');
  const liste = k => D().annot?.[k] || [];
  const nid = () => 'a' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
  /* Textes de la zone, dans l’ordre, avec leur position dans le texte complet. */
  function textes(z) {
    const l = [], w = document.createTreeWalker(z, NodeFilter.SHOW_TEXT, { acceptNode: n => n.parentElement.closest(EXCLU) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
    let p = 0; while (w.nextNode()) { const n = w.currentNode; l.push({ n, d: p }); p += n.data.length; }
    return { l, tout: l.map(x => x.n.data).join('') };
  }
  /* Trouve le passage : l’occurrence dont le contexte ressemble le plus à celui enregistré. */
  function trouver(tout, a) {
    let best = -1, score = -1;
    for (let i = tout.indexOf(a.q); i >= 0; i = tout.indexOf(a.q, i + 1)) {
      const av = tout.slice(Math.max(0, i - a.av.length), i), ap = tout.slice(i + a.q.length, i + a.q.length + a.ap.length);
      let s = 0; for (let k = 1; k <= av.length && av.at(-k) === a.av.at(-k); k++) s++; for (let k = 0; k < ap.length && ap[k] === a.ap[k]; k++) s++;
      if (s > score) { score = s; best = i; }
    }
    return best;
  }
  function envelopper(T, deb, fin, a) {
    let dernier = null;
    T.l.filter(x => x.d < fin && x.d + x.n.data.length > deb).forEach(x => {
      let n = x.n; const s = Math.max(0, deb - x.d), e = Math.min(n.data.length, fin - x.d); if (e <= s || !n.data.slice(s, e).trim() && e - s < 2) return;
      if (s) n = n.splitText(s); if (e - s < n.data.length) n.splitText(e - s);
      const m = document.createElement('mark'); m.className = `an an-${a.c}${a.note ? ' an-note' : ''}`; m.dataset.an = a.id; if (a.note) m.title = a.note;
      n.replaceWith(m); m.append(n); dernier = m;
    }); dernier?.classList.add('an-fin');
  }
  /* Pose les surlignages d’une liste sur une zone (page affichée ou HTML du PDF). Renvoie les annotations introuvables. */
  function poser(z, l) {
    const perdus = [];
    l.forEach(a => { const T = textes(z), i = trouver(T.tout, a); if (i < 0) perdus.push(a); else envelopper(T, i, i + a.q.length, a); });
    return perdus;
  }
  function appliquer() {
    const z = zone(); if (!z || !Donnees.compte()) return;
    const k = z.dataset.annot, l = liste(k), perdus = poser(z, l);
    if (perdus.length) z.insertAdjacentHTML('afterbegin', `<p class="note noprint">${pluriel(perdus.length, 'passage surligné')} ne correspond${perdus.length > 1 ? 'ent' : ''} plus au texte de la fiche (elle a été mise à jour). ${perdus.length > 1 ? 'Ils restent' : 'Il reste'} dans ton <a href="#/carnet">carnet de révision</a>.</p>`);
    const an = new URLSearchParams(location.hash.split('?')[1] || '').get('an'), m = an && z.querySelector(`mark[data-an="${an}"]`);
    if (m) setTimeout(() => { m.scrollIntoView({ block: 'center' }); m.classList.add('an-vu'); setTimeout(() => m.classList.remove('an-vu'), 2200); }, 60);
    else lecture(z);
  }
  /* Section (titre h2/h3) qui précède un élément */
  const section = el => { let t = ''; for (const h of zone()?.querySelectorAll('h2,h3') || []) { if (h.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING) t = h.textContent.trim(); else break; } return t.slice(0, 120); };
  const titreZone = z => (z.querySelector('h1')?.textContent || '').trim().slice(0, 160);

  /* ---------- Bulle d’actions ---------- */
  let bulle = null, cible = null; // cible : { sel: Range } ou { a: annotation }
  function fermer() { bulle?.remove(); bulle = null; cible = null; }
  function ouvrir(rect, html) {
    fermer(); bulle = document.createElement('div'); bulle.className = 'an-bulle'; bulle.setAttribute('role', 'toolbar'); bulle.innerHTML = html; document.body.append(bulle);
    const b = bulle.getBoundingClientRect(), x = Math.min(innerWidth - b.width - 8, Math.max(8, rect.left + rect.width / 2 - b.width / 2));
    let y = rect.bottom + 10; if (y + b.height > innerHeight - 8) y = Math.max(8, rect.top - b.height - 10);
    bulle.style.left = x + scrollX + 'px'; bulle.style.top = y + scrollY + 'px';
  }
  const pastilles = c => Object.entries(COUL).map(([k, n]) => `<button type="button" class="an-p an-${k}" data-an-c="${k}" aria-label="Surligner en ${n.toLowerCase()}" aria-pressed="${k === c}"></button>`).join('');
  function surSelection() {
    const z = zone(), s = getSelection(); if (!z || !Donnees.compte() || !s.rangeCount || s.isCollapsed) return;
    const r = s.getRangeAt(0); if (!z.contains(r.commonAncestorContainer) || s.toString().trim().length < 2) return;
    cible = null; ouvrir(r.getBoundingClientRect(), `${pastilles()}<button type="button" class="an-t" data-an-act="note">Note</button>`); cible = { sel: r.cloneRange() };
  }
  function surMarque(m) {
    const a = liste(zone().dataset.annot).find(x => x.id === m.dataset.an); if (!a) return;
    ouvrir(m.getBoundingClientRect(), `${pastilles(a.c)}<button type="button" class="an-t" data-an-act="note">${a.note ? 'Modifier la note' : 'Note'}</button><button type="button" class="an-t" data-an-act="retirer">Retirer</button>`); cible = { a };
  }
  /* Enregistre la sélection comme annotation (couleur c). */
  function creer(c, note) {
    const z = zone(), r = cible?.sel; if (!z || !r) return; const T = textes(z);
    const dans = T.l.filter(x => r.intersectsNode(x.n)); if (!dans.length) return;
    const p0 = dans[0], p1 = dans.at(-1);
    let deb = p0.d + (p0.n === r.startContainer ? r.startOffset : 0), fin = p1.d + (p1.n === r.endContainer ? r.endOffset : p1.n.data.length);
    while (deb < fin && /\s/.test(T.tout[deb])) deb++; while (fin > deb && /\s/.test(T.tout[fin - 1])) fin--;
    if (fin - deb < 2) return; if (fin - deb > 3000) return toast('Passage trop long : surligne-le en plusieurs fois.');
    const k = z.dataset.annot, a = { id: nid(), c, q: T.tout.slice(deb, fin), av: T.tout.slice(Math.max(0, deb - 40), deb), ap: T.tout.slice(fin, fin + 40), note: note || '', sec: section(dans[0].n.parentElement), titre: titreZone(z), mat: z.dataset.mat || '', t: Date.now() };
    Donnees.maj(d => { ((d.annot ||= {})[k] ||= []).push(a); });
    getSelection().removeAllRanges(); envelopper(T, deb, fin, a); fermer(); return a;
  }
  function modifier(id, f) { const k = zone()?.dataset.annot; Donnees.maj(d => { const a = d.annot?.[k]?.find(x => x.id === id); if (a) { f(a); a.m = Date.now(); } }); }
  function retirer(k, id) { Donnees.maj(d => { if (d.annot?.[k]) { d.annot[k] = d.annot[k].filter(x => x.id !== id); if (!d.annot[k].length) delete d.annot[k]; } }); }
  const deballer = id => document.querySelectorAll(`mark[data-an="${id}"]`).forEach(m => m.replaceWith(...m.childNodes));
  function noteDialogue(a, apres) {
    dialogue(`<form class="form" data-f="an-note" data-id="${a.id}" data-k="${esc(a.k || zone()?.dataset.annot || '')}"><h2 style="margin:0">Note personnelle</h2><blockquote class="an-cit">${esc(a.q.length > 280 ? a.q.slice(0, 280) + '…' : a.q)}</blockquote>
      <div class="an-chips">${NOTES.map(n => `<button type="button" class="tag" data-an-chip>${n}</button>`).join('')}</div>
      <label class="champ">Ta note<textarea name="note" rows="4" maxlength="2000">${esc(a.note || '')}</textarea></label><div class="actions"><button class="btn">Enregistrer</button><button type="button" class="btn gris" data-a="fermer">Annuler</button></div></form>`);
    Annot.apres = apres;
  }
  document.addEventListener('pointerdown', e => { if (e.target.closest?.('.an-bulle')) e.preventDefault(); else if (bulle && !e.target.closest?.('mark.an')) fermer(); }, true);
  document.addEventListener('click', e => {
    const chip = e.target.closest('[data-an-chip]'); if (chip) { const t = chip.closest('form').note; t.value = t.value ? t.value + '\n' + chip.textContent : chip.textContent; t.focus(); return; }
    const b = e.target.closest('.an-bulle button');
    if (b) {
      const c = b.dataset.anC, act = b.dataset.anAct, cb = cible;
      if (cb?.sel) { if (c) creer(c); else if (act === 'note') { const a = creer('jaune'); if (a) noteDialogue(a); } return; }
      if (cb?.a) {
        const a = cb.a; fermer();
        if (c) { modifier(a.id, x => { x.c = c; }); document.querySelectorAll(`mark[data-an="${a.id}"]`).forEach(m => { m.className = m.className.replace(/an-(jaune|vert|bleu|rose)/, 'an-' + c); }); }
        if (act === 'retirer') { retirer(zone().dataset.annot, a.id); deballer(a.id); toast('Surlignage retiré'); }
        if (act === 'note') noteDialogue(a);
      }
      return;
    }
    const m = e.target.closest('[data-annot] mark.an'); if (m && !e.target.closest('a') && getSelection().isCollapsed) surMarque(m);
  });
  let attente; const plus = () => { clearTimeout(attente); attente = setTimeout(surSelection, 220); };
  document.addEventListener('pointerup', e => { if (!e.target.closest?.('.an-bulle')) plus(); });
  document.addEventListener('keyup', e => { if (e.shiftKey || e.key === 'Shift') plus(); });
  document.addEventListener('selectionchange', () => { if (!('ontouchstart' in window)) return; plus(); }); // tactile : la sélection se règle avec les poignées

  /* ---------- Reprise de lecture ---------- */
  let pos = null;
  function noter() {
    const z = zone(); if (!z || !Donnees.compte()) return;
    const h = document.documentElement.scrollHeight - innerHeight; if (h < 300) return;
    let sec = '', id = ''; for (const t of z.querySelectorAll('h2[id],h2,h3')) { if (t.getBoundingClientRect().top < innerHeight * .3) { sec = t.textContent.trim(); id = t.id || ''; } else break; }
    pos = { k: z.dataset.annot, r: Math.round(scrollY / h * 1000) / 1000, sec: sec.slice(0, 120), ancre: id, titre: titreZone(z), mat: z.dataset.mat || '', t: Date.now() };
  }
  function enregistrer() {
    if (!pos || !Donnees.compte()) return; const p = pos; pos = null;
    Donnees.maj(d => { const L = d.lecture ||= {}; if (p.r < .04) delete L[p.k]; else L[p.k] = p; d.derniere = p.k; const ks = Object.keys(L); if (ks.length > 300) ks.sort((a, b) => L[a].t - L[b].t).slice(0, ks.length - 300).forEach(x => delete L[x]); });
  }
  addEventListener('scroll', () => { if (zone()) { clearTimeout(noter.t); noter.t = setTimeout(noter, 400); } }, { passive: true });
  addEventListener('hashchange', () => { fermer(); enregistrer(); }); // avant le rendu de la page suivante (ce fichier est chargé avant app.js)
  document.addEventListener('visibilitychange', () => { if (document.hidden) enregistrer(); }); addEventListener('pagehide', enregistrer);
  function lecture(z) {
    const p = D().lecture?.[z.dataset.annot], q = new URLSearchParams(location.hash.split('?')[1] || ''); if (!p || p.r < .04) return;
    const aller = () => { const h = document.documentElement.scrollHeight - innerHeight, a = p.ancre && document.getElementById(p.ancre); if (a && Math.abs(a.getBoundingClientRect().top + scrollY - p.r * h) < innerHeight) scrollTo(0, Math.max(0, p.r * h)); else scrollTo(0, p.r * h); };
    if (q.has('reprendre')) return setTimeout(aller, 60);
    if (scrollY > 120) return; // retour arrière : la position de la page est déjà rétablie
    const b = document.createElement('div'); b.className = 'an-reprise noprint';
    b.innerHTML = `<span>Tu t’étais arrêté${p.sec ? ` à « ${esc(p.sec)} »` : ` à ${Math.round(p.r * 100)} % de la fiche`}.</span><button type="button" class="btn petit">Reprendre</button><button type="button" class="btn gris petit">Rester au début</button>`;
    const [ok, non] = b.querySelectorAll('button'); ok.onclick = () => { b.remove(); aller(); }; non.onclick = () => b.remove();
    z.prepend(b);
  }
  /* Dernière lecture, pour le tableau de bord */
  const derniere = () => { const d = D(), k = d.derniere, p = k && existe(k) && d.lecture?.[k]; return p && { ...p, lien: lien(k) + '?reprendre=1' }; };
  /* Une lecture en cours ne compte que si sa fiche existe encore (une fiche tirée d’un cours importé peut avoir été supprimée). */
  const existe = k => { const [t, id] = String(k).split(':'); return t !== 'fiche' || CD.fiches.some(f => f.id === id); };
  const enCours = () => Object.values(D().lecture || {}).filter(p => p.r > .02 && p.r < .98 && existe(p.k));
  const oublier = (d, id) => { if (d.lecture) delete d.lecture['fiche:' + id]; if (d.derniere === 'fiche:' + id) d.derniere = ''; };
  const lien = k => { const [t, id] = k.split(':'); return t === 'fiche' ? '#/fiche/' + id : t === 'arret' ? '#/arret/' + id : '#/'; };

  const F = {
    'an-note'(v, f) {
      const k = f.dataset.k, id = f.dataset.id, note = v.note.trim().slice(0, 2000);
      Donnees.maj(d => { const a = d.annot?.[k]?.find(x => x.id === id); if (a) { a.note = note; a.m = Date.now(); } });
      document.querySelectorAll(`mark[data-an="${id}"]`).forEach(m => { m.classList.toggle('an-note', !!note); m.title = note; });
      $('#dlg').close(); toast(note ? 'Note enregistrée' : 'Note retirée'); Annot.apres?.(); Annot.apres = null;
    },
  };
  return { COUL, appliquer, poser, retirer, noteDialogue, derniere, lien, liste, existe, enCours, oublier, F };
})();
