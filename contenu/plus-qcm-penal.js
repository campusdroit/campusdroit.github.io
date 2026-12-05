/* Droit pénal des affaires : QCM par fiche, rédigés à partir des fiches du site. */
(() => {
const E = CD.entrainement('penal-affaires', 'Entraînement rédigé à partir des fiches du site (droit pénal des affaires)');
const V = ['Vrai', 'Faux'];

E.qcm('qcm-penal-plus-escroquerie', 'L’escroquerie', 'penal-escroquerie', 8, [
  ['Qu’est-ce qui distingue l’escroquerie du vol ?', ['La valeur du bien', 'Dans l’escroquerie, la victime remet elle-même le bien, parce qu’elle a été trompée', 'L’escroquerie suppose une violence'], [1], 'Le délit protège la propriété et la liberté du consentement.'],
  ['Un vendeur ment simplement sur la qualité de son produit. Il commet nécessairement une escroquerie.', V, [1], 'Le dol civil peut résulter d’un simple mensonge ; l’escroquerie exige un procédé prévu par l’article 313-1.'],
  ['Se dire faussement créancier ou propriétaire constitue une fausse qualité.', V, [1], 'La fausse qualité vise par exemple le faux médecin ou le faux salarié.'],
  ['L’abus d’une qualité vraie suppose :', ['Une qualité qui inspire confiance et joue un rôle déterminant', 'Un faux document', 'Une qualité de fonctionnaire'], [0], 'Hypothèse consacrée par la réforme de 1992-1994.'],
  ['Une lettre mensongère, sans autre élément, est-elle une manœuvre frauduleuse ?', ['Oui, l’écrit suffit', 'Non : un mensonge, même écrit, doit être renforcé par un élément extérieur', 'Oui, si la somme est importante'], [1], ''],
  ['L’escroquerie peut porter :', ['Sur un bien, un service ou un acte', 'Seulement sur de l’argent', 'Seulement sur un meuble'], [0], 'Depuis 2016, un immeuble peut aussi être escroqué.'],
]);

E.qcm('qcm-penal-plus-confiance', 'L’abus de confiance', 'penal-abus-confiance', 8, [
  ['Avant 1994, l’abus de confiance supposait :', ['L’un des six contrats de l’ancien article 408', 'Une remise quelconque', 'Un écrit'], [0], 'Louage, travail, mandat, dépôt, nantissement, prêt à usage. Cette liste a disparu.'],
  ['Aujourd’hui, le titre de la remise peut être : (plusieurs réponses)', ['Un contrat quelconque', 'La loi', 'Un jugement', 'Un vol antérieur'], [0, 1, 2], 'Exemple : le tuteur.'],
  ['Un salarié utilise à des fins personnelles sa voiture de fonction remise par l’employeur. Qualification ?', ['Vol', 'Abus de confiance', 'Escroquerie'], [1], 'Prendre sans droit une voiture de service relève au contraire du vol.'],
  ['Le temps de travail peut faire l’objet d’un abus de confiance.', V, [0], 'Crim., 19 juin 2013.'],
  ['Selon Crim., 5 avril 2018, le constructeur qui emploie l’acompte à autre chose :', ['Commet un abus de confiance', 'Ne commet pas d’abus de confiance en principe : l’acompte lui appartient', 'Commet une escroquerie'], [1], 'Une affectation précise des fonds peut changer l’analyse.'],
  ['La remise précaire transfère la pleine propriété.', V, [1], 'C’est précisément parce qu’elle ne la transfère pas que le détournement est punissable.'],
]);

E.qcm('qcm-penal-plus-creanciers', 'Gage, objet saisi et insolvabilité organisée', 'penal-atteintes-creanciers', 8, [
  ['Pourquoi des délits spéciaux protègent-ils les créanciers ?', ['Parce que le débiteur ne peut pas voler sa propre chose', 'Parce que le vol est trop sévère', 'Pour protéger l’État'], [0], 'Ces délits protègent un droit attaché au bien, non la propriété.'],
  ['Les immunités familiales s’appliquent à ces délits.', V, [1], ''],
  ['Quelle est la principale défense en détournement de gage ?', ['Rembourser après coup', 'Contester l’existence du gage', 'Invoquer la bonne foi du créancier'], [1], 'Un écrit est nécessaire à la validité du gage (art. 2336 C. civ.) : si le contrat est nul, l’élément préalable disparaît.'],
  ['Le détournement de gage (art. 314-5 CP) vise un gage :', ['Mobilier', 'Immobilier', 'Mobilier ou immobilier'], [0], 'Avec ou sans dépossession, civil ou commercial.'],
  ['Peine du détournement de gage :', ['1 an et 15 000 €', '3 ans et 375 000 €', '5 ans et 375 000 €'], [1], 'La tentative est punissable.'],
  ['Une saisie irrégulière autorise-t-elle le débiteur à détourner l’objet ?', ['Oui', 'Non, une apparence de saisie suffit', 'Oui, après une contestation'], [1], ''],
  ['L’acte d’insolvabilité peut précéder le jugement qui condamne le débiteur.', V, [0], ''],
]);

E.qcm('qcm-penal-plus-influence', 'Trafic d’influence et prise illégale d’intérêts', 'penal-trafic-influence', 10, [
  ['Une société paie un ancien directeur de cabinet pour qu’il « parle au président ». Le président ignore tout. Qui est coupable ?', ['La société (trafic actif) et l’ancien directeur (trafic passif)', 'Les trois', 'Personne'], [0], 'Le décideur est l’objet du pacte, pas son signataire.'],
  ['Si le président reçoit aussi une partie de l’argent pour décider :', ['Rien ne change', 'Il devient corrompu, et l’ancien directeur aussi corrupteur', 'Seul le président est poursuivi'], [1], ''],
  ['L’influence vendue doit être réelle.', V, [1], 'Elle peut être réelle ou supposée.'],
  ['Quelle loi crée le délit de trafic d’influence ?', ['Loi du 4 juillet 1889', 'Loi du 30 juin 2000', 'Loi Sapin II'], [0], 'Après l’affaire Wilson.'],
  ['Avant 2021, la prise illégale d’intérêts visait :', ['Un intérêt quelconque', 'Un intérêt altérant l’impartialité', 'Un enrichissement'], [0], '2021 : intérêt de nature à compromettre l’impartialité ; 2025 : intérêt qui l’altère, pris en connaissance de cause.'],
  ['La loi du 22 décembre 2025, plus douce, s’applique aux affaires non définitivement jugées.', V, [0], ''],
  ['Un intérêt public suffit à caractériser la prise illégale d’intérêts.', V, [1], 'Le texte actuel l’exclut.'],
  ['Qu’est-ce que le pantouflage ?', ['Le passage trop rapide d’un agent vers une entreprise liée à ses anciennes fonctions', 'Le cumul de mandats', 'Le favoritisme dans un marché'], [0], ''],
]);

E.qcm('qcm-penal-plus-recel', 'Le recel', 'penal-recel', 8, [
  ['Depuis quand le recel est-il une infraction autonome ?', ['1915', '1994', '2004'], [0], 'Le receleur peut être jugé même si le voleur est inconnu, mort ou prescrit.'],
  ['Le juge peut-il condamner pour recel en disant que l’objet est « suspect » ?', ['Oui', 'Non : il doit caractériser l’infraction d’origine dans ses éléments', 'Oui, si l’auteur est inconnu'], [1], ''],
  ['Les deux formes de recel sont :', ['Détention et profit', 'Vente et achat', 'Placement et conversion'], [0], 'Exemple de recel-profit : passager d’une voiture volée, train de vie financé par des fonds détournés.'],
  ['Selon la lecture habituelle de Crim., 3 avril 1995, une information seule :', ['Peut être recelée', 'N’est pas une chose recelable, mais son support peut l’être', 'Est toujours un bien'], [1], 'La fiche signale que le cours en donne une lecture plus large.'],
  ['Pourquoi punir le receleur ?', ['Pour s’attaquer au débouché des infractions', 'Pour punir deux fois le voleur', 'Pour protéger l’État'], [0], ''],
  ['Peine du recel simple :', ['3 ans et 45 000 €', '5 ans et 375 000 €', '10 ans et 750 000 €'], [1], ''],
]);

E.qcm('qcm-penal-plus-blanchiment', 'Blanchiment et non-justification de ressources', 'penal-blanchiment', 8, [
  ['Le comptable qui fabrique de fausses factures pour justifier les revenus d’un trafiquant relève :', ['De l’alinéa 1 de l’article 324-1', 'De l’alinéa 2', 'Du recel'], [0], 'Justification mensongère de l’origine des biens.'],
  ['Le gérant qui encaisse des espèces dans sa caisse et reverse un virement relève :', ['De l’alinéa 1', 'De l’alinéa 2 : concours à une opération de placement, de dissimulation ou de conversion', 'D’aucune incrimination'], [1], ''],
  ['Les trois temps du blanchiment selon les praticiens sont :', ['Placement, empilement, intégration', 'Vol, recel, revente', 'Dépôt, retrait, transfert'], [0], ''],
  ['La présomption de l’article 324-1-1 joue lorsque :', ['L’opération n’a pas d’autre explication que la dissimulation', 'La somme dépasse 10 000 €', 'La personne a un casier judiciaire'], [0], 'Elle peut être renversée par une explication économique crédible.'],
  ['De quelle loi est issu l’article 324-1 CP ?', ['Loi du 13 mai 1996', 'Loi du 9 mars 2004', 'Loi du 6 décembre 2013'], [0], ''],
  ['Les deux conditions de la non-justification de ressources (art. 321-6) sont :', ['Des ressources injustifiées et des relations habituelles avec un auteur ou une victime', 'Un train de vie élevé et une fraude fiscale', 'Un compte à l’étranger et une condamnation'], [0], 'Peine : 3 ans et 75 000 €.'],
]);

E.qcm('qcm-penal-plus-cadre', 'Notion, juridictions et justice négociée', 'penal-introduction', 8, [
  ['Le juge pénal peut étendre un texte à un cas voisin parce que le comportement est choquant.', V, [1], 'Interprétation stricte (art. 111-4 CP), même si le juge adapte des mots anciens à des comportements nouveaux.'],
  ['Quelle loi crée les JIRS ?', ['Loi du 9 mars 2004', 'Loi du 6 décembre 2013', 'Loi du 21 juin 2016'], [0], ''],
  ['Quelle loi crée le parquet national financier ?', ['Loi du 9 mars 2004', 'Loi du 6 décembre 2013', 'Loi Sapin II'], [1], ''],
  ['Qui tranche un désaccord entre l’AMF et le PNF sur les poursuites ?', ['Le garde des Sceaux', 'Le procureur général près la cour d’appel de Paris', 'Le Conseil d’État'], [1], 'Mécanisme d’aiguillage de la loi du 21 juin 2016.'],
  ['Plafond de l’amende d’intérêt public d’une CJIP :', ['10 % du chiffre d’affaires', '30 % du chiffre d’affaires moyen annuel des trois derniers exercices', '1 M€'], [1], ''],
  ['La CJIP emporte déclaration de culpabilité de la personne morale.', V, [1], 'C’est l’un de ses intérêts : la société conserve notamment l’accès aux marchés publics.'],
]);
})();
