/* Lecture en plein écran d’une fiche : masque les panneaux (menu, colonne de droite, barre du bas) et garde un logo discret.
   Rien n’est rechargé : le contenu, les notes en cours et la position de lecture restent en place.
   Le vrai plein écran du navigateur est demandé quand il existe (ordinateur, certaines tablettes) ; sinon, seul l’affichage change. */
const Plein = (() => {
  const R = document.documentElement, actif = () => 'plein' in R.dataset;
  let repere = null;
  /* Repère de lecture : le premier bloc de la fiche visible à l’écran, et sa hauteur dans la fenêtre. */
  const noter = () => { const e = [...document.querySelectorAll('.prose h1, .prose h2, .prose .rich > *, .prose .retenir li')].find(x => x.getBoundingClientRect().bottom > 70); repere = e ? { e, y: e.getBoundingClientRect().top } : null; };
  const recaler = () => { if (repere && document.contains(repere.e)) scrollBy(0, repere.e.getBoundingClientRect().top - repere.y); };
  function ouvrir() {
    if (actif() || !document.querySelector('.prose')) return;
    noter(); R.dataset.plein = ''; recaler();
    if (R.requestFullscreen && !document.fullscreenElement) R.requestFullscreen().catch(() => {});
  }
  function fermer(sansRecaler) {
    if (!actif()) return;
    if (!sansRecaler) noter();
    delete R.dataset.plein;
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    if (!sansRecaler) recaler();
  }
  /* Échap ou geste du navigateur pour sortir du plein écran : l’affichage habituel revient aussi. */
  document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && actif()) fermer(); else if (actif()) recaler(); });
  return { ouvrir, fermer, actif };
})();
