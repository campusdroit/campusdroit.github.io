/* Soutenir CampusDroit : contribution volontaire par Wero (lien et QR code, réglés dans contenu/reglages.js).
   Aucun formulaire, aucune donnée : le site ouvre seulement le lien Wero. Il ne sait jamais qui a contribué,
   et aucune fonctionnalité ne dépend d’une contribution. */
const Soutien = (() => {
  const R = () => CD.reglages.soutien || {};
  const lien = () => /^https:\/\/share\.wero-wallet\.eu\/[\w/-]+$/.test(R().lien || '') ? R().lien : '';
  const ouvert = () => !!lien();
  const POINTS = [
    ['Facultatif', 'Aucune contribution n’est obligatoire.'],
    ['Tout reste gratuit', 'Tout le site reste accessible gratuitement, pour tous.'],
    ['Aucun avantage', 'Contribuer ne débloque rien : tout le monde a les mêmes fonctionnalités.'],
    ['Montant libre', 'Tu choisis le montant dans Wero, même symbolique.'],
    ['Rien n’est demandé ici', 'CampusDroit ne demande ni n’enregistre aucune donnée bancaire ou personnelle.'],
  ];
  function vue() {
    if (!ouvert()) return Vues.perdu();
    return titre('Soutenir CampusDroit', 'Une contribution libre et entièrement facultative.') + `<div class="sout">
      <section class="carte sout-carte"><div class="sout-texte">
        <p>CampusDroit est un projet indépendant, créé pour faciliter les révisions des étudiants en droit. Il est <strong>entièrement gratuit et le restera</strong>.</p>
        <p>Si le site t’est utile et que tu en as envie, tu peux contribuer à son développement et à son amélioration, du montant de ton choix. Chaque participation, même symbolique, est appréciée ; aucune n’est attendue.</p>
        <div class="actions"><a class="btn" href="${lien()}" target="_blank" rel="noopener">Faire une contribution</a></div>
        <p class="sout-nb">Le paiement se fait directement avec Wero, depuis ton application bancaire. Cette contribution n’est pas un don ouvrant droit à une réduction d’impôt. <a href="#/guide/soutenir">Comment ça marche ?</a></p></div>
        ${R().qr ? `<figure class="sout-qr"><img src="${R().qr}" alt="QR code Wero pour contribuer à CampusDroit" width="560" height="535"><figcaption>Sur un autre appareil ? Scanne ce code avec ton téléphone.</figcaption></figure>` : ''}
      </section>
      <section class="carte sout-eng"><h2>En bref</h2><ul>${POINTS.map(([a, b]) => `<li><strong>${a}</strong><span>${b}</span></li>`).join('')}</ul><p class="sout-nb"><a href="#/confidentialite">Confidentialité</a> · <a href="#/cgu">Conditions d’utilisation</a></p></section></div>`;
  }
  const carte = () => ouvert() ? `<section class="carte form" style="align-content:start"><h2>Soutenir CampusDroit</h2><p>CampusDroit est gratuit et le restera. Si tu le souhaites, tu peux soutenir le projet par une contribution libre et facultative, qui ne donne aucun avantage.</p><div class="actions"><a class="btn gris" href="#/soutenir">Soutenir le projet</a></div></section>` : '';
  return { vue, carte, ouvert };
})();
Vues.soutenir = () => Soutien.vue();
