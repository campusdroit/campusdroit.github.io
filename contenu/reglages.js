/* RÉGLAGES DU SITE. Ce fichier est public : n’y mets ni adresse personnelle, ni mot de passe, ni clé secrète. */
CD.reglages = {
  // Code de réception des avis, donné par FormSubmit après activation. Il remplace l’adresse e-mail, qui n’apparaît nulle part.
  avis: 'ab5923ed2a9f5c759d93c15abdd4c6f7',
  // Facultatif : dépôt GitHub du site, « compte/dépôt ». Inutile avec une adresse en github.io : il est trouvé tout seul.
  depot: '',
  // Facultatif : adresse du petit serveur du dossier « serveur-ia ». Sans elle, l’assistant répond seulement avec le contenu du site.
  ia: '',
  // Facultatif : contributions volontaires par liens de paiement Stripe (« Payment Links »), un lien par montant.
  // Ce sont des adresses publiques https://buy.stripe.com/… : JAMAIS de clé Stripe ici (sk_…, rk_…, whsec_…).
  // Tant qu’aucun lien n’est rempli, la rubrique « Soutenir » n’apparaît pas. Liens de test (…/test_…) : visibles seulement par l’administratrice.
  soutien: {
    liens: { 1: '', 2: '', 3: '', 5: '', 10: '', 15: '', 20: '', autre: '' },
    autre: [1, 100], // limites réglées dans Stripe pour le lien « Autre montant » (minimum, maximum en euros)
  },
};
