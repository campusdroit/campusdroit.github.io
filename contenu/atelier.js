/* Aide à la rédaction des contenus.
   const R = CD.atelier('penal-affaires', 'Cours de droit pénal des affaires');
   Texte court : une ligne « - » = puce, « ! » = encadré, sinon paragraphe. **gras** accepté. */
CD.arrets = []; CD.lexique = []; CD.sources = [];
CD.texte = t => {
  let h = '', l = false; const g = s => s.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/(^|[^*\w])\*([^*\n]+)\*(?!\*)/g, '$1<em>$2</em>');
  t.trim().split('\n').map(s => s.trim()).filter(Boolean).forEach(s => {
    const p = s.startsWith('- '); if (p !== l) { h += p ? '<ul>' : '</ul>'; l = p; }
    h += p ? `<li>${g(s.slice(2))}</li>` : s.startsWith('! ') ? `<p class="note">${g(s.slice(2))}</p>` : `<p>${g(s)}</p>`;
  });
  return h + (l ? '</ul>' : '');
};
CD.atelier = (matiere, source) => {
  const parties = l => l.map(([titre, t]) => ({ titre, html: CD.texte(t) })), bar = l => l.map(([critere, points]) => ({ critere, points }));
  const ex = (type, id, titre, fiche, duree, enonce, corrige, b) => CD.exercice({ id, type, matiere, titre, fiche, duree, source, enonce: CD.texte(enonce), corrige: parties(corrige), bareme: bar(b) });
  return {
    fiche: (id, titre, duree, resume, plan, aRetenir, articles = [], pieges = [], cartes = []) => CD.fiche({ id, matiere, titre, duree, resume, source, plan: parties(plan), aRetenir, articles: articles.map(([ref, texte]) => ({ ref, texte })), arrets: [], pieges, cartes: cartes.map(([q, r]) => ({ q, r })) }),
    question: (id, titre, fiche, enonce, corrige, duree = 60) => ex('question', id, titre, fiche, duree, enonce, corrige, [['Définitions et textes exacts', 5], ['Toutes les conditions ou étapes', 7], ['Jurisprudence et exemples bien choisis', 4], ['Plan apparent et réponse claire', 4]]),
    cas: (id, titre, fiche, duree, enonce, corrige, b) => ex('cas', id, titre, fiche, duree, enonce, corrige, b),
    commentaire: (id, titre, fiche, duree, enonce, corrige, b) => ex('commentaire', id, titre, fiche, duree, enonce, corrige, b),
    notule: (id, titre, fiche, enonce, corrige, duree = 60) => ex('notule', id, titre, fiche, duree, enonce, corrige, [['Titre ou accroche et référence complète', 2], ['Faits et procédure, bien triés', 4], ['Problème de droit et solution', 4], ['Explication du sens et de la valeur de la solution', 6], ['Portée pratique', 2], ['Style bref et précis', 2]]),
    oral: (id, titre, fiche, preparation, passage, sujets) => CD.exercice({ id, type: 'oral', matiere, titre, fiche, preparation, passage, duree: preparation + passage, source, sujets: sujets.map(([sujet, attendus, questions]) => ({ sujet, attendus, questions })), bareme: bar([['Introduction : définition, texte, annonce du plan', 5], ['Points attendus présents', 8], ['Illustration par un arrêt ou un exemple', 3], ['Voix, rythme et réponses au jury', 4]]) }),
    // [référence, thème, faits, solution, portée, fiche liée, remarque de vérification]
    arrets: l => l.forEach(([ref, theme, faits, solution, portee, fiche, remarque]) => CD.arrets.push({ matiere, ref, theme, faits, solution, portee, fiche, remarque })),
  };
};

/* Développements ajoutés aux fiches : un texte par partie, dans l’ordre du plan (null : rien à ajouter). Un couple [titre, texte] ajoute une partie. */
CD.developper = (id, l) => { const f = CD.fiches.find(x => x.id === id); if (!f) return console.error('Fiche inconnue : ' + id); const n = f.plan.length; l.forEach((x, i) => { if (Array.isArray(x)) f.plan.push({ titre: x[0], html: CD.texte(x[1]) }); else if (x && i < n) f.plan[i].html += `<div class="dev">${CD.texte(x)}</div>`; else if (x) console.error('Partie inconnue : ' + id + ' ' + i); }); const m = f.plan.map(p => p.html.replace(/<[^>]+>/g, ' ')).join(' ').split(/\s+/).length; f.duree = Math.max(f.duree, Math.round(m / 150)); };
/* Corrigé entièrement rédigé, qui remplace la version courte. */
CD.corriger = (id, l) => { const e = CD.exercices.find(x => x.id === id); if (!e) return console.error('Exercice inconnu : ' + id); e.corrige = l.map(([titre, t]) => ({ titre, html: CD.texte(t) })); };
CD.explications = {};

/* Entraînements supplémentaires (QCM, séries de questions, examens blancs, mini-cas).
   const E = CD.entrainement('penal-affaires', 'source');
   E.qcm(id, titre, fiche, duree, [[question, [choix], [bonnes], explication], …])
   E.exo(type, id, titre, fiche, duree, enonce, [[titre, texte], …], [[critère, points], …]) */
CD.entrainement = (matiere, source) => ({
  qcm: (id, titre, fiche, duree, l) => CD.exercice({ id, type: 'qcm', matiere, titre, fiche, duree, source, questions: l.map(([q, choix, bonnes, explication]) => ({ q, choix, bonnes, explication })) }),
  exo: (type, id, titre, fiche, duree, enonce, corrige, bareme) => CD.exercice({ id, type, matiere, titre, fiche, duree, source, enonce: CD.texte(enonce), corrige: corrige.map(([t, x]) => ({ titre: t, html: CD.texte(x) })), bareme: bareme.map(([critere, points]) => ({ critere, points })) }),
});

/* Corrigé détaillé d’une question de QCM : pourquoi la bonne réponse, pourquoi pas les autres, nuance éventuelle.
   Les réponses sont mélangées à l’affichage : on désigne les propositions par leur contenu, jamais par une lettre. */
CD.pourquoi = (pourquoi, autres, nuance) => `<b>Pourquoi :</b> ${pourquoi}` + (autres ? `<br><b>Les autres propositions :</b> ${autres}` : '') + (nuance ? `<br><b>Nuance :</b> ${nuance}` : '');
/* Barème commun des cas pratiques de niveau M1 (total 20). */
CD.baremeCasM1 = [['Faits pertinents dégagés et qualifications justifiées', 4], ['Règles exactes : textes, conditions, exceptions, jurisprudence', 5], ['Application précise aux faits, sans sauter d’étape', 6], ['Discussion des solutions possibles et des incertitudes', 3], ['Conclusion nette et rédaction claire', 2]];
