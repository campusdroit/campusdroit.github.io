/* DIP : fiche générale du cours (DIP 1), méthodes et une fiche par séance de TD (DIP approfondi). */
(() => {
const G = CD.atelier('dip-1', 'Cours de DIP et CM 2');
G.fiche('dip-fiche-generale', 'Fiche générale : tout le cours de DIP en une fois', 18, 'La carte du cours. Commence ici, puis ouvre les fiches de chaque chapitre.', [
 ['Les trois grandes questions', `- **Quel juge ?** Conflit de juridictions.
- **Quelle loi ?** Conflit de lois.
- **Que vaut le jugement étranger ?** Reconnaissance et exécution.
! Ne mélange jamais la loi applicable et la compétence. Un juge français peut appliquer une loi étrangère.`],
 ['Étape 1 : y a-t-il un élément étranger ?', `Domicile, siège, lieu du contrat, du dommage ou du bien dans un autre État. Sans élément international, le droit interne suffit.`],
 ['Étape 2 : quel texte ?', `- Matière civile et commerciale, action depuis le 10 janvier 2015 : règlement **Bruxelles I bis** (n° 1215/2012).
- Insolvabilité du débiteur dont le centre des intérêts est dans l’Union : règlement **2015/848**.
- Sinon : convention internationale, puis droit commun français.`],
 ['Étape 3 : l’ordre de Bruxelles I bis', `- Compétence exclusive : art. 24.
- Comparution : art. 26.
- Parties faibles : art. 10 à 23.
- Clause : art. 25.
- Domicile du défendeur : art. 4.
- Options : art. 7 et 8.`],
 ['Contrat ou délit ?', `**Contrat** : obligation librement consentie (Jakob Handte). Juge du lieu de livraison ou du service (art. 7-1).
**Délit** : responsabilité qui ne se rattache pas au contrat (Kalfelis). Juge du fait générateur ou du dommage (art. 7-2, Mines de potasse).
Entre contractants : l’interprétation du contrat est-elle indispensable ? (Brogsitter, Wikingerhof)`],
 ['Le droit commun français', `- Extension des règles internes : Pelassa (1959), Scheffel (1962).
- Privilèges de nationalité : art. 14 et 15 C. civ.
- Déni de justice : art. 4 C. civ., en dernier recours.`],
 ['Le jugement étranger', `- Venant de l’Union : effet de plein droit (art. 36), exécution sans exequatur (art. 39), refus limités (art. 45).
- Venant d’un État tiers sans convention : **Cornelissen** (2007), soit lien avec le juge, ordre public international et absence de fraude. Pas de contrôle de la loi appliquée.`],
 ['Les procédures parallèles', `Litispendance : même litige, priorité au premier juge (art. 29). Connexité : affaires liées, sursis possible (art. 30). Clause exclusive : priorité du juge choisi (art. 31).`],
 ['L’arbitrage', `Clause autonome du contrat (Gosset, 1963) et des lois étatiques (Dalico, 1993). L’arbitre statue d’abord sur sa compétence. Le juge français vérifie ensuite la sentence dans les cas prévus.`],
 ['Le réflexe d’examen', `Article, condition, arrêt, application aux faits, conclusion. Puis seulement l’étape suivante.`],
], ['Juge, loi, effet du jugement : trois questions.', 'Article 24 avant les autres compétences.', 'Domicile du défendeur : principe.', 'Cornelissen : trois conditions.'], [['Règl. (UE) n° 1215/2012, art. 4, 7, 24, 25, 45', 'Cœur du cours.'], ['Règl. (UE) 2015/848', 'Insolvabilité.'], ['Art. 14 et 15 C. civ.', 'Privilèges de juridiction.'], ['Art. 1442 à 1527 CPC', 'Arbitrage.']], ['Chercher la loi avant le juge.', 'Utiliser l’art. 14 contre un défendeur domicilié dans l’Union.', 'Croire que l’exequatur est toujours nécessaire.'], [['Règlement principal pour la compétence ?', 'Bruxelles I bis, n° 1215/2012.'], ['Règle de principe ?', 'Juge du domicile du défendeur, art. 4.'], ['Trois conditions de Cornelissen ?', 'Compétence indirecte, ordre public international, absence de fraude.'], ['Dalico ?', 'La clause d’arbitrage est indépendante des lois étatiques.']]);

const R = CD.atelier('dip-approfondi-1', 'Fiches de TD et séances de DIP'), F = R.fiche;
F('dipa-methode-cas', 'Méthode : le cas pratique de DIP', 13, 'Sept questions dans l’ordre. Une réponse par défendeur et par demande.', [
 ['Avant d’écrire', `- Fais un schéma : parties, pays, contrats, dommages.
- Note le domicile de **chaque défendeur**.
- Souligne ce que le demandeur veut obtenir.
- Cherche les dates et les clauses.`],
 ['Les sept questions', `- 1. Matière civile et commerciale ? (art. 1er)
- 2. Action depuis le 10 janvier 2015 ? (art. 66)
- 3. Défendeur domicilié dans l’Union ? (art. 4, 62, 63)
- 4. Compétence exclusive ? (art. 24)
- 5. Comparution, partie faible ou clause ? (art. 10 à 26)
- 6. Option spéciale ? (art. 7 et 8)
- 7. À défaut, droit commun français ?`],
 ['Le modèle de paragraphe', `**Règle** : « Selon l’article 7-2… »
**Précision** : « Dans l’arrêt Mines de potasse, la Cour… »
**Faits** : « Ici, la mise en ligne a lieu en Irlande… »
**Conclusion** : « Le juge irlandais est compétent pour… »`],
 ['Les faits qui changent tout', `- Chaîne de contrats : pas de lien contractuel direct selon Handte.
- Dommages dans plusieurs pays : étendue du pouvoir de chaque juge.
- Clause : écrit, accord, objet du litige, tiers.
- Société : objet principal de l’action, pas simple moyen de défense.`],
 ['La réponse utile au client', `Finis par un tableau mental : **où agir**, **pour quelle somme**, **avec quel risque**. Recommande un juge.`],
 ['Gérer son temps', `Sur trois heures : 35 min de brouillon, 2 h 05 de rédaction, 20 min de relecture. Vérifie d’abord les articles et les domiciles.`],
], ['Un défendeur, une demande, une réponse.', 'Article 24 avant clause et options.', 'Finir par un conseil.'], [['Règl. (UE) n° 1215/2012', 'Autorisé à l’examen selon tes fiches de TD.']], ['Réciter les sept séances.', 'Oublier l’étendue du dommage jugé.', 'Passer au droit français trop tôt.'], [['Première vérification matérielle ?', 'Matière civile et commerciale, art. 1er.'], ['Que faire avec deux défendeurs ?', 'Les traiter séparément, puis vérifier l’art. 8-1.'], ['Dernière partie d’un bon cas ?', 'Un conseil pratique.']]);

const S = (n, id, titre, duree, resume, plan, ret, art, pieges, cartes) => F('dipa-td' + n, `TD ${n} : ${titre}`, duree, resume, [...plan, ['Pour t’entraîner', `Ouvre ensuite la fiche d’arrêts de la séance ${n}, puis refais un commentaire ou un cas lié à cette séance.`]], ret, art, pieges, cartes);
S(1, '', 'le champ d’application', 13, 'Peut-on utiliser Bruxelles I bis ? Trois vérifications avant tout.', [
 ['1. La matière', `Notion autonome. On regarde la nature du litige, pas le nom du tribunal. Les actes de puissance publique sont exclus. **Eurelec** (2022) : pouvoirs exorbitants du ministre, donc règlement écarté.
Exclusions de l’art. 1er : notamment état des personnes, insolvabilité, sécurité sociale, arbitrage et successions.`],
 ['2. Le temps', `Art. 66 : **date de l’action**, depuis le 10 janvier 2015. La date du contrat ou du dommage est indifférente.`],
 ['3. L’espace', `Art. 4 : défendeur domicilié dans l’Union. Société : siège statutaire, administration centrale ou principal établissement (art. 63).
Hors Union : droit national, sauf art. 18 §1, 21 §2, 24 et 25.`],
 ['Le juge peut-il refuser ?', `Non. **Owusu** (2005) : un juge désigné par le règlement ne peut pas se retirer parce qu’un autre lui semble mieux placé.`],
 ['Le débat de la séance', `Étendre le règlement aux défendeurs d’États tiers donnerait des règles communes. Mais rien ne garantit que leurs États reconnaîtraient les jugements.`],
], ['Matière, date, domicile.', 'Puissance publique : exclue.'], [['Règl. (UE) n° 1215/2012, art. 1er, 4 à 6, 62, 63, 66', 'Champ et domicile.']], ['Prendre la nationalité du défendeur.', 'Regarder la date du contrat.'], [['Date importante ?', 'Celle de l’action.'], ['Quel arrêt pour la puissance publique ?', 'Eurelec, C-98/22.']]);
S(2, '', 'la qualification', 14, 'Donner à l’action le bon nom européen pour trouver le bon juge.', [
 ['La méthode', `- Regarder la demande et sa source.
- Chercher un engagement librement consenti.
- À défaut, voir si une responsabilité est mise en jeu.
- Entre contractants, appliquer le test de l’interprétation indispensable.`],
 ['Quatre arrêts, quatre idées', `- **Kalfelis** : délit défini par opposition au contrat.
- **Handte** : pas de contrat entre fabricant et sous-acquéreur.
- **Brogsitter** : action contractuelle si le contrat est indispensable.
- **Wikingerhof** : délit si la règle violée vient de la loi et peut être jugée sans interpréter le contrat.`],
 ['Action paulienne', `**Feniks** (2018) : si le créancier protège une créance née d’un contrat, l’action contre le tiers relève du contrat. Le lieu dépend de l’obligation du contrat initial.`],
 ['Action oblique', `Le créancier exerce le droit de son débiteur. Cherche donc la nature de ce droit. Ta fiche précise que ce raisonnement reste à discuter.`],
 ['Société et insolvabilité', `- Décision d’un organe contestée à titre principal : art. 24-2.
- Action née directement de l’insolvabilité et étroitement liée : juge de la procédure (**Tünkers**).`],
], ['Regarder la demande.', 'Contrat d’abord, délit ensuite.', 'Interprétation du contrat : test décisif.'], [['Règl. (UE) n° 1215/2012, art. 7-1 et 7-2', 'Contrat et délit.']], ['Utiliser la qualification française.', 'Dire qu’un litige entre contractants est toujours contractuel.'], [['Arrêt sur la chaîne de contrats ?', 'Jakob Handte.'], ['Arrêt sur Booking.com ?', 'Wikingerhof.'], ['Action paulienne liée à un contrat ?', 'Matière contractuelle, Feniks.']]);
S(3, '', 'les délits', 15, 'Trouver le lieu du fait, du dommage, et dire ce que chaque juge peut réparer.', [
 ['La règle', `Art. 7-2 : lieu où le fait dommageable s’est produit ou risque de se produire. **Mines de potasse** (1976) : le demandeur choisit fait générateur ou dommage.`],
 ['Presse et internet', `- **Shevill** : éditeur pour tout le dommage ; chaque pays pour son dommage.
- **eDate** : même logique en ligne, plus centre des intérêts de la victime pour tout.`],
 ['Dommage financier', `- **Marinari** et **Kronhofer** : une simple conséquence financière au domicile ne suffit pas.
- **Kolassa** : plusieurs indices peuvent rattacher la perte à ce pays.
- **Löber** : le compte seul ne suffit pas.
- **BP** : pour une société cotée, obligations d’information et prévisibilité comptent.`],
 ['L’exemple du juge diffamé', `Journal irlandais, victime vivant en Allemagne et travaillant au Luxembourg.
- Papier : Irlande pour tout ; Allemagne et Luxembourg pour leur dommage.
- En ligne : ajouter le centre de ses intérêts, en principe l’Allemagne.`],
 ['Contre les procédures multiples', `Même objet, mêmes faits et mêmes parties : litispendance de l’art. 29. Affaires seulement liées : connexité de l’art. 30.`],
], ['Fait ou dommage.', 'Mosaïque : réparation locale.', 'Centre des intérêts : totalité en ligne.'], [['Règl. (UE) n° 1215/2012, art. 7-2, 29 et 30', 'Délit et procédures parallèles.']], ['Saisir partout pour tout le dommage.', 'Prendre le compte bancaire comme critère unique.'], [['Centre des intérêts : quel arrêt ?', 'eDate et Martinez.'], ['Dommage papier local ?', 'Shevill.'], ['Compte bancaire seul ?', 'Insuffisant, Löber.']]);
S(4, '', 'la matière contractuelle', 14, 'Vente, service ou autre contrat : le lieu change.', [
 ['Le plan', `- Clause applicable ? Si oui, art. 25.
- Vente de marchandises ? Lieu de livraison.
- Service ? Lieu de fourniture.
- Autre contrat ? Lieu de l’obligation qui fonde la demande.`],
 ['L’ancien chemin : art. 7-1 a)', `**De Bloos** : obligation litigieuse. **Tessili** : la loi du contrat aide à trouver le lieu. **Shenavai** : si plusieurs obligations, l’accessoire suit la principale. **Civ. 1re, 25 sept. 2013** : cassation si le juge saute ces étapes.`],
 ['Le chemin simple : art. 7-1 b)', `**Car Trim** : bien à fabriquer selon des exigences = vente si le fournisseur garde la responsabilité et n’a pas reçu les matériaux. Lieu prévu au contrat, sinon remise matérielle finale.
**Corman-Collins** : concession exclusive = services si elle contient des obligations particulières de distribution.`],
 ['Application', `Lampes livrées à Nancy, facture payable à Milan. Le vendeur réclame le prix. On retient **Nancy**, car le lieu de livraison vaut pour les demandes du contrat de vente. On ne cherche pas le lieu de paiement.`],
], ['Vente : livraison.', 'Service : fourniture.', 'Autre : obligation litigieuse.'], [['Règl. (UE) n° 1215/2012, art. 7-1', 'Matière contractuelle.']], ['Appliquer De Bloos à une vente de marchandises relevant du b).', 'Oublier une clause.'], [['Concession exclusive ?', 'Souvent service, Corman-Collins.'], ['Prix d’une vente : quel lieu ?', 'Livraison.'], ['Arrêt sur les biens à fabriquer ?', 'Car Trim.']]);
S(5, '', 'les clauses attributives', 15, 'Forme, fond, personnes liées, litige couvert : quatre portes.', [
 ['1. La forme', `Art. 25 §1 : écrit ou confirmation écrite, habitudes des parties, usage du commerce. Support électronique durable accepté. **Profit Investment** : un renvoi clair au prospectus est nécessaire pour établir l’accord.`],
 ['2. Le fond', `Loi de l’État du juge choisi, avec ses règles de conflit, pour les causes générales de nullité. La clause reste autonome du contrat.
**Lastre** (2025) : la clause asymétrique est valable si elle est assez précise, vise des juges de l’Union ou de Lugano II et respecte les protections impératives.`],
 ['3. Les tiers', `**Refcomp** : la clause du fabricant ne suit pas automatiquement le produit jusqu’au sous-acquéreur. Il faut son accord.`],
 ['4. L’objet', `**CDC** : une formule générale ne couvre pas forcément un dommage causé par une entente secrète. Il faut que le litige soit prévisible lors de l’accord.`],
 ['Les limites', `Pas contre l’art. 24. Protection des assurés, consommateurs et salariés. Une clause exclusive écarte en principe les options de l’art. 7.`],
 ['La suite française', `**Civ. 1re, 17 sept. 2025, n° 22-12.965** applique Lastre et interprète la formule « tout autre tribunal compétent ». Ta fiche invite à discuter cette lecture favorable.`],
], ['Forme, fond, tiers, objet.', 'Accord réel du tiers.', 'Asymétrique ne veut pas dire nulle.'], [['Règl. (UE) n° 1215/2012, art. 25', 'Clauses attributives.']], ['Appliquer l’art. 48 CPC à une clause relevant de l’art. 25.', 'Transmettre la clause avec la marchandise.'], [['Sous-acquéreur ?', 'Consentement nécessaire, Refcomp.'], ['Entente secrète ?', 'CDC Hydrogen Peroxide.'], ['Clause asymétrique ?', 'Lastre c. Agora.']]);
S(6, '', 'les compétences exclusives', 14, 'Un juge local s’impose, mais seulement si l’objet du litige l’exige.', [
 ['Le fil conducteur', `L’art. 24 retire le choix des parties. Il se lit donc strictement. Cherche l’**objet de la demande**, pas le décor du litige.`],
 ['Les immeubles', `- **Scherrens** : biens dans deux États, en principe chaque juge pour sa partie.
- **Schmidt** : annulation d’une donation, action personnelle.
- **Milivojević** : seule la demande sur le droit réel relève du juge de l’immeuble.
- **Reitbauer** : action paulienne hors exclusivité.`],
 ['Les sociétés', `- **Hassett** : simple lien avec une décision sociale insuffisant.
- **BVG** : moyen de défense sur les pouvoirs insuffisant.
- **E.ON** : contrôle d’une décision d’assemblée, exclusivité.
- **Terve** (4 juin 2026) : vérifie si la validité de la décision est réellement l’objet de l’action.`],
 ['Registres et exécution', `Validité d’une inscription : État du registre. Brevet ou marque : État de délivrance ou d’enregistrement. Mesures de contrainte : lieu d’exécution.`],
 ['Mini-cas', `Une société allemande refuse de payer un contrat en disant que son conseil n’avait pas donné son accord. L’action porte sur le contrat. Cette défense ne suffit pas : raisonnement BVG.`],
], ['Objet principal.', 'Lecture stricte.', 'Juge local et loi locale.'], [['Règl. (UE) n° 1215/2012, art. 24', 'Compétences exclusives.']], ['Appliquer l’art. 24 dès qu’un immeuble apparaît.', 'Prendre un moyen de défense pour l’objet principal.'], [['Donation d’immeuble annulée ?', 'Action personnelle, Schmidt.'], ['Décision d’assemblée ?', 'Exclusivité, E.ON.'], ['Contrat de swap et pouvoirs ?', 'Pas d’exclusivité, BVG.']]);

G.oral('oral-dip-s1-arrets', 'Oral : les arrêts tirés au sort en S1', 'dip-fiche-generale', 20, 10, [
['Arrêt Jakob Handte.', ['CJCE, 17 juin 1992, C-26/91.', 'Chaîne fabricant, revendeur, sous-acquéreur.', 'Absence d’engagement librement consenti entre les extrêmes.', 'Matière contractuelle exclue.', 'Critique : divergence avec l’action directe française.'], ['Où le fabricant peut-il être assigné ?', 'Feniks change-t-il la portée de l’arrêt ?']],
['Arrêt Interedil.', ['CJUE, 20 oct. 2011, C-396/09.', 'Centre des intérêts principaux.', 'Présomption du siège et renversement.', 'Éléments objectifs et vérifiables par les tiers.', 'Lutte contre les déplacements artificiels.'], ['Quel règlement s’applique aujourd’hui ?', 'Quelle différence avec une succursale ?']],
['Arrêt Wikingerhof c. Booking.com.', ['Hôtel allemand et plateforme.', 'Abus de position dominante entre contractants.', 'Interprétation du contrat non indispensable.', 'Délit : art. 7-2.', 'Précision de Brogsitter.'], ['Quel effet sur les clauses ?', 'Un simple impayé aurait-il la même qualification ?']],
['Arrêt Brogsitter.', ['Deux actions présentées comme délictuelles.', 'Contrat entre les parties.', 'Interprétation indispensable.', 'Matière contractuelle.', 'Lien avec Wikingerhof.'], ['Le droit national décide-t-il ?', 'Comment appliquer le test ?']],
['Arrêt Cornelissen.', ['Civ. 1re, 20 févr. 2007, n° 05-14.082.', 'Jugement d’un État tiers.', 'Trois conditions : compétence indirecte, ordre public, absence de fraude.', 'Abandon du contrôle de la loi appliquée.', 'Critique libérale et souveraineté.'], ['S’applique-t-il à un jugement belge récent ?', 'Que reste-t-il de Münzer ?']],
['Arrêt Eurelec.', ['Ministre contre centrale d’achat belge.', 'Pouvoirs et enquête exorbitants.', 'Matière civile et commerciale exclue.', 'Comparaison avec Movic.', 'Retour au droit commun.'], ['Et si le fournisseur agissait lui-même ?', 'Le jugement circulerait-il comme un jugement civil ?']],
]);
G.oral('oral-dip-s1-articles', 'Oral : les articles du cours', 'dip-fiche-generale', 20, 10, [
['L’article 25 de Bruxelles I bis et les trois conditions de forme.', ['Clause au profit d’un juge d’un État membre.', 'Écrit ou confirmation.', 'Habitudes entre les parties.', 'Usage du commerce international.', 'Support électronique et autonomie.'], ['Une clause dans des conditions générales lie-t-elle toujours ?', 'Refcomp ?']],
['L’article 45 de Bruxelles I bis.', ['Reconnaissance de plein droit.', 'Refus : ordre public, défaut sans défense, décisions inconciliables, certaines compétences protégées.', 'Pas de révision au fond (art. 52).', 'Confiance mutuelle.', 'Demande de la partie intéressée.'], ['Peut-on contrôler toute compétence ?', 'Comparaison avec Cornelissen ?']],
['L’article 39 de Bruxelles I bis.', ['Décision exécutoire dans l’État d’origine.', 'Exécution dans les autres États sans déclaration.', 'Certificat de l’art. 53.', 'Refus possible de l’exécution.', 'Progrès depuis Bruxelles I.'], ['Supprime-t-il le commissaire de justice ?', 'Quelle défense pour le débiteur ?']],
['La matière contractuelle.', ['Notion autonome.', 'Engagement librement consenti.', 'Art. 7-1 a) et b).', 'Vente, service, autre contrat.', 'Brogsitter et Feniks.'], ['Une concession est-elle une vente ?', 'Une négociation rompue ?']],
['L’article 7-1 a).', ['Règle de secours.', 'Obligation litigieuse : De Bloos.', 'Lieu selon la loi applicable : Tessili.', 'Accessoire et principal : Shenavai.', 'Critique : dispersion.'], ['Cite un contrat qui n’est ni vente ni service.', 'Pourquoi b) est-il plus simple ?']],
['L’article 7-2 : la matière délictuelle.', ['Définition de Kalfelis.', 'Fait ou dommage : Mines de potasse.', 'Presse et internet.', 'Dommage financier.', 'Interprétation stricte.'], ['Peut-on agir avant le dommage ?', 'Centre des intérêts ?']],
['Le domicile du défendeur.', ['Art. 4 : principe.', 'Art. 62 et 63 : personne physique et société.', 'Nationalité indifférente.', 'Prévisibilité et exécution.', 'Exceptions des art. 7 à 26.'], ['Une société peut-elle avoir trois domiciles ?', 'Le juge peut-il refuser ?']],
['L’article 14 du Code civil.', ['Demandeur français.', 'Domaine large et exceptions.', 'Caractère subsidiaire.', 'Renonciation.', 'Écarté contre les défendeurs de l’Union, mais art. 6 §2 contre les autres.'], ['Est-ce discriminatoire ?', 'Quelle différence avec l’art. 15 ?']],
['Le déni de justice.', ['Art. 4 C. civ. et procès équitable.', 'Impossibilité d’obtenir un juge étranger.', 'Lien avec la France.', 'NIOC, 1er févr. 2005.', 'Caractère exceptionnel.'], ['Une procédure étrangère longue suffit-elle ?', 'Que rappelle l’affaire de 2006 ?']],
['L’exclusion des faillites et du droit public.', ['Art. 1er du règlement.', 'Puissance publique : Eurelec.', 'Insolvabilité : Tünkers et critères.', 'Absence de vide entre Bruxelles I bis et 2015/848.', 'Conséquence sur le juge.'], ['Une entreprise publique est-elle toujours exclue ?', 'Une facture ancienne relève-t-elle du juge de la faillite ?']],
['Les compétences exclusives en matière d’immeuble et de société.', ['Art. 24-1 et 24-2.', 'Objet principal et lecture stricte.', 'Schmidt et Milivojević.', 'BVG, E.ON et Terve.', 'Raisons locales.'], ['Une clause peut-elle déroger ?', 'L’action paulienne est-elle immobilière ?']],
['L’autonomie matérielle de la clause.', ['Clause distincte du contrat.', 'Nullité du contrat sans effet automatique.', 'Art. 25 §5 et Gosset pour l’arbitrage.', 'Sécurité juridique.', 'Limite : absence d’accord sur la clause elle-même.'], ['Et si le contrat n’a jamais été signé ?', 'Différence avec Dalico ?']],
['La vente de marchandises et la prestation de services.', ['Art. 7-1 b).', 'Livraison et fourniture.', 'Car Trim.', 'Corman-Collins.', 'Lieu unique pour toutes les demandes.'], ['Un logiciel est-il une marchandise ?', 'Que faire avec plusieurs livraisons ?']],
['L’exequatur en France.', ['Distinction Union, convention, État tiers.', 'Cornelissen.', 'Tribunal judiciaire, juge unique.', 'Effets et absence de révision.', 'Voies de recours.'], ['Tous les jugements d’état des personnes en ont-ils besoin ?', 'Que signifie juge indirectement compétent ?']],
]);
R.oral('oral-dip-s1-cas', 'Oral : petits cas tirés au sort', 'dipa-methode-cas', 20, 10, [
['Situation inspirée d’un sujet. Une société nancéienne achète une pompe à chaleur défectueuse à la succursale belge d’une société allemande. Elle est installée à Nancy. Où agir ?', ['Matière civile et domicile allemand du défendeur.', 'Vérifier la clause.', 'Art. 4 : juge allemand.', 'Art. 7-1 b) : lieu de livraison, sans doute Nancy.', 'Art. 7-5 : succursale belge si le litige concerne son activité.'], ['Et si la pompe vient d’un fabricant plus haut dans la chaîne ?', 'Quel juge conseillez-vous ?']],
['Une banque française a un débiteur français. Celui-ci donne sa villa italienne à un ami domicilié en Espagne pour éviter la saisie. La banque veut rendre l’acte inefficace.', ['Action paulienne contre l’ami.', 'Pas art. 24-1 : Reichert.', 'Feniks : contrat de prêt à l’origine de la créance.', 'Lieu d’exécution de l’obligation du prêt.', 'Option : domicile de l’ami en Espagne.'], ['Faut-il assigner le débiteur ?', 'Et si la dette venait d’un accident ?']],
['Un ministre étranger demande une amende contre une plateforme établie en France. Bruxelles I bis s’applique-t-il ?', ['Objet et pouvoirs exercés.', 'Amende réservée à une autorité.', 'Eurelec.', 'Règlement écarté.', 'Droit commun.'], ['Et une action en cessation ouverte à tous ?', 'Différence avec Movic ?']],
['Une société loue une machine à Metz et en assure l’entretien. Le locataire belge ne paie plus. Où agir ?', ['Domicile du locataire : Belgique.', 'Contrat mêlant location et service.', 'Chercher l’obligation caractéristique.', 'Service rendu à Metz : art. 7-1 b) possible.', 'Sinon a) et lieu de paiement selon la loi.'], ['La location est-elle toujours un service ?', 'Une clause changerait-elle la réponse ?']],
]);

G.arrets([
['CJCE, 1er mars 2005, Owusu, C-281/02', 'Champ du règlement', 'Un accident survient en Jamaïque. Un défendeur est domicilié au Royaume-Uni.', 'Le juge désigné par le domicile ne peut pas décliner sa compétence pour un juge d’un État tiers mieux placé.', 'Pas de forum non conveniens.', 'dip-champ-application'],
['CJUE, 16 juill. 2020, Movic, C-73/19', 'Matière civile et commerciale', 'Des autorités belges demandent la cessation de pratiques commerciales.', 'L’action reste civile si l’autorité n’use pas de pouvoirs exorbitants.', 'À comparer avec Eurelec.', 'dip-champ-application'],
['CJCE, 14 oct. 1976, Eurocontrol, 29/76', 'Interprétation autonome', 'Une organisation publique réclame des redevances à une compagnie.', 'La matière civile a un sens européen. Le litige lié à l’exercice de la puissance publique est exclu.', 'Origine de l’interprétation autonome.', 'dip-champ-application'],
['CJCE, 22 mars 1983, Martin Peters, 34/82', 'Matière contractuelle', 'Une association réclame une somme à son membre.', 'Le lien d’adhésion relève de la matière contractuelle.', 'Notion autonome et large.', 'dip-qualification'],
['CJCE, 20 janv. 2005, Engler, C-27/02', 'Matière contractuelle', 'Une consommatrice réclame un prix promis par un professionnel.', 'Un engagement clair pris volontairement peut suffire sans contrat classique.', 'Importance de l’obligation librement consentie.', 'dip-qualification'],
['CJUE, 14 juill. 2016, Granarolo, C-196/15', 'Relation commerciale établie', 'Une entreprise se plaint de la rupture d’une longue relation sans contrat-cadre.', 'L’action peut être contractuelle s’il existait une relation tacite.', 'Vérifier durée, échanges et accord.', 'dip-qualification'],
['CJUE, 4 oct. 2018, Feniks, C-337/17', 'Action paulienne', 'Un créancier attaque une vente faite par son débiteur à un tiers espagnol.', 'L’action liée à une créance contractuelle est contractuelle.', 'Le tiers peut être assigné au lieu du contrat initial.', 'dip-qualification'],
['CJUE, 9 nov. 2017, Tünkers, C-641/16', 'Insolvabilité', 'Une action en concurrence déloyale vise l’acheteur d’une activité en faillite.', 'Elle relève de Bruxelles I bis, car elle ne naît pas directement de l’insolvabilité.', 'Deux critères : fondement et lien étroit.', 'dip-insolvabilite'],
['CJUE, 20 oct. 2011, Interedil, C-396/09', 'Centre des intérêts principaux', 'Une société italienne transfère son siège au Royaume-Uni avant sa faillite.', 'La présomption du siège se renverse par des éléments objectifs et visibles par les tiers.', 'Limite du forum shopping.', 'dip-insolvabilite'],
['CJCE, 2 mai 2006, Eurofood, C-341/04', 'Insolvabilité', 'Deux juges veulent ouvrir la procédure principale d’une filiale irlandaise.', 'La première ouverture est reconnue. Une filiale reste une entité distincte.', 'Confiance mutuelle.', 'dip-insolvabilite'],
['CJCE, 6 oct. 1976, Tessili, 12/76', 'Lieu d’exécution', 'Un acheteur allemand poursuit un vendeur italien.', 'Le lieu d’exécution est trouvé selon la loi applicable à l’obligation.', 'Suite logique de De Bloos pour l’art. 7-1 a).', 'dip-contrats'],
['CJCE, 23 avr. 2009, Falco, C-533/07', 'Fourniture de services', 'Un titulaire concède une licence de propriété intellectuelle.', 'La seule licence n’est pas un service, faute d’activité fournie.', 'Définition du service : activité contre rémunération.', 'dip-contrats'],
['CJUE, 28 juill. 2016, VKI c. Amazon, C-191/15', 'Action préventive', 'Une association veut faire cesser des clauses abusives.', 'L’action relève de la matière délictuelle.', 'Prévenir un dommage futur suffit.', 'dip-delits'],
['Civ. 1re, 15 juin 2022, n° 21-10.742', 'Fraude bancaire', 'Un investisseur français recherche une banque étrangère après une escroquerie.', 'Le lieu du préjudice et des autres indices doit être examiné.', 'Décision signalée dans la fiche de TD 3.', 'dip-delits', 'Texte intégral non relu.'],
['Civ. 1re, 1er oct. 2025', 'Fraude bancaire', 'Une perte est liée à un virement vers un autre État.', 'La fiche de TD l’utilise pour discuter la localisation du dommage.', 'À relire avec Löber.', 'dip-delits', 'Numéro et solution exacte à contrôler.'],
['Civ. 1re, 26 nov. 2025, n° 24-18.375', 'Fraude bancaire', 'Des investissements frauduleux sont démarchés depuis l’étranger.', 'Selon la fiche de TD, compte débité et démarchage en France peuvent former des indices.', 'Le lieu du compte receveur ne décide pas seul.', 'dip-delits', 'Texte intégral non relu.'],
['CJUE, 19 avr. 2012, Wintersteiger, C-523/10', 'Marque sur internet', 'Un concurrent utilise une marque autrichienne comme mot-clé sur Google.de.', 'Peuvent être saisis le juge de l’État de la marque et celui du fait générateur.', 'Dommage lié au titre national.', 'dip-competences-autres'],
['CJCE, 22 nov. 1978, Somafer, 33/78', 'Succursale', 'Une société discute l’existence de son établissement dans un autre État.', 'Centre durable, direction, équipement et pouvoir de négocier avec les tiers.', 'Définition utile pour l’art. 7-5.', 'dip-competences-autres'],
['CJCE, 9 juill. 2009, Rehder, C-204/08', 'Transport aérien', 'Un passager demande une indemnité après l’annulation d’un vol.', 'Il choisit le juge du départ ou de l’arrivée.', 'Deux lieux de service équivalents.', 'dip-competences-autres'],
['CJCE, 10 janv. 1990, Reichert et Kockler, C-115/88', 'Immeuble', 'Une banque attaque la donation d’un immeuble faite par ses débiteurs.', 'L’action paulienne ne relève pas de la compétence exclusive immobilière.', 'Un immeuble dans les faits ne suffit pas.', 'dip-competences-exclusives'],
['CJUE, 4 juin 2026, Terve Production, C-791/24', 'Droit des sociétés', 'Un minoritaire critique une offre après un retrait de cotation.', 'L’exclusivité suppose que la validité de la décision sociale soit l’objet principal.', 'Précision du domaine de l’art. 24-2.', 'dip-competences-exclusives', 'Solution reprise de la fiche de TD 6.'],
['CJUE, 27 févr. 2025, Lastre c. Agora, C-537/23', 'Clause asymétrique', 'Une seule partie peut saisir plusieurs tribunaux.', 'La clause est valable si elle est précise, limitée aux juges admis et conforme aux protections du règlement.', 'Critères autonomes européens.', 'dip-clauses'],
['Civ. 1re, 17 sept. 2025, n° 22-12.965', 'Clause asymétrique', 'Suite française de l’affaire Lastre.', 'La formule « tout autre tribunal compétent » peut renvoyer aux règles du règlement et de Lugano II.', 'Lecture favorable à la clause, discutée.', 'dip-clauses', 'Solution reprise de la fiche de TD, texte non relu.'],
['CJUE, 21 mai 2015, El Majdoub, C-322/14', 'Clause en ligne', 'Un professionnel accepte des conditions générales par un clic.', 'Le clic peut remplir l’exigence de forme si le texte peut être imprimé et enregistré.', 'Adaptation au contrat électronique.', 'dip-clauses'],
['Civ. 1re, 17 déc. 1985, Compagnie des signaux, n° 84-16.338', 'Clause en droit commun', 'Une clause donne compétence à un juge étranger dans un contrat international.', 'Elle est licite en l’absence de fraude et de compétence territoriale impérative française.', 'Conception libérale hors règlement.', 'dip-clauses'],
['Cass., 21 juin 1948, Patino', 'Étrangers devant le juge français', 'Des étrangers ont un litige familial en France.', 'Leur seule qualité d’étrangers n’exclut plus le juge français.', 'Recul de l’ancienne incompétence.', 'dip-droit-commun', 'Le cours donne aussi le 1er mars 1948. Date à contrôler.'],
['Civ. 1re, 19 oct. 1959, Pelassa', 'Extension des règles internes', 'Un litige international doit être rattaché à un tribunal français.', 'La compétence internationale se détermine par extension des règles territoriales internes.', 'Principe fondateur du droit commun.', 'dip-droit-commun'],
['Civ. 1re, 30 oct. 1962, Scheffel', 'Compétence entre étrangers', 'Deux étrangers plaident en France.', 'L’extranéité des parties n’est pas une cause d’incompétence. Les règles internes sont étendues.', 'À citer avec Pelassa.', 'dip-droit-commun', 'Le cours 2025 donne le 7 mars 1962. La date habituellement citée est le 30 octobre.'],
['Civ. 1re, 23 mai 2006, Prieur, n° 04-12.777', 'Art. 15 C. civ.', 'Un Français est jugé à l’étranger et oppose son privilège.', 'L’art. 15 donne seulement une compétence facultative et n’empêche pas la reconnaissance.', 'Fin de son caractère exclusif indirect.', 'dip-droit-commun'],
['Soc., 10 mai 2006, Moukarim, n° 03-46.593', 'Ordre public et accès au juge', 'Une femme nigériane travaille en France dans des conditions proches de l’esclavage.', 'L’ordre public international permet l’accès au juge français et l’application d’une protection.', 'Cas évoqué dans le cours avec le déni de justice.', 'dip-droit-commun', 'Le cours indique « Civ. 1re, 26 mai 2006 ». Le contenu correspond à cet arrêt. À contrôler.'],
['Civ. 1re, 1er févr. 2005, NIOC, n° 01-13.742 et 02-15.237', 'Déni de justice et arbitrage', 'Une partie refuse de désigner son arbitre et bloque la constitution du tribunal.', 'Le risque de déni de justice, avec un lien avec la France, permet au juge français d’intervenir.', 'Protection concrète du droit au juge.', 'dip-arbitrage'],
['CJCE, 6 déc. 1994, Tatry, C-406/92', 'Procédures parallèles', 'Plusieurs actions concernent le transport des mêmes marchandises.', 'L’objet et la cause s’apprécient largement. Les affaires liées peuvent être connexes sans mêmes parties.', 'Éviter les décisions contradictoires.', 'dip-jugements'],
['Civ. 1re, 7 janv. 1964, Münzer', 'Jugement étranger', 'Une femme veut exécuter en France un jugement américain.', 'Le juge ne révise plus le fond et vérifie cinq conditions.', 'Point de départ du système moderne.', 'dip-jugements'],
['Civ. 1re, 4 oct. 1967, Bachir', 'Jugement étranger', 'La régularité de la procédure étrangère est discutée.', 'Ce contrôle se fait au regard de l’ordre public et des droits de la défense.', 'Passage de cinq à quatre conditions.', 'dip-jugements'],
['Civ. 1re, 6 févr. 1985, Simitch, n° 83-11.241', 'Compétence indirecte', 'Un jugement étranger de divorce est opposé à une procédure française.', 'Le juge étranger est compétent si le litige se rattache à son pays de façon caractérisée, sans fraude ni compétence exclusive française.', 'Fin du calque des règles françaises. Le cours écrit 6 janvier.', 'dip-jugements'],
['Civ. 1re, 20 févr. 2007, Cornelissen, n° 05-14.082', 'Jugement étranger', 'Une condamnation américaine doit être exécutée en France.', 'Trois conditions : compétence indirecte, ordre public international, absence de fraude.', 'Suppression du contrôle de la loi appliquée.', 'dip-jugements'],
['Civ., 19 avr. 1819, Parker', 'Jugement étranger', 'Un jugement étranger doit produire effet en France.', 'Le juge français exerce alors un contrôle de fond.', 'Ancien système de révision.', 'dip-jugements'],
['Civ., 28 févr. 1860, Bulkley', 'Jugement étranger et personnes', 'Une étrangère divorcée souhaite se remarier en France.', 'Le divorce étranger produit effet sur l’état de la personne sans exequatur préalable.', 'Continuité du statut personnel.', 'dip-jugements'],
['Civ. 1re, 7 mai 1963, Gosset', 'Arbitrage', 'La nullité d’un contrat est invoquée contre sa clause d’arbitrage.', 'La clause a une complète autonomie juridique.', 'Elle survit en principe à la nullité du contrat.', 'dip-arbitrage'],
['Civ. 1re, 4 juill. 1972, Hecht', 'Arbitrage', 'Une clause est contenue dans un contrat mixte international.', 'La clause d’arbitrage international est licite malgré les limites internes.', 'Étape entre Gosset et Dalico.', 'dip-arbitrage'],
['Civ. 1re, 2 mai 1966, Galakis', 'État et arbitrage', 'L’État refuse une clause d’arbitrage internationale.', 'L’interdiction interne de compromettre ne s’applique pas au contrat conclu pour le commerce maritime international.', 'Arbitrage possible avec une personne publique.', 'dip-arbitrage'],
['Civ. 1re, 20 déc. 1993, Dalico, n° 91-16.828', 'Arbitrage', 'La validité d’une clause internationale est contestée.', 'Elle est indépendante du contrat et s’apprécie selon la volonté des parties, sans loi étatique nécessaire.', 'Règle matérielle française.', 'dip-arbitrage'],
['Civ. 1re, 5 janv. 1999, Zanzi, n° 96-21.430', 'Arbitrage', 'Une clause est contenue dans un contrat international.', 'La clause est valable sans condition de commercialité.', 'Principe large de validité.', 'dip-arbitrage'],
['Civ. 1re, 27 mars 2007, Alcatel c. Amkor, n° 04-20.842', 'Transmission de la clause', 'Des produits électroniques circulent dans une chaîne de contrats.', 'La clause d’arbitrage se transmet automatiquement avec l’action contractuelle.', 'Contraste avec Refcomp pour la clause attributive.', 'dip-arbitrage'],
['Civ. 1re, 8 juill. 2009, n° 08-16.025', 'Pouvoir d’engager une société', 'Une société conteste le pouvoir du signataire de la clause.', 'L’engagement s’apprécie par une règle matérielle, la bonne foi et la croyance légitime.', 'Pas de loi étatique nécessaire.', 'dip-arbitrage'],
['Civ. 1re, 28 sept. 2022, Kout Food, n° 20-20.260', 'Arbitrage et loi choisie', 'Le contrat est soumis au droit anglais. L’arbitrage siège à Paris.', 'La loi du contrat ne régit la clause que si ce choix est exprès pour elle.', 'Confirmation de Dalico.', 'dip-arbitrage'],
['Civ. 1re, 22 oct. 2008, Monster Cable, n° 07-15.823', 'Clause et loi impérative', 'Un distributeur invoque une règle française contre une clause donnant compétence à un juge américain.', 'L’existence d’une loi de police ne suffit pas à écarter la clause.', 'Séparer juge et loi applicable.', 'dip-clauses', 'Le CM donne 2009. Date corrigée, à relire sur Légifrance.'],
['CJUE, 10 févr. 2022, ShareWood, C-595/20', 'Contrat de consommation', 'Des investisseurs achètent des arbres situés à l’étranger.', 'La simple situation des arbres ne fait pas du contrat un droit réel immobilier.', 'Complète les frontières de la matière immobilière.', 'dip-competences-exclusives', 'Arrêt sur Rome I, ajouté comme complément.'],
]);
})();
