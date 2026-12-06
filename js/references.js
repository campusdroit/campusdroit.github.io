/* Pages Jurisprudence et Sources, et liens vers les textes officiels. */
const CODES = [['Code civil', 'C. civ.', 'LEGITEXT000006070721'], ['Code de commerce', 'C. com.', 'LEGITEXT000005634379'], ['Code monétaire et financier', 'CMF', 'LEGITEXT000006072026'], ['Code de la propriété intellectuelle', 'CPI', 'LEGITEXT000006069414'], ['Code général des impôts', 'CGI', 'LEGITEXT000006069577'], ['Livre des procédures fiscales', 'LPF', 'LEGITEXT000006069583'], ['Code des assurances', 'C. assur.', 'LEGITEXT000006073984'], ['Code pénal', 'C. pén.', 'LEGITEXT000006070719'], ['Code de procédure pénale', 'CPP', 'LEGITEXT000006071154'], ['Code de procédure civile', 'CPC', 'LEGITEXT000006070716'], ['Code des procédures civiles d’exécution', 'CPCE', 'LEGITEXT000025024948'], ['Code de la consommation', 'C. conso.', 'LEGITEXT000006069565']];
const SOURCES = [
  ['Textes européens', [['Bruxelles I bis, n° 1215/2012', 'Compétence et jugements en Europe', 'https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32012R1215'], ['Rome I, n° 593/2008', 'Loi applicable aux contrats', 'https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32008R0593'], ['Rome II, n° 864/2007', 'Loi applicable aux délits', 'https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32007R0864'], ['Insolvabilité, n° 2015/848', 'Faillites internationales', 'https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32015R0848']]],
  ['Décisions de justice', [['Judilibre', 'Décisions de la Cour de cassation', 'https://www.courdecassation.fr/recherche-judilibre'], ['Curia', 'Arrêts de la Cour de justice de l’Union', 'https://curia.europa.eu/'], ['HUDOC', 'Arrêts de la Cour européenne des droits de l’homme', 'https://hudoc.echr.coe.int/fre'], ['Conseil constitutionnel', 'Décisions et commentaires', 'https://www.conseil-constitutionnel.fr/'], ['Conseil d’État', 'Décisions administratives', 'https://www.conseil-etat.fr/']]],
  ['Autorités et administrations', [['BOFiP', 'Doctrine fiscale officielle', 'https://bofip.impots.gouv.fr/'], ['AMF', 'Règlement général et sanctions', 'https://www.amf-france.org/fr'], ['ACPR', 'Contrôle des banques et assurances', 'https://acpr.banque-france.fr/'], ['INPI', 'Marques, brevets, dessins et modèles', 'https://www.inpi.fr/'], ['EUIPO', 'Marques et dessins de l’Union', 'https://www.euipo.europa.eu/fr']]],
  ['Doctrine, avec ton accès universitaire', [['Dalloz', 'Recueil, fiches et encyclopédies', 'https://www.dalloz.fr/'], ['Dalloz Actualité', 'Actualité des arrêts', 'https://www.dalloz-actualite.fr/'], ['Lexis 360', 'JurisClasseur et JCP', 'https://www.lexis360intelligence.fr/'], ['Labase Lextenso', 'Gazette du Palais et Defrénois', 'https://www.labase-lextenso.fr/']]]];
const sansHtml = t => String(t || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const FAMILLE = { 'dip-1': 'dip', 'dip-approfondi-1': 'dip', 'propriete-industrielle': 'pi', 'pi-internationale': 'pi', 'fiscal-1': 'fisc', 'fiscal-approfondi-1': 'fisc' }, famille = m => FAMILLE[m] || m;
const CONSTIT = { '2010-70': '2010/201070QPC', '81-132': '1982/81132DC', '90-283': '1991/90283DC' }, APPNO = { 'Grande Stevens': '18640/10', 'Anheuser-Busch': '73049/01' };
/* Liens directs vers la décision. Chaque lien : [texte du bouton, adresse]. */
const liensArret = ref => {
  ref = sansHtml(ref); const id = (CD.officiels || {})[Refs.cle(ref)], an = (ref.match(/\b(?:1[89]|20)\d\d\b/) || [])[0], u = encodeURIComponent; let m;
  if (/^JURI/.test(id)) return [['Ouvrir sur Légifrance', 'https://www.legifrance.gouv.fr/juri/id/' + id], ...(an ? [['Ouvrir sur Doctrine', `https://www.doctrine.fr/d/CASS/${an}/${id}`]] : [])];
  if (id) return [['Ouvrir sur EUR-Lex', 'https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:' + id]];
  if (/^CEDH/.test(ref) && (m = (ref.match(/\d+\/\d\d/) || [])[0] || Object.entries(APPNO).find(([n]) => ref.includes(n))?.[1])) return [['Ouvrir sur HUDOC', 'https://hudoc.echr.coe.int/fre#' + u(`{"appno":["${m}"]}`)]];
  if (/^CE\b/.test(ref) && (m = ref.match(/(\d{1,2})(?:er)? (\S+) (\d{4}).*n° (\d{6})/)) && MOIS[m[2].slice(0, 4)]) return [['Ouvrir sur le site du Conseil d’État', `https://www.conseil-etat.fr/fr/arianeweb/CE/decision/${m[3]}-${MOIS[m[2].slice(0, 4)]}-${m[1].padStart(2, '0')}/${m[4]}`]];
  if (/^Cons/.test(ref)) { m = Object.entries(CONSTIT).find(([n]) => ref.includes(n) || n === '90-283' && /8 janv\. 1991/.test(ref)); return [m ? ['Ouvrir sur le site du Conseil constitutionnel', `https://www.conseil-constitutionnel.fr/decision/${m[1]}.htm`] : ['Chercher sur le site du Conseil constitutionnel', 'https://www.conseil-constitutionnel.fr/les-decisions']]; }
  return [['Chercher sur Doctrine', 'https://www.doctrine.fr/?q=' + u(ref.replace(/^(Affaires?|Cass\.) /, ''))]];
};
const MOIS = { janv: '01', févr: '02', mars: '03', avri: '04', 'avr.': '04', mai: '05', juin: '06', juil: '07', août: '08', sept: '09', octo: '10', 'oct.': '10', nove: '11', 'nov.': '11', déce: '12', 'déc.': '12' };
const texteArret = ref => { const id = (CD.officiels || {})[Refs.cle(ref)]; return (CD.textesArrets || []).includes(id) ? id : null; };
const boutonsArret = ref => { const t = texteArret(ref); return liensArret(ref).map(([n, u], i) => `<a class="btn ${i || t ? 'gris' : ''}" href="${u}" target="_blank" rel="noopener">${n}</a>`).join('') + (t ? `<button class="btn" data-a="texte-arret" data-id="${t}">Lire l’arrêt ici</button><button class="btn gris" data-a="pdf-texte" data-id="${t}">Arrêt en PDF</button>` : ''); };
/* Textes longs : un fichier par décision, chargé seulement quand on l’ouvre. */
const Textes = { c: {}, a: {}, charger(id) { return this.c[id] ||= new Promise((ok, non) => { this.a[id] = ok; const s = document.createElement('script'); s.src = `textes/${id}.js`; s.onerror = () => { delete this.c[id]; s.remove(); non(Error('Le texte n’a pas pu être chargé. Vérifie ta connexion, puis réessaie.')); }; document.head.append(s); }); } };
CD.decision = (id, x) => Textes.a[id]?.(x);
/* Les intitulés d’une décision deviennent des sous-titres. Le texte n’est pas modifié. */
const intitule = (l, i) => l[i].length < 115 && l[i + 1] && !/[.;,»]$/.test(l[i]) && (/^\d+\s/.test(l[i + 1]) && /^[A-ZÀ-ÝŒ(«IVX]/.test(l[i]) && !/^\d/.test(l[i]) || /^(Faits et procédure|Examen d|[ÉE]noncé d|Réponse de la Cour|Portée et cons|Mise en œuvre|Moyens? |Recevabilité|Sur l[ea']s? (?:premier|second|deuxième|troisième|quatrième|moyen)|PAR CES MOTIFS|MOTIFS)/.test(l[i]));
const lignesArret = x => x.l.map((l, i) => intitule(x.l, i) ? `<h4>${esc(l)}</h4>` : `<p>${esc(l)}</p>`).join('');
const htmlArret = x => `<div class="integral rich"><h3>${esc(x.t)}</h3>${x.s?.length ? `<div class="sommaire"><h4>Sommaire officiel</h4>${x.s.map(l => `<p>${esc(l)}</p>`).join('')}</div>` : ''}${lignesArret(x)}<p class="nb"><a href="${x.u}" target="_blank" rel="noopener">Texte officiel</a></p></div>`;
/* Les décisions détaillées, puis celles qui figurent seulement dans une fiche de cours. */
const toutesDecisions = () => {
  const n = CD.arrets.length + '-' + CD.fiches.length; if (toutesDecisions.n === n) return toutesDecisions.l;
  const vus = new Set(), l = [], ajoute = a => { const k = a.matiere + Refs.cle(a.ref); if (!vus.has(k)) { vus.add(k); l.push({ ...a, slug: Refs.slug(a.ref) }); } };
  CD.arrets.forEach(ajoute);
  CD.fiches.filter(f => !f.perso).forEach(f => (f.arrets || []).forEach(a => ajoute({ matiere: f.matiere, ref: a.ref, theme: f.titre, solution: a.portee, fiche: f.id })));
  toutesDecisions.n = n; Liens.oublier(); return toutesDecisions.l = l;
};
const lienJuris = a => '#/arret/' + Refs.slug(a.ref) + (a.matiere ? '?m=' + a.matiere : '');
const article = id => (article.m ||= new Map((CD.articles || []).map(a => [a.id, a]))).get(id);
/* Explications d’un article : celle du site, puis ce qu’en disent les fiches. */
const explications = () => {
  const n = CD.fiches.length; if (explications.n === n) return explications.x; const x = {};
  CD.fiches.filter(f => !f.perso).forEach(f => (f.articles || []).forEach(a => new Set(Refs.articles(/\bart/i.test(a.ref) ? a.ref : 'art. ' + a.ref, f.matiere).map(r => Refs.idArt(r[2], r[3]))).forEach(id => (x[id] ||= []).push([a.texte, f]))));
  explications.n = n; return explications.x = x;
};
const idsArticles = (ref, mat) => [...new Set(Refs.articles(/\bart/i.test(ref) ? ref : 'art. ' + ref, mat).map(r => Refs.idArt(r[2], r[3])))].filter(article);
const corpsArticle = a => `<div class="loi">${a.t ? `<p><strong>${a.t}</strong></p>` : ''}<div data-loi="${a.id}">${a.html}${a.long ? `<button class="btn gris" data-a="texte-article" data-id="${a.id}">Afficher la suite de l’article</button>` : ''}</div><p class="nb">${a.v ? `Version en vigueur depuis le ${a.v}. ` : ''}<a href="${a.u}" target="_blank" rel="noopener">Texte officiel</a></p></div>`;
const expliquer = id => (CD.explications || {})[id] ? `<div class="expl"><h4>Explication</h4>${CD.texte(CD.explications[id])}</div>` : '';
/* Bloc « Articles à connaître » d’une fiche : rôle, explication et texte complet. */
const articlesFiche = f => f.articles?.length ? `<h2 id="articles">Articles à connaître</h2><div class="refs">${f.articles.map(a => { const ids = f.perso ? [] : idsArticles(sansHtml(a.ref), f.matiere); return `<div><strong>${a.ref}</strong><p>${a.texte}</p>${ids.map(id => { const x = article(id); return `<details class="lart"><summary>${x.ref} : texte complet${(CD.explications || {})[id] ? ' et explication' : ''}</summary>${expliquer(id)}${corpsArticle(x)}<a class="btn clair" href="#/jurisprudence?vue=articles&id=${id}">Voir dans Articles</a></details>`; }).join('')}</div>`; }).join('')}</div>` : '';
const arretsFiche = f => f.arrets?.length ? `<h2 id="arrets">Jurisprudence</h2><div class="refs">${f.arrets.map(a => `<div><strong>${f.perso ? a.ref : `<a href="${lienJuris({ ...a, matiere: f.matiere })}">${a.ref}</a>`}</strong><p>${a.portee}</p></div>`).join('')}</div>` : '';

/* Rend cliquables les articles et les décisions cités dans un texte affiché. */
const Liens = (() => {
  const D = String.raw`(\d{1,2})(?:er)?[ \u00a0](janv|févr|fév|mars|avr|mai|juin|juil|août|sept|oct|nov|déc)[a-zûé]*\.?[ \u00a0](\d{4})`, JUR = String.raw`(?:(?:Cass\.|Civ\.|Com\.|Crim\.|Soc\.|Ch\. mixte|Ass\. plén\.|CJCE|CJUE|TUE|CEDH|CE|Cons\. const\.|CA [A-Z][a-zé]+|1re|2e|3e|civ\.|com\.|crim\.|ass\.|plén\.|gr\. ch\.),?[ \u00a0]){0,4}`;
  const RE = new RegExp(`${JUR}${D}|\\b\\d{2}[-‑]\\d{2}\\.\\d{3}\\b|\\b[CT][-‑]\\d+/\\d+`, 'g'), jour = m => (m[1] ? `${+m[1]}-${m[2].slice(0, 3) === 'jui' ? m[2].slice(0, 4) : m[2].slice(0, 3)}-${m[3]}` : null);
  let I = {};
  const index = fam => {
    if (I[fam]) return I[fam]; const r = { d: {}, n: {}, c: {} }, l = toutesDecisions();
    [...l.filter(a => famille(a.matiere) === fam), ...l.filter(a => famille(a.matiere) !== fam).map(a => ({ ...a, ext: 1 }))].forEach(a => {
      const ref = sansHtml(a.ref), m = ref.match(new RegExp(D)), k = Refs.cle(ref); if (/^\d\d-|^[CT]-/.test(k)) r.c[k] ||= a;
      if (m && !a.ext) (r.d[jour(m)] ||= []).push(a);
      if (a.ext) return;
      ref.replace(/\([^)]*\)/g, '').split(/,| c\. /).map(x => x.trim()).filter(x => /^[A-ZÉ][\wÀ-ÿ’'&. -]{3,40}$/.test(x) && !/\d|^(Cass|Civ|Com|Crim|Soc|CJ|CE|CA|TJ|TGI|TUE|Cons|Ass|AMF|OEB|Cour|Affaire|Trib|T\. |Ch\.|BGH|ORD|Canada|France|Italie|Portugal|Moldavie|Commission|Apple|Google|Visa|Lego|Paris)/.test(x)).forEach(x => { r.n[x] ||= a; });
    });
    const n = Object.keys(r.n).sort((a, b) => b.length - a.length).map(x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/['’]/g, "['’]")); r.re = n.length ? new RegExp(`(?<![\\wÀ-ÿ-])(?:${n.join('|')})(?![\\wÀ-ÿ-])`, 'g') : null; return I[fam] = r;
  };
  const reperer = (t, mat) => {
    const o = Refs.articles(t, mat).map(([a, b, c, n]) => [a, b, Refs.idArt(c, n)]).filter(x => article(x[2])).map(([a, b, id]) => [a, b, '#/jurisprudence?vue=articles&id=' + id, article(id).ref]), x = index(famille(mat)); let m;
    const pose = (a, b, d) => { if (!o.some(y => a < y[1] && b > y[0])) o.push([a, b, lienJuris(d), sansHtml(d.ref)]); };
    RE.lastIndex = 0; while ((m = RE.exec(t))) { const k = jour(m), d = k ? (x.d[k]?.length === 1 ? x.d[k][0] : x.d[k]?.find(a => t.slice(m.index, m.index + m[0].length + 60).includes(Refs.cle(a.ref)))) : x.c[m[0].replace(/‑/g, '-')]; if (d) pose(m.index, m.index + m[0].length, d); }
    if (x.re) { x.re.lastIndex = 0; while ((m = x.re.exec(t))) pose(m.index, m.index + m[0].length, x.n[m[0]] || x.n[m[0].replace(/'/g, '’')]); }
    return o.filter(y => y[2]).sort((a, b) => a[0] - b[0]);
  };
  const poser = (racine, mat) => {
    const w = document.createTreeWalker(racine, 4, { acceptNode: n => n.data.length > 3 && !n.parentElement.closest('a,button,summary,h1,h2,textarea,select,label,.loi,.integral,.somm,form') ? 1 : 2 }), l = []; while (w.nextNode()) l.push(w.currentNode);
    l.forEach(n => { const r = reperer(n.data, mat); if (!r.length) return; const f = document.createDocumentFragment(); let p = 0; r.forEach(([a, b, h, t]) => { f.append(n.data.slice(p, a)); const e = document.createElement('a'); e.href = h; e.title = t; e.className = 'lien'; e.textContent = n.data.slice(a, b); f.append(e); p = b; }); f.append(n.data.slice(p)); n.replaceWith(f); });
  };
  return { poser, reperer, oublier() { I = {}; } };
})();

/* Décision étudiée dans un commentaire ou une notule : accès direct au texte. */
const decisionDe = e => {
  if (!['commentaire', 'notule'].includes(e.type)) return ''; const v = t => Liens.reperer(sansHtml(t), e.matiere).find(x => x[2].includes('#/arret/')), r = v(e.titre) || v(e.enonce), ref = r ? r[3] : e.decision; if (!ref) return '';
  return `<div class="decision"><h3>${ref}</h3><div class="actions">${boutonsArret(ref)}<a class="btn clair" href="${lienJuris({ ref })}">Fiche d’arrêt</a></div></div>`;
};
const blocDecision = a => { const p = (t, x) => x ? `<p><strong>${t}</strong> ${x}</p>` : ''; return `<details class="carte" data-slug="${a.slug}" data-mat="${a.matiere}"><summary><strong>${a.ref}</strong><span>${a.theme || ''}</span></summary><div class="prose">${p('Faits.', a.faits)}${p('Solution.', a.solution)}${p('Portée.', a.portee)}${a.remarque ? `<p class="note">${a.remarque}</p>` : ''}</div><div class="actions">${boutonsArret(a.ref)}<a class="btn clair" href="#/arret/${a.slug}?m=${a.matiere}">Fiche d’arrêt</a><button class="btn gris" data-a="pdf-arret" data-id="${a.slug}" data-m="${a.matiere}">Fiche d’arrêt en PDF</button>${a.fiche ? `<a class="btn clair" href="#/fiche/${a.fiche}">Ouvrir la fiche</a>` : ''}</div></details>`; };
Vues.jurisprudence = (_, q) => {
  const art = q.get('vue') === 'articles', m = q.get('matiere') || '', onglets = `<nav class="onglets" aria-label="Textes"><a href="#/jurisprudence" ${art ? '' : 'aria-current="page"'}>Décisions</a><a href="#/jurisprudence?vue=articles" ${art ? 'aria-current="page"' : ''}>Articles</a></nav>`;
  if (art) {
    const c = q.get('code') || '', X = explications(), l = (CD.articles || []).filter(a => !c || a.c === c), codes = [...new Set((CD.articles || []).map(a => a.c))];
    return titre('Articles', `${pluriel(l.length, 'article')} du cours, en entier.`) + onglets + `<div class="filtres"><select class="sel" data-filtre="code" aria-label="Code"><option value="">Tous les codes</option>${codes.map(k => `<option value="${k}" ${k === c ? 'selected' : ''}>${Refs.CODE[k][0]}</option>`).join('')}</select><input class="sel chj" type="search" data-juri placeholder="Numéro ou mot du texte" aria-label="Chercher un article"></div>` +
      codes.filter(k => !c || k === c).map(k => `<section class="juris"><h2 class="ue">${Refs.CODE[k][0]}</h2>${l.filter(a => a.c === k).map(a => { const e = X[a.id] || [], d = [...new Map(e.map(([t, f]) => [f.id, f])).values()]; return `<details class="carte" data-slug="${a.id}" ${a.mat ? `data-mat="${a.mat}"` : ''}><summary><strong>${a.ref}</strong><span>${a.t || [...new Map(d.map(f => [f.titre, f.titre])).values()].slice(0, 2).join(', ')}</span></summary>${expliquer(a.id)}${e.length ? `<div class="expl prose"><h4>Dans les fiches</h4>${[...new Set(e.map(x => x[0]))].slice(0, 4).map(t => `<p>${t}</p>`).join('')}</div>` : ''}${corpsArticle(a)}${d.length ? `<div class="actions">${d.slice(0, 4).map(f => `<a class="btn clair" href="#/fiche/${f.id}">${f.titre}</a>`).join('')}</div>` : ''}</details>`; }).join('')}</section>`).join('');
  }
  const l = toutesDecisions().filter(a => !m || a.matiere === m), mats = CD.matieres.filter(x => l.some(a => a.matiere === x.id));
  return titre('Jurisprudence', `${pluriel(l.length, 'décision')} du cours, par matière.`) + onglets + `<div class="filtres"><select class="sel" data-filtre="matiere" aria-label="Matière">${optsMatieres(m, 'Toutes les matières')}</select><input class="sel chj" type="search" data-juri placeholder="Nom, date, numéro, thème" aria-label="Chercher une décision"></div>` +
    (l.length ? mats.map(x => `<section class="juris"><h2 class="ue">${x.titre}</h2>${l.filter(a => a.matiere === x.id).map(blocDecision).join('')}</section>`).join('') : vide('Aucune décision ici', 'Ce cours ne cite pas de décision.', ''));
};
/* Ouvre la décision ou l’article demandé par l’adresse. */
const viser = q => { const v = q.get('a') || q.get('id'); if (!v) return; const d = [...document.querySelectorAll('#vue [data-slug]')].filter(x => x.dataset.slug === v).sort((a, b) => b.textContent.length - a.textContent.length)[0]; if (!d) return toast('Ce texte n’est pas dans la liste.'); d.open = true; d.classList.add('vise'); setTimeout(() => d.scrollIntoView({ block: 'start' }), 30); };
Vues.lexique = (_, q) => {
  const m = q.get('matiere') || '', l = CD.lexique.filter(x => !m || x.matiere === m).sort((a, b) => a.t.localeCompare(b.t, 'fr')), init = x => x.t.normalize('NFD')[0].toUpperCase(), L = [...new Set(l.map(init))];
  return titre('Lexique', `${pluriel(l.length, 'mot')} à connaître, en langage simple.`) + `<div class="filtres"><select class="sel" data-filtre="matiere" aria-label="Matière">${optsMatieres(m, 'Toutes les matières')}</select><input class="sel chj" type="search" data-juri placeholder="Chercher un mot" aria-label="Chercher un mot"></div>` +
    (l.length ? L.map(c => `<section class="juris"><h2 class="ue">${c}</h2><div class="lex">${l.filter(x => init(x) === c).map(x => `<div class="carte mot" data-mat="${x.matiere}"><h3>${x.t}</h3><p>${x.d}</p><div class="pied"><span>${matiere(x.matiere).titre}</span><span>${x.fiche ? `<a href="#/fiche/${x.fiche}">Voir la fiche</a> ` : ''}${Progres.boutonLexique(x.t)}</span></div></div>`).join('')}</div></section>`).join('') : vide('Aucun mot ici', 'Choisis une autre matière.', ''));
};
Vues.sources = () => titre('Sources', 'Vérifie toujours un article ou un arrêt sur le site officiel avant de le citer.') +
  [['Codes, sur Légifrance', CODES.map(([n, a, id]) => [n, a, 'https://www.legifrance.gouv.fr/codes/texte_lc/' + id])], ...SOURCES].map(([t, l]) => `<h2 class="ue">${t}</h2><div class="grille">${l.map(([n, d, u]) => `<a class="carte tuile" href="${u}" target="_blank" rel="noopener"><h3>${n}</h3><p>${d}</p></a>`).join('')}</div>`).join('');
document.addEventListener('input', e => {
  if (!('juri' in e.target.dataset)) return;
  const n = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f.]/g, '').replace(/’/g, "'"), v = n(e.target.value.trim());
  document.querySelectorAll('.juris').forEach(s => { let k = 0; s.querySelectorAll('details,.mot,.faute,.mf').forEach(d => { const ok = n(d.textContent).includes(v); d.hidden = !ok; k += ok; }); s.hidden = !k; });
});
window.addEventListener('beforeprint', () => document.querySelectorAll('.prose details').forEach(d => { d.open = true; }));
