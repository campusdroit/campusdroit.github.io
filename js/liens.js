/* Reconnaît les articles et les décisions cités dans un texte, et les relie aux pages Articles et Jurisprudence. */
const Refs = (() => {
  const CODE = { civ: ['Code civil', /C\. ?civ\.|[Cc]ode civil/], com: ['Code de commerce', /C\. ?com\.|[Cc]ode de commerce/], cmf: ['Code monétaire et financier', /CMF|[Cc]ode monétaire et financier/], cpi: ['Code de la propriété intellectuelle', /CPI|[Cc]ode de la propriété intellectuelle/], cgi: ['Code général des impôts', /CGI|[Cc]ode général des impôts/], lpf: ['Livre des procédures fiscales', /LPF|[Ll]ivre des procédures fiscales/], ass: ['Code des assurances', /C\. ?ass(?:ur)?\.|[Cc]ode des assurances/], pen: ['Code pénal', /C\. ?pén\.|[Cc]ode pénal|CP\b/], cpp: ['Code de procédure pénale', /CPP|[Cc]ode de procédure pénale/], cpc: ['Code de procédure civile', /CPC\b|[Cc]ode de procédure civile/], cpce: ['Code des procédures civiles d’exécution', /CPCE|[Cc]ode des procédures civiles d[’']exécution/], cons: ['Code de la consommation', /C\. ?conso(?:m)?\.|[Cc]ode de la consommation/], trav: ['Code du travail', /C\. ?trav\.|[Cc]ode du travail/], b1b: ['Règlement Bruxelles I bis', /(?:du )?(?:[Rr]èglement |[Rr]ègl\. )?(?:Bruxelles I bis|\(UE\) n[°o] ?1215\/2012|n[°o] ?1215\/2012)/], ins: ['Règlement insolvabilité', /(?:du )?(?:[Rr]èglement |[Rr]ègl\. )?(?:\(UE\) )?(?:n[°o] ?)?2015\/848|(?:du )?[Rr]èglement [Ii]nsolvabilité/], r1: ['Règlement Rome I', /(?:du )?(?:[Rr]èglement )?Rome I\b(?! ?I)/], r2: ['Règlement Rome II', /(?:du )?(?:[Rr]èglement )?Rome II\b/] };
  const DEF = { suretes: ['civ', 'com'], 'suretes-approfondi': ['civ', 'com'], 'dip-1': ['b1b', ''], 'dip-approfondi-1': ['b1b', ''], 'propriete-industrielle': ['cpi', 'cpi'], 'pi-internationale': ['', 'cpi'], assurances: ['', 'ass'], 'fiscal-1': ['cgi', 'lpf'], 'fiscal-approfondi-1': ['cgi', 'lpf'], comptabilite: ['cgi', 'lpf'], 'penal-affaires': ['pen', 'com'], 'marches-financiers': ['', 'cmf'] };
  const NUM = String.raw`(?:[LRDA]\.?[  ]?(?:\*[  ]?)?)?\d{1,4}(?:[-‑]\d{1,3}){0,4}(?![°\d])(?:[  -](?:bis|ter|quater|quinquies|sexies|septies|octies)\b)?(?:[  ](?!CP|I|V)[A-Z]{1,2}(?:[  ](?:bis|ter|quater))?(?![\wà-ÿ.’']))?`;
  const CD_ = Object.values(CODE).map(c => c[1].source).join('|');
  const PRE = new RegExp(String.raw`(?:(${CD_}),? ?)?\b(?:[Aa]rticles?|[Aa]rt\.)[  ]*(${NUM}(?:(?:[  ]?§[  ]?\d+|[  ]?\d?[a-z]\)|, al\. \d| al\. \d|, [IVX]+(?= |,|\)|$)|[  ]et s\.)?(?:,[  ]|[  ](?:et|à|ou)[  ])(?:(?:art\.|l[’']article)[  ])?${NUM})*)((?:[^.;:()]{0,28}?)(${CD_}))?|\b([LRD]\.[  ]?\d{3}[-‑]\d{1,3}(?:[-‑]\d{1,3})*)((?:,[  ][IVX]+)?[  ](${CD_}))?`, 'g');
  const quel = s => s && (Object.entries(CODE).find(([, c]) => new RegExp('^(?:' + c[1].source + ')$').test(s.trim())) || [])[0];
  const norm = n => n.replace(/[.  *]/g, m => m === '.' || m === '*' ? '' : ' ').replace(/‑/g, '-').replace(/^([LRDA])\s+/, '$1').trim();
  const idArt = (c, n) => c + '-' + norm(n).toLowerCase().replace(/ /g, '_');
  /* Renvoie [début, fin, code, numéro] pour chaque article du texte. */
  const articles = (t, mat) => {
    const r = []; let m; PRE.lastIndex = 0; const d = DEF[mat] || ['', ''];
    while ((m = PRE.exec(t))) {
      if (/ancien(?:ne)?s? (?:l[’'])?$/i.test(t.slice(Math.max(0, m.index - 12), m.index)) || /^.{0,12}, devenu/.test(t.slice(m.index + m[0].length - 1))) continue;
      const autre = !m[1] && !m[4] && !m[7] && (/ancien(?:ne|s)?s? (?:l[’'])?$/i.test(t.slice(Math.max(0, m.index - 12), m.index)) || /^[^;.]{0,30}?(CEDH|TFUE|[Cc]ode du patrimoine|santé|Constitution|DDHC|ancien|CBE|CUP|ADPIC|RMUE|RDMC|Lugano|MAR\b|de la directive|de l[’']ordonnance|, loi|de la loi|du traité|de la [Cc]onvention|de l[’']accord|du règlement général|du RG)/.test(t.slice(m.index + m[0].length)));
      const liste = m[2] || m[5], exp = quel(m[1]) || quel(m[4]) || quel(m[7]), o = m.index + m[0].indexOf(liste); let x; const N = new RegExp(NUM, 'g');
      while ((x = N.exec(liste))) {
        if (/[§(] ?$/.test(liste.slice(0, x.index)) || /al\. $/.test(liste.slice(0, x.index))) continue;
        let n = norm(x[0]), c = exp || (/^[LRDA]/.test(n) ? d[1] : d[0]);
        if (!exp) {
          if (c === 'cmf' && /^[LR](22[0-9]|23[0-9]|210|22-10)-/.test(n)) c = 'com';
          if (c === 'b1b' && /^1[45]$/.test(n) && liste.length < 9) c = 'civ';
          if (c === 'civ' && /^L/.test(n)) c = 'com';
          if (c === 'com' && /^L313-/.test(n)) c = 'cmf';
        }
        if (!c || autre || (c === 'cgi' && x.index && /^[1-9]$/.test(n))) continue;
        if (c === 'b1b' || c === 'ins') n = n.replace(/-\d.*$/, ''); r.push([o + x.index, o + x.index + x[0].length, c, n]);
      }
    }
    return r;
  };
  const sans = t => String(t || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
  const cle = r => { r = sans(r); const n = r.match(/\d{2}[-‑]\d{2}\.\d{3}|[CT][-‑]\d+\/\d+/); return (n ? n[0] : r.toLowerCase()).replace(/‑/g, '-'); };
  const slug = r => cle(r).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').toLowerCase();
  return { CODE, articles, idArt, norm, sans, cle, slug };
})();
