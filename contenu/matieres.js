/* Matières du M1 Droit des affaires de Nancy (orientation « Droit des affaires », hors Magistère).
   Source : brochure « Master mention Droit des affaires », Faculté de droit de Nancy, février 2026.
   Fichier chargé avant les fiches et les exercices. */
window.CD = { matieres: [], fiches: [], exercices: [] };
CD.fiche = f => CD.fiches.push(f);
/* Versions Schéma et Tableau d’une fiche existante (voir js/formats.js) : rattachées à son identifiant. */
CD.formats = {};
CD.format = (id, f) => { CD.formats[id] = f; };
CD.exercice = e => CD.exercices.push(CD.melanger(e));
CD.melanger = e => {
  // QCM : l'ordre des réponses change à chaque ouverture (sauf Vrai / Faux et Oui / Non).
  if (e.type === 'qcm') e.questions.forEach(q => {
    if (q.choix.length < 3) return;
    const o = q.choix.map((c, i) => [Math.random(), c, q.bonnes.includes(i)]).sort((a, b) => a[0] - b[0]);
    q.choix = o.map(x => x[1]); q.bonnes = o.flatMap((x, i) => x[2] ? [i] : []);
  });
  return e;
};

(() => {
  const ue = (semestre, nom, liste) => liste.forEach(([id, titre]) => CD.matieres.push({ id, titre, semestre, ue: nom }));
  ue(7, 'Unité transversale de droit des affaires', [
    ['fiscal-1', 'Droit fiscal 1'],
    ['dip-1', 'Droit international privé 1'],
    ['suretes', 'Droit des sûretés'],
    ['marches-financiers', 'Droit des marchés financiers'],
    ['propriete-industrielle', 'Droit de la propriété industrielle'],
    ['assurances', 'Droit des assurances'],
  ]);
  ue(7, 'Approfondissement (2 matières au choix)', [
    ['fiscal-approfondi-1', 'Droit fiscal approfondi 1'],
    ['dip-approfondi-1', 'Droit international privé approfondi 1'],
    ['suretes-approfondi', 'Droit des sûretés approfondi'],
    ['pi-internationale', 'Droit international et comparé de la propriété industrielle'],
  ]);
  ue(7, 'Professionnalisation', [
    ['comptabilite', 'Comptabilité'],
    ['penal-affaires', 'Droit pénal des affaires'],
  ]);
  ue(7, 'Langue', [
    ['anglais-juridique', 'Legal English / Anglais juridique'],
  ]);
  ue(8, 'Unité fondamentale de droit des affaires', [
    ['fiscal-2', 'Droit fiscal 2'],
    ['dip-2', 'Droit international privé 2'],
    ['procedures-collectives', 'Droit des procédures collectives'],
    ['bancaire', 'Droit bancaire'],
    ['distribution', 'Droit de la distribution'],
    ['auteur', 'Droit d’auteur'],
  ]);
  ue(8, 'Approfondissement (2 matières au choix)', [
    ['fiscal-approfondi-2', 'Droit fiscal approfondi 2'],
    ['dip-approfondi-2', 'Droit international privé approfondi 2'],
    ['procedures-approfondi', 'Droit des procédures collectives approfondi'],
    ['contrats-approfondi', 'Droit des contrats commerciaux et de distribution approfondi'],
    ['contrats-pi', 'Contrats de propriété intellectuelle'],
  ]);
  ue(8, 'Professionnalisation', [
    ['digital', 'Digital et droit des affaires'],
  ]);
})();
