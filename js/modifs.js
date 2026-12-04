/* Modifications des contenus : celles qui sont publiées (contenu/modifications.js)
   et, pour l’administrateur seulement, son brouillon enregistré sur son appareil.
   Les fichiers d’origine ne changent pas : on peut toujours revenir en arrière. */
const Modifs = (() => {
  const LISTES = { fiche: ['fiches', 'id'], exercice: ['exercices', 'id'], mot: ['lexique', 't'], arret: ['arrets', 'ref'] };
  const base = {}, parCle = {}, cles = new WeakMap();
  for (const t in LISTES) { base[t] = CD[LISTES[t][0]].slice(); base[t].forEach(o => { const k = t + ':' + o[LISTES[t][1]]; parCle[k] = o; cles.set(o, k); }); }
  const publies = () => (CD.modifs || {}).elements || {};
  function brouillon() {
    if (!Donnees.compte()?.admin) return {};
    const b = Donnees.brouillon.lire(); if (b.envoi && (CD.modifs?.maj || 0) >= b.envoi) { Donnees.brouillon.ecrire({}); return {}; } return b;
  }
  const fusion = (E, b) => { const r = { ...E }; for (const k in b || {}) if (b[k]) r[k] = b[k]; else delete r[k]; return r; };
  const actifs = () => fusion(publies(), brouillon().elements);
  const complet = (k, p) => { const o = { ...parCle[k], ...p }; delete o.ajout; delete o.masque; if (p.questions) o.questions = JSON.parse(JSON.stringify(p.questions)); cles.set(o, k); return o; };
  const valable = (t, o) => CD.matieres.some(m => m.id === o.matiere) && (t === 'fiche' ? o.id && Array.isArray(o.plan) : t === 'exercice' ? o.id && TYPES[o.type] : t === 'mot' ? o.t : o.ref);
  function appliquer() {
    const E = actifs();
    for (const t in LISTES) {
      const l = base[t].filter(o => !E[cles.get(o)]?.masque).map(o => E[cles.get(o)] ? complet(cles.get(o), E[cles.get(o)]) : o);
      for (const k in E) if (k.startsWith(t + ':') && E[k].ajout && !E[k].masque && !parCle[k]) l.push(complet(k, E[k]));
      CD[LISTES[t][0]] = l.filter(o => valable(t, o) || console.error('Contenu ignoré', cles.get(o)));
    }
    CD.exercices.forEach(e => { if (e.type === 'qcm' && E[cles.get(e)]?.questions) CD.melanger(e); });
    const ids = new Set(CD.fiches.map(f => f.id));
    ['exercices', 'lexique', 'arrets'].forEach(n => { CD[n] = CD[n].map(o => { if (!o.fiche || ids.has(o.fiche) || o.fiche.startsWith('perso-')) return o; const c = { ...o, fiche: '' }; cles.set(c, cles.get(o)); return c; }); });
    MesCours.k = null; toutesDecisions.n = null; Assistant.oublier();
  }
  /* Tous les éléments d’un type, masqués compris, pour l’administrateur. */
  function liste(t) {
    const E = actifs(), b = brouillon().elements || {}, l = base[t].map(o => cles.get(o));
    for (const k in E) if (k.startsWith(t + ':') && E[k].ajout && !parCle[k]) l.unshift(k);
    return l.map(k => ({ cle: k, o: E[k] ? complet(k, E[k]) : parCle[k], etat: !E[k] ? '' : E[k].masque ? 'Masqué' : E[k].ajout ? 'Ajouté' : 'Modifié', attente: k in b }));
  }
  function annonce() {
    const a = CD.modifs?.annonce; if (!a?.texte || Donnees.data().annonceVue === a.id) return '';
    return `<div class="demo annonce" role="status"><span>${esc(a.texte)}</span><button data-a="annonce-vue" data-id="${esc(a.id)}">J’ai lu</button></div>`;
  }
  return { appliquer, liste, annonce, brouillon, actifs, fusion, publies, complet, cle: o => cles.get(o), origine: k => parCle[k], modele: t => base.exercice.find(e => e.type === t) };
})();
