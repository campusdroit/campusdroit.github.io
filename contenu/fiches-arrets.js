/* Fiches d’arrêt complètes, rédigées d’après le texte officiel de chaque décision (jamais d’après un résumé).
   { ref : référence exacte telle qu’elle figure dans le cours, juridiction, date, numero, ecli, publication, officiel : adresse du texte officiel,
     faits, procedure, moyens, probleme, solution, portee : texte court (CD.texte), notions : [[terme, explication]], sources : [[titre, adresse]], verifie : date de vérification }
   Une décision sans fiche ici garde le résumé du cours, signalé comme tel sur sa page. */
CD.fichesArrets = [];

CD.fichesArrets.push({
  ref: 'Ch. mixte, 2 déc. 2005, n° 03-18.210',
  juridiction: 'Cour de cassation, chambre mixte', date: '2 décembre 2005', numero: 'Pourvoi n° 03-18.210 (arrêt n° 235 P)',
  publication: 'Publié au Bulletin. Aucun identifiant ECLI n’est indiqué sur Légifrance ni sur le site de la Cour de cassation.',
  officiel: 'https://www.legifrance.gouv.fr/juri/id/JURITEXT000007050395',
  faits: 'Un homme marié sous le régime de la communauté universelle donne en nantissement des titres dématérialisés appartenant à la communauté. Il le fait seul, sans le consentement de son épouse, pour garantir un prêt consenti par la BNP à une société (la SARL Tendances lumières) : il garantit donc la dette d’un tiers.',
  procedure: '- L’épouse assigne la banque pour obtenir la mainlevée du nantissement. Le premier juge rejette sa demande.\n- La cour d’appel de Limoges, le 25 juin 2003, confirme ce rejet.\n- L’épouse forme un pourvoi en cassation.',
  moyens: 'L’épouse soutient que le nantissement consenti par un tiers pour le débiteur est un « cautionnement réel ». Il relèverait donc de l’article 1415 du Code civil, selon lequel chaque époux ne peut engager que ses biens propres par un cautionnement, sauf consentement exprès de son conjoint. Faute de ce consentement, la garantie ne pourrait pas porter sur des biens communs.',
  probleme: 'Une sûreté réelle consentie pour garantir la dette d’un tiers est-elle un cautionnement, soumis à ce titre à l’article 1415 du Code civil ?',
  solution: 'La Cour de cassation rejette le pourvoi. Elle juge qu’une sûreté réelle consentie pour garantir la dette d’un tiers n’implique **aucun engagement personnel** de satisfaire à l’obligation d’autrui. Ce n’est donc pas un cautionnement, lequel ne se présume pas. L’article 1415 du Code civil ne s’applique pas au nantissement donné par le mari, qui reste valable.',
  portee: '- La chambre mixte met fin à la notion de « cautionnement réel » quand le constituant ne s’engage pas personnellement : la sûreté réelle pour autrui est une sûreté **purement réelle**. Le créancier ne peut agir que sur le bien affecté, pas sur le reste du patrimoine du constituant.\n- Conséquence : les règles propres au cautionnement (ici l’article 1415 du Code civil) ne s’appliquent pas à cette sûreté.\n- Depuis la réforme des sûretés (ordonnance du 15 septembre 2021), l’article 2325 du Code civil consacre cette analyse : le créancier n’a d’action que sur le bien affecté. Mais le même article rend applicables à cette sûreté plusieurs règles du cautionnement (articles 2299, 2302 à 2305-1, 2308 à 2312 et 2314).',
  notions: [['Sûreté réelle pour autrui', 'un bien est affecté à la garantie de la dette d’une autre personne, sans engagement personnel de payer'], ['Cautionnement', 'engagement personnel de payer le créancier si le débiteur ne le fait pas ; il ne se présume pas'], ['Article 1415 du Code civil', 'un époux ne peut engager que ses biens propres et ses revenus par un cautionnement ou un emprunt, sauf consentement exprès de son conjoint']],
  sources: [['Décision sur le site de la Cour de cassation (Judilibre)', 'https://www.courdecassation.fr/decision/60793b3a9ba5988459c3c5d3'], ['Article 1415 du Code civil, sur Légifrance', 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006439364'], ['Article 2325 du Code civil, sur Légifrance', 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000044071338']],
  verifie: '6 décembre 2026',
});
