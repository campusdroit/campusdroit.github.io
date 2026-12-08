/* Une fonction par page : chacune renvoie le HTML affiché. */
const TYPES = {
  qcm: { nom: 'QCM', court: 'Teste tes réflexes', ic: 'qcm' }, cas: { nom: 'Cas pratiques', court: 'Résous un litige', ic: 'cas' },
  commentaire: { nom: 'Commentaires d’arrêt', court: 'Analyse une décision', ic: 'commentaire' }, question: { nom: 'Questions de cours', court: 'Restitue l’essentiel', ic: 'question' },
  oral: { nom: 'Oraux', court: 'Passe devant le jury', ic: 'oral' },
  notule: { nom: 'Notules d’arrêt', court: 'Commente en bref', ic: 'commentaire' },
};
const CHAMPS = {
  cas: [['', [['faits', 'Faits et qualification juridique', 5], ['probleme', 'Problème de droit', 3], ['majeure', 'Majeure : la règle de droit', 8], ['mineure', 'Mineure : l’application aux faits', 8], ['conclusion', 'Conclusion', 3]]]],
  commentaire: [['Fiche d’arrêt', [['faits', 'Faits', 4], ['procedure', 'Procédure et prétentions', 4], ['probleme', 'Problème de droit', 3], ['solution', 'Solution', 3]]], ['Commentaire', [['intro', 'Introduction et annonce du plan', 6], ['ia', 'I. A.', 6], ['ib', 'I. B.', 6], ['iia', 'II. A.', 6], ['iib', 'II. B.', 6]]]],
  notule: [['', [['reference', 'Référence et thème', 2], ['faits', 'Faits et procédure', 4], ['probleme', 'Question de droit et solution', 4], ['analyse', 'Analyse : sens, valeur, portée', 12]]]],
  question: [['', [['plan', 'Plan', 4], ['developpement', 'Développement', 14]]]],
};
const STATUTS = { revoir: ['À revoir', 'o'], encours: ['En cours', ''], acquis: ['Acquise', 'v'] };
const matiere = id => CD.matieres.find(m => m.id === id) || { id, titre: 'Autre' };
const tagExemple = x => x.exemple ? '<span class="tag o">Exemple</span>' : '';
const statut = id => { const s = Donnees.data().fiches[id]?.statut; return s ? `<span class="tag ${STATUTS[s][1]}">${STATUTS[s][0]}</span>` : '<span class="tag">À découvrir</span>'; };
const dernierScore = id => Donnees.data().resultats.filter(r => r.ex === id).pop();
const note = s => (s / 5).toLocaleString('fr-FR', { maximumFractionDigits: 1 }) + '/20';
/* perso : 0 matières du site seulement (administration, jurisprudence), 1 avec les matières personnelles, 2 avec en plus « + Ajouter une matière ». */
const optsMatieres = (sel, tout, perso = 0) => `<option value="">${tout}</option>` + [0, 7, 8].map(s => { const P = Parcours.matieres().map(m => m.id), l = s ? CD.matieres.filter(m => m.semestre === s && !P.includes(m.id)) : P.map(matiere); return l.length ? `<optgroup label="${s ? `Semestre ${s}` : 'Mon parcours'}">${l.map(m => `<option value="${m.id}" ${m.id === sel ? 'selected' : ''}>${m.titre}</option>`).join('')}</optgroup>` : ''; }).join('') + (perso ? MatPerso.options(sel, perso > 1) : '');
/* Fiche précédente / suivante : même matière, même ordre que sur la page de la matière ; les cours importés forment leur propre série. */
const navFiche = f => {
  const l = CD.fiches.filter(x => x.matiere === f.matiere && !!x.perso === !!f.perso), i = l.indexOf(f); if (l.length < 2 || i < 0) return '';
  const lien = (x, sens) => x ? `<a class="btn gris nf-${sens}" href="#/fiche/${x.id}" rel="${sens === 'av' ? 'prev' : 'next'}"><span class="nf-sens">${sens === 'av' ? '← <span class="nf-l">Fiche précédente</span><span class="nf-c">Précédente</span>' : '<span class="nf-l">Fiche suivante</span><span class="nf-c">Suivante</span> →'}</span><span class="nf-titre">${x.titre}</span></a>` : '<span></span>';
  return `<nav class="navfiche noprint" aria-label="Fiches de la matière">${lien(l[i - 1], 'av')}<span class="nf-pos">Fiche ${i + 1} sur ${l.length}${f.perso ? ' · tes cours' : ''}</span>${lien(l[i + 1], 'ap')}</nav>`;
};
/* Favori : un simple renvoi vers la fiche (son identifiant), jamais une copie. */
const boutonFav = (id, mini) => { const on = Donnees.data().favoris.includes(id), t = on ? 'Retirer des favoris' : 'Ajouter aux favoris'; return `<button class="puce fav${mini ? ' fav-mini' : ''}" data-a="fav" data-id="${id}" aria-pressed="${on}" aria-label="${t}" data-bulle="${t}">${ic('etoile')}</button>`; };
const tuileFiche = f => `<a class="carte tuile" href="#/fiche/${f.id}"><div class="tags">${statut(f.id)}${tagExemple(f)}</div><h3>${f.titre}</h3><p>${f.resume}</p><div class="pied"><span>${matiere(f.matiere).titre}</span><span>${f.duree} min de lecture</span></div></a>`;
const tuileEx = e => { const r = dernierScore(e.id); return `<a class="carte tuile" href="#/exercice/${e.id}"><div class="tags"><span class="tag">${TYPES[e.type].nom}</span>${tagExemple(e)}${r ? `<span class="tag ${r.score >= 70 ? 'v' : r.score < 40 ? 'o' : ''}">${note(r.score)}</span>` : ''}</div><h3>${e.titre}</h3><div class="pied"><span>${matiere(e.matiere).titre}</span><span>${e.type === 'qcm' ? pluriel(e.questions.length, 'question') : duree(e.duree * 60)}</span></div></a>`; };
const vide = (t, p, btn = '') => `<div class="carte vide"><h2>${t}</h2><p>${p}</p>${btn}</div>`;
const titre = (t, p, d = '') => `<div class="titre"><div><h1>${t}</h1>${p ? `<p>${p}</p>` : ''}</div>${d}</div>`;
const heure = h => h.replace(/^0/, '').replace(':', ' h ').replace(/ 00$/, '');
const evtsDu = j => Donnees.data().agenda.filter(e => e.date === j).sort((a, b) => a.debut.localeCompare(b.debut));
function prochainPas() { // la prochaine chose utile à faire
  if (Progres.nbDues()) return '#/revisions/seance';
  const d = Donnees.data(), f = Parcours.fiche() || CD.fiches.find(f => d.fiches[f.id]?.statut === 'revoir') || CD.fiches.find(f => d.fiches[f.id]?.statut === 'encours') || CD.fiches.find(f => !d.fiches[f.id]);
  return f ? '#/fiche/' + f.id : '#/exercices';
}

/* Fiches en cours et copies commencées sans note, les plus récentes d’abord. */
function aContinuer() {
  const d = Donnees.data(), f = CD.fiches.filter(x => ['encours', 'revoir'].includes(d.fiches[x.id]?.statut)).map(x => ['fiches', x.titre, '#/fiche/' + x.id, d.fiches[x.id].vu || 0]);
  const e = CD.exercices.filter(x => { const r = d.reponses[x.id]; return r && Object.values(r.champs || {}).some(t => t?.trim()) && !d.resultats.some(n => n.ex === x.id && n.date >= (r.maj || 0)); }).map(x => [x.type, x.titre, '#/exercice/' + x.id, d.reponses[x.id].maj || 0]);
  const r = Annot.derniere(), lu = r && CD.fiches.some(x => '#/fiche/' + x.id === r.lien.split('?')[0]) ? [['fiches', `Reprendre : ${r.titre}${r.sec ? ' › ' + r.sec : ''}`, r.lien, r.t]] : [];
  const t = l => l.sort((a, b) => b[3] - a[3]), l = [...lu, ...t(e).slice(0, 1), ...t(f).filter(x => !lu.some(y => y[2].startsWith(x[2] + '?')))].slice(0, 2); return t(l);
}
const cleQ = q => sansHtml(q.q).slice(0, 80);
/* Ce qu’il vaut mieux reprendre : erreurs de QCM, dernières notes sous 10, fiches à revoir. */
function aRetravailler() {
  const d = Donnees.data(), o = [], der = {}; d.resultats.forEach(r => { der[r.ex] = r; });
  Object.entries(d.erreurs || {}).forEach(([id, l]) => { const e = CD.exercices.find(x => x.id === id), n = e?.questions?.filter(q => l.includes(cleQ(q))).length; if (n) o.push([e.titre, `${pluriel(n, 'erreur')} à reprendre`, '#/exercice/' + id, 50 + n]); });
  Object.values(der).forEach(r => { const e = CD.exercices.find(x => x.id === r.ex); if (e && r.score < 50 && !o.some(x => x[2].endsWith('/' + e.id))) o.push([e.titre, `Dernière note : ${note(r.score)}`, '#/exercice/' + e.id, 100 - r.score]); });
  CD.fiches.forEach(f => { if (d.fiches[f.id]?.statut === 'revoir') o.push([f.titre, 'Fiche à revoir', '#/fiche/' + f.id, 45]); });
  const P = new Set(Parcours.matieres().map(m => m.id)), de = u => [...CD.fiches, ...CD.exercices].find(x => u.endsWith('/' + x.id))?.matiere;
  Object.entries(d.voix).forEach(([m, l]) => { const n = Object.values(l).filter(x => !x).length; if (n && CD.matieres.some(x => x.id === m)) o.push([`À expliquer : ${matiere(m).titre}`, `${pluriel(n, 'notion')} à revoir`, `#/interrogation/${m}?revoir=1`, 48 + n, m]); });
  o.forEach(x => { if (P.has(x[4] || de(x[2]))) x[3] += 200; }); // les matières du parcours d’abord
  return o.sort((x, y) => y[3] - x[3]).slice(0, 4);
}
const Etat = { jour: 0, semaine: 0, per: { aire: 0, rythme: 0, perf: 30 }, qcm: null, flash: null, oral: {}, notes: {} };
const selPer = k => `<select class="sel" data-periode="${k}" aria-label="Période">${['7 derniers jours', 'Il y a 1 semaine', 'Il y a 2 semaines', 'Il y a 3 semaines'].map((t, i) => `<option value="${i}" ${Etat.per[k] === i ? 'selected' : ''}>${t}</option>`).join('')}</select>`;

const Vues = {
  accueil() {
    const c = Donnees.compte(), d = Donnees.data(), sem = Donnees.lundi(), s = Donnees.serie();
    const fait = Array.from({ length: 7 }, (_, i) => Donnees.total(Donnees.plus(sem, i))).reduce((a, b) => a + b, 0), pct = Math.min(100, fait / 36 / d.objectif);
    return `<div class="tdb">
    <section class="hero"><div class="ciel"></div><div class="verre bal">${ic('balance')}</div><img class="etu" src="img/etudiant.svg" alt="">
      <div class="txt"><p class="salut">${new Date().getHours() >= 18 ? 'Bonsoir' : 'Bonjour'} ${esc(c.prenom)},</p><h1>Fais compter cette journée</h1><p class="sous">${Parcours.actuel() ? `Parcours ${esc(Parcours.actuel().nom)} : avance vers tes oraux, tes écrits et tes approfondissements.` : 'Cours, fiches, exercices et planning : ton M1 réuni au même endroit.'}</p><a class="btn clair" href="${prochainPas()}">Commencer à réviser ${ic('fleche')}</a></div>
      <div class="verre cit">« Un droit plus <b>clair</b>, un avenir plus <b>grand</b>. »<div class="obj" role="img" aria-label="Objectif de la semaine : ${duree(fait)} sur ${d.objectif} h" ${bulle(`Objectif de la semaine : ${duree(fait)} sur ${d.objectif} h`)}><i style="width:${pct}%"></i></div></div></section>
    <section class="jour" id="jour">${this.jour()}</section>
    <section class="carte temps c1"><div class="aire" data-g="aire"></div><div class="et" style="position:relative"><span class="pic">${ic('horloge')}</span><div><h2>Temps de révision</h2><p>Fiches, exercices, minuteur</p></div>${selPer('aire')}</div><div id="gros"></div><div class="suite"><h3>À continuer</h3>${aContinuer().map(([i, t, u]) => `<a href="${u}">${ic(i === 'notule' ? 'commentaire' : i)}<span>${t}</span></a>`).join('') || `<a href="${prochainPas()}">${ic('fiches')}<span>Ouvre ta première fiche</span></a>`}</div></section>
    <section class="carte c2">${Parcours.actuel() ? Parcours.tableau() : `<div class="et"><span class="pic">${ic('rythme')}</span><div><h2>Rythme d’étude</h2><p>Barres : ton temps. Ligne : ton rythme habituel</p></div>${selPer('rythme')}</div><div class="g" data-g="rythme"></div>`}</section>
    <section class="carte c4"><div class="et"><span class="pic">${ic('performances')}</span><div><h2>Performances</h2><p>Bilan de tes exercices</p></div><select class="sel" data-periode="perf" aria-label="Période">${[[30, '30 jours'], [7, '7 jours'], [9999, 'Tout']].map(([v, t]) => `<option value="${v}" ${Etat.per.perf === v ? 'selected' : ''}>${t}</option>`).join('')}</select></div><div id="anneaux"></div></section>
    <section class="carte serie c5"><div class="et"><span class="pic">${ic('coupe')}</span><div><h2>${s > 1 ? `${s} jours de révision d’affilée !` : s ? 'Premier jour de ta série !' : 'Lance ta série de révision'}</h2><p>${s ? 'Continue : la régularité fait la réussite.' : 'Une minute de révision suffit pour valider la journée.'}</p></div></div>
      <div class="flammes">${[1, 2, 3, 4, 5, 6, 0].map((j, i) => { const ok = Donnees.total(Donnees.plus(sem, i)) >= 60; return `<div class="${ok ? 'ok' : ''}"><span>${flamme(ok)}</span>${joursCourts[j]}<b class="sr">${ok ? 'révisé' : 'non révisé'}</b></div>`; }).join('')}</div></section></div>`;
  },
  jour() {
    const d = Donnees.plus(new Date(), Etat.jour), ev = evtsDu(Donnees.jour(d)), h = t => +t.slice(0, 2) + t.slice(3) / 60;
    const min = Math.min(8, ...ev.map(e => Math.floor(h(e.debut)))), max = Math.max(20, ...ev.map(e => Math.ceil(h(e.fin))));
    const W = Math.max(220, ($('#jour')?.clientWidth || (innerWidth > 1120 ? 350 : innerWidth - 28)) - 36), k = W / (max - min), pistes = [];
    const blocs = ev.map(e => { const w = Math.min(W, Math.max(94, (h(e.fin) - h(e.debut)) * k)), x = Math.max(0, Math.min((h(e.debut) - min) * k, W - w)); let p = pistes.findIndex(f => f <= x); if (p < 0) p = pistes.length; pistes[p] = x + w + 4; return p > 3 ? '' : `<a class="evt t-${e.type}" href="#/planning" style="left:${x}px;width:${w}px;top:${p * 47}px" title="${esc(e.titre)}">${esc(e.titre)}<small>${heure(e.debut)} – ${heure(e.fin)}</small></a>`; }).join('');
    const pas = max - min > 14 ? 3 : 2; let hs = ''; for (let i = min; i <= max; i += pas) hs += `<span style="left:${(i - min) * k}px">${i} h</span>`;
    return `<svg class="mont" viewBox="0 0 345 112" preserveAspectRatio="none" aria-hidden="true"><path d="M0 78C40 60 60 66 92 46S150 20 176 30s50 34 86 26 60-24 83-30v86H0z" fill="#151516" opacity=".75"/><path d="M0 100C30 92 60 62 84 52s34 20 66 32 50 20 92 12 70-30 103-34v50H0z" fill="#050505"/></svg>
    <div class="th"><h2>${maj1(dateFr(d, { weekday: 'short', day: 'numeric', month: 'short' }))}</h2><button data-a="jour" data-n="0">Aujourd’hui</button><button data-a="jour" data-n="-1" aria-label="Jour précédent">${ic('gauche')}</button><button data-a="jour" data-n="1" aria-label="Jour suivant">${ic('droite')}</button></div>
    ${ev.length ? `<div class="heures">${hs}</div><div class="pistes">${blocs}</div>` : '<div class="rien">Rien de prévu ce jour-là.<br><a href="#/planning">Ouvrir le planning</a></div>'}`;
  },
  remplirAccueil() {
    const P = Etat.per; if ($('[data-g=aire]')) Graph.aire($('[data-g=aire]'), P.aire); if ($('[data-g=rythme]')) Graph.rythme($('[data-g=rythme]'), P.rythme);
    if (!$('#gros')) return;
    const som = (dec, coupe) => Donnees.periode(dec).reduce((s, d, i) => s + Donnees.total(d, 0, i === 6 && coupe ? Donnees.quart(new Date()) + 1 : 96), 0);
    const a = som(P.aire), b = som(P.aire + 1, P.aire === 0), x = b ? Math.round((a - b) / b * 100) : null;
    $('#gros').innerHTML = `<p class="gros">${duree(a)}${x === null ? '' : `<span class="delta ${x < 0 ? 'b' : ''}">${x < 0 ? '↓' : '↑'} ${Math.abs(x)} %</span>`}</p><p class="vs">${x === null ? 'Ton temps s’ajoute automatiquement' : 'par rapport aux 7 jours d’avant'}</p>`;
    const R = Donnees.data().resultats.filter(r => r.date > Date.now() - P.perf * 864e5), n = R.length, v = R.filter(r => r.score >= 70).length, o = R.filter(r => r.score < 40).length, g = n - v - o, p = y => n ? Math.round(y / n * 100) : 0;
    $('#anneaux').innerHTML = `<div class="anneaux">${Graph.anneau(p(v), 'Acquis', '#5dbb8a', '#e9f6ef', v)}${Graph.anneau(n ? 100 - p(v) - p(o) : 0, 'À consolider', '#7d7d80', '#f0f0f1', g)}${Graph.anneau(p(o), 'À revoir', 'var(--accent)', 'var(--accent-p)', o)}</div><p class="nb">${n ? `${pluriel(n, 'exercice noté', 'exercices notés')}. Acquis à partir de 14/20` : 'Termine un exercice pour voir ton bilan'}</p>`;
  },

  matieres(_, q) {
    const pc = Parcours.actuel(), s = +q.get('s') || (pc ? 0 : new Date().getMonth() >= 8 ? 7 : 8), ues = [...new Set(CD.matieres.filter(m => m.semestre === s).map(m => m.ue))];
    return titre('Matières', s ? 'Le programme du M1 Droit des affaires de Nancy, orientation Droit des affaires.' : `Parcours ${esc(pc.nom)}. Tes matières d’abord, puis tout le catalogue.`, pc ? '<a class="btn gris" href="#/parcours">Modifier mon parcours</a>' : '') + `<div class="filtres">${pc ? `<a class="chip" href="#/matieres" ${s ? '' : 'aria-current="true"'}>Mon parcours</a>` : ''}${[7, 8].map(n => `<a class="chip" href="#/matieres?s=${n}" ${n === s ? 'aria-current="true"' : ''}>Semestre ${n}</a>`).join('')}</div>` + (s ? '' : Parcours.mesMatieres()) +
      ues.map(u => `<h2 class="ue">${u}</h2><div class="grille">${CD.matieres.filter(m => m.semestre === s && m.ue === u).map(m => { const f = CD.fiches.filter(x => x.matiere === m.id).length, e = CD.exercices.filter(x => x.matiere === m.id).length; return `<a class="carte tuile" href="#/matiere/${m.id}"><h3>${m.titre}</h3><div class="pied">${f + e ? `<span>${pluriel(f, 'fiche')}</span><span>${pluriel(e, 'exercice')}</span>` : '<span>Contenu à venir</span>'}</div></a>`; }).join('')}</div>`).join('') + MatPerso.section();
  },
  matiere(id) {
    const m = CD.matieres.find(x => x.id === id); if (!m) return this.perdu();
    const f = CD.fiches.filter(x => x.matiere === id), e = CD.exercices.filter(x => x.matiere === id), t = Object.values(Donnees.data().tempsMat).reduce((s, j) => s + (j[id] || 0), 0), ep = Parcours.de(id), vue = ep && f.length + e.length;
    return titre(m.titre, `${m.perso ? 'Matière personnelle' : `Semestre ${m.semestre}`}. Temps de révision : ${duree(t)}`, `<a class="btn gris" href="#/matieres${Parcours.actuel() ? '' : `?s=${m.semestre}`}">Toutes les matières</a>`) + (vue ? Parcours.preparation(ep) : '') + Methodes.pourMatierePage(id) + Redaction.pourMatiere(id) + (f.length + e.length ? `${f.length ? `<h2 class="ue">${ep?.genre === 'approf' ? 'Fiches approfondies' : 'Fiches de révision'}</h2><div class="grille">${f.map(tuileFiche).join('')}</div>` : ''}${vue ? Parcours.sections(ep) : Object.entries(TYPES).map(([k, v]) => { const l = e.filter(x => x.type === k); return l.length ? `<h2 class="ue">${v.nom} (${l.length})</h2><div class="grille">${l.map(tuileEx).join('')}</div>` : ''; }).join('')}` : vide('Pas encore de contenu', 'Les fiches et les exercices de cette matière apparaîtront ici dès que le cours aura été ajouté.', '<a class="btn" href="#/minuteur">Réviser avec le minuteur</a>'));
  },
  fiches(_, q) {
    const m = q.get('matiere') || '', st = q.get('statut') || '', fav = q.has('favoris'), D = Donnees.data().fiches, F = Donnees.data().favoris;
    const garde = f => (!m || f.matiere === m) && (!st || (D[f.id]?.statut || 'nouvelle') === st);
    const l = fav ? F.map(id => CD.fiches.find(f => f.id === id) || { id, absente: 1 }).filter(f => f.absente ? !m && !st : garde(f)) : Parcours.tri(CD.fiches.filter(garde));
    const lien = (k, v) => { const x = new URLSearchParams(q); v ? x.set(k, v) : x.delete(k); return '#/fiches' + (x.toString() ? '?' + x : ''); };
    return titre('Fiches de révision', 'L’essentiel de chaque cours, avec les articles, les arrêts et des cartes mémo.') + `<div class="filtres"><select class="sel" data-filtre="matiere" aria-label="Matière">${optsMatieres(m, 'Toutes les matières', 1)}</select><select class="sel" data-filtre="statut" aria-label="Avancement">${[['', 'Tous les avancements'], ['nouvelle', 'Nouvelles'], ['revoir', 'À revoir'], ['encours', 'En cours'], ['acquis', 'Acquises']].map(([v, t]) => `<option value="${v}" ${v === st ? 'selected' : ''}>${t}</option>`).join('')}</select><a class="chip fav-chip" href="${lien('favoris', fav ? '' : '1')}" aria-pressed="${fav}">${ic('etoile')} Mes favoris${F.length ? ` (${F.length})` : ''}</a></div>` +
      (l.length ? `<div class="grille">${l.map(f => f.absente ? `<div class="carte tuile"><h3>Fiche retirée</h3><p>Cette fiche n’existe plus sur cet appareil.</p><div class="actions"><button class="btn gris" data-a="fav" data-id="${f.id}">Retirer des favoris</button></div></div>` : `<div class="fav-t">${tuileFiche(f)}${boutonFav(f.id, 1)}</div>`).join('')}</div>`
        : fav && !F.length ? vide('Aucun favori pour l’instant', 'Touche l’étoile d’une fiche pour la retrouver ici. Retirer un favori ne supprime jamais la fiche.', '<a class="btn" href="#/fiches">Voir toutes les fiches</a>')
        : vide('Aucune fiche ici', 'Change de filtre, ou reviens quand ce cours aura été ajouté.', '<a class="btn" href="#/fiches">Voir toutes les fiches</a>'));
  },
  fiche(id) {
    const f = CD.fiches.find(x => x.id === id); if (!f) return this.perdu();
    const d = Donnees.data().fiches[id] || {}, ex = CD.exercices.filter(e => e.fiche === id);
    return `<div class="lecture"><article class="carte prose" data-annot="fiche:${id}" data-mat="${f.matiere}"><div class="fiche-outils noprint">${boutonFav(id)}<button class="puce" data-a="plein" data-bulle="Lire en plein écran" aria-label="Lire en plein écran">${ic('plein')}</button></div><div class="tags"><a class="tag" href="#/matiere/${f.matiere}">${matiere(f.matiere).titre}</a>${Methodes.pourFiche(f)}${tagExemple(f)}</div><h1>${f.titre}</h1><p class="chapo">${f.resume}</p>${f.perso ? `<div class="actions noprint" style="margin:0 0 22px"><a class="btn" href="#/explication/${id}">${d.compris?.length ? 'Continuer l’explication' : 'Explique-moi ce cours'}</a><a class="btn gris" href="#/mes-cours/${id}">Voir le cours importé</a>${f.verifier?.length ? `<a class="btn clair" href="#verifier" data-ancre="verifier">${pluriel(f.verifier.length, 'point')} à vérifier</a>` : ''}</div>` : ''}${Formats.selecteur(f)}<div class="f-classique"${Formats.ouvert(f) ? ' hidden' : ''}>
      ${f.plan.map((p, i) => `<h2 id="p${i}"${p.niv > 1 ? ' class="n2"' : ''}>${p.titre}</h2><div class="rich">${p.html}</div>`).join('')}
      ${f.aRetenir?.length ? `<div class="retenir"><h2>À retenir</h2><ul>${f.aRetenir.map(x => `<li>${x}</li>`).join('')}</ul></div>` : ''}
      ${articlesFiche(f)}${arretsFiche(f)}
      ${f.pieges?.length ? `<h2>Pièges à éviter</h2><div class="rich"><ul>${f.pieges.map(x => `<li>${x}</li>`).join('')}</ul></div>` : ''}
      ${f.verifier?.length ? `<h2 id="verifier">Points à vérifier</h2><p class="nb" style="text-align:left">Signalés automatiquement, avec prudence : un doute ne veut pas dire que le cours se trompe. Vérifie dans une source officielle.</p><div class="refs verif">${f.verifier.map(x => `<div><strong>${x.passage}</strong><p>${x.raison}</p></div>`).join('')}</div>` : ''}
      ${f.cartes?.length ? '<div class="noprint"><h2 id="cartes">Cartes mémo</h2><div id="flash"></div></div>' : ''}${f.sources || (f.source ? `<p class="nb" style="text-align:left;margin-top:26px">Source : ${f.source}</p>` : '')}</div>${Formats.vues(f)}${navFiche(f)}</article><button class="btn plein-sortie noprint" data-a="plein-sortie">${ic('reduire')} Quitter le plein écran</button>
    <aside class="lateral"><div class="carte"><h2>Où en es-tu ?</h2><div class="seg">${Object.entries(STATUTS).map(([k, v]) => `<button data-a="statut" data-id="${id}" data-v="${k}" aria-pressed="${d.statut === k}">${v[0]}</button>`).join('')}</div></div>
      <nav class="carte somm" aria-label="Sommaire"><h2>Sommaire</h2>${f.plan.map((p, i) => `<a href="#p${i}" data-ancre="p${i}"${p.niv > 1 ? ' class="n2"' : ''}>${p.titre}</a>`).join('')}${f.articles?.length ? '<a href="#articles" data-ancre="articles">Articles à connaître</a>' : ''}${f.arrets?.length ? '<a href="#arrets" data-ancre="arrets">Jurisprudence</a>' : ''}${f.verifier?.length ? '<a href="#verifier" data-ancre="verifier">Points à vérifier</a>' : ''}${f.cartes?.length ? '<a href="#cartes" data-ancre="cartes">Cartes mémo</a>' : ''}</nav>
      <div class="carte"><label class="champ">Mes notes<textarea rows="5" data-note="${id}" placeholder="Enregistrées automatiquement">${esc(d.note)}</textarea></label></div>
      ${f.perso && Docs.liste().some(x => x.cours === id) ? `<div class="carte"><h2>Cours original</h2><p>Le document importé, à lire et annoter.</p><a class="btn gris" href="#/document/${Docs.liste().find(x => x.cours === id).id}">Ouvrir le cours</a></div>` : ''}
      ${ex.length || f.perso ? `<div class="carte"><h2>S’entraîner</h2><div class="form" style="gap:7px">${ex.map(e => `<a class="btn gris" href="#/exercice/${e.id}">${TYPES[e.type].nom}${ex.filter(y => y.type === e.type).length > 1 ? ` : ${e.titre}` : ''}</a>`).join('')}${f.perso ? `<a class="btn clair" href="#/exercices?matiere=${f.matiere}">Tous les exercices de la matière</a>` : ''}</div></div>` : ''}
      <button class="btn" data-a="pdf-fiche" data-id="${id}">Télécharger en PDF</button><button class="btn clair" data-a="imprimer">${ic('imprimer')} Imprimer la fiche</button></aside></div>`;
  },
  flash(f) {
    const s = Etat.flash, n = f.cartes.length;
    if (s.i >= n) return `<div class="flash r">Tu savais ${s.ok} ${s.ok > 1 ? 'cartes' : 'carte'} sur ${n}.</div><div class="actions" style="margin-top:11px"><button class="btn gris" data-a="flash-debut">Recommencer</button></div>`;
    const c = f.cartes[s.i];
    return `<button class="flash ${s.r ? 'r' : ''}" data-a="flash-tourner"><span>${s.r ? c.r : c.q}</span><small>${s.r ? 'Réponse' : 'Touche la carte pour voir la réponse'}, ${s.i + 1} sur ${n}</small></button>${s.r ? '<div class="actions" style="margin-top:11px"><button class="btn gris" data-a="flash-suite" data-ok="0">À revoir</button><button class="btn" data-a="flash-suite" data-ok="1">Je savais</button></div>' : ''}`;
  },

  exercices(_, q) {
    const t = q.get('type') || '', m = q.get('matiere') || '', ep = m && Parcours.de(m), l = Parcours.tri((ep ? Parcours.exercices(ep) : CD.exercices).filter(e => (!t || e.type === t) && (!m || e.matiere === m)));
    return titre('Exercices d’entraînement', 'Choisis un format, entraîne-toi en temps réel, puis compare avec le corrigé.') +
      `<div class="types">${Object.entries(TYPES).map(([k, v]) => `<a class="carte" href="#/exercices?${new URLSearchParams({ ...(t === k ? {} : { type: k }), ...(m && { matiere: m }) })}" ${t === k ? 'aria-current="true"' : ''}><span class="pic">${ic(v.ic)}</span><div><h2>${v.nom}</h2><p>${v.court}</p></div></a>`).join('')}</div>
      <div class="filtres"><select class="sel" data-filtre="matiere" aria-label="Matière">${optsMatieres(m, 'Toutes les matières', 1)}</select></div>` + (l.length ? `<div class="grille">${l.map(tuileEx).join('')}</div>` : vide('Aucun exercice ici', 'Les exercices de cette matière apparaîtront dès que le cours aura été ajouté.', '<a class="btn" href="#/exercices">Voir tous les exercices</a>'));
  },
  exercice(id) {
    const e = CD.exercices.find(x => x.id === id); if (!e) return this.perdu();
    const tete = titre(e.titre, `${TYPES[e.type].nom}, ${matiere(e.matiere).titre}`, `<div class="actions">${e.fiche ? `<a class="btn clair" href="#/fiche/${e.fiche}">Revoir la fiche</a>` : ''}${Methodes.pourExercice(e)}${e.type === 'oral' ? '' : `<button class="btn" data-a="chrono" data-min="${e.duree}" data-id="${id}">${ic('minuteur')} Lancer ${duree(e.duree * 60)}</button>`}</div>`);
    if (e.type === 'qcm') return tete + '<div id="qcm"></div>';
    if (e.type === 'oral') return tete + this.oral(e);
    const r = Donnees.data().reponses[id] || {}, ch = r.champs || {};
    if (Progres.verrou(e)) return tete + Progres.blocExamen(e) + '<p class="note">Pendant l’épreuve, la copie libre et le corrigé sont masqués. Reprends l’épreuve ou termine-la pour voir le corrigé.</p>';
    return tete + Progres.blocExamen(e) + `<div class="atelier"><section class="carte enonce"><div class="tags" style="margin-bottom:12px">${tagExemple(e)}</div><h2>${e.type === 'commentaire' ? 'Décision' : 'Énoncé'}</h2><div class="rich">${e.enonce}</div>${decisionDe(e)}</section>
      <section class="carte"><h2>Ma copie</h2>${CHAMPS[e.type].map(([g, l]) => (g ? `<h3>${g}</h3>` : '') + l.map(([k, t, n]) => `<label class="champ"><span>${t}<span class="mots" data-mots="${k}"></span></span><textarea rows="${n}" data-rep="${id}" data-k="${k}">${esc(ch[k])}</textarea></label>`).join('')).join('')}
      <p class="nb" style="text-align:left;margin-bottom:13px">Ta copie s’enregistre automatiquement sur cet appareil.</p>${Progres.boutonAnalyse(e)}<button class="btn orange" data-a="corrige" aria-expanded="false">Voir le corrigé</button></section></div><section class="carte" id="corrige" style="margin-top:var(--ecart)" hidden><h2>Corrigé</h2>${e.corrige.map(c => `<div class="corr"><h3>${c.titre}</h3><div class="rich">${c.html}</div></div>`).join('')}${this.bareme(e)}</section>`;
  },
  bareme(e) {
    Etat.notes = {};
    return `<div class="corr"><h3>Évalue ton travail</h3>${e.bareme.map((b, i) => `<div class="bar"><span>${b.critere} (${pluriel(b.points, 'point')})</span><div class="seg" role="group" aria-label="${esc(b.critere)}">${[['0', 'Non'], ['.5', 'En partie'], ['1', 'Oui']].map(([v, t]) => `<button data-a="note" data-i="${i}" data-v="${v}" aria-pressed="false">${t}</button>`).join('')}</div></div>`).join('')}<div class="resultat"><strong id="total">–/20</strong><button class="btn" data-a="enregistrer" data-id="${e.id}" disabled>Enregistrer ma note</button></div></div>`;
  },
  qcm(e) {
    const s = Etat.qcm, Q = s.q || e.questions, n = Q.length, er = Donnees.data().erreurs?.[e.id]?.length || 0;
    if (s.i >= n) { const b = s.rep.filter(r => r.ok).length; return `<div class="carte qcm"><p>Résultat</p><div class="resultat" style="margin:6px 0 18px"><strong>${b} sur ${n}</strong><span>${s.q ? (er ? 'Encore un petit effort sur ces points.' : 'Tes erreurs sont corrigées.') : b === n ? 'Sans faute, bravo !' : b / n >= .7 ? 'Bon niveau. Revois les points manqués.' : 'Relis la fiche, puis recommence.'}</span></div>${Q.map((q, i) => `<div class="corr"><h3>${s.rep[i].ok ? '✓' : '✗'} ${q.q}</h3><p>${q.explication}</p></div>`).join('')}<div class="actions">${er ? `<button class="btn" data-a="qcm-erreurs">Refaire ${er > 1 ? `mes ${er} erreurs` : 'mon erreur'}</button>` : ''}<button class="btn${er ? ' gris' : ''}" data-a="qcm-debut">Recommencer</button>${e.fiche ? `<a class="btn gris" href="#/fiche/${e.fiche}">Revoir la fiche</a>` : ''}</div></div>`; }
    const q = Q[s.i], r = s.rep[s.i], multi = q.bonnes.length > 1;
    return `<form class="carte qcm" data-f="qcm"><p>Question ${s.i + 1} sur ${n} ${tagExemple(e)}</p><div class="prog"><i style="width:${(s.i + (r ? 1 : 0)) / n * 100}%"></i></div><h2 id="qq" tabindex="-1">${q.q}</h2><div class="choix" role="group" aria-labelledby="qq">${q.choix.map((c, i) => { const bon = q.bonnes.includes(i), pris = r?.choix.includes(i); return `<label class="${r ? bon ? 'bon' : pris ? 'faux' : '' : ''}"><input type="${multi ? 'checkbox' : 'radio'}" name="c" value="${i}" ${pris ? 'checked' : ''} ${r ? 'disabled' : ''}><span>${c}</span>${r && bon ? '<em>Bonne réponse</em>' : r && pris ? '<em>Ta réponse</em>' : ''}</label>`; }).join('')}</div>
      ${r ? `<div class="expl" role="status"><strong>${r.ok ? 'Exact.' : 'Ce n’est pas ça.'}</strong> ${q.explication}${r.ok ? '' : Progres.boutonFaute(s.i)}</div>` : ''}<button class="btn">${r ? s.i + 1 < n ? 'Question suivante' : 'Voir mon résultat' : 'Valider'}</button></form>`;
  },
  oral(e) {
    const s = Etat.oral[e.id], x = s !== undefined && e.sujets[s];
    if (!x) return `<div class="carte vide"><h2>Prêt à passer ?</h2><p>Tu tires un sujet, tu as ${e.preparation} min pour préparer ton plan, puis ${e.passage} min pour l’exposer à voix haute.</p><button class="btn orange" data-a="tirer" data-id="${e.id}">Tirer un sujet</button></div>`;
    return `<div class="sujet"><span>Ton sujet ${tagExemple(e)}</span><h2>${x.sujet}</h2></div><div class="atelier"><section class="carte"><h2>1. Préparation, ${e.preparation} min</h2><button class="btn" data-a="chrono" data-min="${e.preparation}" data-id="${e.id}">Lancer la préparation</button><label class="champ" style="margin-top:18px">Plan et notes<textarea rows="10" data-rep="${e.id}" data-k="s${s}">${esc(Donnees.data().reponses[e.id]?.champs?.['s' + s])}</textarea></label></section>
      <section class="carte"><h2>2. Passage, ${e.passage} min</h2><p style="margin-bottom:14px">Expose ton sujet debout et à voix haute, sans lire tes notes.</p><button class="btn" data-a="chrono" data-min="${e.passage}" data-id="${e.id}">Lancer le passage</button>${Oral.bloc(e)}<h2 style="margin-top:28px">3. Questions du jury</h2><div class="rich"><ul>${x.questions.map(q => `<li>${q}</li>`).join('')}</ul></div><div class="actions"><button class="btn orange" data-a="oral-corrige">Voir la correction</button><button class="btn gris" data-a="tirer" data-id="${e.id}">Changer de sujet</button></div></section></div>
      <section class="carte" id="corrige" style="margin-top:var(--ecart)" hidden></section>`;
  },

  minuteur() {
    const m = Minuteur.etat(), t = Donnees.total(new Date());
    return titre('Minuteur', 'Travaille par sessions. Ce temps s’ajoute à tes statistiques, même si tu révises sur papier.') + `<div class="mint"><section class="carte cadran"><div class="filtres">${Object.entries(Minuteur.MODES).map(([k, v]) => `<button class="chip" data-a="mode" data-v="${k}" aria-pressed="${m.mode === k}">${v.nom}</button>`).join('')}</div>
      <div class="rond"><svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="92" fill="none" stroke="#f0f0f1" stroke-width="9"/><circle data-mn="arc" cx="100" cy="100" r="92" fill="none" stroke="${m.phase === 'pause' ? '#5dbb8a' : 'var(--accent)'}" stroke-width="9" stroke-linecap="round" stroke-dasharray="578" transform="rotate(-90 100 100)"/></svg><div><span>${m.phase === 'pause' ? 'Pause' : esc(m.libelle) || 'Révision'}</span><strong data-mn="temps" role="timer"></strong></div></div>
      <div class="actions"><button class="btn" data-a="mn" data-mn="bouton"></button><button class="btn gris" data-a="mn-reinit">Réinitialiser</button></div></section>
      <div class="form" style="align-content:start;gap:var(--ecart)"><section class="carte form"><label class="champ">Matière révisée<select data-mn-mat>${optsMatieres(m.matiere, 'Sans matière précise', 1)}</select></label>${m.mode === 'libre' ? `<form class="champ" data-f="libre"><label for="lib">Durée en minutes</label><div style="display:flex;gap:8px"><input id="lib" name="min" type="number" inputmode="numeric" min="1" max="600" required value="${Math.round(m.duree / 60)}"><button class="btn gris">Régler</button></div></form>` : ''}</section>
      <section class="carte"><h2 style="font-size:16px">Aujourd’hui</h2><p class="gros" style="font-size:33px;color:var(--encre);letter-spacing:-.03em">${duree(t)}</p><p>${pluriel(m.cycles, 'session terminée', 'sessions terminées')} dans ce mode</p></section></div></div>`;
  },
  planning() {
    const l = Donnees.plus(Donnees.lundi(), Etat.semaine * 7), auj = Donnees.jour(new Date());
    return titre('Planning', `Semaine du ${dateFr(l, { day: 'numeric', month: 'long', year: 'numeric' })}`, `<div class="actions"><button class="btn clair" data-a="sem" data-n="-1" aria-label="Semaine précédente">${ic('gauche')}</button><button class="btn clair" data-a="sem" data-n="0">Cette semaine</button><button class="btn clair" data-a="sem" data-n="1" aria-label="Semaine suivante">${ic('droite')}</button><button class="btn" data-a="evt">${ic('plus')} Ajouter</button></div>`) +
      `<div class="sem">${Array.from({ length: 7 }, (_, i) => { const d = Donnees.plus(l, i), j = Donnees.jour(d), ev = evtsDu(j); return `<section class="${j === auj ? 'auj' : ''}"><h2>${joursCourts[d.getDay()]}<b>${d.getDate()}</b></h2>${ev.map(e => `<button class="ev t-${e.type} ${e.fait ? 'fait' : ''}" data-a="evt" data-id="${e.id}"><small>${heure(e.debut)} – ${heure(e.fin)}</small>${e.fait ? '✓ ' : ''}${esc(e.titre)}</button>`).join('') || '<p class="nb" style="text-align:left;margin:4px">Rien de prévu</p>'}</section>`; }).join('')}</div>`;
  },
  performances() {
    const PM = Parcours.matieres(), D = Donnees.data(), R = D.resultats, moy = l => l.length ? l.reduce((s, r) => s + r.score, 0) / l.length : 0, tot = Object.keys(D.temps).reduce((s, j) => s + Object.values(D.temps[j]).reduce((a, b) => a + b, 0), 0), tm = {};
    Object.values(D.tempsMat).forEach(j => { for (const m in j) tm[m] = (tm[m] || 0) + j[m]; });
    const suivies = CD.matieres.map(m => { const f = CD.fiches.filter(x => x.matiere === m.id); return [m, f.filter(x => D.fiches[x.id]?.statut === 'acquis').length, f.length, R.filter(r => CD.exercices.find(e => e.id === r.ex)?.matiere === m.id), tm[m.id] || 0, f.some(x => D.fiches[x.id]?.statut)]; }).filter(x => x[5] || x[3].length || x[4] >= 60 || PM.some(y => y.id === x[0].id)).sort((a, b) => b[4] - a[4]), rt = aRetravailler(), k = (t, v) => `<div class="carte"><p>${t}</p><strong>${v}</strong></div>`;
    const lig = ([m, a, t, l, s]) => `<a class="ligne suivi" href="#/matiere/${m.id}"><span>${m.titre}</span><div class="j"><i style="width:${t ? a / t * 100 : 0}%"></i></div><span>${[t && `${a} sur ${t} fiches`, l.length && note(moy(l)), s >= 60 && duree(s)].filter(Boolean).join(' · ')}</span></a>`, gr = PM.length ? [...Parcours.GROUPES.map(([g, t]) => [t, suivies.filter(x => PM.some(y => y.id === x[0].id && y.genre === g))]), ['Autres matières travaillées', suivies.filter(x => !PM.some(y => y.id === x[0].id))]] : [['', suivies]];
    return titre('Performances', 'Ton temps de révision et tes résultats depuis le début.', '<div class="actions"><a class="btn gris" href="#/revisions/diagnostic">Mon diagnostic par matière</a><a class="btn gris" href="#/revisions/partiels">Préparer mes partiels</a></div>') + `<div class="kpis">${k('Temps total', duree(tot))}${k('Moyenne générale', R.length ? note(moy(R)) : '–')}${k('Exercices notés', R.length)}${k('Fiches acquises', `${CD.fiches.filter(f => D.fiches[f.id]?.statut === 'acquis').length} sur ${CD.fiches.length}`)}</div>${rt.length ? `<section class="carte"><h2 style="font-size:17px;margin-bottom:10px">À retravailler en premier</h2><div class="suite large">${rt.map(([t, s, u]) => `<a href="${u}"><span>${t}</span><small>${s}</small></a>`).join('')}</div></section>` : ''}
      <div class="deux"><section class="carte"><div class="et"><span class="pic">${ic('exercices')}</span><h2>Moyenne par exercice</h2></div>${Object.entries(TYPES).map(([t, v]) => { const l = R.filter(r => r.type === t), m = moy(l); return `<div class="ligne"><span>${v.nom}</span><div class="j"><i style="width:${m}%"></i></div><span>${l.length ? note(m) : 'Pas de note'}</span></div>`; }).join('')}</section>
      <section class="carte"><div class="et"><span class="pic">${ic('matieres')}</span><h2>Où tu en es par matière</h2></div>${suivies.length ? gr.map(([t, l]) => l.length ? (t ? `<h3 class="sgr">${t}</h3>` : '') + l.map(lig).join('') : '').join('') : '<p class="nb">Ouvre une fiche ou termine un exercice pour voir ta progression.</p>'}</section></div>
      ${PM.length ? `<section class="carte" style="margin-bottom:var(--ecart)"><div class="et"><span class="pic">${ic('rythme')}</span><div><h2>Rythme d’étude</h2><p>Barres : ton temps. Ligne : ton rythme habituel</p></div>${selPer('rythme')}</div><div class="g" data-g="rythme"></div></section>` : ''}
      ${R.length ? `<section class="carte"><h2 style="font-size:17px;margin-bottom:8px">Derniers résultats</h2><div class="tab"><table><thead><tr><th>Date</th><th>Exercice</th><th>Note</th></tr></thead><tbody>${R.slice(-15).reverse().map(r => `<tr><td>${dateFr(r.date, { day: 'numeric', month: 'short' })}</td><td>${TYPES[r.type]?.nom || ''}${CD.exercices.find(e => e.id === r.ex) ? ` : ${CD.exercices.find(e => e.id === r.ex).titre}` : ''}</td><td>${note(r.score)}</td></tr>`).join('')}</tbody></table></div></section>` : vide('Pas encore de résultat', 'Termine un exercice pour suivre ta progression.', '<a class="btn" href="#/exercices">Choisir un exercice</a>')}`;
  },
  /* Paramètres : point central de la configuration, en cinq rubriques (aussi proposées dans le menu du profil). */
  sectionsReglages: () => [['', 'Mon compte'], ['recompenses', 'Objectif et récompenses'], ['application', 'Affichage et application'], ['donnees', 'Mes données'], ['aide', 'Guide et aide']],
  parametres(id) {
    const c = Donnees.compte(), D = Donnees.data(), S = this.sectionsReglages(), k = S.some(x => x[0] === id) ? id || '' : '';
    const carte = (t, corps) => `<section class="carte form reglage"><h2>${t}</h2>${corps}</section>`;
    const R = {
      '': () => (c.demo ? carte('Mon profil', '<p class="note">En mode démo, le profil n’est pas modifiable.</p>') : `<section class="carte reglage"><form class="form" data-f="profil"><h2>Mon profil</h2><div class="duo"><label class="champ">Prénom<input name="prenom" required maxlength="40" value="${esc(c.prenom)}"></label><label class="champ">Nom<input name="nom" required maxlength="60" value="${esc(c.nom)}"></label></div><p class="nb" style="text-align:left;margin:0">${esc(c.email)}</p><div><button class="btn">Enregistrer</button></div></form></section>`)
        + Parcours.carte()
        + (c.demo ? '' : `<section class="carte reglage"><form class="form" data-f="mdp"><h2>Mot de passe</h2><label class="champ">Mot de passe actuel<input name="ancien" type="password" autocomplete="current-password" required></label><label class="champ">Nouveau mot de passe<input name="neuf" type="password" autocomplete="new-password" minlength="8" required><small>8 caractères minimum</small></label><div><button class="btn">Changer le mot de passe</button></div></form></section>`)
        + carte('Session', `<div class="actions"><button class="btn gris" data-a="sortir">${c.demo ? 'Quitter la démo' : 'Se déconnecter'}</button>${c.demo ? '' : '<button class="btn danger" data-a="supprimer">Supprimer mon compte</button>'}</div>${c.demo ? '' : '<p class="nb" style="text-align:left;margin:6px 0 0"><a href="#/admin">Administration</a> : réservée à la personne qui gère CampusDroit.</p>'}`),
      recompenses: () => `<section class="carte reglage"><form class="form" data-f="objectif"><h2>Objectif de la semaine</h2><p>Les flammes du tableau de bord et ta jauge hebdomadaire suivent cet objectif.</p><label class="champ">Heures de révision par semaine<input name="objectif" type="number" inputmode="numeric" min="1" max="80" required value="${D.objectif}"></label><div><button class="btn">Enregistrer</button></div></form></section><section class="reglage-large"><h2 class="ue" style="margin-top:0">Mes badges</h2>${Progres.vueBadges()}</section>`,
      application: () => carte('Affichage', Theme.choix()) + Notifs.carte() + Installer.carte(),
      donnees: () => carte('Sauvegarde et transfert', `<p>Ton compte et tes résultats sont enregistrés dans ce navigateur, et nulle part ailleurs (<a href="#/confidentialite">confidentialité</a>). Pour les retrouver sur un autre appareil, crée-y un compte, puis importe ta sauvegarde.</p><p class="note">${D.sauvegarde ? 'Dernière sauvegarde : ' + dateFr(D.sauvegarde, { day: 'numeric', month: 'long', year: 'numeric' }) + '.' : 'Tu n’as pas encore fait de sauvegarde.'} Fais-en une chaque semaine : vider l’historique du navigateur efface aussi ces données, et Safari peut le faire après 7 jours sans visite.</p><div class="actions"><button class="btn" data-a="exporter">Télécharger une sauvegarde</button><button class="btn gris" data-a="choisir-import">Importer une sauvegarde</button><input type="file" accept=".json,application/json" data-import hidden></div>${(c => c ? `<p class="note" style="margin-top:14px">Tu as restauré une sauvegarde le ${dateFr(c.date, { day: 'numeric', month: 'long', year: 'numeric' })}. Tes données d’avant sont gardées sur cet appareil.</p><div class="actions"><button class="btn gris" data-a="annuler-import">Annuler la dernière restauration</button></div>` : '')(Donnees.copieAvantImport())}`),
      aide: () => Guide.carte() + carte('Une question, une erreur ?', `<p>Pose une question, signale une erreur ou donne ton avis sur le site.</p><div class="actions"><a class="btn gris" href="#/aide">Écrire un message</a></div>`) + Soutien.carte(),
    };
    return titre('Paramètres', '') + `<nav class="filtres onglets" aria-label="Rubriques des paramètres">${S.map(([x, t]) => `<a class="chip" href="#/parametres${x ? '/' + x : ''}" ${x === k ? 'aria-current="true"' : ''}>${t}</a>`).join('')}</nav><div class="reglages">${R[k]()}</div>`;
  },
  perdu: () => vide('Page introuvable', 'Ce contenu a peut-être été déplacé ou retiré.', '<a class="btn" href="#/">Retour au tableau de bord</a>'),

  porte(mode) {
    const n = mode === 'inscription';
    return `<main class="porte"><section class="vis"><div class="logo"><img src="img/logo.svg" alt=""><span>CampusDroit</span></div><h1>Ton M1, au clair.</h1><p>Fiches, exercices et suivi pour les étudiants en M1 Droit des affaires à Nancy.</p><img src="img/etudiant.svg" alt=""></section>
    <section class="acces"><h2>${n ? 'Crée ton compte' : 'Content de te revoir'}</h2><p>${n ? 'Quelques secondes suffisent pour commencer.' : 'Connecte-toi pour reprendre tes révisions.'}</p><div class="seg"><button data-a="porte" data-v="connexion" aria-pressed="${!n}">Connexion</button><button data-a="porte" data-v="inscription" aria-pressed="${n}">Créer un compte</button></div>
    <form class="form" data-f="${n ? 'inscription' : 'connexion'}">${n ? '<div class="duo"><label class="champ">Prénom<input name="prenom" autocomplete="given-name" required maxlength="40"></label><label class="champ">Nom<input name="nom" autocomplete="family-name" required maxlength="60"></label></div>' : ''}<label class="champ">Adresse e-mail<input name="email" type="email" autocomplete="email" autocapitalize="none" autocorrect="off" spellcheck="false" required></label><label class="champ">Mot de passe<input name="mdp" type="password" autocomplete="${n ? 'new' : 'current'}-password" required ${n ? 'minlength="8"' : ''}>${n ? '<small>8 caractères minimum</small>' : ''}</label>${n ? `<label class="champ">Parcours<select name="parcours">${Parcours.options()}</select><small>Tu pourras le modifier à tout moment.</small></label>` : ''}<button class="btn">${n ? 'Créer mon compte' : 'Se connecter'}</button></form>
    ${n ? '' : '<details class="faq" style="border:0;margin-top:14px"><summary>Mot de passe oublié ?</summary><p>Ton mot de passe est seulement sur cet appareil : il ne peut pas être envoyé par e-mail. Crée un compte avec une autre adresse, puis importe ta dernière sauvegarde dans Paramètres.</p></details>'}${Installer.indice()}<p class="ou">Juste envie de voir ?</p><button class="btn clair" data-a="demo">Explorer la démo</button>${Veille.lienPorte()}${Legal.encart()}<p class="fin">Site étudiant indépendant, sans lien officiel avec l’Université de Lorraine.</p>${Legal.pied()}</section></main>`;
  },
};
