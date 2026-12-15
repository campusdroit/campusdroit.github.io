/* RÉGLAGES DU SITE. Ce fichier est public : n’y mets ni adresse personnelle, ni mot de passe, ni clé secrète. */
CD.reglages = {
  // Code de réception des avis, donné par FormSubmit après activation. Il remplace l’adresse e-mail, qui n’apparaît nulle part.
  avis: 'ab5923ed2a9f5c759d93c15abdd4c6f7',
  // Facultatif : dépôt GitHub du site, « compte/dépôt ». Inutile avec une adresse en github.io : il est trouvé tout seul.
  depot: '',
  // Facultatif : adresse du petit serveur du dossier « serveur-ia ». Sans elle, l’assistant répond seulement avec le contenu du site.
  ia: '',
  // Contributions volontaires : lien de paiement Wero et son QR code. Sans lien, la rubrique « Soutenir » n’apparaît pas.
  soutien: {
    lien: 'https://share.wero-wallet.eu/p/1/c/ckvvDMWfDk',
    qr: 'img/wero-qr.jpg',
  },
  // Notifications : adresse du petit serveur d’envoi (dossier outils/notifications), par exemple https://campusdroit-notifs.xxx.workers.dev
  // Sans adresse, la rubrique « Mes notifications » n’apparaît pas.
  notifications: {
    serveur: 'https://campusdroit-notifs.valyeve95.workers.dev',
  },
};
