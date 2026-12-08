/* Legal English / Anglais juridique — M1 droit des affaires (décembre 2026).
   Trois fiches polyvalentes (contrats et litiges ; sociétés, marchés et sûretés ; méthode et boîte à outils), un QCM de vocabulaire
   et un sujet de dissertation corrigé. Les références au droit anglais sont des repères classiques (lois et arrêts de principe) ;
   les équivalents français sont des approximations : les notions ne se recouvrent jamais exactement. */
(() => {
const R = CD.atelier('anglais-juridique', 'Fiches rédigées pour CampusDroit (anglais juridique, niveau M1 droit des affaires)');

/* ---------- Fiche 1 ---------- */
R.fiche('en-contrats', 'Contract law and commercial disputes', 25,
  'Formation, terms, breach and remedies, boilerplate clauses, governing law, jurisdiction and arbitration: the vocabulary and the sentences you need to write about a commercial contract in English.',
[
['1. Theme and key legal notions', `A commercial contract is a legally enforceable agreement between businesses. In English law, a contract requires an **offer**, an **acceptance**, **consideration** (something of value given in exchange) and an **intention to create legal relations**. French law, since the 2016 reform, requires consent, capacity and a lawful and certain content (art. 1128 C. civ.); the notion of *cause* has disappeared and **consideration** has no exact French equivalent.
Key distinctions to master:
- **Conditions, warranties and innominate terms**: breach of a *condition* allows the innocent party to terminate; breach of a *warranty* only gives a right to damages; for *innominate terms*, it depends on the seriousness of the consequences (*Hongkong Fir*, 1962).
- **Remedies**: **damages** are the primary remedy in common law; **specific performance** is an equitable and exceptional remedy. In French law, *exécution forcée en nature* is the principle (art. 1221 C. civ.), subject to exceptions.
- **Frustration** (common law) is narrower than both French *force majeure* (art. 1218 C. civ.) and *imprévision* (art. 1195 C. civ.).
- **Good faith**: English law recognises no general duty of good faith in contract negotiation (*Walford v Miles*, 1992), whereas French law imposes it at every stage (art. 1104 C. civ.).
! In an exam, always say which legal system you are discussing: an English word may carry a common law meaning that does not match the French concept.`],
['2. Core vocabulary (with explanations and French equivalents)', `- **Offer / acceptance**: a definite proposal / an unqualified agreement to it. *FR : offre / acceptation.*
- **Counter-offer**: a reply that changes the terms and rejects the original offer. *FR : contre-proposition.*
- **Consideration**: the price paid for a promise; required for a binding contract in common law. *FR : contrepartie (sans équivalent exact).*
- **Term / clause / provision**: a contractual stipulation. *FR : clause, stipulation.*
- **Breach of contract**: failure, without lawful excuse, to perform an obligation. *FR : inexécution, manquement contractuel.*
- **Repudiatory breach**: a breach serious enough to entitle the other party to terminate. *FR : inexécution suffisamment grave (art. 1224 C. civ.).*
- **To terminate / termination**: to bring the contract to an end. *FR : résoudre, résilier / résolution, résiliation.*
- **Damages**: a sum of money awarded as compensation. *FR : dommages-intérêts.* (Do not confuse with **damage**, the harm itself : *FR : dommage.*)
- **Liquidated damages clause**: a clause fixing in advance the sum payable on breach; unenforceable as a **penalty** if it protects no legitimate interest or is out of all proportion (*Cavendish Square v Makdessi*, 2015). *FR : clause pénale (régime différent, art. 1231-5 C. civ.).*
- **Limitation / exclusion clause**: a clause limiting or excluding liability. *FR : clause limitative / exclusive de responsabilité.*
- **Misrepresentation**: a false statement of fact which induces the contract. *FR : proche du dol ou de l’erreur provoquée.*
- **Force majeure clause**: a clause relieving a party from liability for events beyond its control. *FR : clause de force majeure.*
- **Hardship clause**: a clause providing for renegotiation if circumstances change fundamentally. *FR : clause de hardship, proche de l’imprévision.*
- **Entire agreement clause**: the written contract supersedes all prior negotiations. *FR : clause d’intégralité.*
- **Governing law / choice of law clause**: the law chosen by the parties. *FR : clause de choix de loi applicable.*
- **Jurisdiction clause** (exclusive / non-exclusive / asymmetric): the courts chosen to hear disputes. *FR : clause attributive de juridiction.*
- **Arbitration clause / arbitral award**: an agreement to submit disputes to arbitration / the arbitrators’ decision. *FR : clause compromissoire / sentence arbitrale.*
- **Claimant / defendant**: the party who sues / who is sued (England); *plaintiff* is used in the United States. *FR : demandeur / défendeur.*
- **To enforce a judgment**: to obtain its execution. *FR : exécuter, faire exécuter une décision.*
- **Lis pendens**: proceedings already pending elsewhere between the same parties. *FR : litispendance.*`],
['3. Expressions to structure your answer', `**Introducing the question**
- The question raised by these facts is whether...
- At the heart of this case lies the issue of...
- This dispute turns on the characterisation of...
**Stating the rule**
- Under French law, ... / As a matter of English law, ...
- Article 1218 of the Civil Code provides that...
- It is settled case law that... / The courts have consistently held that...
- The rule is subject to two conditions: first, ...; second, ...
**Applying the rule to the facts**
- In the present case, ... / On the facts, ...
- It follows that... / Consequently, ...
- This requirement appears to be satisfied, since...
**Comparing arguments**
- On the one hand, ... On the other hand, ...
- Admittedly, ... However, ...
- The defendant could argue that... This argument is, however, unlikely to succeed because...
**Stating a limit or an exception**
- This principle is not absolute. / This rule is subject to an important exception.
- The solution would be different if...
**Concluding**
- It therefore seems likely that... / On balance, ...
- The better view is that...`],
['4. Model sentences you can reuse in an exam', `- **Opening an analysis**: "Before considering the remedies available, it is necessary to determine whether the seller’s failure to deliver on time amounts to a breach of contract."
- **Defining the legal issue**: "The main legal issue is whether the jurisdiction clause contained in the general terms and conditions was validly incorporated into the contract."
- **Stating a rule precisely**: "Under Article 1218 of the French Civil Code, an event constitutes force majeure where it is beyond the debtor’s control, could not reasonably have been foreseen when the contract was concluded and its effects cannot be avoided by appropriate measures."
- **Applying the rule**: "In the present case, the strike was announced two months before the contract was signed; it was therefore foreseeable, and the force majeure defence is unlikely to succeed."
- **Presenting a counter-argument**: "It could be objected that the parties expressly excluded any liability for delay. However, a limitation clause cannot deprive the essential obligation of its substance."
- **Distinguishing two notions**: "A warranty must be distinguished from a condition: while the breach of a condition entitles the innocent party to terminate the contract, the breach of a warranty only gives rise to a claim in damages."
- **Comparing legal systems**: "Unlike English law, which treats specific performance as an exceptional remedy, French law makes performance in kind the principle, subject to impossibility and manifest disproportion."
- **Reaching a measured conclusion**: "On balance, the buyer is entitled to damages, but it is doubtful whether it may terminate the contract, since the delay did not deprive it of substantially the whole benefit of the agreement."`],
['5. Hedging: expressing nuance and uncertainty', `- "It is arguable that..." / "A strong case can be made that..."
- "The outcome will largely depend on the evidence of..."
- "This interpretation is open to debate, since the case law is not settled."
- "Further information would be needed to determine whether..."
- "There is some uncertainty as to whether the courts would apply this reasoning to a commercial lease."
- "This solution, although consistent with the wording of the clause, may be criticised as contrary to its purpose."
- "It would be premature to conclude that..."
! Avoid absolute words (*always, never, certainly*) unless the rule is clear. Examiners value a precise and measured tone.`],
['6. Sample outline and short model answer', `**Question**: *A French buyer and a German seller concluded a sale. The seller delivered late, invoking a strike. The buyer wants to terminate the contract and claim damages. Advise the buyer.*
**Outline**
- I. Is there a breach of contract? (delay; possible force majeure defence)
- II. What remedies are available? (A. termination; B. damages and the limitation clause)
**Model paragraph (part I)**
"The first issue is whether the seller’s late delivery can be excused. Under Article 1218 of the French Civil Code, applicable if French law governs the contract, force majeure requires an event beyond the debtor’s control, which could not reasonably have been foreseen and whose effects could not be avoided. In the present case, the strike was internal to the seller’s company and had been announced before the contract was concluded. It was therefore neither external nor unforeseeable. It follows that the seller cannot rely on force majeure and that the late delivery amounts to a breach of contract.
The second issue is whether this breach is serious enough to justify termination. Admittedly, the buyer received the goods eventually. However, if the delivery date was essential, for instance because the goods were intended for a seasonal sale, the delay deprived the buyer of the very purpose of the contract. On balance, termination appears justified, subject to proof that the date was essential."
! Note that the governing law must be identified first. Between a French and a German business, the CISG (Vienna Convention, 1980) applies by default unless the parties have excluded it. If it is excluded and no law has been chosen, the Rome I Regulation designates the law of the seller’s habitual residence (art. 4 §1 a), here German law. The model paragraph above therefore assumes that the parties chose French law and excluded the CISG.`],
],
[
  'Consideration has no exact French equivalent; cause disappeared from French law in 2016.',
  'Condition (termination) ≠ warranty (damages only) ≠ innominate term (depends on consequences).',
  'Damage = harm; damages = money awarded.',
  'Specific performance: exceptional in common law, principle in French law (art. 1221 C. civ.).',
  'Always identify the governing law before applying a rule.',
], [], [
  'Écrire « damages » pour parler du dommage subi : c’est « damage » (singulier) ; « damages » désigne l’indemnité.',
  '« Actually » signifie « en réalité », pas « actuellement » (« currently »).',
  '« Jurisprudence » en anglais désigne la théorie du droit ; pour la jurisprudence au sens français, écrire « case law ».',
  '« Résilier » ne se traduit pas par « resiliate » : écrire « terminate ».',
  '« Penalty clause » est un faux ami : en droit anglais, une « penalty » est inapplicable ; la clause valable s’appelle « liquidated damages clause ».',
], [
  ['Comment dire « inexécution suffisamment grave » en droit anglais ?', 'Repudiatory breach (or fundamental breach).'],
  ['Quelle différence entre « claimant » et « plaintiff » ?', 'Claimant : terme anglais depuis 1999 ; plaintiff : terme américain (et ancien anglais).'],
  ['Comment présenter un contre-argument ?', '« It could be objected that... However, ... »'],
  ['Comment dire « clause attributive de juridiction » ?', 'Jurisdiction clause (exclusive, non-exclusive ou asymmetric).'],
]);

/* ---------- Fiche 2 ---------- */
R.fiche('en-societes', 'Companies, financial markets and security interests', 25,
  'Company structures, directors’ duties, shareholders, takeovers, market abuse, compliance, guarantees and security: the vocabulary and the sentences you need for a business law topic in English.',
[
['1. Theme and key legal notions', `- **Companies**: a company is a separate legal person with **limited liability**: shareholders are liable only up to the amount of their contribution (*Salomon v Salomon*, 1897). The courts may exceptionally **pierce the corporate veil** where the company is used to evade an existing legal obligation (*Prest v Petrodel*, 2013).
- **Governance**: the **board of directors** manages the company; directors owe **duties** to the company, codified in the UK Companies Act 2006 (ss. 171-177), including the duty to **promote the success of the company** (s. 172), to avoid **conflicts of interest** and to exercise **reasonable care, skill and diligence**.
- **Financial markets**: listed companies must disclose **inside information** as soon as possible (EU Market Abuse Regulation, art. 17). **Insider dealing**, **unlawful disclosure** and **market manipulation** are prohibited. Acquiring control triggers a **mandatory bid** (in France, 30 % of the capital or voting rights).
- **Compliance**: companies must implement internal procedures to prevent misconduct (anti-corruption programmes under the French *Sapin II* Act, 2016; whistleblowing channels).
- **Security interests**: creditors protect themselves with **personal security** (guarantees) and **real security** (pledges, charges, mortgages, retention of title). In insolvency, a **secured creditor** ranks ahead of unsecured creditors, subject to the rules of the proceedings.`],
['2. Core vocabulary (with explanations and French equivalents)', `- **Articles of association**: the company’s constitution. *FR : statuts.*
- **Shareholders’ agreement**: a contract between shareholders on governance and transfers. *FR : pacte d’associés / d’actionnaires.*
- **Listed company**: a company whose shares are admitted to trading on a regulated market. *FR : société cotée.*
- **Board of directors / managing director / chief executive officer**: *FR : conseil d’administration / directeur général.*
- **Fiduciary duty**: a duty of loyalty owed by a person who acts for another. *FR : devoir de loyauté (notion sans équivalent exact).*
- **Corporate interest / best interests of the company**: *FR : intérêt social.*
- **Related-party transaction**: a transaction between the company and a director or shareholder. *FR : convention réglementée.*
- **Misuse of corporate assets**: *FR : abus de biens sociaux* (no exact English equivalent; explain the offence).
- **Securities / financial instruments**: *FR : valeurs mobilières, titres financiers / instruments financiers.*
- **Investment firm**: *FR : entreprise d’investissement, prestataire de services d’investissement.*
- **Regulator / supervisory authority**: *FR : autorité de régulation, autorité de contrôle (AMF, ACPR).*
- **Takeover bid / tender offer**: *FR : offre publique d’achat.* **Mandatory bid**: *FR : offre obligatoire.* **Squeeze-out**: *FR : retrait obligatoire.*
- **Acting in concert**: *FR : action de concert.* **Threshold crossing / disclosure of major holdings**: *FR : franchissement de seuil.*
- **Inside information / insider dealing**: *FR : information privilégiée / opération d’initié.*
- **Market manipulation**: *FR : manipulation de cours.*
- **Due diligence**: investigation of a target before an acquisition. *FR : audit d’acquisition.*
- **Guarantee / guarantor**: a promise to answer for another’s debt. *FR : cautionnement / caution.*
- **Demand guarantee / first demand guarantee**: an independent undertaking to pay on demand. *FR : garantie autonome (à première demande).*
- **Letter of comfort**: *FR : lettre d’intention.*
- **Pledge / charge / mortgage**: *FR : gage (avec dépossession) / sûreté sur un bien sans dépossession / hypothèque.*
- **Retention of title clause**: *FR : clause de réserve de propriété.*
- **Insolvency proceedings / administrator / liquidator**: *FR : procédure collective / administrateur judiciaire / liquidateur.*`],
['3. Expressions to structure your answer', `**Introducing**
- This situation raises a number of issues under company and financial law.
- The first question to address is whether...
**Stating the rule**
- Under the Market Abuse Regulation, an issuer must disclose inside information as soon as possible.
- French law requires a mandatory bid where a person crosses the threshold of 30 % of the capital or voting rights.
**Organising the analysis**
- It is necessary to distinguish between the company’s liability and the directors’ personal liability.
- Two sets of rules are relevant here: first, ...; second, ...
**Weighing arguments**
- While the board may argue that..., the regulator is likely to consider that...
- This argument carries little weight, since...
**Limits and exceptions**
- The issuer may, however, delay disclosure provided that three conditions are met.
- This protection does not extend to...
**Concluding**
- In conclusion, the most likely outcome is that...
- The company would be well advised to...`],
['4. Model sentences you can reuse in an exam', `- **Opening**: "This case requires us to determine whether the shareholders acted in concert and, if so, whether their combined holding triggered a mandatory bid."
- **Defining the issue**: "The key question is whether the information relating to the negotiations was sufficiently precise to qualify as inside information."
- **Stating the rule**: "Under Article 7 of the Market Abuse Regulation, information is inside information if it is precise, has not been made public, relates to an issuer and would be likely to have a significant effect on prices if it were made public."
- **Applying the rule**: "On the facts, the signing of a letter of intent marks a concrete stage in the negotiations; the information therefore appears precise from that date."
- **Counter-argument**: "The director may claim that he acted in good faith. However, insider dealing does not require proof of intent to make a profit: the mere use of inside information is sufficient."
- **Distinguishing**: "A guarantee must be distinguished from a demand guarantee: the guarantor may raise the defences available to the principal debtor, whereas the issuer of a demand guarantee may not, except in cases of manifest abuse or fraud."
- **Comparing**: "Whereas UK company law has codified directors’ duties, French law relies on the general notion of corporate interest and on specific criminal offences such as the misuse of corporate assets."
- **Measured conclusion**: "It is therefore likely, although not certain, that the regulator would impose a sanction; the amount would depend on the seriousness of the breach and the profit obtained."`],
['5. Hedging and discussing interpretations', `- "The legal position is less clear where..."
- "The courts have not yet ruled on this specific point."
- "A literal reading of the provision would suggest..., but a purposive interpretation leads to the opposite conclusion."
- "This solution is consistent with the letter of the law but arguably contrary to its spirit."
- "Much will depend on how the regulator assesses the evidence."
- "Subject to further information on..., the following conclusion may be drawn."`],
['6. Sample outline and short model answer', `**Question**: *A fund holding 26 % of a listed French company enters into an agreement with the founding family (8 %) to vote together at general meetings. Discuss the consequences.*
**Outline**
- I. Characterisation: an agreement to act in concert
- II. Consequences: disclosure obligations and mandatory bid
**Model paragraph (part I)**
"The first issue is whether the fund and the family are acting in concert. Under Article L. 233-10 of the French Commercial Code, persons act in concert when they have entered into an agreement to acquire, dispose of or exercise voting rights in order to implement a common policy towards the company. In the present case, the parties have expressly agreed to vote together at general meetings. Such an agreement relates to the exercise of voting rights and reflects a common policy. It therefore seems clear that the parties are acting in concert.
The consequence is that their holdings must be aggregated. Together, they hold 34 % of the capital, which exceeds the 30 % threshold. Unless the AMF grants an exemption, they are jointly required to file a mandatory bid for all the remaining shares. The fund might argue that the agreement concerns a single vote only; however, this argument is weak where the parties have undertaken to vote together on a lasting basis."`],
],
[
  'Limited liability: shareholders are liable only up to their contribution.',
  'Inside information: precise, non-public, relating to an issuer, price-sensitive.',
  'Guarantee (cautionnement) ≠ demand guarantee (garantie autonome).',
  'Abus de biens sociaux has no exact English equivalent: describe the offence.',
  'Acting in concert: holdings are aggregated for threshold purposes.',
], [], [
  '« Société » ne se traduit pas toujours par « society » : écrire « company » (ou « corporation » aux États-Unis).',
  '« Action » (titre) se dit « share » ; « stock » est surtout américain.',
  '« Caution » (personne) se dit « guarantor » ; « caution » en anglais signifie « prudence ».',
  '« Contrôle » au sens de domination se dit « control » ; « contrôle fiscal » se dit « tax audit ».',
  '« Délit d’initié » : « insider dealing » (Royaume-Uni) ou « insider trading » (États-Unis).',
], [
  ['Comment dire « offre obligatoire » et « retrait obligatoire » ?', 'Mandatory bid / squeeze-out.'],
  ['Comment dire « intérêt social » ?', 'The corporate interest, ou the best interests of the company.'],
  ['Comment dire « garantie autonome » ?', 'Demand guarantee (first demand guarantee, independent guarantee).'],
  ['Comment dire « lever le voile de la personnalité morale » ?', 'To pierce (or lift) the corporate veil.'],
]);

/* ---------- Fiche 3 ---------- */
R.fiche('en-methode', 'Writing toolkit: legal essays and case studies in English', 20,
  'A method and a bank of sentences for any business law topic: introduction, rule, application, discussion, conclusion; plus a cross-subject glossary (intellectual property, insurance, tax, private international law).',
[
['1. The method', `- **Read the question twice** and identify the type of exercise: *essay* (dissertation), *case study* / *problem question* (cas pratique), *commentary* (commentaire).
- **Problem questions**: use the IRAC structure, close to the French method: **Issue** (problème de droit), **Rule** (règle), **Application** (application aux faits), **Conclusion**.
- **Essays**: introduction (definition, context, issue, outline), two or three parts with clear headings, short conclusion.
- **Write simply**: one idea per sentence, short paragraphs, precise legal terms. Clarity matters more than sophisticated vocabulary.
- **Keep French concepts when necessary**: write the French term in italics and explain it (*e.g.* "the *abus de biens sociaux*, a criminal offence punishing the misuse of corporate assets by company directors").`],
['2. Introduction: sentences ready to use', `- "In an increasingly globalised economy, the question of ... has become a major concern for businesses."
- "The term ... refers to ..."
- "This issue lies at the intersection of contract law and insolvency law."
- "The question that arises is therefore whether ..."
- "This essay will first examine ..., before turning to ..."
- "To answer this question, it is necessary to consider, first, ... and, second, ..."`],
['3. Rule and application: sentences ready to use', `- "The applicable rule is laid down in Article ... of the ... Code."
- "According to well-established case law, ..."
- "The Court of Justice of the European Union has held that ..."
- "Three conditions must be met: ..."
- "Applying these principles to the facts, ..."
- "The first condition is clearly satisfied, since ..."
- "The second condition raises more difficulty."
- "There is no evidence that ..."
- "Assuming that ..., the consequence would be that ..."`],
['4. Discussion, limits and conclusion: sentences ready to use', `- "This solution has been criticised on the ground that ..."
- "One might argue that ... Nevertheless, ..."
- "Although the rule appears straightforward, its application is more problematic in practice."
- "The scope of this exception remains uncertain."
- "This reasoning, however persuasive, overlooks ..."
- "In the light of the foregoing, it can be concluded that ..."
- "The answer is therefore a qualified yes: ..."
- "Ultimately, the outcome will depend on ..."`],
['5. Cross-subject glossary', `**Intellectual property**
- **Trade mark** (UK) / **trademark** (US): *marque*. **Distinctive character**: *caractère distinctif*. **Likelihood of confusion**: *risque de confusion*. **Infringement**: *contrefaçon*. **Revocation for non-use**: *déchéance pour défaut d’usage*. **Exhaustion of rights**: *épuisement des droits*.
- **Patent**: *brevet*. **Novelty / inventive step / industrial application**: *nouveauté / activité inventive / application industrielle*. **Prior art**: *état de la technique*. **Priority right**: *droit de priorité*. **Grace period**: *délai de grâce*.
- **Registered design**: *dessin ou modèle enregistré*.
**Insurance**
- **Policyholder / insured / insurer**: *souscripteur / assuré / assureur*. **Premium**: *prime*. **Claim**: *sinistre déclaré, demande d’indemnisation*. **Exclusion clause**: *clause d’exclusion*. **Subrogation**: *subrogation*. **Direct action**: *action directe*. **Misrepresentation / non-disclosure**: *fausse déclaration / réticence*.
**Tax**
- **Corporate income tax**: *impôt sur les sociétés*. **Taxable profit**: *bénéfice imposable*. **Deductible expense**: *charge déductible*. **Tax audit**: *vérification de comptabilité*. **Transfer pricing**: *prix de transfert*. **Abuse of law / tax avoidance / tax evasion**: *abus de droit / optimisation agressive / fraude fiscale*.
**Private international law**
- **Conflict of laws**: *conflit de lois*. **Jurisdiction**: *compétence juridictionnelle*. **Domicile**: *domicile*. **Recognition and enforcement of judgments**: *reconnaissance et exécution des jugements*. **Public policy**: *ordre public*. **Centre of main interests (COMI)**: *centre des intérêts principaux*.`],
['6. Sample essay plan', `**Topic**: *"Self-regulation is no longer sufficient to protect investors." Discuss.*
**Introduction**: define self-regulation and regulation; recall the 2008 financial crisis; state the issue: has the law replaced self-regulation, or does it combine with it?; announce the outline.
- **I. The decline of self-regulation**: A. the limits revealed by financial crises; B. the rise of public regulators (AMF, ESMA) and binding EU rules (MiFID II, MAR).
- **II. A persisting role for soft law and compliance**: A. the regulator’s recommendations and positions (soft law, subject to judicial review since *Fairvesta*, 2016); B. compliance: firms internalise regulatory objectives.
**Model conclusion**: "Self-regulation has not disappeared; it has been transformed. Rather than an alternative to public regulation, it has become one of its instruments, through compliance obligations imposed and supervised by the regulator. The real question is therefore not whether self-regulation is sufficient, but how effectively regulators supervise the internal controls of firms."`],
],
[
  'Problem questions: Issue, Rule, Application, Conclusion.',
  'One idea per sentence; precise terms; measured tone.',
  'Keep French concepts in italics and explain them.',
  'Always announce your outline at the end of the introduction.',
], [], [
  '« Eventually » signifie « finalement », pas « éventuellement » (« possibly »).',
  '« Sensible » signifie « raisonnable », pas « sensible » (« sensitive »).',
  '« Control » (pouvoir) ≠ « check » (vérifier).',
  '« Library » ≠ « librairie » (« bookshop ») : piège général, à garder en tête pour tous les faux amis.',
  'Ne pas commencer une phrase par « And » ou « But » dans une copie formelle : préférer « Moreover » ou « However ».',
], [
  ['Comment annoncer le plan ?', '« This essay will first examine ..., before turning to ... »'],
  ['Comment conclure avec nuance ?', '« The answer is therefore a qualified yes: ... » / « On balance, ... »'],
  ['Comment dire « état de la technique » ?', 'Prior art.'],
  ['Comment dire « ordre public international » ?', 'International public policy.'],
]);

/* ---------- Entraînements ---------- */
const E = CD.entrainement('anglais-juridique', 'Entraînement rédigé pour CampusDroit (anglais juridique)');
const X = CD.pourquoi;

E.qcm('qcm-en-vocabulaire', 'Legal English: vocabulary and false friends', 'en-contrats', 12, [
  ['Which word refers to the sum of money awarded by a court as compensation?',
    ['Damages', 'Damage', 'Indemnity bond', 'Fine'], [0],
    X('*damages* (always plural in this sense) is the monetary compensation. FR : dommages-intérêts.',
      '*damage* is the harm suffered (dommage). An *indemnity bond* is a type of guarantee. A *fine* is a criminal or administrative penalty paid to the State (amende).',
      '')],
  ['How do you say « la jurisprudence de la Cour de cassation » in English?',
    ['The case law of the Cour de cassation', 'The jurisprudence of the Cour de cassation', 'The doctrine of the Cour de cassation', 'The legislation of the Cour de cassation'], [0],
    X('*case law* refers to the body of court decisions.',
      'in English, *jurisprudence* usually means legal theory or philosophy of law. *Doctrine* means legal scholarship (or a legal principle). *Legislation* refers to statutes.',
      'keep the French name of the court in italics, or explain it: "the French Supreme Court for civil and criminal matters".')],
  ['A French student writes: "The contract was resiliated." What should he or she write instead?',
    ['The contract was terminated.', 'The contract was resigned.', 'The contract was revoked by the court.', 'The contract was resolved.'], [0],
    X('*to terminate* is the standard term for bringing a contract to an end.',
      '*resiliate* does not exist in standard English. *To resign* means to leave a job. *Revoked* is used for an offer or a licence, not for a contract ended by a party. *Resolved* means settled (a dispute) — a false friend of « résolu ».',
      '')],
  ['Which clause provides that the written contract supersedes all prior negotiations and agreements?',
    ['An entire agreement clause', 'A hardship clause', 'A severability clause', 'A force majeure clause'], [0],
    X('FR : clause d’intégralité.',
      'a *hardship clause* provides for renegotiation when circumstances change; a *severability clause* preserves the rest of the contract if one clause is invalid; a *force majeure clause* exempts a party in case of an event beyond its control.',
      '')],
  ['What is the correct translation of « garantie autonome à première demande »?',
    ['First demand guarantee (demand guarantee)', 'Guarantee of first instance', 'Autonomous caution', 'Letter of comfort'], [0],
    X('*demand guarantee* or *first demand guarantee* (also *independent guarantee*).',
      '*first instance* refers to courts. *caution* means prudence in English. A *letter of comfort* is a « lettre d’intention ».',
      '')],
  ['Which of the following sentences are correct and appropriate in a formal legal essay? (several answers)',
    ['"It is arguable that the clause was not validly incorporated."', '"On balance, the claim is likely to succeed."', '"The judge was totally wrong, obviously."', '"However, this interpretation is open to debate."'], [0, 1, 3],
    X('these sentences express a measured, precise opinion.',
      '"totally wrong, obviously" is too informal and categorical for an academic answer.',
      'use hedging expressions to show legal reasoning rather than personal opinion.')],
  ['How do you say « franchissement de seuil » in the context of listed companies?',
    ['Crossing of a (disclosure) threshold', 'Threshold jumping', 'Border crossing', 'Capital excess'], [0],
    X('*crossing of a threshold*, *disclosure of major holdings*.',
      'the other expressions are not used in financial law.',
      '')],
  ['"Actually, the court currently applies a stricter test." What does "actually" mean here?',
    ['In fact / in reality', 'At present', 'Possibly', 'Finally'], [0],
    X('*actually* = en réalité. *currently* = actuellement.',
      '*at present* would translate « actuellement ». *possibly* = éventuellement. *finally* or *eventually* = finalement.',
      '')],
]);

E.exo('question', 'question-en-dissertation', 'Essay in English: protecting the weaker party in business contracts', 'en-methode', 60,
`Write a structured answer in English (about 600 words).
**Topic**: *"Business contracts are concluded between professionals: the law should not protect either party." Discuss, with reference to French law and, where relevant, English law.*
Use the method of the "Writing toolkit" sheet: introduction with definition, issue and outline; two parts; measured conclusion.`,
[
  ['Expected outline', `**Introduction**: define a business contract (B2B); recall the principle of freedom of contract; contrast with consumer protection; state the issue: *should professionals be left to the law of the market, or does economic imbalance justify protection even between businesses?*; announce the outline.
- **I. The principle: freedom of contract between professionals** — A. Party autonomy and legal certainty (English law: no general duty of good faith, strict enforcement of clauses). B. The commercial justification: predictability, efficiency, international competitiveness of English law as a governing law.
- **II. The limits: protection of the economically weaker professional** — A. French general contract law: unfair terms in standard-form contracts (art. 1171 C. civ.), limitation clauses that deprive the essential obligation of its substance (art. 1170 C. civ.). B. French commercial law: significant imbalance (art. L. 442-1 C. com.), abrupt termination of established commercial relationships; English law also controls exclusion clauses (Unfair Contract Terms Act 1977, reasonableness test).
**Conclusion**: freedom remains the principle, but protection follows economic dependence rather than the label "professional".`],
  ['Model introduction', `"Business contracts are traditionally regarded as the realm of freedom of contract. Concluded between professionals who are presumed to be well informed and able to defend their interests, they seem to require no protective intervention by the law, unlike consumer contracts. The reality of commercial life, however, is more complex: a small supplier negotiating with a large retail group is rarely in a position to discuss the terms it is offered.
The question that arises is therefore whether the law should treat all professionals as equals, or whether economic imbalance justifies protecting the weaker party even in business-to-business relationships.
This essay will first examine the principle of freedom of contract between professionals, which both English and French law uphold (I), before turning to the limits that French law in particular has placed on this freedom in order to protect the economically weaker party (II)."`],
  ['Model paragraph and conclusion', `**Paragraph (II A)**: "French law no longer leaves professionals entirely free to determine the content of their contracts. Since the 2016 reform, Article 1171 of the Civil Code provides that, in a standard-form contract, any non-negotiable term which creates a significant imbalance between the rights and obligations of the parties is deemed not written. Admittedly, this rule applies only to standard-form contracts and does not allow the court to assess the adequacy of the price. Nevertheless, it shows that the legislator no longer assumes that every professional is able to negotiate. This approach contrasts with English law, which, apart from the reasonableness test applied to exclusion clauses under the Unfair Contract Terms Act 1977, generally gives effect to the terms agreed by commercial parties."
**Conclusion**: "In conclusion, the statement under discussion reflects the traditional view of commercial contracts, but it no longer fully describes the law. Freedom of contract remains the principle, and English law in particular remains faithful to it. French law, however, has developed targeted protections based not on the status of the parties but on their actual bargaining power. The better view is therefore that the law should not protect professionals as such, but should intervene where economic dependence deprives one party of any real ability to negotiate."`],
  ['Language checklist', `- Precise legal terms: *freedom of contract, standard-form contract, significant imbalance, exclusion clause, bargaining power*.
- Linking words: *however, admittedly, nevertheless, in conclusion*.
- Hedging: *the better view is, generally, apart from*.
- No contractions (*don’t, isn’t*), no informal words (*a lot of, big*).`],
], [['Clear structure (introduction, outline, two parts, conclusion)', 5], ['Accuracy of legal content and references', 5], ['Precision of legal vocabulary', 5], ['Correct, fluent and formal English', 5]]);
})();
