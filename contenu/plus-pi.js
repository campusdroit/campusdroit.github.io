/* Propriété industrielle : QCM supplémentaires, série de questions, examen blanc et mini-cas.
   Rédigés à partir des fiches du site (pi-signes, pi-validite, pi-naissance-perte, pi-contrefacon, pi-brevet-*, pi-complements). */
(() => {
const E = CD.entrainement('propriete-industrielle', 'Entraînement rédigé à partir des fiches du site (droit des propriétés industrielles)');
const V = ['Vrai', 'Faux'];

/* ---------- QCM ---------- */
E.qcm('qcm-pi-plus-signe', 'Marque : signe, licéité et fraude', 'pi-validite', 12, [
  ['Selon l’article L. 711-1 CPI, le signe déposé comme marque doit pouvoir être représenté dans le registre :', ['De manière claire et précise, pour que chacun connaisse l’objet de la protection', 'Uniquement sous forme graphique, en noir et blanc', 'Par une simple description écrite, même vague'], [0], 'Le texte exige une représentation permettant à toute personne de déterminer précisément et clairement l’objet de la protection. C’est pourquoi les sons passent par une partition ou un fichier, et pourquoi l’odeur n’est pas déposable en pratique.'],
  ['Une marque déposée en 1914, dont le slogan serait aujourd’hui jugé contraire à la dignité, est-elle nulle ?', ['Oui, la licéité s’apprécie au jour du litige', 'Non, la validité s’apprécie au jour du dépôt, mais son usage peut tomber sous le coup d’autres règles', 'Oui, car le renouvellement entraîne un nouvel examen'], [1], 'C’est l’affaire Banania : la validité du titre s’apprécie à la date du dépôt. Il faut distinguer la validité du titre et la licéité de son usage publicitaire, qui peut relever d’autres lois. Le renouvellement n’entraîne aucun nouvel examen.'],
  ['La marque « Le Boucher Végétarien » a été jugée :', ['Distinctive et valable', 'Déceptive, car elle contient une contradiction sur la nature des produits', 'Contraire à l’ordre public'], [1], 'L’article L. 711-2 8° CPI vise les marques de nature à tromper le public sur la nature, la qualité ou la provenance. La décision du 18 mars 2025 citée par le cours retient le caractère trompeur.'],
  ['La nullité pour caractère déceptif suppose que le public ait réellement été trompé.', V, [1], 'La logique est préventive : on sanctionne ce qui est « de nature à » tromper, sans attendre une tromperie avérée.'],
  ['Une société dépose une couleur rose pour ses céramiques juste après la fin de son brevet, afin de garder le même avantage. Selon le cours :', ['C’est une stratégie normale de prolongation', 'La cour d’appel de Paris y a vu une fraude, la marque servant à prolonger un monopole technique', 'La couleur est toujours libre de dépôt'], [1], 'Affaire Ceramtec : une marque ne doit pas prolonger une exclusivité technique tombée dans le domaine public. Les concurrents doivent pouvoir utiliser la solution.'],
  ['Qu’est-ce qu’un dépôt frauduleux ?', ['Un dépôt d’un signe déjà utilisé, même de bonne foi', 'Un dépôt détourné de sa finalité, pour priver un tiers d’un droit légitime ou obtenir des redevances, sans volonté d’exploiter', 'Un dépôt effectué par une personne étrangère'], [1], 'Exemples du cours : « Sort tes couverts », « Vide ma dose », Halloween, ou Lacoste quand le dépôt viole un accord de coexistence.'],
  ['Pourquoi le droit européen se montre-t-il réticent envers les marques de couleur ?', ['Parce que les couleurs ne sont pas des signes', 'Parce qu’il faut tenir compte de l’intérêt des concurrents à garder les couleurs disponibles', 'Parce que seules les couleurs du drapeau peuvent être déposées'], [1], 'Affaire Libertel (2003) : une couleur n’est admise que pour un nombre limité de produits ou services. Réserver une couleur simple priverait le marché d’un moyen de communiquer.'],
  ['Une forme qui donne une valeur substantielle au produit peut être enregistrée comme marque.', V, [1], 'L’article L. 711-2 5° CPI exclut les signes constitués exclusivement par une forme imposée par la nature du produit, nécessaire à un résultat technique ou qui confère une valeur substantielle au produit.'],
]);

E.qcm('qcm-pi-plus-defense', 'Contrefaçon : comparer les signes et se défendre', 'pi-contrefacon', 12, [
  ['Pour apprécier une imitation, le juge compare les signes sur le plan :', ['Visuel seulement', 'Visuel, phonétique et intellectuel, dans une appréciation globale', 'Du seul élément commun aux deux signes'], [1], 'La comparaison est visuelle, sonore et intellectuelle et reste globale : impression d’ensemble, éléments dominants, proximité des produits (exemples : Label Noir / Carte Noire, Gyma / Maggi).'],
  ['Qu’exprime l’« interdépendance » des critères ?', ['Une forte similitude des produits peut compenser une différence plus marquée entre les signes', 'Il faut toujours que signes et produits soient identiques', 'Le public n’a aucune importance'], [0], 'Des produits identiques peuvent compenser un écart entre les signes. À l’inverse, un public très attentif distingue plus facilement.'],
  ['Le titulaire connaît depuis six ans l’usage d’une marque postérieure enregistrée de bonne foi et ne réagit pas. Son action en contrefaçon :', ['Reste recevable sans limite', 'Est irrecevable, sauf mauvaise foi du second déposant', 'Doit être portée devant l’INPI'], [1], 'Usage toléré pendant cinq ans : l’action est irrecevable, sauf mauvaise foi (art. L. 716-4-5 CPI). Il faut une tolérance en connaissance de cause.'],
  ['Un vendeur de coques écrit « compatible avec le téléphone X ». Il peut se prévaloir :', ['De la référence nécessaire, à condition de rester loyal', 'D’aucune défense : toute citation est une contrefaçon', 'De la dégénérescence de la marque'], [0], 'La référence nécessaire permet de citer la marque pour indiquer la destination d’un accessoire. L’usage devient critiquable si, par exemple, le logo suggère une relation officielle.'],
  ['Quelle infraction vise le revendeur de produits authentiques qui viole un réseau de distribution sélective ?', ['La reproduction', 'L’usage illicite (art. L. 713-3-1 CPI)', 'Aucune, le produit est authentique'], [1], 'Même avec une marque et des produits authentiques, la commercialisation peut être illicite : distribution sélective, marque d’appel, tableau de concordance.'],
  ['Le recel de contrefaçon suppose d’avoir agi sciemment.', V, [0], 'La bonne foi est en principe indifférente, mais le recel (art. L. 716-10 a) CPI) suppose la connaissance de l’origine contrefaisante.'],
  ['Quelle est la prescription de l’action pénale en contrefaçon selon le cours ?', ['3 ans', '5 ans', '6 ans'], [2], 'Le cours donne 6 ans au pénal et 5 ans au civil, à compter du jour où le titulaire a connu ou aurait dû connaître le dernier fait. Chaque acte de contrefaçon est autonome.'],
  ['Un licencié exclusif peut agir en contrefaçon :', ['Jamais', 'Si le titulaire, mis en demeure, n’agit pas dans un délai raisonnable', 'Seulement devant le juge pénal'], [1], 'Art. L. 716-4-2 CPI : sauf stipulation contraire, le bénéficiaire d’un droit exclusif peut agir après une mise en demeure restée sans effet.'],
  ['Au lieu de chiffrer chaque poste de préjudice, la victime peut demander :', ['Des dommages et intérêts punitifs', 'Une somme forfaitaire, supérieure aux redevances qu’aurait payées un licencié', 'La moitié du chiffre d’affaires du contrefacteur'], [1], 'Le droit français répare sans punir. Depuis 2007, le juge peut allouer un forfait au minimum supérieur au montant des redevances.'],
]);

E.qcm('qcm-pi-plus-brevet', 'Brevet : nouveauté, inventivité et propriété', 'pi-brevet-conditions', 12, [
  ['L’état de la technique comprend :', ['Seulement les brevets déjà publiés', 'Tout ce qui a été rendu accessible au public avant la date de dépôt, par tout moyen', 'Seulement les publications scientifiques en français'], [1], 'Écrit, oral, usage, conférence : toute divulgation antérieure au dépôt compte, y compris celle de l’inventeur lui-même.'],
  ['Une antériorité ne détruit la nouveauté que si elle est :', ['Certaine, suffisante et de toutes pièces', 'Simplement proche de l’invention', 'Publiée dans un brevet français'], [0], 'La nouveauté se juge par comparaison à l’identique. Combiner plusieurs documents relève de l’activité inventive, pas de la nouveauté.'],
  ['L’activité inventive s’apprécie par rapport :', ['Au juge', 'À l’homme du métier, technicien aux connaissances normales et moyennes du domaine', 'Au meilleur expert mondial'], [1], 'L’invention ne doit pas découler de manière évidente de l’état de la technique pour l’homme du métier. L’OEB utilise l’approche problème / solution.'],
  ['Les logiciels sont exclus de la brevetabilité :', ['Dans tous les cas', '« En tant que tels », mais une invention technique mise en œuvre par ordinateur peut être brevetée', 'Jamais'], [1], 'L’exclusion vise le programme « en tant que tel ». Un effet technique peut rendre l’invention brevetable.'],
  ['Une méthode de traitement thérapeutique du corps humain est-elle brevetable en France ?', ['Oui', 'Non, mais les médicaments et appareils peuvent l’être', 'Oui, si elle est nouvelle'], [1], 'Article L. 611-16 CPI : les méthodes thérapeutiques sont exclues ; les produits utilisés pour les mettre en œuvre restent brevetables.'],
  ['À quoi servent les revendications ?', ['À décrire l’état de la technique', 'À délimiter l’étendue du monopole', 'À désigner l’inventeur'], [1], 'Ce qui est décrit mais non revendiqué n’est pas protégé. La description est technique, les revendications sont juridiques.'],
  ['Une salariée comptable invente, hors de toute mission inventive, un procédé qui relève du domaine d’activité de son employeur. L’employeur peut se le faire attribuer, et elle a droit à :', ['Rien', 'Un juste prix', 'Une rémunération supplémentaire'], [1], 'Invention hors mission attribuable : juste prix. La rémunération supplémentaire concerne l’invention de mission, qui appartient de plein droit à l’employeur (art. L. 611-7 CPI).'],
  ['La demande provisoire de brevet doit être régularisée :', ['Dans le mois', 'Dans l’année', 'Dans les 20 ans'], [1], 'Elle permet de prendre date avec une description, mais doit être complétée dans l’année (art. R. 612-3-1 et s. CPI). Une amélioration absente de la description ne profite pas de cette date.'],
  ['Quel tribunal connaît des actions relatives aux brevets en France ?', ['Tout tribunal judiciaire', 'Le tribunal judiciaire de Paris, seul compétent', 'Le tribunal de commerce du lieu du défendeur'], [1], 'La compétence est concentrée à Paris en raison de la technicité de la matière.'],
]);

/* ---------- Série de questions de cours ---------- */
E.exo('question', 'question-pi-plus-serie', 'Série de questions : la vie de la marque et du brevet', 'pi-naissance-perte', 75,
`Réponds successivement aux cinq questions. Compte environ 15 minutes par question.
- **1.** Distingue le caractère usuel et le caractère descriptif d’un signe.
- **2.** Qu’est-ce qu’un usage sérieux de la marque, et qui doit le prouver ?
- **3.** Explique la dégénérescence de la marque et la manière de l’éviter.
- **4.** Distingue la nouveauté et l’activité inventive.
- **5.** Pourquoi une forme technique ne peut-elle pas devenir une marque ? Quels enjeux cette règle protège-t-elle ?`,
[
  ['1. Usuel et descriptif', `Les deux notions empêchent de s’approprier un signe qui doit rester libre, mais elles ne visent pas la même chose.
- **Usuel** (art. L. 711-2 4° CPI) : le signe est un terme courant du langage ou des habitudes loyales et constantes du commerce. Exemple : « lampe » pour des luminaires. L’objectif est de ne pas priver les concurrents des mots dont ils ont besoin.
- **Descriptif** (art. L. 711-2 3° CPI) : le signe désigne une caractéristique du produit : espèce, qualité, quantité, destination, valeur, provenance, époque. Exemple : « CacaoPur » pour du chocolat, ou « Giant » pour un produit de grande taille (Cass. com., 9 juin 2021).
Point commun : l’appréciation se fait au jour du dépôt, du point de vue du public pertinent, et la nullité ne frappe que le signe composé **exclusivement** de tels éléments. Pour un mot étranger, on recherche si le public visé le comprend (Rent a car, 2021).
! Une marque n’a pas à être originale : il suffit qu’elle soit distinctive. Un élément graphique ou une orthographe particulière peut sauver le signe.`],
  ['2. L’usage sérieux', `L’article L. 714-5 CPI prononce la déchéance du titulaire qui, sans juste motif, n’a pas fait un usage sérieux de sa marque pendant cinq ans sans interruption.
- **Définition** : une utilisation commerciale réelle, qui met le signe en contact avec le public visé. La publicité seule ou des préparatifs ne suffisent pas. Une petite quantité peut suffire pour des produits de luxe.
- **À titre de marque** : l’usage comme simple nom commercial ou enseigne ne suffit pas.
- **Assimilés** : l’usage par un licencié autorisé, l’usage sous une forme modifiée qui n’altère pas le caractère distinctif (Monsieur Store, CA Lyon, 2024), l’apposition pour l’exportation.
- **Preuve** : c’est au titulaire de prouver l’usage, par tous moyens, car on ne peut pas prouver un fait négatif.
La déchéance peut être partielle : elle frappe les produits non exploités (Big Mac pour le poulet, VISA pour l’imprimerie).`],
  ['3. La dégénérescence', `Selon l’article L. 714-6 CPI, le titulaire encourt la déchéance lorsque sa marque est devenue, **de son fait**, la désignation usuelle du produit dans le commerce.
- **Constat** : la marque a perdu sa capacité à indiquer une origine (Frigidaire, Pina Colada).
- **Condition décisive** : l’inaction du titulaire. Ce n’est pas la célébrité qui est sanctionnée, mais l’absence de réaction.
- **Prévention** : avertissements dans la presse, lettres aux dictionnaires, actions en contrefaçon, veille (Caddie, Canson).
Le droit français retient ainsi une approche subjective, centrée sur le comportement du titulaire.`],
  ['4. Nouveauté et activité inventive', `Ces deux conditions de brevetabilité se succèdent.
- **Nouveauté** : l’invention ne doit pas être comprise dans l’état de la technique, c’est-à-dire tout ce qui a été rendu accessible au public avant le dépôt. L’antériorité doit être certaine, suffisante et de toutes pièces : on compare à l’identique, document par document. Une divulgation de l’inventeur détruit aussi la nouveauté.
- **Activité inventive** : l’invention ne doit pas découler de manière évidente de l’état de la technique pour l’homme du métier. On peut alors combiner plusieurs documents. L’OEB utilise l’approche problème / solution.
Une invention peut donc être nouvelle sans être inventive, si elle n’est qu’une combinaison évidente de solutions connues.`],
  ['5. La forme technique et la marque', `L’article L. 711-2 5° CPI refuse les signes constitués exclusivement par une forme imposée par la nature du produit, nécessaire à un résultat technique ou conférant une valeur substantielle au produit.
- **Pourquoi** : la marque peut durer indéfiniment par renouvellements de dix ans, alors que le brevet est limité à vingt ans. Admettre la forme technique comme marque permettrait de prolonger sans fin un monopole technique.
- **Enjeu** : protéger la libre concurrence. Une solution tombée dans le domaine public doit pouvoir être utilisée par tous (brique Lego, Rubik’s Cube, ou la couleur dans l’affaire Ceramtec).
- **Conséquence** : chaque titre garde sa fonction. Le brevet récompense l’innovation pour un temps ; la marque garantit une origine commerciale.`],
],
[['Exactitude des définitions et des textes', 6], ['Conditions et preuve bien présentées', 5], ['Distinctions clairement établies', 5], ['Exemples tirés du cours', 4]]);

/* ---------- Examen blanc ---------- */
E.exo('question', 'examen-blanc-pi', 'Examen blanc : propriété industrielle', 'pi-validite', 180,
`**Durée indicative : 3 heures.**
**Première partie : questions de connaissances (10 points, environ 1 h 15).**
- **1.** Définis la marque et présente ses fonctions. (3 points)
- **2.** Présente la procédure d’opposition à une demande de marque. (3 points)
- **3.** Distingue l’invention de mission et l’invention hors mission attribuable. (4 points)
**Seconde partie : sujet de réflexion (10 points, environ 1 h 45).**
« La marque : un monopole perpétuel au service de la concurrence ? »
! Pour la réflexion, une introduction avec une problématique et un plan en deux parties sont attendus. Ce n’est pas une question de cours : il faut construire une argumentation.`,
[
  ['Question 1 : la marque et ses fonctions', `**Définition.** Selon l’article L. 711-1 CPI, la marque est un signe servant à distinguer les produits ou services d’une personne de ceux d’autres personnes. Le signe doit pouvoir être représenté dans le registre de manière claire et précise.
**Fonctions.** Le cours en retient deux :
- **individualiser** le produit ou le service parmi ceux des concurrents ;
- **garantir l’origine commerciale** : le consommateur sait qui répond du produit.
**Éléments valorisés** : la diversité des signes (nominaux, figuratifs, sonores, couleurs avec un code reconnu) ; la justification du monopole par la protection du consommateur et des professionnels ; le caractère facultatif de la marque en droit français.`],
  ['Question 2 : l’opposition', `**Rôle.** L’INPI vérifie la validité du signe sauf sa disponibilité. L’opposition permet au titulaire d’un droit antérieur de réagir **avant** l’enregistrement.
**Délai.** Deux mois à compter de la publication de la demande (art. L. 712-4 CPI), devant le directeur général de l’INPI.
**Droits invocables** : marque antérieure, marque renommée, dénomination sociale, nom commercial, enseigne ou nom de domaine de portée non seulement locale, indication géographique, nom d’une collectivité ou d’une entité publique.
**Intérêt pratique** : procédure rapide et peu coûteuse ; environ 6 000 à 7 000 oppositions pour 90 000 dépôts selon le cours.
! Ne pas confondre avec l’opposition au brevet : neuf mois, après la délivrance.`],
  ['Question 3 : inventions de salariés', `**Invention de mission** : réalisée dans l’exécution d’un contrat comportant une mission inventive, ou d’études et recherches confiées. Elle appartient à l’employeur. Le salarié a droit à une **rémunération supplémentaire** (art. L. 611-7 CPI).
**Invention hors mission attribuable** : réalisée hors mission, mais dans le cours des fonctions, dans le domaine d’activité de l’entreprise, ou grâce à ses techniques, moyens ou données. Elle appartient au salarié, mais l’employeur peut se la faire attribuer, contre un **juste prix**.
**Invention hors mission non attribuable** : elle reste au salarié.
**Enjeu** : concilier l’investissement de l’entreprise et la reconnaissance du travail créatif du salarié. Le juste prix tient compte des apports de chacun.`],
  ['Réflexion : problématique et plan possible', `**Accroche et définitions.** Le cours présente le monopole de la marque comme « une exception tolérée à la libre concurrence ». Enregistrée pour dix ans, la marque peut être renouvelée sans limite, contrairement au brevet (vingt ans).
**Problématique possible** : comment un droit exclusif potentiellement perpétuel peut-il servir la concurrence au lieu de la fausser ?
**Plan proposé**
- **I. Un monopole justifié par la concurrence**
  - A. La garantie d’origine : permettre au consommateur de choisir et à l’entreprise de fidéliser sa clientèle (exemple Doliprane après la chute du brevet).
  - B. La lutte contre la confusion : la contrefaçon protège aussi le marché contre les signes trompeurs.
- **II. Un monopole encadré pour préserver la concurrence**
  - A. Un monopole limité dans son objet : distinctivité, interdiction des signes usuels ou descriptifs, des formes techniques et prudence sur les couleurs (Libertel, Lego, Ceramtec), principe de spécialité.
  - B. Un monopole qui se perd : déchéance pour défaut d’usage sérieux, dégénérescence, nullité pour dépôt frauduleux, forclusion par tolérance.
**Ouverture** : les marques renommées échappent au principe de spécialité ; c’est la limite la plus discutable de l’équilibre.`],
  ['Réflexion : notions à mobiliser et erreurs à éviter', `**À mobiliser** : art. L. 711-1, L. 711-2, L. 712-9 (renouvellement sans nouvel examen), L. 714-5 (déchéance), L. 714-6 (dégénérescence), L. 713-3 (renommée) ; affaires Giant, Lego, Ceramtec, Big Mac, Mont Blanc.
**Raisonnements possibles** : on peut aussi construire un plan « I. Un monopole potentiellement perpétuel / II. Un monopole sous condition d’exploitation ». L’essentiel est de montrer que la perpétuité n’est qu’apparente : la marque n’est conservée que si elle reste exploitée et distinctive.
**Erreurs fréquentes** : réciter les conditions de validité sans les relier au sujet ; confondre marque et brevet ; affirmer que la marque protège un produit en lui-même alors qu’elle protège un signe.`],
],
[['Q1 : définition et fonctions', 3], ['Q2 : opposition (délai, droits invocables, rôle)', 3], ['Q3 : régimes des inventions de salariés', 4], ['Réflexion : problématique et plan', 4], ['Réflexion : argumentation, textes et exemples', 6]]);

/* ---------- Mini-cas pratiques ---------- */
const BAR = [['Qualification des faits', 5], ['Règle applicable exacte', 6], ['Application aux faits', 6], ['Conclusion claire', 3]];
const mini = (id, titre, fiche, enonce, corrige) => E.exo('cas', id, 'Mini-cas : ' + titre, fiche, 15, enonce, corrige, BAR);

mini('mini-pi-imitation', 'Brisalys et Brizaly', 'pi-contrefacon',
`La société Ondine a enregistré la marque « Brisalys » pour des gels douche. Un concurrent lance un shampooing sous le nom « Brizaly », avec un flacon de couleur différente.
**Ondine peut-elle agir en contrefaçon ?**`,
[
  ['Qualification', 'Les signes ne sont pas identiques mais proches, et les produits (gel douche, shampooing) sont similaires : on se place sur le terrain de l’**imitation**.'],
  ['Règle', 'L’article L. 713-2 2° CPI interdit l’usage, dans la vie des affaires, d’un signe identique ou similaire pour des produits identiques ou similaires, s’il existe un **risque de confusion** dans l’esprit du public. La comparaison est globale : visuelle, phonétique et intellectuelle. Une forte proximité des produits peut compenser une différence entre les signes.'],
  ['Application', 'Visuellement, les deux mots partagent l’essentiel de leurs lettres. Phonétiquement, ils se prononcent presque de la même façon. Les produits d’hygiène sont achetés rapidement par un consommateur moyen peu attentif. La couleur du flacon ne suffit pas à écarter la confusion, car on compare les signes, pas l’emballage.'],
  ['Conclusion', 'Le risque de confusion est sérieux : Ondine peut agir en contrefaçon par imitation. Elle doit s’attendre à une demande reconventionnelle en nullité ou en déchéance de sa marque.'],
]);

mini('mini-pi-reproduction', 'Le revendeur de bonne foi', 'pi-contrefacon',
`Un commerçant vend des montres portant exactement la marque « Valmont », enregistrée pour des montres. Il affirme ignorer qu’il s’agissait de copies.
**Sa bonne foi l’empêche-t-elle d’être condamné au civil ?**`,
[
  ['Qualification', 'Signe identique, produits identiques : il s’agit d’une **reproduction** (art. L. 713-2 1° CPI).'],
  ['Règle', 'En cas de double identité, le demandeur n’a pas à prouver de risque de confusion. La bonne foi est indifférente au civil. Seul le recel de contrefaçon suppose d’avoir agi sciemment. Tous les acteurs de la chaîne peuvent être poursuivis : fabrication, importation, détention, vente.'],
  ['Application', 'Le commerçant offre à la vente des produits revêtus du signe identique. Son ignorance ne supprime pas l’atteinte à la marque.'],
  ['Conclusion', 'Sa bonne foi ne l’exonère pas : il peut être condamné au civil (cessation, dommages et intérêts). Au pénal, une poursuite pour recel supposerait de prouver qu’il connaissait l’origine des montres.'],
]);

mini('mini-pi-decheance', 'La limonade Orbelle', 'pi-naissance-perte',
`Une société a enregistré en 2017 la marque « Orbelle » pour des cosmétiques et des boissons. Elle n’a jamais vendu de boissons. En 2026, elle attaque une jeune entreprise qui commercialise une limonade « Orbelle ».
**Quelle défense conseiller à la jeune entreprise ?**`,
[
  ['Qualification', 'La marque n’est pas exploitée pour les boissons depuis plus de cinq ans après son enregistrement.'],
  ['Règle', 'Selon l’article L. 714-5 CPI, encourt la déchéance le titulaire qui n’a pas fait un usage sérieux pendant cinq ans ininterrompus, sans juste motif. La déchéance peut être partielle. C’est au titulaire de prouver l’usage. La demande se forme devant l’INPI, ou devant le tribunal judiciaire à titre reconventionnel ou par voie d’exception. Un usage repris dans les trois mois précédant la demande, alors que le titulaire savait qu’elle allait être présentée, ne la fait pas échouer.'],
  ['Application', 'Aucun usage pour les boissons n’est établi. Sauf juste motif (obstacle de fait ou de droit), la marque encourt la déchéance pour cette catégorie de produits.'],
  ['Conclusion', 'La jeune entreprise doit demander la **déchéance partielle** de « Orbelle » pour les boissons. Si elle l’obtient, l’action en contrefaçon perdra son fondement pour la limonade. La marque reste valable pour les cosmétiques.'],
]);

mini('mini-pi-tolerance', 'Six ans de silence', 'pi-complements',
`La société Aube a enregistré la marque « Solenza » pour des meubles en 2012. Depuis 2019, une autre société exploite et a enregistré la marque « Solenzo » pour des meubles. Aube le sait depuis le début mais n’a jamais réagi. Elle agit en contrefaçon en 2026.
**Son action est-elle recevable ?**`,
[
  ['Qualification', 'Une marque antérieure tolère, en connaissance de cause, l’usage d’une marque postérieure enregistrée pendant plus de cinq ans.'],
  ['Règle', 'L’usage toléré pendant cinq ans rend l’action irrecevable, sauf mauvaise foi du second déposant (art. L. 716-4-5 CPI). Tolérer suppose d’avoir connu l’usage et de l’avoir laissé continuer.'],
  ['Application', 'Aube connaît l’usage depuis 2019 et n’a rien fait pendant près de sept ans. Rien n’indique la mauvaise foi du second déposant.'],
  ['Conclusion', 'L’action est irrecevable. Aube ne pourrait réussir qu’en prouvant la mauvaise foi lors du dépôt de « Solenzo ». Leçon pratique : la veille et la réaction rapide sont indispensables.'],
]);

mini('mini-pi-reference', 'Les capsules compatibles', 'pi-complements',
`Un fabricant vend des capsules de café avec la mention « compatibles avec les machines Caféo ». Sur l’emballage, il reproduit en grand le logo de la marque Caféo, au-dessus de son propre nom écrit en petit.
**Caféo peut-elle s’y opposer ?**`,
[
  ['Qualification', 'Il y a usage de la marque d’autrui pour indiquer la destination d’un produit : on se demande si l’on reste dans la **référence nécessaire**.'],
  ['Règle', 'Un vendeur d’accessoires peut citer une marque pour indiquer la destination de ses produits, à condition que l’usage soit loyal. L’usage devient critiquable s’il donne l’impression d’une relation officielle avec le titulaire.'],
  ['Application', 'La mention écrite « compatibles avec » est utile au client. En revanche, le logo de Caféo en grand, dominant le nom du fabricant, peut laisser croire à un produit officiel. Cet usage dépasse ce qui est nécessaire.'],
  ['Conclusion', 'Caféo ne peut pas interdire la simple mention de compatibilité, mais elle peut s’opposer à l’usage de son logo dans ces conditions. Le fabricant doit se limiter à une citation sobre de la marque.'],
]);

mini('mini-pi-descriptif', 'Les biscuits Crousti', 'pi-validite',
`Une biscuiterie a enregistré la marque « Crousti » pour des biscuits croustillants. Poursuivi en contrefaçon, un concurrent soutient que la marque est nulle. La biscuiterie produit un sondage réalisé trois ans après le dépôt, selon lequel 40 % des consommateurs associent « Crousti » à ses produits.
**La marque est-elle valable ?**`,
[
  ['Qualification', 'Le signe évoque directement une qualité du produit : il peut être **descriptif**.'],
  ['Règle', 'Est nulle la marque composée exclusivement d’éléments désignant une caractéristique du produit (art. L. 711-2 3° CPI). La validité s’apprécie au jour du dépôt, du point de vue du public pertinent. Une marque peut devenir distinctive par l’usage, mais la preuve doit viser le bon public à une date pertinente.'],
  ['Application', '« Crousti » désigne pour le consommateur moyen le caractère croustillant des biscuits. Le sondage, réalisé trois ans après le dépôt, ne prouve pas la distinctivité à la date pertinente, comme dans l’affaire Giant (Cass. com., 9 juin 2021).'],
  ['Conclusion', 'La nullité est probable. La biscuiterie pourra continuer à utiliser le mot, mais sans exclusivité. Pour l’avenir, elle aurait dû choisir un signe plus arbitraire ou renforcé par des éléments graphiques.'],
]);

mini('mini-pi-forme', 'Le connecteur breveté', 'pi-signes',
`Le brevet d’une société sur un connecteur électrique vient d’expirer. Pour garder son avantage, elle dépose comme marque tridimensionnelle la forme exacte du connecteur, nécessaire à son fonctionnement.
**Cette marque est-elle valable ?**`,
[
  ['Qualification', 'Le signe est constitué exclusivement de la forme nécessaire à un résultat technique.'],
  ['Règle', 'L’article L. 711-2 5° CPI exclut les signes constitués exclusivement par une forme nécessaire à l’obtention d’un résultat technique. Une marque ne doit pas prolonger un monopole technique tombé dans le domaine public (brique Lego ; affaire Ceramtec pour une couleur).'],
  ['Application', 'La forme ne fait que produire l’effet technique de l’invention. Le brevet expiré, les concurrents doivent pouvoir reproduire la solution.'],
  ['Conclusion', 'La marque est nulle. Le dépôt pourrait même être qualifié de frauduleux, car il vise à prolonger une exclusivité au détriment des concurrents.'],
]);

mini('mini-pi-divulgation', 'La démonstration au salon', 'pi-brevet-conditions',
`Une jeune ingénieure présente son invention, un capteur d’humidité, lors d’un salon professionnel ouvert au public. Elle dépose sa demande de brevet un mois plus tard.
**Son invention est-elle encore brevetable ?**`,
[
  ['Qualification', 'L’inventrice a elle-même divulgué son invention avant le dépôt.'],
  ['Règle', 'L’invention doit être nouvelle : elle ne doit pas être comprise dans l’état de la technique, qui inclut tout ce qui a été rendu accessible au public avant le dépôt, par tout moyen. La divulgation par l’inventeur détruit aussi la nouveauté. Une demande provisoire aurait permis de prendre date avant la présentation.'],
  ['Application', 'Le salon est ouvert au public : la présentation a rendu l’invention accessible avant le dépôt. Si la démonstration permettait de comprendre l’invention, l’antériorité est certaine et suffisante.'],
  ['Conclusion', 'La nouveauté est détruite : le brevet serait nul. Le bon ordre est toujours : secret, dépôt (éventuellement provisoire), puis communication.'],
]);

mini('mini-pi-salarie', 'L’ingénieure de recherche', 'pi-brevet-obtention',
`Nadia est ingénieure au service recherche d’une entreprise. Son contrat lui confie la mise au point de nouveaux procédés de filtration. Elle invente un filtre performant. L’entreprise dépose un brevet et refuse de lui verser quoi que ce soit, car « c’est son travail ».
**Qui est titulaire du brevet ? Nadia peut-elle obtenir quelque chose ?**`,
[
  ['Qualification', 'L’invention est réalisée dans l’exécution d’un contrat comportant une mission inventive : c’est une **invention de mission**.'],
  ['Règle', 'L’invention de mission appartient à l’employeur. Le salarié a droit à une rémunération supplémentaire (art. L. 611-7 CPI).'],
  ['Application', 'L’entreprise est bien titulaire du brevet. Mais son refus de toute rémunération méconnaît le droit de Nadia.'],
  ['Conclusion', 'L’entreprise est titulaire, et Nadia peut réclamer une rémunération supplémentaire. Le salaire ordinaire ne suffit pas à l’exclure.'],
]);

mini('mini-pi-logo', 'Le logo de l’agence', 'pi-signes',
`Une start-up paie une agence de graphisme pour créer son logo, sans signer de contrat de cession. Elle dépose ensuite ce logo comme marque. Le graphiste, auteur du dessin, revendique ses droits.
**La start-up est-elle propriétaire du logo ? Quel risque pèse sur sa marque ?**`,
[
  ['Qualification', 'Le logo est une création graphique originale : il peut être protégé par le **droit d’auteur** du graphiste.'],
  ['Règle', 'Payer une prestation ne transfère pas les droits d’auteur : il faut un accord de cession. Par ailleurs, une marque ne peut porter atteinte à un droit antérieur, et le droit d’auteur figure parmi ces droits (art. L. 711-3 I CPI).'],
  ['Application', 'Sans cession, le graphiste reste titulaire des droits sur le dessin. Le dépôt de la marque reprend une œuvre sur laquelle la start-up n’a pas de droits.'],
  ['Conclusion', 'La start-up n’est pas propriétaire des droits d’auteur sur le logo. Sa marque est exposée à une action en nullité fondée sur ce droit antérieur. Elle doit régulariser au plus vite par une cession écrite.'],
]);
})();

/* Mode examen : déroulé de l’épreuve, partie par partie (corr : blocs du corrigé correspondants). */
CD.exercices.find(x => x.id === 'examen-blanc-pi').epreuve = [
  { t: 'texte', k: 'q1', court: 'Question 1', titre: 'Question 1 : la marque et ses fonctions (3 points)', consigne: '<p>Définis la marque et présente ses fonctions.</p>', corr: [0] },
  { t: 'texte', k: 'q2', court: 'Question 2', titre: 'Question 2 : l’opposition (3 points)', consigne: '<p>Présente la procédure d’opposition à une demande de marque.</p>', corr: [1] },
  { t: 'texte', k: 'q3', court: 'Question 3', titre: 'Question 3 : inventions de salariés (4 points)', consigne: '<p>Distingue l’invention de mission et l’invention hors mission attribuable.</p>', corr: [2] },
  { t: 'texte', k: 'refl', court: 'Réflexion', titre: 'Sujet de réflexion (10 points)', consigne: '<p>« La marque : un monopole perpétuel au service de la concurrence ? »</p><p>Une introduction avec une problématique et un plan en deux parties sont attendus.</p>', corr: [3, 4] },
];
