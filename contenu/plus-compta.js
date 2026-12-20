/* Comptabilité et contrôle fiscal : QCM de mise en situation, série de questions et examen blanc.
   Rédigés à partir des fiches du site (compta-*). QCM et questions uniquement. */
(() => {
const E = CD.entrainement('comptabilite', 'Entraînement rédigé à partir des fiches du site (comptabilité et contrôle fiscal)');
const V = ['Vrai', 'Faux'];

E.qcm('qcm-compta-plus-situations', 'Mises en situation : le déroulement du contrôle', 'compta-verification', 15, [
  ['Une SARL reçoit un avis de vérification qui ne mentionne pas la possibilité de se faire assister d’un conseil. Conséquence ?', ['Aucune, si la société a un expert-comptable', 'Un vice grave qui rend la procédure irrégulière', 'Un simple report de la première intervention'], [1], 'L’assistance d’un conseil de son choix est une garantie essentielle de l’article L. 47 LPF : son absence dans l’avis est un vice grave.'],
  ['La société est en liquidation judiciaire. À qui l’avis de vérification doit-il être adressé ?', ['Au dernier gérant', 'Au liquidateur', 'Aux associés'], [1], 'En redressement, on écrit au représentant légal et on informe l’administrateur ; en liquidation, au liquidateur.'],
  ['Le contrôle se déroule dans les locaux de l’entreprise. Le dirigeant soutient qu’aucun débat oral n’a eu lieu. Qui doit le prouver ?', ['L’administration', 'Le contribuable', 'La commission des impôts'], [1], 'Le débat oral et contradictoire est présumé lorsque le contrôle a lieu dans l’entreprise : c’est au contribuable de prouver son absence.'],
  ['Une entreprise de prestations de services réalise 200 000 € de chiffre d’affaires. Première intervention le 2 mars. Selon le cours, la vérification sur place doit en principe s’achever :', ['Le 2 juin au plus tard', 'Le 2 septembre', 'Il n’y a pas de limite'], [0], 'Sous le seuil prévu pour les services (286 000 € pour 2026 à 2028, 254 000 € auparavant), la vérification sur place dure au plus trois mois, de la première à la dernière intervention.'],
  ['L’administration choisit d’examiner la comptabilité informatisée à distance. Le contribuable doit envoyer son FEC :', ['Dans les quinze jours de l’avis', 'Dans les deux mois', 'Seulement s’il l’accepte'], [0], 'L’examen de comptabilité (2017) est choisi par l’administration. Il dure au plus six mois après réception d’un fichier conforme.'],
  ['Lors d’un contrôle inopiné, que peut faire l’agent le premier jour ?', ['Examiner les comptes au fond', 'Faire des constats matériels inscrits dans un procès-verbal', 'Notifier immédiatement les rectifications'], [1], 'L’examen au fond commence après un délai suffisant pour que le contribuable se fasse assister : les garanties ne disparaissent pas.'],
  ['Un contribuable reçoit une demande de renseignements par simple courrier et n’y répond pas. Il s’expose à une taxation d’office.', V, [1], 'La demande de renseignements n’est pas contraignante. La taxation d’office sanctionne le défaut de réponse à une demande d’éclaircissements ou de justifications.'],
  ['Pour une visite domiciliaire avec saisie, quelle condition est exacte ?', ['Une autorisation du directeur des finances publiques suffit', 'Une autorisation préalable et motivée du juge des libertés et de la détention', 'Elle peut commencer à 5 heures en cas d’urgence'], [1], 'Il faut aussi un officier de police judiciaire, la présence de l’occupant ou de deux témoins, et pas de début avant 6 heures.'],
  ['Un procès-verbal de flagrance est dressé. Le dirigeant refuse de le signer. Le PV est-il nul ?', ['Oui', 'Non : le refus est mentionné', 'Oui, sauf si un témoin signe'], [1], 'Le contribuable peut agir en référé dans les huit jours contre le procès-verbal.'],
]);

E.qcm('qcm-compta-plus-issue', 'Mises en situation : rectification, sanctions et contestation', 'compta-proposition', 15, [
  ['Un contribuable reçoit une proposition de rectification et ne répond pas dans le délai. Conséquence ?', ['Il est réputé l’accepter', 'L’administration doit lui adresser une relance', 'La proposition devient caduque'], [0], 'Délai de 30 jours, prolongé de 30 jours s’il le demande à temps.'],
  ['Une entreprise n’a pas déposé ses déclarations de TVA. L’administration doit-elle d’abord la mettre en demeure avant de la taxer d’office ?', ['Oui, avec un délai de 30 jours', 'Non', 'Oui, avec un délai de 90 jours'], [1], 'La TVA peut être taxée d’office sans mise en demeure. Le délai de 90 jours vise notamment les successions et le défaut de représentant fiscal.'],
  ['Les revenus de 2022 d’un particulier sont soumis à l’impôt sur le revenu. Jusqu’à quand l’administration peut-elle normalement les rectifier ?', ['31 décembre 2024', '31 décembre 2025', '31 décembre 2028'], [1], 'Délai de reprise de trois ans pour l’IR et l’IS. 2028 correspond au délai général de six ans ; dix ans en cas d’activité occulte ou de flagrance.'],
  ['Le vérificateur découvre une activité totalement occulte. Quelle majoration ?', ['10 %', '40 %', '80 %'], [2], 'En cas de découverte d’une activité occulte, la majoration est de 80 %. Pour une déclaration inexacte, 40 % correspond au manquement délibéré, 80 % aux manœuvres frauduleuses.'],
  ['L’intérêt de retard de 0,20 % par mois est :', ['Une sanction du comportement', 'La compensation du paiement tardif', 'Une majoration réservée à la fraude'], [1], 'Il est dû même par le contribuable de bonne foi : il répare le retard, il ne punit pas.'],
  ['Le dirigeant empêche par son comportement le déroulement du contrôle. Quelles conséquences ? (plusieurs réponses)', ['Les bases sont évaluées d’office', 'Une majoration de 100 %', 'Le contribuable doit ensuite prouver l’exagération de l’imposition', 'L’annulation de toute la procédure'], [0, 1, 2], 'C’est l’opposition à contrôle fiscal, que l’administration doit établir. Une amende pénale de 25 000 € est aussi prévue.'],
  ['Un contribuable conteste son impôt et veut ne pas payer pendant la discussion. Il doit :', ['Seulement déposer une réclamation', 'Demander le sursis de paiement dans la réclamation, avec des garanties si besoin', 'Saisir directement le tribunal'], [1], 'La réclamation ne suspend pas d’elle-même le paiement.'],
  ['L’administration ne répond pas à la réclamation pendant six mois. Le contribuable :', ['Doit attendre une décision expresse', 'Peut saisir le tribunal, sans être enfermé dans un délai de deux mois', 'A perdu son droit d’agir'], [1], 'Le délai de deux mois court seulement à partir d’un rejet exprès notifié.'],
  ['Un litige porte sur la valeur d’un bien pour l’IFI. Quel juge ?', ['Le tribunal administratif', 'Le tribunal judiciaire', 'Le tribunal de commerce'], [1], 'Le juge judiciaire traite notamment des droits d’enregistrement et de l’IFI ; le juge administratif de l’IR, de l’IS et de la TVA. La commission de conciliation intervient aussi sur ces valeurs.'],
]);

E.exo('question', 'question-compta-plus-serie', 'Série de questions : les garanties du contribuable vérifié', 'compta-verification', 75,
`Réponds successivement aux quatre questions, en expliquant ton raisonnement.
- **1.** Explique le système déclaratif et ses contreparties pour l’administration.
- **2.** Distingue la taxation d’office et l’évaluation d’office.
- **3.** Quelles sont les différences entre la vérification de comptabilité et l’examen contradictoire de la situation fiscale personnelle ?
- **4.** En quoi la proposition de rectification est-elle à la fois une garantie pour le contribuable et un acte utile à l’administration ?`,
[
  ['1. Le système déclaratif', `Le contribuable déclare lui-même les éléments de calcul de l’impôt. Deux présomptions jouent en sa faveur : l’**exactitude** de la déclaration et sa **sincérité** (bonne foi).
En contrepartie, l’administration dispose d’un pouvoir général de contrôle (art. L. 10 LPF) : elle peut se renseigner, contrôler et corriger.
Justifications du contrôle : assurer les recettes publiques, garantir l’égalité devant l’impôt, protéger la concurrence entre entreprises.
Une bonne réponse montre l’équilibre : la confiance a pour contrepartie le contrôle, encadré par des garanties.`],
  ['2. Taxation et évaluation d’office', `**Point commun** : des procédures d’office, sans débat contradictoire préalable, déclenchées par la carence du contribuable.
**Taxation d’office** : défaut d’une déclaration d’ensemble, de TVA ou d’une autre déclaration prévue par la loi ; ou absence de réponse à une demande d’éclaircissements ou de justifications (deux mois, puis trente jours).
**Évaluation d’office** : défaut concernant notamment les BIC, BNC ou BA, ou forte erreur dans un régime micro, et opposition à contrôle fiscal.
**Mise en demeure** : en principe 30 jours, 90 jours dans certains cas ; la TVA peut être taxée sans mise en demeure.
**Conséquence** : le contribuable perd l’avantage de la procédure contradictoire et doit en principe prouver l’exagération.`],
  ['3. Vérification de comptabilité et ESFP', `**Objet** : la vérification contrôle les déclarations d’une entreprise à partir de sa comptabilité. L’ESFP compare les revenus déclarés d’une personne physique avec son patrimoine, sa trésorerie et son train de vie.
**Lieu** : dans les locaux de l’entreprise pour la vérification ; en principe dans les locaux de l’administration pour l’ESFP.
**Durée** : trois mois au plus sous les seuils pour la vérification ; un an pour l’ESFP, deux ans dans certains cas (activité occulte).
**Garanties communes** : avis préalable, conseil, débat contradictoire, pas de seconde vérification pour le même impôt et la même période.
**Limite** : les deux procédures doivent rester distinctes ; l’ESFP ne doit pas cacher une vérification de comptabilité (comptes mixtes).`],
  ['4. La proposition de rectification', `**Garantie** : elle doit être motivée, impôt par impôt et année par année (faits, droit, application, conclusion), mentionner la procédure, les conséquences financières, le droit à un conseil et le délai de réponse. Le contribuable doit pouvoir comprendre et contester. Il dispose de 30 jours, prolongeables de 30 jours, et peut demander la saisine d’une commission.
**Utilité pour l’administration** : reçue à temps, elle **interrompt la prescription** dans la limite des rectifications annoncées, et un nouveau délai de même durée commence. Le silence du contribuable vaut acceptation.
**Conclusion** : un acte d’équilibre entre les droits de la défense et l’efficacité du recouvrement.`],
],
[['Exactitude des notions', 6], ['Distinctions bien établies', 6], ['Exemples et précision des délais', 4], ['Clarté du raisonnement', 4]]);

E.exo('question', 'examen-blanc-compta', 'Examen blanc : comptabilité et contrôle fiscal', 'compta-introduction', 120,
`**Durée indicative : 2 heures.**
**Première partie : questions de connaissances (10 points, environ 50 minutes).**
- **1.** Pourquoi le résultat comptable et le résultat fiscal sont-ils liés mais différents ? (4 points)
- **2.** Présente le droit de reprise de l’administration : délais et interruption. (6 points)
**Seconde partie : sujet de réflexion (10 points, environ 1 h 10).**
« Le contrôle fiscal : un rapport de force ou un dialogue ? »
! La réflexion attend une problématique et un plan argumenté, appuyés sur les procédures étudiées.`,
[
  ['Question 1 : résultat comptable et résultat fiscal', `**Lien** : la comptabilité sert d’assiette à l’impôt. Les définitions comptables s’appliquent si elles sont compatibles avec les règles fiscales (art. 38 quater, annexe III CGI).
**Différence** : le droit fiscal a ses propres règles. Exemple du cours : une provision inscrite en comptabilité n’est pas toujours déductible.
**Passage** : la liasse fiscale contient un tableau qui permet de passer du résultat comptable au résultat fiscal.
**À valoriser** : les trois rôles de la comptabilité (preuve, information, assiette de l’impôt) et les sources (Code de commerce, PCG, directive de 2013, IFRS pour les comptes consolidés des groupes cotés).`],
  ['Question 2 : le droit de reprise', `**Délais** :
- trois ans pour l’IR et l’IS (revenus de 2022 : jusqu’au 31 décembre 2025) ;
- un an en principe pour les impôts directs locaux ;
- six ans si aucun délai plus court n’est prévu ;
- dix ans notamment en cas d’activité occulte ou de flagrance.
**Prolongations** : fraude, assistance administrative internationale.
**Interruption** : la proposition de rectification reçue à temps interrompt la prescription dans la limite des rectifications annoncées ; un nouveau délai de même durée commence.
**Distinction à faire** : droit de reprise (corriger l’impôt) et prescription de l’action en recouvrement (en principe quatre ans à partir de l’avis de mise en recouvrement). Ne pas confondre avec le délai de réclamation du contribuable.`],
  ['Réflexion : problématique et plan possible', `**Problématique** : le contrôle fiscal donne à l’administration des pouvoirs de contrainte considérables ; le législateur l’entoure pourtant d’un débat contradictoire et de voies amiables. Le contrôle est-il une confrontation, ou une discussion encadrée ?
**Plan proposé**
- **I. Un rapport de force assumé**
  - A. Des pouvoirs d’investigation étendus : droit de communication, droit d’enquête, visite et saisie, flagrance, assistance internationale.
  - B. Des sanctions dissuasives : procédures d’office, majorations de 40 % à 100 %, amende de 25 000 € pour opposition à contrôle.
- **II. Un dialogue organisé**
  - A. Le contradictoire au cœur de la procédure : avis, conseil, débat oral présumé, proposition motivée, commissions.
  - B. Des issues négociées : régularisation en cours de contrôle, supérieur hiérarchique, interlocuteur départemental, transaction, remise gracieuse, médiateur.
**Conclusion** : le dialogue est la règle tant que le contribuable coopère ; la contrainte reprend le dessus en cas de défaillance ou de fraude.`],
  ['Réflexion : notions à mobiliser et erreurs à éviter', `**À mobiliser** : présomptions d’exactitude et de sincérité ; art. L. 10, L. 47, L. 57, L. 62 LPF ; contrôle inopiné et ses garanties ; L. 16 B (JLD) ; L. 16-0 BA (flagrance) ; rescrit et garantie contre les changements de doctrine (L. 80 A et L. 80 B LPF).
**Raisonnements possibles** : un plan « équilibre des garanties » (pouvoirs / contreparties) ou un plan chronologique (avant, pendant, après le contrôle), à condition de répondre à la question posée.
**Erreurs fréquentes** : réciter toutes les procédures sans les relier au sujet ; présenter l’intérêt de retard comme une sanction ; dire que l’avis de la commission lie l’administration.`],
],
[['Q1 : lien et différence', 4], ['Q2 : délais et interruption', 6], ['Réflexion : problématique et plan', 4], ['Réflexion : argumentation et précision', 6]]);
})();

/* Mode examen : déroulé de l’épreuve, partie par partie (corr : blocs du corrigé correspondants). */
CD.exercices.find(x => x.id === 'examen-blanc-compta').epreuve = [
  { t: 'texte', k: 'q1', court: 'Question 1', titre: 'Question 1 : résultat comptable et résultat fiscal (4 points)', consigne: '<p>Pourquoi le résultat comptable et le résultat fiscal sont-ils liés mais différents ?</p>', corr: [0] },
  { t: 'texte', k: 'q2', court: 'Question 2', titre: 'Question 2 : le droit de reprise (6 points)', consigne: '<p>Présente le droit de reprise de l’administration : délais et interruption.</p>', corr: [1] },
  { t: 'texte', k: 'refl', court: 'Réflexion', titre: 'Sujet de réflexion (10 points)', consigne: '<p>« Le contrôle fiscal : un rapport de force ou un dialogue ? »</p><p>Une problématique et un plan argumenté, appuyés sur les procédures étudiées, sont attendus.</p>', corr: [2, 3] },
];
