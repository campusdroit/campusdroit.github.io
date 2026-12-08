/* Droit des sûretés approfondi : versions Schéma et Tableau des fiches classiques (même identifiant que la fiche).
   Tout vient de la fiche classique (suretes-app-procedure, suretes-td1 à suretes-td8) : rien n’est ajouté.
   Format : voir js/formats.js. « p » = numéro de la partie de la fiche classique reprise par le bloc. */

CD.format('suretes-app-procedure', {
  schema: [
    { type: 'etapes', p: 0, titre: 'Le raisonnement en quatre questions',
      etapes: [
        { t: 'La sûreté est-elle valable ?', d: 'Forme, publicité, date. Une sûreté donnée pendant la période suspecte pour une dette ancienne est <strong>nulle</strong>.', ref: 'art. L. 632-1, I, 6° C. com.' },
        { t: 'Quelle technique utilise-t-elle ?', d: 'Une personne, une préférence, un blocage ou la propriété.' },
        { t: 'Que lui fait le jugement d’ouverture ?', d: 'Arrêt des poursuites, interdiction de payer, gel de l’assiette.' },
        { t: 'Quel résultat concret ?', d: 'Être payé maintenant, reprendre un bien ou attendre son rang.' },
      ] },
    { type: 'carte', p: 1, titre: 'Ce que change le jugement d’ouverture',
      centre: 'Jugement d’ouverture (sauvegarde ou redressement)',
      branches: [
        { t: 'Interdiction de payer', d: 'Les dettes nées avant le jugement ne peuvent plus être payées.', ref: 'art. L. 622-7' },
        { t: 'Arrêt des poursuites', d: 'Poursuites individuelles et saisies sont arrêtées.', ref: 'art. L. 622-21' },
        { t: 'Assiette gelée', d: 'Une sûreté réelle conventionnelle ne s’étend plus à de nouveaux biens, sauf exceptions prévues par le texte.', ref: 'art. L. 622-21, IV' },
        { t: 'Pacte commissoire bloqué', d: 'Il ne peut être ni conclu ni réalisé.', ref: 'art. L. 622-7, I' },
      ] },
    { type: 'arbre', p: 3, titre: 'Gage sur stock contre réserve de propriété',
      question: 'Le bois impayé, gagé par l’acheteur, appartient encore au vendeur : qui l’emporte ?',
      branches: [
        { si: 'Côté gagiste', alors: 'Le gage porte en principe sur les biens du constituant ; le gage de la chose d’autrui est fragile : le créancier de bonne foi peut en demander l’annulation.', ref: 'art. 2335 C. civ.' },
        { si: 'Côté vendeur', alors: 'Il prouve que le bien existe en nature ou invoque la règle des biens fongibles.', ref: 'art. L. 624-16 C. com.', suite: 'Après revente, il peut revendiquer le prix que le sous-acquéreur n’a pas encore payé (art. L. 624-18).' },
      ],
      note: 'Cession et nantissement de la même créance : on compare d’abord les dates d’opposabilité.' },
    { type: 'regle', p: 4, titre: 'L’analyse attendue en approfondissement', etiquette: 'Constat',
      principe: 'La <strong>propriété</strong> donne la meilleure position, car le créancier échappe à la répartition.',
      exceptions: ['Formalités.', 'Risque de perte du bien.', 'Délai de revendication.', 'Contrôle du juge.'],
      etiquetteExc: 'Le prix à payer',
      note: 'La procédure collective cherche aussi à sauver l’entreprise : une sûreté trop forte peut la vider de ses moyens. Une bonne copie précise <strong>contre qui, à quel moment et à quelle condition</strong> la sûreté est efficace.' },
  ],
  tableau: [
    { p: 2, titre: 'Comparer les techniques pendant la période d’observation',
      cols: ['Technique', 'Exemple', 'Pendant la période d’observation'],
      lignes: [
        ['Personne', 'Caution personne physique', 'Action suspendue jusqu’au plan ou à la liquidation (art. L. 622-28).'],
        ['Personne', 'Caution personne morale', 'Elle ne profite pas de cette suspension.'],
        ['Préférence', 'Gage, hypothèque', 'Le créancier déclare et attend son rang.'],
        ['Blocage réel', 'Garagiste qui détient le véhicule', 'La rétention reste efficace.'],
        ['Blocage fictif', 'Gage sans dépossession (art. 2286, 4° C. civ.)', 'Inopposable pendant l’observation et le plan, sauf exception (art. L. 622-7).'],
        ['Propriété', 'Réserve de propriété', 'Revendication dans les trois mois de la publication du jugement (art. L. 624-9).'],
        ['Propriété', 'Cession de créance en garantie', 'La créance est sortie du patrimoine du débiteur.'],
      ] },
    { p: 3, titre: 'Les conflits entre créanciers',
      cols: ['Conflit', 'Solution'],
      lignes: [
        ['Gage sur stock contre réserve de propriété', 'Le gage de la chose d’autrui est fragile (art. 2335) ; le vendeur prouve que le bien existe en nature ou invoque la règle des biens fongibles (art. L. 624-16).'],
        ['Réserve de propriété et revente', 'Le vendeur peut revendiquer le prix que le sous-acquéreur n’a pas encore payé (art. L. 624-18).'],
        ['Cession et nantissement de la même créance', 'On compare d’abord les dates d’opposabilité.'],
      ] },
  ],
});

CD.format('suretes-td1', {
  schema: [
    { type: 'regle', p: 2, titre: 'Doc 1 : le caractère accessoire (Ch. mixte, 8 juin 2007)', etiquette: 'Solution de 2007',
      conditions: ['Une caution solidaire garantit le solde du prix d’un fonds acheté par la société qu’elle dirige.', 'La société est en liquidation ; la caution invoque la nullité de la vente pour <strong>dol</strong>.'],
      principe: 'La caution ne peut opposer les exceptions <strong>purement personnelles</strong> au débiteur : la nullité relative pour dol, qui protège le débiteur, en est une.',
      effets: ['La caution, qui n’était pas partie à la vente, ne peut pas l’invoquer.'],
      exceptions: ['Depuis 2021, la caution peut opposer les exceptions <strong>personnelles ou inhérentes</strong> à la dette (art. 2298) : la solution de 2007 est brisée pour les cautionnements nouveaux.'],
      etiquetteExc: 'Depuis la réforme' },
    { type: 'carte', p: 3, titre: 'Cautionnement et garanties voisines',
      centre: 'Que promet le garant ?',
      branches: [
        { t: 'Sous-caution (Doc 2)', d: 'Elle garantit la <strong>dette de remboursement</strong> du débiteur envers la caution qui a payé : la caution ne lui doit aucune mise en garde.', ref: 'Com., 2 avril 2025, n° 23-22.311' },
        { t: 'Garantie « à première demande » (Doc 3)', d: 'Requalifiée en cautionnement : le garant n’avait pas renoncé aux exceptions et s’engageait à honorer l’obligation même du débiteur. L’intitulé ne suffit pas.', ref: 'Com., 22 janv. 2025, n° 23-18.328' },
        { t: 'Porte-fort d’exécution (Doc 4)', d: 'Obligation <strong>autonome</strong>, de <strong>résultat</strong> : il répond de l’exécution par le tiers.', ref: 'Com., 1er avril 2014, n° 13-10.629 ; art. 1204 C. civ.' },
      ] },
    { type: 'regle', p: 7, titre: 'Doc 10 : la disproportion (art. 2300)', etiquette: 'Règle',
      conditions: ['Caution <strong>personne physique</strong>.', 'Créancier <strong>professionnel</strong>.', 'Engagement <strong>manifestement disproportionné</strong> aux revenus et au patrimoine lors de la conclusion.'],
      principe: 'Le cautionnement est <strong>réduit</strong> au montant à hauteur duquel la caution pouvait s’engager.', ref: 'art. 2300 C. civ.',
      exceptions: ['Avant 2021 : « tout ou rien », le créancier ne pouvait se prévaloir du cautionnement.'],
      etiquetteExc: 'Avant la réforme' },
    { type: 'arbre', p: 8, titre: 'Docs 11 et 12 : le cautionnement donné par une société',
      question: 'Quelle forme a la société qui se porte caution ?',
      branches: [
        { si: 'SARL', alors: 'La contrariété à l’intérêt social n’est pas, à elle seule, une cause de nullité ; le cautionnement entrait ici dans l’objet social.', ref: 'Com., 9 juil. 2025, n° 24-16.778' },
        { si: 'SA', alors: '<strong>Autorisation préalable</strong> du conseil d’administration. Sans elle, la garantie est <strong>inopposable</strong> à la société ; pas de ratification a posteriori.', ref: 'art. L. 225-35, al. 4, C. com. ; Com., 3 déc. 2025, n° 23-19.623' },
      ] },
  ],
  tableau: [
    { p: 6, titre: 'La mention de la caution personne physique (Doc 5)',
      cols: ['', 'Avant la réforme', 'Art. 2297 (depuis 2021)'],
      lignes: [
        ['Source', 'Code de la consommation.', 'Code civil, art. 2297.'],
        ['Forme', 'Formule légale, que la jurisprudence contrôlait de près.', 'La caution appose elle-même la mention qu’elle s’engage à payer, en cas de défaillance du débiteur, dans la limite d’un montant en principal et accessoires ; la forme n’est plus imposée mot pour mot.'],
        ['Montant', '—', 'En chiffres et en lettres ; en cas de différence, le cautionnement vaut pour la somme écrite en toutes lettres.'],
      ] },
    { p: 7, titre: 'Les arrêts de la séance',
      cols: ['Document', 'Décision', 'Apport'],
      lignes: [
        ['Doc 1', 'Ch. mixte, 8 juin 2007', 'Pas d’exception purement personnelle au débiteur (ancien droit).'],
        ['Doc 2', 'Com., 2 avril 2025, n° 23-22.311', 'La sous-caution garantit la dette de remboursement envers la caution.'],
        ['Doc 3', 'Com., 22 janv. 2025, n° 23-18.328', 'Garantie « à première demande » requalifiée en cautionnement.'],
        ['Doc 4', 'Com., 1er avril 2014, n° 13-10.629', 'Porte-fort : obligation autonome de résultat.'],
        ['Doc 6', 'Com., 5 nov. 2025, n° 24-18.984', 'Époux cautions dans le même acte : leur signature vaut consentement exprès (art. 1415), sauf annulation du cautionnement ; la disproportion n’entraîne pas l’annulation.'],
        ['Doc 7', 'Com., 17 juin 1997, n° 95-14.105', 'Faute de la banque qui obtient un aval disproportionné (à comparer avec Com., 9 oct. 2024, n° 22-14.743).'],
        ['Doc 8', 'Com., 5 nov. 2025, n° 24-16.389', 'L’épargne retraite compte dans le patrimoine, même non immédiatement disponible.'],
        ['Doc 9', 'Com., 15 nov. 2017, n° 16-10.504', 'Cautionnement à durée indéterminée licite ; biens communs pris en compte pour la disproportion, même sans le consentement de l’art. 1415.'],
        ['Doc 11', 'Com., 9 juil. 2025, n° 24-16.778', 'SARL : contrariété à l’intérêt social insuffisante à elle seule.'],
        ['Doc 12', 'Com., 3 déc. 2025, n° 23-19.623', 'SA : autorisation préalable du conseil, sans ratification possible.'],
      ] },
  ],
});

CD.format('suretes-td2', {
  schema: [
    { type: 'carte', p: 2, titre: 'L’extinction et la transmission du cautionnement',
      centre: 'Jusqu’où la caution reste-t-elle tenue ?',
      branches: [
        { t: 'Caution condamnée (Doc 1)', d: 'Elle peut encore opposer l’<strong>extinction de la dette</strong> pour une cause postérieure au jugement (ici, l’absence de déclaration de la créance).', ref: 'Com., 5 déc. 1995, n° 94-14.793' },
        { t: 'Décès (Doc 2)', d: 'Les héritiers ne sont tenus que des dettes nées <strong>avant le décès</strong> ; clause contraire réputée non écrite.', ref: 'art. 2317 ; Com., 29 juin 1982, n° 80-14.160' },
        { t: 'Fusion du créancier (Doc 3)', d: 'La caution ne garantit les dettes nées après la fusion que si elle s’engage <strong>expressément</strong> envers l’absorbante.', ref: 'Com., 30 juin 2009, n° 08-10.719' },
        { t: 'Fusion du débiteur (Doc 4)', d: 'La caution reste tenue des dettes <strong>nées</strong> avant la fusion, même exigibles après.', ref: 'art. 2318 ; Com., 21 janv. 2003, n° 97-13.027' },
        { t: 'Bénéfice de subrogation (Doc 5)', d: 'Le créancier qui ne demande pas l’attribution judiciaire de son gage prive fautivement la caution d’un droit : elle est déchargée.', ref: 'art. 2314 ; Com., 13 mai 2003, n° 00-15.404' },
        { t: 'Compte courant et liquidation (Doc 6)', d: 'La liquidation n’entraîne plus la clôture du compte : la caution n’est pas tenue tant qu’il n’est pas clôturé.', ref: 'Com., 11 sept. 2024, n° 23-12.695' },
      ] },
    { type: 'regle', p: 5, titre: 'Dette née ou dette exigible ? (Doc 4)', etiquette: 'Principe',
      conditions: ['Fusion-absorption de la société débitrice.'],
      principe: 'La caution d’un prêt reste tenue des obligations <strong>nées avant la dissolution</strong> de la société absorbée.', ref: 'Com., 21 janv. 2003, n° 97-13.027',
      effets: ['Le remboursement d’un prêt est une obligation à terme née à la conclusion : peu importe que les échéances soient exigibles après la fusion.'],
      exceptions: ['Art. 2318 : la caution reste tenue des dettes nées avant que la fusion ou la scission soit opposable aux tiers ; elle ne garantit les dettes postérieures que si elle y a consenti.'],
      etiquetteExc: 'Consécration' },
    { type: 'regle', p: 7, titre: 'Doc 6 : le revirement de 2024', etiquette: 'Revirement',
      principe: 'La liquidation judiciaire n’entraîne plus la clôture du compte courant : c’est un <strong>contrat en cours</strong>.', ref: 'art. L. 641-11-1 C. com. ; Com., 11 sept. 2024, n° 23-12.695',
      effets: ['Le solde n’est pas exigible.', 'La caution n’est pas tenue tant que le compte n’est pas clôturé.'],
      exceptions: ['Abandon de Com., 13 déc. 2016, n° 14-16.037 : ne plus le citer.'],
      etiquetteExc: 'Jurisprudence abandonnée' },
  ],
  tableau: [
    { p: 1, titre: 'L’information de la caution depuis 2021',
      cols: ['', 'Information annuelle (art. 2302)', 'Premier incident (art. 2303)'],
      lignes: [
        ['Débiteur de l’information', 'Le créancier professionnel, à ses frais.', 'Le créancier professionnel.'],
        ['Destinataire', 'Toute caution personne physique ; aussi la caution personne morale qui garantit, envers un établissement de crédit ou une société de financement, un financement accordé à une entreprise.', 'La caution personne physique.'],
        ['Date', 'Chaque année avant le 31 mars.', 'Dès le premier incident de paiement non régularisé dans le mois de l’exigibilité.'],
        ['Contenu', 'Principal, intérêts et accessoires restant dus au 31 décembre précédent ; terme de l’engagement ou, à durée indéterminée, faculté de résiliation.', 'L’incident de paiement.'],
        ['Sanction', 'Déchéance des intérêts et pénalités échus depuis la précédente information.', 'Déchéance des intérêts et pénalités entre l’incident et l’information ; les paiements du débiteur s’imputent d’abord sur le principal.'],
      ] },
    { p: 3, titre: 'Les solutions anciennes face au nouveau droit',
      cols: ['Arrêt', 'Solution', 'Depuis 2021'],
      lignes: [
        ['Com., 29 juin 1982 (Doc 2)', 'Héritiers non tenus des dettes nées après le décès (ancien art. 2017).', 'Consacrée par l’art. 2317.'],
        ['Com., 21 janv. 2003 (Doc 4)', 'Caution tenue des dettes nées avant la dissolution de la société absorbée.', 'Consacrée par l’art. 2318.'],
        ['Com., 13 mai 2003 (Doc 5)', 'Décharge de la caution privée de l’attribution judiciaire du gage (ancien art. 2037).', 'Aujourd’hui art. 2314.'],
      ] },
  ],
});

CD.format('suretes-td3', {
  schema: [
    { type: 'carte', p: 1, titre: 'Les quatre cas de l’article 2286',
      centre: 'Droit de rétention (art. 2286 C. civ.)',
      branches: [
        { t: '1° Connexité conventionnelle', d: 'Chose <strong>remise jusqu’au paiement</strong> de la créance.' },
        { t: '2° Connexité juridique', d: 'Créance impayée qui <strong>résulte du contrat qui oblige à livrer</strong>.' },
        { t: '3° Connexité matérielle', d: 'Créance impayée <strong>née à l’occasion de la détention</strong> de la chose.' },
        { t: '4° Rétention « fictive »', d: 'Bénéficiaire d’un <strong>gage sans dépossession</strong>, sans détention réelle.' },
      ],
      note: 'Le droit de rétention <strong>se perd par le dessaisissement volontaire</strong>.' },
    { type: 'regle', p: 3, titre: 'Régime et opposabilité', etiquette: 'Principe',
      principe: 'Le droit de rétention est un <strong>droit réel, opposable à tous</strong>, y compris aux tiers non tenus à la dette.', ref: 'Com., 3 mai 2006, n° 04-15.262',
      effets: ['Il peut être exercé pour toute créance née à l’occasion de la chose : le garagiste peut exiger du propriétaire loueur les frais de gardiennage.', 'Le maître d’ouvrage qui a versé un acompte peut retenir une foreuse appartenant à un crédit-bailleur (Com., 17 févr. 2021, n° 19-11.132).'],
      exceptions: ['Réparations successives sur un même véhicule : <strong>conventions distinctes</strong> ; une fois le véhicule restitué, pas de rétention pour les factures antérieures (Com., 23 juin 1964).'] },
    { type: 'carte', p: 4, titre: 'Obligations et effets du rétenteur',
      centre: 'Le rétenteur',
      branches: [
        { t: 'Conserver la chose', d: 'Il peut réclamer les frais de conservation ; sinon, il engage sa responsabilité (pruneaux laissés dehors).', ref: 'Civ. 1re, 7 nov. 2006, n° 05-12.429' },
        { t: 'Restituer les fruits', d: 'Le dépositaire qui restitue la jument doit restituer le poulain et ne peut plus le retenir pour les frais.', ref: 'Civ. 1re, 24 mars 2021, n° 19-20.962 ; art. 1936, 1944, 1948' },
        { t: 'Effets d’un privilège', d: 'Opposable à la procédure collective : refuser la restitution jusqu’au paiement, ou être payé sur le prix en cas de vente par le liquidateur.', ref: 'Com., 21 mars 2006, n° 04-19.794' },
        { t: 'Denrées périssables', d: 'La vente pourrait être un acte de conservation ; la rétention se reporterait sur le prix consigné.', ref: 'P. Crocq, RTD civ. 2007, 159' },
      ] },
  ],
  tableau: [
    { p: 3, titre: 'Les arrêts de la séance',
      cols: ['Document', 'Décision', 'Apport'],
      lignes: [
        ['Doc 3', 'Com., 23 juin 1964', 'Réparations successives = conventions distinctes ; restitution = extinction de la rétention.'],
        ['Doc 4', 'Com., 3 mai 2006, n° 04-15.262', 'Droit réel opposable à tous ; frais de gardiennage exigibles du propriétaire.'],
        ['Doc 4 bis', 'Com., 17 févr. 2021, n° 19-11.132', 'Rétention d’une foreuse appartenant à un crédit-bailleur (connexité juridique).'],
        ['Doc 5', 'Civ. 1re, 7 nov. 2006, n° 05-12.429', 'Obligation de conserver la chose.'],
        ['Doc 6', 'Civ. 1re, 24 mars 2021, n° 19-20.962', 'Restitution de la chose et de ses fruits.'],
        ['Doc 7', 'Com., 21 mars 2006, n° 04-19.794', 'Pas un privilège, mais en a les effets.'],
      ] },
  ],
});

CD.format('suretes-td4', {
  schema: [
    { type: 'etapes', p: 1, titre: 'Comprendre la réforme de 2021',
      etapes: [
        { t: 'Avant-projet Capitant', d: 'Gage de meubles immobilisés par destination, nullité relative du gage de la chose d’autrui, entiercement sans déplacement ; suppression du gage commercial, du privilège de l’hôtelier, de certains warrants et du gage automobile spécial.', ref: 'Grimaldi, Mazeaud, Dupichot, D. 2017, p. 1717' },
        { t: 'Loi PACTE du 22 mai 2019', d: 'Habilitation à réformer par ordonnance : gage de meubles corporels, abrogation des sûretés spéciales désuètes, publicité des sûretés mobilières.', ref: 'art. 60' },
        { t: 'Ordonnance n° 2021-1192', d: 'Art. 2334, 2335, 2337, 2338, 2342, 2342-1 et 2346, présentés par le rapport au Président.' },
      ] },
    { type: 'regle', p: 0, titre: 'Le gage de la chose d’autrui (art. 2335)', etiquette: 'Texte',
      principe: '« Le gage de la chose d’autrui peut être annulé à la demande du créancier qui ignorait que la chose n’appartenait pas au constituant. »', ref: 'art. 2335 C. civ.',
      effets: ['Nullité <strong>relative</strong> : seul le <strong>créancier de bonne foi</strong> peut l’invoquer.', 'Le gagiste mis en possession de bonne foi peut invoquer l’art. 2276 contre le propriétaire, même réservataire (jurisprudence maintenue).'],
      exceptions: ['Nantissement du fonds d’autrui : la nullité est <strong>couverte</strong> si le constituant devient propriétaire avant toute action (Com., 5 nov. 2002, n° 00-14.885).'] },
    { type: 'regle', p: 2, titre: 'Le gage tournant (Doc 6)', etiquette: 'Principe',
      conditions: ['Une <strong>clause de substitution</strong> voulue par les parties.', 'Remplacement par la même quantité de choses équivalentes.', 'Marchandises <strong>fongibles</strong>.'],
      principe: 'La substitution de marchandises ne peut résulter que de cette clause.', ref: 'Com., 26 mai 2010, n° 09-65.812',
      effets: ['Le gagiste l’emporte sur le vendeur réservataire.'] },
    { type: 'arbre', p: 3, titre: 'L’opposabilité du gage',
      question: 'Comment rendre le gage opposable aux tiers ?',
      branches: [
        { si: 'Publicité', alors: 'Inscription sur le registre (bordereau d’inscription) ; après publicité, les ayants cause à titre particulier ne peuvent invoquer l’art. 2276.', ref: 'art. 2337' },
        { si: 'Dépossession', alors: 'Du bien ou du titre qui, tel un connaissement, le représente. L’entiercement « à domicile » reste une dépossession effective si le tiers assure la garde.', ref: 'art. 2337, al. 2 ; Com., 12 janv. 2010, n° 08-17.420' },
      ] },
    { type: 'etapes', p: 4, titre: 'Méthode du commentaire de texte',
      etapes: [
        { t: 'Situer', d: 'Thème, nature du texte, auteur, contexte historique, place dans le code ; a-t-il été modifié ?' },
        { t: 'Analyser', d: 'Mot à mot, puis la structure : le plan la suit, si possible en deux parties et deux sous-parties.' },
        { t: 'Expliquer', d: 'Exemples, actualité, avenir, raisons de l’auteur, textes dans le même sens ou en sens contraire.' },
        { t: 'Éviter', d: 'Paraphrase et récitation du cours ; pas de conclusion obligatoire.' },
      ] },
  ],
  tableau: [
    { p: 1, titre: 'Les articles présentés par le rapport au Président',
      cols: ['Article', 'Apport'],
      lignes: [
        ['Art. 2334', 'Gage sur immeuble par destination (classement avec le créancier hypothécaire : art. 2419).'],
        ['Art. 2335', 'Seul le créancier de bonne foi peut invoquer la nullité du gage de la chose d’autrui.'],
        ['Art. 2337', 'Gage par remise d’un titre représentatif, tel le connaissement.'],
        ['Art. 2338', 'Publicité ; gage automobile.'],
        ['Art. 2342', 'La faculté d’aliéner les choses fongibles devient le principe.'],
        ['Art. 2342-1', 'Gage tournant.'],
        ['Art. 2346', 'Réalisation : vente simplifiée pour les dettes professionnelles.'],
      ] },
  ],
});

CD.format('suretes-td5', {
  schema: [
    { type: 'regle', p: 1, titre: 'Avant l’échéance : les droits de chacun', etiquette: 'Principe',
      principe: 'La dépossession fait perdre au constituant une partie de ses prérogatives, mais ne les transfère pas au créancier : celui-ci, <strong>dépositaire</strong>, peut seulement <strong>garder et conserver</strong> la chose.', ref: 'Com., 12 juil. 2005, n° 04-10.214',
      effets: ['Le créancier ne peut ni user ni administrer : il ne peut s’opposer aux arbitrages sur des contrats d’assurance vie nantis.', 'Sauf loi ou clause contraire, la sûreté réelle ne rend pas le bien indisponible (avant-projet, art. 2325).', 'Gage publié : les ayants cause ne peuvent se prévaloir de l’art. 2276 (art. 2337, al. 3).'],
      exceptions: ['Le constituant ne peut lever le gage qu’après avoir tout payé (art. 2339).'] },
    { type: 'carte', p: 2, titre: 'Après l’échéance : trois modes de réalisation',
      centre: 'Le créancier choisit librement le mode et l’ordre de réalisation',
      branches: [
        { t: 'Vente forcée', d: 'Pour une <strong>dette professionnelle</strong> : vente publique huit jours après une simple signification au débiteur.', ref: 'art. 2346' },
        { t: 'Attribution judiciaire', ref: 'art. 2347' },
        { t: 'Pacte commissoire', d: 'Nul avant 2006 (ancien art. 2078), largement admis depuis.', ref: 'art. 2348' },
      ],
      note: 'Le droit de rétention du gagiste sans dépossession est inopposable en sauvegarde et en redressement (art. L. 622-7 C. com.).' },
    { type: 'arbre', p: 2, titre: 'Pacte commissoire ou voie parée ?',
      question: 'Que prévoit la clause ?',
      branches: [
        { si: 'Le créancier devient propriétaire du bien', alors: '<strong>Pacte commissoire</strong> : admis depuis 2006.', ref: 'art. 2348' },
        { si: 'Le créancier vend sans les formes des voies d’exécution', alors: '<strong>Voie parée</strong> : prohibée ; possible après la conclusion du contrat.', ref: 'Com., 5 oct. 2004, n° 01-00.863', suite: 'La vente simplifiée de 2021 en étend le domaine (J.-D. Pellier, D. 2021, 1037).' },
      ] },
  ],
  tableau: [
    { p: 2, titre: 'La réalisation du gage avant et après les réformes',
      cols: ['', 'Ancien art. 2078', 'Depuis 2006 et 2021'],
      lignes: [
        ['Modes', 'Disposition seulement en justice : attribution après expertise ou vente aux enchères.', 'Vente forcée (art. 2346), attribution judiciaire (art. 2347), pacte commissoire (art. 2348).'],
        ['Clause d’appropriation', 'Nulle.', 'Pacte commissoire largement admis.'],
        ['Dette professionnelle', '—', 'Vente publique par un officier public ou un courtier assermenté huit jours après une simple signification (ord. 2021, art. 8 VIII).'],
      ] },
  ],
});

CD.format('suretes-td6', {
  schema: [
    { type: 'etapes', p: 1, titre: 'Com., 26 mai 2010, n° 09-13.388 : l’arrêt en bref',
      etapes: [
        { t: 'Faits', d: 'Le prêteur obtient privilège de prêteur de deniers, hypothèque et <strong>cession des loyers</strong>, signifiée au locataire (art. 1690), qui le paie jusqu’au redressement puis à la liquidation.' },
        { t: 'Cour d’appel', d: 'La cession n’est qu’une modalité de remboursement, ni sûreté, ni saisie-attribution : les loyers postérieurs relèvent de la procédure.' },
        { t: 'Cassation', d: 'La cession des loyers consentie <strong>en garantie</strong> du prêt et signifiée au locataire donne au prêteur la qualité de <strong>créancier nanti</strong>.', ref: 'art. 1690, 2071, 2073 et 2075 anciens' },
      ] },
    { type: 'regle', p: 2, titre: 'Ce qu’il faut en retenir', etiquette: 'Solution',
      principe: 'La cession de créance « à titre de garantie » était analysée en <strong>nantissement</strong> de créance (ancien droit).',
      effets: ['Le créancier nanti dont le nantissement a été signifié est payé sur la créance, y compris sur les loyers à échoir.'],
      exceptions: ['Depuis 2006 : nantissement de créance aux art. 2355 et suivants.', 'Depuis 2021 : cession de créance à titre de garantie consacrée (art. 2373 : « La propriété d’une créance peut être cédée à titre de garantie d’une obligation »).'],
      etiquetteExc: 'Évolution' },
  ],
});

CD.format('suretes-td7', {
  schema: [
    { type: 'etapes', p: 1, titre: 'L’authenticité de l’hypothèque',
      etapes: [
        { t: 'Code de 1804', d: 'Acte devant deux notaires ou un notaire et deux témoins.', ref: 'ancien art. 2127' },
        { t: '2006', d: 'Acte notarié.', ref: 'art. 2416' },
        { t: 'Projet de 2020', d: 'Mandat et promesse d’hypothèque notariés.' },
        { t: 'Droit actuel', d: '« L’hypothèque conventionnelle est consentie par acte notarié. Le mandat d’hypothéquer est donné dans les mêmes formes. » La promesse n’a finalement pas été soumise à la forme notariée.', ref: 'art. 2409' },
      ] },
    { type: 'carte', p: 2, titre: 'Les effets de l’hypothèque',
      centre: 'L’hypothèque',
      branches: [
        { t: 'Inscriptions du même jour', d: 'Concours et répartition <strong>par contribution</strong>.', ref: 'Com., 5 mai 2015, n° 14-17.941' },
        { t: 'Procédure collective', d: 'L’attribution judiciaire de l’immeuble tend au paiement d’une somme d’argent : elle est interdite (art. L. 622-21 C. com.).', ref: 'Com., 28 juin 2017, n° 16-10.591' },
        { t: 'Bien toujours disponible', d: 'Ni la vente de l’immeuble ni une nouvelle sûreté ne sont empêchées.', ref: 'Civ. 3e, 18 juin 2008, n° 07-15.129' },
        { t: 'Tiers détenteur', d: 'Payer, délaisser ou purger ; il ne peut se prévaloir de la prescription de la créance garantie.', ref: 'Civ. 2e, 19 févr. 2015, n° 13-27.691' },
      ] },
    { type: 'carte', p: 3, titre: 'L’hypothèque rechargeable (M. Grimaldi, D. 2006, p. 1294)',
      centre: 'Une même hypothèque pour des crédits successifs',
      branches: [
        { t: 'But', d: 'Réduire le coût du crédit hypothécaire ; elle tempère la spécialité et l’accessoire.' },
        { t: 'Conditions', d: 'Clause expresse de l’acte constitutif ; somme déterminée en capital.' },
        { t: 'Fonctionnement', d: 'Recharge au profit du même créancier ou d’un nouveau ; convention notariée et publiée en marge.' },
        { t: 'Rang', d: 'Envers les autres créanciers, rang de l’inscription initiale ; entre créanciers de la recharge, date de publication. L’hypothèque conservatoire inscrite avant la publication d’une recharge passe avant celle-ci.' },
        { t: 'Extinction', d: 'Elle survit à la première créance ; le constituant peut y renoncer.' },
      ] },
    { type: 'regle', p: 3, titre: 'La sûreté réelle pour autrui (Doc 13)', etiquette: 'Principe',
      principe: 'La sûreté réelle consentie pour la dette d’un tiers n’emporte aucun engagement personnel : ce n’est <strong>pas un cautionnement</strong>.', ref: 'Com., 2 juin 2021, n° 20-12.908',
      effets: ['Limitée au bien.', 'Prescription <strong>trentenaire</strong> des actions réelles immobilières, non prescription quinquennale.'] },
  ],
  tableau: [
    { p: 1, titre: 'Les arrêts de la séance',
      cols: ['Document', 'Décision', 'Apport'],
      lignes: [
        ['Doc 5', 'Civ. 3e, 7 janv. 1987, n° 85-10.608', 'L’acte nul comme constitution d’hypothèque peut valoir promesse d’hypothèque.'],
        ['Doc 7', 'Com., 13 mars 2012, n° 11-10.289', 'L’hypothèque de la nue-propriété porte, à l’extinction de l’usufruit, sur la pleine propriété.'],
        ['Doc 8', 'Com., 5 mai 2015, n° 14-17.941', 'Inscriptions du même jour : répartition par contribution (art. 2285 et ancien 2425, al. 4).'],
        ['Doc 9', 'Com., 28 juin 2017, n° 16-10.591', 'Attribution judiciaire de l’immeuble interdite pendant la procédure collective.'],
        ['Doc 10', 'Civ. 3e, 18 juin 2008, n° 07-15.129', 'L’hypothèque n’empêche ni la vente ni une nouvelle sûreté.'],
        ['Doc 11', 'Civ. 2e, 19 févr. 2015, n° 13-27.691', 'Tiers détenteur : payer ou délaisser ; pas de prescription de la créance garantie ; pas d’ordre imposé entre les commandements.'],
        ['Doc 13', 'Com., 2 juin 2021, n° 20-12.908', 'Sûreté réelle pour autrui : pas un cautionnement ; prescription trentenaire.'],
      ] },
    { p: 3, titre: 'Hypothèque rechargeable et hypothèque pour créances futures',
      cols: ['', 'Hypothèque rechargeable', 'Hypothèque pour créances futures'],
      lignes: [
        ['Créances garanties', 'Affectable plus tard à d’autres créances que celles de l’acte constitutif.', 'Créances prévues dans l’acte.'],
      ] },
  ],
});

CD.format('suretes-td8', {
  schema: [
    { type: 'arbre', p: 1, titre: 'La revendication du prix de revente',
      question: 'Les marchandises vendues sous réserve de propriété ont été revendues en l’état : le vendeur peut-il revendiquer le prix ?',
      branches: [
        { si: 'Prix non encore cédé', alors: 'Le <strong>prix est subrogé</strong> aux marchandises : le vendeur le revendique.', ref: 'Com., 20 juin 1989, n° 88-11.720' },
        { si: 'Créance de prix déjà cédée', alors: 'Pas de subrogation sur une créance cédée avant la mise en possession réelle du sous-acquéreur.', ref: 'Com., 14 déc. 2010, n° 09-71.767' },
      ],
      note: 'L’action en paiement contre le <strong>sous-acquéreur</strong> est <strong>personnelle</strong> : en procédure collective de celui-ci, la créance antérieure doit être déclarée (Com., 6 oct. 2009).' },
    { type: 'regle', p: 2, titre: 'Les conditions de la revendication', etiquette: 'Conditions',
      conditions: ['Le bien existe <strong>en nature</strong> dans le patrimoine du débiteur, dans ses locaux ou détenu ailleurs par son représentant légal (Com., 10 mai 2012, n° 11-17.626 ; art. L. 624-16, al. 2, C. com.).', 'Sans écrit régissant un ensemble d’opérations, la clause est acceptée <strong>pour chaque vente</strong>, au plus tard à la livraison (Com., 31 janv. 2012).'],
      principe: 'Le vendeur revendique le bien vendu avec réserve de propriété.', ref: 'art. L. 624-16 C. com.',
      exceptions: ['Des <strong>sommes d’argent</strong> ne se revendiquent pas : le créancier doit déclarer sa créance (Com., 22 mai 2013).'] },
  ],
  tableau: [
    { p: 1, titre: 'Les six arrêts de la séance',
      cols: ['Document', 'Décision', 'Apport'],
      lignes: [
        ['Doc 1', 'Com., 20 juin 1989, n° 88-11.720', 'Prix de revente subrogé à la marchandise, même si la créance a été cédée à une banque.'],
        ['Doc 2', 'Com., 14 déc. 2010, n° 09-71.767', 'Pas de subrogation sur une créance de prix déjà cédée.'],
        ['Doc 3', 'Com., 10 mai 2012, n° 11-17.626', 'Existence en nature, même détenu par le représentant légal.'],
        ['Doc 4', 'Com., 22 mai 2013', 'Sommes d’argent : déclaration, pas revendication.'],
        ['Doc 5', 'Com., 6 oct. 2009', 'Action contre le sous-acquéreur : personnelle.'],
        ['Doc 6', 'Com., 31 janv. 2012', 'Acceptation de la clause appréciée pour chaque vente.'],
      ] },
  ],
});
