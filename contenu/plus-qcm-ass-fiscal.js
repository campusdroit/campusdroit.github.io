/* Assurances et droit fiscal de l’entreprise : QCM supplémentaires, rédigés à partir des fiches du site. */
(() => {
const V = ['Vrai', 'Faux'];

/* ---------- Assurances ---------- */
{
const E = CD.entrainement('assurances', 'Entraînement rédigé à partir des fiches du site (droit des assurances)');
E.qcm('qcm-ass-plus-acteurs', 'Origines et acteurs de l’assurance', 'ass-intervenants', 8, [
  ['Pourquoi le prêt à la grosse aventure n’est-il pas encore une assurance moderne ?', ['Il ne transfère aucun risque', 'Il n’y a ni groupe d’assurés ni calcul statistique', 'Il est interdit'], [1], 'L’assurance moderne repose sur la mutualisation : réunir beaucoup de risques semblables pour prévoir leur fréquence.'],
  ['De qui l’agent général est-il mandataire ?', ['De l’assuré', 'De l’entreprise d’assurance', 'De l’ACPR'], [1], 'Le courtier, lui, agit pour l’assuré.'],
  ['Dans une société d’assurance mutuelle, l’adhérent est :', ['Actionnaire', 'À la fois assuré et sociétaire', 'Simple client'], [1], 'Pas de capital social ni de but lucratif, à la différence de la société anonyme.'],
  ['Dans l’assurance pour compte, qui paie la prime ?', ['L’assuré', 'Le souscripteur', 'Le bénéficiaire'], [1], 'Souscripteur, assuré et bénéficiaire sont trois qualités distinctes.'],
  ['Quelle autorité contrôle le secteur de l’assurance ?', ['L’AMF', 'L’ACPR', 'Le Bureau central de tarification'], [1], 'Elle protège les clients et la stabilité financière (art. L. 612-1 CMF).'],
  ['L’obligation d’assurance automobile protège autant la victime que l’assuré.', V, [0], 'L’essor de la responsabilité a rendu la garantie nécessaire aux responsables, et l’obligation garantit l’indemnisation des victimes.'],
]);
E.qcm('qcm-ass-plus-europe', 'L’assurance dans l’Union européenne', 'ass-europe', 8, [
  ['Que permet la licence unique (1992) ?', ['Exercer dans toute l’Union avec l’agrément de l’État d’origine', 'Créer un contrat d’assurance européen', 'Se passer de tout contrôle'], [0], 'Le contrôle financier appartient à l’État d’origine.'],
  ['Quel critère distingue la liberté d’établissement de la libre prestation de services ?', ['La nationalité de l’assureur', 'Une présence stable et continue dans l’autre État', 'Le montant des primes'], [1], 'En libre prestation de services, le contrat est conclu à distance depuis l’État d’origine.'],
  ['Pour s’établir dans un autre État, une filiale est indispensable.', V, [1], 'Une succursale ou un représentant permanent soumis à l’assureur peut suffire.'],
  ['Quel article du TFUE fonde la liberté d’établissement ?', ['Art. 49', 'Art. 59', 'Art. 101'], [0], 'Citer l’art. 59 pour l’établissement est un piège relevé par la fiche.'],
  ['Le droit du contrat d’assurance a été unifié au niveau européen.', V, [1], 'Les directives organisent l’activité et le contrôle ; le contrat reste largement national, Rome I désignant la loi applicable.'],
  ['Que conserve l’État où se situe le risque ?', ['Le contrôle financier', 'Ses règles d’intérêt général', 'L’agrément'], [1], ''],
]);
E.qcm('qcm-ass-plus-classer', 'Classer les assurances', 'ass-classifications', 8, [
  ['Un tableau de 10 000 € est assuré deux fois. Après sa destruction, l’assuré peut recevoir :', ['20 000 €', '10 000 € au plus', 'Rien'], [1], 'Principe indemnitaire (art. L. 121-1) : l’indemnité ne peut pas enrichir l’assuré.'],
  ['Le principe indemnitaire s’applique à toute assurance-vie.', V, [1], 'La vie n’a pas de valeur de marché : le capital est fixé librement et les contrats peuvent se cumuler.'],
  ['Que couvre l’assurance de responsabilité ?', ['La perte d’un bien de l’assuré', 'La dette de l’assuré envers un tiers', 'Un capital forfaitaire'], [1], 'Son bénéficiaire économique est la victime.'],
  ['La distinction entre assurances de dommages et de personnes commande : (plusieurs réponses)', ['La subrogation', 'Le cumul de contrats', 'Le calcul de l’indemnité', 'La nationalité de l’assureur'], [0, 1, 2], ''],
  ['Quelle est la technique habituelle de l’assurance-vie ?', ['La répartition', 'La capitalisation', 'La compensation'], [1], ''],
  ['Pour les grands risques, la liberté contractuelle est :', ['Réduite', 'Accrue', 'Identique'], [1], 'L’agrément est donné par branche ; nature juridique et branche d’agrément ne se confondent pas.'],
]);
E.qcm('qcm-ass-plus-faute', 'Faute de l’assuré et fait d’autrui', 'ass-exclusions-legales', 8, [
  ['Une imprudence grave de l’assuré enlève-t-elle à elle seule la garantie ?', ['Oui', 'Non', 'Seulement en assurance de responsabilité'], [1], 'Art. L. 113-1, al. 1 : couvrir les fautes est le cœur de l’assurance de responsabilité.'],
  ['La faute intentionnelle suppose que l’assuré a voulu :', ['L’acte seulement', 'Le dommage tel qu’il est survenu', 'Un dommage quelconque'], [1], 'Règle d’ordre public ; la faute doit être personnelle et l’assureur la prouve.'],
  ['La faute dolosive exige que l’assuré ait voulu le dommage.', V, [1], 'Il suffit qu’il sache que son acte délibéré rend le dommage inéluctable : l’aléa disparaît.'],
  ['Selon l’article L. 121-2, la gravité de la faute des personnes dont l’assuré répond :', ['Exclut la garantie', 'Est indifférente', 'Réduit l’indemnité'], [1], 'La faute d’autrui reste garantie, même grave.'],
  ['Qui prouve qu’un dommage résulte d’une émeute ?', ['L’assuré', 'L’assureur', 'La victime'], [1], 'Pour la guerre étrangère, la preuve pèse au contraire sur l’assuré.'],
]);
E.qcm('qcm-ass-plus-loi', 'La loi applicable au contrat d’assurance', 'ass-loi-applicable', 8, [
  ['Rome I s’applique aux contrats conclus depuis le :', ['17 décembre 2009', '1er janvier 2016', '10 janvier 2015'], [0], 'Son article 7 vise les contrats d’assurance, avec des exclusions.'],
  ['La réassurance relève de l’article 7 de Rome I.', V, [1], 'Contrat entre professionnels, sans partie faible : on revient aux art. 3 et 4.'],
  ['Pour un grand risque sans choix de loi, on applique :', ['La loi du risque', 'La loi de la résidence habituelle de l’assureur, sauf lien plus étroit', 'La loi du preneur'], [1], ''],
  ['Pour un risque de masse situé dans l’Union, sans choix, on applique :', ['La loi de l’État du risque', 'La loi de l’assureur', 'La loi du for'], [0], 'Le choix est limité pour ces risques.'],
  ['Pour un véhicule, le lieu du risque est :', ['Le domicile du conducteur', 'L’État d’immatriculation', 'Le lieu de l’accident'], [1], 'Immeuble : lieu de situation ; contrat de voyage de courte durée : lieu de souscription ; autres cas : résidence habituelle du preneur.'],
  ['Selon Prüller-Frey, la victime peut exercer l’action directe :', ['Seulement si la loi du contrat la prévoit', 'Si la loi du délit ou celle du contrat la prévoit', 'Jamais en matière internationale'], [1], ''],
]);
E.qcm('qcm-ass-plus-perte', 'L’assurance de perte d’exploitation', 'ass-perte-exploitation', 8, [
  ['Que compense l’assurance de perte d’exploitation ?', ['La valeur de la machine détruite', 'La perte financière due à l’arrêt ou au ralentissement de l’activité', 'Tout le chiffre d’affaires perdu'], [1], 'Elle vise la marge brute et certains frais supplémentaires, non le chiffre d’affaires entier.'],
  ['La formule soustractive de la marge brute est :', ['Produits d’exploitation − charges variables', 'Chiffre d’affaires − impôts', 'Charges fixes + bénéfice'], [0], 'La définition du contrat peut différer de la marge brute comptable.'],
  ['Le principe indemnitaire s’applique à cette assurance.', V, [0], 'L’entreprise ne doit pas gagner plus grâce au sinistre.'],
  ['Pourquoi les assureurs résistent-ils à garantir les pertes sans dommage matériel ?', ['Elles sont illégales', 'Un même événement peut frapper des milliers d’entreprises à la fois', 'Elles ne sont pas chiffrables'], [1], 'La mutualisation suppose que les sinistres ne surviennent pas tous ensemble.'],
  ['La période d’indemnisation s’arrête obligatoirement à la fin du contrat.', V, [1], ''],
]);
E.qcm('qcm-ass-plus-sante', 'La responsabilité professionnelle en santé', 'ass-sante', 8, [
  ['L’assurance de responsabilité des professionnels de santé est :', ['Facultative', 'Obligatoire (art. L. 1142-2 C. santé publ.)', 'Réservée aux établissements'], [1], 'Elle protège d’abord le patient.'],
  ['Si les assureurs refusent un professionnel, qui peut intervenir ?', ['L’ACPR', 'Le Bureau central de tarification', 'L’Ordre des médecins'], [1], 'Il ne vend pas d’assurance : il fixe la prime à laquelle un assureur doit accepter le risque.'],
  ['Un médecin déclare une activité de consultation et pratique de la chirurgie esthétique. L’assureur peut soutenir :', ['Que l’objet de la garantie n’est pas rempli', 'Que le contrat est nul pour fraude', 'Rien, l’obligation couvre tous les actes'], [0], 'L’activité déclarée est décisive.'],
  ['En responsabilité médicale, la garantie est déclenchée par :', ['La date de la consultation', 'La réclamation', 'La date du dommage'], [1], 'Selon l’arrêt de 2008, le contrat prioritaire est celui en vigueur lors de la première réclamation.'],
  ['Un praticien libéral exerçant en clinique est couvert par l’assurance de l’établissement.', V, [1], 'L’établissement couvre ses préposés ; le libéral doit avoir sa propre assurance.'],
]);
}

/* ---------- Droit fiscal de l’entreprise ---------- */
{
const E = CD.entrainement('fiscal-1', 'Entraînement rédigé à partir des fiches du site (droit fiscal de l’entreprise)');
E.qcm('qcm-fiscal-plus-cedules', 'Les cédules de l’impôt sur le revenu', 'fiscal-cedules', 8, [
  ['Quel est le rôle des cédules ?', ['Fixer le taux unique de l’impôt', 'Classer chaque revenu pour calculer son net, avant de les additionner', 'Désigner le service des impôts compétent'], [1], 'Art. 1 A CGI : séparation, puis réunion dans le revenu global.'],
  ['Cédule d’un médecin libéral ?', ['BIC', 'BNC', 'Traitements et salaires'], [1], 'Art. 92 CGI.'],
  ['Ce qui fait le salarié, c’est :', ['Le montant de la rémunération', 'Le lien de subordination', 'La régularité du paiement'], [1], 'Le juge regarde qui fixe les horaires et donne les ordres.'],
  ['Un salarié déduit en principe ses frais :', ['Au réel obligatoirement', 'Par une déduction forfaitaire de 10 %', 'Il ne déduit rien'], [1], 'Un commerçant, lui, déduit ses charges réelles.'],
  ['Le taux global de 31,4 % sur les revenus de capitaux mobiliers se décompose en :', ['12,8 % d’impôt et 18,6 % de prélèvements sociaux', '25 % et 6,4 %', '17,2 % et 14,2 %'], [0], 'Piège : appliquer l’abattement de 40 % aux intérêts.'],
  ['La détention d’un bien produit un revenu ; sa cession produit :', ['Un revenu foncier', 'Une plus-value', 'Un BNC'], [1], ''],
]);
E.qcm('qcm-fiscal-plus-bic', 'BIC et attraction', 'fiscal-bic', 8, [
  ['L’article 34 CGI vise des bénéfices réalisés par :', ['Des personnes physiques', 'Des sociétés à l’IS', 'Des associations'], [0], 'Les sociétés à l’IS suivent un autre régime.'],
  ['Pourquoi l’article 35 vise-t-il le marchand de biens ?', ['Pour l’exonérer', 'Pour éviter qu’il prétende gérer seulement son patrimoine', 'Pour le soumettre aux BNC'], [1], ''],
  ['Un sculpteur qui crée des pièces uniques relève plutôt :', ['Des BIC', 'Des BNC', 'Des bénéfices agricoles'], [1], 'Une fabrication en série peut relever des BIC.'],
  ['L’attraction (art. 155, I CGI) suppose : (plusieurs réponses)', ['Une activité principale professionnelle', 'Une activité secondaire clairement accessoire', 'Un lien entre les deux activités', 'Un chiffre d’affaires supérieur à 1 M€'], [0, 1, 2], 'Il faut aussi que l’activité secondaire relève d’une autre catégorie.'],
  ['Quel régime s’applique en cas d’attraction ?', ['Celui de l’activité accessoire', 'Celui de l’activité principale', 'Un régime mixte'], [1], ''],
  ['Une activité qui rapporte 40 % des recettes peut facilement être présentée comme accessoire.', V, [1], 'On compare recettes, moyens et importance de chaque activité.'],
]);
E.qcm('qcm-fiscal-plus-residence', 'Le domicile fiscal et l’IR', 'fiscal-territorialite-ir', 8, [
  ['La nationalité est un critère du domicile fiscal.', V, [1], 'Un Français peut être non-résident et un étranger résident.'],
  ['Les critères de l’article 4 B sont : (plusieurs réponses)', ['Le foyer ou le lieu de séjour principal en France', 'L’activité professionnelle principale en France', 'Le centre des intérêts économiques en France', 'La nationalité française'], [0, 1, 2], 'Un seul suffit.'],
  ['Une personne séjourne 150 jours en France et moins dans chaque autre pays. Peut-elle avoir son séjour principal en France ?', ['Non, il faut plus de 183 jours', 'Oui, 183 jours n’est qu’un repère', 'Seulement avec une famille en France'], [1], ''],
  ['Deux États considèrent la même personne comme résidente. Qui les départage ?', ['Le juge français', 'La convention fiscale, par critères successifs', 'La personne, par option'], [1], 'Foyer d’habitation permanent, centre des intérêts vitaux, séjour habituel, puis nationalité.'],
  ['Quel est l’objet de l’article 155 A CGI ?', ['Imposer les dividendes étrangers', 'Éviter le détour d’une rémunération par une personne établie à l’étranger', 'Exonérer les expatriés'], [1], ''],
]);
E.qcm('qcm-fiscal-plus-territoire-is', 'La territorialité de l’IS', 'fiscal-territorialite-is', 8, [
  ['Une société de Nancy a un magasin autonome en Belgique, en perte. Cette perte réduit-elle l’IS français ?', ['Oui', 'Non : la territorialité joue dans les deux sens', 'Oui, pendant trois ans'], [1], 'Art. 209, I CGI.'],
  ['La plupart des États appliquent :', ['La territorialité', 'La mondialité', 'Aucune des deux'], [1], 'La territorialité française est une singularité.'],
  ['Pour qu’une entreprise étrangère soit imposée en France, il faut cumuler les trois critères (établissement, représentant, cycle).', V, [1], 'Les critères sont alternatifs ; une convention peut les remplacer par l’établissement stable.'],
  ['Le cycle commercial complet est :', ['Un ensemble cohérent et détachable d’opérations réalisées en France', 'Une vente unique en France', 'Un bureau de liaison'], [0], ''],
  ['Une filiale étrangère est normalement imposée :', ['En France, avec sa mère', 'Dans son propre État', 'Nulle part'], [1], 'La succursale, sans personnalité juridique, suit la règle de territorialité.'],
]);
E.qcm('qcm-fiscal-plus-charges', 'Charges et produits : cas concrets', 'fiscal-charges', 10, [
  ['Une entreprise achète un camion. Cette dépense est :', ['Une charge immédiate', 'Une immobilisation, amortie', 'Un produit'], [1], 'L’argent est remplacé par un bien : l’appauvrissement vient de l’usure, c’est l’amortissement.'],
  ['Remplacer une vitre est une charge ; ajouter un étage est :', ['Aussi une charge', 'Une immobilisation', 'Un produit'], [1], 'L’ajout augmente la valeur ou la durée d’utilisation.'],
  ['Selon l’article 39, 1 CGI, l’entreprise doit obtenir une autorisation pour déduire chaque dépense.', V, [1], 'Toutes charges sont déductibles, sous réserve des exceptions.'],
  ['Une vente est conclue sous condition suspensive (obtention d’un permis). Le produit est rattaché :', ['À la signature', 'À la réalisation de la condition', 'Au paiement'], [1], 'La condition résolutoire, elle, ne retarde pas le produit.'],
  ['Une vente avec réserve de propriété retarde l’imposition du produit.', V, [1], 'La réserve protège seulement le vendeur contre l’impayé.'],
  ['Les loyers et intérêts sont rattachés :', ['À l’achèvement', 'Au fur et à mesure', 'Au paiement'], [1], 'Prestation continue.'],
]);
E.qcm('qcm-fiscal-plus-ir', 'Calculer l’impôt sur le revenu', 'fiscal-traitement-ir', 8, [
  ['Deux concubins forment :', ['Un seul foyer fiscal', 'Deux foyers fiscaux', 'Un foyer sur option'], [1], 'Le mariage ou le pacs entraîne en principe une imposition commune.'],
  ['Un enfant majeur étudiant peut demander son rattachement jusqu’à :', ['21 ans', '25 ans', '28 ans'], [1], '21 ans sinon.'],
  ['Dans quel ordre calcule-t-on l’impôt ?', ['Barème sur le revenu total, puis division par les parts', 'Revenus nets, revenu global, division par les parts, barème, multiplication par les parts', 'Crédits, puis barème'], [1], 'On retire ensuite les réductions et crédits.'],
  ['Une réduction d’impôt supérieure à l’impôt est en principe :', ['Remboursée', 'Perdue', 'Reportée'], [1], 'L’excédent d’un crédit d’impôt peut être remboursé si la loi le prévoit.'],
  ['Le barème progressif s’applique en multipliant tout le revenu par le taux le plus haut atteint.', V, [1], 'Le barème est par tranches.'],
  ['Un indépendant paie son impôt :', ['Par retenue de l’employeur', 'Par acomptes', 'Une fois tous les trois ans'], [1], ''],
]);
E.qcm('qcm-fiscal-plus-is', 'Taux de l’IS et provisions', 'fiscal-traitement-is', 10, [
  ['Bénéfice de 60 000 € d’une PME remplissant les conditions du taux réduit. IS ?', ['9 000 €', '10 750 €', '15 000 €'], [1], '42 500 × 15 % + 17 500 × 25 % = 6 375 + 4 375 €. Montants à vérifier pour l’année étudiée.'],
  ['Conditions du taux réduit données en cours : (plusieurs réponses)', ['CA hors taxe ne dépassant pas 10 M€', 'Capital entièrement libéré', 'Capital détenu à 75 % au moins par des personnes physiques', 'Société cotée'], [0, 1, 2], ''],
  ['Une entreprise qui gagne 43 000 € perd le taux réduit sur toute la somme.', V, [1], 'Seule la part jusqu’à 42 500 € profite des 15 %.'],
  ['« Divers risques : 20 000 € » est une provision déductible.', V, [1], 'La charge doit être nettement précisée.'],
  ['Un client demande des délais à tous ses fournisseurs et ne répond plus. La perte est :', ['Un simple risque', 'Probable : provision possible', 'Certaine'], [1], 'Risque simple : rien ; probable : provision ; certaine : charge ou perte.'],
  ['Peut-on provisionner une amende dont la déduction est interdite ?', ['Oui', 'Non', 'Seulement pour moitié'], [1], 'La charge future doit être déductible par nature.'],
]);
}
})();
