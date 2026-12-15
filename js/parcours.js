/* Parcours de l’étudiant : matières obligatoires, approfondissements et entraînements adaptés à chaque épreuve.
   Le parcours change seulement l’ordre et les conseils. Il ne supprime ni ne cache aucun contenu et ne touche à aucune donnée de révision. */
const Parcours = (() => {
  const NB = 2, MODES = { oral: 'Oral', ecrit: 'Écrit', ecrit3: 'Écrit de 3 h', cc: 'Contrôle continu', autre: 'Épreuve à préciser' };
  const existe = id => CD.matieres.some(m => m.id === id), ids = l => [...new Set(Array.isArray(l) ? l : [])].filter(existe);
  /* La liste publiée par l’administrateur remplace la configuration de départ. Une entrée illisible est ignorée. */
  function valider(l) {
    return (Array.isArray(l) ? l : []).filter(p => p && /^[\w-]+$/.test(p.id || '') && p.nom).map(p => {
      const fixes = ids(p.fixes).slice(0, NB), choix = ids(p.choix).filter(x => !fixes.includes(x)), vus = new Set([...fixes, ...choix]);
      return { id: p.id, nom: String(p.nom), ferme: !!p.ferme, epreuve: MODES[p.epreuve] ? p.epreuve : 'ecrit3', fixes, choix, matieres: (p.matieres || []).filter(([m, e]) => existe(m) && !vus.has(m) && vus.add(m)).map(([m, e]) => [m, MODES[e] ? e : 'autre']) };
    });
  }
  const publie = () => valider(CD.modifs?.parcours || CD.parcours);
  const liste = () => { const b = Modifs.brouillon(); return 'parcours' in b ? valider(b.parcours || CD.parcours) : publie(); };
  /* Un parcours fermé n’est plus proposé, mais celui qui l’a choisi le garde. */
  const proposes = () => { const a = Donnees.data().parcours; return liste().filter(p => !p.ferme || p.id === a); };
  function approfs(p) { const l = [...new Set(Donnees.data().approfs[p.id] || [])].filter(x => p.fixes.includes(x) || p.choix.includes(x)); return l.length === NB && p.fixes.every(x => l.includes(x)) ? l : null; }
  function actuel() {
    if (!Donnees.session()) return null; const p = liste().find(x => x.id === Donnees.data().parcours); if (!p) return null;
    const a = approfs(p); return { ...p, confirme: !!a, approfs: a || p.fixes };
  }
  /* Matière d’oral remplacée par l’approfondissement choisi (CD.bases) : elle ne figure plus parmi les oraux à préparer,
     mais reste une matière à réviser. Ex. IP/IT : avec Droit international privé approfondi, DIP 1 sort des oraux. */
  const remplacant = (p, id) => (p.approfs || []).find(a => CD.bases[a] === id);
  /* Toutes les matières de l’étudiant : { id, epreuve, genre } ; genre vaut oral, ecrit, approf ou base (cours de base, à réviser sans épreuve). */
  function matieres(p = actuel()) {
    if (!p) return []; const o = p.matieres.map(([id, e]) => ({ id, epreuve: e, genre: e === 'oral' ? (remplacant(p, id) ? 'base' : 'oral') : 'ecrit', ...(e === 'oral' && remplacant(p, id) && { par: remplacant(p, id) }) }));
    return [...o.filter(x => x.genre === 'oral'), ...o.filter(x => x.genre === 'ecrit'), ...(p.approfs || []).map(id => ({ id, epreuve: p.epreuve, genre: 'approf' })), ...o.filter(x => x.genre === 'base')];
  }
  /* Épreuves seulement (oraux, écrits, approfondissements) : sans les cours de base remplacés. */
  const epreuves = (p = actuel()) => matieres(p).filter(m => m.genre !== 'base');
  const de = id => matieres().find(m => m.id === id), tag = m => m ? `<span class="tag ep-${m.genre}">${m.genre === 'base' ? 'À réviser' : MODES[m.epreuve]}</span>` : '';
  const tri = l => { const s = new Set(matieres().map(m => m.id)); return s.size ? [...l.filter(x => s.has(x.matiere)), ...l.filter(x => !s.has(x.matiere))] : l; };
  const GROUPES = [['oral', 'À l’oral'], ['ecrit', 'À l’écrit'], ['approf', 'Approfondissements obligatoires'], ['base', 'Cours de base à réviser']];

  /* ---------- Avancement et conseils ---------- */
  function bilan(id) {
    const D = Donnees.data(), f = CD.fiches.filter(x => x.matiere === id && !x.perso), der = {}; D.resultats.forEach(r => { if (CD.exercices.find(e => e.id === r.ex)?.matiere === id) der[r.ex] = r.score; });
    const n = Object.values(der), v = Object.values(D.voix[id] || {}); return { fiches: f.length, acquis: f.filter(x => D.fiches[x.id]?.statut === 'acquis').length, notes: n.length, moyenne: n.length ? n.reduce((a, b) => a + b, 0) / n.length : null, faibles: n.filter(x => x < 50).length + f.filter(x => D.fiches[x.id]?.statut === 'revoir').length + v.filter(x => !x).length };
  }
  const part = b => b.fiches ? b.acquis / b.fiches * 100 : 0;
  const resume = b => [b.fiches && `${b.acquis} sur ${pluriel(b.fiches, 'fiche')}`, b.notes && note(b.moyenne)].filter(Boolean).join(' · ') || 'À commencer';
  /* Formats travaillés en premier selon l’épreuve. */
  const ORDRE = { oral: ['oral', 'question', 'qcm'], ecrit: ['question', 'cas', 'commentaire', 'notule', 'qcm'], approf: ['cas', 'commentaire', 'question', 'notule', 'qcm'], base: ['qcm', 'question', 'cas', 'commentaire', 'notule', 'oral'] };
  function exercices(m) {
    const l = CD.exercices.filter(e => e.matiere === m.id), o = ORDRE[m.genre], rg = e => (o.indexOf(e.type) + 9) % 9;
    return m.genre === 'approf' ? l.sort((a, b) => (b.duree >= 60) - (a.duree >= 60) || b.duree - a.duree || rg(a) - rg(b)) : l.sort((a, b) => rg(a) - rg(b));
  }
  /* Le prochain entraînement : jamais fait d’abord, en alternant les formats, sinon la note la plus basse. */
  function suivant(m, filtre = () => true) {
    const D = Donnees.data(), der = {}, faits = {}; D.resultats.forEach(r => { der[r.ex] = r.score; });
    const l = exercices(m).filter(e => ORDRE[m.genre].includes(e.type) && filtre(e)); l.forEach(e => { if (e.id in der) faits[e.type] = (faits[e.type] || 0) + 1; });
    const neufs = l.filter(e => !(e.id in der)); return neufs.length ? neufs.sort((a, b) => (faits[a.type] || 0) - (faits[b.type] || 0))[0] : l.sort((a, b) => der[a.id] - der[b.id])[0];
  }
  /* La fiche à lire ensuite, en partant de la matière la moins avancée. */
  function fiche() {
    const D = Donnees.data().fiches, M = matieres().map(m => [m, part(bilan(m.id))]).sort((a, b) => a[1] - b[1]), l = M.flatMap(([m]) => CD.fiches.filter(f => f.matiere === m.id));
    return l.find(f => D[f.id]?.statut === 'revoir') || l.find(f => D[f.id]?.statut === 'encours') || l.find(f => !D[f.id]);
  }

  /* ---------- Choix du parcours ---------- */
  const noms = l => l.map(id => `<li>${matiere(id).titre}</li>`).join('');
  function detail(p) {
    if (!p) return '<p>Choisis ton parcours pour voir ses matières.</p>'; const a = approfs(p) || p.fixes, reste = NB - p.fixes.length;
    return `<div class="pc-d">${[['oral', 'À l’oral'], ['ecrit', 'À l’écrit']].map(([g, t]) => { const l = p.matieres.filter(([, e]) => (e === 'oral') === (g === 'oral')); return l.length ? `<section><h3>${t}</h3><ul>${l.map(([id, e]) => `<li>${matiere(id).titre}${e === 'oral' || e === 'ecrit' ? '' : ` <small>${MODES[e]}</small>`}${e === 'oral' && remplacant({ approfs: [...p.fixes, ...p.choix] }, id) ? (x => ` <small>${p.fixes.includes(x) ? 'remplacé à l’oral par' : 'pas d’oral si tu choisis'} ${matiere(x).titre} ; reste à réviser</small>`)(remplacant({ approfs: [...p.fixes, ...p.choix] }, id)) : ''}</li>`).join('')}</ul></section>` : ''; }).join('')}
      <section><h3>Approfondissements <small>${MODES[p.epreuve]}</small></h3>${p.fixes.map(id => `<label class="pc-c"><input type="checkbox" checked disabled>${matiere(id).titre}</label>`).join('')}${p.choix.map(id => `<label class="pc-c"><input type="${reste === 1 ? 'radio' : 'checkbox'}" name="approf" value="${id}" ${a.includes(id) ? 'checked' : ''}>${matiere(id).titre}</label>`).join('')}</section></div>
      <p class="note">${reste ? `${p.fixes.length ? `${matiere(p.fixes[0]).titre} est imposé. Choisis le second` : 'Choisis tes deux'} approfondissement${p.fixes.length ? '' : 's'}.` : 'Ces deux approfondissements sont ceux de ton parcours.'} Toutes ces matières sont obligatoires.</p><div><button class="btn">Confirmer mon parcours</button></div>`;
  }
  const choixNoms = (a, n) => `<div class="filtres" role="radiogroup" aria-label="Parcours">${proposes().map(p => `<label class="chip pc-p"><input class="sr" type="radio" name="${n}" value="${p.id}" ${p.id === a ? 'checked' : ''} required>${esc(p.nom)}</label>`).join('')}</div>`;
  const options = () => `<option value="">Je choisirai plus tard</option>${publie().filter(p => !p.ferme).map(p => `<option value="${p.id}">${esc(p.nom)}</option>`).join('')}`;
  Vues.parcours = () => { const D = Donnees.data(), p = liste().find(x => x.id === D.parcours); return titre('Mon parcours', 'Ton espace s’organise selon tes matières et tes épreuves.', p ? '<a class="btn gris" href="#/matieres">Mes matières</a>' : '') + `<form class="carte form" data-f="parcours">${choixNoms(D.parcours, 'parcours')}<div id="pc-detail" class="form">${detail(p)}</div></form><p class="nb g" style="margin-top:14px">Tu peux changer de parcours quand tu veux. Tes cours importés, tes fiches, tes notes, tes résultats et ton planning restent en place, et tout le catalogue reste ouvert.</p>`; };
  const carte = () => { const p = actuel(); return `<section class="carte form" style="align-content:start"><h2>Mon parcours</h2>${p ? `<p><strong>${esc(p.nom)}</strong></p><p>${matieres(p).map(m => `${matiere(m.id).titre} (${m.genre === 'base' ? 'à réviser, sans oral' : MODES[m.epreuve].toLowerCase()})`).join(', ')}.</p>` : '<p>Choisis ton parcours pour mettre en avant tes matières et tes épreuves.</p>'}<div class="actions"><a class="btn${p ? ' gris' : ''}" href="#/parcours">${p ? 'Modifier mon parcours' : 'Choisir mon parcours'}</a></div></section>`; };
  function rappel(page) {
    if (page !== 'accueil' && page !== 'matieres') return ''; const p = actuel(); if (p?.confirme || !proposes().length) return '';
    return `<div class="demo annonce"><span>${p ? 'Confirme tes deux approfondissements pour compléter ton espace.' : 'Choisis ton parcours pour retrouver tes matières et tes épreuves.'}</span><button data-a="pc-aller">${p ? 'Confirmer' : 'Choisir'}</button></div>`;
  }
  function enregistrer(v, f) {
    const p = proposes().find(x => x.id === v.parcours); if (!p) throw Error('Choisis ton parcours.');
    const a = [...p.fixes, ...$$('input[name=approf]:checked', f).map(x => x.value)]; if (a.length !== NB || a.some(x => !p.fixes.includes(x) && !p.choix.includes(x))) throw Error(p.fixes.length ? 'Choisis ton second approfondissement.' : 'Choisis exactement deux approfondissements.');
    Donnees.maj(d => { d.parcours = p.id; d.approfs[p.id] = a; }); location.hash = '#/matieres'; toast(`Parcours ${p.nom} enregistré`);
  }
  document.addEventListener('change', e => { if (e.target.name === 'parcours' && e.target.type === 'radio') $('#pc-detail').innerHTML = detail(proposes().find(p => p.id === e.target.value)); });

  /* ---------- Pages ---------- */
  const tuile = (m, t) => { const b = bilan(m.id), e = CD.exercices.filter(x => x.matiere === m.id).length; return `<a class="carte tuile" href="#/matiere/${m.id}">${t ? `<div class="tags">${tag(t)}</div>` : ''}<h3>${matiere(m.id).titre}</h3>${t ? `<div class="prog"><i style="width:${part(b)}%"></i></div><div class="pied"><span>${resume(b)}</span></div>` : `<div class="pied">${b.fiches + e ? `<span>${pluriel(b.fiches, 'fiche')}</span><span>${pluriel(e, 'exercice')}</span>` : '<span>Contenu à venir</span>'}</div>`}</a>`; };
  function mesMatieres() {
    const M = matieres(), s = new Set(M.map(m => m.id)), g = (t, l) => l.length ? `<h2 class="ue">${t}</h2><div class="grille">${l.join('')}</div>` : '';
    return g('Matières obligatoires', M.filter(m => m.genre === 'oral' || m.genre === 'ecrit').map(m => tuile(m, m))) + g('Approfondissements obligatoires', M.filter(m => m.genre === 'approf').map(m => tuile(m, m))) + g('Cours de base à réviser', M.filter(m => m.genre === 'base').map(m => tuile(m, m))) + g('Autres matières du catalogue', CD.matieres.filter(m => !s.has(m.id) && !m.perso).map(m => tuile(m)));
  }
  /* Carte du tableau de bord : une ligne par matière, avec l’épreuve et l’avancement. */
  function tableau() {
    const p = actuel(), M = epreuves(p); return `<div class="et"><span class="pic">${ic('matieres')}</span><div><h2>Mes épreuves</h2><p>Parcours ${esc(p.nom)}, ${pluriel(M.length, 'matière')} à préparer</p></div><a class="lien" href="#/matieres">Tout voir</a></div><div class="epr">${M.map(m => { const b = bilan(m.id); return `<a href="#/matiere/${m.id}" title="${matiere(m.id).titre}"><span class="n">${matiere(m.id).titre}</span>${tag(m)}<span class="prog"><i style="width:${part(b)}%"></i></span><small>${resume(b)}</small></a>`; }).join('')}</div>`;
  }
  const bouton = (e, t, c = 'gris') => e ? `<a class="btn ${c}" href="#/exercice/${e.id}">${t}</a>` : '';
  /* Encadré en haut d’une matière obligatoire : comment préparer cette épreuve. */
  function preparation(m) {
    const n = Object.values(Donnees.data().voix[m.id] || {}).filter(x => !x).length, b = bilan(m.id), T = {
      oral: ['Prépare ton oral', 'Explique à voix haute, structure ta réponse, puis passe devant le jury.', `${cartes(m.id).length ? `<a class="btn" href="#/interrogation/${m.id}">Question au hasard</a>` : ''}${bouton(suivant(m, e => e.type === 'oral'), 'Simuler un oral')}${bouton(suivant(m, e => e.type === 'question'), 'Rédiger une réponse')}`],
      ecrit: ['Prépare ton écrit', 'Rédige en temps réel, puis compare ta copie avec le corrigé.', bouton(suivant(m, e => e.type !== 'qcm'), 'Prochain sujet chronométré', '') + bouton(suivant(m, e => e.type === 'cas'), 'Cas pratique') + bouton(suivant(m, e => e.type === 'qcm'), 'Vérifier mes bases')],
      base: ['Cours de base à réviser', `Pas d’oral à préparer dans cette matière : ton approfondissement ${matiere(m.par).titre} le remplace pour les oraux. Révise-la pour garder des bases solides.`, bouton(suivant(m, e => e.type === 'qcm'), 'Vérifier mes bases', '') + bouton(suivant(m, e => e.type !== 'qcm'), 'S’entraîner') + `<a class="btn clair" href="#/matiere/${m.par}">Voir ${matiere(m.par).titre}</a>`],
      approf: [m.epreuve === 'ecrit3' ? 'Prépare ton épreuve de 3 heures' : 'Prépare ton approfondissement', 'Analyse, croise plusieurs notions et argumente. Garde du temps pour un sujet complet.', bouton(suivant(m, e => e.duree >= 150), 'Sujet complet de 3 h', '') + bouton(suivant(m, e => e.type === 'cas' && e.duree < 150), 'Cas complexe') + bouton(suivant(m, e => e.type !== 'cas' && e.type !== 'qcm' && e.duree < 150), 'Réflexion et analyse')],
    }[m.genre];
    return `<section class="carte form epreuve"><div class="tags">${tag(m)}${b.faibles ? `<span class="tag o">${pluriel(b.faibles, 'point')} à revoir</span>` : ''}</div><h2>${T[0]}</h2><p>${T[1]}</p><div class="actions">${T[2]}${n && m.genre === 'oral' ? `<a class="btn clair" href="#/interrogation/${m.id}?revoir=1">Mes ${n > 1 ? n + ' notions' : 'notion'} à revoir</a>` : ''}</div></section>`;
  }
  /* Exercices d’une matière, rangés selon l’épreuve. */
  function sections(m) {
    const l = exercices(m), g = (t, x) => x.length ? `<h2 class="ue">${t} (${x.length})</h2><div class="grille">${x.map(tuileEx).join('')}</div>` : '';
    if (m.genre !== 'approf') return [...ORDRE[m.genre], ...Object.keys(TYPES).filter(t => !ORDRE[m.genre].includes(t))].map(t => g(TYPES[t].nom, l.filter(e => e.type === t))).join('');
    const b = CD.bases[m.id], B = CD.exercices.filter(e => e.matiere === b && ['cas', 'commentaire', 'question'].includes(e.type) && e.duree >= 45).sort((x, y) => y.duree - x.duree), long = l.filter(e => e.duree >= 150), autre = l.filter(e => e.duree < 150);
    return g('Sujets complets de 3 heures', long) + g('Cas complexes', autre.filter(e => e.type === 'cas')) + g('Réflexion et analyse', autre.filter(e => ['commentaire', 'question', 'notule'].includes(e.type))) + g('Bases à maîtriser', autre.filter(e => ['qcm', 'oral'].includes(e.type))) + (b ? g(`Du cours de base : ${matiere(b).titre}`, B) + `<p class="nb g" style="margin-top:14px">L’approfondissement s’appuie sur le cours de base. <a class="lien" href="#/matiere/${b}">Revoir ${matiere(b).titre}</a></p>` : '');
  }

  /* ---------- Question au hasard, à expliquer à voix haute ---------- */
  let V = null;
  const cartes = id => [...CD.fiches.filter(f => f.matiere === id && !f.perso).flatMap(f => (f.cartes || []).map(c => ({ q: c.q, r: c.r, f: f.id }))), ...CD.lexique.filter(x => x.matiere === id).map(x => ({ q: `Explique la notion : ${x.t}`, r: x.d, f: x.fiche }))].map(c => ({ ...c, k: sansHtml(c.q).slice(0, 80) }));
  function tirer(id, revoir) {
    const N = Donnees.data().voix[id] || {}, tous = cartes(id).filter(c => (!revoir || N[c.k] === 0)), autres = tous.filter(c => c.k !== V?.c?.k), l = autres.length ? autres : tous, rates = l.filter(c => N[c.k] === 0), neufs = l.filter(c => !(c.k in N)), s = rates.length && Math.random() < .3 ? rates : neufs.length ? neufs : l, c = s[Math.floor(Math.random() * s.length)];
    V = { id, revoir, c, n: (V?.id === id ? V.n : 0) + 1, vue: false, ex: c && { id: `voix-${id}-${c.k}`, matiere: id, voix: true } };
  }
  Vues.interrogation = (id, q) => {
    const m = CD.matieres.find(x => x.id === id), rv = !!q.get('revoir'); if (!m) return Vues.perdu(); if (V?.id !== id || V.revoir !== rv) { V = null; tirer(id, rv); }
    const tete = titre('Question au hasard', m.titre, `<a class="btn gris" href="#/matiere/${id}">Retour à la matière</a>`), c = V.c;
    if (!c) return tete + vide(rv ? 'Plus rien à revoir' : 'Pas encore de question', rv ? 'Tu as repris toutes les notions que tu avais ratées.' : 'Les questions apparaîtront avec les fiches de cette matière.', rv ? `<a class="btn" href="#/interrogation/${id}">Continuer avec d’autres questions</a>` : '<a class="btn" href="#/matieres">Choisir une matière</a>');
    return tete + `<div class="sujet"><span>Question ${V.n}</span><h2>${c.q}</h2></div><div class="atelier"><section class="carte form" style="align-content:start"><h2>Structure ta réponse</h2><div class="rich"><ol><li><strong>Définis</strong> la notion en une phrase.</li><li><strong>Donne la règle</strong> avec son article ou son arrêt.</li><li><strong>Ajoute une limite</strong>, une exception ou une sanction.</li><li><strong>Termine par un exemple.</strong></li></ol></div><div><button class="btn gris" data-a="voix-chrono">Lancer 3 min</button></div>
      ${V.vue ? `<h2>Réponse</h2><div class="rich"><p>${c.r}</p></div>${c.f && CD.fiches.some(f => f.id === c.f) ? `<a class="lien" href="#/fiche/${c.f}">Revoir la fiche</a>` : ''}<div class="actions"><button class="btn gris" data-a="voix-suite" data-ok="0">À revoir</button><button class="btn" data-a="voix-suite" data-ok="1">J’ai su l’expliquer</button></div>` : '<div class="actions"><button class="btn orange" data-a="voix-voir">Voir la réponse</button><button class="btn gris" data-a="voix-passer">Autre question</button></div>'}</section><section class="carte">${Oral.bloc(V.ex)}</section></div>`;
  };
  const suite = () => { Oral.arreter(); tirer(V.id, V.revoir); App.rendre(); scrollTo(0, 0); };
  const A = {
    'pc-aller'() { location.hash = '#/parcours'; }, 'voix-chrono'() { Minuteur.lancer(3, 'Réponse orale', V.id); }, 'voix-voir'() { V.vue = true; App.rendre(); }, 'voix-passer': suite,
    'voix-suite'(b) { Donnees.maj(d => { (d.voix[V.id] ||= {})[V.c.k] = +b.dataset.ok; }); suite(); },
  };
  const initial = id => { if (publie().some(p => p.id === id && !p.ferme)) Donnees.maj(d => { d.parcours = id; }); };
  return { NB, MODES, GROUPES, valider, liste, publie, actuel, matieres, epreuves, de, tag, tri, bilan, part, resume, exercices, suivant, fiche, options, carte, rappel, mesMatieres, tableau, preparation, sections, initial, vider() { V = null; }, voix: () => V?.ex, A, F: { parcours: enregistrer } };
})();
