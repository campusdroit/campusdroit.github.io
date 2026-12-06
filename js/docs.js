/* Mes cours importés : les documents originaux de l’étudiant, lus et annotés dans un lecteur PDF intégré.
   Lecteur : PDF.js (Mozilla, licence Apache 2.0), hébergé sur le site dans lib/pdfjs, chargé seulement à l’ouverture d’un cours.
   Les fichiers et les annotations restent dans ce navigateur (IndexedDB), rattachés au compte. Le fichier importé n’est jamais modifié :
   les annotations sont enregistrées à part, en coordonnées relatives à la page (0 à 1000 en largeur). */
const Docs = (() => {
  const D = () => Donnees.data(), liste = () => (Donnees.compte() && D().docs || []), de = id => liste().find(x => x.id === id);
  const TYPES = { pdf: 'PDF', docx: 'Word converti en PDF', doc: 'Word converti en PDF', md: 'Markdown converti en PDF', txt: 'Texte converti en PDF' };
  const taille = n => n >= 1e6 ? (n / 1e6).toLocaleString('fr-FR', { maximumFractionDigits: 1 }) + ' Mo' : Math.max(1, Math.round(n / 1e3)) + ' Ko';
  const jour = t => new Date(t).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });

  /* ---------- Stockage : une base IndexedDB, des clés « compte|document|partie » ---------- */
  let base;
  const ouvrir = () => base ||= new Promise((ok, ko) => { const r = indexedDB.open('campusdroit-docs', 1); r.onupgradeneeded = () => r.result.createObjectStore('f'); r.onsuccess = () => ok(r.result); r.onerror = () => { base = null; ko(Error('Le stockage des documents est indisponible dans ce navigateur (navigation privée ?).')); }; });
  async function tx(mode, f) {
    const db = await ouvrir(); return new Promise((ok, ko) => { const t = db.transaction('f', mode), r = f(t.objectStore('f')); t.oncomplete = () => ok(r?.result); t.onerror = t.onabort = () => ko(/quota/i.test(t.error?.name || '') ? Error('La mémoire de ton navigateur est pleine. Supprime un ancien cours importé.') : t.error || Error('Enregistrement impossible.')); });
  }
  const cle = (id, k) => Donnees.session() + '|' + id + '|' + k;
  const lireF = (id, k) => tx('readonly', s => s.get(cle(id, k)));
  const ecrireF = (id, k, v) => tx('readwrite', s => s.put(v, cle(id, k)));
  const effacerF = id => tx('readwrite', s => ['pdf', 'orig', 'an'].forEach(k => s.delete(cle(id, k))));
  const purger = s => tx('readwrite', o => o.delete(IDBKeyRange.bound(s + '|', s + '|￿'))).catch(() => { }); // compte supprimé

  /* ---------- Conversion : Word, Markdown ou texte deviennent un PDF lisible (le fichier d’origine est gardé tel quel) ---------- */
  function versHtml(t, titre) {
    let h = `<h1>${esc(titre)}</h1>`, ul = false; const net = s => esc(s.replace(/\*\*/g, ''));
    for (const l of t.split('\n')) {
      const s = l.trim(), li = /^[-•*]\s+/.test(s); if (ul && !li) { h += '</ul>'; ul = false; } if (!s) continue;
      const m = s.match(/^(#{1,6})\s+(.*)/);
      if (m) h += m[1].length === 1 ? `<h2>${net(m[2])}</h2>` : `<h3>${net(m[2])}</h3>`;
      else if (li) { if (!ul) { h += '<ul>'; ul = true; } h += `<li>${net(s.replace(/^[-•*]\s+/, ''))}</li>`; }
      else if (/^\|.*\|$/.test(s)) h += `<p>${net(s.slice(1, -1).split('|').map(x => x.trim()).filter(Boolean).join(' — '))}</p>`;
      else h += `<p>${net(s)}</p>`;
    }
    return h + (ul ? '</ul>' : '');
  }
  async function enPdf(f, ext, titre) {
    if (ext === 'pdf') { const b = await f.arrayBuffer(); if (new TextDecoder('latin1').decode(new Uint8Array(b, 0, Math.min(1024, b.byteLength))).indexOf('%PDF') < 0) throw Error('Ce fichier n’est pas un PDF valide.'); return [b, false]; }
    const t = await Lecture.fichier(f); return [await new Blob([Pdf.creer(versHtml(t, titre))]).arrayBuffer(), true];
  }
  const nouvelId = () => 'doc-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  /* Ajoute un document. o : { cours, titre, matiere, id (pour rattacher un fichier manquant) } */
  async function ajouter(f, o = {}) {
    if (!Donnees.compte()) throw Error('Connecte-toi pour conserver tes cours.');
    const ext = (f.name.match(/\.(\w+)$/) || [])[1]?.toLowerCase();
    if (!TYPES[ext]) throw Error('Format non pris en charge : choisis un PDF, un document Word (.docx ou .doc), un fichier .md ou .txt.');
    if (f.size > 80e6) throw Error('Ce fichier dépasse 80 Mo.');
    const titre = (o.titre || f.name.replace(/\.\w+$/, '').replace(/[_]+/g, ' ')).trim().slice(0, 120) || 'Cours sans titre', id = o.id || nouvelId();
    const [pdf, conv] = await enPdf(f, ext, titre);
    await ecrireF(id, 'pdf', pdf); if (conv) await ecrireF(id, 'orig', await f.arrayBuffer());
    navigator.storage?.persist?.().catch(() => { });
    Donnees.maj(d => { const x = { id, titre, nom: f.name.slice(0, 160), type: ext, taille: f.size, date: Date.now(), cours: o.cours || '', matiere: o.matiere || '', ...(conv && { conv: 1 }) }; const y = (d.docs ||= []).find(z => z.id === id); if (y) Object.assign(y, { nom: x.nom, type: x.type, taille: x.taille, conv: x.conv }); else d.docs.unshift(x); });
    return id;
  }

  /* ---------- Sauvegarde : annotations toujours, fichiers au choix ---------- */
  const b64 = buf => new Promise(ok => { const r = new FileReader(); r.onload = () => ok(String(r.result).split(',')[1]); r.readAsDataURL(new Blob([buf])); });
  const deB64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0)).buffer;
  async function sauvegarde(fichiers) {
    const l = liste(); if (!l.length) return null; const an = {}, fi = {};
    for (const x of l) { const a = await lireF(x.id, 'an').catch(() => null); if (a) an[x.id] = a; if (fichiers) { const p = await lireF(x.id, 'pdf').catch(() => null), o = await lireF(x.id, 'orig').catch(() => null); if (p) fi[x.id] = { pdf: await b64(p), ...(o && { orig: await b64(o) }) }; } }
    return { annot: an, ...(fichiers && { fichiers: fi }) };
  }
  async function restaurer(o) {
    if (!o || typeof o !== 'object') return; const ok = id => /^doc-[a-z0-9]+$/.test(id) && de(id);
    for (const [id, a] of Object.entries(o.annot || {})) if (ok(id) && a && typeof a === 'object') await ecrireF(id, 'an', nettoyer(a));
    for (const [id, f] of Object.entries(o.fichiers || {})) if (ok(id) && typeof f?.pdf === 'string') { await ecrireF(id, 'pdf', deB64(f.pdf)); if (typeof f.orig === 'string') await ecrireF(id, 'orig', deB64(f.orig)); }
  }
  const tailleTotale = () => liste().reduce((s, x) => s + (x.taille || 0), 0);

  /* ---------- Annotations ---------- */
  const COUL = { jaune: '#ffd400', vert: '#3ccf74', bleu: '#3d8bff', rose: '#ff5fa2', rouge: '#e5322d', noir: '#1b1b1f' };
  const EP = { fin: 2.5, moyen: 5, epais: 10 }, TXT = { fin: 15, moyen: 21, epais: 30 };
  const OUTILS = [
    ['lire', 'Lire', '<path d="M5 3l13 8-6 1.5L9.5 19z"/>'],
    ['sur', 'Surligner', '<path d="M4 20h7M14 4l6 6-9 9H5v-6z"/>'],
    ['stylo', 'Écrire', '<path d="M4 20l4-1 11-11-3-3L5 16z"/>'],
    ['ligne', 'Souligner', '<path d="M6 4v7a6 6 0 0 0 12 0V4M5 20h14"/>'],
    ['ell', 'Entourer', '<ellipse cx="12" cy="12" rx="9" ry="6.5"/>'],
    ['txt', 'Texte', '<path d="M5 7V4h14v3M12 4v16M9 20h6"/>'],
    ['com', 'Commentaire', '<path d="M4 5h16v11H9l-5 4z"/>'],
    ['gomme', 'Gomme', '<path d="M8 20h12M4 15l8.5-8.5 6 6L12.5 19H8z"/>'],
  ];
  const svgI = (p, t) => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>${t ? `<span>${t}</span>` : ''}`;
  const nettoyer = a => ({ p: Object.fromEntries(Object.entries(a.p || {}).filter(([k, l]) => /^(p\d+|v[a-z0-9]+)$/.test(k) && Array.isArray(l)).map(([k, l]) => [k, l.filter(x => x && typeof x.t === 'string').slice(0, 3000)])), v: (a.v || []).filter(x => x && /^[a-z0-9]+$/.test(x.id)).map(x => ({ id: x.id, apres: Math.max(0, +x.apres || 0) })), lu: Math.max(0, +a.lu || 0), z: Math.min(4, Math.max(.5, +a.z || 1)) });
  const r1 = n => Math.round(n * 10) / 10;
  function dessin(x, i) {
    const c = COUL[x.c] || COUL.jaune, a = `data-i="${i}"`;
    if (x.t === 'sur') return `<rect ${a} x="${x.x}" y="${x.y}" width="${x.w}" height="${x.h}" fill="${c}" class="lec-surl" rx="2"/>`;
    if (x.t === 'stylo') return `<path ${a} d="M${x.pts.map(p => p.join(' ')).join(' L')}" stroke="${c}" stroke-width="${x.e}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
    if (x.t === 'ligne') return `<line ${a} x1="${x.a[0]}" y1="${x.a[1]}" x2="${x.a[2]}" y2="${x.a[3]}" stroke="${c}" stroke-width="${x.e}" stroke-linecap="round"/>`;
    if (x.t === 'ell') return `<ellipse ${a} cx="${x.x + x.w / 2}" cy="${x.y + x.h / 2}" rx="${x.w / 2}" ry="${x.h / 2}" stroke="${c}" stroke-width="${x.e}" fill="none"/>`;
    if (x.t === 'txt') return `<text ${a} x="${x.x}" y="${x.y}" font-size="${x.f}" fill="${c}" class="lec-txt">${esc(x.s).split('\n').map((l, k) => `<tspan x="${x.x}" dy="${k ? 1.25 : 0}em">${l || ' '}</tspan>`).join('')}</text>`;
    if (x.t === 'com') return `<g ${a} class="lec-com"><circle cx="${x.x}" cy="${x.y}" r="15" fill="${c}"/><path d="M${x.x - 7} ${x.y - 5}h14v8h-8l-4 3z" fill="#fff"/></g>`;
    return '';
  }
  /* Distance d’un point à une annotation, pour la gomme et la sélection */
  function touche(x, px, py, tol) {
    const seg = (ax, ay, bx, by) => { const dx = bx - ax, dy = by - ay, l = dx * dx + dy * dy, t = l ? Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / l)) : 0; return Math.hypot(px - ax - t * dx, py - ay - t * dy); };
    if (x.t === 'sur') return px >= x.x - tol && px <= x.x + x.w + tol && py >= x.y - tol && py <= x.y + x.h + tol;
    if (x.t === 'stylo') return x.pts.some((p, k) => (k ? seg(...x.pts[k - 1], ...p) : Math.hypot(px - p[0], py - p[1])) <= tol + x.e / 2);
    if (x.t === 'ligne') return seg(...x.a) <= tol + x.e / 2;
    if (x.t === 'ell') { const rx = x.w / 2 || 1, ry = x.h / 2 || 1, d = Math.hypot((px - x.x - rx) / rx, (py - x.y - ry) / ry); return Math.abs(d - 1) * Math.min(rx, ry) <= tol + x.e; }
    if (x.t === 'txt') { const n = x.s.split('\n'), w = Math.max(...n.map(l => l.length)) * x.f * .55; return px >= x.x - tol && px <= x.x + w + tol && py >= x.y - x.f - tol && py <= x.y + (n.length - 1) * x.f * 1.25 + tol; }
    if (x.t === 'com') return Math.hypot(px - x.x, py - x.y) <= 15 + tol;
    return false;
  }

  /* ---------- Lecteur ---------- */
  let pdfjs = null, V = null; // V : le document ouvert
  const charger = () => pdfjs ||= import(new URL('lib/pdfjs/pdf.min.js', location.href).href).then(m => { m.GlobalWorkerOptions.workerSrc = new URL('lib/pdfjs/pdf.worker.min.js', location.href).href; return m; }).catch(e => { pdfjs = null; throw e; });
  const RATIO_A4 = 1.4142, abs = u => new URL('lib/pdfjs/' + u, location.href).href;
  function vue(id) {
    const x = de(id); if (!x) return vide('Cours introuvable', 'Ce document n’est plus dans tes cours importés.', '<a class="btn" href="#/mes-cours?vue=docs">Mes cours importés</a>');
    const c = Object.keys(COUL), o = V?.id === id ? V : { outil: 'lire', c: 'jaune', e: 'moyen' };
    return `<div class="lec-zone" data-doc="${id}"><div class="lec-barre noprint">
      <div class="lec-ligne"><a class="btn gris petit" href="#/mes-cours?vue=docs" aria-label="Retour à Mes cours importés">←</a><strong class="lec-titre" title="${esc(x.titre)}">${esc(x.titre)}</strong>
        <div class="lec-nav"><button class="lec-b" data-d="prec" aria-label="Page précédente">‹</button><label class="lec-num"><input type="number" inputmode="numeric" min="1" value="1" data-d-page aria-label="Aller à la page"><span data-d-total>/ …</span></label><button class="lec-b" data-d="suiv" aria-label="Page suivante">›</button></div>
        <div class="lec-nav"><button class="lec-b" data-d="zm" aria-label="Dézoomer">−</button><button class="lec-b lec-pct" data-d="ajuster" title="Ajuster à la largeur">100 %</button><button class="lec-b" data-d="zp" aria-label="Zoomer">+</button></div>
        <button class="lec-b lec-txtb" data-d="plan" hidden>Plan</button><button class="lec-b lec-txtb" data-d="coms">Commentaires</button><button class="lec-b lec-txtb" data-d="vierge" title="Ajouter une page de notes après la page affichée">+ Page de notes</button><button class="lec-b lec-txtb" data-d="original">${x.conv ? 'Fichier original' : 'Télécharger'}</button></div>
      <div class="lec-ligne lec-outils" role="toolbar" aria-label="Outils d’annotation">${OUTILS.map(([k, t, p]) => `<button class="lec-o" data-d="outil" data-v="${k}" aria-pressed="${o.outil === k}" title="${t}">${svgI(p, t)}</button>`).join('')}
        <span class="lec-sep"></span>${c.map(k => `<button class="lec-coul" data-d="couleur" data-v="${k}" style="--c:${COUL[k]}" aria-label="Couleur ${k}" aria-pressed="${o.c === k}"></button>`).join('')}
        <span class="lec-sep"></span>${Object.keys(EP).map(k => `<button class="lec-ep" data-d="epaisseur" data-v="${k}" aria-pressed="${o.e === k}" aria-label="Épaisseur ${k === 'epais' ? 'épaisse' : k}"><i style="height:${EP[k] / 2 + 1}px"></i></button>`).join('')}
        <span class="lec-sep"></span><button class="lec-o" data-d="annuler" title="Annuler la dernière action">${svgI('<path d="M9 14 4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/>', 'Annuler')}</button><span class="lec-etat" data-d-etat></span></div></div>
      <div class="lec ${o.outil !== 'lire' ? 'dessin' : ''}" id="lec"><p class="lec-msg">Ouverture du document…</p></div></div>`;
  }
  async function monter(id) {
    const el = $('#lec'); if (!el) return; const garde = V?.id === id ? V : null;
    try {
      const [buf, an] = await Promise.all([lireF(id, 'pdf'), lireF(id, 'an')]);
      if (!buf) return absent(id);
      const lib = await charger(), doc = garde?.doc || await lib.getDocument({ data: new Uint8Array(buf.slice(0)), standardFontDataUrl: abs('standard_fonts/'), wasmUrl: abs('wasm/'), iccUrl: abs('iccs/'), isEvalSupported: false }).promise;
      if (!$('#lec') || $('[data-doc]')?.dataset.doc !== id) return;
      const p1 = await doc.getPage(1), v1 = p1.getViewport({ scale: 1 });
      V = { id, doc, an: nettoyer(an || {}), ratios: garde?.ratios || {}, r1: v1.height / v1.width, outil: garde?.outil || 'lire', c: garde?.c || 'jaune', e: garde?.e || 'moyen', hist: garde?.hist || [], cur: 0, vis: new Set() };
      V.z = V.an.z || 1;
      if (de(id).pages !== doc.numPages) Donnees.maj(d => { const y = d.docs.find(z => z.id === id); if (y) y.pages = doc.numPages; });
      doc.getOutline().then(o => { const b = $('[data-d="plan"]'); if (b && o?.length) { V.plan = o; b.hidden = false; } }).catch(() => { });
      construire(); aller(garde ? garde.cur : V.an.lu, true);
    } catch (e) { el.innerHTML = `<p class="lec-msg">Le document n’a pas pu être ouvert : ${esc(e.message || 'erreur inconnue')}.</p>`; }
  }
  function absent(id) {
    $('#lec').innerHTML = `<div class="carte lec-absent"><h2>Fichier absent de cet appareil</h2><p>Les informations de ce cours sont dans ton compte, mais son fichier n’est pas enregistré dans ce navigateur (sauvegarde restaurée sans les documents, ou autre appareil). Choisis à nouveau le fichier : tes annotations seront conservées.</p><label class="btn">Choisir le fichier<input type="file" hidden accept=".pdf,.docx,.doc,.md,.txt" data-d-rattacher="${id}"></label></div>`;
  }
  /* Ordre des pages : celles du PDF, avec les pages de notes insérées après la page choisie */
  const suite = () => { const S = [], N = V.doc.numPages; for (let n = 0; n <= N; n++) { if (n) S.push({ k: 'p' + n, n }); V.an.v.filter(v => v.apres === n).forEach(v => S.push({ k: 'v' + v.id, v: v.id })); } return S; };
  const largeur = () => Math.round(Math.min(($('#lec')?.clientWidth || 800) - 16, 880) * V.z);
  const ratio = s => s.n ? V.ratios[s.n] || V.r1 : RATIO_A4;
  function construire() {
    const el = $('#lec'); V.S = suite(); const w = largeur(); V.io?.disconnect();
    el.innerHTML = `<div class="lec-pages">${V.S.map((s, i) => `<div class="lec-page${s.v ? ' lec-vierge' : ''}" data-k="${s.k}" data-i="${i}" style="width:${w}px;height:${Math.round(w * ratio(s))}px">${s.n ? '<canvas width="0" height="0"></canvas>' : ''}<svg class="lec-svg" viewBox="0 0 1000 ${Math.round(1000 * ratio(s))}" preserveAspectRatio="none">${(V.an.p[s.k] || []).map(dessin).join('')}</svg></div><p class="lec-leg">${s.n ? `Page ${s.n} sur ${V.doc.numPages}` : `Page de notes <button class="lienbtn" data-d="vierge-suppr" data-v="${s.v}">Supprimer cette page</button>`}</p>`).join('')}</div>`;
    $('[data-d-total]').textContent = '/ ' + V.S.length; $('[data-d-page]').max = V.S.length; majZoom();
    V.io = new IntersectionObserver(es => es.forEach(e => { const p = e.target; if (e.isIntersecting) { V.vis.add(p); peindre(p); } else { V.vis.delete(p); liberer(p); } }), { rootMargin: '1500px 0px' });
    $$('.lec-page', el).forEach(p => V.io.observe(p));
  }
  async function peindre(p) {
    const s = V.S[+p.dataset.i]; if (!s?.n) return; const w = p.clientWidth; if (p._w === w) return; p._w = w;
    try {
      const page = await V.doc.getPage(s.n), v1 = page.getViewport({ scale: 1 }), r = v1.height / v1.width;
      if (Math.abs(r - ratio(s)) > .002) { V.ratios[s.n] = r; p.style.height = Math.round(w * r) + 'px'; p.querySelector('svg').setAttribute('viewBox', `0 0 1000 ${Math.round(1000 * r)}`); }
      let sc = w / v1.width * Math.min(devicePixelRatio || 1, 2); if (v1.width * v1.height * sc * sc > 9e6) sc = Math.sqrt(9e6 / (v1.width * v1.height)); // limite mémoire des iPad
      const vp = page.getViewport({ scale: sc }), c = document.createElement('canvas'); c.width = Math.floor(vp.width); c.height = Math.floor(vp.height);
      p._t?.cancel(); p._t = page.render({ canvasContext: c.getContext('2d'), viewport: vp }); await p._t.promise; p._t = null;
      if (p._w === w) p.querySelector('canvas').replaceWith(c); // la nouvelle image remplace l’ancienne sans clignoter
    } catch (e) { if (e?.name !== 'RenderingCancelledException') p._w = 0; }
  }
  function liberer(p) { p._t?.cancel(); p._t = null; const c = p.querySelector('canvas'); if (c && c.width) { const n = document.createElement('canvas'); n.width = n.height = 0; c.replaceWith(n); } p._w = 0; }
  const enTete = () => ($('.lec-barre')?.getBoundingClientRect().bottom || 0) + 8;
  function courante() { const pages = $$('.lec-page'), h = enTete() + 40; let i = 0; for (const p of pages) { if (p.getBoundingClientRect().top <= h) i = +p.dataset.i; else break; } return i; }
  function aller(i, sansAnim) {
    const p = $(`.lec-page[data-i="${Math.max(0, Math.min(V.S.length - 1, i | 0))}"]`); if (!p) return;
    scrollTo({ top: p.getBoundingClientRect().top + scrollY - enTete() + 2, behavior: sansAnim || Math.abs(+p.dataset.i - courante()) > 2 ? 'auto' : 'smooth' }); V.cur = +p.dataset.i; majPage();
  }
  const majPage = () => { const n = $('[data-d-page]'); if (n && document.activeElement !== n) n.value = V.cur + 1; };
  function majZoom() { const b = $('.lec-pct'); if (b) b.textContent = Math.round(V.z * 100) + ' %'; }
  function zoomer(z) {
    const i = courante(), p = $(`.lec-page[data-i="${i}"]`), f = p ? (enTete() - p.getBoundingClientRect().top) / p.offsetHeight : 0;
    V.z = Math.min(4, Math.max(.5, Math.round(z * 100) / 100)); V.an.z = V.z; const w = largeur();
    $$('.lec-page').forEach(q => { q.style.width = w + 'px'; q.style.height = Math.round(w * ratio(V.S[+q.dataset.i])) + 'px'; });
    const q = $(`.lec-page[data-i="${i}"]`); if (q) scrollTo({ top: q.getBoundingClientRect().top + scrollY - enTete() + f * q.offsetHeight });
    majZoom(); clearTimeout(V.tz); V.tz = setTimeout(() => V.vis.forEach(peindre), 180); enregistrer();
  }
  /* Enregistrement automatique, regroupé */
  function enregistrer() {
    clearTimeout(V.ts); const e = $('[data-d-etat]'); if (e) e.textContent = 'Enregistrement…';
    V.ts = setTimeout(async () => { const id = V.id, an = V.an; try { await ecrireF(id, 'an', an); if (V?.id === id) { const e2 = $('[data-d-etat]'); if (e2) e2.textContent = 'Enregistré'; } } catch (x) { toast(x.message); } }, 400);
  }
  const redessiner = k => { const s = $(`.lec-page[data-k="${k}"] svg`); if (s) s.innerHTML = (V.an.p[k] || []).map(dessin).join(''); };
  function changer(k, op, i, item, old) {
    const l = V.an.p[k] ||= [];
    if (op === 'add') l.push(item); else if (op === 'del') l.splice(i, 1); else l[i] = item;
    V.hist.push({ k, op, i: op === 'add' ? l.length - 1 : i, item, old }); if (V.hist.length > 100) V.hist.shift();
    if (!l.length) delete V.an.p[k]; redessiner(k); enregistrer();
  }
  function annuler() {
    const h = V.hist.pop(); if (!h) return toast('Rien à annuler'); const l = V.an.p[h.k] ||= [];
    if (h.op === 'add') l.splice(h.i, 1); else if (h.op === 'del') l.splice(h.i, 0, h.item); else l[h.i] = h.old;
    if (!l.length) delete V.an.p[h.k]; redessiner(h.k); enregistrer();
  }
  /* Saisie au doigt, au stylet ou à la souris */
  const point = (e, p) => { const r = p.getBoundingClientRect(), k = 1000 / r.width; return [r1((e.clientX - r.left) * k), r1((e.clientY - r.top) * k)]; };
  let G = null; // geste en cours
  function debut(e) {
    if (!V || V.outil === 'lire' || e.button > 0) return; const p = e.target.closest('.lec-page'); if (!p) return;
    e.preventDefault(); const [x, y] = point(e, p), k = p.dataset.k, svg = p.querySelector('svg');
    if (V.outil === 'gomme') { G = { p, k, gomme: 1 }; gommer(x, y); }
    else if (V.outil === 'txt' || V.outil === 'com') { G = { p, k, tap: [x, y] }; }
    else { G = { p, k, x, y, pts: [[x, y]] }; svg.insertAdjacentHTML('beforeend', '<g class="lec-live"></g>'); G.live = svg.lastChild; }
    try { p.setPointerCapture(e.pointerId); } catch { }
  }
  function forme(x, y, g = G) {
    const c = V.c, e = EP[V.e], o = { t: V.outil, c };
    if (V.outil === 'stylo') return { ...o, e, pts: g.pts };
    if (V.outil === 'ligne') { const yy = Math.abs(y - g.y) < 14 ? g.y : y; return { ...o, e, a: [g.x, g.y, x, yy] }; } // trait bien droit quand on souligne
    const b = { x: Math.min(g.x, x), y: Math.min(g.y, y), w: r1(Math.abs(x - g.x)), h: r1(Math.abs(y - g.y)) };
    return V.outil === 'sur' ? { ...o, ...b, h: Math.max(b.h, 12) } : { ...o, e, ...b };
  }
  function bouge(e) {
    if (!G) return; e.preventDefault(); const co = e.getCoalescedEvents?.(), evs = co?.length ? co : [e];
    for (const ev of evs) { const [x, y] = point(ev, G.p); if (G.gomme) gommer(x, y); else if (G.pts) { const l = G.pts.at(-1); if (V.outil !== 'stylo' || Math.hypot(x - l[0], y - l[1]) > 1.2) G.pts.push([x, y]); G.fin = [x, y]; } }
    if (G.live && G.fin) G.live.innerHTML = dessin(forme(...G.fin), -1);
  }
  function fin(e) {
    if (!G) return; const g = G; G = null; g.live?.remove();
    if (g.tap) return saisie(g.k, null, { t: V.outil, c: V.c, x: g.tap[0], y: V.outil === 'txt' ? r1(g.tap[1] + TXT[V.e] * .8) : g.tap[1], f: TXT[V.e] });
    if (g.gomme || !g.fin && V.outil !== 'stylo') return;
    const f = forme(...(g.fin || [g.x, g.y]), g);
    if (f.t === 'stylo' && f.pts.length === 1) f.pts.push([f.pts[0][0] + .1, f.pts[0][1]]);
    if ((f.t === 'sur' || f.t === 'ell') && f.w < 6 || f.t === 'ligne' && Math.hypot(f.a[2] - f.a[0], f.a[3] - f.a[1]) < 6) return;
    changer(g.k, 'add', 0, f);
  }
  function gommer(x, y) { const l = V.an.p[G.k] || []; for (let i = l.length - 1; i >= 0; i--) if (touche(l[i], x, y, 8)) { changer(G.k, 'del', i, l[i]); break; } }
  /* Texte et commentaire : saisie dans une fenêtre, puis modification ou suppression */
  function saisie(k, i, item) {
    const x = i === null ? item : V.an.p[k][i], com = x.t === 'com';
    App.dialogue(`<form class="form" data-dform="${k}" data-di="${i ?? ''}"><h2 style="margin:0">${com ? (i === null ? 'Ajouter un commentaire' : 'Commentaire') : (i === null ? 'Écrire sur la page' : 'Modifier le texte')}</h2><label class="champ">${com ? 'Ton commentaire' : 'Texte'}<textarea name="s" rows="4" maxlength="2000" required>${esc(x.s || '')}</textarea></label>
      <div class="lec-coul-l">${Object.keys(COUL).map(c => `<label class="lec-coul" style="--c:${COUL[c]}"><input type="radio" name="c" value="${c}" ${c === x.c ? 'checked' : ''} aria-label="Couleur ${c}"></label>`).join('')}</div>
      <div class="actions"><button class="btn">Enregistrer</button>${i === null ? '' : '<button type="button" class="btn danger" data-d="item-suppr">Supprimer</button>'}<button type="button" class="btn gris" data-a="fermer">Annuler</button></div></form>`);
    V.edit = { k, i, item: x }; setTimeout(() => $('#dlg textarea')?.focus(), 50);
  }
  function selection(k, i) {
    const x = V.an.p[k][i]; if (x.t === 'txt' || x.t === 'com') return saisie(k, i);
    V.edit = { k, i, item: x };
    App.dialogue(`<h2>Modifier l’annotation</h2><p>Change sa couleur ou supprime-la.</p><div class="lec-coul-l" style="margin:12px 0">${Object.keys(COUL).map(c => `<button class="lec-coul" data-d="item-couleur" data-v="${c}" style="--c:${COUL[c]}" aria-pressed="${c === x.c}" aria-label="Couleur ${c}"></button>`).join('')}</div><div class="actions"><button class="btn danger" data-d="item-suppr">Supprimer</button><button class="btn gris" data-a="fermer">Fermer</button></div>`);
  }
  function listeComs() {
    const l = V.S.flatMap((s, i) => (V.an.p[s.k] || []).map((x, j) => ({ x, i, j, s })).filter(o => o.x.t === 'com' || o.x.t === 'txt'));
    App.dialogue(`<h2>Commentaires et textes</h2>${l.length ? `<div class="suite large rv" style="margin-top:10px">${l.map(o => `<button class="lienbtn hist" data-d="aller" data-v="${o.i}"><span>${esc(o.x.s.slice(0, 140))}</span><small>${o.s.n ? 'Page ' + o.s.n : 'Page de notes'} · ${o.x.t === 'com' ? 'commentaire' : 'texte sur la page'}</small></button>`).join('')}</div>` : '<p>Aucun commentaire pour l’instant. Choisis l’outil <b>Commentaire</b>, puis touche la page à l’endroit voulu.</p>'}<div class="actions" style="margin-top:16px"><button class="btn gris" data-a="fermer">Fermer</button></div>`);
  }
  async function plan() {
    const l = []; const vu = (o, n) => o.forEach(x => { l.push([x, n]); if (n < 2 && x.items?.length) vu(x.items, n + 1); }); vu(V.plan, 0);
    V.planL = l; App.dialogue(`<h2>Plan du document</h2><div class="suite large rv" style="margin-top:10px">${l.slice(0, 300).map(([x, n], i) => `<button class="lienbtn hist" data-d="plan-aller" data-v="${i}" style="padding-left:${n * 16}px"><span>${esc(x.title)}</span></button>`).join('')}</div><div class="actions" style="margin-top:16px"><button class="btn gris" data-a="fermer">Fermer</button></div>`);
  }
  async function planAller(i) {
    try { let d = V.planL[i][0].dest; if (typeof d === 'string') d = await V.doc.getDestination(d); const n = (await V.doc.getPageIndex(d[0])) + 1; $('#dlg').close(); aller(V.S.findIndex(s => s.n === n)); } catch { toast('Ce titre ne renvoie à aucune page.'); }
  }
  function vierge() {
    const s = V.S[courante()], id = Date.now().toString(36), apres = s.n || V.an.v.find(v => 'v' + v.id === s.k)?.apres || 0;
    const j = s.v ? V.an.v.findIndex(v => v.id === s.v) + 1 : V.an.v.length; // juste après la page affichée, après les pages de notes qui la suivent déjà
    V.an.v.splice(j, 0, { id, apres }); enregistrer();
    construire(); aller(V.S.findIndex(x => x.k === 'v' + id), true); toast('Page de notes ajoutée : choisis Écrire pour y prendre des notes.');
  }

  /* ---------- Liste « Mes cours importés » (dans Mes fiches) ---------- */
  const onglets = actif => `<nav class="filtres onglets" aria-label="Mes fiches ou mes cours importés"><a class="chip" href="#/mes-cours" ${actif ? '' : 'aria-current="true"'}>Mes fiches</a><a class="chip" href="#/mes-cours?vue=docs" ${actif ? 'aria-current="true"' : ''}>Mes cours importés${liste().length ? ` (${liste().length})` : ''}</a></nav>`;
  function vueListe(q) {
    const l = liste().slice().sort((a, b) => q.get('tri') === 'titre' ? a.titre.localeCompare(b.titre, 'fr') : b.date - a.date), C = MesCours.liste(), par = {};
    l.forEach(x => { const m = x.matiere || C.find(c => c.id === x.cours)?.matiere || ''; (par[m] ||= []).push(x); });
    const mats = Object.keys(par).sort((a, b) => (a ? matiere(a)?.titre || '' : 'zz').localeCompare(b ? matiere(b)?.titre || '' : 'zz', 'fr'));
    const carte = x => { const c = C.find(y => y.id === x.cours); return `<article class="carte tuile mf doc"><a href="#/document/${x.id}"><div class="tags"><span class="tag">${TYPES[x.type] || 'PDF'}</span></div><h3>${esc(x.titre)}</h3><p>Importé le ${jour(x.date)}${x.pages ? ` · ${pluriel(x.pages, 'page')}` : ''} · ${taille(x.taille || 0)}</p></a><div class="pied">${c ? `<a href="#/fiche/${c.id}">Voir la fiche</a>` : ''}<button class="lien" data-d="renommer" data-v="${x.id}">Renommer</button><button class="lien" data-d="suppr" data-v="${x.id}">Supprimer</button></div></article>`; };
    return titre('Mes fiches', 'Tes fiches de révision d’un côté, tes cours originaux de l’autre : ouvre-les ici pour les lire, les surligner et les annoter.', `<div class="actions"><label class="btn">${ic('plus')} Ajouter un cours<input type="file" hidden accept=".pdf,.docx,.doc,.md,.txt" data-d-ajout></label><a class="btn gris" href="#/mes-cours/importer">Créer une fiche à partir d’un cours</a></div>`) + onglets(1)
      + (l.length ? `<div class="filtres"><select class="sel" data-filtre="tri" aria-label="Trier"><option value="">Importés récemment</option><option value="titre" ${q.get('tri') === 'titre' ? 'selected' : ''}>Par titre</option></select><input class="sel chj" type="search" data-juri placeholder="Chercher un cours" aria-label="Chercher un cours"></div>`
        + mats.map(m => `<section class="juris mf-mat"><h2 class="ue">${m ? esc(matiere(m)?.titre || 'Sans matière') : 'Sans matière'}</h2><div class="grille">${par[m].map(carte).join('')}</div></section>`).join('')
        + `<p class="nb" style="text-align:left">Tes cours restent dans ce navigateur, rattachés à ton compte (${taille(tailleTotale())} au total). Le fichier importé n’est jamais modifié : tes annotations sont enregistrées à part. Pense à les inclure dans ta <a href="#/parametres/donnees">sauvegarde</a>.</p>`
        : vide('Aucun cours importé', 'Ajoute un PDF, un document Word, un fichier .md ou .txt : tu pourras le lire ici, le surligner, écrire dessus et ajouter des pages de notes. Quand tu crées une fiche à partir d’un cours, le document original peut aussi être conservé ici.', `<label class="btn">${ic('plus')} Ajouter un cours<input type="file" hidden accept=".pdf,.docx,.doc,.md,.txt" data-d-ajout></label>`));
  }
  const recherche = () => liste().map(x => [x.titre, 'Mon cours importé', '#/document/' + x.id, x.nom || '']);

  /* ---------- Événements ---------- */
  const ACT = {
    prec() { aller(courante() - 1); }, suiv() { aller(courante() + 1); },
    zm() { zoomer(V.z - .25); }, zp() { zoomer(V.z + .25); }, ajuster() { zoomer(1); },
    outil(b) { V.outil = b.dataset.v; $$('[data-d="outil"]').forEach(x => x.setAttribute('aria-pressed', x === b)); $('#lec')?.classList.toggle('dessin', V.outil !== 'lire'); },
    couleur(b) { V.c = b.dataset.v; $$('[data-d="couleur"]').forEach(x => x.setAttribute('aria-pressed', x === b)); if (V.outil === 'lire' || V.outil === 'gomme') ACT.outil($('[data-d="outil"][data-v="stylo"]')); },
    epaisseur(b) { V.e = b.dataset.v; $$('[data-d="epaisseur"]').forEach(x => x.setAttribute('aria-pressed', x === b)); },
    annuler, coms: listeComs, plan, vierge,
    aller(b) { $('#dlg').close(); aller(+b.dataset.v); }, 'plan-aller'(b) { planAller(+b.dataset.v); },
    'vierge-suppr'(b) { App.dialogue(`<h2>Supprimer cette page de notes ?</h2><p>Ce que tu y as écrit sera effacé. Cette action est irréversible.</p><div class="actions" style="margin-top:18px"><button class="btn danger" data-d="vierge-oui" data-v="${b.dataset.v}">Supprimer la page</button><button class="btn gris" data-a="fermer">Annuler</button></div>`); },
    'vierge-oui'(b) { const v = b.dataset.v, i = courante(); V.an.v = V.an.v.filter(x => x.id !== v); delete V.an.p['v' + v]; V.hist = V.hist.filter(h => h.k !== 'v' + v); $('#dlg').close(); enregistrer(); construire(); aller(Math.min(i, V.S.length - 1), true); toast('Page de notes supprimée'); },
    'item-couleur'(b) { const { k, i, item } = V.edit; changer(k, 'mod', i, { ...item, c: b.dataset.v }, item); $('#dlg').close(); },
    'item-suppr'() { const { k, i, item } = V.edit; if (i !== null && i !== '') changer(k, 'del', +i, item); $('#dlg').close(); },
    async original(b) { const id = b.dataset.v || V?.id, x = de(id), o = await lireF(id, 'orig').catch(() => null) || await lireF(id, 'pdf').catch(() => null); if (!o) return toast('Fichier absent de cet appareil.'); Fichier.enregistrer(new Blob([o], { type: x.conv ? 'application/octet-stream' : 'application/pdf' }), x.conv ? x.nom : x.titre.replace(/[\\/:*?"<>|]/g, '-') + '.pdf', x.titre); },
    renommer(b) { const x = de(b.dataset.v); App.dialogue(`<form class="form" data-dform="renommer" data-di="${x.id}"><h2 style="margin:0">Renommer le cours</h2><label class="champ">Nom<input name="s" required maxlength="120" value="${esc(x.titre)}"></label><div class="actions"><button class="btn">Enregistrer</button><button type="button" class="btn gris" data-a="fermer">Annuler</button></div></form>`); },
    suppr(b) { const x = de(b.dataset.v); App.dialogue(`<h2>Supprimer « ${esc(x.titre)} » ?</h2><p>Le document, ses annotations et ses pages de notes seront effacés de cet appareil. Cette action est irréversible.${x.cours ? ' La fiche créée à partir de ce cours n’est pas supprimée.' : ''}</p><div class="actions" style="margin-top:18px"><button class="btn danger" data-d="suppr-oui" data-v="${x.id}">Supprimer le cours</button><button class="btn gris" data-a="fermer">Annuler</button></div>`); },
    async 'suppr-oui'(b) { const id = b.dataset.v; await effacerF(id).catch(() => { }); Donnees.maj(d => { d.docs = (d.docs || []).filter(x => x.id !== id); }); if (V?.id === id) V = null; $('#dlg').close(); toast('Cours supprimé'); App.rendre(); },
  };
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-d]'); if (b && ACT[b.dataset.d] && !b.matches('input')) { e.preventDefault(); return ACT[b.dataset.d](b); }
    if (!V || V.outil !== 'lire') return; const p = e.target.closest('.lec-page'); if (!p) return; // en lecture, toucher une annotation la modifie
    const [x, y] = point(e, p), l = V.an.p[p.dataset.k] || []; for (let i = l.length - 1; i >= 0; i--) if (touche(l[i], x, y, 6)) return selection(p.dataset.k, i);
  });
  document.addEventListener('pointerdown', debut, { passive: false });
  document.addEventListener('pointermove', e => G && bouge(e), { passive: false });
  document.addEventListener('pointerup', e => G && fin(e)); document.addEventListener('pointercancel', () => { G?.live?.remove(); G = null; });
  document.addEventListener('submit', e => {
    const f = e.target.closest('[data-dform]'); if (!f) return; e.preventDefault(); const v = Object.fromEntries(new FormData(f)), s = String(v.s || '').trim(); if (!s) return;
    if (f.dataset.dform === 'renommer') { Donnees.maj(d => { const x = d.docs.find(y => y.id === f.dataset.di); if (x) x.titre = s.slice(0, 120); }); $('#dlg').close(); toast('Cours renommé'); return App.rendre(); }
    const { k, i, item } = V.edit, n = { ...item, s: s.slice(0, 2000), c: COUL[v.c] ? v.c : item.c }; $('#dlg').close();
    i === null || i === '' ? changer(k, 'add', 0, n) : changer(k, 'mod', +i, n, item);
  });
  document.addEventListener('change', async e => {
    const t = e.target; if (!('dAjout' in t.dataset || 'dRattacher' in t.dataset) || !t.files[0]) return;
    const f = t.files[0], id = t.dataset.dRattacher; t.value = ''; toast(id ? 'Enregistrement du fichier…' : 'Import du cours…');
    try { const n = await ajouter(f, id ? { id, titre: de(id)?.titre } : {}); if (id) { V = null; App.rendre(); } else location.hash = '#/document/' + n; toast(id ? 'Fichier retrouvé' : 'Cours ajouté à Mes cours importés'); } catch (x) { toast(x.message); }
  });
  document.addEventListener('change', e => { if ('dPage' in e.target.dataset && V) aller(+e.target.value - 1); });
  document.addEventListener('keydown', e => { if ('dPage' in e.target.dataset && e.key === 'Enter') { e.preventDefault(); e.target.blur(); aller(+e.target.value - 1); } });
  addEventListener('scroll', () => { if (!V || !$('#lec') || V.rs) return; V.rs = requestAnimationFrame(() => { V.rs = 0; const i = courante(); if (i !== V.cur) { V.cur = i; majPage(); if (V.an.lu !== i) { V.an.lu = i; clearTimeout(V.tl); V.tl = setTimeout(enregistrer, 1500); } } }); }, { passive: true });
  addEventListener('wheel', e => { if (V && $('#lec') && (e.ctrlKey || e.metaKey) && e.target.closest('#lec')) { e.preventDefault(); zoomer(V.z * (e.deltaY < 0 ? 1.1 : 1 / 1.1)); } }, { passive: false });
  addEventListener('hashchange', () => { if (V && !location.hash.startsWith('#/document/' + V.id)) { clearTimeout(V.ts); ecrireF(V.id, 'an', V.an).catch(() => { }); V.io?.disconnect(); V.doc?.destroy?.(); V = null; } });
  addEventListener('resize', () => { if (V && $('#lec')) { clearTimeout(V.tr); V.tr = setTimeout(() => zoomer(V.z), 200); } });

  return { vue, monter, vueListe, onglets, ajouter, liste, recherche, sauvegarde, restaurer, purger, tailleTotale, taille };
})();
Vues.document = id => Docs.vue(id);
