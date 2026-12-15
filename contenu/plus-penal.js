/* Droit pénal des affaires : QCM supplémentaires, série de questions et examen blanc.
   Rédigés à partir des fiches du site (penal-*). */
(() => {
const E = CD.entrainement('penal-affaires', 'Entraînement rédigé à partir des fiches du site (droit pénal des affaires)');
const V = ['Vrai', 'Faux'];

/* ---------- QCM ---------- */
E.qcm('qcm-penal-plus-biens', 'Vol, escroquerie, abus de confiance', 'penal-vol', 12, [
  ['Selon la définition de 1837 (arrêt Baudet), la soustraction consiste à :', ['Prendre, enlever, ravir', 'Tromper pour obtenir une remise', 'Détourner une chose remise'], [0], 'La soustraction est d’abord un geste matériel d’appréhension. La jurisprudence l’a ensuite élargie, jusqu’au téléchargement de données (2015).'],
  ['Peut-on voler un immeuble ?', ['Oui, comme tout bien', 'Non, sauf les éléments détachés du sol', 'Oui depuis 2016'], [1], 'Le vol suppose une chose mobilière. 2016 concerne l’escroquerie, qui peut porter sur un immeuble.'],
  ['Le salarié qui emporte des documents de l’entreprise peut échapper à la condamnation pour vol si :', ['Il les a trouvés dans une poubelle', 'Ils sont strictement nécessaires à sa défense dans un litige avec l’employeur', 'Il les rend dans le mois'], [1], 'La jurisprudence admet ce fait justificatif lorsque les documents sont strictement nécessaires à l’exercice des droits de la défense du salarié.'],
  ['L’immunité familiale en matière de vol s’applique aux partenaires de PACS.', V, [1], 'L’immunité vise les époux et la ligne directe, avec des exceptions. Le cours met en garde contre son extension au PACS.'],
  ['Un simple mensonge, sans aucun élément extérieur, constitue-t-il une manœuvre frauduleuse ?', ['Oui, s’il est grave', 'Non : il faut un mensonge appuyé par un élément extérieur', 'Oui, si la victime a perdu de l’argent'], [1], 'Mensonge + élément extérieur (document, tiers, mise en scène) = manœuvre. Le faux nom, la fausse qualité ou l’abus d’une qualité vraie sont les autres procédés.'],
  ['Dans l’escroquerie, quel est l’ordre chronologique ?', ['Remise, puis tromperie', 'Tromperie, puis remise provoquée par elle', 'L’ordre est indifférent'], [1], 'La tromperie doit précéder et déterminer la remise. Si la remise est régulière puis suivie d’un détournement, on pense à l’abus de confiance.'],
  ['Quel est l’élément préalable de l’abus de confiance ?', ['Une remise à titre précaire', 'Une soustraction', 'Un contrat de dépôt obligatoirement'], [0], 'Depuis 1994, il n’existe plus de liste de contrats : il suffit d’une remise à charge de rendre, de représenter ou de faire un usage déterminé. La propriété ne doit pas être transférée.'],
  ['Un artisan dépense un acompte reçu pour des travaux jamais réalisés. Abus de confiance ?', ['Oui, toujours', 'En principe non : l’acompte est remis en pleine propriété', 'Oui, si le client est un consommateur'], [1], 'L’acompte transfère la propriété des fonds. Le client dispose d’une action civile, voire d’autres qualifications si une tromperie a précédé la remise.'],
  ['Depuis quand l’abus de confiance peut-il porter sur un immeuble ?', ['1994', '2016', '13 mars 2024'], [2], 'La Cour de cassation l’admet depuis le 13 mars 2024. L’extension à l’escroquerie date de 2016.'],
]);

E.qcm('qcm-penal-plus-probite', 'Corruption, trafic d’influence, prise illégale d’intérêts', 'penal-corruption', 12, [
  ['Qui commet la corruption passive ?', ['Celui qui a pris l’initiative', 'Celui qui détient le pouvoir et sollicite ou agrée un avantage', 'Celui qui verse l’argent'], [1], 'La distinction tient à la place dans le pacte, pas à l’initiative. Un agent qui réclame de l’argent commet une corruption passive.'],
  ['Le refus de l’agent public empêche la condamnation de celui qui lui a proposé l’argent.', V, [1], 'Corruption active et passive sont deux délits autonomes. La seule proposition consomme l’infraction, ce qui rend la tentative inutile.'],
  ['Depuis la loi du 30 juin 2000, le pacte de corruption :', ['Doit précéder l’acte', 'Peut intervenir à tout moment, même après l’acte', 'Doit être écrit'], [1], 'Le « remerciement » versé après coup peut suffire. Il n’est plus nécessaire de prouver un pacte antérieur.'],
  ['Quelle est la peine de la corruption dans le secteur privé ?', ['3 ans et 45 000 €', '5 ans et 500 000 €, ou le double du produit', '10 ans et 1 000 000 €'], [1], 'Secteur privé : 5 ans et 500 000 € (art. 445-1 et 445-2 CP). Secteur public : 10 ans et 1 000 000 €, ou le double du produit.'],
  ['Le trafic d’influence suppose :', ['Deux personnes', 'Trois personnes : le bénéficiaire, l’intermédiaire qui vend son influence et le décideur visé', 'Une influence réelle'], [1], 'L’influence peut être réelle ou supposée. Le décideur ignore en principe le pacte : c’est sa présence dans le pacte qui distingue la corruption.'],
  ['Quelle affaire est à l’origine du délit de trafic d’influence ?', ['L’affaire Cahuzac', 'L’affaire Wilson, dite des décorations', 'L’affaire Carignon'], [1], 'Le gendre du président Grévy monnayait son influence pour l’obtention de décorations.'],
  ['Depuis la loi du 22 décembre 2025, la prise illégale d’intérêts exige :', ['Un enrichissement personnel', 'Un intérêt de nature à altérer l’impartialité, et une action en connaissance de cause', 'Un vote effectif de l’élu'], [1], 'La réforme resserre le délit. L’enrichissement personnel n’est pas exigé.'],
  ['Un élu ne vote pas la délibération mais reste présent et influent. Selon l’arrêt du 9 février 2005 :', ['Il échappe à toute poursuite', 'L’attitude de retrait n’efface pas l’ingérence si l’influence demeure', 'Seul le maire peut être poursuivi'], [1], 'Ne pas voter ne suffit pas toujours : il faut un vrai retrait de toute participation.'],
  ['Le favoritisme consiste à :', ['Recevoir un cadeau', 'Procurer un avantage injustifié en violant les règles de la commande publique', 'Monnayer une influence'], [1], 'Article 432-14 CP. Peine : 2 ans et 200 000 €, ou le double du produit. L’entreprise qui en profite peut être receleuse.'],
]);

E.qcm('qcm-penal-plus-patrimoine', 'Recel, blanchiment, abus de biens sociaux', 'penal-abus-biens-sociaux', 12, [
  ['Le recel peut-il porter sur le produit d’une contravention ?', ['Oui', 'Non : il faut un crime ou un délit d’origine', 'Seulement en matière fiscale'], [1], 'Le recel est une infraction de conséquence : le bien doit provenir d’un crime ou d’un délit. Il n’est pas nécessaire que l’auteur d’origine soit connu ou condamné.'],
  ['L’auteur d’un vol peut être receleur du bien qu’il a volé.', V, [1], 'Voleur et receleur du même bien sont des qualités incompatibles. En revanche, l’auto-blanchiment est punissable.'],
  ['Quel arrêt admet l’auto-blanchiment ?', ['Crim., 14 janvier 2004', 'Crim., 4 février 1985', 'Crim., 27 octobre 1997'], [0], 'L’alinéa 2 de l’article 324-1 n’exige pas que le concours soit apporté à autrui. 1985 est l’arrêt Rozenblum, 1997 l’arrêt Carignon.'],
  ['Les trois opérations de l’alinéa 2 de l’article 324-1 CP sont :', ['Placement, dissimulation, conversion', 'Détention, profit, transport', 'Vente, location, prêt'], [0], 'L’alinéa 1 vise la justification mensongère de l’origine des biens. L’alinéa 2 vise le concours au placement, à la dissimulation ou à la conversion.'],
  ['La tentative de blanchiment est punissable.', V, [0], 'Article 324-6 CP. C’est une différence avec le recel.'],
  ['Le gérant d’une société civile immobilière utilise les fonds sociaux pour ses vacances. Quelle qualification chercher ?', ['L’abus de biens sociaux', 'L’abus de confiance', 'La banqueroute'], [1], 'L’abus de biens sociaux ne vise que les sociétés désignées par la loi (SARL, SA, SAS, SCA). Pour une SCI ou une association, l’abus de confiance prend le relais.'],
  ['L’accord unanime des associés empêche la poursuite pour abus de biens sociaux.', V, [1], 'La société est une personne distincte, et ses créanciers comptent sur son patrimoine : les associés ne peuvent pas autoriser le délit.'],
  ['Quelles sont les conditions de l’arrêt Rozenblum ? (plusieurs réponses)', ['Un groupe réel avec une politique commune', 'Une contrepartie ou un équilibre', 'Une charge ne dépassant pas les possibilités de la société', 'L’accord des associés minoritaires'], [0, 1, 2], 'Ces trois conditions permettent de justifier une aide entre sociétés du groupe. La politique de groupe doit exister avant l’aide.'],
  ['Après la cessation des paiements et l’ouverture d’une procédure collective, le détournement d’actif par le dirigeant relève :', ['De l’abus de biens sociaux', 'De la banqueroute', 'Du vol'], [1], 'Avant la cessation des paiements, on retient l’abus de biens sociaux. Après, si une procédure est ouverte, la banqueroute (art. L. 654-1 et s. C. com.).'],
]);

/* ---------- Série de questions de cours ---------- */
E.exo('question', 'question-penal-plus-serie', 'Série de questions : choisir la bonne qualification', 'penal-methode', 75,
`Réponds successivement aux quatre questions, en expliquant ton raisonnement. Compte environ 15 à 20 minutes par question.
- **1.** Pourquoi le droit pénal des affaires met-il à l’épreuve le principe d’interprétation stricte ?
- **2.** Distingue l’abus de biens sociaux et l’abus de confiance.
- **3.** Le recel et le blanchiment peuvent-ils être retenus pour le même argent ?
- **4.** Quels sont les avantages et les limites de la CJIP pour une entreprise ?`,
[
  ['1. L’interprétation stricte à l’épreuve', `Le principe de légalité impose que l’infraction et la peine soient prévues par un texte, interprété strictement (art. 111-4 CP). Le citoyen doit savoir à l’avance ce qui est interdit.
Or les techniques des affaires évoluent plus vite que les textes : photocopie, données, cryptoactifs. Les juges donnent alors un sens large à des mots anciens :
- la **soustraction**, d’abord « prendre, enlever, ravir » (1837), s’étend au téléchargement de données (2015) ;
- l’abus de confiance et l’escroquerie s’ouvrent aux **immeubles** (2016 pour l’escroquerie, 2024 pour l’abus de confiance) ;
- le **temps de travail** peut être détourné (2013).
Le fil conducteur est donc : jusqu’où adapter un texte sans créer une infraction nouvelle ? Une bonne copie montre que l’adaptation est admise tant qu’elle reste dans le sens du texte.`],
  ['2. Abus de biens sociaux et abus de confiance', `**Domaine.** L’abus de biens sociaux ne vise que certaines sociétés commerciales (SARL : art. L. 241-3 C. com. ; SA : L. 242-6 ; renvois pour la SAS et la SCA). Pour une société civile, une association ou une société étrangère non visée, on retient l’abus de confiance.
**Éléments.** L’abus de biens sociaux suppose un usage des biens, du crédit, des pouvoirs ou des voix, contraire à l’intérêt social, dans un intérêt personnel et de mauvaise foi. L’abus de confiance suppose une remise précaire, puis un détournement.
**Portée.** L’abus de biens sociaux est plus large : un simple usage temporaire, une abstention ou l’exposition à un risque anormal suffit. Les fonds prélevés de façon occulte sont présumés utilisés dans un intérêt personnel.
**Peines.** 5 ans et 375 000 € pour l’abus de biens sociaux.`],
  ['3. Recel et blanchiment', `**Recel** : détenir le bien ou profiter du produit d’un crime ou d’un délit, en connaissant son origine. Le bien garde son origine. L’auteur de l’infraction d’origine ne peut pas être receleur de son propre bien.
**Blanchiment** : faciliter la justification mensongère de l’origine (al. 1) ou apporter un concours à un placement, une dissimulation ou une conversion (al. 2). L’auto-blanchiment est punissable (Crim., 14 janv. 2004) et la tentative aussi.
**Cumul.** Oui, pour des faits distincts : celui qui détient de l’argent volé puis l’investit dans un restaurant commet un recel par la détention et un blanchiment par la conversion. Il faut vérifier que chaque qualification repose sur des faits différents, pour respecter le principe non bis in idem.`],
  ['4. La CJIP', `**Définition.** Créée par la loi Sapin II du 9 décembre 2016 (art. 41-1-2 CPP), c’est une alternative aux poursuites réservée aux personnes morales, pour la corruption, le trafic d’influence, la fraude fiscale, leur blanchiment et certaines atteintes à l’environnement.
**Avantages** : pas de déclaration de culpabilité, donc maintien de l’accès aux marchés publics ; rapidité et prévisibilité ; validation par un juge en audience publique ; rétractation possible pendant dix jours.
**Limites** : amende d’intérêt public jusqu’à 30 % du chiffre d’affaires moyen des trois derniers exercices ; programme de conformité éventuel ; publicité des faits ; les dirigeants et salariés restent poursuivables, et la coopération de l’entreprise peut fournir des preuves contre eux.
**Critique** : une procédure fermée aux personnes physiques, que certains qualifient de justice à deux vitesses.`],
],
[['Textes et définitions exacts', 6], ['Distinctions bien établies', 6], ['Exemples et jurisprudence', 4], ['Clarté du raisonnement', 4]]);

/* ---------- Examen blanc ---------- */
E.exo('question', 'examen-blanc-penal', 'Examen blanc : droit pénal des affaires', 'penal-introduction', 120,
`**Durée indicative : 2 heures.**
**Première partie : questions de connaissances (10 points, environ 50 minutes).**
- **1.** Quels sont les éléments constitutifs de l’escroquerie ? (5 points)
- **2.** Distingue la corruption et le trafic d’influence. (5 points)
**Seconde partie : sujet de réflexion (10 points, environ 1 h 10).**
« Le droit pénal est-il encore l’outil principal de la régulation de la vie des affaires ? »
! La réflexion attend une problématique et un plan argumenté, et non une récitation du cours.`,
[
  ['Question 1 : l’escroquerie', `**Plan type** : élément légal, matériel, moral, répression.
- **Procédés** : usage d’un faux nom ou d’une fausse qualité, abus d’une qualité vraie, ou manœuvres frauduleuses. Un simple mensonge ne suffit pas : il faut un élément extérieur (document, tiers, mise en scène).
- **Remise** : la tromperie doit précéder et déterminer la remise de fonds, de valeurs, d’un bien quelconque, d’un service ou d’un acte. Depuis 2016, un immeuble peut être escroqué.
- **Préjudice** : il est exigé, mais peut être moral ; la perte d’argent n’est pas une condition absolue.
- **Élément moral** : la conscience de tromper pour obtenir la remise.
- **Comparaison utile** : dans l’abus de confiance, la remise est régulière et le détournement vient après.`],
  ['Question 2 : corruption et trafic d’influence', `**Corruption** : un commerce de la fonction. Celui qui détient le pouvoir (corruption passive) sollicite ou agrée un avantage pour accomplir, retarder ou refuser un acte de sa fonction ; celui qui veut la décision (corruption active) le propose ou cède. Deux délits autonomes ; la proposition suffit ; depuis 2000, le pacte peut suivre l’acte.
**Trafic d’influence** : un schéma à trois. L’intermédiaire vend une influence, réelle ou supposée, auprès d’un décideur qui, en principe, ignore le pacte. Issu de l’affaire Wilson.
**Critère** : la présence du décideur dans le pacte. Un intermédiaire peut aussi intervenir dans une corruption indirecte : il ne faut donc pas s’arrêter au nombre de personnes, mais à ce qui est vendu (un acte de la fonction ou une influence).`],
  ['Réflexion : problématique et plan possible', `**Constat de départ** : le droit pénal des affaires est éclaté, technique et sévère (amendes fortes, peines complémentaires). Mais d’autres outils se sont développés : sanctions des autorités de régulation, justice négociée, prévention par la conformité.
**Problématique** : la répression pénale classique reste-t-elle au centre, ou devient-elle un outil parmi d’autres, voire de dernier recours ?
**Plan proposé**
- **I. Un droit pénal toujours central**
  - A. Des incriminations adaptées aux affaires : interprétation large de la soustraction, des biens, du temps de travail ; abus de biens sociaux ; corruption et blanchiment.
  - B. Des moyens renforcés : JIRS (2004), parquet national financier (2013), peines complémentaires redoutées.
- **II. Un droit pénal concurrencé et transformé**
  - A. La concurrence des autorités de régulation : AMF, ACPR, Autorité de la concurrence ; non bis in idem (Grande Stevens, EADS) et aiguillage de 2016.
  - B. La négociation et la prévention : CJIP de la loi Sapin II, programmes de conformité, déclarations de soupçon à TRACFIN.
**Conclusion** : le droit pénal ne disparaît pas, il change de fonction : il menace pour inciter à négocier et à prévenir.`],
  ['Réflexion : notions à mobiliser et erreurs à éviter', `**À mobiliser** : art. 111-4 CP ; loi du 9 mars 2004 (JIRS) ; loi du 6 décembre 2013 (PNF) ; loi du 21 juin 2016 (aiguillage AMF / parquet) ; loi Sapin II et art. 41-1-2 CPP ; CEDH, Grande Stevens c. Italie, 2014 ; Cons. const., 18 mars 2015.
**Raisonnements possibles** : on peut aussi opposer « une répression efficace » et « une répression contestée » (justice à deux vitesses, droits de la défense des dirigeants après une CJIP).
**Erreurs fréquentes** : présenter la CJIP comme une condamnation ; dire que l’AMF est une autorité administrative indépendante (c’est une autorité publique indépendante) ; réciter les infractions une à une sans les relier au sujet.`],
],
[['Q1 : éléments de l’escroquerie', 5], ['Q2 : distinction exacte', 5], ['Réflexion : problématique et plan', 4], ['Réflexion : argumentation et références', 6]]);
})();

/* Mode examen : déroulé de l’épreuve, partie par partie (corr : blocs du corrigé correspondants). */
CD.exercices.find(x => x.id === 'examen-blanc-penal').epreuve = [
  { t: 'texte', k: 'q1', court: 'Question 1', titre: 'Question 1 : l’escroquerie (5 points)', consigne: '<p>Quels sont les éléments constitutifs de l’escroquerie ?</p>', corr: [0] },
  { t: 'texte', k: 'q2', court: 'Question 2', titre: 'Question 2 : corruption et trafic d’influence (5 points)', consigne: '<p>Distingue la corruption et le trafic d’influence.</p>', corr: [1] },
  { t: 'texte', k: 'refl', court: 'Réflexion', titre: 'Sujet de réflexion (10 points)', consigne: '<p>« Le droit pénal est-il encore l’outil principal de la régulation de la vie des affaires ? »</p><p>Une problématique et un plan argumenté sont attendus, et non une récitation du cours.</p>', corr: [2, 3] },
];
