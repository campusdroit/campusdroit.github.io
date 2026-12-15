/* Renfort M1 — Comptabilité (contrôle fiscal), droit pénal des affaires, droit fiscal 1 et droit fiscal approfondi (décembre 2026).
   Comptabilité et pénal : QCM seulement (choix pédagogique du site : questions de cours pour ces matières).
   Textes : LPF, CGI, Code pénal, Code de commerce, Code de procédure pénale. */
(() => {
const X = CD.pourquoi;

/* ===================== Comptabilité et contrôle fiscal ===================== */
{
const E = CD.entrainement('comptabilite', 'Renfort M1 rédigé à partir des fiches du site, du LPF et du CGI');
E.qcm('qcm-compta-m1-procedure', 'Niveau M1 · Contrôle fiscal : garanties, délais, sanctions et contentieux', 'compta-rectification', 22, [
  ['Une PME reçoit un avis de vérification qui ne mentionne pas qu’elle peut se faire assister d’un conseil de son choix. Quelle est la conséquence ?',
    ['La procédure d’imposition est irrégulière, ce qui entraîne la décharge des impositions qui en résultent', 'Aucune, si le dirigeant connaissait ce droit', 'Une simple amende pour le vérificateur', 'L’avis doit être renvoyé, sans effet sur les impositions'], [0],
    X('l’avis de vérification doit préciser que le contribuable a la faculté de se faire assister d’un conseil de son choix, à peine de nullité de la procédure (art. L. 47 LPF). C’est une garantie substantielle.',
      '« connaissance du droit » : la loi exige la mention, peu importe ce que savait le contribuable. « Amende » : aucune sanction de ce type. « Sans effet » : l’irrégularité vicie la procédure.',
      'la charte des droits et obligations du contribuable vérifié doit aussi être remise ; ses garanties sont opposables à l’administration.')],
  ['L’exercice clos le 31 décembre 2023 d’une société soumise à l’IS peut être rectifié jusqu’à quelle date (hors cas particuliers) ?',
    ['Le 31 décembre 2026', 'Le 31 décembre 2024', 'Le 31 décembre 2029', 'Sans limite'], [0],
    X('le droit de reprise s’exerce jusqu’à la fin de la troisième année qui suit celle au titre de laquelle l’imposition est due (art. L. 169 LPF) : imposition due au titre de 2023, reprise jusqu’au 31 décembre 2026.',
      '« 2024 » : trop court. « 2029 » : un délai plus long n’existe que dans des cas particuliers (par exemple dix ans pour les activités occultes, art. L. 169 al. 2). « Sans limite » : faux.',
      'la proposition de rectification interrompt la prescription (art. L. 189 LPF) : elle doit donc être notifiée avant le 31 décembre 2026.')],
  ['Après réception d’une proposition de rectification, de combien de temps dispose le contribuable pour présenter ses observations ?',
    ['Trente jours, prorogeables de trente jours sur demande', 'Quinze jours, non prorogeables', 'Deux mois', 'Jusqu’à la mise en recouvrement'], [0],
    X('le contribuable dispose de trente jours pour répondre ; ce délai est prorogé de trente jours sur demande présentée dans le délai initial (art. L. 57 et R. 57-1 LPF).',
      'les autres délais sont inexacts.',
      'en cas de désaccord persistant, il peut saisir le supérieur hiérarchique, l’interlocuteur départemental, et, dans certains cas, la commission départementale.')],
  ['Une entreprise n’a pas déposé sa déclaration de résultat malgré une mise en demeure. L’administration la taxe d’office. Qui supporte la charge de la preuve dans le contentieux ?',
    ['Le contribuable, qui doit démontrer l’exagération de l’imposition', 'L’administration, toujours', 'Le juge, qui recherche la vérité', 'Ils la partagent à égalité'], [0],
    X('en cas de taxation d’office, la charge de la preuve incombe au contribuable (art. L. 193 LPF).',
      '« l’administration toujours » : c’est la règle de la procédure contradictoire, quand le contribuable a refusé les rectifications et que la commission n’a pas donné raison à l’administration. « Le juge » et « à égalité » : sans base.',
      'la taxation d’office prive aussi le contribuable de certaines garanties (pas de saisine de la commission départementale).')],
  ['Lesquels de ces montages peuvent être écartés au titre de l’abus de droit fiscal de l’article L. 64 du LPF ? (plusieurs réponses)',
    ['Un acte fictif', 'Un acte qui, recherchant le bénéfice d’une application littérale des textes à l’encontre des objectifs de leurs auteurs, n’a pu être inspiré par aucun autre motif que fiscal', 'Le simple choix de la forme sociale la moins imposée, pour une activité réelle', 'Un acte dont le but principal, mais non exclusif, est fiscal'], [0, 1],
    X('l’article L. 64 LPF vise les actes fictifs et la fraude à la loi (but exclusivement fiscal, contraire à l’objectif du texte). Les rehaussements sont assortis d’une majoration de 80 % (40 % si le contribuable n’a pas eu l’initiative principale ni n’en a été le principal bénéficiaire, art. 1729 b CGI).',
      '« choix de la forme sociale » : liberté de gestion fiscale, pas un abus. « But principal » : relève du « mini abus de droit » de l’article L. 64 A, applicable aux actes réalisés depuis 2020, qui n’entraîne pas la majoration de l’article 1729 b.',
      'le comité de l’abus de droit fiscal peut être saisi ; s’il donne raison à l’administration, la charge de la preuve passe au contribuable.')],
  ['Dans quel délai un contribuable qui a subi une procédure de rectification peut-il présenter sa réclamation contentieuse ?',
    ['Jusqu’au 31 décembre de la troisième année suivant celle de la proposition de rectification', 'Deux mois après la mise en recouvrement', 'Jusqu’au 31 décembre de l’année suivante seulement', 'Sans délai'], [0],
    X('en cas de procédure de reprise, le contribuable dispose d’un délai égal à celui de l’administration : jusqu’au 31 décembre de la troisième année suivant celle de la proposition de rectification (art. R. 196-3 LPF).',
      '« deux mois » : délai pour saisir le tribunal après la décision de rejet de la réclamation. « Année suivante seulement » et « sans délai » : inexacts.',
      'le délai de droit commun est fixé par l’article R. 196-1 (en général le 31 décembre de la deuxième année suivant la mise en recouvrement ou le versement).')],
  ['Un contribuable veut contester un rappel d’impôt sur les sociétés. Quelle est la bonne démarche ?',
    ['Présenter d’abord une réclamation à l’administration, puis saisir le tribunal administratif en cas de rejet', 'Saisir directement le tribunal administratif', 'Saisir directement le tribunal judiciaire', 'Saisir le Conseil d’État'], [0],
    X('la réclamation préalable est obligatoire (art. L. 190 et R. 190-1 LPF). Pour les impôts directs et la TVA, le juge compétent est le juge administratif.',
      '« directement » : irrecevable sans réclamation préalable. « Tribunal judiciaire » : compétent pour les droits d’enregistrement et assimilés. « Conseil d’État » : juge de cassation.',
      'la réclamation peut être assortie d’une demande de sursis de paiement, sous réserve de garanties.')],
  ['Un rappel d’impôt résulte d’une omission délibérée de recettes, sans manœuvres frauduleuses. Quelles sommes s’ajoutent au principal ? (plusieurs réponses)',
    ['L’intérêt de retard, au taux de 0,20 % par mois', 'Une majoration de 40 % pour manquement délibéré', 'Une majoration de 80 %', 'Une amende pénale automatique'], [0, 1],
    X('l’intérêt de retard (art. 1727 CGI) répare le préjudice du Trésor ; la majoration de 40 % sanctionne le manquement délibéré (art. 1729 a). La majoration de 80 % suppose un abus de droit, des manœuvres frauduleuses ou une dissimulation de prix.',
      '« 80 % » : il faudrait des manœuvres frauduleuses. « Amende pénale automatique » : la fraude fiscale pénale suppose des poursuites distinctes (art. 1741 CGI).',
      'la preuve du caractère délibéré incombe à l’administration (art. L. 195 A LPF).')],
  ['Un vérificateur emporte les documents comptables dans ses bureaux et y mène l’essentiel de la vérification, sans que l’entreprise l’ait demandé. Que retenir ?',
    ['La procédure est irrégulière : la vérification se déroule en principe dans l’entreprise, pour permettre un débat oral et contradictoire', 'C’est régulier, le lieu est indifférent', 'C’est régulier si l’entreprise n’a pas protesté', 'C’est obligatoire pour les grandes entreprises'], [0],
    X('la jurisprudence du Conseil d’État impose que la vérification ait lieu, en principe, dans les locaux de l’entreprise ; elle peut se dérouler ailleurs à la demande écrite du contribuable. L’emport des documents doit être demandé par écrit par le contribuable. Ces règles garantissent un débat oral et contradictoire.',
      '« lieu indifférent » et « pas de protestation » : la garantie existe indépendamment de toute réclamation sur le moment. « Grandes entreprises » : aucune règle de ce type.',
      'l’absence de débat oral et contradictoire est une irrégularité substantielle, qui entraîne la décharge.')],
  ['Pour les impôts directs et la TVA, la vérification sur place des livres et documents comptables d’une petite entreprise (sous les seuils légaux) peut-elle durer plus de trois mois ?',
    ['Non, en principe, sous peine de nullité de l’imposition, sauf exceptions prévues par la loi', 'Oui, sans limite', 'Oui, jusqu’à un an', 'Non, elle ne peut pas dépasser un mois'], [0],
    X('l’article L. 52 LPF limite à trois mois la vérification sur place des entreprises dont le chiffre d’affaires ne dépasse pas certains seuils, à peine de nullité de l’imposition. La loi prévoit des exceptions (activités occultes, comptabilité non probante, etc.).',
      '« sans limite » et « un an » : contraires au texte. « Un mois » : inventé.',
      'les seuils renvoient au régime des micro-entreprises et sont actualisés : vérifie le montant en vigueur dans ton cours.')],
]);
}

/* ===================== Droit pénal des affaires ===================== */
{
const E = CD.entrainement('penal-affaires', 'Renfort M1 rédigé à partir des fiches du site et du Code pénal');
E.qcm('qcm-penal-m1-raisonner', 'Niveau M1 · Qualifier et distinguer : escroquerie, abus de confiance, ABS, recel, blanchiment, probité', 'penal-abus-biens-sociaux', 22, [
  ['Un commerçant obtient un crédit en présentant de faux bons de commande, appuyés par l’attestation d’un complice se présentant comme client. Quelle qualification ?',
    ['Escroquerie par manœuvres frauduleuses', 'Simple mensonge, non punissable', 'Abus de confiance', 'Vol'], [0],
    X('l’escroquerie suppose l’usage d’un faux nom, d’une fausse qualité, de l’abus d’une qualité vraie ou de manœuvres frauduleuses, déterminant une remise (art. 313-1 C. pén.). Le mensonge corroboré par l’intervention d’un tiers ou par une mise en scène devient une manœuvre frauduleuse.',
      '« simple mensonge » : il ne suffit pas, mais il y a ici un élément extérieur (le tiers complice). « Abus de confiance » : il suppose une remise à titre précaire suivie d’un détournement ; ici, c’est la tromperie qui provoque la remise. « Vol » : la remise est volontaire, même viciée.',
      'peines : cinq ans d’emprisonnement et 375 000 euros d’amende.')],
  ['Sur quels biens peut porter un abus de confiance ? (plusieurs réponses)',
    ['Des fonds', 'Un fichier de clientèle, bien incorporel', 'Un immeuble', 'Des marchandises remises pour être vendues'], [0, 1, 3],
    X('l’article 314-1 vise « des fonds, des valeurs ou un bien quelconque ». La chambre criminelle admet le détournement de biens incorporels (informations, fichier de clientèle).',
      '« immeuble » : la chambre criminelle juge que l’abus de confiance ne peut porter sur un immeuble.',
      'peines : trois ans d’emprisonnement et 375 000 euros d’amende.')],
  ['Le dirigeant d’une SAS fait payer par la société des travaux dans sa résidence secondaire, en 2018, et les fait passer en charges. Les comptes de 2018 ont été présentés à l’assemblée en 2019, avec une écriture anodine. L’infraction est découverte en 2025. Que retenir ? (plusieurs réponses)',
    ['L’abus de biens sociaux est applicable au président d’une SAS', 'Le délai de prescription est de six ans', 'Si les dépenses ont été dissimulées, le point de départ est reporté au jour où l’infraction est apparue, dans la limite de douze ans après les faits', 'Le point de départ est toujours la date des faits'], [0, 1, 2],
    X('l’abus de biens sociaux s’applique aux dirigeants de SARL, de SA et de SAS (art. L. 241-3, L. 242-6 et L. 244-1 C. com.). Le délit se prescrit par six ans (art. 8 CPP). Pour les infractions dissimulées, le point de départ est reporté au jour où l’infraction est apparue, sans que la prescription puisse dépasser douze ans à compter de la commission (art. 9-1 CPP).',
      '« toujours la date des faits » : la jurisprudence retient en principe la présentation des comptes annuels, et le report en cas de dissimulation.',
      'ici, une écriture « anodine » qui masque une dépense personnelle peut caractériser une dissimulation : on discutera si l’infraction est apparue dès la présentation des comptes ou seulement en 2025.')],
  ['Une société mère accorde un prêt sans intérêt à une filiale en difficulté. Son dirigeant invoque le « fait justificatif de groupe » (jurisprudence Rozenblum). Quelles conditions doit-il réunir ? (plusieurs réponses)',
    ['Un groupe structuré', 'Un intérêt économique, social ou financier commun, apprécié au regard d’une politique élaborée pour le groupe', 'Une contrepartie pour la société qui consent l’effort, sans déséquilibre entre les engagements', 'Un effort qui n’excède pas les possibilités financières de la société qui le supporte', 'L’accord écrit de l’administration fiscale'], [0, 1, 2, 3],
    X('Cass. crim., 4 févr. 1985, Rozenblum : le concours financier entre sociétés d’un groupe n’est pas un abus si ces conditions cumulatives sont réunies.',
      '« accord de l’administration fiscale » : sans rapport avec le droit pénal des sociétés.',
      'la jurisprudence applique ces conditions strictement : un effort qui menace la survie de la société qui le consent ne sera pas justifié.')],
  ['Un ami du dirigeant reçoit, en connaissance de cause, des vacances payées avec des fonds sociaux détournés. Quelle qualification ?',
    ['Recel d’abus de biens sociaux, en tant que bénéficiaire du produit en connaissance de cause', 'Aucune, il n’a rien détourné', 'Complicité de vol', 'Blanchiment automatiquement'], [0],
    X('le recel comprend le fait de bénéficier, par tout moyen, en connaissance de cause, du produit d’un crime ou d’un délit (art. 321-1 al. 2 C. pén.).',
      '« aucune » : le recel ne suppose pas d’avoir participé à l’infraction d’origine. « Vol » : il n’y a pas de soustraction. « Blanchiment » : il suppose une opération de dissimulation, de placement ou de conversion, ou une justification mensongère de l’origine des biens.',
      'le recel est une infraction continue : la prescription ne court qu’à compter de la fin de la détention ou du bénéfice.')],
  ['Un commerçant fait transiter de grosses sommes en espèces sur plusieurs comptes, sans aucune justification économique. Il soutient qu’on ne prouve pas l’infraction d’origine. Que prévoit la loi ?',
    ['Une présomption d’origine illicite lorsque les conditions de l’opération ne peuvent avoir d’autre justification que de dissimuler l’origine ou le bénéficiaire des fonds', 'Aucune poursuite sans preuve de l’infraction d’origine précise', 'Une présomption irréfragable de blanchiment pour toute opération en espèces', 'Seule l’administration fiscale peut agir'], [0],
    X('l’article 324-1-1 C. pén. présume que les biens ou revenus sont le produit d’un crime ou d’un délit dès lors que les conditions matérielles, juridiques ou financières de l’opération ne peuvent avoir d’autre justification que de dissimuler leur origine ou leur bénéficiaire effectif.',
      '« preuve de l’infraction d’origine » : c’est ce que la présomption évite. « Irréfragable » : la présomption est simple. « Administration fiscale » : sans rapport.',
      'l’auteur de l’infraction d’origine peut aussi être poursuivi pour le blanchiment de son propre produit (auto-blanchiment).')],
  ['Un élu reçoit une somme d’argent d’un entrepreneur après lui avoir attribué un marché, sans accord préalable. La corruption passive peut-elle être retenue ?',
    ['Oui : depuis 2011, le délit est constitué quel que soit le moment de la sollicitation ou de l’agrément, même après l’acte', 'Non, le pacte doit toujours précéder l’acte', 'Non, s’il s’agit d’un simple remerciement', 'Seulement si l’élu a sollicité la somme'], [0],
    X('l’article 432-11 C. pén. réprime le fait de solliciter ou d’agréer, « à tout moment », des avantages pour accomplir ou avoir accompli un acte de sa fonction. La loi de 2011 a supprimé l’exigence d’un pacte antérieur.',
      '« pacte antérieur » : c’était l’ancienne exigence, abandonnée. « Simple remerciement » : un avantage reçu en lien avec l’acte accompli est visé. « Seulement s’il sollicite » : l’agrément d’une offre suffit.',
      'l’entrepreneur encourt la corruption active (art. 433-1).')],
  ['Une société poursuivie pour corruption d’agent public étranger se voit proposer une convention judiciaire d’intérêt public (CJIP). Que retenir ? (plusieurs réponses)',
    ['Elle ne comporte pas de déclaration de culpabilité', 'L’amende d’intérêt public peut atteindre 30 % du chiffre d’affaires moyen annuel des trois derniers exercices', 'Elle peut comporter un programme de conformité sous le contrôle de l’Agence française anticorruption', 'Elle est ouverte aux personnes physiques dirigeantes'], [0, 1, 2],
    X('la CJIP (art. 41-1-2 CPP, issue de la loi Sapin 2 de 2016) est réservée aux personnes morales, pour la corruption, le trafic d’influence, le blanchiment de fraude fiscale et certaines infractions connexes. Validée par un juge, elle n’emporte pas déclaration de culpabilité ; elle peut prévoir une amende plafonnée à 30 % du chiffre d’affaires moyen et un programme de conformité.',
      '« personnes physiques » : les dirigeants restent pénalement poursuivables ; la CJIP ne les concerne pas.',
      'la CJIP illustre la place de la conformité (compliance) dans la justice pénale négociée.')],
]);
}

/* ===================== Droit fiscal 1 ===================== */
{
const E = CD.entrainement('fiscal-1', 'Renfort M1 rédigé à partir des fiches du site et du CGI');
E.qcm('qcm-fiscal1-m1-resultat', 'Niveau M1 · Résultat imposable et IS : charges, acte anormal, taux, déficits, territorialité', 'fiscal-charges', 22, [
  ['Quelles conditions une charge doit-elle remplir pour être déductible du résultat imposable ? (plusieurs réponses)',
    ['Être exposée dans l’intérêt direct de l’exploitation', 'Correspondre à une charge effective et être justifiée', 'Être comptabilisée et se rattacher à l’exercice', 'Avoir été payée par virement bancaire'], [0, 1, 2],
    X('ce sont les conditions générales de déduction tirées de l’article 39-1 CGI et de la jurisprudence ; il faut aussi que la charge entraîne une diminution de l’actif net et ne soit pas exclue par un texte.',
      '« virement bancaire » : le mode de paiement n’est pas une condition de déduction.',
      'les dépenses excessives (par exemple une rémunération sans rapport avec le service rendu) peuvent être réintégrées pour la fraction excessive.')],
  ['Comment le Conseil d’État définit-il l’acte anormal de gestion depuis l’arrêt Monier (CE, plén., 13 juill. 2016) ?',
    ['Comme l’acte par lequel une entreprise décide de s’appauvrir à des fins étrangères à son intérêt, l’administration n’ayant pas à apprécier si elle a pris un risque manifestement excessif', 'Comme toute décision de gestion que l’administration juge inopportune', 'Comme toute opération entraînant une perte', 'Comme toute opération réalisée avec une société liée'], [0],
    X('l’arrêt Monier recentre la notion sur l’appauvrissement à des fins étrangères à l’intérêt de l’entreprise et abandonne la théorie du « risque manifestement excessif ».',
      '« inopportune » : l’administration ne contrôle pas l’opportunité des choix de gestion. « Toute perte » : une perte peut être dans l’intérêt de l’entreprise. « Société liée » : la relation de groupe n’est pas en soi anormale.',
      'la charge de la preuve de l’anormalité pèse en principe sur l’administration.')],
  ['Une PME éligible au taux réduit réalise un bénéfice fiscal de 100 000 euros. Quel est le montant de l’IS (hors contributions additionnelles) ?',
    ['20 750 euros', '25 000 euros', '15 000 euros', '6 375 euros'], [0],
    X('taux réduit de 15 % jusqu’à 42 500 euros, taux normal de 25 % au-delà (art. 219 CGI) : 42 500 × 15 % = 6 375 ; 57 500 × 25 % = 14 375 ; total 20 750 euros.',
      '« 25 000 » : taux normal sur tout. « 15 000 » : taux réduit sur tout. « 6 375 » : oublie la tranche au taux normal.',
      'conditions du taux réduit : chiffre d’affaires inférieur à 10 millions d’euros, capital entièrement libéré et détenu pour 75 % au moins par des personnes physiques (ou des sociétés remplissant ces conditions).')],
  ['Une société dispose de 3 millions d’euros de déficits reportables et réalise un bénéfice de 2,5 millions d’euros. Quel est son résultat imposable ?',
    ['750 000 euros', 'Zéro', '1,5 million d’euros', '2,5 millions d’euros'], [0],
    X('le report en avant est plafonné à 1 million d’euros, majoré de 50 % du bénéfice excédant ce montant (art. 209 I CGI) : 1 000 000 + 50 % × 1 500 000 = 1 750 000 euros imputables ; résultat imposable : 2 500 000 − 1 750 000 = 750 000 euros. Il reste 1 250 000 euros de déficits reportables, sans limite de durée.',
      '« zéro » : ignore le plafond. « 1,5 million » et « 2,5 millions » : erreurs de calcul ou absence d’imputation.',
      'le plafonnement retarde l’imputation sans faire perdre le déficit.')],
  ['Une société en perte en 2025, bénéficiaire en 2024, opte pour le report en arrière (carry-back). Que retenir ?',
    ['Le déficit s’impute sur le bénéfice de l’exercice précédent, dans la limite de 1 million d’euros, et fait naître une créance remboursable au bout de cinq ans si elle n’a pas été utilisée', 'Le Trésor rembourse immédiatement l’IS payé en 2024', 'Le déficit s’impute sur les trois exercices précédents sans limite', 'Le carry-back est réservé aux PME'], [0],
    X('l’article 220 quinquies CGI permet d’imputer le déficit sur le bénéfice de l’exercice précédent, dans la limite du bénéfice et d’un million d’euros. Il en résulte une créance sur le Trésor, utilisable pour payer l’IS des cinq années suivantes, remboursable à leur terme.',
      '« remboursement immédiat » : seulement dans certains cas (procédures collectives notamment). « Trois exercices » : c’était le droit antérieur à 2011. « PME seulement » : ouvert à toutes les sociétés à l’IS.',
      'le choix entre report en avant et en arrière est une décision de gestion.')],
  ['Une provision est-elle déductible lorsqu’une société constitue une provision « pour risques généraux liés à la conjoncture » ?',
    ['Non : une provision doit viser des pertes ou charges nettement précisées, rendues probables par des événements en cours', 'Oui, toute provision comptabilisée est déductible', 'Oui, dans la limite de 10 % du bénéfice', 'Oui, si le commissaire aux comptes l’approuve'], [0],
    X('l’article 39-1-5° CGI subordonne la déduction des provisions à des pertes ou charges nettement précisées, que des événements en cours rendent probables, et à leur constatation en comptabilité.',
      '« toute provision » : la comptabilisation est nécessaire, pas suffisante. « 10 % » : inventé. « Commissaire aux comptes » : son avis ne lie pas l’administration.',
      'une provision non justifiée est réintégrée ; si elle devient sans objet, elle est reprise dans le résultat.')],
  ['Une société française exploite une succursale en Allemagne, déficitaire. Peut-elle déduire ce déficit de son résultat français ?',
    ['Non : l’IS est territorial, il ne vise que les bénéfices réalisés dans les entreprises exploitées en France', 'Oui, toujours', 'Oui, si elle en fait la demande', 'Oui, à hauteur de 50 %'], [0],
    X('l’article 209 I CGI pose le principe de territorialité : les résultats des entreprises exploitées hors de France ne sont pas pris en compte, ni en bénéfice ni en déficit.',
      'les autres propositions contredisent ce principe.',
      'exceptions et correctifs : l’article 209 B (sociétés étrangères contrôlées dans un pays à fiscalité privilégiée), l’article 57 (prix de transfert).')],
  ['Une société française vend ses produits à sa filiale suisse à un prix nettement inférieur au prix de marché. Que peut faire l’administration ?',
    ['Réintégrer le bénéfice transféré indirectement, après avoir établi le lien de dépendance et l’avantage consenti (art. 57 CGI)', 'Rien, la société fixe librement ses prix', 'Taxer la filiale suisse en France', 'Annuler la vente'], [0],
    X('l’article 57 CGI permet de réintégrer les bénéfices indirectement transférés à une entreprise liée située hors de France, par majoration ou diminution des prix. L’administration prouve la dépendance et l’avantage ; il appartient ensuite à l’entreprise de justifier une contrepartie.',
      '« rien » : la liberté de gestion ne couvre pas les transferts de bénéfices. « Taxer la filiale » : elle n’est pas imposable en France. « Annuler » : l’administration ne remet pas en cause la validité civile.',
      'les entreprises importantes doivent tenir une documentation des prix de transfert (art. L. 13 AA LPF).')],
]);
}

/* ===================== Droit fiscal approfondi ===================== */
{
const E = CD.entrainement('fiscal-approfondi-1', 'Renfort M1 rédigé à partir des fiches du site et du CGI');
E.qcm('qcm-fiscal-app-m1-gestion', 'Niveau M1 · Liberté de gestion et acte anormal : situations', 'fiscal-app-gestion', 16, [
  ['Une société abandonne une créance sur sa filiale. Dans quel cas l’abandon est-il déductible ?',
    ['Lorsqu’il a un caractère commercial, c’est-à-dire qu’il est consenti dans l’intérêt de l’exploitation de la société qui abandonne', 'Lorsqu’il a un caractère financier, dans tous les cas', 'Jamais', 'Toujours, entre sociétés d’un même groupe'], [0],
    X('depuis 2012, les aides à caractère financier ne sont plus déductibles, sauf celles consenties aux entreprises en procédure de sauvegarde, de redressement ou de liquidation, et dans certaines limites (art. 39-13 CGI). Les aides à caractère commercial (préserver un débouché, un fournisseur, une marque) restent déductibles si elles sont dans l’intérêt de l’entreprise.',
      '« financier dans tous les cas » : supprimé. « Jamais » : les aides commerciales le sont. « Toujours dans un groupe » : le groupe ne suffit pas.',
      'la qualification commerciale suppose des relations commerciales réelles entre les sociétés.')],
  ['Une société prête 500 000 euros sans intérêt à la SCI de son dirigeant. Que risque-t-elle ?',
    ['La réintégration des intérêts non perçus, la renonciation à une recette sans contrepartie étant un acte anormal de gestion', 'Rien, un prêt est toujours une décision de gestion libre', 'La nullité du prêt', 'Une simple amende de 1 %'], [0],
    X('renoncer à une recette sans contrepartie, au profit d’un tiers (ici, une société du dirigeant), est un appauvrissement étranger à l’intérêt de l’entreprise (Monier). Les intérêts normaux non réclamés sont réintégrés.',
      '« libre » : la liberté de gestion n’autorise pas l’appauvrissement au profit d’autrui. « Nullité » et « amende » : sans rapport.',
      'le dirigeant peut en outre être imposé sur un revenu distribué (art. 109 et 111 c CGI).')],
  ['La rémunération du président d’une SAS a triplé en un an, sans évolution de ses fonctions ni des résultats. Que peut faire l’administration ?',
    ['Réintégrer la fraction excessive au regard du service rendu', 'Rien, la rémunération est fixée librement par les associés', 'Réintégrer toute la rémunération', 'Imposer la société à l’IR'], [0],
    X('les rémunérations ne sont déductibles que si elles correspondent à un travail effectif et ne sont pas excessives eu égard à l’importance du service rendu (art. 39-1-1° CGI).',
      '« fixée librement » : vrai en droit des sociétés, mais pas pour la déduction fiscale. « Toute la rémunération » : seule la fraction excessive. « IR » : sans rapport.',
      'la comparaison avec des entreprises similaires est un indice utile ; la charge de la preuve de l’excès pèse sur l’administration.')],
  ['Un associé a prêté des fonds à sa société en compte courant. Les intérêts versés sont-ils entièrement déductibles ?',
    ['Non : ils ne le sont que dans la limite d’un taux plafond et à condition que le capital soit entièrement libéré', 'Oui, quel que soit le taux', 'Non, jamais', 'Oui, si l’associé est dirigeant'], [0],
    X('l’article 39-1-3° CGI limite la déduction des intérêts servis aux associés à un taux plafond (moyenne des taux effectifs moyens pratiqués par les établissements de crédit pour des prêts à taux variable aux entreprises d’une durée initiale supérieure à deux ans), et la subordonne à la libération intégrale du capital.',
      'les autres propositions méconnaissent ces conditions.',
      'pour les entreprises liées, l’article 212 permet de retenir un taux plus élevé si l’entreprise prouve qu’elle aurait obtenu ce taux d’un établissement indépendant.')],
  ['Le dirigeant choisit d’acheter un bien plutôt que de le louer, alors que la location aurait été fiscalement plus avantageuse. L’administration peut-elle remettre en cause ce choix ?',
    ['Non : le principe de non-immixtion interdit à l’administration de juger l’opportunité des choix de gestion', 'Oui, elle impose l’option la moins coûteuse fiscalement', 'Oui, si l’écart dépasse 10 %', 'Oui, par la procédure d’abus de droit, dans tous les cas'], [0],
    X('le contribuable est libre de choisir la voie la plus conforme à ses intérêts, même si elle n’est pas la plus avantageuse fiscalement ; l’administration ne contrôle pas l’opportunité de ses décisions de gestion.',
      '« impose l’option la moins coûteuse » : contraire à la liberté de gestion. « 10 % » : inventé. « Abus de droit » : il suppose un acte fictif ou un but exclusivement fiscal.',
      'la liberté de gestion trouve sa limite dans l’acte anormal et l’abus de droit.')],
  ['Une société loue un appartement lui appartenant à la fille de son dirigeant pour un loyer de 40 % inférieur au prix du marché. Quelle conséquence fiscale pour la société ?',
    ['La réintégration de l’écart de loyer, la minoration au profit d’un proche étant étrangère à l’intérêt de la société', 'Aucune, le loyer est libre', 'La déduction de l’écart comme une charge', 'La requalification de la location en donation'], [0],
    X('renoncer à une partie de la recette au profit d’un proche du dirigeant est un acte anormal de gestion : la recette manquante est réintégrée dans le résultat.',
      '« loyer libre » : libre civilement, mais pas fiscalement neutre. « Déduction de l’écart » : c’est l’inverse. « Donation » : ce n’est pas la conséquence fiscale pour la société.',
      'l’avantage peut aussi être imposé comme revenu distribué entre les mains du bénéficiaire.')],
]);

E.exo('cas', 'cas-fiscal-app-m1-myrtille', 'Cas pratique M1 : les largesses de la SAS Myrtille', 'fiscal-app-gestion', 100,
`Thèmes : liberté de gestion, acte anormal de gestion, charges excessives, aides intragroupe, revenus distribués.

La **SAS Myrtille** fabrique des confitures en Lorraine (bénéfice comptable 2025 : 600 000 euros). Son président, **M. Fabre**, détient 80 % du capital ; le reste appartient à des investisseurs.

En 2025 :
- la rémunération de M. Fabre passe de 90 000 à 260 000 euros ; ses fonctions et les résultats sont inchangés ; une entreprise comparable rémunère son dirigeant 110 000 euros ;
- Myrtille consent un prêt de 300 000 euros sans intérêt à la **SCI Fabre**, propriétaire de la résidence principale du président ;
- Myrtille abandonne une créance commerciale de 80 000 euros sur **Fruits d’Alsace**, son principal fournisseur de mirabelles, menacé de faillite ; Myrtille n’a aucun lien capitalistique avec lui ;
- Myrtille abandonne une créance de 150 000 euros née d’un prêt à sa filiale **Myrtille Export**, qui n’est pas en procédure collective, pour lui éviter une dissolution ;
- Myrtille décide d’ouvrir un second site de production, qui s’avère déficitaire ; l’administration estime que « ce projet était déraisonnable ».

**Question** : déterminez, pour chaque opération, les conséquences fiscales pour Myrtille et, le cas échéant, pour M. Fabre.`,
[
  ['Méthode et principes', `Une seule question, cinq opérations : on applique à chacune la même grille. **1)** Quelle est la règle (texte, jurisprudence) ? **2)** L’opération sert-elle l’intérêt de l’entreprise ou un intérêt étranger ? **3)** Quelle conséquence pour le résultat de la société (réintégration ou déduction) ? **4)** Y a-t-il un revenu distribué pour un bénéficiaire ?
Principes : **liberté de gestion** et non-immixtion de l’administration dans les choix de gestion ; **acte anormal de gestion**, défini depuis l’arrêt Monier (CE, plén., 13 juill. 2016) comme l’acte par lequel l’entreprise s’appauvrit à des fins étrangères à son intérêt ; la charge de la preuve de l’anormalité pèse en principe sur l’administration, mais l’entreprise doit justifier la réalité et le montant de ses charges.`],
  ['1. La rémunération du président', `**Règle.** Les rémunérations sont déductibles si elles correspondent à un travail effectif et ne sont pas excessives eu égard à l’importance du service rendu (art. 39-1-1° CGI).
**Application.** Le travail est effectif, mais la rémunération a presque triplé sans changement de fonctions ni de résultats, et dépasse largement celle d’un dirigeant comparable (110 000 euros). L’administration dispose d’indices sérieux d’excès.
**Conséquence.** Réintégration de la **fraction excessive**. Son montant se discute : la référence comparable conduit à réintégrer environ 150 000 euros (260 000 − 110 000) ; Myrtille peut soutenir que la rémunération antérieure était sous-évaluée ou que des responsabilités nouvelles justifient une hausse partielle. Pour M. Fabre, la fraction excessive peut être requalifiée en **revenus distribués** (art. 109 et s. CGI), taxés selon le régime des distributions plutôt que comme salaires.
! Incertitude : la comparaison n’est qu’un indice ; le juge apprécie l’ensemble (taille de l’entreprise, compétences, temps consacré).`],
  ['2. Le prêt sans intérêt à la SCI Fabre', `**Règle.** Renoncer à une recette sans contrepartie au profit d’un tiers est un acte anormal de gestion.
**Application.** La SCI appartient au président et finance sa résidence principale : l’opération profite exclusivement à l’intérêt personnel de M. Fabre. Aucune contrepartie pour Myrtille n’apparaît.
**Conséquence.** Réintégration des **intérêts non perçus**, calculés à un taux de marché (le taux de l’article 39-1-3° sert souvent de référence). Pour M. Fabre (via sa SCI), l’avantage constitue un **revenu distribué** (art. 111 c CGI, avantages occultes, ou art. 109). Les sommes mises à la disposition d’un associé peuvent aussi être regardées comme des distributions (art. 111 a : avances aux associés) ; ici, le prêt est consenti à la SCI, ce qui écarte en principe ce fondement mais pas celui de l’avantage.
**Droit des sociétés** : le prêt à une société contrôlée par le dirigeant est une convention réglementée dans la SAS (art. L. 227-10 C. com.) ; selon les circonstances, il pourrait aussi être examiné sous l’angle de l’abus de biens sociaux.`],
  ['3. L’abandon de créance au fournisseur', `**Règle.** Les aides à caractère **commercial** restent déductibles si elles sont consenties dans l’intérêt de l’exploitation de l’entreprise qui les accorde ; les aides à caractère financier ne le sont plus, sauf exceptions (art. 39-13 CGI).
**Application.** Fruits d’Alsace est le principal fournisseur de mirabelles : sa disparition menacerait l’approvisionnement de Myrtille. L’aide a un **caractère commercial** et sert l’intérêt de Myrtille ; l’absence de lien capitalistique renforce même la qualification commerciale.
**Conséquence.** **Déductible.** L’administration pourrait discuter le montant (proportion entre l’aide et l’intérêt attendu), mais l’opération est normale dans son principe.`],
  ['4. L’abandon de créance à la filiale', `**Règle.** Les aides à **caractère financier** ne sont déductibles que si elles sont consenties à une entreprise en procédure de sauvegarde, de redressement ou de liquidation judiciaire (ou dans le cadre de certains accords de conciliation), et dans la limite de la situation nette négative de la bénéficiaire (art. 39-13 CGI).
**Application.** L’abandon porte sur une **créance de prêt**, pour éviter la dissolution de la filiale : il a un caractère financier. Myrtille Export n’est pas en procédure collective.
**Conséquence.** **Non déductible** : réintégration de 150 000 euros. Pour la filiale, l’abandon constitue un produit imposable (sauf mécanismes propres au groupe intégré, absent ici).
! Myrtille pourrait tenter de démontrer un caractère commercial (la filiale distribue ses produits à l’export) ; mais l’aide porte sur un prêt et vise la survie de la société : l’argument est faible.`],
  ['5. Le second site déficitaire', `**Règle.** Depuis l’arrêt Monier, l’administration ne peut pas remettre en cause une décision au motif qu’elle comportait un **risque manifestement excessif** ; elle doit établir que l’entreprise s’est appauvrie à des fins étrangères à son intérêt.
**Application.** Ouvrir un second site de production relève du choix de gestion, dans l’intérêt de l’entreprise (développement de l’activité). Qu’il se révèle déficitaire n’en fait pas un acte anormal.
**Conséquence.** Les charges et pertes du second site sont **déductibles** ; la position de l’administration est contraire au principe de non-immixtion.`],
  ['Conclusion et calcul indicatif', `Résultat fiscal indicatif de Myrtille : 600 000 + fraction excessive de la rémunération (environ 150 000) + intérêts non perçus sur 300 000 euros (au taux retenu) + 150 000 (abandon à la filiale) = environ **900 000 euros**, plus les intérêts réintégrés.
- **Déductibles** : l’abandon commercial au fournisseur, les pertes du second site.
- **Réintégrés** : la fraction excessive de rémunération, les intérêts non perçus, l’abandon financier à la filiale.
- **Pour M. Fabre** : risque d’imposition au titre des revenus distribués pour la rémunération excessive et l’avantage du prêt sans intérêt.
**Points discutables** : le montant exact de la fraction excessive et le taux d’intérêt de référence ; une copie convaincante les signale comme tels.`],
], CD.baremeCasM1);
}
})();
