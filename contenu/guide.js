/* Guide d’utilisation de CampusDroit : SOURCE UNIQUE.
   Ce fichier alimente à la fois la rubrique « Guide d’utilisation » du site (js/guide.js)
   et le PDF téléchargeable (outils/guide : « Générer le guide PDF.command »).
   Pour mettre le guide à jour : modifie ce fichier, refais les captures si l’écran a changé, puis régénère le PDF.

   Blocs d’une rubrique :
   ['p', texte]                paragraphe
   ['h', titre]                sous-titre
   ['ou', texte]               « Où la trouver »
   ['etapes', [texte, …]]      étapes numérotées
   ['liste', [texte, …]]       liste à puces
   ['conseil' | 'astuce' | 'attention', texte]   encadrés
   ['img', fichier, légende, 'mobile'?]          capture réelle (img/guide/fichier.jpg)
   Dans les textes : **gras** et [[id-de-rubrique|texte du lien]]. */
CD.guide = {
  version: '1.3',
  maj: '5 décembre 2026',
  intro: 'Ce guide explique, pas à pas, comment utiliser chaque partie de CampusDroit : créer ton compte, réviser avec les fiches, importer tes cours, rédiger tes propres fiches, travailler dans l’espace de travail, t’entraîner et garder tes données en sécurité.',
  demo: 'Les captures d’écran viennent du vrai site, en mode démo : les statistiques, le planning et le nom « Alex Martin » qu’on y voit sont fictifs.',
  categories: [
    ['debuter', 'Bien démarrer', 'Présentation, compte, navigation'],
    ['reviser', 'Réviser avec les fiches', 'Fiches, matières, parcours'],
    ['creer', 'Créer tes fiches', 'Import de cours, rédaction'],
    ['espace', 'Espace de travail', 'Plusieurs documents côte à côte'],
    ['progresser', 'S’entraîner et progresser', 'Exercices, résultats'],
    ['ressources', 'Ressources juridiques', 'Jurisprudence, lexique, méthodes'],
    ['organiser', 'S’organiser', 'Planning, minuteur, notes'],
    ['donnees', 'Compte et données', 'Sauvegarde, sécurité, paramètres'],
    ['appareils', 'Appareils et application', 'Ordinateur, tablette, téléphone'],
    ['aide', 'Aide', 'Conseils, problèmes, contact'],
  ],
  rubriques: [
    /* ---------------- Bien démarrer ---------------- */
    {
      id: 'presentation', cat: 'debuter', titre: 'Découvrir CampusDroit',
      resume: 'Ce que propose la plateforme et comment elle fonctionne.',
      blocs: [
        ['p', 'CampusDroit est une plateforme de révision pour les étudiants en M1 Droit des affaires. Elle réunit au même endroit des **fiches de révision**, des **exercices corrigés**, des **méthodes**, des **décisions de justice**, un **lexique** et des outils pour t’organiser.'],
        ['p', 'Tu peux aussi y **importer tes propres cours** pour en tirer une fiche, **rédiger tes fiches** avec un traitement de texte, et ouvrir plusieurs documents côte à côte dans l’**espace de travail**.'],
        ['img', 'accueil', 'Le tableau de bord, la page d’accueil après la connexion.'],
        ['h', 'Ce que tu trouveras'],
        ['liste', [
          '**Matières et fiches** : l’essentiel de chaque cours, avec les articles, les arrêts et des cartes mémo. Voir [[fiches|Consulter une fiche]].',
          '**Exercices** : QCM, cas pratiques, commentaires d’arrêt, questions de cours, oraux et notules, avec corrigé. Voir [[exercices|Faire un exercice]].',
          '**Tes fiches** : fiches tirées de tes cours ou rédigées par toi. Voir [[importer|Importer un cours]] et [[rediger|Rédiger une fiche]].',
          '**Ressources** : jurisprudence, articles, lexique, méthodologie et sources officielles.',
          '**Organisation** : planning, minuteur, suivi du temps et des résultats.',
        ]],
        ['h', 'Un principe important : tes données restent sur ton appareil'],
        ['p', 'Ton compte, tes fiches, tes notes et tes résultats sont enregistrés **dans le navigateur de l’appareil que tu utilises**. Ils ne sont pas envoyés sur un serveur. Il n’y a **pas de synchronisation automatique** entre ton ordinateur, ta tablette et ton téléphone : pour passer d’un appareil à l’autre, tu utilises une sauvegarde. Tout est expliqué dans [[sauvegarde|Sauvegarder et restaurer tes données]].'],
        ['attention', 'CampusDroit est un site étudiant indépendant, sans lien officiel avec l’Université de Lorraine. Avant de citer un article ou un arrêt dans une copie, vérifie-le toujours dans la source officielle.'],
      ],
    },
    {
      id: 'compte', cat: 'debuter', titre: 'Créer un compte et se connecter',
      resume: 'Inscription, connexion, mode démo et mot de passe.',
      blocs: [
        ['p', 'Le compte sert à enregistrer ta progression, tes fiches, tes notes et ton planning. Il est créé **sur l’appareil** où tu t’inscris.'],
        ['ou', 'La page de connexion s’affiche quand tu ouvres le site sans être connecté.'],
        ['img', 'connexion', 'La page de connexion. L’onglet « Créer un compte » ouvre le formulaire d’inscription.'],
        ['h', 'Créer ton compte'],
        ['etapes', [
          'Ouvre le site et touche **Créer un compte**.',
          'Indique ton **prénom**, ton **nom** et ton **adresse e-mail**.',
          'Choisis un **mot de passe** d’au moins 8 caractères. Le bouton **Afficher** permet de vérifier ce que tu as tapé.',
          'Choisis ton **parcours** (DJCE, IP/IT, JAE, JAI ou Mag). Tu pourras le modifier plus tard.',
          'Touche **Créer mon compte** : tu arrives sur ton tableau de bord.',
        ]],
        ['h', 'Te connecter'],
        ['etapes', [
          'Sur la page de connexion, garde l’onglet **Connexion**.',
          'Saisis ton adresse e-mail et ton mot de passe, puis touche **Se connecter**.',
        ]],
        ['attention', 'Le mot de passe est enregistré seulement sur cet appareil : **il ne peut pas être envoyé par e-mail**. Si tu l’oublies, crée un compte avec une autre adresse, puis importe ta dernière sauvegarde dans Paramètres. D’où l’intérêt de sauvegarder régulièrement.'],
        ['h', 'Explorer la démo'],
        ['p', 'Le bouton **Explorer la démo** ouvre le site avec un compte d’exemple. Les statistiques et le planning y sont fictifs, et le profil n’est pas modifiable. Pour commencer pour de vrai, touche **Créer mon compte** dans le bandeau, ou **Quitter la démo** dans Paramètres.'],
        ['h', 'Te déconnecter'],
        ['p', 'Ouvre le menu **Mon compte** (ton nom, en haut à droite) puis **Se déconnecter**. Le bouton existe aussi dans Paramètres, rubrique **Session**. Te déconnecter n’efface rien.'],
      ],
    },
    {
      id: 'interface', cat: 'debuter', titre: 'Découvrir l’interface',
      resume: 'Menu, recherche, tableau de bord, notifications et assistant.',
      blocs: [
        ['h', 'Le menu principal'],
        ['p', 'Sur ordinateur, le menu est à gauche : **Tableau de bord, Matières, Fiches, Exercices, Méthodologie, Espace de travail, Jurisprudence, Lexique, Mes fiches, Planning, Minuteur, Performances, Paramètres**.'],
        ['p', 'Sur téléphone, une barre en bas de l’écran donne accès à **Accueil, Matières, Fiches, Exercices**, et le bouton **Plus** ouvre le reste du menu.'],
        ['img', 'mobile-accueil', 'Sur téléphone : la barre de navigation en bas de l’écran.', 'mobile'],
        ['h', 'La barre du haut'],
        ['liste', [
          '**Rechercher** : tape un mot pour trouver une fiche, un exercice ou une décision. Sur ordinateur, le raccourci **⌘ K** (Mac) ou **Ctrl K** place le curseur dans la recherche.',
          '**Ouvrir dans l’espace de travail** : sur la plupart des pages, ce bouton ouvre la page en cours à côté d’autres documents. Voir [[espace|L’espace de travail]].',
          '**Minuteur** : affiche le temps restant et ouvre la page du minuteur.',
          '**Notifications** (la cloche) : les rappels du jour, par exemple un événement de ton planning ou des fiches à revoir.',
          '**Mon compte** : Mon parcours, Mes performances, Paramètres, Sources officielles, Aide et avis, Se déconnecter.',
        ]],
        ['img', 'recherche', 'La recherche affiche les résultats au fur et à mesure de la frappe.'],
        ['h', 'Le tableau de bord'],
        ['p', 'C’est ta page d’accueil. Tu y retrouves le bouton **Commencer à réviser**, ton objectif de la semaine, ton planning du jour, ton temps de révision et les fiches **à continuer**.'],
        ['h', 'L’assistant'],
        ['p', 'Le bouton rond en bas à droite ouvre l’**assistant**. Pose-lui une question : il cherche dans tout le contenu du site et te répond **en citant ses sources** (fiches, arrêts, lexique). Il ne remplace pas la lecture de la fiche ni la vérification d’un texte officiel.'],
        ['img', 'assistant', 'L’assistant cherche dans les contenus du site et indique d’où vient sa réponse.'],
      ],
    },

    /* ---------------- Réviser ---------------- */
    {
      id: 'matieres', cat: 'reviser', titre: 'Matières et parcours',
      resume: 'Trouver le contenu d’une matière et adapter le site à ton parcours.',
      blocs: [
        ['ou', 'Menu **Matières**.'],
        ['p', 'La page Matières présente d’abord **les matières de ton parcours** (oraux, écrits, approfondissements), puis **le reste du catalogue**. Chaque carte indique le nombre de fiches et ta progression.'],
        ['img', 'matieres', 'La page Matières : ton parcours d’abord, puis tout le catalogue.'],
        ['h', 'La page d’une matière'],
        ['p', 'En ouvrant une matière, tu trouves son temps de révision, les conseils pour préparer l’épreuve, les **méthodes** utiles, **tes fiches** de cette matière, les **fiches de révision** et les **exercices**.'],
        ['img', 'matiere', 'La page d’une matière, ici Droit des sûretés.'],
        ['h', 'Choisir ou changer de parcours'],
        ['etapes', [
          'Ouvre **Mon compte → Mon parcours** (ou Paramètres, carte **Mon parcours**, bouton **Modifier mon parcours**).',
          'Choisis ton parcours : DJCE, IP/IT, JAE, JAI ou Mag. Pour certains parcours, choisis aussi tes approfondissements.',
          'Touche **Confirmer mon parcours**.',
        ]],
        ['conseil', 'Le parcours change seulement l’ordre et les conseils. Il ne cache aucun contenu et ne touche pas à tes données : tes cours importés, tes fiches, tes notes, tes résultats et ton planning restent en place.'],
        ['p', 'Les matières marquées **Contenu à venir** n’ont pas encore de fiches.'],
      ],
    },
    {
      id: 'fiches', cat: 'reviser', titre: 'Consulter une fiche de révision',
      resume: 'Lire, naviguer, suivre ton avancement et réviser avec les cartes mémo.',
      blocs: [
        ['ou', 'Menu **Fiches**, ou la page d’une matière.'],
        ['p', 'La page **Fiches** liste toutes les fiches. Deux menus permettent de filtrer : **par matière** et **par avancement** (Nouvelles, À revoir, En cours, Acquises).'],
        ['img', 'fiches', 'La liste des fiches, avec les filtres par matière et par avancement.'],
        ['h', 'Ce que contient une fiche'],
        ['liste', [
          'Le plan du cours, avec les définitions, les règles et les exemples.',
          '**À retenir** : les points essentiels.',
          '**Articles à connaître** et **Jurisprudence** : les textes et les décisions du thème, reliés aux pages Jurisprudence et Articles.',
          '**Pièges à éviter** et **cartes mémo**.',
        ]],
        ['img', 'fiche', 'Une fiche de révision. À droite : ton avancement, le sommaire, tes notes et les exercices liés.'],
        ['h', 'Les outils de la fiche'],
        ['liste', [
          '**Où en es-tu ?** : marque la fiche **À revoir**, **En cours** ou **Acquise**. Ce statut sert aux filtres, aux rappels et à tes statistiques.',
          '**Sommaire** : touche un titre pour y aller directement.',
          '**Mes notes** : écris tes remarques. Elles s’enregistrent automatiquement.',
          '**S’entraîner** : les exercices liés à la fiche.',
          '**Télécharger en PDF** et **Imprimer la fiche**.',
        ]],
        ['p', 'Sur téléphone, ces outils se trouvent sous la fiche.'],
        ['h', 'Réviser avec les cartes mémo'],
        ['etapes', [
          'Descends jusqu’à **Cartes mémo**.',
          'Lis la question, essaie de répondre de tête, puis touche la carte pour voir la réponse.',
          'Indique **Je savais** ou **À revoir**. À la fin, tu vois ton score et tu peux recommencer.',
        ]],
        ['h', 'Passer à la fiche suivante'],
        ['p', 'En bas de chaque fiche, les boutons **Fiche précédente** et **Fiche suivante** te font parcourir les fiches **de la même matière**, dans l’ordre de la page de la matière. L’indication « Fiche 5 sur 22 » montre où tu en es. Tes cours importés forment leur propre série.'],
        ['img', 'fiche-suivante', 'Les boutons de navigation en bas de la fiche et les cartes mémo.'],
        ['astuce', 'Un passage cité dans une fiche te paraît important ? Ouvre la fiche dans l’[[espace|espace de travail]] à côté de ta propre fiche : tu pourras y insérer le passage en deux gestes.'],
      ],
    },

    /* ---------------- Créer tes fiches ---------------- */
    {
      id: 'mes-fiches', cat: 'creer', titre: 'Mes fiches',
      resume: 'L’endroit où sont rangées les fiches que tu crées.',
      blocs: [
        ['ou', 'Menu **Mes fiches**.'],
        ['p', 'Mes fiches réunit deux sortes de documents : les **fiches rédigées** par toi avec l’éditeur, et les **fiches tirées de tes cours** importés. Elles restent dans ton compte et ne changent pas avec les mises à jour du site.'],
        ['img', 'mes-fiches', 'Mes fiches : tes fiches rédigées et les fiches tirées de tes cours.'],
        ['liste', [
          '**Nouvelle fiche** : ouvre l’éditeur sur une fiche vide. Voir [[rediger|Rédiger une fiche]].',
          '**Importer un cours** : transforme un document en fiche. Voir [[importer|Importer un cours]].',
          'Les filtres **Toutes / Rédigées / De mes cours** et le menu **Matière** aident à retrouver une fiche.',
        ]],
        ['p', 'Tes fiches apparaissent aussi sur la page de leur matière.'],
      ],
    },
    {
      id: 'importer', cat: 'creer', titre: 'Importer un cours et générer une fiche',
      resume: 'Transformer ton cours (Word, PDF, texte ou enregistrement) en fiche de révision.',
      blocs: [
        ['ou', '**Mes fiches → Importer un cours**.'],
        ['p', 'CampusDroit lit ton cours et en tire une fiche de révision : **son plan, ses définitions, ses règles, ses articles et ses décisions**, mis en forme comme les fiches du site. **Rien n’est ajouté au cours** : tout le contenu de la fiche vient de ton document.'],
        ['img', 'importer', 'La page d’import : choisis un document ou colle ton texte, puis vérifie les titres.'],
        ['h', 'Étapes'],
        ['etapes', [
          'Touche **Choisir un document** : Word (.docx), PDF, .txt ou .md, ou l’enregistrement audio d’un cours. Tu peux aussi coller directement ton texte dans **Texte du cours**.',
          'Un message indique combien de mots et de titres ont été lus, et signale un éventuel problème de lecture.',
          'Donne un **titre** à la fiche et choisis sa **matière**.',
          'Vérifie le texte, surtout les **titres** : ils forment le plan de la fiche. Mets **#** devant un titre de partie, **##** devant un sous-titre, **-** devant une puce.',
          'Touche **Créer la fiche**.',
        ]],
        ['p', 'Tes cours déjà importés sont listés à droite, sous **Mes cours importés**. Le bouton **Modifier** rouvre le texte pour le corriger.'],
        ['h', 'Ce que contient la fiche générée'],
        ['liste', [
          'Le plan de ton cours (parties, sections, paragraphes), dans le même ordre.',
          'Les définitions et les principes mis en évidence dans des encadrés ; les articles, les décisions, les conditions et les exceptions en gras.',
          'Les explications allégées : la fiche vise environ 50 à 70 % du cours, en phrases courtes et en listes (un cours très court ou déjà rédigé en plan reste un peu plus long). Sous chaque partie, **Voir ce passage dans le cours** affiche le texte complet.',
          'Les rubriques **Articles à connaître**, **Jurisprudence**, **À retenir** et des **cartes mémo**.',
          '**Points à vérifier**, seulement en cas de doute : date impossible, numéro de décision contradictoire, ancienne numérotation du Code civil, arrêt cité sans date…',
          'Un QCM, des questions de cours et un oral créés à partir de ton texte.',
        ]],
        ['img', 'fiche-importee', 'Une fiche tirée d’un cours importé (exemple tiré d’une fiche du site).'],
        ['p', 'Sur une fiche importée, deux boutons s’ajoutent : **Voir le cours importé** (le texte d’origine) et **Explique-moi ce cours**, qui reprend tout le texte partie par partie, avec des compléments tirés du lexique, des articles et des fiches du site, toujours signalés comme tels.'],
        ['h', 'Limites et précautions'],
        ['attention', 'La fiche ne reformule pas ton cours : elle le trie, le structure et le met en forme. Relis toujours la fiche, et vérifie les **Points à vérifier** dans une source officielle. Un doute signalé ne veut pas dire que le cours se trompe.'],
        ['liste', [
          'Un fichier ne doit pas dépasser **25 Mo**. Pour un très gros cours, découpe-le par chapitre.',
          'Un **document scanné** (une photo de page) ne contient pas de texte lisible : copie son texte à la main.',
          'Si la lecture semble mauvaise (caractères brouillés, texte trop court), un avertissement s’affiche. Corrige le texte si possible ; tu peux créer la fiche quand même en touchant le bouton une seconde fois.',
          'L’enregistrement audio est transcrit sur ton appareil. La première fois, le site télécharge environ 80 Mo. Le texte obtenu doit être relu : les mots techniques peuvent être mal reconnus.',
        ]],
        ['conseil', 'Ton document reste sur ton appareil : il n’est envoyé nulle part. Pour corriger le texte plus tard, ouvre **Mes fiches** et touche **Modifier le cours** sous la fiche : elle est recalculée automatiquement.'],
      ],
    },
    {
      id: 'rediger', cat: 'creer', titre: 'Rédiger une fiche',
      resume: 'Écrire et mettre en forme tes propres fiches, puis les exporter en PDF.',
      blocs: [
        ['ou', '**Mes fiches → Nouvelle fiche**.'],
        ['p', 'L’éditeur est un petit traitement de texte. Ta fiche est **enregistrée automatiquement** pendant que tu écris : l’heure du dernier enregistrement s’affiche en haut.'],
        ['img', 'rediger', 'L’éditeur de fiches et sa barre de mise en forme.'],
        ['h', 'Créer ta fiche'],
        ['etapes', [
          'Touche **Nouvelle fiche**.',
          'Écris le **titre** en haut, puis choisis la **matière**.',
          'Rédige dans la page. Utilise la barre d’outils pour la mise en forme.',
          'Reviens à la liste avec **← Mes fiches** : rien n’est perdu.',
        ]],
        ['h', 'La barre de mise en forme'],
        ['liste', [
          '**Annuler / Rétablir**.',
          '**Style du paragraphe** (titres, texte), **police** et **taille**.',
          '**Gras, italique, souligné, barré**, **couleur du texte** et **surlignage**.',
          '**Alignement**, **listes** à puces ou numérotées, **retrait**.',
          '**Citation**, **encadré**, **tableau** (ajout et suppression de lignes et de colonnes), **lien**, **image** (petite, moyenne ou pleine largeur), **ligne de séparation**.',
          '**Effacer la mise en forme**.',
        ]],
        ['p', 'Sur téléphone, la barre défile horizontalement : fais-la glisser pour voir tous les outils.'],
        ['h', 'Exporter en PDF'],
        ['etapes', [
          'Touche **Télécharger en PDF**, puis **Continuer** : la fenêtre d’impression s’ouvre.',
          '**Ordinateur** : choisis « Enregistrer au format PDF » comme imprimante.',
          '**iPhone et iPad** : touche le bouton Partager de l’aperçu, puis « Enregistrer dans Fichiers ».',
          '**Android** : choisis « Enregistrer au format PDF ».',
        ]],
        ['h', 'Autres actions'],
        ['liste', [
          '**Dupliquer** : crée une copie de la fiche.',
          '**Supprimer** : efface la fiche. Une confirmation est demandée.',
        ]],
        ['attention', 'Les images sont enregistrées dans la mémoire du navigateur, qui est limitée (quelques mégaoctets en tout). Préfère des images légères, et pense à [[sauvegarde|sauvegarder]] régulièrement.'],
      ],
    },

    /* ---------------- Espace de travail ---------------- */
    {
      id: 'espace', cat: 'espace', titre: 'L’espace de travail',
      resume: 'Ouvrir plusieurs documents côte à côte et rédiger en même temps.',
      blocs: [
        ['ou', 'Menu **Espace de travail**, ou le bouton **Ouvrir dans l’espace de travail** en haut de la plupart des pages.'],
        ['p', 'L’espace de travail affiche plusieurs contenus de CampusDroit en même temps : une fiche, ton cours importé, une décision, une méthode, un exercice… et ta propre fiche en cours de rédaction. Chaque fenêtre est une vraie page du site, avec toutes ses fonctions.'],
        ['img', 'espace', 'Deux documents côte à côte : une fiche du site et une fiche en cours de rédaction.'],
        ['h', 'Ouvrir des documents'],
        ['etapes', [
          'Ouvre l’**Espace de travail**.',
          'Touche **+ Ouvrir** (ou **Ouvrir un document**) : choisis parmi tes documents récents, tes fiches, tes cours, ou cherche un contenu.',
          'Touche **Nouvelle fiche** pour rédiger à côté de tes documents.',
          'Chaque document ouvert apparaît comme un **onglet** en haut. Touche un onglet pour l’afficher.',
        ]],
        ['h', 'Organiser les fenêtres'],
        ['liste', [
          '**1, 2 ou 3 panneaux** : choisis combien de documents s’affichent côte à côte.',
          '**Redimensionner** : fais glisser la séparation entre deux panneaux.',
          '**Réduire** une fenêtre : elle reste dans les onglets, prête à revenir.',
          '**Agrandir** une fenêtre : elle occupe tout l’espace ; touche à nouveau pour revenir.',
          '**Fermer** une fenêtre : son onglet disparaît.',
        ]],
        ['h', 'Copier un passage dans ta fiche'],
        ['etapes', [
          'Ouvre ta fiche (Nouvelle fiche ou une de Mes fiches) et un autre document.',
          'Sélectionne un passage dans le document.',
          'Une bulle propose **Insérer dans « ta fiche »**, ou **Créer une fiche avec ce passage**.',
        ]],
        ['conseil', 'L’espace se souvient des documents ouverts et de leur disposition, pour ton compte et sur cet appareil. Quand tu reviens, tout est à sa place.'],
        ['h', 'Sur tablette et téléphone'],
        ['p', 'Sur un écran étroit, un seul document s’affiche à la fois ; les onglets défilent en haut pour passer de l’un à l’autre. Sur iPad en mode paysage, deux panneaux tiennent confortablement.'],
        ['img', 'mobile-espace', 'Sur téléphone : un document à la fois et des onglets qui défilent.', 'mobile'],
        ['attention', 'Pour rester fluide, l’espace garde au plus six fenêtres actives. Au-delà, les fenêtres cachées les plus anciennes se rechargent quand tu y reviens.'],
      ],
    },

    /* ---------------- S’entraîner ---------------- */
    {
      id: 'exercices', cat: 'progresser', titre: 'Faire un exercice',
      resume: 'Les six types d’exercices, le chronomètre, le corrigé et l’auto-évaluation.',
      blocs: [
        ['ou', 'Menu **Exercices**, la page d’une matière, ou le bloc **S’entraîner** d’une fiche.'],
        ['p', 'Choisis un format, puis une matière avec le menu de filtre.'],
        ['img', 'exercices', 'Les six formats d’exercices.'],
        ['liste', [
          '**QCM** : réponses corrigées immédiatement, avec explication.',
          '**Cas pratiques** : résoudre un litige avec le syllogisme juridique.',
          '**Commentaires d’arrêt** : fiche d’arrêt puis commentaire.',
          '**Questions de cours** : plan et développement.',
          '**Oraux** : tirer un sujet, préparer, puis exposer à voix haute.',
          '**Notules d’arrêt** : analyse courte d’une décision.',
        ]],
        ['h', 'Faire un exercice écrit'],
        ['etapes', [
          'Ouvre l’exercice et lis l’énoncé. **Revoir la fiche** et **Méthode** restent accessibles.',
          'Touche **Lancer** pour démarrer le chronomètre à la durée de l’épreuve.',
          'Rédige dans **Ma copie**, rubrique par rubrique. Ta copie s’enregistre automatiquement sur cet appareil.',
          'Touche **Voir le corrigé** et compare avec ta copie.',
          'Dans **Évalue ton travail**, réponds **Non, En partie ou Oui** pour chaque critère : la note sur 20 se calcule. Touche **Enregistrer ma note**.',
        ]],
        ['img', 'exercice', 'Un cas pratique : l’énoncé, le chronomètre et ta copie.'],
        ['img', 'correction', 'Après le corrigé, la grille d’auto-évaluation calcule ta note.'],
        ['h', 'Les oraux'],
        ['etapes', [
          'Touche **Tirer un sujet**.',
          'Tu as **15 minutes** pour préparer ton plan, puis **10 minutes** pour l’exposer à voix haute.',
          'Tu peux t’enregistrer : la transcription se fait sur ton appareil, et la correction détaillée reprend les points attendus.',
        ]],
        ['p', 'La carte **Un sujet. Un jury.**, en bas du menu sur ordinateur, ouvre directement la liste des oraux.'],
        ['h', 'Question au hasard'],
        ['p', 'Pour les matières passées à l’oral, la page de la matière propose **Question au hasard** : une notion tirée des fiches, à expliquer à voix haute.'],
        ['etapes', [
          'Ouvre la page de la matière, puis touche **Question au hasard**.',
          'Explique la notion à voix haute : une phrase de définition, son article ou son arrêt, une limite ou une exception, puis un exemple.',
          'Touche **Voir la réponse**, puis indique **J’ai su l’expliquer** ou **À revoir**. **Autre question** en tire une nouvelle.',
        ]],
        ['p', 'Les notions marquées **À revoir** te sont rappelées dans les notifications.'],
        ['conseil', 'Note-toi honnêtement : la note sert à repérer ce qu’il faut retravailler en priorité dans **Performances**.'],
      ],
    },
    {
      id: 'progression', cat: 'progresser', titre: 'Suivre ta progression',
      resume: 'Temps de révision, notes et matières à retravailler.',
      blocs: [
        ['ou', 'Menu **Performances**, ou **Mon compte → Mes performances**.'],
        ['p', 'La page Performances rassemble ton **temps total** de révision, ta **moyenne générale**, le nombre d’**exercices notés** et de **fiches acquises**.'],
        ['img', 'performances', 'La page Performances.'],
        ['liste', [
          '**Moyenne par exercice** : tes résultats par format (QCM, cas pratiques…).',
          '**À retravailler en premier** : les points faibles repérés d’après tes notes.',
          '**Où tu en es par matière** : fiches acquises, moyenne et temps passé.',
          '**Rythme d’étude** : ton temps de révision jour après jour, comparé à ton objectif.',
        ]],
        ['p', 'Le temps est compté automatiquement quand tu consultes des fiches ou fais des exercices, et quand tu utilises le [[minuteur|minuteur]]. Ton **objectif de révision par semaine** se règle dans Paramètres.'],
      ],
    },

    /* ---------------- Ressources ---------------- */
    {
      id: 'jurisprudence', cat: 'ressources', titre: 'Jurisprudence et articles',
      resume: 'Retrouver une décision ou un article cité dans les cours.',
      blocs: [
        ['ou', 'Menu **Jurisprudence**.'],
        ['p', 'La page réunit les décisions citées dans les cours, classées par matière. L’onglet **Articles** présente les articles de loi. Le menu de filtre limite la liste à une matière.'],
        ['img', 'jurisprudence', 'La page Jurisprudence, avec les onglets Décisions et Articles.'],
        ['liste', [
          'Chaque décision indique sa référence, son thème et sa solution, avec un lien vers la fiche qui la cite.',
          'Quand c’est possible, un lien ouvre le texte officiel (Légifrance, Judilibre, Curia…). Certaines décisions européennes sont lisibles directement sur le site.',
          'Les boutons PDF permettent de télécharger une fiche d’arrêt ou une décision.',
        ]],
        ['h', 'Les sources officielles'],
        ['p', '**Mon compte → Sources officielles** rassemble les liens vers les codes sur Légifrance, les règlements européens, Judilibre, Curia, HUDOC et le Conseil constitutionnel.'],
        ['attention', 'Vérifie toujours un article ou un arrêt sur le site officiel avant de le citer. Dans une copie, cite l’article ou l’arrêt, jamais la fiche.'],
      ],
    },
    {
      id: 'lexique', cat: 'ressources', titre: 'Le lexique',
      resume: 'Les mots à connaître, expliqués en langage simple.',
      blocs: [
        ['ou', 'Menu **Lexique**.'],
        ['p', 'Le lexique explique les termes juridiques des cours en langage simple. Les mots sont classés par ordre alphabétique ; le menu de filtre affiche ceux d’une matière.'],
        ['img', 'lexique', 'Le lexique, classé par ordre alphabétique.'],
        ['astuce', 'Pour trouver un mot rapidement, tape-le dans la recherche en haut de l’écran.'],
      ],
    },
    {
      id: 'methodologie', cat: 'ressources', titre: 'La méthodologie',
      resume: 'Les méthodes de chaque exercice juridique.',
      blocs: [
        ['ou', 'Menu **Méthodologie**, le bouton **Méthode** d’un exercice, ou la page d’une matière.'],
        ['p', 'La méthodologie présente les méthodes communes à tous les parcours : cas pratique, consultation, fiche d’arrêt, commentaire d’arrêt, notule, dissertation, note de synthèse, et les autres épreuves. Commence par la méthode générale, puis lis celle de ta matière quand elle existe.'],
        ['img', 'methodes', 'La page Méthodologie.'],
        ['conseil', 'Relis la méthode juste avant un exercice : le bouton **Méthode** l’ouvre depuis l’exercice lui-même.'],
      ],
    },

    /* ---------------- S’organiser ---------------- */
    {
      id: 'planning', cat: 'organiser', titre: 'Le planning',
      resume: 'Noter tes cours, TD, révisions et examens.',
      blocs: [
        ['ou', 'Menu **Planning**.'],
        ['p', 'Le planning affiche ta semaine. Les flèches passent à la semaine précédente ou suivante, et **Cette semaine** te ramène à aujourd’hui.'],
        ['img', 'planning', 'Le planning de la semaine.'],
        ['etapes', [
          'Touche **Ajouter**.',
          'Indique le **titre**, le **type** (Cours, TD ou autre, Révision, Examen), la **date** et les heures de **début** et de **fin**.',
          'Touche **Enregistrer**. Touche un événement pour le modifier ou le supprimer.',
        ]],
        ['p', 'Les événements du jour apparaissent sur le tableau de bord et dans les **notifications**.'],
        ['attention', 'Le planning est enregistré sur cet appareil, comme le reste de tes données. Il n’est pas relié à l’agenda de ton téléphone.'],
      ],
    },
    {
      id: 'minuteur', cat: 'organiser', titre: 'Le minuteur',
      resume: 'Travailler par sessions et compter ton temps, même sur papier.',
      blocs: [
        ['ou', 'Menu **Minuteur**, ou le temps affiché en haut de l’écran.'],
        ['img', 'minuteur', 'Le minuteur et ses modes.'],
        ['etapes', [
          'Choisis un mode : **25 / 5 min**, **50 / 10 min** (travail puis pause), **Durée libre** ou **Examen 3 h**.',
          'Choisis la **matière révisée**.',
          'Touche **Démarrer**. Tu peux continuer à naviguer sur le site : le temps reste affiché en haut.',
          '**Réinitialiser** remet le minuteur à zéro.',
        ]],
        ['p', 'Ce temps s’ajoute à tes statistiques, même si tu révises sur papier.'],
      ],
    },
    {
      id: 'outils-perso', cat: 'organiser', titre: 'Tes outils personnels',
      resume: 'Notes, statuts, fiches à revoir : garder la trace de ce qui compte.',
      blocs: [
        ['p', 'CampusDroit n’a **pas de système de favoris**. Pour garder sous la main ce qui compte, utilise ces outils :'],
        ['liste', [
          '**Le statut des fiches** (À revoir, En cours, Acquise) : la page Fiches filtre par avancement, et le tableau de bord rappelle les fiches à continuer.',
          '**Mes notes**, sur chaque fiche : tes remarques personnelles, enregistrées automatiquement.',
          '**Mes fiches** : tes propres fiches et tes cours importés.',
          '**L’espace de travail**, qui se souvient des documents ouverts.',
        ]],
        ['astuce', 'Marque « À revoir » les fiches que tu veux retravailler : une notification te les rappelle et le filtre **À revoir** les regroupe.'],
      ],
    },

    /* ---------------- Compte et données ---------------- */
    {
      id: 'parametres', cat: 'donnees', titre: 'Les paramètres',
      resume: 'Profil, couleur du site, objectif, parcours et session.',
      blocs: [
        ['ou', 'Menu **Paramètres**, ou **Mon compte → Paramètres**.'],
        ['img', 'parametres', 'La page Paramètres.'],
        ['liste', [
          '**Mon profil** : prénom, nom et **objectif de révision par semaine**, en heures.',
          '**Couleur du site** : bleu, rose, vert, orange, jaune, violet ou beige.',
          '**Mon parcours** : voir ou modifier ton parcours.',
          '**Installer l’application** : voir [[application|Installer l’application]].',
          '**Guide d’utilisation** : ce guide, et son PDF.',
          '**Mes données** : télécharger ou importer une sauvegarde.',
          '**Mot de passe** : le changer (tu dois connaître l’actuel).',
          '**Aide et avis** et **Sources officielles**.',
          '**Soutenir CampusDroit** : une contribution libre et facultative, par Wero. Voir [[soutenir|Soutenir CampusDroit avec Wero]].',
          '**Session** : se déconnecter, ou **supprimer ton compte**.',
        ]],
        ['p', 'En bas de chaque page : **Confidentialité**, **Mentions légales**, **Conditions d’utilisation**, **Contact** et **Soutenir le projet**. Voir [[confidentialite|Confidentialité et données personnelles]].'],
        ['img', 'guide', 'Le guide d’utilisation, ouvert depuis Paramètres : recherche, rubriques et PDF.'],
        ['attention', 'Supprimer ton compte efface toutes ses données de cet appareil. Fais d’abord une sauvegarde si tu veux pouvoir les retrouver.'],
      ],
    },
    {
      id: 'sauvegarde', cat: 'donnees', titre: 'Sauvegarder et restaurer tes données',
      resume: 'Ce qui est enregistré, où, et comment ne rien perdre.',
      blocs: [
        ['ou', '**Paramètres → Mes données**.'],
        ['h', 'Où sont tes données ?'],
        ['p', 'Ton compte, tes statistiques, tes fiches, tes cours importés, tes notes, tes copies et ton planning sont enregistrés **dans le navigateur de cet appareil**. Rien n’est envoyé sur un serveur. Conséquences :'],
        ['liste', [
          'Il n’y a **pas de synchronisation automatique** entre tes appareils.',
          'Chaque navigateur a sa propre mémoire : un compte créé dans Safari n’existe pas dans Chrome.',
          'Sur iPhone et iPad, l’application installée a sa propre mémoire, séparée de Safari.',
          'Les mises à jour du site ne touchent pas à tes données.',
        ]],
        ['attention', 'Tes données disparaissent si tu vides les données du navigateur, si tu utilises la **navigation privée**, ou si tu supprimes ton compte. **Safari peut aussi les effacer après 7 jours sans visite.** Fais une sauvegarde chaque semaine.'],
        ['img', 'donnees', 'Paramètres, rubrique Mes données : la date de ta dernière sauvegarde s’affiche.'],
        ['h', 'Télécharger une sauvegarde'],
        ['etapes', [
          'Ouvre **Paramètres**, rubrique **Mes données**.',
          'Touche **Télécharger une sauvegarde** : un fichier .json est enregistré sur ton appareil.',
          'Range ce fichier en lieu sûr (dossier de cours, clé USB, stockage en ligne personnel).',
        ]],
        ['h', 'Restaurer ou passer sur un autre appareil'],
        ['etapes', [
          'Sur le nouvel appareil (ou le nouveau navigateur), ouvre CampusDroit et **crée un compte**.',
          'Ouvre **Paramètres → Mes données**, touche **Importer une sauvegarde** et choisis ton fichier .json.',
          'Tu retrouves tes fiches, tes notes, tes résultats et ton planning.',
        ]],
        ['conseil', 'Le fichier de sauvegarde contient tes données personnelles : ne le partage pas.'],
      ],
    },

    /* ---------------- Appareils ---------------- */
    {
      id: 'appareils', cat: 'appareils', titre: 'Ordinateur, tablette et téléphone',
      resume: 'Ce qui change selon l’écran.',
      blocs: [
        ['p', 'CampusDroit fonctionne dans les navigateurs récents : Safari, Chrome, Edge et Firefox, sur Mac, Windows, iPad, Android et iPhone. Le site s’adapte à la taille de l’écran.'],
        ['h', 'Sur ordinateur'],
        ['liste', [
          'Le menu complet est à gauche ; les outils de la fiche sont dans une colonne à droite.',
          'L’espace de travail peut afficher trois documents côte à côte.',
          'Le raccourci **⌘ K** ou **Ctrl K** ouvre la recherche.',
        ]],
        ['h', 'Sur tablette'],
        ['liste', [
          'Selon la largeur de l’écran et l’orientation (portrait ou paysage), l’affichage est celui de l’ordinateur ou celui du téléphone.',
          'Tous les boutons sont prévus pour le doigt.',
        ]],
        ['h', 'Sur téléphone'],
        ['liste', [
          'La navigation se fait avec la barre du bas ; **Plus** ouvre le reste du menu.',
          'Les outils de la fiche (avancement, sommaire, notes) sont sous la fiche.',
          'L’espace de travail affiche un document à la fois.',
        ]],
        ['img', 'mobile-fiche', 'Une fiche sur téléphone.', 'mobile'],
        ['attention', 'Rappelle-toi que chaque appareil garde ses propres données : utilise une [[sauvegarde|sauvegarde]] pour passer de l’un à l’autre.'],
      ],
    },
    {
      id: 'confidentialite', cat: 'donnees', titre: 'Confidentialité et données personnelles',
      resume: 'Qui a accès à tes données, ce qui quitte ton appareil, et comment exercer tes droits.',
      blocs: [
        ['ou', 'Lien **Confidentialité**, en bas de chaque page (y compris la page de connexion).'],
        ['h', 'Ce qui reste sur ton appareil'],
        ['p', 'Ton compte, tes fiches, tes cours importés, tes résultats et ton espace de travail sont enregistrés **dans ton navigateur**. Il n’y a pas de base de données centrale : **l’administratrice n’a pas accès** à ces contenus. Les PDF importés et la transcription de l’oral sont traités sur ton appareil ; l’audio n’est pas conservé.'],
        ['h', 'Ce qui quitte ton appareil'],
        ['liste', [
          '**Les messages** que tu envoies depuis **Aide et avis** (service FormSubmit), seulement quand tu les envoies.',
          '**Les données techniques de connexion** (adresse IP, navigateur) reçues par l’hébergeur du site, GitHub Pages, comme pour tout site.',
          'Si tu utilises la transcription de l’oral : le téléchargement du modèle de reconnaissance vocale, sans ta voix ni tes contenus.',
        ]],
        ['p', 'CampusDroit ne dépose **aucun cookie**, n’utilise **aucun outil de statistiques ou de suivi** et n’affiche **aucune publicité**. C’est pourquoi aucun bandeau « cookies » ne s’affiche.'],
        ['h', 'Tes droits'],
        ['p', 'Tu gardes le contrôle : tout est visible et modifiable dans le site, la sauvegarde te donne une copie complète, et **Supprimer mon compte** (Paramètres) efface tout de l’appareil. Pour une question ou une demande sur tes données, écris depuis [[contact|Aide et avis]] avec le sujet **Mes données personnelles**.'],
        ['conseil', 'Le détail complet figure sur la page **Confidentialité et protection des données** du site, avec les **Mentions légales** et les **Conditions d’utilisation**.'],
      ],
    },
    {
      id: 'application', cat: 'appareils', titre: 'Installer l’application',
      resume: 'Ajouter CampusDroit à ton écran d’accueil ou à ton Dock.',
      blocs: [
        ['p', 'CampusDroit peut s’installer comme une application : une icône, une fenêtre à part, sans barre d’adresse. C’est le même site et les mises à jour arrivent toutes seules. Une fois installée, elle peut s’ouvrir sans connexion pour les pages déjà chargées.'],
        ['ou', '**Paramètres → Installer l’application** : les instructions s’adaptent à ton appareil.'],
        ['h', 'iPhone et iPad'],
        ['etapes', [
          '**Avant d’installer**, télécharge une sauvegarde dans Paramètres (voir pourquoi ci-dessous).',
          'Dans **Safari**, touche **Partager** (le carré avec une flèche), puis **Sur l’écran d’accueil**, puis **Ajouter**.',
          'Ouvre l’application, **crée ton compte**, puis **importe ta sauvegarde** dans Paramètres.',
        ]],
        ['attention', 'Sur iPhone et iPad, l’application installée a **sa propre mémoire, séparée de Safari**. Sans sauvegarde importée, tu y retrouves un site vide.'],
        ['h', 'Android'],
        ['p', 'Ouvre le menu du navigateur (⋮), puis **Installer l’application** ou **Ajouter à l’écran d’accueil**.'],
        ['h', 'Ordinateur'],
        ['liste', [
          '**Chrome ou Edge** : l’icône d’installation apparaît à droite de la barre d’adresse. Le bouton **Installer l’application** des Paramètres peut aussi s’afficher.',
          '**Safari sur Mac** : menu **Fichier**, puis **Ajouter au Dock**.',
          '**Firefox** ne permet pas toujours l’installation.',
        ]],
        ['img', 'installer', 'Paramètres : la carte Installer l’application.'],
      ],
    },

    /* ---------------- Aide ---------------- */
    {
      id: 'notifications', cat: 'aide', si: 'notifications', titre: 'Recevoir des notifications',
      resume: 'Rappels de ton planning, encouragements et objectif de la semaine, même site fermé.',
      blocs: [
        ['ou', '**Paramètres**, carte **Mes notifications**.'],
        ['p', 'Les notifications sont **facultatives**. Tu peux recevoir trois sortes de messages : les **rappels de ton planning** (un cours, une séance de révision, la veille et le jour d’un examen), des **encouragements** bienveillants, et un **point sur ton objectif de la semaine**. Tu choisis les jours, les heures, la fréquence des encouragements et le délai des rappels.'],
        ['h', 'Les activer'],
        ['etapes', [
          'Touche **Activer les notifications**. Ton navigateur te demande l’autorisation : choisis **Autoriser**.',
          'Touche **Régler** pour choisir ce que tu veux recevoir, les jours et les heures.',
          'Touche **Tester**, puis **Tester application fermée** : ferme CampusDroit et attends 2 à 7 minutes. Une notification « Test réussi » doit apparaître.',
        ]],
        ['h', 'Sur quels appareils ?'],
        ['liste', [
          '**iPhone et iPad** : seulement avec l’application installée sur l’écran d’accueil, avec iOS ou iPadOS 16.4 ou plus récent. Installe d’abord CampusDroit (voir [[application|Installer l’application]]), ouvre-le depuis son icône, puis active les notifications.',
          '**Android** : avec Chrome, Edge, Firefox ou Samsung Internet, sur le site ou dans l’application installée.',
          '**Ordinateur** : avec Chrome, Edge, Firefox ou Safari. Le navigateur doit être ouvert (sa fenêtre peut être fermée sur Mac) pour que les notifications arrivent.',
        ]],
        ['p', 'Les notifications sont liées à **cet appareil et ce navigateur**. Active-les sur chaque appareil où tu veux les recevoir.'],
        ['h', 'Mettre en pause ou arrêter'],
        ['p', 'Dans **Régler**, le choix **Pause** suspend tout pendant 1 jour, 3 jours ou une semaine. **Désactiver** arrête les notifications sur cet appareil et supprime ton abonnement du service d’envoi. Tu peux aussi les couper à tout moment dans les réglages de ton appareil.'],
        ['h', 'Tes données'],
        ['p', 'Le texte des notifications est préparé **sur ton appareil**. Le service d’envoi reçoit seulement un identifiant tiré au hasard, l’adresse d’abonnement de ton navigateur et les heures auxquelles te prévenir : **ni ton nom, ni ton adresse e-mail, ni tes fiches, tes cours ou ton planning**. Voir [[confidentialite|Confidentialité et données personnelles]].'],
        ['attention', 'Rien ne s’affiche ? Vérifie que les notifications de CampusDroit sont autorisées dans les réglages de ton appareil, et que le mode **Concentration** ou **Ne pas déranger** est coupé. Une notification peut arriver avec quelques minutes de retard.'],
      ],
    },
    {
      id: 'soutenir', cat: 'aide', titre: 'Soutenir CampusDroit avec Wero',
      resume: 'Faire une contribution libre et facultative, si tu le souhaites.',
      blocs: [
        ['ou', '**Paramètres**, carte **Soutenir CampusDroit**, ou le lien **Soutenir le projet** en bas de chaque page.'],
        ['p', 'CampusDroit est **entièrement gratuit et le restera**. La contribution est **facultative**, son **montant est libre**, et elle **ne donne aucun avantage** : tout le monde a exactement les mêmes fonctionnalités. Le paiement se fait avec **Wero**, dans ton application bancaire : CampusDroit ne te demande aucune donnée bancaire ou personnelle.'],
        ['h', 'Depuis ton téléphone'],
        ['etapes', [
          'Ouvre la page **Soutenir CampusDroit**, puis touche **Faire une contribution**.',
          'Une page Wero s’ouvre : **choisis ta banque**. L’application de ta banque (ou l’application Wero) s’ouvre.',
          'Si l’écran de paiement s’affiche directement, passe à l’étape suivante. **Si rien ne s’affiche**, touche le bouton **QR code** de Wero : l’application indique alors que **Eve Valy** a été trouvée.',
          'Wero te propose de **demander** ou d’**envoyer** de l’argent : choisis **Envoyer**.',
          'Saisis le **montant de ton choix**, puis confirme le paiement.',
        ]],
        ['h', 'Depuis un ordinateur ou une tablette'],
        ['p', 'Ouvre l’application de ta banque ou l’application Wero sur ton téléphone, touche le bouton **QR code**, puis **scanne le QR code** affiché sur la page Soutenir CampusDroit. Choisis ensuite **Envoyer**, saisis le montant et confirme.'],
        ['attention', 'Vérifie toujours que le destinataire affiché est bien **Eve Valy** avant de confirmer. Cette contribution n’est pas un don ouvrant droit à une réduction d’impôt.'],
      ],
    },
    {
      id: 'conseils', cat: 'aide', titre: 'Conseils et bonnes habitudes',
      resume: 'Pour tirer le meilleur de CampusDroit.',
      blocs: [
        ['liste', [
          '**Sauvegarde chaque semaine**, et toujours avant de changer d’appareil, d’installer l’application ou de vider ton navigateur.',
          '**Utilise toujours le même navigateur** sur un appareil donné, et évite la navigation privée.',
          '**Mets à jour le statut** de tes fiches : les filtres, les rappels et tes statistiques en dépendent.',
          '**Commence par la méthode**, puis fais l’exercice dans le temps de l’épreuve avec **Lancer**.',
          '**Relis les fiches importées** et vérifie les points signalés avant de t’en servir pour réviser.',
          '**Vérifie les références** dans les sources officielles avant de les citer.',
          '**Utilise l’espace de travail** pour rédiger ta fiche en lisant ton cours et la fiche du site.',
          '**Fixe un objectif hebdomadaire réaliste** dans Paramètres et suis ton rythme dans Performances.',
        ]],
      ],
    },
    {
      id: 'contact', cat: 'aide', titre: 'Poser une question ou signaler une erreur',
      resume: 'Écrire à la personne qui gère le site.',
      blocs: [
        ['ou', '**Mon compte → Aide et avis**, Paramètres, carte **Aide et avis**, ou le lien **Contact** en bas de chaque page. La page s’ouvre aussi sans compte.'],
        ['etapes', [
          'Choisis le **sujet** : Question, Avis, Erreur dans une fiche, Problème technique, Idée ou Mes données personnelles.',
          'Donne une note au site si tu le souhaites, puis écris ton **message**.',
          'Ajoute ton adresse e-mail si tu veux une réponse (facultatif), puis touche **Envoyer**.',
        ]],
        ['img', 'aide', 'La page Aide et avis.'],
        ['p', 'Ton message est envoyé par e-mail à la personne qui gère le site, grâce au service FormSubmit. **Les autres étudiants ne le voient pas.**'],
      ],
    },
  ],
  faq: [
    ['Mes données sont-elles synchronisées entre mon ordinateur et mon téléphone ?', 'Non. Elles sont enregistrées dans le navigateur de chaque appareil. Pour passer de l’un à l’autre, télécharge une sauvegarde sur le premier, puis importe-la sur le second (Paramètres → Mes données).', 'sauvegarde'],
    ['Où sont enregistrées mes données ?', 'Dans ce navigateur, sur cet appareil. Rien n’est envoyé sur un serveur, sauf les messages que tu écris dans Aide et avis.', 'sauvegarde'],
    ['Vais-je perdre mes données quand le site est mis à jour ?', 'Non. Les mises à jour changent les contenus, pas ton compte. Tes données disparaissent seulement si tu vides les données du navigateur, si tu utilises la navigation privée ou si tu supprimes ton compte. Garde une sauvegarde récente.', 'sauvegarde'],
    ['J’ai oublié mon mot de passe. Que faire ?', 'Il ne peut pas être envoyé par e-mail, car il n’existe que sur ton appareil. Crée un compte avec une autre adresse, puis importe ta dernière sauvegarde dans Paramètres.', 'compte'],
    ['J’ai installé l’application sur mon iPhone et tout a disparu.', 'L’application a sa propre mémoire, séparée de Safari. Dans Safari, télécharge une sauvegarde ; dans l’application, crée ton compte puis importe cette sauvegarde.', 'application'],
    ['Mon compte n’existe plus dans Safari après quelques semaines.', 'Safari peut effacer les données d’un site après 7 jours sans visite. Crée un nouveau compte et importe ta dernière sauvegarde. Pour limiter ce risque : ouvre le site régulièrement et sauvegarde chaque semaine.', 'sauvegarde'],
    ['L’import de mon cours affiche des caractères bizarres ou peu de texte.', 'Le document est peut-être un scan (une image) ou un PDF mal encodé. Essaie la version Word du cours, ou copie-colle le texte. Un document scanné doit être recopié à la main.', 'importer'],
    ['La fiche tirée de mon cours a un plan bizarre.', 'Le plan vient des titres de ton document. Avant de créer la fiche, vérifie le texte : # devant un titre de partie, ## devant un sous-titre. Pour corriger, ouvre Mes fiches et touche « Modifier le cours » sous la fiche : la fiche est recalculée.', 'importer'],
    ['Comment créer une fiche avec mon cours ?', 'Ouvre Mes fiches → Importer un cours, choisis ton document ou colle ton texte, vérifie les titres, puis crée la fiche.', 'importer'],
    ['Comment obtenir ma fiche en PDF ?', 'Touche Télécharger en PDF, puis choisis « Enregistrer au format PDF » dans la fenêtre d’impression (sur iPhone et iPad : Partager → Enregistrer dans Fichiers).', 'rediger'],
    ['Y a-t-il des favoris ?', 'Non. Utilise le statut « À revoir », tes notes sur les fiches et Mes fiches pour garder ce qui compte à portée de main.', 'outils-perso'],
    ['Puis-je citer une fiche dans une copie ?', 'Cite l’article ou l’arrêt, jamais la fiche. Ouvre le texte officiel pour vérifier la référence.', 'jurisprudence'],
    ['Comment changer la couleur du site ?', 'Ouvre Paramètres, puis choisis une couleur dans Mon profil.', 'parametres'],
    ['Comment changer de parcours ?', 'Mon compte → Mon parcours, puis Confirmer mon parcours. Rien n’est effacé.', 'matieres'],
    ['L’espace de travail recharge une fenêtre.', 'C’est normal au-delà de six fenêtres ouvertes : les plus anciennes se rechargent quand tu y reviens. Ferme celles dont tu n’as plus besoin.', 'espace'],
    ['L’administratrice peut-elle voir mes fiches ou mes résultats ?', 'Non. Il n’y a pas de base de données centrale : tout reste dans ton navigateur. Seuls les messages que tu envoies depuis Aide et avis lui parviennent.', 'confidentialite'],
    ['Dois-je payer pour utiliser CampusDroit ?', 'Non. Tout le site est gratuit et le restera. La rubrique Soutenir CampusDroit permet seulement, si tu le souhaites, de faire une contribution libre par Wero ; elle ne donne aucun avantage.', 'soutenir'],
    ['Le site utilise-t-il des cookies ?', 'Non : aucun cookie, aucune statistique, aucune publicité. Le stockage du navigateur sert seulement à faire fonctionner ton compte.', 'confidentialite'],
    ['Qui voit mes messages envoyés depuis Aide et avis ?', 'Seulement la personne qui gère le site. Les autres étudiants ne les voient pas.', 'contact'],
  ],
};
