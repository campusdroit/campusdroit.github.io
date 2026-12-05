/* Soutenir CampusDroit : contribution volontaire par liens de paiement Stripe (Payment Links).
   Aucune clé, aucun serveur : le site ne fait qu’ouvrir la page de paiement hébergée par Stripe.
   Le site ne sait jamais qui a payé : aucune fonctionnalité ne dépend d’une contribution.
   Liens à renseigner dans contenu/reglages.js. Liens de test (buy.stripe.com/test_…) : visibles seulement par l’administratrice. */
const Soutien = (() => {
  const MONTANTS = [1, 2, 3, 5, 10, 15, 20];
  const valide = u => typeof u === 'string' && /^https:\/\/buy\.stripe\.com\/[\w-]+$/.test(u.trim());
  const liens = () => Object.fromEntries(Object.entries(CD.reglages.soutien?.liens || {}).filter(([, u]) => valide(u)).map(([k, u]) => [k, u.trim()]));
  const test = () => Object.values(liens()).some(u => u.includes('/test_'));
  /* Ouvert à tous seulement avec de vrais liens ; en test, réservé à l’administratrice. */
  const ouvert = () => Object.keys(liens()).length > 0 && (!test() || !!Donnees.compte()?.admin);
  let merci = false;
  /* Retour de Stripe après paiement : ?soutien=merci → page de remerciement, adresse nettoyée. */
  if (new URLSearchParams(location.search).get('soutien') === 'merci') { merci = true; history.replaceState(null, '', location.pathname + '#/soutenir'); }

  const ENGAGEMENTS = [
    ['Facultatif', 'Aucune contribution n’est obligatoire.'],
    ['Tout reste gratuit', 'L’intégralité du site reste accessible gratuitement, pour tous.'],
    ['Montant libre', 'Tu choisis le montant, même symbolique.'],
    ['Aucun avantage', 'Contribuer ne débloque rien : tout le monde a exactement les mêmes fonctionnalités.'],
    ['Paiement sécurisé par Stripe', 'Tu paies sur la page de Stripe. CampusDroit ne voit jamais tes coordonnées bancaires.'],
  ];
  function vue() {
    if (!ouvert()) return Vues.perdu();
    const L = liens(), [mn, mx] = CD.reglages.soutien?.autre || [1, 100], eur = n => n.toLocaleString('fr-FR') + ' €';
    const choix = [...MONTANTS.filter(m => L[m]).map(m => [m, eur(m)]), ...(L.autre ? [['autre', 'Autre montant']] : [])];
    return titre('Soutenir CampusDroit', 'Une contribution libre et facultative.') + `<div class="sout">
      ${merci ? `<div class="carte sout-merci" role="status"><h2>Merci pour ton soutien !</h2><p>Ton paiement a été transmis à Stripe. Le reçu que Stripe t’envoie par e-mail confirme la contribution. Si tu ne le reçois pas, regarde dans tes courriers indésirables ou écris depuis <a href="#/aide">Aide et avis</a>.</p></div>` : ''}
      ${test() ? '<p class="note"><strong>Mode test Stripe</strong> : visible seulement par l’administratrice, aucun paiement réel. Carte de test : 4242 4242 4242 4242, une date future, n’importe quel code.</p>' : ''}
      <section class="carte prose sout-texte"><p>CampusDroit est un projet indépendant créé pour faciliter les révisions et accompagner les étudiants en droit.</p><p>La plateforme est <strong>entièrement gratuite et le restera</strong>. Si elle t’est utile et que tu souhaites contribuer à son développement, tu peux soutenir le projet en choisissant librement le montant de ta contribution.</p><p>Chaque participation, même symbolique, est appréciée. Mais aucune contribution n’est obligatoire : tu peux profiter de l’intégralité de CampusDroit gratuitement.</p></section>
      <section class="carte form sout-choix"><h2>Choisis ton montant</h2>
        <div class="sout-montants" role="radiogroup" aria-label="Montant de la contribution">${choix.map(([k, t]) => `<label><input type="radio" name="sout-m" value="${k}"><span>${t}</span></label>`).join('')}</div>
        ${L.autre ? `<p class="sout-autre" hidden>Tu indiqueras le montant sur la page sécurisée de Stripe, entre ${eur(mn)} et ${eur(mx)}.</p>` : ''}
        <button class="btn" type="button" data-sout disabled>Contribuer</button>
        <p class="nb" style="text-align:left">Tu seras redirigé vers la page de paiement sécurisée de Stripe (carte bancaire, et Apple Pay ou Google Pay selon ton appareil). Tu peux revenir en arrière à tout moment sans rien payer. Cette contribution n’est pas un don ouvrant droit à une réduction d’impôt. <a href="#/confidentialite">Confidentialité</a> · <a href="#/cgu">Conditions</a></p>
      </section>
      <section class="carte sout-eng"><h2>En bref</h2><ul>${ENGAGEMENTS.map(([a, b]) => `<li><strong>${a}</strong><span>${b}</span></li>`).join('')}</ul></section></div>`;
  }
  addEventListener('change', e => {
    if (e.target.name !== 'sout-m') return;
    const k = e.target.value, b = $('[data-sout]'), a = $('.sout-autre');
    b.disabled = false; b.textContent = k === 'autre' ? 'Contribuer : choisir sur Stripe' : `Contribuer ${Number(k).toLocaleString('fr-FR')} €`; if (a) a.hidden = k !== 'autre';
  });
  addEventListener('click', e => {
    const b = e.target.closest?.('[data-sout]'); if (!b) return;
    const k = $('[name=sout-m]:checked')?.value, u = k && liens()[k];
    if (!u) return toast('Choisis d’abord un montant.');
    location.assign(u); // même onglet : Stripe renvoie ensuite vers le site
  });
  const carte = () => ouvert() ? `<section class="carte form" style="align-content:start"><h2>Soutenir CampusDroit</h2><p>CampusDroit est gratuit et le restera. Si tu le souhaites, tu peux soutenir le projet avec une contribution libre et facultative. Elle ne donne aucun avantage.</p><div class="actions"><a class="btn gris" href="#/soutenir">Soutenir le projet</a></div></section>` : '';
  return { vue, carte, ouvert };
})();
Vues.soutenir = () => Soutien.vue();
