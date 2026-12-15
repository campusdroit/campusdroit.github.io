/* Abréviations des fiches et des exercices : à l’affichage, la première occurrence de chaque abréviation est écrite en entier
   (ex. « CPI (Code de la propriété intellectuelle) », « art. » → « article »), dans chaque section dépliable et dans le reste de la page.
   Les fichiers de contenu ne sont pas modifiés. Seules les abréviations dont le sens est certain dans les cours figurent ici :
   les noms propres (sociétés, parties) et les sigles ambigus sont laissés tels quels. */
const Abrev = (() => {
  const L = '(?<![\\p{L}\\d/.-])', R = '(?![\\p{L}\\d/-])';
  const S = {
    AMF: 'Autorité des marchés financiers', CPI: 'Code de la propriété intellectuelle', CGI: 'Code général des impôts',
    CJUE: 'Cour de justice de l’Union européenne', CJCE: 'Cour de justice des Communautés européennes', CMF: 'Code monétaire et financier',
    UE: 'Union européenne', CEE: 'Communauté économique européenne', IS: 'impôt sur les sociétés', IR: 'impôt sur le revenu', TD: 'travaux dirigés', CM: 'cours magistral',
    CPC: 'Code de procédure civile', CPP: 'Code de procédure pénale', CP: 'Code pénal', LPF: 'Livre des procédures fiscales',
    INPI: 'Institut national de la propriété industrielle', EUIPO: 'Office de l’Union européenne pour la propriété intellectuelle',
    OHMI: 'Office de l’harmonisation dans le marché intérieur', BIC: 'bénéfices industriels et commerciaux', BNC: 'bénéfices non commerciaux',
    SARL: 'société à responsabilité limitée', EURL: 'entreprise unipersonnelle à responsabilité limitée', SA: 'société anonyme',
    SAS: 'société par actions simplifiée', SASU: 'société par actions simplifiée unipersonnelle', SNC: 'société en nom collectif', SCI: 'société civile immobilière',
    JP: 'jurisprudence', ADPIC: 'accord sur les aspects des droits de propriété intellectuelle qui touchent au commerce', DIP: 'droit international privé',
    ACPR: 'Autorité de contrôle prudentiel et de résolution', TVA: 'taxe sur la valeur ajoutée', OEB: 'Office européen des brevets',
    PSI: 'prestataire de services d’investissement', CUP: 'Convention d’Union de Paris', CJIP: 'convention judiciaire d’intérêt public',
    ESFP: 'examen contradictoire de la situation fiscale personnelle', TJ: 'tribunal judiciaire', TGI: 'tribunal de grande instance',
    OMC: 'Organisation mondiale du commerce', ORD: 'Organe de règlement des différends', AEMF: 'Autorité européenne des marchés financiers', ESMA: 'Autorité européenne des marchés financiers',
    CCP: 'certificat complémentaire de protection', CBE: 'Convention sur le brevet européen', DMF: 'droit des marchés financiers',
    PACTE: 'plan d’action pour la croissance et la transformation des entreprises', RGAMF: 'règlement général de l’Autorité des marchés financiers',
    TUE: 'traité sur l’Union européenne', TFUE: 'traité sur le fonctionnement de l’Union européenne',
    OTF: 'système organisé de négociation', MTF: 'système multilatéral de négociation', OMPI: 'Organisation mondiale de la propriété intellectuelle',
    QPC: 'question prioritaire de constitutionnalité', FIA: 'fonds d’investissement alternatif', FEC: 'fichier des écritures comptables',
    PCT: 'traité de coopération en matière de brevets', OCVV: 'Office communautaire des variétés végétales', UPOV: 'Union internationale pour la protection des obtentions végétales',
    JIRS: 'juridictions interrégionales spécialisées', PNF: 'parquet national financier', MIF: 'marchés d’instruments financiers', MiFIR: 'règlement sur les marchés d’instruments financiers',
    IFI: 'impôt sur la fortune immobilière', AMM: 'autorisation de mise sur le marché', USPTO: 'Office américain des brevets et des marques',
    PME: 'petites et moyennes entreprises', PACS: 'pacte civil de solidarité', OPA: 'offre publique d’achat', OPE: 'offre publique d’échange',
    JLD: 'juge des libertés et de la détention', COMI: 'centre des intérêts principaux', OPCVM: 'organisme de placement collectif en valeurs mobilières',
    IGP: 'indication géographique protégée', AOP: 'appellation d’origine protégée', EEE: 'Espace économique européen', LPS: 'libre prestation de services',
    JUB: 'juridiction unifiée du brevet', AIA: 'America Invents Act, loi américaine de 2011 sur les brevets', PID: 'propriété industrielle', PI: 'propriété intellectuelle',
    DNVSF: 'Direction nationale de vérification de situations fiscales', DVNI: 'Direction des vérifications nationales et internationales',
    TRACFIN: 'Traitement du renseignement et action contre les circuits financiers clandestins', CNIL: 'Commission nationale de l’informatique et des libertés',
    ONU: 'Organisation des Nations unies', CAA: 'cour administrative d’appel', BOPI: 'Bulletin officiel de la propriété industrielle',
    RCS: 'registre du commerce et des sociétés', DUDH: 'Déclaration universelle des droits de l’homme', DDHC: 'Déclaration des droits de l’homme et du citoyen',
    MUE: 'marque de l’Union européenne', OPJ: 'officier de police judiciaire', AFA: 'Agence française anticorruption', COB: 'Commission des opérations de bourse',
    DGCCRF: 'Direction générale de la concurrence, de la consommation et de la répression des fraudes', DGDDI: 'Direction générale des douanes et droits indirects',
    OTAN: 'Organisation du traité de l’Atlantique Nord', FMI: 'Fonds monétaire international', RSE: 'responsabilité sociétale des entreprises', PCG: 'plan comptable général',
    EM: 'État membre',
  };
  const cass = 'de la Cour de cassation';
  /* [motif, forme complète, remplacer ?] : par défaut, la forme complète est ajoutée entre parenthèses. */
  const D = [
    ...Object.entries(S).map(([k, v]) => [L + k + R, v]),
    [L + 'CE(?=,)', 'Conseil d’État'],
    [L + 'CEDH' + R, (m, av) => /art\.?\s*[\d]+[^.;]{0,12}$|article\s*\d+[^.;]{0,12}$|Convention/i.test(av) ? 'Convention européenne des droits de l’homme' : 'Cour européenne des droits de l’homme'],
    [L + 'CA(?=,| [A-ZÉ][a-zé])', 'cour d’appel'],
    [L + 'C\\. civ\\.', 'Code civil'], [L + 'C\\. com\\.', 'Code de commerce'], [L + 'C\\. assur\\.', 'Code des assurances'],
    [L + 'C\\. pén\\.', 'Code pénal'], [L + 'C\\. conso\\.', 'Code de la consommation'],
    [L + 'Cass\\. com\\.', 'Cour de cassation, chambre commerciale'], [L + 'Cass\\. crim\\.', 'Cour de cassation, chambre criminelle'],
    [L + 'Cass\\. civ\\.', 'Cour de cassation, chambre civile'], [L + 'Cass\\. soc\\.', 'Cour de cassation, chambre sociale'],
    [L + 'Cass\\.(?! ?(com|crim|civ|soc)\\.)', 'Cour de cassation'],
    [L + 'Com\\.(?=,)', 'chambre commerciale ' + cass], [L + 'Crim\\.(?=,)', 'chambre criminelle ' + cass], [L + 'Soc\\.(?=,)', 'chambre sociale ' + cass],
    [L + 'Civ\\. ?1re', 'première chambre civile ' + cass], [L + 'Civ\\. ?2e', 'deuxième chambre civile ' + cass], [L + 'Civ\\. ?3e', 'troisième chambre civile ' + cass],
    [L + 'Ch\\. mixte', 'chambre mixte ' + cass], [L + 'Ass\\. plén\\.', 'Assemblée plénière ' + cass], [L + 'Cons\\. const\\.', 'Conseil constitutionnel'],
    [L + '([Aa])rt\\.(?= ?([LRD]\\.? ?)?\\d| ?$)', (m, av, g) => g[1] + 'rticle', 1],
    [L + 'al\\.(?= ?\\d| ?$)', 'alinéa', 1],
    [L + 'et s\\.(?![\\p{L}])', 'et suivants', 1],
  ].map(([m, x, r]) => [new RegExp(m.replace(/ /g, '[ \\u00a0\\u202f]'), 'u'), x, r]); // espaces insécables comprises
  const norm = s => s.toLowerCase().replace(/[’']/g, '’');
  const EXCLU = 'script,style,textarea,input,select,option,code,h1,summary,nav,.chip,.puce,[contenteditable],[data-sans-abrev]';

  function texte(zone) {
    const t = [], w = document.createTreeWalker(zone, NodeFilter.SHOW_TEXT, {
      acceptNode: n => { const p = n.parentElement, d = p.closest('details'); return !n.data.trim() || p.closest(EXCLU) || (zone.id !== 'qcm' && zone.id !== 'flash' && p.closest('#qcm, #flash')) || (zone.matches('details') ? d !== zone : d && zone.contains(d)) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT; },
    });
    while (w.nextNode()) t.push(w.currentNode);
    return t;
  }
  function developperZone(zone) {
    const noeuds = texte(zone); if (!noeuds.length) return;
    const tout = norm(noeuds.map(n => n.data).join(' ')); // les QCM et cartes mémo sont traités à part (remplirExo dans app.js)
    for (const [re, x, remplacer] of D) {
      for (const n of noeuds) {
        const m = re.exec(n.data); if (!m) continue;
        const av = n.data.slice(0, m.index), ap = n.data.slice(m.index + m[0].length);
        const plein = typeof x === 'function' ? x(m[0], av, m) : x, a = norm(m[0]), p = norm(plein);
        if (remplacer) n.data = av + plein + ap;
        else if (!tout.includes(p + ' (' + a) && !tout.includes(a + ' (' + p)) n.data = av + m[0] + ' (' + plein + ')' + ap; // sinon déjà défini dans le texte
        break;
      }
    }
  }
  /* zone : le contenu affiché (#vue). Chaque section dépliable reçoit ses propres formes complètes. */
  function developper(zone = document.getElementById('vue')) {
    if (!zone) return;
    developperZone(zone); zone.querySelectorAll('details').forEach(developperZone);
  }
  return { developper };
})();
