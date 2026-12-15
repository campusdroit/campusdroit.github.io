/* Sûretés approfondi : QCM par TD, rédigés à partir des fiches du site. */
(() => {
const E = CD.entrainement('suretes-approfondi', 'Entraînement rédigé à partir des fiches du site (droit des sûretés approfondi)');
const V = ['Vrai', 'Faux'];

E.qcm('qcm-suretes-app-plus-procedure', 'Les sûretés face au jugement d’ouverture', 'suretes-app-procedure', 10, [
  ['Quels sont les effets du jugement d’ouverture ? (plusieurs réponses)', ['Interdiction de payer les dettes antérieures (art. L. 622-7)', 'Arrêt des poursuites individuelles (art. L. 622-21)', 'Gel de l’assiette des sûretés', 'Paiement immédiat des créanciers hypothécaires'], [0, 1, 2], 'Le pacte commissoire ne peut être ni conclu ni réalisé.'],
  ['Pendant la période d’observation, l’action contre une caution personne physique est :', ['Libre', 'Suspendue jusqu’au plan ou à la liquidation (art. L. 622-28)', 'Éteinte'], [1], 'La caution personne morale ne profite pas de cette suspension.'],
  ['Le garagiste qui détient le véhicule du débiteur en procédure :', ['Perd sa rétention', 'Conserve une rétention efficace', 'Doit restituer le véhicule'], [1], 'La rétention réelle résiste ; la rétention fictive du gage sans dépossession est inopposable pendant l’observation et le plan, sauf exception.'],
  ['Le créancier gagiste ou hypothécaire, pendant la procédure :', ['Saisit le bien', 'Déclare sa créance et attend son rang', 'Devient propriétaire'], [1], ''],
  ['Le vendeur avec réserve de propriété doit revendiquer dans :', ['Les trois mois de la publication du jugement (art. L. 624-9)', 'Le mois du jugement', 'L’année du jugement'], [0], ''],
  ['Une sûreté donnée en période suspecte pour une dette ancienne est valable si elle est publiée.', V, [1], 'Elle est nulle (art. L. 632-1, I, 6°), sauf si elle remplace une sûreté antérieure équivalente.'],
]);

E.qcm('qcm-suretes-app-plus-caution1', 'Cautionnement : accessoire et validité', 'suretes-td1', 10, [
  ['Selon la chambre mixte du 8 juin 2007, la nullité relative pour dol du contrat principal était, pour la caution :', ['Une exception qu’elle pouvait opposer', 'Une exception purement personnelle au débiteur', 'Une cause d’extinction automatique'], [1], 'Solution de l’ancien droit.'],
  ['Depuis le 1er janvier 2022, l’article 2298 permet à la caution d’opposer :', ['Seulement le paiement', 'Les exceptions personnelles au débiteur ou inhérentes à la dette', 'Aucune exception'], [1], ''],
  ['La sous-caution garantit :', ['La dette du débiteur principal envers le créancier', 'La dette de remboursement du débiteur envers la caution', 'La dette du créancier'], [1], 'Piège : confondre caution et sous-caution.'],
  ['Une garantie intitulée « garantie à première demande » est nécessairement une garantie autonome.', V, [1], 'Il faut vérifier ce que le garant promet et s’il renonce aux exceptions.'],
  ['Depuis 2021, la disproportion du cautionnement est sanctionnée par :', ['La décharge totale', 'La réduction (art. 2300)', 'La nullité'], [1], ''],
  ['Selon Com., 3 décembre 2025, la garantie consentie par une SA sans autorisation préalable du conseil :', ['Peut être ratifiée', 'Est inopposable à la société, sans ratification possible', 'Est valable'], [1], ''],
]);

E.qcm('qcm-suretes-app-plus-caution2', 'Information de la caution et extinction', 'suretes-td2', 10, [
  ['L’information annuelle de l’article 2302 est due :', ['Par tout créancier, à toute caution', 'Par le créancier professionnel, à la caution personne physique, avant le 31 mars', 'Par le débiteur'], [1], 'Elle vise aussi la caution personne morale qui garantit un financement accordé à une entreprise par un établissement de crédit ou une société de financement.'],
  ['Sanction du défaut d’information annuelle :', ['Nullité du cautionnement', 'Déchéance des intérêts et pénalités échus depuis la précédente information', 'Réduction de moitié'], [1], ''],
  ['L’article 2303 impose d’informer la caution personne physique :', ['Du premier incident de paiement non régularisé dans le mois de l’exigibilité', 'De chaque paiement', 'De la clôture des comptes'], [0], 'Sanction : déchéance des intérêts et pénalités, et imputation des paiements d’abord sur le principal.'],
  ['Une caution déjà condamnée peut-elle opposer une cause d’extinction postérieure ?', ['Non', 'Oui (Com., 5 déc. 1995)', 'Seulement en appel'], [1], ''],
  ['Les héritiers de la caution sont tenus :', ['De toutes les dettes, même postérieures au décès', 'Des dettes nées avant le décès (art. 2317)', 'D’aucune dette'], [1], 'Ne pas confondre dette née et dette exigible.'],
  ['En cas de liquidation, le compte courant garanti est clôturé, selon la jurisprudence de 2024.', V, [1], 'La solution de Com., 13 déc. 2016 a été abandonnée en 2024 : le compte n’est pas clôturé.'],
]);

E.qcm('qcm-suretes-app-plus-gage1', 'Le gage : constitution', 'suretes-td4', 10, [
  ['Depuis 2021, un gage peut porter sur des meubles immobilisés par destination.', V, [0], 'Art. 2334.'],
  ['Qui peut invoquer la nullité du gage de la chose d’autrui (art. 2335) ?', ['Le propriétaire', 'Le seul créancier qui ignorait que la chose n’appartenait pas au constituant', 'Tout intéressé'], [1], ''],
  ['Le gagiste mis en possession de bonne foi peut-il invoquer l’article 2276 contre le propriétaire ?', ['Non', 'Oui, même contre un propriétaire réservataire, selon le rapport au Président', 'Seulement en matière commerciale'], [1], ''],
  ['L’opposabilité du gage résulte :', ['De sa publicité ou de la dépossession (art. 2337)', 'De sa seule signature', 'D’un acte notarié'], [0], ''],
  ['Le gage tournant suppose :', ['Une clause de substitution portant sur des choses fongibles', 'Un immeuble', 'Un nantissement de créance'], [0], 'Art. 2342-1.'],
  ['Quelle loi a habilité le gouvernement à réformer le droit des sûretés par ordonnance ?', ['Loi PACTE du 22 mai 2019', 'Loi Sapin II', 'Loi du 13 mai 1996'], [0], 'Ordonnance n° 2021-1192.'],
]);

E.qcm('qcm-suretes-app-plus-gage2', 'Le gage : effets et réalisation', 'suretes-td5', 10, [
  ['Le créancier nanti d’un contrat d’assurance-vie peut s’opposer aux arbitrages du souscripteur.', V, [1], 'Com., 12 juil. 2005 : dépositaire, il garde et conserve sans user ni administrer.'],
  ['Le constituant peut lever le gage :', ['Après avoir tout payé (art. 2339)', 'À tout moment', 'Après la moitié du paiement'], [0], ''],
  ['Selon l’avant-projet Capitant, une sûreté réelle rend en principe le bien indisponible.', V, [1], 'Sauf loi ou clause contraire, le bien n’est pas indisponible.'],
  ['Les trois modes de réalisation du gage de droit commun sont :', ['Vente forcée, attribution judiciaire, pacte commissoire', 'Saisie, revendication, compensation', 'Rétention, vente, cession'], [0], 'Art. 2346, 2347 et 2348.'],
  ['Pour une dette professionnelle, la vente simplifiée est possible :', ['Immédiatement', 'Après un délai de huit jours (art. 2346)', 'Après un an'], [1], ''],
  ['La voie parée stipulée dès la constitution est :', ['Valable', 'Prohibée', 'Réservée aux banques'], [1], 'Ne pas la confondre avec le pacte commissoire.'],
]);

E.qcm('qcm-suretes-app-plus-nantissement', 'Nantissement et cession de créance en garantie', 'suretes-td6', 8, [
  ['Selon Com., 26 mai 2010, la cession de loyers consentie en garantie d’un prêt et signifiée au locataire donne au prêteur la qualité de :', ['Simple bénéficiaire d’une modalité de paiement', 'Créancier nanti', 'Propriétaire de l’immeuble'], [1], 'La cour d’appel avait retenu une simple modalité de remboursement : elle est cassée.'],
  ['Le créancier nanti dont le nantissement est signifié est payé :', ['Sur les seuls loyers échus', 'Sur la créance, y compris les loyers à échoir', 'Après tous les autres créanciers'], [1], ''],
  ['Depuis 2006, le nantissement de créance est réglé :', ['Aux art. 2355 et suivants du Code civil', 'Dans le Code de commerce', 'Par la jurisprudence seule'], [0], ''],
  ['Depuis 2021, la cession de créance à titre de garantie est consacrée par :', ['L’art. 2373', 'L’art. 2286', 'L’art. 1690'], [0], '« La propriété d’une créance peut être cédée à titre de garantie d’une obligation. »'],
]);

E.qcm('qcm-suretes-app-plus-hypotheque', 'L’hypothèque', 'suretes-td7', 10, [
  ['L’hypothèque conventionnelle est consentie :', ['Par acte sous seing privé', 'Par acte notarié, comme le mandat d’hypothéquer (art. 2409)', 'Verbalement'], [1], 'La promesse d’hypothèque n’a finalement pas été soumise à la forme notariée.'],
  ['Un acte nul comme constitution d’hypothèque, car les constituants n’étaient pas encore propriétaires, peut valoir :', ['Rien', 'Promesse d’hypothèque (Civ. 3e, 7 janv. 1987)', 'Cautionnement'], [1], ''],
  ['L’hypothèque de la nue-propriété d’un bien grevé d’usufruit, à l’extinction de l’usufruit :', ['Disparaît', 'Porte sur la pleine propriété (Com., 13 mars 2012)', 'Porte sur l’usufruit seul'], [1], ''],
  ['Deux hypothèques sont inscrites le même jour sur le même immeuble :', ['La première signée prime', 'Elles viennent en concours, par contribution', 'Les deux sont nulles'], [1], 'Com., 5 mai 2014.'],
  ['Le tiers détenteur de l’immeuble hypothéqué peut : (plusieurs réponses)', ['Payer', 'Délaisser', 'Purger', 'Ignorer l’hypothèque'], [0, 1, 2], 'L’hypothèque n’empêche pas la vente.'],
  ['Une sûreté réelle consentie pour autrui est un cautionnement.', V, [1], 'Elle se prescrit par trente ans.'],
]);

E.qcm('qcm-suretes-app-plus-propriete', 'Les sûretés-propriété', 'suretes-td8', 10, [
  ['Après revente en l’état de marchandises sous réserve de propriété, le vendeur peut :', ['Revendiquer le prix, subrogé aux marchandises (Com., 20 juin 1989)', 'Seulement déclarer sa créance', 'Reprendre les biens chez le sous-acquéreur'], [0], ''],
  ['La subrogation peut s’opérer sur une créance de prix déjà cédée avant la mise en possession du sous-acquéreur.', V, [1], 'Com., 14 déc. 2010.'],
  ['L’action du vendeur contre le sous-acquéreur est :', ['Réelle', 'Personnelle', 'Délictuelle'], [1], 'Com., 6 oct. 2009 : en procédure collective du sous-acquéreur, la créance doit être déclarée.'],
  ['Le bien revendiqué doit :', ['Exister en nature dans le patrimoine du débiteur', 'Être encore dans ses locaux uniquement', 'Avoir été payé en partie'], [0], 'Il peut être détenu ailleurs par le représentant légal (Com., 10 mai 2012).'],
  ['Des sommes d’argent peuvent être revendiquées.', V, [1], 'Com., 22 mai 2013 : le créancier doit déclarer sa créance.'],
  ['Sans écrit régissant un ensemble d’opérations, l’acceptation de la clause de réserve de propriété s’apprécie :', ['Une fois pour toutes', 'Pour chaque vente', 'À la clôture de l’exercice'], [1], 'Com., 31 janv. 2012.'],
]);
})();
