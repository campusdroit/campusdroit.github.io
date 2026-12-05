/* DIP approfondi (Bruxelles I bis) : QCM supplémentaires, rédigés à partir des fiches de TD et d’arrêts du site. */
(() => {
const E = CD.entrainement('dip-approfondi-1', 'Entraînement rédigé à partir des fiches du site (DIP approfondi)');
const V = ['Vrai', 'Faux'];

E.qcm('qcm-dipa-plus-champ', 'Le champ d’application du règlement', 'dipa-td1', 10, [
  ['Pour savoir si Bruxelles I bis s’applique dans le temps, on regarde :', ['La date du contrat', 'La date du dommage', 'La date de l’action'], [2], 'Art. 66 : actions intentées à compter du 10 janvier 2015. Contrat de 2010, rupture en 2013, assignation en 2016 : règlement 1215/2012.'],
  ['Une mairie achète des ordinateurs et demande leur livraison. Le litige relève-t-il de la matière civile et commerciale ?', ['Non, une personne publique est en cause', 'Oui, elle agit comme un acheteur ordinaire', 'Seulement si le juge saisi est civil'], [1], 'Seuls les actes de puissance publique sont exclus (Eurelec, 2022). La qualification ne dépend pas du nom du tribunal.'],
  ['Le règlement s’applique en principe lorsque :', ['Le demandeur est domicilié dans l’Union', 'Le défendeur est domicilié dans l’Union', 'Le contrat est exécuté dans l’Union'], [1], 'Art. 4. Le domicile du demandeur ne crée pas à lui seul un juge.'],
  ['Contre un défendeur domicilié hors de l’Union, le règlement joue tout de même : (plusieurs réponses)', ['Pour les compétences exclusives (art. 24)', 'Pour une clause désignant un juge d’un État membre (art. 25)', 'Pour protéger le consommateur et le salarié (art. 18 §1 et 21 §2)', 'Pour toute action en responsabilité délictuelle'], [0, 1, 2], 'Hors de ces cas, le juge applique son droit national.'],
  ['Une société a son siège statutaire en Irlande et sa direction en Italie. Où est-elle domiciliée au sens du règlement ?', ['Seulement en Irlande', 'Seulement en Italie', 'Dans les deux États, ces critères étant alternatifs'], [2], 'Art. 63 : siège statutaire, administration centrale ou principal établissement.'],
  ['Selon l’arrêt Owusu (2005), un juge compétent en vertu du règlement peut se dessaisir parce qu’un autre tribunal lui paraît mieux placé.', V, [1], 'Le forum non conveniens est refusé : le règlement veut une réponse certaine, au prix d’une certaine rigidité.'],
  ['Une action civile est portée devant un juge pénal. Elle échappe pour cette raison au règlement.', V, [1], 'La matière est une notion autonome : on regarde la nature du litige, pas le tribunal.'],
]);

E.qcm('qcm-dipa-plus-qualification', 'Qualifier : contrat ou délit ?', 'dipa-td2', 10, [
  ['Selon Kalfelis, la matière délictuelle se définit :', ['Par renvoi au droit national', 'Par opposition à la matière contractuelle', 'Par la gravité de la faute'], [1], 'Elle couvre les demandes de responsabilité qui ne sont pas contractuelles.'],
  ['Le sous-acquéreur agit contre le fabricant avec qui il n’a pas contracté. Selon Handte :', ['L’action est contractuelle', 'Il n’y a pas de contrat entre eux', 'L’action relève de l’art. 24'], [1], 'Un fabricant ne connaît pas toujours les acheteurs successifs : la solution protège la prévisibilité.'],
  ['Selon Brogsitter, une action entre contractants est contractuelle lorsque :', ['Les parties ont signé un écrit', 'L’interprétation du contrat est indispensable pour juger la demande', 'La demande porte sur de l’argent'], [1], ''],
  ['Wikingerhof (Booking.com) admet la qualification délictuelle si :', ['La règle violée vient de la loi et peut être appliquée sans interpréter le contrat', 'Le contrat est nul', 'La victime est un consommateur'], [0], 'Brogsitter et Wikingerhof se lisent ensemble.'],
  ['Selon Feniks (2018), l’action paulienne d’un créancier contractuel contre le tiers acquéreur relève :', ['De la matière délictuelle', 'De la matière contractuelle', 'Des compétences exclusives'], [1], 'Le lieu pertinent est celui de l’obligation du contrat initial. Critique : le tiers n’a pas participé à ce contrat.'],
  ['Le liquidateur réclame le prix d’une machine vendue avant la faillite. Cette action relève du juge de l’insolvabilité.', V, [1], 'La demande vient du contrat ordinaire. Seule une action née directement de l’insolvabilité et étroitement liée relève du juge de la procédure (Tünkers).'],
]);

E.qcm('qcm-dipa-plus-delits', 'Les délits : lieu du fait dommageable', 'dipa-td3', 10, [
  ['Selon Mines de potasse d’Alsace (1976), le « lieu où le fait dommageable s’est produit » désigne :', ['Le seul lieu de l’événement causal', 'Le seul lieu du dommage', 'Au choix du demandeur, l’un ou l’autre'], [2], 'Les deux lieux ont un lien étroit avec le litige, notamment pour la preuve.'],
  ['L’agriculteur dont les cultures ont été abîmées aux Pays-Bas perd ensuite de l’argent sur un compte au Luxembourg. Le Luxembourg devient-il compétent ?', ['Oui', 'Non : la perte financière suit le dommage initial', 'Oui, pour cette seule perte'], [1], 'Le dommage doit être direct.'],
  ['Selon Shevill, en cas de diffamation par voie de presse, le juge de chaque État de diffusion peut réparer :', ['Tout le dommage', 'Le seul dommage subi dans son État', 'Rien, seul le juge de l’éditeur est compétent'], [1], 'Le juge de l’établissement de l’éditeur répare tout le dommage.'],
  ['En ligne, eDate ajoute un for pour tout le dommage :', ['Le lieu du serveur', 'Le centre des intérêts de la victime', 'Le domicile de chaque lecteur'], [1], 'En principe la résidence, mais une activité professionnelle forte peut déplacer ce centre.'],
  ['Le juge belge, compétent pour le dommage belge, peut ordonner la suppression mondiale d’une page.', V, [1], 'Une mesure sur tout le contenu doit être demandée à un juge compétent pour l’ensemble.'],
  ['Deux clients différents demandent réparation pour la même fraude devant deux juges. Quel mécanisme ?', ['La litispendance (art. 29)', 'La connexité (art. 30)', 'L’exception d’incompétence'], [1], 'La litispendance suppose même objet, même cause et mêmes parties.'],
]);

E.qcm('qcm-dipa-plus-financier', 'Le dommage purement financier', 'dip-arrets-seance-3', 10, [
  ['Selon Marinari (1995) :', ['Les conséquences patrimoniales ressenties ailleurs ne fondent pas la compétence', 'Le domicile de la victime est toujours compétent', 'Le compte bancaire suffit'], [0], ''],
  ['Selon Kronhofer (2004), le domicile de l’investisseur, centre de son patrimoine :', ['Est le lieu du dommage', 'N’est pas à lui seul le lieu du dommage', 'Est compétent pour tout'], [1], ''],
  ['Que retient Kolassa (2015) ?', ['Le juge du domicile peut être compétent si le dommage se réalise directement sur un compte tenu dans son ressort', 'Seul le juge de l’émetteur est compétent', 'Le dommage financier n’est jamais localisable'], [0], ''],
  ['Selon Löber (2018), le compte bancaire seul suffit à localiser le dommage.', V, [1], 'Il doit être accompagné d’autres circonstances : documents reçus, vendeur actif dans le pays, achat sur un marché de ce pays.'],
  ['Pour une société cotée, l’arrêt BP (2021) retient :', ['Le domicile de chaque actionnaire', 'Les États où la société a rempli ses obligations légales de publicité', 'Le siège de la société seulement'], [1], 'C’est là qu’elle peut prévoir d’être assignée.'],
]);

E.qcm('qcm-dipa-plus-contrat', 'La matière contractuelle : art. 7-1', 'dipa-td4', 10, [
  ['Avant d’appliquer l’article 7-1, il faut d’abord vérifier :', ['Le lieu de paiement', 'L’existence d’une clause attributive (art. 25)', 'La loi du contrat'], [1], 'Si la clause est valable et exclusive, la recherche du lieu de livraison n’est pas la solution principale.'],
  ['Lampes livrées à Nancy, facture payable à Milan. Le vendeur réclame le prix. Quel for spécial ?', ['Milan', 'Nancy', 'Aucun'], [1], 'Art. 7-1 b) : le lieu de livraison vaut pour toutes les demandes du contrat de vente.'],
  ['Selon Car Trim, un bien fabriqué selon les exigences du client, avec les matériaux du fournisseur, relève :', ['De la vente', 'Des services', 'Du a) de l’art. 7-1'], [0], 'Le lieu retenu est celui prévu au contrat, sinon celui de la remise matérielle finale.'],
  ['Une concession exclusive comportant des obligations particulières de distribution est, selon Corman-Collins :', ['Une vente', 'Un contrat de services', 'Hors du règlement'], [1], ''],
  ['Selon De Bloos, l’obligation à localiser (art. 7-1 a) est :', ['L’obligation caractéristique du contrat', 'Celle qui sert de base à la demande', 'Le paiement'], [1], 'Puis on cherche sa loi (Tessili) et son lieu d’exécution. Shenavai : l’accessoire suit le principal.'],
  ['Une graphiste de Nancy crée une identité visuelle pour une société espagnole et travaille à Nancy. Le contrat est :', ['Une vente', 'Un service, dont le lieu de fourniture est à chercher d’abord dans le contrat', 'Un contrat hors du règlement'], [1], 'À défaut de précision, le travail principal à Nancy est un argument fort.'],
]);

E.qcm('qcm-dipa-plus-clauses', 'Les clauses attributives de juridiction', 'dipa-td5', 10, [
  ['La forme d’une clause (art. 25 §1) peut résulter : (plusieurs réponses)', ['D’un écrit ou d’une confirmation écrite', 'Des habitudes des parties', 'D’un usage du commerce international', 'D’un simple silence'], [0, 1, 2], 'Un support électronique durable est accepté.'],
  ['Selon Profit Investment, une clause figurant dans un prospectus est valable en la forme si :', ['Le contrat signé y renvoie expressément', 'Le prospectus est publié', 'L’acquéreur est un professionnel'], [0], ''],
  ['La validité au fond de la clause relève :', ['De la loi du contrat', 'De la loi de l’État du juge désigné, règles de conflit comprises', 'De la loi du for saisi'], [1], 'La clause reste autonome par rapport au contrat.'],
  ['Selon Lastre (2025), une clause asymétrique entre professionnels :', ['Est toujours nulle', 'Est valable si elle est assez précise, vise des juges de l’Union ou de Lugano II et respecte les protections impératives', 'Est valable sans condition'], [1], '« Tout tribunal au monde » pose un problème de prévisibilité.'],
  ['Selon Refcomp, la clause conclue entre le fabricant et le vendeur intermédiaire suit automatiquement le bien jusqu’au sous-acquéreur.', V, [1], 'Il faut son accord, sauf s’il a succédé aux droits et obligations d’une partie selon le droit national applicable.'],
  ['En droit international privé français, une clause est en principe licite (Sorelec, 1985) si :', ['Les parties sont commerçantes', 'Le litige est international et la clause ne fait pas échec à une compétence impérative française', 'Elle est très apparente'], [1], 'L’article 48 CPC vise le droit interne.'],
]);

E.qcm('qcm-dipa-plus-exclusives', 'Les compétences exclusives (art. 24)', 'dipa-td6', 10, [
  ['L’article 24 s’interprète :', ['Largement', 'Strictement', 'Selon le droit du for'], [1], 'Il écarte même le juge du domicile et le juge choisi : il doit répondre à un vrai besoin de proximité ou de souveraineté.'],
  ['L’action en annulation d’une donation d’immeuble (Schmidt) relève :', ['De la compétence exclusive du juge de l’immeuble', 'D’une action personnelle, hors de l’art. 24', 'Du juge du domicile du demandeur'], [1], 'Selon Milivojević, seule la demande sur le droit réel relève du juge de l’immeuble.'],
  ['L’action paulienne portant sur un immeuble relève de la compétence exclusive (Reitbauer).', V, [1], ''],
  ['Selon E.ON, le contrôle d’une décision d’assemblée demandé par des associés :', ['Relève de l’exclusivité du juge du siège', 'Est une action contractuelle', 'Est hors du règlement'], [0], 'À l’inverse, dans BVG, un moyen de défense sur les pouvoirs ne suffit pas ; Hassett : un simple lien avec une décision sociale est insuffisant.'],
  ['Le juge doit vérifier une compétence exclusive :', ['Seulement si une partie l’invoque', 'Même d’office', 'Seulement en appel'], [1], ''],
]);

E.qcm('qcm-dipa-plus-textes', 'Des textes successifs : Convention, Bruxelles I, Bruxelles I bis', 'dip-arrets-seance-1', 8, [
  ['Le règlement Bruxelles I (n° 44/2001) est entré en application le :', ['1er mars 2002', '10 janvier 2015', '27 septembre 1968'], [0], ''],
  ['Un contrat est signé en 2012, violé en 2014, et l’action engagée en décembre 2014. Quel texte ?', ['Bruxelles I bis', 'Bruxelles I', 'La Convention de 1968'], [1], 'Bruxelles I bis ne vise que les actions intentées à compter du 10 janvier 2015.'],
  ['Un arrêt rendu sous la Convention de Bruxelles perd toute valeur aujourd’hui.', V, [1], 'Il garde souvent sa valeur si le texte n’a pas changé : on précise l’article actuel qui reprend la règle.'],
  ['L’article 7-1 de Bruxelles I bis reprend :', ['L’article 5-1 de Bruxelles I, avec son a) et son b)', 'L’article 2 de la Convention', 'L’article 24 de Bruxelles I'], [0], ''],
  ['Parmi les arguments contre l’extension du règlement aux défendeurs d’États tiers : (plusieurs réponses)', ['Le risque de jugements non reconnus dans l’État tiers', 'L’absence de réciprocité', 'La perte d’outils nationaux comme l’article 14 du Code civil', 'L’impossibilité de protéger le consommateur'], [0, 1, 2], 'En faveur : une même protection pour tous les demandeurs de l’Union et des règles uniformes.'],
]);
})();
