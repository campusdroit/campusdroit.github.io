/* Fiches d’arrêt complètes, rédigées d’après le texte officiel de chaque décision (jamais d’après un résumé).
   { ref : référence exacte telle qu’elle figure dans le cours, juridiction, date, numero, ecli, publication, officiel : adresse du texte officiel,
     faits, procedure, moyens, probleme, solution, portee : texte court (CD.texte) ; question: 1 pour un renvoi préjudiciel (« moyens » contient alors la question posée), notions : [[terme, explication]], sources : [[titre, adresse]], verifie : date de vérification }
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

/* ---------- Droit des sûretés : cautionnement (notion et formation) ---------- */
CD.fichesArrets.push({
  ref: 'Ch. mixte, 8 juin 2007, n° 03-15.602',
  juridiction: 'Cour de cassation, chambre mixte', date: '8 juin 2007', numero: 'Pourvoi n° 03-15.602',
  publication: 'Publié au Bulletin. Aucun identifiant ECLI n’est indiqué sur Légifrance.',
  officiel: 'https://www.legifrance.gouv.fr/juri/id/JURITEXT000017894794',
  faits: 'Le 8 octobre 1993, le dirigeant d’une société se porte caution solidaire envers le vendeur d’un fonds de commerce, pour le paiement du solde du prix dû par sa société, qui a acheté ce fonds. La société est ensuite mise en liquidation judiciaire.',
  procedure: '- La caution assigne le vendeur en nullité de la vente pour dol, et en nullité de son propre engagement. Le vendeur demande, de son côté, le paiement au titre du cautionnement.\n- La cour d’appel d’Aix-en-Provence, le 11 mars 2003, déclare irrecevable la demande de nullité de la vente formée par la caution et la condamne à payer.\n- La caution forme un pourvoi. La chambre commerciale renvoie l’affaire devant une chambre mixte.',
  moyens: 'La caution soutient qu’elle peut invoquer la nullité pour dol de l’obligation principale, sur le fondement des anciens articles 2012 et 2036 du Code civil (devenus 2289 et 2313 à l’époque de l’arrêt).',
  probleme: 'La caution peut-elle opposer au créancier la nullité relative pour dol qui affecte le consentement du débiteur principal ?',
  solution: 'Rejet. La caution **ne peut pas opposer les exceptions purement personnelles au débiteur principal**. La nullité relative pour dol, destinée à protéger le débiteur principal, est une exception purement personnelle. La caution, qui n’était pas partie à la vente du fonds, ne peut donc pas l’invoquer.',
  portee: '- L’arrêt distingue les exceptions **inhérentes à la dette**, que la caution peut opposer, et les exceptions **purement personnelles** au débiteur, qu’elle ne peut pas opposer.\n- La réforme du 15 septembre 2021 a renversé cette solution : l’article 2298 du Code civil permet désormais à la caution d’opposer toutes les exceptions, personnelles ou inhérentes à la dette, qui appartiennent au débiteur (sous réserve de l’article 2293, alinéa 2, et sauf les mesures légales ou judiciaires dont bénéficie le débiteur en conséquence de sa défaillance). L’arrêt de 2007 vaut pour les cautionnements conclus avant le 1er janvier 2022.',
  notions: [['Exception inhérente à la dette', 'moyen de défense qui tient à la dette elle-même (paiement, nullité absolue…), que la caution peut opposer'], ['Exception purement personnelle', 'moyen de défense réservé au débiteur, comme la nullité relative destinée à le protéger (ancien droit)'], ['Caractère accessoire', 'le cautionnement suit le sort de la dette garantie']],
  sources: [['Article 2298 du Code civil, sur Légifrance', 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000044071227']],
  verifie: '6 décembre 2026',
});
CD.fichesArrets.push({
  ref: 'Com., 9 oct. 2024, n° 23-15.346',
  juridiction: 'Cour de cassation, chambre commerciale, financière et économique', date: '9 octobre 2024', numero: 'Pourvoi n° 23-15.346', ecli: 'ECLI:FR:CCASS:2024:CO00550',
  publication: 'Publié au Bulletin',
  officiel: 'https://www.legifrance.gouv.fr/juri/id/JURITEXT000050384310',
  faits: 'En décembre 2012, une société achète un fonds de commerce grâce à un prêt bancaire. Deux personnes, associées de cette société, se portent cautions du prêt. Elles s’étaient engagées au vu d’un prévisionnel et avaient investi toutes leurs économies dans l’opération. La société est ensuite mise en redressement puis en liquidation judiciaires. Une décision antérieure avait reconnu que la société avait été victime d’un dol lors de l’achat du fonds.',
  procedure: '- La banque assigne les cautions en paiement. Les cautions demandent l’annulation de leurs engagements et mettent en cause la banque et le notaire.\n- La cour d’appel d’Aix-en-Provence, le 9 février 2023, condamne les cautions à payer et rejette leurs demandes.\n- Les cautions forment un pourvoi.',
  moyens: 'Les cautions soutiennent que l’erreur sur la solvabilité du débiteur principal entraîne la nullité du cautionnement lorsque cette solvabilité était la condition de leur engagement. La cour d’appel aurait dû rechercher si tel était le cas. Elles invoquent aussi la disproportion de leur engagement, un manquement de la banque à son devoir de mise en garde, et la faute du notaire.',
  probleme: 'L’erreur de la caution sur la solvabilité du débiteur principal peut-elle entraîner la nullité du cautionnement, et que doit rechercher le juge ?',
  solution: 'Cassation (articles 1109 et 1110 anciens du Code civil). L’erreur n’est une cause de nullité que si elle porte sur la substance de la chose ou sur une **circonstance déterminante du consentement** de celui qui l’invoque. La cour d’appel devait donc rechercher si les cautions avaient fait de la solvabilité du débiteur principal la **condition déterminante** de leur engagement.\n\nSur les autres points : l’avis d’imposition versé aux débats pouvait être discuté par les parties sans invitation spéciale du juge ; le devoir de mise en garde suppose que la caution prouve l’inadaptation de son engagement ou du prêt ; le tiers à un contrat peut invoquer, sur le terrain délictuel, un manquement contractuel qui lui cause un dommage (cassation aussi sur la responsabilité du notaire).',
  portee: '- La caution peut obtenir la nullité pour erreur sur la solvabilité du débiteur si elle prouve que cette solvabilité était déterminante de son engagement. Le juge ne peut pas l’écarter au seul motif que l’erreur ne porte pas sur la « substance » du cautionnement.\n- Depuis la réforme du droit des contrats de 2016, voir les articles 1130 et suivants du Code civil (vices du consentement).',
  notions: [['Erreur sur la solvabilité du débiteur', 'la caution croyait le débiteur capable de rembourser ; vice du consentement si cette solvabilité était déterminante'], ['Devoir de mise en garde', 'obligation de la banque envers la caution non avertie lorsque l’engagement ou le prêt est inadapté à ses capacités']],
  sources: [],
  verifie: '6 décembre 2026',
});
CD.fichesArrets.push({
  ref: 'Com., 30 nov. 2010, n° 09-16.709',
  juridiction: 'Cour de cassation, chambre commerciale', date: '30 novembre 2010', numero: 'Pourvoi n° 09-16.709',
  publication: 'Inédit (non publié au Bulletin). Aucun identifiant ECLI n’est indiqué sur Légifrance.',
  officiel: 'https://www.legifrance.gouv.fr/juri/id/JURITEXT000023169057',
  faits: 'Par un acte du 5 février 1990, plusieurs personnes se portent cautions solidaires, avec d’autres, d’un prêt consenti par une banque à une société. La caution concernée pense s’engager aux côtés de sept autres cofidéjusseurs. Or cinq des signatures sont fausses : l’un des signataires est ensuite condamné pénalement pour faux et usage de faux.',
  procedure: '- La société étant défaillante puis en liquidation judiciaire, la banque assigne les cautions en paiement.\n- La cour d’appel de Montpellier, le 1er juillet 2009, rejette la demande de nullité du cautionnement de la caution et la condamne à payer : selon elle, l’erreur ne portait pas sur la nature de l’acte, mais seulement sur le fait d’être caution avec d’autres personnes.\n- La caution forme un pourvoi.',
  moyens: 'La caution soutient que son consentement a été vicié par une erreur : elle ne se serait pas engagée sans la présence des autres cautions à ses côtés.',
  probleme: 'L’erreur de la caution sur l’existence d’autres cautions à ses côtés peut-elle vicier son consentement ?',
  solution: 'Cassation partielle (article 1110 ancien du Code civil). La cour d’appel aurait dû rechercher si le consentement de la caution **n’avait pas été déterminé par l’existence, à ses côtés, de sept autres cofidéjusseurs**. Faute de cette recherche, sa décision manque de base légale. La cassation s’étend à la condamnation à payer, qui en dépend.',
  portee: '- L’erreur de la caution ne se limite pas à la nature de l’acte : elle peut porter sur une circonstance qui a été déterminante de son engagement, comme le nombre de garants.\n- Arrêt inédit : c’est une illustration, pas une décision de principe.',
  notions: [['Cofidéjusseurs', 'plusieurs cautions qui garantissent la même dette'], ['Erreur', 'vice du consentement : fausse représentation de la réalité, déterminante de l’engagement']],
  sources: [],
  verifie: '6 décembre 2026',
});
CD.fichesArrets.push({
  ref: 'Cass., 19 mai 2015, n° 14-10.860',
  juridiction: 'Cour de cassation, chambre commerciale', date: '19 mai 2015', numero: 'Pourvoi n° 14-10.860', ecli: 'ECLI:FR:CCASS:2015:CO00453',
  publication: 'Inédit (non publié au Bulletin)',
  officiel: 'https://www.legifrance.gouv.fr/juri/id/JURITEXT000030633850',
  faits: 'Le 17 février 2006, une personne se porte caution solidaire envers une banque des dettes d’une société, à l’occasion du rachat de cette société par une structure qu’il contrôle. Avant de signer, il cherche à connaître avec précision la situation de la société. La situation était en réalité irrémédiablement compromise depuis octobre 2005, ce qui n’a été révélé que cinq mois après la signature. La société est mise en redressement puis en liquidation judiciaires.',
  procedure: '- La banque assigne la caution en paiement. La caution oppose la nullité de son engagement pour erreur sur la solvabilité de la société.\n- La cour d’appel de Nancy, le 20 novembre 2013, annule le cautionnement.\n- La banque forme un pourvoi.',
  moyens: 'La banque soutient que l’erreur sur la solvabilité du débiteur n’entraîne la nullité que si cette solvabilité a été intégrée au contrat de cautionnement, et que la cour d’appel s’est fondée sur la convention de cession, à laquelle la banque était étrangère. Elle reproche aussi à la cour de ne pas avoir caractérisé l’insolvabilité au jour de l’engagement.',
  probleme: 'La solvabilité du débiteur principal peut-elle être une condition déterminante de l’engagement de la caution sans être stipulée dans l’acte de cautionnement ?',
  solution: 'Rejet. La cour d’appel a souverainement déduit de la chronologie, des rapports d’évaluation et du comportement prudent de la caution que celle-ci avait fait de la **solvabilité de la société une condition déterminante** de son engagement, et qu’elle ignorait la situation réelle. La nullité est donc justifiée.',
  portee: '- La condition de solvabilité peut se déduire des circonstances : elle n’a pas à figurer expressément dans l’acte.\n- L’appréciation relève du pouvoir souverain des juges du fond.\n- Arrêt inédit : la référence du cours (« Cass. ») correspond à la chambre commerciale.',
  notions: [['Pouvoir souverain des juges du fond', 'la Cour de cassation ne contrôle pas l’appréciation des faits par la cour d’appel']],
  sources: [],
  verifie: '6 décembre 2026',
});
CD.fichesArrets.push({
  ref: 'Com., 12 mai 2015, n° 13-28.504',
  juridiction: 'Cour de cassation, chambre commerciale', date: '12 mai 2015', numero: 'Pourvois n° 13-28.504 et 14-11.028', ecli: 'ECLI:FR:CCASS:2015:CO00429',
  publication: 'Publié au Bulletin',
  officiel: 'https://www.legifrance.gouv.fr/juri/id/JURITEXT000030600978',
  faits: 'Pour financer le rachat d’un groupe hôtelier en Martinique, une banque consent un prêt de 12,5 millions d’euros. En garantie, deux sociétés du groupe, dont une SARL, consentent chacune une hypothèque sur leurs immeubles, par acte notarié du 22 novembre 2006. Elles garantissent ainsi la dette d’un tiers.',
  procedure: '- L’administrateur de l’une des sociétés, placée en redressement judiciaire, et la SARL demandent l’annulation des hypothèques, qu’elles jugent contraires à leur intérêt social.\n- La cour d’appel de Fort-de-France, le 25 octobre 2013, rejette la demande de la première société mais annule la garantie donnée par la SARL, faute de contrepartie pour elle.\n- Pourvois de plusieurs parties.',
  moyens: 'D’un côté, il est soutenu que la sûreté contraire à l’intérêt social doit être annulée. De l’autre, la banque et le notaire contestent l’annulation de la garantie donnée par la SARL.',
  probleme: 'Une sûreté consentie par une SARL pour garantir la dette d’un tiers est-elle nulle du seul fait qu’elle serait contraire à l’intérêt social ?',
  solution: 'Non. Au visa de l’article L. 223-18 du Code de commerce, lu à la lumière de la directive européenne sur la publicité des sociétés, la Cour juge que, **serait-elle établie, la contrariété à l’intérêt social ne constitue pas, par elle-même, une cause de nullité** des engagements souscrits par le gérant d’une SARL à l’égard des tiers. Elle casse partiellement l’arrêt sur ce point.',
  portee: '- Sécurité des garanties données par une SARL : le tiers créancier n’a pas à vérifier l’intérêt social. Ce qui compte, c’est le respect de l’objet social et des pouvoirs du gérant.\n- La solution est différente pour les sociétés civiles, où la jurisprudence tient compte de la contrariété à l’intérêt social.',
  notions: [['Intérêt social', 'intérêt propre de la société, distinct de celui des associés'], ['Objet social', 'activités prévues par les statuts ; dans une SARL, la société est engagée même par les actes qui le dépassent, sauf mauvaise foi du tiers']],
  sources: [],
  verifie: '6 décembre 2026',
});
CD.fichesArrets.push({
  ref: 'Com., 17 juin 1997, Macron, n° 95-14.105',
  juridiction: 'Cour de cassation, chambre commerciale', date: '17 juin 1997', numero: 'Pourvoi n° 95-14.105',
  publication: 'Publié au Bulletin. Aucun identifiant ECLI n’est indiqué sur Légifrance.',
  officiel: 'https://www.legifrance.gouv.fr/juri/id/JURITEXT000007037051',
  faits: 'En 1987, le président du conseil d’administration d’une société garantit envers une banque, comme avaliste, toutes les dettes de cette société à hauteur de 20 millions de francs. Ses revenus sont de 37 550 francs par mois et son patrimoine inférieur à 4 millions de francs. La société est mise en redressement judiciaire.',
  procedure: '- La banque assigne le garant en exécution de son engagement.\n- La cour d’appel de Paris, le 8 février 1995, condamne la banque à lui verser 15 millions de francs de dommages-intérêts, à compenser avec les 20 millions dus.\n- La banque forme un pourvoi (et le garant un pourvoi incident).',
  moyens: 'La banque conteste sa condamnation à des dommages-intérêts, alors que la cour d’appel avait retenu que le garant n’avait commis aucune erreur viciant son consentement.',
  probleme: 'Le créancier commet-il une faute en obtenant d’une personne physique une garantie manifestement disproportionnée à ses revenus et à son patrimoine ?',
  solution: 'Rejet. En raison de « l’énormité de la somme garantie » par une personne physique, la cour d’appel a pu estimer que la banque, dans des circonstances exclusives de toute bonne foi, avait **commis une faute** en demandant un aval « sans aucun rapport » avec le patrimoine et les revenus du garant. La condamnation à des dommages-intérêts est justifiée.',
  portee: '- Premier arrêt de principe sur la disproportion : la sanction est la **responsabilité** du créancier (dommages-intérêts), pas la nullité de la garantie.\n- La solution a été limitée par l’arrêt Nahoum (Com., 8 octobre 2002), puis remplacée par des textes : article L. 341-4 du Code de la consommation, puis, depuis le 1er janvier 2022, article 2300 du Code civil (le cautionnement d’une personne physique envers un créancier professionnel, manifestement disproportionné lors de sa conclusion, est réduit au montant à hauteur duquel elle pouvait s’engager).',
  notions: [['Disproportion', 'écart manifeste entre le montant garanti et les biens et revenus de la caution'], ['Aval', 'garantie donnée sur un effet de commerce ou un engagement de payer ; ici utilisée comme un cautionnement']],
  sources: [['Article 2300 du Code civil, sur Légifrance', 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000044071221']],
  verifie: '6 décembre 2026',
});
CD.fichesArrets.push({
  ref: 'Com., 8 oct. 2002, Nahoum, n° 99-18.619',
  juridiction: 'Cour de cassation, chambre commerciale', date: '8 octobre 2002', numero: 'Pourvoi n° 99-18.619',
  publication: 'Publié au Bulletin. Aucun identifiant ECLI n’est indiqué sur Légifrance.',
  officiel: 'https://www.legifrance.gouv.fr/juri/id/JURITEXT000007045872',
  faits: 'Un promoteur immobilier expérimenté et son fils, président et directeur général d’une société, se portent chacun caution solidaire des prêts consentis par une banque à cette société, à hauteur de 23,5 millions de francs. La société est mise en liquidation judiciaire.',
  procedure: '- La banque demande aux cautions d’exécuter leurs engagements. Les cautions mettent en cause sa responsabilité pour cautionnements disproportionnés à leurs ressources.\n- La cour d’appel de Paris, le 18 juin 1999, rejette leurs demandes.\n- Les cautions forment un pourvoi.',
  moyens: 'Les cautions soutiennent que la banque engage sa responsabilité en obtenant des cautionnements disproportionnés à leurs ressources, et que la cour d’appel ne pouvait pas se fonder sur les profits escomptés de l’opération.',
  probleme: 'Une caution dirigeante peut-elle reprocher à la banque la disproportion de son engagement ?',
  solution: 'Rejet. Les cautions, dirigeantes de la société, n’ont jamais prétendu ni démontré que la banque aurait eu sur leurs revenus, leur patrimoine et leurs facultés de remboursement raisonnablement prévisibles **des informations qu’elles-mêmes auraient ignorées**. Elles ne peuvent donc pas rechercher sa responsabilité pour disproportion.',
  portee: '- L’arrêt restreint la solution Macron : la caution dirigeante, bien informée, doit prouver que la banque en savait plus qu’elle.\n- Il tient compte des facultés de remboursement « raisonnablement prévisibles », y compris le succès escompté de l’opération.\n- Aujourd’hui, la disproportion est régie par l’article 2300 du Code civil pour les cautionnements conclus depuis le 1er janvier 2022.',
  notions: [['Caution dirigeante', 'caution qui dirige la société garantie ; elle est présumée connaître sa situation'], ['Asymétrie d’information', 'la banque connaît des éléments que la caution ignore']],
  sources: [['Article 2300 du Code civil, sur Légifrance', 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000044071221']],
  verifie: '6 décembre 2026',
});
CD.fichesArrets.push({
  ref: 'Com., 25 janv. 2023, n° 21-17.589',
  juridiction: 'Cour de cassation, chambre commerciale, financière et économique', date: '25 janvier 2023', numero: 'Pourvoi n° 21-17.589', ecli: 'ECLI:FR:CCASS:2023:CO00075',
  publication: 'Publié au Bulletin',
  officiel: 'https://www.legifrance.gouv.fr/juri/id/JURITEXT000047073983',
  faits: 'En 2011, une banque consent à une société une ouverture de crédit et une ligne d’escompte, garanties par le cautionnement de son gérant, dans la limite de 520 000 euros au total. En 2014, un avenant réduit l’engagement de caution à 195 000 euros et ajoute un gage sur stock. La société est mise en redressement puis en liquidation judiciaires.',
  procedure: '- La banque assigne la caution en paiement.\n- La cour d’appel d’Agen, le 10 mai 2021, la condamne à payer près de 193 000 euros.\n- La caution forme un pourvoi.',
  moyens: 'La caution invoque la nullité de son engagement en raison d’une contradiction entre une mention dactylographiée de l’acte et la mention manuscrite. Elle invoque aussi une modification du contrat initial, l’effet de l’avenant, et demande des délais de paiement.',
  probleme: 'La contradiction entre une mention dactylographiée et la mention manuscrite de la caution entraîne-t-elle la nullité du cautionnement ?',
  solution: 'Rejet. **La nullité n’est pas encourue** du fait de la contradiction entre une mention dactylographiée et une mention manuscrite, lorsque **aucun manquement au formalisme légal** relatif aux mentions manuscrites n’affecte l’acte. Ici, toutes les mentions exigées par la loi avaient été reportées par la caution (article L. 341-2 ancien du Code de la consommation). Le refus de délais de paiement relève du pouvoir discrétionnaire des juges.',
  portee: '- Lecture souple du formalisme : seule l’absence ou l’altération des mentions légales entraîne la nullité.\n- Depuis le 1er janvier 2022, la mention exigée de la caution personne physique figure à l’article 2297 du Code civil.',
  notions: [['Mention manuscrite', 'formule que la caution personne physique devait écrire de sa main (aujourd’hui : mention par laquelle elle s’engage, article 2297 du Code civil)']],
  sources: [['Article 2297 du Code civil, sur Légifrance', 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000044071230']],
  verifie: '6 décembre 2026',
});

/* ---------- Droit des sûretés : effets et extinction du cautionnement ---------- */
CD.fichesArrets.push({
  ref: 'Com., 1er mars 2016, n° 14-20.553',
  juridiction: 'Cour de cassation, chambre commerciale', date: '1er mars 2016', numero: 'Pourvoi n° 14-20.553', ecli: 'ECLI:FR:CCASS:2016:CO00190',
  publication: 'Publié au Bulletin',
  officiel: 'https://www.legifrance.gouv.fr/juri/id/JURITEXT000032157806',
  faits: 'Deux personnes se portent cautions solidaires d’un prêt consenti par une banque à une société, dans la limite de 325 000 euros. La société est mise en redressement judiciaire le 8 décembre 2010. La banque déclare sa créance, puis obtient du juge de l’exécution l’autorisation d’inscrire une hypothèque judiciaire provisoire sur des biens des cautions, qu’elle assigne en paiement. Un plan de redressement est adopté le 7 décembre 2011.',
  procedure: '- La cour d’appel de Nîmes, le 3 avril 2014, rejette la demande en paiement : la créance n’était pas exigible à l’égard des cautions et rien ne prouvait que la société ne paierait pas ses échéances.\n- La banque forme un pourvoi.',
  moyens: 'La banque soutient qu’elle pouvait, malgré la suspension des poursuites contre les cautions pendant la procédure collective, obtenir un titre exécutoire contre elles pour conserver sa mesure conservatoire.',
  probleme: 'Pendant le redressement judiciaire du débiteur principal, le créancier qui a pris une mesure conservatoire sur les biens d’une caution personne physique peut-il obtenir sa condamnation avant que la dette soit exigible à son égard ?',
  solution: 'Cassation partielle. L’article L. 622-28 du Code de commerce permet au créancier de prendre des mesures conservatoires sur les biens de la caution personne physique. Les articles R. 511-4 et R. 511-7 du Code des procédures civiles d’exécution l’obligent à engager, dans le mois, une procédure pour obtenir un titre exécutoire, à peine de caducité. La banque était donc **fondée à obtenir un jugement de condamnation des cautions avant l’exigibilité** de sa créance à leur égard, afin d’éviter la caducité de sa mesure.',
  portee: '- La suspension des poursuites contre la caution pendant le redressement du débiteur n’empêche pas le créancier de conserver ses droits : il peut obtenir un titre, mais pas l’exécuter tant que la suspension dure.\n- L’arrêt concilie la protection de la caution et la conservation des droits du créancier.',
  notions: [['Mesure conservatoire', 'mesure qui bloque un bien du débiteur pour garantir un paiement futur (ici une hypothèque judiciaire provisoire)'], ['Titre exécutoire', 'décision ou acte qui permet de procéder à l’exécution forcée'], ['Caducité', 'la mesure tombe si le créancier n’agit pas dans le délai']],
  sources: [],
  verifie: '6 décembre 2026',
});
CD.fichesArrets.push({
  ref: 'Civ. 1re, 18 sept. 2024, n° 22-22.747',
  juridiction: 'Cour de cassation, première chambre civile', date: '18 septembre 2024', numero: 'Pourvoi n° 22-22.747',
  publication: 'Inédit (non publié au Bulletin). Aucun identifiant ECLI n’est indiqué sur Légifrance.',
  officiel: 'https://www.legifrance.gouv.fr/juri/id/JURITEXT000050290429',
  faits: 'En 2004, une banque consent un prêt immobilier à une emprunteuse, garanti par le cautionnement d’une société de caution. Après la déchéance du terme, la caution prévient l’emprunteuse par une lettre présentée le 23 décembre 2017, puis paie la banque le 3 janvier 2018.',
  procedure: '- La caution assigne l’emprunteuse en remboursement.\n- La cour d’appel de Versailles, le 8 septembre 2022, condamne l’emprunteuse à payer environ 71 500 euros : le recours personnel de la caution l’empêcherait d’opposer les fautes de la banque (absence du taux de période dans l’offre de prêt), et elle avait été avertie du paiement.\n- L’emprunteuse forme un pourvoi.',
  moyens: 'L’emprunteuse soutient qu’elle disposait d’un moyen de faire éteindre en partie sa dette envers la banque, et qu’elle n’a pas eu le temps de le signaler à la caution avant le paiement.',
  probleme: 'La caution qui a averti le débiteur peu de temps avant de payer conserve-t-elle son recours contre lui, lorsque celui-ci avait un moyen de faire éteindre la dette ?',
  solution: 'Cassation partielle (articles 2305 et 2308, alinéa 2, anciens du Code civil). La caution qui a payé sans être poursuivie et sans avertir le débiteur n’a pas de recours contre lui si celui-ci avait, au moment du paiement, des moyens de faire déclarer la dette éteinte. La cour d’appel devait rechercher si l’emprunteuse avait bénéficié d’un **délai suffisant**, entre la lettre de la caution et le paiement, pour l’informer de ses moyens de défense.',
  portee: '- Avertir le débiteur ne suffit pas : il faut lui laisser le temps de réagir.\n- La règle figure aujourd’hui à l’article 2311 du Code civil.\n- Arrêt inédit : illustration, pas décision de principe.',
  notions: [['Recours personnel', 'action de la caution qui a payé contre le débiteur, pour se faire rembourser'], ['Déchéance du terme', 'la totalité du prêt devient immédiatement exigible']],
  sources: [['Article 2311 du Code civil, sur Légifrance', 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000044071287']],
  verifie: '6 décembre 2026',
});
CD.fichesArrets.push({
  ref: 'Com., 13 janv. 1987, n° 84-14.146',
  juridiction: 'Cour de cassation, chambre commerciale', date: '13 janvier 1987', numero: 'Pourvoi n° 84-14.146',
  publication: 'Publié au Bulletin. Aucun identifiant ECLI n’est indiqué sur Légifrance.',
  officiel: 'https://www.legifrance.gouv.fr/juri/id/JURITEXT000007018326',
  faits: 'Le 14 janvier 1976, une personne se porte caution des obligations d’une société envers un établissement de caution. L’acte prévoit qu’en cas de décès de la caution, l’obligation se poursuivra contre ses héritiers. La caution décède le 11 octobre 1980 ; la société est mise en liquidation des biens en 1982.',
  procedure: '- Le créancier assigne les héritiers en paiement de toutes ses créances sur la société.\n- La cour d’appel de Paris, le 15 mai 1984, juge les héritiers tenus des seules dettes nées au jour du décès, et non de celles nées après.\n- Le créancier forme un pourvoi.',
  moyens: 'Le créancier invoque l’article 1122 du Code civil (on stipule pour soi et pour ses héritiers) et la clause du contrat qui étendait l’engagement aux héritiers.',
  probleme: 'Les héritiers de la caution sont-ils tenus des dettes du débiteur nées après le décès, notamment en vertu d’une clause de l’acte ?',
  solution: 'Rejet. Selon l’article 2017 ancien du Code civil, les héritiers de la caution **ne sont pas tenus des dettes nées après le décès**. Toute clause contraire, qui mettrait à leur charge une obligation née après le décès et dont le défunt n’était pas tenu de son vivant, serait un **pacte sur succession future prohibé**.',
  portee: '- Distinction entre l’obligation de règlement (dettes nées avant le décès, transmises) et l’obligation de couverture (dettes futures, qui s’arrête au décès).\n- Solution consacrée par l’article 2317 du Code civil depuis la réforme de 2021 : les héritiers ne sont tenus que des dettes nées avant le décès, et toute clause contraire est réputée non écrite.',
  notions: [['Pacte sur succession future', 'convention portant sur une succession non encore ouverte ; en principe interdite'], ['Obligation de couverture', 'engagement de garantir les dettes qui naîtront pendant une période'], ['Obligation de règlement', 'obligation de payer les dettes déjà nées']],
  sources: [['Article 2317 du Code civil, sur Légifrance', 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000044071314']],
  verifie: '6 décembre 2026',
});
CD.fichesArrets.push({
  ref: 'Com., 7 janv. 2014, n° 12-20.204',
  juridiction: 'Cour de cassation, chambre commerciale', date: '7 janvier 2014', numero: 'Pourvoi n° 12-20.204', ecli: 'ECLI:FR:CCASS:2014:CO00029',
  publication: 'Publié au Bulletin',
  officiel: 'https://www.legifrance.gouv.fr/juri/id/JURITEXT000028458366',
  faits: 'Un fournisseur de tabac consent un crédit de stock à un buraliste. Le 7 octobre 2002, une société se porte caution envers le fournisseur. Le 3 décembre 2002, une banque se porte sous-caution, c’est-à-dire caution du buraliste envers cette caution. La banque est absorbée par une autre banque en novembre 2004. En 2006, la caution paie la dette du buraliste défaillant.',
  procedure: '- La caution assigne la banque absorbante en exécution de la sous-caution.\n- La cour d’appel de Paris, le 11 avril 2012, condamne la banque absorbante à payer.\n- Celle-ci forme un pourvoi.',
  moyens: 'La banque absorbante conteste être tenue de l’engagement de sous-caution souscrit par la banque absorbée.',
  probleme: 'La société qui absorbe une société caution est-elle tenue de l’engagement de cautionnement souscrit par celle-ci ?',
  solution: 'Rejet. Selon l’article L. 236-3, I, du Code de commerce, la fusion entraîne la **transmission universelle du patrimoine** de la société absorbée. En cas d’absorption d’une société qui a souscrit un engagement de sous-caution, la société absorbante est **tenue d’exécuter cet engagement** dans ses termes.',
  portee: '- Quand c’est la société **caution** qui disparaît par fusion, tout le cautionnement est transmis à l’absorbante.\n- Solution consacrée par l’article 2318, alinéa 2, du Code civil.\n- À distinguer du cas où c’est la société **créancière** qui est absorbée (Com., 16 septembre 2014, n° 13-17.779).',
  notions: [['Sous-caution', 'personne qui garantit la caution : elle s’engage envers la caution à payer ce que le débiteur lui devra'], ['Transmission universelle du patrimoine', 'tous les biens et dettes de la société absorbée passent à l’absorbante']],
  sources: [['Article 2318 du Code civil, sur Légifrance', 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000044071311']],
  verifie: '6 décembre 2026',
});
CD.fichesArrets.push({
  ref: 'Com., 16 sept. 2014, n° 13-17.779',
  juridiction: 'Cour de cassation, chambre commerciale', date: '16 septembre 2014', numero: 'Pourvoi n° 13-17.779', ecli: 'ECLI:FR:CCASS:2014:CO00731',
  publication: 'Publié au Bulletin',
  officiel: 'https://www.legifrance.gouv.fr/juri/id/JURITEXT000029481063',
  faits: 'Une banque se porte caution, à hauteur de 38 115 euros, des engagements d’une société envers son fournisseur. Ce cautionnement est garanti par le nantissement d’un compte à terme ouvert par la société au profit de la banque. Le 30 novembre 2002, le fournisseur est absorbé par une autre société. En 2005, la société débitrice est mise en liquidation judiciaire ; la banque paie l’absorbante et réalise le nantissement.',
  procedure: '- Le liquidateur demande à la banque de restituer la somme, déduction faite des dettes existant à la date de la fusion.\n- La cour d’appel de Lyon, le 21 mars 2013, fait droit à sa demande.\n- La banque forme un pourvoi.',
  moyens: 'La banque soutient que son cautionnement, et le nantissement qui le garantissait, couvraient aussi les sommes dues à la société absorbante.',
  probleme: 'Lorsque le créancier bénéficiaire d’un cautionnement est absorbé, la caution reste-t-elle tenue des dettes nées après la fusion ?',
  solution: 'Rejet. La fusion-absorption du créancier a pour conséquence de **limiter l’engagement de caution aux sommes dues à la date de l’opération**, sauf volonté expresse de la caution de s’engager envers l’absorbante. Si la caution accepte de garantir de nouvelles dettes envers l’absorbante, cela ne transfère pas, sans l’accord du débiteur, la garantie dont elle bénéficiait elle-même (ici le nantissement).',
  portee: '- Quand c’est la société **créancière** qui disparaît, la caution ne garantit que les dettes nées avant la fusion.\n- L’article 2318, alinéa 1er, du Code civil consacre cette solution, en permettant toutefois à la caution d’accepter par avance de garantir les dettes postérieures.',
  notions: [['Fusion-absorption', 'une société en absorbe une autre, qui disparaît'], ['Nantissement de compte', 'sûreté portant sur une somme inscrite en compte']],
  sources: [['Article 2318 du Code civil, sur Légifrance', 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000044071311']],
  verifie: '6 décembre 2026',
});
CD.fichesArrets.push({
  ref: 'Com., 25 janv. 2023, n° 21-12.220',
  juridiction: 'Cour de cassation, chambre commerciale, financière et économique', date: '25 janvier 2023', numero: 'Pourvoi n° 21-12.220', ecli: 'ECLI:FR:CCASS:2023:CO00091',
  publication: 'Publié au Bulletin',
  officiel: 'https://www.legifrance.gouv.fr/juri/id/JURITEXT000047074025',
  faits: 'Trois personnes se portent cautions solidaires d’une facilité de caisse consentie par une banque à une société. Un arrêt de 2017 les condamne à payer environ 29 150 euros, mais condamne aussi la banque à verser 23 000 euros de dommages-intérêts à deux d’entre elles, pour avoir accepté des cautionnements manifestement disproportionnés, et ordonne la compensation. Ces deux cautions paient le solde, environ 6 900 euros. La banque poursuit alors la troisième caution.',
  procedure: '- Les cautions demandent la mainlevée des mesures d’exécution prises contre la troisième, en soutenant que la dette est entièrement payée.\n- La cour d’appel de Douai, le 17 décembre 2020, rejette leur demande.\n- Elles forment un pourvoi.',
  moyens: 'Les cautions soutiennent que la compensation et le paiement du solde ont éteint toute la créance de la banque, ce qui libère aussi la troisième caution.',
  probleme: 'La compensation entre la dette d’une caution et les dommages-intérêts que lui doit le créancier pour faute éteint-elle la dette principale, au profit des autres cautions ?',
  solution: 'Rejet (article 1234 ancien et article 2288 ancien du Code civil). Cette compensation **n’éteint pas la dette principale** garantie, mais seulement, à due concurrence, **l’obligation de la caution concernée**. La banque pouvait donc poursuivre la troisième caution pour le reste.',
  portee: '- Extinction du cautionnement **par voie principale** : la caution est libérée, mais la dette du débiteur et l’engagement des autres cautions subsistent.\n- Les dommages-intérêts réparent un préjudice propre à la caution ; ils ne paient pas la dette garantie.',
  notions: [['Compensation', 'extinction de deux dettes réciproques à hauteur de la plus faible'], ['Extinction par voie principale', 'seule l’obligation de la caution s’éteint, pas la dette garantie'], ['Extinction par voie accessoire', 'la dette garantie s’éteint, ce qui libère la caution']],
  sources: [['Article 2313 du Code civil, sur Légifrance', 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000044071330']],
  verifie: '6 décembre 2026',
});

/* ---------- Droit des sûretés : garanties autonomes et autres garanties ---------- */
CD.fichesArrets.push({
  ref: 'Com., 20 déc. 1982, n° 81-12.579',
  juridiction: 'Cour de cassation, chambre commerciale', date: '20 décembre 1982', numero: 'Pourvoi n° 81-12.579',
  publication: 'Publié au Bulletin. Aucun identifiant ECLI n’est indiqué sur Légifrance.',
  officiel: 'https://www.legifrance.gouv.fr/juri/id/JURITEXT000007010595',
  faits: 'Une société française, chargée de construire une aciérie en Irak, sous-traite des travaux à une autre société. Le 12 août 1976, une banque remet à l’entrepreneur une lettre de garantie par laquelle elle s’engage à payer **à première demande** toute somme réclamée en vertu du contrat de sous-traitance modifié, dans la limite de 11 750 000 francs. Invoquant la défaillance du sous-traitant, l’entrepreneur réclame cette somme à la banque.',
  procedure: '- La cour d’appel de Paris, le 29 janvier 1981, fait droit à la demande de l’entrepreneur.\n- Le pourvoi est formé contre cette décision.',
  moyens: 'Selon le pourvoi, l’engagement de payer les dettes d’un contrat auquel le garant est étranger est nécessairement un cautionnement. Le garant pourrait donc opposer les exceptions tenant à la validité du contrat de base.',
  probleme: 'L’engagement d’une banque de payer « à première demande » est-il un cautionnement, permettant d’opposer les exceptions tirées du contrat de base ?',
  solution: 'Rejet. La cour d’appel a restitué à l’engagement son véritable fondement : l’obligation de payer « à première demande » **n’est pas un cautionnement mais une garantie autonome**. La banque ne pouvait donc pas se prévaloir des exceptions tenant à l’inexécution du contrat de base.',
  portee: '- Reconnaissance de la garantie autonome en droit interne : le garant s’engage à payer sans pouvoir opposer les exceptions du contrat de base.\n- Elle est aujourd’hui définie par l’article 2321 du Code civil, qui réserve le cas d’abus ou de fraude manifestes du bénéficiaire, ou de collusion avec le donneur d’ordre.',
  notions: [['Garantie autonome', 'engagement de payer une somme, à première demande ou suivant des modalités convenues, indépendamment de l’obligation garantie'], ['Inopposabilité des exceptions', 'le garant ne peut pas invoquer les défenses tirées du contrat de base']],
  sources: [['Article 2321 du Code civil, sur Légifrance', 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006448430']],
  verifie: '6 décembre 2026',
});
CD.fichesArrets.push({
  ref: 'Com., 30 janv. 2001, n° 98-22.060',
  juridiction: 'Cour de cassation, chambre commerciale', date: '30 janvier 2001', numero: 'Pourvoi n° 98-22.060',
  publication: 'Publié au Bulletin. Aucun identifiant ECLI n’est indiqué sur Légifrance.',
  officiel: 'https://www.legifrance.gouv.fr/juri/id/JURITEXT000007042247',
  faits: 'Une société s’engage à payer 39,5 millions de francs à une autre et souscrit cinq billets à ordre. Par acte séparé, une banque s’engage à payer **indépendamment de la validité et des effets du contrat**, à première demande et sans exception, dans la limite des montants et des échéances prévus. Après deux paiements par la débitrice et deux par la banque, la débitrice est mise en redressement judiciaire ; le créancier réclame à la banque le dernier billet.',
  procedure: '- La cour d’appel de Colmar, le 23 septembre 1998, condamne la banque à payer.\n- La banque forme un pourvoi.',
  moyens: 'La banque soutient que la garantie, qui renvoyait au contrat de base, n’était pas autonome, et que le défaut de déclaration de créance au passif du débiteur la libérait.',
  probleme: 'Une garantie qui fait référence au contrat de base perd-elle son autonomie, et le garant est-il libéré si le créancier ne déclare pas sa créance dans la procédure collective du donneur d’ordre ?',
  solution: 'Rejet. Des garanties ne sont **pas privées d’autonomie par de simples références au contrat de base**, qui servent seulement à fixer les montants ou les durées, sans obliger à apprécier l’exécution de ce contrat. Par ailleurs, une garantie autonome **n’est pas éteinte** lorsque le bénéficiaire ne déclare pas sa créance au passif du donneur d’ordre : il peut agir directement contre le garant.',
  portee: '- Pour qualifier, on regarde l’objet de l’engagement : le garant paie une somme qui lui est propre, il ne paie pas la dette d’autrui.\n- L’autonomie protège le bénéficiaire contre les incidents de la procédure collective du donneur d’ordre.',
  notions: [['Donneur d’ordre', 'celui qui demande au garant d’émettre la garantie (ici le débiteur)'], ['Déclaration de créance', 'démarche du créancier pour faire valoir sa créance dans la procédure collective du débiteur']],
  sources: [['Article 2321 du Code civil, sur Légifrance', 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006448430']],
  verifie: '6 décembre 2026',
});
CD.fichesArrets.push({
  ref: 'Com., 13 janv. 2015, n° 13-14.686',
  juridiction: 'Cour de cassation, chambre commerciale', date: '13 janvier 2015', numero: 'Pourvoi n° 13-14.686', ecli: 'ECLI:FR:CCASS:2015:CO00024',
  publication: 'Inédit (non publié au Bulletin)',
  officiel: 'https://www.legifrance.gouv.fr/juri/id/JURITEXT000030118161',
  faits: 'Le 22 février 2007, une propriétaire consent à une société une promesse unilatérale de vente d’un ensemble immobilier. Le 23 mars, une banque souscrit à son profit une garantie à première demande, pour garantir le paiement de l’indemnité d’immobilisation due si la société n’achetait pas le bien **alors que les conditions suspensives étaient réalisées**. La société ne lève pas l’option ; la propriétaire appelle en vain la garantie.',
  procedure: '- La propriétaire assigne la banque en paiement de 436 000 euros et de dommages-intérêts.\n- La cour d’appel de Colmar, le 23 janvier 2013, rejette ses demandes.\n- Elle forme un pourvoi.',
  moyens: 'La propriétaire soutient que la garantie autonome devait jouer, et que la cour d’appel aurait dû rechercher à qui était imputable la défaillance de la condition suspensive.',
  probleme: 'Le bénéficiaire d’une garantie autonome peut-il l’appeler lorsque les conditions d’appel prévues par l’acte de garantie ne sont pas réunies ?',
  solution: 'Rejet. L’appel de la garantie était **subordonné** à la non-acquisition du bien après réalisation des conditions suspensives. La bénéficiaire ne pouvait donc appeler la garantie **que selon les modalités qu’elle prévoyait**. La condition relative aux permis de démolir et de construire ne s’étant pas réalisée dans le délai, la garantie ne jouait pas, sans qu’il faille rechercher à qui la défaillance était imputable.',
  portee: '- L’autonomie n’empêche pas les parties de fixer les conditions de l’appel : le garant vérifie seulement que l’appel respecte les termes de la garantie.\n- Vérifier ces conditions n’est pas un retour au caractère accessoire : le garant n’examine pas l’exécution du contrat de base.\n- Arrêt inédit : illustration.',
  notions: [['Appel de la garantie', 'demande de paiement adressée au garant, qui doit respecter les conditions prévues par l’acte'], ['Indemnité d’immobilisation', 'somme due au promettant si le bénéficiaire de la promesse n’achète pas le bien']],
  sources: [['Article 2321 du Code civil, sur Légifrance', 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006448430']],
  verifie: '6 décembre 2026',
});
CD.fichesArrets.push({
  ref: 'Com., 26 févr. 2002, n° 99-10.729',
  juridiction: 'Cour de cassation, chambre commerciale', date: '26 février 2002', numero: 'Pourvoi n° 99-10.729',
  publication: 'Publié au Bulletin. Aucun identifiant ECLI n’est indiqué sur Légifrance.',
  officiel: 'https://www.legifrance.gouv.fr/juri/id/JURITEXT000007045811',
  faits: 'Pour obtenir le maintien de crédits de trésorerie et de découvert accordés par une banque à sa filiale, la société actionnaire majoritaire remet à la banque une lettre d’intention valable jusqu’au 30 septembre 1993. Elle s’y engage fermement à « faire le nécessaire » pour que sa filiale dispose d’une trésorerie suffisante. Le 23 septembre 1993, la banque dénonce ses crédits. La filiale est mise en redressement judiciaire.',
  procedure: '- La banque assigne la société mère en paiement des sommes dues par la filiale.\n- La cour d’appel de Lyon, le 6 novembre 1998, la condamne à payer 1 300 000 francs.\n- La société mère forme un pourvoi.',
  moyens: 'La société mère conteste avoir pris une obligation de résultat et soutient que son engagement avait pris fin à la date prévue par la lettre.',
  probleme: 'Quelle est la portée d’une lettre d’intention par laquelle une société s’engage à faire le nécessaire pour que sa filiale dispose d’une trésorerie suffisante ?',
  solution: 'Rejet. Cette lettre contient l’engagement ferme de faire le nécessaire pour assurer une trésorerie suffisante : la société mère **s’oblige à un résultat**. La cour d’appel a pu décider qu’elle avait ainsi garanti au créancier le remboursement de la dette en cas de défaillance de l’emprunteur. La dette étant née avant la date limite de la garantie, et la banque ayant invoqué la garantie avant cette date, la société mère ne pouvait pas opposer l’extinction de son engagement.',
  portee: '- La portée d’une lettre d’intention dépend des mots choisis : simple obligation de moyens, ou obligation de résultat dont l’inexécution engage la responsabilité du souscripteur.\n- La lettre d’intention est aujourd’hui définie par l’article 2322 du Code civil comme un engagement de faire ou de ne pas faire, ayant pour objet le soutien apporté à un débiteur.',
  notions: [['Lettre d’intention', 'engagement de soutenir un débiteur dans l’exécution de son obligation'], ['Obligation de résultat', 'le débiteur promet un résultat précis ; il est responsable s’il n’est pas atteint']],
  sources: [['Article 2322 du Code civil, sur Légifrance', 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006448439']],
  verifie: '6 décembre 2026',
});
CD.fichesArrets.push({
  ref: 'Com., 13 déc. 2005, n° 03-19.217',
  juridiction: 'Cour de cassation, chambre commerciale', date: '13 décembre 2005', numero: 'Pourvoi n° 03-19.217',
  publication: 'Publié au Bulletin. Aucun identifiant ECLI n’est indiqué sur Légifrance.',
  officiel: 'https://www.legifrance.gouv.fr/juri/id/JURITEXT000007052574',
  faits: 'En 1990, une personne signe un protocole pour acheter un fonds de commerce, puis se substitue une société en formation pour la signature et l’exécution de l’opération. Il écrit : « je me porte personnellement garant de leur parfaite exécution par la société ». La société n’exécute pas certaines obligations, est condamnée à payer, puis est mise en procédure collective.',
  procedure: '- Les créanciers assignent le signataire en paiement.\n- La cour d’appel d’Aix-en-Provence, le 26 juin 2003, le condamne : selon elle, sa garantie n’est pas un engagement accessoire (un cautionnement), mais une promesse de porte-fort de l’exécution de son propre engagement par un tiers.\n- Il forme un pourvoi.',
  moyens: 'Le signataire conteste la qualification retenue et sa condamnation, notamment en l’absence de la mention exigée par l’article 1326 ancien du Code civil.',
  probleme: 'Celui qui se porte fort de l’exécution d’un engagement par un tiers souscrit-il un engagement autonome ou accessoire ?',
  solution: 'Cassation (articles 1120 et 1134 anciens du Code civil). La Cour distingue : celui qui se porte fort de la **ratification** d’un engagement par un tiers est tenu d’une obligation autonome, dont il est déchargé dès la ratification ; celui qui se porte fort de l’**exécution** d’un engagement par un tiers **s’engage accessoirement** à y satisfaire si le tiers ne l’exécute pas. La cour d’appel ne pouvait pas condamner le garant à garantir l’exécution après avoir jugé que sa garantie n’était pas accessoire.',
  portee: '- Conception du porte-fort d’exécution proche du cautionnement (engagement accessoire).\n- La chambre commerciale a ensuite changé d’analyse : le porte-fort est un engagement de faire (Com., 18 juin 2013) et une obligation de résultat autonome (Com., 1er avril 2014).',
  notions: [['Porte-fort de ratification', 'promesse qu’un tiers ratifiera un acte'], ['Porte-fort d’exécution', 'promesse qu’un tiers exécutera son engagement']],
  sources: [['Article 1204 du Code civil, sur Légifrance', 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000032041353']],
  verifie: '6 décembre 2026',
});
CD.fichesArrets.push({
  ref: 'Com., 18 juin 2013, n° 12-18.890',
  juridiction: 'Cour de cassation, chambre commerciale', date: '18 juin 2013', numero: 'Pourvoi n° 12-18.890', ecli: 'ECLI:FR:CCASS:2013:CO00653',
  publication: 'Publié au Bulletin',
  officiel: 'https://www.legifrance.gouv.fr/juri/id/JURITEXT000027596641',
  faits: 'Le gérant d’une société se porte fort, envers le cocontractant de celle-ci, du respect par sa société des clauses et conditions du contrat qu’elles ont conclu. Le cocontractant l’assigne en exécution de cet engagement.',
  procedure: '- La cour d’appel d’Orléans, le 2 février 2012, rejette la demande : l’engagement serait accessoire et devrait comporter la mention manuscrite exigée par l’article 1326 ancien du Code civil, absente en l’espèce.\n- Le cocontractant forme un pourvoi.',
  moyens: 'Le cocontractant soutient que la promesse de porte-fort n’est pas soumise à l’exigence de mention manuscrite.',
  probleme: 'L’engagement de porte-fort d’exécution est-il soumis à la mention manuscrite de l’article 1326 ancien du Code civil ?',
  solution: 'Cassation. Selon l’article 1120 ancien du Code civil, **l’engagement de porte-fort constitue un engagement de faire**. L’article 1326, qui vise l’engagement de payer une somme d’argent, **ne lui est donc pas applicable**.',
  portee: '- Rupture avec l’arrêt de 2005 : le porte-fort n’est pas un engagement de payer la dette d’autrui, et le formalisme probatoire du cautionnement ne s’applique pas.\n- L’article 1326 ancien correspond aujourd’hui à l’article 1376 du Code civil ; le porte-fort est régi par l’article 1204.',
  notions: [['Engagement de faire', 'obligation d’accomplir un fait, distincte de l’obligation de payer une somme'], ['Article 1326 ancien', 'règle de preuve : mention écrite de la somme en lettres et en chiffres par celui qui s’engage']],
  sources: [['Article 1204 du Code civil, sur Légifrance', 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000032041353'], ['Article 1376 du Code civil, sur Légifrance', 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000032042411']],
  verifie: '6 décembre 2026',
});
CD.fichesArrets.push({
  ref: 'Com., 1er avr. 2014, n° 13-10.629',
  juridiction: 'Cour de cassation, chambre commerciale', date: '1er avril 2014', numero: 'Pourvoi n° 13-10.629', ecli: 'ECLI:FR:CCASS:2014:CO00344',
  publication: 'Publié au Bulletin',
  officiel: 'https://www.legifrance.gouv.fr/juri/id/JURITEXT000028826027',
  faits: 'Une société d’expertise comptable cède sa clientèle à une autre et se porte fort, pour chacun de ses associés, qu’ils s’abstiendront de toute intervention auprès de cette clientèle. L’un des associés traite ensuite des dossiers d’anciens clients.',
  procedure: '- Le cessionnaire assigne la société cédante en résolution de la cession et en dommages-intérêts.\n- La cour d’appel de Colmar, le 24 octobre 2012, rejette ses demandes : la cédante a cessé toute activité, l’associé ne s’était pas engagé personnellement et n’a pas démarché les clients.\n- Le cessionnaire forme un pourvoi.',
  moyens: 'Le cessionnaire soutient que la cédante, qui s’était portée fort de l’abstention de ses associés, est responsable de leur inexécution.',
  probleme: 'Le porte-fort est-il tenu des conséquences de l’inexécution, par le tiers, de l’engagement promis ?',
  solution: 'Cassation (article 1120 ancien du Code civil). **Le porte-fort, débiteur d’une obligation de résultat autonome**, est tenu envers le bénéficiaire des conséquences de l’inexécution de l’engagement promis. La cédante avait promis que ses associés ne travailleraient pas pour les clients cédés : elle en répond.',
  portee: '- Le porte-fort d’exécution est une obligation de résultat **autonome** : la seule inexécution par le tiers engage la responsabilité du promettant.\n- L’article 1204 du Code civil (depuis 2016) prévoit que le promettant peut être condamné à des dommages et intérêts si le tiers n’accomplit pas le fait promis.',
  notions: [['Obligation de résultat autonome', 'le promettant répond du résultat promis, indépendamment de toute faute de sa part'], ['Clause de non-concurrence (de non-réinstallation)', 'engagement de ne pas exercer auprès de la clientèle cédée']],
  sources: [['Article 1204 du Code civil, sur Légifrance', 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000032041353']],
  verifie: '6 décembre 2026',
});

/* ---------- Droit des sûretés : droit de rétention ---------- */
CD.fichesArrets.push({
  ref: 'Com., 8 mars 2023, n° 21-21.785',
  juridiction: 'Cour de cassation, chambre commerciale, financière et économique', date: '8 mars 2023', numero: 'Pourvoi n° 21-21.785', ecli: 'ECLI:FR:CCASS:2023:CO00176',
  publication: 'Inédit (non publié au Bulletin)',
  officiel: 'https://www.legifrance.gouv.fr/juri/id/JURITEXT000047304585',
  faits: 'Une société vend un moteur reconditionné, installé par un tiers sur le véhicule de l’acheteur. Après des dysfonctionnements, le vendeur fait remorquer le véhicule dans ses ateliers, avec l’accord de l’acheteur, et recherche l’origine de la panne. Estimant les désordres non imputables à son moteur, il invite l’acheteur, le 26 octobre 2015, à reprendre le véhicule après paiement des factures de remorquage et de recherche de panne. Faute de paiement, il garde le véhicule.',
  procedure: '- Le vendeur assigne l’acheteur en paiement de ces factures et de frais de gardiennage.\n- La cour d’appel de Douai, le 10 juin 2021, fait droit à ses demandes.\n- L’acheteur forme un pourvoi.',
  moyens: 'L’acheteur conteste devoir les frais de remorquage et de recherche, ainsi que des frais de gardiennage qui n’avaient pas été convenus.',
  probleme: 'Le professionnel qui retient un véhicule jusqu’au paiement de ses factures peut-il réclamer des frais de gardiennage non prévus au contrat ?',
  solution: 'Rejet. Les frais de remorquage et de recherche de panne incombaient à l’acheteur, les désordres n’étant pas imputables au vendeur. Le vendeur était donc **fondé à exercer son droit de rétention** sur le véhicule jusqu’au paiement de ces factures, et à **demander des frais de gardiennage, même s’ils n’avaient pas été contractuellement prévus**.',
  portee: '- La créance née des prestations effectuées sur la chose pendant la détention justifie la rétention (article 2286 du Code civil).\n- Le rétenteur légitime peut obtenir les frais de garde de la chose.\n- Arrêt inédit : illustration.',
  notions: [['Droit de rétention', 'droit de refuser de restituer une chose tant que la créance n’est pas payée'], ['Connexité', 'lien entre la créance et la chose retenue, qui fonde la rétention']],
  sources: [['Article 2286 du Code civil, sur Légifrance', 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000019293165']],
  verifie: '6 décembre 2026',
});
CD.fichesArrets.push({
  ref: 'Civ. 3e, 16 déc. 1998, n° 97-12.702',
  juridiction: 'Cour de cassation, troisième chambre civile', date: '16 décembre 1998', numero: 'Pourvoi n° 97-12.702',
  publication: 'Publié au Bulletin. Aucun identifiant ECLI n’est indiqué sur Légifrance.',
  officiel: 'https://www.legifrance.gouv.fr/juri/id/JURITEXT000007039293',
  faits: 'Le 20 décembre 1993, une société s’engage à vendre un château à un particulier. La convention prévoit l’entrée immédiate en jouissance, le paiement immédiat du prix et un délai jusqu’au 31 décembre 1996 pour lever l’option. L’acheteur paie le prix et entre en possession, puis fait des travaux. La société est mise en liquidation judiciaire le 7 décembre 1994. L’acheteur déclare sa créance (prix et travaux), assortie d’un droit de rétention.',
  procedure: '- La cour d’appel de Poitiers, le 10 décembre 1996, juge l’acheteur en droit d’opposer au liquidateur et aux créanciers hypothécaires un droit de rétention sur l’immeuble, reporté sur le prix de vente aux enchères.\n- Le liquidateur et un créancier hypothécaire forment un pourvoi.',
  moyens: 'Ils soutiennent que le droit de rétention, droit réel, n’est opposable au créancier hypothécaire que si le contrat qui le fait naître a été publié au service de la publicité foncière.',
  probleme: 'Le droit de rétention sur un immeuble est-il opposable aux tiers sans publicité foncière ?',
  solution: 'Rejet. **L’opposabilité du droit de rétention n’est pas subordonnée à la publicité foncière.**',
  portee: '- Le droit de rétention repose sur la détention de la chose, pas sur une inscription : il est opposable à tous, y compris au créancier hypothécaire inscrit.\n- Sa force tient à la situation de fait du rétenteur.',
  notions: [['Publicité foncière', 'publication des droits sur les immeubles pour les rendre opposables aux tiers'], ['Opposabilité', 'possibilité de faire valoir un droit à l’égard des tiers']],
  sources: [['Article 2286 du Code civil, sur Légifrance', 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000019293165']],
  verifie: '6 décembre 2026',
});
CD.fichesArrets.push({
  ref: 'Com., 3 mai 2006, n° 04-15.262',
  juridiction: 'Cour de cassation, chambre commerciale', date: '3 mai 2006', numero: 'Pourvoi n° 04-15.262',
  publication: 'Publié au Bulletin. Aucun identifiant ECLI n’est indiqué sur Légifrance.',
  officiel: 'https://www.legifrance.gouv.fr/juri/id/JURITEXT000007051313',
  faits: 'Une société loue un véhicule à un particulier, qui le confie à un garage pour réparation. Les réparations ne sont pas payées : le garagiste retient le véhicule.',
  procedure: '- Le loueur, propriétaire, assigne le garagiste en restitution et en dommages-intérêts ; le garagiste réclame le prix des réparations et des frais de gardiennage.\n- La cour d’appel de Paris, le 6 février 2004, condamne le propriétaire à payer les réparations, mais rejette la demande de frais de gardiennage : seul le locataire en serait tenu.\n- Le garagiste forme un pourvoi.',
  moyens: 'Le garagiste soutient qu’il peut réclamer au propriétaire les frais de gardiennage nés de la rétention du véhicule.',
  probleme: 'Le rétenteur peut-il réclamer au propriétaire, qui n’est pas son cocontractant, les frais de gardiennage nés de la rétention ?',
  solution: 'Cassation partielle (article 1948 du Code civil). **Le droit de rétention est un droit réel, opposable à tous, y compris aux tiers non tenus de la dette**, et peut être exercé pour toute créance qui a pris naissance à l’occasion de la chose retenue. Le garagiste pouvait donc exiger du propriétaire les frais de gardiennage, peu important que le véhicule lui ait été confié par le locataire.',
  portee: '- Opposabilité de la rétention au propriétaire non débiteur, pour les créances nées à l’occasion de la chose (connexité matérielle).\n- Le rétenteur ne peut pas, en revanche, retenir la chose pour des créances sans lien avec elle.',
  notions: [['Connexité matérielle', 'la créance est née à l’occasion de la chose retenue (réparations, frais de garde)'], ['Droit réel', 'droit portant sur une chose, opposable à tous']],
  sources: [['Article 2286 du Code civil, sur Légifrance', 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000019293165']],
  verifie: '6 décembre 2026',
});
CD.fichesArrets.push({
  ref: 'Com., 17 févr. 2021, n° 19-11.132',
  juridiction: 'Cour de cassation, chambre commerciale', date: '17 février 2021', numero: 'Pourvoi n° 19-11.132', ecli: 'ECLI:FR:CCASS:2021:CO00169',
  publication: 'Publié au Bulletin',
  officiel: 'https://www.legifrance.gouv.fr/juri/id/JURITEXT000043200291',
  faits: 'Une société verse un acompte, en 2014, à une entreprise chargée de travaux. L’entreprise apporte sur le chantier une foreuse qu’elle détient en crédit-bail, puis est placée en sauvegarde et en liquidation judiciaire sans avoir exécuté les travaux ; la foreuse reste sur le terrain. Le maître de l’ouvrage, dont la créance de restitution de l’acompte a été admise, retient la foreuse.',
  procedure: '- Le crédit-bailleur, propriétaire de la foreuse, assigne en restitution.\n- La cour d’appel de Montpellier, le 20 novembre 2018, rejette sa demande et admet la rétention jusqu’au complet paiement.\n- Le crédit-bailleur forme un pourvoi.',
  moyens: 'Le crédit-bailleur soutient que le droit de rétention ne pouvait pas lui être opposé, car il n’était pas débiteur de la créance.',
  probleme: 'Le droit de rétention fondé sur une connexité juridique peut-il être opposé au propriétaire de la chose, tiers au contrat ?',
  solution: 'Rejet. La créance de restitution de l’acompte était certaine, liquide et exigible ; la foreuse avait été placée sur le terrain pour le chantier inexécuté. La créance **résultait du contrat qui obligeait le créancier à restituer la foreuse** à son cocontractant. Le maître de l’ouvrage pouvait donc **opposer son droit de rétention au propriétaire** de la chose.',
  portee: '- La connexité juridique (créance et obligation de restituer nées du même contrat) suffit à fonder une rétention opposable au propriétaire tiers.\n- Illustration de l’article 2286, 2°, du Code civil.',
  notions: [['Connexité juridique', 'la créance impayée et l’obligation de restituer la chose naissent du même contrat'], ['Crédit-bail', 'location avec option d’achat ; le crédit-bailleur reste propriétaire']],
  sources: [['Article 2286 du Code civil, sur Légifrance', 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000019293165']],
  verifie: '6 décembre 2026',
});
CD.fichesArrets.push({
  ref: 'Com., 14 juin 2023, n° 20-19.948',
  juridiction: 'Cour de cassation, chambre commerciale, financière et économique', date: '14 juin 2023', numero: 'Pourvoi n° 20-19.948', ecli: 'ECLI:FR:CCASS:2023:CO00414',
  publication: 'Publié au Bulletin',
  officiel: 'https://www.legifrance.gouv.fr/juri/id/JURITEXT000047700740',
  faits: 'Un armateur frète à temps son navire à une société, qui le sous-frète à une autre pour transporter de la bauxite. La charte-partie principale permet à l’armateur d’exercer un droit de rétention « sur toutes marchandises » pour les sommes dues. N’ayant pas été payé par son affréteur, l’armateur fait saisir la cargaison, qui appartient au sous-affréteur.',
  procedure: '- Le sous-affréteur, qui dit avoir payé le sous-fret, demande la mainlevée des saisies.\n- La cour d’appel de Douai, le 25 juin 2020, statuant sur renvoi après cassation, l’oblige à restituer la marchandise : la clause instituerait un droit de rétention conventionnel, opposable à tous sans connexité.\n- Le sous-affréteur forme un pourvoi.',
  moyens: 'Le sous-affréteur soutient que la clause d’un contrat auquel il n’est pas partie ne peut pas lui être opposée.',
  probleme: 'Le droit de rétention conventionnel stipulé dans un contrat peut-il être exercé sur les biens d’un tiers à ce contrat ?',
  solution: 'Cassation partielle (article 1165 ancien du Code civil, effet relatif des contrats). Le droit de rétention conventionnel que le fréteur tient du contrat **ne peut être exercé que sur les biens de son cocontractant**. Il ne peut retenir la marchandise d’un tiers que s’il existe une **connexité matérielle ou juridique** entre sa créance et cette marchandise, ce que la cour d’appel n’a pas constaté.',
  portee: '- Une clause ne peut pas créer, contre un tiers, une rétention que la loi n’admet pas : contre le tiers propriétaire, il faut une connexité.\n- Limite de l’effet obligatoire du contrat (aujourd’hui article 1199 du Code civil).',
  notions: [['Effet relatif des contrats', 'un contrat ne crée d’obligations qu’entre les parties'], ['Charte-partie', 'contrat d’affrètement d’un navire']],
  sources: [['Article 2286 du Code civil, sur Légifrance', 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000019293165']],
  verifie: '6 décembre 2026',
});
CD.fichesArrets.push({
  ref: 'Civ. 1re, 7 nov. 2006, n° 05-12.429',
  juridiction: 'Cour de cassation, première chambre civile', date: '7 novembre 2006', numero: 'Pourvoi n° 05-12.429',
  publication: 'Publié au Bulletin. Aucun identifiant ECLI n’est indiqué sur Légifrance.',
  officiel: 'https://www.legifrance.gouv.fr/juri/id/JURITEXT000007053134',
  faits: 'Une coopérative agricole sèche les prunes de producteurs. Faute de paiement des frais de séchage, elle retient les pruneaux. Elle les laisse plusieurs mois à l’extérieur, sous plastique. Lors de leur récupération, les fruits sont infestés d’excréments d’insectes.',
  procedure: '- Les producteurs agissent en réparation de la perte de leur récolte.\n- La cour d’appel de Montpellier, le 22 septembre 2004, fait droit à leur demande.\n- La coopérative forme un pourvoi.',
  moyens: 'La coopérative soutient que la perte vient de la faute des producteurs, qui refusaient de payer les frais de séchage malgré une décision de justice, alors qu’ils connaissaient le caractère périssable des fruits.',
  probleme: 'Le rétenteur doit-il conserver la chose retenue, et répond-il de sa détérioration ?',
  solution: 'Rejet. **Le droit de retenir la marchandise jusqu’à complet paiement ne dispense pas le rétenteur de procéder aux diligences nécessaires à sa conservation**, avec la possibilité de réclamer au débiteur les frais exposés. La coopérative, professionnelle, ne pouvait ignorer le risque ; sa faute est la cause exclusive du dommage.',
  portee: '- Le rétenteur a une obligation de conservation de la chose ; il engage sa responsabilité s’il la néglige.\n- En contrepartie, il peut obtenir le remboursement des frais de conservation.\n- Le cours citait la chambre commerciale : il s’agit de la première chambre civile.',
  notions: [['Obligation de conservation', 'le détenteur doit garder la chose en bon état'], ['Frais de conservation', 'dépenses engagées pour conserver la chose, remboursables par le débiteur']],
  sources: [['Article 2286 du Code civil, sur Légifrance', 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000019293165']],
  verifie: '6 décembre 2026',
});

/* ---------- Droit des sûretés : gage, cession et nantissement de créances ---------- */
CD.fichesArrets.push({
  ref: 'Ass. plén., 7 déc. 2015, n° 14-18.435',
  juridiction: 'Cour de cassation, assemblée plénière', date: '7 décembre 2015', numero: 'Pourvoi n° 14-18.435', ecli: 'ECLI:FR:CCASS:2015:AP00627',
  publication: 'Publié au Bulletin',
  officiel: 'https://www.legifrance.gouv.fr/juri/id/JURITEXT000031609044',
  faits: 'Le 17 décembre 2007, une banque consent un prêt à une société, garanti par un gage sans dépossession sur un stock de marchandises, avec un pacte commissoire. Les parties choisissent expressément le gage de droit commun du Code civil (articles 2333 et suivants). La société est mise en redressement judiciaire en janvier 2009, puis en liquidation. La banque réalise son gage et revendique le stock.',
  procedure: '- Le juge-commissaire ordonne la restitution du stock à la banque.\n- Après une première cassation (Com., 19 février 2013), la cour d’appel de Paris, statuant sur renvoi le 27 février 2014, confirme : les parties pouvaient choisir le gage de droit commun.\n- Pourvoi devant l’assemblée plénière.',
  moyens: 'Le pourvoi soutient que, pour un gage sur stocks consenti à un établissement de crédit, le régime spécial du gage des stocks du Code de commerce s’impose.',
  probleme: 'Un établissement de crédit peut-il soumettre au droit commun du gage sans dépossession un gage sur stocks entrant dans le champ du gage des stocks du Code de commerce ?',
  solution: 'Cassation. S’agissant d’un gage portant sur des éléments visés à l’article L. 527-3 du Code de commerce et conclu dans le cadre d’une opération de crédit, **les parties, dont l’une est un établissement de crédit, ne peuvent pas soumettre leur contrat au droit commun** du gage de meubles sans dépossession.',
  portee: '- Ancien droit : le gage des stocks était un régime impératif pour les banques.\n- Une ordonnance du 29 janvier 2016 a ensuite permis le choix du droit commun, puis la réforme du 15 septembre 2021 a supprimé le gage des stocks du Code de commerce : le gage du Code civil s’applique.',
  notions: [['Gage sans dépossession', 'le constituant garde le bien gagé ; le gage est rendu opposable par une inscription'], ['Pacte commissoire', 'clause qui fait du créancier le propriétaire du bien gagé en cas de défaut de paiement']],
  sources: [['Article 2333 du Code civil, sur Légifrance', 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000044071473']],
  verifie: '6 décembre 2026',
});
{ const champagne = {
  juridiction: 'Cour de cassation, chambre commerciale', date: '12 janvier 2010', numero: 'Pourvoi n° 08-17.420',
  publication: 'Inédit (non publié au Bulletin). Aucun identifiant ECLI n’est indiqué sur Légifrance.',
  officiel: 'https://www.legifrance.gouv.fr/juri/id/JURITEXT000021704417',
  faits: 'En 1998, une banque ouvre une ligne de crédit à une maison de champagne, garantie par un engagement de garantie sur récoltes portant sur 800 000 bouteilles. En 2002, un stock de 6 000 hectolitres de vins clairs est substitué aux bouteilles et confié à un tiers détenteur (une société spécialisée), dans des locaux prêtés par le groupe ; des salariés du groupe sont mandatés par ce tiers pour gérer les magasins. Une autre banque obtient aussi un gage avec dépossession sur d’autres stocks. Les sociétés du groupe sont mises en redressement judiciaire en 2003.',
  procedure: '- Des tiers revendiquent les stocks ; les banques leur opposent leurs gages, dont la validité est contestée.\n- La cour d’appel de Reims, le 19 mai 2008, juge les gages valables et opposables.\n- Pourvois.',
  moyens: 'Les demandeurs soutiennent que la dépossession n’était pas effective, les biens restant dans les locaux du groupe et gérés par ses salariés, et que la société, commerçante, ne pouvait pas souscrire une garantie sur récoltes.',
  probleme: 'La dépossession est-elle effective lorsque le tiers détenteur gère le stock gagé par l’intermédiaire de salariés du constituant ? Un commerçant peut-il souscrire un engagement de garantie sur récoltes ?',
  solution: 'Rejet. Les salariés mandatés agissaient sous l’autorité exclusive du tiers détenteur : le fait de choisir comme mandataire un salarié du constituant **n’enlève rien au caractère effectif de la dépossession**, qui a été effective et continue, de sorte que le gage était opposable aux tiers. Par ailleurs, la qualité de commerçant n’empêche pas de souscrire une garantie sur récoltes dès lors que le débiteur est **producteur de vin**, notion plus large que celle de viticulteur.',
  portee: '- La tierce détention permet une dépossession effective même si les biens restent sur le site du constituant.\n- Le gage peut porter sur un stock désigné par sa quantité et remplacé en cours de contrat.\n- Arrêt inédit : illustration.',
  notions: [['Tiers détenteur (tierce détention)', 'tiers qui détient les biens gagés pour le compte du créancier'], ['Dépossession', 'le bien gagé sort du pouvoir du constituant ; elle doit être effective et continue']],
  sources: [['Article 2333 du Code civil, sur Légifrance', 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000044071473']],
  verifie: '6 décembre 2026',
};
CD.fichesArrets.push({ ref: 'Com., 12 janv. 2010, n° 08-17.420', ...champagne }, { ref: 'Cass. com., 12 janv. 2010', ...champagne }); }
CD.fichesArrets.push({
  ref: 'Com., 19 déc. 2006, n° 05-16.395',
  juridiction: 'Cour de cassation, chambre commerciale', date: '19 décembre 2006', numero: 'Pourvoi n° 05-16.395',
  publication: 'Publié au Bulletin. Aucun identifiant ECLI n’est indiqué sur Légifrance.',
  officiel: 'https://www.legifrance.gouv.fr/juri/id/JURITEXT000007054391',
  faits: 'En 1992, une société achète un centre commercial grâce à un prêt. En garantie, elle cède à la banque les loyers dus par ses locataires. En 1997, la créance de prêt est cédée à une autre banque, qui réclame les loyers à un locataire. Entre-temps, la société propriétaire a été mise en redressement judiciaire en 1995.',
  procedure: '- La cour d’appel de Paris, le 2 mars 2005, condamne le locataire à payer : la cession à titre de garantie aurait transféré la propriété des loyers dès 1992.\n- Le locataire forme un pourvoi.',
  moyens: 'Le locataire soutient que la cession, stipulée seulement à titre de garantie, n’a pas fait sortir les créances de loyers du patrimoine du propriétaire avant son redressement judiciaire.',
  probleme: 'La cession de créances consentie à titre de garantie, en dehors des cas prévus par la loi, transfère-t-elle la propriété des créances ?',
  solution: 'Cassation. **En dehors des cas prévus par la loi, l’acte par lequel un débiteur cède à son créancier, à titre de garantie, ses droits sur des créances constitue un nantissement de créance.** La propriété n’est donc pas transférée.',
  portee: '- Ancien droit : la cession fiduciaire de créance de droit commun était requalifiée en nantissement ; seule la cession Dailly permettait une cession en garantie.\n- Solution dépassée : l’article 2373 du Code civil, depuis la réforme du 15 septembre 2021, permet de céder la propriété d’une créance à titre de garantie.',
  notions: [['Cession de créance à titre de garantie', 'transfert de la créance au créancier pour garantir sa dette'], ['Nantissement de créance', 'affectation d’une créance en garantie, sans transfert de propriété']],
  sources: [['Article 2373 du Code civil, sur Légifrance', 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000044071516']],
  verifie: '6 décembre 2026',
});
CD.fichesArrets.push({
  ref: 'Com., 26 mai 2010, n° 09-13.388',
  juridiction: 'Cour de cassation, chambre commerciale', date: '26 mai 2010', numero: 'Pourvoi n° 09-13.388',
  publication: 'Publié au Bulletin. Aucun identifiant ECLI n’est indiqué sur Légifrance.',
  officiel: 'https://www.legifrance.gouv.fr/juri/id/JURITEXT000022279601',
  faits: 'Un prêteur finance l’achat d’un immeuble et obtient en garantie, outre un privilège et une hypothèque, la cession des loyers dus au propriétaire emprunteur. La cession est signifiée à un locataire, qui paie ses loyers directement au prêteur jusqu’au redressement judiciaire du propriétaire, ouvert le 30 septembre 1999. Ensuite, les loyers sont versés au mandataire de la procédure.',
  procedure: '- Le prêteur assigne le mandataire en responsabilité pour ne pas lui avoir reversé les loyers.\n- La cour d’appel rejette sa demande : la cession de loyers ne serait qu’une modalité de remboursement, ni sûreté ni privilège, et les loyers échus après le jugement d’ouverture relèveraient de la procédure.\n- Le prêteur forme un pourvoi.',
  moyens: 'Le prêteur soutient qu’il bénéficiait d’une sûreté sur les loyers, opposable à la procédure collective.',
  probleme: 'Le créancier à qui des loyers ont été cédés en garantie, cession signifiée au locataire, peut-il percevoir les loyers échus après l’ouverture de la procédure collective du propriétaire ?',
  solution: 'Cassation (articles 1690, 2071, 2073 et 2075 anciens du Code civil). La cession des loyers en garantie, signifiée au locataire selon l’article 1690, conférait au prêteur **la qualité de créancier nanti**, avec un **droit de rétention**. La cour d’appel, qui ne l’a pas reconnu, n’a pas tiré les conséquences de ses constatations.',
  portee: '- Confirme la requalification de la cession civile en garantie en nantissement, mais en reconnaît l’efficacité : le créancier nanti dont le droit a été signifié conserve son droit sur les loyers.\n- Depuis 2006 puis 2021, le nantissement de créance (articles 2355 et suivants, notamment 2363) et la cession en garantie (article 2373) sont prévus par le Code civil.',
  notions: [['Créancier nanti', 'créancier bénéficiaire d’un nantissement'], ['Signification (article 1690 ancien)', 'formalité qui rend la cession opposable au débiteur cédé']],
  sources: [['Article 2363 du Code civil, sur Légifrance', 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000044071494']],
  verifie: '6 décembre 2026',
});
CD.fichesArrets.push({
  ref: 'Com., 6 févr. 2007, n° 05-16.649',
  juridiction: 'Cour de cassation, chambre commerciale', date: '6 février 2007', numero: 'Pourvoi n° 05-16.649',
  publication: 'Inédit (non publié au Bulletin). Aucun identifiant ECLI n’est indiqué sur Légifrance.',
  officiel: 'https://www.legifrance.gouv.fr/juri/id/JURITEXT000007506730',
  faits: 'Des époux ont un compte joint et des sous-comptes dans une banque. Plusieurs sous-comptes étant débiteurs, le mari nantit en 1996 au profit de la banque le solde créditeur de son compte, à hauteur de 1 300 000 dollars, et autorise la banque à compenser les soldes débiteurs. Les sommes doivent être transférées sur un compte interne de la banque, qui peut les prélever à tout moment si le dollar atteint un certain cours. La banque compense le 2 janvier 1997.',
  procedure: '- En 2001, la banque clôture des comptes et assigne les époux en paiement ; ceux-ci contestent la compensation.\n- La cour d’appel de Paris, le 20 mai 2005, rejette leur demande d’annulation de la compensation.\n- Les époux forment un pourvoi.',
  moyens: 'Les époux demandent l’annulation de la compensation et la restitution des sommes nanties ; l’épouse invoque aussi l’inopposabilité du nantissement à son égard.',
  probleme: 'Quelle est la nature de la garantie portant sur des sommes d’argent transférées à la banque, qui peut les prélever à tout moment ?',
  solution: 'Rejet. L’acte autorisait la banque, sans autorisation préalable, à prélever les sommes nanties ; la cour d’appel en a déduit que la **propriété des sommes avait été transférée** à la banque. Le nantissement portait ainsi sur un **gage-espèces**, et non sur une créance de restitution. Le nantissement ne faisait que garantir une dette dont les époux étaient déjà débiteurs, sans engagement personnel nouveau.',
  portee: '- Reconnaissance de la remise de sommes d’argent en garantie, avec transfert de propriété, avant sa consécration légale.\n- Aujourd’hui : cession de somme d’argent à titre de garantie, articles 2374 et suivants du Code civil.\n- Arrêt inédit : illustration.',
  notions: [['Gage-espèces', 'remise d’une somme d’argent au créancier en garantie ; la somme devient sa propriété, à charge de restituer l’excédent'], ['Compensation', 'extinction de dettes réciproques']],
  sources: [['Article 2374 du Code civil, sur Légifrance', 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000044071541']],
  verifie: '6 décembre 2026',
});
CD.fichesArrets.push({
  ref: 'Com., 16 oct. 2007, n° 06-14.675',
  juridiction: 'Cour de cassation, chambre commerciale', date: '16 octobre 2007', numero: 'Pourvoi n° 06-14.675',
  publication: 'Publié au Bulletin. Aucun identifiant ECLI n’est indiqué sur Légifrance.',
  officiel: 'https://www.legifrance.gouv.fr/juri/id/JURITEXT000017918318',
  faits: 'Une société cède à une banque, selon les modalités de la cession Dailly (articles L. 313-23 et suivants du Code monétaire et financier), une créance professionnelle sur une SCI. Le bordereau ne mentionne pas qu’il est soumis à ces articles. Le 3 février 2003, la SCI déclare accepter la cession.',
  procedure: '- La banque assigne la SCI en paiement ; la SCI invoque l’irrégularité du bordereau.\n- La cour d’appel de Metz, le 8 février 2006, la condamne à payer : en se reconnaissant débitrice, elle aurait renoncé à contester la créance.\n- La SCI forme un pourvoi.',
  moyens: 'La SCI soutient que, le bordereau étant irrégulier, son engagement ne vaut pas acceptation Dailly et qu’elle peut opposer ses exceptions.',
  probleme: 'L’engagement de payer du débiteur cédé vaut-il acceptation de la cession Dailly lorsque le bordereau est irrégulier ?',
  solution: 'Cassation partielle. En présence d’un **bordereau irrégulier**, l’engagement de payer du débiteur cédé **ne vaut pas acceptation** de la cession au sens de l’article L. 313-29 du Code monétaire et financier. Le débiteur cédé peut donc **opposer au cessionnaire les exceptions tirées de ses rapports personnels avec le cédant**.',
  portee: '- Les avantages de la cession Dailly, notamment l’inopposabilité des exceptions après acceptation, supposent un bordereau régulier.\n- Le cours indiquait que le bordereau irrégulier pouvait valoir cession civile : ce n’est pas ce que juge cet arrêt, et le résumé a été corrigé.',
  notions: [['Bordereau Dailly', 'acte qui réalise la cession de créances professionnelles à un établissement de crédit ; ses mentions sont obligatoires'], ['Acceptation', 'engagement du débiteur cédé de payer directement le cessionnaire, qui le prive de ses exceptions']],
  sources: [],
  verifie: '6 décembre 2026',
});
CD.fichesArrets.push({
  ref: 'Com., 22 janv. 2020, n° 18-21.647',
  juridiction: 'Cour de cassation, chambre commerciale', date: '22 janvier 2020', numero: 'Pourvoi n° 18-21.647', ecli: 'ECLI:FR:CCASS:2020:CO00052',
  publication: 'Publié au Bulletin',
  officiel: 'https://www.legifrance.gouv.fr/juri/id/JURITEXT000041490557',
  faits: 'Le 27 juillet 2016, une banque consent un prêt à une société, garanti par un nantissement des comptes bancaires de celle-ci dans ses livres, avec un différé de remboursement. La société est mise en redressement judiciaire le 1er août 2017. L’administrateur demande le virement des fonds vers une autre banque ; la banque refuse et isole environ 1 175 000 euros sur un sous-compte « fonds bloqués », en invoquant une clause lui permettant de « séquestrer » les fonds.',
  procedure: '- En référé, la cour d’appel de Paris, le 21 juin 2018, enjoint à la banque de libérer les fonds et d’exécuter les virements.\n- La banque forme un pourvoi.',
  moyens: 'La banque soutient que le nantissement de compte, qui porte sur le solde, lui permettait de bloquer les fonds (article 2360 du Code civil).',
  probleme: 'Le banquier bénéficiaire d’un nantissement de compte peut-il bloquer les fonds du débiteur après l’ouverture de son redressement judiciaire ?',
  solution: 'Rejet. Les règles des procédures collectives sont d’ordre public. La clause qui permet au prêteur de « séquestrer » les fonds, **alors qu’aucune échéance n’est impayée ni aucune créance exigible**, revient à prélever une partie du capital par compensation et **opère comme une résiliation unilatérale du prêt**, contraire à l’article L. 622-13 du Code de commerce.',
  portee: '- Le nantissement de compte ne permet pas de geler la trésorerie de l’entreprise pendant la période d’observation.\n- L’article 2360 du Code civil fixe l’assiette de la garantie (le solde au jour de la réalisation) ; il ne prime pas sur le droit des procédures collectives.',
  notions: [['Nantissement de compte', 'nantissement portant sur le solde d’un compte bancaire'], ['Période d’observation', 'phase du redressement pendant laquelle l’activité continue et les contrats en cours se poursuivent']],
  sources: [['Article 2360 du Code civil, sur Légifrance', 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006448968']],
  verifie: '6 décembre 2026',
});

/* ---------- Droit international privé : champ du règlement Bruxelles I bis et matières contractuelle / délictuelle ---------- */
{
const cj = (celex, x) => CD.fichesArrets.push({ question: 1, officiel: 'https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:' + celex, verifie: '6 décembre 2026', sources: [], ...x });
cj('62022CJ0098', {
  ref: 'CJUE, 22 déc. 2022, Eurelec et Scabel, C-98/22',
  juridiction: 'Cour de justice de l’Union européenne', date: '22 décembre 2022', numero: 'Affaire C-98/22', publication: 'Arrêt rendu sur renvoi préjudiciel d’une juridiction française',
  faits: 'Le ministre français de l’Économie reproche à deux sociétés établies en Belgique, Eurelec Trading et Scabel, des pratiques restrictives de concurrence à l’égard de fournisseurs établis en France. Il agit contre elles sur le fondement du livre VI du Code de commerce, pour faire reconnaître, sanctionner et cesser ces pratiques.',
  procedure: '- Les sociétés contestent la compétence des juridictions françaises.\n- La juridiction française saisie interroge la Cour de justice sur l’interprétation de l’article 1er, paragraphe 1, du règlement Bruxelles I bis (n° 1215/2012).',
  moyens: 'L’action d’une autorité publique d’un État membre contre des sociétés établies dans un autre État membre, pour faire cesser et sanctionner des pratiques restrictives de concurrence, relève-t-elle de la « matière civile et commerciale » ?',
  probleme: 'L’action du ministre de l’Économie contre des pratiques restrictives de concurrence entre-t-elle dans le champ du règlement Bruxelles I bis ?',
  solution: 'La notion de « matière civile et commerciale » **n’inclut pas** l’action d’une autorité publique d’un État membre contre des sociétés établies dans un autre État membre, aux fins de faire reconnaître, sanctionner et cesser des pratiques restrictives de concurrence, **lorsque cette autorité exerce des pouvoirs d’agir en justice ou des pouvoirs d’enquête exorbitants** par rapport aux règles applicables entre particuliers.',
  portee: '- La seule présence d’une autorité publique ne suffit pas à exclure le règlement : ce sont les pouvoirs exorbitants qui comptent (comparer avec Movic, 16 juillet 2020, C-73/19).\n- Hors du règlement, le juge français applique ses règles de compétence de droit commun.',
  notions: [['Matière civile et commerciale', 'notion autonome du droit de l’Union qui délimite le champ du règlement'], ['Acta jure imperii', 'actes accomplis dans l’exercice de la puissance publique, exclus du règlement']],
});
cj('61987CJ0189', {
  ref: 'CJCE, 27 sept. 1988, Kalfelis, 189/87',
  juridiction: 'Cour de justice des Communautés européennes, cinquième chambre', date: '27 septembre 1988', numero: 'Affaire 189/87', publication: 'Arrêt rendu sur renvoi préjudiciel du Bundesgerichtshof (Allemagne)',
  faits: 'De 1980 à 1981, un particulier réalise des opérations de bourse sur l’argent-métal avec une banque établie au Luxembourg, par l’intermédiaire de sa société mère de Francfort et d’un fondé de pouvoir de celle-ci. Les opérations à terme se soldent par une perte totale. Il assigne les trois défendeurs en Allemagne, comme codébiteurs solidaires, en invoquant à la fois la responsabilité contractuelle, la responsabilité délictuelle et l’enrichissement sans cause.',
  procedure: '- Le Bundesgerichtshof interroge la Cour de justice sur les articles 5, point 3, et 6, point 1, de la Convention de Bruxelles du 27 septembre 1968.',
  moyens: 'Quelles conditions la pluralité de défendeurs (article 6, point 1) exige-t-elle ? Qu’est-ce que la matière délictuelle (article 5, point 3), et le juge compétent à ce titre peut-il connaître des fondements non délictuels de la même demande ?',
  probleme: 'Comment définir la matière délictuelle au sens de la Convention de Bruxelles, et jusqu’où s’étend la compétence du juge du délit ?',
  solution: '- Pour appliquer l’article 6, point 1, il doit exister entre les demandes contre les différents défendeurs **un lien de connexité** tel qu’il y a intérêt à les juger ensemble, afin d’éviter des solutions inconciliables.\n- La matière délictuelle est une **notion autonome** qui comprend **toute demande visant à mettre en jeu la responsabilité d’un défendeur et qui ne se rattache pas à la matière contractuelle**.\n- Le tribunal compétent pour l’élément délictuel d’une demande **n’est pas compétent pour ses autres éléments** reposant sur des fondements non délictuels.',
  portee: '- Définition négative et large de la matière délictuelle : on cherche d’abord le contrat, le délit recueille le reste.\n- Le prix à payer est le morcellement possible du litige.\n- La condition de connexité figure aujourd’hui à l’article 8, point 1, du règlement Bruxelles I bis.',
  notions: [['Notion autonome', 'notion définie par la Cour de justice, indépendamment des droits nationaux'], ['Pluralité de défendeurs', 'option de compétence permettant d’attraire plusieurs défendeurs devant le juge du domicile de l’un d’eux']],
});
cj('61991CJ0026', {
  ref: 'CJCE, 17 juin 1992, Jakob Handte, C-26/91',
  juridiction: 'Cour de justice des Communautés européennes', date: '17 juin 1992', numero: 'Affaire C-26/91', publication: 'Arrêt rendu sur renvoi préjudiciel de la Cour de cassation française (arrêt du 8 janvier 1991)',
  faits: 'En 1984 et 1985, une société française achète à une société suisse deux machines à polir les métaux. Elle y fait ajouter un système d’aspiration fabriqué par une société allemande, mais vendu et installé par une société française du même groupe. L’installation se révèle non conforme et impropre à son usage.',
  procedure: '- En 1987, l’acheteuse assigne notamment le fabricant allemand devant un tribunal français.\n- Saisie de la question de compétence, la Cour de cassation interroge la Cour de justice sur l’article 5, point 1, de la Convention de Bruxelles.',
  moyens: 'L’action du sous-acquéreur contre le fabricant, qui n’est pas le vendeur, en raison des défauts de la chose, relève-t-elle de la « matière contractuelle » ?',
  probleme: 'L’action du sous-acquéreur contre le fabricant relève-t-elle de la matière contractuelle au sens de la Convention de Bruxelles ?',
  solution: 'L’article 5, point 1, **ne s’applique pas** au litige entre le sous-acquéreur d’une chose et le fabricant, qui n’est pas le vendeur, au sujet des défauts de la chose ou de son impropriété à l’usage. La matière contractuelle suppose **un engagement librement assumé d’une partie envers une autre**, qui fait défaut ici.',
  portee: '- La qualification française (action contractuelle directe dans les chaînes de contrats) est écartée au profit d’une notion autonome.\n- L’arrêt protège la prévisibilité pour le fabricant, qui ne sait pas toujours à qui son produit sera revendu.\n- Le critère de l’engagement librement assumé reste central (voir Refcomp, 2013 ; Feniks, 2018).',
  notions: [['Engagement librement assumé', 'critère de la matière contractuelle en droit de l’Union'], ['Sous-acquéreur', 'personne qui a acheté la chose à un acheteur intermédiaire']],
});
cj('62012CJ0548', {
  ref: 'CJUE, 13 mars 2014, Brogsitter, C-548/12',
  juridiction: 'Cour de justice de l’Union européenne, septième chambre', date: '13 mars 2014', numero: 'Affaire C-548/12', publication: 'Arrêt rendu sur renvoi préjudiciel d’une juridiction allemande',
  faits: 'Un vendeur de montres établi en Allemagne charge un maître horloger, établi en France, et sa société de développer des mouvements d’horlogerie. L’horloger et sa société développent en parallèle d’autres mouvements, qu’ils vendent pour leur propre compte. Le vendeur agit en Allemagne en invoquant la concurrence déloyale et la responsabilité délictuelle du droit allemand.',
  procedure: '- La juridiction allemande saisie interroge la Cour de justice sur l’article 5, point 1, du règlement Bruxelles I (n° 44/2001).',
  moyens: 'Des actions en responsabilité qualifiées de délictuelles en droit national relèvent-elles de la matière contractuelle lorsque les parties sont liées par un contrat ?',
  probleme: 'Une action fondée sur un délit en droit national peut-elle relever de la matière contractuelle au sens du règlement ?',
  solution: 'Ces actions relèvent de la **matière contractuelle** si le comportement reproché **peut être considéré comme un manquement aux obligations contractuelles**, telles qu’elles peuvent être déterminées compte tenu de l’objet du contrat.',
  portee: '- L’existence d’un contrat ne suffit pas : il faut que l’interprétation du contrat soit indispensable pour juger si le comportement est licite.\n- Le demandeur ne peut pas échapper au juge du contrat en changeant de fondement.\n- La formule, jugée très large, a été précisée par l’arrêt Wikingerhof (2020).',
  notions: [['Matière contractuelle', 'notion autonome : obligation librement assumée d’une partie envers une autre'], ['Requalification', 'le juge retient la qualification européenne, pas celle du droit national']],
});
cj('62019CJ0059', {
  ref: 'CJUE, gr. ch., 24 nov. 2020, Wikingerhof c. Booking.com, C-59/19',
  juridiction: 'Cour de justice de l’Union européenne, grande chambre', date: '24 novembre 2020', numero: 'Affaire C-59/19', publication: 'Arrêt rendu sur renvoi préjudiciel d’une juridiction allemande',
  faits: 'Un hôtel allemand est lié par contrat à la plateforme néerlandaise Booking.com. Il soutient avoir dû accepter des modifications des conditions générales et certaines pratiques en raison de la position dominante de la plateforme. Il demande en Allemagne la cessation de ces pratiques, qu’il qualifie d’abus de position dominante.',
  procedure: '- La juridiction allemande saisie interroge la Cour de justice sur l’article 7, point 2, du règlement Bruxelles I bis.',
  moyens: 'Une action en cessation de pratiques mises en œuvre dans le cadre d’un contrat, fondée sur un abus de position dominante, relève-t-elle de la matière délictuelle ?',
  probleme: 'L’action fondée sur le droit de la concurrence entre cocontractants relève-t-elle de la matière délictuelle ?',
  solution: 'L’article 7, point 2, **s’applique** à une action visant à faire cesser des agissements mis en œuvre dans le cadre de la relation contractuelle, fondée sur une allégation d’**abus de position dominante** en violation du droit de la concurrence.',
  portee: '- La grande chambre précise Brogsitter : on regarde l’obligation invoquée comme fondement de la demande. L’interdiction d’abuser d’une position dominante vient de la loi, indépendamment du contrat, dont l’interprétation n’est pas indispensable.\n- Le demandeur retrouve un vrai choix de fondement.\n- La validité d’une clause attributive pose une question distincte (CDC Hydrogen Peroxide, 2015).',
  notions: [['Abus de position dominante', 'exploitation abusive par une entreprise de sa puissance sur un marché'], ['Matière délictuelle', 'toute demande qui met en jeu la responsabilité du défendeur et ne relève pas de la matière contractuelle']],
});
cj('61976CJ0021', {
  ref: 'CJCE, 30 nov. 1976, Mines de potasse d’Alsace (Bier), 21/76',
  juridiction: 'Cour de justice des Communautés européennes', date: '30 novembre 1976', numero: 'Affaire 21/76', publication: 'Arrêt rendu sur renvoi préjudiciel du Gerechtshof de La Haye (Pays-Bas)',
  faits: 'Une entreprise horticole néerlandaise et une fondation pour la qualité de l’eau du Rhin agissent contre les Mines de potasse d’Alsace, établies à Mulhouse. Elles leur reprochent de rejeter dans le Rhin des déchets salins, qui polluent l’eau utilisée pour irriguer les cultures aux Pays-Bas.',
  procedure: '- Le litige porte sur la compétence des juridictions néerlandaises.\n- Le Gerechtshof de La Haye interroge la Cour de justice sur l’article 5, point 3, de la Convention de Bruxelles.',
  moyens: 'Lorsque le fait générateur et le dommage se situent dans des États différents, que désigne le « lieu où le fait dommageable s’est produit » ?',
  probleme: 'En cas de délit complexe, quel juge est compétent au titre du lieu du fait dommageable ?',
  solution: 'L’expression vise **à la fois le lieu où le dommage est survenu et le lieu de l’événement causal**. Le défendeur peut être attrait, **au choix du demandeur**, devant le tribunal de l’un ou l’autre de ces lieux.',
  portee: '- Point de départ de toute la jurisprudence sur les délits « à distance ».\n- Les deux lieux ont un lien étroit avec le litige, notamment pour la preuve.\n- Retenir le seul événement causal aurait souvent ramené au domicile du défendeur et privé la règle d’utilité. La solution vaut sous l’article 7, point 2, du règlement Bruxelles I bis.',
  notions: [['Délit complexe', 'délit dont le fait générateur et le dommage se situent dans des États différents'], ['Option de compétence', 'choix laissé au demandeur entre plusieurs juges']],
});
cj('61993CJ0068', {
  ref: 'CJCE, 7 mars 1995, Fiona Shevill, C-68/93',
  juridiction: 'Cour de justice des Communautés européennes', date: '7 mars 1995', numero: 'Affaire C-68/93', publication: 'Arrêt rendu sur renvoi préjudiciel de la House of Lords (Royaume-Uni)',
  faits: 'Un journal français publie un article laissant entendre qu’une personne domiciliée en Angleterre et plusieurs sociétés de change participent à un réseau de blanchiment. La quasi-totalité des exemplaires est vendue en France, quelques centaines en Angleterre. Les intéressés agissent en diffamation en Angleterre contre l’éditeur.',
  procedure: '- La House of Lords interroge la Cour de justice sur l’article 5, point 3, de la Convention de Bruxelles.',
  moyens: 'Où se situe le « lieu où le fait dommageable s’est produit » en cas de diffamation par un article de presse diffusé dans plusieurs États ?',
  probleme: 'Quels juges peuvent connaître d’une action en diffamation contre un éditeur dont la publication est diffusée dans plusieurs États, et pour quel dommage ?',
  solution: 'La victime peut agir contre l’éditeur soit devant les juridictions de l’État **d’établissement de l’éditeur**, compétentes pour **l’intégralité** du dommage, soit devant les juridictions de **chaque État où la publication a été diffusée** et où elle dit avoir subi une atteinte à sa réputation, compétentes pour **le seul dommage causé dans cet État**.',
  portee: '- C’est la « théorie de la mosaïque » : le juge local est bien placé pour apprécier l’atteinte locale.\n- Le morcellement est compensé par la possibilité de tout demander au juge de l’éditeur.\n- Adaptée à Internet par eDate (2011), qui ajoute le juge du centre des intérêts de la victime.',
  notions: [['Théorie de la mosaïque', 'chaque juge du lieu de diffusion ne répare que le dommage subi sur son territoire'], ['Événement causal', 'ici, le lieu d’établissement de l’éditeur']],
});
}

/* ---------- DIP : lieu du fait dommageable (préjudices immatériels et financiers) ---------- */
{
const cj = (celex, x) => CD.fichesArrets.push({ question: 1, officiel: 'https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:' + celex, verifie: '6 décembre 2026', sources: [], ...x });
cj('62009CJ0509', {
  ref: 'CJUE, gr. ch., 25 oct. 2011, eDate Advertising et Martinez, C-509/09 et C-161/10',
  juridiction: 'Cour de justice de l’Union européenne, grande chambre', date: '25 octobre 2011', numero: 'Affaires jointes C-509/09 et C-161/10', publication: 'Arrêt rendu sur deux renvois préjudiciels, l’un allemand, l’autre français',
  faits: '- Affaire eDate : un homme domicilié en Allemagne, condamné en 1993 pour meurtre puis libéré en 2008, se plaint qu’un portail Internet exploité par une société établie en Autriche ait laissé en ligne, jusqu’en 2007, une information le citant nommément.\n- Affaire Martinez : un acteur français et son père se plaignent d’un article mis en ligne par un journal britannique sur la vie privée de l’acteur.',
  procedure: '- Les juridictions saisies, allemande et française, interrogent la Cour de justice sur l’article 5, point 3, du règlement Bruxelles I et, dans l’affaire eDate, sur l’article 3 de la directive « commerce électronique » (2000/31).',
  moyens: 'En cas d’atteinte aux droits de la personnalité par un contenu en ligne, quelles juridictions sont compétentes au titre du lieu du fait dommageable ? La directive impose-t-elle une règle de conflit de lois ?',
  probleme: 'Comment localiser le dommage causé par une publication sur Internet portant atteinte aux droits de la personnalité ?',
  solution: '- La victime peut agir **pour l’intégralité du dommage** soit devant les juridictions de l’État **d’établissement de l’émetteur** des contenus, soit devant celles de l’État où se trouve **le centre de ses intérêts**.\n- Elle peut aussi agir devant les juridictions de **chaque État où le contenu est ou a été accessible**, pour le **seul dommage causé dans cet État**.\n- L’article 3 de la directive n’impose pas de règle spécifique de conflit de lois, mais le prestataire ne doit pas être soumis à des exigences plus strictes que celles du droit de son État d’établissement (domaine coordonné, sous réserve des dérogations).',
  portee: '- Nouveauté : le for du centre des intérêts de la victime, en général sa résidence habituelle, justifié par la diffusion mondiale des contenus en ligne.\n- La solution de Shevill est conservée pour les autres juges.\n- Les actions en rectification ou suppression d’un contenu relèvent des seuls juges compétents pour l’intégralité du dommage (Bolagsupplysningen, 2017).',
  notions: [['Centre des intérêts', 'lieu où la victime a l’essentiel de ses attaches, en général sa résidence habituelle'], ['Droits de la personnalité', 'droits protégeant la vie privée, l’honneur, l’image']],
});
cj('61993CJ0364', {
  ref: 'CJCE, 19 sept. 1995, Marinari, C-364/93',
  juridiction: 'Cour de justice des Communautés européennes', date: '19 septembre 1995', numero: 'Affaire C-364/93', publication: 'Arrêt rendu sur renvoi préjudiciel de la Corte suprema di cassazione (Italie)',
  faits: 'Un Italien dépose des billets à ordre auprès d’une banque en Angleterre. La banque, soupçonnant une origine frauduleuse, alerte la police : il est arrêté et les titres sont saisis. De retour en Italie, il demande réparation à la banque devant le juge italien, notamment pour le préjudice qu’il dit y avoir subi.',
  procedure: '- La Corte suprema di cassazione interroge la Cour de justice sur l’article 5, point 3, de la Convention de Bruxelles.',
  moyens: 'Le « lieu où le fait dommageable s’est produit » comprend-il le lieu où la victime subit un préjudice patrimonial consécutif à un dommage initial survenu dans un autre État ?',
  probleme: 'La victime peut-elle saisir le juge du lieu où elle ressent les conséquences financières d’un dommage subi ailleurs ?',
  solution: 'Non. La notion **ne vise pas le lieu où la victime prétend avoir subi un préjudice patrimonial consécutif** à un dommage initial survenu et subi par elle dans un autre État contractant.',
  portee: '- L’arrêt fixe une limite à Bier : seul compte le lieu du dommage initial, pas celui de ses répercussions.\n- Sans cette limite, la victime pourrait presque toujours agir chez elle, ce qui viderait la règle du domicile du défendeur.',
  notions: [['Dommage initial', 'atteinte directe subie par la victime'], ['Préjudice consécutif (par ricochet)', 'conséquences financières de ce dommage, ressenties ailleurs']],
});
cj('62002CJ0168', {
  ref: 'CJCE, 10 juin 2004, Kronhofer, C-168/02',
  juridiction: 'Cour de justice des Communautés européennes, deuxième chambre', date: '10 juin 2004', numero: 'Affaire C-168/02', publication: 'Arrêt rendu sur renvoi préjudiciel d’une juridiction autrichienne',
  faits: 'Un Autrichien est incité par téléphone, par des conseillers en placement établis en Allemagne, à acheter des options d’achat sur actions, sans être averti des risques. En 1997, il vire 82 500 dollars sur un compte de placement en Allemagne, utilisé pour des options très spéculatives à la Bourse de Londres. Il en perd une grande partie.',
  procedure: '- Il demande réparation devant le Landesgericht Feldkirch (Autriche), en invoquant la responsabilité délictuelle des défendeurs.\n- La juridiction autrichienne saisie du litige interroge la Cour de justice sur l’article 5, point 3, de la Convention de Bruxelles.',
  moyens: 'Le lieu du fait dommageable peut-il être celui du domicile de la victime, où se trouve le centre de son patrimoine ?',
  probleme: 'Le préjudice financier permet-il de saisir le juge du domicile de la victime, en tant que centre de son patrimoine ?',
  solution: 'Non. L’expression « lieu où le fait dommageable s’est produit » **ne vise pas le lieu du domicile du demandeur où serait localisé « le centre de son patrimoine »**, au seul motif qu’il y aurait subi un préjudice financier résultant de la perte d’éléments de son patrimoine intervenue et subie dans un autre État.',
  portee: '- Confirmation de Marinari en matière de placements financiers.\n- On peut regretter que le démarchage subi au domicile n’ait pas pesé davantage.\n- La jurisprudence a ensuite assoupli la solution (Kolassa, 2015 ; Löber, 2018).',
  notions: [['Centre du patrimoine', 'lieu où la victime gère l’essentiel de ses biens, en principe son domicile'], ['Préjudice purement financier', 'perte d’argent sans atteinte à une personne ou à un bien matériel']],
});
cj('62013CJ0375', {
  ref: 'CJUE, 28 janv. 2015, Kolassa, C-375/13',
  juridiction: 'Cour de justice de l’Union européenne, quatrième chambre', date: '28 janvier 2015', numero: 'Affaire C-375/13', publication: 'Arrêt rendu sur renvoi préjudiciel du Handelsgericht Wien (Autriche)',
  faits: 'Un consommateur autrichien investit, par l’intermédiaire d’une banque autrichienne, environ 68 000 euros dans des certificats émis par Barclays Bank, banque britannique. Le prospectus de base a été diffusé en Autriche à la demande de l’émetteur. La valeur des certificats s’effondre ; l’investisseur reproche à l’émetteur un prospectus et une information défaillants.',
  procedure: '- Il agit contre Barclays Bank devant le Handelsgericht Wien, qui interroge la Cour de justice sur les articles 15, 5, point 1, et 5, point 3, du règlement Bruxelles I.',
  moyens: 'L’investisseur peut-il invoquer les règles protectrices du consommateur, la matière contractuelle ou la matière délictuelle contre l’émetteur, avec lequel il n’a pas conclu de contrat ?',
  probleme: 'Devant quel juge l’acquéreur d’un titre peut-il agir contre l’émetteur, avec lequel il n’a pas de lien contractuel direct ?',
  solution: '- Sans contrat conclu avec l’émetteur, le consommateur **ne peut pas invoquer** la compétence protectrice des consommateurs (article 15), ni la **matière contractuelle** (article 5, point 1), faute d’obligation librement assumée par l’émetteur envers lui.\n- L’action relève de la **matière délictuelle** (article 5, point 3). Les juridictions du domicile du demandeur sont compétentes, au titre de la matérialisation du dommage, **notamment lorsque le dommage se réalise directement sur un compte bancaire du demandeur** auprès d’une banque établie dans leur ressort.\n- Au stade de la compétence, le juge n’a pas à procéder à une administration détaillée de la preuve des faits qui commandent aussi le fond.',
  portee: '- Assouplissement de Kronhofer : l’émetteur qui diffuse son prospectus dans un autre État doit s’attendre à y être assigné.\n- La Cour a ensuite précisé que le compte bancaire seul ne suffit pas (Universal Music, 2016 ; Löber, 2018 ; BP, 2021).',
  notions: [['Matérialisation du dommage', 'lieu où le dommage se produit, l’un des deux lieux de l’option Bier'], ['Prospectus', 'document d’information obligatoire lors d’une offre de titres au public']],
});
cj('62017CJ0304', {
  ref: 'CJUE, 12 sept. 2018, Löber, C-304/17',
  juridiction: 'Cour de justice de l’Union européenne, première chambre', date: '12 septembre 2018', numero: 'Affaire C-304/17', publication: 'Arrêt rendu sur renvoi préjudiciel de l’Oberster Gerichtshof (Autriche)',
  faits: 'Barclays Bank émet des certificats souscrits par des investisseurs institutionnels puis revendus sur le marché secondaire, notamment à des consommateurs autrichiens. Le prospectus a été notifié à l’autorité autrichienne compétente. Une investisseuse domiciliée en Autriche en achète ; tous les paiements partent de ses comptes autrichiens. Elle met en cause le prospectus.',
  procedure: '- L’investisseuse agit en Autriche contre l’émetteur. L’Oberster Gerichtshof interroge la Cour de justice sur l’article 5, point 3, du règlement Bruxelles I.',
  moyens: 'Le juge du domicile de l’investisseur est-il compétent, au titre du lieu du dommage, lorsque le préjudice se réalise sur son compte bancaire ?',
  probleme: 'À quelles conditions le juge du domicile de l’investisseur est-il compétent pour l’action en responsabilité du fait du prospectus ?',
  solution: 'Les juridictions du domicile de l’investisseur sont compétentes, en tant que juridictions du lieu du fait dommageable, lorsque le dommage consiste en un préjudice financier **se réalisant directement sur un compte bancaire** de l’investisseur dans leur ressort **et que les autres circonstances particulières** de la situation concourent aussi à leur attribuer compétence.',
  portee: '- Le compte bancaire seul ne suffit pas (Universal Music, 2016) : il faut un faisceau d’indices.\n- Ici, tout était autrichien : domicile, comptes, banques, marché secondaire, prospectus notifié en Autriche.',
  notions: [['Marché secondaire', 'marché où les titres déjà émis sont revendus entre investisseurs'], ['Faisceau d’indices', 'ensemble d’éléments concordants qui justifient la compétence']],
});
cj('62019CJ0709', {
  ref: 'CJUE, 12 mai 2021, Vereniging van Effectenbezitters c. BP, C-709/19',
  juridiction: 'Cour de justice de l’Union européenne, première chambre', date: '12 mai 2021', numero: 'Affaire C-709/19', publication: 'Arrêt rendu sur renvoi préjudiciel du Hoge Raad der Nederlanden (Pays-Bas)',
  faits: 'Le 20 avril 2010, la plateforme pétrolière Deepwater Horizon, louée par BP, explose dans le golfe du Mexique. Une association néerlandaise représentant des actionnaires reproche à BP des informations inexactes ou trompeuses, avant et après l’accident. Les actions de BP sont cotées à Londres et à Francfort ; des investisseurs détenaient leurs titres sur des comptes d’investissement aux Pays-Bas.',
  procedure: '- L’association engage une action collective aux Pays-Bas. Le Hoge Raad interroge la Cour de justice sur l’article 7, point 2, du règlement Bruxelles I bis.',
  moyens: 'Le préjudice financier subi directement sur un compte d’investissement aux Pays-Bas permet-il de saisir le juge néerlandais au titre du lieu du dommage ?',
  probleme: 'Le lieu où est tenu le compte d’investissement fonde-t-il la compétence pour une action contre une société cotée qui a diffusé des informations trompeuses ?',
  solution: 'Non. La survenance directe, sur un compte d’investissement, d’un préjudice purement financier résultant de décisions prises sur la foi d’informations **aisément accessibles dans le monde entier** mais inexactes, provenant d’une société cotée, **ne permet pas** de retenir la compétence des juridictions de l’État où est établie la banque qui tient ce compte, **lorsque la société n’était pas soumise à des obligations légales de publicité dans cet État**.',
  portee: '- La prévisibilité pour l’émetteur devient décisive : on regarde les États où il devait remplir des obligations de publicité liées à sa cotation, pas seulement son siège.\n- Le caractère collectif de l’action ne change pas la solution.',
  notions: [['Obligations de publicité', 'informations qu’une société cotée doit publier dans les États où ses titres sont admis'], ['Action collective', 'action exercée par une association pour le compte d’un groupe de personnes']],
});
}

/* ---------- DIP : matière contractuelle et clauses attributives de juridiction ---------- */
{
const cj = (celex, x) => CD.fichesArrets.push({ question: 1, officiel: 'https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:' + celex, verifie: '6 décembre 2026', sources: [], ...x });
cj('61976CJ0014', {
  ref: 'CJCE, 6 oct. 1976, De Bloos, 14/76',
  juridiction: 'Cour de justice des Communautés européennes', date: '6 octobre 1976', numero: 'Affaire 14/76', publication: 'Arrêt rendu sur renvoi préjudiciel de la cour d’appel de Mons (Belgique)',
  faits: 'La société française Bouyer a confié à la société belge De Bloos la distribution exclusive de ses produits en Belgique. De Bloos lui reproche d’avoir rompu le contrat unilatéralement, sans préavis.',
  procedure: '- De Bloos assigne son concédant devant le juge belge pour obtenir la résolution du contrat et des dommages-intérêts.\n- Saisie de l’affaire, la cour d’appel de Mons interroge la Cour de justice sur l’article 5, points 1 et 5, de la Convention de Bruxelles.',
  moyens: 'Quelle obligation retenir pour localiser le « lieu d’exécution de l’obligation » dans un litige né de la rupture d’une concession exclusive ? Le concessionnaire est-il une succursale ou un établissement du concédant ?',
  probleme: 'Pour fixer la compétence en matière contractuelle, faut-il retenir l’obligation caractéristique du contrat ou celle qui sert de base à la demande ?',
  solution: '- Le terme « obligation » vise **l’obligation contractuelle servant de base à l’action judiciaire**, c’est-à-dire celle du concédant correspondant au droit invoqué par le concessionnaire.\n- Si la demande porte sur les conséquences de la violation (dommages-intérêts, résolution), on retient **l’obligation dont l’inexécution est invoquée**.\n- Pour les indemnités compensatoires, le juge national vérifie, d’après le droit applicable au contrat, s’il s’agit d’une obligation autonome ou d’une obligation remplaçant l’obligation inexécutée.\n- Le concessionnaire exclusif **n’est pas** une succursale, une agence ou un établissement du concédant lorsqu’il n’est soumis **ni à son contrôle ni à sa direction**.',
  portee: '- Le choix évite de donner compétence à tous les lieux d’exécution du contrat, mais il conduit à découper le contrat obligation par obligation.\n- Il survit au a) de l’article 7, point 1, du règlement Bruxelles I bis ; pour la vente et les services, le b) retient un lieu unique.',
  notions: [['Obligation litigieuse', 'obligation dont l’exécution ou l’inexécution fonde la demande'], ['Concession exclusive', 'contrat par lequel un fournisseur réserve à un distributeur la revente de ses produits sur un territoire']],
});
cj('61985CJ0266', {
  ref: 'CJCE, 15 janv. 1987, Shenavai, 266/85',
  juridiction: 'Cour de justice des Communautés européennes', date: '15 janvier 1987', numero: 'Affaire 266/85', publication: 'Arrêt rendu sur renvoi préjudiciel du Landgericht Kaiserslautern (Allemagne)',
  faits: 'Un architecte établi à Rockenhausen (Allemagne) réclame ses honoraires à un client résidant à Geleen (Pays-Bas), pour l’élaboration de plans de trois maisons de vacances près de Rockenhausen.',
  procedure: '- L’Amtsgericht Rockenhausen accueille l’exception d’incompétence soulevée par le client.\n- Sur appel, le Landgericht Kaiserslautern interroge la Cour de justice sur l’article 5, point 1, de la Convention de Bruxelles.',
  moyens: 'Faut-il retenir l’obligation de payer les honoraires, ou l’obligation caractéristique de l’architecte, pour déterminer le lieu d’exécution ?',
  probleme: 'La solution De Bloos s’applique-t-elle à une action en paiement d’honoraires, ou faut-il retenir l’obligation caractéristique du contrat ?',
  solution: 'L’obligation à prendre en considération est **l’obligation contractuelle qui sert concrètement de base à l’action judiciaire**, ici l’obligation de payer les honoraires.',
  portee: '- Confirmation de De Bloos.\n- L’exception admise pour le contrat de travail (Ivenel, 1982) n’est pas étendue aux autres contrats.\n- Si plusieurs obligations sont en cause, l’accessoire suit le principal.\n- La fiche du cours date l’arrêt du 16 janvier : la date exacte est le 15.',
  notions: [['Obligation caractéristique', 'prestation propre au contrat (ici la conception des plans), opposée au paiement du prix']],
});
cj('62008CJ0381', {
  ref: 'CJUE, 25 févr. 2010, Car Trim, C-381/08',
  juridiction: 'Cour de justice de l’Union européenne, quatrième chambre', date: '25 février 2010', numero: 'Affaire C-381/08', publication: 'Arrêt rendu sur renvoi préjudiciel du Bundesgerichtshof (Allemagne)',
  faits: 'La société KeySafety, établie en Italie, fournit des airbags à des constructeurs italiens. Elle achète à Car Trim, société allemande, des composants, selon cinq contrats de livraison (juillet 2001 à décembre 2003). Elle les résilie fin 2003 ; Car Trim estime qu’ils devaient courir en partie jusqu’en 2007.',
  procedure: '- Car Trim demande des dommages-intérêts devant le Landgericht Chemnitz, juridiction du site de production. Celui-ci se déclare incompétent, et l’Oberlandesgericht rejette l’appel.\n- Le Bundesgerichtshof interroge la Cour de justice sur l’article 5, point 1, sous b), du règlement Bruxelles I.',
  moyens: 'Un contrat de livraison de marchandises à fabriquer selon les exigences de l’acheteur est-il une vente ou une prestation de services ? En cas de vente à distance, où se trouve le lieu de livraison ?',
  probleme: 'Comment qualifier un contrat de fourniture de biens à fabriquer et localiser la livraison, pour la compétence en matière contractuelle ?',
  solution: '- Un contrat ayant pour objet la livraison de marchandises **à fabriquer ou à produire**, même si l’acheteur a formulé des exigences, **sans fournir les matériaux**, et si le fournisseur répond de la qualité et de la conformité, est une **« vente de marchandises »**.\n- En cas de vente à distance, le lieu de livraison se détermine **d’après les stipulations du contrat**. À défaut, c’est le lieu de la **remise matérielle** des marchandises qui donne à l’acheteur le pouvoir d’en disposer effectivement, **à la destination finale** de l’opération.',
  portee: '- Des critères de distinction simples et une localisation concrète, sans passer par la loi applicable au contrat.\n- C’est le cœur de la méthode du b) (aujourd’hui article 7, point 1, sous b), du règlement Bruxelles I bis).',
  notions: [['Lieu de livraison', 'lieu unique retenu pour tout le contrat de vente, quelle que soit l’obligation litigieuse'], ['Vente à distance', 'vente impliquant le transport des marchandises vers l’acheteur']],
});
cj('62012CJ0009', {
  ref: 'CJUE, 19 déc. 2013, Corman-Collins, C-9/12',
  juridiction: 'Cour de justice de l’Union européenne, première chambre', date: '19 décembre 2013', numero: 'Affaire C-9/12', publication: 'Arrêt rendu sur renvoi préjudiciel du tribunal de commerce de Verviers (Belgique)',
  faits: 'Pendant une dizaine d’années, la société belge Corman-Collins achète à La Maison du Whisky, société française, des whiskys livrés en France pour les revendre en Belgique, sous l’appellation « Maison du Whisky Belgique ». En 2010-2011, la société française lui interdit cette appellation et confie deux marques à un autre distributeur.',
  procedure: '- Corman-Collins assigne La Maison du Whisky devant le tribunal de commerce de Verviers, sur le fondement de la loi belge de 1961 sur les concessions de vente exclusive.\n- Le tribunal interroge la Cour de justice sur les articles 2 et 5, point 1, du règlement Bruxelles I.',
  moyens: 'Une règle nationale de compétence protectrice du concessionnaire peut-elle s’appliquer à un défendeur domicilié dans un autre État membre ? Le contrat de concession est-il une vente ou une prestation de services ?',
  probleme: 'Quelle règle de compétence s’applique au contrat de concession, en matière contractuelle ?',
  solution: '- Lorsque le défendeur est domicilié dans un autre État membre, l’article 2 du règlement **s’oppose à l’application d’une règle de compétence nationale** comme celle de la loi belge de 1961.\n- Le contrat de concession relève de la règle des **contrats de fourniture de services** (article 5, point 1, sous b), second tiret), à condition qu’il comporte des **stipulations particulières sur la distribution** des marchandises par le concessionnaire ; le juge national le vérifie.\n- La Cour précise dans ses motifs qu’une relation de livraisons successives sans telles stipulations relève plutôt de la vente.',
  portee: '- Le concessionnaire peut agir devant le juge du lieu où il distribue les produits.\n- La rémunération du service est entendue largement : avantage concurrentiel lié à l’exclusivité, aide publicitaire, formation, facilités de paiement.',
  notions: [['Fourniture de services', 'activité déterminée réalisée contre rémunération'], ['Règle de compétence nationale', 'règle propre à un État, écartée quand le règlement s’applique']],
});
cj('62013CJ0366', {
  ref: 'CJUE, 20 avr. 2016, Profit Investment, C-366/13',
  juridiction: 'Cour de justice de l’Union européenne, première chambre', date: '20 avril 2016', numero: 'Affaire C-366/13', publication: 'Arrêt rendu sur renvoi préjudiciel de la Corte suprema di cassazione (Italie)',
  faits: 'En 2004, la banque allemande Commerzbank lance un programme d’émission de titres obligataires indexés sur un risque de crédit. Le prospectus, approuvé par la Bourse de Dublin, contient une clause attributive de juridiction en faveur des juges anglais. Un intermédiaire souscrit les titres puis les revend à la société italienne Profit Investment, qui fait ensuite faillite.',
  procedure: '- Le liquidateur de Profit agit en Italie, notamment en nullité des contrats et en restitution des sommes versées.\n- La Corte suprema di cassazione interroge la Cour de justice sur les articles 23, 5, point 1, et 6, point 1, du règlement Bruxelles I.',
  moyens: 'La clause du prospectus est-elle valable en la forme et opposable au tiers acquéreur ? L’action en nullité relève-t-elle de la matière contractuelle ? Les demandes sont-elles connexes ?',
  probleme: 'Une clause attributive de juridiction insérée dans un prospectus d’émission peut-elle être opposée au tiers qui a acquis les titres sur le marché secondaire ?',
  solution: '- La forme écrite n’est respectée que si le contrat signé lors de l’émission **mentionne l’acceptation de la clause ou renvoie expressément au prospectus**.\n- La clause est **opposable au tiers acquéreur** s’il est établi qu’elle est valable entre l’émetteur et l’intermédiaire, que le tiers a **succédé** à l’intermédiaire dans ses droits et obligations selon le droit national applicable, et qu’il a **pu prendre connaissance** du prospectus.\n- L’insertion dans un prospectus peut constituer une forme admise par un **usage du commerce international**, sous conditions vérifiées par le juge national.\n- Les actions en **annulation du contrat et en restitution** relèvent de la **matière contractuelle**.\n- Pour la pluralité de défendeurs, il ne suffit pas qu’une demande puisse se refléter sur l’autre pour caractériser un risque de décisions inconciliables, lorsque leurs objets et fondements diffèrent sans lien de subsidiarité ou d’incompatibilité.',
  portee: '- La Cour concilie la circulation des titres et la réalité du consentement à la clause.\n- Elle prolonge Tilly Russ (1984) et Coreck (2000) sur l’opposabilité de la clause au tiers successeur.',
  notions: [['Clause attributive de juridiction', 'clause désignant le juge compétent'], ['Usage du commerce international', 'pratique suivie généralement et régulièrement dans une branche, qui fait présumer le consentement']],
});
cj('62010CJ0543', {
  ref: 'CJUE, 7 févr. 2013, Refcomp, C-543/10',
  juridiction: 'Cour de justice de l’Union européenne, première chambre', date: '7 février 2013', numero: 'Affaire C-543/10', publication: 'Arrêt rendu sur renvoi préjudiciel de la Cour de cassation (France)',
  faits: 'La société Doumer fait rénover un ensemble immobilier à Courbevoie. Des groupes de climatisation y sont installés. Leurs compresseurs ont été fabriqués par la société italienne Refcomp, assemblés par Climaveneta (Italie), puis vendus à Doumer par une société française. Des pannes dues à un défaut de fabrication des compresseurs apparaissent.',
  procedure: '- L’assureur de Doumer, Axa Corporate, agit en France contre les intervenants, dont le fabricant. Refcomp invoque une clause attributive de juridiction stipulée dans son contrat avec Climaveneta.\n- La Cour de cassation interroge la Cour de justice sur l’article 23 du règlement Bruxelles I.',
  moyens: 'La clause attributive de juridiction stipulée entre le fabricant et son acquéreur est-elle opposable au sous-acquéreur qui agit contre le fabricant ?',
  probleme: 'Une clause attributive de juridiction conclue entre le fabricant et le premier acquéreur suit-elle le bien dans une chaîne de contrats ?',
  solution: 'Non, en principe. La clause convenue entre le fabricant et l’acquéreur **ne peut pas être opposée au sous-acquéreur** qui, au terme d’une chaîne de contrats translatifs de propriété entre parties établies dans différents États membres, agit en responsabilité contre le fabricant, **sauf s’il est établi qu’il a donné son consentement effectif** à cette clause dans les conditions de l’article 23.',
  portee: '- La conception française de la clause transmise comme accessoire de l’action est écartée.\n- Le raisonnement prolonge Jakob Handte (1992) : le sous-acquéreur n’a pas d’engagement librement assumé envers le fabricant.',
  notions: [['Chaîne de contrats', 'suite de contrats portant sur le même bien'], ['Consentement effectif', 'accord réel de la partie à laquelle la clause est opposée']],
});
}

/* ---------- DIP : pluralité de défendeurs et compétences exclusives ---------- */
{
const cj = (celex, x) => CD.fichesArrets.push({ question: 1, officiel: 'https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:' + celex, verifie: '6 décembre 2026', sources: [], ...x });
cj('62013CJ0352', {
  ref: 'CJUE, 21 mai 2015, CDC Hydrogen Peroxide, C-352/13',
  juridiction: 'Cour de justice de l’Union européenne, quatrième chambre', date: '21 mai 2015', numero: 'Affaire C-352/13', publication: 'Arrêt rendu sur renvoi préjudiciel du Landgericht Dortmund (Allemagne)',
  faits: 'La société belge CDC a pour objet le recouvrement des créances de réparation d’entreprises victimes d’ententes. Elle a acquis celles de victimes d’un cartel du peroxyde d’hydrogène, sanctionné par une décision de la Commission du 3 mai 2006. Certains contrats de livraison conclus avec les victimes contenaient des clauses attributives de juridiction ou compromissoires.',
  procedure: '- En 2009, CDC assigne six entreprises du cartel devant le Landgericht Dortmund, en condamnation solidaire à des dommages-intérêts. Une seule, Evonik Degussa, a son siège en Allemagne ; CDC se désiste ensuite à son égard.\n- Le Landgericht interroge la Cour de justice sur les articles 6, point 1, 5, point 3, et 23 du règlement Bruxelles I.',
  moyens: 'Le juge du codéfendeur « ancre » reste-t-il compétent après le désistement à son égard ? Où localiser le fait dommageable d’une entente ? Les clauses attributives des contrats de livraison couvrent-elles l’action en réparation ?',
  probleme: 'Quel juge est compétent pour l’action en réparation contre les membres d’un cartel établis dans plusieurs États membres ?',
  solution: '- La concentration en cas de pluralité de défendeurs **peut s’appliquer** à une action solidaire contre des entreprises ayant participé à une infraction unique et continue constatée par la Commission, **même après désistement** à l’égard du seul codéfendeur domicilié dans l’État du juge saisi, **sauf collusion** entre le demandeur et ce codéfendeur pour créer artificiellement la compétence.\n- Le fait dommageable se produit à l’égard de **chaque victime prise individuellement** : elle peut agir soit au lieu où l’entente a été **définitivement conclue** (ou d’un arrangement spécifique, cause à lui seul du dommage), soit au lieu de **son propre siège social**.\n- Les clauses attributives des contrats de livraison peuvent être prises en compte, même si elles dérogent aux articles 5, point 3, et 6, point 1, **à condition qu’elles se réfèrent aux différends relatifs à la responsabilité pour infraction au droit de la concurrence**.',
  portee: '- Une clause peut couvrir un litige délictuel, mais la victime doit avoir pu le prévoir en signant : quand elle a acheté, elle ignorait l’entente.\n- La solution a été nuancée pour les abus de position dominante (Apple Sales, 2018).',
  notions: [['Codéfendeur ancre', 'défendeur domicilié dans l’État du juge saisi, qui permet d’attraire les autres'], ['Infraction unique et continue', 'entente formée de comportements multiples poursuivant un même objectif']],
});
cj('61987CJ0158', {
  ref: 'CJCE, 6 juill. 1988, Scherrens, 158/87',
  juridiction: 'Cour de justice des Communautés européennes, sixième chambre', date: '6 juillet 1988', numero: 'Affaire 158/87', publication: 'Arrêt rendu sur renvoi préjudiciel du Gerechtshof d’Arnhem (Pays-Bas)',
  faits: 'Un fermier soutient avoir conclu verbalement un bail à ferme portant sur une ferme d’environ 5 hectares à Maldegem (Belgique) et sur quatre parcelles d’environ 12 hectares à Sluis (Pays-Bas).',
  procedure: '- Le litige porte sur l’existence de ce bail. Le Gerechtshof d’Arnhem interroge la Cour de justice sur l’article 16, point 1, de la Convention de Bruxelles.',
  moyens: 'Lorsque le bail porte sur des immeubles situés dans deux États, un seul juge peut-il statuer sur l’ensemble ?',
  probleme: 'Comment s’applique la compétence exclusive du juge de l’immeuble quand le bail porte sur des biens situés dans deux États ?',
  solution: 'Dans un litige sur l’existence d’un bail portant sur une propriété immobilière située dans deux États contractants, **les tribunaux de chaque État sont exclusivement compétents pour les biens situés sur son territoire**.',
  portee: '- Le lien étroit entre le bail et les règles impératives locales l’emporte sur l’unité du contrat.',
  notions: [['Compétence exclusive', 'compétence qui s’impose aux parties et exclut tout autre juge'], ['Lex rei sitae', 'loi du lieu de situation du bien']],
});
cj('62015CJ0417', {
  ref: 'CJUE, 16 nov. 2016, Schmidt, C-417/15',
  juridiction: 'Cour de justice de l’Union européenne, deuxième chambre', date: '16 novembre 2016', numero: 'Affaire C-417/15', publication: 'Arrêt rendu sur renvoi préjudiciel du tribunal régional des affaires civiles de Vienne (Autriche)',
  faits: 'Par acte notarié du 14 novembre 2013, un père domicilié en Autriche donne à sa fille, résidant en Allemagne, un immeuble situé à Vienne ; elle est inscrite au registre foncier. Une expertise révèle chez lui des troubles graves remontant à mai 2013, et il est placé sous tutelle en novembre 2014.',
  procedure: '- Représenté par son tuteur, il demande au Landesgericht de Vienne l’annulation de la donation pour incapacité et la radiation de l’inscription de sa fille au registre foncier.\n- Le tribunal interroge la Cour de justice sur le règlement Bruxelles I bis.',
  moyens: 'Ces actions relèvent-elles de la compétence exclusive du juge de l’immeuble en matière de droits réels immobiliers ?',
  probleme: 'L’action en annulation d’une donation immobilière et l’action en radiation du registre foncier relèvent-elles du juge de l’immeuble ?',
  solution: '- L’action en **annulation de la donation** pour incapacité du donateur **ne relève pas** de la compétence exclusive de l’article 24, point 1, mais de la **matière contractuelle** (article 7, point 1, sous a)).\n- L’action en **radiation du registre foncier** relève de la **compétence exclusive** du juge de l’immeuble.',
  portee: '- Deux demandes liées n’ont pas forcément le même juge.\n- La Cour indique toutefois que l’article 8, point 4, permet de joindre l’action contractuelle à l’action réelle immobilière devant le juge de l’immeuble, contre le même défendeur.',
  notions: [['Action réelle immobilière', 'action qui tend à faire reconnaître un droit opposable à tous sur un immeuble'], ['Donation', 'contrat par lequel une personne transmet gratuitement un bien']],
});
cj('62017CJ0630', {
  ref: 'CJUE, 14 févr. 2019, Milivojević, C-630/17',
  juridiction: 'Cour de justice de l’Union européenne, deuxième chambre', date: '14 février 2019', numero: 'Affaire C-630/17', publication: 'Arrêt rendu sur renvoi préjudiciel du tribunal municipal de Rijeka, antenne de Rab (Croatie)',
  faits: 'Le 5 janvier 2007, une personne domiciliée en Croatie emprunte 47 000 euros à une banque autrichienne, pour rénover l’immeuble où elle habite, notamment afin d’y offrir un hébergement touristique. Une hypothèque garantit le prêt. Une loi croate déclare ensuite nuls les contrats conclus avec des prêteurs étrangers non agréés en Croatie.',
  procedure: '- En 2015, l’emprunteuse demande au juge croate la nullité du contrat de crédit et de l’acte d’hypothèque, et la radiation de l’hypothèque du registre foncier.\n- Le juge croate interroge la Cour de justice sur l’article 56 TFUE et sur le règlement Bruxelles I bis.',
  moyens: 'La loi croate est-elle compatible avec la libre prestation de services et avec les règles de compétence du règlement ? L’emprunteuse est-elle consommatrice ? Les actions relèvent-elles du juge de l’immeuble ?',
  probleme: 'Quelles règles de compétence s’appliquent à l’action en nullité d’un crédit garanti par une hypothèque et à la radiation de cette hypothèque ?',
  solution: '- La libre prestation de services **s’oppose** à une loi qui annule rétroactivement les crédits conclus avec des prêteurs étrangers non agréés.\n- Le règlement **s’oppose** à une règle nationale qui ouvre aux emprunteurs un for à leur domicile et réserve aux juges de ce domicile les actions des prêteurs, que les emprunteurs soient consommateurs ou professionnels.\n- L’emprunteur qui finance des travaux dans son domicile notamment pour un **hébergement touristique** n’est **pas un consommateur**, sauf si le lien avec cette activité professionnelle est si ténu que le contrat poursuit **essentiellement des fins privées**.\n- L’action en **radiation de l’hypothèque** relève du juge de l’immeuble ; l’action en **nullité du contrat de crédit et de l’acte d’hypothèque** n’en relève pas.',
  portee: '- Confirmation de Schmidt (2016) à propos d’une sûreté réelle.\n- Le résumé du cours parlait de « logements à louer » : l’arrêt vise des travaux de rénovation de son domicile, notamment pour un hébergement touristique.',
  notions: [['Consommateur', 'personne qui contracte pour un usage étranger à son activité professionnelle'], ['Hypothèque', 'sûreté sur un immeuble, inscrite au registre foncier']],
});
cj('62017CJ0722', {
  ref: 'CJUE, 10 juill. 2019, Reitbauer, C-722/17',
  juridiction: 'Cour de justice de l’Union européenne, première chambre', date: '10 juillet 2019', numero: 'Affaire C-722/17', publication: 'Arrêt rendu sur renvoi préjudiciel du tribunal de district de Villach (Autriche)',
  faits: 'Un couple de concubins domiciliés à Rome achète en 2010 une maison à Villach (Autriche), inscrite au nom de la seule compagne. Des entrepreneurs qui y ont fait des travaux obtiennent sa condamnation à les payer. En 2014, devant un juge romain, elle reconnaît devoir à son ancien compagnon environ 350 000 euros et s’engage à garantir cette dette par une hypothèque sur la maison.',
  procedure: '- La maison est vendue aux enchères judiciaires en Autriche. Les entrepreneurs contestent l’état de distribution du prix : selon eux, la créance de l’ancien compagnon est éteinte par compensation, et l’hypothèque leur est inopposable.\n- Le Bezirksgericht Villach interroge la Cour de justice sur l’article 24, points 1 et 5, du règlement Bruxelles I bis.',
  moyens: 'Cette contestation relève-t-elle de la compétence exclusive du juge de l’immeuble ou de celle du juge de l’exécution forcée ?',
  probleme: 'La contestation de la répartition du prix d’adjudication d’un immeuble relève-t-elle des compétences exclusives ?',
  solution: 'Non. L’action d’un créancier contestant l’état de distribution du prix d’adjudication d’un immeuble, tendant à faire constater **l’extinction par compensation** d’une créance concurrente et **l’inopposabilité de la sûreté** qui la garantit, **ne relève pas** de la compétence exclusive du juge du lieu de l’immeuble **ni de celle du juge de l’exécution forcée**.',
  portee: '- Suite logique de Feniks (4 oct. 2018, C-337/17) sur l’action paulienne.\n- Le juge de l’exécution n’est exclusif que pour les contestations portant sur la contrainte elle-même.',
  notions: [['Adjudication', 'vente aux enchères d’un bien saisi'], ['Compensation', 'extinction de deux dettes réciproques à concurrence de la plus faible']],
});
cj('62007CJ0372', {
  ref: 'CJCE, 2 oct. 2008, Hassett et Doherty, C-372/07',
  juridiction: 'Cour de justice des Communautés européennes, première chambre', date: '2 octobre 2008', numero: 'Affaire C-372/07', publication: 'Arrêt rendu sur renvoi préjudiciel de la Supreme Court (Irlande)',
  faits: 'Deux patientes obtiennent, par transaction, une indemnité de services de santé irlandais après des fautes de médecins qu’ils employaient. Les services appellent en cause les médecins. Ceux-ci sont membres de la Medical Defence Union (MDU), société anglaise qui indemnise ses adhérents ; son conseil d’administration refuse de les couvrir.',
  procedure: '- Les médecins agissent en Irlande contre la MDU. Celle-ci invoque la compétence exclusive des juges anglais, siège de la société.\n- La Supreme Court interroge la Cour de justice sur l’article 22, point 2, du règlement Bruxelles I.',
  moyens: 'L’action contestant une décision du conseil d’administration au regard des statuts porte-t-elle sur « la validité des décisions des organes » de la société ?',
  probleme: 'La compétence exclusive du juge du siège couvre-t-elle toute contestation d’une décision prise par un organe de la société ?',
  solution: 'Non. **Ne concerne pas la validité des décisions des organes** d’une société une action dans laquelle une partie soutient qu’une décision d’un organe a **violé les droits qu’elle tire des statuts**.',
  portee: '- Les compétences exclusives s’interprètent strictement.\n- Sinon, presque tout litige contre une société reviendrait au juge de son siège, car une société agit toujours par ses organes.',
  notions: [['Organes sociaux', 'assemblée, conseil d’administration, dirigeants'], ['Interprétation stricte', 'les exceptions au principe du domicile du défendeur ne s’étendent pas']],
});
}

/* ---------- DIP : organes des sociétés, forum non conveniens, champ d’application ---------- */
{
const cj = (celex, x) => CD.fichesArrets.push({ question: 1, officiel: 'https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:' + celex, verifie: '6 décembre 2026', sources: [], ...x });
cj('62010CJ0144', {
  ref: 'CJUE, 12 mai 2011, BVG, C-144/10',
  juridiction: 'Cour de justice de l’Union européenne, troisième chambre', date: '12 mai 2011', numero: 'Affaire C-144/10', publication: 'Arrêt rendu sur renvoi préjudiciel du Kammergericht Berlin (Allemagne)',
  faits: 'En 2007, la BVG, personne morale de droit public qui assure les transports publics de Berlin, conclut avec la banque américaine JPMorgan un contrat d’échange (« swap ») comportant une clause attributive de juridiction en faveur des juges anglais. Elle s’engage à payer jusqu’à 220 millions de dollars en cas de défaillance de certaines sociétés tierces, contre une prime d’environ 7,8 millions. Des défaillances surviennent à partir de 2008 ; la BVG refuse de payer.',
  procedure: '- JPMorgan l’assigne en Angleterre en paiement d’environ 112 millions de dollars. La BVG agit à son tour en Allemagne, en soutenant que le contrat lui est inopposable : ses organes auraient dépassé les limites de ses statuts.\n- Le Kammergericht Berlin interroge la Cour de justice sur l’article 22, point 2, du règlement Bruxelles I.',
  moyens: 'Le litige porte-t-il sur « la validité des décisions des organes » de la BVG, ce qui donnerait compétence exclusive aux juges allemands, malgré la clause ?',
  probleme: 'Une société peut-elle écarter une clause attributive de juridiction en invoquant l’invalidité de la décision de ses organes qui a conduit au contrat ?',
  solution: 'Non. L’article 22, point 2, **ne s’applique pas** à un litige dans lequel une société invoque l’inopposabilité d’un contrat en raison de la prétendue invalidité, pour violation de ses statuts, d’une décision de ses organes ayant conduit à le conclure.',
  portee: '- L’objet principal du litige est le contrat ; la décision sociale n’est qu’une question accessoire.\n- La clause attributive est protégée contre une manœuvre facile.',
  notions: [['Swap', 'contrat d’échange de flux financiers, ici une garantie contre la défaillance de tiers'], ['Question préalable', 'point à trancher avant le fond, qui ne détermine pas la compétence']],
});
cj('62016CJ0560', {
  ref: 'CJUE, 7 mars 2018, E.ON Czech Holding, C-560/16',
  juridiction: 'Cour de justice de l’Union européenne, première chambre', date: '7 mars 2018', numero: 'Affaire C-560/16', publication: 'Arrêt rendu sur renvoi préjudiciel du Nejvyšší soud (Cour suprême, République tchèque)',
  faits: 'Le 8 décembre 2006, l’assemblée générale de la société tchèque Jihočeská plynárenská décide le transfert obligatoire de toutes ses actions à son actionnaire principal, E.ON, établi en Allemagne, et fixe la contrepartie due aux minoritaires.',
  procedure: '- En 2007, des minoritaires demandent à la cour régionale de České Budějovice de contrôler le caractère raisonnable de cette contrepartie. E.ON soulève l’incompétence des juges tchèques au profit des juges allemands ; l’exception est rejetée.\n- Saisie de l’affaire, la Cour suprême tchèque interroge la Cour de justice sur l’article 22, point 2, du règlement Bruxelles I.',
  moyens: 'Le recours en contrôle de la contrepartie porte-t-il sur la validité d’une décision des organes de la société, au sens de la compétence exclusive du juge du siège ?',
  probleme: 'Le contrôle du prix d’un retrait obligatoire des minoritaires relève-t-il de la compétence exclusive du juge du siège de la société ?',
  solution: 'Oui. Un recours ayant pour objet le **contrôle du caractère raisonnable de la contrepartie** due aux minoritaires en cas de transfert obligatoire de leurs actions **relève de la compétence exclusive des juges de l’État où la société est établie**.',
  portee: '- La Cour raisonne de façon autonome : peu importe que le droit tchèque ne permette pas d’annuler formellement la résolution.\n- Le lien avec le juge du siège est étroit : société, loi, langue et formalités sont tchèques.',
  notions: [['Retrait obligatoire (squeeze-out)', 'transfert forcé des actions des minoritaires à l’actionnaire principal'], ['Compétence exclusive du siège', 'juge du lieu où la société est établie, pour sa validité et celle des décisions de ses organes']],
});
cj('62002CJ0281', {
  ref: 'CJCE, 1er mars 2005, Owusu, C-281/02',
  juridiction: 'Cour de justice des Communautés européennes, grande chambre', date: '1er mars 2005', numero: 'Affaire C-281/02', publication: 'Arrêt rendu sur renvoi préjudiciel de la Court of Appeal (England & Wales)',
  faits: 'Le 10 octobre 1997, un Britannique en vacances en Jamaïque plonge dans la mer, heurte un banc de sable immergé et devient tétraplégique. Il avait loué une villa à M. Jackson, domicilié au Royaume-Uni, avec accès à une plage privée. Un accident similaire s’était produit deux ans plus tôt.',
  procedure: '- Il agit au Royaume-Uni contre M. Jackson (responsabilité contractuelle) et contre plusieurs sociétés jamaïquaines qui exploitaient ou géraient la plage (responsabilité délictuelle).\n- Les défendeurs demandent au juge anglais de se dessaisir au profit des juges jamaïquains, plus appropriés (forum non conveniens). La Court of Appeal interroge la Cour de justice.',
  moyens: 'Le juge d’un État contractant compétent au titre du domicile du défendeur peut-il décliner sa compétence au profit du juge d’un État tiers, jugé plus approprié ?',
  probleme: 'La doctrine du forum non conveniens est-elle compatible avec la Convention de Bruxelles ?',
  solution: 'Non. La Convention **s’oppose** à ce qu’une juridiction d’un État contractant **décline la compétence** qu’elle tire de l’article 2 (domicile du défendeur) au motif qu’une juridiction d’un **État non contractant** serait un for plus approprié, même si le litige n’a aucun lien avec un autre État contractant.',
  portee: '- Pas de forum non conveniens dans le système de Bruxelles : la règle du domicile du défendeur est impérative et garantit la sécurité juridique.\n- Le règlement Bruxelles I bis a ensuite admis, aux articles 33 et 34, un sursis à statuer limité en cas de procédure parallèle dans un État tiers.',
  notions: [['Forum non conveniens', 'pouvoir du juge de refuser de statuer au profit d’un juge étranger plus approprié'], ['Effet réflexe', 'question de l’application des règles européennes en faveur d’un État tiers']],
});
cj('62019CJ0073', {
  ref: 'CJUE, 16 juill. 2020, Movic, C-73/19',
  juridiction: 'Cour de justice de l’Union européenne, première chambre', date: '16 juillet 2020', numero: 'Affaire C-73/19', publication: 'Arrêt rendu sur renvoi préjudiciel de la cour d’appel d’Anvers (Belgique)',
  faits: 'Des sociétés établies aux Pays-Bas revendent en Belgique, par leurs sites Internet, des billets d’accès à des événements à un prix supérieur au prix initial, ce que la loi belge interdit.',
  procedure: '- En 2016, les autorités belges les assignent en référé devant le tribunal de commerce d’Anvers, pour faire constater les infractions et ordonner leur cessation, avec publicité de la décision et astreinte.\n- Le tribunal se déclare incompétent : selon lui, l’action relève de la puissance publique. Sur appel, la cour d’appel d’Anvers interroge la Cour de justice sur l’article 1er du règlement Bruxelles I bis.',
  moyens: 'L’action en cessation exercée par une autorité publique pour protéger les consommateurs relève-t-elle de la « matière civile et commerciale » ?',
  probleme: 'Une autorité publique qui agit en justice contre des pratiques commerciales déloyales agit-elle dans l’exercice de la puissance publique ?',
  solution: 'Oui, l’action relève de la matière civile et commerciale. Y entre l’action des autorités d’un État contre des professionnels d’un autre État, tendant à **faire constater des pratiques commerciales déloyales et à les faire cesser**, avec, à titre accessoire, des **mesures de publicité et une astreinte**.',
  portee: '- Ce qui compte, c’est que l’autorité dispose des mêmes moyens qu’un particulier ; elle n’use pas de prérogatives exorbitantes.\n- La Cour précise que la faculté de constater les infractions futures par simple procès-verbal relève, elle, de la puissance publique.\n- À comparer avec Eurelec (2022), où le ministre français agissait en restitution.',
  notions: [['Puissance publique', 'prérogatives exorbitantes du droit commun, exclues du règlement'], ['Action en cessation', 'action qui tend à faire cesser un comportement illicite']],
});
cj('61976CJ0029', {
  ref: 'CJCE, 14 oct. 1976, Eurocontrol, 29/76',
  juridiction: 'Cour de justice des Communautés européennes', date: '14 octobre 1976', numero: 'Affaire 29/76 (LTU c. Eurocontrol)', publication: 'Arrêt rendu sur renvoi préjudiciel de l’Oberlandesgericht de Düsseldorf (Allemagne)',
  faits: 'Eurocontrol, organisation internationale chargée de la sécurité de la navigation aérienne, a obtenu en Belgique la condamnation de la compagnie aérienne allemande LTU à lui payer des redevances pour l’usage de ses installations et services.',
  procedure: '- Eurocontrol demande l’exécution de ce jugement en Allemagne, selon la Convention de Bruxelles.\n- L’Oberlandesgericht de Düsseldorf interroge la Cour de justice : faut-il définir la « matière civile et commerciale » d’après le droit de l’État d’origine ou de l’État requis ?',
  moyens: 'La notion de « matière civile et commerciale » relève-t-elle du droit national d’un des États concernés ?',
  probleme: 'Comment définir la « matière civile et commerciale », et une créance de redevances publiques en relève-t-elle ?',
  solution: '- La notion s’interprète **de façon autonome**, d’après les **objectifs et le système de la Convention** et les **principes généraux** communs aux droits nationaux, et non d’après le droit d’un État.\n- Est exclue une décision rendue dans un litige entre une **autorité publique** et une personne privée, lorsque l’autorité a agi **dans l’exercice de la puissance publique**.',
  portee: '- Origine de l’interprétation autonome des notions du droit européen de la compétence.\n- Le critère de la puissance publique est toujours appliqué (Movic, 2020 ; Eurelec, 2022).',
  notions: [['Interprétation autonome', 'sens propre au texte européen, identique dans tous les États'], ['Redevance', 'somme due pour l’usage d’un service ou d’un équipement public']],
});
cj('61982CJ0034', {
  ref: 'CJCE, 22 mars 1983, Martin Peters, 34/82',
  juridiction: 'Cour de justice des Communautés européennes', date: '22 mars 1983', numero: 'Affaire 34/82', publication: 'Arrêt rendu sur renvoi préjudiciel du Hoge Raad (Pays-Bas)',
  faits: 'Une association néerlandaise d’entrepreneurs (ZNAV) réclame à l’un de ses adhérents, une société allemande établie à Aix-la-Chapelle, des sommes mises à sa charge par une règle interne de l’association, obligatoire pour ses membres.',
  procedure: '- Le tribunal de Bois-le-Duc rejette l’exception d’incompétence, en jugeant le litige contractuel ; la cour d’appel confirme.\n- Saisi du pourvoi, le Hoge Raad interroge la Cour de justice sur l’article 5, point 1, de la Convention de Bruxelles.',
  moyens: 'Les obligations nées de l’adhésion à une association relèvent-elles de la « matière contractuelle », même si elles résultent de décisions de ses organes ?',
  probleme: 'Le lien d’affiliation à une association relève-t-il de la matière contractuelle ?',
  solution: '- Les obligations de payer une somme d’argent fondées sur **le lien d’affiliation** entre une association et ses adhérents relèvent de la **matière contractuelle**.\n- Il est **indifférent** qu’elles découlent directement de l’adhésion ou à la fois de l’adhésion et de **décisions des organes** de l’association.',
  portee: '- Notion autonome et large de la matière contractuelle, précisée ensuite par Jakob Handte (1992) : un engagement librement assumé d’une partie envers une autre.',
  notions: [['Matière contractuelle', 'notion autonome du droit européen, distincte des qualifications nationales'], ['Affiliation', 'adhésion volontaire à une association']],
});
}

/* ---------- DIP : qualification contractuelle, action paulienne, insolvabilité ---------- */
{
const cj = (celex, x) => CD.fichesArrets.push({ question: 1, officiel: 'https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:' + celex, verifie: '6 décembre 2026', sources: [], ...x });
cj('62002CJ0027', {
  ref: 'CJCE, 20 janv. 2005, Engler, C-27/02',
  juridiction: 'Cour de justice des Communautés européennes, deuxième chambre', date: '20 janvier 2005', numero: 'Affaire C-27/02', publication: 'Arrêt rendu sur renvoi préjudiciel de l’Oberlandesgericht Innsbruck (Autriche)',
  faits: 'Début 2001, une consommatrice domiciliée en Autriche reçoit d’une société allemande de vente par correspondance un courrier personnel contenant un « bon de paiement » qui lui fait croire qu’elle a gagné 455 000 schillings. Le courrier contient aussi un catalogue et un formulaire de « demande d’essai sans engagement ». Elle renvoie le bon, mais le prix ne lui est pas versé.',
  procedure: '- Elle agit en Autriche, sur le fondement de la loi autrichienne, pour obtenir le prix. L’Oberlandesgericht Innsbruck interroge la Cour de justice sur les articles 5, points 1 et 3, et 13 de la Convention de Bruxelles.',
  moyens: 'L’action en remise d’un prix promis relève-t-elle des contrats conclus par les consommateurs, de la matière contractuelle ou de la matière délictuelle ?',
  probleme: 'Quelle qualification donner à l’action du consommateur qui réclame le gain promis par un professionnel, sans avoir passé commande ?',
  solution: '- L’action est **de nature contractuelle** (article 5, point 1), à condition que la société ait adressé au consommateur, **nommément désigné**, un envoi donnant l’impression qu’un prix lui sera attribué s’il retourne le bon, et que le consommateur **accepte les conditions** et **réclame effectivement** le gain.\n- Il est **indifférent** que l’attribution du prix ne dépende pas d’une commande et qu’aucune commande n’ait été passée.\n- Faute de contrat de vente conclu, la Cour écarte dans ses motifs la compétence protectrice des consommateurs de l’article 13.',
  portee: '- Importance de l’obligation **librement consentie** par le professionnel, critère de la matière contractuelle.\n- Sous le règlement Bruxelles I, la Cour a ensuite admis la compétence consumériste quand le gain est lié à une commande (Ilsinger, 2009).',
  notions: [['Loterie publicitaire', 'promesse de gain adressée pour inciter à commander'], ['Engagement librement assumé', 'critère de la matière contractuelle depuis Jakob Handte']],
});
cj('62015CJ0196', {
  ref: 'CJUE, 14 juill. 2016, Granarolo, C-196/15',
  juridiction: 'Cour de justice de l’Union européenne, deuxième chambre', date: '14 juillet 2016', numero: 'Affaire C-196/15', publication: 'Arrêt rendu sur renvoi préjudiciel de la cour d’appel de Paris (France)',
  faits: 'Depuis environ 25 ans, la société niçoise Ambrosi distribue en France les produits alimentaires de la société italienne Granarolo, sans contrat-cadre ni exclusivité. Par lettre du 10 décembre 2012, Granarolo l’informe qu’à partir du 1er janvier 2013 une autre société distribuera ses produits en France et en Belgique.',
  procedure: '- Ambrosi demande réparation devant le tribunal de commerce de Marseille pour rupture brutale de relations commerciales établies (ancien article L. 442-6 du code de commerce). Le tribunal se déclare compétent, en jugeant l’action délictuelle et le dommage localisé à Nice.\n- Sur contredit de Granarolo, la cour d’appel de Paris interroge la Cour de justice sur l’article 5, points 1 et 3, du règlement Bruxelles I.',
  moyens: 'L’action pour rupture brutale de relations commerciales établies, qualifiée de délictuelle en droit français, relève-t-elle de la matière délictuelle au sens du règlement ?',
  probleme: 'L’action pour rupture brutale d’une relation commerciale établie sans contrat écrit relève-t-elle de la matière contractuelle ?',
  solution: '- L’action **ne relève pas de la matière délictuelle** s’il existait entre les parties une **relation contractuelle tacite**, ce que le juge national vérifie.\n- Cette relation se prouve par un **faisceau d’éléments concordants** : relations établies de longue date, bonne foi, régularité des transactions et leur évolution en quantité et en valeur, accords sur les prix ou rabais, correspondance échangée.\n- La relation est une **vente de marchandises** si l’obligation caractéristique est la livraison d’un bien, une **fourniture de services** si c’est une prestation de services.',
  portee: '- Le droit européen qualifie de façon autonome : la qualification délictuelle française ne lie pas le juge.',
  notions: [['Relation contractuelle tacite', 'contrat né du comportement des parties, sans écrit'], ['Rupture brutale', 'fin d’une relation commerciale établie sans préavis suffisant']],
});
cj('62017CJ0337', {
  ref: 'CJUE, 4 oct. 2018, Feniks, C-337/17',
  juridiction: 'Cour de justice de l’Union européenne, deuxième chambre', date: '4 octobre 2018', numero: 'Affaire C-337/17', publication: 'Arrêt rendu sur renvoi préjudiciel du tribunal régional de Szczecin (Pologne)',
  faits: 'La société polonaise Feniks fait construire un ensemble immobilier à Gdańsk par l’entrepreneur général Coliseum. Celui-ci ne paie pas ses sous-traitants ; Feniks doit les payer et devient créancière de Coliseum d’environ 336 000 euros. En janvier 2012, Coliseum vend un immeuble de Szczecin à Azteca, société espagnole liée à ses dirigeants.',
  procedure: '- Faute d’actifs chez Coliseum, Feniks agit en 2016 devant le tribunal régional de Szczecin pour faire déclarer la vente inopposable à son égard (action paulienne). Azteca soulève l’incompétence des juges polonais au profit des juges espagnols.\n- Le tribunal interroge la Cour de justice sur l’article 7, point 1, sous a), du règlement Bruxelles I bis.',
  moyens: 'L’action paulienne exercée par un créancier contractuel contre le tiers acquéreur relève-t-elle de la matière contractuelle ?',
  probleme: 'Devant quel juge le créancier peut-il exercer l’action paulienne contre le tiers acquéreur établi dans un autre État ?',
  solution: 'Une action paulienne, par laquelle le titulaire d’une **créance issue d’un contrat** demande que l’acte de cession préjudiciable conclu par son débiteur avec un tiers lui soit **déclaré inopposable**, relève de la **matière contractuelle** (article 7, point 1, sous a)).',
  portee: '- Le tiers acquéreur peut être assigné au lieu d’exécution du contrat initial, ici en Pologne.\n- Prévisibilité : un acquéreur diligent doit s’attendre à ce que l’acte soit attaqué là où le débiteur devait exécuter ses obligations.\n- L’action paulienne ne relève pas non plus de la compétence exclusive du juge de l’immeuble (Reichert, 1990).',
  notions: [['Action paulienne', 'action du créancier contre l’acte de son débiteur fait en fraude de ses droits'], ['Inopposabilité', 'l’acte reste valable entre les parties mais ne produit pas d’effet contre le créancier']],
});
cj('62016CJ0641', {
  ref: 'CJUE, 9 nov. 2017, Tünkers, C-641/16',
  juridiction: 'Cour de justice de l’Union européenne, première chambre', date: '9 novembre 2017', numero: 'Affaire C-641/16', publication: 'Arrêt rendu sur renvoi préjudiciel de la Cour de cassation (France)',
  faits: 'La société allemande Expert Maschinenbau fabrique du matériel pour l’industrie automobile, distribué en France en exclusivité par Expert France. En 2006, une procédure d’insolvabilité est ouverte contre elle en Allemagne ; une branche d’activité est cédée à une filiale de la société allemande Tünkers. Tünkers écrit aux clients d’Expert France, en se présentant comme cessionnaire, pour qu’ils s’adressent désormais à elle.',
  procedure: '- En 2013, Expert France assigne Tünkers et sa filiale française devant le tribunal de commerce de Paris pour concurrence déloyale. Les défenderesses soutiennent que l’action relève du juge allemand de l’insolvabilité.\n- La Cour de cassation interroge la Cour de justice sur l’article 3, paragraphe 1, du règlement n° 1346/2000.',
  moyens: 'L’action en concurrence déloyale contre le cessionnaire d’une branche d’activité acquise dans une procédure d’insolvabilité relève-t-elle du juge de l’insolvabilité ?',
  probleme: 'Une action en concurrence déloyale liée à une cession réalisée dans une procédure collective dérive-t-elle directement de cette procédure ?',
  solution: 'Non. **Ne relève pas** du tribunal qui a ouvert la procédure d’insolvabilité l’action en concurrence déloyale reprochant au cessionnaire d’une branche d’activité de s’être présenté à tort comme le distributeur exclusif des produits du débiteur.',
  portee: '- Deux critères pour l’attraction au juge de l’insolvabilité : l’action doit **dériver directement** de la procédure et **s’y insérer étroitement** ; le fondement de l’action est décisif.\n- Ici, l’action relève du droit commun de la responsabilité et du règlement Bruxelles I.',
  notions: [['Vis attractiva concursus', 'attraction au juge de la faillite des actions qui en dérivent directement'], ['Concurrence déloyale', 'faute dans l’exercice de la concurrence, ici une présentation trompeuse aux clients']],
});
cj('62009CJ0396', {
  ref: 'CJUE, 20 oct. 2011, Interedil, C-396/09',
  juridiction: 'Cour de justice de l’Union européenne, première chambre', date: '20 octobre 2011', numero: 'Affaire C-396/09', publication: 'Arrêt rendu sur renvoi préjudiciel du Tribunale di Bari (Italie)',
  faits: 'La société italienne Interedil transfère son siège statutaire de Monopoli à Londres le 18 juillet 2001 et est rayée du registre italien. Elle est rachetée par un groupe britannique, ses immeubles de Tarente sont transférés, puis elle est radiée du registre britannique en 2002.',
  procedure: '- En 2003, un créancier demande au Tribunale di Bari d’ouvrir une faillite. Interedil conteste la compétence italienne. La Corte suprema di cassazione juge les juges italiens compétents ; le Tribunale, qui avait déjà déclaré la faillite, est saisi d’un recours contre ce jugement.\n- Il interroge la Cour de justice sur le règlement n° 1346/2000 et sur l’autorité des appréciations de la juridiction supérieure.',
  moyens: 'Où se trouve le centre des intérêts principaux d’une société qui a transféré son siège avant la demande d’ouverture ? Le juge est-il lié par l’appréciation de la juridiction supérieure ?',
  probleme: 'Comment déterminer le centre des intérêts principaux d’une société débitrice qui a transféré son siège statutaire ?',
  solution: '- Le juge national **n’est pas lié** par l’appréciation d’une juridiction supérieure contraire au droit de l’Union.\n- Le centre des intérêts principaux est une **notion du droit de l’Union**, déterminée en privilégiant le lieu de **l’administration centrale**, établi par des éléments **objectifs et vérifiables par les tiers**.\n- La présence d’actifs ou de contrats dans un autre État ne renverse la présomption du siège statutaire que si une **appréciation globale** montre que le centre effectif de direction et de contrôle s’y trouve.\n- En cas de **transfert du siège avant la demande** d’ouverture, le centre est présumé se trouver au **nouveau siège**.\n- Un « établissement » suppose une structure avec un minimum d’organisation et une certaine stabilité ; des biens isolés ou des comptes bancaires ne suffisent pas.',
  portee: '- Limite au forum shopping : seule une localisation réelle et visible des tiers compte.\n- Le règlement (UE) 2015/848 a ajouté une « période suspecte » : la présomption ne joue pas si le siège a été transféré dans les trois mois précédant la demande.',
  notions: [['Centre des intérêts principaux (COMI)', 'lieu où le débiteur gère habituellement ses intérêts, de façon vérifiable par les tiers'], ['Forum shopping', 'choix d’un for pour obtenir une loi plus favorable']],
});
cj('62004CJ0341', {
  ref: 'CJCE, 2 mai 2006, Eurofood, C-341/04',
  juridiction: 'Cour de justice des Communautés européennes, grande chambre', date: '2 mai 2006', numero: 'Affaire C-341/04', publication: 'Arrêt rendu sur renvoi préjudiciel de la Supreme Court (Irlande)',
  faits: 'Eurofood, société immatriculée à Dublin, est une filiale à 100 % de la société italienne Parmalat, chargée de financer les sociétés du groupe. Fin 2003, Parmalat est admise en Italie à une procédure d’administration extraordinaire.',
  procedure: '- Le 27 janvier 2004, à la demande d’une banque, la High Court irlandaise nomme un syndic provisoire d’Eurofood. Le 9 février 2004, Eurofood est admise en Italie à l’administration extraordinaire, et le tribunal de Parme situe ensuite son centre des intérêts principaux en Italie ; la High Court ouvre elle aussi la liquidation.\n- La Supreme Court irlandaise interroge la Cour de justice sur le règlement n° 1346/2000.',
  moyens: 'Où se trouve le centre des intérêts principaux d’une filiale contrôlée par une société mère étrangère ? Quel juge a ouvert le premier la procédure ? L’autre État peut-il refuser de la reconnaître ?',
  probleme: 'Quand deux juges veulent ouvrir la procédure principale d’une filiale, lequel l’emporte et le second peut-il contrôler la compétence du premier ?',
  solution: '- La présomption de centre des intérêts principaux **au siège statutaire** de la filiale ne cède que devant des éléments **objectifs et vérifiables par les tiers** (par exemple une société sans activité dans l’État de son siège). Le **contrôle** des choix économiques par une société mère étrangère **ne suffit pas**.\n- La procédure principale ouverte dans un État membre doit être **reconnue** dans les autres **sans contrôle de la compétence** du juge d’ouverture.\n- Constitue une décision d’ouverture celle qui entraîne le **dessaisissement** du débiteur et nomme un syndic de l’annexe C, ce qui inclut la nomination d’un syndic provisoire.\n- Un État peut refuser la reconnaissance si la décision viole **manifestement le droit d’être entendu**.',
  portee: '- Confiance mutuelle : la première décision d’ouverture l’emporte et seule une voie de recours dans l’État d’ouverture permet de la contester.\n- Ici, la procédure irlandaise, ouverte en premier, prévaut.',
  notions: [['Confiance mutuelle', 'chaque État fait confiance aux juges des autres États membres'], ['Dessaisissement', 'perte par le débiteur de ses pouvoirs de gestion sur son patrimoine']],
});
}

/* ---------- DIP : lieu d’exécution, établissement, propriété intellectuelle, consommateurs ---------- */
{
const cj = (celex, x) => CD.fichesArrets.push({ question: 1, officiel: 'https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:' + celex, verifie: '6 décembre 2026', sources: [], ...x });
cj('61976CJ0012', {
  ref: 'CJCE, 6 oct. 1976, Tessili, 12/76',
  juridiction: 'Cour de justice des Communautés européennes', date: '6 octobre 1976', numero: 'Affaire 12/76 (Tessili c. Dunlop)', publication: 'Arrêt rendu sur renvoi préjudiciel de l’Oberlandesgericht de Francfort-sur-le-Main (Allemagne)',
  faits: 'Une entreprise allemande de Hanau achète à un fabricant italien de Côme des combinaisons de ski pour dames, fabriquées selon ses indications et remises à Côme à un transporteur qu’elle a désigné. Après réclamations de ses clients, elle estime la marchandise défectueuse et non conforme.',
  procedure: '- Elle assigne le fabricant devant le tribunal de son siège, qui se déclare compétent. Sur appel du fabricant, l’Oberlandesgericht de Francfort interroge la Cour de justice sur l’article 5, point 1, de la Convention de Bruxelles.',
  moyens: 'Comment déterminer le « lieu où l’obligation a été ou doit être exécutée » ?',
  probleme: 'Le lieu d’exécution de l’obligation se détermine-t-il de façon autonome ou d’après une loi nationale ?',
  solution: 'Le lieu d’exécution est déterminé **conformément à la loi qui régit l’obligation litigieuse selon les règles de conflit de la juridiction saisie**.',
  portee: '- Méthode dite « Tessili » : le juge passe par la loi applicable au contrat.\n- Combinée avec De Bloos (même jour), elle reste la règle de l’article 7, point 1, sous a), du règlement Bruxelles I bis ; le b) l’écarte pour la vente et les services (Car Trim, Rehder).',
  notions: [['Lex contractus', 'loi applicable au contrat, désignée par les règles de conflit du for'], ['Lieu d’exécution', 'lieu où l’obligation litigieuse doit être exécutée']],
});
cj('62007CJ0533', {
  ref: 'CJCE, 23 avr. 2009, Falco, C-533/07',
  juridiction: 'Cour de justice des Communautés européennes, quatrième chambre', date: '23 avril 2009', numero: 'Affaire C-533/07 (Falco Privatstiftung et Rabitsch)', publication: 'Arrêt rendu sur renvoi préjudiciel de l’Oberster Gerichtshof (Autriche)',
  faits: 'Les titulaires de droits sur l’enregistrement d’un concert ont concédé à un cocontractant établi en Allemagne le droit d’exploiter les enregistrements vidéo, contre une redevance sur les ventes. Ils réclament cette redevance et une redevance supplémentaire, y compris pour les enregistrements audio, vendus selon eux sans fondement contractuel.',
  procedure: '- Le Handelsgericht Wien se déclare compétent pour l’ensemble ; l’Oberlandesgericht Wien juge au contraire que ni l’article 5, point 3, ni l’article 5, point 1, sous b), ne fondent la compétence pour la demande contractuelle.\n- L’Oberster Gerichtshof interroge la Cour de justice.',
  moyens: 'Le contrat de licence d’un droit de propriété intellectuelle est-il un contrat de « fourniture de services » au sens de l’article 5, point 1, sous b) ?',
  probleme: 'Le contrat de licence relève-t-il de la règle spéciale des services, ou de la règle générale de l’article 5, point 1, sous a) ?',
  solution: '- Le contrat par lequel le titulaire d’un droit de propriété intellectuelle **concède le droit de l’exploiter** contre rémunération **n’est pas un contrat de fourniture de services**.\n- Pour l’action en paiement de la rémunération, on applique l’article 5, point 1, sous a), en se référant à la **jurisprudence antérieure** sur la Convention de Bruxelles (De Bloos, Tessili).',
  portee: '- Définition du service : une **activité déterminée** exercée contre rémunération ; le concédant d’une licence n’accomplit pas de prestation, il s’engage seulement à laisser exploiter.\n- Définition reprise et assouplie par Corman-Collins (2013).',
  notions: [['Licence', 'autorisation d’exploiter un droit de propriété intellectuelle'], ['Service', 'activité déterminée réalisée contre rémunération']],
});
cj('62015CJ0191', {
  ref: 'CJUE, 28 juill. 2016, VKI c. Amazon, C-191/15',
  juridiction: 'Cour de justice de l’Union européenne, troisième chambre', date: '28 juillet 2016', numero: 'Affaire C-191/15', publication: 'Arrêt rendu sur renvoi préjudiciel de l’Oberster Gerichtshof (Autriche)',
  faits: 'Amazon EU, établie au Luxembourg, vend en ligne à des consommateurs autrichiens par le site amazon.de, sans établissement en Autriche. Ses conditions générales prévoient notamment l’application du droit luxembourgeois et divers traitements de données personnelles.',
  procedure: '- Le VKI, association autrichienne de consommateurs habilitée à agir en cessation, demande aux juges autrichiens d’interdire l’usage de toutes ces clauses.\n- Les juges du fond divergent sur la loi applicable. L’Oberster Gerichtshof interroge la Cour de justice sur Rome I, Rome II, la directive sur les clauses abusives et la directive sur les données personnelles.',
  moyens: 'Quelle loi régit l’action en cessation d’une association de consommateurs, et quelle loi régit l’appréciation des clauses ? La clause de choix de la loi du professionnel est-elle abusive ?',
  probleme: 'Quelle loi s’applique à l’action collective en cessation contre des clauses abusives utilisées dans des contrats en ligne transfrontières ?',
  solution: '- La loi applicable à **l’action en cessation** se détermine selon **Rome II**, article 6, paragraphe 1 (pratiques commerciales déloyales : loi du pays où les intérêts collectifs des consommateurs sont affectés).\n- La loi applicable à **l’appréciation d’une clause** se détermine toujours selon **Rome I**, que l’action soit individuelle ou collective.\n- Une clause non négociée désignant la loi du siège du professionnel est **abusive** si elle laisse croire au consommateur que seule cette loi s’applique, sans l’informer qu’il conserve la protection impérative de la loi de sa résidence (article 6, paragraphe 2, de Rome I).\n- Le traitement des données relève du droit de l’État vers lequel l’entreprise dirige ses activités si elle y traite les données dans le cadre des activités d’un établissement situé dans cet État.',
  portee: '- L’action en cessation est extracontractuelle : elle vise à prévenir un dommage futur, ce que Rome II couvre aussi.\n- La clause de choix de loi n’est pas interdite, mais elle doit être loyale et transparente.',
  notions: [['Action en cessation', 'action collective qui tend à faire interdire des clauses ou pratiques illicites'], ['Clause abusive', 'clause qui crée un déséquilibre significatif au détriment du consommateur']],
});
cj('62010CJ0523', {
  ref: 'CJUE, 19 avr. 2012, Wintersteiger, C-523/10',
  juridiction: 'Cour de justice de l’Union européenne, première chambre', date: '19 avril 2012', numero: 'Affaire C-523/10', publication: 'Arrêt rendu sur renvoi préjudiciel de l’Oberster Gerichtshof (Autriche)',
  faits: 'Wintersteiger, entreprise autrichienne, est titulaire depuis 1993 de la marque autrichienne « Wintersteiger » pour des machines d’entretien de skis. Depuis décembre 2008, son concurrent allemand Products 4U a réservé le mot clé « Wintersteiger » sur google.de : une recherche fait apparaître une annonce renvoyant vers des accessoires non autorisés, sans indiquer l’absence de lien entre les deux sociétés.',
  procedure: '- Wintersteiger agit en Autriche pour faire cesser l’usage de sa marque. L’Oberster Gerichtshof interroge la Cour de justice sur l’article 5, point 3, du règlement Bruxelles I.',
  moyens: 'Le juge de l’État où la marque est enregistrée est-il compétent alors que l’annonce est diffusée sur un site visant un autre État ?',
  probleme: 'Où localiser l’atteinte à une marque nationale commise par l’usage d’un mot clé sur un moteur de recherche d’un autre État ?',
  solution: 'Le litige peut être porté **soit devant les juridictions de l’État où la marque est enregistrée**, **soit devant celles de l’État du lieu d’établissement de l’annonceur**.',
  portee: '- Le dommage est lié au **titre national** : seul l’État d’enregistrement compte, et non chaque État où le site est accessible (différence avec eDate).\n- Le fait générateur est le lieu où l’annonceur a décidé de déclencher l’affichage, c’est-à-dire son établissement.',
  notions: [['Principe de territorialité', 'une marque nationale n’est protégée que dans l’État qui l’a enregistrée'], ['Mot clé (AdWord)', 'terme réservé par un annonceur pour afficher une publicité sur un moteur de recherche']],
});
cj('61978CJ0033', {
  ref: 'CJCE, 22 nov. 1978, Somafer, 33/78',
  juridiction: 'Cour de justice des Communautés européennes', date: '22 novembre 1978', numero: 'Affaire 33/78 (Somafer c. Saar-Ferngas)', publication: 'Arrêt rendu sur renvoi préjudiciel de l’Oberlandesgericht de Sarrebruck (Allemagne)',
  faits: 'Une entreprise allemande réclame à une entreprise française de démolition le remboursement de frais engagés pour protéger ses conduites de gaz pendant des travaux que celle-ci menait pour le Land de Sarre. L’entreprise française a en Allemagne un bureau présenté sur son papier à lettres comme sa « représentation pour l’Allemagne ».',
  procedure: '- L’Oberlandesgericht de Sarrebruck interroge la Cour de justice sur l’article 5, point 5, de la Convention de Bruxelles.',
  moyens: 'Comment définir la succursale, l’agence ou l’établissement, et les litiges relatifs à leur exploitation ?',
  probleme: 'À quelles conditions un bureau dans un autre État est-il un « établissement » permettant d’y assigner la société ?',
  solution: '- Les notions de l’article 5, point 5, s’interprètent **de façon autonome**.\n- L’établissement est un **centre d’opérations** qui se manifeste **durablement** vers l’extérieur comme le **prolongement d’une maison mère**, pourvu d’une **direction** et **matériellement équipé** pour négocier avec des tiers, qui n’ont pas à s’adresser directement à la maison mère.\n- L’« exploitation » couvre les litiges sur la **gestion** de l’établissement (location, personnel), sur les **engagements pris en son nom** pour la maison mère et à exécuter dans son État, et sur les **obligations non contractuelles** nées de ses activités sur place.\n- Le juge saisi relève les indices de l’existence d’un centre effectif d’opérations.',
  portee: '- Définition toujours utile pour l’article 7, point 5, du règlement Bruxelles I bis.\n- L’apparence créée à l’égard des tiers compte (Schotte, 1987).',
  notions: [['Établissement', 'centre d’opérations durable, avec direction et moyens matériels'], ['Maison mère', 'société dont l’établissement est le prolongement']],
});
cj('62008CJ0204', {
  ref: 'CJCE, 9 juill. 2009, Rehder, C-204/08',
  juridiction: 'Cour de justice des Communautés européennes, quatrième chambre', date: '9 juillet 2009', numero: 'Affaire C-204/08', publication: 'Arrêt rendu sur renvoi préjudiciel du Bundesgerichtshof (Allemagne)',
  faits: 'Un passager résidant à Munich réserve auprès d’Air Baltic, compagnie établie à Riga, un vol Munich-Vilnius. Le vol est annulé 30 minutes avant le départ ; il arrive à Vilnius, via Copenhague, avec plus de 6 heures de retard.',
  procedure: '- Il demande 250 euros d’indemnisation, sur le fondement du règlement n° 261/2004, à l’Amtsgericht Erding, dont dépend l’aéroport de Munich, qui se déclare compétent. L’Oberlandesgericht München retient au contraire le lieu du siège de la compagnie.\n- Le Bundesgerichtshof interroge la Cour de justice sur l’article 5, point 1, sous b), second tiret, du règlement Bruxelles I.',
  moyens: 'Où le service de transport aérien est-il fourni : au départ, à l’arrivée, ou au siège de la compagnie ?',
  probleme: 'Quel juge est compétent pour la demande d’indemnisation d’un passager aérien en matière contractuelle ?',
  solution: 'Pour un vol entre deux États membres, sur la base d’un contrat avec une seule compagnie qui est le transporteur effectif, le juge compétent est, **au choix du demandeur**, celui du **lieu de départ** ou du **lieu d’arrivée** de l’avion, tels que convenus dans le contrat.',
  portee: '- Deux lieux de fourniture du service, équivalents : la règle du lieu unique est assouplie quand le service est fourni en plusieurs endroits.\n- Le siège de la compagnie n’est pas retenu.',
  notions: [['Lieu de fourniture du service', 'lieu où le prestataire exécute sa prestation principale'], ['Règlement n° 261/2004', 'droits des passagers aériens en cas d’annulation ou de retard']],
});
}

/* ---------- DIP : immeubles, sociétés, clauses, litispendance, Internet ---------- */
{
const cj = (celex, x) => CD.fichesArrets.push({ question: 1, officiel: 'https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:' + celex, verifie: '6 décembre 2026', sources: [], ...x });
cj('61988CJ0115', {
  ref: 'CJCE, 10 janv. 1990, Reichert et Kockler, C-115/88',
  juridiction: 'Cour de justice des Communautés européennes, cinquième chambre', date: '10 janvier 1990', numero: 'Affaire C-115/88', publication: 'Arrêt rendu sur renvoi préjudiciel de la cour d’appel d’Aix-en-Provence (France)',
  faits: 'Un couple résidant en Allemagne, propriétaire d’immeubles à Antibes, donne la nue-propriété de ces biens à son fils par acte notarié. La Dresdner Bank, créancière du couple, attaque cette donation.',
  procedure: '- La banque agit devant le tribunal de grande instance de Grasse, lieu des biens, sur le fondement de l’article 1167 du code civil (action paulienne).\n- La cour d’appel d’Aix-en-Provence interroge la Cour de justice sur l’article 16, point 1, de la Convention de Bruxelles.',
  moyens: 'L’action paulienne visant un acte de disposition sur un immeuble relève-t-elle de la compétence exclusive du juge de l’immeuble ?',
  probleme: 'L’action paulienne portant sur la donation d’un immeuble est-elle une action « en matière de droits réels immobiliers » ?',
  solution: 'Non. **Ne relève pas** de l’article 16, point 1, l’action par laquelle un créancier demande que lui soit **déclaré inopposable** un acte de disposition sur un droit réel immobilier, passé par son débiteur **en fraude de ses droits**.',
  portee: '- La présence d’un immeuble dans les faits ne suffit pas : l’action paulienne protège un droit de créance, elle ne porte pas sur l’étendue ou la propriété d’un droit réel.\n- Sa qualification en matière contractuelle a ensuite été retenue par Feniks (2018).',
  notions: [['Nue-propriété', 'propriété sans l’usage ni les revenus du bien, réservés à l’usufruitier'], ['Action paulienne', 'action du créancier contre l’acte de son débiteur fait en fraude de ses droits']],
});
cj('62024CJ0791', {
  ref: 'CJUE, 4 juin 2026, Terve Production, C-791/24',
  juridiction: 'Cour de justice de l’Union européenne, première chambre', date: '4 juin 2026', numero: 'Affaire C-791/24', publication: 'Arrêt rendu sur renvoi préjudiciel de la Cour suprême de la République slovaque',
  faits: 'TERVE, société slovaque, et Intesa, société luxembourgeoise qui la contrôle, sont actionnaires de la banque slovaque VÚB. Le 18 décembre 2020, l’assemblée générale décide la fin de la cotation des actions. Intesa lance à la place de VÚB une offre publique d’achat, soumise au droit slovaque avec compétence des juges slovaques, puis exerce son droit de retrait obligatoire ; le 19 avril 2021, l’assemblée approuve le transfert des actions restantes à Intesa.',
  procedure: '- TERVE demande au tribunal de district de Bratislava une décision suppléant le refus d’Intesa d’accepter son projet de contrat de rachat. Le tribunal se déclare incompétent, faute de contrat et de clause attributive.\n- Sur appel puis recours, la Cour suprême slovaque interroge la Cour de justice sur les articles 7 et 24, point 2, du règlement Bruxelles I bis.',
  moyens: 'La demande du minoritaire relève-t-elle de la matière contractuelle ? La contestation de la résolution de l’assemblée relève-t-elle de la compétence exclusive du juge du siège ?',
  probleme: 'Quel juge est compétent pour les demandes d’un actionnaire minoritaire après un retrait de cotation et une offre publique d’achat ?',
  solution: '- La demande du minoritaire tendant à **suppléer par une décision de justice** le défaut d’acceptation de son projet de contrat de rachat par l’actionnaire majoritaire relève de la **matière contractuelle**.\n- La demande qui conteste la **validité de la résolution de l’assemblée générale** approuvant le transfert des actions relève de la **compétence exclusive** de l’article 24, point 2, lorsqu’elle est **préliminaire** à la demande précédente.',
  portee: '- Précision du domaine de l’article 24, point 2, dans la lignée d’E.ON Czech Holding (2018).\n- L’offre publique d’achat est un engagement librement assumé par l’actionnaire majoritaire.',
  notions: [['Offre publique d’achat (OPA)', 'offre adressée à tous les actionnaires d’acheter leurs titres à un prix donné'], ['Retrait de la cote', 'fin de l’admission des actions sur un marché boursier']],
});
cj('62023CJ0537', {
  ref: 'CJUE, 27 févr. 2025, Lastre c. Agora, C-537/23',
  juridiction: 'Cour de justice de l’Union européenne, première chambre', date: '27 février 2025', numero: 'Affaire C-537/23 (Società Italiana Lastre)', publication: 'Arrêt rendu sur renvoi préjudiciel de la Cour de cassation (France)',
  faits: 'Pour un ouvrage commandé par deux particuliers, la société française Agora achète des panneaux de bardage à la société italienne SIL. Le contrat donne compétence au tribunal de Brescia, mais réserve à SIL la faculté d’agir contre l’acheteur devant tout autre tribunal compétent, en Italie ou à l’étranger.',
  procedure: '- Les maîtres d’ouvrage assignent Agora et SIL devant le tribunal de Rennes ; Agora appelle SIL en garantie. SIL invoque la clause. Le tribunal rejette l’exception ; la cour d’appel de Rennes confirme en jugeant la clause illicite car déséquilibrée et imprécise.\n- Saisie du pourvoi de SIL, la Cour de cassation interroge la Cour de justice sur l’article 25 du règlement Bruxelles I bis.',
  moyens: 'Le caractère imprécis ou déséquilibré de la clause s’apprécie-t-il selon la loi de l’État désigné ou selon des critères européens ? Une clause asymétrique est-elle valable ?',
  probleme: 'Une clause attributive de juridiction asymétrique, qui laisse à une seule partie le choix de plusieurs tribunaux, est-elle valable ?',
  solution: '- Les griefs tirés du caractère **imprécis ou déséquilibré** de la clause s’apprécient selon des **critères autonomes** tirés de l’article 25, et non selon la loi nationale applicable à la « nullité quant au fond ».\n- Une clause **asymétrique** est **valable** si elle désigne des juridictions d’**États membres ou parties à la Convention de Lugano**, si elle identifie des **éléments objectifs suffisamment précis** pour que le juge vérifie sa compétence, et si elle ne contrevient pas aux règles protectrices (articles 15, 19, 23) ni aux compétences exclusives (article 24).',
  portee: '- La Cour admet les clauses asymétriques, fréquentes dans les contrats bancaires et commerciaux, sous conditions européennes.\n- Elle écarte l’approche française qui les annulait pour leur seul déséquilibre.',
  notions: [['Clause asymétrique', 'clause qui oblige une partie à saisir un tribunal précis et laisse à l’autre un choix plus large'], ['Convention de Lugano', 'convention de 2007 qui étend le système de Bruxelles à la Suisse, à la Norvège et à l’Islande']],
});
cj('62014CJ0322', {
  ref: 'CJUE, 21 mai 2015, El Majdoub, C-322/14',
  juridiction: 'Cour de justice de l’Union européenne, troisième chambre', date: '21 mai 2015', numero: 'Affaire C-322/14 (Jaouad El Majdoub c. CarsOnTheWeb.Deutschland)', publication: 'Arrêt rendu sur renvoi préjudiciel du Landgericht Krefeld (Allemagne)',
  faits: 'Un concessionnaire automobile de Cologne achète en ligne une voiture électrique à prix très favorable. Le vendeur annule la vente en invoquant des dommages constatés avant la livraison. Ses conditions générales, acceptées par un « clic », contiennent une clause attributive de juridiction en faveur d’un tribunal de Louvain (Belgique).',
  procedure: '- L’acheteur agit devant le Landgericht Krefeld pour obtenir le transfert de propriété. Le vendeur invoque la clause.\n- Le Landgericht interroge la Cour de justice sur l’article 23, paragraphe 2, du règlement Bruxelles I.',
  moyens: 'L’acceptation des conditions générales par un clic constitue-t-elle une transmission électronique permettant de consigner durablement la clause ?',
  probleme: 'La clause attributive de juridiction acceptée par « clic » respecte-t-elle l’exigence d’écrit ?',
  solution: 'Oui. L’acceptation par « clic » des conditions générales contenant la clause constitue une **transmission par voie électronique permettant de consigner durablement** la convention, **lorsqu’elle rend possible l’impression et la sauvegarde** du texte **avant la conclusion du contrat**.',
  portee: '- Adaptation de l’exigence de forme au contrat électronique.\n- Il n’est pas exigé que l’acheteur ait réellement sauvegardé ou imprimé le texte : il suffit qu’il ait pu le faire.',
  notions: [['Click-wrapping', 'acceptation des conditions générales en cochant une case ou en cliquant'], ['Support durable', 'moyen permettant de conserver et de reproduire une information']],
});
cj('61992CJ0406', {
  ref: 'CJCE, 6 déc. 1994, Tatry, C-406/92',
  juridiction: 'Cour de justice des Communautés européennes', date: '6 décembre 1994', numero: 'Affaire C-406/92', publication: 'Arrêt rendu sur renvoi préjudiciel de la Court of Appeal (Royaume-Uni)',
  faits: 'En 1988, une cargaison d’huile de soja appartenant à plusieurs propriétaires est transportée en vrac du Brésil vers Rotterdam et Hambourg à bord du navire Tatry, d’une compagnie polonaise. Les propriétaires des marchandises se plaignent d’une contamination par des hydrocarbures.',
  procedure: '- Le 18 novembre 1988, le propriétaire du navire saisit le tribunal de Rotterdam pour faire juger qu’il n’est pas responsable. Les propriétaires des marchandises agissent ensuite en Angleterre, notamment par une action in rem après la saisie d’un navire de la même compagnie.\n- La Court of Appeal interroge la Cour de justice sur les articles 21, 22 et 57 de la Convention de Bruxelles.',
  moyens: 'Les actions anglaises ont-elles la même cause, le même objet et les mêmes parties que l’action néerlandaise ? Sinon, sont-elles connexes ? Une convention spéciale sur la saisie des navires écarte-t-elle la Convention ?',
  probleme: 'Quand y a-t-il litispendance ou connexité entre des procédures engagées dans deux États sur le même transport ?',
  solution: '- Une convention spéciale n’écarte la Convention de Bruxelles **que pour les cas qu’elle règle**.\n- En cas de coïncidence **partielle** des parties, le juge saisi en second ne se dessaisit qu’à l’égard des parties qui sont aussi parties à la première procédure.\n- La demande en responsabilité et dommages-intérêts a **la même cause et le même objet** que la demande antérieure du défendeur en **déclaration de non-responsabilité**.\n- L’action in rem du droit anglais, poursuivie ensuite in personam, ne change pas cette identité.\n- La **connexité** suppose seulement un **risque de contrariété de décisions**, sans qu’il faille des conséquences juridiques qui s’excluent mutuellement.',
  portee: '- La « cause » comprend les faits et la règle juridique invoqués ; l’« objet » est le but de la demande.\n- L’action en déclaration de non-responsabilité, engagée en premier, bloque l’action en responsabilité ultérieure : c’est la course au juge (« torpille »).',
  notions: [['Litispendance', 'même demande portée devant deux juges : le second se dessaisit'], ['Connexité', 'demandes liées par un risque de décisions inconciliables']],
});
cj('62020CJ0595', {
  ref: 'CJUE, 10 févr. 2022, ShareWood, C-595/20',
  juridiction: 'Cour de justice de l’Union européenne, huitième chambre', date: '10 février 2022', numero: 'Affaire C-595/20', publication: 'Arrêt rendu sur renvoi préjudiciel de l’Oberster Gerichtshof (Autriche)',
  faits: 'Entre 2012 et 2014, un consommateur résidant en Autriche conclut avec la société suisse ShareWood un contrat-cadre et quatre contrats de vente de tecks et de balsas plantés au Brésil, pour plus de 300 000 euros. Le contrat comprend un bail lui donnant seulement le droit de faire pousser les arbres, et un contrat de services par lequel ShareWood les gère, les récolte, les vend et lui reverse le bénéfice net.',
  procedure: '- Le consommateur agit devant le tribunal de commerce de Vienne, notamment pour faire constater que ShareWood ne lui a pas transféré la propriété des arbres. Il est débouté en première instance et en appel.\n- L’Oberster Gerichtshof interroge la Cour de justice sur l’article 6, paragraphe 4, sous c), du règlement Rome I.',
  moyens: 'Ce contrat a-t-il pour objet un droit réel immobilier ou un bail d’immeuble, ce qui l’exclurait de la protection des consommateurs prévue par Rome I ?',
  probleme: 'La vente d’arbres plantés sur un terrain loué, dans un but de récolte lucrative, est-elle un contrat portant sur un droit réel immobilier ou un bail d’immeuble ?',
  solution: 'Non. Un contrat de vente, comprenant un bail et une prestation de services, portant sur des **arbres plantés sur un terrain loué dans le seul but de leur récolte à des fins lucratives**, **n’est pas** un contrat ayant pour objet un droit réel immobilier ou un bail d’immeuble.',
  portee: '- Le consommateur conserve donc la protection de l’article 6 de Rome I.\n- L’arrêt précise les frontières de la matière immobilière : l’objet réel du contrat est l’investissement dans les arbres, non l’usage du terrain.',
  notions: [['Contrat de consommation (Rome I, art. 6)', 'règle protectrice qui maintient les dispositions impératives de la loi de résidence du consommateur'], ['Droit réel immobilier', 'droit portant directement sur un immeuble, comme la propriété ou l’usufruit']],
});
cj('62016CJ0194', {
  ref: 'CJUE, gr. ch., 17 oct. 2017, Bolagsupplysningen, C-194/16',
  juridiction: 'Cour de justice de l’Union européenne, grande chambre', date: '17 octobre 2017', numero: 'Affaire C-194/16 (Bolagsupplysningen et Ilsjan)', publication: 'Arrêt rendu sur renvoi préjudiciel de la Riigikohus (Cour suprême, Estonie)',
  faits: 'Svensk Handel, fédération suédoise d’employeurs, inscrit sur son site Internet la société estonienne Bolagsupplysningen sur une « liste noire », en l’accusant de fraude. Environ 1 000 commentaires suivent, dont des appels à la violence contre la société et ses employés. Svensk Handel refuse de les retirer ; la société, active surtout en Suède, dit subir un préjudice quotidien.',
  procedure: '- Le 29 septembre 2015, la société et une employée saisissent le juge estonien pour obtenir la rectification des données, la suppression des commentaires et des dommages-intérêts.\n- Saisie de l’affaire, la Cour suprême estonienne interroge la Cour de justice sur l’article 7, point 2, du règlement Bruxelles I bis.',
  moyens: 'Une personne morale peut-elle agir au lieu du centre de ses intérêts ? Les demandes de rectification et de suppression peuvent-elles être portées devant le juge de chaque État où le site est accessible ?',
  probleme: 'Où une personne morale peut-elle agir contre une publication en ligne qui porte atteinte à ses droits de la personnalité ?',
  solution: '- Une **personne morale** peut agir en **rectification, suppression et réparation de l’intégralité du préjudice** devant les juges de l’État où se trouve **le centre de ses intérêts**, c’est-à-dire où elle exerce **la majeure partie de ses activités**, même si ce n’est pas l’État de son siège.\n- Les demandes de **rectification et de suppression**, **indivisibles**, ne peuvent pas être portées devant les juges de **chaque État où le contenu est accessible**.',
  portee: '- Extension d’eDate Advertising (2011) aux personnes morales.\n- La demande de rectification est indivisible : elle ne peut être présentée qu’à un juge compétent pour l’intégralité du dommage.\n- D’après la requête, la société exerçait l’essentiel de son activité en Suède : c’est au juge national de localiser le centre de ses intérêts.',
  notions: [['Centre des intérêts d’une personne morale', 'lieu où elle exerce l’essentiel de son activité économique'], ['Demande indivisible', 'demande qui ne peut pas être fractionnée par État']],
});
cj('62020CJ0251', {
  ref: 'CJUE, gr. ch., 21 déc. 2021, Gtflix Tv, C-251/20',
  juridiction: 'Cour de justice de l’Union européenne, grande chambre', date: '21 décembre 2021', numero: 'Affaire C-251/20 (Gtflix Tv c. DR)', publication: 'Arrêt rendu sur renvoi préjudiciel de la Cour de cassation (France)',
  faits: 'Gtflix Tv, société tchèque du divertissement pour adultes, reproche à un professionnel du même secteur domicilié en Hongrie d’avoir publié sur plusieurs sites et forums des propos dénigrants à son égard.',
  procedure: '- Gtflix Tv saisit le juge français pour obtenir la rectification et la suppression des contenus, ainsi que la réparation du préjudice subi en France.\n- La Cour de cassation interroge la Cour de justice sur l’article 7, point 2, du règlement Bruxelles I bis.',
  moyens: 'Le juge d’un État où les contenus sont accessibles, incompétent pour la rectification et la suppression, peut-il statuer sur la réparation du dommage subi dans cet État ?',
  probleme: 'La victime peut-elle demander au juge de chaque État d’accessibilité la réparation du dommage local, alors qu’il ne peut pas ordonner la suppression ?',
  solution: 'Oui. La personne qui agit à la fois en **rectification et suppression** et en **réparation** peut demander, devant les juges de **chaque État membre où les propos sont ou étaient accessibles**, la **réparation du préjudice causé dans cet État**, **bien que ces juges ne soient pas compétents** pour la rectification et la suppression.',
  portee: '- La grande chambre maintient la compétence fractionnée (« mosaïque ») de Shevill pour les dommages-intérêts.\n- Le demandeur peut dissocier ses demandes : suppression devant le juge compétent pour l’ensemble, réparation locale ailleurs.',
  notions: [['Compétence mosaïque', 'chaque juge d’un État d’accessibilité ne statue que sur le dommage subi dans cet État'], ['Dénigrement', 'propos qui jettent le discrédit sur une personne ou ses produits']],
});
}

/* ---------- DIP : arrêts de la Cour de cassation ---------- */
{
const cc = (id, x) => CD.fichesArrets.push({ officiel: 'https://www.legifrance.gouv.fr/juri/id/JURITEXT0000' + id, verifie: '6 décembre 2026', sources: [], ...x });
cc('28005553', {
  ref: 'Cass. 1re civ., 25 sept. 2013, n° 10-25.069',
  juridiction: 'Cour de cassation, première chambre civile', date: '25 septembre 2013', numero: 'Pourvoi n° 10-25.069', ecli: 'ECLI:FR:CCASS:2013:C100980', publication: 'Inédit (non publié au Bulletin)',
  faits: 'Le 4 décembre 1992, le gérant d’une société française, qui détient 40 % de son capital, conclut avec une société italienne exerçant la même activité un pacte d’actionnaires : la société italienne s’engage à racheter ses actions à un certain prix s’il est démis de ses fonctions. Après la fin de ses fonctions, il réclame ce prix.',
  procedure: '- Le 29 mars 1994, il assigne la société italienne devant le tribunal de commerce de Nice, qui est saisi d’une exception d’incompétence au profit des juges italiens.\n- Par arrêt du 19 mai 2005, la cour d’appel de Nîmes rejette l’exception : faute de choix de loi, elle soumet l’obligation litigieuse à la loi française au vu d’un ensemble d’éléments (nationalités, siège, lieu de signature, objet), puis situe le lieu d’exécution en France. Un second arrêt statue au fond en 2010.\n- La société italienne se pourvoit en cassation.',
  moyens: 'Le pourvoi reproche à la cour d’appel d’avoir déterminé la loi applicable à l’obligation sans appliquer la règle de conflit de la Convention de Rome.',
  probleme: 'Pour localiser le lieu d’exécution de l’obligation litigieuse, le juge peut-il déterminer la loi applicable par un simple faisceau d’indices ?',
  solution: '- **Cassation** de l’arrêt sur la compétence, pour **défaut de base légale**, au visa de l’article 5-1 de la Convention de Bruxelles et de l’article 4-2 de la Convention de Rome : la cour d’appel devait rechercher **quelle loi était applicable à l’obligation litigieuse en vertu de la règle de conflit** de l’article 4-2.\n- L’arrêt au fond est annulé **par voie de conséquence** (article 625 du code de procédure civile).',
  portee: '- Application de la méthode Tessili-De Bloos : obligation litigieuse, puis loi applicable selon la règle de conflit, puis lieu d’exécution selon cette loi.\n- Une accumulation d’indices ne remplace pas la règle de conflit (présomption de la prestation caractéristique).\n- Raisonnement encore utile pour l’article 7, point 1, sous a), du règlement Bruxelles I bis.',
  notions: [['Défaut de base légale', 'motifs insuffisants pour permettre à la Cour de cassation de contrôler l’application de la loi'], ['Prestation caractéristique', 'critère de la Convention de Rome pour désigner la loi applicable à défaut de choix']],
});
cc('28209445', {
  ref: 'Cass. com., 13 nov. 2013, n° 13-13.586',
  juridiction: 'Cour de cassation, chambre commerciale', date: '13 novembre 2013', numero: 'Pourvoi n° 13-13.586', ecli: 'ECLI:FR:CCASS:2013:CO01080', publication: 'Inédit (non publié au Bulletin)',
  faits: 'Le 31 août 2004, Groupe Canal + concède à son ancienne filiale néerlandaise une licence sur la marque Benelux « Canal Digitaal » jusqu’au 30 juin 2005. Le contrat, soumis à la loi française, désigne les juges parisiens. La société luxembourgeoise M7 Group, qui a repris l’activité de télévision payante du licencié aux Pays-Bas, continue d’exploiter la marque après le terme.',
  procedure: '- Groupe Canal + assigne l’ancien licencié et M7 Group devant le tribunal de commerce de Paris, en application de la clause. Le tribunal se déclare compétent ; par arrêt du 12 février 2013, la cour d’appel de Paris rejette le contredit.\n- M7 Group se pourvoit en cassation.',
  moyens: 'Selon le pourvoi, la clause ne peut être opposée à un tiers au contrat que s’il y a donné son consentement effectif dans les conditions de l’article 23 du règlement Bruxelles I (Refcomp).',
  probleme: 'La clause attributive de juridiction d’un contrat de licence est-elle opposable au repreneur qui invoque ce contrat ?',
  solution: '**Rejet.** M7 Group s’était prévalue auprès de Groupe Canal + de ce qu’elle utilisait la marque **conformément au contrat**, tacitement prolongé aux conditions initiales. Se prévalant ainsi **des droits et obligations du précédent licencié**, la clause lui était opposable, sans autre recherche.',
  portee: '- La Cour de cassation distingue cette situation de celle de Refcomp : celui qui invoque le contrat à son profit doit en accepter la clause.\n- La fiche du cours attribuait l’arrêt à la première chambre civile : il émane de la chambre commerciale.',
  notions: [['Opposabilité de la clause', 'possibilité de l’invoquer contre une personne qui ne l’a pas signée'], ['Tacite reconduction', 'prolongation d’un contrat par le comportement des parties']],
});
cc('46990182', {
  ref: 'Cass. 1re civ., 11 janv. 2023, n° 21-17.092',
  juridiction: 'Cour de cassation, première chambre civile', date: '11 janvier 2023', numero: 'Pourvoi n° 21-17.092 (arrêt n° 20 F-B)', ecli: 'ECLI:FR:CCASS:2023:C100020', publication: 'Publié au Bulletin',
  faits: 'Une société anglaise, créancière d’un homme, pratique en France une saisie conservatoire des parts d’une société civile immobilière. Elle s’appuie sur une ordonnance de la High Court du 22 juin 2018 qui désigne son débiteur comme le propriétaire réel de ces parts, détenues fictivement par son épouse.',
  procedure: '- Les époux contestent la saisie devant le juge de l’exécution. Par arrêt du 25 mars 2021, la cour d’appel de Versailles rejette leurs demandes.\n- Le débiteur se pourvoit en cassation.',
  moyens: 'Le pourvoi soutient que la décision anglaise ne pouvait être reconnue, car elle méconnaîtrait la compétence exclusive des juges français pour la validité des inscriptions sur les registres publics (article 24, point 3, et article 45 du règlement Bruxelles I bis).',
  probleme: 'Une décision étrangère sur la propriété réelle de parts sociales inscrites au registre français méconnaît-elle la compétence exclusive en matière d’inscriptions sur les registres publics ?',
  solution: '**Rejet.** La compétence exclusive en matière de validité des inscriptions sur les registres publics **ne concerne que le contentieux de la validité formelle des inscriptions**, lié au droit de l’État qui tient le registre. La décision anglaise, portant sur la **propriété réelle** des parts, ne concernait pas la validité des inscriptions au registre du commerce et des sociétés.',
  portee: '- La Cour de cassation applique la lecture stricte des compétences exclusives retenue par la Cour de justice.\n- La décision étrangère peut donc être reconnue et servir de fondement à la saisie en France.',
  notions: [['Saisie conservatoire', 'mesure qui rend un bien indisponible pour garantir une créance'], ['Refus de reconnaissance', 'une décision rendue en violation d’une compétence exclusive n’est pas reconnue']],
});
cc('47635603', {
  ref: 'Cass. 1re civ., 17 mai 2023, n° 22-16.489',
  juridiction: 'Cour de cassation, première chambre civile', date: '17 mai 2023', numero: 'Pourvoi n° 22-16.489 (arrêt n° 338 F-D)', ecli: 'ECLI:FR:CCASS:2023:C100338', publication: 'Inédit (non publié au Bulletin)',
  faits: 'La société française Finamur consent un crédit-bail sur un ensemble immobilier industriel situé à Nantes. Le contrat est repris par une société allemande, radiée du registre du commerce de Hambourg en 2017. Les loyers ne sont plus payés. Finamur demande des dommages-intérêts au gérant de la société allemande, qui réside en France, en lui reprochant notamment une dissolution fautive.',
  procedure: '- Le gérant soulève l’incompétence de la juridiction nantaise. Par arrêt du 8 mars 2022, la cour d’appel de Rennes la déclare compétente, en relevant notamment que le litige ne présentait aucun élément d’extranéité.\n- Le gérant se pourvoit en cassation.',
  moyens: 'Le pourvoi invoque la compétence exclusive des juges du siège en matière de dissolution des sociétés (article 24, point 2) et reproche à la cour d’appel d’avoir relevé d’office un moyen sans inviter les parties à s’expliquer.',
  probleme: 'L’action en responsabilité contre le gérant d’une société étrangère dissoute relève-t-elle de la compétence exclusive des juges du siège ?',
  solution: '- Sur la compétence exclusive : **non**. L’action n’a pas pour **objet principal** la dissolution de la société allemande, mais la **responsabilité personnelle** du gérant domicilié en France ; la dissolution n’est qu’un élément pour caractériser sa faute.\n- **Cassation** pourtant, au visa de l’article 16 du code de procédure civile : la cour d’appel a relevé d’office l’inapplicabilité du règlement, faute d’extranéité, **sans inviter les parties à présenter leurs observations**.',
  portee: '- Reprise du critère de l’objet principal (BVG, 2011).\n- Un raisonnement juste sur l’exclusivité ne sauve pas une procédure irrégulière : le principe de la contradiction s’impose au juge.',
  notions: [['Principe de la contradiction', 'le juge ne peut fonder sa décision sur un moyen relevé d’office sans débat'], ['Crédit-bail immobilier', 'location d’un immeuble avec option d’achat en fin de contrat']],
});
}
{
const cc = (id, x) => CD.fichesArrets.push({ officiel: 'https://www.legifrance.gouv.fr/juri/id/JURITEXT0000' + id, verifie: '6 décembre 2026', sources: [], ...x });
cc('45939993', {
  ref: 'Civ. 1re, 15 juin 2022, n° 21-10.742',
  juridiction: 'Cour de cassation, première chambre civile', date: '15 juin 2022', numero: 'Pourvoi n° 21-10.742', ecli: 'ECLI:FR:CCASS:2022:C100482', publication: 'Publié au Bulletin',
  faits: 'La société française Immobilière 3F ordonne plusieurs virements, depuis son compte ouvert à Paris à la Société générale, vers un compte ouvert au Portugal dans une banque portugaise. Les coordonnées lui avaient été transmises par un escroc qui se faisait passer pour le chef comptable d’un partenaire français (fraude au changement de RIB).',
  procedure: '- Elle assigne les deux banques en France pour manquement à leurs obligations professionnelles. La banque portugaise conteste la compétence française.\n- Par arrêt du 4 novembre 2020, la cour d’appel de Paris retient l’incompétence : le dommage serait survenu au Portugal, lieu de l’appropriation des fonds par le débit du compte destinataire.\n- Immobilière 3F se pourvoit en cassation.',
  moyens: 'Le pourvoi soutient que le dommage s’est réalisé en France, dès le débit de son compte parisien, et invoque la jurisprudence Kolassa et Löber.',
  probleme: 'Où se matérialise le préjudice purement financier d’une victime de fraude au virement, au sens de l’article 7, point 2, du règlement Bruxelles I bis ?',
  solution: '**Cassation** pour défaut de base légale. Le préjudice purement financier s’était réalisé **directement sur un compte bancaire de la victime ouvert en France**, à la suite d’un virement destiné à un cocontractant français dont la qualité avait été usurpée. Pour écarter la compétence française, la cour d’appel devait **rechercher si les autres circonstances particulières** de l’affaire n’attribuaient pas compétence à une autre juridiction.',
  portee: '- La Cour de cassation applique Kolassa, Universal Music et Löber : le compte débité est un point de départ, mais il faut examiner les autres indices.\n- Le lieu du compte receveur ne suffit pas à lui seul à localiser le dommage.',
  notions: [['Fraude au changement de RIB', 'escroquerie consistant à faire payer sur un compte frauduleux'], ['Préjudice purement financier', 'perte d’argent sans atteinte à une personne ou à un bien matériel']],
});
cc('52970347', {
  ref: 'Civ. 1re, 26 nov. 2025, n° 24-18.375',
  juridiction: 'Cour de cassation, première chambre civile', date: '26 novembre 2025', numero: 'Pourvoi n° 24-18.375', ecli: 'ECLI:FR:CCASS:2025:C100761', publication: 'Inédit (non publié au Bulletin)',
  faits: 'Un particulier est démarché par une société française se présentant comme filiale d’une banque allemande. En 2020, il ordonne plusieurs virements, depuis un compte en France, vers des comptes ouverts en Pologne. Les fonds sont détournés.',
  procedure: '- Il assigne en France notamment la banque polonaise et la banque allemande. Celles-ci contestent la compétence française.\n- Par arrêt du 3 avril 2024, la cour d’appel de Paris retient l’incompétence : le dommage serait survenu en Pologne, lieu du compte receveur, et le fait causal en Allemagne.\n- Le demandeur se pourvoit en cassation.',
  moyens: 'Le pourvoi invoque la jurisprudence Kolassa, Universal Music et Löber : le compte débité en France et les autres circonstances devaient être examinés.',
  probleme: 'Le juge peut-il écarter la compétence française en ne retenant que le lieu du compte qui a reçu les fonds détournés ?',
  solution: '**Cassation partielle** pour défaut de base légale, à l’égard de la banque allemande. Tous les versements avaient été faits depuis un **compte ouvert en France**, de sorte que le préjudice financier s’y était réalisé, après un **démarchage par une société française** se présentant comme filiale de la banque allemande. La cour d’appel devait rechercher si ces circonstances ne concouraient pas à la compétence française **tout en permettant au défendeur de prévoir raisonnablement** le juge saisi.',
  portee: '- Compte débité et démarchage en France peuvent former un faisceau d’indices.\n- La Cour de cassation intègre l’exigence de prévisibilité de l’arrêt BP (2021).\n- Le lieu du compte receveur ne décide pas seul.',
  notions: [['Démarchage', 'sollicitation d’un client à son domicile ou à distance pour lui proposer un placement'], ['Prévisibilité', 'le défendeur doit pouvoir prévoir raisonnablement le juge devant lequel il sera attrait']],
});
cc('52267609', {
  ref: 'Civ. 1re, 17 sept. 2025, n° 22-12.965',
  juridiction: 'Cour de cassation, première chambre civile', date: '17 septembre 2025', numero: 'Pourvoi n° 22-12.965', ecli: 'ECLI:FR:CCASS:2025:C100581', publication: 'Publié au Bulletin',
  faits: 'La société française Agora achète des panneaux de bardage à la société italienne SIL. Les conditions générales donnent compétence au tribunal de Brescia, mais SIL « se réserve la faculté » d’agir contre l’acheteur devant un autre tribunal compétent en Italie ou à l’étranger. Les maîtres d’ouvrage assignent les constructeurs et le fournisseur ; Agora appelle SIL en garantie.',
  procedure: '- Par arrêt du 4 novembre 2021, la cour d’appel de Rennes rejette l’exception d’incompétence de SIL, en jugeant la clause illicite car déséquilibrée et imprécise.\n- Le 13 avril 2023, la Cour de cassation interroge la Cour de justice, qui répond le 27 février 2025 (Società Italiana Lastre, C-537/23).',
  moyens: 'SIL soutient que la validité de la clause devait être appréciée selon le droit italien et qu’elle n’était pas illicite.',
  probleme: 'La clause asymétrique désignant un tribunal italien, avec faculté pour le vendeur de saisir « tout autre tribunal compétent », est-elle valable ?',
  solution: '- La cour d’appel a **à bon droit** apprécié la précision et l’équilibre de la clause selon des **critères autonomes** de l’article 25.\n- Mais, sur un moyen relevé d’office : dans une relation sans lien objectif avec un État ni membre de l’Union ni partie à la Convention de Lugano II, la faculté de saisir « tout autre tribunal compétent » **renvoie aux règles générales de compétence** du règlement et de cette convention ; la clause est donc **suffisamment précise et valide**.\n- **Cassation sans renvoi** : les juridictions françaises sont **incompétentes** pour la demande en garantie d’Agora contre SIL.',
  portee: '- Suite française de l’affaire Lastre : la Cour de cassation interprète la clause pour lui donner un effet utile, au nom de l’autonomie de la volonté.\n- Lecture favorable aux clauses asymétriques, discutée en doctrine.',
  notions: [['Cassation sans renvoi', 'la Cour de cassation met fin au litige sans renvoyer l’affaire à une autre cour d’appel'], ['Effet utile', 'interprétation qui permet à une clause de produire un effet plutôt que d’être annulée']],
});
cc('07015807', {
  ref: 'Civ. 1re, 17 déc. 1985, Compagnie des signaux, n° 84-16.338',
  juridiction: 'Cour de cassation, première chambre civile', date: '17 décembre 1985', numero: 'Pourvoi n° 84-16.338', publication: 'Publié au Bulletin. Aucun identifiant ECLI n’est indiqué sur Légifrance ni sur le site de la Cour de cassation.',
  faits: 'En 1979, la société parisienne Sorelec conclut avec une autorité libyenne un marché de construction d’écoles et de logements, soumis à la loi libyenne avec compétence des tribunaux libyens. Elle s’associe à la Compagnie de signaux et d’entreprises électriques (CSEE), également parisienne, par une convention de groupement liée au sort du marché principal, puis lui sous-traite la moitié des travaux, avec la même clause. Le juge libyen désigne un expert à la demande de Sorelec.',
  procedure: '- La CSEE, qui reproche à Sorelec d’avoir conservé des fonds du client libyen, demande une expertise au juge des référés du tribunal de commerce de Paris, qui refuse.\n- Par arrêt du 12 juillet 1984, la cour d’appel de Paris déclare la juridiction française incompétente.\n- La CSEE se pourvoit en cassation.',
  moyens: 'Selon le pourvoi, le juge des référés français reste compétent pour une mesure d’instruction malgré la clause, et une clause attributive de juridiction serait nulle lorsqu’elle déroge aux règles de compétence internationale tirées des articles 42 et suivants du code de procédure civile.',
  probleme: 'Une clause attribuant compétence à un juge étranger, dans un contrat international entre sociétés françaises, est-elle licite ?',
  solution: '**Rejet.**\n- Les clauses prorogeant la compétence internationale sont **en principe licites** lorsqu’il s’agit d’un **litige international** et que la clause **ne fait pas échec à la compétence territoriale impérative** d’une juridiction française.\n- L’article 48 du code de procédure civile n’interdit pas les clauses qui ne modifient la compétence territoriale interne qu’en conséquence d’une modification de la compétence internationale.\n- Par la convention de groupement, la CSEE avait adhéré aux clauses du contrat de base ; les parties pouvaient soumettre aux juges libyens même les demandes relevant du juge des référés.',
  portee: '- Arrêt de principe de la conception libérale française, hors règlement européen.\n- Le caractère international du litige suffit, même entre deux sociétés françaises.\n- La Cour réserve la compétence du juge des référés français en cas d’urgence ou de péril.',
  notions: [['Prorogation de compétence', 'attribution par les parties de compétence à un juge normalement incompétent'], ['Article 48 du code de procédure civile', 'interdiction de principe des clauses de compétence territoriale en droit interne']],
});
}
{
const cc = (id, x) => CD.fichesArrets.push({ officiel: 'https://www.legifrance.gouv.fr/juri/id/JURITEXT0000' + id, verifie: '6 décembre 2026', sources: [], ...x });
const sansEcli = 'Publié au Bulletin. Aucun identifiant ECLI n’est indiqué sur Légifrance ni sur le site de la Cour de cassation.';
cc('06961701', {
  ref: 'Civ. 1re, 30 oct. 1962, Scheffel',
  juridiction: 'Cour de cassation, première chambre civile', date: '30 octobre 1962', numero: 'Pourvoi n° 61-11.306', publication: sansEcli,
  faits: 'Un Allemand domicilié en France demande le divorce, devant le tribunal de son domicile, contre son épouse de même nationalité, qui réside en Allemagne. Le juge conciliateur se déclare compétent.',
  procedure: '- L’épouse soulève ensuite l’incompétence absolue des juridictions françaises pour un divorce entre époux allemands dont le dernier domicile commun était en Allemagne. Par arrêt confirmatif du 1er décembre 1960, la cour d’appel de Nancy rejette l’exception.\n- L’épouse se pourvoit en cassation.',
  moyens: 'Selon le pourvoi, les juridictions françaises seraient incompétentes pour connaître d’un divorce entre étrangers.',
  probleme: 'La nationalité étrangère des parties rend-elle les juridictions françaises incompétentes ? Comment se détermine leur compétence internationale ?',
  solution: '**Rejet.** « L’extranéité des parties n’est pas une cause d’incompétence des juridictions françaises », dont la **compétence internationale se détermine par extension des règles de compétence territoriale interne**. Il en est ainsi pour un divorce entre étrangers lorsque le mari demandeur a en France son domicile, qui est alors le domicile légal de la femme (ancien article 108 du code civil).',
  portee: '- Arrêt de principe : fin de l’ancienne incompétence des tribunaux français dans les litiges entre étrangers.\n- Avec Pelassa (1959), il fonde l’extension à l’ordre international des règles de compétence territoriale interne.\n- La règle sur le domicile légal de la femme est aujourd’hui abandonnée.',
  notions: [['Extension des règles internes', 'les critères de compétence territoriale du code de procédure civile servent aussi à fixer la compétence internationale'], ['Extranéité', 'présence d’un élément étranger dans le litige']],
});
cc('07052608', {
  ref: 'Civ. 1re, 23 mai 2006, Prieur, n° 04-12.777',
  juridiction: 'Cour de cassation, première chambre civile', date: '23 mai 2006', numero: 'Pourvoi n° 04-12.777', publication: sansEcli,
  faits: 'Deux époux, nés en Suisse, s’y sont mariés le 15 octobre 1993 sous un contrat de mariage régi par le droit suisse et y ont résidé. Par jugement du 16 avril 1996, le tribunal de Genève annule le mariage pour vice du consentement, à la demande de l’épouse.',
  procedure: '- L’épouse demande l’exequatur du jugement en France. Par arrêt du 10 décembre 2002, la cour d’appel de Poitiers le déclare exécutoire.\n- Le mari, français, se pourvoit en cassation.',
  moyens: 'Selon le pourvoi, le défendeur français n’ayant pas renoncé à son privilège de juridiction, les tribunaux français étaient exclusivement compétents en vertu de l’article 15 du code civil.',
  probleme: 'L’article 15 du code civil empêche-t-il la reconnaissance en France d’une décision étrangère rendue contre un Français ?',
  solution: '**Rejet.** L’article 15 du code civil **ne consacre qu’une compétence facultative** de la juridiction française, **impropre à exclure la compétence indirecte** d’un tribunal étranger, dès lors que le litige se rattache **de manière caractérisée** à l’État du juge saisi et que le choix de ce juge **n’est pas frauduleux**. Tel était le cas ici.',
  portee: '- Revirement : fin du caractère exclusif indirect des privilèges de juridiction (articles 14 et 15 du code civil).\n- Il complète Simitch (1985) : lien caractérisé et absence de fraude suffisent pour la compétence indirecte.',
  notions: [['Privilège de juridiction', 'droit pour un Français de plaider devant le juge français (articles 14 et 15 du code civil)'], ['Compétence indirecte', 'compétence du juge étranger vérifiée par le juge français au stade de la reconnaissance']],
});
cc('07051881', {
  ref: 'Soc., 10 mai 2006, Moukarim, n° 03-46.593',
  juridiction: 'Cour de cassation, chambre sociale', date: '10 mai 2006', numero: 'Pourvoi n° 03-46.593', publication: sansEcli,
  faits: 'Une Nigériane de 22 ans est engagée le 13 octobre 1994 à Lagos comme employée de maison par un Britannique, placée par sa famille avec l’obligation de le suivre à l’étranger, une rémunération dérisoire et l’interdiction de rentrer dans son pays avant un certain temps ; l’épouse de l’employeur retient son passeport. Elle s’enfuit alors qu’elle se trouve à Nice, où l’employeur réside.',
  procedure: '- Elle saisit le conseil de prud’hommes en paiement de salaires et d’une indemnité pour travail dissimulé. Par arrêt du 24 juin 2003, la cour d’appel d’Aix-en-Provence retient la compétence française et applique la loi française.\n- L’employeur se pourvoit en cassation.',
  moyens: 'Selon le pourvoi, le contrat, conclu et habituellement exécuté au Nigéria, relevait de la loi et des juridictions nigérianes.',
  probleme: 'L’employeur peut-il invoquer les règles de conflit pour écarter le juge et la loi français lorsque la salariée a été employée dans des conditions portant atteinte à sa liberté ?',
  solution: '**Rejet**, par substitution de motifs. **L’ordre public international s’oppose** à ce qu’un employeur se prévale des règles de conflit de juridictions et de lois pour **décliner la compétence des juridictions françaises** et **évincer la loi française**, dans un différend **rattaché à la France**, élevé par un salarié placé à son service sans manifestation personnelle de sa volonté et **employé dans des conditions ayant méconnu sa liberté individuelle**.',
  portee: '- L’ordre public international intervient ici dès le stade de la compétence, pour garantir l’accès au juge.\n- Cas évoqué avec le déni de justice (NIOC, 2005) : un lien avec la France reste exigé.',
  notions: [['Ordre public international', 'principes essentiels du droit français qui écartent la loi ou la compétence normalement désignée'], ['Substitution de motifs', 'la Cour de cassation remplace un motif erroné par un motif de pur droit']],
});
cc('07052101', {
  ref: 'Civ. 1re, 1er févr. 2005, NIOC, n° 01-13.742 et 02-15.237',
  juridiction: 'Cour de cassation, première chambre civile', date: '1er février 2005', numero: 'Pourvois n° 01-13.742 et 02-15.237 (joints)', publication: sansEcli,
  faits: 'En 1968, l’État d’Israël et la société iranienne NIOC concluent un accord pétrolier avec une clause d’arbitrage : à défaut d’accord des deux arbitres, le président de la Chambre de commerce internationale de Paris nommera le troisième. Un litige survient en 1994 ; Israël refuse de désigner son arbitre.',
  procedure: '- La NIOC demande au président du tribunal de grande instance de Paris de désigner le deuxième arbitre ; il se déclare incompétent le 9 février 2000.\n- Par arrêt du 29 mars 2001, la cour d’appel de Paris annule cette décision et impartit un délai à Israël ; faute de désignation, elle nomme l’arbitre par arrêt du 8 novembre 2001.\n- L’État d’Israël se pourvoit en cassation.',
  moyens: 'Selon le pourvoi, le juge français était incompétent, l’arbitrage ne devant pas se dérouler en France ni être soumis à la loi de procédure française, et la NIOC pouvait saisir d’autres juridictions.',
  probleme: 'Le juge français peut-il se déclarer compétent pour aider à constituer un tribunal arbitral lorsqu’une partie est privée de tout accès à un juge ?',
  solution: '**Rejet.** L’impossibilité pour une partie d’accéder au juge, **fût-il arbitral**, et d’exercer ainsi un droit relevant de l’**ordre public international** (principes de l’arbitrage international et article 6, § 1, de la Convention européenne des droits de l’homme), constitue un **déni de justice** qui fonde la compétence internationale du président du tribunal de grande instance de Paris, **dès lors qu’il existe un rattachement avec la France**. Ici, l’impossibilité de saisir les juges israéliens ou iraniens était générale et durable, et le lien avec la France, même ténu, résultait du choix du président de la CCI de Paris.',
  portee: '- Le déni de justice devient un chef autonome de compétence internationale.\n- Protection concrète du droit au juge, à condition d’un lien avec la France.',
  notions: [['Déni de justice', 'impossibilité pour un plaideur d’accéder à un juge'], ['Juge d’appui', 'juge étatique qui aide à constituer le tribunal arbitral']],
});
}
{
const cc = (id, x) => CD.fichesArrets.push({ officiel: 'https://www.legifrance.gouv.fr/juri/id/JURITEXT0000' + id, verifie: '6 décembre 2026', sources: [], ...x });
const sansEcli = 'Publié au Bulletin. Aucun identifiant ECLI n’est indiqué sur Légifrance ni sur le site de la Cour de cassation.';
cc('06963473', {
  ref: 'Civ. 1re, 7 janv. 1964, Münzer',
  juridiction: 'Cour de cassation, première chambre civile', date: '7 janvier 1964', numero: 'Pourvoi n° 62-12.438', publication: sansEcli,
  faits: 'Un jugement de l’État de New York du 29 juin 1926 prononce la séparation de corps de deux époux et alloue à la femme une pension de 35 dollars par semaine. Un jugement du 10 avril 1958 condamne le mari à payer près de 77 000 dollars d’arriérés. Le mari s’installe à Nice ; l’épouse demande l’exequatur des deux décisions.',
  procedure: '- Par arrêt partiellement infirmatif du 8 mai 1962, la cour d’appel d’Aix-en-Provence accorde l’exequatur.\n- Le mari se pourvoit en cassation.',
  moyens: 'Selon le pourvoi, la décision américaine heurtait l’ordre public (« les dettes alimentaires ne s’arréragent pas », prescription quinquennale), et le juge devait pouvoir réviser le montant de la pension.',
  probleme: 'Le juge français de l’exequatur peut-il réviser au fond la décision étrangère ? Que doit-il vérifier ?',
  solution: '**Rejet.**\n- Pour accorder l’exequatur, le juge français doit s’assurer que **cinq conditions** sont remplies : **compétence** du tribunal étranger, **régularité de la procédure** suivie, **application de la loi compétente** selon les règles françaises de conflit, conformité à **l’ordre public international**, **absence de fraude à la loi**.\n- Cette vérification constitue **en toute matière** l’expression et la limite du contrôle du juge, **sans révision au fond**.\n- L’ordre public, qui n’intervient que par son **effet atténué** pour des droits acquis à l’étranger, n’était pas méconnu.',
  portee: '- Abandon de la révision au fond : point de départ du système moderne de l’exequatur.\n- Les conditions ont ensuite été réduites : régularité de la procédure absorbée par l’ordre public (Bachir, 1967), contrôle de la loi appliquée supprimé (Cornelissen, 2007).',
  notions: [['Exequatur', 'décision qui rend exécutoire en France un jugement étranger'], ['Effet atténué de l’ordre public', 'l’ordre public est moins exigeant pour des droits acquis à l’étranger']],
});
cc('06976566', {
  ref: 'Civ. 1re, 4 oct. 1967, Bachir',
  juridiction: 'Cour de cassation, première chambre civile', date: '4 octobre 1967', numero: 'Pourvoi n° 66-10.294', publication: sansEcli,
  faits: 'La cour d’appel de Dakar prononce le divorce de deux époux à la demande de la femme, lui confie la garde de l’enfant et lui alloue une pension. Elle demande l’exequatur de cet arrêt en France.',
  procedure: '- Par arrêt du 30 novembre 1965, la cour d’appel d’Aix-en-Provence accorde l’exequatur.\n- Le mari, français, se pourvoit en cassation.',
  moyens: 'Le mari soutient n’avoir pas renoncé à son privilège de juridiction (article 15 du code civil) et invoque plusieurs irrégularités de la procédure sénégalaise (commission rogatoire, tentative de conciliation, indication inexacte de son domicile).',
  probleme: 'Comment le juge de l’exequatur contrôle-t-il la régularité de la procédure suivie devant le juge étranger ?',
  solution: '**Rejet.**\n- Le Français peut **renoncer, même tacitement**, au privilège de l’article 15 ; les juges du fond ont souverainement constaté cette renonciation.\n- Si le juge de l’exequatur doit vérifier la régularité du procès étranger, cette condition **s’apprécie uniquement par rapport à l’ordre public international français et au respect des droits de la défense**. Le mari, présent ou représenté à toutes les étapes, ne démontrait aucune atteinte à ses intérêts.',
  portee: '- La régularité de la procédure n’est plus contrôlée au regard de la loi de procédure étrangère : elle se fond dans l’ordre public procédural.\n- Passage, en pratique, de cinq à quatre conditions de l’exequatur.',
  notions: [['Ordre public procédural', 'exigences essentielles d’un procès équitable, dont les droits de la défense'], ['Renonciation tacite', 'renonciation déduite du comportement, par exemple défendre au fond sans contester la compétence']],
});
cc('07015413', {
  ref: 'Civ. 1re, 6 févr. 1985, Simitch, n° 83-11.241',
  juridiction: 'Cour de cassation, première chambre civile', date: '6 février 1985', numero: 'Pourvoi n° 83-11.241', publication: sansEcli,
  faits: 'Une Britannique demande le divorce devant les juridictions anglaises contre son mari, citoyen américain qui réside en France. Une décision anglaise du 2 mai 1980 lui accorde une pension alimentaire à titre provisoire.',
  procedure: '- Par arrêt du 5 novembre 1982, la cour d’appel de Paris refuse l’exequatur : par extension de l’article 1070 du code de procédure civile, le juge anglais serait incompétent, le défendeur résidant en France.\n- L’épouse se pourvoit ; la Cour de cassation relève un moyen d’office.',
  moyens: 'Le juge étranger est-il incompétent dès lors que les règles françaises de compétence, transposées, ne lui donneraient pas compétence ?',
  probleme: 'Comment apprécier la compétence indirecte du juge étranger, au stade de la reconnaissance en France ?',
  solution: '**Cassation**, au visa des principes de la compétence juridictionnelle internationale et de l’article 1070 du code de procédure civile. Toutes les fois que la règle française de conflit de juridictions **n’attribue pas compétence exclusive** aux tribunaux français, **le tribunal étranger doit être reconnu compétent si le litige se rattache d’une manière caractérisée au pays dont le juge a été saisi et si le choix de la juridiction n’a pas été frauduleux**. Ici, l’épouse était britannique, domiciliée en Angleterre, où les époux s’étaient mariés et avaient fixé le domicile conjugal.',
  portee: '- Fin du calque des règles françaises de compétence directe pour juger la compétence indirecte.\n- Formule toujours appliquée, complétée par Prieur (2006) pour les privilèges de juridiction.\n- La fiche du cours écrivait « 6 janvier » : la date exacte est le 6 février 1985.',
  notions: [['Compétence indirecte', 'compétence du juge étranger, vérifiée par le juge français de l’exequatur'], ['Lien caractérisé', 'rattachement sérieux du litige au pays du juge saisi']],
});
cc('17636147', {
  ref: 'Civ. 1re, 20 févr. 2007, Cornelissen, n° 05-14.082',
  juridiction: 'Cour de cassation, première chambre civile', date: '20 février 2007', numero: 'Pourvoi n° 05-14.082', publication: sansEcli,
  faits: 'Par jugement du 27 août 1993, un tribunal du district de Columbia (États-Unis) condamne un Colombien à payer près de 4 millions de dollars à plusieurs sociétés américaines et colombiennes. Le débiteur s’installe en France ; les sociétés demandent l’exequatur.',
  procedure: '- Le tribunal de grande instance refuse l’exequatur (absence de lien avec les États-Unis, loi applicable colombienne). Par arrêt du 11 janvier 2005, la cour d’appel d’Aix-en-Provence l’accorde.\n- Le débiteur se pourvoit en cassation.',
  moyens: 'Selon le pourvoi, le litige ne se rattachait pas aux États-Unis, et le juge américain n’avait pas appliqué la loi désignée par la règle de conflit française ni une loi équivalente.',
  probleme: 'Quelles conditions le juge français de l’exequatur doit-il vérifier ? Doit-il contrôler la loi appliquée par le juge étranger ?',
  solution: '**Rejet.**\n- Le litige se rattachait de manière caractérisée aux États-Unis (codéfendeur principal domicilié à Washington, faits liés à ces relations d’affaires, deux sociétés demanderesses américaines).\n- Hors convention internationale, le juge de l’exequatur doit s’assurer de **trois conditions** : la **compétence indirecte** du juge étranger, fondée sur le rattachement du litige au juge saisi ; la **conformité à l’ordre public international de fond et de procédure** ; l’**absence de fraude à la loi**. Il **n’a pas à vérifier** que la loi appliquée est celle désignée par la règle de conflit française.',
  portee: '- Suppression du contrôle de la loi appliquée, quatrième condition de Münzer.\n- Formule de référence du droit commun de l’exequatur.',
  notions: [['Fraude à la loi', 'manipulation d’un élément de rattachement pour échapper à la loi normalement applicable'], ['Contrôle de la loi appliquée', 'ancienne vérification que le juge étranger avait appliqué la loi désignée par la règle de conflit française']],
});
}
{
const cc = (id, x) => CD.fichesArrets.push({ officiel: 'https://www.legifrance.gouv.fr/juri/id/JURITEXT0000' + id, verifie: '6 décembre 2026', sources: [], ...x });
const sansEcli = 'Publié au Bulletin. Aucun identifiant ECLI n’est indiqué sur Légifrance ni sur le site de la Cour de cassation.';
cc('06987522', {
  ref: 'Civ. 1re, 4 juill. 1972, Hecht',
  juridiction: 'Cour de cassation, première chambre civile', date: '4 juillet 1972', numero: 'Pourvoi n° 70-14.163', publication: sansEcli,
  faits: 'Le 7 décembre 1967, la société néerlandaise Buisman’s donne à un Français domicilié en France le mandat exclusif de vendre en France, en son nom et pour son compte, un produit qu’elle fabrique. Le contrat contient une clause compromissoire en faveur de la Chambre de commerce internationale de Paris.',
  procedure: '- Le mandataire assigne la société devant le tribunal de commerce de la Seine en résiliation et paiement de commissions et de dommages-intérêts. Par arrêt du 19 juin 1970, la cour d’appel de Paris accueille l’exception d’incompétence tirée de la clause.\n- Le mandataire se pourvoit en cassation.',
  moyens: 'Selon le pourvoi, le contrat était soumis à la loi française, et le caractère international du contrat ne soustrayait pas la clause compromissoire à cette loi (qui interdisait alors la clause compromissoire dans un contrat civil pour une partie).',
  probleme: 'La clause compromissoire stipulée dans un contrat international est-elle soumise aux restrictions du droit interne français ?',
  solution: '**Rejet.** Ayant relevé le **caractère international** du contrat et rappelé qu’**en matière d’arbitrage international l’accord compromissoire présente une complète autonomie**, la cour d’appel en a justement déduit que la clause devait recevoir application.',
  portee: '- Étape entre Gosset (1963), qui pose l’autonomie de la clause par rapport au contrat, et Dalico (1993), qui l’affranchit de toute loi étatique.\n- L’autonomie protège ici la clause contre les restrictions du droit interne.',
  notions: [['Clause compromissoire', 'clause par laquelle les parties s’engagent à soumettre leurs litiges futurs à l’arbitrage'], ['Autonomie de la clause', 'indépendance de la clause d’arbitrage par rapport au contrat principal et à sa loi']],
});
cc('06972368', {
  ref: 'Civ. 1re, 2 mai 1966, Galakis',
  juridiction: 'Cour de cassation, première chambre civile', date: '2 mai 1966', publication: sansEcli,
  faits: 'Le 20 avril 1940, la Mission des transports maritimes, rattachée au ministère de la Marine marchande, affrète un navire grec. La charte-partie prévoit un arbitrage à Londres. L’affréteur dénonce le contrat en cours de voyage ; l’État français refuse de participer à l’arbitrage et est condamné par une sentence du 12 octobre 1953.',
  procedure: '- L’exequatur est accordé en 1954 ; sur opposition de l’agent judiciaire du Trésor, le tribunal de la Seine annule la clause et la sentence en 1959. Par arrêt du 21 février 1961, la cour d’appel de Paris infirme ce jugement.\n- L’agent judiciaire du Trésor se pourvoit en cassation.',
  moyens: 'Selon le pourvoi, l’interdiction pour l’État de compromettre (anciens articles 83 et 1004 du code de procédure civile) est une incapacité régie par la loi française, d’ordre public international.',
  probleme: 'L’interdiction faite à l’État de compromettre s’applique-t-elle à un contrat international ?',
  solution: '**Rejet.** La prohibition des articles 83 et 1004 du code de procédure civile **ne soulève pas une question de capacité**. **Édictée pour les contrats internes**, elle **n’est pas applicable à un contrat international** passé pour les besoins et dans des conditions conformes aux usages du commerce maritime. La clause compromissoire souscrite par une personne morale de droit public est donc valable.',
  portee: '- L’arbitrage international est possible avec une personne publique.\n- Première affirmation d’une règle propre à l’ordre international, distincte du droit interne.',
  notions: [['Charte-partie', 'contrat d’affrètement d’un navire'], ['Interdiction de compromettre', 'règle interne interdisant à l’État de recourir à l’arbitrage']],
});
cc('07030314', {
  ref: 'Civ. 1re, 20 déc. 1993, Dalico, n° 91-16.828',
  juridiction: 'Cour de cassation, première chambre civile', date: '20 décembre 1993', numero: 'Pourvoi n° 91-16.828', publication: sansEcli,
  faits: 'Le 15 juin 1981, une municipalité libyenne confie à la société danoise Dalico des travaux d’évacuation des eaux. Les conditions types signées prévoient la loi et les juges libyens ; une annexe non signée, à laquelle renvoie le contrat, y substitue une clause d’arbitrage. Dalico engage l’arbitrage ; la partie libyenne conteste l’existence de la clause au regard de la loi libyenne.',
  procedure: '- Les arbitres admettent l’existence et la validité de la clause. Par arrêt du 26 mars 1991, la cour d’appel de Paris rejette le recours en annulation de la sentence.\n- La partie libyenne se pourvoit en cassation.',
  moyens: 'Selon le pourvoi, la cour d’appel a écarté la loi libyenne sans rechercher quelle loi régissait l’existence et la validité formelle de la clause, et a admis une clause figurant dans un document non signé.',
  probleme: 'L’existence et l’efficacité d’une clause compromissoire internationale dépendent-elles d’une loi étatique ?',
  solution: '**Rejet.** En vertu d’une **règle matérielle du droit international de l’arbitrage**, la clause compromissoire est **indépendante juridiquement du contrat principal** qui la contient directement ou par référence, et son **existence et son efficacité s’apprécient**, sous réserve des règles impératives du droit français et de l’ordre public international, **d’après la commune volonté des parties, sans qu’il soit nécessaire de se référer à une loi étatique**.',
  portee: '- Méthode des règles matérielles : la clause échappe à la règle de conflit de lois.\n- Une clause stipulée par référence, même dans un document non signé, vaut si la commune intention des parties est établie.',
  notions: [['Règle matérielle', 'règle qui donne directement la solution, sans désigner une loi'], ['Clause par référence', 'clause contenue dans un document auquel le contrat renvoie']],
});
cc('07039992', {
  ref: 'Civ. 1re, 5 janv. 1999, Zanzi, n° 96-21.430',
  juridiction: 'Cour de cassation, première chambre civile', date: '5 janvier 1999', numero: 'Pourvoi n° 96-21.430', publication: sansEcli,
  faits: 'Par convention du 19 mai 1993, contenant une clause d’arbitrage sous l’égide de la Chambre de commerce internationale, une société italienne s’engage à vendre à un commerçant de Cognac la majorité des actions d’une société d’assurance, avec une option sur une autre. Reprochant à l’acquéreur l’inexécution de ses obligations, elle engage l’arbitrage en 1994.',
  procedure: '- L’acquéreur et les organes de son redressement judiciaire demandent au tribunal de commerce de Cognac la nullité de la clause. Par arrêt du 23 octobre 1996, la cour d’appel de Bordeaux l’annule, le contrat étant civil (ancien article 2061 du code civil).\n- Le pourvoi est formé contre cet arrêt ; la Cour de cassation relève un moyen d’office.',
  moyens: 'La clause d’arbitrage d’un contrat international est-elle nulle lorsque le contrat n’est pas commercial ? Le juge étatique peut-il statuer à titre principal sur sa validité ?',
  probleme: 'La validité de la clause d’arbitrage international dépend-elle de la commercialité du contrat, et qui doit en juger d’abord ?',
  solution: '**Cassation sans renvoi**, au visa du **principe de validité de la clause d’arbitrage international, sans condition de commercialité**, et du principe selon lequel **il appartient à l’arbitre de statuer sur sa propre compétence**. La juridiction étatique est **incompétente pour statuer à titre principal** sur la validité de la clause, et **l’article 2061 du code civil est sans application dans l’ordre international**.',
  portee: '- Principe large de validité de la clause d’arbitrage international.\n- Effet négatif du principe « compétence-compétence » : priorité à l’arbitre pour juger de sa compétence.',
  notions: [['Compétence-compétence', 'principe selon lequel l’arbitre statue en premier sur sa propre compétence'], ['Commercialité', 'caractère commercial d’un acte ou d’une personne']],
});
}
{
const cc = (id, x) => CD.fichesArrets.push({ officiel: 'https://www.legifrance.gouv.fr/juri/id/JURITEXT0000' + id, verifie: '6 décembre 2026', sources: [], ...x });
cc('17827265', {
  ref: 'Civ. 1re, 27 mars 2007, Alcatel c. Amkor, n° 04-20.842',
  juridiction: 'Cour de cassation, première chambre civile', date: '27 mars 2007', numero: 'Pourvoi n° 04-20.842', publication: 'Publié au Bulletin. Aucun identifiant ECLI n’est indiqué sur Légifrance ni sur le site de la Cour de cassation.',
  faits: 'Une puce électronique est fabriquée par la société coréenne Anam, vendue à la société américaine Amkor, revendue à la société belge Alcatel Micro Electronics (AME), qui l’« encapsule » et la livre à la société française Alcatel Business Systems (ABS), laquelle l’intègre à ses téléphones. Le contrat Amkor-AME contient une clause d’arbitrage (American Arbitration Association, Philadelphie). Des désordres surviennent.',
  procedure: '- ABS et son assureur assignent Amkor, ses filiales françaises et Anam devant un tribunal de commerce. Les défendeurs invoquent la clause. Par arrêt du 3 novembre 2004, la cour d’appel de Paris rejette le contredit et renvoie les parties à mieux se pourvoir.\n- ABS et son assureur se pourvoient en cassation.',
  moyens: 'Selon le pourvoi, les contrats étaient des contrats d’entreprise et non des ventes, la chaîne n’était pas homogène, et l’action du sous-acquéreur contre le fournisseur de son sous-traitant était délictuelle.',
  probleme: 'La clause compromissoire stipulée dans un contrat d’une chaîne de ventes est-elle opposable au sous-acquéreur ?',
  solution: '**Rejet.** Dans une **chaîne de contrats translatifs de propriété**, la clause compromissoire est **transmise de façon automatique en tant qu’accessoire du droit d’action**, lui-même accessoire du droit substantiel transmis, **sans incidence du caractère homogène ou hétérogène** de la chaîne. Le composant, resté dissociable, avait circulé par ventes successives : la clause liait ABS.',
  portee: '- Transmission automatique de la clause d’arbitrage, conforme à la faveur pour l’arbitrage.\n- Contraste avec Refcomp (2013) pour la clause attributive de juridiction soumise au règlement européen, qui exige un consentement effectif.',
  notions: [['Chaîne de contrats translatifs de propriété', 'ventes successives d’un même bien'], ['Accessoire du droit d’action', 'la clause suit l’action contractuelle transmise avec le bien']],
});
cc('20837816', {
  ref: 'Civ. 1re, 8 juill. 2009, n° 08-16.025',
  juridiction: 'Cour de cassation, première chambre civile', date: '8 juillet 2009', numero: 'Pourvoi n° 08-16.025', publication: 'Publié au Bulletin. Aucun identifiant ECLI n’est indiqué sur Légifrance ni sur le site de la Cour de cassation.',
  faits: 'La société française Soerni confie à la société suisse ASB le transport d’une vedette de Libreville à Pointe-Noire. Un salarié de Soerni signe une lettre de décharge de responsabilité renvoyant, pour tout litige, aux règles d’arbitrage d’un connaissement. La vedette coule ; une sentence rendue à Londres le 27 février 2006 condamne Soerni à indemniser ASB.',
  procedure: '- Soerni porte plainte pour faux et fait appel de l’ordonnance d’exequatur de la sentence. Par arrêt du 15 mai 2008, la cour d’appel de Paris refuse de surseoir à statuer et confirme l’exequatur.\n- Soerni se pourvoit en cassation.',
  moyens: 'Selon le pourvoi, le pouvoir du signataire devait s’apprécier selon la loi française, loi de la société, et ce salarié subalterne n’avait pas le pouvoir d’engager la société.',
  probleme: 'Selon quelle règle apprécier l’engagement d’une société dans une convention d’arbitrage signée par un salarié dont le pouvoir est contesté ?',
  solution: '**Rejet.** L’engagement d’une société à l’arbitrage **ne s’apprécie pas par référence à une loi nationale**, mais par une **règle matérielle** déduite du principe de validité de la convention d’arbitrage fondée sur la **volonté commune des parties**, de l’exigence de **bonne foi** et de la **croyance légitime** dans les pouvoirs du signataire pour un acte de gestion courante. Le salarié était le seul interlocuteur d’ASB, aucune mise en garde n’avait été faite, et les dirigeants avaient tacitement ratifié l’opération.',
  portee: '- Prolongement de Dalico : même la question du pouvoir de représentation échappe à la loi de la société.\n- Protection de la confiance du cocontractant.',
  notions: [['Mandat apparent', 'croyance légitime d’un tiers dans les pouvoirs de celui qui agit au nom d’autrui'], ['Acte de gestion courante', 'acte habituel de l’activité de la société']],
});
cc('46388986', {
  ref: 'Civ. 1re, 28 sept. 2022, Kout Food, n° 20-20.260',
  juridiction: 'Cour de cassation, première chambre civile', date: '28 septembre 2022', numero: 'Pourvoi n° 20-20.260', ecli: 'ECLI:FR:CCASS:2022:C100679', publication: 'Publié au Bulletin',
  faits: 'En 2001, la société libanaise Kabab-Ji conclut avec une société koweïtienne un contrat de franchise soumis au droit anglais, avec une clause d’arbitrage CCI à Paris. Le groupe du franchisé est restructuré sous une holding, Kout Food Group (KFG). En 2015, Kabab-Ji engage l’arbitrage contre KFG ; une sentence rendue à Paris le 11 septembre 2017 étend les contrats à KFG et la condamne.',
  procedure: '- Par arrêt du 23 juin 2020, la cour d’appel de Paris rejette le recours en annulation de KFG.\n- KFG se pourvoit en cassation.',
  moyens: 'Selon le pourvoi, l’existence et l’efficacité de la convention d’arbitrage devaient être appréciées selon le droit anglais, choisi par les parties pour l’ensemble du contrat.',
  probleme: 'Le choix de la loi applicable au contrat principal vaut-il choix de la loi applicable à la clause compromissoire ?',
  solution: '**Rejet.** La clause compromissoire est indépendante du contrat principal ; son existence et son efficacité s’apprécient d’après la commune volonté des parties, sans référence à une loi étatique, **à moins que les parties aient expressément soumis la validité et les effets de la convention d’arbitrage elle-même à une telle loi**. Le choix du droit anglais pour les contrats ne suffisait pas.',
  portee: '- Confirmation de Dalico, avec une réserve nouvelle : un choix exprès de loi pour la clause elle-même.\n- Divergence avec la Cour suprême du Royaume-Uni, qui a appliqué le droit anglais dans la même affaire (2021).',
  notions: [['Loi de la clause compromissoire', 'loi qui régit l’existence et la validité de la convention d’arbitrage'], ['Recours en annulation', 'recours contre une sentence rendue en France']],
});
cc('19686034', {
  ref: 'Civ. 1re, 22 oct. 2008, Monster Cable, n° 07-15.823',
  juridiction: 'Cour de cassation, première chambre civile', date: '22 octobre 2008', numero: 'Pourvoi n° 07-15.823', publication: 'Publié au Bulletin. Aucun identifiant ECLI n’est indiqué sur Légifrance ni sur le site de la Cour de cassation.',
  faits: 'La société américaine Monster Cable conclut en 1986, puis le 18 septembre 1995, avec la société française AMS un contrat de distribution exclusive en France. Le contrat désigne les juridictions de San Francisco. Monster Cable le résilie le 2 août 2002.',
  procedure: '- AMS assigne Monster Cable devant le tribunal de commerce de Bobigny pour abus de dépendance économique (article L. 442-6 du code de commerce). Par arrêt du 28 septembre 2006, la cour d’appel de Paris écarte la clause : il s’agirait d’appliquer des lois de police et de sanctionner des délits civils commis en France.\n- Monster Cable se pourvoit en cassation.',
  moyens: 'Une clause attributive de juridiction en faveur d’un juge étranger peut-elle être écartée parce qu’une loi de police française serait applicable au fond ?',
  probleme: 'L’application d’une loi de police française au fond du litige fait-elle échec à une clause attribuant compétence à un juge étranger ?',
  solution: '**Cassation**, au visa de l’article 3 du code civil et des principes généraux du droit international privé. La clause visait **tout litige né du contrat** et devait donc être mise en œuvre, **des dispositions impératives constitutives de lois de police fussent-elles applicables au fond du litige**.',
  portee: '- Il faut séparer la question du juge compétent et celle de la loi applicable.\n- La solution est discutée : le juge étranger risque de ne pas appliquer la loi de police française.',
  notions: [['Loi de police', 'loi impérative dont l’application s’impose quelle que soit la loi du contrat'], ['Dépendance économique', 'situation d’une entreprise qui ne peut se passer de son partenaire']],
});
}

/* ECLI des arrêts de la Cour de justice, relevés sur EUR-Lex le 6 décembre 2026 (clé : numéro CELEX) */
{
const E = { '62022CJ0098': 'ECLI:EU:C:2022:1032', '61987CJ0189': 'ECLI:EU:C:1988:459', '61991CJ0026': 'ECLI:EU:C:1992:268', '62012CJ0548': 'ECLI:EU:C:2014:148', '62019CJ0059': 'ECLI:EU:C:2020:950', '61976CJ0021': 'ECLI:EU:C:1976:166', '61993CJ0068': 'ECLI:EU:C:1995:61', '62009CJ0509': 'ECLI:EU:C:2011:685', '61993CJ0364': 'ECLI:EU:C:1995:289', '62002CJ0168': 'ECLI:EU:C:2004:364', '62013CJ0375': 'ECLI:EU:C:2015:37', '62017CJ0304': 'ECLI:EU:C:2018:701', '62019CJ0709': 'ECLI:EU:C:2021:377', '61976CJ0014': 'ECLI:EU:C:1976:134', '61985CJ0266': 'ECLI:EU:C:1987:11', '62008CJ0381': 'ECLI:EU:C:2010:90', '62012CJ0009': 'ECLI:EU:C:2013:860', '62013CJ0366': 'ECLI:EU:C:2016:282', '62010CJ0543': 'ECLI:EU:C:2013:62', '62013CJ0352': 'ECLI:EU:C:2015:335', '61987CJ0158': 'ECLI:EU:C:1988:370', '62015CJ0417': 'ECLI:EU:C:2016:881', '62017CJ0630': 'ECLI:EU:C:2019:123', '62017CJ0722': 'ECLI:EU:C:2019:577', '62007CJ0372': 'ECLI:EU:C:2008:534', '62010CJ0144': 'ECLI:EU:C:2011:300', '62016CJ0560': 'ECLI:EU:C:2018:167', '62002CJ0281': 'ECLI:EU:C:2005:120', '62019CJ0073': 'ECLI:EU:C:2020:568', '61976CJ0029': 'ECLI:EU:C:1976:137', '61982CJ0034': 'ECLI:EU:C:1983:87', '62002CJ0027': 'ECLI:EU:C:2005:33', '62015CJ0196': 'ECLI:EU:C:2016:559', '62017CJ0337': 'ECLI:EU:C:2018:805', '62016CJ0641': 'ECLI:EU:C:2017:847', '62009CJ0396': 'ECLI:EU:C:2011:671', '62004CJ0341': 'ECLI:EU:C:2006:281', '61976CJ0012': 'ECLI:EU:C:1976:133', '62007CJ0533': 'ECLI:EU:C:2009:257', '62015CJ0191': 'ECLI:EU:C:2016:612', '62010CJ0523': 'ECLI:EU:C:2012:220', '61978CJ0033': 'ECLI:EU:C:1978:205', '62008CJ0204': 'ECLI:EU:C:2009:439', '61988CJ0115': 'ECLI:EU:C:1990:3', '62024CJ0791': 'ECLI:EU:C:2026:444', '62023CJ0537': 'ECLI:EU:C:2025:120', '62014CJ0322': 'ECLI:EU:C:2015:334', '61992CJ0406': 'ECLI:EU:C:1994:400', '62020CJ0595': 'ECLI:EU:C:2022:86', '62016CJ0194': 'ECLI:EU:C:2017:766', '62020CJ0251': 'ECLI:EU:C:2021:1036' };
CD.fichesArrets.forEach(x => { const c = (String(x.officiel).match(/CELEX:(\w+)/) || [])[1]; if (c && E[c] && !x.ecli) x.ecli = E[c]; });
}

/* ---------- Droit des assurances ---------- */
{
/* ECLI et publication relevés sur Légifrance le 6 décembre 2026 */
const MD = {"7036492": "|P", "29634322": "ECLI:FR:CCASS:2014:C201642|I", "44105886": "ECLI:FR:CCASS:2021:C200831|P", "27949318": "ECLI:FR:CCASS:2013:C201291|P", "41974954": "ECLI:FR:CCASS:2020:C200440|P", "7038104": "|P", "7043704": "|P", "32555754": "ECLI:FR:CCASS:2016:C200780|P", "7052498": "|P", "28826011": "ECLI:FR:CCASS:2014:CO00342|P", "7023312": "|P", "28574768": "ECLI:FR:CCASS:2014:CR90277|P", "7042305": "|P", "6953298": "|P", "38060666": "ECLI:FR:CCASS:2019:C200042|I", "43087385": "ECLI:FR:CCASS:2021:C200073|P", "43046039": "ECLI:FR:CCASS:2021:C300146|I", "7272938": "|I", "17918138": "|P", "7032045": "|P", "7049335": "|P", "7288921": "|I", "26572784": "|P", "25604618": "|I", "17963712": "|I", "36635621": "ECLI:FR:CCASS:2018:C200157|I", "24818716": "|P", "19570914": "|P"};
const cc = (id, x) => { const [e, p] = (MD[id] || '|').split('|'); CD.fichesArrets.push({ officiel: 'https://www.legifrance.gouv.fr/juri/id/JURITEXT' + id.padStart(12, '0'), verifie: '6 décembre 2026', sources: [], ecli: e || undefined,
  publication: p === 'I' ? 'Inédit (non publié au Bulletin)' : e ? 'Publié au Bulletin' : 'Publié au Bulletin. Aucun identifiant ECLI n’est indiqué sur Légifrance pour cette décision.', ...x }); };
cc('7036492', {
  ref: 'Civ. 1re, 13 nov. 1996, n° 94-10.031',
  juridiction: 'Cour de cassation, première chambre civile', date: '13 novembre 1996', numero: 'Pourvoi n° 94-10.031',
  faits: 'Des époux confient à un entrepreneur la démolition et la reconstruction d’un immeuble détruit par un incendie. Des désordres apparaissent avant la réception. Ils agissent contre l’assureur de l’entrepreneur, la MAAF, sur le fondement d’une clause « multigarantie » couvrant les dommages causés avant réception aux travaux de l’assuré par un effondrement total ou partiel des ouvrages.',
  procedure: '- Par arrêt du 19 octobre 1993, la cour d’appel de Montpellier déclare recevable l’action directe des époux et condamne l’assureur à les indemniser, y compris de la perte de loyers.\n- L’assureur se pourvoit en cassation.',
  moyens: 'Selon l’assureur, la garantie effondrement est une assurance de chose, qui n’ouvre pas d’action directe aux maîtres de l’ouvrage, et c’était à eux de prouver que la police couvrait les pertes de loyers.',
  probleme: 'La garantie effondrement avant réception ouvre-t-elle l’action directe au maître de l’ouvrage ? Qui doit prouver que les conditions de la garantie, ou d’une exclusion, sont réunies ?',
  solution: '**Cassation partielle.**\n- La garantie contre l’effondrement avant réception est une **assurance de chose** au bénéfice de l’entrepreneur, tenu de reprendre à ses frais les travaux défectueux. Elle n’est une assurance de responsabilité, ouvrant l’action directe (article L. 124-3 du code des assurances), que pour les dommages causés aux **parties préexistantes** appartenant au maître de l’ouvrage, et non aux **ouvrages nouveaux**.\n- Au visa de l’ancien article 1315 du code civil : **s’il incombe à l’assureur qui invoque une exclusion d’en prouver les conditions de fait, il appartient à celui qui réclame la garantie d’établir que sont réunies les conditions requises par la police**. La cour d’appel a inversé la charge de la preuve en reprochant à l’assureur de ne pas invoquer d’exclusion des dommages immatériels.',
  portee: '- Répartition de référence de la preuve en droit des assurances : conditions de la garantie à la charge de l’assuré, faits de l’exclusion à la charge de l’assureur.\n- Distinction utile entre assurance de chose et assurance de responsabilité pour l’action directe.',
  notions: [['Action directe', 'action de la victime contre l’assureur de responsabilité du responsable (article L. 124-3 du code des assurances)'], ['Assurance de chose', 'assurance qui couvre les biens de l’assuré lui-même']],
});
cc('29634322', {
  ref: 'Civ. 2e, 23 oct. 2014, n° 13-17.592',
  juridiction: 'Cour de cassation, deuxième chambre civile', date: '23 octobre 2014', numero: 'Pourvoi n° 13-17.592',
  faits: 'La société Appétit de France commande à une entreprise la fourniture et l’installation d’un matériel de pétrissage, en partie sous-traitée. Le matériel ne fonctionne pas correctement. Après une expertise, Appétit de France agit contre l’assureur de responsabilité civile professionnelle de l’entreprise, Axa, en indemnisation (remplacement du matériel, pertes de production, déchets).',
  procedure: '- Par arrêt du 7 mars 2013, la cour d’appel de Grenoble rejette toutes ses demandes, en appliquant l’article 172 des conditions générales, qui exclut « le remboursement ou la diminution du prix, le coût […] de la réparation […] ou du remplacement des produits défectueux ».\n- Appétit de France se pourvoit en cassation.',
  moyens: 'Selon le pourvoi, la clause n’excluait pas les préjudices causés aux tiers par le non-fonctionnement du matériel.',
  probleme: 'Une clause excluant le coût de remplacement des produits défectueux de l’assuré exclut-elle aussi les pertes de production subies par le client ?',
  solution: '- **Rejet** pour le remplacement du matériel : la clause, **claire et précise**, excluait les coûts afférents aux biens livrés eux-mêmes, tout en laissant dans la garantie les dommages causés aux tiers.\n- **Cassation partielle** au visa de l’ancien article 1134 du code civil : la clause **n’excluait pas** les préjudices subis par les tiers du fait de **pertes de production ou de déchets** ; la cour d’appel ne pouvait pas l’étendre.',
  portee: '- Une exclusion précise s’applique, mais strictement : on ne l’étend pas au-delà de ses termes.\n- En assurance de responsabilité, le coût de remplacement de la chose livrée est souvent exclu, mais pas les dommages qu’elle cause aux tiers.\n- Le résumé du cours parlait d’un dommage « purement esthétique » : l’arrêt porte sur l’exclusion du remplacement des produits défectueux.',
  notions: [['Exclusion conventionnelle', 'clause qui retire un risque de la garantie ; elle doit être formelle et limitée (article L. 113-1)'], ['Assurance de responsabilité civile professionnelle', 'assurance qui couvre les dommages causés aux tiers par l’activité de l’assuré']],
});
cc('44105886', {
  ref: 'Civ. 2e, 16 sept. 2021, n° 19-25.529',
  juridiction: 'Cour de cassation, deuxième chambre civile', date: '16 septembre 2021', numero: 'Pourvoi n° 19-25.529',
  faits: 'En 2011, un emprunteur adhère à une assurance de groupe couvrant le décès, la perte totale et irréversible d’autonomie et l’incapacité de travail. Le 4 juin 2014, il signe un nouveau bulletin d’adhésion demandant les mêmes garanties. L’assureur lui écrit le 26 septembre 2014 que l’adhésion est « acceptée aux conditions suivantes : DÉCÈS : garantie acceptée avec application d’une surprime de 150 % ». Victime d’un accident vasculaire cérébral en janvier 2015, il demande la garantie incapacité ; l’assureur répond que seul le décès était couvert.',
  procedure: '- Par arrêt du 24 octobre 2019, la cour d’appel d’Aix-en-Provence juge que l’absence de garantie incapacité ressortait clairement de la comparaison des lettres de 2011 et 2014.\n- L’assuré se pourvoit en cassation.',
  moyens: 'Selon le pourvoi, l’assureur n’avait pas informé précisément l’assuré du refus des garanties incapacité et invalidité.',
  probleme: 'Une lettre d’acceptation qui ne mentionne que la garantie décès informe-t-elle suffisamment l’assuré du refus des autres garanties demandées ?',
  solution: '**Cassation**, au visa de l’article L. 112-2 du code des assurances. La nouvelle police remplaçait l’ancienne sans reprendre les garanties d’invalidité et d’incapacité, alors que l’assuré les avait demandées. Ni la lettre de 2014, qui se bornait à accepter l’adhésion avec une surprime décès, ni sa comparaison avec celle de 2011 **n’informaient précisément l’assuré du refus** de l’assureur de garantir ces risques.',
  portee: '- L’obligation d’information de l’article L. 112-2 impose de décrire précisément les garanties et leurs limites.\n- Un refus de garantie doit être clair : on ne peut pas le déduire du silence d’une lettre.',
  notions: [['Assurance emprunteur', 'assurance de groupe qui garantit le remboursement d’un prêt en cas de décès, d’invalidité ou d’incapacité'], ['Surprime', 'supplément de prime demandé pour un risque aggravé']],
});
cc('27949318', {
  ref: 'Civ. 2e, 12 sept. 2013, n° 12-24.650',
  juridiction: 'Cour de cassation, deuxième chambre civile', date: '12 septembre 2013', numero: 'Pourvoi n° 12-24.650',
  faits: 'Le 8 novembre 2008, un automobiliste déclare à son assureur avoir dérapé sur une voie détrempée et fini dans une mare. En réalité, connaissant les lieux, il a engagé volontairement son véhicule, non conçu pour cet usage, dans le lit d’une rivière que le chemin traversait ; le moteur est noyé. L’assureur refuse sa garantie.',
  procedure: '- L’assuré agit en exécution du contrat. Par arrêt du 4 juin 2012, la cour d’appel de Riom juge que l’assureur ne doit pas sa garantie.\n- L’assuré se pourvoit en cassation.',
  moyens: 'Selon le pourvoi, la faute intentionnelle de l’article L. 113-1 suppose que l’assuré ait recherché les conséquences dommageables, ce que la cour d’appel avait elle-même écarté.',
  probleme: 'L’assuré qui prend volontairement un risque, sans rechercher le dommage, perd-il la garantie ?',
  solution: '**Rejet.** L’assuré a volontairement tenté de franchir une rivière avec un véhicule inadapté. Bien qu’il n’ait pas recherché les conséquences dommageables, il a commis une **faute qui faussait l’élément aléatoire** attaché à la couverture du risque : une **faute dolosive** excluant la garantie.',
  portee: '- Distinction entre la faute intentionnelle (volonté de causer le dommage) et la faute dolosive (prise de risque volontaire qui supprime l’aléa).\n- La faute dolosive a ensuite été précisée (Civ. 2e, 20 mai 2020).',
  notions: [['Faute dolosive', 'acte délibéré de l’assuré qui rend le dommage inéluctable et supprime l’aléa'], ['Aléa', 'incertitude sur la survenance du sinistre, essentielle au contrat d’assurance']],
});
cc('41974954', {
  ref: 'Civ. 2e, 20 mai 2020, n° 19-11.538',
  juridiction: 'Cour de cassation, deuxième chambre civile', date: '20 mai 2020', numero: 'Pourvoi n° 19-11.538',
  faits: 'Un homme met fin à ses jours en provoquant un incendie dans son appartement : il avait installé une cuisinière à gaz et deux bouteilles de gaz dans le séjour. L’incendie cause d’importants dommages à l’immeuble. Axa, assureur de la copropriété, indemnise puis se retourne contre la Macif, assureur du défunt, qui refuse sa garantie.',
  procedure: '- Axa assigne la Macif en 2014. Par arrêt du 5 décembre 2018, la cour d’appel de Grenoble retient une faute dolosive excluant la garantie et déboute Axa.\n- Axa se pourvoit en cassation.',
  moyens: 'Selon Axa, la faute intentionnelle ou dolosive suppose la volonté de créer le dommage tel qu’il est survenu ; or le but premier de l’assuré était le suicide, non la destruction des biens.',
  probleme: 'La faute dolosive suppose-t-elle que l’assuré ait voulu le dommage, ou suffit-il qu’il ait eu conscience de son caractère inévitable ?',
  solution: '**Rejet.** La faute intentionnelle et la faute dolosive, au sens de l’article L. 113-1 du code des assurances, sont **autonomes** : chacune justifie l’exclusion de garantie dès lors qu’elle **fait perdre à l’opération d’assurance son caractère aléatoire**. Les moyens employés dépassaient très largement ce qui était nécessaire pour se suicider ; si la destruction de l’immeuble n’était pas le but principal, elle était **inévitable et ne pouvait pas être ignorée** de l’assuré. La cour d’appel a donc pu retenir une faute dolosive.',
  portee: '- Consécration de l’autonomie de la faute dolosive par rapport à la faute intentionnelle.\n- Le critère est la disparition de l’aléa : l’assuré savait que le dommage était inévitable, même sans le rechercher.',
  notions: [['Faute intentionnelle', 'faute par laquelle l’assuré a voulu le dommage'], ['Faute dolosive', 'acte délibéré dont l’assuré ne pouvait ignorer qu’il rendait le dommage inévitable']],
});
cc('7038104', {
  ref: 'Civ. 2e, 19 févr. 1997, Bertrand, n° 94-21.111',
  juridiction: 'Cour de cassation, deuxième chambre civile', date: '19 février 1997', numero: 'Pourvoi n° 94-21.111',
  faits: 'Le 24 mai 1989, un enfant de 12 ans, à bicyclette, entre en collision avec un motocycliste, qui est blessé. La victime demande réparation au père de l’enfant, civilement responsable, et à son assureur.',
  procedure: '- Par arrêt du 4 octobre 1994, la cour d’appel de Bordeaux retient la responsabilité du père.\n- Le père se pourvoit en cassation.',
  moyens: 'Selon le père, la présomption de responsabilité des parents (ancien article 1384, alinéa 4, du code civil) peut aussi être écartée s’ils prouvent n’avoir commis aucune faute de surveillance ou d’éducation.',
  probleme: 'Les parents peuvent-ils s’exonérer de leur responsabilité du fait de leur enfant mineur en prouvant qu’ils n’ont pas commis de faute de surveillance ?',
  solution: '**Rejet.** Seule la **force majeure** ou la **faute de la victime** peut exonérer le père de la **responsabilité de plein droit** encourue du fait des dommages causés par son fils mineur habitant avec lui. La cour d’appel n’avait pas à rechercher l’existence d’un défaut de surveillance.',
  portee: '- Les parents ne peuvent plus s’exonérer en prouvant leur absence de faute.\n- En droit des assurances, cette responsabilité de plein droit rend essentielle l’assurance de responsabilité civile familiale, et la garantie de l’article L. 121-2 du code des assurances pour les dommages causés par les personnes dont l’assuré répond (lien fait par le cours ; l’arrêt ne traite pas de l’assurance).',
  notions: [['Responsabilité de plein droit', 'responsabilité engagée sans qu’il soit besoin de prouver une faute'], ['Force majeure', 'événement imprévisible et irrésistible qui exonère le responsable']],
});
cc('7043704', {
  ref: 'Ass. plén., 25 févr. 2000, Costedoat, n° 97-17.378',
  juridiction: 'Cour de cassation, Assemblée plénière', date: '25 février 2000', numero: 'Pourvois n° 97-17.378 et 97-20.152',
  faits: 'Des exploitants agricoles font traiter leurs rizières à l’herbicide par hélicoptère, par la société Gyrafrance. Sous l’effet du vent, les produits atteignent le fonds voisin et endommagent ses végétaux. Le voisin assigne notamment le pilote de l’hélicoptère, salarié de Gyrafrance.',
  procedure: '- Par arrêt du 26 mars 1997, la cour d’appel d’Aix-en-Provence retient la responsabilité du pilote, qui aurait dû s’abstenir d’épandre en raison des conditions météorologiques.\n- Le pilote se pourvoit en cassation (pourvoi n° 97-17.378).',
  moyens: 'Selon le pilote, le préposé qui agit dans les limites de sa mission n’engage pas sa responsabilité personnelle envers les tiers.',
  probleme: 'Le préposé qui agit sans excéder les limites de sa mission engage-t-il sa responsabilité personnelle envers les tiers ?',
  solution: '**Cassation partielle**, au visa des anciens articles 1382 et 1384, alinéa 5, du code civil : **n’engage pas sa responsabilité à l’égard des tiers le préposé qui agit sans excéder les limites de la mission qui lui a été impartie par son commettant**. Il n’était pas prétendu que le pilote eût excédé ces limites. Renvoi devant la cour d’appel de Montpellier.',
  portee: '- Immunité du préposé agissant dans les limites de sa mission : la victime agit contre le commettant et son assureur.\n- Le cours précise que l’agent général d’assurance ne profite pas de cette immunité : cette précision vient du cours, l’arrêt ne traite pas des intermédiaires d’assurance.',
  notions: [['Préposé', 'personne qui agit sous l’autorité d’un commettant, par exemple un salarié'], ['Commettant', 'personne qui donne des ordres au préposé et répond de ses dommages']],
});
cc('32555754', {
  ref: 'Civ. 2e, 19 mai 2016, n° 15-13.606',
  juridiction: 'Cour de cassation, deuxième chambre civile', date: '19 mai 2016', numero: 'Pourvoi n° 15-13.606',
  faits: 'Un particulier souscrit auprès d’un assureur luxembourgeois un contrat d’assurance sur la vie à fonds dédié, dont la prime est versée par apport de titres : des parts d’un fonds des Îles Vierges britanniques, acquises par une banque luxembourgeoise. Les actifs du fonds sont investis auprès de la société de Bernard Madoff, dont la faillite lui cause une lourde perte. Il demande l’annulation du contrat et de l’ordre d’achat.',
  procedure: '- Par arrêt du 18 décembre 2014, la cour d’appel de Versailles juge le contrat valable.\n- L’assuré se pourvoit en cassation.',
  moyens: 'Selon le pourvoi, le droit français n’admet le versement des primes qu’en numéraire, et l’apport de titres rendait le contrat nul.',
  probleme: 'Un contrat d’assurance vie régi par la loi française, mais distribué par un assureur luxembourgeois, peut-il prévoir le paiement de la prime par apport de titres ?',
  solution: '**Rejet.** Si le droit français n’envisage le versement des primes qu’en numéraire, **aucune disposition légale d’intérêt général ne prohibe** la distribution en France, par un assureur luxembourgeois, de contrats d’assurance vie régis par la loi française dont les caractéristiques techniques et financières relèvent du droit luxembourgeois, conformément à l’article 10-2 de la directive 2002/83/CE, et qui permettent l’apport de titres sur des fonds dédiés. Le contrat est valable.',
  portee: '- Effet concret du marché intérieur de l’assurance : la libre prestation de services permet des contrats que le droit français ne prévoit pas, faute de règle d’intérêt général contraire.\n- L’argument de la fiducie déguisée, nouveau, a été jugé irrecevable.',
  notions: [['Intérêt général', 'motif qui permet à un État d’imposer ses règles à un assureur d’un autre État membre'], ['Apport de titres', 'paiement de la prime par remise de valeurs mobilières plutôt qu’en argent']],
});
cc('7052498', {
  ref: 'Ch. mixte, 23 nov. 2004, n° 02-17.507',
  juridiction: 'Cour de cassation, chambre mixte', date: '23 novembre 2004', numero: 'Pourvoi n° 02-17.507',
  faits: 'Une grand-mère souscrit trois contrats d’assurance vie au profit de sa petite-fille. Après son décès, ses autres héritiers demandent la restitution de ces sommes à la succession, en soutenant que les libéralités dépassaient la quotité disponible et que les contrats n’étaient que des placements.',
  procedure: '- Par arrêt du 25 mars 2002, la cour d’appel de Douai retient la qualification d’assurance vie.\n- Les héritiers se pourvoient en cassation.',
  moyens: 'Selon les héritiers, ces contrats étaient des contrats de capitalisation sans aléa, donc des placements à réintégrer dans la succession.',
  probleme: 'Un contrat d’épargne dont l’exécution dépend de la durée de la vie humaine comporte-t-il l’aléa propre à l’assurance vie ?',
  solution: '**Rejet.** **Le contrat d’assurance dont les effets dépendent de la durée de la vie humaine comporte un aléa** au sens de l’ancien article 1964 du code civil et des articles L. 310-1, 1° et R. 321-1, 20° du code des assurances, et **constitue un contrat d’assurance sur la vie**. L’engagement de faire fructifier l’épargne dépendait de la durée de la vie humaine : l’aléa existait.',
  portee: '- Arrêt de principe : l’assurance vie, même à forte dimension d’épargne, reste une assurance.\n- Conséquence : les capitaux échappent en principe aux règles du rapport et de la réduction (article L. 132-13 du code des assurances), sauf primes manifestement exagérées.',
  notions: [['Aléa', 'incertitude sur le déroulement du contrat ; ici, la durée de la vie de l’assuré'], ['Quotité disponible', 'part de la succession dont on peut disposer librement malgré les héritiers réservataires']],
});
cc('28826011', {
  ref: 'Com., 1er avr. 2014, n° 12-14.418 et 12-15.339',
  juridiction: 'Cour de cassation, chambre commerciale', date: '1er avril 2014', numero: 'Pourvois n° 12-14.418 et 12-15.939',
  faits: 'Le 28 décembre 1999, un camion transportant des marchandises de la société STM est volé sur une aire d’autoroute en Italie. Les assureurs de STM l’indemnisent, puis se retournent contre le transporteur Femar et ses sous-traitants. L’un des assureurs est un groupement d’intérêt économique qui ne figure pas parmi les entreprises autorisées à pratiquer l’assurance directe en France.',
  procedure: '- Par arrêt du 9 septembre 2011, la cour d’appel de Lyon condamne le transporteur.\n- Celui-ci forme deux pourvois ; le premier est déclaré irrecevable (arrêt par défaut encore susceptible d’opposition).',
  moyens: 'Selon le transporteur, le contrat conclu par un assureur non autorisé était nul, ce qui privait l’assureur subrogé de tout recours.',
  probleme: 'La nullité d’un contrat conclu par un assureur non agréé peut-elle être opposée à l’assureur qui a indemnisé un assuré de bonne foi et agit comme subrogé ?',
  solution: '- **Rejet** sur ce point : selon l’article L. 310-2, III, du code des assurances, **la nullité encourue ne peut être opposée à l’assuré de bonne foi**. L’assureur, qui avait payé ce qu’il devait à l’assuré de bonne foi, était subrogé dans ses droits : on ne pouvait pas lui opposer la nullité.\n- **Cassation partielle** sur un autre point, propre au droit des transports (définition de la faute lourde du transporteur, convention CMR). Renvoi devant la cour d’appel de Lyon autrement composée.',
  portee: '- L’exigence d’agrément protège l’assuré : la sanction du défaut d’agrément ne doit pas se retourner contre lui.\n- Le second numéro de pourvoi est 12-15.939 (et non 12-15.339 comme l’indiquait le cours).',
  notions: [['Agrément', 'autorisation administrative nécessaire pour pratiquer l’assurance en France'], ['Subrogation', 'l’assureur qui a payé exerce les droits de l’assuré contre le responsable']],
});
cc('7023312', {
  ref: 'Civ. 1re, 12 juill. 1989, n° 88-11.443',
  juridiction: 'Cour de cassation, première chambre civile', date: '12 juillet 1989', numero: 'Pourvoi n° 88-11.443',
  faits: 'En 1981, un parapsychologue vend à une consœur, qu’il considère comme sa disciple, des ouvrages et du matériel d’occultisme pour 52 875 francs. La facture n’étant pas payée, il obtient une injonction de payer, contestée par l’acheteuse.',
  procedure: '- Par arrêt du 24 novembre 1987, la cour d’appel de Paris rejette la demande de paiement, la vente ayant une cause illicite.\n- Le vendeur se pourvoit en cassation.',
  moyens: 'Selon le vendeur, la cause du contrat est le transfert de propriété, non l’usage que l’acheteur compte faire de la chose ; et un mobile illicite devrait être commun aux deux parties.',
  probleme: 'La vente de matériel destiné à une activité pénalement interdite est-elle nulle pour cause illicite ?',
  solution: '**Rejet.** Si la cause de l’obligation de l’acheteur réside dans le transfert de propriété et la livraison, **la cause du contrat consiste dans le mobile déterminant**. Ici, il s’agissait de permettre l’exercice du métier de devin, alors puni comme contravention (ancien article R. 34 du code pénal) : la cause était illicite. Le vendeur, de la même profession, ne pouvait ignorer ce mobile.',
  portee: '- Arrêt de droit commun des contrats (cause illicite, droit antérieur à la réforme de 2016).\n- Le cours le transpose à l’assurance : un contrat d’assurance qui garantirait une activité illicite serait nul. Cette application vient du cours, pas de l’arrêt.',
  notions: [['Cause du contrat', 'mobile déterminant des parties (droit antérieur à 2016 ; aujourd’hui, le but du contrat, article 1162 du code civil)'], ['Nullité absolue', 'sanction d’un contrat contraire à l’ordre public']],
});
cc('28574768', {
  ref: 'Ch. mixte, 7 févr. 2014, n° 12-85.107',
  juridiction: 'Cour de cassation, chambre mixte', date: '7 février 2014', numero: 'Pourvoi n° 12-85.107',
  faits: 'Un automobiliste cause un accident le 22 octobre 2007. Poursuivi pour blessures involontaires, il voit son assureur, Aviva, opposer la nullité du contrat : les conditions particulières, signées « lu et approuvé », affirmaient qu’il n’avait pas fait l’objet d’une annulation de permis, alors que son permis avait été annulé en 2003.',
  procedure: '- Par arrêt du 21 juin 2012, la cour d’appel d’Aix-en-Provence (chambre correctionnelle) prononce la nullité du contrat pour fausse déclaration intentionnelle et met l’assureur hors de cause.\n- Un pourvoi est formé.',
  moyens: 'Selon le pourvoi, l’assureur ne peut invoquer une fausse déclaration que si elle résulte d’une réponse à une question qu’il a posée.',
  probleme: 'L’assureur peut-il obtenir la nullité du contrat pour une déclaration inexacte figurant dans une mention pré-imprimée des conditions particulières ?',
  solution: '**Cassation partielle**, au visa des articles L. 113-2, 2°, L. 112-3, alinéa 4, et L. 113-8 du code des assurances. **L’assuré est obligé de répondre exactement aux questions précises posées par l’assureur**, notamment dans le formulaire de déclaration du risque ; **l’assureur ne peut se prévaloir de la réticence ou de la fausse déclaration intentionnelle que si celles-ci procèdent des réponses apportées à ces questions**. Une mention pré-imprimée signée ne suffit pas.',
  portee: '- Le questionnaire devient central : sans question, pas de fausse déclaration sanctionnable.\n- Solution confirmée ensuite, la preuve pouvant résulter des réponses consignées dans les conditions particulières si elles reprennent des questions posées.',
  notions: [['Déclaration du risque', 'réponses de l’assuré aux questions de l’assureur lors de la souscription (article L. 113-2, 2°)'], ['Fausse déclaration intentionnelle', 'mensonge de l’assuré qui entraîne la nullité du contrat (article L. 113-8)']],
});
cc('7042305', {
  ref: 'Civ. 1re, 23 nov. 1999, n° 97-15.319',
  juridiction: 'Cour de cassation, première chambre civile', date: '23 novembre 1999', numero: 'Pourvoi n° 97-15.319',
  faits: 'Lors de la souscription d’une assurance automobile, la proposition indique un conducteur habituel inexact. L’agent général, qui a reçu et transmis la proposition à l’assureur Winterthur, savait que cette mention était fausse : la carte grise était au nom du véritable conducteur, qui avait payé la prime. Après un accident, l’assureur invoque la fausse déclaration.',
  procedure: '- Par arrêt du 12 décembre 1996, la cour d’appel d’Aix-en-Provence, confirmant le tribunal, écarte la nullité et la réduction proportionnelle.\n- L’assureur se pourvoit en cassation.',
  moyens: 'Selon l’assureur, la connaissance de l’agent général ne pouvait pas être établie par les éléments retenus.',
  probleme: 'L’assureur peut-il invoquer la fausse déclaration de l’assuré lorsque son agent général connaissait la vérité lors de la souscription ?',
  solution: '**Rejet.** **Un assureur ne peut se prévaloir de la nullité ou de la réduction proportionnelle (articles L. 113-8 et L. 113-9 du code des assurances) lorsqu’il est établi que son agent général ou son préposé avait connaissance, lors de la souscription, de la déclaration fausse ou inexacte de l’assuré.**',
  portee: '- La connaissance de l’agent général, mandataire de l’assureur, est imputée à l’assureur.\n- Importance de la représentation : l’assuré n’a pas à supporter les conséquences de ce que l’intermédiaire de l’assureur savait.',
  notions: [['Agent général', 'mandataire de l’assureur, qui le représente auprès des clients'], ['Réduction proportionnelle', 'réduction de l’indemnité quand la fausse déclaration n’est pas intentionnelle (article L. 113-9)']],
});
cc('6953298', {
  ref: 'Cass. civ., 20 juill. 1942',
  juridiction: 'Cour de cassation, chambre civile', date: '20 juillet 1942', numero: 'Pas de numéro de pourvoi indiqué sur Légifrance',
  faits: 'Le 8 avril 1936, un automobiliste renverse une piétonne en marche arrière. Elle se relève sans trace apparente et rentre chez elle par ses propres moyens, sans signaler une fracture du poignet. Il n’apprend la fracture que le 16 mai 1936, lors de son audition sur la plainte de la victime, et déclare le sinistre le jour même à son assureur, qui oppose la déchéance pour déclaration tardive et refuse de prendre sa défense.',
  procedure: '- Par arrêt du 10 mars 1938, la cour d’appel de Bordeaux écarte la déchéance et condamne l’assureur à 1 500 francs de dommages-intérêts pour refus injustifié de défendre l’assuré.\n- L’assureur se pourvoit en cassation.',
  moyens: 'Selon l’assureur, le sinistre avait été déclaré plus de cinq jours après l’accident, et il n’était pas tenu de défendre un assuré dont il contestait la garantie.',
  probleme: 'Le délai de déclaration du sinistre court-il du jour de l’accident ou du jour où l’assuré en connaît les conséquences dommageables ?',
  solution: '- **Rejet** sur la déchéance : le délai maximal de cinq jours (article 15, 4°, de la loi du 13 juillet 1930) court à compter de **la connaissance du sinistre par l’assuré, c’est-à-dire la connaissance à la fois de l’événement et de ses conséquences éventuellement dommageables**. L’assuré doit enquêter dans la mesure de ses moyens, mais l’attitude de la victime l’autorisait ici à tenir l’accident pour sans conséquence.\n- **Cassation partielle** sur les dommages-intérêts : la cour d’appel n’a pas établi que l’assureur devait défendre l’assuré malgré une contestation sérieuse sur la déchéance.',
  portee: '- Le point de départ du délai de déclaration n’est pas automatiquement la date de l’accident.\n- Règle aujourd’hui à l’article L. 113-2, 4°, du code des assurances (« dès qu’il en a eu connaissance »).',
  notions: [['Déchéance', 'perte du droit à garantie pour un sinistre, sanction d’un manquement de l’assuré après le sinistre'], ['Déclaration de sinistre', 'avis donné à l’assureur dans le délai prévu (article L. 113-2, 4°)']],
});
cc('38060666', {
  ref: 'Civ. 2e, 17 janv. 2019, n° 18-11.800',
  juridiction: 'Cour de cassation, deuxième chambre civile', date: '17 janvier 2019', numero: 'Pourvoi n° 18-11.800',
  publication: 'Inédit (non publié au Bulletin)',
  faits: 'Un salarié est victime d’un accident du travail en 2003, puis placé en invalidité en 2009. Il demande alors le bénéfice du contrat de prévoyance de groupe souscrit par son ancien employeur. Le 1er juillet 2009, l’assureur lui oppose la prescription biennale, car l’employeur ne lui avait jamais déclaré l’accident. Le 9 décembre 2013, le salarié assigne l’employeur en réparation.',
  procedure: '- Par arrêt du 15 décembre 2017, la cour d’appel d’Aix-en-Provence rejette la fin de non-recevoir tirée de la prescription et condamne l’employeur.\n- L’employeur se pourvoit en cassation.',
  moyens: 'Selon l’employeur, la prescription avait couru dès 2007, quand le salarié avait cessé d’être payé sans que l’assureur intervienne.',
  probleme: 'Quand commence à courir la prescription de l’action du salarié contre l’employeur qui n’a pas déclaré son sinistre à l’assureur de groupe ?',
  solution: '**Rejet.** Selon l’article 2224 du code civil, la prescription de cinq ans court du jour où le titulaire du droit a connu ou aurait dû connaître les faits lui permettant de l’exercer. Le salarié n’a appris la faute de l’employeur que par la lettre de l’assureur du 1er juillet 2009 : son action, engagée avant le 1er juillet 2014, n’était pas prescrite.',
  portee: '- Dans une assurance de groupe, le souscripteur (l’employeur) qui ne déclare pas le sinistre engage sa responsabilité envers l’adhérent.\n- Le résumé du cours présentait l’arrêt comme admettant la déclaration par une personne ayant reçu pouvoir : l’arrêt porte en réalité sur la prescription de l’action contre l’employeur.',
  notions: [['Assurance de groupe', 'contrat souscrit par un employeur au profit de ses salariés (article L. 141-1 du code des assurances)'], ['Prescription quinquennale', 'délai de cinq ans de droit commun (article 2224 du code civil)']],
});
cc('43087385', {
  ref: 'Civ. 2e, 21 janv. 2021, n° 19-13.347',
  juridiction: 'Cour de cassation, deuxième chambre civile', date: '21 janvier 2021', numero: 'Pourvoi n° 19-13.347',
  faits: 'Une exploitation agricole souscrit une assurance « multi-périls sur récoltes ». Après le refus d’un client d’accepter sa récolte d’oignons, elle déclare le sinistre le 6 novembre 2013. L’assureur refuse sa garantie pour déclaration tardive.',
  procedure: '- Par arrêt du 10 janvier 2019, la cour d’appel de Bourges juge la déclaration tardive (le sinistre était visible dès la mi-août) et préjudiciable à l’assureur, et rejette les demandes.\n- L’assurée se pourvoit en cassation.',
  moyens: 'Selon le pourvoi, la déchéance n’est possible que si une clause conforme à la loi la prévoit ; or la clause fixait un délai plus court que le délai légal.',
  probleme: 'L’assureur peut-il opposer une déchéance pour déclaration tardive prévue par une clause fixant un délai inférieur au minimum légal ?',
  solution: '**Cassation totale**, au visa des articles L. 113-2, 4°, et L. 111-2 du code des assurances. Le délai de déclaration ne peut être **inférieur à cinq jours ouvrés** ; il peut seulement être prolongé. **L’assureur ne peut opposer une déchéance pour déclaration tardive lorsque le contrat ne comporte pas de clause l’édictant ou lorsque la clause n’est pas conforme à ces dispositions**, qui n’autorisent pas d’autre modification que la prorogation du délai. La clause, qui prévoyait un délai plus court, était inopposable.',
  portee: '- Le délai légal de déclaration est d’ordre public : une clause qui le réduit est privée d’effet, et l’assureur perd toute déchéance.\n- La déchéance suppose en outre que l’assureur prouve un préjudice.',
  notions: [['Ordre public', 'règle à laquelle le contrat ne peut pas déroger (article L. 111-2)'], ['Déchéance pour déclaration tardive', 'sanction prévue par clause, opposable seulement si l’assureur prouve un préjudice']],
});
cc('43046039', {
  ref: 'Civ. 3e, 14 janv. 2021, n° 16-11.055',
  juridiction: 'Cour de cassation, troisième chambre civile', date: '14 janvier 2021', numero: 'Pourvoi n° 16-11.055',
  publication: 'Inédit (non publié au Bulletin)',
  faits: 'Un hôtel parisien fait rénover son établissement ; les travaux sont reçus en 1996. Des fuites révèlent ensuite une corrosion anormale du réseau d’eau glacée. Après expertise, l’hôtel assigne les constructeurs et leurs assureurs, dont la Mutuelle des architectes français (MAF), assureur de l’architecte. L’hôtel a dû fermer pour les travaux de reprise.',
  procedure: '- Par arrêt du 16 octobre 2015, la cour d’appel de Paris condamne notamment la MAF à indemniser l’hôtel, y compris de ses préjudices immatériels.\n- La MAF se pourvoit en cassation.',
  moyens: 'Selon la MAF, l’hôtel aurait pu placer ses salariés en chômage partiel pendant la fermeture, ce qui aurait réduit son préjudice.',
  probleme: 'La victime doit-elle limiter son dommage, par exemple en recourant au chômage partiel, dans l’intérêt du responsable et de son assureur ?',
  solution: '**Rejet.** **L’auteur d’un dommage doit en réparer toutes les conséquences et la victime n’est pas tenue de limiter son préjudice dans l’intérêt du responsable.** La Cour substitue ce motif de pur droit à ceux de la cour d’appel : la demande de la MAF, qui visait à réduire l’indemnité au titre des préjudices immatériels, ne pouvait prospérer.',
  portee: '- Confirmation de l’absence de devoir général de minimiser le dommage en droit français.\n- L’assureur de responsabilité ne peut pas reprocher à la victime de ne pas avoir réduit son préjudice.\n- Le résumé du cours présentait l’arrêt comme un litige entre l’assureur et son propre assuré : il s’agit de l’assureur du responsable face à la victime.',
  notions: [['Réparation intégrale', 'la victime est replacée dans la situation où elle se serait trouvée sans le dommage'], ['Minimisation du dommage', 'obligation, non reconnue en droit français, pour la victime de limiter son préjudice']],
});
cc('7272938', {
  ref: 'Civ. 1re, 13 juin 1995, n° 92-13.942',
  juridiction: 'Cour de cassation, première chambre civile', date: '13 juin 1995', numero: 'Pourvoi n° 92-13.942',
  publication: 'Inédit (non publié au Bulletin)',
  faits: 'Des désordres affectent l’isolation thermique de tuyauteries d’un centre d’études ; ils viennent en partie d’un vice du matériau fourni par une société. Celle-ci est assignée en référé-expertise le 9 septembre 1985. Sa police définissait le sinistre comme tout événement « susceptible d’entraîner » la garantie et imposait, sous peine de déchéance, de le déclarer dans les cinq jours de sa connaissance. L’assureur oppose la déchéance pour déclaration tardive.',
  procedure: '- Par arrêt du 24 février 1992, la cour d’appel de Toulouse retient la responsabilité du fournisseur et la déchéance de sa garantie.\n- Le fournisseur se pourvoit en cassation.',
  moyens: 'Selon l’assuré, la déchéance ne pouvait pas jouer, notamment parce que l’assureur avait perçu les primes pour la période où le sinistre était survenu.',
  probleme: 'L’assureur qui a perçu les primes peut-il opposer la déchéance pour déclaration tardive ?',
  solution: '**Rejet.** La cour d’appel a appliqué sans les dénaturer les stipulations de la police : le délai a couru dès l’assignation en référé-expertise. L’assuré a encouru la déchéance pour ne pas avoir respecté ce délai, **peu important que l’assureur eût perçu les primes** correspondant à la couverture du risque pendant la période du sinistre.',
  portee: '- La déchéance prive l’assuré de la garantie pour un sinistre déterminé, sans remettre en cause le contrat ni les primes payées.\n- Elle se distingue ainsi de la nullité, qui anéantit le contrat.',
  notions: [['Déchéance', 'perte du droit à garantie pour un sinistre donné, à cause d’un manquement de l’assuré après le sinistre'], ['Nullité', 'anéantissement rétroactif du contrat']],
});
cc('17918138', {
  ref: 'Civ. 3e, 17 oct. 2007, n° 06-17.608',
  juridiction: 'Cour de cassation, troisième chambre civile', date: '17 octobre 2007', numero: 'Pourvoi n° 06-17.608',
  faits: 'Pendant plusieurs années, un appartement subit des infiltrations venant de l’appartement du dessus. Les victimes assignent la propriétaire de cet appartement et son assureur. L’assureur invoque l’article 57 de la police, qui sanctionne l’assurée pour ne pas avoir fait réparer une installation qu’elle savait en mauvais état.',
  procedure: '- Par arrêt du 14 septembre 2005, la cour d’appel de Paris qualifie cette clause de déchéance, la juge valable et rejette l’appel en garantie de l’assurée contre son assureur.\n- Un pourvoi est formé.',
  moyens: 'Selon le pourvoi, la clause ne pouvait pas être appliquée comme une déchéance.',
  probleme: 'La clause qui sanctionne un manquement de l’assuré antérieur au sinistre est-elle une déchéance ou une exclusion de garantie ?',
  solution: '**Cassation partielle**, au visa de l’article L. 113-1 du code des assurances : les pertes et dommages causés par des cas fortuits ou par la faute de l’assuré sont à la charge de l’assureur, sauf exclusion formelle et limitée. La cour d’appel, qui n’avait constaté que des **manquements de l’assuré antérieurs au sinistre**, a **qualifié de déchéance ce qui constituait une exclusion de garantie**.',
  portee: '- Critère de distinction : la déchéance sanctionne un manquement postérieur au sinistre ; la clause visant un comportement antérieur est une exclusion.\n- Conséquence : la clause doit alors respecter les exigences de l’article L. 113-1 (exclusion formelle et limitée).',
  notions: [['Exclusion de garantie', 'clause qui retire un risque de la garantie ; elle doit être formelle et limitée'], ['Déchéance', 'sanction d’un manquement de l’assuré après la survenance du sinistre']],
});
cc('7032045', {
  ref: 'Cass., 27 avr. 1994, n° 92-10.484',
  juridiction: 'Cour de cassation, première chambre civile', date: '27 avril 1994', numero: 'Pourvoi n° 92-10.484',
  faits: 'Un assuré déclare un vol dont il a eu connaissance le samedi 6 mars 1982. Sa déclaration, rédigée sur un imprimé de la Macif et datée du lundi 8 mars, est déposée au bureau local de Rouen, mais reçue au siège seulement le 8 avril. La police imposait de déclarer le vol dans les 24 heures, sous peine de déchéance. L’assureur oppose la déchéance pour déclaration tardive.',
  procedure: '- Par arrêt du 16 octobre 1991, la cour d’appel de Rouen déboute les assurés : rien n’établissait la date du dépôt et il leur appartenait de se ménager une preuve (accusé de réception, lettre recommandée).\n- Les assurés se pourvoient en cassation.',
  moyens: 'Selon les assurés, il appartenait à l’assureur, qui ne contestait pas avoir reçu la déclaration, de prouver qu’elle était tardive.',
  probleme: 'Qui doit prouver la date de la déclaration de sinistre lorsque l’assureur ne conteste pas l’avoir reçue ?',
  solution: '**Cassation**, au visa de l’article L. 113-2 du code des assurances (rédaction antérieure à la loi du 31 décembre 1989) et de l’ancien article 1315 du code civil. Il incombe à l’assuré de justifier qu’il a déclaré le sinistre ; mais **lorsque l’assureur ne conteste pas la remise matérielle de la déclaration écrite à un de ses agents, c’est à lui d’établir que la déclaration a été faite tardivement**. La cour d’appel a inversé la charge de la preuve. Renvoi devant la cour d’appel de Rouen autrement composée.',
  portee: '- Répartition de la preuve en matière de déchéance : l’assuré prouve la déclaration, l’assureur prouve sa tardiveté s’il en reconnaît la réception.\n- Protection de l’assuré qui a remis sa déclaration à l’assureur.',
  notions: [['Charge de la preuve', 'obligation pour une partie de prouver ce qu’elle allègue (article 1353 du code civil, ancien article 1315)'], ['Déchéance pour déclaration tardive', 'perte de la garantie quand le sinistre n’est pas déclaré à temps']],
});
cc('7049335', {
  ref: 'Civ. 2e, 10 mars 2004, n° 03-10.154',
  juridiction: 'Cour de cassation, deuxième chambre civile', date: '10 mars 2004', numero: 'Pourvoi n° 03-10.154',
  faits: 'Le 27 décembre 1995, des assurés déclarent le vol de leur voiture. L’assureur paie, puis, doutant du vol faute de traces d’effraction, réclame le remboursement. La police exigeait, pour garantir le vol, la preuve de détériorations précises : effraction de l’habitacle, forcement de la direction ou de l’antivol, modification des branchements électriques.',
  procedure: '- Le tribunal admet le vol et applique une garantie réduite à 70 %.\n- Par arrêt du 23 septembre 2002, la cour d’appel de Grenoble infirme et condamne les assurés à rembourser : la garantie n’était due que si les indices exigés par la police étaient réunis.\n- Les assurés se pourvoient en cassation.',
  moyens: 'Selon les assurés, la preuve du sinistre est libre et le contrat ne pouvait pas la restreindre.',
  probleme: 'Une police d’assurance peut-elle limiter les moyens par lesquels l’assuré prouve le sinistre ?',
  solution: '**Cassation**, au visa de l’ancien article 1315 du code civil et de l’article 6 § 1 de la Convention européenne des droits de l’homme : **la preuve du sinistre, qui est libre, ne pouvait être limitée par le contrat**. Renvoi devant la cour d’appel de Lyon.',
  portee: '- Le visa de l’article 6 § 1 rattache la liberté de la preuve au droit à un procès équitable.\n- Une clause peut définir le risque garanti, mais pas restreindre les modes de preuve du sinistre.',
  notions: [['Liberté de la preuve', 'un fait juridique se prouve par tout moyen'], ['Procès équitable', 'garantie de l’article 6 § 1 de la Convention européenne des droits de l’homme']],
});
cc('7288921', {
  ref: 'Civ. 1re, 13 mars 1996, n° 93-21.733',
  juridiction: 'Cour de cassation, première chambre civile', date: '13 mars 1996', numero: 'Pourvoi n° 93-21.733',
  publication: 'Inédit (non publié au Bulletin)',
  faits: 'Une assurée, indemnisée en 1978 pour le vol d’une montre en or et d’une bague, déclare en 1987 avoir de nouveau été victime du vol de ces mêmes bijoux lors d’un cambriolage. Elle soutient les avoir « rachetés » après la première indemnisation. Le contrat l’obligeait, en cas de récupération des objets, à prévenir l’assureur et à choisir entre leur délaissement et le remboursement de l’indemnité. L’assureur refuse sa garantie.',
  procedure: '- Par arrêt du 19 octobre 1993, la cour d’appel de Montpellier rejette la demande de l’assurée.\n- L’assurée se pourvoit en cassation.',
  moyens: 'Selon l’assurée, la cour d’appel aurait inversé la charge de la preuve.',
  probleme: 'L’assurée qui déclare le vol de bijoux déjà indemnisés, sans prouver les avoir rachetés, peut-elle obtenir une nouvelle indemnité ?',
  solution: '**Rejet.** Le rachat allégué n’étant pas établi, la cour d’appel a pu déduire, **sans inverser la charge de la preuve**, que l’assurée avait **frauduleusement tenté d’obtenir une double indemnisation**. Le pourvoi, jugé abusif, vaut à l’assurée une amende civile de 20 000 francs.',
  portee: '- Fraude à l’assurance : la déclaration d’un dommage déjà indemnisé prive l’assuré de toute indemnité.\n- C’est à l’assuré de prouver le sinistre et les faits qu’il invoque (ici, le rachat).',
  notions: [['Fraude à l’assurance', 'tromperie de l’assuré pour obtenir une indemnité indue'], ['Amende civile', 'sanction d’un pourvoi abusif, payée au Trésor public']],
});
cc('26572784', {
  ref: 'Civ. 1re, 31 oct. 2012, n° 11-17.476',
  juridiction: 'Cour de cassation, première chambre civile', date: '31 octobre 2012', numero: 'Pourvoi n° 11-17.476',
  faits: 'La victime d’un accident de la circulation de 1995, déjà indemnisée, invoque une aggravation : une expertise de 2009 conclut à la nécessité d’une assistance permanente. Elle demande une provision au responsable et à son assureur. Ceux-ci produisent le constat d’un huissier qui l’a suivie et filmée deux jours : elle conduisait seule, faisait ses courses, assistait à des parties de boules, lisait le journal au café.',
  procedure: '- Par arrêt du 20 janvier 2011, la cour d’appel d’Aix-en-Provence retient une contestation sérieuse et refuse la provision.\n- La victime se pourvoit en cassation.',
  moyens: 'Selon la victime, la filature organisée par l’assureur portait une atteinte illicite à sa vie privée (article 8 de la Convention européenne des droits de l’homme, article 9 du code civil).',
  probleme: 'L’assureur peut-il produire le constat d’une filature de la victime réalisée dans des lieux publics ?',
  solution: '**Rejet.** Les atteintes à la vie privée de la victime, **sur la voie publique ou dans des lieux ouverts au public, sans provocation aucune à s’y rendre**, et relatives à sa seule mobilité et autonomie, **n’étaient pas disproportionnées** au regard de la nécessaire et légitime préservation des droits de l’assureur et des intérêts de la collectivité des assurés. Pourvoi jugé abusif : amende civile de 2 000 euros.',
  portee: '- La preuve obtenue par filature est admise si l’atteinte à la vie privée est proportionnée au but poursuivi.\n- Ici, la surveillance était proportionnée : le résumé initial du cours disait l’inverse.',
  notions: [['Proportionnalité', 'contrôle de l’équilibre entre l’atteinte à un droit et le but légitime poursuivi'], ['Droit au respect de la vie privée', 'article 9 du code civil et article 8 de la Convention européenne des droits de l’homme']],
});
cc('25604618', {
  ref: 'Civ. 2e, 29 mars 2012, n° 11-12.576',
  juridiction: 'Cour de cassation, deuxième chambre civile', date: '29 mars 2012', numero: 'Pourvoi n° 11-12.576',
  publication: 'Inédit (non publié au Bulletin)',
  faits: 'Les locaux d’une entreprise de confection, en liquidation judiciaire, sont détruits par un incendie en 1999. Son liquidateur obtient en référé, en 2001, une provision de 17 millions de francs de ses assureurs, puis agit au fond pour une indemnité plus élevée. L’arrêt au fond du 25 mars 2010 dit que la provision viendra en déduction des condamnations ; le liquidateur demande de retrancher cette mention, au motif que personne ne l’avait demandée.',
  procedure: '- Par arrêt rectificatif du 16 décembre 2010, la cour d’appel de Douai retranche la mention relative à l’imputation de la provision.\n- Les assureurs se pourvoient en cassation.',
  moyens: 'Selon les assureurs, la provision versée en exécution du référé s’impute nécessairement sur la condamnation définitive.',
  probleme: 'La provision versée en exécution d’une ordonnance de référé s’impute-t-elle sur l’indemnité fixée par les juges du fond ?',
  solution: '**Cassation sans renvoi**, au visa des articles 4, 5, 463, 464 et 873 du code de procédure civile : **la provision versée par les assureurs en exécution de l’ordonnance de référé s’imputait de plein droit sur le montant des condamnations définitivement arrêtées** par les juges du fond saisis aux mêmes fins. Il n’y a pas lieu à rectification.',
  portee: '- La provision est une avance : elle ne s’ajoute pas à l’indemnité finale.\n- L’imputation est automatique, même si aucune partie ne l’a demandée.',
  notions: [['Provision', 'somme accordée en référé quand l’obligation n’est pas sérieusement contestable (article 835 du code de procédure civile)'], ['Référé', 'procédure rapide devant un juge pour obtenir des mesures provisoires']],
});
cc('17963712', {
  ref: 'Civ. 2e, 17 janv. 2008, n° 06-21.857',
  juridiction: 'Cour de cassation, deuxième chambre civile', date: '17 janvier 2008', numero: 'Pourvoi n° 06-21.857',
  publication: 'Inédit (non publié au Bulletin)',
  faits: 'Un constructeur et son assureur Axa sont condamnés, avec exécution provisoire, à indemniser un syndicat de copropriétaires pour des malfaçons. L’assureur paie ; le constructeur lui rembourse la franchise. En appel, l’assureur est mis hors de cause mais la condamnation du constructeur est maintenue. Le constructeur signe alors une transaction avec le syndicat, puis réclame à l’assureur le remboursement de la franchise.',
  procedure: '- Par arrêt du 12 septembre 2006, la cour d’appel de Paris rejette sa demande.\n- Le constructeur se pourvoit en cassation.',
  moyens: 'Selon le constructeur, la somme versée n’étant plus due, il pouvait en obtenir la restitution ; l’assureur, tiers à la transaction, ne pouvait pas l’invoquer.',
  probleme: 'L’assureur peut-il se prévaloir de la transaction conclue entre son assuré et la victime, à laquelle il n’était pas partie ?',
  solution: '**Rejet.** La transaction avait été conclue au regard des sommes remboursées par la copropriété à l’assureur, qui n’incluaient pas la franchise : l’assurée restait tenue de cette somme envers la victime, comme partie de l’indemnisation globale. La cour d’appel en a exactement déduit que **l’assureur était fondé à exciper de cette transaction bien que n’y ayant pas été partie**.',
  portee: '- Un tiers peut invoquer une transaction pour en tirer les conséquences, même s’il ne peut pas se la voir opposer.\n- À comparer avec Civ. 2e, 8 févr. 2018, n° 16-20.951 (transaction inopposable au coresponsable qui n’y est pas partie).',
  notions: [['Transaction', 'contrat par lequel les parties terminent ou préviennent une contestation par des concessions réciproques (article 2044 du code civil)'], ['Franchise', 'part du dommage qui reste à la charge de l’assuré']],
});
cc('36635621', {
  ref: 'Civ. 2e, 8 févr. 2018, n° 16-20.951',
  juridiction: 'Cour de cassation, deuxième chambre civile', date: '8 février 2018', numero: 'Pourvoi n° 16-20.951',
  publication: 'Inédit (non publié au Bulletin)',
  faits: 'Les deux parents d’un mineur sont déclarés civilement responsables des violences qu’il a commises. L’assureur de responsabilité civile de la mère indemnise la victime par une transaction, puis réclame au père la moitié de l’indemnité.',
  procedure: '- Par arrêt du 26 mai 2016, rendu sur renvoi après cassation, la cour d’appel d’Aix-en-Provence juge la transaction opposable au père, qui ne pouvait l’ignorer, et le condamne à rembourser la moitié.\n- Le père se pourvoit en cassation.',
  moyens: 'Selon le père, la transaction, à laquelle il n’était pas partie, ne lui était pas opposable, et sa condamnation envers la victime ne réglait pas la répartition de la dette entre coresponsables.',
  probleme: 'La transaction conclue entre l’assureur d’un coresponsable et la victime est-elle opposable à l’autre coresponsable ?',
  solution: '**Cassation totale.**\n- Au visa de l’ancien article 2051 du code civil : **la transaction conclue entre l’assureur et la victime ne pouvait être opposée au père, tiers à cette convention**, même s’il en connaissait l’existence.\n- Au visa de l’autorité de la chose jugée : la décision déclarant les deux parents responsables envers la victime ne tranchait pas la contribution à la dette entre eux.\nRenvoi devant la cour d’appel de Lyon.',
  portee: '- Effet relatif de la transaction : elle ne lie que ses parties.\n- L’assureur qui a transigé doit établir, dans son recours, la part due par le coresponsable.',
  notions: [['Effet relatif', 'un contrat ne crée d’obligations qu’entre ses parties (article 1199 du code civil)'], ['Contribution à la dette', 'répartition finale de la charge entre coresponsables, distincte de l’obligation envers la victime']],
});
cc('24818716', {
  ref: 'Civ. 3e, 16 nov. 2011, n° 10-25.246',
  juridiction: 'Cour de cassation, troisième chambre civile', date: '16 novembre 2011', numero: 'Pourvoi n° 10-25.246',
  faits: 'En 1994, une entreprise de pavage réalise des travaux pour une commune. Des désordres apparaissent ; après expertise, l’entreprise est condamnée à indemniser la commune et assigne en garantie son assureur, qui invoque la prescription biennale. Les conditions générales indiquaient seulement : « toutes actions dérivant de ce contrat sont prescrites par deux ans […] (articles L. 114-1 et L. 114-2 du code des assurances) ».',
  procedure: '- Par arrêt du 15 juin 2010, la cour d’appel de Paris juge cette information suffisante et rejette les demandes de l’assurée.\n- L’assurée se pourvoit en cassation.',
  moyens: 'Selon l’assurée, la police devait rappeler les causes d’interruption de la prescription, et non seulement viser les articles.',
  probleme: 'Une police qui mentionne le délai de deux ans et vise les articles L. 114-1 et L. 114-2, sans énoncer les causes d’interruption, informe-t-elle suffisamment l’assuré ?',
  solution: '**Cassation**, au visa de l’article R. 112-1 du code des assurances : **l’assureur est tenu de rappeler dans le contrat, sous peine d’inopposabilité à l’assuré du délai de prescription de l’article L. 114-1, les causes d’interruption de la prescription biennale prévues à l’article L. 114-2**. Renvoi devant la cour d’appel de Paris autrement composée.',
  portee: '- Sanction forte du devoir d’information : sans rappel des causes d’interruption, l’assureur perd le bénéfice du délai de deux ans.\n- Un simple renvoi aux articles ne suffit pas.',
  notions: [['Prescription biennale', 'délai de deux ans pour agir en matière d’assurance (article L. 114-1)'], ['Interruption de la prescription', 'événement qui efface le délai écoulé et en fait courir un nouveau (article L. 114-2)']],
});
cc('19570914', {
  ref: 'Civ. 2e, 2 oct. 2008, n° 07-19.672',
  juridiction: 'Cour de cassation, deuxième chambre civile', date: '2 octobre 2008', numero: 'Pourvoi n° 07-19.672',
  faits: 'Un chirurgien est assuré en responsabilité civile professionnelle par AGF jusqu’au 31 décembre 2002, puis par un autre assureur à partir du 1er janvier 2003. Un patient qu’il a opéré décède le 19 mars 2002. Le 7 mars 2003, sa famille assigne le chirurgien en référé-expertise. AGF, à qui le sinistre est déclaré, refuse sa garantie.',
  procedure: '- Par arrêt du 12 juillet 2007, la cour d’appel de Bourges condamne AGF, assureur à la date du fait générateur, en invoquant une période transitoire de cinq ans pour les anciens contrats.\n- AGF se pourvoit en cassation.',
  moyens: 'Selon AGF, le sinistre relevait du contrat en vigueur lors de la première réclamation, conclu avec le nouvel assureur.',
  probleme: 'Quand plusieurs contrats successifs peuvent couvrir le même sinistre médical, lequel s’applique ?',
  solution: '**Cassation**, au visa de l’article L. 251-2, alinéa 7, du code des assurances et de l’article 5 de la loi du 30 décembre 2002 : **lorsqu’un même sinistre est susceptible de mettre en jeu plusieurs contrats successifs, il est couvert en priorité par le contrat en vigueur au moment de la première réclamation**. Le nouveau contrat, en cours lors de la première réclamation (mars 2003), devait s’appliquer. Renvoi devant la cour d’appel d’Orléans.',
  portee: '- Application de la garantie « base réclamation » en responsabilité médicale.\n- La période transitoire ne profite pas à l’ancien contrat quand un nouveau contrat est en cours lors de la réclamation.',
  notions: [['Base réclamation', 'le sinistre est rattaché au contrat en cours lors de la première réclamation de la victime'], ['Fait générateur', 'événement à l’origine du dommage']],
});
const cj = (celex, x) => CD.fichesArrets.push({ question: 1, officiel: 'https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:' + celex, verifie: '6 décembre 2026', sources: [], ...x });
cj('62011CJ0166', {
  ecli: 'ECLI:EU:C:2012:119',
  ref: 'CJUE, 1er mars 2012, González Alonso, C-166/11',
  juridiction: 'Cour de justice de l’Union européenne, cinquième chambre', date: '1er mars 2012', numero: 'Affaire C-166/11',
  faits: 'En 2007, un employé d’un assureur rend visite à un particulier sur son lieu de travail et lui présente un « compte rémunéré à haut rendement ». Le client signe un contrat comprenant une assurance vie (capital minimal de 3 000 euros en cas de décès) dont les primes mensuelles sont investies dans des placements et produits financiers. En 2008, il demande l’annulation du contrat et la restitution des primes, en invoquant la loi espagnole sur les contrats conclus hors établissement.',
  procedure: 'L’Audiencia Provincial de Oviedo (Espagne), saisie en appel, interroge la Cour par une question préjudicielle.',
  moyens: 'Un contrat conclu hors établissement, offrant une assurance vie dont les primes sont investies dans des placements financiers, échappe-t-il à la directive 85/577 sur le démarchage, qui exclut les contrats d’assurance ?',
  probleme: 'Un contrat d’assurance vie en unités de compte est-il un « contrat d’assurance » exclu de la directive sur le démarchage à domicile ?',
  solution: 'La notion de contrat d’assurance reçoit une **interprétation autonome et uniforme**. Le contrat prévoit une assurance vie au sens strict : **sa qualification de contrat d’assurance n’apparaît pas manifestement erronée**. Les contrats « en unités de compte » sont courants et le législateur de l’Union les range dans l’assurance vie. **Ce contrat ne relève donc pas du champ d’application de la directive 85/577** (article 3, paragraphe 2, sous d). La Cour rappelle que la directive « assurance vie » prévoit par ailleurs un droit de renonciation du preneur.',
  portee: '- La part financière d’un contrat n’exclut pas sa qualification d’assurance vie.\n- Le consommateur n’est pas sans protection : il dispose du droit de renonciation propre à l’assurance vie.',
  notions: [['Unités de compte', 'supports d’investissement dont la valeur varie ; le risque financier pèse sur le souscripteur'], ['Interprétation autonome', 'sens propre au droit de l’Union, indépendant des droits nationaux']],
});
cj('62009CJ0236', {
  ecli: 'ECLI:EU:C:2011:100',
  ref: 'CJUE, 1er mars 2011, Test-Achats, C-236/09',
  juridiction: 'Cour de justice de l’Union européenne, grande chambre', date: '1er mars 2011', numero: 'Affaire C-236/09',
  faits: 'Une association belge de consommateurs et deux particuliers demandent l’annulation de la loi belge du 21 décembre 2007 transposant la directive 2004/113. Cette loi utilise la faculté, ouverte par l’article 5, paragraphe 2, de la directive, de faire varier primes et prestations d’assurance selon le sexe lorsque ce facteur est déterminant dans l’évaluation du risque.',
  procedure: 'La Cour constitutionnelle de Belgique interroge la Cour sur la validité de cette disposition au regard du principe d’égalité.',
  moyens: 'L’article 5, paragraphe 2, de la directive 2004/113, qui permet aux États de déroger sans limite de temps à la règle des primes et prestations unisexes, est-il compatible avec le principe d’égalité entre les femmes et les hommes ?',
  probleme: 'Une directive peut-elle autoriser les États à maintenir sans limitation dans le temps des primes d’assurance différentes selon le sexe ?',
  solution: 'La directive repose sur la prémisse que les situations des femmes et des hommes sont comparables au regard des primes et prestations d’assurance (articles 21 et 23 de la Charte des droits fondamentaux). Une disposition permettant aux États de **maintenir sans limitation dans le temps** une dérogation à la règle des primes et prestations unisexes est contraire à cet objectif. **L’article 5, paragraphe 2, de la directive 2004/113 est invalide avec effet au 21 décembre 2012.**',
  portee: '- Depuis le 21 décembre 2012, le sexe ne peut plus faire varier primes et prestations dans les nouveaux contrats.\n- En droit français, voir l’article L. 111-7 du code des assurances.',
  notions: [['Facteur actuariel', 'critère statistique utilisé pour évaluer un risque et fixer la prime'], ['Invalidité', 'la Cour déclare un acte de l’Union contraire à une règle supérieure ; elle peut en différer les effets']],
});
cj('62014CJ0240', {
  ecli: 'ECLI:EU:C:2015:567',
  ref: 'CJUE, 9 sept. 2015, Prüller-Frey, C-240/14',
  juridiction: 'Cour de justice de l’Union européenne, première chambre', date: '9 septembre 2015', numero: 'Affaire C-240/14',
  faits: 'Le 30 août 2010, une résidente autrichienne survole gratuitement en autogire une plantation en Espagne qu’elle envisage d’acheter au pilote. L’appareil s’écrase ; elle est blessée. L’autogire est assuré par Axa, selon une police soumise au droit allemand, qui n’admet pas l’action directe. Elle agit en Autriche contre le détenteur et l’assureur.',
  procedure: 'Le Landesgericht Korneuburg (Autriche) interroge la Cour par des questions préjudicielles.',
  moyens: 'La demande relève-t-elle exclusivement de la convention de Montréal ? L’action directe contre l’assureur dépend-elle de la loi du contrat d’assurance ou de la loi applicable à la responsabilité ?',
  probleme: 'La victime peut-elle agir directement contre l’assureur du responsable quand la loi applicable au délit le permet, alors que la loi du contrat d’assurance ne le prévoit pas ?',
  solution: '- Ce vol gratuit, au départ et à l’arrivée du même lieu, ne relève pas de la convention de Montréal (article 17) ni du règlement 2027/97.\n- **L’article 18 du règlement Rome II permet à la victime d’exercer une action directe contre l’assureur du responsable lorsqu’une telle action est prévue par la loi applicable à l’obligation non contractuelle, indépendamment de ce que prévoit la loi applicable au contrat d’assurance choisie par les parties.**',
  portee: '- L’article 18 de Rome II offre deux rattachements alternatifs, favorables à la victime : la loi du délit ou la loi du contrat d’assurance.\n- Les parties au contrat ne peuvent pas priver la victime de l’action directe par leur choix de loi.',
  notions: [['Action directe', 'action de la victime contre l’assureur de responsabilité du responsable'], ['Règlement Rome II', 'règlement (CE) n° 864/2007 sur la loi applicable aux obligations non contractuelles']],
});
}

/* ---------- Propriété industrielle ---------- */
{
const cj = (celex, x) => CD.fichesArrets.push({ question: 1, officiel: 'https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:' + celex, verifie: '6 décembre 2026', sources: [], ...x });
const tu = (celex, x) => CD.fichesArrets.push({ officiel: 'https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:' + celex, verifie: '6 décembre 2026', sources: [], ...x });
/* ECLI et publication relevés sur Légifrance le 6 décembre 2026 */
const MD = {"7048576":"|P","52267415":"ECLI:FR:CCASS:2025:CR01009|I","46990256":"ECLI:FR:CCASS:2023:CO00029|I","27303970":"ECLI:FR:CCASS:2013:C100377|P","43782051":"ECLI:FR:CCASS:2021:CO00593|I","43106173":"ECLI:FR:CCASS:2021:CO00079|I","28979812":"ECLI:FR:CCASS:2014:CO00506|I"};
const cc = (id, x) => { const [e, p] = (MD[id] || '|').split('|'); CD.fichesArrets.push({ officiel: 'https://www.legifrance.gouv.fr/juri/id/JURITEXT' + id.padStart(12, '0'), verifie: '6 décembre 2026', sources: [], ecli: e || undefined,
  publication: p === 'I' ? 'Inédit (non publié au Bulletin)' : p === 'P' ? (e ? 'Publié au Bulletin' : 'Publié au Bulletin. Aucun identifiant ECLI n’est indiqué sur Légifrance pour cette décision.') : undefined, ...x }); };
cj('61999CJ0299', {
  ecli: 'ECLI:EU:C:2002:377',
  ref: 'CJUE, 18 juin 2002, Philips c. Remington, C-299/99',
  juridiction: 'Cour de justice des Communautés européennes', date: '18 juin 2002', numero: 'Affaire C-299/99',
  faits: 'En 1966, Philips crée un rasoir électrique à trois têtes rotatives. En 1985, elle enregistre comme marque, au Royaume-Uni, la représentation de la face supérieure de ce rasoir : trois têtes circulaires disposées en triangle équilatéral. En 1995, son concurrent Remington commercialise un rasoir de configuration semblable. Philips agit en contrefaçon ; Remington demande l’annulation de la marque.',
  procedure: 'La High Court annule la marque. Saisie en appel, la Court of Appeal (Angleterre et pays de Galles) interroge la Cour par des questions préjudicielles.',
  moyens: 'La forme d’un produit peut-elle être une marque lorsque ses caractéristiques essentielles répondent à une fonction technique ? L’existence d’autres formes permettant le même résultat change-t-elle la réponse ?',
  probleme: 'Un signe constitué par la forme fonctionnelle d’un produit peut-il être enregistré comme marque ?',
  solution: '- La forme d’un produit peut être distinctive sans **addition arbitraire** (décoration sans but fonctionnel).\n- Un signe constitué exclusivement par la forme d’un produit **n’est pas susceptible d’enregistrement s’il est démontré que les caractéristiques fonctionnelles essentielles de cette forme sont attribuables uniquement au résultat technique**.\n- **La démonstration de l’existence d’autres formes permettant d’obtenir le même résultat technique n’écarte pas ce motif de refus ou de nullité.**',
  portee: '- La marque, protégée sans limite de durée, ne doit pas prolonger le monopole d’une solution technique, qui relève du brevet.\n- Fondement de la jurisprudence Lego (2010) et Simba Toys (2016) ; règle aujourd’hui à l’article L. 711-2, 5°, du code de la propriété intellectuelle.',
  notions: [['Marque de forme', 'marque constituée par la forme d’un produit ou de son conditionnement'], ['Motif absolu de refus', 'cause qui empêche l’enregistrement d’un signe, quels que soient les droits des tiers']],
});
cj('62009CJ0048', {
  ecli: 'ECLI:EU:C:2010:516',
  ref: 'CJUE, 14 sept. 2010, Lego Juris, C-48/09',
  juridiction: 'Cour de justice de l’Union européenne, grande chambre', date: '14 septembre 2010', numero: 'Affaire C-48/09 P',
  faits: 'En 1996, le groupe Lego demande l’enregistrement comme marque communautaire de la forme tridimensionnelle de sa brique rouge, pour des jeux et jouets. La marque est enregistrée, puis annulée à la demande d’un concurrent : les éléments de la brique, notamment les plots de la face supérieure, servent à l’assemblage et avaient été décrits dans d’anciens brevets.',
  procedure: '- La grande chambre de recours de l’OHMI confirme la nullité ; le Tribunal rejette le recours de Lego.\n- Lego forme un pourvoi devant la Cour.',
  moyens: 'Selon Lego, le refus ne vise que les formes « nécessaires » au résultat technique ; d’autres formes de briques permettraient le même résultat, et l’OHMI aurait mal identifié les caractéristiques essentielles du signe.',
  probleme: 'La forme d’un produit dont toutes les caractéristiques essentielles sont fonctionnelles peut-elle être une marque, lorsque d’autres formes permettraient d’obtenir le même résultat ?',
  solution: '**Rejet du pourvoi.**\n- Le signe est constitué « exclusivement » par la forme nécessaire à un résultat technique lorsque **toutes ses caractéristiques essentielles répondent à la fonction technique** ; la présence de caractéristiques non essentielles sans fonction technique est indifférente.\n- L’existence de **formes alternatives** permettant le même résultat n’écarte pas le motif de refus.\n- L’OHMI avait correctement identifié ces caractéristiques ; il pouvait aussi tenir compte d’éléments invisibles de la brique et des brevets antérieurs.',
  portee: '- Suite de Philips : une solution technique ne peut pas être monopolisée sans limite de durée par le droit des marques.\n- La concurrence déloyale peut, le cas échéant, prendre le relais.',
  notions: [['Caractéristiques essentielles', 'éléments les plus importants du signe, à identifier au cas par cas'], ['Brevet', 'titre qui protège une invention pour une durée limitée (20 ans)']],
});
cj('62015CJ0030', {
  ecli: 'ECLI:EU:C:2016:849',
  ref: 'CJUE, 10 nov. 2016, Simba Toys (Rubik’s Cube), C-30/15',
  juridiction: 'Cour de justice de l’Union européenne, première chambre', date: '10 novembre 2016', numero: 'Affaire C-30/15 P',
  faits: 'En 1996, le titulaire des droits sur le Rubik’s Cube dépose comme marque de l’Union la forme d’un cube dont chaque face porte une structure en grille, pour des « puzzles en trois dimensions ». En 2006, le fabricant de jouets Simba Toys en demande la nullité, en soutenant que la forme est fonctionnelle.',
  procedure: '- L’EUIPO rejette la demande en nullité ; par arrêt du 25 novembre 2014 (T-450/09), le Tribunal rejette le recours de Simba Toys.\n- Simba Toys forme un pourvoi devant la Cour.',
  moyens: 'Selon Simba Toys, le Tribunal aurait dû tenir compte de la capacité de rotation du cube, fonction technique du produit réel, même si elle n’apparaît pas sur la représentation graphique.',
  probleme: 'Pour apprécier si une forme est fonctionnelle, faut-il tenir compte de la fonction du produit concret, au-delà de la seule représentation déposée ?',
  solution: '**Annulation** de l’arrêt du Tribunal et de la décision de l’EUIPO. **Les caractéristiques essentielles d’une forme doivent être appréciées au regard de la fonction technique du produit concret concerné.** Le Tribunal devait définir cette fonction (un puzzle en trois dimensions) et en tenir compte, en prenant en considération, le cas échéant, des éléments supplémentaires relatifs à la fonction du produit, et non la seule représentation graphique.',
  portee: '- On ne peut pas échapper au motif de refus en déposant une représentation qui cache la fonction du produit.\n- Prolonge Philips et Lego.',
  notions: [['Représentation graphique', 'reproduction du signe dans la demande d’enregistrement'], ['Nullité de la marque', 'annulation rétroactive d’une marque enregistrée en violation de la loi']],
});
cj('62001CJ0104', {
  ecli: 'ECLI:EU:C:2003:244',
  ref: 'CJCE, 6 mai 2003, Libertel, C-104/01',
  juridiction: 'Cour de justice des Communautés européennes', date: '6 mai 2003', numero: 'Affaire C-104/01',
  faits: 'En 1996, Libertel, opérateur néerlandais de téléphonie mobile, dépose comme marque la couleur orange pour des produits et services de télécommunications. Le dépôt comporte un rectangle orange et la mention « orange », sans code de couleur. L’office Benelux des marques refuse l’enregistrement, faute de caractère distinctif.',
  procedure: 'Saisi du litige, le Hoge Raad der Nederlanden (Pays-Bas) interroge la Cour par des questions préjudicielles.',
  moyens: 'Une couleur seule, sans délimitation dans l’espace, peut-elle être une marque, et à quelles conditions ?',
  probleme: 'Une couleur en elle-même peut-elle constituer une marque distinctive ?',
  solution: '- Une couleur en elle-même, sans délimitation dans l’espace, peut présenter un caractère distinctif pour certains produits et services, à condition de faire l’objet d’une **représentation graphique claire, précise, complète par elle-même, facilement accessible, intelligible, durable et objective**. La simple reproduction sur papier ne suffit pas ; **un code d’identification internationalement reconnu** peut suffire.\n- Il faut tenir compte de **l’intérêt général à ne pas restreindre indûment la disponibilité des couleurs** pour les autres opérateurs.\n- La couleur doit être apte, pour le public pertinent, à identifier le produit comme provenant d’une entreprise déterminée.',
  portee: '- Une couleur seule n’est que rarement distinctive par nature ; elle le devient souvent par l’usage.\n- Critères de représentation repris par la jurisprudence ultérieure (marques de couleur, Louboutin).',
  notions: [['Caractère distinctif', 'aptitude du signe à identifier l’origine commerciale du produit'], ['Code de couleur international', 'référence normalisée (par exemple Pantone) qui identifie précisément une nuance']],
});
cc('7048576', {
  ref: 'Ass. plén., 7 mai 2004, n° 02-10.450',
  juridiction: 'Cour de cassation, Assemblée plénière', date: '7 mai 2004', numero: 'Pourvoi n° 02-10.450',
  faits: 'Un promoteur immobilier fait réaliser des dépliants publicitaires reproduisant la façade d’un immeuble historique de Rouen, l’hôtel de Girancourt, sans l’autorisation de son propriétaire. Celui-ci, qui avait financé une importante restauration, demande réparation du préjudice causé par l’utilisation de l’image de son bien.',
  procedure: '- Par arrêt du 31 octobre 2001, la cour d’appel de Rouen rejette sa demande.\n- Le propriétaire se pourvoit en cassation.',
  moyens: 'Selon le propriétaire, le droit de propriété (article 544 du code civil) emporte le droit exclusif d’exploiter son bien, y compris son image.',
  probleme: 'Le propriétaire d’un bien peut-il s’opposer à toute utilisation de l’image de ce bien par un tiers ?',
  solution: '**Rejet.** **Le propriétaire d’une chose ne dispose pas d’un droit exclusif sur l’image de celle-ci ; il peut toutefois s’opposer à l’utilisation de cette image par un tiers lorsqu’elle lui cause un trouble anormal.** Ce trouble n’était pas établi.',
  portee: '- Fin du droit exclusif du propriétaire sur l’image de son bien.\n- Utile en droit des marques : un propriétaire ne peut s’opposer à une marque reproduisant l’image de son immeuble qu’en prouvant un trouble anormal.',
  notions: [['Droit de propriété', 'droit de jouir et disposer des choses (article 544 du code civil)'], ['Trouble anormal', 'gêne excédant ce qu’on doit normalement supporter']],
});
tu('62023TJ0255', {
  ecli: 'ECLI:EU:T:2024:240',
  ref: 'TUE, 17 avr. 2024, Pablo Escobar, T-255/23',
  juridiction: 'Tribunal de l’Union européenne, troisième chambre', date: '17 avril 2024', numero: 'Affaire T-255/23',
  faits: 'En 2021, la société Escobar Inc. demande l’enregistrement de la marque de l’Union verbale « Pablo Escobar » pour de très nombreux produits et services. L’EUIPO refuse, la marque étant contraire à l’ordre public et aux bonnes mœurs.',
  procedure: '- La chambre de recours de l’EUIPO confirme le refus.\n- La société saisit le Tribunal.',
  moyens: 'Selon la requérante, le refus violait la présomption d’innocence : Pablo Escobar n’a jamais été condamné pénalement.',
  probleme: 'Le nom d’une personne associée par le public au trafic de drogue peut-il être refusé comme marque contraire à l’ordre public et aux bonnes mœurs, alors qu’elle n’a jamais été condamnée ?',
  solution: '**Rejet du recours.** La perception est appréciée par rapport aux personnes raisonnables, ayant des seuils moyens de sensibilité et de tolérance, au sein du public pertinent (ici espagnol). Ce public associe le nom au trafic de drogue et aux crimes d’une organisation criminelle : la marque est contraire à l’ordre public et aux bonnes mœurs (article 7, paragraphe 1, sous f), du règlement 2017/1001). L’absence de condamnation pénale, et la présomption d’innocence, ne changent pas cette perception du public.',
  portee: '- Le refus repose sur la perception du public, non sur la vérité judiciaire des faits.\n- À rapprocher de l’affaire « La Mafia se sienta a la mesa » (2018).',
  notions: [['Ordre public et bonnes mœurs', 'motif absolu de refus des signes choquants ou contraires aux valeurs fondamentales'], ['Public pertinent', 'public auquel les produits ou services sont destinés']],
});
cj('62007CJ0301', {
  ecli: 'ECLI:EU:C:2009:611',
  ref: 'CJCE, 6 oct. 2009, Pago, C-301/07',
  juridiction: 'Cour de justice des Communautés européennes, deuxième chambre', date: '6 octobre 2009', numero: 'Affaire C-301/07',
  faits: 'Pago est titulaire d’une marque communautaire figurative représentant une bouteille de jus de fruits en verre vert, très connue en Autriche. Un concurrent autrichien commercialise une boisson dans des bouteilles ressemblant à cette marque. Pago demande en référé l’interdiction de cette commercialisation, sur le fondement de la protection des marques renommées.',
  procedure: 'L’Oberster Gerichtshof (Autriche) interroge la Cour par des questions préjudicielles.',
  moyens: 'Une marque communautaire connue dans un seul État membre jouit-elle d’une « renommée dans la Communauté » ?',
  probleme: 'Quelle étendue géographique doit avoir la renommée d’une marque communautaire pour bénéficier de la protection élargie ?',
  solution: 'Pour bénéficier de la protection de l’article 9, paragraphe 1, sous c), du règlement 40/94, **une marque communautaire doit être connue d’une partie significative du public concerné, dans une partie substantielle du territoire de la Communauté**. Eu égard aux circonstances de l’affaire, **le territoire de l’État membre en cause (l’Autriche) peut constituer une partie substantielle** de ce territoire.',
  portee: '- La renommée n’exige pas une notoriété dans toute l’Union.\n- Le territoire d’un seul État membre peut suffire, selon les circonstances.',
  notions: [['Marque renommée', 'marque connue d’une partie significative du public, protégée même pour des produits différents'], ['Protection élargie', 'protection contre l’usage qui tire indûment profit de la renommée ou lui porte préjudice']],
});
tu('62021TJ0026', {
  ecli: 'ECLI:EU:T:2022:350',
  ref: 'TUE, 8 juin 2022, Apple, Think Different, T-26/21 à T-28/21',
  juridiction: 'Tribunal de l’Union européenne, sixième chambre', date: '8 juin 2022', numero: 'Affaires jointes T-26/21 à T-28/21',
  faits: 'Apple est titulaire de trois marques de l’Union verbales « THINK DIFFERENT », enregistrées à partir de 1997, notamment pour des ordinateurs. La société Swatch demande leur déchéance pour défaut d’usage sérieux. Apple produit des preuves de sa campagne publicitaire de 1997, d’articles de presse et des photographies, non datées, d’étiquettes de l’emballage d’un ordinateur iMac portant la marque.',
  procedure: '- La division d’annulation de l’EUIPO prononce la déchéance ; la chambre de recours confirme.\n- Apple saisit le Tribunal.',
  moyens: 'Selon Apple, les preuves établissaient l’usage sérieux des marques, et l’EUIPO aurait mal motivé ses décisions et méconnu son droit d’être entendue.',
  probleme: 'Les éléments produits établissaient-ils l’usage sérieux de la marque, pour les produits visés, pendant la période pertinente ?',
  solution: '**Rejet des recours.** Les éléments produits (campagne publicitaire ancienne, articles de presse, photographies non datées d’étiquettes où le signe occupe une place secondaire) **ne démontraient pas un usage sérieux** des marques pour les produits concernés pendant la période pertinente. La déchéance est confirmée.',
  portee: '- Une marque célèbre peut être déchue si son titulaire ne prouve pas un usage sérieux récent.\n- La preuve doit être datée, concrète et liée aux produits enregistrés.',
  notions: [['Usage sérieux', 'usage réel de la marque, pour les produits enregistrés, pendant cinq ans'], ['Déchéance', 'perte des droits sur une marque, notamment faute d’usage sérieux']],
});
tu('62023TJ0058', {
  ecli: 'ECLI:EU:T:2024:360',
  ref: 'TUE, 5 juin 2024, Big Mac, T-58/23',
  juridiction: 'Tribunal de l’Union européenne, sixième chambre', date: '5 juin 2024', numero: 'Affaire T-58/23',
  faits: 'En 2017, la chaîne irlandaise de restauration rapide Supermac’s demande la déchéance de la marque de l’Union « BIG MAC » de McDonald’s, enregistrée en 1996 pour de nombreux produits alimentaires et services de restauration.',
  procedure: '- La division d’annulation prononce la déchéance ; la chambre de recours de l’EUIPO la limite à certains produits.\n- Supermac’s saisit le Tribunal.',
  moyens: 'Selon Supermac’s, McDonald’s ne prouvait pas un usage sérieux pour plusieurs produits et services, notamment au poulet et de restauration.',
  probleme: 'Le titulaire d’une marque très connue a-t-il prouvé l’usage sérieux pour chacun des produits et services visés ?',
  solution: '**Annulation partielle et réformation** de la décision de l’EUIPO : la marque est **déchue pour les « sandwiches au poulet », les « aliments à base de volaille » et certains services de restauration** (exploitation de restaurants, « drive-in », plats à emporter), faute de preuve d’un usage sérieux. Pour d’autres produits (aliments à base de viande, sandwiches à la viande), l’usage était établi.',
  portee: '- Même une marque mondialement connue doit prouver l’usage par catégorie de produits et services.\n- La preuve doit reposer sur des éléments concrets et objectifs.',
  notions: [['Déchéance partielle', 'perte des droits pour certains produits seulement'], ['Sous-catégorie autonome', 'groupe de produits assez distinct pour que l’usage soit apprécié séparément']],
});
cc('52267415', {
  ref: 'Crim., 10 sept. 2025, Louboutin, n° 24-81.914',
  juridiction: 'Cour de cassation, chambre criminelle', date: '10 septembre 2025', numero: 'Pourvoi n° 24-81.914',
  faits: 'En 2017, les douanes découvrent dans les locaux d’une société des sacs et douze paires de chaussures semblant contrefaire des marques, dont la marque de Christian Louboutin consistant en une semelle rouge. Le gérant et la société sont poursuivis pour contrebande, détention et vente de marchandises contrefaisantes.',
  procedure: '- Le tribunal correctionnel les déclare coupables. Par arrêt du 26 février 2024, la cour d’appel de Paris confirme la culpabilité.\n- Les prévenus se pourvoient en cassation.',
  moyens: 'Selon les prévenus, la marque était nulle car réduite à la forme d’une semelle, imposée par la nature du produit ; et il n’y avait pas de risque de confusion avec des chaussures entièrement rouges.',
  probleme: 'Une marque consistant en une couleur appliquée sur la semelle d’une chaussure est-elle valable et peut-elle fonder une condamnation pénale pour contrefaçon ?',
  solution: '- **Rejet** sur la validité : un signe n’est pas constitué « exclusivement » par la forme lorsque son objet principal est **une couleur précisée par un code international** (CJUE, 12 juin 2018, Louboutin, C-163/16). La cour d’appel a souverainement retenu son caractère distinctif.\n- **Rejet** sur la contrefaçon : la semelle rouge renvoie à la spécificité des chaussures de la marque et peut induire en erreur un consommateur moyen.\n- **Cassation partielle**, limitée aux intérêts civils : les dommages-intérêts n’étaient pas motivés au regard de l’article L. 716-14 du code de la propriété intellectuelle.',
  portee: '- La marque de couleur appliquée à un endroit précis du produit peut être défendue devant le juge pénal.\n- Le cours conseille toutefois de préférer la voie civile ; ce conseil vient du cours, pas de l’arrêt.',
  notions: [['Marque de position', 'signe défini par une couleur ou un motif appliqué à un endroit précis du produit'], ['Contrefaçon de marque', 'usage non autorisé d’un signe identique ou similaire créant un risque de confusion (article L. 716-10 du code de la propriété intellectuelle)']],
});
cc('46990256', {
  ref: 'Com., 11 janv. 2023, Thales, n° 19-19.567',
  juridiction: 'Cour de cassation, chambre commerciale', date: '11 janvier 2023', numero: 'Pourvoi n° 19-19.567',
  faits: 'En 2010, Thales dépose une demande de brevet intitulée « Procédé d’affichage temporel de la mission d’un aéronef » : une frise chronologique (« timeline ») affichée au pilote. En 2018, le directeur général de l’INPI rejette la demande : son objet ne concernerait qu’une présentation d’informations associée à une méthode mathématique.',
  procedure: '- Par arrêt du 21 mai 2019, la cour d’appel de Paris annule la décision de l’INPI : l’affichage partiel de la frise serait un moyen technique, distinct du contenu des informations.\n- Le directeur général de l’INPI se pourvoit en cassation.',
  moyens: 'Selon l’INPI, la manière dont des informations sont agencées à l’écran n’apporte aucune contribution technique.',
  probleme: 'Une demande de brevet portant sur un mode d’affichage d’informations est-elle exclue de la brevetabilité ?',
  solution: '**Cassation**, au visa des articles L. 611-10, 2°, d) et L. 612-12 du code de la propriété intellectuelle : les présentations d’informations ne sont pas des inventions. La cour d’appel s’est bornée à reproduire les termes de la revendication, **sans établir l’existence d’une contribution technique** ni expliquer en quoi les moyens revendiqués étaient **des moyens techniques distincts de la simple présentation d’informations**. Renvoi devant la cour d’appel de Paris autrement composée.',
  portee: '- Les exclusions de l’article L. 611-10 visent les présentations d’informations « en tant que telles ».\n- Le juge doit vérifier concrètement la contribution technique de l’invention.',
  notions: [['Brevetabilité', 'conditions pour qu’une invention soit protégée : nouveauté, activité inventive, application industrielle'], ['Contribution technique', 'apport de l’invention à la solution d’un problème technique']],
});
cc('27303970', {
  ref: 'Civ. 1re, 2013, Sango c. Coca-Cola',
  juridiction: 'Cour de cassation, première chambre civile', date: '10 avril 2013', numero: 'Pourvoi n° 12-14.525',
  faits: 'Coca-Cola commercialise une boisson sous la marque « Coca-Cola light sango », en référence à l’orange sanguine. Un scénariste qui porte le nom Sango, comme nom de famille et nom d’artiste, soutient que cette marque porte atteinte à son nom et demande réparation.',
  procedure: '- Par arrêt du 25 février 2010, la cour d’appel de Versailles rejette ses demandes.\n- Il se pourvoit en cassation.',
  moyens: 'Selon le demandeur, son nom d’auteur était protégé par le droit moral (article L. 121-1 du code de la propriété intellectuelle), et sa renommée dans le cinéma rendait l’usage commercial de son nom fautif.',
  probleme: 'Le titulaire d’un nom de famille, utilisé aussi comme nom d’artiste, peut-il s’opposer à son emploi comme marque par une entreprise ?',
  solution: '**Rejet.**\n- **Le droit moral de l’auteur au respect de son nom est attaché à l’œuvre de l’esprit** : il ne protège pas le nom patronymique en tant que tel, même utilisé pour une activité artistique.\n- Le demandeur ne prouvait pas que son nom ait acquis une notoriété certaine attachée à sa personne ; ce nom étant porté par de nombreuses personnes, son choix comme marque ne pouvait **induire un risque de confusion** portant atteinte à ses droits de la personnalité.',
  portee: '- Pour s’opposer à l’usage de son nom comme marque, il faut prouver un risque de confusion et une atteinte à sa personnalité.\n- La date et le numéro de l’arrêt ne figuraient pas dans le cours : ils ont été retrouvés sur Légifrance.',
  notions: [['Nom patronymique', 'nom de famille, attribut de la personnalité'], ['Droit moral', 'droits de l’auteur attachés à son œuvre, dont le respect de son nom (article L. 121-1 du code de la propriété intellectuelle)']],
});
cc('43782051', {
  ref: 'Com., 13 janv. 2021, Rent a Car',
  juridiction: 'Cour de cassation, chambre commerciale', date: '7 juillet 2021', numero: 'Pourvoi n° 19-16.028',
  faits: 'La société Rent A Car, loueur de véhicules, est titulaire de la marque verbale française « Rent A Car », déposée en 1998 pour des véhicules (classe 12) et des services de location (classe 39). Des concurrents, les sociétés du groupe Enterprise, en demandent l’annulation pour défaut de caractère distinctif.',
  procedure: '- Le tribunal annule la marque. Par arrêt du 15 janvier 2019, rendu sur renvoi après une première cassation (8 juin 2017), la cour d’appel de Paris confirme l’annulation.\n- Rent A Car se pourvoit en cassation.',
  moyens: 'Selon Rent A Car, l’expression était seulement évocatrice des véhicules, et un sondage montrait que le public l’identifiait comme une marque de location de voitures.',
  probleme: 'La marque « Rent A Car » est-elle descriptive, et peut-elle avoir acquis un caractère distinctif par l’usage ?',
  solution: '**Cassation partielle sans renvoi** sur la validité de la marque.\n- Pour les **véhicules** : la cour d’appel n’a pas établi que la marque était **descriptive, et non simplement évocatrice**, de ces produits. **Le signe simplement évocateur n’est pas descriptif.**\n- Pour les **services de location** : **une marque peut acquérir un caractère distinctif par l’usage**. La cour d’appel, qui constatait qu’un sondage montrait que la marque était clairement identifiée par les titulaires du permis de conduire comme une marque de location de voitures, n’en a pas tiré les conséquences.\nLa Cour rejette elle-même la demande d’annulation et renvoie les autres points devant la cour d’appel de Paris.',
  portee: '- Distinction entre signe descriptif (non distinctif) et signe évocateur (valable).\n- La distinctivité acquise par l’usage se prouve par des éléments concrets, comme un sondage.\n- **Attention** : le cours date l’arrêt du 13 janvier 2021. Aucun arrêt « Rent A Car » n’a été trouvé à cette date sur Légifrance ; la décision correspondante est celle du 7 juillet 2021 (n° 19-16.028), dont la cour d’appel de renvoi a statué le 10 février 2023.',
  notions: [['Signe descriptif', 'signe qui désigne une caractéristique du produit ; il ne peut pas être une marque'], ['Distinctivité acquise par l’usage', 'un signe d’abord non distinctif peut devenir une marque valable si le public l’identifie comme telle']],
});
cc('43106173', {
  ref: 'Com., 9 juin 2021, Giant',
  juridiction: 'Cour de cassation, chambre commerciale', date: '27 janvier 2021', numero: 'Pourvoi n° 18-20.702',
  faits: 'Le groupe Quick est titulaire de la marque internationale « Giant », enregistrée en 2006 pour des aliments, notamment de restauration rapide, et l’utilise pour un hamburger. Il poursuit la société Sodebo, qui vend des pizzas sous la marque « Pizza Giant Sodebo », déposée en 2011, pour contrefaçon et agissements parasitaires. Sodebo demande la nullité de la marque « Giant ».',
  procedure: '- Par arrêt du 3 juillet 2018, rendu sur renvoi après cassation, la cour d’appel de Paris annule la partie française de la marque « Giant » et rejette les demandes de Quick.\n- Quick se pourvoit en cassation.',
  moyens: 'Selon Quick, la distinctivité devait s’apprécier au regard des produits tels qu’enregistrés ; un sondage montrait que le public associait le mot à une marque ; et l’usage intense avait rendu le signe distinctif.',
  probleme: 'Un mot anglais courant désignant la taille d’un produit peut-il être une marque valable pour des aliments ?',
  solution: '- **Rejet** sur la validité : le mot anglais « Giant » était nécessairement compris par le consommateur francophone de produits de restauration rapide comme signifiant « géant », et **désignait une caractéristique des produits, leur quantité** ; la marque était dépourvue de distinctivité. Le sondage, postérieur de huit ans, ne renseignait pas sur la situation au dépôt.\n- **L’usage, même continu, intense et de longue durée, d’un signe non distinctif ne le rend pas nécessairement apte à identifier l’origine des produits.**\n- **Cassation partielle** sur le parasitisme, au visa de l’ancien article 1382 du code civil : l’action pour agissements parasitaires n’est pas subordonnée à un risque de confusion. Renvoi devant la cour d’appel de Paris.',
  portee: '- Un mot étranger courant peut être descriptif pour le public français.\n- Le parasitisme reste ouvert à celui qui ne peut pas invoquer de droit privatif.\n- **Attention** : le cours date l’arrêt du 9 juin 2021. Aucun arrêt « Giant » n’a été trouvé à cette date sur Légifrance ; la décision correspondante est celle du 27 janvier 2021 (n° 18-20.702).',
  notions: [['Caractère distinctif', 'aptitude du signe à identifier l’origine commerciale des produits'], ['Agissements parasitaires', 'fait de tirer profit, sans contrepartie, des efforts et investissements d’autrui']],
});
cc('28979812', {
  ref: 'Com., 2014, Lacoste',
  juridiction: 'Cour de cassation, chambre commerciale', date: '20 mai 2014', numero: 'Pourvoi n° 13-10.777',
  faits: 'La société Lacoste utilise depuis 1933 un crocodile tête tournée vers la droite. La société singapourienne Crocodile International utilise depuis 1951 un crocodile tête tournée vers la gauche. En 1983, elles signent un accord de coexistence pour certains pays d’Asie. En 1994, Lacoste dépose en France trois marques représentant un saurien tourné vers la gauche, puis demande leur extension en Chine. Crocodile International demande l’annulation de ces dépôts comme frauduleux.',
  procedure: '- Par arrêt du 12 octobre 2012, la cour d’appel de Paris juge frauduleux deux de ces dépôts et accorde un euro de dommages-intérêts.\n- Lacoste se pourvoit en cassation.',
  moyens: 'Selon Lacoste, un dépôt français ne produit d’effet qu’en France, et la fraude suppose l’intention de priver autrui d’un signe qu’il avait le droit d’exploiter.',
  probleme: 'Le dépôt d’une marque en France destiné à gêner un concurrent à l’étranger peut-il être frauduleux ?',
  solution: '**Rejet.** Lacoste admettait avoir déposé en France ces marques, reprenant l’élément figuratif visé par l’accord de 1983, **pour se constituer en Chine des antériorités opposables** à son concurrent. Elle connaissait ce signe et avait **l’intention d’entraver son exploitation en Chine** : le dépôt était frauduleux, sans qu’il soit nécessaire de constater une atteinte aux intérêts du concurrent en France.',
  portee: '- Le dépôt frauduleux s’apprécie au regard de l’intention du déposant, même si le préjudice visé se situe à l’étranger.\n- L’accord de coexistence éclaire la connaissance du signe par le déposant.\n- La date et le numéro de l’arrêt ne figuraient pas dans le cours : ils ont été retrouvés sur Légifrance.',
  notions: [['Accord de coexistence', 'contrat par lequel deux titulaires de signes proches organisent leur usage respectif'], ['Dépôt frauduleux', 'dépôt fait pour priver autrui d’un signe nécessaire à son activité (article L. 712-6 du code de la propriété intellectuelle)']],
});
cc('47878975', {
  ref: 'TJ Paris, 11 mai 2023, Rolls-Royce',
  juridiction: 'Tribunal judiciaire de Paris', date: '11 mai 2023', numero: 'RG n° 22/14248', publication: 'Jugement de première instance, publié sur Légifrance.',
  faits: 'Rolls-Royce Motor Cars est titulaire de la marque de l’Union semi-figurative « RR » (deux R entrelacés), enregistrée pour des automobiles. Un bar à chicha utilise un logo à deux « R » entrelacés sur son enseigne, ses pages Facebook et Instagram, comme nom commercial et dans son nom de domaine. Après deux mises en demeure, Rolls-Royce l’assigne pour atteinte à sa marque renommée.',
  procedure: 'Le défendeur, régulièrement assigné, ne constitue pas avocat ; le tribunal statue au vu des seules demandes.',
  moyens: 'Selon Rolls-Royce, l’usage d’un logo similaire par un bar, pour une activité sans rapport avec les automobiles, portait atteinte à la renommée de sa marque.',
  probleme: 'Le titulaire d’une marque renommée peut-il s’opposer à l’usage d’un signe similaire pour une activité sans lien avec les produits enregistrés ?',
  solution: 'Le tribunal juge qu’en utilisant le logo de deux « R » entrelacés, **similaire à la marque renommée**, comme enseigne et sur ses réseaux sociaux, le bar **a porté atteinte à la renommée de cette marque**. Il lui interdit cet usage sous astreinte et le condamne à 6 000 euros de dommages-intérêts. Il rejette en revanche les demandes visant le nom commercial au registre du commerce et le nom de domaine.',
  portee: '- La protection de la marque renommée dépasse le principe de spécialité : elle joue même pour des activités sans rapport.\n- Décision de première instance : elle illustre la règle, sans faire jurisprudence.',
  notions: [['Marque renommée', 'marque connue d’une partie significative du public, protégée au-delà des produits enregistrés'], ['Principe de spécialité', 'une marque n’est en principe protégée que pour les produits et services désignés']],
});
cc('43759837', {
  ref: 'Affaire Citroën c. Polestar, TJ Paris, 4 juin 2020',
  juridiction: 'Tribunal judiciaire de Paris', date: '4 juin 2020', numero: 'RG n° 19/08639', publication: 'Jugement de première instance, publié sur Légifrance (qui l’indique comme « tribunal de grande instance de Paris »).',
  faits: 'Citroën est titulaire de marques figuratives françaises représentant son double chevron, enregistrées notamment pour des véhicules. Polestar, constructeur de voitures électriques, utilise un logo formé de deux chevrons. Citroën agit en contrefaçon et pour atteinte à la renommée de ses marques.',
  procedure: 'Jugement contradictoire, rendu en premier ressort.',
  moyens: 'Selon Citroën, le logo de Polestar imitait ses marques, créait un risque de confusion et tirait profit de leur renommée.',
  probleme: 'L’usage d’un logo à deux chevrons par un concurrent constitue-t-il une contrefaçon ou une atteinte à la renommée des marques de Citroën ?',
  solution: '- Le tribunal **rejette les demandes fondées sur la contrefaçon** de marques.\n- Il juge en revanche qu’en utilisant ses signes à titre de marque, Polestar **a porté atteinte à la renommée** des deux marques de Citroën. Il lui enjoint de cesser cet usage en France sous astreinte et la condamne à **150 000 euros** de dommages-intérêts pour l’atteinte au caractère distinctif des marques.',
  portee: '- L’atteinte à la renommée s’examine séparément du risque de confusion : elle peut être retenue même quand la contrefaçon ne l’est pas.\n- Le cours mentionne aussi une suite en 2021 ; seul le jugement de 2020 est résumé ici.',
  notions: [['Contrefaçon par imitation', 'usage d’un signe similaire créant un risque de confusion dans l’esprit du public'], ['Atteinte à la renommée', 'usage qui tire indûment profit du caractère distinctif ou de la renommée de la marque, ou leur porte préjudice']],
});
CD.fichesArrets.push({
  ref: 'CAA Versailles, 20 juin 2017, n° 16VE00355', officiel: 'https://www.legifrance.gouv.fr/ceta/id/CETATEXT000036035300', verifie: '6 décembre 2026', sources: [],
  juridiction: 'Cour administrative d’appel de Versailles, 3e chambre', date: '20 juin 2017', numero: 'Requête n° 16VE00355', publication: 'Inédit au recueil Lebon',
  faits: 'Une chercheuse du CNRS a participé, au sein d’une équipe, à l’invention de deux médicaments anticancéreux, dont le Taxotère. Les brevets, déposés au nom du CNRS, sont concédés à des laboratoires. Elle perçoit chaque année une prime d’intéressement égale à un pourcentage des redevances. L’administration fiscale soumet ces sommes, pour 2005 à 2007, à la taxe sur la valeur ajoutée.',
  procedure: '- Par jugement du 18 décembre 2015, le tribunal administratif de Versailles rejette sa demande de décharge.\n- Elle fait appel.',
  moyens: 'Selon la chercheuse, ces primes étaient un complément de salaire lié à une invention de mission, et non le produit d’une activité économique indépendante soumise à la TVA.',
  probleme: 'Les primes versées à un agent public, co-inventeur d’une invention de mission, sont-elles soumises à la TVA ?',
  solution: 'Les médicaments ont été inventés par l’équipe **conformément à la mission qui lui avait été confiée** : il s’agit d’une **invention de mission** (article L. 611-7, 1, du code de la propriété intellectuelle). Les brevets appartenaient au CNRS et aucun droit patrimonial n’avait été transféré à la chercheuse. Les primes avaient donc **le caractère de complément de rémunération salariale** et non de contrepartie d’une activité économique indépendante (article 256 A du code général des impôts). **Décharge des rappels de TVA.**',
  portee: '- Le régime des inventions de salariés commande le régime fiscal des sommes perçues.\n- Le cours l’utilise pour montrer les effets économiques et fiscaux du brevet.',
  notions: [['Invention de mission', 'invention faite par le salarié dans l’exécution de sa mission inventive ; elle appartient à l’employeur'], ['Rémunération supplémentaire', 'somme due au salarié auteur d’une invention de mission']],
});
CD.fichesArrets.push({
  ref: 'CA Paris, 10 févr. 2023, Rent a Car', officiel: 'https://www.courdecassation.fr/decision/63ecb26dc0a6c305dea9ff84', verifie: '6 décembre 2026', sources: [],
  juridiction: 'Cour d’appel de Paris', date: '10 février 2023', numero: 'RG n° 21/16169', publication: 'Arrêt d’appel, publié sur Judilibre (site de la Cour de cassation).',
  faits: 'La société Rent A Car, titulaire de la marque verbale « Rent A Car » (1998), reproche au groupe Enterprise d’utiliser les termes « Rent-A-Car » dans sa marque « Enterprise Rent-A-Car », sa dénomination et ses signes. Enterprise demandait l’annulation et la déchéance de la marque « Rent A Car ».',
  procedure: '- Le tribunal de grande instance de Paris (22 novembre 2013) avait annulé la marque.\n- Par arrêt du 7 juillet 2021 (n° 19-16.028), la Cour de cassation a rejeté elle-même la demande d’annulation et renvoyé les autres points devant la cour d’appel de Paris.',
  moyens: 'Enterprise soutenait que la marque verbale n’avait pas été exploitée sous sa forme enregistrée (déchéance) et qu’il n’existait pas de risque de confusion ; Rent A Car invoquait la contrefaçon et la concurrence déloyale.',
  probleme: 'Après la cassation, la marque « Rent A Car » encourt-elle la déchéance, et son usage par Enterprise constitue-t-il une contrefaçon ?',
  solution: '- La validité de la marque ayant été tranchée par la Cour de cassation, la demande d’annulation est **irrecevable**.\n- La demande de **déchéance est rejetée**.\n- La marque semi-figurative « Enterprise Rent-A-Car » est **annulée** pour les services de location de véhicules.\n- La société Enterprise Holdings France est condamnée à **60 000 euros pour contrefaçon** et **80 000 euros pour concurrence et pratiques commerciales déloyales**, avec interdiction d’utiliser « Rent A Car » dans sa dénomination, son nom commercial, son enseigne, son nom de domaine et ses marques.',
  portee: '- Suite de l’affaire : la marque, jugée valable grâce à la distinctivité acquise par l’usage, est ensuite défendue avec succès.\n- Le résumé du cours présentait l’arrêt comme une nouvelle appréciation de la distinctivité ; celle-ci avait en réalité été tranchée par la Cour de cassation.',
  notions: [['Déchéance pour défaut d’usage', 'perte des droits si la marque n’est pas exploitée sérieusement pendant cinq ans (article L. 714-5 du code de la propriété intellectuelle)'], ['Concurrence déloyale', 'faute commise dans l’exercice d’une activité concurrente, réparée sur le fondement de la responsabilité civile']],
});
/* Mêmes décisions citées autrement dans le cours */
[['Com., 13 janv. 2021, Rent a Car', 'Cass. com., 13 janv. 2021, Rent a car'], ['Affaire Citroën c. Polestar, TJ Paris, 4 juin 2020', 'Citroën / Polestar (2020 et 2021)'], ['TUE, 8 juin 2022, Apple, Think Different, T-26/21 à T-28/21', 'Apple, Think Different'], ['Com., 9 juin 2021, Giant', 'Cass. com., 9 juin 2021, Giant'], ['Com., 2014, Lacoste', 'Cass. com., 2014, Lacoste']].forEach(([a, b]) => { const x = CD.fichesArrets.find(f => f.ref === a); if (x) CD.fichesArrets.push({ ...x, ref: b }); });
}
