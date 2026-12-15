/* Rubrique « Méthodologie » : méthodes générales communes à tous les parcours,
   puis méthodes propres aux matières (fiches existantes, simplement rattachées ici). */
const Methodes = (() => {
  const de = id => CD.methodes.find(m => m.id === id), propres = id => CD.methodesMatieres.filter(x => x.methode === id && CD.fiches.some(f => f.id === x.fiche));
  const pourType = t => CD.methodes.find(m => m.types.includes(t));
  const pourMatiere = id => CD.methodesMatieres.filter(x => x.matiere === id && CD.fiches.some(f => f.id === x.fiche));
  const lienPropre = x => `<a class="carte tuile" href="#/fiche/${x.fiche}"><div class="tags"><span class="tag">${matiere(x.matiere).titre}</span></div><h3>${CD.fiches.find(f => f.id === x.fiche).titre}</h3>${x.partie ? `<p>Partie « ${x.partie} »</p>` : ''}<p>${x.apport}</p></a>`;
  const tuile = m => `<a class="carte tuile" href="#/methode/${m.id}"><h3>${m.titre}</h3><p>${m.court}</p><div class="pied"><span>${m.duree} min de lecture</span>${propres(m.id).length ? `<span>${pluriel(propres(m.id).length, 'méthode')} de matière</span>` : ''}</div></a>`;

  Vues.methodes = () => {
    const mes = new Set(Parcours.matieres().map(m => m.id)), l = CD.methodesMatieres.filter(x => CD.fiches.some(f => f.id === x.fiche)), par = {};
    l.forEach(x => { (par[x.matiere] ||= []).push(x); });
    const ordre = Object.keys(par).sort((a, b) => (mes.has(b) - mes.has(a)) || CD.matieres.findIndex(m => m.id === a) - CD.matieres.findIndex(m => m.id === b));
    return titre('Méthodologie juridique', 'Les méthodes de chaque exercice, communes à tous les parcours. Commence par la méthode générale, puis lis celle de ta matière.')
      + CD.groupesMethodes.map(([g, t]) => `<h2 class="ue">${t}</h2><div class="grille">${CD.methodes.filter(m => m.groupe === g).map(tuile).join('')}</div>`).join('')
      + `<h2 class="ue">Méthodes propres aux matières</h2><p class="nb g" style="text-align:left;margin:-4px 0 12px">Certaines matières demandent une façon particulière de traiter l’exercice. Ces méthodes viennent des cours et complètent la méthode générale.</p>`
      + ordre.map(id => `<h3 class="mt-mat">${matiere(id).titre}${mes.has(id) ? ' <span class="tag">Mon parcours</span>' : ''}</h3><div class="grille">${par[id].map(x => lienPropre({ ...x, apport: `${de(x.methode).titre} : ${x.apport}` })).join('')}</div>`).join('');
  };

  Vues.methode = id => {
    const m = de(id); if (!m) return Vues.perdu();
    const P = propres(id), S = [['objectif', 'L’exercice et ses objectifs'], ['etapes', 'Les étapes, dans l’ordre'], ['erreurs', 'Les erreurs fréquentes'], ['conseils', 'Conseils pour gagner en efficacité'], m.exemple && ['exemple', 'Exemple corrigé'], ['modele', 'Le modèle pour le jour de l’examen'], P.length && ['matieres', 'Dans tes matières']].filter(Boolean);
    const ex = m.exemple, types = m.types.filter(t => CD.exercices.some(e => e.type === t));
    return `<div class="lecture"><article class="carte prose methode"><div class="tags"><a class="tag" href="#/methodes">Méthodologie</a><span class="tag">${CD.groupesMethodes.find(g => g[0] === m.groupe)[1]}</span></div><h1>${m.titre}</h1><p class="chapo">${m.court}</p>
      <h2 id="objectif">L’exercice et ses objectifs</h2><div class="rich">${m.objectif}</div>
      <h2 id="etapes">Les étapes, dans l’ordre</h2><ol class="etapes">${m.etapes.map(x => `<li><h3>${x.t}</h3><p class="pq"><strong>Pourquoi ?</strong> ${x.pourquoi}</p><div class="rich">${x.comment}</div></li>`).join('')}</ol>
      <h2 id="erreurs">Les erreurs fréquentes</h2><div class="rich"><ul>${m.erreurs.map(x => `<li>${x}</li>`).join('')}</ul></div>
      <div class="retenir"><h2 id="conseils">Conseils pour gagner en efficacité</h2><ul>${m.conseils.map(x => `<li>${x}</li>`).join('')}</ul></div>
      ${ex ? `<h2 id="exemple">Exemple corrigé : ${ex.titre}</h2><div class="rich mt-enonce">${ex.enonce}</div>${ex.lien ? `<div class="actions"><a class="btn" href="${ex.lien}">Faire l’exercice et voir le corrigé</a></div>` : `<details class="mt-corr"><summary>Voir le corrigé</summary><div class="rich">${ex.corrige}</div></details>`}` : ''}
      <h2 id="modele">Le modèle pour le jour de l’examen</h2><pre class="modele">${m.modele.trim()}</pre>
      ${P.length ? `<h2 id="matieres">Dans tes matières</h2><p>Ces méthodes adaptent l’exercice aux attentes d’un cours. Lis-les après la méthode générale.</p><div class="grille">${P.map(lienPropre).join('')}</div>` : ''}</article>
    <aside class="lateral"><nav class="carte somm" aria-label="Sommaire"><h2>Sommaire</h2>${S.map(([a, t]) => `<a href="#${a}" data-ancre="${a}">${t}</a>`).join('')}</nav>
      ${types.length ? `<div class="carte"><h2>S’entraîner</h2><div class="form" style="gap:7px">${types.map(t => `<a class="btn gris" href="#/exercices?type=${t}">${TYPES[t].nom}</a>`).join('')}</div></div>` : ''}
      <button class="btn clair" data-a="imprimer">${ic('imprimer')} Imprimer la méthode</button><a class="btn gris" href="#/methodes">Toutes les méthodes</a></aside></div>`;
  };

  /* Liens posés dans les pages des matières, des fiches et des exercices. */
  const pourMatierePage = id => {
    const t = [...new Set(CD.exercices.filter(e => e.matiere === id).map(e => e.type))].map(pourType).filter(Boolean), P = pourMatiere(id), G = [...new Set([...t, ...P.map(x => de(x.methode))])];
    if (!G.length) return '';
    return `<div class="mt-bande"><span>${ic('methode')} Méthodes</span>${P.map(x => `<a class="chip" href="#/fiche/${x.fiche}">${de(x.methode).titre} : méthode du cours</a>`).join('')}${G.map(m => `<a class="chip" href="#/methode/${m.id}">${m.titre}</a>`).join('')}</div>`;
  };
  const pourExercice = e => { const g = pourType(e.type), s = pourMatiere(e.matiere).find(x => x.methode === g?.id); return (s ? `<a class="btn clair" href="#/fiche/${s.fiche}">Méthode du cours</a>` : '') + (g ? `<a class="btn clair" href="#/methode/${g.id}">Méthode</a>` : ''); };
  const pourFiche = f => { const x = CD.methodesMatieres.find(y => y.fiche === f.id); return x ? `<a class="tag" href="#/methode/${x.methode}">Méthode générale : ${de(x.methode).titre}</a>` : ''; };
  const recherche = () => CD.methodes.map(m => [m.titre, 'Méthode', '#/methode/' + m.id, 'méthodologie méthode ' + m.court]);
  return { de, pourType, pourMatiere, pourMatierePage, pourExercice, pourFiche, recherche };
})();
