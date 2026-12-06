/* Espace de travail : plusieurs contenus de CampusDroit ouverts côte à côte.
   Chaque fenêtre est une page du site (même compte, mêmes données) affichée dans un cadre.
   La disposition et les documents ouverts sont mémorisés par compte, sur l’appareil. */
const Espace = (() => {
  const CADRE = new URLSearchParams(location.search).has('cadre');
  if (CADRE) { // page affichée à l’intérieur d’une fenêtre de l’espace
    document.documentElement.classList.add('cadre');
    Vues.espace = () => { setTimeout(() => location.replace('#/'), 0); return ''; };
    return { cadre: true };
  }
  Vues.espace = () => '<div class="es-fond"></div>';

  const MAX_VIVANTS = 6; // au-delà, les fenêtres cachées les plus anciennes sont rechargées à la demande
  const vivants = new Map(), usage = {};
  let E = null, el = null, sel = null, retour = '#/', colCible = null, glisse = null, selT = 0;
  const cle = () => 'campusdroit:espace:' + Donnees.session();
  const nid = () => 'w' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
  const maxCols = () => innerWidth < 700 ? 1 : innerWidth < 1100 ? 2 : 3;
  const court = (t, n = 34) => t.length > n ? t.slice(0, n - 1) + '…' : t;
  const sansAccent = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’]/g, "'").toLowerCase();
  const fen = id => E.fen.find(f => f.id === id);
  const TYPES = [[/^#\/document\//, 'Mon cours', 'cours'], [/^#\/redaction\//, 'Ma fiche', 'redac'], [/^#\/fiche\/perso-/, 'Mon cours', 'cours'], [/^#\/fiche\//, 'Fiche', 'fiche'], [/^#\/exercice\//, 'Exercice', 'ex'], [/^#\/methode/, 'Méthode', 'meth'], [/^#\/jurisprudence/, 'Décisions', 'juris'], [/^#\/matiere\//, 'Matière', 'mat'], [/^#\/mes-cours/, 'Mes fiches', 'redac']];
  const type = h => TYPES.find(t => t[0].test(h)) || [null, 'Page', 'page'];

  /* ---------- État mémorisé ---------- */
  function charger() {
    if (E && E._s === Donnees.session()) return;
    if (E) toutDetruire();
    let s = null; try { s = JSON.parse(localStorage.getItem(cle())); } catch { }
    E = Object.assign({ fen: [], cols: [null, null], ac: 0, actif: null, tailles: {}, agrandi: null, recents: [] }, s || {}); E._s = Donnees.session();
    E.fen = E.fen.filter(f => f && f.id && /^#\//.test(f.h || ''));
    if (!E.cols.length || E.cols.length > 3) E.cols = [null, null];
    E.cols = E.cols.map(c => fen(c) ? c : null); if (!fen(E.actif)) E.actif = E.cols.find(Boolean) || E.fen[0]?.id || null;
    if (!fen(E.agrandi)) E.agrandi = null; if (E.ac >= E.cols.length) E.ac = 0;
  }
  function sauver() { if (!E) return; const { _s, ...s } = E; try { localStorage.setItem(cle(), JSON.stringify(s)); } catch { } }
  function recent(h, t) { if (h === '#/' || /^#\/espace/.test(h)) return; E.recents = [{ h, t }, ...E.recents.filter(r => r.h !== h)].slice(0, 12); }
  function titreDe(h) { const x = index().find(y => y[2] === h); return x ? x[0] : 'Chargement…'; }
  const index = () => App.index ? App.index() : [];

  /* ---------- Fenêtres ---------- */
  function visibles() {
    if (maxCols() === 1) return [fen(E.actif) ? E.actif : E.fen[0]?.id || null];
    if (E.agrandi) return [E.agrandi];
    return E.cols.slice(0, maxCols());
  }
  function ouvrir(h, col) {
    charger(); h = h && h.startsWith('#/') ? h : '#/';
    const deja = E.fen.find(f => f.h === h); if (deja) return montrer(deja.id, col);
    const w = { id: nid(), h, t: titreDe(h) }; E.fen.push(w); recent(h, w.t);
    placer(w.id, col); E.actif = w.id; E.agrandi = null; sauver(); rendre();
  }
  function placer(id, col) {
    const j = E.cols.indexOf(id); if (j >= 0) E.cols[j] = null;
    const n = Math.min(E.cols.length, maxCols());
    let c = col != null && col < E.cols.length ? col : E.cols[E.ac] == null && E.ac < n ? E.ac : E.cols.slice(0, n).indexOf(null);
    if (c < 0) { if (E.cols.length < maxCols()) { E.cols.push(null); c = E.cols.length - 1; } else c = E.ac < n ? E.ac : 0; }
    E.cols[c] = id; E.ac = c;
  }
  function montrer(id, col) {
    if (!fen(id)) return; E.actif = id;
    if (E.agrandi) E.agrandi = id;
    else if (col != null || !visibles().includes(id)) placer(id, col);
    else E.ac = E.cols.indexOf(id);
    usage[id] = Date.now(); sauver(); rendre();
  }
  function reduire(id) { const j = E.cols.indexOf(id); if (j >= 0) E.cols[j] = null; if (E.agrandi === id) E.agrandi = null; sauver(); rendre(); }
  function agrandir(id) { E.agrandi = E.agrandi === id ? null : id; E.actif = id; sauver(); rendre(); }
  function fermer(id) {
    detruire(id); E.fen = E.fen.filter(f => f.id !== id); E.cols = E.cols.map(c => c === id ? null : c);
    if (E.agrandi === id) E.agrandi = null; if (E.actif === id) E.actif = E.cols.find(Boolean) || E.fen[E.fen.length - 1]?.id || null;
    if (sel?.id === id) cacherBulle(); sauver(); rendre();
  }
  function disposition(n) {
    E.agrandi = null; n = Math.max(1, Math.min(3, n));
    while (E.cols.length > n) E.cols.pop();
    while (E.cols.length < n) { const libre = E.fen.filter(f => !E.cols.includes(f.id)).sort((a, b) => (usage[b.id] || 0) - (usage[a.id] || 0))[0]; E.cols.push(libre ? libre.id : null); }
    if (E.ac >= n) E.ac = 0; sauver(); rendre();
  }
  function retirerCol(c) { if (E.cols.length < 2) return; E.cols.splice(c, 1); if (E.ac >= E.cols.length) E.ac = 0; sauver(); rendre(); }
  function activer(id) {
    usage[id] = Date.now(); if (E.actif === id) return; E.actif = id; const j = E.cols.indexOf(id); if (j >= 0) E.ac = j;
    $$('.es-onglet', el).forEach(o => o.classList.toggle('actif', o.dataset.id === id)); $$('.es-tete', el).forEach(o => o.classList.toggle('actif', o.dataset.id === id));
    vivants.forEach((f, k) => f.classList.toggle('actif', k === id)); sauver();
  }

  /* ---------- Cadres (une page du site par fenêtre) ---------- */
  function cadre(id) {
    usage[id] = Date.now(); let f = vivants.get(id); if (f) return f;
    const w = fen(id); f = document.createElement('iframe'); f.className = 'es-cadre'; f.dataset.id = id; f.title = w.t; f.style.display = 'none';
    f.src = './?cadre=1' + w.h; f.addEventListener('load', () => brancher(id, f));
    $('.es-cadres', el).append(f); vivants.set(id, f); limiter(); return f;
  }
  function limiter() {
    if (vivants.size <= MAX_VIVANTS) return; const v = visibles();
    [...vivants.keys()].filter(k => !v.includes(k)).sort((a, b) => (usage[a] || 0) - (usage[b] || 0)).slice(0, vivants.size - MAX_VIVANTS).forEach(detruire);
  }
  function detruire(id) { const f = vivants.get(id); if (!f) return; try { f.contentWindow.Redaction?.enregistrer(); } catch { } f.remove(); vivants.delete(id); }
  function toutDetruire() { [...vivants.keys()].forEach(detruire); cacherBulle(); }
  function titrePage(d) {
    const t = d.querySelector('[data-redac=titre]')?.value || d.querySelector('#vue h1')?.textContent || d.querySelector('#vue h2')?.textContent || 'Page';
    return t.replace(/\s+/g, ' ').trim().slice(0, 90) || 'Sans titre';
  }
  function brancher(id, f) {
    let w, d; try { w = f.contentWindow; d = f.contentDocument; } catch { return; } if (!w || !d) return;
    let t = 0;
    const maj = () => { const x = fen(id); if (!x || !vivants.has(id)) return; x.h = w.location.hash || '#/'; x.t = titrePage(d); f.title = x.t; recent(x.h, x.t); sauver(); majTitres(); };
    setTimeout(maj, 40);
    w.addEventListener('hashchange', () => { cacherBulle(); setTimeout(maj, 40); });
    d.addEventListener('input', e => { if (e.target.matches?.('[data-redac=titre]')) { clearTimeout(t); t = setTimeout(maj, 300); } });
    w.addEventListener('pointerdown', () => activer(id), true);
    w.addEventListener('focus', () => activer(id));
    w.addEventListener('scroll', () => { if (sel?.id === id) cacherBulle(); }, { passive: true });
    d.addEventListener('selectionchange', () => { clearTimeout(selT); selT = setTimeout(() => evaluer(id, w), 220); });
  }
  function pret(id) {
    return new Promise(res => {
      const f = cadre(id), ok = () => { try { return f.contentWindow.Redaction && f.contentDocument.querySelector('#redac-doc'); } catch { return false; } };
      if (ok()) return res(f);
      let n = 0; const attendre = () => ok() ? res(f) : ++n > 60 ? res(null) : setTimeout(attendre, 100);
      f.addEventListener('load', () => setTimeout(attendre, 30), { once: true });
    });
  }

  /* ---------- Copier un passage vers une fiche ---------- */
  function evaluer(id, w) {
    let s; try { s = w.getSelection(); } catch { return; }
    const t = s && s.rangeCount && !s.isCollapsed ? s.toString().trim() : '';
    const a = w.document.activeElement; if (!t || t.length < 2 || /^(INPUT|TEXTAREA|SELECT)$/.test(a?.tagName)) { if (sel?.id === id) cacherBulle(); return; }
    const r = s.getRangeAt(0), box = w.document.createElement('div'); box.append(r.cloneContents());
    box.querySelectorAll('button,input,select,textarea,svg,script,style,.rbarre,.redac-tete').forEach(x => x.remove());
    sel = { id, html: box.innerHTML };
    const cibles = E.fen.filter(f => f.id !== id && /^#\/redaction\//.test(f.h)), b = $('.es-bulle', el);
    b.innerHTML = (cibles.length === 1 ? `<button data-es="inserer" data-id="${cibles[0].id}">Insérer dans « ${esc(court(cibles[0].t, 28))} »</button>`
      : cibles.length ? `<span>Insérer dans</span>${cibles.map(c => `<button data-es="inserer" data-id="${c.id}">${esc(court(c.t, 22))}</button>`).join('')}` : '')
      + `<button data-es="nouvelle-avec" class="${cibles.length ? 'sec' : ''}">${cibles.length ? 'Nouvelle fiche' : 'Créer une fiche avec ce passage'}</button>`;
    b.hidden = false;
    const rr = r.getBoundingClientRect(), fr = vivants.get(id).getBoundingClientRect(), bw = b.offsetWidth, bh = b.offsetHeight;
    let top = fr.top + rr.bottom + 10; if (top + bh > Math.min(innerHeight, fr.bottom) - 8) top = fr.top + rr.top - bh - 10;
    top = Math.max(fr.top + 4, Math.min(top, innerHeight - bh - 8));
    const left = Math.max(fr.left + 6, Math.min(fr.left + rr.left + rr.width / 2 - bw / 2, Math.min(fr.right, innerWidth) - bw - 6));
    b.style.top = top + 'px'; b.style.left = Math.max(6, left) + 'px';
  }
  function cacherBulle() { sel = null; const b = el && $('.es-bulle', el); if (b) b.hidden = true; }
  function oublierSelection(id) { try { vivants.get(id)?.contentWindow.getSelection().removeAllRanges(); } catch { } }
  async function inserer(cid) {
    const s = sel; if (!s) return; cacherBulle();
    const f = await pret(cid), w = f?.contentWindow;
    if (!w?.Redaction?.insererHtml?.(s.html)) return toast('Ce passage n’a pas pu être ajouté.');
    oublierSelection(s.id); fen(cid) && (fen(cid).t = w.Redaction.titreOuvert() || fen(cid).t);
    toast(`Passage ajouté à « ${court(fen(cid)?.t || 'ta fiche', 40)} »`);
    if (!visibles().includes(cid) && maxCols() > 1) { /* la fiche reste où elle est : rien ne bouge sous les yeux */ }
  }
  function nouvelleAvec() {
    const s = sel; if (!s) return; cacherBulle();
    let m = ''; try { const h = vivants.get(s.id).contentWindow.location.hash, x = h.match(/^#\/(fiche|exercice|matiere|redaction)\/([^?/]+)/);
      if (x) m = x[1] === 'matiere' ? x[2] : x[1] === 'fiche' ? CD.fiches.find(y => y.id === x[2])?.matiere : x[1] === 'exercice' ? CD.exercices.find(y => y.id === x[2])?.matiere : Redaction.liste().find(y => y.id === x[2])?.matiere; } catch { }
    try { const id = Redaction.nouvelle(m || '', s.html); oublierSelection(s.id); ouvrir('#/redaction/' + id); toast('Fiche créée avec ce passage'); } catch (e) { toast(e.message); }
  }

  /* ---------- Affichage ---------- */
  function construire() {
    el = document.createElement('div'); el.id = 'espace'; el.hidden = true;
    el.innerHTML = `<div class="es-barre"><a class="es-sortir" href="#/" data-es="sortir" aria-label="Quitter l’espace de travail"><span aria-hidden="true">←</span><span>CampusDroit</span></a>
      <div class="es-onglets" role="tablist" aria-label="Documents ouverts"></div>
      <button class="es-ouvrir" data-es="ouvrir">+ <span>Ouvrir</span></button>
      <div class="es-dispo" role="group" aria-label="Nombre de panneaux côte à côte">${[1, 2, 3].map(n => `<button data-es="dispo" data-n="${n}" aria-label="${n} panneau${n > 1 ? 'x' : ''}" data-bulle="${n} panneau${n > 1 ? 'x' : ''}">${'<i></i>'.repeat(n)}</button>`).join('')}</div></div>
      <div class="es-zone"><div class="es-cadres"></div><div class="es-calque"></div></div>
      <div class="es-bulle" hidden></div><dialog class="es-dlg" aria-label="Ouvrir un document"></dialog>`;
    document.body.append(el);
    el.addEventListener('click', clic);
    el.addEventListener('pointerdown', e => { if (e.target.closest('.es-bulle')) e.preventDefault(); const s = e.target.closest('.es-sep'); if (s) debutGlisse(e, s); });
    el.addEventListener('keydown', e => { const s = e.target.closest?.('.es-sep'); if (s && /Arrow(Left|Right)/.test(e.key)) { e.preventDefault(); bouger(+s.dataset.sep, e.key === 'ArrowLeft' ? -0.04 : 0.04); } });
    el.addEventListener('input', e => { if (e.target.matches('[data-es-q]')) resultats(e.target.value); });
  }
  function majTitres() {
    $$('.es-onglet', el).forEach(o => { const w = fen(o.dataset.id); if (w) { $('.es-t', o).textContent = w.t; o.title = w.t; $('.es-ty', o).textContent = type(w.h)[1]; o.dataset.ty = type(w.h)[2]; } });
    $$('.es-tete', el).forEach(o => { const w = fen(o.dataset.id); if (w) $('.es-titre', o).textContent = w.t; });
  }
  function fractions(k) {
    if (k < 2) return [1]; let f = E.tailles[k];
    if (!Array.isArray(f) || f.length !== k || f.some(x => !(x > 0.1))) f = Array(k).fill(1 / k);
    const s = f.reduce((a, b) => a + b, 0); return f.map(x => x / s);
  }
  function rendre() {
    if (!el || el.hidden) return; charger();
    const v = visibles(), k = v.length, mobile = maxCols() === 1, nb = Math.min(E.cols.length, maxCols());
    $('.es-onglets', el).innerHTML = E.fen.map(f => { const [, ty, c] = type(f.h); return `<div class="es-onglet ${v.includes(f.id) ? 'vu' : ''} ${f.id === E.actif ? 'actif' : ''}" data-id="${f.id}" data-ty="${c}" title="${esc(f.t)}"><button role="tab" aria-selected="${v.includes(f.id)}" data-es="montrer" data-id="${f.id}"><span class="es-ty">${ty}</span><span class="es-t">${esc(f.t)}</span></button><button class="es-x" data-es="fermer" data-id="${f.id}" aria-label="Fermer ${esc(f.t)}">×</button></div>`; }).join('');
    $$('[data-es=dispo]', el).forEach(b => { const n = +b.dataset.n; b.hidden = n > maxCols(); b.setAttribute('aria-pressed', !E.agrandi && n === nb); });
    let h = '';
    if (!E.fen.length) h = `<div class="es-vide es-accueil" data-pos="0"><h2>Ton espace de travail</h2><p>Ouvre plusieurs documents côte à côte : une fiche, ton cours, une décision, une méthode… et rédige ta propre fiche en même temps.</p><p>Sélectionne un passage dans un document : un bouton te propose de l’insérer dans ta fiche.</p><div class="es-act"><button class="btn" data-es="nouvelle">Nouvelle fiche</button><button class="btn gris" data-es="ouvrir">Ouvrir un document</button></div></div>`;
    else v.forEach((id, i) => {
      const w = fen(id);
      if (w) h += `<div class="es-tete ${id === E.actif ? 'actif' : ''}" data-pos="${i}" data-id="${id}"><button data-es="retour" data-id="${id}" aria-label="Page précédente" data-bulle="Page précédente">‹</button><span class="es-titre">${esc(w.t)}</span>${mobile ? '' : `<button data-es="reduire" data-id="${id}" aria-label="Réduire" data-bulle="Réduire (reste dans les onglets)">–</button>${k > 1 || E.agrandi ? `<button data-es="agrandir" data-id="${id}" aria-label="${E.agrandi ? 'Rétablir' : 'Agrandir'}" data-bulle="${E.agrandi ? 'Revenir aux panneaux' : 'Agrandir'}">${E.agrandi ? '⤡' : '⤢'}</button>` : ''}`}<button data-es="fermer" data-id="${id}" aria-label="Fermer" data-bulle="Fermer">×</button></div>`;
      else { const caches = E.fen.filter(f => !v.includes(f.id)); h += `<div class="es-vide" data-pos="${i}"><p>Panneau libre</p>${caches.length ? `<div class="es-caches">${caches.map(f => `<button data-es="montrer" data-id="${f.id}" data-col="${i}">${esc(court(f.t))}</button>`).join('')}</div>` : ''}<div class="es-act"><button class="btn" data-es="ouvrir" data-col="${i}">Ouvrir un document</button>${E.cols.length > 1 ? `<button class="btn gris" data-es="retirer" data-col="${i}">Retirer ce panneau</button>` : ''}</div></div>`; }
      if (i < k - 1) h += `<div class="es-sep" data-sep="${i}" role="separator" aria-orientation="vertical" aria-label="Redimensionner les panneaux" tabindex="0"></div>`;
    });
    $('.es-calque', el).innerHTML = h;
    v.forEach(id => id && fen(id) && cadre(id));
    vivants.forEach((f, id) => { f.style.display = v.includes(id) ? 'block' : 'none'; f.classList.toggle('actif', id === E.actif && k > 1); });
    positionner(); limiter(); $(".es-onglet.actif", el)?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }
  function positionner() {
    const v = E.fen.length ? visibles() : [null], f = fractions(v.length); let x = 0;
    v.forEach((id, i) => {
      const g = i ? 4 : 0, d = i < v.length - 1 ? 4 : 0, L = `calc(${x * 100}% + ${g}px)`, W = `calc(${f[i] * 100}% - ${g + d}px)`;
      $$(`[data-pos="${i}"]`, el).forEach(e => { e.style.left = L; e.style.width = W; });
      const c = id && vivants.get(id); if (c) { c.style.left = L; c.style.width = W; }
      x += f[i]; const s = $(`[data-sep="${i}"]`, el); if (s) s.style.left = `calc(${x * 100}% - 4px)`;
    });
  }
  function bouger(i, delta, abs) {
    const k = visibles().length, f = fractions(k), a = f.slice(0, i).reduce((s, x) => s + x, 0), p = f[i] + f[i + 1];
    const n = Math.max(0.15, Math.min(p - 0.15, abs != null ? abs - a : f[i] + delta)); f[i] = n; f[i + 1] = p - n; E.tailles[k] = f; positionner();
    if (abs == null) sauver();
  }
  function debutGlisse(e, s) {
    e.preventDefault(); const z = $('.es-zone', el), r = z.getBoundingClientRect(), i = +s.dataset.sep; z.classList.add('glisse'); s.setPointerCapture(e.pointerId);
    const mv = ev => bouger(i, 0, (ev.clientX - r.left) / r.width), fin = () => { z.classList.remove('glisse'); s.removeEventListener('pointermove', mv); sauver(); };
    s.addEventListener('pointermove', mv); s.addEventListener('pointerup', fin, { once: true }); s.addEventListener('pointercancel', fin, { once: true });
  }

  /* ---------- Choisir un document ---------- */
  const lien = (h, t, s) => `<button data-es="ouvrir-h" data-h="${esc(h)}"><b>${esc(t)}</b>${s ? `<small>${esc(s)}</small>` : ''}</button>`;
  function choisir(col) {
    colCible = col ?? null; const d = $('.es-dlg', el);
    d.innerHTML = `<div class="es-ch"><div class="es-ch-tete"><h2>Ouvrir un document</h2><button class="btn gris petit" data-es="fermer-dlg">Fermer</button></div>
      <label class="es-q">${ic('recherche')}<input type="search" data-es-q placeholder="Fiche, décision, méthode, exercice…" aria-label="Chercher un document" autocomplete="off"></label><div class="es-res"></div></div>`;
    d.showModal(); resultats(''); if (matchMedia('(pointer:fine)').matches) $('[data-es-q]', d).focus();
  }
  function resultats(q) {
    const r = $('.es-res', el), s = sansAccent(q.trim()), ouverts = new Set(E.fen.map(f => f.h));
    if (s) {
      const l = index().filter(x => sansAccent(x[0] + x[1] + x[3]).includes(s)).sort((a, b) => sansAccent(b[0]).includes(s) - sansAccent(a[0]).includes(s)).slice(0, 30);
      r.innerHTML = l.length ? `<div class="es-liste">${l.map(x => lien(x[2], x[0], x[1])).join('')}</div>` : `<p class="es-rien">Aucun résultat pour « ${esc(q)} ».</p>`; return;
    }
    const rec = E.recents.filter(x => !ouverts.has(x.h)).slice(0, 6), mes = Redaction.liste().slice(0, 6), cours = CD.fiches.filter(f => /^perso-/.test(f.id)).slice(0, 6);
    const bloc = (t, h) => h ? `<section><h3>${t}</h3><div class="es-liste">${h}</div></section>` : '';
    r.innerHTML = `<div class="es-act"><button class="btn" data-es="nouvelle">Nouvelle fiche</button><button class="btn gris" data-es="ouvrir-h" data-h="#/mes-cours/importer">Importer un cours</button></div>`
      + bloc('Ouverts récemment', rec.map(x => lien(x.h, x.t, type(x.h)[1])).join(''))
      + bloc('Reprendre la lecture', Object.values(Donnees.data().lecture || {}).filter(p => p.r > .02 && p.r < .98 && !ouverts.has(Annot.lien(p.k))).sort((x, y) => y.t - x.t).slice(0, 4).map(p => lien(Annot.lien(p.k) + '?reprendre=1', p.titre || 'Document', `Lu à ${Math.round(p.r * 100)} %`)).join(''))
      + bloc('Mes fiches rédigées', mes.map(f => lien('#/redaction/' + f.id, f.titre, f.genre === 'synthese' ? 'Ma synthèse' : 'Ma fiche')).join(''))
      + bloc('Mes cours importés', cours.map(f => lien('#/fiche/' + f.id, f.titre, 'Mon cours')).join(''))
      + bloc('Parcourir', [['#/fiches', 'Fiches de révision'], ['#/methodes', 'Méthodologie'], ['#/jurisprudence', 'Jurisprudence'], ['#/exercices', 'Exercices'], ['#/matieres', 'Matières'], ['#/lexique', 'Lexique'], ['#/mes-cours', 'Mes fiches'], ['#/carnet', 'Mon carnet'], ['#/revisions/erreurs', 'Mes erreurs'], ['#/revisions/glossaire', 'Mon glossaire']].map(([h, t]) => lien(h, t)).join(''));
  }

  /* ---------- Actions ---------- */
  function clic(e) {
    const b = e.target.closest('[data-es]'); if (!b) { if (e.target.matches('.es-dlg')) e.target.close(); return; }
    const a = b.dataset.es, id = b.dataset.id, col = b.dataset.col != null ? +b.dataset.col : undefined;
    if (a === 'sortir') { e.preventDefault(); location.hash = retour; }
    else if (a === 'montrer') montrer(id, col);
    else if (a === 'fermer') fermer(id);
    else if (a === 'reduire') reduire(id);
    else if (a === 'agrandir') agrandir(id);
    else if (a === 'retour') { try { vivants.get(id)?.contentWindow.history.back(); } catch { } }
    else if (a === 'dispo') disposition(+b.dataset.n);
    else if (a === 'retirer') retirerCol(col);
    else if (a === 'ouvrir') choisir(col);
    else if (a === 'fermer-dlg') $('.es-dlg', el).close();
    else if (a === 'ouvrir-h') { $('.es-dlg', el).close(); ouvrir(b.dataset.h, colCible ?? undefined); }
    else if (a === 'nouvelle') { if ($('.es-dlg', el).open) $('.es-dlg', el).close(); try { ouvrir('#/redaction/' + Redaction.nouvelle('', '')); } catch (x) { toast(x.message); } }
    else if (a === 'inserer') inserer(id);
    else if (a === 'nouvelle-avec') nouvelleAvec();
  }
  function sync() {
    const on = !!Donnees.compte() && /^#\/espace/.test(location.hash);
    if (!on && !/^#\/espace/.test(location.hash)) retour = location.hash || '#/';
    if (E && E._s !== Donnees.session()) { toutDetruire(); E = null; }
    if (!el) { if (!on) return; construire(); }
    el.hidden = !on; document.documentElement.classList.toggle('es-on', on);
    if (on) { charger(); rendre(); } else { cacherBulle(); if ($('.es-dlg', el).open) $('.es-dlg', el).close(); }
  }
  addEventListener('hashchange', sync);
  addEventListener('storage', e => { if (e.key === null || e.key?.endsWith('session')) setTimeout(sync, 0); });
  let rt = 0, lw = innerWidth; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { if (innerWidth !== lw) { lw = innerWidth; cacherBulle(); rendre(); } else if (E) positionner(); }, 120); });
  document.addEventListener('click', e => { // « Ouvrir dans l’espace de travail » depuis n’importe quelle page
    const b = e.target.closest('[data-es=ajouter]'); if (!b || el?.contains(b)) return;
    const h = location.hash || '#/'; location.hash = '#/espace'; setTimeout(() => ouvrir(h), 0);
  });
  setTimeout(sync, 0);
  return { ouvrir, cadre: false };
})();
