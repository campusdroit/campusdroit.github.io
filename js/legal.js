/* Pages légales (contenu/legal.js) : lisibles avec ou sans compte, liées depuis le pied de page. */
const Legal = (() => {
  const L = () => CD.legal, page = id => L().pages.find(p => p.id === id);
  const PAGES = ['confidentialite', 'mentions-legales', 'cgu'];
  const ACOMPLETER = { nom: 'nom de l’éditrice', statut: 'statut', adresse: 'adresse', directeur: 'directrice de la publication', conservation: 'durée de conservation' };
  /* **gras**, [texte](lien) et {{champ}} → HTML */
  const txt = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\[(.+?)\]\(((?:#\/|https:\/\/)[^)\s]+)\)/g, (_, t, h) => `<a href="${h}"${h[0] === '#' ? '' : ' target="_blank" rel="noopener"'}>${t}</a>`)
    .replace(/\{\{(\w+)\}\}/g, (_, k) => L().editeur[k] ? esc(L().editeur[k]) : `<mark class="acompleter">À compléter : ${ACOMPLETER[k] || k}</mark>`);
  /* ['si', 'soutien', [...]] : affiché seulement quand les contributions sont ouvertes ; ['si', 'notifications', …] : quand le serveur d’envoi est réglé */
  const bloc = ([t, a, b]) => t === 'si' ? ((a === 'soutien' && Soutien.ouvert() || a === 'notifications' && Notifs.ouvert() || a === 'ia' && CD.reglages.ia) ? b.map(bloc).join('') : '') : t === 'h' ? `<h2>${esc(a)}</h2>` : t === 'p' ? `<p>${txt(a)}</p>` : t === 'liste' ? `<ul>${a.map(x => `<li>${txt(x)}</li>`).join('')}</ul>`
    : t === 'encart' ? `<div class="gd-enc gd-conseil"><strong>${esc(a)}</strong><p>${txt(b)}</p></div>` : t === 'attention' ? `<div class="gd-enc gd-attention"><strong>Attention</strong><p>${txt(a)}</p></div>` : '';
  const pied = () => `<footer class="pied-legal"><a href="#/confidentialite">Confidentialité</a><a href="#/mentions-legales">Mentions légales</a><a href="#/cgu">Conditions d’utilisation</a><a href="#/aide">Contact</a>${Soutien.ouvert() ? '<a href="#/soutenir">Soutenir le projet</a>' : ''}</footer>`;
  function vue(id) {
    const p = page(id); if (!p) return Vues.perdu();
    return `<div class="lecture legal"><article class="carte prose gd"><h1>${esc(p.titre)}</h1><p class="chapo">${esc(p.resume)}</p>${p.blocs.map(bloc).join('')}<p class="nb">Dernière mise à jour : ${esc(L().maj)}.</p></article>
      <aside class="lateral"><nav class="carte somm" aria-label="Informations légales"><h2>Informations légales</h2>${L().pages.map(x => `<a href="#/${x.id}"${x.id === id ? ' aria-current="page"' : ''}>${esc(x.titre)}</a>`).join('')}</nav></aside></div>`;
  }
  /* Sans compte : la page s’affiche seule, avec un retour vers la connexion. */
  const seule = (id, ...x) => `<div class="legal-seule"><header><a class="logo" href="#/"><img src="img/logo.svg" alt="">CampusDroit</a><a class="btn gris" href="#/">Retour à la connexion</a></header><main id="vue">${PAGES.includes(id) ? vue(id) : Vues[id](...x)}</main>${pied()}</div>`;
  /* Message court, sur la page de connexion */
  const encart = () => `<div class="confid"><strong>Ta confidentialité compte</strong><p>Ton compte, tes fiches, tes cours importés et tes résultats sont enregistrés dans ton propre navigateur. Il n’y a pas de base de données centrale : l’administratrice n’a pas accès à ces contenus. Pas de publicité, pas de suivi, pas de cookie. Tu gardes le contrôle de tes données et de tes sauvegardes.</p><a href="#/confidentialite">En savoir plus</a></div>`;
  return { PAGES, vue, seule, pied, encart, titre: id => ({ aide: 'Aide et avis', soutenir: 'Soutenir CampusDroit', veille: 'Veille juridique' })[id] || page(id)?.titre };
})();
Legal.PAGES.forEach(id => { Vues[id] = () => Legal.vue(id); });
