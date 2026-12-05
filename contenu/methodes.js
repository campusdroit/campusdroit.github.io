/* Méthodologie juridique : méthodes générales, communes à tous les parcours,
   et renvoi vers les méthodes propres aux matières (fiches existantes, conservées telles quelles). */
(() => {
const p = (...t) => t.map(x => `<p>${x}</p>`).join(''), ul = (...l) => '<ul>' + l.map(x => `<li>${x}</li>`).join('') + '</ul>';
const e = (t, pourquoi, comment) => ({ t, pourquoi, comment });
CD.methodes = [
/* ---------- Résoudre un problème ---------- */
{ id: 'cas-pratique', titre: 'Le cas pratique', groupe: 'probleme', types: ['cas'], duree: 15,
  court: 'Résoudre un litige avec le syllogisme juridique.',
  objectif: p('On te donne une histoire. Des personnes s’opposent ou s’interrogent. Tu dois dire, comme un juge ou un avocat, ce que le droit leur permet d’obtenir. Le correcteur ne note pas seulement la bonne réponse : il note le <strong>raisonnement</strong> qui y mène.', 'Ce raisonnement a toujours la même forme : le <strong>syllogisme juridique</strong>.') + ul('<strong>La majeure</strong> : la règle de droit, générale (« Toute caution personne physique doit… »).', '<strong>La mineure</strong> : les faits de l’espèce, rattachés aux conditions de la règle (« Or Mme Roy est une personne physique… »).', '<strong>La conclusion</strong> : la conséquence (« Donc son engagement est… »).') + p('Si la majeure est fausse ou la mineure oubliée, la conclusion ne vaut rien, même si elle est juste par hasard.'),
  etapes: [
    e('Lire l’énoncé deux fois', 'La première lecture donne l’histoire. La seconde révèle les détails qui comptent : une date, une qualité, un montant, un mot comme « oralement ».', ul('Souligne les dates, les personnes, leurs qualités (professionnel, consommateur, personne physique) et les sommes.', 'Fais une ligne du temps si l’histoire dure plusieurs mois.', 'Repère la question posée à la fin : elle délimite ton travail.')),
    e('Qualifier les faits', 'Le droit ne connaît pas « un papier signé pour garantir un prêt ». Il connaît un cautionnement. Tant que les faits ne sont pas traduits en catégories juridiques, aucune règle ne peut s’appliquer.', p('Pose-toi la question : <em>de quoi s’agit-il en droit ?</em> Un contrat ? Lequel ? Un délit ? Une sûreté personnelle ou réelle ?', 'Justifie la qualification par un critère : « C’est un cautionnement, car un tiers s’engage à payer la dette d’autrui si le débiteur ne paie pas. »')),
    e('Poser le problème de droit', 'Le problème de droit transforme la question du client en question juridique. C’est lui qui guide le choix de la règle.', p('Formule-le de façon abstraite, sans nom propre : « Une caution personne physique peut-elle échapper à son engagement lorsque celui-ci dépassait largement ses biens et revenus ? »', 'Un cas pratique contient souvent <strong>plusieurs problèmes</strong>. Traite-les un par un, dans un ordre logique : la validité avant les effets, la compétence avant le fond.')),
    e('Énoncer la règle (la majeure)', 'C’est la partie qui rapporte le plus de points. Elle prouve que tu connais le droit et que tu sais le choisir.', ul('Cite l’article précis et explique-le avec tes mots. Ne recopie pas le code.', 'Découpe la règle en <strong>conditions</strong> et en <strong>effet</strong>.', 'Ajoute la jurisprudence qui précise une condition, si tu la connais avec certitude.', 'Annonce l’exception si les faits peuvent la déclencher.')),
    e('Appliquer aux faits (la mineure)', 'C’est ici que les copies se distinguent. Beaucoup d’étudiants récitent la règle, puis concluent sans vérifier chaque condition.', p('Reprends <strong>chaque condition</strong> dans l’ordre et confronte-la aux faits. Une condition = un paragraphe court.', 'Si un fait manque, dis-le : « L’énoncé ne précise pas si… Si c’est le cas…, sinon… ». C’est un raisonnement par hypothèses, très apprécié.')),
    e('Conclure', 'Le client veut une réponse. Une copie qui ne tranche pas laisse le correcteur sur sa faim.', p('Réponds à la question posée, en une ou deux phrases nettes. Si la solution dépend d’un fait inconnu, donne les deux issues.'))
  ],
  erreurs: ['Raconter de nouveau les faits au lieu de les qualifier.', 'Réciter tout le cours sur la notion, sans lien avec le problème.', 'Oublier une condition de la règle dans l’application.', 'Conclure avant d’avoir appliqué, ou ne pas conclure du tout.', 'Mélanger plusieurs problèmes dans un même paragraphe.', 'Inventer des faits pour rendre la solution plus simple.'],
  conseils: ['Consacre un quart du temps au brouillon : faits, qualifications, problèmes, articles.', 'Écris tes titres sous forme de questions : le correcteur suit ton plan d’un coup d’œil.', 'Garde dix minutes pour relire les conclusions et les chiffres.', 'Utilise des mots de liaison qui montrent le syllogisme : « en l’espèce », « or », « dès lors », « en conséquence ».'],
  exemple: { titre: 'Une caution trop engagée', enonce: p('Le 15 mars 2023, M. Blanc, salarié gagnant 2 000 € par mois et sans patrimoine, se porte caution d’un prêt de 200 000 € consenti par une banque à la société de son fils. La société ne paie plus. La banque réclame 200 000 € à M. Blanc. Que peut-il faire ?'),
    corrige: '<h4>Qualification</h4>' + p('M. Blanc s’engage à payer la dette de la société si elle ne paie pas : c’est un <strong>cautionnement</strong>. Il est conclu après le 1er janvier 2022 : le droit issu de la réforme de 2021 s’applique.') + '<h4>Problème de droit</h4>' + p('Une caution personne physique peut-elle être libérée, en tout ou partie, lorsque son engagement dépassait manifestement ses biens et revenus au jour de sa conclusion ?') + '<h4>Majeure</h4>' + p('Selon l’article 2300 du code civil, si le cautionnement souscrit par une personne physique envers un créancier professionnel était, lors de sa conclusion, manifestement disproportionné aux revenus et au patrimoine de la caution, il est <strong>réduit</strong> au montant à hauteur duquel elle pouvait s’engager à cette date. Trois conditions : une caution personne physique, un créancier professionnel, une disproportion manifeste appréciée lors de la conclusion.') + '<h4>Mineure</h4>' + p('M. Blanc est une personne physique. La banque est un créancier professionnel. Au jour de la signature, il gagnait 24 000 € par an et n’avait aucun patrimoine. Un engagement de 200 000 € représente plus de huit années de revenus : la disproportion est manifeste.') + '<h4>Conclusion</h4>' + p('L’engagement de M. Blanc n’est pas annulé, mais réduit au montant qu’il pouvait supporter en mars 2023, que le juge fixera. Il doit invoquer l’article 2300 et produire ses justificatifs de revenus.') },
  modele: `
I. [Premier problème, sous forme de question]
   Qualification : … est un(e) …, car …
   Problème de droit : …
   Règle : selon l’article …, [conditions 1, 2, 3] ; effet : …
   Application :
     – Condition 1 : en l’espèce, …
     – Condition 2 : or …
     – Condition 3 : l’énoncé ne précise pas … ; si …, alors … ; sinon …
   Conclusion : donc …

II. [Deuxième problème]
   (même structure)

Conclusion générale : réponse claire à la question posée.` },

{ id: 'consultation', titre: 'La consultation juridique', groupe: 'probleme', types: [], duree: 13,
  court: 'Conseiller un client et lui recommander une conduite.',
  objectif: p('La consultation ressemble au cas pratique : elle part de faits et applique le syllogisme. Mais elle s’adresse à un <strong>client</strong>. Il ne demande pas seulement « qui a raison ? ». Il demande « que dois-je faire, et quels sont mes risques ? ».', 'Elle ajoute donc trois exigences : une analyse de la situation plus complète, une évaluation des risques et des <strong>recommandations concrètes</strong> (agir, attendre, négocier, rédiger une clause).') + p('Au M1, elle apparaît dans les cas complexes de trois heures et dans les questions « Que conseillez-vous ? ».'),
  etapes: [
    e('Comprendre la demande du client', 'Le client n’utilise pas le vocabulaire juridique. Sa vraie question est parfois cachée derrière une autre.', p('Écris en une phrase l’objectif du client : être payé, se protéger, éviter une sanction. Toute ta consultation doit servir cet objectif.')),
    e('Inventorier les faits et les documents', 'Un conseil fondé sur un fait mal lu peut coûter cher au client.', ul('Classe les faits par ordre chronologique.', 'Note ce qui est prouvé (un écrit, une date) et ce qui n’est qu’affirmé.', 'Liste les informations manquantes : tu les signaleras.')),
    e('Identifier tous les problèmes', 'Le client ne voit qu’une difficulté. Le juriste en voit souvent plusieurs : validité, preuve, délai, procédure.', p('Pour chaque objectif du client, demande-toi : sur quel fondement ? contre qui ? dans quel délai ? avec quelle preuve ?')),
    e('Raisonner sur chaque problème', 'C’est le cœur juridique : il suit le syllogisme du cas pratique.', p('Règle, application, conclusion. Quand la solution est incertaine, présente les arguments des deux côtés et donne ton estimation des chances.')),
    e('Évaluer les risques', 'Un bon conseil compare les options. Le client choisit en connaissant les conséquences.', p('Pour chaque option : avantages, risques, coût, délai. Un tableau est souvent le plus lisible.')),
    e('Recommander', 'C’est la partie que le client lira en premier. Elle doit être claire et actionnable.', ul('Classe les actions par urgence (« dans les trois mois », « immédiatement »).', 'Précise la forme : lettre recommandée, déclaration, clause à insérer.', 'Indique les documents à réunir.'))
  ],
  erreurs: ['Rendre un cas pratique sans recommandation.', 'Donner un conseil sans fondement juridique.', 'Oublier les délais : c’est souvent le point le plus utile pour le client.', 'Écrire une réponse catégorique quand la solution dépend d’un fait inconnu.', 'Employer un jargon que le client ne comprend pas dans la partie « recommandations ».'],
  conseils: ['Commence par une synthèse de trois lignes : le client sait tout de suite où il va.', 'Termine par une liste d’actions numérotées et datées.', 'Signale toujours ce qu’il faut vérifier avant d’agir.'],
  exemple: { titre: 'Vendre à un client fragile', enonce: p('La SARL Bois du Nord livre du matériel à un client qui paie de plus en plus tard. Elle veut continuer à le livrer sans perdre son argent si ce client tombe en redressement judiciaire. Que lui conseillez-vous ?'),
    corrige: '<h4>Synthèse</h4>' + p('Deux protections sont utiles et compatibles : une clause de réserve de propriété, pour reprendre le matériel non payé, et une garantie personnelle du dirigeant du client.') + '<h4>1. La réserve de propriété</h4>' + p('Le vendeur reste propriétaire jusqu’au paiement complet. En cas de procédure collective, il peut revendiquer le bien. La clause doit avoir été convenue <strong>par écrit au plus tard au moment de la livraison</strong> (art. L. 624-16 C. com.). Le bien doit se retrouver en nature. Si le client l’a revendu sans être payé, le vendeur peut revendiquer le prix encore dû (art. L. 624-18).', '<strong>Risque</strong> : la revendication doit être exercée dans les <strong>trois mois</strong> de la publication du jugement d’ouverture (art. L. 624-9). Passé ce délai, la protection est perdue.') + '<h4>2. Le cautionnement du dirigeant</h4>' + p('Si le dirigeant est une personne physique, il doit écrire lui-même la mention de l’article 2297 du code civil, avec le montant en lettres et en chiffres. Son engagement ne doit pas être manifestement disproportionné à ses biens et revenus (art. 2300). Pendant la procédure de son entreprise, l’action contre lui peut être suspendue (art. L. 622-28 C. com.).') + '<h4>Recommandations</h4>' + '<ol><li>Insérer la clause dans les conditions générales <strong>et</strong> la faire accepter par écrit avant la prochaine livraison.</li><li>Identifier le matériel livré (numéros de série) pour pouvoir le retrouver.</li><li>Demander un cautionnement au dirigeant, après avoir vérifié ses revenus et son patrimoine.</li><li>En cas d’ouverture d’une procédure : déclarer la créance et revendiquer sans attendre.</li></ol>' },
  modele: `
Objet : [question du client en une phrase]

Synthèse (3 à 5 lignes) : réponse courte et recommandation principale.

I. Les faits retenus et les points à vérifier

II. Analyse
   1. [Problème] : règle → application → conclusion → risques
   2. [Problème] : …

III. Options possibles (avantages / risques / coût / délai)

IV. Recommandations
   1. Immédiatement : …
   2. Dans le délai de … : …
   3. Documents à réunir : …` },

/* ---------- Analyser une décision ---------- */
{ id: 'fiche-arret', titre: 'La fiche d’arrêt', groupe: 'decision', types: [], duree: 10,
  court: 'Présenter une décision de façon complète et ordonnée.',
  objectif: p('La fiche d’arrêt est la base de tout travail sur une décision. Elle répond à cinq questions : que s’est-il passé ? qu’ont décidé les juges avant ? que demandaient les parties ? quelle question de droit se posait ? qu’a répondu la juridiction ?', 'Elle ne contient <strong>aucune appréciation personnelle</strong>. C’est un exercice de compréhension et de précision. Bien faite, elle forme l’introduction du commentaire et la première moitié de la notule.'),
  etapes: [
    e('Lire la décision en entier, puis la découper', 'Un arrêt de la Cour de cassation a un ordre fixe. Le connaître permet de trouver chaque élément vite.', p('Repère : le <strong>visa</strong> (les textes en tête de l’arrêt de cassation), l’<strong>attendu de principe</strong> ou le paragraphe qui énonce la règle, l’exposé des faits et de la procédure (« Selon l’arrêt attaqué… »), les <strong>moyens</strong> du pourvoi, la <strong>réponse</strong> de la Cour et le <strong>dispositif</strong> (cassation, rejet).', 'Depuis 2019, les arrêts sont rédigés en style direct, avec des paragraphes numérotés. La structure reste la même.')),
    e('Les faits', 'Les faits permettent de comprendre le litige concret. Ils doivent être qualifiés.', p('Résume-les en trois à cinq lignes, dans l’ordre chronologique. Remplace les noms par des qualités : « un assuré », « une banque », « une société tchèque ». Ne garde que les faits utiles au problème.')),
    e('La procédure', 'Elle montre comment le litige est arrivé devant la juridiction et ce qui a déjà été jugé.', p('Indique qui a agi, contre qui, devant quel juge, puis la décision des juges du fond et qui forme le pourvoi. Pour une question préjudicielle, indique la juridiction qui interroge la Cour de justice.')),
    e('Les prétentions', 'Le problème de droit naît de l’opposition entre deux thèses.', p('Expose l’argument de chaque partie, surtout celui du pourvoi. Formule-le de façon juridique : « Le demandeur soutenait que… ».')),
    e('Le problème de droit', 'C’est l’élément le plus important et le plus difficile. Il montre que tu as compris l’enjeu juridique.', p('Pose une question <strong>abstraite</strong> et <strong>précise</strong>, à laquelle on peut répondre par oui ou non. Elle doit contenir les faits qualifiés qui ont compté, sans nom propre. Évite les questions trop larges (« Qu’est-ce qu’un cautionnement ? »).')),
    e('La solution et la portée', 'La solution est la réponse de la juridiction. La portée indique ce qu’elle change.', p('Cite la phrase clé de la décision entre guillemets quand elle existe. Indique le sens : cassation ou rejet. Pour la portée, regarde la formation (chambre mixte, assemblée plénière), la publication au Bulletin et si l’arrêt confirme, précise ou renverse une solution antérieure.'))
  ],
  erreurs: ['Recopier les faits de l’arrêt sans les qualifier.', 'Confondre la décision de la cour d’appel et celle de la Cour de cassation.', 'Écrire un problème de droit qui reprend les faits concrets ou qui est trop général.', 'Donner son avis dans la fiche.', 'Oublier le sens de la décision : cassation ou rejet.'],
  conseils: ['Lis d’abord la fin de l’arrêt : le dispositif t’indique tout de suite la solution.', 'Le visa d’un arrêt de cassation te donne la règle en jeu.', 'Surligne avec trois couleurs : faits, procédure, motifs de la Cour.'],
  exemple: { titre: 'Gtflix Tv (CJUE, 21 décembre 2021, C-251/20)', enonce: p('Fiche d’arrêt d’une décision de la Cour de justice sur la compétence en cas de propos dénigrants publiés sur internet.'),
    corrige: '<h4>Faits</h4>' + p('Une société établie en République tchèque reproche à un réalisateur établi en Hongrie d’avoir publié sur internet des propos dénigrants à son égard.') + '<h4>Procédure</h4>' + p('Elle saisit le juge français. Elle demande la suppression des propos, leur rectification et la réparation de son préjudice. La question de la compétence du juge français remonte jusqu’à la Cour de cassation, qui interroge la Cour de justice sur l’interprétation de l’article 7, point 2, du règlement Bruxelles I bis.') + '<h4>Prétentions</h4>' + p('La demanderesse soutient que le juge de chaque État où les propos sont accessibles peut connaître de sa demande de réparation. Le défendeur conteste la compétence du juge français.') + '<h4>Problème de droit</h4>' + p('La victime d’un contenu en ligne dénigrant peut-elle demander réparation devant le juge d’un État membre où ce contenu est accessible, alors que ce juge n’est pas compétent pour ordonner sa rectification et sa suppression ?') + '<h4>Solution</h4>' + p('Oui. Le juge de chaque État membre où les propos sont accessibles peut réparer le dommage causé dans cet État, même s’il n’est pas compétent pour ordonner la rectification et la suppression.') + '<h4>Portée</h4>' + p('La Cour maintient la compétence fractionnée. Le demandeur peut séparer ses demandes : la suppression devant un juge compétent pour l’ensemble, la réparation locale devant les juges des différents États.') },
  modele: `
Juridiction, date, numéro – thème

Faits : [3 à 5 lignes, qualifiés, chronologiques]
Procédure : [qui agit, contre qui, juges du fond, pourvoi ou renvoi préjudiciel]
Prétentions : le demandeur soutenait que … ; le défendeur répondait que …
Problème de droit : [question abstraite et précise, réponse par oui ou non]
Solution : [rejet / cassation] ; « [phrase clé] »
Portée : [formation, publication, confirmation ou revirement]` },

{ id: 'commentaire', titre: 'Le commentaire d’arrêt', groupe: 'decision', types: ['commentaire'], duree: 18,
  court: 'Expliquer et apprécier une décision, avec une problématique et un plan.',
  objectif: p('Commenter un arrêt, c’est <strong>expliquer</strong> la décision (que dit-elle ? pourquoi ?) puis l’<strong>apprécier</strong> (est-elle juste, cohérente, utile ? que va-t-elle changer ?). Le commentaire n’est ni une fiche d’arrêt, ni une dissertation sur le thème de l’arrêt.', 'Chaque partie de ton plan doit partir de l’arrêt. Le correcteur se demande en permanence : « Est-ce que l’étudiant parle de <em>cette</em> décision ? »'),
  etapes: [
    e('Faire la fiche d’arrêt', 'On ne peut pas commenter ce qu’on n’a pas compris. La fiche formera aussi ton introduction.', p('Faits, procédure, prétentions, problème de droit, solution. Suis la méthode de la fiche d’arrêt.')),
    e('Situer l’arrêt', 'La valeur d’une décision dépend de ce qui existait avant et de ce qui l’a suivie.', ul('Quel texte interprète-t-elle ?', 'Quelle était la jurisprudence antérieure ? La décision confirme-t-elle, précise-t-elle ou renverse-t-elle ?', 'Quelle est la formation (chambre, chambre mixte, assemblée plénière) et la publication ?', 'Une réforme est-elle intervenue depuis ?')),
    e('Analyser chaque mot de la solution', 'Le cœur du commentaire est dans la phrase de principe. Chaque mot a été choisi.', p('Découpe la solution en éléments : condition, notion, effet. Pour chacun, demande-toi : pourquoi ce mot ? que se passerait-il s’il était différent ? Ces éléments deviennent tes sous-parties.')),
    e('Construire la problématique', 'La problématique dépasse le problème de droit : elle dit en quoi l’arrêt est intéressant.', p('Le problème de droit demande « que décide la Cour ? ». La problématique demande « que vaut cette décision et que change-t-elle ? ». Exemple : « En exigeant une question préalable, la Cour protège-t-elle l’assuré au détriment de la sanction du mensonge ? »')),
    e('Bâtir le plan', 'Deux parties, deux sous-parties : c’est la tradition et le correcteur l’attend.', p('Deux schémas fonctionnent souvent :') + ul('<strong>Sens / valeur et portée</strong> : I. la solution expliquée ; II. la solution appréciée. Simple, mais attention à ne pas paraphraser dans le I.', '<strong>Deux idées de l’arrêt</strong> : chaque partie traite un élément de la solution, et chacune mêle explication et appréciation. C’est le plan le plus valorisé.') + p('Les titres doivent être des phrases courtes et parlantes, propres à l’arrêt.')),
    e('Rédiger l’introduction', 'Elle est lue en premier et donne le ton de la copie.', ul('Une accroche liée au thème.', 'La présentation de la décision (juridiction, date).', 'La fiche d’arrêt condensée : faits, procédure, prétentions, problème, solution.', 'L’intérêt de l’arrêt et la problématique.', 'L’annonce du plan.')),
    e('Rédiger le développement', 'Chaque sous-partie doit expliquer puis discuter.', p('Commence par un chapeau qui annonce les deux sous-parties. Dans chaque sous-partie : cite le passage commenté, explique-le, rattache-le au droit (textes, jurisprudence), puis apprécie (avantages, critiques, comparaison). Termine par une transition.'))
  ],
  erreurs: ['La paraphrase : répéter l’arrêt avec d’autres mots sans l’expliquer.', 'La dissertation déguisée : réciter le cours sur le thème en oubliant l’arrêt.', 'Un plan qui sépare artificiellement les faits et le droit.', 'Des titres vagues (« Une solution logique », « Une solution critiquable »).', 'Ignorer la date de l’arrêt et les réformes postérieures.'],
  conseils: ['Rédige l’introduction au brouillon en entier : elle fixe tout le reste.', 'Mets entre guillemets les mots de l’arrêt que tu commentes.', 'Garde un équilibre : les deux parties doivent avoir à peu près la même longueur.', 'Prévois 1 h de préparation pour un commentaire de 3 h.'],
  exemple: { titre: 'Ch. mixte, 7 février 2014, n° 12-85.107', enonce: p('Commenter l’arrêt selon lequel « l’assureur ne peut se prévaloir de la réticence ou de la fausse déclaration intentionnelle de l’assuré que si celles-ci procèdent des réponses qu’il a apportées auxdites questions ». La décision est présentée dans les notules de droit des assurances.'),
    corrige: '<h4>Problématique</h4>' + p('En subordonnant la sanction du mensonge à une question préalable, la chambre mixte protège-t-elle l’assuré au prix d’une moindre sanction de la mauvaise foi ?') + '<h4>Plan proposé</h4>' + '<p><strong>I. Une sanction subordonnée à une question préalable</strong></p>' + ul('A. La combinaison de trois textes : l’obligation de répondre aux questions (art. L. 113-2, 2°), l’interdiction de profiter d’une question générale (art. L. 112-3, al. 4) et la nullité pour fausse déclaration intentionnelle (art. L. 113-8).', 'B. L’exclusion des affirmations pré-rédigées : signer une phrase rédigée par l’assureur n’est pas répondre à une question.') + '<p><strong>II. Une solution protectrice et unificatrice</strong></p>' + ul('A. Une protection de l’assuré profane, qui ne sait pas ce qui compte pour l’assureur.', 'B. Une solution qui met fin à une divergence entre chambres et invite l’assureur à utiliser un vrai questionnaire, au risque de laisser sans sanction un mensonge évident.') + p('<strong>Pourquoi ce plan fonctionne :</strong> le I explique les deux éléments de la solution (les textes, ce qui est exclu) ; le II apprécie sa valeur et sa portée. Chaque titre parle de cet arrêt et de nul autre.') },
  modele: `
Introduction
  Accroche → présentation de la décision → faits → procédure → prétentions
  → problème de droit → solution → intérêt et problématique → annonce du plan

I. [Premier élément de la solution, en titre parlant]
   Chapeau
   A. [Sous-idée] : citation → explication → rattachement au droit → appréciation
   B. [Sous-idée]
   Transition

II. [Second élément, ou valeur et portée]
   Chapeau
   A. …
   B. …

(Pas de conclusion obligatoire ; si tu en fais une, ouvre sur une réforme ou un arrêt postérieur.)` },

{ id: 'notule', titre: 'La notule d’arrêt', groupe: 'decision', types: ['notule'], duree: 8,
  court: 'Informer vite sur une décision, avec un regard critique.',
  objectif: p('La notule est un commentaire court, sans plan apparent, comme ceux que publient les revues juridiques sous les décisions récentes. Elle est plus riche qu’une fiche d’arrêt (elle analyse et apprécie) et plus courte qu’un commentaire (25 à 40 lignes en général).', 'Elle sert à l’examen de droit des assurances, mais la compétence est utile partout : résumer une décision et dire en quelques lignes pourquoi elle compte.'),
  etapes: [
    e('Présenter la décision', 'Le lecteur doit savoir immédiatement de quoi on parle.', p('Une phrase d’accroche qui donne la solution, puis la référence complète (juridiction, date, numéro, publication).')),
    e('Présenter le litige', 'Sans les faits utiles, la solution n’a pas de sens.', p('Faits qualifiés, procédure et question de droit, en quelques lignes seulement.')),
    e('Analyser la solution', 'C’est la partie explicative : pourquoi la juridiction décide-t-elle ainsi ?', p('Explique le raisonnement et les textes utilisés.')),
    e('Commenter brièvement', 'C’est la valeur ajoutée de la notule.', p('Valeur (la solution est-elle cohérente, opportune ?) et portée (confirmation, revirement, formation, réforme). Deux ou trois arguments suffisent.'))
  ],
  erreurs: ['Faire apparaître un plan en I et II.', 'Dépasser largement la longueur demandée.', 'S’arrêter à la fiche d’arrêt, sans analyse.'],
  conseils: ['Écris d’abord la phrase d’accroche : elle doit contenir la solution.', 'Un paragraphe par étape, sans titre.', 'Compte tes lignes au brouillon.'],
  exemple: { titre: 'Notule corrigée sur le site', enonce: p('Une notule entièrement rédigée existe déjà en droit des assurances, sur l’arrêt de chambre mixte du 7 février 2014. Fais-la, puis compare avec le corrigé.'), lien: '#/exercice/notule-questions', corrige: '' },
  modele: `
§1 Accroche contenant la solution + référence complète de la décision.
§2 Faits qualifiés, procédure, question de droit (5 à 8 lignes).
§3 La solution et son raisonnement : textes utilisés, pourquoi cette réponse.
§4 Valeur et portée : formation, confirmation ou revirement, critique, conséquences pratiques.` },

/* ---------- Construire une réflexion ---------- */
{ id: 'dissertation', titre: 'La dissertation juridique', groupe: 'reflexion', types: [], duree: 16,
  court: 'Répondre à une question générale par une démonstration organisée.',
  objectif: p('La dissertation pose une question large : « La réforme a-t-elle protégé les garants ? », « L’autonomie de la volonté en droit international des contrats ». Elle ne demande pas tout ce que tu sais sur le thème. Elle demande une <strong>démonstration</strong> : une thèse, défendue par un plan en deux parties.', 'C’est le format des sujets de réflexion de trois heures en approfondissement.'),
  etapes: [
    e('Analyser chaque terme du sujet', 'Les mots du sujet délimitent le terrain. Un mot oublié, et la copie est hors sujet.', p('Définis chaque mot juridiquement. Regarde la ponctuation : un point d’interrogation appelle une réponse ; « et » appelle une comparaison ; un titre sans question t’oblige à trouver toi-même le problème.')),
    e('Délimiter le sujet', 'Il faut savoir ce que tu traites et ce que tu écartes, et le dire.', p('Dans le temps (avant ou après une réforme ?), dans l’espace (droit français, européen, comparé ?), dans la matière (quels contrats, quelles personnes ?). Justifie chaque exclusion en une phrase dans l’introduction.')),
    e('Rassembler les connaissances', 'Une démonstration sans textes ni décisions est une opinion.', p('Au brouillon, liste en vrac : articles, arrêts, réformes, auteurs, chiffres, exemples. Ne trie pas encore.')),
    e('Trouver la problématique', 'Elle transforme le sujet en tension. C’est elle qui rend la copie intelligente.', p('Cherche ce qui oppose deux idées : un principe et ses limites, un objectif et sa réalisation, un texte et son interprétation. Formule une question qui appelle une réponse nuancée.')),
    e('Construire le plan', 'Le plan est la réponse à la problématique, en deux temps.', p('Regroupe tes connaissances en deux idées qui se répondent. Schémas fréquents : principe / limites ; existence / efficacité ; affirmation / remise en cause. Chaque partie a deux sous-parties. Vérifie que chaque titre répond à la problématique.')),
    e('Rédiger', 'La forme fait partie de la note.', p('Introduction complète (accroche, définitions, délimitation, intérêt, problématique, annonce). Chapeaux et transitions entre parties. Une idée par paragraphe, appuyée par un texte ou une décision. Conclusion courte, qui répond à la question et peut ouvrir.'))
  ],
  erreurs: ['Le plan catalogue : I. Les sûretés personnelles, II. Les sûretés réelles. Il décrit sans démontrer.', 'Le hors-sujet par oubli d’un terme.', 'Une introduction sans problématique.', 'Des parties déséquilibrées.', 'Des affirmations sans aucune référence.'],
  conseils: ['Garde 45 minutes à 1 heure pour le brouillon sur une épreuve de 3 heures.', 'Rédige au brouillon l’introduction et les titres ; le reste directement au propre.', 'Écris les titres sous forme de phrases affirmatives qui répondent au sujet.'],
  exemple: { titre: 'L’autonomie de la volonté en droit international des contrats', enonce: p('Sujet sans question : à toi de trouver le problème.'),
    corrige: '<h4>Analyse des termes</h4>' + p('<strong>Autonomie de la volonté</strong> : la liberté des parties de choisir la loi applicable à leur contrat. <strong>Droit international des contrats</strong> : en droit de l’Union, le règlement Rome I.') + '<h4>Problématique</h4>' + p('Le règlement fait du choix des parties le principe (art. 3). Mais il limite ce choix pour protéger la partie faible et certains intérêts publics. La volonté est-elle souveraine ou seulement encadrée ?') + '<h4>Plan</h4>' + '<p><strong>I. Une liberté consacrée comme principe</strong></p>' + ul('A. La liberté de choisir : le contrat est régi par la loi choisie par les parties, choix exprès ou résultant de façon certaine du contrat (art. 3, § 1).', 'B. L’étendue de la liberté : les parties peuvent choisir une loi pour une partie seulement du contrat, ou modifier leur choix plus tard (art. 3, § 1 et § 2).') + '<p><strong>II. Une liberté encadrée par des limites</strong></p>' + ul('A. La protection de la partie faible : le consommateur et le salarié conservent la protection des dispositions impératives de la loi qui s’appliquerait sans choix (art. 6 et 8).', 'B. La protection des intérêts publics : lois de police (art. 9) et ordre public du for (art. 21) ; dans une situation purement interne, le choix d’une loi étrangère ne peut écarter les règles impératives de cet État (art. 3, § 3).') + p('<strong>Pourquoi ce plan fonctionne :</strong> il répond à la problématique (principe, puis limites) et chaque sous-partie est appuyée sur un article précis.') },
  modele: `
Introduction
  Accroche → définition des termes → délimitation → intérêt du sujet
  → problématique → annonce du plan

I. [Première idée, titre affirmatif qui répond au sujet]
   Chapeau
   A. …   B. …
   Transition

II. [Seconde idée, qui nuance ou complète la première]
   Chapeau
   A. …   B. …

Conclusion : réponse à la problématique + ouverture éventuelle.` },

{ id: 'note-synthese', titre: 'La note de synthèse', groupe: 'reflexion', types: [], duree: 13,
  court: 'Résumer objectivement un dossier de documents, avec un plan.',
  objectif: p('On te remet un dossier : textes de loi, décisions, articles de doctrine, extraits de rapports. Tu dois en tirer une note claire, construite et <strong>objective</strong>, qui permet à un lecteur pressé de comprendre le sujet sans lire le dossier.', 'Deux règles absolues : n’utiliser <strong>que les documents</strong> du dossier, et ne donner <strong>aucune opinion personnelle</strong>. Chaque idée est suivie du numéro du document qui la contient (doc. 1, doc. 3).') + p('L’exercice est classique dans les concours (CRFPA, magistrature). Il entraîne aussi à lire vite et à trier.'),
  etapes: [
    e('Lire le dossier et classer les documents', 'Tu ne peux pas tout utiliser au même niveau. Certains documents sont centraux, d’autres secondaires.', p('Survole d’abord tous les documents (titre, date, nature). Classe-les : textes, jurisprudence, doctrine, données. Repère ceux qui se répondent ou se contredisent.')),
    e('Extraire les idées', 'Une synthèse s’organise autour d’idées, pas autour de documents.', p('Pour chaque document, note les idées principales en une ligne, avec le numéro du document. Utilise un tableau : idée | documents.')),
    e('Regrouper et construire le plan', 'Le plan doit croiser les documents. Un plan « doc. 1, puis doc. 2 » est éliminatoire.', p('Rassemble les idées proches. Cherche deux grands axes. Chaque sous-partie doit idéalement mobiliser plusieurs documents.')),
    e('Vérifier que tous les documents sont cités', 'Un document oublié est une information perdue pour le lecteur, et des points perdus.', p('Coche dans ton tableau chaque document utilisé au moins une fois.')),
    e('Rédiger objectivement', 'Le lecteur doit pouvoir se fier à la note comme au dossier lui-même.', p('Phrases simples, présent de l’indicatif. Attribue chaque position à sa source (« selon le rapport, doc. 4 »). Pas de « je pense », pas de connaissances extérieures. Respecte la longueur imposée.'))
  ],
  erreurs: ['Résumer les documents l’un après l’autre.', 'Ajouter ses propres connaissances ou son avis.', 'Oublier un document.', 'Dépasser la longueur imposée.', 'Citer de longs passages au lieu de synthétiser.'],
  conseils: ['Répartis le temps : environ la moitié pour lire et construire, la moitié pour rédiger.', 'Utilise le tableau « idées / documents » : il donne le plan presque tout seul.', 'L’introduction présente le sujet et annonce le plan, sans accroche personnelle.'],
  exemple: { titre: 'La protection de la caution personne physique', enonce: p('Dossier imaginaire de quatre documents : doc. 1 : article 2297 du code civil (mention manuscrite) ; doc. 2 : article 2299 (mise en garde) ; doc. 3 : article 2300 (disproportion) ; doc. 4 : articles 2302 et 2303 (information annuelle et premier incident).'),
    corrige: '<h4>Tableau des idées</h4>' + '<div class="tab"><table><thead><tr><th>Idée</th><th>Documents</th></tr></thead><tbody><tr><td>Faire comprendre l’engagement au moment de signer</td><td>1, 2</td></tr><tr><td>Limiter un engagement excessif</td><td>3</td></tr><tr><td>Informer pendant l’exécution</td><td>4</td></tr><tr><td>Des sanctions graduées</td><td>1, 2, 3, 4</td></tr></tbody></table></div>' + '<h4>Plan</h4>' + '<p><strong>I. Une protection au moment de l’engagement</strong></p>' + ul('A. Une information formalisée : la mention apposée par la caution (doc. 1) et la mise en garde (doc. 2).', 'B. Un engagement proportionné aux biens et revenus (doc. 3).') + '<p><strong>II. Une protection pendant l’exécution du contrat</strong></p>' + ul('A. Une information régulière sur la dette garantie (doc. 4).', 'B. Des sanctions mesurées : nullité ou maintien des bénéfices (doc. 1), déchéance à hauteur du préjudice (doc. 2), réduction (doc. 3), perte des intérêts et pénalités (doc. 4).') + p('<strong>Pourquoi ce plan fonctionne :</strong> il suit le temps du contrat, et la dernière sous-partie croise tous les documents au lieu de les juxtaposer.') },
  modele: `
Introduction : présentation neutre du sujet et du dossier → annonce du plan

I. [Axe 1]
   A. [idée] (doc. x, y)
   B. [idée] (doc. z)

II. [Axe 2]
   A. [idée] (doc. …)
   B. [idée] (doc. …)

Pas de conclusion personnelle (ou une phrase de synthèse neutre).
Vérification finale : tous les documents sont-ils cités ?` },

{ id: 'question-cours', titre: 'La question de cours', groupe: 'reflexion', types: ['question'], duree: 11,
  court: 'Restituer et organiser ses connaissances sur une notion.',
  objectif: p('La question de cours vérifie que tu connais une notion et que tu sais l’<strong>expliquer avec ordre</strong>. Elle n’attend pas de problématique aussi poussée qu’une dissertation, mais elle ne se contente pas d’une liste de souvenirs.', 'Une bonne réponse définit, explique, illustre et structure. Elle montre que tu comprends <em>pourquoi</em> la règle existe.'),
  etapes: [
    e('Définir les termes de la question', 'La définition est le point de départ que tout correcteur attend.', p('Donne une définition juridique précise, avec son texte si elle en a un. Une définition approximative fait perdre des points dès la première ligne.')),
    e('Lister ce que tu sais', 'Le stress fait oublier. Le brouillon évite d’oublier un article important.', p('En vrac : conditions, effets, exceptions, articles, arrêts, exemples, réforme.')),
    e('Organiser en deux temps', 'Un plan, même léger, rend la réponse lisible et prouve que tu maîtrises la notion.', p('Schémas qui marchent souvent : conditions / effets ; principe / exceptions ; notion / régime. Pour une infraction : élément matériel, élément moral, répression.')),
    e('Rédiger avec précision', 'La question de cours se gagne sur la précision du vocabulaire.', p('Une courte introduction (définition, intérêt, annonce). Puis le développement : chaque règle avec son article, expliquée avec tes mots, et si possible un exemple. Une phrase de conclusion suffit.'))
  ],
  erreurs: ['Commencer sans définir.', 'Recopier les articles au lieu de les expliquer.', 'Écrire une liste sans liens logiques.', 'Déborder sur des notions voisines.'],
  conseils: ['Sur une heure : 10 minutes de brouillon, 45 de rédaction, 5 de relecture.', 'Un exemple concret par grande idée rend la réponse vivante.', 'Les titres peuvent être apparents : ils aident le correcteur.'],
  exemple: { titre: 'Le droit de rétention', enonce: p('Question : présentez le droit de rétention.'),
    corrige: '<h4>Introduction</h4>' + p('Le droit de rétention permet à un créancier qui détient une chose de refuser de la rendre tant qu’il n’est pas payé. Il est réglé par l’article 2286 du code civil. Son intérêt est pratique : il exerce une forte pression sur le débiteur, sans procédure. On verra ses bénéficiaires (I), puis son efficacité (II).') + '<h4>I. Les bénéficiaires</h4>' + p('L’article 2286 vise quatre cas : celui à qui la chose a été remise jusqu’au paiement ; celui dont la créance impayée résulte du contrat qui l’oblige à la livrer ; celui dont la créance est née à l’occasion de la détention de la chose (le garagiste qui a réparé le véhicule) ; enfin le créancier titulaire d’un gage sans dépossession, qui bénéficie d’une rétention dite fictive.') + '<h4>II. L’efficacité</h4>' + p('Le droit se perd par le dessaisissement volontaire (art. 2286, dernier alinéa) : le garagiste qui rend la voiture perd sa garantie. Dans une procédure collective, la rétention réelle reste opposable, alors que la rétention fictive du gagiste est inopposable pendant la période d’observation et l’exécution du plan (art. L. 622-7 C. com.).') + p('<strong>Conclusion.</strong> Le droit de rétention est une garantie simple et redoutable, dont l’efficacité dépend de la détention réelle de la chose.') },
  modele: `
Introduction : définition (avec l’article) → intérêt → annonce

I. [Conditions / Principe / Notion]
   – règle + article + explication + exemple
II. [Effets / Exceptions / Régime]
   – règle + article + explication + exemple

Conclusion : une ou deux phrases.` },

/* ---------- S’exprimer et réagir ---------- */
{ id: 'oral', titre: 'L’épreuve orale', groupe: 'oral', types: ['oral'], duree: 13,
  court: 'Préparer, présenter avec structure et répondre aux questions.',
  objectif: p('À l’oral, le jury évalue trois choses : tes connaissances, ta capacité à les <strong>organiser vite</strong> et ta manière de les <strong>exprimer</strong>. Il évalue aussi ta réaction à ses questions : un étudiant qui réfléchit à voix haute et se corrige vaut mieux qu’un étudiant qui récite.', 'Le format varie selon la matière (question, article, arrêt, cas). Les principes restent les mêmes.'),
  etapes: [
    e('Lire le sujet et le délimiter', 'À l’oral, le hors-sujet se voit immédiatement.', p('Dans les premières minutes de préparation, définis les termes et note la question à laquelle tu vas répondre.')),
    e('Préparer un plan simple', 'Le jury écoute ; il ne peut pas relire. Un plan clair l’aide à te suivre.', p('Deux parties annoncées. Au brouillon, écris seulement les titres, les articles, les arrêts et un exemple par partie. Ne rédige jamais tout : tu lirais.')),
    e('Présenter', 'Les premières secondes installent la confiance.', ul('Regarde le jury et annonce le sujet.', 'Une introduction courte : définition, intérêt, annonce du plan.', 'Signale les transitions à voix haute (« J’en viens maintenant à… »).', 'Termine par une conclusion d’une phrase, puis tais-toi : c’est au jury de reprendre.')),
    e('Parler avec précision', 'Le vocabulaire juridique est noté à l’oral comme à l’écrit.', p('Cite les articles avec leur numéro et explique-les. Préfère « nullité relative » à « le contrat tombe ». Parle lentement : un débit trop rapide trahit le stress.')),
    e('Répondre aux questions', 'Cette phase compte souvent autant que l’exposé.', p('Écoute la question jusqu’au bout. Prends deux secondes pour réfléchir. Si tu ne sais pas, raisonne à voix haute à partir de ce que tu connais. Une question du jury est souvent une aide : il te met sur la voie.'))
  ],
  erreurs: ['Lire ses notes.', 'Parler trop vite ou trop longtemps.', 'Inventer une réponse plutôt que de raisonner.', 'Oublier d’annoncer le plan.', 'Se décourager après une question difficile.'],
  conseils: ['Entraîne-toi à voix haute, chronomètre en main : la page « Question au hasard » de chaque matière sert à cela.', 'Enregistre-toi et réécoute : tu entendras tes tics de langage.', 'Prépare une phrase pour gagner du temps : « Si je comprends bien votre question… ».'],
  exemple: { titre: 'Présenter l’article L. 113-8 du code des assurances', enonce: p('Sujet d’oral : « La fausse déclaration intentionnelle de l’assuré ». Dix minutes de préparation.'),
    corrige: '<h4>Introduction (30 secondes)</h4>' + p('« Lors de la conclusion du contrat, l’assuré doit répondre exactement aux questions posées par l’assureur (art. L. 113-2, 2°). S’il ment, la sanction dépend de sa bonne ou de sa mauvaise foi. Je présenterai la sanction de la mauvaise foi, puis la situation de l’assuré de bonne foi. »') + '<h4>I. La nullité en cas de mauvaise foi</h4>' + p('L’article L. 113-8 prévoit la nullité du contrat en cas de réticence ou de fausse déclaration intentionnelle qui change l’objet du risque ou en diminue l’opinion pour l’assureur. La Chambre mixte exige que la fausse déclaration procède d’une réponse à une question posée (7 février 2014).') + '<h4>II. La réduction en cas de bonne foi</h4>' + p('Si la mauvaise foi n’est pas établie, l’article L. 113-9 prévoit, après un sinistre, une réduction de l’indemnité proportionnelle au rapport entre la prime payée et la prime qui aurait été due.') + '<h4>Question probable du jury</h4>' + p('« Qui doit prouver la mauvaise foi ? » Réponse : l’assureur, car la bonne foi est présumée.') },
  modele: `
Préparation : définir → question → 2 parties → 1 article et 1 exemple par partie

Exposé
  « Le sujet porte sur … »
  Définition → intérêt → « Je verrai d’abord …, puis … »
  I. … (transition annoncée)
  II. …
  Conclusion en une phrase.

Questions : écouter → 2 secondes → répondre ou raisonner à voix haute.` },

{ id: 'qcm', titre: 'Le QCM juridique', groupe: 'oral', types: ['qcm'], duree: 6,
  court: 'Répondre vite et juste, en se méfiant des pièges.',
  objectif: p('Le QCM teste des connaissances précises : un délai, une condition, un taux, une exception. Il récompense la rigueur et la lecture attentive. On le trouve notamment en comptabilité et en entraînement dans de nombreuses matières du site.'),
  etapes: [
    e('Lire la question en entier', 'Un seul mot peut renverser la réponse : « sauf », « toujours », « au plus tard ».', p('Souligne les négations et les mots absolus.')),
    e('Répondre avant de regarder les propositions', 'Les propositions fausses sont conçues pour sembler plausibles.', p('Formule ta réponse dans ta tête, puis cherche la proposition qui y correspond.')),
    e('Éliminer', 'Quand tu hésites, supprimer les réponses impossibles augmente tes chances.', p('Écarte les propositions trop absolues ou qui confondent deux notions voisines (nullité et réduction, délai d’un mois et de trois mois).')),
    e('Revenir sur les doutes', 'Une seconde lecture, à froid, corrige beaucoup d’erreurs.', p('Marque les questions incertaines et reviens-y à la fin.'))
  ],
  erreurs: ['Lire trop vite et manquer une négation.', 'Changer une bonne réponse sans raison sérieuse.', 'Confondre deux délais ou deux taux.'],
  conseils: ['Révise avec les cartes mémo des fiches : elles visent les mêmes détails.', 'Après chaque QCM, relis l’explication des réponses fausses.'],
  exemple: null,
  modele: `
1. Lire en entier, souligner « sauf », « toujours », « au plus tard ».
2. Répondre mentalement.
3. Comparer, éliminer.
4. Marquer les doutes et y revenir.` }
];

CD.groupesMethodes = [['probleme', 'Résoudre un problème'], ['decision', 'Analyser une décision'], ['reflexion', 'Construire une réflexion'], ['oral', 'S’exprimer et répondre']];

/* Méthodes propres aux matières : fiches déjà rédigées d’après les cours, conservées telles quelles. */
CD.methodesMatieres = [
  { methode: 'cas-pratique', matiere: 'suretes', fiche: 'suretes-methode', apport: 'Les cinq questions pour qualifier une sûreté en une heure.' },
  { methode: 'cas-pratique', matiere: 'dip-1', fiche: 'dip-champ-application', apport: 'Les sept étapes d’un cas de compétence sous Bruxelles I bis.' },
  { methode: 'cas-pratique', matiere: 'dip-approfondi-1', fiche: 'dipa-methode-cas', apport: 'Sept questions dans l’ordre, une réponse par défendeur et par demande.' },
  { methode: 'cas-pratique', matiere: 'fiscal-approfondi-1', fiche: 'fiscal-methode-cas', apport: 'Impôt, territoire, résultat, traitement : toujours le même ordre.' },
  { methode: 'cas-pratique', matiere: 'propriete-industrielle', fiche: 'pi-complements', partie: 'Méthode : une photo de produit à l’examen', apport: 'Identifier les titres capables de protéger un produit.' },
  { methode: 'commentaire', matiere: 'dip-approfondi-1', fiche: 'dip-methode-commentaire', apport: 'Type d’arrêt, moments du procès, qualification, effets dans l’espace.' },
  { methode: 'notule', matiere: 'assurances', fiche: 'ass-methode-notule', apport: 'La méthode du cours, étape par étape, avec un modèle.' },
  { methode: 'question-cours', matiere: 'penal-affaires', fiche: 'penal-methode', apport: 'Le plan d’une infraction et la gestion de l’heure.' },
  { methode: 'question-cours', matiere: 'marches-financiers', fiche: 'dmf-norme', partie: 'Méthode pour l’examen d’une heure', apport: 'Les consignes du professeur pour l’écrit d’une heure.' },
  { methode: 'oral', matiere: 'fiscal-1', fiche: 'fiscal-methode-oral', apport: 'Donner le texte, dérouler les conditions, chiffrer un exemple.' },
  { methode: 'oral', matiere: 'assurances', fiche: 'ass-methode-oral', apport: 'Commenter un article, un arrêt ou un projet de réforme.' },
  { methode: 'oral', matiere: 'fiscal-approfondi-1', fiche: 'fiscal-methode-expose', apport: 'L’exposé de groupe : dossier écrit, puis oral sans notes.' }
];
})();
