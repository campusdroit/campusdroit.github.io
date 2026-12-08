/* Fiche automatique : transforme le texte d’un cours importé en fiche de révision, au format des fiches du site.
   Règle absolue : tout vient du cours. Le moteur lit le plan, classe les passages (définitions, principes, articles,
   décisions, conditions, exceptions, exemples), retire les répétitions et les phrases sans apport, et met en forme.
   Il ne reformule pas et n’ajoute rien. Ce qui paraît douteux est signalé dans « Points à vérifier », jamais corrigé. */
const FicheAuto = (() => {
  /* ---------- Repérage des références ---------- */
  const MOIS = { janv: 1, janvier: 1, fevr: 2, fevrier: 2, févr: 2, février: 2, mars: 3, avr: 4, avril: 4, mai: 5, juin: 6, juil: 7, juillet: 7, août: 8, aout: 8, sept: 9, septembre: 9, oct: 10, octobre: 10, nov: 11, novembre: 11, dec: 12, déc: 12, décembre: 12, decembre: 12 };
  const RMOIS = 'janv(?:ier|\\.)?|f[ée]vr(?:ier|\\.)?|mars|avr(?:il|\\.)?|mai|juin|juil(?:let|\\.)?|ao[ûu]t|sept(?:embre|\\.)?|oct(?:obre|\\.)?|nov(?:embre|\\.)?|d[ée]c(?:embre|\\.)?';
  const RDATE = new RegExp(`(\\d{1,2})(?:er|re)?\\s+(${RMOIS})\\s+(\\d{4})|(\\d{1,2})[/.](\\d{1,2})[/.](\\d{4})`, 'i');
  const RJUR = /(?<![\wÀ-ÿ])(?:Cass(?:ation)?\.?(?:,?\s?(?:civ|com|soc|crim)\.?)?|Cour de cassation|C\.\s?cass\.|\d(?:re|e|ère|ème)\s?civ\.?|Civ\.?|Com\.?|Soc\.?|Crim\.?|Ch\.?\s?mixte|Chambre (?:civile|commerciale|sociale|criminelle|mixte)|Ass\.?\s?plén\.?|Assemblée plénière|Conseil d['’]État|Cons\.?\s?const\.?|Conseil constitutionnel|CJCE|CJUE|TPICE|Cour EDH|CEDH|Cour de justice(?: de l['’]Union européenne| des Communautés européennes)?|CE|CA|Cour d['’]appel(?: de [A-ZÀ-Ý][\wÀ-ÿ-]+)?|TGI|TJ|T\.\s?com\.?)(?![\wÀ-ÿ])/g;
  const RART = /(?<![\wÀ-ÿ])(?:[Aa]rt(?:icle)?s?\.?\s?)((?:[LRDA]\.?\s?)?\d+(?:[-‑–]\d+)*(?:\s?(?:bis|ter|quater))?(?:\s?,?\s?(?:al(?:inéa|\.)\s?\d+|§\s?\d+|\d+°))?)(?:\s*(?:,|et|à)\s*(?:[LRD]\.?\s?)?\d+(?:[-‑–]\d+)*(?:\s?(?:bis|ter))?)*(?:\s+(?:du\s+|de la\s+|de l['’]\s?)?(?:(?:nouveau\s+)?[Cc]ode\s+(?:civil|de commerce|pénal|des assurances|de procédure civile|de la propriété intellectuelle|monétaire et financier|général des impôts|du travail|de la consommation|des procédures civiles d['’]exécution|de procédure pénale|de l['’]environnement|de la sécurité sociale|de la construction et de l['’]habitation|rural)|C\.\s?(?:civ|com|pén|ass|consom|trav|PI|mon\.\s?fin|pr\.\s?civ)\.?|CPC|CPI|CMF|CGI|LPF|CPP|CSS|TFUE|TUE|Conv\.\s?EDH|règlement(?: \(?(?:UE|CE)\)?)?(?: n°\s?[\d/]+)?|Bruxelles I bis|Rome I|Rome II|de la loi(?: n°\s?[\d-]+)?(?: du \d{1,2} \S+ \d{4})?|de l['’]ordonnance(?: n°\s?[\d-]+)?(?: du \d{1,2} \S+ \d{4})?|de la directive(?: n°\s?[\d/]+)?|du décret(?: n°\s?[\d-]+)?))?/g;
  const CODES = [[/code civil|c\.\s?civ/i, 'C. civ.'], [/code de commerce|c\.\s?com/i, 'C. com.'], [/code des assurances|c\.\s?ass/i, 'C. assur.'], [/procédure civile|cpc|pr\.\s?civ/i, 'CPC'], [/propriété intellectuelle|cpi|c\.\s?pi/i, 'CPI'], [/monétaire|cmf|mon\.\s?fin/i, 'CMF'], [/impôts|cgi/i, 'CGI'], [/code pénal|c\.\s?pén/i, 'C. pén.'], [/procédure pénale|cpp/i, 'CPP'], [/travail|trav/i, 'C. trav.'], [/consommation|consom/i, 'C. consom.'], [/tfue/i, 'TFUE'], [/\btue\b/i, 'TUE'], [/sécurité sociale|css/i, 'CSS'], [/lpf/i, 'LPF']];
  const RART1 = new RegExp(RART.source), RJUR1 = new RegExp(RJUR.source);
  const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, ' ').trim();
  const mots = s => (s.match(/[\wÀ-ÿ'’-]+/g) || []).length;

  function decisions(t) { // décisions citées : juridiction + date, puis numéro, affaire ou nom
    const r = []; RJUR.lastIndex = 0; let m;
    while ((m = RJUR.exec(t))) {
      const avant = t.slice(Math.max(0, m.index - 18), m.index);
      if (/(règlement|directive|décision|traité|\()\s*$/i.test(avant) || /^(CE|CA)$/.test(m[0]) && /[(]\s*$/.test(avant)) continue;
      const f = t.slice(m.index, m.index + 120), d = f.match(RDATE); if (!d || d.index > 85 || /[;]|\.\s+[A-ZÀ-Ý][a-zà-ÿ]{2,}/.test(f.slice(m[0].length, d.index))) continue;
      let fin = m.index + d.index + d[0].length;
      for (let k = 0; k < 3; k++) {
        const x = t.slice(fin).match(/^(?:\s*,?\s*(?:n°|no\.?|pourvoi n°)\s?[\dA-Z][\d\-–.,/ ]{3,24}\d|\s*,\s*(?:[Aa]ff(?:aire|\.)\s?)?C\s?[-–.]\s?\d+\/\d+|\s*,\s*[Aa]ff(?:aire|\.)\s?[^,;.)\n]{2,40}|\s*,\s*\d{2}-\d{2}\.\d{3}|\s*,\s*(?:Bull\.?|publié)[^,;)\n]{2,30}|\s*,\s*(?:(?:Sté|Société|Dame|Époux|Epoux|Consorts|SA|SAS|SARL)\s)?[A-ZÀ-Ý][\wÀ-ÿ'’.-]+(?:\s(?:c\.|et|contre|vs?\.?|[A-ZÀ-Ý][\wÀ-ÿ'’.-]+|de|du|des|la|le|d['’]\S+)){0,5})/);
        if (!x) break; fin += x[0].length;
      }
      const ref = t.slice(m.index, fin).replace(/\s+/g, ' ').replace(/[\s,]+$/, '').trim();
      const j = d[2] ? MOIS[norm(d[2]).replace('.', '')] || MOIS[norm(d[2]).slice(0, 4)] : +d[5], jour = +(d[1] || d[4]), an = +(d[3] || d[6]);
      r.push({ ref, i: m.index, fin, jur: norm(m[0]).replace(/[.\s]/g, ''), jour, mois: j, an, num: (ref.match(/\d{2}[-–]\d{2}[.,]?\d{3}|C[-–]\s?\d+\/\d+|\d+\/\d{2}/) || [''])[0].replace(/[–\s]/g, '-') });
      RJUR.lastIndex = fin;
    }
    return r;
  }
  function articles(t) {
    const r = []; RART.lastIndex = 0; let m;
    while ((m = RART.exec(t))) {
      const code = (CODES.find(([re]) => re.test(m[0].slice(m[0].indexOf(m[1]) + m[1].length))) || [, ''])[1];
      const nom = (m[0].match(/règlement[^,;]*|Bruxelles I bis|Rome I{1,2}|loi[^,;]*|ordonnance[^,;]*|directive[^,;]*|décret[^,;]*/i) || [''])[0];
      r.push({ ref: m[0].replace(/\s+/g, ' ').trim(), i: m.index, fin: m.index + m[0].length, num: m[1].replace(/\s/g, '').replace(/[‑–]/g, '-').replace(/,?al(inéa|\.)/i, ' al. '), code: code || nom.trim() });
    }
    return r;
  }

  /* ---------- Phrases ---------- */
  const ABR = /\b(art|arts|al|cass|civ|com|soc|crim|ass|plén|ch|aff|cons|const|req|bull|jur|obs|note|n|p|pp|v|cf|ex|ibid|op|cit|éd|vol|chap|sect|req|janv|févr|fevr|avr|juil|sept|oct|nov|déc|dec|M|MM|Mme|Me|Dr|St|Sté|C|L|R|D|J|Gaz|Pal|Rev|RTD|JCP|LGDJ|PUF|Dalloz|D|Defrénois|RGDA|cass|e\.g|i\.e|etc)\.$/i;
  function phrases(p) {
    const o = []; let cur = '';
    p.split(/(?<=[.!?…])\s+(?=[«"(A-ZÀ-Ý0-9])/).forEach(x => { cur = cur ? cur + ' ' + x : x; const der = cur.split(/\s+/).pop(); if (ABR.test(der) || /\b[A-Z]\.$/.test(der) || /\bn°$/.test(der)) return; o.push(cur); cur = ''; });
    if (cur) o.push(cur); return o.map(x => x.trim()).filter(Boolean);
  }
  const RIEN = [/^(?:nous|on)\s+(?:allons|va|verra|verrons|étudiera|étudierons|aborderons|abordera|examinerons|examinera|analyserons|traiterons)\b/i, /^(?:voyons|passons|abordons|intéressons-nous|commençons|terminons|venons-en)\b/i, /^(?:dans|en)\s+(?:un|une)?\s*(?:premier|première|second|seconde|deuxième|dernier|dernière)\s+(?:temps|partie)\b.*\b(?:nous|on)\b/i, /\((?:I|II|III|A|B)\)\s*(?:,|puis|et|avant)\b.*\((?:I|II|III|A|B)\)/];
  const PREFIXE = /^(?:il\s+(?:convient|faut|est\s+(?:important|intéressant|utile|nécessaire))\s+de\s+(?:noter|souligner|rappeler|préciser|relever|remarquer|observer)\s+que|notons\s+que|rappelons\s+que|soulignons\s+que|précisons\s+que|remarquons\s+que|on\s+(?:peut|doit)\s+(?:noter|remarquer|relever|souligner|observer)\s+que|en\s+effet,|par\s+ailleurs,|en\s+outre,|de\s+plus,|d[’']ailleurs,|il\s+est\s+à\s+noter\s+que)\s+/i;
  const sansRien = s => { const x = s.replace(PREFIXE, ''); return x === s ? s : x.charAt(0).toUpperCase() + x.slice(1); };
  const inutile = s => mots(s) < 30 && !RART1.test(s) && !/\d{4}/.test(s) && RIEN.some(re => re.test(s));
  const DEF = /^(?:(?:L[ea]s?|Une?|Des)\s+|L['’]\s?)?([^,.;:()]{3,70}?)\s+(?:est|sont|désigne|désignent|se définit comme|se définissent comme|s['’]entend(?:ent)? (?:de|comme)|consiste(?:nt)? (?:en|à)|correspond(?:ent)? à|constitue(?:nt)?)\s+(?=(?:un|une|le|la|l['’]|les|des|celui|celle|ceux|ce qui|toute?|l'ensemble)\b)/i;
  const sujetOk = m => mots(m) <= 8 && !/^(?:[-–•]|(?:principe|solution|question|problème|idée|but|objectif|enjeu|raison|suite|reste)$|quel|quelle|tel|telle|souvent|parfois|ainsi|donc|aussi|en |dans |pour |par |sur |avec )/i.test(m) && !/\d|^(?:l['’]|les? |la )?(?:article|loi|texte|arrêt|cour|décret|ordonnance)\b/i.test(m) && !/^(?:il|elle|ils|elles|ce|cela|ça|on|qui|où|cette|cet|ces|son|sa|ses|leur|leurs|tout|rien|celui|celle|c['’])\b/i.test(m);
  const PRINCIPE = /^(?:en\s+principe|par\s+principe|principe\s*:|le\s+principe\s+(?:est|veut|selon\s+lequel)|la\s+règle\s+(?:est|veut|selon\s+laquelle)|à\s+retenir\s*:|important\s*:|attention\s*:)/i;
  const LIEN = /\b(?:toutefois|par exception|à titre exceptionnel|sauf (?:si|exception|clause|stipulation|convention|disposition)?|néanmoins|cependant|en revanche|à condition (?:que|de)|sous réserve (?:que|de|d['’])|à la condition|à peine de|il faut que|en principe|par principe|à défaut|lorsque|dès lors que)\b/gi;
  const PIEGE = /\b(?:attention|ne pas confondre|à ne pas confondre|il ne faut pas|on ne doit pas|piège|erreur (?:fréquente|classique|à éviter)|contrairement à ce que|à distinguer de|ne doit pas être confondu)/i;
  const NORMATIF = /\b(?:vu\s+l|il\s+(?:incombe|appartient|résulte|s['’]ensuit|en\s+résulte)|doit|doivent|ne\s+(?:peut|peuvent|saurait|sauraient)|est\s+tenu|sont\s+tenus|constitue|s['’]entend|au\s+sens\s+de|en\s+application|selon\s+lequel|selon\s+laquelle|seul[es]?\s|dès\s+lors\s+que|à\s+condition)\b/i;
  const PARTIES = /\b(?:X\.\.\.|Y\.\.\.|Z\.\.\.|époux|consorts|M\.\s[A-Z]|Mme\s|la\s+cour\s+d['’]appel|l['’]arrêt\s+(?:attaqué|retient|relève)|qu['’]en\s+statuant\s+ainsi|le\s+moyen|la\s+société\s+[A-Z]|les\s+premiers\s+juges)\b/i;
  const CITATION = /\b(?:attendu\s+que|considérant\s+que|par\s+ces\s+motifs|casse\s+et\s+annule|rejette\s+le\s+pourvoi|vu\s+l['’]article)\b/i;

  /* ---------- Lecture du plan ---------- */
  const RANGS = [[/^(?:(?:première|deuxième|troisième|seconde|dernière)\s+partie|partie\s+(?:\d+|[IVX]+|première|deuxième|une|deux))\b/i, 1], [/^titre\s+(?:\d+|[IVX]+|premier|préliminaire|second)\b/i, 2], [/^(?:chapitre|chap\.|leçon|séance|thème|module)(?=[\s.:\d])/i, 3], [/^section\b/i, 4], [/^(?:sous-section|§)/i, 5], [/^[IVX]{1,5}\s?[.)–-]/, 6], [/^[A-H]\s?[.)–-]\s/, 7], [/^\d{1,2}\s?[.)°–-]\s?(?!\d)/, 8], [/^[a-h]\s?[.)–-]\s/, 9]];
  function lignes(texte) {
    return texte.replace(/\r/g, '').split('\n').map(x => x.trim()).filter(Boolean).map(x => {
      const h = x.match(/^(#{1,6})\s+(.+)/); if (h) { const t = h[2].replace(/\*\*/g, '').trim(); const rg = (RANGS.find(([re]) => re.test(t)) || [, 0])[1]; if (rg >= 8 && (/\?$/.test(t) || mots(t) > 16)) return { k: 'p', t: h[2].trim() }; return { k: 'h', d: h[1].length, t, r: rg }; }
      if (/^\|.*\|$/.test(x)) return { k: 'tr', c: x.slice(1, -1).split('|').map(c => c.trim()) };
      const n = x.match(/^(\d{1,2}|[a-h])\s?[.)]\s+(.+)/); if (n && n[2].length < 600) return { k: 'li', num: true, t: n[2] };
      if (/^[-•●▪◦‣·➢➔→–—]\s+/.test(x)) return { k: 'li', t: x.replace(/^\S+\s+/, '') };
      return { k: 'p', t: x };
    });
  }
  const meme = (a, b) => { const p = norm(a), q = norm(b); return p === q || Math.min(p.length, q.length) >= 24 && (p.startsWith(q) || q.startsWith(p)); };
  function arbre(ls) {
    const racine = { t: '', l: [], f: [], r: 0, d: 0, m: true }, pile = [racine];
    ls.forEach(x => {
      if (x.k !== 'h') return pile.at(-1).l.push(x);
      const n = norm(x.t), deja = pile.find(y => y !== racine && meme(y.t, x.t));
      if (deja) { while (pile.at(-1) !== deja) pile.pop(); return; } // titre répété d’une diapositive à l’autre
      if (x.r) while (pile.length > 1 && (pile.at(-1).r >= x.r || !pile.at(-1).m && pile.at(-1).d >= x.d)) pile.pop();
      else while (pile.length > 1 && (pile.at(-1).d > x.d || !pile.at(-1).m && pile.at(-1).d >= x.d)) pile.pop();
      const parent = pile.at(-1), soeur = parent.f.at(-1);
      if (soeur && meme(soeur.t, x.t)) { pile.push(soeur); return; }
      const nd = { t: x.t, d: x.d, m: !!x.r, r: x.r || parent.r + 0.5, l: [], f: [] }; parent.f.push(nd); pile.push(nd);
    });
    return racine;
  }
  const motsNoeud = n => n.l.reduce((s, x) => s + mots(x.t || (x.c || []).join(' ')), 0) + n.f.reduce((s, y) => s + motsNoeud(y), 0);

  /* ---------- Mise en forme d’un passage ---------- */
  const vus = new Set();
  function enrichir(s) { // échappe le texte et met en évidence articles, décisions, conditions et exceptions
    const z = []; [...decisions(s), ...articles(s)].forEach(x => z.push([x.i, x.fin])); LIEN.lastIndex = 0; let m; while ((m = LIEN.exec(s))) z.push([m.index, m.index + m[0].length]);
    z.sort((a, b) => a[0] - b[0]); const u = []; z.forEach(x => { if (u.length && x[0] < u.at(-1)[1]) u.at(-1)[1] = Math.max(u.at(-1)[1], x[1]); else u.push([...x]); });
    let o = '', k = 0; u.forEach(([a, b]) => { o += md(s.slice(k, a)) + '<strong>' + md(s.slice(a, b)).replace(/<\/?strong>/g, '') + '</strong>'; k = b; }); return o + md(s.slice(k));
  }
  const md = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/(^|[^*\w])\*([^*\n]{2,90})\*(?!\*)/g, '$1<em>$2</em>').replace(/\*/g, ''); // reste d’un gras ou d’un italique coupé
  const REDITE = /^(?:autrement dit|en d['’]autres termes|c['’]est-à-dire|cela (?:signifie|veut dire)|ce qui (?:signifie|veut dire)|en somme|bref|en résumé|pour résumer|on (?:comprend|voit|constate) (?:donc |bien |ainsi |alors )?(?:que|ici|là|bien)|comme (?:on l['’]a|nous l['’]avons|il a été|indiqué|évoqué|vu|dit)|je (?:rappelle|répète)|encore une fois|on l['’]a (?:vu|dit))\b/i;
  const LIEN1 = new RegExp(LIEN.source, 'i');
  const protege = s => RART1.test(s) || RJUR1.test(s) && RDATE.test(s) || DEF.test(s) || PRINCIPE.test(s) || (NORMATIF.test(s) || LIEN1.test(s)) && mots(s) <= 50 || PIEGE.test(s) || /\*\*/.test(s) || /«/.test(s) && mots(s) < 40;
  function condenser(P, puce = []) { // P : phrases de chaque paragraphe ou puce d’une partie. Garde ce qui porte une règle, allège les explications (fiche ≈ 50 à 70 % du cours)
    P = P.map(l => l && l.filter(s => !(REDITE.test(s) && !RART1.test(s) && !RJUR1.test(s))));
    const all = []; P.forEach((l, j) => l && l.forEach((s, k) => all.push({ s, j, k, g: protege(s) || k === 0 && (puce[j] ? mots(s) < 30 : l.length === 1 && mots(s) < 25) })));
    if (all.length < 4) return P;
    if (all[0]) all[0].g = true;
    const total = all.reduce((t, x) => t + mots(x.s), 0); let n = all.reduce((t, x) => t + (x.g ? mots(x.s) : 0), 0);
    all.filter(x => !x.g && !/\?$/.test(x.s)).sort((a, b) => (a.k - b.k) || (mots(a.s) - mots(b.s))).forEach(x => { if (n < total * .55) { x.g = true; n += mots(x.s); } });
    return P.map((l, j) => l && l.filter((_, k) => all.find(x => x.j === j && x.k === k).g));
  }
  function nettoyer(p) { // phrases sans apport retirées, répétitions supprimées
    return phrases(p).map(sansRien).filter(s => { if (inutile(s)) return false; const k = norm(s); if (mots(s) >= 8) { if (vus.has(k)) return false; vus.add(k); } return true; });
  }
  function citation(p) { // longue citation d’arrêt : le principe d’abord, le reste dans « citation complète »
    const l = p.split(/(?<=;)\s+|(?<=[.!?])\s+(?=[«"A-ZÀ-Ý])/).map(x => x.trim()).filter(Boolean), g = l.filter(x => NORMATIF.test(x) && !PARTIES.test(x));
    return (g.length ? `<p><em>${g.map(enrichir).join(' […] ')}</em></p>` : '') + `<details class="complet"><summary>${g.length ? 'Citation complète dans le cours' : 'Extrait de décision cité dans le cours'}</summary><p>${md(p)}</p></details>`;
  }
  function paragraphe(t, ps) {
    if (CITATION.test(t) && mots(t) > 60) return citation(t);
    ps ||= nettoyer(t); if (!ps.length) return '';
    let h = '', g = [];
    const flush = () => { if (g.length) h += `<p>${g.map(enrichir).join(' ')}</p>`; g = []; };
    ps.forEach(s => {
      if (DEF.test(s) && mots(s) < 90 && !/\?$/.test(s) && sujetOk(s.match(DEF)[1])) { flush(); const m = s.match(DEF); h += `<p class="note"><strong>Définition</strong> · ${enrichir(s).replace(esc(m[1]), `<strong>${esc(m[1])}</strong>`)}</p>`; return; }
      if (PRINCIPE.test(s)) { flush(); h += `<p class="note">${enrichir(s)}</p>`; return; }
      if (/^(?:ex\.?|exemple|par exemple)\s*[:,.]/i.test(s)) { flush(); h += `<p><em>Exemple</em> : ${enrichir(s.replace(/^(?:ex\.?|exemple|par exemple)\s*[:,.]\s*/i, ''))}</p>`; return; }
      if (/\?$/.test(s) && mots(s) < 40) { flush(); h += `<p><em>${enrichir(s)}</em></p>`; return; }
      g.push(s); if (g.length >= 3 || mots(g.join(' ')) > 70) flush();
    });
    flush(); return h;
  }
  function blocs(l, P) {
    let h = '', i = 0; P ||= condenser(l.map(x => x.k === 'li' || x.k === 'p' && !(CITATION.test(x.t) && mots(x.t) > 60) ? nettoyer(x.t) : null), l.map(x => x.k === 'li'));
    while (i < l.length) {
      const x = l[i];
      if (x.k === 'li') { const num = x.num, it = []; while (i < l.length && l[i].k === 'li' && !!l[i].num === !!num) { const s = (P[i] || []).join(' '); if (s) it.push(`<li>${enrichir(s)}</li>`); i++; } if (it.length) h += num ? `<ol>${it.join('')}</ol>` : `<ul>${it.join('')}</ul>`; continue; }
      if (x.k === 'tr') { const r = []; while (i < l.length && l[i].k === 'tr') r.push(l[i++].c); const n = Math.max(...r.map(c => c.length)); h += `<div class="table"><table>${r.map((c, j) => `<tr>${Array.from({ length: n }, (_, k) => j === 0 && r.length > 1 ? `<th>${md(c[k] || '')}</th>` : `<td>${enrichir(c[k] || '')}</td>`).join('')}</tr>`).join('')}</table></div>`; continue; }
      h += paragraphe(x.t, P[i]); i++;
    }
    return h;
  }
  const brut = l => l.map(x => x.k === 'li' ? `<li>${md(x.t)}</li>` : x.k === 'tr' ? `<p>${md(x.c.join(' · '))}</p>` : `<p>${md(x.t)}</p>`).join('').replace(/(<li>.*?<\/li>)+/g, m => `<ul>${m}</ul>`);
  const brutNoeud = (n, prof = 0) => brut(n.l) + n.f.map(y => `<p><strong>${md(y.t)}</strong></p>` + brutNoeud(y, prof + 1)).join('');
  function rendre(n, rel) { // contenu d’une partie, avec ses sous-parties
    return blocs(n.l) + n.f.map(y => (rel === 1 ? `<h3>${md(y.t)}</h3>` : rel === 2 ? `<h4>${md(y.t)}</h4>` : `<p><strong>${md(y.t)}</strong></p>`) + rendre(y, rel + 1)).join('');
  }

  /* ---------- Méthode 2 : sélectionner et hiérarchiser au lieu de tout garder ----------
     L’ancienne méthode gardait presque toutes les phrases juridiques et recopiait le cours sous chaque partie.
     Ici, chaque phrase reçoit un poids : règle, définition, référence, condition, exception l’emportent ; exemple, rappel, historique et digression passent après.
     Chaque partie garde les phrases les plus utiles dans la limite d’un volume cible (50 à 70 % selon la longueur du cours),
     sans jamais écarter une définition, un principe, une règle tirée d’un article ou une décision datée.
     Les conditions et les exceptions restent à leur place (sorties de leur contexte, elles perdraient leur sens) et sont mises en gras. Rien n’est ajouté au cours. */
  const EXC = /(?<![\wÀ-ÿ])(?:toutefois|par exception|à titre exceptionnel|sauf|néanmoins|cependant|en revanche|à l['’]exception)(?:(?<=['’])|(?![\wÀ-ÿ]))/i, COND = /(?<![\wÀ-ÿ])(?:à condition (?:que|de|d['’])|sous réserve|lorsqu(?:e|['’])|dès lors que|il faut que|suppose|exige|conditions?)(?:(?<=['’])|(?![\wÀ-ÿ]))/i, EFF = /(?<![\wÀ-ÿ])(?:a pour effet|ont pour effet|entraînent?|emportent?|produisent?|en conséquence|par conséquent|il en résulte|sanctionnée?s?|nullité|est nul(?:le)?|engagent?|oblige(?:nt)?)(?:(?<=['’])|(?![\wÀ-ÿ]))/i;
  const EXEMPLE = /^(?:ex\.?\s*[:,]|exemple|par exemple|prenons|imaginons|illustration)|(?<![\wÀ-ÿ])par exemple(?![\wÀ-ÿ])/i;
  const HISTO = /(?<![\wÀ-ÿ])(?:autrefois|jadis|historiquement|à l['’]origine|sous l['’]ancien régime|dans le code de 1804|en droit romain)(?![\wÀ-ÿ])/i;
  const CONNECT = /^(?:ainsi|en effet|par ailleurs|de plus|en outre|d['’]ailleurs|de même|or|donc|alors|en fait|bien sûr|évidemment|il faut savoir que|il est à noter que|on peut dire que|on notera que|on remarquera que)\s*,?\s+(?=\S)/i;
  const alleger = s => { const x = s.replace(CONNECT, '').replace(/\s*\((?:cf\.?|v\.|voir|supra|infra)\s[^()]{0,60}\)/gi, ''); return x === s || mots(x) < 4 ? s : x.charAt(0).toUpperCase() + x.slice(1); };
  const defOk = s => DEF.test(s) && sujetOk(s.match(DEF)[1]) && mots(s) < 90 && !/\?$/.test(s);
  const vital = s => defOk(s) || PRINCIPE.test(s) || RART1.test(s) && (NORMATIF.test(s) || mots(s) <= 60) || RJUR1.test(s) && RDATE.test(s) || PIEGE.test(s);
  const poids = s => {
    let p = 0;
    if (defOk(s) || PRINCIPE.test(s)) p += 5; if (RART1.test(s)) p += 4; if (RJUR1.test(s) && RDATE.test(s)) p += 4;
    if (EXC.test(s) || COND.test(s)) p += 3; if (PIEGE.test(s)) p += 3; if (EFF.test(s) || NORMATIF.test(s)) p += 2; if (/\*\*|«/.test(s)) p += 1;
    if (EXEMPLE.test(s)) p -= 3; if (HISTO.test(s)) p -= 2; if (/\?$/.test(s)) p -= 2; if (REDITE.test(s)) p -= 4;
    return p - Math.max(0, mots(s) - 45) / 25;
  };
  let cible = .6;
  function choisir(P, puce) {
    const all = []; P.forEach((l, j) => l && l.forEach((s, k) => all.push({ s, j, k, p: poids(s) + (k === 0 ? 1 : 0) + (puce[j] ? 1 : 0), g: vital(s) })));
    if (all.length < 3) return P;
    const total = all.reduce((t, x) => t + mots(x.s), 0); let n = all.reduce((t, x) => t + (x.g ? mots(x.s) : 0), 0), ex = 0;
    all.filter(x => !x.g).sort((a, b) => b.p - a.p || a.j - b.j || a.k - b.k).forEach(x => {
      const e = EXEMPLE.test(x.s); if (x.p < -2 || e && ex) return; // un seul exemple par partie suffit
      if (n + mots(x.s) <= total * cible || x.p >= 3 && n + mots(x.s) <= total * (cible + .12)) { x.g = true; n += mots(x.s); if (e) ex++; }
    });
    if (!all.some(x => x.g)) all.slice(0, 2).forEach(x => { x.g = true; });
    return P.map((l, j) => l && l.filter((_, k) => all.find(x => x.j === j && x.k === k).g));
  }
  function blocs2(l) {
    const P = choisir(l.map(x => x.k === 'li' || x.k === 'p' && !(CITATION.test(x.t) && mots(x.t) > 60) ? nettoyer(x.t).map(alleger) : null), l.map(x => x.k === 'li'));
    return blocs(l, P); // conditions et exceptions restent à leur place dans le raisonnement du cours ; elles sont mises en gras par enrichir()
  }
  function rendre2(n, rel) {
    return blocs2(n.l) + n.f.map(y => (rel === 1 ? `<h3>${md(y.t)}</h3>` : rel === 2 ? `<h4>${md(y.t)}</h4>` : `<p><strong>${md(y.t)}</strong></p>`) + rendre2(y, rel + 1)).join('');
  }

  /* ---------- Qualité du texte importé ---------- */
  function qualite(t) {
    const m = mots(t), a = [], ls = t.split('\n').filter(x => x.trim());
    const bruit = (t.match(/[�-]|[a-zà-ÿ][<>{}|\\~^`][a-zà-ÿ]/g) || []).length, lettres = (t.match(/(?:\b\w\s){6,}/g) || []).length, courtes = ls.filter(x => x.replace(/[#\-•\s]/g, '').length < 4).length;
    if (m < 150) a.push('Le texte ne fait que ' + m + ' mots : le document a peut-être été mal lu, ou ce n’est qu’un extrait.');
    if (bruit > Math.max(5, m / 400)) a.push(`${bruit} caractères n’ont pas été lus correctement (polices du PDF). Des mots peuvent être déformés.`);
    if (lettres > 3) a.push('Des mots apparaissent lettre par lettre : la mise en page du PDF a été mal lue.');
    if (ls.length > 20 && courtes / ls.length > .3) a.push('Beaucoup de lignes sont presque vides : le document est peut-être scanné ou en colonnes.');
    if (!/^#/m.test(t) && m > 600) a.push('Aucun titre n’a été repéré : la fiche n’aura pas de plan. Mets # devant les titres de parties.');
    return { mots: m, titres: (t.match(/^#+ /gm) || []).length, alertes: a, grave: m < 150 || bruit > Math.max(20, m / 100) || lettres > 10 || ls.length > 20 && courtes / ls.length > .45 };
  }

  /* ---------- Points à vérifier (formulés avec prudence) ---------- */
  const extrait = (t, i, j) => { const a = Math.max(0, t.lastIndexOf('\n', i) + 1, i - 90), b = Math.min(t.length, j + 90), e = t.indexOf('\n', j); return (a > 0 && t[a - 1] !== '\n' ? '…' : '') + t.slice(a, e > 0 && e < b ? e : b).replace(/^#+\s*/, '').replace(/\*\*/g, '').trim() + (e > 0 && e < b || b === t.length ? '' : '…'); };
  function verifier(t, D, A, q) {
    const v = [], an = new Date().getFullYear();
    q.alertes.forEach(x => v.push({ passage: 'Import du document', raison: x }));
    D.forEach(d => {
      const jm = [31, (d.an % 4 === 0 && d.an % 100 !== 0) || d.an % 400 === 0 ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][d.mois - 1];
      if (!d.mois || d.jour < 1 || d.jour > jm || d.an > an || d.an < 1790) v.push({ passage: extrait(t, d.i, d.fin), raison: 'La date de cette décision paraît incohérente. Vérifie-la dans une source officielle.' });
    });
    const parNum = {}; D.filter(d => d.num).forEach(d => (parNum[d.num] ||= []).push(d));
    Object.values(parNum).forEach(l => { const dates = new Set(l.map(d => `${d.jour}/${d.mois}/${d.an}`)); if (dates.size > 1) v.push({ passage: l.map(d => '« ' + d.ref + ' »').join(' et '), raison: 'Le même numéro de décision apparaît avec des dates différentes. L’une des deux références est peut-être erronée.' }); });
    const parDate = {}; D.forEach(d => (parDate[`${d.jur}|${d.jour}/${d.mois}/${d.an}`] ||= []).push(d));
    Object.values(parDate).forEach(l => { const n = new Set(l.map(d => d.num).filter(Boolean)); if (n.size > 1) v.push({ passage: l.map(d => '« ' + d.ref + ' »').join(' et '), raison: 'Même juridiction et même date, mais numéros différents : il peut s’agir de deux décisions, ou d’une erreur de référence.' }); });
    const anc = A.filter(a => a.code === 'C. civ.' && (() => { const n = parseInt(a.num, 10); return n >= 1100 && n <= 1386; })() && !/ancien|anc\.|désormais|devenu|nouveau|nouvel|réforme|ordonnance|recodifi/i.test(t.slice(Math.max(0, a.i - 70), a.fin + 70)));
    if (anc.length) v.push({ passage: [...new Set(anc.map(a => a.ref))].slice(0, 6).join(' ; '), raison: 'Les articles 1100 à 1386-1 du Code civil ont été renumérotés par l’ordonnance du 10 février 2016. Le cours ne précise pas ici s’il s’agit de l’ancienne ou de la nouvelle numérotation : vérifie le numéro.' });
    let m; const RN = /\barr[êe]ts?\s+(?:dit\s+)?(?:«\s?)?([A-ZÀ-Ý][a-zà-ÿ'’-]{2,}(?:\s(?:c\.|et)\s[A-ZÀ-Ý][a-zà-ÿ'’-]+)?)/g, cites = new Set();
    while ((m = RN.exec(t))) { if (/^(Cour|Chambre|Conseil|Cass|Civ|Com|Soc|Crim|Le|La|Les|Du|De|Des|En|Il|Elle|Ce|Cet|Cette|Par|Dans|Sur|Selon|Rendu|Arrêt)$/.test(m[1])) continue; const z = t.slice(Math.max(0, m.index - 140), m.index + m[0].length + 140); if (RDATE.test(z) || cites.has(m[1])) continue; cites.add(m[1]); v.push({ passage: extrait(t, m.index, m.index + m[0].length), raison: 'Décision citée par son nom, sans juridiction ni date dans ce passage. Complète la référence pour la retrouver.' }); }
    const RY = new RegExp(RJUR.source + '\\.?,?\\s+(\\d{4})(?![\\d/.-])', 'g');
    while ((m = RY.exec(t))) { if (D.some(d => d.i === m.index)) continue; if (/^(?:CE|CA|TJ|Com)\b/.test(m[0])) continue; v.push({ passage: extrait(t, m.index, m.index + m[0].length), raison: 'Décision citée avec l’année seulement : la référence est incomplète (jour, mois ou numéro manquant).' }); }
    const vu = new Set(); return v.filter(x => { const k = norm(x.passage + x.raison); if (vu.has(k)) return false; vu.add(k); return true; }).slice(0, 25);
  }

  /* ---------- Construction de la fiche ---------- */
  function construire(c) {
    vus.clear();
    const texte = /^#/m.test(c.texte) ? c.texte : Lecture.structurer(c.texte), plat = texte.replace(/^#+\s*/gm, '').replace(/\*\*/g, '');
    const q = qualite(texte), ls = lignes(texte), source = mots(plat), entete = [];
    const tete = y => y.k === 'h' && (!y.r || y.r <= 3) || y.k === 'p' && mots(y.t) <= 14 && !/[.;:?!]$/.test(y.t);
    while (ls.length > 1 && entete.length < 8 && tete(ls[0]) && (ls[0].k === 'p' || ls[1].k === 'h')) entete.push(ls.shift().t); // page de titre
    const R = arbre(ls);
    // en-tête : les lignes courtes du début (matière, titre, sous-titre) servent de chapô
    let top = R; const sur = [];
    while (top.f.length === 1 && motsNoeud({ l: top.l, f: [] }) < 60) { if (top.l.length) top.f[0].l.unshift(...top.l); sur.push(top.f[0].t); top = top.f[0]; }
    if (top.l.length && top.f[0] && /^introduction\b/i.test(top.f[0].t)) { top.f[0].l.unshift(...top.l); top.l = []; } // contenu placé avant le titre « Introduction »
    const parts = []; if (motsNoeud({ l: top.l, f: [] }) > 0) parts.push({ t: top.f.length ? 'Introduction' : 'L’essentiel', l: top.l, f: [] });
    parts.push(...top.f);
    if (entete.length && parts.length > 2 && !parts[0].m && parts[0].t !== 'Introduction' && mots(parts[0].t) <= 5 && parts.slice(1).every(p => p.m)) { entete.push(parts[0].t); parts[0] = { ...parts[0], t: 'Introduction' }; } // ligne d’auteur après la page de titre
    const seuil = source > 5000 ? 1500 : 600, detail = (source > 5000 || parts.length < 4) && parts.some(p => p.f.length > 1 && motsNoeud(p) > seuil);
    const entrees = []; parts.forEach(p => { if (detail && p.f.length > 1 && motsNoeud(p) > seuil) { entrees.push({ n: { t: p.t, l: p.l, f: [] }, niv: 1, src: p }); p.f.forEach(y => entrees.push({ n: y, niv: 2, src: y })); } else entrees.push({ n: p, niv: 1, src: p }); });
    // méthode 2 (cours importés depuis la refonte, ou fiches régénérées) : sélection hiérarchisée, sans recopier le cours sous chaque partie
    const v2 = c.gen === 2; cible = source <= 3000 ? .75 : source <= 8000 ? .65 : .55;
    const plan = entrees.map(({ n, niv, src }) => ({ titre: md(n.t), niv, html: v2 ? rendre2(n, 1) : rendre(n, 1) + `<details class="complet"><summary>Voir ce passage dans le cours</summary>${brutNoeud(src)}</details>` }));

    // références sur l’ensemble du cours
    const D = decisions(plat), A = articles(plat), ph = plat.split('\n').flatMap(phrases).map(sansRien);
    const phraseDe = i => { let k = plat.lastIndexOf('\n', i) + 1; const ligne = plat.slice(k, plat.indexOf('\n', i) < 0 ? undefined : plat.indexOf('\n', i)); const l = phrases(ligne); for (const s of l) { const p = ligne.indexOf(s); if (k + p <= i && i < k + p + s.length) return s; } return ligne; };
    const suite = i => { const e = plat.indexOf('\n', i); const prochaine = e < 0 ? '' : plat.slice(e + 1, plat.indexOf('\n', e + 1) < 0 ? undefined : plat.indexOf('\n', e + 1)); return prochaine; };
    const grp = {}; A.forEach(a => { const k = a.num + '|' + a.code; (grp[k] ||= []).push(a); });
    Object.keys(grp).filter(k => k.endsWith('|')).forEach(k => { const autres = Object.keys(grp).filter(x => x.startsWith(k.slice(0, -1) + '|') && x !== k); if (autres.length === 1) { grp[autres[0]].push(...grp[k]); delete grp[k]; } });
    const arts = Object.values(grp).map(l => {
      const ref = l.map(a => a.ref).sort((x, y) => y.length - x.length)[0], cand = l.map(a => phraseDe(a.i));
      const s = cand.find(x => /«|dispose|prévoit|énonce|pose|impose|interdit|précise|—|:\s/.test(x)) || cand[0];
      return { ref: esc(ref.replace(/\*/g, "")), texte: enrichir(s.length > 520 ? s.slice(0, 517) + '…' : s), n: l.length, i: l[0].i };
    }).sort((a, b) => a.i - b.i).slice(0, 40);
    const dgrp = {}; D.forEach(d => { const dt = `${d.jour}/${d.mois}/${d.an}`, nums = new Set(D.filter(y => `${y.jour}/${y.mois}/${y.an}` === dt && y.num).map(y => y.num)); const k = dt + '|' + (d.num || (nums.size === 1 ? [...nums][0] : d.jur)); (dgrp[k] ||= []).push(d); });
    const arrets = Object.values(dgrp).map(l => {
      const ref = l.map(d => d.ref).sort((x, y) => y.length - x.length)[0]; let ap = '';
      for (const d of l) { const s = phraseDe(d.i), reste = s.replace(d.ref, '').replace(/^[\s,:;.–-]+|[\s,;–-]+$/g, ''); if (mots(reste) >= 8) { ap = s; break; } const n = suite(d.fin).trim(); if (n && !/^#/.test(n) && (NORMATIF.test(n) || /^[«"]|^(?:la cour|elle|les juges|il en résulte|ainsi|la solution|en l['’]espèce)/i.test(n)) && !RJUR1.test(n.slice(0, 14))) { ap = n; break; } }
      return { ref: esc(ref.replace(/\*/g, "")), portee: ap ? enrichir(ap.length > 600 ? ap.slice(0, 597) + '…' : ap) : '<em>Le cours cite cette décision sans en détailler l’apport.</em>', i: l[0].i, connu: !!ap };
    }).sort((a, b) => a.i - b.i).slice(0, 40);

    // À retenir : une définition ou un principe par partie, tels qu’ils figurent dans le cours
    const ret = []; entrees.filter(e => e.niv === 1).forEach(e => { const tout = n => [...n.l, ...n.f.flatMap(tout)], l = tout(e.src).filter(x => x.k !== 'tr').flatMap(x => phrases(x.t)).map(sansRien), nb = entrees.length < 4 ? 3 : 1; [l.filter(x => DEF.test(x) && mots(x) < 60 && sujetOk(x.match(DEF)[1])), l.filter(x => PRINCIPE.test(x) && mots(x) < 60), l.filter(x => /\b(?:principe|règle|doit|doivent|ne peut|ne peuvent)\b/i.test(x) && mots(x) < 45 && mots(x) > 7)].flat().filter((s, i, a) => a.indexOf(s) === i && !ret.includes(s)).slice(0, nb).forEach(s => ret.push(s)); });
    const pieges = [...new Set(ph.filter(s => PIEGE.test(s) && mots(s) < 80))].slice(0, 8);
    const defs = [...new Set(ph.map(s => s.replace(/\*/g, '').replace(/^[«"“\s]+/, '')).filter(s => DEF.test(s) && mots(s) < 70 && !/\?$/.test(s)))].map(s => ({ m: s.match(DEF)[1], s })).filter((x, i, a) => a.findIndex(y => norm(y.m) === norm(x.m)) === i).filter(x => sujetOk(x.m)).slice(0, 12);
    const cartes = [...defs.map(d => ({ q: `Définis : ${md(d.m)}`, r: md(d.s) })), ...arts.filter(a => a.n > 0).slice(0, 8).map(a => ({ q: `Que retenir de ${a.ref} ?`, r: a.texte })), ...arrets.filter(a => a.connu).slice(0, 8).map(a => ({ q: `Quel est l’apport de ${a.ref} ?`, r: a.portee }))];
    const verif = verifier(plat, D, A, q);
    const html = plan.map(p => p.html.replace(/<details[\s\S]*?<\/details>/g, '')).join(' '), mf = mots(sansHtml(html)), pc = source ? Math.round(mf / source * 100) : 0;
    const chapo = [...entete.filter(x => norm(x) !== norm(c.titre)), ...sur.filter(x => norm(x) !== norm(c.titre))].slice(0, 3).map(md).join(' · ');
    /* Format choisi à l’import (Schéma ou Tableau) : construit à partir des mêmes passages du cours, sans rien ajouter.
       Une partie qui ne se prête pas au format est laissée de côté (elle reste dans la version classique). */
    const fmt = ['schema', 'tableau'].includes(c.format) ? c.format : '';
    const tousL = n => [...n.l, ...n.f.flatMap(tousL)];
    const classer = n => { const P = [...new Set(tousL(n).filter(x => x.k !== 'tr').flatMap(x => phrases(x.t)).map(sansRien).filter(s => !inutile(s) && mots(s) <= 70))], pris = new Set(), prendre = f => P.filter(s => !pris.has(s) && f(s)).slice(0, 5).map(s => (pris.add(s), s));
      const exc = prendre(s => EXC.test(s)), cond = prendre(s => COND.test(s)), eff = prendre(s => EFF.test(s)), pr = prendre(s => PRINCIPE.test(s) || DEF.test(s) || RART1.test(s) && NORMATIF.test(s)).slice(0, 2);
      return { exc: exc.map(md), cond: cond.map(md), eff: eff.map(md), pr: pr.map(md) }; };
    const C = entrees.map(e => classer(e.n));
    const schemaAuto = () => entrees.flatMap(({ n }, p) => {
      const k = C[p], titre = md(n.t), autres = k.cond.length + k.eff.length + k.exc.length, num = n.l.filter(x => x.k === 'li' && x.num);
      if (k.pr.length && autres) return [{ type: 'regle', p, titre, etiquette: 'Règle ou idée clé', etiquetteExc: 'Nuances, exceptions et limites', principe: k.pr.join(' '), conditions: k.cond, effets: k.eff, exceptions: k.exc }];
      if (num.length >= 2) return [{ type: 'etapes', p, titre, etapes: num.slice(0, 12).map(x => ({ t: md(x.t) })) }];
      if (n.f.length >= 2) return [{ type: 'carte', p, titre, centre: titre, branches: n.f.slice(0, 8).map(y => { const s = tousL(y).filter(x => x.k !== 'tr').flatMap(x => phrases(x.t)).map(sansRien).find(s => !inutile(s) && mots(s) <= 60); return { t: md(y.t), ...(s && { d: md(s) }) }; }) }];
      if (k.pr.length + autres >= 2) return [{ type: 'regle', p, titre, etiquette: 'Règle ou idée clé', etiquetteExc: 'Nuances, exceptions et limites', principe: k.pr.join(' ') || k.cond.concat(k.eff).shift(), conditions: k.pr.length ? k.cond : k.cond.slice(1), effets: k.pr.length || k.cond.length ? k.eff : k.eff.slice(1), exceptions: k.exc }];
      return [];
    });
    const tableauAuto = () => {
      const l = [];
      entrees.forEach(({ n }, p) => { const tr = n.l.filter(x => x.k === 'tr'); if (tr.length >= 2 && tr.every(x => x.c.length === tr[0].c.length) && tr[0].c.length <= 6) l.push({ p, titre: md(n.t), cols: tr[0].c.map(md), lignes: tr.slice(1).map(x => x.c.map(md)) }); });
      const cel = a => a.length ? a.join('<br>') : '—', lg = entrees.map(({ n }, p) => [p, md(n.t), C[p]]).filter(([, , k]) => [k.pr.concat(k.eff), k.cond, k.exc].filter(x => x.length).length >= 2);
      if (lg.length) l.push({ p: lg[0][0], titre: 'Règles du cours, partie par partie', cols: ['Partie', 'Règle et effets', 'Conditions', 'Exceptions et limites'], lignes: lg.map(([, t, k]) => [t, cel(k.pr.concat(k.eff)), cel(k.cond), cel(k.exc)]) });
      if (defs.length >= 2) l.push({ p: 0, titre: 'Définitions', cols: ['Notion', 'Définition'], lignes: defs.map(d => [md(d.m), md(d.s)]) });
      if (arts.length) l.push({ p: 0, titre: 'Articles cités dans le cours', cols: ['Article', 'Ce qu’en dit le cours'], lignes: arts.map(a => [a.ref, a.texte]) });
      const ok = arrets.filter(a => a.connu); if (ok.length) l.push({ p: 0, titre: 'Décisions citées dans le cours', cols: ['Décision', 'Apport'], lignes: ok.map(a => [a.ref, a.portee]) });
      return l;
    };
    const vue = fmt === 'schema' ? schemaAuto() : fmt === 'tableau' ? tableauAuto() : [];
    return {
      ...(fmt && { formatDemande: fmt }), ...(vue.length && { formats: { [fmt]: vue } }),
      id: c.id, matiere: c.matiere, perso: true, gen: v2 ? 2 : 1, regen: !!c.regen, titre: esc(c.titre), duree: Math.max(2, Math.round(mf / 150)),
      resume: (chapo ? chapo + '. ' : '') + `Fiche tirée de ton cours : ${pluriel(entrees.length, 'partie')}, ${mf.toLocaleString('fr-FR')} mots pour ${source.toLocaleString('fr-FR')} dans le cours (${pc} %).`,
      source: 'Ton cours importé. Le contenu vient uniquement du cours : relis la fiche et les « Points à vérifier ».',
      plan, aRetenir: ret.slice(0, 8).map(enrichir), articles: arts.map(({ ref, texte }) => ({ ref, texte })), arrets: arrets.map(({ ref, portee }) => ({ ref, portee })), pieges: pieges.map(enrichir), cartes: cartes.slice(0, 30), verifier: verif.map(x => ({ passage: esc(x.passage), raison: esc(x.raison) })), stats: { source, fiche: mf, pc }
    };
  }
  return { construire, qualite, decisions, articles, phrases };
})();
