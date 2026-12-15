/* Legal English / Anglais juridique — boîte à outils linguistique (rectification de décembre 2026).
   Aucun cours de droit anglais, américain ou de common law : uniquement du vocabulaire, des phrases types, des structures
   de rédaction et de l'anglais professionnel, TOUJOURS avec la traduction française.
   Format des tableaux : une ligne par entrée, « anglais | français | remarque facultative ». Les identifiants des fiches et
   exercices (en-contrats, en-societes, en-methode, qcm-en-vocabulaire, question-en-dissertation) sont conservés. */
(() => {
const M = 'anglais-juridique', S = 'Fiches rédigées pour CampusDroit (anglais juridique : vocabulaire, phrases et structures)';
const g = s => s.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/(^|[^*\w])\*([^*\n]+)\*(?!\*)/g, '$1<em>$2</em>');
const lignes = t => t.trim().split('\n').map(l => l.trim()).filter(Boolean).map(l => l.split('|').map(x => x.trim()));
/* Tableau à deux colonnes : anglais (en-tête de ligne) | français (+ remarque en petit). Sur mobile, chaque ligne devient une carte. */
const tab = (t, en = 'Anglais', fr = 'Français') => `<div class="fx-table lex-en"><table><thead><tr><th>${en}</th><th>${fr}</th></tr></thead><tbody>${lignes(t).map(([a, b, c]) => `<tr><th lang="en">${g(a)}</th><td data-l="${fr}">${g(b || '')}${c ? `<br><small>${g(c)}</small>` : ''}</td></tr>`).join('')}</tbody></table></div>`;
const p = t => CD.texte(t);
const h3 = t => `<h3>${t}</h3>`;
const fiche = (id, titre, duree, resume, plan, aRetenir, pieges, cartes) => CD.fiche({ id, matiere: M, titre, duree, resume, source: S, plan: plan.map(([titre, html]) => ({ titre, html })), aRetenir, articles: [], arrets: [], pieges, cartes: cartes.map(([q, r]) => ({ q, r })) });

/* ================= Fiche 1 : grand lexique anglais → français ================= */
fiche('en-contrats', 'Grand lexique juridique anglais → français', 45,
  'Plus de 500 termes classés en 14 thèmes, chacun avec sa traduction française et, si besoin, une remarque d’usage. À consulter comme un dictionnaire et à réviser avec les cartes.',
[
['Mode d’emploi', p(`Chaque tableau donne le terme anglais, sa traduction française et, en petit, une remarque d’usage (registre, faux ami, construction).
- Les traductions sont des équivalents d’usage : elles servent à lire et à écrire, pas à assimiler deux systèmes juridiques.
- *sb* = somebody (quelqu’un) ; *sth* = something (quelque chose).
- Révise un thème à la fois, puis entraîne-toi avec les QCM « Traduire un terme » et « Retrouver le terme anglais ».
! Sur téléphone, chaque ligne s’affiche sous forme de carte : terme anglais en haut, traduction en dessous.`)],

['1. Vocabulaire juridique général', tab(`
law | le droit ; la loi (au sens général) | « the law » = le droit ; « a law » = une loi.
statute / act | la loi (texte voté) | « an Act of Parliament » = une loi votée par le Parlement.
legislation | la législation ; les textes législatifs | Indénombrable : jamais « a legislation ».
regulation | le règlement ; la réglementation | Au pluriel « regulations » : la réglementation applicable.
decree | le décret |
code | le code | « the Civil Code » = le Code civil.
provision | la disposition (d’un texte) | « the provisions of article 1240 » = les dispositions de l’article 1240.
section / paragraph | l’article (d’une loi) ; l’alinéa | Pour un code français, on garde « article ».
case law | la jurisprudence | Faux ami : « jurisprudence » en anglais désigne surtout la théorie du droit.
legal scholarship / legal writers | la doctrine | « doctrine » en anglais = un principe, une théorie juridique.
precedent | le précédent ; la décision de référence |
ruling / decision | la décision | « ruling » insiste sur ce que le juge tranche.
judgment | le jugement | Orthographe juridique : judgment (sans e).
right | le droit (subjectif) | « the right to privacy » = le droit au respect de la vie privée.
duty / obligation | l’obligation ; le devoir |
liability | la responsabilité (juridique) | « civil liability » = responsabilité civile.
to be liable for | être responsable de ; être tenu de |
legal person / legal entity | la personne morale |
natural person / individual | la personne physique |
capacity | la capacité juridique |
standing | la qualité pour agir |
interest | l’intérêt (à agir) ; l’intérêt (financier) | Selon le contexte.
lawful / legal | licite ; légal |
unlawful / illegal | illicite ; illégal |
valid / void / voidable | valable / nul (nullité absolue) / annulable (nullité relative) |
null and void | nul et non avenu |
binding | obligatoire ; qui lie | « a binding agreement » = un accord qui lie les parties.
enforceable | exécutoire ; susceptible d’exécution forcée |
in force | en vigueur | « to come into force » = entrer en vigueur.
to repeal | abroger |
to amend / amendment | modifier / la modification, l’amendement |
loophole | la faille, la lacune juridique |
burden of proof | la charge de la preuve |
evidence | la preuve ; les éléments de preuve | Indénombrable : « a piece of evidence » = une preuve.
presumption | la présomption |
time limit / deadline | le délai |
limitation period | le délai de prescription |
statute-barred / time-barred | prescrit |
legal adviser / counsel | le conseil juridique ; l’avocat-conseil |
lawyer | le juriste ; l’avocat (terme général) |
`)],

['2. Droit des affaires', tab(`
business law / commercial law | le droit des affaires / le droit commercial |
business / undertaking / firm | l’entreprise | « undertaking » est le terme du droit de l’Union européenne.
trader / merchant | le commerçant |
sole trader | l’entrepreneur individuel |
going concern | l’entreprise en activité ; la continuité d’exploitation |
goodwill | le fonds de commerce (clientèle) ; l’écart d’acquisition | En comptabilité : « goodwill » = écart d’acquisition.
business lease / commercial lease | le bail commercial |
supplier / customer | le fournisseur / le client |
distributor / dealer | le distributeur / le revendeur |
franchise / franchisor / franchisee | la franchise / le franchiseur / le franchisé |
agent / commercial agent | le mandataire / l’agent commercial |
competition law / antitrust law | le droit de la concurrence | « antitrust » est surtout américain.
cartel / anticompetitive agreement | l’entente |
abuse of a dominant position | l’abus de position dominante |
merger control | le contrôle des concentrations |
unfair competition | la concurrence déloyale |
restrictive practices | les pratiques restrictives de concurrence |
market share | la part de marché |
consumer / professional | le consommateur / le professionnel |
unfair terms | les clauses abusives |
turnover | le chiffre d’affaires | Faux ami : ce n’est pas un « renouvellement » (sauf « staff turnover », la rotation du personnel).
profit / loss | le bénéfice / la perte |
revenue | les recettes ; le chiffre d’affaires |
balance sheet | le bilan |
income statement / profit and loss account | le compte de résultat |
annual accounts / financial statements | les comptes annuels |
auditor / statutory auditor | l’auditeur / le commissaire aux comptes |
tax / taxation | l’impôt / la fiscalité |
VAT (value added tax) | la TVA |
corporate income tax | l’impôt sur les sociétés |
insolvency | l’insolvabilité ; les procédures collectives |
bankruptcy | la faillite ; la liquidation (personne physique) |
safeguard proceedings | la procédure de sauvegarde |
receivership / judicial reorganisation | le redressement judiciaire | Équivalent approximatif.
liquidation / winding-up | la liquidation (judiciaire) |
creditor / debtor | le créancier / le débiteur |
claim (against a debtor) | la créance | « to lodge a claim » = déclarer une créance.
security / collateral | la sûreté ; la garantie |
guarantee / guarantor | le cautionnement / la caution |
pledge | le gage ; le nantissement |
mortgage | l’hypothèque |
retention of title | la clause de réserve de propriété |
insurance / insurer / policyholder | l’assurance / l’assureur / le souscripteur |
insurance policy / premium | la police d’assurance / la prime |
`)],

['3. Sociétés', tab(`
company / corporation | la société | « corporation » : surtout américain.
company law / corporate law | le droit des sociétés |
partnership | la société de personnes ; l’association | Selon le contexte.
limited liability company | la société à responsabilité limitée |
public limited company / joint-stock company | la société anonyme | Équivalent approximatif.
simplified joint-stock company | la société par actions simplifiée (SAS) | Traduction descriptive usuelle.
parent company / subsidiary | la société mère / la filiale |
group of companies | le groupe de sociétés |
holding company | la société holding |
articles of association / by-laws | les statuts | « by-laws » : terme américain.
registered office | le siège social |
trade and companies register | le registre du commerce et des sociétés |
incorporation / to incorporate | la constitution / constituer (une société) |
share / shareholder | l’action, la part / l’actionnaire, l’associé |
share capital | le capital social |
capital increase / decrease | l’augmentation / la réduction de capital |
contribution in cash / in kind | l’apport en numéraire / en nature |
dividend | le dividende |
to distribute profits | distribuer les bénéfices |
board of directors | le conseil d’administration |
director / managing director | l’administrateur / le directeur général |
chairman / chairwoman / chair | le président, la présidente |
manager | le gérant (SARL) ; le dirigeant ; le cadre | Selon le contexte.
officer / executive | le dirigeant |
general meeting (of shareholders) | l’assemblée générale (des associés) |
ordinary / extraordinary resolution | la décision ordinaire / extraordinaire |
quorum / majority | le quorum / la majorité |
voting rights | les droits de vote |
proxy | la procuration ; le mandataire |
corporate governance | la gouvernance d’entreprise |
fiduciary duties / duty of loyalty | les devoirs du dirigeant / le devoir de loyauté |
director’s liability | la responsabilité du dirigeant |
corporate interest / company’s interest | l’intérêt social |
misuse of corporate assets | l’abus de biens sociaux |
related-party agreement | la convention réglementée |
merger / demerger | la fusion / la scission |
takeover / takeover bid | la prise de contrôle / l’offre publique d’acquisition (OPA) |
acquisition / to acquire | l’acquisition / acquérir |
listed company | la société cotée |
stock exchange | la Bourse |
financial markets regulator | l’autorité des marchés financiers |
insider dealing / insider trading | le délit d’initié |
shareholders’ agreement | le pacte d’associés |
pre-emption right | le droit de préemption |
transfer of shares | la cession de parts ou d’actions |
dissolution | la dissolution |
`)],

['4. Contrats et obligations', tab(`
contract / agreement | le contrat / l’accord, la convention |
the parties / a third party | les parties / un tiers |
to enter into a contract | conclure un contrat | Plus soutenu que « to make a contract ».
offer / acceptance | l’offre / l’acceptation |
consent | le consentement |
defects of consent | les vices du consentement |
mistake / fraud / duress | l’erreur / le dol / la violence |
negotiation / pre-contractual | la négociation / précontractuel |
duty of good faith | l’obligation de bonne foi |
duty to inform | le devoir d’information |
term / clause | la clause | « terms and conditions » = conditions générales.
general terms and conditions | les conditions générales |
express / implied term | la clause expresse / implicite |
performance | l’exécution | Faux ami : pas « performance » au sens sportif.
to perform an obligation | exécuter une obligation |
non-performance / breach of contract | l’inexécution / la violation du contrat |
to breach / to be in breach | violer / être en situation d’inexécution |
material breach | l’inexécution grave, suffisamment grave |
formal notice | la mise en demeure | « to serve formal notice » = mettre en demeure.
specific performance | l’exécution forcée en nature |
price reduction | la réduction du prix |
termination / to terminate | la résolution, la résiliation / résoudre, résilier | Jamais « resiliate ».
rescission | l’annulation ; la résolution | Selon le contexte.
damages | les dommages et intérêts | Toujours au pluriel dans ce sens.
compensation | l’indemnisation ; la réparation |
penalty clause / liquidated damages clause | la clause pénale | Deux expressions possibles selon le texte traduit.
limitation of liability clause | la clause limitative de responsabilité |
exclusion clause / exemption clause | la clause exclusive de responsabilité |
force majeure | la force majeure | Expression française utilisée telle quelle en anglais.
hardship / change of circumstances | l’imprévision |
confidentiality clause / non-disclosure agreement | la clause de confidentialité / l’accord de confidentialité |
non-compete clause | la clause de non-concurrence |
exclusivity clause | la clause d’exclusivité |
governing law clause | la clause de droit applicable |
jurisdiction clause | la clause attributive de juridiction |
arbitration clause | la clause compromissoire |
assignment | la cession (de contrat, de créance) |
sale / seller / buyer | la vente / le vendeur / l’acheteur |
lease / lessor / lessee | le bail / le bailleur / le preneur |
loan / lender / borrower | le prêt / le prêteur / l’emprunteur |
service agreement | le contrat de prestation de services |
amendment (to a contract) | l’avenant |
to sign / signatory | signer / le signataire |
draft / to draft | le projet / rédiger |
tort / tortious liability | le délit civil / la responsabilité extracontractuelle |
unjust enrichment | l’enrichissement injustifié |
`)],

['5. Propriété intellectuelle', tab(`
intellectual property (IP) | la propriété intellectuelle |
industrial property | la propriété industrielle |
copyright | le droit d’auteur | Équivalent d’usage ; les notions ne coïncident pas exactement.
author / work | l’auteur / l’œuvre |
moral rights / economic rights | le droit moral / les droits patrimoniaux |
neighbouring rights / related rights | les droits voisins |
originality | l’originalité |
patent / to patent | le brevet / breveter |
patentee / patent holder | le titulaire du brevet |
patent application | la demande de brevet |
to file an application | déposer une demande |
invention / inventor | l’invention / l’inventeur |
novelty / inventive step | la nouveauté / l’activité inventive |
industrial application | l’application industrielle |
prior art | l’état de la technique |
trade mark (trademark) | la marque |
registered trade mark | la marque enregistrée |
distinctiveness / distinctive character | le caractère distinctif |
likelihood of confusion | le risque de confusion |
well-known mark / mark with a reputation | la marque notoire / renommée |
design | le dessin ou modèle |
trade secret | le secret des affaires |
know-how | le savoir-faire |
licence / licensor / licensee | la licence / le concédant / le licencié | Orthographe britannique : licence (nom), license (verbe).
royalties | les redevances |
exclusive / non-exclusive licence | la licence exclusive / non exclusive |
assignment of rights | la cession de droits |
infringement / to infringe | la contrefaçon, l’atteinte / contrefaire, porter atteinte |
infringer | le contrefacteur |
counterfeit goods | les produits contrefaits |
passing off / parasitism | l’usurpation / le parasitisme | Équivalents approximatifs.
injunction | l’injonction ; l’ordonnance d’interdiction |
seizure | la saisie | « infringement seizure » = saisie-contrefaçon.
exhaustion of rights | l’épuisement des droits |
public domain | le domaine public |
term of protection | la durée de protection |
opposition / revocation | l’opposition / la déchéance, la révocation |
invalidity action | l’action en nullité |
`)],

['6. Numérique et données', tab(`
personal data | les données personnelles, à caractère personnel |
data subject | la personne concernée |
data controller / data processor | le responsable du traitement / le sous-traitant |
processing | le traitement (des données) |
lawful basis | la base légale, le fondement licite |
consent (to processing) | le consentement (au traitement) |
legitimate interest | l’intérêt légitime |
data protection officer (DPO) | le délégué à la protection des données |
data protection authority | l’autorité de contrôle |
privacy | la vie privée ; la confidentialité |
privacy policy | la politique de confidentialité |
data breach | la violation de données |
right of access / to erasure | le droit d’accès / à l’effacement |
right to be forgotten | le droit à l’oubli |
data portability | la portabilité des données |
transfer of data outside the EU | le transfert de données hors de l’Union |
profiling | le profilage |
cookie banner | le bandeau cookies |
terms of use / terms of service | les conditions d’utilisation |
online platform | la plateforme en ligne |
hosting provider | l’hébergeur |
intermediary service | le service intermédiaire |
illegal content | le contenu illicite |
notice and takedown | la notification et le retrait |
e-commerce / online sale | le commerce électronique / la vente en ligne |
distance contract | le contrat à distance |
right of withdrawal | le droit de rétractation |
electronic signature | la signature électronique |
cybersecurity / cyberattack | la cybersécurité / la cyberattaque |
hacking / unauthorised access | le piratage / l’accès frauduleux |
software / source code | le logiciel / le code source |
database | la base de données |
algorithm | l’algorithme |
artificial intelligence (AI) | l’intelligence artificielle (IA) |
cloud computing | l’informatique en nuage |
domain name | le nom de domaine |
digital content / digital service | le contenu numérique / le service numérique |
user / account holder | l’utilisateur / le titulaire du compte |
`)],

['7. Contentieux et procédure', tab(`
litigation / dispute | le contentieux / le litige |
proceedings / legal action | la procédure / l’action en justice |
to bring an action / to sue | intenter une action / poursuivre en justice |
claim / claimant | la demande, la prétention / le demandeur | « plaintiff » : terme surtout américain.
defendant | le défendeur ; le prévenu ou l’accusé (au pénal) |
the parties to the proceedings | les parties à l’instance |
court / tribunal | la juridiction ; le tribunal |
judge / bench | le juge / les juges du siège |
hearing | l’audience |
summons / to summon | l’assignation, la citation / assigner, citer |
pleadings / submissions | les conclusions | Équivalent d’usage.
statement of claim | l’acte introductif d’instance |
counterclaim | la demande reconventionnelle |
interim relief / summary proceedings | les mesures provisoires / le référé |
expert / expert report | l’expert / le rapport d’expertise |
witness / testimony | le témoin / le témoignage |
to rule / to hold | statuer, juger / décider, retenir | « The court held that… » = la Cour a jugé que…
to grant / to dismiss a claim | faire droit à / rejeter une demande |
to uphold / to overturn | confirmer / infirmer |
to set aside / to quash | annuler / casser |
appeal / to appeal | l’appel / faire appel |
appellant / respondent | l’appelant / l’intimé |
appeal in cassation | le pourvoi en cassation |
to refer a case back | renvoyer une affaire |
grounds | les moyens ; les motifs | « on the grounds that » = au motif que.
reasoning | la motivation ; le raisonnement |
operative part | le dispositif (d’une décision) |
res judicata | l’autorité de la chose jugée |
enforcement | l’exécution (forcée) |
legal costs | les frais de procédure ; les dépens |
settlement / to settle | la transaction / transiger |
mediation / conciliation | la médiation / la conciliation |
arbitration / arbitrator / arbitral award | l’arbitrage / l’arbitre / la sentence arbitrale |
alternative dispute resolution (ADR) | les modes alternatifs de règlement des différends |
legal aid | l’aide juridictionnelle |
bailiff / judicial officer | le commissaire de justice (huissier) | Équivalent approximatif.
`)],

['8. Droit pénal', tab(`
criminal law | le droit pénal |
criminal offence / offence | l’infraction | Orthographe britannique : offence ; américaine : offense.
crime / misdemeanour / petty offence | le crime / le délit / la contravention | Correspondances approximatives.
offender | l’auteur de l’infraction ; le délinquant |
accomplice / complicity | le complice / la complicité |
attempt | la tentative |
intent / criminal intent | l’intention / l’élément moral |
actus reus / material element | l’élément matériel |
negligence | la négligence ; l’imprudence |
victim | la victime |
complaint | la plainte | « to file a complaint » = porter plainte.
police custody | la garde à vue |
investigation / investigating judge | l’enquête / le juge d’instruction |
public prosecutor | le procureur de la République ; le ministère public |
to prosecute / prosecution | poursuivre / les poursuites ; l’accusation |
charge / to charge sb with sth | le chef d’accusation / mettre en examen, inculper qqn de qqch |
suspect / accused | le suspect / l’accusé, le prévenu |
presumption of innocence | la présomption d’innocence |
rights of the defence | les droits de la défense |
trial | le procès |
criminal court | la juridiction pénale ; le tribunal correctionnel |
verdict / guilty / not guilty | le verdict / coupable / non coupable |
acquittal / conviction | la relaxe, l’acquittement / la condamnation |
sentence / to sentence | la peine / condamner (à une peine) |
fine | l’amende |
imprisonment / suspended sentence | l’emprisonnement / la peine avec sursis |
fraud | la fraude ; l’escroquerie |
breach of trust | l’abus de confiance |
corruption / bribery | la corruption |
money laundering | le blanchiment d’argent |
tax evasion | la fraude fiscale |
forgery | le faux et l’usage de faux |
theft | le vol |
receiving stolen goods | le recel |
criminal liability of legal persons | la responsabilité pénale des personnes morales |
compliance | la conformité | « compliance officer » = responsable de la conformité.
whistleblower | le lanceur d’alerte |
`)],

['9. Droit civil', tab(`
civil law | le droit civil |
person / personality | la personne / la personnalité juridique |
civil status | l’état civil |
domicile / residence | le domicile / la résidence |
minor / adult | le mineur / le majeur |
guardianship | la tutelle ; la curatelle | Selon le régime.
family law | le droit de la famille |
marriage / civil partnership | le mariage / le PACS | Équivalent approximatif pour le PACS.
divorce / separation | le divorce / la séparation |
parental authority | l’autorité parentale |
maintenance | la pension alimentaire |
filiation / parentage | la filiation |
adoption | l’adoption |
property law | le droit des biens |
property / asset | le bien |
ownership / owner | la propriété / le propriétaire |
movable / immovable property | les biens meubles / immeubles |
real estate / real property | l’immobilier ; les biens immobiliers |
possession | la possession |
usufruct / bare ownership | l’usufruit / la nue-propriété |
co-ownership | la copropriété ; l’indivision | Selon le contexte.
easement | la servitude |
acquisitive prescription | la prescription acquisitive |
succession / inheritance | la succession / l’héritage |
heir / estate | l’héritier / la succession (le patrimoine du défunt) |
will / testator | le testament / le testateur |
gift / donation | la donation |
matrimonial property regime | le régime matrimonial |
civil liability / tort law | la responsabilité civile / le droit de la responsabilité extracontractuelle |
fault / causation / harm | la faute / le lien de causalité / le dommage |
damage / loss / injury | le dommage / le préjudice / la blessure, le préjudice corporel |
strict liability | la responsabilité sans faute, de plein droit |
liability for things | la responsabilité du fait des choses |
vicarious liability | la responsabilité du fait d’autrui |
producer’s liability for defective products | la responsabilité du fait des produits défectueux |
`)],

['10. Droit international', tab(`
public international law | le droit international public |
private international law / conflict of laws | le droit international privé / les conflits de lois |
treaty / convention | le traité / la convention |
to sign / to ratify | signer / ratifier |
State party | l’État partie |
sovereignty | la souveraineté |
international organisation | l’organisation internationale |
customary international law | la coutume internationale |
European Union law / EU law | le droit de l’Union européenne |
regulation / directive (EU) | le règlement / la directive (UE) |
to transpose a directive | transposer une directive |
primacy / direct effect | la primauté / l’effet direct |
preliminary ruling | la question préjudicielle ; l’arrêt préjudiciel |
Court of Justice of the European Union (CJEU) | la Cour de justice de l’Union européenne (CJUE) |
European Court of Human Rights (ECtHR) | la Cour européenne des droits de l’homme (CEDH) |
applicable law / governing law | la loi applicable |
connecting factor | le critère de rattachement |
habitual residence | la résidence habituelle |
international jurisdiction | la compétence internationale |
forum / forum shopping | le for / la course au tribunal le plus favorable |
recognition and enforcement | la reconnaissance et l’exécution |
foreign judgment | le jugement étranger |
public policy | l’ordre public | Faux ami : ce n’est pas une « politique publique » dans ce sens.
overriding mandatory provisions | les lois de police |
renvoi | le renvoi |
nationality / statelessness | la nationalité / l’apatridie |
international sale of goods | la vente internationale de marchandises |
international trade law | le droit du commerce international |
investment arbitration | l’arbitrage d’investissement |
extradition | l’extradition |
sanctions / embargo | les sanctions / l’embargo |
`)],

['11. Institutions et organisation judiciaire', tab(`
the State / public authorities | l’État / les pouvoirs publics |
constitution / constitutional | la Constitution / constitutionnel |
separation of powers | la séparation des pouvoirs |
the legislature / Parliament | le pouvoir législatif / le Parlement |
the executive / the Government | le pouvoir exécutif / le Gouvernement |
the judiciary | le pouvoir judiciaire ; l’autorité judiciaire |
National Assembly / Senate | l’Assemblée nationale / le Sénat |
bill / to pass a bill | le projet ou la proposition de loi / adopter un texte |
Prime Minister / Minister | le Premier ministre / le ministre |
Ministry of Justice | le ministère de la Justice |
local authorities | les collectivités territoriales |
administrative authority / agency | l’autorité administrative / l’agence |
independent administrative authority | l’autorité administrative indépendante |
Constitutional Council | le Conseil constitutionnel |
Council of State | le Conseil d’État |
Court of Cassation | la Cour de cassation | On peut aussi garder « Cour de cassation » en italique.
court of appeal | la cour d’appel |
judicial court / first-instance court | le tribunal judiciaire / la juridiction du premier degré |
commercial court | le tribunal de commerce (tribunal des activités économiques) |
employment tribunal | le conseil de prud’hommes |
administrative court | le tribunal administratif |
chamber | la chambre |
full court / plenary assembly | l’assemblée plénière |
judge / magistrate | le juge / le magistrat |
Advocate General | l’avocat général |
the Bar / barrister / solicitor | le barreau / l’avocat plaidant / l’avocat-conseil | Distinction britannique : ne pas la plaquer sur le système français.
notary | le notaire |
clerk of the court / registry | le greffier / le greffe |
jurisdiction | la compétence ; la juridiction | « to have jurisdiction » = être compétent.
legal profession | les professions juridiques |
human rights / fundamental rights | les droits de l’homme / les droits fondamentaux |
rule of law | l’État de droit |
`)],

['12. Verbes juridiques et professionnels', tab(`
to provide (that) | prévoir, disposer (que) | « Article 1103 provides that… » = l’article 1103 dispose que…
to state / to set out | énoncer / exposer |
to lay down | poser, fixer (une règle) |
to require | exiger |
to prohibit / to forbid | interdire |
to allow / to permit / to authorise | autoriser, permettre |
to apply / to apply to | appliquer / s’appliquer à |
to comply with | respecter, se conformer à | « to comply with the law » = respecter la loi.
to infringe / to breach / to violate | porter atteinte à / violer / enfreindre |
to waive | renoncer à |
to enforce | faire appliquer ; exécuter |
to rely on | invoquer ; s’appuyer sur |
to argue / to contend | soutenir, faire valoir |
to claim | réclamer ; prétendre |
to challenge | contester |
to deny | nier ; refuser |
to rule / to decide / to hold | statuer / décider / juger |
to find (that) | constater, estimer (que) |
to recognise / to acknowledge | reconnaître |
to assess / to evaluate | apprécier, évaluer |
to interpret / to construe | interpréter |
to rule out | écarter, exclure |
to overrule / to reverse | revenir sur / infirmer |
to bear (costs, a risk) | supporter (les frais, un risque) |
to incur (liability, costs) | engager (sa responsabilité), exposer (des frais) |
to entitle sb to sth | donner droit à qqch à qqn | « to be entitled to » = avoir droit à.
to undertake to | s’engager à |
to commit (an offence) | commettre (une infraction) |
to draft / to review | rédiger / relire, réviser |
to negotiate / to conclude | négocier / conclure |
to advise sb on sth | conseiller qqn sur qqch |
to deal with / to handle | traiter, s’occuper de |
to address (an issue) | traiter, aborder (une question) |
to raise (an issue) | soulever (une question) |
to outline | présenter dans les grandes lignes |
to highlight / to emphasise | souligner, mettre en évidence |
to point out | faire remarquer |
to settle | régler ; transiger |
to submit | soumettre ; soutenir (devant un juge) |
to meet (a requirement, a deadline) | remplir (une condition) / respecter (un délai) |
`)],

['13. Adjectifs et expressions fréquents', tab(`
relevant / irrelevant | pertinent / sans rapport, inopérant |
applicable | applicable |
mandatory / compulsory | obligatoire ; impératif |
optional | facultatif |
prior / subsequent | préalable / ultérieur |
reasonable | raisonnable |
substantial / significant | substantiel, important / significatif |
material | essentiel, déterminant | « a material fact » = un fait déterminant.
sufficient / insufficient | suffisant / insuffisant |
explicit / implicit | explicite / implicite |
genuine | véritable ; sincère |
fair / unfair | équitable, loyal / déloyal, abusif |
joint and several | solidaire | « jointly and severally liable » = solidairement responsable.
irrevocable | irrévocable |
retroactive | rétroactif |
pursuant to / under | en application de, en vertu de | « under article 6 » = en vertu de l’article 6.
in accordance with | conformément à |
subject to | sous réserve de |
notwithstanding | nonobstant ; malgré |
without prejudice to | sans préjudice de |
on behalf of | au nom de ; pour le compte de |
in good faith / in bad faith | de bonne foi / de mauvaise foi |
by operation of law | de plein droit |
on pain of nullity | à peine de nullité |
as a matter of principle | par principe |
case by case | au cas par cas |
in the event of / in case of | en cas de |
in respect of / with regard to | en ce qui concerne, à l’égard de |
within (a period) | dans un délai de | « within 30 days » = dans un délai de 30 jours.
as from / with effect from | à compter de |
inter alia | entre autres | Expression latine fréquente dans les textes anglais.
mutatis mutandis | mutatis mutandis ; en procédant aux adaptations nécessaires |
de facto / de jure | de fait / de droit |
`)],

['14. Connecteurs et expressions académiques', tab(`
firstly / secondly / finally | premièrement / deuxièmement / enfin |
first of all | tout d’abord |
moreover / furthermore | de plus, en outre |
in addition | par ailleurs, de surcroît |
however | cependant | Suivi d’une virgule en début de phrase.
nevertheless / nonetheless | néanmoins |
yet / still | pourtant / toutefois |
whereas / while | alors que, tandis que |
although / even though | bien que, même si | Suivi d’un sujet et d’un verbe conjugué.
despite / in spite of | malgré | Suivi d’un nom ou d’une forme en -ing.
on the one hand… on the other hand | d’une part… d’autre part |
conversely / by contrast | inversement / en revanche |
therefore / thus / hence | donc, par conséquent / ainsi / d’où |
consequently / as a result | par conséquent / en conséquence |
because / since / as | parce que / puisque / comme |
because of / due to / owing to | à cause de / en raison de |
for instance / for example / such as | par exemple / tel(le) que |
in particular / notably | en particulier / notamment |
that is to say / i.e. | c’est-à-dire |
in other words | autrement dit |
indeed | en effet ; effectivement |
in fact / actually | en fait, en réalité | Faux ami : « actually » ne veut pas dire « actuellement » (currently).
as regards / regarding | quant à, en ce qui concerne |
to some extent | dans une certaine mesure |
in principle / in practice | en principe / en pratique |
as a rule / by way of exception | en règle générale / par exception |
unless / provided that | à moins que / à condition que |
otherwise | sinon, autrement |
similarly / likewise | de même |
in comparison with / compared to | en comparaison de / par rapport à |
to conclude / in conclusion | pour conclure / en conclusion |
to sum up / in short | en résumé / bref |
it follows that | il s’ensuit que |
it should be noted that | il convient de noter que |
it is worth mentioning that | il convient de mentionner que |
as mentioned above / below | comme indiqué ci-dessus / ci-dessous |
`)],
],
[
  '« law » = le droit ou une loi ; « case law » = la jurisprudence ; « legal scholarship » = la doctrine.',
  '« liability » = la responsabilité ; « to be liable for » = être responsable de.',
  '« damages » (pluriel) = les dommages et intérêts ; « damage » = le dommage subi.',
  '« to terminate » = résilier ou résoudre ; « termination » = la résiliation ou la résolution.',
  '« to provide that » = disposer que : « Article 1240 provides that… » = l’article 1240 dispose que…',
  '« subject to » = sous réserve de ; « pursuant to / under » = en application de, en vertu de.',
],
[
  '« Actually » ≠ actuellement : « actually » = en réalité ; actuellement = « currently » ou « at present ».',
  '« Jurisprudence » ≠ jurisprudence : la jurisprudence française se dit « case law ».',
  '« Doctrine » ≠ doctrine : la doctrine française se dit « legal scholarship » ou « legal writers ».',
  '« Résilier » ne se traduit jamais par « resiliate » (mot inexistant) : écrire « to terminate ».',
  '« Turnover » = chiffre d’affaires ; « performance » (d’un contrat) = exécution ; « public policy » = ordre public.',
  '« Evidence » et « legislation » sont indénombrables : « a piece of evidence » (une preuve), jamais « an evidence ».',
  '« Eventually » = finalement, pas « éventuellement » (« possibly »).',
],
[
  ['liability', 'la responsabilité (juridique)'],
  ['case law', 'la jurisprudence'],
  ['legal scholarship', 'la doctrine'],
  ['statute-barred', 'prescrit'],
  ['burden of proof', 'la charge de la preuve'],
  ['turnover', 'le chiffre d’affaires'],
  ['registered office', 'le siège social'],
  ['articles of association', 'les statuts'],
  ['board of directors', 'le conseil d’administration'],
  ['subsidiary', 'la filiale'],
  ['to enter into a contract', 'conclure un contrat'],
  ['formal notice', 'la mise en demeure'],
  ['termination', 'la résiliation ; la résolution'],
  ['damages', 'les dommages et intérêts'],
  ['infringement', 'la contrefaçon ; l’atteinte'],
  ['royalties', 'les redevances'],
  ['data controller', 'le responsable du traitement'],
  ['right of withdrawal', 'le droit de rétractation'],
  ['hearing', 'l’audience'],
  ['to dismiss a claim', 'rejeter une demande'],
  ['to overturn', 'infirmer'],
  ['settlement', 'la transaction'],
  ['money laundering', 'le blanchiment d’argent'],
  ['acquittal', 'la relaxe ; l’acquittement'],
  ['easement', 'la servitude'],
  ['heir', 'l’héritier'],
  ['public policy', 'l’ordre public'],
  ['preliminary ruling', 'la question préjudicielle ; l’arrêt préjudiciel'],
  ['the judiciary', 'le pouvoir judiciaire'],
  ['to comply with', 'respecter, se conformer à'],
  ['to waive', 'renoncer à'],
  ['subject to', 'sous réserve de'],
  ['notwithstanding', 'nonobstant'],
  ['joint and several', 'solidaire'],
  ['whereas', 'alors que, tandis que'],
  ['hence', 'd’où'],
]);

/* ================= Fiche 2 : phrases types et structures de rédaction ================= */
const PH = ['Phrase en anglais', 'Traduction'];
fiche('en-societes', 'Phrases types et structures de rédaction (anglais → français)', 40,
  'Un répertoire de phrases complètes, classées par fonction (introduire, définir, argumenter, nuancer, conclure…), puis des structures à compléter. Tout est traduit en français.',
[
['Mode d’emploi', p(`Les phrases sont classées selon ce que tu veux faire dans ta copie ou à l’oral. Les points de suspension (…) sont à remplacer par ton propre contenu.
- Choisis une ou deux phrases par fonction et apprends-les par cœur : elles suffisent pour structurer une réponse.
- Les exemples juridiques ne servent qu’à donner un contexte à la phrase : ils ne sont pas des règles à apprendre.
! Astuce : en anglais, la phrase est courte et le verbe arrive tôt. Une idée par phrase.`)],

['1. Introduire un sujet', tab(`
This paper deals with… | Ce devoir traite de…
The purpose of this essay is to examine… | L’objet de cette dissertation est d’examiner…
The question of … has long been debated. | La question de … fait débat depuis longtemps.
… is a central issue in business law today. | … est aujourd’hui une question centrale du droit des affaires.
In recent years, … has attracted considerable attention. | Ces dernières années, … a suscité une attention considérable.
It is often said that… | On dit souvent que…
At first sight, … may seem simple. | À première vue, … peut sembler simple.
This topic raises several questions. | Ce sujet soulève plusieurs questions.
`, ...PH)],

['2. Présenter un contexte', tab(`
In this context, … | Dans ce contexte, …
Against this background, … | Dans ce contexte, … ; Dans ce cadre, …
Historically, … | Historiquement, …
Until recently, … | Jusqu’à récemment, …
Since the reform of …, … | Depuis la réforme de …, …
The situation changed when… | La situation a changé lorsque…
The facts are as follows: … | Les faits sont les suivants : …
The case concerns a company which… | L’affaire concerne une société qui…
`, ...PH)],

['3. Définir', tab(`
… can be defined as… | … peut être défini comme…
… refers to… | … désigne…
The term … means… | Le terme … signifie…
By …, we mean… | Par …, on entend…
… is understood as… | … s’entend comme…
In a broad sense, … ; in a narrow sense, … | Au sens large, … ; au sens strict, …
It is important to distinguish … from … | Il importe de distinguer … de …
… should not be confused with… | … ne doit pas être confondu avec…
`, ...PH)],

['4. Présenter une règle', tab(`
The rule is that… | La règle est que…
As a general rule, … | En règle générale, …
The law provides that… | La loi prévoit que…
Under French law, … | En droit français, …
… is subject to two conditions. | … est soumis à deux conditions.
Two conditions must be met: … | Deux conditions doivent être réunies : …
This rule applies only if… | Cette règle ne s’applique que si…
There is an exception to this rule: … | Cette règle connaît une exception : …
`, ...PH)],

['5. Introduire un article ou une décision', tab(`
Article … of the Civil Code provides that… | L’article … du Code civil dispose que…
According to article …, … | Selon l’article …, …
Under article …, … | En vertu de l’article …, …
As stated in article …, … | Comme l’énonce l’article …, …
In a decision of [date], the Court of Cassation held that… | Dans un arrêt du [date], la Cour de cassation a jugé que…
The Court ruled that… | La Cour a statué que…
The court found that… | La juridiction a constaté que…
This decision confirms / reverses… | Cette décision confirme / opère un revirement de…
The judges based their decision on… | Les juges ont fondé leur décision sur…
`, ...PH)],

['6. Expliquer un raisonnement', tab(`
The reasoning is as follows: … | Le raisonnement est le suivant : …
The first step is to determine whether… | La première étape consiste à déterminer si…
It must first be established that… | Il faut d’abord établir que…
Once this is established, … | Une fois ce point établi, …
This means that… | Cela signifie que…
This can be explained by… | Cela s’explique par…
The reason for this is that… | La raison en est que…
It follows that… | Il s’ensuit que…
`, ...PH)],

['7. Développer un argument', tab(`
The main argument is that… | L’argument principal est que…
It can be argued that… | On peut soutenir que…
There are good reasons to believe that… | Il y a de bonnes raisons de penser que…
This argument is supported by… | Cet argument est étayé par…
A further argument is that… | Un argument supplémentaire est que…
Moreover, it should be stressed that… | En outre, il faut souligner que…
This view is convincing because… | Cette position est convaincante parce que…
`, ...PH)],

['8. Donner un exemple', tab(`
For example, … / For instance, … | Par exemple, …
A good example of this is… | Un bon exemple en est…
This is illustrated by… | Cela est illustré par…
Take the case of a company which… | Prenons le cas d’une société qui…
Such is the case when… | C’est le cas lorsque…
Among other examples, … | Parmi d’autres exemples, …
`, ...PH)],

['9. Opposer deux idées', tab(`
However, … | Cependant, …
On the one hand, … On the other hand, … | D’une part, … D’autre part, …
Whereas …, … | Alors que …, …
By contrast, … | En revanche, …
Contrary to …, … | Contrairement à …, …
Unlike …, … | À la différence de …, …
This view is not shared by… | Ce point de vue n’est pas partagé par…
It could be objected that… | On pourrait objecter que…
`, ...PH)],

['10. Nuancer', tab(`
This should be qualified. | Il convient de nuancer.
This is only partly true. | Ce n’est vrai qu’en partie.
To some extent, … | Dans une certaine mesure, …
It seems that… | Il semble que…
It is not entirely clear whether… | Il n’est pas tout à fait certain que…
This solution is not without difficulties. | Cette solution n’est pas sans poser de difficultés.
In most cases, … but not always. | Dans la plupart des cas, … mais pas toujours.
This may depend on… | Cela peut dépendre de…
`, ...PH)],

['11. Exprimer une conséquence', tab(`
As a result, … | En conséquence, …
Therefore, … / Consequently, … | Par conséquent, …
This leads to… | Cela conduit à…
This has the effect of… | Cela a pour effet de…
The consequence is that… | La conséquence est que…
Hence the need for… | D’où la nécessité de…
This explains why… | Cela explique pourquoi…
`, ...PH)],

['12. Comparer', tab(`
Compared with …, … | Par rapport à …, …
Like …, … | Comme …, …
Similarly, … / Likewise, … | De même, …
Both … and … | … et … à la fois ; tant … que …
… is more / less … than … | … est plus / moins … que …
The main difference between … and … is that… | La principale différence entre … et … est que…
… and … have several points in common. | … et … ont plusieurs points communs.
`, ...PH)],

['13. Poser une problématique', tab(`
The question is whether… | La question est de savoir si…
The issue is to determine whether… | Il s’agit de déterminer si…
The main issue concerns… | La principale question concerne…
This raises the question of… | Cela soulève la question de…
To what extent … ? | Dans quelle mesure … ?
How can … be reconciled with … ? | Comment concilier … et … ?
Should … be allowed to … ? | Faut-il permettre à … de … ?
`, ...PH)],

['14. Exposer une difficulté juridique', tab(`
The difficulty lies in… | La difficulté réside dans…
The problem is that… | Le problème est que…
The law is silent on this point. | La loi est muette sur ce point.
The text is ambiguous. | Le texte est ambigu.
Case law is divided on this question. | La jurisprudence est partagée sur cette question.
Two interpretations are possible. | Deux interprétations sont possibles.
This creates legal uncertainty. | Cela crée une insécurité juridique.
`, ...PH)],

['15. Formuler une hypothèse', tab(`
If …, then… | Si …, alors…
Assuming that…, … | À supposer que…, …
In the event that…, … | Dans l’hypothèse où…, …
Suppose that… | Supposons que…
Should the court decide that…, … | Si la juridiction devait décider que…, …
Unless…, … | À moins que…, …
Provided that…, … | À condition que…, …
`, ...PH)],

['16. Proposer une solution', tab(`
The best solution would be to… | La meilleure solution serait de…
It is suggested that… | Il est proposé que…
One possible solution is to… | Une solution possible consiste à…
The client should… | Le client devrait…
We would recommend that… | Nous recommandons de… ; Nous conseillerions de…
In our opinion, … | À notre avis, …
The most appropriate remedy is… | La sanction la plus adaptée est…
`, ...PH)],

['17. Conclure', tab(`
In conclusion, … | En conclusion, …
To conclude, … | Pour conclure, …
To sum up, … | En résumé, …
All in all, … | Tout bien considéré, …
It appears from the above that… | Il ressort de ce qui précède que…
For all these reasons, … | Pour toutes ces raisons, …
The answer to the question is therefore… | La réponse à la question est donc…
It remains to be seen whether… | Reste à savoir si…
`, ...PH)],

['18. Structures à compléter', p(`Recopie la structure et complète les points de suspension avec ton propre sujet. Chaque structure est suivie de sa traduction.`) + tab(`
The main issue concerns… | La principale question concerne…
The question is whether … or … | La question est de savoir si … ou …
This … aims to… | Ce (cette) … vise à…
… is governed by… | … est régi par…
… must be distinguished from… | … doit être distingué de…
… is subject to the condition that… | … est soumis à la condition que…
… may only … if… | … ne peut … que si…
… is liable for … if… | … est responsable de … si…
… is entitled to… | … a droit à…
… is required to… | … est tenu de…
… is prohibited from…-ing | Il est interdit à … de…
The court held that … because… | La juridiction a jugé que … parce que…
This decision is important because… | Cette décision est importante parce que…
The scope of this decision is… | La portée de cette décision est…
There are two ways of … : first, … ; second, … | Il existe deux façons de … : d’abord, … ; ensuite, …
Not only … but also… | Non seulement … mais aussi…
The more …, the more… | Plus …, plus…
It is … that… | C’est … que… | Mise en relief : « It is the seller who must prove… » = C’est au vendeur de prouver…
The aim of this clause is to… | Cette clause a pour objet de…
The parties agreed that… | Les parties sont convenues que…
In practice, this means that… | En pratique, cela signifie que…
`, 'Structure', 'Traduction')],

['19. Grammaire utile pour bien écrire', p(`Quelques règles qui reviennent dans toutes les copies, avec des exemples traduits.
- **Le passif** est très fréquent : « The contract was terminated » = le contrat a été résilié ; « The claim was dismissed » = la demande a été rejetée.
- **shall / must / may** : « must » = devoir (obligation) ; « may » = pouvoir (faculté) ; « shall » s’emploie dans les contrats pour une obligation : « The Buyer shall pay the price » = l’acheteur paiera le prix (doit payer le prix).
- **Verbe + préposition** : « to comply **with** » (respecter), « to rely **on** » (invoquer), « to be liable **for** » (être responsable de), « to be entitled **to** » (avoir droit à).
- **Le présent simple** pour une règle : « The seller bears the risk » = le vendeur supporte le risque. **Le prétérit** pour une décision datée : « In 2020, the Court held that… » = en 2020, la Cour a jugé que…
- **Pas de virgule** avant « that » : « The Court held that the clause was void » = la Cour a jugé que la clause était nulle.
- **Majuscules** : les noms des juridictions (« the Court of Cassation ») et des textes (« the Civil Code ») prennent une majuscule.`)],
],
[
  'Introduire : « This paper deals with… » = Ce devoir traite de…',
  'Problématique : « The question is whether… » = La question est de savoir si…',
  'Règle : « Article … provides that… » = L’article … dispose que…',
  'Décision : « The Court held that… » = La Cour a jugé que…',
  'Nuancer : « This should be qualified. » = Il convient de nuancer.',
  'Conclure : « It appears from the above that… » = Il ressort de ce qui précède que…',
],
[
  '« The question is whether » (si) et non « The question is if ».',
  '« To discuss sth » sans préposition : « to discuss the issue » (discuter de la question), jamais « to discuss about ».',
  '« Despite » sans « of » : « despite the clause » (malgré la clause), jamais « despite of ».',
  '« Although » est suivi d’un verbe conjugué : « although the clause is valid » (bien que la clause soit valable) ; « despite » est suivi d’un nom.',
  'Pas de « s » à un adjectif : « the main issues » (les principales questions), jamais « the mains issues ».',
  '« In conclusion » ou « To conclude » ; « For conclude » n’existe pas.',
],
[
  ['Ce devoir traite de…', 'This paper deals with…'],
  ['La question est de savoir si…', 'The question is whether…'],
  ['Dans ce contexte, …', 'In this context, … / Against this background, …'],
  ['… peut être défini comme…', '… can be defined as…'],
  ['En règle générale, …', 'As a general rule, …'],
  ['L’article 1103 dispose que…', 'Article 1103 provides that…'],
  ['La Cour a jugé que…', 'The Court held that…'],
  ['On peut soutenir que…', 'It can be argued that…'],
  ['On pourrait objecter que…', 'It could be objected that…'],
  ['Il convient de nuancer.', 'This should be qualified.'],
  ['En conséquence, …', 'As a result, … / Consequently, …'],
  ['La jurisprudence est partagée.', 'Case law is divided.'],
  ['À supposer que…', 'Assuming that…'],
  ['À notre avis, …', 'In our opinion, …'],
  ['Il ressort de ce qui précède que…', 'It appears from the above that…'],
  ['Reste à savoir si…', 'It remains to be seen whether…'],
]);

/* ================= Fiche 3 : anglais professionnel ================= */
fiche('en-methode', 'Anglais professionnel : se présenter, écrire, échanger', 35,
  'Les phrases utiles pour se présenter, parler de ses études et de ses compétences, écrire un e-mail, demander et répondre, participer à une réunion, présenter un projet et dialoguer. Tout est traduit.',
[
['Mode d’emploi', p(`Chaque partie correspond à une situation concrète : entretien, stage, échange par e-mail, réunion. Les modèles complets en fin de fiche montrent comment combiner les phrases.
- Registre : en anglais professionnel, on reste poli mais direct ; les phrases sont plus courtes qu’en français.
- Remplace les crochets [ ] par tes propres informations.`)],

['1. Se présenter et présenter son parcours', tab(`
My name is [first name, last name]. | Je m’appelle [prénom, nom].
I am a first-year Master’s student in business law at [university]. | Je suis étudiant(e) en première année de master de droit des affaires à [université].
I hold a Bachelor’s degree in law. | Je suis titulaire d’une licence en droit.
I am currently studying for a Master’s degree in… | Je prépare actuellement un master en…
I am particularly interested in company law and intellectual property. | Je m’intéresse particulièrement au droit des sociétés et à la propriété intellectuelle.
I completed a two-month internship at a law firm in Paris. | J’ai effectué un stage de deux mois dans un cabinet d’avocats à Paris.
During this internship, I worked on… | Pendant ce stage, j’ai travaillé sur…
I would like to become a business lawyer / an in-house lawyer. | J’aimerais devenir avocat(e) d’affaires / juriste d’entreprise.
I am looking for an internship starting in [month]. | Je recherche un stage à partir de [mois].
I am applying for the position of legal intern. | Je postule au poste de stagiaire juriste.
`, ...PH)],

['2. Parler de ses études et de ses compétences', tab(`
My studies have given me a solid background in… | Mes études m’ont donné de solides bases en…
I have taken courses in contract law, tax law and competition law. | J’ai suivi des cours de droit des contrats, de droit fiscal et de droit de la concurrence.
I wrote a dissertation on… | J’ai rédigé un mémoire sur…
I am used to carrying out legal research. | J’ai l’habitude de faire des recherches juridiques.
I am able to draft contracts and legal memos. | Je sais rédiger des contrats et des notes juridiques.
I am fluent in French and English. | Je parle couramment français et anglais.
I have a good command of English. | J’ai une bonne maîtrise de l’anglais.
I have a working knowledge of Spanish. | J’ai des connaissances pratiques en espagnol.
I am rigorous, organised and a good team player. | Je suis rigoureux(se), organisé(e) et j’aime travailler en équipe.
I work well under pressure and I meet deadlines. | Je travaille bien sous pression et je respecte les délais.
I am proficient in legal databases and office software. | Je maîtrise les bases de données juridiques et les logiciels de bureautique.
`, ...PH)],

['3. Rédiger un e-mail professionnel', h3('Ouvrir le message') + tab(`
Dear Sir or Madam, | Madame, Monsieur, | Quand on ne connaît pas le nom du destinataire.
Dear Ms Martin, / Dear Mr Martin, | Madame Martin, / Monsieur Martin, | « Ms » convient pour toute femme, sans préjuger de sa situation.
Dear Professor Martin, | Monsieur le Professeur, / Madame la Professeure,
Hello Julie, | Bonjour Julie, | Registre plus familier, entre collègues.
I hope this email finds you well. | J’espère que vous allez bien.
I am writing to… | Je vous écris pour… ; Je me permets de vous écrire afin de…
I am writing with regard to… | Je vous écris au sujet de…
Further to our telephone conversation, … | Suite à notre conversation téléphonique, …
Thank you for your email of [date]. | Je vous remercie de votre e-mail du [date].
`, ...PH) + h3('Le corps du message') + tab(`
Please find attached… | Veuillez trouver ci-joint…
I am attaching my CV and a cover letter. | Je joins mon CV et une lettre de motivation.
As agreed, … | Comme convenu, …
I would be grateful if you could… | Je vous serais reconnaissant(e) de bien vouloir…
Could you please confirm… ? | Pourriez-vous confirmer… ?
I would like to inform you that… | Je souhaite vous informer que…
Please note that… | Veuillez noter que…
I apologise for the delay in replying. | Je vous prie de m’excuser pour ce retard de réponse.
`, ...PH) + h3('Terminer le message') + tab(`
I look forward to hearing from you. | Dans l’attente de votre réponse.
Please do not hesitate to contact me if you need any further information. | N’hésitez pas à me contacter pour tout renseignement complémentaire.
Thank you in advance for your help. | Je vous remercie par avance de votre aide.
Yours faithfully, | Veuillez agréer, Madame, Monsieur, mes salutations distinguées. | Après « Dear Sir or Madam ».
Yours sincerely, | Je vous prie d’agréer mes salutations distinguées. | Après un nom : « Dear Ms Martin ».
Kind regards, / Best regards, | Cordialement, | Formule courante dans les e-mails.
`, ...PH)],

['4. Demander des renseignements', tab(`
I would like to know whether… | J’aimerais savoir si…
Could you tell me… ? | Pourriez-vous me dire… ?
I would like some information about… | Je souhaiterais avoir des informations sur…
Could you let me know when… ? | Pourriez-vous m’indiquer quand… ?
Would it be possible to… ? | Serait-il possible de… ?
I was wondering if you could… | Je me demandais si vous pourriez…
Could you clarify what you mean by… ? | Pourriez-vous préciser ce que vous entendez par… ?
What are the next steps? | Quelles sont les prochaines étapes ?
What documents should I provide? | Quels documents dois-je fournir ?
`, ...PH)],

['5. Répondre à une demande', tab(`
Thank you for your enquiry. | Je vous remercie de votre demande.
In reply to your question, … | En réponse à votre question, …
I am pleased to inform you that… | J’ai le plaisir de vous informer que…
I regret to inform you that… | J’ai le regret de vous informer que…
I will look into the matter and get back to you. | Je vais étudier la question et je reviendrai vers vous.
I will send you the documents by Friday. | Je vous enverrai les documents d’ici vendredi.
Unfortunately, I am unable to… | Malheureusement, je ne suis pas en mesure de…
I hope this answers your question. | J’espère avoir répondu à votre question.
`, ...PH)],

['6. Participer à une réunion', tab(`
Shall we start? | Pouvons-nous commencer ?
The purpose of this meeting is to… | Cette réunion a pour objet de…
Let’s go through the agenda. | Passons en revue l’ordre du jour.
Could I add something? | Puis-je ajouter quelque chose ?
If I may say so, … | Si je peux me permettre, …
Sorry to interrupt, but… | Désolé(e) de vous interrompre, mais…
Could you repeat that, please? | Pourriez-vous répéter, s’il vous plaît ?
Let’s move on to the next point. | Passons au point suivant.
To sum up what we have said, … | Pour résumer ce que nous avons dit, …
Who will be in charge of… ? | Qui sera chargé de… ?
Let’s schedule a follow-up meeting. | Prévoyons une réunion de suivi.
`, ...PH)],

['7. Présenter un projet', tab(`
I would like to present our project on… | Je voudrais vous présenter notre projet sur…
The aim of this project is to… | L’objectif de ce projet est de…
This presentation is divided into three parts. | Cette présentation se divise en trois parties.
First, I will… Then, I will… Finally, I will… | D’abord, je vais… Ensuite, je vais… Enfin, je vais…
Let me start with… | Je commencerai par…
As you can see on this slide, … | Comme vous pouvez le voir sur cette diapositive, …
This brings me to my next point. | Cela m’amène à mon point suivant.
The main advantages are… | Les principaux avantages sont…
The main risks are… | Les principaux risques sont…
Thank you for your attention. I am happy to answer your questions. | Merci de votre attention. Je réponds volontiers à vos questions.
`, ...PH)],

['8. Exprimer un accord ou un désaccord', tab(`
I agree with you. | Je suis d’accord avec vous.
I completely agree. | Je suis tout à fait d’accord.
That’s a good point. | C’est une remarque pertinente.
I see what you mean. | Je comprends ce que vous voulez dire.
I partly agree, but… | Je suis en partie d’accord, mais…
I am not sure I agree. | Je ne suis pas sûr(e) d’être d’accord.
I’m afraid I disagree. | Je crains de ne pas être d’accord.
I see things differently. | Je vois les choses autrement.
With all due respect, … | Sauf votre respect, … ; Avec tout le respect que je vous dois, …
That may be true, but… | C’est peut-être vrai, mais…
Let’s find a compromise. | Trouvons un compromis.
`, ...PH)],

['9. Échanger avec un interlocuteur', tab(`
Nice to meet you. | Enchanté(e).
Thank you for taking the time to meet me. | Merci d’avoir pris le temps de me recevoir.
Could you tell me more about… ? | Pourriez-vous m’en dire plus sur… ?
What would a typical day look like? | À quoi ressemblerait une journée type ?
Could you speak a little more slowly, please? | Pourriez-vous parler un peu plus lentement, s’il vous plaît ?
Sorry, I didn’t catch that. | Pardon, je n’ai pas bien compris.
Let me check that I have understood correctly: … | Je vérifie que j’ai bien compris : …
That’s very helpful, thank you. | C’est très utile, merci.
I will keep you informed. | Je vous tiendrai informé(e).
Let’s keep in touch. | Restons en contact.
`, ...PH)],

['10. Modèles complets', h3('E-mail de candidature à un stage') + tab(`
Dear Ms Martin, | Madame,
I am writing to apply for the legal internship advertised on your website. | Je vous écris pour postuler au stage de juriste publié sur votre site internet.
I am a first-year Master’s student in business law and I am particularly interested in company law. | Je suis étudiant(e) en première année de master de droit des affaires et je m’intéresse particulièrement au droit des sociétés.
During a previous internship, I assisted lawyers with legal research and the drafting of contracts. | Lors d’un précédent stage, j’ai assisté des avocats dans leurs recherches juridiques et la rédaction de contrats.
Please find attached my CV and a cover letter. | Vous trouverez ci-joint mon CV et une lettre de motivation.
I would be available from [date] for a period of [duration]. | Je serais disponible à partir du [date] pour une durée de [durée].
I look forward to hearing from you. | Dans l’attente de votre réponse,
Yours sincerely, [first name, last name] | Je vous prie d’agréer, Madame, mes salutations distinguées. [prénom, nom]
`, ...PH) + h3('Se présenter à l’oral en une minute') + tab(`
Good morning. My name is [name] and I am a Master’s student in business law. | Bonjour. Je m’appelle [nom] et je suis étudiant(e) en master de droit des affaires.
I chose this field because I enjoy solving practical problems for companies. | J’ai choisi ce domaine parce que j’aime résoudre des problèmes concrets pour les entreprises.
Last year, I completed an internship in the legal department of a bank. | L’année dernière, j’ai effectué un stage au service juridique d’une banque.
I learned to work on tight deadlines and to explain legal issues clearly. | J’ai appris à travailler avec des délais serrés et à expliquer clairement des questions juridiques.
Today, I would like to develop my skills in an international environment. | Aujourd’hui, je souhaite développer mes compétences dans un environnement international.
`, ...PH)],
],
[
  '« I am writing to… » = Je vous écris pour… : la phrase d’ouverture la plus sûre.',
  '« Please find attached… » = Veuillez trouver ci-joint…',
  '« I look forward to hearing from you. » = Dans l’attente de votre réponse. (« look forward to » + forme en -ing)',
  '« Yours faithfully » après « Dear Sir or Madam » ; « Yours sincerely » après un nom.',
  '« I’m afraid I disagree. » = Je crains de ne pas être d’accord : la façon polie d’exprimer un désaccord.',
],
[
  '« I look forward to hear » est faux : écrire « I look forward to hearing » (« to » est ici une préposition).',
  '« Actually » ne veut pas dire « actuellement » : « I am currently studying » = j’étudie actuellement.',
  '« Formation » au sens d’études se dit « training » ou « education », pas « formation ».',
  '« Stage » se dit « internship » ; « stagiaire » = « intern » ; « stage » en anglais = une étape ou une scène.',
  '« Licence » (diplôme) se dit « Bachelor’s degree » ; « licence » en anglais = une autorisation, une licence d’exploitation.',
  '« Library » = bibliothèque ; librairie = « bookshop ».',
  '« Sensible » = raisonnable, sensé ; sensible = « sensitive ».',
],
[
  ['Je vous écris pour…', 'I am writing to…'],
  ['Veuillez trouver ci-joint…', 'Please find attached…'],
  ['Dans l’attente de votre réponse.', 'I look forward to hearing from you.'],
  ['Je vous serais reconnaissant(e) de bien vouloir…', 'I would be grateful if you could…'],
  ['Je suis titulaire d’une licence en droit.', 'I hold a Bachelor’s degree in law.'],
  ['J’ai effectué un stage dans un cabinet d’avocats.', 'I completed an internship at a law firm.'],
  ['Je parle couramment anglais.', 'I am fluent in English.'],
  ['Je reviendrai vers vous.', 'I will get back to you.'],
  ['Passons au point suivant.', 'Let’s move on to the next point.'],
  ['Je crains de ne pas être d’accord.', 'I’m afraid I disagree.'],
  ['Pardon, je n’ai pas bien compris.', 'Sorry, I didn’t catch that.'],
  ['Je vous tiendrai informé(e).', 'I will keep you informed.'],
]);

/* ================= Exercices : uniquement linguistiques, tout est traduit ================= */
const E = CD.entrainement(M, 'Entraînement rédigé pour CampusDroit (anglais juridique : vocabulaire et rédaction)');
const X = CD.pourquoi;

E.qcm('qcm-en-vocabulaire', 'Traduire un terme (anglais → français)', 'en-contrats', 12, [
  ['Que signifie « liability » ?', ['La responsabilité (juridique)', 'La liberté', 'La fiabilité', 'La dette fiscale'], [0],
    X('« liability » = la responsabilité juridique ; « to be liable for » = être responsable de.', 'la liberté = « liberty » ou « freedom » ; la fiabilité = « reliability » ; la dette fiscale = « tax debt » ou « tax liability » (seul cas où « liability » désigne une dette).')],
  ['Que signifie « case law » ?', ['La jurisprudence', 'Le droit des affaires', 'Le cas pratique', 'Le droit procédural'], [0],
    X('« case law » = l’ensemble des décisions de justice, la jurisprudence.', 'le droit des affaires = « business law » ; le cas pratique = « case study » ou « problem question » ; le droit procédural = « procedural law ».')],
  ['Que signifie « turnover » ?', ['Le chiffre d’affaires', 'Le renversement', 'Le renouvellement du contrat', 'La rotation des stocks'], [0],
    X('« turnover » = le chiffre d’affaires d’une entreprise.', 'le renversement = « overthrow » ; le renouvellement du contrat = « renewal of the contract » ; la rotation des stocks = « stock turnover » (il faut alors préciser « stock »).', '« staff turnover » = la rotation du personnel.')],
  ['Que signifie « formal notice » ?', ['La mise en demeure', 'L’avis officiel publié au Journal officiel', 'La notice d’utilisation', 'La formalité de publicité'], [0],
    X('« formal notice » = la mise en demeure ; « to serve formal notice » = mettre en demeure.', 'un avis officiel publié = « official notice » ou « publication » ; la notice d’utilisation = « instructions for use » ; la formalité de publicité = « publication requirement ».')],
  ['Que signifie « to waive » ?', ['Renoncer à', 'Saluer', 'Attendre', 'Abroger'], [0],
    X('« to waive a right » = renoncer à un droit ; « waiver » = la renonciation.', 'saluer de la main = « to wave » (sans i) ; attendre = « to wait » ; abroger = « to repeal ».')],
  ['Que signifie « subsidiary » ?', ['La filiale', 'La subvention', 'Le subsidiaire (argument)', 'La succursale'], [0],
    X('« subsidiary » (nom) = la filiale, société contrôlée par une société mère (« parent company »).', 'la subvention = « subsidy » ou « grant » ; un argument subsidiaire = « alternative argument » ; la succursale = « branch ».')],
  ['Que signifie « statute-barred » ?', ['Prescrit', 'Interdit par la loi', 'Radié du barreau', 'Inscrit au registre'], [0],
    X('« statute-barred » ou « time-barred » = prescrit (le délai pour agir est expiré).', 'interdit par la loi = « prohibited by law » ; radié du barreau = « disbarred » ; inscrit au registre = « registered ».')],
  ['Que signifie « to overturn » (une décision) ?', ['Infirmer', 'Confirmer', 'Renvoyer', 'Retourner l’affaire au greffe'], [0],
    X('« to overturn a decision » = infirmer une décision.', 'confirmer = « to uphold » ; renvoyer = « to refer back » ; « retourner l’affaire au greffe » ne correspond à aucun terme technique.')],
  ['Que signifie « royalties » ?', ['Les redevances', 'La famille royale', 'La loyauté', 'Les droits régaliens'], [0],
    X('« royalties » = les redevances versées en contrepartie d’une licence (brevet, marque, droit d’auteur).', 'la famille royale = « the royal family » ; la loyauté = « loyalty » ; les droits régaliens = « sovereign powers ».')],
  ['Que signifie « hearing » ?', ['L’audience', 'L’ouïe uniquement', 'L’audition d’un témoin uniquement', 'L’enquête'], [0],
    X('« hearing » = l’audience devant une juridiction.', '« hearing » désigne aussi l’ouïe, mais pas dans un contexte juridique ; l’audition d’un témoin = « examination of a witness » ; l’enquête = « investigation ».')],
  ['Que signifie « settlement » ?', ['La transaction (accord qui met fin au litige)', 'L’installation', 'Le règlement intérieur', 'La décision du juge'], [0],
    X('« settlement » = la transaction ; « to settle » = transiger, régler à l’amiable.', 'l’installation = « settlement » dans un autre sens (un établissement humain), sans rapport ici ; le règlement intérieur = « internal rules » ; la décision du juge = « ruling » ou « judgment ».')],
  ['Que signifie « public policy » dans un texte juridique ?', ['L’ordre public', 'La politique publique', 'La police administrative', 'La police d’assurance publique'], [0],
    X('en contexte juridique, « public policy » = l’ordre public (« contrary to public policy » = contraire à l’ordre public).', 'une politique publique = « public policy » au sens politique, mais pas dans une phrase juridique sur la validité ; la police administrative = « administrative policing » ; la police d’assurance = « insurance policy ».')],
  ['Que signifie « easement » ?', ['La servitude', 'L’assouplissement', 'L’aisance financière', 'Le droit d’usage du domaine public'], [0],
    X('« easement » = la servitude (droit grevant un fonds au profit d’un autre).', 'l’assouplissement = « easing » ; l’aisance financière = « affluence » ; le droit d’usage du domaine public = « permit to occupy public property ».')],
  ['Que signifie « to comply with » ?', ['Respecter, se conformer à', 'Compléter', 'Se plaindre de', 'Combiner'], [0],
    X('« to comply with the law » = respecter la loi ; « compliance » = la conformité.', 'compléter = « to complete » ; se plaindre de = « to complain about » ; combiner = « to combine ».')],
]);

E.qcm('qcm-en-definitions', 'Retrouver le terme anglais à partir d’une définition française', 'en-contrats', 12, [
  ['Quel terme anglais désigne « la somme d’argent allouée par le juge pour réparer un préjudice » ?', ['Damages', 'Damage', 'Fine', 'Fee'], [0],
    X('« damages » (toujours au pluriel dans ce sens) = les dommages et intérêts.', '« damage » = le dommage subi ; « fine » = l’amende (payée à l’État) ; « fee » = les honoraires ou les frais.')],
  ['Quel terme désigne « le document qui fixe les règles de fonctionnement d’une société » (les statuts) ?', ['Articles of association', 'Statutes', 'Status', 'Minutes'], [0],
    X('« articles of association » = les statuts.', '« statutes » = les lois (faux ami) ; « status » = le statut (la situation juridique d’une personne) ; « minutes » = le procès-verbal d’une réunion.')],
  ['Quel terme désigne « l’autorisation donnée par le titulaire d’un brevet d’exploiter l’invention contre une redevance » ?', ['Licence', 'Assignment', 'Patent application', 'Franchise fee'], [0],
    X('« licence » = la licence (le titulaire reste propriétaire).', '« assignment » = la cession (transfert de propriété) ; « patent application » = la demande de brevet ; « franchise fee » = le droit d’entrée d’une franchise.')],
  ['Quel terme désigne « le délai au-delà duquel on ne peut plus agir en justice » ?', ['Limitation period', 'Deadline extension', 'Cooling-off period', 'Notice period'], [0],
    X('« limitation period » = le délai de prescription.', '« deadline extension » = la prolongation d’un délai ; « cooling-off period » = le délai de réflexion ou de rétractation ; « notice period » = le préavis.')],
  ['Quel terme désigne « la personne qui fait appel d’un jugement » ?', ['Appellant', 'Respondent', 'Applicant', 'Defendant'], [0],
    X('« appellant » = l’appelant.', '« respondent » = l’intimé ; « applicant » = le requérant (devant certaines juridictions) ; « defendant » = le défendeur.')],
  ['Quel terme désigne « le fait de commettre une contrefaçon de marque ou de brevet » ?', ['Infringement', 'Trespass', 'Forgery', 'Breach of trust'], [0],
    X('« infringement » = la contrefaçon, l’atteinte à un droit de propriété intellectuelle (« to infringe a patent »).', '« trespass » = l’atteinte à la propriété d’autrui, l’intrusion ; « forgery » = le faux (documents, signatures) ; « breach of trust » = l’abus de confiance.')],
  ['Quel terme désigne « la personne qui décide des finalités et des moyens d’un traitement de données personnelles » ?', ['Data controller', 'Data processor', 'Data subject', 'Data protection authority'], [0],
    X('« data controller » = le responsable du traitement.', '« data processor » = le sous-traitant ; « data subject » = la personne concernée ; « data protection authority » = l’autorité de contrôle.')],
  ['Quel terme désigne « l’enquête menée par un juge chargé de rassembler les preuves dans une affaire pénale » ?', ['Judicial investigation', 'Hearing', 'Trial', 'Police custody'], [0],
    X('« judicial investigation » = l’instruction ; le juge d’instruction = « investigating judge ».', '« hearing » = l’audience ; « trial » = le procès ; « police custody » = la garde à vue.')],
  ['Quel terme désigne « l’accord par lequel les parties mettent fin à un litige par des concessions réciproques » ?', ['Settlement', 'Arbitration', 'Judgment', 'Mediation'], [0],
    X('« settlement » = la transaction.', '« arbitration » = l’arbitrage (un tiers tranche) ; « judgment » = le jugement ; « mediation » = la médiation (un tiers aide les parties, sans trancher).')],
  ['Quel terme désigne « la société détenue et contrôlée par une autre société » ?', ['Subsidiary', 'Parent company', 'Branch', 'Holding company'], [0],
    X('« subsidiary » = la filiale.', '« parent company » = la société mère ; « branch » = la succursale (sans personnalité juridique) ; « holding company » = la société holding.')],
  ['Quel terme désigne « le droit de revenir sur un achat à distance dans un certain délai » ?', ['Right of withdrawal', 'Right of access', 'Right to be forgotten', 'Right of pre-emption'], [0],
    X('« right of withdrawal » = le droit de rétractation.', '« right of access » = le droit d’accès (aux données) ; « right to be forgotten » = le droit à l’oubli ; « right of pre-emption » = le droit de préemption.')],
  ['Quel terme désigne « l’obligation de prouver ce que l’on allègue » ?', ['Burden of proof', 'Standard of proof', 'Evidence', 'Presumption'], [0],
    X('« burden of proof » = la charge de la preuve.', '« standard of proof » = le niveau de preuve exigé ; « evidence » = les éléments de preuve ; « presumption » = la présomption.')],
]);

E.qcm('qcm-en-completer', 'Compléter une phrase', 'en-societes', 12, [
  ['Complète : « Article 1103 of the Civil Code ___ that contracts are binding. » (L’article 1103 du Code civil dispose que les contrats tiennent lieu de loi.)', ['provides', 'provide', 'is providing', 'provided by'], [0],
    X('« provides » : un texte de loi « dispose » au présent simple, troisième personne du singulier (sujet : « Article 1103 »).', '« provide » oublie le -s de la troisième personne ; « is providing » (présent continu) ne s’emploie pas pour une règle permanente ; « provided by » (prévu par) est une forme passive qui n’a pas de sens ici.')],
  ['Complète : « The Court ___ that the clause was void. » (La Cour a jugé que la clause était nulle.)', ['held', 'holded', 'hold', 'was hold'], [0],
    X('« held » : prétérit irrégulier de « to hold » (juger, décider) ; on utilise le prétérit pour une décision passée.', '« holded » n’existe pas ; « hold » est au présent ; « was hold » est une forme incorrecte.')],
  ['Complète : « The seller is liable ___ the defects of the goods. » (Le vendeur est responsable des défauts des marchandises.)', ['for', 'of', 'to', 'with'], [0],
    X('« to be liable for sth » = être responsable de qqch.', '« liable of » est un calque du français ; « liable to » signifie « passible de » (« liable to a fine » = passible d’une amende) ; « liable with » n’existe pas.')],
  ['Complète : « The company must comply ___ the data protection rules. » (La société doit respecter les règles de protection des données.)', ['with', 'to', 'at', 'on'], [0],
    X('« to comply with » = respecter, se conformer à.', '« comply to », « comply at » et « comply on » sont incorrects.')],
  ['Complète : « The question is ___ the clause is valid. » (La question est de savoir si la clause est valable.)', ['whether', 'that', 'what', 'weather'], [0],
    X('« whether » introduit une alternative (« si … ou non »), après « the question is ».', '« that » signifierait « que » (affirmation) ; « what » signifie « ce que » ; « weather » signifie « le temps qu’il fait ».')],
  ['Complète : « ___ the clause is unclear, the judge must interpret it. » (Comme la clause est obscure, le juge doit l’interpréter.)', ['As', 'Despite', 'However', 'Unless'], [0],
    X('« As » = comme, puisque : il introduit une cause.', '« Despite » (malgré) est suivi d’un nom, pas d’une proposition ; « However » (cependant) ne relie pas deux propositions ainsi ; « Unless » (à moins que) donne un sens contraire.')],
  ['Complète : « The contract ___ by the buyer last month. » (Le contrat a été résilié par l’acheteur le mois dernier.)', ['was terminated', 'terminated', 'has terminate', 'is terminating'], [0],
    X('passif au prétérit : « was terminated » = a été résilié ; « last month » impose le prétérit.', '« terminated » seul ferait du contrat l’auteur de la résiliation ; « has terminate » est incorrect ; « is terminating » est un présent actif.')],
  ['Complète : « The parties ___ into a distribution agreement in 2024. » (Les parties ont conclu un contrat de distribution en 2024.)', ['entered', 'concluded into', 'signed into', 'made into'], [0],
    X('« to enter into an agreement » = conclure un contrat ; prétérit « entered ».', '« concluded » se construit sans « into » (« concluded an agreement ») ; « signed into » et « made into » sont incorrects dans ce sens.')],
  ['Complète : « The buyer is entitled ___ damages. » (L’acheteur a droit à des dommages et intérêts.)', ['to', 'for', 'of', 'at'], [0],
    X('« to be entitled to sth » = avoir droit à qqch.', '« entitled for », « of » et « at » sont incorrects.')],
  ['Complète : « This paper deals ___ the protection of trade secrets. » (Ce devoir traite de la protection du secret des affaires.)', ['with', 'about', 'of', 'on'], [0],
    X('« to deal with » = traiter de.', '« deal about », « deal of » et « deal on » sont incorrects dans ce sens.')],
  ['Complète : « The defendant ___ that he had acted in good faith. » (Le défendeur a soutenu qu’il avait agi de bonne foi.)', ['argued', 'discussed', 'pretended', 'disputed about'], [0],
    X('« to argue that » = soutenir que, faire valoir que.', '« discussed » (discuter) ne se construit pas avec « that » ; « pretended » est un faux ami (= faire semblant) ; « disputed about » est incorrect.')],
  ['Complète : « The claim was dismissed ___ the grounds that it was time-barred. » (La demande a été rejetée au motif qu’elle était prescrite.)', ['on', 'in', 'for', 'by'], [0],
    X('« on the grounds that » = au motif que.', '« in the grounds », « for the grounds » et « by the grounds » sont incorrects.')],
]);

E.qcm('qcm-en-associer', 'Associer une phrase anglaise à sa traduction', 'en-societes', 10, [
  ['« It could be objected that the rule is too strict. »', ['On pourrait objecter que la règle est trop stricte.', 'Il faut objecter que la règle est stricte.', 'La règle a fait l’objet d’une objection stricte.', 'On pourrait dire que la règle n’est pas assez stricte.'], [0],
    X('« It could be objected that » = on pourrait objecter que ; « too strict » = trop strict.', 'les autres traductions changent la modalité (« il faut »), la construction ou le sens (« pas assez »).')],
  ['« The law is silent on this point. »', ['La loi est muette sur ce point.', 'La loi est claire sur ce point.', 'La loi interdit ce point.', 'Le droit est calme sur ce point.'], [0],
    X('« to be silent on » = être muet sur, ne rien prévoir.', '« claire » = « clear » ; « interdit » = « prohibits » ; « calme » est une traduction littérale sans sens juridique.')],
  ['« Case law is divided on this question. »', ['La jurisprudence est partagée sur cette question.', 'Le cas est divisé en plusieurs questions.', 'Le droit des cas pose cette question.', 'La loi a tranché la question.'], [0],
    X('« case law » = la jurisprudence ; « divided » = partagée, divisée.', 'les autres traductions confondent « case law » avec « un cas » ou avec « la loi ».')],
  ['« This should be qualified. »', ['Il convient de nuancer.', 'Cela doit être qualifié juridiquement.', 'Cela devrait être diplômé.', 'Cela doit être disqualifié.'], [0],
    X('« to qualify a statement » = nuancer une affirmation.', 'dans une dissertation, « qualify » ne signifie ni « qualifier juridiquement » (« to characterise ») ni « obtenir un diplôme » ; « disqualified » = disqualifié.')],
  ['« It appears from the above that the clause is valid. »', ['Il ressort de ce qui précède que la clause est valable.', 'Il apparaît ci-dessus que la clause sera validée.', 'La clause apparaît au-dessus du contrat.', 'Il semble que la clause soit nulle.'], [0],
    X('« It appears from the above that » = il ressort de ce qui précède que.', 'les autres traductions modifient le temps (« sera validée »), le sens (« au-dessus du contrat ») ou la conclusion (« nulle »).')],
  ['« Please find attached my CV. »', ['Veuillez trouver ci-joint mon CV.', 'Merci de retrouver mon CV perdu.', 'Mon CV est attaché à ma lettre.', 'S’il vous plaît, cherchez mon CV.'], [0],
    X('« Please find attached » = veuillez trouver ci-joint.', 'les autres propositions traduisent mot à mot et perdent le sens de la formule.')],
  ['« The main issue concerns the validity of the guarantee. »', ['La principale question concerne la validité du cautionnement.', 'Le principal problème vient de la garantie de validité.', 'La question principale concerne la garantie des vices.', 'Le principal numéro concerne la validité de la garantie.'], [0],
    X('« main issue » = la principale question ; « guarantee » = le cautionnement ou la garantie.', 'les autres propositions inversent les termes, ajoutent une notion (« vices ») ou confondent « issue » avec un numéro de revue.')],
  ['« I look forward to hearing from you. »', ['Dans l’attente de votre réponse.', 'Je regarde en avant pour vous entendre.', 'J’ai hâte de vous voir.', 'Je vous écoute attentivement.'], [0],
    X('formule de fin d’e-mail : « I look forward to hearing from you » = dans l’attente de votre réponse.', '« Je regarde en avant » est un calque ; « vous voir » = « seeing you » ; « je vous écoute » = « I am listening ».')],
  ['« Assuming that the contract is valid, the seller must deliver the goods. »', ['À supposer que le contrat soit valable, le vendeur doit livrer les marchandises.', 'Puisque le contrat est valable, le vendeur a livré les marchandises.', 'En assumant le contrat, le vendeur livre les biens.', 'Si le contrat était nul, le vendeur devrait livrer.'], [0],
    X('« Assuming that » = à supposer que (hypothèse).', '« Puisque » exprime une cause certaine ; « assumer » est un faux ami ; la dernière proposition inverse l’hypothèse.')],
  ['« The court dismissed the claim. »', ['La juridiction a rejeté la demande.', 'Le tribunal a renvoyé le demandeur.', 'La cour a admis la demande.', 'La juridiction a licencié le demandeur.'], [0],
    X('« to dismiss a claim » = rejeter une demande.', '« renvoyer » se dit « to refer » ; « admettre » = « to grant » ; « licencier » = « to dismiss an employee », sans rapport avec une demande en justice.')],
]);

E.qcm('qcm-en-connecteurs', 'Choisir le bon connecteur', 'en-societes', 12, [
  ['« The clause is valid. ___, it cannot be applied in this case. » (La clause est valable. Cependant, elle ne peut pas s’appliquer en l’espèce.)', ['However', 'Therefore', 'Moreover', 'For instance'], [0],
    X('« However » = cependant : il introduit une opposition.', '« Therefore » = donc (conséquence) ; « Moreover » = de plus (ajout) ; « For instance » = par exemple.')],
  ['« The seller did not deliver the goods. ___, the buyer may terminate the contract. » (Le vendeur n’a pas livré. Par conséquent, l’acheteur peut résilier le contrat.)', ['Consequently', 'Nevertheless', 'Whereas', 'Although'], [0],
    X('« Consequently » = par conséquent.', '« Nevertheless » = néanmoins (opposition) ; « Whereas » = alors que ; « Although » = bien que : ces deux derniers ne s’emploient pas seuls en tête de phrase indépendante.')],
  ['« ___ the contract was signed, it was never performed. » (Bien que le contrat ait été signé, il n’a jamais été exécuté.)', ['Although', 'Despite', 'Because', 'Unless'], [0],
    X('« Although » = bien que, suivi d’un sujet et d’un verbe conjugué.', '« Despite » (malgré) est suivi d’un nom : « despite the signature » ; « Because » = parce que ; « Unless » = à moins que.')],
  ['« ___ the delay, the buyer accepted the goods. » (Malgré le retard, l’acheteur a accepté les marchandises.)', ['Despite', 'Although', 'Even if', 'However'], [0],
    X('« Despite » + nom : malgré le retard.', '« Although » et « Even if » sont suivis d’une proposition (sujet + verbe) ; « However » ne peut pas précéder directement un nom.')],
  ['« The first condition is met. ___, the second condition is also met. » (La première condition est remplie. De plus, la seconde l’est aussi.)', ['Furthermore', 'Otherwise', 'Instead', 'Yet'], [0],
    X('« Furthermore » = de plus, en outre.', '« Otherwise » = sinon ; « Instead » = au lieu de cela ; « Yet » = pourtant.')],
  ['« The consumer can withdraw ___ the contract has been performed. » (Le consommateur peut se rétracter à moins que le contrat n’ait été exécuté.)', ['unless', 'provided that', 'because', 'so that'], [0],
    X('« unless » = à moins que.', '« provided that » = à condition que (sens inverse) ; « because » = parce que ; « so that » = afin que.')],
  ['« The licensee may use the trade mark ___ it pays the royalties. » (Le licencié peut utiliser la marque à condition de payer les redevances.)', ['provided that', 'unless', 'whereas', 'despite'], [0],
    X('« provided that » = à condition que.', '« unless » = à moins que (sens contraire) ; « whereas » = alors que ; « despite » = malgré (suivi d’un nom).')],
  ['« French law requires a written agreement, ___ other systems accept oral agreements. » (Le droit français exige un écrit, alors que d’autres systèmes acceptent un accord oral.)', ['whereas', 'therefore', 'because of', 'in addition'], [0],
    X('« whereas » = alors que, tandis que : il oppose deux faits.', '« therefore » = donc ; « because of » = à cause de (suivi d’un nom) ; « in addition » = en outre.')],
  ['« Several remedies are available, ___ damages or price reduction. » (Plusieurs sanctions sont possibles, telles que les dommages et intérêts ou la réduction du prix.)', ['such as', 'as well', 'so as', 'as long as'], [0],
    X('« such as » = tel que, comme (énumération d’exemples).', '« as well » = aussi ; « so as » = afin de ; « as long as » = tant que.')],
  ['« The claim was rejected ___ it was time-barred. » (La demande a été rejetée parce qu’elle était prescrite.)', ['because', 'because of', 'due to', 'owing'], [0],
    X('« because » + proposition (sujet + verbe).', '« because of » et « due to » sont suivis d’un nom (« because of the limitation period ») ; « owing » seul est incomplet (« owing to »).')],
  ['« ___, the parties are free to choose the applicable law. » (En principe, les parties sont libres de choisir la loi applicable.)', ['In principle', 'In fact', 'Actually', 'Eventually'], [0],
    X('« In principle » = en principe.', '« In fact » et « Actually » = en réalité ; « Eventually » = finalement (faux ami de « éventuellement »).')],
  ['« ___, this decision clarifies the law on non-compete clauses. » (En conclusion, cette décision clarifie le droit des clauses de non-concurrence.)', ['In conclusion', 'For conclude', 'At the end', 'Finally to conclude'], [0],
    X('« In conclusion » = en conclusion.', '« For conclude » n’existe pas ; « At the end » = à la fin (dans le temps ou l’espace) ; « Finally to conclude » est redondant.')],
]);

E.qcm('qcm-en-ordre', 'Remettre les mots dans l’ordre', 'en-societes', 10, [
  ['Remets dans l’ordre : issue / main / concerns / the / the / validity / of the clause. (La principale question concerne la validité de la clause.)', ['The main issue concerns the validity of the clause.', 'The issue main concerns the validity of the clause.', 'The main issue the validity concerns of the clause.', 'Concerns the main issue the validity of the clause.'], [0],
    X('en anglais, l’adjectif se place avant le nom (« main issue ») et l’ordre est sujet + verbe + complément.', 'les autres propositions placent l’adjectif après le nom ou séparent le verbe de son complément.')],
  ['Remets dans l’ordre : was / the / dismissed / claim. (La demande a été rejetée.)', ['The claim was dismissed.', 'The claim dismissed was.', 'Was the claim dismissed.', 'Dismissed was the claim.'], [0],
    X('passif : sujet + « was » + participe passé.', '« Was the claim dismissed? » serait une question (avec un point d’interrogation) : la demande a-t-elle été rejetée ? Les deux autres ordres sont incorrects.')],
  ['Remets dans l’ordre : whether / question / the / is / valid / the contract / is. (La question est de savoir si le contrat est valable.)', ['The question is whether the contract is valid.', 'The question whether is the contract valid.', 'Whether the question is the contract is valid.', 'The question is whether is the contract valid.'], [0],
    X('après « whether », on garde l’ordre affirmatif : sujet + verbe (« the contract is valid »).', 'les autres propositions inversent le sujet et le verbe comme dans une question directe, ce qui est fautif après « whether ».')],
  ['Remets dans l’ordre : never / the seller / delivered / has / the goods. (Le vendeur n’a jamais livré les marchandises.)', ['The seller has never delivered the goods.', 'The seller never has delivered the goods.', 'The seller has delivered never the goods.', 'Never the seller has delivered the goods.'], [0],
    X('l’adverbe de fréquence (« never ») se place entre l’auxiliaire et le participe : « has never delivered ».', 'jamais entre le verbe et son complément (« delivered never the goods ») ; « Never » en tête exigerait une inversion (« Never has the seller… »), registre très soutenu ; « never has delivered » est maladroit.')],
  ['Remets dans l’ordre : be / argued / it / can / that. (On peut soutenir que.)', ['It can be argued that', 'It be can argued that', 'Can it be argued that', 'It argued can be that'], [0],
    X('modal + « be » + participe passé : « can be argued » ; « It » est le sujet impersonnel.', '« Can it be argued that » est une question (peut-on soutenir que ?) ; les autres ordres sont incorrects.')],
  ['Remets dans l’ordre : to / the buyer / entitled / is / damages. (L’acheteur a droit à des dommages et intérêts.)', ['The buyer is entitled to damages.', 'The buyer entitled is to damages.', 'The buyer is to entitled damages.', 'Is the buyer entitled damages to.'], [0],
    X('« to be entitled to » : le verbe « is » vient juste après le sujet, puis « entitled to ».', 'les autres ordres séparent « entitled » et « to » ou inversent sujet et verbe.')],
  ['Remets dans l’ordre : attached / find / please / my CV. (Veuillez trouver ci-joint mon CV.)', ['Please find attached my CV.', 'Please attached find my CV.', 'Find please attached my CV.', 'My CV please find attached.'], [0],
    X('formule figée : « Please find attached » + document.', '« My CV please find attached » se rencontre parfois mais est maladroit ; les deux autres ordres sont incorrects.')],
  ['Remets dans l’ordre : that / the Court / the clause / held / was void. (La Cour a jugé que la clause était nulle.)', ['The Court held that the clause was void.', 'The Court that held the clause was void.', 'Held the Court that the clause was void.', 'The Court held the clause that was void.'], [0],
    X('sujet + verbe + « that » + proposition complète.', '« The Court that held… » signifie « la Cour qui a jugé… » ; « The Court held the clause that was void » signifie « la Cour a jugé la clause qui était nulle » ; « Held the Court » est incorrect.')],
  ['Remets dans l’ordre : I / interested / am / in / company law / particularly. (Je m’intéresse particulièrement au droit des sociétés.)', ['I am particularly interested in company law.', 'I am interested particularly in company law.', 'I particularly am interested in company law.', 'I am interested in particularly company law.'], [0],
    X('l’adverbe se place avant l’adjectif qu’il modifie : « particularly interested ».', '« interested particularly in » est maladroit ; « particularly am » est incorrect ; « in particularly company law » place l’adverbe devant un nom.')],
  ['Remets dans l’ordre : forward / I / to / look / hearing from you. (Dans l’attente de votre réponse.)', ['I look forward to hearing from you.', 'I look to forward hearing from you.', 'I forward look to hearing from you.', 'Look I forward to hearing from you.'], [0],
    X('expression figée : « to look forward to » + forme en -ing.', 'les autres ordres cassent l’expression « look forward to ».')],
]);

E.qcm('qcm-en-pro', 'Anglais professionnel : e-mails, entretiens et réunions', 'en-methode', 10, [
  ['Tu écris à une personne dont tu ne connais pas le nom. Quelle formule d’ouverture choisir ? (Madame, Monsieur,)', ['Dear Sir or Madam,', 'Hello you,', 'Dear Friend,', 'To whom it concern,'], [0],
    X('« Dear Sir or Madam » = Madame, Monsieur.', '« Hello you » (salut toi) et « Dear Friend » (cher ami) sont trop familiers ; la bonne formule serait « To whom it may concern » (à qui de droit), et non « it concern ».')],
  ['Après « Dear Sir or Madam », quelle formule de fin employer ? (Veuillez agréer… mes salutations distinguées.)', ['Yours faithfully,', 'Yours sincerely,', 'Love,', 'See you,'], [0],
    X('« Yours faithfully » s’emploie quand on ne connaît pas le nom du destinataire.', '« Yours sincerely » s’emploie après un nom (« Dear Ms Martin ») ; « Love » (bises) et « See you » (à bientôt) sont familiers.')],
  ['Comment dire « Je vous écris au sujet de l’offre de stage » ?', ['I am writing with regard to the internship offer.', 'I write you for the stage offer.', 'I am writing about the training stage.', 'I am writing you concerning the formation.'], [0],
    X('« I am writing with regard to » = je vous écris au sujet de ; stage = « internship ».', '« stage » et « formation » sont des faux amis ; « I write you » est incorrect en anglais britannique (on écrit « write to you »).')],
  ['Comment dire « Je suis titulaire d’une licence en droit » ?', ['I hold a Bachelor’s degree in law.', 'I have a licence of law.', 'I am licensed in law.', 'I own a law licence.'], [0],
    X('le diplôme de licence = « Bachelor’s degree » ; « to hold a degree » = être titulaire d’un diplôme.', '« licence » désigne une autorisation (licence d’exploitation, permis) ; « licensed » = autorisé à exercer ; « own » = posséder un bien.')],
  ['Comment dire poliment « Je ne suis pas d’accord » en réunion ?', ['I’m afraid I disagree.', 'You are wrong.', 'I am not agree.', 'No way.'], [0],
    X('« I’m afraid I disagree » = je crains de ne pas être d’accord : formule polie.', '« You are wrong » (vous avez tort) est abrupt ; « I am not agree » est une faute fréquente (on dit « I do not agree ») ; « No way » (pas question) est familier.')],
  ['Comment dire « Pourriez-vous répéter, s’il vous plaît ? »', ['Could you repeat that, please?', 'Can you say again me?', 'Repeat please you?', 'Could you repeat me, please?'], [0],
    X('« Could you repeat that, please? » est la formule correcte et polie.', 'les autres formes sont incorrectes : on répète « quelque chose » (that), pas « quelqu’un » (me).')],
  ['Comment dire « Je reviendrai vers vous » ?', ['I will get back to you.', 'I will come back towards you.', 'I will return to you.', 'I will go back to you.'], [0],
    X('« to get back to sb » = revenir vers qqn, lui répondre plus tard.', 'les autres propositions sont des calques : elles évoquent un déplacement physique.')],
  ['Comment dire « J’ai effectué un stage de deux mois » ?', ['I completed a two-month internship.', 'I made a stage of two months.', 'I did a two-months internship.', 'I effected an internship of two month.'], [0],
    X('« to complete an internship » = effectuer un stage ; « two-month » reste au singulier quand il sert d’adjectif.', '« stage » est un faux ami ; « two-months » prend à tort un -s ; « to effect » signifie « provoquer, réaliser » et « two month » oublie le pluriel.')],
  ['Comment dire « Passons au point suivant » ?', ['Let’s move on to the next point.', 'Let’s pass to the following point.', 'We pass at the next point.', 'Let’s go to the point after.'], [0],
    X('« to move on to » = passer à (un autre sujet).', '« pass to » et « pass at » sont des calques ; « the point after » est maladroit.')],
  ['Comment dire « Je parle couramment anglais » ?', ['I am fluent in English.', 'I speak English currently.', 'I am current in English.', 'I speak fluently in English.'], [0],
    X('« to be fluent in » = parler couramment.', '« currently » = actuellement (faux ami de « couramment ») ; « current » = actuel ; « speak fluently in English » est maladroit (on dit « I speak English fluently »).')],
]);

const BT = [['Vocabulaire juste (bons termes, pas de faux amis)', 8], ['Grammaire (temps, prépositions, ordre des mots)', 6], ['Fidélité au sens de la phrase française', 4], ['Phrases claires et naturelles', 2]];
E.exo('question', 'question-en-dissertation', 'Traduire du français vers l’anglais : 12 phrases', 'en-societes', 40,
`Traduis en anglais les douze phrases suivantes. Utilise le lexique et le répertoire de phrases. Le corrigé donne une traduction modèle et explique les points de langue.
- 1. La question est de savoir si la clause de non-concurrence est valable.
- 2. L’article 1231-1 du Code civil prévoit que le débiteur est condamné au paiement de dommages et intérêts.
- 3. La Cour de cassation a jugé que le contrat devait être résilié.
- 4. Le vendeur est responsable des défauts des marchandises.
- 5. Bien que le délai soit expiré, l’acheteur a envoyé une mise en demeure.
- 6. Il convient de distinguer la filiale de la succursale.
- 7. La société doit se conformer aux règles de protection des données.
- 8. Cette décision a pour effet de renforcer la protection du consommateur.
- 9. On pourrait objecter que cette solution crée une insécurité juridique.
- 10. À supposer que la marque soit contrefaite, le titulaire peut agir en justice.
- 11. Je vous écris au sujet du stage proposé par votre cabinet.
- 12. En conclusion, la jurisprudence est partagée sur cette question.`,
[
['Traductions modèles (phrases 1 à 6)', `- 1. **The question is whether the non-compete clause is valid.** « La question est de savoir si » = « The question is whether » (et non « if ») ; clause de non-concurrence = « non-compete clause ».
- 2. **Article 1231-1 of the Civil Code provides that the debtor shall be ordered to pay damages.** « prévoit que » = « provides that » ; « être condamné à payer » = « to be ordered to pay » ; dommages et intérêts = « damages » (pluriel).
- 3. **The Court of Cassation held that the contract had to be terminated.** « a jugé » = « held » (prétérit de « to hold ») ; résilier = « to terminate », jamais « resiliate » ; « devait » = « had to ».
- 4. **The seller is liable for the defects in the goods.** « être responsable de » = « to be liable for » ; les défauts des marchandises = « the defects in (ou of) the goods ».
- 5. **Although the time limit had expired, the buyer sent a formal notice.** « Bien que » + proposition = « Although » ; délai = « time limit » ; mise en demeure = « formal notice ».
- 6. **A subsidiary must be distinguished from a branch.** « Il convient de distinguer … de … » = « … must be distinguished from … » (passif, très naturel en anglais) ; filiale = « subsidiary », succursale = « branch ».`],
['Traductions modèles (phrases 7 à 12)', `- 7. **The company must comply with the data protection rules.** « se conformer à » = « to comply with » (préposition « with » obligatoire).
- 8. **This decision has the effect of strengthening consumer protection.** « avoir pour effet de » = « to have the effect of » + forme en -ing ; « la protection du consommateur » = « consumer protection » (le nom « consumer » joue le rôle d’adjectif, sans « of »).
- 9. **It could be objected that this solution creates legal uncertainty.** « On pourrait objecter que » = « It could be objected that » ; insécurité juridique = « legal uncertainty » (indénombrable : pas de « a »).
- 10. **Assuming that the trade mark is infringed, the owner may bring an action.** « À supposer que » = « Assuming that » ; contrefaire une marque = « to infringe a trade mark » ; agir en justice = « to bring an action » ou « to take legal action » ; « peut » = « may » (faculté).
- 11. **I am writing with regard to the internship offered by your firm.** « Je vous écris au sujet de » = « I am writing with regard to » ; stage = « internship » (faux ami : « stage ») ; cabinet = « firm » ou « law firm ».
- 12. **In conclusion, case law is divided on this question.** jurisprudence = « case law » (faux ami : « jurisprudence ») ; « partagée » = « divided » ; « sur cette question » = « on this question ».`],
['Points de langue à retenir', `- **Prépositions** : liable **for**, comply **with**, distinguish **from**, divided **on**.
- **Faux amis** : résilier → terminate ; stage → internship ; jurisprudence → case law.
- **Constructions** : « the question is whether » ; « to have the effect of » + -ing ; « although » + sujet + verbe.
- **Passif** : l’anglais juridique l’emploie volontiers (« must be distinguished », « is infringed »).
! Une autre traduction peut être juste : l’important est le bon terme, la bonne préposition et le sens exact.`],
], BT);

E.exo('question', 'question-en-paragraphe', 'Compléter un paragraphe (introduction de dissertation)', 'en-societes', 25,
`Complète le paragraphe en anglais avec les mots de la liste. Chaque mot n’est utilisé qu’une fois. La traduction française du paragraphe est donnée pour t’aider.
**Liste** : whether — however — provides — deals with — such as — therefore — held — liable — In conclusion — Moreover
**Paragraphe** :
« This paper (1) ___ the protection of the weaker party in business contracts. Article 1171 of the Civil Code (2) ___ that an unfair term in a standard-form contract is deemed not written. (3) ___, this protection is limited. In a recent decision, the Court of Cassation (4) ___ that the rule did not apply to negotiated terms. (5) ___, the courts take into account the economic dependence of a party. Several mechanisms, (6) ___ the duty to inform, protect the weaker party. The party who breaches this duty may be held (7) ___ for the loss caused. The question is (8) ___ these rules are sufficient. It is (9) ___ necessary to assess their effectiveness. (10) ___, French law offers a protection that is real but incomplete. »
**Traduction française** :
« Ce devoir traite de la protection de la partie faible dans les contrats d’affaires. L’article 1171 du Code civil dispose que la clause abusive dans un contrat d’adhésion est réputée non écrite. Cependant, cette protection est limitée. Dans une décision récente, la Cour de cassation a jugé que la règle ne s’appliquait pas aux clauses négociées. De plus, les juges tiennent compte de la dépendance économique d’une partie. Plusieurs mécanismes, tels que le devoir d’information, protègent la partie faible. La partie qui manque à cette obligation peut être tenue pour responsable du préjudice causé. La question est de savoir si ces règles sont suffisantes. Il est donc nécessaire d’apprécier leur efficacité. En conclusion, le droit français offre une protection réelle mais incomplète. »
! Les références juridiques servent seulement de contexte aux phrases : l’exercice porte sur la langue.`,
[
['Réponses', `- (1) **deals with** : « to deal with » = traiter de.
- (2) **provides** : un article « dispose » ; troisième personne du singulier, d’où le -s.
- (3) **However** : « cependant », opposition, suivi d’une virgule en tête de phrase.
- (4) **held** : prétérit de « to hold » (juger), pour une décision passée.
- (5) **Moreover** : « de plus », ajout d’un argument.
- (6) **such as** : « tels que », introduit un exemple.
- (7) **liable** : « to be held liable for » = être tenu pour responsable de.
- (8) **whether** : « la question est de savoir si » = « the question is whether ».
- (9) **therefore** : « donc », placé ici entre le verbe « is » et l’adjectif.
- (10) **In conclusion** : « en conclusion », en tête de la dernière phrase.`],
['Explications complémentaires', `- « deemed not written » = « réputé non écrit » : « to be deemed » = être réputé, être considéré comme.
- « standard-form contract » = « contrat d’adhésion » ; « unfair term » = « clause abusive ».
- « economic dependence » = « dépendance économique » ; « duty to inform » = « devoir d’information ».
- Ordre du paragraphe : sujet (deals with) → règle (provides) → limite (However) → décision (held) → argument supplémentaire (Moreover) → exemple (such as) → conséquence (liable) → problématique (whether) → déduction (therefore) → conclusion (In conclusion). C’est la structure type d’une introduction : réutilise-la.`],
], [['Bon mot à chaque place (1 point par blanc)', 10], ['Compréhension de la logique du paragraphe', 5], ['Orthographe et majuscules', 5]]);
})();
