/* QCM et séries de questions supplémentaires : assurances, fiscal, sûretés approfondi.
   Rédigés à partir des fiches du site. */
(() => {
const V = ['Vrai', 'Faux'];
const SERIE = [['Exactitude des notions', 6], ['Distinctions et conditions', 6], ['Exemples et jurisprudence', 4], ['Clarté du raisonnement', 4]];
const CONSIGNE = 'Réponds successivement aux questions, en expliquant ton raisonnement. Compte environ 15 à 20 minutes par question.\n';

/* ---------- Droit des assurances ---------- */
{
const E = CD.entrainement('assurances', 'Entraînement rédigé à partir des fiches du site (droit des assurances)');
E.qcm('qcm-ass-plus-contrat', 'Le contrat : qualification, risque et exclusions', 'ass-contrat', 12, [
  ['À quelle date apprécie-t-on l’aléa du contrat d’assurance ?', ['Au jour du sinistre', 'Au jour de la conclusion du contrat', 'Au jour du paiement de la première prime'], [1], 'Un risque déjà réalisé au jour de la conclusion prive le contrat d’aléa.'],
  ['Qu’est-ce qui distingue l’assurance du jeu ?', ['Le montant de la mise', 'L’assurance protège contre un risque existant, le jeu crée le risque', 'La présence d’un aléa'], [1], 'Les deux contrats comportent un aléa : le critère tient à l’origine du risque.'],
  ['Le Code des assurances donne une définition générale du contrat d’assurance.', V, [1], 'On le définit par ses éléments : un risque, une prime, une prestation, et un intérêt d’assurance.'],
  ['Selon l’arrêt du 23 novembre 2004, l’assurance-vie :', ['N’est jamais une assurance', 'Comporte un aléa lié à la durée de la vie humaine', 'Est une libéralité'], [1], 'Le principe indemnitaire ne s’applique pas pour autant à toute assurance-vie : c’est une assurance de personnes, souvent forfaitaire.'],
  ['L’assuré a répondu inexactement, sans mauvaise foi, à une question précise de l’assureur. Le sinistre survient. Sanction ?', ['Nullité du contrat', 'Réduction de l’indemnité : dommage × prime payée ÷ prime due', 'Aucune'], [1], 'La nullité suppose la mauvaise foi, que l’assureur doit prouver. Sinon, réduction proportionnelle (art. L. 113-9).'],
  ['Pour annuler le contrat pour fausse déclaration intentionnelle, l’assureur doit prouver un lien entre le mensonge et le sinistre.', V, [1], 'Il suffit que la fausse déclaration change l’objet du risque ou en diminue l’opinion pour l’assureur.'],
  ['Depuis la chambre mixte de 2014, l’assuré peut se voir reprocher une fausse déclaration :', ['Sur tout élément qu’il aurait dû signaler spontanément', 'Seulement en réponse à une question précise de l’assureur', 'Seulement s’il a signé le questionnaire'], [1], 'Pas de question, pas de fausse réponse.'],
  ['Une clause d’exclusion est valable si elle est : (plusieurs réponses)', ['Très apparente', 'Formelle', 'Limitée, sans vider la garantie de sa substance', 'Rédigée par un courtier'], [0, 1, 2], 'L’assuré prouve que le sinistre entre dans l’objet de la garantie ; l’assureur prouve l’exclusion.'],
  ['L’assuré a commis une faute lourde, sans vouloir le dommage. L’assureur doit-il garantir ?', ['Non, la faute lourde est assimilée à l’intention', 'Oui, seule la faute intentionnelle ou dolosive est exclue par la loi', 'Seulement pour moitié'], [1], 'La faute dolosive suppose de savoir que le dommage est inéluctable ; la faute simple ou lourde reste couverte.'],
]);
E.qcm('qcm-ass-plus-sinistre', 'Le sinistre, le recours et la prescription', 'ass-sinistre', 12, [
  ['Quel est le délai minimal de déclaration d’un vol ?', ['2 jours ouvrés', '5 jours ouvrés', '15 jours'], [0], '5 jours ouvrés en principe ; 15 jours concernent la déclaration des circonstances nouvelles qui aggravent le risque.'],
  ['L’assuré déclare son sinistre en retard. Pour opposer la déchéance, l’assureur doit :', ['Simplement constater le retard', 'Prévoir la déchéance dans le contrat et prouver son préjudice', 'Saisir le juge'], [1], 'Tout retard ne supprime donc pas l’indemnité.'],
  ['En cas de déclaration frauduleuse du sinistre, l’assureur doit prouver un préjudice.', V, [1], 'L’assureur prouve la fraude, pas un préjudice.'],
  ['Avant d’exercer son recours subrogatoire contre le responsable, l’assureur doit :', ['Avoir payé l’indemnité', 'Obtenir l’accord de l’assuré', 'Avoir mis en demeure le responsable'], [0], 'Payer d’abord, agir ensuite, dans la limite du montant versé (art. L. 121-12).'],
  ['L’assureur peut-il se retourner contre l’enfant de l’assuré qui a causé le dommage ?', ['Oui, toujours', 'Non, sauf malveillance', 'Oui, si l’enfant est majeur'], [1], 'Les proches sont protégés contre le recours, sauf malveillance.'],
  ['Le délai de prescription des actions dérivant du contrat d’assurance est en principe de :', ['2 ans', '5 ans', '10 ans'], [0], 'La prescription biennale ; 5 ans pour la sécheresse selon le cours.'],
  ['Les parties peuvent-elles allonger ce délai par une clause ?', ['Oui', 'Non', 'Oui, pour les grands risques uniquement'], [1], 'Art. L. 114-3 : pas d’aménagement par contrat.'],
  ['Le contrat ne rappelle pas les règles de la prescription. Conséquence ?', ['Le contrat est nul', 'Le délai est inopposable à l’assuré', 'Le délai passe à 5 ans'], [1], 'L’assureur doit informer l’assuré ; une information incomplète rend le délai inopposable.'],
  ['La victime qui agit directement contre l’assureur du responsable est soumise à la prescription biennale.', V, [1], 'Le tiers victime n’est pas partie au contrat : les deux ans ne lui sont pas opposables.'],
]);
E.exo('question', 'question-ass-plus-serie', 'Série de questions : le risque et la garantie', 'ass-contrat', 75,
CONSIGNE +
`- **1.** L’aléa suffit-il à définir le contrat d’assurance ?
- **2.** Distingue la sanction de la fausse déclaration intentionnelle et celle de la fausse déclaration non intentionnelle.
- **3.** Distingue l’exclusion de garantie et la déchéance.
- **4.** Quelles sont les limites au recours subrogatoire de l’assureur ?`,
[
  ['1. L’aléa et la définition', `Le Code ne définit pas l’assurance. On la définit par trois éléments : un **risque**, une **prime**, une **prestation**, avec un **intérêt d’assurance**.
L’aléa est nécessaire : il s’apprécie au jour de la **conclusion** du contrat, non au jour du sinistre. Mais il ne suffit pas : le jeu comporte aussi un aléa. La différence : le jeu crée le risque, l’assurance protège contre un risque subi.
Exemple de discussion : l’assurance-vie, longtemps contestée, comporte un aléa lié à la durée de la vie humaine (23 novembre 2004).`],
  ['2. Les fausses déclarations', `**Point de départ** : depuis la chambre mixte de 2014, l’assuré ne répond que des questions précises posées par l’assureur.
**Mauvaise foi** (art. L. 113-8) : nullité du contrat, même sans lien avec le sinistre. L’assureur prouve la mauvaise foi.
**Absence de mauvaise foi** (art. L. 113-9) : avant sinistre, maintien avec surprime ou résiliation ; après sinistre, réduction de l’indemnité : dommage × prime payée ÷ prime due.
**Piège** : inverser la fraction, ou exiger un lien de causalité pour la nullité.`],
  ['3. Exclusion et déchéance', `**Exclusion** : le risque n’est pas couvert dès l’origine. Elle doit être formelle, limitée et très apparente (art. L. 112-4 pour la typographie). L’assureur la prouve.
**Déchéance** : le risque était couvert, mais l’assuré perd son droit à l’indemnité à cause de son comportement après le sinistre (retard de déclaration, fraude).
**Conditions** de la déchéance pour retard : une clause et un préjudice prouvé par l’assureur ; pour la fraude, la preuve de la fraude suffit.
**Méthode** : on vérifie d’abord l’objet de la garantie, puis les exclusions, puis l’éventuelle déchéance. Ne pas se fier au titre de la clause.`],
  ['4. Le recours subrogatoire', `**Conditions** (art. L. 121-12) : avoir payé l’indemnité ; le recours est limité au montant versé.
**Domaine** : assurances de dommages. Pas de subrogation pour un capital décès forfaitaire.
**Immunité** : pas de recours contre les proches de l’assuré, sauf malveillance.
**Intérêt** : le principe indemnitaire interdit à l’assuré de s’enrichir ; le recours fait peser la charge finale sur le responsable.`],
], SERIE);
}

/* ---------- Droit fiscal de l’entreprise ---------- */
{
const E = CD.entrainement('fiscal-1', 'Entraînement rédigé à partir des fiches du site (droit fiscal de l’entreprise)');
E.qcm('qcm-fiscal-plus-champ', 'Champ de l’impôt : IS, cédules, BIC, territorialité', 'fiscal-is-societes', 12, [
  ['Quelles sont les trois voies qui mènent une société à l’IS ?', ['Nature, option, activité lucrative', 'Taille, capital, nationalité', 'Forme, siège, chiffre d’affaires'], [0], 'SA, SAS, SARL et SCA sont soumises à l’IS par nature.'],
  ['Jusqu’à quand une société peut-elle opter pour l’IS ?', ['La fin du troisième mois de l’exercice', 'La clôture de l’exercice', 'Le dépôt de la première déclaration'], [0], ''],
  ['Pour savoir si une association est soumise aux impôts commerciaux, on vérifie d’abord :', ['Son nombre d’adhérents', 'La gestion désintéressée, puis la règle des 4 P', 'Son objet statutaire seulement'], [1], 'Les 4 P : produit, public, prix, publicité.'],
  ['Un propriétaire loue un appartement meublé. Dans quelle catégorie ?', ['Revenus fonciers', 'BIC', 'BNC'], [1], 'La location nue relève des revenus fonciers, la location meublée des BIC.'],
  ['Une activité illicite n’est pas imposable.', V, [1], 'Les BIC supposent habitude, exercice pour son propre compte et but lucratif : le caractère illicite n’empêche pas l’imposition.'],
  ['Deux ventes peuvent-elles suffire à caractériser une activité habituelle ?', ['Non, il faut au moins dix actes', 'Oui, si elles sont importantes et révèlent une activité habituelle', 'Seulement pour un commerçant inscrit'], [1], 'La réalité de l’activité l’emporte sur le nom.'],
  ['Pour être domicilié fiscalement en France au sens de l’article 4 B, il faut :', ['Remplir tous les critères', 'Remplir un seul critère', 'Séjourner plus de 183 jours'], [1], 'Le domicile ne se réduit pas à 183 jours. Effet : imposition des revenus mondiaux, sous réserve des conventions.'],
  ['Une société française est toujours imposée sur ses bénéfices mondiaux.', V, [1], 'L’IS est territorial : il vise les bénéfices des entreprises exploitées en France (établissement, représentant, cycle commercial complet).'],
  ['L’article 57 CGI compare :', ['Le prix pratiqué dans le groupe et celui qu’auraient retenu des entreprises indépendantes', 'Le bénéfice français et le bénéfice étranger', 'Les taux d’impôt de deux États'], [0], 'C’est le principe du prix de pleine concurrence.'],
]);
E.qcm('qcm-fiscal-plus-resultat', 'Le résultat imposable : produits, charges, provisions, déficits', 'fiscal-resultat', 15, [
  ['Le résultat fiscal se calcule ainsi :', ['Résultat comptable + réintégrations − déductions', 'Chiffre d’affaires − charges payées', 'Résultat comptable − impôt'], [0], 'Réintégrer augmente le résultat ; déduire le diminue.'],
  ['Quand le produit d’une vente de meuble est-il rattaché ?', ['Au paiement', 'À la livraison', 'À la signature du devis'], [1], 'En BIC, on n’attend pas le paiement : le produit est pris en compte dès que la créance est acquise.'],
  ['Une remise de dette consentie à une entreprise est, chez elle :', ['Un produit imposable', 'Une charge', 'Sans effet fiscal'], [0], ''],
  ['Quelles sont les conditions de fond de la déduction d’une charge ? (plusieurs réponses)', ['Une vraie charge, qui diminue l’actif net', 'Engagée dans l’intérêt de l’entreprise', 'Absence d’exclusion par un texte', 'Payée avant la clôture'], [0, 1, 2], 'Il faut aussi une justification et un rattachement au bon exercice : la dette doit être certaine dans son principe et déterminée dans son montant.'],
  ['Un prêt très risqué consenti par une banque est-il, pour cette seule raison, un acte anormal de gestion ?', ['Oui', 'Non, depuis 2016', 'Oui, si le prêt n’est pas remboursé'], [1], 'L’acte anormal suppose un appauvrissement à des fins étrangères à l’intérêt de l’entreprise.'],
  ['Une provision pour un risque général et non précisé est déductible.', V, [1], 'Conditions : charge déductible, précise, probable, liée à un événement en cours à la clôture.'],
  ['À l’IS, une société a un bénéfice de 4 M€ et des déficits antérieurs importants. Combien peut-elle imputer cette année ?', ['1 M€', '2,5 M€', '4 M€'], [1], '1 M€ + 50 % du surplus (3 M€), soit 2,5 M€. Le report en avant n’est pas limité à six ans à l’IS.'],
  ['Le report en arrière (carry-back) produit :', ['Une déduction sur le bénéfice suivant', 'Une créance sur l’État', 'Un remboursement immédiat'], [1], 'Report sur un an, dans la limite de 1 M€ ; la créance est remboursable au bout de cinq ans.'],
  ['À l’IR, un déficit BIC professionnel peut être reporté pendant :', ['Trois ans', 'Six ans', 'Sans limite'], [1], ''],
]);
E.exo('question', 'question-fiscal-plus-serie', 'Série de questions : déterminer et imposer le résultat', 'fiscal-charges', 75,
CONSIGNE +
`- **1.** Comment passe-t-on du résultat comptable au résultat fiscal ?
- **2.** Définis l’acte anormal de gestion et précise ses limites.
- **3.** Quelles sont les conditions de déduction d’une provision ?
- **4.** Compare le traitement des déficits à l’IR et à l’IS.`,
[
  ['1. Du comptable au fiscal', `On part du **résultat comptable**, puis on applique les règles fiscales : **résultat fiscal = résultat comptable + réintégrations − déductions**.
Exemples : réintégration d’une charge non déductible (amende légale, IS lui-même) ; déduction d’un produit exonéré.
Rattachement : produit lorsque la créance est acquise (vente : livraison ; prestation : achèvement) ; charge lorsque la dette est certaine dans son principe et déterminée dans son montant.
Piège : réintégrer une somme jamais déduite.`],
  ['2. L’acte anormal de gestion', `**Définition** : un appauvrissement de l’entreprise, à des fins étrangères à son intérêt (Croë Suisse).
**Liberté de gestion** : l’administration ne juge pas l’opportunité des choix ; se tromper est permis. Le risque excessif ne suffit pas (Monte Paschi Banque, 2016).
**Contrepartie** : un avantage consenti peut être justifié par une contrepartie pour l’entreprise.
**Articulation** : l’article 57 vise les transferts de bénéfices vers une entreprise étrangère liée ; une interdiction légale de déduire se passe du débat sur l’intérêt de l’entreprise.`],
  ['3. Les provisions', `Quatre conditions de fond : une **charge déductible** ; **précise** ; **probable** ; liée à un **événement en cours à la clôture**.
Un risque général ne suffit pas. Seules des statistiques internes peuvent étayer la probabilité.
Toute provision finit par une **reprise**, qui constitue un produit.
Ne pas confondre provision (charge probable) et amortissement (dépréciation d’une immobilisation).`],
  ['4. Les déficits', `**IR** : le déficit BIC professionnel s’impute sur le revenu global ; l’excédent se reporte pendant six ans.
**IS** : report en avant sans limite de durée, mais plafonné chaque année à 1 M€ + 50 % du bénéfice au-delà ; report en arrière sur un an, dans la limite de 1 M€, qui fait naître une créance sur l’État remboursable au bout de cinq ans.
**Pièges** : utiliser deux fois le même déficit ; déduire la créance de carry-back du bénéfice au lieu de payer l’impôt avec elle.`],
], SERIE);
}

/* ---------- Fiscal approfondi ---------- */
CD.entrainement('fiscal-approfondi-1', 'Entraînement rédigé à partir des fiches du site (droit fiscal approfondi)')
.qcm('qcm-fiscal-app-plus-gestion', 'Liberté de gestion et méthode du cas fiscal', 'fiscal-app-gestion', 8, [
  ['Quels sont les deux éléments de l’acte anormal de gestion ?', ['Une erreur et une perte', 'Un appauvrissement et un but étranger à l’intérêt de l’entreprise', 'Un risque et une absence de contrepartie écrite'], [1], 'Se tromper est permis ; s’appauvrir pour avantager un tiers ne l’est pas.'],
  ['L’article 57 CGI peut s’appliquer entre deux sociétés françaises.', V, [1], 'Il vise un bénéfice transféré indirectement à une entreprise étrangère liée.'],
  ['Une dépense dont la loi interdit la déduction : faut-il discuter de l’intérêt de l’entreprise ?', ['Oui, toujours', 'Non, l’interdiction légale suffit', 'Seulement en cas de contrôle'], [1], ''],
  ['Dans un cas pratique fiscal, l’ordre de raisonnement est :', ['Taux, résultat, impôt, territoire', 'Impôt, territoire, résultat, traitement', 'Territoire, taux, déficit, impôt'], [1], 'Piège : commencer par le taux. On traite une dépense à la fois.'],
  ['Où lire la doctrine de l’administration fiscale ?', ['Au BOFiP', 'Au Journal officiel uniquement', 'Dans le CGI'], [0], 'La doctrine doit toujours être datée.'],
]);

/* ---------- Sûretés approfondi ---------- */
{
const E = CD.entrainement('suretes-approfondi', 'Entraînement rédigé à partir des fiches du site (droit des sûretés approfondi)');
E.qcm('qcm-suretes-app-plus-personnelles', 'Cautionnement et procédure collective', 'suretes-td1', 12, [
  ['Selon la chambre mixte du 8 juin 2007 (ancien droit), la caution pouvait-elle invoquer la nullité relative pour dol du contrat principal ?', ['Oui', 'Non, c’était une exception purement personnelle au débiteur', 'Oui, si le débiteur était en procédure collective'], [1], 'Depuis 2022, l’article 2298 permet à la caution d’opposer les exceptions personnelles au débiteur ou inhérentes à la dette.'],
  ['L’article 2298 s’applique à un cautionnement conclu en 2019.', V, [1], 'Il vise les cautionnements conclus à compter du 1er janvier 2022.'],
  ['Sanction d’un cautionnement disproportionné depuis la réforme de 2021 :', ['Décharge totale', 'Réduction du cautionnement', 'Nullité'], [1], 'Article 2300.'],
  ['Une SA garantit la dette d’un tiers sans autorisation préalable de son conseil. Selon l’arrêt du 3 décembre 2025 :', ['La garantie est inopposable à la société, sans ratification possible', 'La garantie peut être ratifiée ensuite', 'La garantie est valable si le dirigeant l’a signée'], [0], ''],
  ['Quelle information la caution doit-elle recevoir chaque année ?', ['Une information annuelle avant le 31 mars', 'Un relevé mensuel', 'Aucune'], [0], 'Article 2302. L’article 2303 impose aussi d’informer la caution du premier incident de paiement.'],
  ['La société créancière fusionne. Les dettes nées après la fusion sont-elles garanties ?', ['Oui, automatiquement', 'Seulement avec l’accord exprès de la caution', 'Jamais'], [1], 'Article 2318 : seules les dettes nées avant l’opération restent garanties, sauf accord exprès.'],
  ['Un créancier titulaire d’une sûreté peut se dispenser de déclarer sa créance à la procédure collective.', V, [1], 'Oublier de déclarer une créance garantie est un piège classique.'],
  ['Après la cessation des paiements, une hypothèque est consentie pour garantir un ancien prêt. Son sort ?', ['Elle est valable', 'Elle est nulle, sauf si elle remplace une sûreté antérieure équivalente', 'Elle est seulement inopposable aux cautions'], [1], 'Article L. 632-1, I, 6° C. com. : une sûreté nouvelle pour une dette ancienne en période suspecte est nulle.'],
  ['Le délai pour revendiquer un meuble dans une procédure collective est de :', ['Un mois', 'Trois mois après la publication du jugement d’ouverture', 'Un an'], [1], 'Article L. 624-9 C. com.'],
]);
E.qcm('qcm-suretes-app-plus-reelles', 'Rétention, gage, nantissement, hypothèque, propriété', 'suretes-td3', 12, [
  ['Le rétenteur peut-il opposer son droit au propriétaire qui n’est pas son débiteur ?', ['Non', 'Oui : c’est un droit réel opposable à tous (Com., 3 mai 2006)', 'Seulement s’il est de bonne foi'], [1], ''],
  ['Le garagiste a rendu volontairement le véhicule. Peut-il le retenir de nouveau lors d’une réparation suivante pour les anciennes factures ?', ['Oui', 'Non : la restitution volontaire éteint la rétention, et les conventions sont distinctes', 'Oui, s’il s’agit du même client'], [1], 'Com., 23 juin 1964.'],
  ['Qui peut demander la nullité du gage de la chose d’autrui ?', ['Tout intéressé', 'Le seul créancier qui ignorait que la chose n’appartenait pas au constituant', 'Le propriétaire uniquement'], [1], 'Article 2335 : nullité relative.'],
  ['Le créancier gagiste dépositaire du bien peut-il l’utiliser ?', ['Oui, pour le conserver', 'Non : il le garde et le conserve, sans en user ni l’administrer', 'Oui, avec l’accord du juge'], [1], 'Com., 12 juillet 2005.'],
  ['Quels sont les modes de réalisation du gage ? (plusieurs réponses)', ['La vente', 'L’attribution judiciaire', 'Le pacte commissoire', 'La voie parée stipulée dès la constitution'], [0, 1, 2], 'La voie parée stipulée dès la constitution est prohibée.'],
  ['L’hypothèque rend l’immeuble invendable.', V, [1], 'Le tiers détenteur peut payer, délaisser ou purger.'],
  ['Deux hypothèques sont inscrites le même jour. Comment se règle le concours ?', ['Par l’heure d’inscription', 'Par contribution', 'Au profit du premier acte signé'], [1], 'Com., 5 mai 2014.'],
  ['Une sûreté réelle consentie pour garantir la dette d’autrui est :', ['Un cautionnement', 'Une sûreté réelle, qui n’est pas un cautionnement', 'Une garantie autonome'], [1], ''],
  ['Le vendeur avec réserve de propriété peut-il revendiquer le prix de revente déjà cédé à un tiers ?', ['Oui', 'Non', 'Seulement si l’acheteur est en liquidation'], [1], 'La subrogation réelle sur le prix (1989) ne joue pas pour une créance déjà payée ou cédée (2010).'],
]);
E.exo('question', 'question-suretes-app-plus-serie', 'Série de questions : l’efficacité des sûretés', 'suretes-app-procedure', 75,
CONSIGNE +
`- **1.** Pourquoi dit-on qu’une sûreté se juge au jour où le débiteur ne paie plus ?
- **2.** Distingue le pacte commissoire et la voie parée.
- **3.** Quelle protection l’information de la caution apporte-t-elle ?
- **4.** La réserve de propriété est-elle une sûreté efficace face à la revente du bien ?`,
[
  ['1. La sûreté à l’épreuve de la procédure', `Une sûreté sert quand le débiteur est défaillant, souvent en procédure collective. Il faut alors vérifier :
- la **déclaration** de la créance, même garantie ;
- la **période suspecte** : une sûreté nouvelle pour une dette ancienne est nulle (art. L. 632-1, I, 6°), sauf remplacement d’une sûreté équivalente ;
- le sort de la **rétention** : la rétention fictive du gagiste est inopposable pendant l’observation et le plan, sauf cession d’activité ;
- la **revendication** des meubles dans les trois mois (art. L. 624-9).
Conclusion : la valeur d’une sûreté se mesure à sa résistance à la procédure, non à sa constitution.`],
  ['2. Pacte commissoire et voie parée', `**Pacte commissoire** : clause par laquelle le créancier devient propriétaire du bien à défaut de paiement. Nul avant 2006 (ancien art. 2078), il est aujourd’hui admis comme mode de réalisation, avec la vente et l’attribution judiciaire.
**Voie parée** : clause permettant de vendre le bien sans respecter les formes des voies d’exécution. Elle est prohibée si elle est stipulée dès la constitution.
**Cas particulier** : pour une dette professionnelle, vente simplifiée après huit jours (art. 2346).`],
  ['3. L’information de la caution', `**Information annuelle** avant le 31 mars (art. 2302) et **information du premier incident de paiement** (art. 2303).
**But** : permettre à la caution de mesurer son engagement et de réagir avant que la dette ne s’alourdisse.
**Autres protections** : réduction du cautionnement disproportionné (art. 2300) ; transmission limitée aux héritiers pour les dettes nées avant le décès (art. 2317) ; en cas de fusion du créancier, seules les dettes nées avant l’opération sont garanties, sauf accord exprès (art. 2318).`],
  ['4. La réserve de propriété face à la revente', `**Principe** : le vendeur impayé revendique le bien, à condition qu’il existe en nature.
**Revente** : le prix de revente est subrogé à la marchandise (1989) ; le vendeur peut revendiquer le prix encore impayé (art. L. 624-18).
**Limites** : pas de subrogation sur une créance déjà payée ou cédée (2010) ; l’action contre le sous-acquéreur est personnelle (2009) ; pour des sommes d’argent, il faut déclarer, non revendiquer (2013).
**Conclusion** : une sûreté efficace, mais fragile dès que le bien ou son prix quitte le patrimoine du débiteur.`],
], SERIE);
}
})();
