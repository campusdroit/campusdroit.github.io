/* Lecture en plein écran, commune à tout le site : fiche, exercice (énoncé seul ; énoncé et arrêt côte à côte pour les commentaires
   et notules), édition de la veille. Masque les panneaux (menu, colonne de droite, barre du bas) et garde un logo discret.
   Rien n’est rechargé ni effacé : le contenu, les copies et réponses enregistrées, la position de lecture restent en place.
   Le vrai plein écran du navigateur est demandé quand il existe (ordinateur, certaines tablettes) ; sinon, seul l’affichage change.
   Mode (data-plein) : '' fiche, 'ex' exercice, 'veille' veille. */
const Plein = (() => {
  const R = document.documentElement, actif = () => 'plein' in R.dataset;
  const ZONES = '.prose, .atelier, #qcm, .vl-doc';
  let repere = null, chemin = '';
  /* Bouton unique « Quitter le plein écran », placé hors de la page pour rester en place quand la page est redessinée. */
  const sortie = () => { if (document.getElementById('plein-sortie')) return; const b = document.createElement('button'); b.id = 'plein-sortie'; b.className = 'btn plein-sortie noprint'; b.dataset.a = 'plein-sortie'; b.innerHTML = `${ic('reduire')} Quitter le plein écran`; document.body.append(b); };
  /* Repère de lecture : le premier bloc visible à l’écran, et sa hauteur dans la fenêtre. */
  const noter = () => { const e = [...document.querySelectorAll('.prose h1, .prose h2, .prose .rich > *, .prose .retenir li, .enonce .rich > *, .vl-doc h2, .vl-art')].find(x => x.getBoundingClientRect().bottom > 70); repere = e ? { e, y: e.getBoundingClientRect().top } : null; };
  const recaler = () => { if (repere && document.contains(repere.e)) scrollBy(0, repere.e.getBoundingClientRect().top - repere.y); };
  function ouvrir(mode = '') {
    if (actif() || !document.querySelector(ZONES)) return;
    noter(); sortie(); chemin = location.hash.split('?')[0]; R.dataset.plein = mode; recaler();
    /* Commentaire ou notule : le texte intégral de l’arrêt, s’il est disponible, s’ouvre à côté de l’énoncé. */
    if (mode === 'ex') { const b = document.querySelector('.enonce [data-a=texte-arret]'); if (b && !document.querySelector('.enonce .integral')) b.click(); }
    if (R.requestFullscreen && !document.fullscreenElement) R.requestFullscreen().catch(() => {});
  }
  function fermer(sansRecaler) {
    if (!actif()) return;
    if (!sansRecaler) noter();
    delete R.dataset.plein;
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    if (!sansRecaler) recaler();
  }
  /* Changement de page : le plein écran se ferme (il reste ouvert d’une fiche à la suivante). */
  const suivre = () => { const c = location.hash.split('?')[0]; if (!actif() || c === chemin) return; if (c.startsWith('#/fiche/') && chemin.startsWith('#/fiche/')) chemin = c; else fermer(1); };
  /* Échap ou geste du navigateur pour sortir du plein écran : l’affichage habituel revient aussi. */
  document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && actif()) fermer(); else if (actif()) recaler(); });
  return { ouvrir, fermer, actif, suivre };
})();
