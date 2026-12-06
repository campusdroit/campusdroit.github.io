/* Fiches rédigées : un traitement de texte dans CampusDroit.
   Chaque fiche est rangée dans le compte de l’étudiant (Donnees, clé « redigees »), jamais sur un serveur.
   Le contenu est du HTML nettoyé à chaque enregistrement et à chaque affichage : seules les balises et les styles utiles sont gardés. */
const Redaction = (() => {
  /* ---------- Nettoyage du HTML ---------- */
  const GARDER = new Set(['P', 'BR', 'H2', 'H3', 'H4', 'STRONG', 'B', 'EM', 'I', 'U', 'S', 'STRIKE', 'SPAN', 'MARK', 'UL', 'OL', 'LI', 'TABLE', 'THEAD', 'TBODY', 'TR', 'TH', 'TD', 'BLOCKQUOTE', 'DIV', 'A', 'IMG', 'HR', 'SUB', 'SUP']);
  const JETER = new Set(['SCRIPT', 'STYLE', 'IFRAME', 'OBJECT', 'EMBED', 'NOSCRIPT', 'TEMPLATE', 'SVG', 'MATH', 'FORM', 'INPUT', 'BUTTON', 'SELECT', 'TEXTAREA', 'LINK', 'META', 'HEAD', 'TITLE', 'VIDEO', 'AUDIO', 'CANVAS']);
  const STYLES = ['color', 'background-color', 'font-family', 'font-size', 'font-weight', 'font-style', 'text-decoration-line', 'text-align', 'margin-left', 'width'];
  const TAILLES = { 1: 'x-small', 2: 'small', 3: 'medium', 4: 'large', 5: 'x-large', 6: 'xx-large', 7: 'xxx-large' };
  const ENCADRES = ['info', 'attention', 'retenir'];
  function propre(html) {
    const src = new DOMParser().parseFromString(`<body>${html || ''}</body>`, 'text/html').body, doc = document.implementation.createHTMLDocument(''), out = doc.createElement('div');
    const copier = (n, dest) => {
      for (const x of [...n.childNodes]) {
        if (x.nodeType === 3) { dest.append(doc.createTextNode(x.data)); continue; }
        if (x.nodeType !== 1 || JETER.has(x.tagName)) continue;
        let t = x.tagName; if (t === 'H1') t = 'H2'; if (t === 'H5' || t === 'H6') t = 'H4'; if (t === 'FONT') t = 'SPAN';
        if (!GARDER.has(t)) { copier(x, dest); continue; }
        if ((t === 'A' && !/^(https?:|mailto:|#\/[\w/?=&-]+$)/i.test(x.getAttribute('href') || '')) || (t === 'DIV' && !x.classList.contains('encadre') && !x.getAttribute('style'))) { copier(x, dest); continue; } // lien interne ou bloc neutre : on garde le texte
        const e = doc.createElement(t), st = [];
        for (const p of STYLES) {
          const v = x.style?.getPropertyValue(p); if (!v || /url\(|expression|javascript|[<>"]/i.test(v)) continue;
          if (p === 'width' && !(t === 'IMG' && /^\d{1,3}(\.\d+)?%$/.test(v))) continue;
          if (p === 'margin-left' && !/^\d{1,3}px$/.test(v)) continue;
          st.push(`${p}:${v}`);
        }
        if (x.tagName === 'FONT') { const f = x.getAttribute('face'), c = x.getAttribute('color'), s = x.getAttribute('size'); if (f && !/[<>"(]/.test(f)) st.push(`font-family:${f}`); if (c && /^#?[\w]+$/.test(c)) st.push(`color:${c}`); if (TAILLES[s]) st.push(`font-size:${TAILLES[s]}`); }
        if (st.length) e.setAttribute('style', st.join(';'));
        if (t === 'A') { const h = x.getAttribute('href') || ''; if (/^#\/[\w/?=&-]+$/.test(h)) e.setAttribute('href', h); else if (/^(https?:|mailto:)/i.test(h)) { e.setAttribute('href', h); e.setAttribute('target', '_blank'); e.setAttribute('rel', 'noopener noreferrer'); } }
        if (t === 'IMG') { const s = x.getAttribute('src') || ''; if (!/^data:image\/(png|jpe?g|gif|webp);base64,[\w+/=]+$/.test(s)) continue; e.setAttribute('src', s); e.setAttribute('alt', (x.getAttribute('alt') || '').slice(0, 200)); }
        if (t === 'DIV') { const c = ENCADRES.find(k => x.classList.contains(k)); if (x.classList.contains('encadre')) e.className = 'encadre' + (c ? ' ' + c : ''); }
        if (t === 'TD' || t === 'TH') for (const a of ['colspan', 'rowspan']) { const v = +x.getAttribute(a); if (v > 1 && v < 50) e.setAttribute(a, v); }
        copier(x, e); dest.append(e);
      }
    };
    copier(src, out); return out.innerHTML;
  }
  const texte = h => new DOMParser().parseFromString(`<body>${String(h || "").replace(/<\/(p|h[1-6]|li|td|th|div|blockquote)>|<br\s*\/?>/gi, "$& ")}</body>`, 'text/html').body.textContent.replace(/\s+/g, ' ').trim();

  /* ---------- Données ---------- */
  const liste = () => (Donnees.compte() && Donnees.data().redigees || []);
  const de = id => liste().find(f => f.id === id);
  const nouvelId = () => 'redac-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const quand = t => { const d = new Date(t), j = new Date(); return d.toDateString() === j.toDateString() ? 'aujourd’hui à ' + d.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }) : 'le ' + d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: d.getFullYear() === j.getFullYear() ? undefined : 'numeric' }); };
  function creer(matiere, base) {
    const id = nouvelId(), t = Date.now(), m = CD.matieres.some(x => x.id === matiere) ? matiere : Parcours.matieres()[0]?.id || CD.matieres[0].id;
    const f = base ? { ...base, id, titre: (base.titre + ' (copie)').slice(0, 120), cree: t, maj: t } : { id, titre: 'Nouvelle fiche', matiere: m, html: '', cree: t, maj: t };
    if (!Donnees.maj(d => { (d.redigees ||= []).unshift(f); })) throw Error('La mémoire de ton navigateur est pleine. Supprime une ancienne fiche ou une image.');
    return f;
  }

  /* ---------- Versions et corbeille ---------- */
  const VMAX = 10, VPAS = 10 * 60e3, VTAILLE = 300e3; // les fiches très lourdes (images) ne gardent pas d’anciennes versions
  function versionner(f, force) {
    if (!texte(f.html) || f.html.length > VTAILLE) return; const v = f.v ||= [];
    if (!force && v.length && Date.now() - (v.at(-1).cree || 0) < VPAS) return;
    v.push({ t: f.maj || Date.now(), titre: f.titre, html: f.html, cree: Date.now() }); if (v.length > VMAX) v.splice(0, v.length - VMAX);
  }
  const corbeille = () => (Donnees.compte() && Donnees.data().corbeille || []).filter(f => f.sup > Date.now() - 30 * 864e5);

  /* ---------- Enregistrement automatique ---------- */
  let attente = null, minuterie = 0, etat = 'ok', V = null; // V : l’éditeur affiché
  const ETATS = { ok: ['Enregistré', 'ok'], encours: ['Enregistrement…', 'encours'], erreur: ['Non enregistré : mémoire pleine', 'erreur'] };
  function afficherEtat() { const z = $('#redac-etat'); if (!z) return; const f = V && de(V.id), [t, c] = ETATS[etat]; z.className = 'redac-etat ' + c; z.innerHTML = `<span></span>${etat === 'ok' && f ? `Enregistré ${quand(f.maj)}` : t}`; }
  function noter(champs) { // garde les changements en mémoire, puis les écrit peu après
    if (!V) return; attente = { id: V.id, ...(attente?.id === V.id ? attente : {}), ...champs }; etat = 'encours'; afficherEtat();
    clearTimeout(minuterie); minuterie = setTimeout(enregistrer, 600);
  }
  function enregistrer() {
    clearTimeout(minuterie); if (!attente) return true; const a = attente; attente = null;
    const ok = Donnees.maj(d => { const f = (d.redigees || []).find(x => x.id === a.id); if (!f) return; if ('html' in a) { const h = propre(a.html); if (h !== f.html) { versionner(f); f.html = h; } } if ('titre' in a) f.titre = String(a.titre).trim().slice(0, 120) || 'Sans titre'; if ('matiere' in a && CD.matieres.some(m => m.id === a.matiere)) f.matiere = a.matiere; f.maj = Date.now(); });
    if (!ok) { attente = { ...a, ...(attente || {}) }; etat = 'erreur'; afficherEtat(); toast('Ta fiche n’a pas pu être enregistrée : la mémoire du navigateur est pleine. Retire une image ou une ancienne fiche.'); return false; }
    etat = 'ok'; afficherEtat(); return true;
  }
  addEventListener('pagehide', enregistrer);
  document.addEventListener('visibilitychange', () => { if (document.hidden) enregistrer(); });
  addEventListener('hashchange', enregistrer, true);
  addEventListener('beforeunload', e => { if (attente && !enregistrer()) e.preventDefault(); });

  /* ---------- Barre d’outils ---------- */
  const P = {
    annuler: '<path d="M9 14 4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/>', retablir: '<path d="m15 14 5-5-5-5"/><path d="M20 9H9a5 5 0 0 0 0 10h3"/>',
    gauche: '<path d="M4 6h16M4 10h10M4 14h16M4 18h10"/>', centre: '<path d="M4 6h16M7 10h10M4 14h16M7 18h10"/>', droite: '<path d="M4 6h16M10 10h10M4 14h16M10 18h10"/>', justifie: '<path d="M4 6h16M4 10h16M4 14h16M4 18h16"/>',
    puces: '<circle cx="5" cy="7" r="1.200" fill="currentColor"/><circle cx="5" cy="12" r="1.200" fill="currentColor"/><circle cx="5" cy="17" r="1.200" fill="currentColor"/><path d="M9 7h11M9 12h11M9 17h11"/>',
    numeros: '<path d="M9 7h11M9 12h11M9 17h11M4 5.500h1.500V9M4 9h3M4 14.500a1.500 1.500 0 1 1 2.300 1.300L4 18.500h3"/>',
    moins: '<path d="M11 6h9M11 12h9M11 18h9M7 9l-3 3 3 3"/>', plus: '<path d="M11 6h9M11 12h9M11 18h9M4 9l3 3-3 3"/>',
    lien: '<path d="M10 14a4 4 0 0 0 5.700.300l3-3a4 4 0 0 0-5.700-5.700l-1.500 1.500"/><path d="M14 10a4 4 0 0 0-5.700-.300l-3 3a4 4 0 0 0 5.700 5.700l1.500-1.500"/>',
    image: '<rect x="3.500" y="4.500" width="17" height="15" rx="2"/><circle cx="9" cy="10" r="1.700"/><path d="m4 18 5-5 4 4 3-3 4 4"/>',
    tableau: '<rect x="3.500" y="4.500" width="17" height="15" rx="2"/><path d="M3.500 10h17M3.500 15h17M10 4.500v15"/>',
    encadre: '<rect x="3.500" y="5" width="17" height="14" rx="2.500"/><path d="M7.500 10h9M7.500 14h6"/>',
    citation: '<path d="M7 7H4.500v5H8v-1.500c0 1.800-1 3-3 3.500M16 7h-2.500v5H17v-1.500c0 1.800-1 3-3 3.500"/>',
    ligne: '<path d="M4 12h16"/>', effacer: '<path d="M6 5h12M12 5 9 19M15 13l5 5M20 13l-5 5"/>',
    texte: '<path d="M6 19 11.500 5h1L18 19M8 14h8"/>', surligner: '<path d="m14 5 5 5-8 8H6v-5z"/><path d="M4 21h16"/>',
  };
  const svg = n => `<svg viewBox="0 0 24 24" aria-hidden="true">${P[n]}</svg>`;
  const bt = (cmd, titre, corps, extra = '') => `<button type="button" class="rb" data-ed="${cmd}" aria-label="${titre}" data-bulle="${titre}" ${extra}>${corps}</button>`;
  const POLICES = [['', 'Police du site'], ['Arial, Helvetica, sans-serif', 'Arial'], ['Georgia, serif', 'Georgia'], ['"Times New Roman", Times, serif', 'Times New Roman'], ['Verdana, Geneva, sans-serif', 'Verdana'], ['"Trebuchet MS", sans-serif', 'Trebuchet'], ['"Courier New", Courier, monospace', 'Courier New']];
  const TAILLE_TXT = [[1, '10'], [2, '13'], [3, '16'], [4, '18'], [5, '24'], [6, '32'], [7, '48']];
  const BLOCS = [['p', 'Texte normal'], ['h2', 'Titre 1'], ['h3', 'Titre 2'], ['h4', 'Titre 3'], ['blockquote', 'Citation']];
  const COULEURS = ['#1d1d1f', '#5f6368', '#c5221f', '#e8710a', '#b8860b', '#188038', '#1a73e8', '#1f3fae', '#9334e6', '#d01884'];
  const FONDS = ['#fff59d', '#ffd8a8', '#ffc9c9', '#c3fae8', '#d0ebff', '#e5dbff', '#f1f3f5'];
  const palette = (cmd, l, aucun) => `<div class="rpop" data-pop="${cmd}" hidden role="dialog" aria-label="${aucun}"><div class="rcoul">${l.map(c => `<button type="button" data-ed="${cmd}" data-v="${c}" style="background:${c}" aria-label="${c}"></button>`).join('')}</div><button type="button" class="btn gris petit" data-ed="${cmd}" data-v="">${aucun}</button></div>`;
  const barre = () => `<div class="rbarre" role="toolbar" aria-label="Mise en forme"><div class="rgr">
      ${bt('undo', 'Annuler', svg('annuler'))}${bt('redo', 'Rétablir', svg('retablir'))}</div><div class="rgr">
      <select class="rsel" data-ed-sel="bloc" aria-label="Style du paragraphe">${BLOCS.map(([v, t]) => `<option value="${v}">${t}</option>`).join('')}</select>
      <select class="rsel" data-ed-sel="police" aria-label="Police">${POLICES.map(([v, t]) => `<option value='${v}'>${t}</option>`).join('')}</select>
      <select class="rsel court" data-ed-sel="taille" aria-label="Taille du texte">${TAILLE_TXT.map(([v, t]) => `<option value="${v}"${v === 3 ? ' selected' : ''}>${t}</option>`).join('')}</select></div><div class="rgr">
      ${bt('bold', 'Gras', '<b>G</b>')}${bt('italic', 'Italique', '<i>I</i>')}${bt('underline', 'Souligné', '<u>S</u>')}${bt('strikeThrough', 'Barré', '<s>B</s>')}
      ${bt('pop-couleur', 'Couleur du texte', `${svg('texte')}<i class="rtrait" data-trait="couleur"></i>`, 'aria-haspopup="true"')}${bt('pop-fond', 'Surlignage', `${svg('surligner')}<i class="rtrait" data-trait="fond" style="background:#fff59d"></i>`, 'aria-haspopup="true"')}</div><div class="rgr">
      ${bt('justifyLeft', 'Aligner à gauche', svg('gauche'))}${bt('justifyCenter', 'Centrer', svg('centre'))}${bt('justifyRight', 'Aligner à droite', svg('droite'))}${bt('justifyFull', 'Justifier', svg('justifie'))}</div><div class="rgr">
      ${bt('insertUnorderedList', 'Liste à puces', svg('puces'))}${bt('insertOrderedList', 'Liste numérotée', svg('numeros'))}${bt('outdent', 'Diminuer le retrait', svg('moins'))}${bt('indent', 'Augmenter le retrait', svg('plus'))}</div><div class="rgr">
      ${bt('citation', 'Citation', svg('citation'))}${bt('pop-encadre', 'Encadré', svg('encadre'), 'aria-haspopup="true"')}${bt('pop-tableau', 'Tableau', svg('tableau'), 'aria-haspopup="true"')}${bt('pop-lien', 'Lien', svg('lien'), 'aria-haspopup="true"')}${bt('image', 'Image', svg('image'))}${bt('insertHorizontalRule', 'Ligne de séparation', svg('ligne'))}${bt('removeFormat', 'Effacer la mise en forme', svg('effacer'))}</div>
      <div class="rgr rctx" data-ctx="table" hidden><span>Tableau</span>${bt('t-ligne', 'Ajouter une ligne', '+ Ligne')}${bt('t-col', 'Ajouter une colonne', '+ Colonne')}${bt('t-sligne', 'Supprimer la ligne', '− Ligne')}${bt('t-scol', 'Supprimer la colonne', '− Colonne')}${bt('t-suppr', 'Supprimer le tableau', 'Supprimer')}</div>
      <div class="rgr rctx" data-ctx="image" hidden><span>Image</span>${bt('i-33', 'Petite', 'Petite')}${bt('i-60', 'Moyenne', 'Moyenne')}${bt('i-100', 'Pleine largeur', 'Pleine largeur')}${bt('i-suppr', 'Supprimer l’image', 'Supprimer')}</div>
      ${palette('couleur', COULEURS, 'Couleur automatique')}${palette('fond', FONDS, 'Sans surlignage')}
      <div class="rpop" data-pop="encadre" hidden>${[['info', 'Définition ou information'], ['retenir', 'À retenir'], ['attention', 'Attention, piège']].map(([k, t]) => `<button type="button" class="renc ${k}" data-ed="encadre" data-v="${k}">${t}</button>`).join('')}</div>
      <div class="rpop" data-pop="tableau" hidden><div class="duo"><label class="champ">Lignes<input type="number" min="1" max="30" value="3" data-tab="l"></label><label class="champ">Colonnes<input type="number" min="1" max="10" value="3" data-tab="c"></label></div><label class="rcase"><input type="checkbox" data-tab="t" checked> Première ligne en en-tête</label><button type="button" class="btn petit" data-ed="tableau">Insérer le tableau</button></div>
      <div class="rpop" data-pop="lien" hidden><label class="champ">Adresse du lien<input type="url" inputmode="url" placeholder="https://www.legifrance.gouv.fr/…" data-lien></label><div class="actions"><button type="button" class="btn petit" data-ed="lien">Ajouter le lien</button><button type="button" class="btn gris petit" data-ed="unlink">Retirer le lien</button></div></div>
      <input type="file" accept="image/*" data-ed-image hidden></div>`;

  /* ---------- Sélection : on la garde quand l’étudiant touche la barre ---------- */
  let plage = null;
  const zone = () => $('#redac-doc');
  const dans = n => { const z = zone(); return z && n && z.contains(n.nodeType === 1 ? n : n.parentNode); };
  document.addEventListener('selectionchange', () => { const s = getSelection(); if (s.rangeCount && dans(s.anchorNode)) { plage = s.getRangeAt(0).cloneRange(); majBarre(); } });
  function restaurer() { // la sélection reste celle du texte si elle y est encore ; sinon on reprend la dernière connue
    const z = zone(); if (!z) return; const s = getSelection(), ici = s.rangeCount && dans(s.anchorNode); z.focus({ preventScroll: true });
    if (!ici && plage && dans(plage.startContainer)) { s.removeAllRanges(); s.addRange(plage); }
    document.execCommand('defaultParagraphSeparator', false, 'p');
  }
  const NIV = /^(UL|OL|TABLE|DIV|BLOCKQUOTE|H[1-6]|P|HR)$/;
  const aplatir = () => {
    const z = zone(); if (!z) return;
    $$('p', z).forEach(p => {
      if (![...p.children].some(e => NIV.test(e.tagName))) return;
      let cour = null;
      [...p.childNodes].forEach(n => {
        if (n.nodeType === 1 && NIV.test(n.tagName)) { cour = null; p.before(n); }
        else if (n.nodeType === 3 && !n.textContent.trim() && !cour) n.remove();
        else { if (!cour) { cour = document.createElement('p'); p.before(cour); } cour.append(n); }
      });
      p.remove();
    });
  };
  const cmd = (c, v = null) => { restaurer(); document.execCommand('styleWithCSS', false, true); const ok = document.execCommand(c, false, v); if (/List|indent|outdent/.test(c)) aplatir(); change(); majBarre(); return ok; };
  const inserer = h => { restaurer(); document.execCommand('insertHTML', false, h); change(); };
  const blocDe = n => { let e = n?.nodeType === 1 ? n : n?.parentNode; while (e && e !== zone()) { if (/^(P|H2|H3|H4|BLOCKQUOTE|LI|TD|TH|DIV)$/.test(e.tagName)) return e; e = e.parentNode; } return null; };
  const ancetre = (n, sel) => { const e = n?.nodeType === 1 ? n : n?.parentNode; const r = e?.closest?.(sel); return r && zone()?.contains(r) ? r : null; };
  let image = null;
  function majBarre() {
    const b = $('.rbarre'), z = zone(); if (!b || !z) return; const s = getSelection(), n = s.rangeCount && dans(s.anchorNode) ? s.anchorNode : null;
    for (const k of ['bold', 'italic', 'underline', 'strikeThrough', 'justifyLeft', 'justifyCenter', 'justifyRight', 'justifyFull', 'insertUnorderedList', 'insertOrderedList']) { const x = $(`[data-ed="${k}"]`, b); if (x) { let v = false; try { v = n && document.queryCommandState(k); } catch { } x.setAttribute('aria-pressed', !!v); } }
    if (!n) return; const e = n.nodeType === 1 ? n : n.parentNode, cs = getComputedStyle(e);
    const bl = ancetre(n, 'h2,h3,h4,blockquote'); $('[data-ed-sel=bloc]', b).value = bl ? bl.tagName.toLowerCase() : 'p';
$(`[data-ed="citation"]`, b).setAttribute('aria-pressed', !!ancetre(n, 'blockquote'));
    const f = cs.fontFamily.split(',')[0].replace(/["']/g, '').trim().toLowerCase(), po = POLICES.find(([v]) => v && v.split(',')[0].replace(/["']/g, '').toLowerCase() === f); $('[data-ed-sel=police]', b).value = po ? po[0] : '';
    const px = parseFloat(cs.fontSize), base = parseFloat(getComputedStyle(z).fontSize) / 16; $('[data-ed-sel=taille]', b).value = TAILLE_TXT.reduce((a, [v, t]) => Math.abs(t * base - px) < Math.abs(a[1] * base - px) ? [v, t] : a)[0];
    $('[data-trait=couleur]', b).style.background = cs.color;
    $('[data-ctx=table]', b).hidden = !ancetre(n, 'table'); $('[data-ctx=image]', b).hidden = !image;
  }
  const fermerPops = () => $$('.rpop').forEach(p => { p.hidden = true; });
  function ouvrirPop(nom, bouton) {
    const p = $(`[data-pop="${nom}"]`), ouvert = !p.hidden; fermerPops(); if (ouvert) return;
    p.hidden = false; const r = bouton.getBoundingClientRect(), w = p.offsetWidth; p.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left)) + 'px'; p.style.top = (r.bottom + 6) + 'px';
    if (nom === 'lien') { const a = plage && ancetre(plage.startContainer, 'a'); const i = $('[data-lien]', p); i.value = a?.getAttribute('href') || ''; setTimeout(() => i.focus(), 30); }
  }

  /* ---------- Tableaux, images, encadrés ---------- */
  const haut = n => { const z = zone(); let e = n?.nodeType === 1 ? n : n?.parentNode; while (e && e.parentNode !== z) e = e.parentNode; return e && e !== z ? e : null; };
  const videBloc = b => b && !b.textContent.trim() && !b.querySelector('img,table,hr');
  function curseur(n, fin) { const r = document.createRange(); r.selectNodeContents(n); r.collapse(!fin); const s = getSelection(); s.removeAllRanges(); s.addRange(r); plage = r.cloneRange(); }
  function poserBloc(el, cible) { // place le bloc à la place d’un paragraphe vide, sinon après le paragraphe courant
    const z = zone(), s = getSelection(), b = haut(s.rangeCount ? s.getRangeAt(0).startContainer : null);
    if (videBloc(b)) b.replaceWith(el); else if (b) b.after(el); else z.append(el);
    if (!el.nextElementSibling) { const p = document.createElement('p'); p.innerHTML = '<br>'; el.after(p); }
    curseur(cible || el, true); change(); majBarre();
  }
  function tableau(l, c, tete) {
    restaurer(); const t = document.createElement('table'), ligne = (k, x) => `<tr>${Array.from({ length: c }, () => `<${k}>${x}</${k}>`).join('')}</tr>`;
    t.innerHTML = `${tete ? `<thead>${ligne('th', '<br>')}</thead>` : ''}<tbody>${Array.from({ length: Math.max(1, tete ? l - 1 : l) }, () => ligne('td', '<br>')).join('')}</tbody>`;
    poserBloc(t, t.querySelector('th,td'));
  }
  function encadre(v) {
    restaurer(); const d = document.createElement('div'), s = getSelection(), r = s.rangeCount && s.getRangeAt(0); d.className = 'encadre ' + v;
    if (r && !r.collapsed) { const a = haut(r.startContainer), b = haut(r.endContainer); if (a && b) { const l = []; for (let n = a; n; n = n.nextElementSibling) { l.push(n); if (n === b) break; } a.before(d); d.append(...l); if (!d.nextElementSibling) { const p = document.createElement('p'); p.innerHTML = '<br>'; d.after(p); } curseur(d, true); change(); return majBarre(); } }
    const p = document.createElement('p'), et = document.createElement('strong'), tx = document.createTextNode('\u00a0'); et.textContent = { info: 'Définition :', retenir: 'À retenir :', attention: 'Attention :' }[v]; p.append(et, tx); d.append(p); poserBloc(d, tx);
  }
  function opTableau(o) {
    const c = plage && ancetre(plage.startContainer, 'td,th'), t = c?.closest('table'); if (!t) return;
    const tr = c.parentNode, i = [...tr.children].indexOf(c);
    if (o === 't-ligne') { const n = document.createElement('tr'); [...tr.children].forEach(() => { const d = document.createElement('td'); d.innerHTML = '<br>'; n.append(d); }); (tr.parentNode.tagName === 'THEAD' ? (t.tBodies[0] || t.createTBody()).prepend(n) : tr.after(n)); }
    if (o === 't-col') [...t.rows].forEach(r => { const ref = r.children[i], d = document.createElement(ref?.tagName === 'TH' ? 'th' : 'td'); d.innerHTML = '<br>'; ref ? ref.after(d) : r.append(d); });
    if (o === 't-sligne') { tr.remove(); if (!t.rows.length) t.remove(); }
    if (o === 't-scol') { [...t.rows].forEach(r => r.children[i]?.remove()); if (!t.rows[0]?.children.length) t.remove(); }
    if (o === 't-suppr') t.remove();
    plage = null; change(); majBarre();
  }
  async function ajouterImage(fichier) {
    if (!fichier || !fichier.type.startsWith('image/')) return toast('Choisis une image.');
    const url = URL.createObjectURL(fichier); try {
      const img = await new Promise((ok, ko) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ko(Error('Image illisible.')); i.src = url; });
      const k = Math.min(1, 1200 / Math.max(img.naturalWidth, img.naturalHeight)), cv = document.createElement('canvas'); cv.width = Math.round(img.naturalWidth * k); cv.height = Math.round(img.naturalHeight * k);
      const g = cv.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, cv.width, cv.height); g.drawImage(img, 0, 0, cv.width, cv.height);
      const d = cv.toDataURL('image/jpeg', .82); if (d.length > 900000) return toast('Cette image est trop lourde. Choisis une image plus petite.');
      inserer(`<img src="${d}" alt="" style="width:100%">`); toast('Image ajoutée');
    } catch (e) { toast(e.message); } finally { URL.revokeObjectURL(url); }
  }

  /* ---------- Actions de la barre ---------- */
  function action(b) {
    const c = b.dataset.ed, v = b.dataset.v;
    if (c.startsWith('pop-')) return ouvrirPop(c.slice(4), b);
    fermerPops();
    if (c === 'couleur') return cmd('foreColor', v || '#1d1d1f');
    if (c === 'fond') { $('[data-trait=fond]').style.background = v || 'transparent'; restaurer(); document.execCommand('styleWithCSS', false, true); if (!document.execCommand('hiliteColor', false, v || 'transparent')) document.execCommand('backColor', false, v || 'transparent'); return change(); }
    if (c === 'citation') { const q = plage && ancetre(plage.startContainer, 'blockquote'); return cmd('formatBlock', q ? '<p>' : '<blockquote>'); }
    if (c === 'encadre') return encadre(v);
    if (c === 'tableau') { const p = b.closest('.rpop'), l = Math.min(30, Math.max(1, +$('[data-tab=l]', p).value || 3)), k = Math.min(10, Math.max(1, +$('[data-tab=c]', p).value || 3)); return tableau(l, k, $('[data-tab=t]', p).checked); }
    if (c === 'lien') { let u = $('[data-lien]').value.trim(); if (!u) return toast('Indique l’adresse du lien.'); if (!/^(https?:|mailto:)/i.test(u)) u = 'https://' + u; if (plage?.collapsed) return inserer(`<a href="${esc(u)}">${esc(u)}</a>`); cmd('createLink', u); $$('#redac-doc a').forEach(a => { a.target = '_blank'; a.rel = 'noopener noreferrer'; }); return change(); }
    if (c === 'image') return $('[data-ed-image]').click();
    if (c.startsWith('t-')) return opTableau(c);
    if (c.startsWith('i-')) { if (!image) return; if (c === 'i-suppr') { image.remove(); image = null; } else image.style.width = c.slice(2) + '%'; change(); return majBarre(); }
    cmd(c);
  }
  document.addEventListener('focusin', e => { if (e.target.id === 'redac-doc') document.execCommand('defaultParagraphSeparator', false, 'p'); });
  document.addEventListener('pointerdown', e => { if (e.target.closest('.rbarre button')) e.preventDefault(); else if (!e.target.closest('.rpop')) fermerPops(); });
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-ed]'); if (b && b.closest('.rbarre, .redac')) { e.preventDefault(); return action(b); }
    const g = e.target.closest('[data-g]'); if (g) return gerer(g);
    const z = zone(), i = e.target.closest('#redac-doc img'); if (!z) return; $$('img.choisie', z).forEach(x => x.classList.remove('choisie')); image = i || null; if (i) i.classList.add('choisie'); majBarre();
  });
  document.addEventListener('change', e => {
    const t = e.target;
    if (t.matches('[data-ed-sel=bloc]')) return cmd('formatBlock', `<${t.value}>`);
    if (t.matches('[data-ed-sel=police]')) { if (t.value) return cmd('fontName', t.value); restaurer(); document.execCommand('styleWithCSS', false, true); document.execCommand('fontName', false, 'inherit'); return change(); }
    if (t.matches('[data-ed-sel=taille]')) return cmd('fontSize', t.value);
    if (t.matches('[data-ed-image]')) { ajouterImage(t.files[0]); t.value = ''; }
    if (t.matches('[data-redac=matiere]')) noter({ matiere: t.value });
  });
  document.addEventListener('input', e => {
    if (e.target.id === 'redac-doc') { if (e.target.querySelector('p > ul, p > ol, p > p, p > div, p > table, p > blockquote')) aplatir(); change(); }
    else if (e.target.matches?.('[data-redac=titre]')) { noter({ titre: e.target.value }); document.title = (e.target.value || 'Sans titre') + ' – CampusDroit'; }
  });
  function change() { const z = zone(); if (z) noter({ html: z.innerHTML }); }

  /* Coller : on garde la mise en forme utile, jamais le reste. */
  document.addEventListener('paste', e => {
    if (!e.target.closest?.('#redac-doc')) return; const d = e.clipboardData, f = [...(d.files || [])].find(x => x.type.startsWith('image/'));
    e.preventDefault(); if (f) return ajouterImage(f);
    const h = d.getData('text/html'); document.execCommand('insertHTML', false, h ? propre(h.replace(/<!--[\s\S]*?-->/g, '')) : esc(d.getData('text/plain')).split(/\r?\n/).map(l => l || '<br>').join('<br>'));
  });
  document.addEventListener('keydown', e => {
    if (!e.target.closest?.('#redac-doc')) { if (e.key === 'Escape') fermerPops(); if (e.key === 'Enter' && e.target.matches?.('[data-lien]')) { e.preventDefault(); $('[data-ed=lien]')?.click(); } return; }
    const m = e.metaKey || e.ctrlKey; if (m && e.key.toLowerCase() === 'k') { e.preventDefault(); e.stopPropagation(); ouvrirPop('lien', $('[data-ed="pop-lien"]')); }
    if (m && e.key.toLowerCase() === 's') { e.preventDefault(); enregistrer(); toast('Fiche enregistrée'); }
    if (e.key === 'Tab' && ancetre(getSelection().anchorNode, 'li')) { e.preventDefault(); cmd(e.shiftKey ? 'outdent' : 'indent'); }
    else if (e.key === 'Tab' && ancetre(getSelection().anchorNode, 'td,th')) { e.preventDefault(); const c = ancetre(getSelection().anchorNode, 'td,th'), t = c.closest('table'), l = [...t.querySelectorAll('th,td')], i = l.indexOf(c) + (e.shiftKey ? -1 : 1); if (i >= l.length) { const r = c.parentNode.cloneNode(true); r.querySelectorAll('th,td').forEach(x => { const d = document.createElement('td'); d.innerHTML = '<br>'; x.replaceWith(d); }); (t.tBodies[0] || t).append(r); curseur(r.firstElementChild, true); change(); } else if (i >= 0) curseur(l[i], true); }
  }, true);

  /* ---------- Gestion : dupliquer, supprimer, PDF ---------- */
  function gerer(b) {
    const g = b.dataset.g, id = b.dataset.id; enregistrer();
    try {
      if (g === 'nouvelle') { const f = creer(b.dataset.m); location.hash = '#/redaction/' + f.id; return; }
      if (g === 'dupliquer') { const f = creer(null, de(id)); toast('Fiche dupliquée'); location.hash = '#/redaction/' + f.id; return; }
    } catch (x) { return toast(x.message); }
    if (g === 'supprimer') return App.dialogue(`<h2>Supprimer « ${esc(de(id)?.titre)} » ?</h2><p>Elle ira dans « Fiches supprimées récemment », en bas de Mes fiches : tu pourras la récupérer pendant 30 jours.</p><div class="actions" style="margin-top:20px"><button class="btn danger" data-g="supprimer-oui" data-id="${esc(id)}">Supprimer la fiche</button><button class="btn gris" data-a="fermer">Annuler</button></div>`);
    if (g === 'supprimer-oui') { Donnees.maj(d => { const f = (d.redigees || []).find(x => x.id === id); d.redigees = (d.redigees || []).filter(x => x.id !== id); if (f) d.corbeille = [{ ...f, sup: Date.now() }, ...(d.corbeille || []).filter(x => x.sup > Date.now() - 30 * 864e5)].slice(0, 20); }); $('#dlg').close(); if (V?.id === id) V = null; toast('Fiche supprimée'); if (location.hash === '#/mes-cours') App.rendre(); else location.hash = '#/mes-cours'; return; }
    if (g === 'pdf') return App.dialogue(`<h2>Télécharger en PDF</h2><p>La fenêtre d’impression va s’ouvrir. Pour obtenir un fichier PDF :</p><ul class="rpdf"><li><strong>Ordinateur</strong> : choisis « Enregistrer au format PDF » comme imprimante.</li><li><strong>iPhone et iPad</strong> : touche le bouton Partager de l’aperçu, puis « Enregistrer dans Fichiers ».</li><li><strong>Android</strong> : choisis « Enregistrer au format PDF ».</li></ul><div class="actions" style="margin-top:20px"><button class="btn" data-g="pdf-go" data-id="${esc(id)}">Continuer</button><button class="btn gris" data-a="fermer">Annuler</button></div>`);
    if (g === 'pdf-go') { $('#dlg').close(); imprimer(id); }
    if (g === 'recuperer') { Donnees.maj(d => { const f = d.corbeille.find(x => x.id === id); if (!f) return; d.corbeille = d.corbeille.filter(x => x.id !== id); delete f.sup; (d.redigees ||= []).unshift(f); }); toast('Fiche récupérée'); return App.rendre(); }
    if (g === 'effacer') return App.dialogue(`<h2>Supprimer définitivement ?</h2><p>« ${esc(corbeille().find(f => f.id === id)?.titre)} » sera effacée pour de bon, avec son historique. Cette action est irréversible.</p><div class="actions" style="margin-top:20px"><button class="btn danger" data-g="effacer-oui" data-id="${esc(id)}">Supprimer définitivement</button><button class="btn gris" data-a="fermer">Annuler</button></div>`);
    if (g === 'effacer-oui') { Donnees.maj(d => { d.corbeille = (d.corbeille || []).filter(x => x.id !== id); }); $('#dlg').close(); toast('Fiche effacée'); return App.rendre(); }
    if (g === 'historique') { const f = de(id), v = (f?.v || []).slice().reverse(); return App.dialogue(`<h2>Historique de « ${esc(f.titre)} »</h2>${v.length ? `<p>Une version est gardée au plus toutes les 10 minutes pendant que tu écris (les 10 dernières).</p><div class="suite large rv" style="margin-top:12px">${v.map((x, i) => `<button class="lienbtn hist" data-g="version" data-id="${esc(id)}" data-i="${v.length - 1 - i}"><span>${esc(x.titre)}</span><small>Version du ${new Date(x.t).toLocaleString('fr-FR', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' })} · ${pluriel(texte(x.html).split(/\s+/).filter(Boolean).length, 'mot')}</small></button>`).join('')}</div>` : '<p>Pas encore d’ancienne version : elles apparaissent quand tu modifies ta fiche au fil du temps.</p>'}<div class="actions" style="margin-top:18px"><button class="btn gris" data-a="fermer">Fermer</button></div>`); }
    if (g === 'version') { const x = de(id)?.v?.[+b.dataset.i]; if (!x) return; return App.dialogue(`<h2>${esc(x.titre)}</h2><p class="nb" style="text-align:left">Version du ${new Date(x.t).toLocaleString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })}. Ta fiche actuelle sera gardée dans l’historique si tu restaures celle-ci.</p><div class="redac-doc hist-apercu">${propre(x.html)}</div><div class="actions" style="margin-top:18px"><button class="btn" data-g="restaurer" data-id="${esc(id)}" data-i="${b.dataset.i}">Restaurer cette version</button><button class="btn gris" data-g="historique" data-id="${esc(id)}">← Retour à l’historique</button></div>`); }
    if (g === 'restaurer') { Donnees.maj(d => { const f = d.redigees.find(y => y.id === id), x = f?.v?.[+b.dataset.i]; if (!x) return; versionner(f, true); Object.assign(f, { html: x.html, titre: x.titre, maj: Date.now() }); }); $('#dlg').close(); toast('Version restaurée'); return App.rendre(); }
  }
  function imprimer(id) {
    const f = de(id); if (!f) return; $('#impression')?.remove();
    const d = document.createElement('div'); d.id = 'impression'; d.className = 'redac-print';
    d.innerHTML = `<header><p>${esc(matiere(f.matiere).titre)}</p><h1>${esc(f.titre)}</h1></header><div class="redac-doc">${propre(f.html)}</div>`;
    document.body.append(d); document.body.classList.add('imprime-redac'); const t = document.title; document.title = f.titre.replace(/[\\/:*?"<>|]/g, '-');
    const fin = () => { document.body.classList.remove('imprime-redac'); d.remove(); document.title = t; removeEventListener('afterprint', fin); };
    addEventListener('afterprint', fin);
    const imgs = [...d.querySelectorAll('img')].map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; }));
    Promise.all(imgs).then(() => setTimeout(() => { print(); if (/iPhone|iPad|iPod/.test(navigator.userAgent)) setTimeout(fin, 1500); }, 60));
  }

  /* ---------- Pages ---------- */
  Vues.redaction = id => {
    const f = de(id); if (!f) return Vues.perdu(); V = { id }; etat = attente?.id === id ? 'encours' : 'ok'; image = null; plage = null;
    setTimeout(() => { afficherEtat(); if (f.titre === 'Nouvelle fiche' && !texte(f.html)) { const t = $('[data-redac=titre]'); t?.focus(); t?.select(); } }, 0);
    return `<div class="redac"><div class="redac-tete"><a class="btn gris" href="#/mes-cours">← Mes fiches</a><p id="redac-etat" class="redac-etat ok" role="status" aria-live="polite"></p>
      <div class="actions"><button class="btn" data-g="pdf" data-id="${f.id}"><span class="rlong">Télécharger en </span>PDF</button><button class="btn gris" data-g="historique" data-id="${f.id}">Historique</button><button class="btn gris" data-g="dupliquer" data-id="${f.id}">Dupliquer</button><button class="btn gris danger-t" data-g="supprimer" data-id="${f.id}">Supprimer</button></div></div>
      <div class="redac-infos"><input class="redac-titre" data-redac="titre" value="${esc(f.titre)}" maxlength="120" aria-label="Titre de la fiche" placeholder="Titre de la fiche"><label class="redac-mat"><span>Matière</span><select class="sel" data-redac="matiere">${optsMatieres(f.matiere, '', 2).replace('<option value=""></option>', '')}</select></label></div>
      ${barre()}
      <div class="redac-feuille"><div id="redac-doc" class="redac-doc" contenteditable="true" role="textbox" aria-multiline="true" aria-label="Contenu de la fiche" spellcheck="true" lang="fr">${propre(f.html) || '<p><br></p>'}</div><p class="redac-aide">Astuce : choisis « Titre 1 » ou « Titre 2 » pour structurer ta fiche. Tout est enregistré automatiquement.</p></div></div>`;
  };
  const carteFiche = (f, perso) => perso
    ? `<article class="carte tuile mf"><a href="#/fiche/${f.id}"><div class="tags"><span class="tag mf-auto">Tirée de mon cours</span></div><h3>${esc(texte(f.titre))}</h3><p>Fiche créée automatiquement à partir du cours importé.</p></a><div class="pied"><a href="#/mes-cours/${f.id}">Modifier le cours</a></div></article>`
    : `<article class="carte tuile mf"><a href="#/redaction/${f.id}"><div class="tags"><span class="tag mf-redac">${f.genre === 'synthese' ? 'Ma synthèse' : 'Rédigée par moi'}</span></div><h3>${esc(f.titre)}</h3><p>${esc(texte(f.html).slice(0, 140)) || 'Fiche vide'}</p></a><div class="pied"><span>Modifiée ${quand(f.maj)}</span><button class="lien" data-g="dupliquer" data-id="${f.id}">Dupliquer</button><button class="lien" data-g="supprimer" data-id="${f.id}">Supprimer</button></div></article>`;
  Vues['mes-cours'] = (id, q) => {
    if (id) return Vues.importer(id === 'importer' ? '' : id);
    if (q.get('vue') === 'docs') return Docs.vueListe(q);
    const m = q.get('matiere') || '', g = q.get('genre') || '', tri = q.get('tri') || '', synth = f => f.genre === 'synthese';
    const R = g === 'cours' ? [] : liste().filter(f => (!m || f.matiere === m) && (g !== 'syntheses' || synth(f)) && (g !== 'redigees' || !synth(f))), C = g === 'redigees' || g === 'syntheses' ? [] : MesCours.liste().filter(c => !m || c.matiere === m), par = {};
    if (tri === 'titre') { R.sort((a, b) => a.titre.localeCompare(b.titre, 'fr')); C.sort((a, b) => texte(a.titre).localeCompare(texte(b.titre), 'fr')); } else R.sort((a, b) => b.maj - a.maj);
    R.forEach(f => (par[f.matiere] ||= { r: [], c: [] }).r.push(f)); C.forEach(c => (par[c.matiere] ||= { r: [], c: [] }).c.push(c));
    const mes = new Set(Parcours.matieres().map(x => x.id)), ordre = Object.keys(par).sort((a, b) => (mes.has(b) - mes.has(a)) || CD.matieres.findIndex(x => x.id === a) - CD.matieres.findIndex(x => x.id === b));
    const filtre = (k, v, t) => `<a class="chip" href="#/mes-cours?${new URLSearchParams({ ...(m && { matiere: m }), ...(v && { genre: v }) })}" ${g === v ? 'aria-current="true"' : ''}>${t}</a>`;
    return titre('Mes fiches', 'Tes fiches rédigées et les fiches tirées de tes cours. Elles restent dans ton compte et ne changent pas avec les mises à jour du site.', `<div class="actions"><button class="btn" data-g="nouvelle" data-m="${esc(m)}">${ic('plus')} Nouvelle fiche</button><a class="btn gris" href="#/mes-cours/importer">Importer un cours</a></div>`)
      + Docs.onglets(0) + `<div class="filtres">${filtre('genre', '', 'Toutes')}${filtre('genre', 'redigees', `Rédigées (${liste().filter(f => !synth(f)).length})`)}${liste().some(synth) ? filtre('genre', 'syntheses', `Synthèses (${liste().filter(synth).length})`) : ''}${filtre('genre', 'cours', `De mes cours (${MesCours.liste().length})`)}<select class="sel" data-filtre="matiere" aria-label="Matière">${optsMatieres(m, 'Toutes les matières', 1)}</select><select class="sel" data-filtre="tri" aria-label="Trier"><option value="">Modifiées récemment</option><option value="titre" ${tri === 'titre' ? 'selected' : ''}>Par titre</option></select><input class="sel chj" type="search" data-juri placeholder="Chercher dans mes fiches" aria-label="Chercher dans mes fiches"></div>`
      + reprendre()
      + (ordre.length ? ordre.map(k => `<section class="juris mf-mat"><h2 class="ue">${matiere(k).titre}${mes.has(k) ? ' <span class="tag">Mon parcours</span>' : ''}</h2><div class="grille">${par[k].r.map(f => carteFiche(f)).join('')}${par[k].c.map(c => carteFiche(c, true)).join('')}</div></section>`).join('')
        : vide(m || g ? 'Aucune fiche ici' : 'Aucune fiche pour le moment', 'Rédige ta propre fiche avec l’éditeur, ou importe un cours pour obtenir une fiche automatique.', `<button class="btn" data-g="nouvelle" data-m="${esc(m)}">Rédiger une fiche</button>`))
      + (corbeille().length ? `<details class="faq" style="margin-top:var(--ecart)"><summary>Fiches supprimées récemment (${corbeille().length})</summary><p>Elles sont gardées 30 jours sur cet appareil, puis effacées.</p><div class="suite large rv">${corbeille().map(f => `<div class="ligne-corb"><span><b>${esc(f.titre)}</b><small>Supprimée ${quand(f.sup)}</small></span><span><button class="btn gris petit" data-g="recuperer" data-id="${f.id}">Récupérer</button> <button class="btn danger petit" data-g="effacer" data-id="${f.id}">Supprimer définitivement</button></span></div>`).join('')}</div></details>` : '');
  };
  /* Accès rapide : les documents dont la lecture est en cours et les fiches modifiées récemment */
  function reprendre() {
    const L = Object.values(Donnees.data().lecture || {}).filter(p => p.r > .02 && p.r < .98).sort((a, b) => b.t - a.t).slice(0, 3).map(p => [Annot.lien(p.k) + '?reprendre=1', p.titre || 'Document', `Lecture à ${Math.round(p.r * 100)} %${p.sec ? ' · ' + p.sec : ''}`]);
    const M = liste().slice().sort((a, b) => b.maj - a.maj).slice(0, 3).map(f => ['#/redaction/' + f.id, f.titre, 'Modifiée ' + quand(f.maj)]);
    const l = [...L, ...M]; return l.length ? `<section class="carte" style="margin-bottom:var(--ecart)"><h2>Reprendre</h2><div class="suite large rv">${l.map(([h, t, s]) => `<a href="${h}"><span>${esc(texte(t))}</span><small>${esc(s)}</small></a>`).join('')}</div><p class="nb" style="text-align:left;margin-top:8px">Tes passages surlignés et tes notes sont dans <a href="#/carnet">Mon carnet</a>.</p></section>` : '';
  }
  const pourMatiere = id => { const l = liste().filter(f => f.matiere === id); return l.length ? `<h2 class="ue">Mes fiches rédigées (${l.length})</h2><div class="grille">${l.map(f => carteFiche(f)).join('')}</div>` : ''; };
  const recherche = () => liste().map(f => [f.titre, (f.genre === 'synthese' ? 'Ma synthèse, ' : 'Ma fiche, ') + matiere(f.matiere).titre, '#/redaction/' + f.id, texte(f.html).slice(0, 200)]);
  /* Espace de travail : ajout d’un passage copié depuis une autre fenêtre, sans perdre la position du curseur. */
  function envelopper(h) { // le texte hors paragraphe est rangé dans des paragraphes
    const d = document.createElement('div'); d.innerHTML = propre(h); let p = null;
    [...d.childNodes].forEach(n => {
      if (n.nodeType === 1 && NIV.test(n.tagName)) { p = null; return; }
      if (n.nodeType === 3 && !n.textContent.trim()) { if (!p) n.remove(); return; }
      if (!p) { p = document.createElement('p'); n.before(p); } p.append(n);
    });
    return d.innerHTML;
  }
  function insererHtml(h) {
    const z = zone(); if (!z) return false;
    const tmp = document.createElement('div'); tmp.innerHTML = propre(h); if (!tmp.textContent.trim() && !tmp.querySelector('img,table')) return false;
    const blocs = [...tmp.childNodes].some(n => n.nodeType === 1 && NIV.test(n.tagName));
    const nouveaux = [...tmp.childNodes].filter(n => n.nodeType === 1);
    let r = plage && z.contains(plage.startContainer) ? plage.cloneRange() : null;
    if (!r) { r = document.createRange(); r.selectNodeContents(z.lastElementChild && videBloc(z.lastElementChild) ? z.lastElementChild : z); r.collapse(false); }
    r.collapse(false);
    const der = tmp.lastChild, frag = document.createDocumentFragment(); frag.append(...tmp.childNodes);
    if (blocs) { const b = haut(r.startContainer); if (videBloc(b)) b.replaceWith(frag); else if (b) b.after(frag); else z.append(frag); }
    else { const b = haut(r.startContainer); if (b && !/^(UL|OL|TABLE)$/.test(b.tagName)) r.insertNode(frag); else { const p = document.createElement('p'); p.append(frag); if (b) b.after(p); else z.append(p); } }
    if (!z.lastElementChild || z.lastElementChild.tagName !== 'P') { const p = document.createElement('p'); p.innerHTML = '<br>'; z.append(p); }
    aplatir();
    const fin = document.createRange(); fin.setStartAfter(der); fin.collapse(true); plage = fin;
    if (document.hasFocus()) { const s = getSelection(); s.removeAllRanges(); s.addRange(fin); }
    nouveaux.forEach(e => { e.classList.add('redac-ajout'); setTimeout(() => e.classList.remove('redac-ajout'), 1600); });
    (nouveaux[0] || der.parentElement)?.scrollIntoView?.({ block: 'nearest', behavior: 'smooth' });
    change(); enregistrer(); return true;
  }
  function nouvelle(matiere, html) { const f = creer(matiere); if (html) Donnees.maj(d => { const x = d.redigees.find(y => y.id === f.id); if (x) x.html = envelopper(html); }); return f.id; }
  const titreOuvert = () => V && de(V.id)?.titre;
  return { propre, liste, enregistrer, pourMatiere, recherche, imprimer, insererHtml, nouvelle, titreOuvert };
})();
window.Redaction = Redaction; // accessible depuis l’espace de travail (fenêtres voisines)
