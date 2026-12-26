/* PAGES LÉGALES : confidentialité, mentions légales, conditions d’utilisation.
   Ce texte décrit le fonctionnement réel du site (audits du 5 et du 6 décembre 2026). Si une fonctionnalité change
   (envoi de données, statistiques, IA en ligne, synchronisation…), ce texte doit être mis à jour en même temps.
   Les champs vides de « editeur » s’affichent « À compléter » sur le site. Ce fichier est public. */
CD.legal = {
  maj: '6 décembre 2026',
  editeur: {
    nom: 'VALY Eve',          // Nom et prénom de l’éditrice du site (voir LISEZ-MOI : cas du site non professionnel)
    statut: 'Étudiante, particulier, site gratuit et non commercial',       // Par exemple : « Particulier, site gratuit et non commercial »
    adresse: 'Nancy, FRANCE',      // Adresse postale (facultative pour un site non professionnel, voir LISEZ-MOI)
    directeur: 'L’éditrice elle-même',    // Directrice de la publication (en général, l’éditrice elle-même)
    conservation: '3 mois', // Durée de conservation des messages reçus, par exemple « 12 mois »
  },
  pages: [
    {
      id: 'confidentialite', titre: 'Confidentialité et protection des données',
      resume: 'Ce que CampusDroit enregistre, où, et ce qui quitte ton appareil. Cette page décrit le fonctionnement réel du site.',
      blocs: [
        ['encart', 'L’essentiel', 'Tes fiches, tes cours importés, tes résultats et ton compte sont enregistrés **dans ton propre navigateur**, sur ton appareil. Il n’existe pas de base de données centrale : l’administratrice du site n’a **aucun accès** à ces contenus. Le site n’affiche pas de publicité, n’utilise pas d’outil de statistiques ou de suivi, et ne dépose pas de cookie.'],
        ['h', 'Qui est responsable ?'],
        ['p', 'Le responsable du traitement est l’éditrice du site : {{nom}}. Pour toute question ou demande sur tes données, écris-lui depuis la page [Aide et avis](#/aide), en choisissant le sujet « Mes données personnelles ». Cette page est accessible même sans compte.'],

        ['h', 'Les données enregistrées sur ton appareil'],
        ['p', 'Ces données sont enregistrées dans le stockage local du navigateur (« localStorage »). Elles ne sont **envoyées à aucun serveur** : ni à l’éditrice, ni à un prestataire.'],
        ['liste', [
          '**Ton compte** : prénom, nom, adresse e-mail et une empreinte de ton mot de passe (le mot de passe lui-même n’est pas conservé en clair). L’adresse e-mail sert seulement d’identifiant sur cet appareil : aucun e-mail ne t’est envoyé.',
          '**Ta progression** : temps de révision, résultats aux exercices, fiches lues ou maîtrisées, erreurs à revoir, réponses rédigées, objectif de la semaine, planning.',
          '**Tes contenus** : cours importés (le texte du cours, lu dans ton navigateur), fiches que tu as créées ou rédigées, y compris les images que tu y ajoutes, espace de travail.',
          '**Tes réglages** : parcours choisi, thème d’affichage, annonces déjà lues, avancement du tutoriel de bienvenue.',
        ]],
        ['p', 'Le site enregistre aussi des éléments purement techniques, sans donnée personnelle : une copie des fichiers publics du site pour fonctionner hors connexion, et, si tu utilises la transcription de l’oral, une copie du modèle de reconnaissance vocale. Une indication temporaire (« sessionStorage ») peut servir à ouvrir la bonne question du guide ; elle disparaît à la fermeture de l’onglet.'],
        ['p', 'Quand tu importes un PDF, il est lu **dans ton navigateur** : le fichier n’est envoyé nulle part.'],

        ['h', 'Les enregistrements audio (entraînement à l’oral)'],
        ['p', 'Si tu t’enregistres, le navigateur te demande l’accès au micro. L’enregistrement reste **dans la mémoire de l’onglet** et n’est pas conservé : il disparaît quand tu fermes ou recharges la page, ou quand tu te déconnectes. La transcription en texte est faite **sur ton appareil** ; l’audio n’est envoyé à personne.'],
        ['p', 'Pour cela, la première utilisation télécharge un programme et un modèle de reconnaissance vocale depuis deux services extérieurs (voir ci-dessous). Ce téléchargement ne contient ni ta voix ni tes contenus.'],

        ['h', 'Ce qui quitte ton appareil'],
        ['p', 'Aucun de tes contenus n’est transmis automatiquement. Seuls les cas suivants impliquent un échange avec un service extérieur. Comme pour tout site, ces services reçoivent alors des **données techniques de connexion** : adresse IP, type de navigateur, date et heure.'],
        ['liste', [
          '**Hébergement du site — GitHub Pages** (GitHub, Inc., États-Unis). À chaque visite, l’hébergeur reçoit les données techniques de connexion. Selon sa documentation, GitHub enregistre l’adresse IP des visiteurs pour des raisons de sécurité. L’éditrice n’a pas accès à ces journaux.',
          '**Formulaire « Aide et avis » — FormSubmit** (formsubmit.co). Uniquement si tu envoies un message : le sujet, la note éventuelle, ton message et, si tu la donnes, ton adresse e-mail sont transmis à FormSubmit, qui les fait suivre par e-mail à l’éditrice. Les autres étudiants ne voient jamais ces messages.',
          '**Transcription de l’oral — jsDelivr** (cdn.jsdelivr.net) **et Hugging Face** (huggingface.co). Uniquement si tu utilises la transcription : téléchargement du programme et du modèle. Aucun contenu personnel n’est envoyé.',
          '**Liens vers d’autres sites** (Légifrance, EUR-Lex, Cour de cassation, Dalloz…). Rien n’est envoyé tant que tu ne cliques pas. Une fois sur ces sites, leurs propres règles s’appliquent.',
        ]],
        ['si', 'soutien', [['liste', [
          '**Contribution volontaire — Wero** (service de paiement de la European Payments Initiative). Uniquement si tu choisis de contribuer : le bouton ou le QR code t’envoie vers Wero, et le paiement se fait dans ton application bancaire. **CampusDroit ne demande, ne reçoit et n’enregistre aucune donnée** pour cela. Comme pour tout virement, l’éditrice reçoit la somme sur son compte Revolut avec les informations transmises par Wero et ta banque (en général ton nom et ton éventuel message). Wero et ta banque appliquent leurs propres politiques de confidentialité.',
        ]]]],
        ['si', 'notifications', [['liste', [
          '**Notifications — Cloudflare** (Cloudflare, Inc., serveurs aux États-Unis et en Europe) **et le service de notification de ton appareil** (Apple, Google, Mozilla ou Microsoft). Uniquement si tu actives les notifications. Le service d’envoi de CampusDroit, hébergé chez Cloudflare, reçoit **seulement** : un identifiant tiré au hasard, l’adresse d’abonnement créée par ton navigateur et la liste des heures auxquelles te prévenir. Il ne reçoit **ni ton nom, ni ton adresse e-mail, ni le titre de tes événements, ni tes fiches, tes cours ou tes notes**. Il envoie un simple signal sans texte : le message est écrit par ton appareil lui-même. Comme pour toute connexion, ton adresse IP est vue au moment de l’envoi. Quand tu désactives les notifications, ces informations sont supprimées ; un abonnement qui n’est plus utilisé est effacé au bout de 45 jours.',
        ]]]],
        ['si', 'ia', [['liste', [
          '**Fonctions d’intelligence artificielle — Anthropic** (Anthropic, PBC, États-Unis), par l’intermédiaire du service de CampusDroit hébergé chez Vercel (Vercel Inc., États-Unis). Uniquement quand tu cliques toi-même sur un bouton d’IA (par exemple « Clarifier avec l’IA ») : le texte concerné (ton cours, ta question ou un extrait de fiche) est envoyé pour produire la réponse, sans ton nom ni ton adresse e-mail. N’y mets pas de données personnelles. Le texte n’est pas enregistré par CampusDroit ; Anthropic applique sa propre politique de conservation.',
        ]]]],
        ['p', 'Ces prestataires peuvent traiter des données hors de l’Union européenne, notamment aux États-Unis. Leurs propres politiques de confidentialité s’appliquent.'],
        ['p', 'Les messages reçus par e-mail sont conservés par l’éditrice pendant {{conservation}}, puis supprimés.'],

        ['h', 'Cookies et traceurs'],
        ['p', 'CampusDroit **ne dépose aucun cookie** et n’utilise **aucun traceur** : pas de mesure d’audience, pas de publicité, pas de bouton de réseau social, pas de pixel de suivi. La police d’écriture est hébergée sur le site lui-même.'],
        ['si', 'soutien', [['p', 'Si tu choisis de contribuer, les pages de Wero, hors de CampusDroit, appliquent leurs propres règles en matière de cookies.']]],
        ['p', 'Le stockage local décrit plus haut sert uniquement à faire fonctionner le service que tu utilises (ton compte et tes révisions). Il n’a pas besoin de ton consentement : c’est pourquoi le site n’affiche pas de bandeau « cookies ».'],

        ['h', 'Pourquoi ces données sont utilisées'],
        ['liste', [
          'Données sur ton appareil : faire fonctionner ton compte et tes révisions. Elles ne servent à rien d’autre.',
          'Message du formulaire : répondre à ta question et améliorer le site, parce que tu as choisi de l’envoyer.',
          'Données techniques chez l’hébergeur : afficher le site et assurer sa sécurité.',
        ]],
        ['si', 'notifications', [['p', 'Informations du service de notifications : t’envoyer les rappels que tu as demandés, aux heures que tu as choisies. Elles ne servent à rien d’autre.']]],
        ['si', 'soutien', [['p', 'Informations reçues avec une contribution (par Wero) : recevoir ta contribution volontaire, à ta demande. Elles ne servent à rien d’autre et ne sont pas réunies dans un fichier de contributeurs.']]],
        ['p', 'Tes données ne sont **ni vendues, ni louées, ni utilisées à des fins publicitaires ou de suivi marketing**.'],

        ['h', 'Combien de temps ?'],
        ['p', 'Les données de ton navigateur restent **tant que tu ne les effaces pas**. Tu peux tout supprimer dans Paramètres, avec « Supprimer mon compte ». Vider les données de navigation les efface aussi. Sur iPhone et iPad, Safari peut effacer les données d’un site non visité pendant plusieurs jours.'],

        ['h', 'Sauvegardes et appareils'],
        ['p', 'Il n’y a **pas de synchronisation automatique** entre tes appareils : un compte créé sur ton ordinateur n’apparaît pas sur ton téléphone. Pour retrouver tes données ailleurs ou te protéger d’une perte, fais **régulièrement une sauvegarde** (Paramètres, Mes données, « Exporter »). Le fichier est enregistré sur ton appareil ; tu choisis où tu le gardes.'],
        ['attention', 'Si tu perds ton mot de passe ou si les données du navigateur sont effacées, personne ne peut récupérer ton compte à ta place : seule ta dernière sauvegarde le permet. Le fichier de sauvegarde contient tes contenus : garde-le dans un endroit sûr.'],

        ['h', 'Tes droits'],
        ['p', 'Tu disposes d’un droit d’accès, de rectification, d’effacement, d’opposition, de limitation et de portabilité de tes données. Pour les données de ton navigateur, tu les exerces toi-même, directement : tout est visible et modifiable dans le site, l’export fournit une copie complète, et « Supprimer mon compte » efface tout. Pour un message envoyé avec le formulaire, fais ta demande depuis la page [Aide et avis](#/aide), sujet « Mes données personnelles ».'],
        ['p', 'Si tu estimes que tes droits ne sont pas respectés, tu peux adresser une réclamation à la CNIL ([cnil.fr](https://www.cnil.fr)).'],

        ['h', 'Sécurité'],
        ['p', 'Le site est servi en connexion chiffrée (HTTPS). Ton mot de passe n’est jamais conservé en clair. Mais tes données sont aussi protégées que ton appareil : verrouille-le, et sur un ordinateur partagé, déconnecte-toi ou utilise une session à toi.'],
      ],
    },
    {
      id: 'mentions-legales', titre: 'Mentions légales',
      resume: 'Qui publie CampusDroit et qui l’héberge.',
      blocs: [
        ['h', 'Éditrice du site'],
        ['liste', [
          'Nom : {{nom}}',
          'Statut : {{statut}}',
          'Adresse : {{adresse}}',
          'Contact : formulaire [Aide et avis](#/aide)',
          'Directrice de la publication : {{directeur}}',
        ]],
        ['p', 'CampusDroit est un site étudiant indépendant. Il n’a **aucun lien officiel** avec l’Université de Lorraine ni avec une autre institution.'],
        ['h', 'Hébergement'],
        ['p', 'GitHub Pages, service de GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis — [github.com](https://github.com).'],
        ['h', 'Propriété intellectuelle'],
        ['p', 'Les fiches, exercices, corrigés, textes et illustrations publiés sur CampusDroit sont protégés. Tu peux les utiliser pour tes révisions personnelles ; leur reproduction ou diffusion, même partielle, à d’autres fins demande l’accord de l’éditrice. Les textes officiels cités (lois, décisions de justice) restent libres de réutilisation dans les conditions prévues par la loi.'],
        ['p', 'Police d’écriture : Geist, publiée sous licence SIL Open Font License 1.1.'],
        ['h', 'Signaler un contenu (droits d’auteur)'],
        ['p', 'Si tu es titulaire de droits sur un contenu publié sur CampusDroit (par exemple l’auteur d’un cours) et que tu estimes qu’il y est utilisé sans autorisation, écris depuis la page [Aide et avis](#/aide), sujet « Signaler un contenu (droits d’auteur) », en indiquant :'],
        ['liste', [
          'le contenu concerné : titre de la fiche ou de l’exercice, et adresse de la page ;',
          'le droit invoqué et la raison du signalement ;',
          'ton adresse e-mail, pour que l’éditrice puisse te répondre et te demander les justificatifs utiles (preuve que tu es l’auteur ou que tu représentes le titulaire des droits).',
        ]],
        ['p', 'L’éditrice examine chaque signalement. Le contenu peut être retiré temporairement pendant cet examen, puis retiré définitivement ou modifié si le signalement est fondé. Une réponse t’est adressée dans les meilleurs délais.'],
        ['p', 'Les fiches créées par les étudiants à partir de leurs propres cours restent sur leur appareil : elles ne sont pas publiées sur le site et l’éditrice n’y a pas accès.'],
        ['h', 'Données personnelles'],
        ['p', 'Voir la page [Confidentialité et protection des données](#/confidentialite).'],
      ],
    },
    {
      id: 'cgu', titre: 'Conditions d’utilisation',
      resume: 'Les règles d’utilisation de CampusDroit.',
      blocs: [
        ['h', 'Objet'],
        ['p', 'CampusDroit est un site gratuit d’aide aux révisions pour les étudiants en droit : fiches, exercices, méthodologie, suivi de progression. En l’utilisant, tu acceptes les présentes conditions.'],
        ['h', 'Compte'],
        ['p', 'Le compte est créé et enregistré **sur ton appareil uniquement**. Tu es responsable de ton mot de passe, de l’accès à ton appareil et de tes sauvegardes. Un compte n’est pas synchronisé entre plusieurs appareils.'],
        ['h', 'Contenus pédagogiques'],
        ['p', 'Les contenus sont rédigés avec soin mais peuvent contenir des erreurs ou ne pas être à jour. Ils ne remplacent ni les cours de ton université, ni les textes officiels, ni un conseil juridique. Vérifie les références importantes dans une source officielle (par exemple Légifrance). Les fiches créées automatiquement à partir d’un cours importé sont produites par un programme et doivent être relues.'],
        ['p', 'Les fiches du site sont rédigées pour CampusDroit. Elles ne sont ni rédigées, ni relues, ni validées par des enseignants ou des universités, même lorsqu’un cours a servi de base de travail, et ne doivent pas être présentées comme telles.'],
        ['h', 'Tes propres contenus'],
        ['p', 'Les cours que tu importes et les fiches que tu rédiges restent sur ton appareil. CampusDroit ne les publie pas, ne les partage avec personne et ne revendique aucun droit sur eux.'],
        ['liste', [
          'N’importe que des documents que tu as le droit d’utiliser : tes propres notes, ou des documents obtenus de façon licite, pour ton usage personnel.',
          'Un support de cours, un diaporama ou un polycopié reste l’œuvre de son auteur. La fiche créée à partir de lui est réservée à ton usage personnel : ne la diffuse pas, ne la publie pas et ne la partage pas sans son autorisation. Citer le nom de l’enseignant ne remplace pas cette autorisation, et la gratuité ou le but pédagogique ne suffisent pas à l’autoriser.',
          'Les fiches créées avec ton cours sont des aides personnelles à la révision. Elles ne sont ni rédigées ni validées par tes enseignants ou ton université : ne les présente pas comme telles.',
          'Indique honnêtement les sources de tes fiches (rubrique « Sources du cours », facultative) et n’y attribue pas à quelqu’un un texte qu’il n’a pas écrit.',
        ]],
        ['si', 'ia', [
          ['h', 'Intelligence artificielle'],
          ['p', 'Un texte produit par l’IA peut contenir des erreurs, des oublis ou des références inexactes. Vérifie chaque article et chaque décision dans une source officielle avant de t’en servir. L’IA est utilisée seulement quand tu cliques sur un bouton qui l’indique.'],
        ]],
        ['h', 'Formulaire de contact'],
        ['p', 'Le formulaire « Aide et avis » sert à poser une question ou à signaler un problème. N’y écris pas d’informations sensibles (santé, mots de passe…). Les messages abusifs ne reçoivent pas de réponse.'],
        ['si', 'soutien', [
          ['h', 'Contributions volontaires'],
          ['p', 'Tu peux, si tu le souhaites, soutenir CampusDroit par une contribution d’un montant libre, choisi dans Wero. Elle est **entièrement facultative** et **ne donne aucun avantage** : aucune fonctionnalité n’est réservée aux contributeurs. Le paiement se fait directement avec Wero, depuis ton application bancaire ; CampusDroit ne demande aucune donnée bancaire ou personnelle.'],
          ['p', 'Ces contributions ne sont **pas des dons ouvrant droit à une réduction d’impôt** et ne donnent pas lieu à un reçu fiscal. En cas d’erreur de montant, écris depuis [Aide et avis](#/aide) : l’éditrice examinera ta demande de remboursement.'],
        ]],
        ['h', 'Disponibilité'],
        ['p', 'Le site est fourni gratuitement, sans garantie de disponibilité permanente. Il peut évoluer, être interrompu ou modifié. Pour ne rien perdre, fais régulièrement une sauvegarde de tes données.'],
        ['h', 'Responsabilité'],
        ['p', 'L’éditrice ne peut pas être tenue responsable de la perte de données enregistrées dans ton navigateur (effacement, panne, changement d’appareil), ni de l’usage fait des contenus pédagogiques, ni du contenu des sites extérieurs vers lesquels le site renvoie.'],
        ['h', 'Modification des conditions'],
        ['p', 'Ces conditions peuvent être mises à jour. La date de dernière mise à jour figure en bas de page.'],
        ['h', 'Droit applicable'],
        ['p', 'Ces conditions sont soumises au droit français.'],
      ],
    },
  ],
};
