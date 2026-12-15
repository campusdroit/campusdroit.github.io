/* Droit fiscal de l’entreprise : fiches, oraux, cas chiffrés et jurisprudence. */
(() => {
const R = CD.atelier('fiscal-1', 'Cours de droit fiscal de l’entreprise'), F = R.fiche;
const ANNEE = '! Les montants et les taux changent avec les lois de finances. Contrôle-les sur Légifrance et au BOFiP pour l’année étudiée.';
F('fiscal-methode-oral', 'Méthode : réussir l’oral de fiscal', 9, 'Donner le texte, dérouler les conditions, chiffrer un exemple.', [
 ['Le format', `Les sujets tirés au sort sont souvent des questions de cours : charges, sociétés à l’IS, cédules, attraction. Vise un exposé de 8 à 10 minutes, puis prépare les questions du jury. Adapte la durée à la consigne reçue.`],
 ['La préparation', `- Écris d’abord l’**article du CGI**.
- Réponds à : qui est imposé, sur quoi, quand, à quel taux ?
- Choisis deux parties simples.
- Prévois **un exemple chiffré** avec des nombres ronds.
- Note une limite ou une controverse.`],
 ['Le plan passe-partout', `**Introduction** : définition, enjeu pour l’entreprise, article, annonce.
**I. Les conditions** : domaine et critères.
**II. Les effets** : calcul, exceptions, contrôle de l’administration.
**Fin** : réponse en une phrase.`],
 ['Les réflexes qui rapportent', `- Comptable n’est pas synonyme de fiscal.
- L’entreprise à l’IR n’est pas imposée elle-même : regarde l’associé.
- Une charge diminue le **résultat**. Un crédit d’impôt diminue l’**impôt**.
- Provision : probabilité. Charge : certitude.`],
 ['Parler sans notes', `Écris seulement cinq mots-clés. Répète l’introduction et la conclusion à voix haute. Explique le calcul lentement, étape par étape.`],
], ['Article, conditions, effets, exemple.', 'Deux parties suffisent.', 'Toujours dire l’année du taux.'], [], ['Lire un texte rédigé.', 'Confondre résultat et impôt.', 'Donner un taux sans date.'], [['Premier élément à noter ?', 'L’article du CGI.'], ['Différence entre charge et crédit d’impôt ?', 'La charge réduit le résultat, le crédit réduit l’impôt.']]);

F('fiscal-is-societes', 'Les sociétés soumises à l’IS', 14, 'Par nature, sur option ou en raison d’une activité lucrative : trois portes vers l’impôt sur les sociétés.', [
 ['La question de départ', `- **IS** : la société est imposée.
- **IR** : chaque associé est imposé sur sa part de bénéfice, même non distribuée. On parle de translucidité des sociétés de personnes (art. 8 CGI).`],
 ['L’IS par nature', `Art. 206, 1 CGI. Sont visées notamment la SA, la SAS, la SARL et la SCA, quel que soit leur objet. Les SASU et les sociétés d’exercice libéral suivent leur forme.
! Exception : certaines sociétés peuvent choisir l’IR. La SARL de famille en est l’exemple du cours (art. 239 bis AA CGI).`],
 ['L’IS sur option', `Art. 206, 3 et 239 CGI : SNC, société en participation, EURL dont l’associé est une personne physique, sociétés civiles visées. L’entrepreneur individuel au réel peut être assimilé à une EURL depuis la loi du 14 février 2022 (art. 1655 sexies CGI).
- Demande au service des impôts des entreprises.
- Au plus tard à la fin du **troisième mois** de l’exercice concerné.
- Renonciation possible jusqu’au **cinquième exercice** suivant l’option, puis choix irrévocable.`],
 ['Faut-il choisir l’IS ?', `- **Taux** : 25 %, contre un barème de l’IR qui monte à 45 %.
- **Bénéfices gardés dans l’entreprise** : pas d’impôt sur le dividende tant qu’il n’est pas distribué.
- **Pertes** : à l’IR, l’associé peut parfois les utiliser. À l’IS, elles restent dans la société.
- **Territoire** : territorialité à l’IS, mondialité pour la personne domiciliée en France.
Le bon choix dépend du projet. L’IS n’est pas toujours meilleur.`],
 ['Les associations', `Une association échappe en principe aux impôts commerciaux si :
- sa gestion est **désintéressée** : pas d’intérêt dans les résultats, pas de distribution, pas d’attribution de l’actif ;
- elle ne concurrence pas le secteur commercial dans des conditions similaires.
On utilise la **règle des 4 P** : produit, public, prix, publicité. Une petite activité lucrative peut rester exonérée si les activités non lucratives dominent et si les recettes ne dépassent pas la limite de l’art. 206, 1 bis. Le cours donne **81 051 €**.
${ANNEE}`],
], ['SA, SAS, SARL, SCA : IS par nature.', 'Option : fin du troisième mois.', 'Association : gestion désintéressée, puis 4 P.'], [['Art. 206 CGI', 'Personnes soumises à l’IS.'], ['Art. 239 CGI', 'Option pour l’IS.'], ['Art. 8 CGI', 'Sociétés de personnes.'], ['Art. 239 bis AA CGI', 'SARL de famille.']], ['Dire que l’associé à l’IR est imposé seulement sur les sommes reçues.', 'Mettre une SARL ordinaire à l’IR sans option spéciale.'], [['Trois voies vers l’IS ?', 'Nature, option, activité lucrative.'], ['Délai d’option ?', 'Fin du troisième mois de l’exercice.'], ['Les 4 P ?', 'Produit, public, prix, publicité.']]);

F('fiscal-cedules', 'Les cédules de l’impôt sur le revenu', 13, 'L’IR est global, mais chaque revenu est d’abord calculé avec les règles de sa catégorie.', [
 ['Le rôle des cédules', `Art. 1 A CGI. On classe le revenu, on calcule son net, puis on additionne les revenus du foyer. Une mauvaise cédule entraîne un mauvais calcul et parfois des pénalités.`],
 ['Les revenus du travail', `- **Traitements et salaires** : lien de subordination ou statut public.
- **BIC** : activité commerciale, industrielle ou artisanale indépendante.
- **BNC** : profession libérale, charge ou office, et catégorie de secours (art. 92 CGI).
- **Bénéfices agricoles** : culture et élevage (art. 63 CGI).
- Rémunérations de certains dirigeants (art. 62 CGI).`],
 ['Les revenus du patrimoine', `- **Revenus fonciers** : location **nue**. La location meublée relève des BIC.
- **Revenus de capitaux mobiliers** : dividendes et intérêts.
- **Plus-values** : gain lors de la vente d’un bien ou d’un titre.
! Détenir une action donne un dividende. La vendre peut donner une plus-value. Ce sont deux catégories.`],
 ['Le prélèvement forfaitaire unique', `Pour les dividendes et plus-values mobilières visés, le cours donne **31,4 %** en 2026 : 12,8 % d’impôt et 18,6 % de prélèvements sociaux. Certains placements gardent des prélèvements sociaux différents.
Le contribuable peut choisir le barème pour tous les revenus concernés. L’abattement de 40 % vise les **dividendes** éligibles, pas les intérêts. L’abattement pour durée de détention suppose notamment des titres acquis avant 2018 et le barème.
${ANNEE}`],
 ['La méthode de classement', `- Y a-t-il un lien de subordination ?
- L’activité est-elle commerciale, agricole ou intellectuelle ?
- Le revenu vient-il du travail, de la détention ou de la vente d’un bien ?
- Existe-t-il une règle d’attraction ?`],
], ['Classer, calculer, additionner.', 'Location nue : foncier. Meublée : BIC.', 'Détention : revenu. Cession : plus-value.'], [['Art. 1 A CGI', 'Catégories de revenus.'], ['Art. 34 CGI', 'BIC.'], ['Art. 92 CGI', 'BNC.'], ['Art. 200 A CGI', 'Imposition forfaitaire.']], ['Écrire « cellule » au lieu de « cédule ».', 'Appliquer 40 % aux intérêts.', 'Classer la location meublée dans les revenus fonciers.'], [['Cédule d’un médecin libéral ?', 'BNC.'], ['Cédule d’une location meublée ?', 'BIC.'], ['Décomposition du taux de 31,4 % ?', '12,8 % d’impôt et 18,6 % de prélèvements sociaux.']]);

F('fiscal-bic', 'Les bénéfices industriels et commerciaux', 12, 'Trois natures d’activité et trois conditions d’exercice.', [
 ['Le texte', `Art. 34 CGI : bénéfices provenant de l’exercice, par des personnes physiques, d’une profession commerciale, industrielle ou artisanale. L’art. 35 ajoute d’autres opérations, comme celles des marchands de biens.`],
 ['La nature', `- **Commerciale** : acheter pour revendre, actes de commerce.
- **Industrielle** : transformation avec des moyens importants.
- **Artisanale** : travail surtout manuel et savoir-faire. L’artisan ne spécule pas principalement sur le travail d’autrui.
Un sculpteur qui crée des pièces uniques relève plutôt des BNC. Une fabrication en série peut relever des BIC.`],
 ['Une activité habituelle', `La répétition est un indice. Quelques opérations importantes peuvent suffire si l’intention et l’organisation sont professionnelles. Exemple : plusieurs achats et reventes d’immeubles.`],
 ['Pour son propre compte', `Le professionnel est indépendant et prend un risque. Le contrat compte, mais l’administration regarde la réalité. S’il existe une subordination, ce sont des salaires.`],
 ['Dans un but lucratif', `On recherche un profit. Le caractère illicite de l’activité n’empêche pas son imposition. La nationalité est indifférente.`],
], ['Commerce, industrie, artisanat.', 'Habitude, indépendance, but lucratif.', 'La réalité l’emporte sur le nom.'], [['Art. 34 CGI', 'Définition des BIC.'], ['Art. 35 CGI', 'Autres opérations classées en BIC.'], ['Art. L. 110-1 C. com.', 'Actes de commerce.']], ['Exiger un grand nombre d’actes.', 'Dire qu’une activité illicite n’est pas imposable.'], [['Trois conditions d’exercice ?', 'Habitude, propre compte, but lucratif.'], ['Un salarié relève-t-il des BIC pour son salaire ?', 'Non.'], ['Deux ventes peuvent-elles suffire ?', 'Oui, si elles sont importantes et révèlent une activité habituelle.']]);

F('fiscal-attraction', 'Les revenus imposables par attraction', 9, 'L’accessoire suit le principal pour éviter plusieurs déclarations professionnelles.', [
 ['L’idée', `Une entreprise peut avoir une activité principale et une petite activité d’une autre catégorie. Art. 155, I CGI : sous conditions, les BNC ou les bénéfices agricoles accessoires rejoignent les BIC.`],
 ['Quatre vérifications', `- Une activité principale professionnelle.
- Une activité secondaire d’une autre catégorie.
- Une activité clairement accessoire.
- Un **lien** entre les deux.`],
 ['Exemples', `- Restaurant (BIC) vendant quelques fruits de son verger : recettes agricoles attirées si elles sont accessoires et liées.
- Fleuriste (BIC) cultivant une partie de ses fleurs : même analyse.
- Boulanger donnant des consultations informatiques sans rapport : pas de lien, donc activité séparée.`],
 ['Attention à l’agriculteur', `L’attraction vers les bénéfices agricoles obéit à des règles et limites propres, surtout l’art. 75 CGI. Ne transpose pas mécaniquement l’art. 155. Vérifie les plafonds de l’année.`],
 ['L’effet', `Un seul résultat, selon les règles de l’activité principale. L’avantage est simple : une comptabilité et une déclaration au lieu de deux. L’activité accessoire ne disparaît pas. Elle change seulement de traitement fiscal.`],
], ['Principal, accessoire, lien.', 'Régime de l’activité principale.', 'Agriculture : art. 75.'], [['Art. 155 CGI', 'Extension du bénéfice industriel et commercial.'], ['Art. 75 CGI', 'Recettes accessoires des agriculteurs.']], ['Oublier le lien entre les activités.', 'Fusionner deux activités importantes et indépendantes.'], [['Condition souvent oubliée ?', 'Le lien entre les deux activités.'], ['Quelle activité donne son régime ?', 'La principale.'], ['Texte principal pour les BIC ?', 'Art. 155, I CGI.']]);

F('fiscal-territorialite-ir', 'La territorialité de l’IR', 12, 'Domicile fiscal en France : revenus mondiaux. Domicile ailleurs : revenus de source française.', [
 ['Les critères', `Art. 4 B CGI. Un seul suffit :
- foyer **ou** lieu de séjour principal en France ;
- activité professionnelle principale en France, sauf caractère accessoire prouvé ;
- centre des intérêts économiques en France.
La loi réserve désormais expressément la personne considérée comme non-résidente par une convention.`],
 ['Le foyer et le séjour', `**Foyer** : lieu où la personne ou sa famille vit habituellement. Conjoint, enfants, logement et habitudes sont des indices.
**Séjour principal** : plus de 183 jours constitue un repère pratique. Une durée plus courte peut suffire si la personne a séjourné davantage en France que dans chaque autre pays.`],
 ['Le travail et les intérêts économiques', `Le lieu réel d’exercice compte pour l’activité. Pour les intérêts économiques, on regarde les investissements, les revenus et le lieu d’administration des biens.`],
 ['Les effets', `Art. 4 A CGI :
- domicile en France : obligation fiscale **illimitée** ;
- domicile hors de France : impôt sur les revenus de source française.
Une convention fiscale peut répartir le pouvoir d’imposer ou donner un crédit d’impôt. On applique d’abord la loi interne, puis on vérifie la convention (CE, ass., 28 juin 2002, Schneider Electric, n° 232276).`],
 ['L’art. 155 A : la société écran', `Un artiste ou sportif travaille en France, mais la rémunération est versée à une personne à l’étranger. La somme peut être imposée chez celui qui a rendu le service si :
- il contrôle cette personne ;
- ou elle n’a pas d’activité industrielle ou commerciale prépondérante autre que la prestation ;
- ou elle est établie dans un État à régime fiscal privilégié (art. 238 A).
**CE, 28 mars 2008, Aznavour, n° 271366** applique ce mécanisme. Le Conseil constitutionnel a encadré le risque de double imposition (26 nov. 2010, n° 2010-70 QPC).
! Le cours parle d’abus de droit. Le fondement précis est ici l’art. 155 A, texte anti-évasion autonome.`],
], ['Un critère de l’art. 4 B suffit.', 'Résident : mondialité.', 'Toujours vérifier la convention.'], [['Art. 4 A CGI', 'Étendue de l’obligation fiscale.'], ['Art. 4 B CGI', 'Domicile fiscal.'], ['Art. 155 A CGI', 'Rémunération de services versée à l’étranger.'], ['Art. 238 A CGI', 'Régime fiscal privilégié.']], ['Réduire le domicile à 183 jours.', 'Oublier la convention.', 'Confondre nationalité et domicile fiscal.'], [['Combien de critères faut-il ?', 'Un seul.'], ['Effet du domicile en France ?', 'Imposition des revenus mondiaux, sous réserve des conventions.'], ['Objet de l’art. 155 A ?', 'Éviter le détour d’une rémunération par une personne étrangère.']]);

F('fiscal-territorialite-is', 'La territorialité de l’IS et les prix de transfert', 12, 'La France impose surtout les bénéfices des entreprises exploitées sur son territoire.', [
 ['Le principe', `Art. 209, I CGI. La société n’intègre pas en principe les bénéfices ni les pertes de son exploitation étrangère. C’est la **territorialité**. La plupart des États préfèrent la mondialité.`],
 ['Trois critères alternatifs', `- **Établissement autonome** : installation permanente avec une certaine autonomie.
- **Représentant dépendant** : il agit en France pour l’entreprise et n’a pas de personnalité professionnelle indépendante.
- **Cycle commercial complet** : ensemble cohérent d’opérations réalisé en France et détachable.
Une convention peut remplacer ces critères par la notion d’établissement stable.`],
 ['Exemple', `Une société étrangère achète, stocke et revend des meubles en France. Même sans magasin, ces opérations peuvent former un cycle complet. Un simple achat isolé ne suffit pas forcément.`],
 ['Pourquoi surveiller les groupes ?', `Une société française peut acheter trop cher à une société liée dans un pays peu taxé. Elle réduit alors artificiellement son bénéfice français.`],
 ['L’art. 57 CGI', `L’administration établit un lien de dépendance et un avantage anormal. Ce lien n’est pas exigé dans certains cas visant un régime privilégié ou un État non coopératif. L’entreprise peut prouver une contrepartie.
Le **principe de pleine concurrence** compare avec le prix qu’auraient choisi des entreprises indépendantes.
Exemple fictif : prix normal 100, prix payé à la filiale 160. Le surprix de 60 peut être ajouté au bénéfice français.`],
], ['Exploitation en France.', 'Établissement, représentant ou cycle.', 'Art. 57 : prix de pleine concurrence.'], [['Art. 209, I CGI', 'Territorialité de l’IS.'], ['Art. 57 CGI', 'Transfert indirect de bénéfices.']], ['Dire qu’une société française est toujours imposée sur ses bénéfices mondiaux.', 'Cumuler les trois critères.'], [['Deux conceptions ?', 'Territorialité et mondialité.'], ['Que compare-t-on avec l’art. 57 ?', 'Le prix du groupe et celui d’entreprises indépendantes.'], ['Définis le cycle commercial complet.', 'Un ensemble cohérent et détachable d’opérations réalisées en France.']]);

F('fiscal-resultat', 'Déterminer le résultat imposable', 14, 'On part de la comptabilité, puis on corrige avec les règles fiscales.', [
 ['La formule', `**Résultat comptable = produits − charges**.
**Résultat fiscal = résultat comptable + réintégrations − déductions**.
Exemple fictif : produits 300 000, charges 220 000, résultat comptable 80 000. Une charge refusée de 5 000 est réintégrée. Résultat fiscal : 85 000 €.`],
 ['La période', `Art. 36 et 37 CGI. L’exercice dure en principe 12 mois. Il peut être plus court ou plus long, notamment au démarrage. Les règles évitent qu’une année échappe à l’impôt.`],
 ['Créances acquises et dettes certaines', `Art. 38, 2 bis CGI. On regarde la naissance du droit, pas le paiement.
- Vente : livraison du bien.
- Prestation : achèvement.
- Prestation continue, comme un loyer : au fur et à mesure.
Les BNC suivent en principe les encaissements, sauf option.`],
 ['Indépendance des exercices', `Chaque produit et chaque charge rejoint son exercice. Une erreur ne se déplace pas librement vers l’année la plus favorable. Le bilan de clôture devient le bilan d’ouverture suivant, avec des règles de correction prévues à l’art. 38, 4 bis.`],
 ['Les retraitements', `**Réintégrer** : IS, charges somptuaires, charges personnelles, sanctions légales, amortissements refusés.
**Déduire** : certains produits exonérés ou soumis à un taux spécial, certaines plus-values à long terme.
! Le cours distingue amendes personnelles et professionnelles. L’art. 39, 2 CGI refuse plus largement les sanctions dues pour violation d’une **obligation légale**. Une pénalité purement contractuelle peut être déductible.`],
], ['Comptable, puis fiscal.', 'Produit : créance acquise.', 'Charge : dette certaine.', 'Réintégrer augmente le résultat.'], [['Art. 36 et 37 CGI', 'Période d’imposition.'], ['Art. 38 CGI', 'Bénéfice net et rattachement.'], ['Art. 39 CGI', 'Charges.']], ['Attendre le paiement en BIC.', 'Déduire l’IS lui-même.', 'Inverser réintégration et déduction.'], [['Formule du résultat fiscal ?', 'Résultat comptable + réintégrations − déductions.'], ['Quand déclarer une vente de meuble ?', 'À la livraison.'], ['Une amende environnementale légale est-elle déductible ?', 'Non, en principe.']]);

F('fiscal-produits', 'Les produits imposables', 11, 'Exploitation, finance et opérations exceptionnelles : tout gain n’a pas la même date ni le même régime.', [
 ['Les ventes', `Le produit est rattaché à la **livraison**.
- Réserve de propriété : elle ne retarde pas l’imposition.
- Paiement en plusieurs fois : sans effet sur la date du produit.
- Condition résolutoire : pas de retard.
- Condition suspensive : on attend sa réalisation.`],
 ['Les prestations', `- Ordinaire : achèvement.
- Continue : au fur et à mesure (loyers, intérêts).
- Échéances successives : à chaque exécution.
- Travaux : selon la réception ou la mise à disposition, sous réserve des règles applicables.
Exemple : vente d’un photocopieur et entretien de trois ans. On sépare les deux opérations.`],
 ['Produits accessoires et financiers', `Commissions, redevances de brevets, loyers d’un immeuble de l’entreprise, dividendes et intérêts.`],
 ['Subventions et indemnités', `Une subvention est en principe imposable. L’art. 42 septies peut étaler certaines subventions d’équipement.
Une indemnité suit souvent ce qu’elle remplace : perte de stock ou de chiffre d’affaires imposable.`],
 ['Remise de dette', `Une dette de 150 est annulée à hauteur de 50. Le passif baisse : produit imposable de 50. Le créancier doit, lui, justifier l’abandon. Les aides financières entre entreprises sont fortement limitées par l’art. 39, 13 CGI.`],
], ['Vente : livraison.', 'Prestation : achèvement.', 'Remise de dette : produit.'], [['Art. 38 CGI', 'Produits et rattachement.'], ['Art. 42 septies CGI', 'Subventions d’équipement.'], ['Art. 39, 13 CGI', 'Aides à une autre entreprise.']], ['Retarder une vente avec réserve de propriété.', 'Croire que toute subvention est exonérée.'], [['Date d’une vente sous condition suspensive ?', 'Réalisation de la condition.'], ['Effet d’une remise de dette chez le débiteur ?', 'Un produit imposable.']]);

F('fiscal-charges', 'Les charges déductibles', 17, 'Le sujet d’oral classique : fond, forme, date, puis exemples.', [
 ['Le texte', `Art. 39, 1 CGI. Le bénéfice net est établi sous déduction de toutes charges, sous réserve des exceptions.`],
 ['Première condition : une vraie charge', `Elle diminue l’**actif net**. Acheter une machine remplace de l’argent par un bien : c’est une immobilisation, pas une charge immédiate. Elle est amortie. Une tolérance existe pour certains petits équipements de moins de 500 € hors taxe.`],
 ['Deuxième condition : l’intérêt de l’entreprise', `L’entreprise gère librement, mais pas contre son intérêt.
- **CE, plén., 21 déc. 2018, Croë Suisse, n° 402006** : l’acte anormal de gestion est l’acte par lequel une entreprise s’appauvrit à des fins étrangères à son intérêt.
- **CE, plén., 13 juill. 2016, Monte Paschi Banque, n° 375801** : un risque important ne suffit pas à prouver un acte anormal. La théorie du risque excessif est abandonnée.`],
 ['Troisième condition : aucune exclusion', `- IR et IS.
- Sanctions pour violation d’une obligation légale (art. 39, 2).
- Dépenses somptuaires visées à l’art. 39, 4, avec exceptions : objet de l’activité ou finalité sociale dans certains cas.
- Sommes versées à un agent public étranger pour un avantage (art. 39, 2 bis).`],
 ['La forme', `Comptabilisation et justification par une pièce, surtout une facture détaillée. Certaines dépenses figurent sur le relevé des frais généraux (art. 54 quater, formulaire 2067).
Seuils donnés en cours : voyages 15 000 €, véhicules 30 000 €, cadeaux 3 000 €, réceptions 6 100 €.
${ANNEE}`],
 ['Le temps', `La dette est certaine dans son principe et déterminée dans son montant. Si elle n’est que probable, on cherche une provision.`],
 ['Les principales dépenses', `- **Salaires** : travail réel et montant non excessif.
- **Recherche** : déductible, avec crédit d’impôt recherche éventuel. Ce crédit réduit l’impôt.
- **Assurances** : risques de l’entreprise. Contrat homme-clé : perte d’activité couverte, conditions à vérifier.
- **Voyages et réceptions** : but professionnel, montant raisonnable et justificatifs.
- **Impôts** : certains seulement. L’IS ne se déduit pas de lui-même.`],
], ['Baisse de l’actif net.', 'Intérêt de l’entreprise.', 'Pas d’exclusion.', 'Facture et bon exercice.'], [['Art. 39 CGI', 'Charges et exclusions.'], ['Art. 54 quater CGI', 'Relevé des frais généraux.']], ['Passer une immobilisation en charge.', 'Dire que tout mauvais choix est anormal.', 'Déduire une amende légale.'], [['Trois conditions de fond ?', 'Vraie charge, intérêt de l’entreprise, absence d’exclusion.'], ['Définition de l’acte anormal de gestion ?', 'S’appauvrir à des fins étrangères à l’intérêt de l’entreprise.'], ['Date de déduction ?', 'Quand la dette est certaine dans son principe et déterminée dans son montant.'], ['Le risque excessif suffit-il ?', 'Non depuis 2016.']]);

F('fiscal-traitement-ir', 'Le résultat à l’IR', 12, 'Le résultat professionnel rejoint les revenus du foyer fiscal.', [
 ['Le foyer fiscal', `Personne seule ou couple marié ou pacsé soumis à imposition commune, enfants mineurs à charge et personnes pouvant être rattachées. Un enfant majeur peut demander son rattachement avant 21 ans, ou avant 25 ans s’il étudie.
Deux concubins forment **deux foyers fiscaux**.`],
 ['Du revenu à l’impôt', `- Calculer chaque revenu net de catégorie.
- Les additionner.
- Retirer les charges et déficits admis.
- Diviser par le nombre de parts.
- Appliquer le barème, puis multiplier par les parts.
- Retirer les réductions et crédits.
! Une réduction supérieure à l’impôt est perdue en principe. L’excédent d’un crédit peut être remboursé si la loi le prévoit.`],
 ['Le barème 2026 sur les revenus de 2025', `Par part : 0 % jusqu’à 11 600 € ; 11 % jusqu’à 29 579 € ; 30 % jusqu’à 84 577 € ; 41 % jusqu’à 181 917 € ; 45 % au-delà.
Le taux d’une tranche ne s’applique qu’à cette tranche.`],
 ['Un exemple complet', `Revenu imposable fictif de 50 000 €, une part.
- 11 % : (29 579 − 11 600) = 17 979, soit 1 977,69 €.
- 30 % : (50 000 − 29 579) = 20 421, soit 6 126,30 €.
**Impôt brut : environ 8 104 €**, avant correction, réduction ou crédit. Ce n’est pas 50 000 × 30 %.`],
 ['Les déficits', `Un déficit BIC professionnel peut en principe diminuer le revenu global, puis être reporté six ans. Un déficit non professionnel reste limité aux revenus de même nature. Vérifie toujours la cédule.`],
 ['Le prélèvement à la source', `Le client change de mode de paiement, pas d’impôt. L’employeur prélève sur les salaires. Les indépendants versent des acomptes. La déclaration reste nécessaire. Le taux individualisé est devenu le taux de principe pour les couples depuis septembre 2025.`],
], ['Catégorie, revenu global, quotient, barème.', 'Le barème est par tranches.', 'Déficit BIC professionnel : six ans.'], [['Art. 6 CGI', 'Foyer fiscal.'], ['Art. 156 CGI', 'Revenu global et déficits.'], ['Art. 197 CGI', 'Barème.'], ['Art. 204 A et suivants CGI', 'Prélèvement à la source.']], ['Multiplier tout le revenu par le taux le plus haut.', 'Croire que des concubins déclarent ensemble.'], [['Combien d’années pour un déficit BIC professionnel ?', 'Six.'], ['Différence entre réduction et crédit ?', 'Le crédit peut être remboursé.'], ['Un indépendant a-t-il une retenue par un employeur ?', 'Non, il verse des acomptes.']]);

F('fiscal-traitement-is', 'Le résultat à l’IS : taux et déficits', 15, 'Appliquer le bon taux, ou choisir comment utiliser une perte.', [
 ['Le bénéfice', `Taux normal : **25 %** (art. 219 CGI). Taux réduit : **15 %** jusqu’à 42 500 €, sous trois conditions données en cours :
- chiffre d’affaires hors taxe ne dépassant pas 10 millions d’euros ;
- capital entièrement libéré ;
- capital détenu de façon continue à 75 % au moins par des personnes physiques, ou par certaines sociétés remplissant ces conditions.
Exemple : bénéfice de 60 000 €. (42 500 × 15 %) + (17 500 × 25 %) = 6 375 + 4 375 = **10 750 €**.
${ANNEE}`],
 ['Le report en avant', `Art. 209, I. Le déficit devient une charge des exercices suivants, **sans limite de durée**. Limite par exercice : 1 million d’euros + 50 % du bénéfice qui dépasse 1 million.
Exemple : bénéfice 3 millions, déficit disponible 4 millions. Imputation : 1 + (50 % × 2) = **2 millions**. Il reste 1 million imposable et 2 millions de déficit.`],
 ['Le report en arrière', `Art. 220 quinquies. Sur **option**, le déficit est imputé sur le bénéfice de l’exercice précédent, dans la limite de ce bénéfice et de 1 million d’euros.
Il fait naître une créance sur l’État. Elle paie l’IS pendant cinq ans, puis le solde est remboursé. En procédure collective, un remboursement anticipé est possible.
Exemple : 200 000 € de déficit reportés sur un bénéfice taxé à 25 % : créance de **50 000 €**.`],
 ['Identité d’entreprise', `Un changement profond d’activité, de régime fiscal ou la disparition durable des moyens peut faire perdre les déficits (art. 221, 5). Une fusion demande une analyse particulière. Le transfert sans agrément suppose notamment moins de 200 000 € de déficits et le respect des conditions de l’art. 209, II.`],
 ['Choisir', `- **En avant** : baisse des impôts futurs, utile si l’entreprise sera vite bénéficiaire.
- **En arrière** : créance, utile pour le bilan et la trésorerie.
Les deux peuvent se combiner, mais pas pour les mêmes euros.`],
], ['25 %, et parfois 15 % jusqu’à 42 500 €.', 'En avant : 1 M€ + 50 % du surplus.', 'En arrière : un an et 1 M€.'], [['Art. 209 CGI', 'Déficits et territorialité.'], ['Art. 219 CGI', 'Taux de l’IS.'], ['Art. 220 quinquies CGI', 'Report en arrière.'], ['Art. 221 CGI', 'Changement d’activité.']], ['Déduire la créance du bénéfice au lieu de payer l’impôt avec elle.', 'Utiliser deux fois le même déficit.', 'Limiter le report en avant à six ans à l’IS.'], [['Plafond avec un bénéfice de 4 M€ ?', '1 + 50 % de 3 = 2,5 M€.'], ['Effet du carry-back ?', 'Une créance sur l’État.'], ['Durée avant remboursement ?', 'Cinq ans.']]);

F('fiscal-provisions', 'Les provisions', 15, 'Anticiper une perte ou une charge probable, sans cacher du bénéfice.', [
 ['Trois mots à distinguer', `- **Risque simple** : rien à déduire.
- **Probabilité** : provision possible.
- **Certitude** : charge ou perte.
L’amortissement, lui, constate l’usure normale et prévue d’un bien.`],
 ['Les conditions de fond', `Art. 39, 1, 5° CGI :
- la perte ou charge future serait déductible ;
- elle est nettement précisée ;
- elle est probable, pas seulement possible ;
- elle résulte d’événements en cours à la **clôture**.`],
 ['Les conditions de forme', `La provision est comptabilisée et inscrite au tableau joint à la déclaration. L’oubli du tableau expose à une amende (art. 1763 CGI).`],
 ['La méthode statistique', `Possible si elle repose sur l’expérience propre de l’entreprise et donne une évaluation assez précise. Une moyenne nationale ne suffit pas.`],
 ['Le sort de la provision', `- L’événement arrive : on constate la perte et on reprend la provision.
- Il n’arrive pas : on reprend la provision, ce qui crée un produit.
- Elle était irrégulière : elle est réintégrée.
Exemple : créance hors taxe 10 000, provision 10 000. Le client paie 2 000. Perte de 8 000 et reprise de 10 000 : effet net **+2 000**.`],
 ['Les grandes familles', `- **Dépréciation** : comparer la valeur comptable et la valeur actuelle. En comptabilité, celle-ci est la plus forte entre valeur vénale et valeur d’usage. La règle fiscale demande une analyse propre.
- **Créance douteuse** : difficultés du client, relances, procédure. Un simple retard ne suffit pas toujours.
- **Litige** : procédure ou réclamation sérieuse.
- **Réglementée** : avantage voulu par la loi, par exemple la hausse des prix. Vérifie qu’il est encore en vigueur.`],
], ['Probable, précise, déductible, née avant la clôture.', 'Toute provision finit par une reprise.', 'Statistiques internes seulement.'], [['Art. 39, 1, 5° CGI', 'Conditions des provisions.'], ['Art. 1763 CGI', 'Sanction de certains oublis.']], ['Provisionner une dépense personnelle.', 'Oublier la reprise.', 'Confondre provision et amortissement.'], [['Quatre conditions de fond ?', 'Charge déductible, précise, probable et liée à un événement en cours à la clôture.'], ['Effet d’une reprise ?', 'Un produit qui augmente le résultat.'], ['Un risque général suffit-il ?', 'Non.']]);

const O = (id, t, f, s) => R.oral('oral-fiscal-' + id, t, f, 20, 10, s);
O('champ', 'Oral : qui paie l’impôt ?', 'fiscal-is-societes', [
['Les sociétés soumises à l’IS.', ['Distinguer imposition de la société et de l’associé.', 'IS par nature : art. 206, 1 CGI.', 'IS sur option : art. 206, 3 et 239.', 'Délai de trois mois et renonciation jusqu’au cinquième exercice.', 'Associations : gestion désintéressée et 4 P.'], ['Une SARL peut-elle être à l’IR ?', 'L’associé d’une SNC paie-t-il si rien n’est distribué ?', 'L’IS est-il toujours plus avantageux ?']],
['L’option pour l’IS est-elle une bonne stratégie ?', ['Taux fixe contre barème progressif.', 'Bénéfice réinvesti contre distribution.', 'Traitement différent des pertes.', 'Territorialité contre mondialité.', 'Réponse adaptée à un exemple chiffré.'], ['Dans quel cas conserver l’IR au départ ?', 'Peut-on changer d’avis ?']],
['Une association peut-elle payer l’IS ?', ['Le caractère associatif ne suffit pas à exonérer.', 'Gestion désintéressée.', 'Concurrence et règle des 4 P.', 'Activité lucrative accessoire et limite de recettes.', 'Égalité devant l’impôt.'], ['Une association peut-elle vendre des gâteaux ?', 'Un directeur peut-il être salarié ?']],
]);
O('cedules', 'Oral : les cédules de l’IR', 'fiscal-cedules', [
['Les cédules de l’impôt sur le revenu des personnes physiques.', ['Art. 1 A CGI et fonction du classement.', 'Revenus d’activité : salaires, BIC, BNC, agricole, dirigeants.', 'Revenus du patrimoine : foncier et mobilier.', 'Plus-values : cession et non détention.', 'Addition dans le revenu global et forfait de certains revenus.'], ['Une location meublée est-elle un revenu foncier ?', 'À quoi sert encore la cédule avec un impôt global ?']],
['La cédule des bénéfices industriels et commerciaux.', ['Art. 34 et 35 CGI.', 'Activités commerciales, industrielles, artisanales.', 'Habitude, propre compte, but lucratif.', 'Frontières avec salaires, BNC et agriculture.', 'Comptabilité d’engagement.'], ['Quelques ventes suffisent-elles ?', 'Une activité illégale est-elle imposable ?', 'Où classer un sculpteur ?']],
['Les opérations imposables par attraction.', ['Principe de simplification.', 'Principal, accessoire et lien.', 'Art. 155, I CGI.', 'Exemple du restaurant et du verger.', 'Art. 75 CGI pour l’agriculteur.'], ['Que se passe-t-il sans lien ?', 'Le classement change-t-il la date des recettes ?']],
['Comparez BIC et BNC.', ['Commerce, industrie, artisanat contre profession libérale et catégorie de secours.', 'Engagement contre encaissement en principe.', 'Frontière artistique et artisanale.', 'Effet de l’attraction.', 'Réalité du travail plus importante que son nom.'], ['Un influenceur relève-t-il toujours de la même cédule ?', 'Un avocat peut-il être salarié ?']],
]);
O('resultat', 'Oral : charges, produits et provisions', 'fiscal-charges', [
['Les charges déductibles.', ['Art. 39, 1 CGI et baisse de l’actif net.', 'Intérêt de l’entreprise et acte anormal de gestion.', 'Exclusions : IS, sanctions légales, dépenses somptuaires.', 'Justification et date.', 'Un exemple chiffré avec réintégration.'], ['Une machine est-elle une charge ?', 'Une dépense inutile est-elle forcément anormale ?', 'Que décide l’arrêt Monte Paschi ?']],
['L’acte anormal de gestion.', ['Liberté de gestion.', 'Définition : CE, plén., 21 déc. 2018, Croë Suisse.', 'Appauvrissement et finalité étrangère à l’intérêt.', 'Abandon du risque excessif : 13 juill. 2016.', 'Conséquence : réintégration.'], ['Qui apporte la preuve ?', 'Une vente à bas prix est-elle toujours anormale ?']],
['Résultat comptable et résultat fiscal.', ['Comptes 7 moins comptes 6.', 'Réintégrations et déductions.', 'Exemple : 80 000 + 5 000 = 85 000.', 'Connexion des règles comptables et fiscales.', 'Créance acquise et dette certaine.'], ['Pourquoi l’IS est-il réintégré ?', 'Le paiement fixe-t-il la date ?']],
['Les provisions.', ['Définition et différence avec la charge.', 'Conditions de l’art. 39, 1, 5°.', 'Tableau et comptabilisation.', 'Créance douteuse et litige.', 'Reprise obligatoire.'], ['Une statistique nationale suffit-elle ?', 'Quel est l’effet d’une reprise ?']],
['Charge, amortissement, provision : quelles différences ?', ['Charge certaine qui diminue l’actif net.', 'Amortissement : usure prévisible et étalée.', 'Provision : perte ou charge probable.', 'Exemple avec machine, facture et client douteux.', 'Conséquence sur le résultat.'], ['Un terrain est-il amortissable ?', 'Peut-on cumuler amortissement et dépréciation ?']],
]);
O('territoire-deficits', 'Oral : territorialité et déficits', 'fiscal-traitement-is', [
['Le domicile fiscal.', ['Art. 4 B et critères alternatifs.', 'Foyer, séjour, activité, intérêts économiques.', 'Effets de l’art. 4 A.', 'Convention fiscale.', 'Exemple d’un artiste qui voyage.'], ['Les 183 jours sont-ils le seul critère ?', 'La nationalité compte-t-elle ?']],
['La territorialité de l’IS.', ['Art. 209, I.', 'Établissement, représentant, cycle complet.', 'Pertes et bénéfices étrangers.', 'Conventions et établissement stable.', 'Art. 57 et prix de transfert.'], ['Pourquoi le système est-il souvent critiqué ?', 'Comment trouver un prix de pleine concurrence ?']],
['Le report en avant et le report en arrière des déficits à l’IS.', ['En avant : durée illimitée, plafond annuel.', 'En arrière : option, année précédente, 1 M€.', 'Calcul et créance.', 'Cumul sans double emploi.', 'Identité d’entreprise.'], ['Calculez le plafond pour un bénéfice de 3 M€.', 'La créance diminue-t-elle le bénéfice ?']],
['Comparez le traitement des déficits à l’IR et à l’IS.', ['Perte liée au foyer ou à la société.', 'Déficit professionnel ou non professionnel.', 'Six ans contre durée illimitée.', 'Carry-back réservé à l’IS.', 'Choix de structure selon le projet.'], ['Les associés d’une SA peuvent-ils utiliser ses pertes ?', 'Le report en arrière est-il automatique ?']],
['L’article 155 A et les rémunérations détournées à l’étranger.', ['Montage et objectif.', 'Conditions alternatives.', 'Aznavour, 28 mars 2008.', 'Réserve du Conseil constitutionnel de 2010.', 'Conciliation avec liberté d’établissement et conventions.'], ['Est-ce la même chose que l’abus de droit ?', 'Pourquoi viser des artistes ?']],
]);

const A = CD.atelier('fiscal-approfondi-1', 'Cours et séminaire de droit fiscal');
A.fiche('fiscal-methode-expose', 'Méthode : l’exposé de groupe sans notes', 8, 'Un dossier écrit complet, puis un oral qui va à l’essentiel.', [
 ['Deux productions différentes', `Le dossier contient les sources, le raisonnement et les calculs. L’oral garde le problème, trois idées et un exemple. Ne récite pas le dossier.`],
 ['Le calendrier sur quinze jours', `- Jours 1 et 2 : comprendre le sujet, répartir les recherches.
- Jours 3 à 7 : lire et construire le plan ensemble.
- Jours 8 et 9 : avis de l’enseignant si possible.
- Jours 10 à 12 : dossier et diapositives.
- Jours 13 et 14 : deux répétitions chronométrées.`],
 ['Les recherches', `Légifrance pour les textes et décisions, BOFiP pour la doctrine à la **bonne date**, bases universitaires pour les commentaires. Note chaque référence dès que tu la trouves.`],
 ['Le passage', `Chaque personne connaît tout le sujet. Une diapositive = une idée. Regarde le groupe, explique les sigles, puis pose une question.`],
], ['Dossier complet, oral sélectif.', 'Doctrine datée.', 'Deux répétitions.'], [], ['Découper sans relire ensemble.', 'Mettre tout le texte à l’écran.'], [['Où lire la doctrine de l’administration ?', 'Au BOFiP.'], ['Combien d’idées par diapositive ?', 'Une.']]);
A.fiche('fiscal-methode-cas', 'Méthode : cas pratique fiscal', 9, 'Toujours suivre le même ordre : impôt, territoire, résultat, traitement.', [
 ['Quatre questions', `- Quel impôt et qui est redevable ?
- Quels revenus sont imposables en France ?
- Quel est le résultat fiscal ?
- Quel taux ou quel report appliquer ?`],
 ['Pour chaque dépense', `Règle, faits, conclusion, calcul. Termine par « réintégration » ou « aucun retraitement ». Fais un total à la fin.`],
 ['Vérifier', `Sens du signe, année, montant hors taxe, plafonds. Une réponse juridique sans calcul n’est pas complète.`],
], ['Impôt, territoire, résultat, traitement.', 'Une dépense à la fois.'], [], ['Commencer par le taux.', 'Réintégrer une somme jamais déduite.'], [['Ordre du raisonnement ?', 'Impôt, territoire, résultat, traitement.']]);
A.cas('cas-fiscal-charges', 'Cas pratique : corriger le résultat d’une SAS', 'fiscal-charges', 90, `**Situation fictive.** La SAS Mirabelle vend du mobilier de bureau. Elle clôture au 31 décembre. Son résultat comptable avant IS est de **120 000 €**. Elle remplit les conditions du taux réduit. Ses charges comprennent :
- 2 000 € d’amende pour violation d’une règle légale d’environnement ;
- 9 000 € de séjour familial du dirigeant ;
- 3 500 € de pénalité due à un client pour retard, prévue par le contrat ;
- 12 000 € pour une machine livrée et mise en service le 1er juillet, utilisable 5 ans ;
- 8 000 € de provision parce que « la conjoncture pourrait être mauvaise ».
**Calcule le résultat fiscal et l’IS.** Retiens un amortissement linéaire et les taux de la fiche.`, [
['Impôt applicable', `Une SAS relève de l’IS par nature (art. 206, 1 CGI). Son résultat comptable est corrigé selon l’art. 39.`],
['Amende et pénalité', `L’amende légale n’est pas déductible (art. 39, 2) : **+2 000**. La pénalité de retard est contractuelle et liée à l’activité : aucun retraitement, sous réserve de sa justification.`],
['Séjour familial', `La dépense est étrangère à l’intérêt de l’entreprise : **+9 000**. Elle peut aussi être imposée chez le dirigeant comme distribution.`],
['Machine', `C’est une immobilisation : réintégration de 12 000. Amortissement du second semestre : 12 000 ÷ 5 × 6/12 = **1 200**, à comptabiliser pour être déduit. Effet net : +10 800.`],
['Provision', `La conjoncture est un risque général. La perte n’est ni précise ni probable : **+8 000**.`],
['Calcul final', `120 000 + 2 000 + 9 000 + 10 800 + 8 000 = **149 800 €**.
IS : 42 500 × 15 % = 6 375 ; 107 300 × 25 % = 26 825. **Total : 33 200 €.**`],
], [['Impôt et textes', 3], ['Amende et pénalité contractuelle', 4], ['Dépense personnelle', 3], ['Immobilisation et amortissement', 4], ['Provision', 3], ['Calcul et présentation', 3]]);
A.cas('cas-fiscal-deficits', 'Cas pratique : utiliser un déficit', 'fiscal-traitement-is', 75, `**Situation fictive.** La SA Lorraine Bois est soumise à l’IS. En 2024, elle réalise un bénéfice de 600 000 €, imposé entièrement à 25 %. En 2025, elle subit un déficit de 1 800 000 €. En 2026, elle réalise un bénéfice de 1 400 000 €.
- Quel report en arrière maximal peut-elle choisir ?
- Quelle créance obtient-elle ?
- Après ce choix, quel bénéfice de 2026 reste imposable ?
- Que devient la créance ?`, [
['Report en arrière', `Art. 220 quinquies : limite du bénéfice de 2024, soit 600 000 €, et de 1 million. La société peut donc reporter **600 000 €**.`],
['Créance', `600 000 × 25 % = **150 000 €**. Le produit comptable correspondant n’est pas imposable.`],
['Report en avant', `Déficit restant : 1 800 000 − 600 000 = 1 200 000 €. Plafond sur 2026 : 1 000 000 + 50 % × 400 000 = 1 200 000 €. Tout le solde est utilisable.`],
['Impôt de 2026', `1 400 000 − 1 200 000 = **200 000 €** imposables. Au taux normal : 50 000 € d’IS. La créance paie ces 50 000 €. Il reste 100 000 € de créance.`],
['Conclusion', `Les deux reports se combinent sans double emploi. Le solde de créance sert pendant le délai légal, puis est remboursé.`],
], [['Limites du report en arrière', 4], ['Calcul de la créance', 3], ['Plafond du report en avant', 5], ['Calcul de l’IS', 4], ['Utilisation de la créance', 2], ['Clarté', 2]]);
A.cas('cas-fiscal-territoire', 'Cas pratique : une chanteuse entre plusieurs pays', 'fiscal-territorialite-ir', 90, `**Situation fictive.** Une chanteuse loue un appartement à Nancy, où vivent toute l’année son époux et ses deux enfants. En tournée, elle passe 120 jours en France, 110 en Belgique et le reste dans d’autres pays. Elle donne un concert à Metz. Le cachet est versé à une société étrangère dont elle possède toutes les parts. Cette société n’a ni salarié ni bureau.
**Où est son domicile fiscal ? Le cachet peut-il être imposé à son nom en France ?**`, [
['Domicile fiscal interne', `Art. 4 B CGI. La vie habituelle de son époux et de ses enfants à Nancy révèle son foyer en France. Ce critère suffit. La durée de 120 jours n’empêche pas cette conclusion.`],
['Effets et convention', `Elle est imposable sur ses revenus mondiaux (art. 4 A). Il faut ensuite lire la convention avec chaque pays concerné pour éviter une double imposition.`],
['Le cachet', `Le service est rendu en France et la société étrangère reçoit l’argent. La chanteuse la contrôle. Elle n’a aucune activité réelle autonome. Les conditions de l’art. 155 A sont réunies.`],
['Jurisprudence et conclusion', `CE, 28 mars 2008, Aznavour, éclaire la solution. Le cachet peut être imposé à son nom. Selon la réserve constitutionnelle de 2010, la même somme ne doit pas subir une double imposition en raison du texte.`],
], [['Critères du domicile', 6], ['Mondialité et convention', 4], ['Conditions de l’art. 155 A', 6], ['Jurisprudence', 2], ['Conclusion', 2]]);

R.arrets([
['CE, 28 mars 2008, Aznavour, n° 271366', 'Rémunération versée à l’étranger', 'Un chanteur rend des prestations en France. Une partie du prix est versée à une société étrangère.', 'L’art. 155 A CGI permet d’imposer la somme au nom du prestataire.', 'Le détour par une société étrangère ne suffit pas à écarter l’impôt.', 'fiscal-territorialite-ir'],
['Cons. const., 26 nov. 2010, n° 2010-70 QPC', 'Art. 155 A CGI', 'Un contribuable critique la double imposition possible créée par le texte.', 'Conformité sous réserve : la même somme ne peut être imposée deux fois au titre de l’IR dans la situation visée.', 'Le texte anti-évasion respecte l’égalité avec cette limite.', 'fiscal-territorialite-ir', 'Décision ajoutée pour compléter le cours.'],
['CE, ass., 28 juin 2002, Schneider Electric, n° 232276', 'Convention fiscale', 'Une société française est imposée à raison d’une filiale suisse.', 'Le juge vérifie d’abord la loi interne, puis si la convention fait obstacle à l’imposition.', 'Méthode de subsidiarité des conventions.', 'fiscal-territorialite-ir', 'Arrêt ajouté pour compléter le cours.'],
['CE, plén., 13 juill. 2016, Monte Paschi Banque, n° 375801', 'Acte anormal de gestion', 'Une banque perd des sommes prêtées. L’administration lui reproche un risque excessif.', 'L’importance du risque ne suffit pas à rendre la gestion anormale.', 'Abandon de la théorie du risque manifestement excessif.', 'fiscal-charges', 'Arrêt visé sans référence dans le cours, retrouvé d’après son contenu.'],
['CE, plén., 21 déc. 2018, Croë Suisse, n° 402006', 'Acte anormal de gestion', 'Une société cède un actif à un prix contesté par l’administration.', 'L’acte est anormal si l’entreprise s’appauvrit à des fins étrangères à son intérêt.', 'Définition générale utilisée à l’oral.', 'fiscal-charges', 'Arrêt ajouté pour compléter le cours.'],
]);
})();
