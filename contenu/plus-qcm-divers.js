/* QCM supplémentaires : sûretés, marchés financiers, PI internationale, fiscal approfondi.
   Rédigés à partir des fiches du site. */
(() => {
const V = ['Vrai', 'Faux'];

/* ---------- Sûretés ---------- */
{
const E = CD.entrainement('suretes', 'Entraînement rédigé à partir des fiches du site (droit des sûretés)');
E.qcm('qcm-suretes-plus-fiducie', 'La fiducie-sûreté', 'suretes-fiducie', 8, [
  ['Qui peut être fiduciaire ?', ['Toute personne', 'Seulement certains professionnels, dont banques, assureurs et avocats (art. 2015)', 'Seulement le créancier'], [1], 'Le rôle est réservé à des professions soumises à des règles de contrôle et de lutte contre le blanchiment.'],
  ['Les créanciers personnels du fiduciaire peuvent saisir les biens fiduciaires.', V, [1], 'Art. 2011 : les biens forment un patrimoine séparé.'],
  ['Les créanciers du constituant peuvent atteindre les biens fiduciaires : (plusieurs réponses)', ['S’ils ont un droit antérieur publié', 'En cas de fraude', 'Pour une dette de conservation ou de gestion', 'Dans tous les cas'], [0, 1, 2], 'Art. 2025.'],
  ['Durée maximale d’une fiducie :', ['30 ans', '99 ans', 'Illimitée'], [1], ''],
  ['Le bénéficiaire peut être le fiduciaire lui-même.', V, [0], 'S’il remplit les conditions pour être fiduciaire.'],
  ['À la réalisation, l’excédent de valeur du bien sur la dette :', ['Reste au créancier', 'Est rendu au constituant', 'Revient à l’État'], [1], ''],
]);
E.qcm('qcm-suretes-plus-cession', 'Céder une créance ou une somme en garantie', 'suretes-cession-garantie', 8, [
  ['Avant la réforme, la chambre commerciale analysait la cession civile de créance en garantie comme :', ['Une vente', 'Un nantissement', 'Une fiducie'], [1], 'Com., 19 déc. 2006 ; Com., 26 mai 2010.'],
  ['Depuis l’ordonnance de 2021, la cession de créance à titre de garantie est admise par :', ['Les art. 2373 à 2373-3 C. civ.', 'L’art. 1690', 'Le Code monétaire et financier seulement'], [0], ''],
  ['« Toutes les créances futures » est une désignation suffisante.', V, [1], 'La créance doit être déterminée ou déterminable, par exemple les loyers dus au titre d’un bail identifié.'],
  ['La notification au débiteur cédé est une condition de validité de la cession.', V, [1], 'Sans elle, la cession existe et est opposable aux tiers ; mais le débiteur qui paie l’ancien créancier est libéré.'],
  ['Si la dette garantie est payée, la créance cédée non encaissée :', ['Reste au cessionnaire', 'Revient de plein droit au cédant', 'S’éteint'], [1], ''],
  ['Le gage-espèces transfère la propriété des fonds.', V, [0], ''],
]);
E.qcm('qcm-suretes-plus-retention', 'Rétention et réalisation des sûretés', 'suretes-retention', 10, [
  ['Les trois conditions du droit de rétention sont :', ['Une créance, un pouvoir de blocage, une connexité', 'Un écrit, une publicité, une date', 'Une dette, un gage, un juge'], [0], 'Les connexités sont matérielle, juridique et conventionnelle.'],
  ['La créance du rétenteur doit être : (plusieurs réponses)', ['Certaine', 'Liquide', 'Exigible, sauf rétention conventionnelle ou attachée à une sûreté réelle', 'Constatée par un jugement'], [0, 1, 2], ''],
  ['Le rétenteur peut vendre le bien retenu.', V, [1], 'Il n’a qu’un pouvoir de refus.'],
  ['Pourquoi la clause de voie parée est-elle en principe interdite ?', ['Pour éviter une vente trop basse et protéger le débiteur et les autres créanciers', 'Parce qu’elle transfère la propriété', 'Parce qu’elle exige un notaire'], [0], ''],
  ['Lequel transfère la propriété du bien au créancier ?', ['La voie parée', 'Le pacte commissoire', 'Les deux'], [1], ''],
  ['Dette de 20, bien évalué à 30 par expert, attribué au créancier. Soulte due au débiteur ?', ['0', '10', '30'], [1], 'L’expert évite un enrichissement injuste du créancier.'],
]);
}

/* ---------- Marchés financiers ---------- */
{
const E = CD.entrainement('marches-financiers', 'Entraînement rédigé à partir des fiches du site (droit des marchés financiers)');
E.qcm('qcm-dmf-plus-sanctions', 'Décisions de la Commission des sanctions', 'dmf-decisions', 10, [
  ['Dans la décision CIC (19 juin 2023), le prestataire soutenait que ses conseillers corrigeaient l’algorithme. La Commission :', ['L’exonère', 'Rappelle que l’évaluation de l’adéquation incombe au prestataire, même automatisée', 'Sanctionne l’éditeur du logiciel'], [1], 'Art. 54 du règlement délégué MIF 2.'],
  ['Quelle sanction a été prononcée contre CIC ?', ['Un blâme', 'Un avertissement et 1 million d’euros', 'Un retrait d’agrément'], [1], 'Avec publication non anonymisée.'],
  ['L’absence de perte pour les clients fait disparaître le manquement.', V, [1], 'Elle peut seulement être prise en compte dans la proportionnalité de la sanction (L. 621-15, III ter).'],
  ['Parmi les manquements reprochés à CIC : (plusieurs réponses)', ['Un algorithme qui n’exploitait pas la situation financière des clients', 'Des clients non professionnels traités comme professionnels', 'Une information incomplète sur les coûts et frais', 'Un délit d’initié'], [0, 1, 2], ''],
  ['Dans l’affaire Melanion Capital, quelle exigence d’agrément n’était plus respectée ?', ['Un capital minimum', 'Une direction effective en France, à deux personnes', 'Une cotation en bourse'], [1], 'La Commission retient aussi une fonction conformité défaillante et un dispositif LCB-FT insuffisant.'],
  ['Sanctions dans l’affaire Melanion :', ['Avertissement et 200 000 € pour la société, avertissement et 150 000 € pour le dirigeant', 'Un million d’euros pour la société', 'Aucune sanction du dirigeant'], [0], 'Les manquements sont imputés au dirigeant.'],
]);
E.qcm('qcm-dmf-plus-jurisprudence', 'Grandes décisions : droit souple, information, non bis in idem', 'dmf-decisions', 10, [
  ['Selon CE, Ass., 21 mars 2016, Fairvesta et Numericable, un acte de droit souple d’une autorité de régulation :', ['N’est jamais attaquable', 'Peut faire l’objet d’un recours pour excès de pouvoir s’il produit des effets notables ou influe significativement sur les comportements', 'Est toujours annulé'], [1], 'Dans les deux affaires, les recours sont rejetés au fond.'],
  ['Selon l’arrêt Buon (Com., 5 nov. 1991), l’intermédiaire financier doit :', ['Conseiller tout client', 'Informer le client des risques des opérations spéculatives à terme, sauf s’il est averti', 'Garantir les pertes'], [1], 'Devoir d’information, non de conseil.'],
  ['Le Conseil constitutionnel (18 mars 2015, EADS) a jugé que le cumul du délit et du manquement d’initié pour les mêmes faits :', ['Est conforme', 'Méconnaît le principe de nécessité des délits et des peines', 'Relève de la seule CEDH'], [1], 'Suites : loi du 21 juin 2016 et aiguillage entre le PNF et l’AMF (art. L. 465-3-6 CMF).'],
  ['Quel arrêt de la CEDH (2014) est lié à cette question ?', ['Grande Stevens c. Italie', 'Owusu', 'Wikingerhof'], [0], ''],
  ['Dans l’affaire Bolloré / Vivendi, la Cour de cassation (28 nov. 2025) retient que le contrôle de fait s’apprécie :', ['Sur l’ensemble des éléments de gouvernance', 'Sur les seuls droits de vote en assemblée générale', 'Sur la détention du capital'], [1], 'Art. L. 233-3, I, 3° C. com.'],
]);
}

/* ---------- PI internationale ---------- */
{
const E = CD.entrainement('pi-internationale', 'Entraînement rédigé à partir des fiches du site (propriété intellectuelle internationale)');
E.qcm('qcm-pii-plus-branches', 'Les branches de la propriété intellectuelle', 'pii-sources', 8, [
  ['La propriété littéraire et artistique comprend :', ['Le droit d’auteur et les droits voisins', 'Le brevet et la marque', 'Les dessins et modèles'], [0], 'La propriété industrielle regroupe créations industrielles et signes distinctifs.'],
  ['Parmi ces titulaires, lesquels bénéficient de droits voisins ? (plusieurs réponses)', ['Les artistes-interprètes', 'Les producteurs de phonogrammes et vidéogrammes', 'Les éditeurs de presse (directive de 2019)', 'Les inventeurs'], [0, 1, 2], 'Aussi les producteurs de bases de données et les entreprises de communication audiovisuelle.'],
  ['Le certificat complémentaire de protection (CCP) :', ['Existe dans le monde entier', 'N’existe qu’en Europe et prolonge la protection d’un brevet de médicament', 'Protège les marques'], [1], ''],
  ['Le certificat d’utilité est :', ['Un « petit brevet », moins cher, à protection plus courte', 'Un dessin ou modèle', 'Une marque collective'], [0], ''],
  ['L’indication géographique se situe à l’interface de la propriété intellectuelle et :', ['Du droit de la consommation', 'Du droit pénal', 'Du droit fiscal'], [0], 'Produits issus d’un territoire et fabriqués selon un cahier des charges.'],
]);
E.qcm('qcm-pii-plus-convergences', 'Logiciels, vivant, médicaments orphelins', 'pii-convergences', 8, [
  ['Durée de l’exclusivité de marché des médicaments orphelins :', ['7 ans aux États-Unis, 10 ans dans l’UE', '10 ans partout', '20 ans'], [0], 'Orphan Drug Act de 1983 ; règlement européen de 2000.'],
  ['Selon Alice Corp. v. CLS Bank (2014), transposer une idée abstraite dans un logiciel :', ['La rend brevetable', 'Ne la rend pas brevetable', 'La protège par le droit d’auteur'], [1], 'L’arrêt réduit le champ de protection aux États-Unis.'],
  ['La Convention de Munich de 1973 exclut les « programmes d’ordinateur » ; la décision Vicom (OEB, 1986) admet le brevet si :', ['Le logiciel s’inscrit dans une invention technique plus large', 'Le logiciel est vendu en Europe', 'L’auteur renonce au droit d’auteur'], [0], ''],
  ['Pourquoi l’OEB a-t-il accepté de breveter la souris oncogène malgré l’exclusion des « races animales » ?', ['La modification génétique d’une espèce ne crée pas une race animale', 'Les souris ne sont pas des animaux', 'Le brevet américain s’impose'], [0], 'Premier organisme vivant génétiquement modifié breveté en Europe.'],
  ['Selon la directive 98/44/CE, sont exclus de la brevetabilité : (plusieurs réponses)', ['Le corps humain en tant que tel', 'Les séquences génétiques sans fonction identifiée', 'Les procédés de clonage', 'Les micro-organismes modifiés'], [0, 1, 2], 'Les procédés biotechnologiques et les produits obtenus sont brevetables.'],
]);
E.qcm('qcm-pii-plus-premier', 'Premier déposant, premier inventeur, petits brevets', 'pii-brevets-marques', 8, [
  ['En Europe, le brevet appartient :', ['Au premier inventeur', 'Au premier déposant', 'Au plus offrant'], [1], ''],
  ['Depuis l’America Invents Act (2011, en vigueur en 2013), les États-Unis appliquent :', ['« First-to-invent »', '« First inventor to file »', 'Un tirage au sort'], [1], 'Priorité au premier dépôt, par l’inventeur ou son cessionnaire.'],
  ['Le certificat d’utilité français dure :', ['10 ans à compter du dépôt', '20 ans', '5 ans'], [0], 'Le brevet dure 20 ans.'],
  ['Le Gebrauchsmuster allemand protège aussi les procédés.', V, [1], 'Il est réservé aux inventions tangibles (produits) ; le certificat d’utilité français couvre tout ce qui est brevetable.'],
  ['Les petits brevets font l’objet d’un examen substantiel par l’office.', V, [1], 'Seules la forme et la complétude sont vérifiées : le titre est plus facilement annulé.'],
  ['Les petits brevets existent dans les pays de common law.', V, [1], ''],
]);
E.qcm('qcm-pii-plus-design', 'Le design dans l’Union', 'pii-design', 8, [
  ['Le dessin ou modèle de l’Union est déposé auprès :', ['De l’OEB', 'De l’EUIPO', 'De l’INPI'], [1], 'Il couvre les 27 États membres ; le Royaume-Uni n’est plus couvert depuis le Brexit.'],
  ['Un logo ou une interface graphique peut être protégé comme dessin ou modèle.', V, [0], 'Le mouvement et les animations sont aussi protégeables.'],
  ['Sont exclus de la protection : (plusieurs réponses)', ['Les programmes d’ordinateur', 'Les formes exclusivement imposées par la fonction technique', 'Les pièces d’interconnexion, sauf ensembles modulaires', 'Les formes esthétiques nouvelles'], [0, 1, 2], 'Exception de la « clause Lego » pour les ensembles modulaires.'],
  ['La clause de réparation exclut la protection :', ['De toute pièce détachée', 'De la pièce qui sert seulement à rendre à un produit complexe son apparence initiale', 'Des produits réparés'], [1], 'Exemple : une aile de voiture.'],
  ['Quel texte régit aujourd’hui le titre de l’Union ?', ['Règlement (CE) n° 6/2002 sans changement', 'Règlement (UE) 2026/715, en vigueur depuis le 1er juillet 2026', 'Directive 98/71/CE'], [1], 'Il codifie et abroge le règlement de 2002, déjà réformé en 2024.'],
]);
}

/* ---------- Fiscal approfondi ---------- */
CD.entrainement('fiscal-approfondi-1', 'Entraînement rédigé à partir des fiches du site (droit fiscal approfondi)')
.qcm('qcm-fiscal-app-plus-methode', 'Méthodes : cas pratique et exposé', 'fiscal-methode-cas', 6, [
  ['Dans un cas pratique fiscal, par quoi commence-t-on ?', ['Le taux', 'L’impôt en cause', 'Le montant dû'], [1], 'Impôt, territoire, résultat, traitement.'],
  ['Il faut traiter toutes les dépenses ensemble pour gagner du temps.', V, [1], 'Une dépense à la fois.'],
  ['Peut-on réintégrer une somme qui n’a jamais été déduite ?', ['Oui', 'Non : c’est un piège', 'Seulement à l’IS'], [1], ''],
  ['Pour un exposé de groupe, combien d’idées par diapositive ?', ['Une', 'Trois', 'Autant que possible'], [0], 'Dossier complet, oral sélectif.'],
  ['La doctrine de l’administration doit être :', ['Citée sans date', 'Datée, et lue au BOFiP', 'Évitée'], [1], ''],
]);
})();
