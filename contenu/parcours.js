/* Parcours du M1 et épreuves du semestre 7 : configuration de départ.
   Source des matières et des modalités : tableau des épreuves par parcours, remis par la faculté (décembre 2026).
   Ce tableau ne donne pas les approfondissements. Ils ont été confirmés par l’administrateur ; pour Mag, ils figurent aussi dans la brochure officielle.
   Pour changer un parcours, passe par Administration, Parcours : la version publiée remplace cette liste.
   matieres : [matière, modalité]. fixes : approfondissements imposés. choix : approfondissements entre lesquels l’étudiant choisit. */
CD.parcours = [
  { id: 'djce', nom: 'DJCE', epreuve: 'ecrit3', fixes: ['fiscal-approfondi-1', 'suretes-approfondi'], choix: [],
    matieres: [['assurances', 'oral'], ['dip-1', 'oral'], ['propriete-industrielle', 'ecrit'], ['marches-financiers', 'ecrit']] },
  { id: 'ipit', nom: 'IP/IT', epreuve: 'ecrit3', fixes: ['pi-internationale'], choix: ['fiscal-approfondi-1', 'dip-approfondi-1', 'suretes-approfondi'],
    matieres: [['dip-1', 'oral'], ['fiscal-1', 'oral'], ['suretes', 'oral'], ['marches-financiers', 'ecrit'], ['assurances', 'ecrit']] },
  { id: 'jae', nom: 'JAE', epreuve: 'ecrit3', fixes: ['fiscal-approfondi-1', 'dip-approfondi-1'], choix: [],
    matieres: [['assurances', 'oral'], ['marches-financiers', 'oral'], ['suretes', 'ecrit'], ['propriete-industrielle', 'ecrit']] },
  { id: 'jai', nom: 'JAI', epreuve: 'ecrit3', fixes: ['dip-approfondi-1', 'suretes-approfondi'], choix: [],
    matieres: [['fiscal-1', 'oral'], ['marches-financiers', 'oral'], ['propriete-industrielle', 'ecrit'], ['assurances', 'ecrit']] },
  { id: 'mag', nom: 'Mag', epreuve: 'ecrit3', fixes: ['fiscal-approfondi-1', 'dip-approfondi-1'], choix: [],
    matieres: [['suretes', 'oral'], ['propriete-industrielle', 'ecrit']] },
];
/* Cours de base utile pour préparer un approfondissement. */
CD.bases = { 'fiscal-approfondi-1': 'fiscal-1', 'dip-approfondi-1': 'dip-1', 'suretes-approfondi': 'suretes', 'pi-internationale': 'propriete-industrielle', 'fiscal-approfondi-2': 'fiscal-2', 'dip-approfondi-2': 'dip-2', 'procedures-approfondi': 'procedures-collectives', 'contrats-approfondi': 'distribution', 'contrats-pi': 'propriete-industrielle' };
