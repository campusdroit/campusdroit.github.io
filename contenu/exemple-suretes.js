/* CONTENU D'EXEMPLE : sert à montrer chaque interface. À remplacer par les contenus tirés des cours.
   Pour le retirer : supprimer ce fichier et sa ligne <script> dans index.html. */
CD.fiche({
  id: 'suretes-cautionnement', matiere: 'suretes', exemple: true, duree: 12,
  titre: 'Le cautionnement : formation et protection de la caution',
  resume: 'Définition, conditions de validité et obligations du créancier depuis la réforme du 15 septembre 2021.',
  source: 'Fiche d’exemple, non tirée de ton cours',
  plan: [
    { titre: 'I. Définition et caractères', html: `
      <p>Le cautionnement est le contrat par lequel la <strong>caution</strong> s’oblige envers le <strong>créancier</strong> à payer la dette du <strong>débiteur</strong> en cas de défaillance de celui-ci (art. 2288 C. civ.).</p>
      <ul><li><strong>Accessoire</strong> : la caution peut opposer au créancier les exceptions appartenant au débiteur, personnelles ou inhérentes à la dette (art. 2298).</li>
      <li><strong>Exprès</strong> : il ne se présume pas et ne s’étend pas au-delà des limites dans lesquelles il a été contracté (art. 2294).</li>
      <li><strong>Simple ou solidaire</strong> : la caution simple dispose du bénéfice de discussion, pas la caution solidaire (art. 2305).</li></ul>` },
    { titre: 'II. La formation du contrat', html: `
      <p>La caution <strong>personne physique</strong> doit apposer elle-même, à peine de nullité, une mention indiquant :</p>
      <ul><li>qu’elle s’engage en qualité de caution ;</li><li>à payer au créancier ce que lui doit le débiteur en cas de défaillance ;</li><li>dans la limite d’un montant en principal et accessoires, exprimé <strong>en toutes lettres et en chiffres</strong>.</li></ul>
      <p>En cas de différence, le montant écrit en toutes lettres l’emporte (art. 2297).</p>` },
    { titre: 'III. La protection pendant la vie du contrat', html: `
      <p><strong>Mise en garde</strong> (art. 2299) : le créancier professionnel alerte la caution personne physique lorsque l’engagement du débiteur est inadapté aux capacités financières de ce débiteur. Sanction : déchéance à hauteur du préjudice subi.</p>
      <p><strong>Proportionnalité</strong> (art. 2300) : l’engagement manifestement disproportionné aux revenus et au patrimoine de la caution, lors de sa conclusion, est <strong>réduit</strong> au montant à hauteur duquel elle pouvait s’engager.</p>
      <p><strong>Information</strong> : annuelle, avant le 31 mars (art. 2302), et dès le premier incident de paiement non régularisé dans le mois de l’exigibilité (art. 2303).</p>` },
  ],
  aRetenir: ['Le cautionnement est accessoire : tout part de la dette garantie.', 'La mention est exigée pour toute caution personne physique, quel que soit le créancier.', 'Depuis 2022, la disproportion entraîne une réduction, et non plus la perte totale de la garantie.'],
  articles: [{ ref: 'Art. 2288 C. civ.', texte: 'Définition' }, { ref: 'Art. 2297 C. civ.', texte: 'Mention de la caution personne physique' }, { ref: 'Art. 2298 C. civ.', texte: 'Opposabilité des exceptions' }, { ref: 'Art. 2300 C. civ.', texte: 'Proportionnalité' }],
  arrets: [{ ref: 'Cass. ch. mixte, 8 juin 2007, n° 03-15.602', portee: 'Avant la réforme, la caution ne pouvait pas invoquer le dol subi par le débiteur. L’art. 2298 rompt avec cette solution.' }],
  pieges: ['Vérifier la date du contrat : les règles nouvelles visent, en principe, les cautionnements conclus à partir du 1er janvier 2022.', 'Ne pas confondre mise en garde (art. 2299) et proportionnalité (art. 2300) : les sanctions diffèrent.'],
  cartes: [
    { q: 'Quelle est la sanction de l’absence de mention par la caution personne physique ?', r: 'La nullité du cautionnement (art. 2297 C. civ.).' },
    { q: 'Quelle est la sanction d’un cautionnement manifestement disproportionné ?', r: 'La réduction au montant à hauteur duquel la caution pouvait s’engager à la date du contrat (art. 2300 C. civ.).' },
    { q: 'La caution peut-elle opposer les exceptions personnelles au débiteur ?', r: 'Oui, en principe, depuis la réforme de 2021 (art. 2298 C. civ.).' },
    { q: 'Avant quelle date l’information annuelle doit-elle être donnée ?', r: 'Avant le 31 mars de chaque année (art. 2302 C. civ.).' },
  ],
});

CD.exercice({
  id: 'qcm-cautionnement', type: 'qcm', matiere: 'suretes', exemple: true, duree: 10, fiche: 'suretes-cautionnement',
  titre: 'Le cautionnement après la réforme de 2021',
  questions: [
    { q: 'Le cautionnement est un contrat conclu entre :', choix: ['La caution et le débiteur', 'La caution et le créancier', 'Le créancier et le débiteur'], bonnes: [1], explication: 'La caution s’oblige envers le créancier (art. 2288 C. civ.). Le débiteur n’est pas partie au contrat.' },
    { q: 'La mention de l’article 2297 est exigée :', choix: ['De toute caution personne physique', 'Uniquement face à un créancier professionnel', 'Uniquement si la caution est solidaire'], bonnes: [0], explication: 'La réforme a généralisé la mention à toutes les cautions personnes physiques.' },
    { q: 'Quelles informations doivent figurer dans la mention ? (plusieurs réponses)', choix: ['Le montant en toutes lettres et en chiffres', 'L’engagement en qualité de caution', 'La profession de la caution'], bonnes: [0, 1], explication: 'L’art. 2297 exige la qualité de caution et la limite du montant en lettres et en chiffres. La profession n’est pas requise.' },
    { q: 'Le cautionnement manifestement disproportionné, conclu en 2023, est :', choix: ['Nul', 'Réduit', 'Inopposable en totalité'], bonnes: [1], explication: 'L’art. 2300 prévoit une réduction. L’ancien droit privait le créancier du droit de s’en prévaloir.' },
    { q: 'La caution solidaire peut opposer le bénéfice de discussion.', choix: ['Vrai', 'Faux'], bonnes: [1], explication: 'L’art. 2305 exclut du bénéfice de discussion la caution solidaire, ainsi que la caution judiciaire.' },
  ],
});

CD.exercice({
  id: 'cas-cautionnement', type: 'cas', matiere: 'suretes', exemple: true, duree: 120, fiche: 'suretes-cautionnement',
  titre: 'La gérante et la banque',
  enonce: `<p>Le 10 mars 2023, la banque Stanislas consent à la SARL Les Ateliers Ducaux un prêt de 150 000 €. Le même jour, sa gérante, Mme Morel, se porte caution solidaire dans la limite de 180 000 €.</p>
  <p>À cette date, Mme Morel perçoit 1 900 € par mois, n’est propriétaire d’aucun bien immobilier et dispose de 12 000 € d’épargne. Elle a apposé sur l’acte une mention complète, indiquant le montant en lettres et en chiffres.</p>
  <p>En 2026, la société cesse de rembourser. La banque réclame 110 000 € à Mme Morel, dont la situation n’a pas évolué.</p>
  <p><strong>Mme Morel peut-elle échapper, en tout ou partie, au paiement ?</strong></p>`,
  corrige: [
    { titre: 'Faits et qualification', html: '<p>Une personne physique garantit la dette d’une société envers un créancier professionnel. Il s’agit d’un cautionnement solidaire conclu après le 1er janvier 2022 : le droit issu de l’ordonnance du 15 septembre 2021 s’applique.</p>' },
    { titre: 'Problème de droit', html: '<p>Une caution personne physique peut-elle obtenir la réduction d’un engagement manifestement excessif au regard de ses revenus et de son patrimoine lors de sa conclusion ?</p>' },
    { titre: 'Majeure', html: '<p><strong>Validité.</strong> Art. 2297 : mention obligatoire à peine de nullité.</p><p><strong>Proportionnalité.</strong> Art. 2300 : le cautionnement souscrit par une personne physique envers un créancier professionnel, manifestement disproportionné lors de sa conclusion, est réduit au montant à hauteur duquel elle pouvait s’engager.</p><p><strong>Mise en garde.</strong> Art. 2299 : déchéance du créancier à hauteur du préjudice lorsque l’engagement du débiteur était inadapté à ses capacités financières.</p>' },
    { titre: 'Mineure', html: '<p>La mention est complète : la nullité est exclue. En revanche, 180 000 € représentent près de huit ans de revenus, pour une épargne de 12 000 € et sans immobilier. La disproportion manifeste peut être soutenue. Pour la mise en garde, l’énoncé ne dit rien des capacités financières de la société : ce point reste à établir.</p>' },
    { titre: 'Conclusion', html: '<p>Mme Morel reste tenue, mais peut demander la réduction de son engagement au montant qu’elle pouvait garantir en mars 2023. Elle ne sera pas totalement libérée sur ce fondement.</p>' },
  ],
  bareme: [{ critere: 'Qualification et application de la loi dans le temps', points: 4 }, { critere: 'Problème de droit formulé de façon générale', points: 3 }, { critere: 'Validité de la mention (art. 2297)', points: 3 }, { critere: 'Disproportion et sanction exacte (art. 2300)', points: 6 }, { critere: 'Mise en garde envisagée (art. 2299)', points: 2 }, { critere: 'Conclusion claire et nuancée', points: 2 }],
});

CD.exercice({
  id: 'commentaire-chmixte-2007', type: 'commentaire', matiere: 'suretes', exemple: true, duree: 180, fiche: 'suretes-cautionnement',
  titre: 'Cass. ch. mixte, 8 juin 2007, n° 03-15.602',
  enonce: `<p class="note">Présentation résumée. Lis le texte intégral sur Légifrance avant de commencer.</p>
  <p>Des cautions, poursuivies en paiement par le créancier, invoquent la nullité du contrat principal en raison du dol dont le débiteur aurait été victime.</p>
  <p>La Cour de cassation juge que la caution n’est pas recevable à invoquer la nullité relative tirée du dol affectant le consentement du débiteur principal. Destinée à protéger ce dernier, cette nullité constitue une <strong>exception purement personnelle</strong>.</p>
  <p><strong>Commente cette décision</strong>, en tenant compte de l’évolution du droit des sûretés.</p>`,
  corrige: [
    { titre: 'Problème de droit', html: '<p>La caution peut-elle opposer au créancier la nullité relative du contrat principal pour dol subi par le débiteur ?</p>' },
    { titre: 'I. Une conception étroite de l’accessoire', html: '<p><strong>A. Le dol, exception purement personnelle.</strong> La nullité relative protège le seul débiteur, qui a seul qualité pour l’invoquer.</p><p><strong>B. Un recul du caractère accessoire.</strong> La caution peut être tenue alors que le débiteur aurait pu échapper à la dette.</p>' },
    { titre: 'II. Une solution abandonnée', html: '<p><strong>A. Une solution critiquée.</strong> Elle se concilie difficilement avec la nature accessoire du cautionnement.</p><p><strong>B. La rupture de la réforme de 2021.</strong> L’article 2298 permet à la caution d’opposer les exceptions personnelles au débiteur comme celles inhérentes à la dette, sous réserve d’exceptions légales.</p>' },
  ],
  bareme: [{ critere: 'Fiche d’arrêt complète et exacte', points: 5 }, { critere: 'Problématique précise', points: 3 }, { critere: 'Plan équilibré et titres qualifiés', points: 4 }, { critere: 'Explication du sens et de la valeur', points: 4 }, { critere: 'Portée : réforme de 2021 et art. 2298', points: 4 }],
});

CD.exercice({
  id: 'question-protection-caution', type: 'question', matiere: 'suretes', exemple: true, duree: 45, fiche: 'suretes-cautionnement',
  titre: 'La protection de la caution personne physique',
  enonce: '<p>Présente les principaux mécanismes de protection de la caution personne physique depuis la réforme de 2021.</p>',
  corrige: [
    { titre: 'Au moment de la formation', html: '<p>Mention apposée par la caution (art. 2297), devoir de mise en garde du créancier professionnel (art. 2299) et exigence de proportionnalité (art. 2300).</p>' },
    { titre: 'Pendant l’exécution', html: '<p>Information annuelle (art. 2302), information sur le premier incident de paiement (art. 2303) et opposabilité des exceptions (art. 2298).</p>' },
  ],
  bareme: [{ critere: 'Introduction et définition', points: 4 }, { critere: 'Protections lors de la formation', points: 7 }, { critere: 'Protections pendant l’exécution', points: 6 }, { critere: 'Fondements textuels exacts', points: 3 }],
});

CD.exercice({
  id: 'oral-suretes', type: 'oral', matiere: 'suretes', exemple: true, preparation: 15, passage: 10, duree: 25, fiche: 'suretes-cautionnement',
  titre: 'Oral de droit des sûretés : tirage au sort',
  sujets: [
    { sujet: 'Le caractère accessoire du cautionnement', attendus: ['Définition de l’accessoire', 'Opposabilité des exceptions (art. 2298)', 'Évolution depuis l’arrêt du 8 juin 2007'], questions: ['Une caution peut-elle être tenue plus sévèrement que le débiteur ?', 'Qu’a changé la réforme de 2021 ?'] },
    { sujet: 'La mention exigée de la caution', attendus: ['Personnes concernées', 'Contenu de la mention (art. 2297)', 'Sanction : la nullité'], questions: ['Que se passe-t-il si le montant en lettres diffère du montant en chiffres ?'] },
    { sujet: 'La disproportion du cautionnement', attendus: ['Conditions (art. 2300)', 'Moment d’appréciation', 'Sanction : la réduction'], questions: ['Quelle différence avec le devoir de mise en garde ?'] },
  ],
  bareme: [{ critere: 'Maîtrise des connaissances', points: 8 }, { critere: 'Plan clair et annoncé', points: 4 }, { critere: 'Aisance et respect du temps', points: 4 }, { critere: 'Réponses aux questions du jury', points: 4 }],
});
