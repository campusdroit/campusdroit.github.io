/* Mon carnet de révision : ce que l’étudiant a repéré pendant ses révisions, réuni par matière.
   Il lit les données existantes (surlignages et notes, notes de fiche, erreurs, glossaire personnel) : rien n’est recopié. */
const Carnet = (() => {
  const TYPES = { surl: 'Passages surlignés', note: 'Passages annotés', fiche: 'Notes de fiche', faute: 'Erreurs à retravailler', notion: 'Mon glossaire' };
  const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’']/g, ' ');
  const date = t => t ? new Date(t).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' }) : '';
  const titreFiche = k => { const [t, id] = k.split(':'); return t === 'fiche' ? CD.fiches.find(f => f.id === id)?.titre : (typeof toutesDecisions === 'function' ? toutesDecisions().find(a => a.slug === id)?.ref : ''); };
  /* Tous les éléments du carnet : { type, mat, txt (recherche), t, epingle, html } */
  function elements() {
    const d = Donnees.data(), l = [];
    Object.entries(d.annot || {}).forEach(([k, as]) => as.forEach(a => {
      const tf = titreFiche(k) || a.titre || 'Fiche retirée du site', mat = a.mat || CD.fiches.find(f => 'fiche:' + f.id === k)?.matiere || '';
      const src = `<a href="${Annot.lien(k)}?an=${a.id}">${esc(tf)}${a.sec ? ` › ${esc(a.sec)}` : ''}</a>`;
      l.push({ type: a.note ? 'note' : 'surl', ref: `a|${k}|${a.id}`, grp: tf, syn: `<blockquote><mark class="an an-${a.c}">${esc(a.q)}</mark></blockquote>${a.note ? `<p>${esc(a.note).replace(/\n/g, '<br>')}</p>` : ''}<p><em>Source : ${src}</em></p>`, mat, t: a.m || a.t, epingle: a.epingle, txt: norm(a.q + ' ' + a.note + ' ' + tf + ' ' + a.sec), html: `<article class="carte cn-el cn-${a.c}">
        <blockquote>${esc(a.q.length > 600 ? a.q.slice(0, 600) + '…' : a.q)}</blockquote>${a.note ? `<p class="cn-note">${esc(a.note).replace(/\n/g, '<br>')}</p>` : ''}
        <p class="cn-src"><a href="${Annot.lien(k)}?an=${a.id}">${esc(tf)}${a.sec ? ` › ${esc(a.sec)}` : ''}</a><span>${date(a.t)}</span></p>
        <div class="actions"><a class="btn gris petit" href="${Annot.lien(k)}?an=${a.id}">Voir dans la fiche</a><button class="btn gris petit" data-a="cn-carte" data-k="${k}" data-id="${a.id}">Créer une carte mémo</button><button class="btn gris petit" data-a="cn-note" data-k="${k}" data-id="${a.id}">${a.note ? 'Modifier la note' : 'Ajouter une note'}</button><button class="btn clair petit" data-a="cn-epingle" data-k="${k}" data-id="${a.id}" aria-pressed="${!!a.epingle}">${a.epingle ? 'Désépingler' : 'Épingler en haut'}</button><button class="btn danger petit" data-a="cn-suppr" data-k="${k}" data-id="${a.id}">Supprimer</button></div></article>` });
    }));
    Object.entries(d.fiches || {}).forEach(([id, x]) => { const f = x?.note?.trim() && CD.fiches.find(y => y.id === id); if (f) l.push({ type: 'fiche', ref: 'f|' + id, grp: f.titre, syn: `<p>${esc(x.note).replace(/\n/g, '<br>')}</p><p><em>Source : <a href="#/fiche/${id}">${esc(f.titre)}</a></em></p>`, mat: f.matiere, t: x.vu || 0, txt: norm(x.note + ' ' + f.titre), html: `<article class="carte cn-el"><p class="cn-note">${esc(x.note).replace(/\n/g, '<br>')}</p><p class="cn-src"><a href="#/fiche/${id}">${esc(f.titre)}</a><span>Note de fiche</span></p></article>` }); });
    (d.fautes || []).filter(f => !f.fait).forEach(f => l.push({ type: 'faute', ref: 'e|' + f.id, grp: 'Erreurs à ne plus commettre', syn: `<p><strong>${esc(sansHtml(f.qt))}</strong></p>${f.bon?.length ? `<p>Réponse attendue : ${esc(sansHtml(f.bon.join(' ; ')))}</p>` : ''}${f.expl ? `<p>${esc(sansHtml(f.expl))}</p>` : ''}${f.note ? `<p>Ma note : ${esc(f.note)}</p>` : ''}`, mat: f.matiere, t: f.date, txt: norm(f.qt + ' ' + (f.bon || []).join(' ') + ' ' + f.expl + ' ' + (f.note || '')), html: `<article class="carte cn-el cn-faute"><p><strong>${esc(sansHtml(f.qt))}</strong></p>${f.bon?.length ? `<p class="cn-note">Réponse attendue : ${esc(sansHtml(f.bon.join(' ; ')))}</p>` : ''}${f.note ? `<p class="cn-note">Ma note : ${esc(f.note)}</p>` : ''}<p class="cn-src"><a href="#/revisions/erreurs?matiere=${f.matiere}">Mes erreurs</a><span>${date(f.date)}${f.n > 1 ? `, ${f.n} fois` : ''}</span></p></article>` }));
    (d.glossaire || []).forEach(g => l.push({ type: 'notion', ref: 'n|' + g.id, grp: 'Notions et définitions', syn: `<p><strong>${esc(g.terme)}</strong>${g.def ? ' : ' + esc(g.def) : ''}</p>${g.ex ? `<p>Exemple : ${esc(g.ex)}</p>` : ''}`, mat: g.matiere, t: g.t || 0, txt: norm(g.terme + ' ' + g.def + ' ' + g.ex), html: `<article class="carte cn-el cn-notion"><p><strong>${esc(g.terme)}</strong></p>${g.def ? `<p class="cn-note">${esc(g.def)}</p>` : ''}<p class="cn-src"><a href="#/revisions/glossaire">Mon glossaire</a></p></article>` }));
    return l;
  }
  const filtrer = q => { const ty = q.get('type') || '', m = q.get('matiere') || ''; return elements().filter(x => (!ty || x.type === ty) && (!m || x.mat === m)); };
  const parMatiere = l => { const par = {}; l.forEach(x => (par[x.mat] ||= []).push(x)); return Object.keys(par).sort((a, b) => (matiere(a)?.titre || 'zz').localeCompare(matiere(b)?.titre || 'zz', 'fr')).map(k => [k, par[k]]); };
  /* Document structuré : matière, puis source, chaque élément gardant le lien vers son origine */
  const assembler = l => parMatiere(l).map(([k, xs]) => { const g = {}; xs.forEach(x => (g[x.grp || ''] ||= []).push(x.syn)); return `<h2>${esc(matiere(k)?.titre || 'Sans matière')}</h2>` + Object.entries(g).map(([t, h]) => (t ? `<h3>${esc(sansHtml(t))}</h3>` : '') + h.join('')).join(''); }).join('');
  function vue(_, q) {
    const ty = q.get('type') || '', m = q.get('matiere') || '', choix = q.has('choix'), tous = elements(), l = tous.filter(x => (!ty || x.type === ty) && (!m || x.mat === m));
    const par = {}; l.sort((a, b) => (b.epingle ? 1 : 0) - (a.epingle ? 1 : 0) || b.t - a.t).forEach(x => (par[x.mat] ||= []).push(x));
    const mats = Object.keys(par).sort((a, b) => (matiere(a)?.titre || 'zz').localeCompare(matiere(b)?.titre || 'zz', 'fr'));
    return titre('Mon carnet de révision', 'Tes passages surlignés, tes notes, tes erreurs et tes notions, réunis par matière. Il se remplit tout seul pendant tes révisions et reste sur ton appareil.', tous.length ? `<div class="actions">${choix ? '' : `<a class="btn" href="#/carnet?${new URLSearchParams([...q, ['choix', '1']])}">Créer une synthèse</a><button class="btn gris" data-a="cn-pdf">PDF</button>`}</div>` : '') +
      (choix ? `<div class="note cn-barre"><p>Coche les éléments à rassembler. Ils seront classés par matière et par source, avec le lien vers leur origine. Tu pourras ensuite tout réorganiser et ajouter tes explications.</p><div class="actions"><button class="btn" data-a="cn-synthese" disabled>Créer la synthèse</button><a class="btn gris" href="#/carnet?${new URLSearchParams([...q].filter(([k]) => k !== 'choix'))}">Annuler</a></div></div>` : '') +
      `<div class="filtres"><select class="sel" data-filtre="matiere" aria-label="Matière">${optsMatieres(m, 'Toutes les matières', 1)}</select><select class="sel" data-filtre="type" aria-label="Type">${[['', 'Tout le carnet'], ...Object.entries(TYPES)].map(([v, t]) => `<option value="${v}" ${v === ty ? 'selected' : ''}>${t}</option>`).join('')}</select><input class="sel cn-rech" type="search" placeholder="Rechercher dans le carnet" aria-label="Rechercher dans le carnet" data-cn-rech></div>` +
      (tous.length ? (l.length ? mats.map(k => `<section class="cn-mat" data-cn-mat><h2 class="ue">${esc(matiere(k)?.titre || 'Sans matière')}</h2><div class="cn-liste">${par[k].map(x => x.html.replace('<article ', `<article data-cn="${esc(x.txt)}" `).replace(/^(<article[^>]*>)/, choix ? `$1<label class="cn-choix"><input type="checkbox" data-cn-choix="${esc(x.ref)}"> Choisir</label>` : '$1')).join('')}</div></section>`).join('') + '<p class="nb" data-cn-vide hidden>Aucun élément ne correspond à ta recherche.</p>' : vide('Rien ici', 'Change de filtre pour voir le reste de ton carnet.', '<a class="btn" href="#/carnet">Tout le carnet</a>'))
        : vide('Ton carnet est vide pour l’instant', 'Dans une fiche, sélectionne un passage : choisis une couleur pour le surligner, ou « Note » pour l’annoter. Il apparaîtra ici, avec tes erreurs et ton glossaire personnel.', '<a class="btn" href="#/fiches">Ouvrir une fiche</a>'));
  }
  document.addEventListener('input', e => {
    if (!('cnRech' in e.target.dataset)) return; const mots = norm(e.target.value).split(/\s+/).filter(Boolean); let n = 0;
    $$('[data-cn]').forEach(a => { const ok = mots.every(m => a.dataset.cn.includes(m)); a.hidden = !ok; n += ok; });
    $$('[data-cn-mat]').forEach(s => { s.hidden = !s.querySelector('[data-cn]:not([hidden])'); }); const v = $('[data-cn-vide]'); if (v) v.hidden = n > 0;
  });
  document.addEventListener('change', e => { if (!('cnChoix' in e.target.dataset)) return; const n = $$('[data-cn-choix]:checked').length, b = $('[data-a="cn-synthese"]'); if (b) { b.disabled = !n; b.textContent = n ? `Créer la synthèse (${n})` : 'Créer la synthèse'; } });
  const trouve = b => Donnees.data().annot?.[b.dataset.k]?.find(a => a.id === b.dataset.id);
  const A = {
    'cn-synthese'() {
      const refs = new Set($$('[data-cn-choix]:checked').map(i => i.dataset.cnChoix)), l = elements().filter(x => refs.has(x.ref)); if (!l.length) return;
      const mats = [...new Set(l.map(x => x.mat).filter(Boolean))], m = mats.length === 1 ? mats[0] : '';
      const html = `<p><em>Synthèse créée le ${date(Date.now())} à partir de mon carnet. Réorganise les parties, complète et ajoute tes explications.</em></p>` + assembler(l);
      const id = Redaction.nouvelle(m || mats[0] || Parcours.matieres()[0]?.id, html);
      Donnees.maj(d => { const f = d.redigees.find(x => x.id === id); if (f) Object.assign(f, { titre: 'Synthèse' + (m ? ' : ' + (matiere(m)?.titre || '') : ''), genre: 'synthese' }); });
      toast('Synthèse créée : elle s’enregistre automatiquement'); location.hash = '#/redaction/' + id;
    },
    'cn-pdf'() { const l = filtrer(new URLSearchParams(location.hash.split('?')[1] || '')); Pdf.telecharger(`<h1>Mon carnet de révision</h1><p class="chapo">État au ${date(Date.now())}</p>` + assembler(l), 'Mon carnet de révision'); },
    'cn-carte'(b) { const a = trouve(b); if (!a) return; const tf = titreFiche(b.dataset.k) || a.titre || '';
      dialogue(`<form class="form" data-f="cn-carte" data-k="${esc(b.dataset.k)}" data-id="${esc(a.id)}"><h2 style="margin:0">Créer une carte mémo</h2><p>Recto : la question. Verso : ce que tu dois retrouver. La carte rejoint Mon glossaire et se révise avec « Réviser en cartes ».</p><label class="champ">Question<input name="q" required maxlength="100" value="${esc(a.sec ? `Que retenir sur « ${a.sec} » ?` : `Que retenir de ce passage ?`)}"></label><label class="champ">Réponse<textarea name="r" rows="5" required maxlength="2000">${esc(a.q)}</textarea></label><p class="nb" style="text-align:left">Source : ${esc(sansHtml(tf))}</p><div class="actions"><button class="btn">Créer la carte</button><button type="button" class="btn gris" data-a="fermer">Annuler</button></div></form>`); },
    'cn-note'(b) { const a = trouve(b); if (a) Annot.noteDialogue({ ...a, k: b.dataset.k }, () => App.rendre()); },
    'cn-epingle'(b) { Donnees.maj(d => { const a = d.annot?.[b.dataset.k]?.find(x => x.id === b.dataset.id); if (a) { if (a.epingle) delete a.epingle; else a.epingle = 1; } }); App.rendre(); },
    'cn-suppr'(b) { dialogue(`<h2>Supprimer ce passage du carnet ?</h2><p>Le surlignage et sa note seront retirés de la fiche. La fiche elle-même ne change pas.</p><div class="actions" style="margin-top:18px"><button class="btn danger" data-a="cn-suppr-oui" data-k="${b.dataset.k}" data-id="${b.dataset.id}">Supprimer</button><button class="btn gris" data-a="fermer">Annuler</button></div>`); },
    'cn-suppr-oui'(b) { Annot.retirer(b.dataset.k, b.dataset.id); $('#dlg').close(); App.rendre(); toast('Supprimé du carnet'); },
  };
  const F = {
    'cn-carte'(v, f) {
      const q = v.q.trim(), r = v.r.trim(); if (!q || !r) throw Error('Remplis la question et la réponse.'); const k = f.dataset.k, a = Donnees.data().annot?.[k]?.find(x => x.id === f.dataset.id);
      Donnees.maj(d => { d.glossaire.push({ id: 'g' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), terme: q.slice(0, 100), def: r.slice(0, 2000), ex: '', rq: '', matiere: a?.mat || CD.fiches.find(x => 'fiche:' + x.id === k)?.matiere || '', theme: '', lex: '', lien: k, an: f.dataset.id, carte: 1, cree: Date.now(), maj: Date.now() }); });
      $('#dlg').close(); toast('Carte créée dans Mon glossaire');
    },
  };
  /* Recherche globale : le carnet, le glossaire et les erreurs */
  const recherche = () => elements().map(x => { const t = sansHtml(x.syn).replace(/\s+/g, ' ').trim(); return [t.slice(0, 70) + (t.length > 70 ? '…' : ''), TYPES[x.type] + (x.grp ? ', ' + sansHtml(x.grp) : ''), x.type === 'faute' ? '#/revisions/erreurs' : x.type === 'notion' ? '#/revisions/glossaire' : (x.syn.match(/href="([^"]+)"/) || [])[1] || '#/carnet', t]; });
  return { vue, A, F, elements, recherche };
})();
Vues.carnet = (id, q) => Carnet.vue(id, q);
