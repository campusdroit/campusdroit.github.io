/* Cartes mentales interactives et mémorisation active (répétition espacée), par matière.
   Contenus : contenu/carte-pi.js et contenu/carte-dmf.js (CD.cartesMentales).
   Visibles pour le compte administrateur seulement, pour l’instant : c’est un masquage d’interface, le contenu pédagogique n’a rien de confidentiel.
   La répétition espacée n’est pas un second système : elle utilise le moteur des révisions intelligentes (Progres.noterNotion),
   les données sont rangées dans d.notions et chaque réponse est aussi signalée à la fiche d’origine. */
const CarteMentale = (() => {
  const TYPES = { branche: ['Branche', 'var(--accent)'], juridiction: ['Juridiction', '#b4530a'], organisme: ['Organisme ou autorité', '#0b7285'], convention: ['Convention ou traité', '#6d4ad8'], ue: ['Texte européen', '#1f5eff'], texte: ['Texte national', '#5b6170'], mecanisme: ['Mécanisme ou principe', '#1c7a4c'], titre: ['Titre de protection', '#a1306a'], acteur: ['Acteur', '#a1306a'], marche: ['Marché', '#8a6d00'], instrument: ['Instrument financier', '#6b7f00'], operation: ['Opération', '#c026d3'], obligation: ['Obligation', '#047857'], sanction: ['Sanction', '#be123c'], decision: ['Décision', '#7c2d12'] };
  const EXOS = { conv: 'Retrouver la convention', jur: 'Retrouver la juridiction', assoc: 'Associer à son domaine', fond: 'Fondement juridique', date: 'Dates et durées', def: 'Définition', cond: 'Conditions d’application', dist: 'Distinguer deux notions', role: 'Rôle d’un acteur', comp: 'Compétences d’une autorité', regime: 'Régime juridique', oblig: 'Obligations applicables', compl: 'Compléter', etapes: 'Étapes d’une opération', consq: 'Conséquences juridiques', pourquoi: 'Pourquoi ce mécanisme' };
  const NIV = ['Non maîtrisée', 'Partiellement maîtrisée', 'Maîtrisée'];
  const NW = 196, NH = 46, DX = 250, DY = 58;
  const admin = () => { const c = Donnees.compte(); return !!c?.admin && !c.demo; };
  const carte = m => CD.cartesMentales?.[m];
  const dispo = m => admin() && !!carte(m);
  const norm = s => String(s ?? '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’']/g, ' ');
  const typeDe = (m, t) => [carte(m).types?.[t] || TYPES[t]?.[0] || t, TYPES[t]?.[1] || 'var(--doux)'];
  const auj = () => Donnees.jour(new Date());

  /* ---------- Index et état de la carte ---------- */
  const IDX = {}, ETATS = {};
  function index(m) {
    if (IDX[m]) return IDX[m];
    const c = carte(m), par = {}, enf = {}, rel = {};
    c.noeuds.forEach(x => { par[x.id] = x; if (x.p) (enf[x.p] ||= []).push(x.id); });
    c.noeuds.forEach(x => x.liens.forEach(([a, v]) => { if (!par[a] || a === x.id) return; const r = { de: x.id, a, v }; (rel[x.id] ||= []).push(r); (rel[a] ||= []).push(r); }));
    return IDX[m] = { c, par, enf, rel };
  }
  const etat = m => ETATS[m] ||= { ouverts: new Set([carte(m).racine]), sel: null, cmp: null, choix: false, t: null, grand: false, q: '' };
  const ancetres = (m, id) => { const { par } = index(m), l = []; for (let x = par[id]; x; x = par[x.p]) l.unshift(x.id); return l; };
  const chemin = (m, a, b) => { const A = ancetres(m, a), B = ancetres(m, b); let i = 0; while (A[i] && A[i] === B[i]) i++; return [...A.slice(Math.max(0, i - 1)), ...B.slice(i)]; };
  const sousArbre = (m, id) => { const { enf } = index(m), l = [id]; for (let i = 0; i < l.length; i++) l.push(...(enf[l[i]] || [])); return l; };
  const ouvrirChemin = (m, id) => ancetres(m, id).slice(0, -1).forEach(a => etat(m).ouverts.add(a));

  /* Disposition en arbre horizontal : une ligne par feuille visible, le parent au milieu de ses enfants. */
  function disposer(m) {
    const { c, enf } = index(m), E = etat(m), pos = {}; let rang = 0;
    const visite = (id, prof) => { const k = E.ouverts.has(id) ? enf[id] || [] : []; let y; if (k.length) { const ys = k.map(e => visite(e, prof + 1)); y = (ys[0] + ys.at(-1)) / 2; } else y = rang++ * DY; pos[id] = { x: prof * DX, y }; return y; };
    visite(c.racine, 0); return pos;
  }
  function lignes(t, max = 25) {
    const l = [''];
    t.split(' ').forEach(w => { const c = l.at(-1); if (c && (c + ' ' + w).length > max) l.push(w); else l[l.length - 1] = c ? c + ' ' + w : w; });
    if (l.length > 2) { l.length = 2; l[1] = l[1].slice(0, max - 1) + '…'; }
    return l;
  }
  function dessiner(m) {
    const { par, enf, rel } = index(m), E = etat(m), pos = E.pos = disposer(m), ids = Object.keys(pos), sel = E.sel && pos[E.sel] ? E.sel : null;
    const lie = new Set(sel ? (rel[sel] || []).flatMap(r => [r.de, r.a]) : []), ch = E.cmp ? new Set(chemin(m, E.sel, E.cmp)) : null;
    let ar = '', lx = '', nd = '';
    ids.forEach(id => { const p = par[id].p; if (!p || !pos[p]) return; const a = pos[p], b = pos[id], x1 = a.x + NW + 12, y1 = a.y + NH / 2, y2 = b.y + NH / 2, mx = (x1 + b.x) / 2; ar += `<path class="cm-a${ch?.has(id) && ch.has(p) ? ' on' : ''}" d="M${x1} ${y1}C${mx} ${y1} ${mx} ${y2} ${b.x} ${y2}"/>`; });
    if (sel) (rel[sel] || []).forEach(r => { const o = r.de === sel ? r.a : r.de; if (!pos[o]) return; const a = pos[sel], b = pos[o], x1 = a.x + NW / 2, y1 = a.y + NH / 2, x2 = b.x + NW / 2, y2 = b.y + NH / 2, c = Math.max(60, Math.abs(y2 - y1) / 3); lx += `<path class="cm-l" d="M${x1} ${y1}C${x1 + c} ${y1} ${x2 + c} ${y2} ${x2} ${y2}"/>`; });
    ids.forEach(id => {
      const x = par[id], p = pos[id], k = enf[id]?.length || 0, ouvert = E.ouverts.has(id), L = lignes(x.t);
      const cls = ['cm-n', x.p ? '' : 'racine', x.type === 'branche' ? 'br' : '', id === sel ? 'sel' : '', id === E.cmp ? 'sel2' : '', sel && id !== sel && lie.has(id) ? 'lie' : '', sel && rel[sel]?.length && !lie.has(id) && id !== sel && id !== E.cmp ? 'pale' : ''].filter(Boolean).join(' ');
      nd += `<g class="${cls}" data-id="${id}" transform="translate(${p.x} ${p.y})" tabindex="0" role="button" aria-label="${esc(x.t)}"><rect width="${NW}" height="${NH}" rx="10"/>${x.type === 'branche' ? '' : `<rect class="cm-bar" x="1" y="8" width="4" height="${NH - 16}" rx="2" style="fill:${typeDe(m, x.type)[1]}"/>`}<text y="${L.length > 1 ? 20 : 28}">${L.map((l, i) => `<tspan x="14" dy="${i ? 15 : 0}">${esc(l)}</tspan>`).join('')}</text>${k ? `<g class="cm-plie" data-plie="${id}" transform="translate(${NW + 12} ${NH / 2})" role="button" aria-label="${ouvert ? 'Replier' : 'Déplier'} ${esc(x.t)}"><circle r="12"/><text y="4">${ouvert ? '−' : '+' + k}</text></g>` : ''}</g>`;
    });
    $('#cm-g').innerHTML = `<g>${ar}</g><g>${lx}</g><g>${nd}</g>`;
  }

  /* ---------- Déplacement et zoom ---------- */
  const borne = k => Math.min(2.2, Math.max(.2, k));
  const appliquer = m => { const t = etat(m).t, g = $('#cm-g'); if (g) g.style.transform = `translate(${t.x}px,${t.y}px) scale(${t.k})`; };
  const taille = () => { const r = $('#cm-svg').getBoundingClientRect(), p = $('#cm-pan'), large = innerWidth > 700; return { w: r.width - (p && !p.hidden && large ? p.offsetWidth : 0), h: r.height - (p && !p.hidden && !large ? p.offsetHeight : 0), haut: ($('.cm-barre')?.offsetHeight || 42) + 20 }; };
  function ajuster(m) {
    const E = etat(m), P = Object.values(E.pos), { w, h, haut } = taille(), x0 = Math.min(...P.map(p => p.x)), x1 = Math.max(...P.map(p => p.x)) + NW + 30, y0 = Math.min(...P.map(p => p.y)), y1 = Math.max(...P.map(p => p.y)) + NH;
    const k = borne(Math.max(Math.min((w - 32) / (x1 - x0), (h - haut - 24) / (y1 - y0), 1.1), innerWidth <= 700 && !etat(m).tout ? .8 : 0));
    E.t = { k, x: 16 - x0 * k + Math.max(0, (w - 32 - (x1 - x0) * k) / 2), y: haut - y0 * k + Math.max(0, (h - haut - 24 - (y1 - y0) * k) / 2) };
  }
  function centrer(m, id) {
    const E = etat(m), p = E.pos[id]; if (!p) return; const { w, h, haut } = taille(), k = borne(Math.max(E.t?.k || 0, .85));
    E.t = { k, x: w / 2 - (p.x + NW / 2) * k, y: haut / 2 + h / 2 - (p.y + NH / 2) * k };
  }
  function zoomer(m, f, cx, cy) {
    const t = etat(m).t, k = borne(t.k * f); if (cx == null) { const r = $('#cm-svg').getBoundingClientRect(); cx = r.width / 2; cy = r.height / 2; }
    t.x = cx - (cx - t.x) * k / t.k; t.y = cy - (cy - t.y) * k / t.k; t.k = k; appliquer(m);
  }
  /* Redessine sans faire sauter l’élément touché : on compense son déplacement dans la nouvelle disposition. */
  function redessiner(m, fixe) {
    const E = etat(m), avant = fixe && E.pos?.[fixe]; dessiner(m);
    const apres = fixe && E.pos[fixe]; if (avant && apres) { E.t.x -= (apres.x - avant.x) * E.t.k; E.t.y -= (apres.y - avant.y) * E.t.k; }
    appliquer(m); panneau(m);
  }
  function aller(m, id) {
    const E = etat(m); if (!index(m).par[id]) return; ouvrirChemin(m, id);
    if (E.choix && E.sel && id !== E.sel) { E.cmp = id; E.choix = false; } else { E.sel = id; E.cmp = null; E.choix = false; }
    dessiner(m); panneau(m); centrer(m, id); appliquer(m);
  }
  function toucher(m, el) {
    const E = etat(m);
    if (el.dataset.plie) { const id = el.dataset.plie; E.ouverts.has(id) ? E.ouverts.delete(id) : E.ouverts.add(id); return redessiner(m, id); }
    const id = el.dataset.id;
    if (E.choix && E.sel && id !== E.sel) { E.cmp = id; E.choix = false; } else { E.sel = id; E.cmp = null; E.choix = false; }
    if (index(m).enf[id]) E.ouverts.add(id);
    redessiner(m, id); visible(m, id);
  }
  /* Après un toucher : l’élément et ses enfants dépliés ne doivent pas rester cachés sous le panneau. */
  function visible(m, id) {
    const E = etat(m), p = E.pos[id], { w, h, haut } = taille(), t = E.t, k = (index(m).enf[id] && E.ouverts.has(id)) ? DX : 0;
    const droite = t.x + (p.x + NW + 20 + k) * t.k, bas = t.y + (p.y + NH + 16) * t.k, gauche = t.x + p.x * t.k, haut0 = t.y + p.y * t.k;
    let dx = 0, dy = 0; if (droite > w) dx = Math.max(w - droite, 12 - gauche); if (bas > h) dy = Math.max(h - bas, haut - haut0);
    if (dx || dy) { t.x += dx; t.y += dy; appliquer(m); }
  }

  /* ---------- Panneau de détail ---------- */
  const champs = d => Object.keys(d).length ? `<dl class="cm-dl">${Object.entries(d).map(([k, v]) => `<dt${/vérifier|piège|ne pas confondre/i.test(k) ? ' class="att"' : ''}>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>` : '';
  const btn = (m, id, t) => `<button class="cm-lien" data-cm="aller" data-id="${id}">${esc(t ?? index(m).par[id].t)}</button>`;
  const tagType = (m, t) => { const [l, c] = typeDe(m, t); return `<span class="cm-type" style="--c:${c}">${esc(l)}</span>`; };
  function relations(m, id, filtre) {
    const { par, rel } = index(m), R = rel[id] || [], l = R.filter(r => (!filtre || filtre(r)) && !(r.a === id && R.some(s => s.de === id && s.a === r.de)));
    return l.length ? `<ul class="cm-rel">${l.map(r => `<li>${r.de === id ? `<b>${esc(par[id].t)}</b>` : btn(m, r.de)} <span>${esc(r.v)}</span> ${r.a === id ? `<b>${esc(par[id].t)}</b>` : btn(m, r.a)}</li>`).join('')}</ul>` : '';
  }
  function panneau(m) {
    const P = $('#cm-pan'), E = etat(m), { par, enf, rel, c } = index(m); if (!P) return;
    $('#cm-choix').hidden = !E.choix;
    if (E.choix) $('#cm-choix span').textContent = `Touche l’élément à comparer avec « ${par[E.sel].t} ».`;
    $('#cm').classList.toggle('avec-pan', !!E.sel);
    if (!E.sel) { P.hidden = true; return; }
    P.hidden = false; const cle = E.sel + '|' + (E.cmp || ''); if (P.dataset.cle !== cle) { P.dataset.cle = cle; requestAnimationFrame(() => { P.scrollTop = 0; }); }
    if (E.cmp) {
      const A = par[E.sel], B = par[E.cmp], ra = new Set((rel[A.id] || []).flatMap(r => [r.de, r.a])), rb = new Set((rel[B.id] || []).flatMap(r => [r.de, r.a])), communs = [...ra].filter(x => rb.has(x) && x !== A.id && x !== B.id);
      const directes = (rel[A.id] || []).filter(r => r.de === B.id || r.a === B.id), ch = chemin(m, A.id, B.id);
      P.innerHTML = `<button class="cm-x" data-cm="fermer" aria-label="Fermer la comparaison">${ic('fermer')}</button><span class="cm-type" style="--c:#d97706">Comparaison</span><h2>${esc(A.t)} <small>et</small> ${esc(B.t)}</h2>
        <h3>Relation directe</h3>${directes.length ? `<ul class="cm-rel">${directes.map(r => `<li><b>${esc(par[r.de].t)}</b> <span>${esc(r.v)}</span> <b>${esc(par[r.a].t)}</b></li>`).join('')}</ul>` : '<p class="cm-vide">Pas de relation directe indiquée dans le cours entre ces deux éléments.</p>'}
        ${communs.length ? `<h3>Liés aux deux</h3><p class="cm-puces">${communs.map(x => btn(m, x)).join('')}</p>` : ''}
        <h3>Place dans la carte</h3><p class="cm-fil">${ch.map(x => btn(m, x)).join('<span>›</span>')}</p>
        <div class="cm-duo">${[A, B].map(x => `<section>${tagType(m, x.type)}<h3>${esc(x.t)}</h3>${champs(x.d)}</section>`).join('')}</div>
        <div class="actions"><button class="btn gris" data-cm="fin-cmp">Terminer la comparaison</button></div>`;
      return;
    }
    const x = par[E.sel], anc = ancetres(m, x.id).slice(0, -1), k = enf[x.id] || [], sub = new Set(sousArbre(m, x.id)), q = c.memo.filter(y => sub.has(y.noeud)).length;
    P.innerHTML = `<button class="cm-x" data-cm="fermer" aria-label="Fermer le panneau">${ic('fermer')}</button>${tagType(m, x.type)}<h2>${esc(x.t)}</h2>${anc.length ? `<p class="cm-fil">${anc.map(a => btn(m, a)).join('<span>›</span>')}</p>` : ''}
      ${champs(x.d)}
      ${rel[x.id]?.length ? `<h3>Relations</h3>${relations(m, x.id)}` : ''}
      ${k.length ? `<h3>${k.length > 1 ? `${k.length} sous-éléments` : 'Sous-élément'}</h3><p class="cm-puces">${k.map(e => btn(m, e)).join('')}</p>` : ''}
      <div class="actions">${x.fiche && CD.fiches.some(f => f.id === x.fiche) ? `<a class="btn clair" href="#/fiche/${x.fiche}">Relire la fiche</a>` : ''}${x.p ? '<button class="btn gris" data-cm="comparer">Comparer avec…</button>' : ''}${q ? `<a class="btn gris" href="#/memo/${m}?s=noeud:${x.id}">M’interroger (${q})</a>` : ''}</div>`;
  }

  /* ---------- Recherche ---------- */
  function chercher(m, t) {
    const { c } = index(m), q = norm(t).trim(), R = $('#cm-res'); if (!R) return;
    if (q.length < 2) { R.hidden = true; R.innerHTML = ''; return; }
    const l = c.noeuds.map(x => { const tt = norm(x.t), d = norm(Object.values(x.d).join(' ')); return { x, s: tt.startsWith(q) ? 3 : tt.includes(q) ? 2 : d.includes(q) ? 1 : 0 }; }).filter(o => o.s).sort((a, b) => b.s - a.s || a.x.t.length - b.x.t.length).slice(0, 8);
    R.innerHTML = l.length ? l.map(({ x }) => `<button data-cm="aller" data-id="${x.id}"><b>${esc(x.t)}</b><small>${esc(typeDe(m, x.type)[0])}${x.p ? ' · ' + esc(index(m).par[ancetres(m, x.id)[1]]?.t || '') : ''}</small></button>`).join('') : '<p>Aucun élément trouvé.</p>';
    R.hidden = false;
  }

  /* ---------- Vue Carte mentale ---------- */
  function vue(m) {
    if (!dispo(m)) return Vues.perdu();
    const E = etat(m), types = [...new Set(carte(m).noeuds.map(x => x.type))].filter(t => t !== 'branche');
    return '<div class="cm-page">' + titre('Carte mentale', `${esc(matiere(m).titre)}. Touche un élément pour l’ouvrir, fais glisser pour te déplacer, pince ou utilise + et − pour zoomer.`, `<div class="actions"><a class="btn gris" href="#/memo/${m}">Mémorisation active</a><a class="btn gris" href="#/matiere/${m}">Retour à la matière</a></div>`)
      + `<div id="cm" class="cm${E.grand ? ' cm-grand' : ''}" data-m="${m}">
        <svg id="cm-svg" role="application" aria-label="Carte mentale ${esc(matiere(m).titre)}"><g id="cm-g"></g></svg>
        <div class="cm-barre"><label class="cm-ch">${ic('recherche')}<span class="sr">Rechercher un élément de la carte</span><input id="cm-q" type="search" placeholder="Rechercher une juridiction, un texte, une notion…" autocomplete="off" enterkeyhint="search" value="${esc(E.q)}"><div id="cm-res" class="cm-res" hidden></div></label>
          <div class="cm-outils"><button data-cm="moins" aria-label="Dézoomer" data-bulle="Dézoomer">−</button><button data-cm="plus" aria-label="Zoomer" data-bulle="Zoomer">+</button><button data-cm="vue" data-bulle="Afficher toute la carte">Vue générale</button><button data-cm="replier" data-bulle="Revenir aux grandes branches">Replier</button><button class="cm-pc" data-cm="deplier" data-bulle="Afficher tous les éléments">Tout déplier</button><button data-cm="grand" aria-label="${E.grand ? 'Réduire' : 'Agrandir'}" data-bulle="${E.grand ? 'Réduire' : 'Agrandir la carte'}">${ic(E.grand ? 'reduire' : 'plein')}</button></div></div>
        <details class="cm-leg"><summary>Légende</summary><ul>${types.map(t => { const [l, c] = typeDe(m, t); return `<li><i style="background:${c}"></i>${esc(l)}</li>`; }).join('')}<li><i class="pointille"></i>Relation avec l’élément choisi</li></ul></details>
        <div id="cm-choix" class="cm-choix" hidden><span></span><button class="btn gris" data-cm="fin-cmp">Annuler</button></div>
        <aside id="cm-pan" class="cm-pan" hidden aria-live="polite"></aside>
      </div></div>`;
  }
  function monter(m) {
    const sv = $('#cm-svg'), cm = $('#cm'); if (!sv || !dispo(m)) return;
    const E = etat(m), n0 = new URLSearchParams(location.hash.split('?')[1]).get('n');
    if (n0 && index(m).par[n0] && E.vise !== location.hash) { E.vise = location.hash; ouvrirChemin(m, n0); E.sel = n0; E.cmp = null; E.t = null; }
    dessiner(m); panneau(m); if (!E.t) E.sel && E.pos[E.sel] ? centrer(m, E.sel) : ajuster(m); sv.classList.add('glisse'); appliquer(m); requestAnimationFrame(() => requestAnimationFrame(() => sv.classList.remove('glisse')));
    const P = new Map(); let dep = null, bouge = false, pince = null;
    sv.onpointerdown = e => {
      P.set(e.pointerId, { x: e.clientX, y: e.clientY }); sv.setPointerCapture?.(e.pointerId); sv.classList.add('glisse');
      if (P.size === 1) { dep = { x: e.clientX, y: e.clientY, tx: E.t.x, ty: E.t.y, cible: e.target.closest('[data-plie],[data-id]') }; bouge = false; }
      else if (P.size === 2) { const [a, b] = [...P.values()]; pince = { d: Math.hypot(a.x - b.x, a.y - b.y) || 1, k: E.t.k, x: E.t.x, y: E.t.y, cx: (a.x + b.x) / 2, cy: (a.y + b.y) / 2 }; bouge = true; }
    };
    sv.onpointermove = e => {
      if (!P.has(e.pointerId)) return; P.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (P.size >= 2 && pince) { const [a, b] = [...P.values()], r = sv.getBoundingClientRect(), k = borne(pince.k * Math.hypot(a.x - b.x, a.y - b.y) / pince.d), cx = pince.cx - r.left, cy = pince.cy - r.top, mx = (a.x + b.x) / 2 - pince.cx, my = (a.y + b.y) / 2 - pince.cy; E.t = { k, x: cx - (cx - pince.x) * k / pince.k + mx, y: cy - (cy - pince.y) * k / pince.k + my }; appliquer(m); }
      else if (dep) { const dx = e.clientX - dep.x, dy = e.clientY - dep.y; if (!bouge && Math.abs(dx) + Math.abs(dy) > 7) bouge = true; if (bouge) { E.t.x = dep.tx + dx; E.t.y = dep.ty + dy; appliquer(m); } }
    };
    const fin = e => {
      P.delete(e.pointerId);
      if (!P.size) { sv.classList.remove('glisse'); if (!bouge && dep?.cible && e.type === 'pointerup') toucher(m, dep.cible); dep = pince = null; }
      else { const [a] = [...P.values()]; dep = { x: a.x, y: a.y, tx: E.t.x, ty: E.t.y }; pince = null; }
    };
    sv.onpointerup = sv.onpointercancel = fin;
    sv.onwheel = e => { e.preventDefault(); const r = sv.getBoundingClientRect(); zoomer(m, Math.exp(-e.deltaY * (e.ctrlKey ? .01 : .0015)), e.clientX - r.left, e.clientY - r.top); };
    sv.onkeydown = e => { const g = e.target.closest?.('[data-id]'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); toucher(m, g); } };
    cm.onclick = e => {
      const b = e.target.closest('[data-cm]'); if (!b) { if (!e.target.closest('.cm-ch')) $('#cm-res').hidden = true; return; }
      const a = b.dataset.cm;
      if (a === 'aller') { $('#cm-res').hidden = true; aller(m, b.dataset.id); }
      else if (a === 'fermer') { if (E.cmp) E.cmp = null; else E.sel = null; E.choix = false; redessiner(m); }
      else if (a === 'comparer') { E.choix = true; E.cmp = null; panneau(m); }
      else if (a === 'fin-cmp') { E.choix = false; E.cmp = null; redessiner(m); }
      else if (a === 'plus' || a === 'moins') zoomer(m, a === 'plus' ? 1.25 : .8);
      else if (a === 'vue') { E.tout = true; ajuster(m); E.tout = false; appliquer(m); }
      else if (a === 'replier') { E.ouverts = new Set([carte(m).racine]); E.sel = E.cmp = null; E.choix = false; dessiner(m); panneau(m); ajuster(m); appliquer(m); }
      else if (a === 'deplier') { Object.keys(index(m).enf).forEach(id => E.ouverts.add(id)); dessiner(m); ajuster(m); appliquer(m); }
      else if (a === 'grand') { E.grand = !E.grand; E.t = null; App.rendre(); }
    };
    const q = $('#cm-q'); q.oninput = () => { E.q = q.value; chercher(m, q.value); }; q.onfocus = () => chercher(m, q.value);
    q.onkeydown = e => { if (e.key === 'Enter') { const f = $('#cm-res button'); if (f) { e.preventDefault(); f.click(); q.blur(); } } if (e.key === 'Escape') $('#cm-res').hidden = true; };
  }

  /* ---------- Mémorisation active ---------- */
  const fiches = m => carte(m).memo;
  const etatN = id => Progres.notion(id), statutN = id => etatN(id)?.statut || 'nouvelle', dueN = id => etatN(id)?.rep?.due || null;
  const derniere = id => etatN(id)?.rep?.h?.at(-1)?.[1];
  function stats(m) {
    const t = auj(), s = { total: 0, nouvelle: 0, revoir: 0, encours: 0, acquis: 0, dues: 0 };
    fiches(m).forEach(c => { s.total++; s[statutN(c.id)]++; const d = dueN(c.id); if (d && d <= t) s.dues++; }); return s;
  }
  const lacunes = m => fiches(m).filter(c => statutN(c.id) === 'revoir' || (derniere(c.id) ?? 9) <= 1);
  function selection(m, s) {
    const t = auj(), L = fiches(m), parDue = (a, b) => (dueN(a.id) || '9').localeCompare(dueN(b.id) || '9') || (derniere(a.id) ?? 9) - (derniere(b.id) ?? 9);
    const [k, v] = s.split(':'), dues = L.filter(c => dueN(c.id) && dueN(c.id) <= t).sort(parDue), neuves = L.filter(c => !etatN(c.id));
    if (k === 'jour') return [...dues, ...neuves.slice(0, Math.max(0, Math.min(8, 15 - dues.length)))];
    if (k === 'lacunes') return lacunes(m).sort((a, b) => (derniere(a.id) ?? 0) - (derniere(b.id) ?? 0)).slice(0, 15);
    const garde = k === 'type' ? c => c.type === v : k === 'fiche' ? c => c.fiche === v : k === 'noeud' ? (S => c => S.has(c.noeud))(new Set(sousArbre(m, v))) : () => true;
    return L.filter(garde).sort((a, b) => !!etatN(a.id) - !!etatN(b.id) || parDue(a, b)).slice(0, 20);
  }
  function nomSeance(m, s) {
    const [k, v] = s.split(':');
    return { jour: 'Séance du jour', lacunes: 'Séance sur mes lacunes', tout: 'Toutes les notions' }[k] || (k === 'type' ? EXOS[v] : k === 'fiche' ? CD.fiches.find(f => f.id === v)?.titre : k === 'noeud' ? index(m).par[v]?.t : '') || 'Séance ciblée';
  }
  let S = null;
  const DATE = t => dateFr(t, { day: 'numeric', month: 'short' });
  function memo(m, q) {
    if (!dispo(m)) return Vues.perdu();
    const s = q.get('s'); if (s) return seance(m, s);
    S = null;
    const st = stats(m), L = fiches(m), t = auj(), pc = n => st.total ? Math.round(n / st.total * 100) : 0;
    const aRevoir = L.filter(c => dueN(c.id) && dueN(c.id) <= t).sort((a, b) => dueN(a.id).localeCompare(dueN(b.id)));
    const hist = L.flatMap(c => (etatN(c.id)?.rep?.h || []).map(([d, g]) => ({ c, d, g }))).sort((a, b) => b.d - a.d).slice(0, 15);
    const acquises = L.filter(c => statutN(c.id) === 'acquis'), lac = lacunes(m).length;
    const types = Object.keys(EXOS).map(k => [k, L.filter(c => c.type === k).length]).filter(x => x[1]), thm = [...new Set(L.map(c => c.fiche))].map(f => [f, CD.fiches.find(x => x.id === f)?.titre, L.filter(c => c.fiche === f).length]).filter(x => x[1]);
    const ligne = (c, droite) => `<li><a href="#/memo/${m}?s=noeud:${c.noeud}"><span>${esc(c.q)}</span><small>${droite}</small></a></li>`;
    return titre('Mémorisation active', `${esc(matiere(m).titre)}. Retrouve la réponse de mémoire avant de la voir : les notions difficiles reviennent plus souvent.`, `<div class="actions"><a class="btn gris" href="#/carte/${m}">Carte mentale</a><a class="btn gris" href="#/matiere/${m}">Retour à la matière</a></div>`)
      + `<section class="carte"><div class="mm-stats"><div class="mm-stat o"><b>${st.dues}</b><span>à revoir aujourd’hui</span></div><div class="mm-stat"><b>${st.nouvelle}</b><span>jamais travaillées</span></div><div class="mm-stat"><b>${st.encours + st.revoir}</b><span>en cours</span></div><div class="mm-stat v"><b>${st.acquis}</b><span>acquises</span></div></div>
        <div class="mm-prog" role="img" aria-label="${pc(st.acquis)} % des notions acquises"><i class="v" style="width:${pc(st.acquis)}%"></i><i class="b" style="width:${pc(st.encours)}%"></i><i class="o" style="width:${pc(st.revoir)}%"></i></div>
        <p class="nb" style="text-align:left;margin:8px 0 0">${pc(st.acquis)} % acquises · ${pc(st.encours)} % en cours · ${pc(st.revoir)} % à retravailler · ${st.total} notions tirées des fiches du cours</p>
        <div class="actions" style="margin-top:14px"><a class="btn" href="#/memo/${m}?s=jour">Séance du jour${st.dues + st.nouvelle ? ` (${Math.min(15, st.dues + Math.min(8, st.nouvelle))})` : ''}</a>${lac ? `<a class="btn gris" href="#/memo/${m}?s=lacunes">Cibler mes lacunes (${Math.min(15, lac)})</a>` : ''}<a class="btn clair" href="#/memo/${m}?s=tout">Toutes les notions</a></div></section>
      <section class="carte" style="margin-top:var(--ecart)"><h2>Séances ciblées</h2><p class="nb" style="text-align:left">Par type d’exercice</p><div class="filtres">${types.map(([k, n]) => `<a class="chip" href="#/memo/${m}?s=type:${k}">${EXOS[k]} (${n})</a>`).join('')}</div><p class="nb" style="text-align:left;margin-top:10px">Par thème du cours</p><div class="filtres">${thm.map(([f, tt, n]) => `<a class="chip" href="#/memo/${m}?s=fiche:${f}">${esc(tt)} (${n})</a>`).join('')}</div></section>
      <div class="duo" style="margin-top:var(--ecart)"><section class="carte"><h2>Notions à revoir</h2>${aRevoir.length ? `<ul class="mm-liste">${aRevoir.slice(0, 12).map(c => ligne(c, dueN(c.id) < t ? 'En retard' : 'Aujourd’hui')).join('')}</ul>${aRevoir.length > 12 ? `<p class="nb">Et ${aRevoir.length - 12} autres dans la séance du jour.</p>` : ''}` : `<p class="nb" style="text-align:left">${st.total - st.nouvelle ? 'Rien à revoir aujourd’hui. Bravo !' : 'Lance une première séance : les notions apparaîtront ici quand elles devront revenir.'}</p>`}</section>
        <section class="carte"><h2>Historique des révisions</h2>${hist.length ? `<ul class="mm-liste">${hist.map(h => ligne(h.c, `${NIV[Math.min(2, h.g)]} · ${DATE(h.d)}`)).join('')}</ul>` : '<p class="nb" style="text-align:left">Aucune révision pour l’instant.</p>'}</section></div>
      <section class="carte" style="margin-top:var(--ecart)"><details><summary><h2 style="display:inline">Connaissances acquises (${acquises.length})</h2></summary>${acquises.length ? `<ul class="mm-liste">${acquises.map(c => ligne(c, 'Prochaine révision ' + Progres.quand(dueN(c.id)))).join('')}</ul>` : '<p class="nb" style="text-align:left">Une notion est acquise après plusieurs réponses « Maîtrisée » espacées dans le temps.</p>'}</details></section>
      <details class="faq" style="margin-top:var(--ecart)"><summary>Comment fonctionne la répétition espacée ?</summary><p>Ces notions suivent le même calendrier que les révisions intelligentes de tes fiches : une notion non maîtrisée revient le lendemain, une notion partiellement maîtrisée revient bientôt, une notion maîtrisée revient après 3, 7, 15, 30 jours puis plus. Chaque réponse est aussi prise en compte dans les révisions de la fiche correspondante et dans ton diagnostic.</p></details>`;
  }
  function seance(m, s) {
    const cle = m + '|' + s;
    if (!S || S.cle !== cle) S = { cle, m, ids: selection(m, s).map(c => c.id), i: 0, vu: false, saisie: '', notes: [] };
    const L = fiches(m), c = L.find(x => x.id === S.ids[S.i]), n = S.ids.length, nom = nomSeance(m, s);
    const tete = titre(esc(nom), n ? `${esc(matiere(m).titre)} · ${Math.min(S.i + 1, n)} sur ${n}` : esc(matiere(m).titre), `<div class="actions"><a class="btn gris" href="#/memo/${m}">${c ? 'Quitter la séance' : 'Retour'}</a></div>`);
    if (!n) return tete + vide('Rien à travailler ici', s.startsWith('lacunes') ? 'Aucune notion marquée non maîtrisée ou partiellement maîtrisée : continue avec la séance du jour.' : 'Aucune notion ne correspond à cette séance pour le moment.', `<a class="btn" href="#/memo/${m}">Retour à la mémorisation</a>`);
    if (!c) {
      const ko = S.notes.filter(x => x[1] < 2).length;
      return tete + `<section class="carte"><div class="resultat" style="margin:0 0 14px"><strong>${pluriel(S.notes.length, 'notion révisée', 'notions révisées')}</strong><span>${S.notes.filter(x => x[1] === 2).length} maîtrisée${S.notes.filter(x => x[1] === 2).length > 1 ? 's' : ''}, ${ko} à retravailler.</span></div><ul class="mm-liste">${S.notes.map(([id, g, d]) => { const x = L.find(y => y.id === id); return `<li><a href="#/carte/${m}?n=${x.noeud}"><span>${esc(x.q)}</span><small>${NIV[g]} · prochaine révision ${Progres.quand(d)}</small></a></li>`; }).join('')}</ul><div class="actions" style="margin-top:14px"><a class="btn" href="#/memo/${m}">Retour à la mémorisation</a>${ko ? `<a class="btn gris" href="#/memo/${m}?s=lacunes">Retravailler mes lacunes</a>` : ''}</div></section>`;
    }
    const barre = `<div class="mm-prog fin" aria-hidden="true"><i class="b" style="width:${Math.round(S.i / n * 100)}%"></i></div>`;
    if (!S.vu) return tete + barre + `<section class="carte mm-carte"><span class="tag">${EXOS[c.type] || 'Question'}</span><h2 class="mm-q">${esc(c.q)}</h2><label class="champ">Ta réponse<textarea data-mm-saisie rows="4" placeholder="Écris ta réponse, ou formule-la de tête, puis affiche la correction.">${esc(S.saisie)}</textarea></label><div class="actions"><button class="btn" data-a="mm-voir">Voir la correction</button></div></section>`;
    const toks = (c.cles || []).filter(k => norm(S.saisie).includes(norm(k))).length, sug = S.saisie.trim() && c.cles?.length ? (toks / c.cles.length >= .75 ? 2 : toks ? 1 : 0) : null;
    return tete + barre + `<section class="carte mm-carte"><span class="tag">${EXOS[c.type] || 'Question'}</span><h2 class="mm-q">${esc(c.q)}</h2>
      ${S.saisie.trim() ? `<div class="mm-bloc"><h3>Ta réponse</h3><p>${esc(S.saisie).replace(/\n/g, '<br>')}</p></div>` : ''}
      <div class="mm-bloc mm-rep"><h3>Réponse attendue</h3><p>${esc(c.r)}</p></div>
      ${c.exp ? `<div class="mm-bloc"><h3>Explication</h3><p>${esc(c.exp)}</p></div>` : ''}
      ${c.retenir?.length ? `<div class="mm-bloc"><h3>À retenir</h3><ul>${c.retenir.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>` : ''}
      ${c.nuance ? `<p class="note"><strong>Nuance.</strong> ${esc(c.nuance)}</p>` : ''}
      <p class="mm-liens"><a href="#/carte/${m}?n=${c.noeud}">Voir sur la carte mentale</a>${CD.fiches.some(f => f.id === c.fiche) ? ` · <a href="#/fiche/${c.fiche}">Relire la fiche</a>` : ''}</p>
      <h3 style="margin-top:16px">Où en es-tu sur cette notion ?</h3>${sug !== null ? `<p class="nb" style="text-align:left;margin:0 0 8px">Ta réponse contient ${toks} élément${toks > 1 ? 's' : ''} clé${toks > 1 ? 's' : ''} sur ${c.cles.length}. C’est toi qui décides.</p>` : ''}
      <div class="actions">${NIV.map((t, g) => `<button class="btn ${g === (sug ?? -1) ? '' : 'gris'}" data-a="mm-noter" data-g="${g}">${t}</button>`).join('')}</div>
      <p class="nb" style="text-align:left">Non maîtrisée : demain. Partiellement : bientôt. Maîtrisée : de plus en plus espacé.</p></section>`;
  }
  const A = {
    'mm-voir'() { if (!S) return; S.saisie = $('[data-mm-saisie]')?.value || ''; S.vu = true; App.rendre(); },
    'mm-noter'(b) {
      if (!S || !S.vu) return; const c = fiches(S.m).find(x => x.id === S.ids[S.i]); if (!c) return;
      const g = +b.dataset.g, d = Progres.noterNotion(c.id, g, c.fiche); S.notes.push([c.id, g, d]); S.i++; S.vu = false; S.saisie = ''; App.rendre(); scrollTo(0, 0);
    },
  };

  /* Bloc d’accès sur la page de la matière (administrateur seulement). */
  function pourMatiere(m) {
    if (!dispo(m)) return '';
    const st = stats(m);
    return `<section class="carte cm-acces"><div class="et"><span class="pic">${ic('rythme')}</span><div><h2>Carte mentale et mémorisation active <span class="tag">Administrateur</span></h2><p>Visualise les relations entre les éléments du cours, puis mémorise-les avec la répétition espacée.</p></div></div><div class="actions"><a class="btn" href="#/carte/${m}">Ouvrir la carte mentale</a><a class="btn gris" href="#/memo/${m}">Mémorisation active${st.dues ? ` · ${st.dues} à revoir` : ''}</a></div></section>`;
  }

  return { vue, monter, memo, pourMatiere, A, essai: { index, disposer, selection } };
})();
Vues.carte = id => CarteMentale.vue(id);
Vues.memo = (id, q) => CarteMentale.memo(id, q);
