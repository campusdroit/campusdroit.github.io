/* Révisions intelligentes, diagnostic, préparation des partiels, programme de révision, Mes erreurs,
   mode examen, correcteur pédagogique, glossaire personnel et badges.
   Tout est calculé dans le navigateur à partir des données du compte (Donnees) : rien n’est envoyé ailleurs,
   sauf l’analyse par IA, facultative, qui n’apparaît que si le serveur d’IA est réglé et demande un accord explicite. */
const Progres = (() => {
  const D = () => Donnees.data(), J = Donnees.jour, auj = () => J(new Date()), apres = n => J(Donnees.plus(new Date(), n));
  const exo = id => CD.exercices.find(e => e.id === id), fic = id => CD.fiches.find(f => f.id === id);
  const PALIERS = [1, 3, 7, 15, 30, 60, 120];
  const net = s => String(s ?? '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;|&#160;/g, ' ').replace(/&amp;/g, '&').replace(/&[lg]t;/g, ' ').replace(/\s+/g, ' ').trim();
  const norm = s => net(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’']/g, ' ');
  const route = () => { const [ch, q] = location.hash.replace(/^#\/?/, '').split('?'), [p, id] = ch.split('/'); return { p, id, q: new URLSearchParams(q) }; };
  const nouvelId = p => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const NOMS = { qcm: 'QCM', cas: 'Cas pratique', question: 'Question de cours', commentaire: 'Commentaire d’arrêt', notule: 'Notule', oral: 'Oral', examen: 'Examen blanc', redac: 'Copie rédigée' };
  const jusqua = j => Math.round((new Date(j + 'T12:00') - new Date(auj() + 'T12:00')) / 864e5);
  const quand = j => { const n = jusqua(j); return n === 0 ? 'aujourd’hui' : n === 1 ? 'demain' : n === -1 ? 'hier' : n < 0 ? `il y a ${-n} jours` : `dans ${n} jours`; };

  const methode = f => /methode/.test(f.id) || /^M[ée]thode/.test(f.titre);
  const avecContenu = m => CD.fiches.some(f => f.matiere === m && !f.exemple);
  function mesMatieres() {
    const P = Parcours.matieres().map(m => m.id).filter(avecContenu); if (P.length) return P;
    const d = D(), s = new Set(); Object.keys(d.fiches).forEach(id => { const f = fic(id); if (f) s.add(f.matiere); }); d.resultats.forEach(r => r.matiere && s.add(r.matiere));
    return [...s].filter(avecContenu);
  }

  /* ---------- 1. Répétition espacée ---------- */
  function echeance(id) {
    const x = D().fiches[id]; if (!x || !(x.statut || x.vu)) return null;
    if (x.rep?.due) return x.rep.due;
    if (x.statut === 'revoir') return auj();
    return J(new Date((x.vu || Date.now()) + (x.statut === 'acquis' ? 15 : 1) * 864e5));
  }
  /* g : 0 je ne savais pas, 1 difficile, 2 bien, 3 facile. Les intervalles suivent 1, 3, 7, 15, 30 jours, raccourcis ou allongés. */
  /* Calcul commun aux fiches et aux notions (mémorisation active) : met à jour l’objet rep et renvoie la prochaine date. */
  function planifier(r, g, garder = 8) {
    let n = r.n || 0, f = r.f || 1;
    if (g === 0) { n = 0; f = Math.max(.6, f - .2); } else if (g === 1) { n = Math.max(0, n - 1); f = Math.max(.6, f - .1); } else if (g === 2) n += 1; else { n += 2; f = Math.min(1.6, f + .1); }
    n = Math.min(n, PALIERS.length - 1);
    const j = g === 0 ? 1 : Math.max(1, Math.round(PALIERS[n] * f * (g === 1 ? .6 : 1))), due = J(Donnees.plus(new Date(), j));
    Object.assign(r, { n, f: Math.round(f * 100) / 100, j, due, der: Date.now(), h: [...(r.h || []), [Date.now(), g]].slice(-garder) });
    return due;
  }
  function noter(id, g) {
    let prochain;
    Donnees.maj(d => {
      const x = d.fiches[id] ||= { statut: 'encours', vu: Date.now() }, r = x.rep ||= { n: 0, f: 1 };
      prochain = planifier(r, g);
      x.statut = g === 0 ? 'revoir' : r.n >= 4 ? 'acquis' : x.statut === 'acquis' && g >= 2 ? 'acquis' : 'encours';
    });
    return prochain;
  }
  /* Notions de la mémorisation active (cartes mentales) : même calendrier que les fiches, rangé dans d.notions.
     Chaque réponse est aussi signalée à la fiche d’origine, pour que les révisions intelligentes et le diagnostic en tiennent compte. */
  function noterNotion(id, g, fiche) {
    let prochain;
    Donnees.maj(d => {
      const x = (d.notions ||= {})[id] ||= { rep: { n: 0, f: 1 } };
      prochain = planifier(x.rep, g, 30);
      x.statut = g === 0 ? 'revoir' : x.rep.n >= 4 ? 'acquis' : 'encours';
    });
    signaler(fiche, [15, 55, 85, 95][g]);
    return prochain;
  }
  const notion = id => D().notions?.[id] || null;
  /* Choix fait à la main sur la fiche : « À revoir » la remet au jour même, « Acquise » l’espace. */
  function marquer(id, v) {
    Donnees.maj(d => { const x = d.fiches[id]; if (!x) return; if (v === 'revoir') (x.rep ||= { n: 0, f: 1 }).due = auj(); if (v === 'acquis' && !(x.rep?.n >= 3)) x.rep = { ...(x.rep || {}), n: 3, f: x.rep?.f || 1, due: apres(15) }; });
  }
  /* Un exercice raté rapproche la révision de sa fiche ; un très bon résultat l’éloigne un peu. */
  function signaler(fid, score) {
    if (!fid) return; Donnees.maj(d => {
      const x = d.fiches[fid]; if (!x) { if (score < 50) d.fiches[fid] = { statut: 'revoir', vu: Date.now(), rep: { n: 0, f: .9, due: apres(1) } }; return; }
      const r = x.rep ||= { n: 0, f: 1, due: echeance(fid) || apres(1) };
      if (score < 50) { r.f = Math.max(.6, (r.f || 1) - .1); if (!r.due || r.due > apres(1)) r.due = apres(1); } else if (score >= 85) r.f = Math.min(1.6, (r.f || 1) + .05);
    });
  }
  function aReviser() {
    const t = auj(), l = CD.fiches.map(f => ({ f, due: echeance(f.id), x: D().fiches[f.id] })).filter(o => o.due);
    const tri = (a, b) => a.due.localeCompare(b.due) || (b.x.statut === 'revoir') - (a.x.statut === 'revoir');
    return { retard: l.filter(o => o.due < t).sort(tri), jour: l.filter(o => o.due === t).sort(tri), bientot: l.filter(o => o.due > t).sort(tri) };
  }
  /* Pourquoi une fiche revient aujourd’hui : tiré de ses dernières révisions et des erreurs non retravaillées */
  function pourquoi(f) {
    const x = D().fiches[f.id] || {}, h = x.rep?.h || [], e = D().fautes.filter(y => !y.fait && y.fiche === f.id).reduce((s, y) => s + (y.n || 1), 0), r = [];
    if (h.length) r.push('dernière révision : ' + ['à revoir', 'difficile', 'bien', 'facile'][h.at(-1)[1]] + ` (${quand(J(new Date(h.at(-1)[0])))})`);
    else if (x.statut === 'revoir') r.push('marquée « À revoir »'); else if (x.vu) r.push('première révision après ta lecture');
    if (e) r.push(pluriel(e, 'erreur') + ' à retravailler sur ce thème');
    return r.join(' · ');
  }
  const nbDues = () => { const r = aReviser(); return r.retard.length + r.jour.length; };

  /* ---------- 2. Diagnostic ---------- */
  let memo = { d: null };
  function analyse() {
    const d = D(); if (memo.d === d) return memo.v;
    const P = {}, add = (fid, s, t, w) => { if (fid) (P[fid] ||= []).push({ s, t, w }); }, E = {}, Ex = new Map(CD.exercices.map(e => [e.id, e]));
    d.resultats.forEach(r => { const e = Ex.get(r.ex); if (e?.fiche) add(e.fiche, r.score, r.date, e.type === 'qcm' ? 1 : 1.5); });
    Object.entries(d.fiches).forEach(([id, x]) => (x?.rep?.h || []).forEach(([t, g]) => add(id, [10, 45, 75, 95][g] ?? 50, t, .8)));
    d.fautes.forEach(f => { if (!f.fait && f.fiche) E[f.fiche] = (E[f.fiche] || 0) + (f.n || 1); });
    const v = {};
    for (const f of CD.fiches) {
      const l = (P[f.id] || []).sort((a, b) => a.t - b.t); let sc = null;
      if (l.length >= 2) { let s = 0, w = 0; l.forEach((o, i) => { const k = o.w * (1 + i * .35); s += o.s * k; w += k; }); sc = s / w; if ((E[f.id] || 0) >= 3) sc = Math.min(sc, 60); }
      v[f.id] = { f, sc, n: l.length, err: E[f.id] || 0, niv: sc === null ? null : sc >= 75 ? 'bon' : sc >= 50 ? 'moyen' : 'faible' };
    }
    memo = { d, v }; return v;
  }
  function diagnostic(m) {
    const T = Object.values(analyse()).filter(t => t.f.matiere === m && !t.f.exemple), ev = T.filter(t => t.niv), n = T.reduce((s, t) => s + t.n, 0);
    const g = ev.length ? ev.reduce((s, t) => s + t.sc * t.n, 0) / ev.reduce((s, t) => s + t.n, 0) : null;
    return { m, T, ev, n, g, suffisant: ev.length >= 2 && n >= 5, bon: ev.filter(t => t.niv === 'bon'), moyen: ev.filter(t => t.niv === 'moyen'), faible: ev.filter(t => t.niv === 'faible'), recurrentes: T.filter(t => t.err >= 2), peu: T.filter(t => !t.niv && !methode(t.f)) };
  }
  const NIV = { bon: ['Bonne maîtrise', 'v'], moyen: ['Maîtrise partielle', ''], faible: ['Maîtrise insuffisante', 'o'] };
  function conseils(m, max = 5) {
    const dg = diagnostic(m), l = [], vus = new Set(D().resultats.map(r => r.ex));
    const pour = (fid, type) => CD.exercices.filter(e => e.fiche === fid && e.type === type).sort((a, b) => vus.has(a.id) - vus.has(b.id))[0];
    if (dg.recurrentes.length || D().fautes.some(f => !f.fait && f.matiere === m)) l.push(['Refaire tes erreurs', `${matiere(m).titre} : questions déjà manquées`, '#/revisions/erreurs?matiere=' + m]);
    [...dg.faible, ...dg.moyen].sort((a, b) => a.sc - b.sc).forEach(t => {
      l.push([`Revoir « ${t.f.titre} »`, NIV[t.niv][0], '#/revisions/seance?ids=' + t.f.id]);
      const q = pour(t.f.id, 'qcm'); if (q) l.push([`QCM : ${q.titre}`, 'Vérifier ta progression sur ce thème', '#/exercice/' + q.id]);
      const c = CD.exercices.find(e => e.fiche === t.f.id && /^mini-/.test(e.id) && !vus.has(e.id)) || pour(t.f.id, 'cas') || pour(t.f.id, 'question');
      if (c) l.push([`${NOMS[c.type]} : ${c.titre}`, 'Appliquer la notion', '#/exercice/' + c.id]);
    });
    dg.peu.filter(t => !t.f.perso).slice(0, 3).forEach(t => { const q = pour(t.f.id, 'qcm'); l.push([`Travailler « ${t.f.titre} »`, 'Pas encore assez de résultats pour juger', q ? '#/exercice/' + q.id : '#/fiche/' + t.f.id]); });
    return l.filter((x, i) => l.findIndex(y => y[2] === x[2]) === i).slice(0, max);
  }
  /* Garde la trace des notions faibles, pour reconnaître une difficulté surmontée. */
  function suivreFaibles() {
    const A = analyse(), faibles = Object.values(A).filter(t => t.niv === 'faible').map(t => t.f.id), p = D().perso.faibles || {};
    const neuves = faibles.filter(id => !p[id]); if (neuves.length) Donnees.maj(d => { d.perso.faibles ||= {}; neuves.forEach(id => { d.perso.faibles[id] = Date.now(); }); });
  }

  /* ---------- 5. Mes erreurs ---------- */
  const auto = () => D().perso.autoErreurs !== false;
  function noterFaute(e, q, choix, type = 'qcm') {
    const k = cleQ(q), txt = i => net(q.choix[i]);
    Donnees.maj(d => {
      const x = d.fautes.find(f => f.ex === e.id && f.cle === k && !f.fait);
      if (x) { x.n = (x.n || 1) + 1; x.date = Date.now(); x.ch = choix.map(txt); x.type = type; return; }
      d.fautes.push({ id: nouvelId('f'), ex: e.id, cle: k, fiche: e.fiche || '', matiere: e.matiere, type, qt: net(q.q).slice(0, 600), ch: choix.map(txt), bon: q.bonnes.map(txt), expl: net(q.explication).slice(0, 900), date: Date.now(), n: 1, fait: 0 });
      if (d.fautes.length > 1500) d.fautes = d.fautes.slice(-1500);
    });
  }
  function reponseQcm(e, q, choix, ok, type = 'qcm') {
    if (ok) { const k = cleQ(q); if (D().fautes.some(f => f.ex === e.id && f.cle === k && !f.fait)) Donnees.maj(d => { d.fautes.forEach(f => { if (f.ex === e.id && f.cle === k && !f.fait) f.fait = Date.now(); }); }); }
    else if (auto()) noterFaute(e, q, choix, type);
  }
  const boutonFaute = i => auto() ? '' : `<button type="button" class="btn gris" style="margin-top:10px" data-a="faute-ajout" data-i="${i}">Ajouter à Mes erreurs</button>`;

  /* ---------- Quiz générique : erreurs à refaire ---------- */
  let Q = null;
  function quizErreurs(ids) {
    const l = D().fautes.filter(f => ids.includes(f.id)).map(f => { const e = exo(f.ex), q = e?.questions?.find(x => cleQ(x) === f.cle); return q && { e, q, f }; }).filter(Boolean);
    Q = { l, i: 0, rep: [], cle: '#/revisions/quiz' }; location.hash = '#/revisions/quiz';
  }
  function vueQuiz() {
    if (!Q?.l.length) return titre('Refaire mes erreurs', '') + vide('Aucune question à refaire', 'Les questions de tes QCM manquées apparaîtront ici.', '<a class="btn" href="#/revisions/erreurs">Mes erreurs</a>');
    const n = Q.l.length;
    if (Q.i >= n) { const b = Q.rep.filter(r => r.ok).length; return titre('Refaire mes erreurs', `${b} sur ${n}`) + `<div class="carte qcm"><div class="resultat" style="margin:0 0 16px"><strong>${b} sur ${n}</strong><span>${b === n ? 'Toutes tes erreurs sont corrigées. Bravo !' : 'Les questions encore manquées restent dans Mes erreurs.'}</span></div>${Q.l.map(({ q }, i) => `<div class="corr"><h3>${Q.rep[i].ok ? '✓' : '✗'} ${q.q}</h3><p>${q.explication}</p></div>`).join('')}<div class="actions"><a class="btn" href="#/revisions/erreurs">Retour à Mes erreurs</a></div></div>`; }
    const { e, q } = Q.l[Q.i], r = Q.rep[Q.i], multi = q.bonnes.length > 1;
    return titre('Refaire mes erreurs', `${matiere(e.matiere).titre} · ${esc(e.titre)}`) + `<div class="carte qcm"><p>Question ${Q.i + 1} sur ${n}</p><div class="prog"><i style="width:${(Q.i + (r ? 1 : 0)) / n * 100}%"></i></div><h2 id="qq" tabindex="-1">${q.q}</h2><div class="choix" role="group" aria-labelledby="qq">${q.choix.map((c, i) => { const bon = q.bonnes.includes(i), pris = r?.choix.includes(i); return `<label class="${r ? bon ? 'bon' : pris ? 'faux' : '' : ''}"><input type="${multi ? 'checkbox' : 'radio'}" name="qz" value="${i}" ${pris ? 'checked' : ''} ${r ? 'disabled' : ''}><span>${c}</span>${r && bon ? '<em>Bonne réponse</em>' : r && pris ? '<em>Ta réponse</em>' : ''}</label>`; }).join('')}</div>${r ? `<div class="expl" role="status"><strong>${r.ok ? 'Exact.' : 'Ce n’est pas ça.'}</strong> ${q.explication}</div>` : ''}<button class="btn" data-a="quiz">${r ? Q.i + 1 < n ? 'Question suivante' : 'Voir mon résultat' : 'Valider'}</button></div>`;
  }

  /* ---------- 3. Programme de révision ---------- */
  const hh = t => +t.slice(0, 2) + t.slice(3) / 60, hm = h => `${Donnees.p2(Math.floor(h))}:${Donnees.p2(Math.round(h % 1 * 60))}`;
  const FENETRES = { matin: [8, 12.5], aprem: [13.5, 18.5], soir: [18, 22], tout: [8, 22] };
  const court = t => norm(t).replace(/^droit (de la |des |du |de l |d )?/, '').replace(/^(la |le |les |l )/, '');
  function devinerMatiere(t) { const n = norm(t); return CD.matieres.filter(m => avecContenu(m.id)).sort((a, b) => b.titre.length - a.titre.length).find(m => n.includes(norm(m.titre)) || n.includes(court(m.titre)))?.id || ''; }
  const examens = () => D().agenda.filter(e => e.type === 'examen' && e.date >= auj()).sort((a, b) => (a.date + a.debut).localeCompare(b.date + b.debut)).map(e => ({ ...e, matiere: e.matiere || devinerMatiere(e.titre) }));
  function creneau(occ, dh, pref, date) {
    const now = new Date(), min = date === auj() ? now.getHours() + now.getMinutes() / 60 + .5 : 0;
    for (const w of [FENETRES[pref] || FENETRES.tout, FENETRES.tout]) {
      let t = Math.ceil(Math.max(w[0], min) * 4) / 4;
      for (const [a, b] of occ.filter(o => o[1] > t && o[0] < w[1]).sort((x, y) => x[0] - y[0])) { if (a - t >= dh) return t; t = Math.max(t, Math.ceil((b + .25) * 4) / 4); }
      if (w[1] - t >= dh) return t;
    }
    return null;
  }
  const occupes = (agenda, date) => agenda.filter(e => e.date === date).map(e => [hh(e.debut), hh(e.fin)]);
  /* Choisit la ressource d’une séance : thème le plus fragile, puis exercice pas encore fait. */
  function ressource(m, act, examProche) {
    const A = Object.values(analyse()).filter(t => t.f.matiere === m && !t.f.exemple && !t.f.perso), vus = new Set(D().resultats.map(r => r.ex));
    const faible = A.filter(t => t.niv && t.niv !== 'bon').sort((a, b) => a.sc - b.sc)[0], neuve = A.find(t => !D().fiches[t.f.id] && !methode(t.f));
    const ex = (types, fid) => CD.exercices.filter(e => e.matiere === m && types.includes(e.type) && (!fid || e.fiche === fid)).sort((a, b) => vus.has(a.id) - vus.has(b.id))[0];
    if (act === 'qcm') { const e = ex(['qcm'], faible?.f.id) || ex(['qcm']); if (e) return ['QCM', '#/exercice/' + e.id]; act = 'fiches'; }
    if (act === 'exercice') { const b = examProche && CD.exercices.find(e => e.matiere === m && e.epreuve && !D().examens.some(x => x.ex === e.id && x.etat === 'fini')); if (b) return ['Examen blanc', '#/exercice/' + b.id]; const e = ex(['cas', 'question', 'commentaire', 'notule'], faible?.f.id) || ex(['cas', 'question', 'commentaire', 'notule']); if (e) return [NOMS[e.type], '#/exercice/' + e.id]; }
    if (neuve && !faible) return ['Nouvelle fiche', '#/fiche/' + neuve.f.id];
    return ['Fiches', '#/revisions/seance?matiere=' + m];
  }
  function generer() {
    const d = D(), P = d.perso.prog; if (!P) throw Error('Indique d’abord tes disponibilités.');
    const X = examens(), dernier = X.length ? X[X.length - 1].date : null, horizon = Math.min(42, dernier ? Math.max(1, jusqua(dernier)) : 14);
    const mats = [...new Set([...X.map(e => e.matiere).filter(Boolean), ...mesMatieres()])]; if (!mats.length) throw Error('Choisis d’abord ton parcours ou ouvre quelques fiches : CampusDroit ne sait pas encore quelles matières réviser.');
    const recent = {}; Donnees.periode(0).forEach(j => { const t = d.tempsMat[J(j)] || {}; for (const m in t) recent[m] = (recent[m] || 0) + t[m] / 60; });
    const facteur = m => { const g = diagnostic(m).g; return (P.difficiles?.includes(m) ? 1.5 : 1) * (g === null ? 1.1 : g < 50 ? 1.4 : g < 75 ? 1.15 : .85) / (1 + (recent[m] || 0) / 300); };
    const F = Object.fromEntries(mats.map(m => [m, facteur(m)])), dateExam = m => X.find(e => e.matiere === m)?.date;
    const ACTS = { equilibre: ['fiches', 'qcm', 'exercice'], exercices: ['qcm', 'exercice', 'qcm', 'fiches'], fiches: ['fiches', 'qcm', 'fiches'] }[P.mix] || ['fiches', 'qcm', 'exercice'];
    const agenda = d.agenda.filter(e => !(e.prog && !e.fait && e.date >= auj())), nouv = [], alloc = {}, rot = {};
    for (let k = 0; k < horizon; k++) {
      const date = apres(k), M = +P.jours[new Date(date + 'T12:00').getDay()] || 0; if (M < 15) continue;
      const libres = mats.filter(m => !dateExam(m) || dateExam(m) > date); if (!libres.length) continue;
      let R = M, nb = 0, deja = [];
      const poser = (min, m, act, titreS, lien) => { const occ = occupes([...agenda, ...nouv], date), t = creneau(occ, min / 60, P.moment, date); if (t === null) return false; nouv.push({ id: nouvelId('p'), titre: titreS.slice(0, 80), date, debut: hm(t), fin: hm(t + min / 60), type: 'revision', prog: 1, matiere: m, act, lien, fait: 0 }); R -= min; nb++; return true; };
      const dues = CD.fiches.filter(f => { const e = echeance(f.id); return e && e <= date; }).length;
      if (dues && M >= 40) { const l = Math.min(20, Math.max(10, dues * 4)); poser(l, '', 'rev', `Révisions espacées · ${pluriel(dues, 'fiche')}`, '#/revisions/seance'); }
      const nf = d.fautes.filter(f => !f.fait && f.type !== 'redac' && mats.includes(f.matiere)).length; // erreurs à refaire, tous les 3 jours
      if (nf && k % 3 === 0 && R >= 35) poser(15, '', 'err', `Refaire mes erreurs · ${pluriel(nf, 'question')}`, '#/revisions/erreurs');
      while (R >= 20 && nb < 4) {
        const score = m => { const de = dateExam(m), p = de ? 1 + 5 / (Math.max(0, jusqua(de) - k) + 1) : 1; return F[m] * p / (1 + (alloc[m] || 0) / 90) / (deja.includes(m) ? 3 : 1); };
        const m = libres.slice().sort((a, b) => score(b) - score(a))[0], min = Math.min(+P.seance || 45, R); if (min < 20) break;
        const de = dateExam(m), act = ACTS[(rot[m] = (rot[m] || 0) + 1) % ACTS.length], [nom, lien] = ressource(m, act, de && jusqua(de) - k <= 7);
        if (!poser(min, m, act, `${matiere(m).titre} · ${nom}`, lien)) break;
        alloc[m] = (alloc[m] || 0) + min; deja.push(m);
      }
    }
    Donnees.maj(x => { x.agenda = x.agenda.filter(e => !(e.prog && !e.fait && e.date >= auj())).concat(nouv); x.perso.progGenere = Date.now(); });
    return nouv.length;
  }
  function reprogrammer(id) {
    const d = D(), e = d.agenda.find(x => x.id === id), P = d.perso.prog; if (!e) return false;
    const min = Math.round((hh(e.fin) - hh(e.debut)) * 60);
    for (let k = 0; k < 14; k++) {
      const date = apres(k), M = P ? +P.jours[new Date(date + 'T12:00').getDay()] || 0 : 120, deja = d.agenda.filter(x => x.prog && x.date === date && x.id !== id).reduce((s, x) => s + (hh(x.fin) - hh(x.debut)) * 60, 0);
      if (deja + min > Math.max(M, min)) continue;
      const t = creneau(occupes(d.agenda.filter(x => x.id !== id), date), min / 60, P?.moment, date); if (t === null) continue;
      Donnees.maj(x => { const y = x.agenda.find(z => z.id === id); if (y) Object.assign(y, { date, debut: hm(t), fin: hm(t + min / 60) }); }); return date;
    }
    return false;
  }
  const manquees = () => D().agenda.filter(e => e.prog && !e.fait && e.date < auj()).sort((a, b) => b.date.localeCompare(a.date));

  /* ---------- 6. Mode examen ---------- */
  const enCours = id => D().examens.find(x => x.ex === id && x.etat === 'encours');
  const parties = e => e.epreuve || [];
  let T = null; // chronomètre de l’épreuve ouverte
  const reste = (e, x) => e.duree * 60 - (x.ecoule || 0) - (T && T.sid === x.id ? (Date.now() - T.t0) / 1000 : 0);
  function solderTemps() {
    if (!T) return; const t = T; T = null; clearInterval(t.iv);
    const s = Math.round((Date.now() - t.t0) / 1000); Donnees.maj(d => { const x = d.examens.find(y => y.id === t.sid); if (x) { x.ecoule = (x.ecoule || 0) + s; x.maj = Date.now(); } });
  }
  function demarrerTemps(e, x) {
    solderTemps(); T = { sid: x.id, t0: Date.now(), iv: setInterval(() => {
      const r = reste(e, D().examens.find(y => y.id === x.id) || x), z = $('[data-exam-temps]'); if (!z) return solderTemps();
      z.textContent = horloge(Math.max(0, r)); z.classList.toggle('alerte', r < 600);
      if (r <= 0) { terminer(e.id, true); return; }
      if (Date.now() - T.t0 > 20000) { solderTemps(); demarrerTemps(e, D().examens.find(y => y.id === x.id)); }
    }, 1000) };
  }
  const horloge = s => { s = Math.round(s); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60; return `${h ? h + ' h ' : ''}${Donnees.p2(m)} min ${Donnees.p2(x)}`; };
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && T) { const t = T; solderTemps(); if (route().p === 'examen') T = { ...t, t0: Date.now(), iv: null, pause: 1 }; } else if (T?.pause) { const e = exo(route().id), x = e && enCours(e.id); T = null; if (x) demarrerTemps(e, x); } });
  function lancer(id) {
    const e = exo(id); if (!e?.epreuve) return;
    if (!enCours(id)) Donnees.maj(d => { d.examens.push({ id: nouvelId('x'), ex: id, debut: Date.now(), maj: Date.now(), ecoule: 0, etat: 'encours', i: 0, rep: {}, qcm: {} }); });
    location.hash = '#/examen/' + id;
  }
  function terminer(id, temps) {
    const e = exo(id), x = enCours(id); if (!e || !x) return; solderTemps();
    const y = D().examens.find(z => z.id === x.id); let b = 0, n = 0; const faux = [];
    parties(e).filter(p => p.t === 'qcm').forEach(p => { const qe = exo(p.ex); (qe?.questions || []).forEach(q => { n++; const pris = y.qcm[p.ex + '|' + cleQ(q)] || [], bons = q.bonnes.map(i => net(q.choix[i])); const ok = pris.length === bons.length && pris.every(t => bons.includes(t)); if (ok) b++; else faux.push([qe, q, pris]); reponseQcm(qe, q, pris.map(t => q.choix.findIndex(c => net(c) === t)).filter(i => i >= 0), ok, 'examen'); }); });
    Donnees.maj(d => { const z = d.examens.find(w => w.id === x.id); Object.assign(z, { etat: 'fini', fin: Date.now(), score: n ? { b, n } : null, auto: !!temps }); });
    parties(e).filter(p => p.t === 'qcm').forEach(p => { const qe = exo(p.ex); if (qe && n) App.resultatPublic(qe, b / n * 100); });
    if (e.fiche) faux.forEach(([qe]) => signaler(qe.fiche, 0));
    if (temps) toast('Temps écoulé : ton épreuve a été remise automatiquement.');
    location.hash = `#/examen/${id}?r=${x.id}`;
  }
  function vueExamen(id, q) {
    const e = exo(id); if (!e?.epreuve) return Vues.perdu();
    const r = q.get('r'); if (r) return resultatExamen(e, D().examens.find(x => x.id === r && x.ex === id));
    const x = enCours(id); if (!x) return titre(e.titre, 'Mode examen') + vide('Aucune épreuve en cours', 'Lance l’épreuve depuis la page de l’examen blanc.', `<a class="btn" href="#/exercice/${id}">Ouvrir l’examen blanc</a>`);
    const P = parties(e), i = Math.min(x.i || 0, P.length - 1), p = P[i], fait = k => { const pp = P[k]; return pp.t === 'qcm' ? (exo(pp.ex)?.questions || []).some(qq => x.qcm[pp.ex + '|' + cleQ(qq)]?.length) : !!x.rep[pp.k]?.trim(); };
    let corps = '';
    if (p.t === 'qcm') { const qe = exo(p.ex); corps = (qe?.questions || []).map((qq, k) => { const cle = p.ex + '|' + cleQ(qq), pris = x.qcm[cle] || [], multi = qq.bonnes.length > 1; return `<fieldset class="choix exq"><legend><b>${k + 1}.</b> ${qq.q}${multi ? ' <small>(plusieurs réponses)</small>' : ''}</legend>${qq.choix.map(c => `<label><input type="${multi ? 'checkbox' : 'radio'}" name="${esc(cle)}" data-exam-qcm="${esc(cle)}" value="${esc(net(c))}" ${pris.includes(net(c)) ? 'checked' : ''}><span>${c}</span></label>`).join('')}</fieldset>`; }).join(''); }
    else corps = `<div class="rich">${p.consigne}</div><label class="champ" style="margin-top:14px"><span>Ta réponse<span class="mots" data-mots="exam"></span></span><textarea rows="16" data-exam-k="${p.k}" data-sid="${x.id}">${esc(x.rep[p.k])}</textarea></label>`;
    return `<div class="exam-tete carte"><div><p class="nb" style="text-align:left;margin:0">Mode examen · corrigé masqué jusqu’à la fin</p><h1>${e.titre}</h1></div><div class="exam-temps" role="timer" aria-live="off"><small>Temps restant</small><strong data-exam-temps>${horloge(Math.max(0, reste(e, x)))}</strong></div></div>
      <nav class="filtres exam-nav" aria-label="Parties de l’épreuve">${P.map((pp, k) => `<button class="chip ${fait(k) ? 'fait' : ''}" data-a="exam-aller" data-id="${id}" data-i="${k}" ${k === i ? 'aria-current="true"' : ''}>${esc(pp.court || pp.titre)}${fait(k) ? ' ✓' : ''}</button>`).join('')}</nav>
      <section class="carte"><h2>${esc(p.titre)}</h2>${corps}<p class="nb" style="text-align:left;margin-top:10px">Tes réponses s’enregistrent automatiquement sur cet appareil.</p>
      <div class="actions" style="margin-top:14px">${i > 0 ? `<button class="btn gris" data-a="exam-aller" data-id="${id}" data-i="${i - 1}">← Précédente</button>` : ''}${i < P.length - 1 ? `<button class="btn" data-a="exam-aller" data-id="${id}" data-i="${i + 1}">Suivante →</button>` : ''}</div></section>
      <div class="actions" style="margin-top:var(--ecart)"><button class="btn orange" data-a="exam-finir" data-id="${id}">Terminer l’épreuve</button><button class="btn gris" data-a="exam-pause" data-id="${id}">Quitter et reprendre plus tard</button></div>`;
  }
  function resultatExamen(e, x) {
    if (!x || x.etat !== 'fini') return Vues.perdu();
    const P = parties(e), fiches = new Set([e.fiche].filter(Boolean)), qcm = [];
    P.filter(p => p.t === 'qcm').forEach(p => { const qe = exo(p.ex); (qe?.questions || []).forEach(q => { const pris = x.qcm[p.ex + '|' + cleQ(q)] || [], bons = q.bonnes.map(i => net(q.choix[i])), ok = pris.length === bons.length && pris.every(t => bons.includes(t)); if (!ok && qe.fiche) fiches.add(qe.fiche); qcm.push(`<div class="corr"><h3>${ok ? '✓' : '✗'} ${q.q}</h3><p><b>Ta réponse :</b> ${pris.length ? pris.map(esc).join(' ; ') : '<i>sans réponse</i>'}<br><b>Bonne réponse :</b> ${bons.map(esc).join(' ; ')}</p><p>${q.explication}</p></div>`); }); });
    const red = P.filter(p => p.t === 'texte').map(p => { const blocs = (p.corr || []).map(k => e.corrige[k]).filter(Boolean), an = analyser(e, { [p.k]: x.rep[p.k] || '' }, p.corr, p.k === 'refl' ? 'reflexion' : 'examen-q'); an.notions.forEach(n => n.fiche && fiches.add(n.fiche)); return `<section class="carte" style="margin-top:var(--ecart)"><h2>${esc(p.titre)}</h2><div class="rich">${p.consigne}</div><h3>Ta réponse</h3><div class="copie">${x.rep[p.k]?.trim() ? esc(x.rep[p.k]) : '<i>Pas de réponse.</i>'}</div><h3>Éléments attendus (corrigé)</h3>${blocs.map(c => `<div class="corr"><h3>${c.titre}</h3><div class="rich">${c.html}</div></div>`).join('')}<details class="faq"><summary>Analyse pédagogique de ta réponse</summary>${analyseHtml(an, e)}</details></section>`; }).join('');
    Etat.notes = x.notes || {};
    const tot = e.bareme.reduce((s, b) => s + b.points, 0);
    return titre('Résultat de l’épreuve', `${e.titre} · ${dateFr(x.fin, { day: 'numeric', month: 'long', year: 'numeric' })}`, `<div class="actions"><a class="btn gris" href="#/exercice/${e.id}">Retour à l’examen blanc</a></div>`) +
      `<div class="kpis"><div class="carte"><p>Temps utilisé</p><strong>${duree(Math.min(e.duree * 60, x.ecoule || 0))}</strong></div><div class="carte"><p>Durée prévue</p><strong>${duree(e.duree * 60)}</strong></div>${x.score ? `<div class="carte"><p>QCM</p><strong>${x.score.b} sur ${x.score.n}</strong></div>` : ''}<div class="carte"><p>Note auto-évaluée</p><strong>${x.note != null ? note(x.note) : '–'}</strong></div></div>
      ${qcm.length ? `<section class="carte"><h2>Partie QCM : score calculé automatiquement</h2>${qcm.join('')}</section>` : ''}${red}
      <section class="carte" style="margin-top:var(--ecart)"><h2>Évalue tes réponses rédigées</h2><p class="note">Compare ta copie au corrigé, critère par critère. Cette note est <b>indicative</b> : elle ne remplace pas la correction d’un enseignant.</p>${e.bareme.map((b, i) => `<div class="bar"><span>${b.critere} (${pluriel(b.points, 'point')})</span><div class="seg" role="group" aria-label="${esc(b.critere)}">${[['0', 'Non'], ['.5', 'En partie'], ['1', 'Oui']].map(([v, t]) => `<button data-a="exam-critere" data-sid="${x.id}" data-i="${i}" data-v="${v}" aria-pressed="${x.notes?.[i] === +v}" ${x.note != null ? 'disabled' : ''}>${t}</button>`).join('')}</div></div>`).join('')}<div class="resultat"><strong id="exam-total">${x.note != null ? note(x.note) : `${Object.keys(x.notes || {}).length === e.bareme.length ? note(e.bareme.reduce((s, b, i) => s + b.points * x.notes[i], 0) / tot * 100) : '–/20'}`}</strong>${x.note != null ? '<span>Note enregistrée</span>' : `<button class="btn" data-a="exam-noter" data-sid="${x.id}" ${Object.keys(x.notes || {}).length < e.bareme.length ? 'disabled' : ''}>Enregistrer ma note</button>`}</div></section>
      <section class="carte" style="margin-top:var(--ecart)"><h2>Notions à retravailler</h2><div class="suite large rv">${[...fiches].map(fic).filter(Boolean).map(f => `<a href="#/fiche/${f.id}"><span>${f.titre}</span><small>${matiere(f.matiere).titre}</small></a>`).join('') || '<p class="nb">Rien de particulier : bravo.</p>'}${D().fautes.some(f => f.type === 'examen' && !f.fait) ? '<a href="#/revisions/erreurs?type=examen"><span>Refaire les questions manquées</span><small>Mes erreurs</small></a>' : ''}</div></section>`;
  }
  const historique = id => D().examens.filter(x => x.ex === id && x.etat === 'fini').sort((a, b) => b.fin - a.fin);
  function blocExamen(e) {
    if (!e.epreuve) return '';
    const x = enCours(e.id), h = historique(e.id);
    return `<section class="carte exam-bloc" style="margin-bottom:var(--ecart)"><div class="et"><span class="pic">${ic('horloge')}</span><div><h2>Mode examen</h2><p>Conditions réelles : ${duree(e.duree * 60)}, chronomètre, corrigé masqué jusqu’à la fin.</p></div></div>
      ${x ? `<p class="note">Épreuve en cours : il te reste ${duree(Math.max(0, reste(e, x)))}. Le chronomètre s’arrête quand tu quittes l’épreuve.</p><div class="actions"><a class="btn" href="#/examen/${e.id}">Reprendre l’épreuve</a></div>` : `<div class="actions"><button class="btn" data-a="exam-lancer" data-id="${e.id}">Lancer l’épreuve</button></div>`}
      ${h.length ? `<h3 style="margin-top:16px">Mes épreuves terminées</h3><div class="suite large rv">${h.map(y => `<a href="#/examen/${e.id}?r=${y.id}"><span>${dateFr(y.fin, { day: 'numeric', month: 'long', year: 'numeric' })}</span><small>${duree(Math.min(e.duree * 60, y.ecoule || 0))}${y.score ? ` · QCM ${y.score.b}/${y.score.n}` : ''}${y.note != null ? ' · ' + note(y.note) : ''}</small></a>`).join('')}</div>` : ''}</section>`;
  }
  const verrou = e => !!(e.epreuve && enCours(e.id));

  /* ---------- 4. Correcteur pédagogique (local) ---------- */
  const VIDES = new Set('dans pour avec sans sont elle elles leur leurs mais donc plus moins cette celui celle ceux entre comme etre avoir fait faire tout tous toute toutes peut doit aussi meme selon apres avant lorsque quand dont ainsi alors encore deja tres bien'.split(' '));
  const ETIQUETTES = /^(d[ée]finitions?|fonctions?|plan( propos[ée]| type)?|conclusion|probl[ée]matique|introduction|constat de d[ée]part|[àa] mobiliser|raisonnements? possibles?|erreurs? fr[ée]quentes?|domaine|[ée]l[ée]ments?|port[ée]e|peines?|avantages|limites?|critiques?|crit[èe]re|lien|diff[ée]rence|passage|d[ée]lais|prolongations|interruption|distinction [àa] faire|[àa] valoriser|garanties?( communes)?|utilit[ée].*|point commun|comparaisons? utiles?|plan type|cons[ée]quences?|mise en demeure|objet|lieu|dur[ée]e|recel|blanchiment|cumul|proc[ée]dure|qualification|r[èe]gle|application|solution|faits|majeure|mineure|[ivx]+\.|[ab]\.|\d+\.)\s*[:.]?$/i;
  const mots = s => norm(s).split(/[^a-z0-9]+/).filter(w => w.length > 3 && !VIDES.has(w));
  const REFS = /\b(?:art(?:icle)?s?\.?\s*)((?:[LRD]\.?\s?\*?\s?)?\d+(?:[-–]\d+)*(?:\s?(?:bis|ter|[A-Z])\b)?)/gi, ANNEE = /\b(1[89]\d\d|20[0-4]\d)\b/g;
  let corpus = null;
  const corp = () => corpus ||= norm(JSON.stringify([CD.fiches.map(f => [f.titre, f.plan, f.aRetenir, f.articles, f.arrets, f.cartes]), CD.exercices.map(e => [e.enonce, e.corrige]), CD.arrets || [], CD.articles || []]));
  function analyser(e, champs, idx, type = e.type) {
    const blocs = idx ? idx.map(k => e.corrige[k]).filter(Boolean) : e.corrige || [], html = blocs.map(c => c.titre + ' ' + c.html).join(' '), texte = Object.values(champs).join('\n'), nt = norm(texte), racines = new Set(mots(texte).map(w => w.slice(0, 6)));
    const present = t => { const m = mots(t); if (!m.length) return nt.includes(norm(t)); const k = m.filter(w => racines.has(w.slice(0, 6))).length; return k / m.length >= .6; };
    const att = [], vu = new Set(), ajouter = (t, genre, fiche) => { const c = norm(t); if (!c || vu.has(c) || c.length < 3) return; vu.add(c); att.push({ t, genre, fiche, ok: false }); };
    [...html.matchAll(/<strong>(.*?)<\/strong>/g)].map(m => net(m[1]).replace(/[\s:.,;]+$/, '')).filter(t => t.length >= 3 && t.length <= 70 && !ETIQUETTES.test(t)).forEach(t => ajouter(t, 'notion'));
    const nh = norm(html); CD.lexique.forEach(l => { const b = norm(l.t.replace(/\s*\(.*\)/, '')); if (b.length > 4 && nh.includes(b)) ajouter(l.t.replace(/\s*\(.*\)/, ''), 'lexique', l.fiche); });
    [...net(html).matchAll(REFS)].forEach(m => ajouter('art. ' + m[1].replace(/\s+/g, ' ').trim(), 'ref'));
    att.forEach(a => { a.ok = a.genre === 'ref' ? nt.replace(/\s/g, '').includes(norm(a.t).replace(/^art\.?/, '').replace(/\s/g, '')) : present(a.t); });
    const rang = { notion: 0, ref: 1, lexique: 2 }, liste = att.slice(0, 40), ok = liste.filter(a => a.ok), manque = liste.filter(a => !a.ok).sort((x, y) => rang[x.genre] - rang[y.genre]);
    const S = [], B = [], v = k => (champs[k] || '').trim(), nmots = texte.trim().split(/\s+/).filter(Boolean).length;
    if (!nmots) S.push('Ta copie est vide : rédige ta réponse avant de demander une analyse.');
    else if (type === 'cas') {
      [['faits', 'la qualification des faits'], ['probleme', 'le problème de droit'], ['majeure', 'la règle de droit (majeure)'], ['mineure', 'l’application aux faits (mineure)'], ['conclusion', 'la conclusion']].forEach(([k, t]) => v(k) ? B.push(`Tu as rédigé ${t}.`) : S.push(`Il manque ${t}.`));
      if (v('probleme') && !v('probleme').includes('?')) S.push('Formule le problème de droit sous forme de question.');
      if (v('majeure') && !REFS.test(v('majeure')) && !/\b(arr[êe]t|cass|crim|civ|com\.|cjue|cjce|ce,)/i.test(v('majeure'))) S.push('Ta majeure ne cite ni texte ni décision : appuie la règle sur une source du cours.'); REFS.lastIndex = 0;
      if (v('majeure') && v('mineure') && v('mineure').length < v('majeure').length * .5) S.push('L’application aux faits est courte par rapport à la règle : reprends chaque condition et confronte-la aux faits.');
      if (v('conclusion') && !/\b(oui|non|peut|pourra|ne pourra|doit|sera|n.est pas|est)\b/i.test(v('conclusion'))) S.push('Ta conclusion doit répondre clairement à la question posée.');
    } else if (type === 'commentaire') {
      ['faits', 'procedure', 'probleme', 'solution'].forEach(k => v(k) || S.push(`La fiche d’arrêt est incomplète : ${({ faits: 'faits', procedure: 'procédure', probleme: 'problème de droit', solution: 'solution' })[k]}.`));
      if (v('probleme') && !v('probleme').includes('?')) S.push('Le problème de droit doit être une question.');
      const plan = ['ia', 'ib', 'iia', 'iib'].filter(v); plan.length === 4 ? B.push('Ton plan comporte bien deux parties et deux sous-parties.') : S.push('Le plan attendu comporte deux parties, chacune en deux sous-parties.');
      if (v('intro') && !/\bII\b|seconde|deuxi[èe]me/i.test(v('intro'))) S.push('L’introduction doit annoncer ton plan.');
    } else {
      const plan = v('plan') || texte;
      if (/\bI\b.*\bII\b|\bI\.|\b1\.|\bA\.|premi[èe]re partie/s.test(plan)) B.push('Ta réponse est organisée en parties.'); else S.push('Organise ta réponse : une courte introduction, puis un plan apparent (I, II ou des étapes numérotées).');
      if (nmots < 120) S.push(`Ta réponse est courte (${pluriel(nmots, 'mot')}) : développe les conditions, les effets et un exemple.`);
      if ((type === 'reflexion' || type === 'question' && /r[ée]flexion/i.test(net(e.enonce))) && !/\?/.test(texte)) S.push('Pour un sujet de réflexion, pose une problématique sous forme de question.');
    }
    const refsCopie = [...new Set([...texte.matchAll(REFS)].map(m => m[1].replace(/\s+/g, ' ').trim()))], C = corp();
    const douteuses = refsCopie.filter(r => !C.replace(/\s/g, '').includes(norm(r).replace(/\s/g, ''))).map(r => 'art. ' + r);
    const annees = [...new Set([...texte.matchAll(/\b(?:arr[êe]t|cass|crim|civ|com|cjue|cjce|ce)\.?[^\n]{0,40}?\b(1[89]\d\d|20[0-4]\d)\b/gi)].map(m => m[0].trim()))].filter(a => !C.includes(norm(a).match(/\d{4}/)[0]));
    const notions = manque.filter(a => a.genre === 'lexique' && a.fiche).map(a => ({ t: a.t, fiche: a.fiche })).concat(e.fiche ? [{ t: fic(e.fiche)?.titre, fiche: e.fiche }] : []);
    const plan = blocs.flatMap(c => [...c.html.matchAll(/<li><strong>((?:I|II|III)\. [^<]+)<\/strong>/g)].map(m => net(m[1])));
    return { ok, manque, total: liste.length, S, B, douteuses: [...douteuses, ...annees], notions: notions.filter((n, i) => n.t && notions.findIndex(m => m.fiche === n.fiche) === i), plan, nmots };
  }
  function analyseHtml(a, e) {
    const pct = a.total ? Math.round(a.ok.length / a.total * 100) : null;
    return `<div class="analyse">${pct !== null ? `<p class="note">${a.ok.length} élément${a.ok.length > 1 ? 's' : ''} attendu${a.ok.length > 1 ? 's' : ''} sur ${a.total} retrouvé${a.ok.length > 1 ? 's' : ''} dans ta copie (${pct} %). C’est un <b>repère</b>, pas une note.</p>` : ''}
      ${a.ok.length || a.B.length ? `<h3>Points réussis</h3><ul>${a.B.map(x => `<li>${x}</li>`).join('')}${a.ok.length ? `<li>Notions présentes : ${a.ok.map(x => esc(x.t)).join(', ')}.</li>` : ''}</ul>` : ''}
      ${a.manque.length ? `<h3>Éléments manquants ou non repérés</h3><ul>${a.manque.slice(0, 12).map(x => `<li>${esc(x.t)}${x.fiche ? ` · <a href="#/fiche/${x.fiche}">voir la fiche</a>` : ''}</li>`).join('')}${a.manque.length > 12 ? `<li>et ${a.manque.length - 12} autres, à retrouver dans le corrigé</li>` : ''}</ul><p class="nb" style="text-align:left">Un élément peut être présent avec d’autres mots : vérifie dans le corrigé.</p>` : ''}
      ${a.S.length ? `<h3>Méthode et structure : à améliorer</h3><ul>${a.S.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}
      ${a.douteuses.length ? `<h3>Références à vérifier</h3><p>CampusDroit ne trouve pas ces références dans ses cours : vérifie-les sur Légifrance avant de les citer.</p><ul>${a.douteuses.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
      ${a.notions.length ? `<h3>Notions à revoir</h3><div class="suite large rv">${a.notions.map(n => `<a href="#/fiche/${n.fiche}"><span>${esc(n.t)}</span><small>Ouvrir la fiche</small></a>`).join('')}</div>` : ''}
      ${a.plan.length ? `<h3>Plan indicatif du corrigé</h3><ul>${a.plan.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
      <p class="nb" style="text-align:left;margin-top:12px">Limites : cette analyse repère des notions et vérifie la méthode. Elle ne juge pas l’exactitude juridique de tes phrases et ne garantit pas les attentes d’un enseignant. Compare toujours avec le corrigé.</p>
      ${a.manque.length && e ? `<div class="actions"><button class="btn gris" data-a="faute-redac" data-id="${e.id}">Garder les éléments manquants dans Mes erreurs</button>${CD.reglages.ia ? `<button class="btn clair" data-a="ia-correction" data-id="${e.id}">Analyse détaillée par l’IA (facultatif)</button>` : ''}</div>` : ''}</div>`;
  }
  const boutonAnalyse = e => ['cas', 'question', 'commentaire', 'notule'].includes(e.type) ? `<button class="btn gris" data-a="analyser" data-id="${e.id}" style="margin-right:8px">Analyser ma copie</button>` : '';

  /* ---------- 7. Glossaire personnel ---------- */
  const defLex = t => CD.lexique.find(l => l.t === t);
  function vueGlossaire(q) {
    const G = D().glossaire, m = q.get('matiere') || '', th = q.get('theme') || '', l = G.filter(x => (!m || x.matiere === m) && (!th || x.theme === th)).sort((a, b) => a.terme.localeCompare(b.terme, 'fr')), themes = [...new Set(G.filter(x => !m || x.matiere === m).map(x => x.theme).filter(Boolean))].sort();
    const mats = CD.matieres.filter(x => G.some(y => y.matiere === x.id));
    return `<div class="titre"><div><p>Tes propres définitions, privées, à côté du <a href="#/lexique">lexique</a> du site.</p></div><div class="actions"><button class="btn" data-a="glo-edit">${ic('plus')} Ajouter une notion</button>${G.length ? `<a class="btn gris" href="#/revisions/cartes${m ? '?matiere=' + m : ''}">Réviser en cartes</a>` : ''}</div></div>
      ${G.length ? `<div class="filtres"><select class="sel" data-filtre="matiere" aria-label="Matière"><option value="">Toutes les matières</option>${mats.map(x => `<option value="${x.id}" ${x.id === m ? 'selected' : ''}>${x.titre}</option>`).join('')}</select>${themes.length ? `<select class="sel" data-filtre="theme" aria-label="Thème"><option value="">Tous les thèmes</option>${themes.map(t => `<option ${t === th ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select>` : ''}<input class="sel chj" type="search" data-juri placeholder="Chercher dans mon glossaire" aria-label="Chercher dans mon glossaire"></div>` : ''}
      ${l.length ? `<section class="juris"><div class="lex">${l.map(x => { const lx = x.lex && defLex(x.lex); return `<div class="carte mot"><h3>${esc(x.terme)}</h3>${x.carte ? '<p><small class="tag">Carte mémo</small></p>' : ''}${lx ? `<p><small class="tag">Lexique</small> ${lx.d}</p>` : ''}${x.def ? `<p>${lx ? '<b>Ma définition :</b> ' : ''}${esc(x.def)}</p>` : ''}${x.ex ? `<p><b>Exemple :</b> ${esc(x.ex)}</p>` : ''}${x.rq ? `<p><b>Remarque :</b> ${esc(x.rq)}</p>` : ''}${lienGlo(x.lien) ? `<p><b>Voir :</b> <a href="${lienGlo(x.lien)[2]}${x.an ? '?an=' + x.an : ''}">${esc(lienGlo(x.lien)[0])}</a></p>` : ''}<div class="pied"><span>${x.matiere ? matiere(x.matiere).titre : 'Sans matière'}${x.theme ? ' · ' + esc(x.theme) : ''}</span><span><button class="lienbtn" data-a="glo-edit" data-id="${x.id}">Modifier</button> <button class="lienbtn" data-a="glo-suppr" data-id="${x.id}">Supprimer</button></span></div></div>`; }).join('')}</div></section>` : vide(G.length ? 'Aucune notion ici' : 'Ton glossaire est vide', G.length ? 'Change de filtre.' : 'Ajoute tes propres définitions, ou touche « Mon glossaire » sur un mot du lexique.', G.length ? '' : '<a class="btn gris" href="#/lexique">Ouvrir le lexique</a>')}`;
  }
  /* Fiches et décisions qu’une notion peut citer : [titre affiché, clé enregistrée, lien] */
  const liensGlo = () => [...CD.fiches.filter(f => !f.exemple).map(f => [f.titre, 'fiche:' + f.id, '#/fiche/' + f.id]), ...toutesDecisions().map(a => [sansHtml(a.ref), 'arret:' + a.slug, '#/arret/' + a.slug])];
  const lienGlo = k => k ? liensGlo().find(l => l[1] === k) : null;
  function formGlossaire(id, lex) {
    const x = D().glossaire.find(y => y.id === id) || { terme: lex || '', matiere: (lex && defLex(lex)?.matiere) || '', lex: lex || '' }, lx = x.lex && defLex(x.lex);
    App.dialogue(`<form class="form" data-f="glo" data-id="${x.id || ''}"><h2 style="margin:0">${x.id ? 'Modifier la notion' : 'Ajouter à mon glossaire'}</h2><label class="champ">Terme<input name="terme" required maxlength="100" value="${esc(x.terme)}"></label>${lx ? `<p class="note"><b>Définition du lexique</b>, affichée avec ta notion : ${lx.d}</p><input type="hidden" name="lex" value="${esc(x.lex)}">` : ''}<label class="champ">${lx ? 'Ma définition (facultatif)' : 'Ma définition'}<textarea name="def" rows="4" maxlength="2000" ${lx ? '' : 'required'}>${esc(x.def)}</textarea></label><label class="champ">Exemple<textarea name="ex" rows="2" maxlength="1000">${esc(x.ex)}</textarea></label><label class="champ">Fiche ou arrêt lié (facultatif)<input name="lien" list="glo-liens" maxlength="300" value="${esc(lienGlo(x.lien)?.[0] || '')}" placeholder="Commence à taper un titre ou une décision"><datalist id="glo-liens">${liensGlo().map(([t]) => `<option value="${esc(t)}">`).join('')}</datalist></label><label class="champ">Remarque personnelle<textarea name="rq" rows="2" maxlength="1000">${esc(x.rq)}</textarea></label><div class="duo"><label class="champ">Matière<select name="matiere">${optsMatieres(x.matiere, 'Sans matière', 2)}</select></label><label class="champ">Thème<input name="theme" maxlength="60" value="${esc(x.theme)}" placeholder="Ex. : contrefaçon"></label></div><div class="actions"><button class="btn">Enregistrer</button><button type="button" class="btn gris" data-a="fermer">Annuler</button></div></form>`);
  }
  let G = null;
  function vueCartes(q) {
    const m = q.get('matiere') || '', cle = location.hash;
    if (!G || G.cle !== cle) G = { cle, l: D().glossaire.filter(x => !m || x.matiere === m).sort((a, b) => ((b.ko || 0) - (b.ok || 0)) - ((a.ko || 0) - (a.ok || 0))).map(x => x.id), i: 0, r: false, ok: 0 };
    const head = titre('Mon glossaire en cartes', 'Retrouve la définition, puis retourne la carte.', '<div class="actions"><a class="btn gris" href="#/revisions/glossaire">Retour au glossaire</a></div>');
    if (!G.l.length) return head + vide('Aucune carte', 'Ajoute d’abord des notions à ton glossaire.', '');
    if (G.i >= G.l.length) return head + `<div class="carte"><div class="flash r">Tu savais ${G.ok} carte${G.ok > 1 ? 's' : ''} sur ${G.l.length}.</div><div class="actions" style="margin-top:11px"><button class="btn gris" data-a="glo-recommencer">Recommencer</button></div></div>`;
    const x = D().glossaire.find(y => y.id === G.l[G.i]); if (!x) { G.i++; return vueCartes(q); }
    const lx = x.lex && defLex(x.lex), dos = [x.def, !x.def && lx?.d && net(lx.d), x.ex && 'Exemple : ' + x.ex].filter(Boolean).map(esc).join('<br><br>');
    return head + `<div class="carte"><button class="flash ${G.r ? 'r' : ''}" data-a="glo-tourner"><span>${G.r ? dos : esc(x.terme)}</span><small>${G.r ? 'Définition' : 'Touche la carte pour voir la définition'}, ${G.i + 1} sur ${G.l.length}</small></button>${G.r ? '<div class="actions" style="margin-top:11px"><button class="btn gris" data-a="glo-carte" data-ok="0">À revoir</button><button class="btn" data-a="glo-carte" data-ok="1">Je savais</button></div>' : ''}</div>`;
  }
  const boutonLexique = t => { const deja = D().glossaire.some(x => x.lex === t); return deja ? '<span class="nb" style="margin:0">Dans mon glossaire ✓</span>' : `<button class="lienbtn" data-a="glo-lex" data-t="${esc(t)}">+ Mon glossaire</button>`; };

  /* ---------- 9. Badges ---------- */
  function mesures() {
    const d = D(), jours = Object.keys(d.temps).filter(j => Object.values(d.temps[j]).reduce((a, b) => a + b, 0) >= 60).sort(), sem = {};
    jours.forEach(j => { const k = J(Donnees.lundi(new Date(j + 'T12:00'))); sem[k] = (sem[k] || 0) + 1; });
    let serie = 0, s = 0, prec = null; jours.forEach(j => { s = prec && jusqua(j) - jusqua(prec) === 1 ? s + 1 : 1; serie = Math.max(serie, s); prec = j; });
    let obj = 0, o = 0; if (jours.length) for (let l = Donnees.lundi(new Date(jours[0] + 'T12:00')); l <= new Date(); l = Donnees.plus(l, 7)) { const t = Array.from({ length: 7 }, (_, i) => Donnees.total(Donnees.plus(l, i))).reduce((a, b) => a + b, 0); o = t >= d.objectif * 3600 ? o + 1 : 0; obj = Math.max(obj, o); }
    const A = analyse(), mats = [...new Set(CD.fiches.map(f => f.matiere))], diag = mats.map(diagnostic);
    const prog = mats.some(m => { const l = d.resultats.filter(r => r.matiere === m).sort((a, b) => a.date - b.date); if (l.length < 6) return false; const moy = x => x.reduce((s, r) => s + r.score, 0) / x.length; return moy(l.slice(-3)) - moy(l.slice(0, 3)) >= 20; });
    return { jours: jours.length, sem: Math.max(0, ...Object.values(sem)), serie, obj, acquis: CD.fiches.filter(f => d.fiches[f.id]?.statut === 'acquis').length, seances: d.perso.seances || 0, qcm: d.resultats.filter(r => r.type === 'qcm').length, examens: d.examens.filter(x => x.etat === 'fini').length, corrigees: d.fautes.filter(f => f.fait).length, matieres: diag.filter(x => x.suffisant && x.g >= 75).length, surmontees: Object.keys(d.perso.faibles || {}).filter(id => A[id]?.niv === 'bon').length, progres: prog ? 1 : 0, glossaire: d.glossaire.length };
  }
  const BADGES = [
    ['Régularité', [['semaine1', 'Première semaine', 'Réviser 3 jours dans une même semaine', 'sem', 3], ['jours7', '7 jours de révision', 'Réviser au moins une minute 7 jours différents', 'jours', 7], ['serie7', 'Une semaine d’affilée', 'Réviser 7 jours de suite', 'serie', 7], ['jours30', '30 jours de régularité', 'Réviser 30 jours différents', 'jours', 30], ['objectif3', 'Objectif tenu', 'Atteindre ton objectif hebdomadaire 3 semaines de suite', 'obj', 3]]],
    ['Révisions', [['seance1', 'Première séance', 'Terminer une séance de révisions intelligentes', 'seances', 1], ['seances10', 'Mémoire entraînée', 'Terminer 10 séances de révisions', 'seances', 10], ['fiches20', '20 fiches maîtrisées', 'Avoir 20 fiches acquises', 'acquis', 20], ['fiches50', '50 fiches maîtrisées', 'Avoir 50 fiches acquises', 'acquis', 50], ['fiches100', '100 fiches maîtrisées', 'Avoir 100 fiches acquises', 'acquis', 100], ['glossaire10', 'Mon vocabulaire', 'Ajouter 10 notions à ton glossaire', 'glossaire', 10]]],
    ['Entraînement', [['qcm1', 'Premier QCM', 'Terminer un QCM', 'qcm', 1], ['qcm10', '10 QCM', 'Terminer 10 QCM', 'qcm', 10], ['examen1', 'Premier examen blanc', 'Terminer un examen blanc en mode examen', 'examens', 1], ['examen5', '5 examens blancs', 'Terminer 5 examens blancs', 'examens', 5], ['erreurs10', 'Erreurs corrigées', 'Retravailler 10 erreurs', 'corrigees', 10], ['erreurs50', '50 erreurs retravaillées', 'Retravailler 50 erreurs', 'corrigees', 50]]],
    ['Progression', [['matiere1', 'Une matière maîtrisée', 'Atteindre une bonne maîtrise dans une matière, avec assez de résultats', 'matieres', 1], ['surmontee', 'Difficulté surmontée', 'Faire passer une notion de « insuffisante » à « bien maîtrisée »', 'surmontees', 1], ['progres', 'Belle progression', 'Gagner 4 points sur 20 entre tes 3 premiers et tes 3 derniers résultats d’une matière', 'progres', 1]]],
  ];
  const BRAVO = ['Bravo, continue comme ça !', 'Chaque effort compte : celui-ci aussi.', 'Belle étape franchie !', 'Ta régularité paie.', 'Tu peux être fier·e de toi.', 'Un pas de plus vers tes partiels.'];
  let enVerif = false;
  function verifierBadges() {
    if (enVerif || !Donnees.compte()) return; enVerif = true;
    try {
      suivreFaibles();
      const M = mesures(), eu = D().perso.badges || {}, neufs = BADGES.flatMap(([, l]) => l).filter(([id, , , k, n]) => !eu[id] && M[k] >= n);
      if (!neufs.length) return;
      Donnees.maj(d => { d.perso.badges ||= {}; neufs.forEach(([id]) => { d.perso.badges[id] = Date.now(); }); });
      const msg = BRAVO[Math.floor(Math.random() * BRAVO.length)], html = `<div class="badge-fete"><div class="medaille">${ic('coupe')}</div><h2>${neufs.length > 1 ? `${neufs.length} badges débloqués !` : 'Badge débloqué !'}</h2>${neufs.map(([, t, x]) => `<p><b>${t}</b><br><small>${x}</small></p>`).join('')}<p>${msg}</p><div class="actions" style="justify-content:center;margin-top:14px"><a class="btn" href="#/parametres/recompenses" data-a="fermer">Voir mes badges</a><button class="btn gris" data-a="fermer">Continuer</button></div></div>`;
      if ($('#dlg')?.open) toast(`Badge débloqué : ${neufs[0][1]}`); else App.dialogue(html);
    } finally { enVerif = false; }
  }
  function vueBadges() {
    const M = mesures(), eu = D().perso.badges || {}, n = Object.keys(eu).length, tot = BADGES.reduce((s, [, l]) => s + l.length, 0);
    return `<p class="note">${n ? `${pluriel(n, 'badge obtenu', 'badges obtenus')} sur ${tot}.` : 'Tes premiers badges arrivent vite : termine un QCM ou une séance de révision.'} Tes badges sont personnels : il n’y a ni classement ni comparaison avec d’autres étudiants.</p>` +
      BADGES.map(([g, l]) => `<h2 class="ue">${g}</h2><div class="grille badges">${l.map(([id, t, x, k, s]) => { const ok = eu[id]; return `<div class="carte badge ${ok ? 'eu' : ''}"><div class="medaille">${ic('coupe')}</div><h3>${t}</h3><p>${x}</p><small>${ok ? 'Obtenu le ' + dateFr(ok, { day: 'numeric', month: 'long' }) : `${Math.min(M[k], s)} sur ${s}`}</small>${ok ? '' : `<div class="j"><i style="width:${Math.min(100, M[k] / s * 100)}%"></i></div>`}</div>`; }).join('')}</div>`).join('');
  }

  /* ---------- Séance de révision ---------- */
  let S = null;
  function nouvelleSeance(q, cle) {
    let ids = (q.get('ids') || '').split(',').filter(id => fic(id));
    if (!ids.length) {
      const m = q.get('matiere'), r = aReviser(), du = [...r.retard, ...r.jour].filter(o => !m || o.f.matiere === m).map(o => o.f.id);
      ids = du.length ? du : Object.values(analyse()).filter(t => (!m || t.f.matiere === m) && t.niv && t.niv !== 'bon').sort((a, b) => a.sc - b.sc).map(t => t.f.id);
      if (!ids.length && m) ids = CD.fiches.filter(f => f.matiere === m && !f.exemple && !D().fiches[f.id]).slice(0, 3).map(f => f.id);
    }
    return { cle, ids: ids.slice(0, 8), i: 0, phase: null, c: null, notes: [] };
  }
  function vueSeance(q) {
    if (!S || S.cle !== location.hash) S = nouvelleSeance(q, location.hash);
    const n = S.ids.length, head = (s = '') => titre('Séance de révision', s, '<div class="actions"><a class="btn gris" href="#/revisions">Quitter</a></div>');
    if (!n) return head() + vide('Rien à réviser pour l’instant', 'Tes fiches sont à jour. Ouvre une nouvelle fiche ou entraîne-toi sur un QCM.', '<a class="btn" href="#/revisions">Retour</a>');
    if (S.i >= n) {
      if (!S.fini) { S.fini = 1; Donnees.maj(d => { d.perso.seances = (d.perso.seances || 0) + 1; }); setTimeout(verifierBadges, 400); }
      return head('Séance terminée') + `<div class="carte"><div class="resultat" style="margin:0 0 14px"><strong>${pluriel(n, 'fiche révisée', 'fiches révisées')}</strong><span>Bravo : chaque révision au bon moment renforce ta mémoire.</span></div><div class="suite large rv">${S.notes.map(([id, g, d]) => `<a href="#/fiche/${id}"><span>${fic(id)?.titre || ''}</span><small>${['À revoir', 'Difficile', 'Bien', 'Facile'][g]} · prochaine révision ${quand(d)}</small></a>`).join('')}</div><div class="actions" style="margin-top:14px"><a class="btn" href="#/revisions">Retour aux révisions</a>${D().fautes.some(f => !f.fait) ? '<a class="btn gris" href="#/revisions/erreurs">Refaire mes erreurs</a>' : ''}</div></div>`;
    }
    const f = fic(S.ids[S.i]); if (!f) { S.i++; return vueSeance(q); }
    Minuteur.contexte({ matiere: f.matiere });
    if (!S.phase) { const c = (f.cartes || []).slice().sort(() => Math.random() - .5).slice(0, 5); S.c = { l: c, i: 0, r: false, ok: 0 }; S.phase = c.length ? 'cartes' : 'rappel'; }
    let corps;
    if (S.phase === 'cartes') { const c = S.c.l[S.c.i]; corps = `<p>Réponds de tête, puis retourne la carte.</p><button class="flash ${S.c.r ? 'r' : ''}" data-a="rs-tourner"><span>${S.c.r ? c.r : c.q}</span><small>${S.c.r ? 'Réponse' : 'Touche la carte pour voir la réponse'}, ${S.c.i + 1} sur ${S.c.l.length}</small></button>${S.c.r ? '<div class="actions" style="margin-top:11px"><button class="btn gris" data-a="rs-carte" data-ok="0">À revoir</button><button class="btn" data-a="rs-carte" data-ok="1">Je savais</button></div>' : ''}`; }
    else if (S.phase === 'rappel') corps = `<p>Essaie de te rappeler l’essentiel de cette fiche : définitions, conditions, effets, exemples. Puis affiche-le pour comparer.</p><div class="actions"><button class="btn" data-a="rs-voir">Afficher l’essentiel</button></div>`;
    else { const k = S.c.l.length, sug = k ? (S.c.ok / k >= .9 ? 3 : S.c.ok / k >= .6 ? 2 : S.c.ok / k >= .3 ? 1 : 0) : 2; corps = `${k ? `<p class="note">Tu savais ${S.c.ok} carte${S.c.ok > 1 ? 's' : ''} sur ${k}.</p>` : ''}${f.aRetenir?.length ? `<div class="retenir"><h3>À retenir</h3><ul>${f.aRetenir.map(x => `<li>${x}</li>`).join('')}</ul></div>` : ''}<p style="margin-top:14px"><a href="#/fiche/${f.id}">Relire la fiche complète</a></p><h3 style="margin-top:16px">Comment s’est passée cette révision ?</h3><div class="actions">${['À revoir', 'Difficile', 'Bien', 'Facile'].map((t, g) => `<button class="btn ${g === sug ? '' : 'gris'}" data-a="rs-noter" data-g="${g}">${t}</button>`).join('')}</div><p class="nb" style="text-align:left">À revoir : demain. Difficile : bientôt. Bien et Facile : de plus en plus espacé.</p>`; }
    return head(`Fiche ${S.i + 1} sur ${n}`) + `<div class="carte"><div class="prog"><i style="width:${S.i / n * 100}%"></i></div><div class="tags" style="margin-top:12px"><span class="tag">${matiere(f.matiere).titre}</span>${statut(f.id)}</div><h2>${f.titre}</h2>${(() => { const w = pourquoi(f) || (analyse()[f.id]?.niv ? NIV[analyse()[f.id].niv][0].toLowerCase() + ' selon tes résultats' : ''); return w ? `<p class="nb" style="text-align:left">Pourquoi cette fiche : ${w}.</p>` : ''; })()}${corps}</div>`;
  }

  /* ---------- Pages ---------- */
  const ONGLETS = [['', 'Aujourd’hui'], ['partiels', 'Partiels'], ['diagnostic', 'Diagnostic'], ['erreurs', 'Mes erreurs'], ['glossaire', 'Mon glossaire']];
  const onglets = id => `<nav class="filtres onglets" aria-label="Rubriques des révisions">${ONGLETS.map(([k, t]) => `<a class="chip" href="#/revisions${k ? '/' + k : ''}" ${(id || '') === k ? 'aria-current="true"' : ''}>${t}</a>`).join('')}</nav>`;
  const ligneFiche = (o, info) => `<a href="#/fiche/${o.f.id}"><span>${o.f.titre}</span><small>${matiere(o.f.matiere).titre} · ${info}</small></a>`;
  function vueAujourdhui() {
    const r = aReviser(), n = r.retard.length + r.jour.length, sem = r.bientot.filter(o => o.due <= apres(7)).length, A = Object.values(analyse()).filter(t => t.niv === 'faible' && mesMatieres().includes(t.f.matiere)).sort((a, b) => a.sc - b.sc).slice(0, 5);
    return `<section class="carte" style="margin-bottom:var(--ecart)"><p class="nb" style="text-align:left;margin:0 0 8px">${[r.jour.length && pluriel(r.jour.length, 'fiche') + ' aujourd’hui', r.retard.length && r.retard.length + ' en retard', sem && sem + ' dans les 7 jours'].filter(Boolean).join(' · ') || 'Aucune fiche suivie pour l’instant'}</p>${n ? `<h2>${pluriel(n, 'fiche')} t’attend${n > 1 ? 'ent' : ''}</h2><p>Environ ${Math.min(8, n) * 4} minutes pour les ${Math.min(8, n)} premières. Cartes mémo, essentiel de la fiche, puis tu indiques ton niveau.</p><div class="actions" style="margin-top:12px"><a class="btn" href="#/revisions/seance">Lancer la séance</a></div>` : `<h2>Rien à réviser aujourd’hui</h2><p>Tes fiches sont à jour. ${A.length ? 'Tu peux renforcer tes notions fragiles.' : 'Ouvre une nouvelle fiche : elle entrera dans tes révisions.'}</p><div class="actions" style="margin-top:12px">${A.length ? '<a class="btn" href="#/revisions/seance?mode=fragiles">Réviser mes notions fragiles</a>' : ''}<a class="btn gris" href="${prochainPas()}">Ouvrir une fiche</a></div>`}</section>
      <div class="deux">${r.retard.length || r.jour.length ? `<section class="carte"><h2>À réviser</h2><div class="suite large rv">${[...r.retard.map(o => ligneFiche(o, 'en retard · ' + pourquoi(o.f))), ...r.jour.map(o => ligneFiche(o, pourquoi(o.f) || 'aujourd’hui'))].slice(0, 12).join('')}</div></section>` : ''}
      ${r.bientot.length ? `<section class="carte"><h2>Prochaines révisions</h2><div class="suite large rv">${r.bientot.slice(0, 8).map(o => ligneFiche(o, quand(o.due))).join('')}</div></section>` : ''}
      ${A.length ? `<section class="carte"><h2>À retravailler en priorité</h2><div class="suite large rv">${A.map(t => `<a href="#/revisions/seance?ids=${t.f.id}"><span>${t.f.titre}</span><small>${matiere(t.f.matiere).titre} · maîtrise insuffisante</small></a>`).join('')}</div></section>` : ''}</div>
      <details class="faq" style="margin-top:var(--ecart)"><summary>Comment fonctionnent les révisions intelligentes ?</summary><p>Une fiche ouverte entre dans tes révisions : elle revient le lendemain, puis après 3, 7, 15 et 30 jours environ. Si une révision est difficile, ou si tu rates un QCM sur ce thème, elle revient plus tôt. Si c’est facile, elle s’espace davantage. Marquer une fiche « À revoir » la remet au jour même.</p></details>`;
  }
  function vueDiagnostic(q) {
    const M = mesMatieres(), m = q.get('matiere') || '', liste = (m ? [m] : M);
    if (!M.length && !m) return vide('Pas encore de diagnostic', 'Choisis ton parcours ou entraîne-toi : le diagnostic se construit à partir de tes QCM, exercices notés et séances de révision.', '<a class="btn" href="#/exercices?type=qcm">Faire un QCM</a>');
    return `<p class="note">Le diagnostic repose sur tes QCM, tes exercices notés, tes examens blancs et tes séances de révision. Ouvrir une fiche ne compte pas comme une preuve de maîtrise. Avec trop peu de résultats, il l’indique.</p><div class="filtres"><select class="sel" data-filtre="matiere" aria-label="Matière"><option value="">Mes matières</option>${CD.matieres.filter(x => avecContenu(x.id)).map(x => `<option value="${x.id}" ${x.id === m ? 'selected' : ''}>${x.titre}</option>`).join('')}</select></div>` +
      liste.map(id => { const g = diagnostic(id), c = conseils(id), lig = t => `<div class="ligne diag"><span>${t.f.titre}</span><div class="j ${NIV[t.niv][1]}"><i style="width:${Math.round(t.sc)}%"></i></div><span>${NIV[t.niv][0]}${t.err >= 2 ? ` · ${pluriel(t.err, 'erreur')} à reprendre` : ''}</span></div>`;
        return `<section class="carte" style="margin-bottom:var(--ecart)"><div class="et"><div><h2>${matiere(id).titre}</h2><p>${g.suffisant ? `Niveau global : <b>${g.g >= 75 ? 'bonne maîtrise' : g.g >= 50 ? 'maîtrise partielle' : 'maîtrise insuffisante'}</b> (${Math.round(g.g / 5)}/20 en moyenne pondérée)` : `<b>Données insuffisantes</b> pour juger ton niveau : ${pluriel(g.n, 'résultat')} sur ${pluriel(g.ev.length, 'thème évalué', 'thèmes évalués')}.`}</p></div></div>
          ${g.ev.length ? [...g.faible, ...g.moyen, ...g.bon].map(lig).join('') : ''}
          ${g.peu.length ? `<details class="faq"><summary>${pluriel(g.peu.length, 'notion pas encore assez travaillée', 'notions pas encore assez travaillées')}</summary><div class="suite large rv">${g.peu.map(t => `<a href="#/fiche/${t.f.id}"><span>${t.f.titre}</span><small>${t.n ? pluriel(t.n, 'résultat') : 'aucun résultat'}</small></a>`).join('')}</div></details>` : ''}
          ${c.length ? `<h3 style="margin-top:14px">Ce que je te conseille</h3><div class="suite large rv">${c.map(([t, s, u]) => `<a href="${u}"><span>${esc(t)}</span><small>${s}</small></a>`).join('')}</div>` : ''}</section>`; }).join('');
  }
  function vueErreurs(q) {
    const F = D().fautes, m = q.get('matiere') || '', th = q.get('theme') || '', ty = q.get('type') || '', per = +q.get('periode') || 0, st = q.get('statut') || 'atravailler';
    const l = F.filter(f => (!m || f.matiere === m) && (!th || f.fiche === th) && (!ty || f.type === ty) && (!per || f.date > Date.now() - per * 864e5) && (st === 'tout' || (st === 'maitrisees' ? f.fait : !f.fait))).sort((a, b) => b.date - a.date);
    const refaire = l.filter(f => !f.fait && f.type !== 'redac' && exo(f.ex)?.questions?.some(x => cleQ(x) === f.cle));
    const mats = CD.matieres.filter(x => F.some(f => f.matiere === x.id)), themes = [...new Set(F.filter(f => !m || f.matiere === m).map(f => f.fiche).filter(fic))];
    const opt = (k, v, l2) => `<select class="sel" data-filtre="${k}" aria-label="${l2[0][1]}">${l2.map(([x, t]) => `<option value="${x}" ${x === v ? 'selected' : ''}>${t}</option>`).join('')}</select>`;
    return `<div class="titre"><div><p>Les questions manquées, avec la bonne réponse et son explication. ${auto() ? 'Elles s’ajoutent automatiquement.' : 'Ajoute-les toi-même après une erreur.'}</p></div><div class="actions"><button class="btn gris" data-a="faute-auto">${auto() ? 'Désactiver l’ajout automatique' : 'Activer l’ajout automatique'}</button></div></div>
      ${F.length ? `<div class="filtres">${opt('matiere', m, [['', 'Toutes les matières'], ...mats.map(x => [x.id, x.titre])])}${themes.length ? opt('theme', th, [['', 'Tous les thèmes'], ...themes.map(id => [id, fic(id).titre])]) : ''}${opt('type', ty, [['', 'Tous les exercices'], ['qcm', 'QCM'], ['examen', 'Examens blancs'], ['redac', 'Copies rédigées']])}${opt('periode', String(per || ''), [['', 'Depuis le début'], ['7', '7 derniers jours'], ['30', '30 derniers jours']])}${opt('statut', st, [['atravailler', 'À retravailler'], ['maitrisees', 'Maîtrisées'], ['tout', 'Toutes']])}<input class="sel chj" type="search" data-juri placeholder="Chercher dans mes erreurs" aria-label="Chercher dans mes erreurs"></div>` : ''}
      ${refaire.length ? `<div class="actions" style="margin-bottom:var(--ecart)"><button class="btn" data-a="faute-refaire" data-ids="${refaire.map(f => f.id).join(',')}">Refaire ${refaire.length > 1 ? `ces ${refaire.length} questions` : 'cette question'}</button></div>` : ''}
      ${l.length ? `<div class="erreurs juris">${l.slice(0, 100).map(f => `<article class="carte faute ${f.fait ? 'faite' : ''}"><div class="tags"><span class="tag">${matiere(f.matiere).titre}</span>${f.fiche && fic(f.fiche) ? `<a class="tag" href="#/fiche/${f.fiche}">${fic(f.fiche).titre}</a>` : ''}<span class="tag">${NOMS[f.type] || 'QCM'}</span>${(f.n || 1) > 1 ? `<span class="tag o">${f.n} fois</span>` : ''}${f.fait ? '<span class="tag v">Maîtrisée</span>' : ''}</div><h3>${esc(f.qt)}</h3>${f.type === 'redac' ? `<p>${esc(f.bon.join(' · '))}</p>` : `<p><b>Ta réponse :</b> ${f.ch.length ? f.ch.map(esc).join(' ; ') : '<i>sans réponse</i>'}</p><p><b>Bonne réponse :</b> ${f.bon.map(esc).join(' ; ')}</p>`}${f.expl ? `<p class="expl">${esc(f.expl)}</p>` : ''}${f.note ? `<p class="cn-note"><b>Ma note :</b> ${esc(f.note).replace(/\n/g, '<br>')}</p>` : ''}<div class="pied"><span>${dateFr(f.date, { day: 'numeric', month: 'short', year: 'numeric' })}${exo(f.ex) ? ` · <a href="#/exercice/${f.ex}">${esc(exo(f.ex).titre)}</a>` : ''}</span><span><button class="lienbtn" data-a="faute-note" data-id="${f.id}">${f.note ? 'Modifier ma note' : 'Ajouter une note'}</button> <button class="lienbtn" data-a="faute-fait" data-id="${f.id}">${f.fait ? 'À retravailler' : 'Marquer maîtrisée'}</button> <button class="lienbtn" data-a="faute-suppr" data-id="${f.id}">Supprimer</button></span></div></article>`).join('')}</div>${l.length > 100 ? `<p class="nb">Les 100 plus récentes sont affichées. Filtre pour voir les autres.</p>` : ''}` : vide(F.length ? 'Aucune erreur avec ces filtres' : 'Aucune erreur enregistrée', F.length ? 'Change de filtre.' : 'Tes réponses fausses aux QCM et aux examens blancs apparaîtront ici.', F.length ? '' : '<a class="btn" href="#/exercices?type=qcm">Faire un QCM</a>')}`;
  }
  function vuePartiels() {
    const X = examens(), d = D(), P = d.perso.prog, t = auj(), duJour = d.agenda.filter(e => e.prog && e.date === t).sort((a, b) => a.debut.localeCompare(b.debut)), mq = manquees();
    const mats = [...new Set([...X.map(e => e.matiere).filter(Boolean), ...mesMatieres()])], prio = mats.map(m => { const de = X.find(e => e.matiere === m)?.date, g = diagnostic(m); return { m, de, g, s: (de ? 10 / (jusqua(de) + 1) : 0) + (g.g === null ? 1 : (100 - g.g) / 25) + (d.perso.prog?.difficiles?.includes(m) ? 1 : 0) }; }).sort((a, b) => b.s - a.s);
    const faibles = Object.values(analyse()).filter(x => x.niv === 'faible' && mats.includes(x.f.matiere)).sort((a, b) => a.sc - b.sc).slice(0, 5), dues = nbDues();
    const blancs = CD.exercices.filter(e => e.epreuve && mats.includes(e.matiere)), reco = prio.slice(0, 3).flatMap(p => conseils(p.m, 2)).slice(0, 5);
    const avance = m => { const f = CD.fiches.filter(x => x.matiere === m && !x.exemple && !x.perso), a = f.filter(x => d.fiches[x.id]?.statut === 'acquis').length, g = diagnostic(m); return `<a class="ligne suivi" href="#/revisions/diagnostic?matiere=${m}"><span>${matiere(m).titre}</span><div class="j"><i style="width:${f.length ? a / f.length * 100 : 0}%"></i></div><span>${a} sur ${f.length} fiches acquises · ${g.suffisant ? NIV[g.g >= 75 ? 'bon' : g.g >= 50 ? 'moyen' : 'faible'][0].toLowerCase() : 'données insuffisantes'}</span></a>`; };
    const jours = ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'], defJ = P?.jours || [90, 60, 60, 60, 60, 60, 90];
    const form = `<form class="form" data-f="prog"><p class="nb" style="text-align:left">Temps disponible pour réviser, en minutes, chaque jour (0 = pas de révision).</p><div class="prog-jours">${[1, 2, 3, 4, 5, 6, 0].map(j => `<label class="champ">${jours[j]}<input name="j${j}" type="number" inputmode="numeric" min="0" max="600" step="15" value="${defJ[j]}"></label>`).join('')}</div>
      <div class="duo"><label class="champ">Moment préféré<select name="moment">${[['soir', 'Le soir'], ['aprem', 'L’après-midi'], ['matin', 'Le matin'], ['tout', 'Peu importe']].map(([v, l]) => `<option value="${v}" ${P?.moment === v ? 'selected' : ''}>${l}</option>`).join('')}</select></label><label class="champ">Durée d’une séance<select name="seance">${[30, 45, 60, 90].map(v => `<option value="${v}" ${(P?.seance || 45) === v ? 'selected' : ''}>${v} min</option>`).join('')}</select></label></div>
      <label class="champ">Préférence de travail<select name="mix">${[['equilibre', 'Équilibré : fiches, QCM et exercices'], ['exercices', 'Plus d’exercices'], ['fiches', 'Plus de fiches']].map(([v, l]) => `<option value="${v}" ${P?.mix === v ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
      <fieldset class="groupe-cases"><legend>Matières que tu trouves les plus difficiles</legend><div class="cases">${[...mats].sort((a, b) => matiere(a).titre.localeCompare(matiere(b).titre, 'fr')).map(m => `<label><input type="checkbox" name="dif" value="${m}" ${P?.difficiles?.includes(m) ? 'checked' : ''}><span>${matiere(m).titre}</span></label>`).join('') || '<p class="nb">Choisis d’abord ton parcours.</p>'}</div></fieldset>
      <div class="actions"><button class="btn">${P ? 'Mettre à jour et régénérer' : 'Créer mon programme'}</button></div><p class="nb" style="text-align:left">Le programme se place dans les créneaux libres de ton planning. Tes événements personnels ne sont jamais modifiés.</p></form>`;
    const prochaines = d.agenda.filter(e => e.prog && e.date >= t && e.date <= apres(6)).sort((a, b) => (a.date + a.debut).localeCompare(b.date + b.debut));
    return `<div class="deux"><section class="carte"><div class="et"><span class="pic">${ic('planning')}</span><div><h2>Mes examens</h2><p>Issus de ton planning</p></div><button class="btn gris" data-a="exam-ajout">${ic('plus')} Ajouter</button></div>${X.length ? `<div class="suite large rv">${X.map(e => `<div class="exam-ligne"><a href="#/planning"><span>${esc(e.titre)}</span><small>${jourLong(e.date + 'T12:00')} · ${quand(e.date)}</small></a><select class="sel" data-exmat="${e.id}" aria-label="Matière de l’examen"><option value="">Matière ?</option>${CD.matieres.filter(m => avecContenu(m.id)).map(m => `<option value="${m.id}" ${m.id === e.matiere ? 'selected' : ''}>${m.titre}</option>`).join('')}</select></div>`).join('')}</div>` : '<p class="nb" style="text-align:left">Aucun examen à venir. Ajoute tes dates de partiels pour que le programme en tienne compte.</p>'}</section>
      <section class="carte"><div class="et"><span class="pic">${ic('horloge')}</span><div><h2>Aujourd’hui</h2><p>${dues ? `${pluriel(dues, 'fiche')} à réviser` : 'Révisions espacées à jour'}</p></div></div>${duJour.length ? `<div class="suite large rv">${duJour.map(e => `<div class="exam-ligne"><a href="${e.lien || '#/planning'}"><span>${e.fait ? '✓ ' : ''}${esc(e.titre)}</span><small>${heure(e.debut)} – ${heure(e.fin)}</small></a><button class="btn ${e.fait ? 'gris' : ''}" data-a="prog-fait" data-id="${e.id}">${e.fait ? 'Annuler' : 'Fait'}</button></div>`).join('')}</div>` : `<p class="nb" style="text-align:left">${P ? 'Aucune séance programmée aujourd’hui.' : 'Crée ton programme pour voir tes séances du jour.'}</p>`}${dues ? '<div class="actions" style="margin-top:10px"><a class="btn" href="#/revisions/seance">Réviser mes fiches</a></div>' : ''}</section></div>
      ${mq.length ? `<section class="carte" style="margin:var(--ecart) 0"><h2>Séances non réalisées</h2><p>Pas de souci : reprogramme-les ou retire-les.</p><div class="suite large rv">${mq.slice(0, 6).map(e => `<div class="exam-ligne"><span><span>${esc(e.titre)}</span><small>${quand(e.date)}</small></span><span><button class="btn gris" data-a="prog-repro" data-id="${e.id}">Reprogrammer</button> <button class="btn clair" data-a="prog-suppr" data-id="${e.id}">Retirer</button></span></div>`).join('')}</div></section>` : ''}
      <div class="deux" style="margin-top:var(--ecart)"><section class="carte"><h2>Priorités</h2><div class="suite large rv">${prio.slice(0, 4).map(p => `<a href="#/revisions/diagnostic?matiere=${p.m}"><span>${matiere(p.m).titre}</span><small>${[p.de && 'examen ' + quand(p.de), p.g.suffisant ? NIV[p.g.g >= 75 ? 'bon' : p.g.g >= 50 ? 'moyen' : 'faible'][0].toLowerCase() : 'niveau encore inconnu', d.perso.prog?.difficiles?.includes(p.m) && 'matière jugée difficile'].filter(Boolean).join(' · ')}</small></a>`).join('') || '<p class="nb">Choisis ton parcours pour voir tes priorités.</p>'}</div>
        ${faibles.length ? `<h3 style="margin-top:14px">Notions insuffisamment maîtrisées</h3><div class="suite large rv">${faibles.map(x => `<a href="#/revisions/seance?ids=${x.f.id}"><span>${x.f.titre}</span><small>${matiere(x.f.matiere).titre}</small></a>`).join('')}</div>` : ''}</section>
      <section class="carte"><h2>Recommandé pour toi</h2><div class="suite large rv">${reco.map(([a, s, u]) => `<a href="${u}"><span>${esc(a)}</span><small>${s}</small></a>`).join('')}${blancs.map(e => `<a href="#/exercice/${e.id}"><span>${e.titre}</span><small>Examen blanc en conditions réelles · ${duree(e.duree * 60)}${historique(e.id).length ? ' · déjà fait' : ''}</small></a>`).join('')}</div></section></div>
      <section class="carte" style="margin-top:var(--ecart)"><h2>Avancement par matière</h2>${mats.map(avance).join('') || '<p class="nb">Choisis ton parcours pour suivre ton avancement.</p>'}</section>
      <section class="carte" style="margin-top:var(--ecart)"><div class="et"><span class="pic">${ic('rythme')}</span><div><h2>Mon programme de révision</h2><p>${P ? `Généré le ${dateFr(d.perso.progGenere || Date.now(), { day: 'numeric', month: 'long' })} · ${pluriel(prochaines.length, 'séance')} dans les 7 prochains jours` : 'Construit à partir de tes examens, de ton diagnostic et de tes révisions espacées'}</p></div></div>
        ${prochaines.length ? `<div class="prog-liste">${[...new Set(prochaines.map(e => e.date))].map(j => `<div><h3>${jourLong(j + 'T12:00')}</h3>${prochaines.filter(e => e.date === j).map(e => `<button class="ev t-revision ${e.fait ? 'fait' : ''}" data-a="evt" data-id="${e.id}"><small>${heure(e.debut)} – ${heure(e.fin)}</small>${e.fait ? '✓ ' : ''}${esc(e.titre)}</button>`).join('')}</div>`).join('')}</div><p class="nb" style="text-align:left">Touche une séance pour la modifier, la déplacer, la supprimer ou la valider. Tout reste modifiable dans le <a href="#/planning">planning</a>.</p>` : ''}
        ${P ? `<details class="faq"><summary>Modifier mes disponibilités et régénérer</summary>${form}</details>` : form}</section>`;
  }
  Vues.revisions = (id, q) => {
    if (id === 'seance') return vueSeance(q);
    if (id === 'quiz') return vueQuiz();
    if (id === 'cartes') return vueCartes(q);
    if (id === 'badges') { setTimeout(() => location.replace('#/parametres/recompenses'), 0); return ''; } // ancien emplacement
    const T = { partiels: ['Préparation des partiels', vuePartiels], diagnostic: ['Diagnostic par matière', vueDiagnostic], erreurs: ['Mes erreurs', vueErreurs], glossaire: ['Mon glossaire personnel', vueGlossaire] }[id] || ['Révisions', vueAujourdhui];
    return titre(T[0], id ? '' : 'Revois chaque fiche au bon moment, avant de l’oublier.') + onglets(id) + T[1](q);
  };
  Vues.examen = (id, q) => vueExamen(id, q);

  /* ---------- Actions ---------- */
  const rendre = () => App.rendre();
  const A = {
    'rs-tourner'() { S.c.r = !S.c.r; rendre(); },
    'rs-carte'(b) { S.c.ok += +b.dataset.ok; S.c.i++; S.c.r = false; if (S.c.i >= S.c.l.length) S.phase = 'note'; rendre(); },
    'rs-voir'() { S.phase = 'note'; rendre(); },
    'rs-noter'(b) { const id = S.ids[S.i], g = +b.dataset.g; S.notes.push([id, g, noter(id, g)]); S.i++; S.phase = null; rendre(); scrollTo(0, 0); },
    quiz() {
      const r = Q.rep[Q.i];
      if (r) { Q.i++; rendre(); return; }
      const { e, q } = Q.l[Q.i], c = $$('[name=qz]:checked').map(x => +x.value); if (!c.length) return toast('Choisis une réponse avant de valider.');
      const ok = c.length === q.bonnes.length && c.every(x => q.bonnes.includes(x)); Q.rep[Q.i] = { choix: c, ok }; reponseQcm(e, q, c, ok);
      Donnees.maj(d => { const k = cleQ(q), l = (d.erreurs[e.id] || []).filter(x => x !== k); if (!ok) l.push(k); if (l.length) d.erreurs[e.id] = l; else delete d.erreurs[e.id]; });
      rendre(); if (Q.i + 1 >= Q.l.length) setTimeout(verifierBadges, 300);
    },
    'faute-ajout'(b) { const e = exo(route().id), s = Etat.qcm, Qs = s.q || e.questions, i = +b.dataset.i, r = s.rep[i]; if (!r) return; noterFaute(e, Qs[i], r.choix); b.replaceWith(Object.assign(document.createElement('p'), { className: 'nb', textContent: 'Ajoutée à Mes erreurs.' })); },
    'faute-auto'() { Donnees.maj(d => { d.perso.autoErreurs = !auto(); }); rendre(); toast(auto() ? 'Les erreurs s’ajoutent automatiquement.' : 'Ajout automatique désactivé.'); },
    'faute-fait'(b) { Donnees.maj(d => { const f = d.fautes.find(x => x.id === b.dataset.id); if (f) f.fait = f.fait ? 0 : Date.now(); }); rendre(); verifierBadges(); },
    'faute-note'(b) { const f = D().fautes.find(x => x.id === b.dataset.id); if (f) App.dialogue(`<form class="form" data-f="faute-note" data-id="${f.id}"><h2 style="margin:0">Ma note sur cette erreur</h2><p>${esc(sansHtml(f.qt))}</p><label class="champ">Ce que je dois retenir<textarea name="note" rows="4" maxlength="1000">${esc(f.note)}</textarea></label><div class="actions"><button class="btn">Enregistrer</button><button type="button" class="btn gris" data-a="fermer">Annuler</button></div></form>`); },
    'faute-suppr'(b) { Donnees.maj(d => { d.fautes = d.fautes.filter(x => x.id !== b.dataset.id); }); rendre(); toast('Erreur retirée de ta liste'); },
    'faute-refaire'(b) { quizErreurs(b.dataset.ids.split(',')); },
    'faute-redac'(b) { const e = exo(b.dataset.id), a = Etat.analyse; if (!e || !a) return; Donnees.maj(d => { d.fautes.push({ id: nouvelId('f'), ex: e.id, cle: 'redac', fiche: e.fiche || '', matiere: e.matiere, type: 'redac', qt: 'Éléments oubliés : ' + e.titre, ch: [], bon: a.manque.map(x => x.t).slice(0, 15), expl: 'Relis le corrigé de cet exercice et la fiche liée.', date: Date.now(), n: 1, fait: 0 }); }); b.disabled = true; b.textContent = 'Gardé dans Mes erreurs'; },
    analyser(b) {
      const e = exo(b.dataset.id), ch = D().reponses[e.id]?.champs || {}, a = analyser(e, ch); Etat.analyse = a;
      let z = $('#analyse'); if (!z) { z = document.createElement('section'); z.id = 'analyse'; z.className = 'carte'; z.style.marginTop = 'var(--ecart)'; ($('#corrige') || $('.atelier')).before(z); }
      z.innerHTML = `<h2>Analyse pédagogique de ta copie</h2>${analyseHtml(a, e)}`; z.scrollIntoView({ behavior: 'smooth', block: 'start' });
    },
    'ia-correction'(b) { App.dialogue(`<h2>Analyse par l’IA</h2><p>Ta copie, l’énoncé et le corrigé de cet exercice seront envoyés au service d’IA de CampusDroit (Anthropic). N’y mets aucune information personnelle. L’IA peut se tromper : vérifie avec le corrigé et tes cours.</p><div class="actions" style="margin-top:18px"><button class="btn" data-a="ia-correction-oui" data-id="${b.dataset.id}">J’accepte, analyser</button><button class="btn gris" data-a="fermer">Annuler</button></div>`); },
    async 'ia-correction-oui'(b) {
      $('#dlg').close(); const e = exo(b.dataset.id), ch = D().reponses[e.id]?.champs || {}, z = $('#analyse'); if (!z) return;
      z.insertAdjacentHTML('beforeend', '<div id="ia-rep" class="corr"><h3>Analyse de l’IA</h3><p>Analyse en cours…</p></div>');
      const r = await fetch(CD.reglages.ia, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ mode: 'correction', type: e.type, enonce: net(e.enonce).slice(0, 8000), corrige: e.corrige.map(c => c.titre + ' : ' + net(c.html)).join('\n').slice(0, 20000), copie: Object.values(ch).join('\n\n').slice(0, 20000) }) }).then(x => x.ok ? x.json() : null).catch(() => null);
      $('#ia-rep').innerHTML = `<h3>Analyse de l’IA</h3>${r?.texte ? CD.texte(esc(r.texte)) : '<p>L’IA n’a pas répondu. L’analyse ci-dessus reste disponible.</p>'}`;
    },
    'exam-lancer'(b) { const e = exo(b.dataset.id); App.dialogue(`<h2>Lancer l’épreuve ?</h2><ul style="margin:10px 0 0 18px;line-height:1.6"><li>Durée : <b>${duree(e.duree * 60)}</b>, avec un chronomètre.</li><li>Le corrigé reste masqué jusqu’à la fin.</li><li>Tes réponses s’enregistrent automatiquement.</li><li>Tu peux quitter et reprendre : le chronomètre s’arrête quand tu quittes l’épreuve.</li></ul><div class="actions" style="margin-top:18px"><button class="btn" data-a="exam-go" data-id="${e.id}">Commencer</button><button class="btn gris" data-a="fermer">Annuler</button></div>`); },
    'exam-go'(b) { $('#dlg').close(); lancer(b.dataset.id); },
    'exam-aller'(b) { const x = enCours(b.dataset.id); if (!x) return; Donnees.maj(d => { const y = d.examens.find(z => z.id === x.id); y.i = +b.dataset.i; }); rendre(); scrollTo(0, 0); },
    'exam-pause'(b) { solderTemps(); location.hash = '#/exercice/' + b.dataset.id; toast('Épreuve mise en pause. Tes réponses sont enregistrées.'); },
    'exam-finir'(b) { const e = exo(b.dataset.id), x = enCours(e.id), vides = parties(e).filter(p => p.t === 'texte' && !x.rep[p.k]?.trim()).length; App.dialogue(`<h2>Terminer l’épreuve ?</h2><p>${vides ? `${pluriel(vides, 'partie rédigée', 'parties rédigées')} sans réponse. ` : ''}Tu ne pourras plus modifier tes réponses. Le corrigé s’affichera ensuite.</p><div class="actions" style="margin-top:18px"><button class="btn orange" data-a="exam-finir-oui" data-id="${e.id}">Terminer et voir le corrigé</button><button class="btn gris" data-a="fermer">Continuer l’épreuve</button></div>`); },
    'exam-finir-oui'(b) { $('#dlg').close(); terminer(b.dataset.id); setTimeout(verifierBadges, 500); },
    'exam-critere'(b) { Donnees.maj(d => { const x = d.examens.find(y => y.id === b.dataset.sid); (x.notes ||= {})[b.dataset.i] = +b.dataset.v; }); rendre(); },
    'exam-noter'(b) { const x = D().examens.find(y => y.id === b.dataset.sid), e = exo(x.ex), tot = e.bareme.reduce((s, c) => s + c.points, 0), sc = e.bareme.reduce((s, c, i) => s + c.points * (x.notes[i] || 0), 0) / tot * 100; Donnees.maj(d => { d.examens.find(y => y.id === x.id).note = sc; }); App.resultatPublic(e, sc); rendre(); toast('Note indicative enregistrée dans tes performances'); },
    'exam-ajout'() { App.dialogue(`<form class="form" data-f="prog-examen"><h2 style="margin:0">Ajouter un examen</h2><label class="champ">Matière<select name="matiere" required><option value="">Choisis</option>${CD.matieres.filter(m => avecContenu(m.id)).map(m => `<option value="${m.id}">${m.titre}</option>`).join('')}</select></label><label class="champ">Intitulé (facultatif)<input name="titre" maxlength="80" placeholder="Partiel"></label><label class="champ">Date<input name="date" type="date" required min="${auj()}"></label><div class="duo"><label class="champ">Début<input name="debut" type="time" required value="09:00"></label><label class="champ">Fin<input name="fin" type="time" required value="12:00"></label></div><div class="actions"><button class="btn">Ajouter</button><button type="button" class="btn gris" data-a="fermer">Annuler</button></div></form>`); },
    'prog-fait'(b) { Donnees.maj(d => { const e = d.agenda.find(x => x.id === b.dataset.id); if (e) e.fait = e.fait ? 0 : Date.now(); }); $('#dlg')?.open && $('#dlg').close(); rendre(); },
    'prog-repro'(b) { const r = reprogrammer(b.dataset.id); rendre(); toast(r ? `Séance déplacée au ${dateFr(r + 'T12:00', { weekday: 'long', day: 'numeric', month: 'long' })}` : 'Aucun créneau libre dans les 14 prochains jours.'); },
    'prog-suppr'(b) { Donnees.maj(d => { d.agenda = d.agenda.filter(e => e.id !== b.dataset.id); }); rendre(); },
    'glo-edit'(b) { formGlossaire(b.dataset.id); },
    'glo-lex'(b) { formGlossaire(null, b.dataset.t); },
    'glo-suppr'(b) { App.dialogue(`<h2>Supprimer cette notion ?</h2><p>Elle sera retirée de ton glossaire personnel.</p><div class="actions" style="margin-top:18px"><button class="btn danger" data-a="glo-suppr-oui" data-id="${b.dataset.id}">Supprimer</button><button class="btn gris" data-a="fermer">Annuler</button></div>`); },
    'glo-suppr-oui'(b) { Donnees.maj(d => { d.glossaire = d.glossaire.filter(x => x.id !== b.dataset.id); }); $('#dlg').close(); rendre(); toast('Notion supprimée'); },
    'glo-tourner'() { G.r = !G.r; rendre(); },
    'glo-carte'(b) { const id = G.l[G.i], ok = +b.dataset.ok; Donnees.maj(d => { const x = d.glossaire.find(y => y.id === id); if (x) x[ok ? 'ok' : 'ko'] = (x[ok ? 'ok' : 'ko'] || 0) + 1; }); G.ok += ok; G.i++; G.r = false; rendre(); },
    'glo-recommencer'() { G = null; rendre(); },
  };
  const F = {
    'faute-note'(v, f) { Donnees.maj(d => { const x = d.fautes.find(y => y.id === f.dataset.id); if (x) { const n = v.note.trim().slice(0, 1000); if (n) x.note = n; else delete x.note; } }); $('#dlg').close(); rendre(); toast('Note enregistrée'); },
    glo(v, f) {
      const terme = v.terme.trim(); if (!terme) throw Error('Indique le terme.'); if (!v.lex && !v.def.trim()) throw Error('Rédige ta définition.');
      const id = f.dataset.id || nouvelId('g'), x = { id, terme: terme.slice(0, 100), def: v.def.trim().slice(0, 2000), ex: v.ex.trim().slice(0, 1000), rq: v.rq.trim().slice(0, 1000), matiere: CD.matieres.some(m => m.id === v.matiere) ? v.matiere : '', theme: v.theme.trim().slice(0, 60), lex: v.lex && defLex(v.lex) ? v.lex : '', lien: '', maj: Date.now() };
      if (v.lien.trim()) { const l = liensGlo().find(z => z[0] === v.lien.trim()); if (!l) throw Error('Choisis la fiche ou l’arrêt dans la liste proposée.'); x.lien = l[1]; }
      Donnees.maj(d => { const y = d.glossaire.find(z => z.id === id); if (y) Object.assign(y, x); else d.glossaire.push({ ...x, cree: Date.now() }); });
      $('#dlg').close(); rendre(); toast(f.dataset.id ? 'Notion modifiée' : 'Ajoutée à ton glossaire'); setTimeout(verifierBadges, 300);
    },
    prog(v, f) {
      const jours = [0, 1, 2, 3, 4, 5, 6].map(j => Math.min(600, Math.max(0, Math.round(+v['j' + j] || 0))));
      if (!jours.some(x => x >= 20)) throw Error('Indique au moins 20 minutes disponibles sur un jour.');
      const dif = new FormData(f).getAll('dif').filter(m => CD.matieres.some(x => x.id === m));
      Donnees.maj(d => { d.perso.prog = { jours, moment: v.moment, seance: +v.seance || 45, mix: v.mix, difficiles: dif }; });
      const n = generer(); rendre(); toast(n ? `${pluriel(n, 'séance ajoutée', 'séances ajoutées')} à ton planning` : 'Aucun créneau libre trouvé : vérifie tes disponibilités et ton planning.');
    },
    'prog-examen'(v) {
      if (v.fin <= v.debut) throw Error('L’heure de fin doit être après l’heure de début.');
      Donnees.maj(d => { d.agenda.push({ id: 'e' + Date.now(), titre: (v.titre.trim() || 'Partiel') + ' : ' + matiere(v.matiere).titre, date: v.date, debut: v.debut, fin: v.fin, type: 'examen', matiere: v.matiere }); });
      $('#dlg').close(); rendre(); toast('Examen ajouté au planning');
    },
  };
  document.addEventListener('input', ev => {
    const t = ev.target;
    if (t.dataset.examK) { const sid = t.dataset.sid; Donnees.maj(d => { const x = d.examens.find(y => y.id === sid); if (x && x.etat === 'encours') { x.rep[t.dataset.examK] = t.value; x.maj = Date.now(); } }); const m = $('[data-mots="exam"]'), n = t.value.trim().split(/\s+/).filter(Boolean).length; if (m) m.textContent = n ? pluriel(n, 'mot') : ''; }
  });
  document.addEventListener('change', ev => {
    const t = ev.target;
    if (t.dataset.examQcm) { const e = exo(route().id), x = e && enCours(e.id); if (!x) return; const cle = t.dataset.examQcm, l = $$(`[data-exam-qcm="${CSS.escape(cle)}"]:checked`).map(i => i.value); Donnees.maj(d => { const y = d.examens.find(z => z.id === x.id); y.qcm[cle] = l; y.maj = Date.now(); }); }
    if (t.dataset.exmat !== undefined) { Donnees.maj(d => { const e = d.agenda.find(x => x.id === t.dataset.exmat); if (e) e.matiere = t.value; }); toast('Matière enregistrée'); }
  });

  /* Appelé par l’application après chaque affichage. */
  function apresRendu(p, id) {
    if (p === 'examen') { const e = exo(id), x = e && !route().q.get('r') && enCours(id); if (x && (!T || T.sid !== x.id || T.pause)) demarrerTemps(e, x); if (!x) solderTemps(); }
    else solderTemps();
    if (p !== 'revisions' && S) S = S.i >= S.ids.length ? null : S;
    clearTimeout(apresRendu.t); apresRendu.t = setTimeout(verifierBadges, 800);
  }
  function resultat(e, score) { signaler(e.fiche, score); }
  function vider() { solderTemps(); S = Q = G = null; memo = { d: null }; corpus = null; }
  /* Pour le tableau de bord et la cloche. */
  const resumeAccueil = () => { const n = nbDues(); return n ? [`${pluriel(n, 'fiche')} à réviser aujourd’hui`, 'Lancer la séance', '#/revisions/seance'] : null; };

  return { A, F, vueBadges, noter, noterNotion, notion, quand, marquer, signaler, aReviser, nbDues, diagnostic, conseils, reponseQcm, boutonFaute, blocExamen, verrou, boutonAnalyse, boutonLexique, apresRendu, resultat, vider, verifierBadges, resumeAccueil, generer, analyser, examens, mesures };
})();
