/* Fichiers PDF créés dans le navigateur, sans service extérieur : fiches, fiches d’arrêt et décisions. */
const Pdf = (() => {
  const N = '278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584'.split(',').map(Number);
  const G = '278,333,474,556,556,889,722,238,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,333,333,584,584,584,611,975,722,722,722,722,667,611,778,722,278,556,722,611,833,722,778,667,778,722,667,611,722,667,944,667,667,611,333,278,333,584,556,333,556,611,556,611,556,333,611,611,278,278,556,278,889,611,611,611,611,389,556,333,611,556,778,556,556,500,389,280,389,584'.split(',').map(Number);
  const WIN = { '€': 128, '…': 133, 'Œ': 140, '‘': 145, '’': 146, '“': 147, '”': 148, '•': 149, '–': 150, '—': 151, '™': 153, '›': 155, 'œ': 156 }, LARG = { '€': 556, '…': 1000, 'Œ': 1000, '‘': 222, '’': 222, '“': 333, '”': 333, '•': 350, '–': 556, '—': 1000, '™': 1000, '›': 333, 'œ': 944, '«': 556, '»': 556, '°': 400, ' ': 278, '§': 556, '²': 333, '·': 278 };
  const SUB = { '→': '->', '⇒': '=>', '←': '<-', '≥': '>=', '≤': '<=', '≠': 'différent de', '−': '-', '‑': '-', ' ': ' ', ' ': ' ', '✓': '-', '●': '•', '▪': '•', 'ł': 'l', 'Ł': 'L', 'đ': 'd', 'Đ': 'D', 'β': 'bêta', 'α': 'alpha', '─': '-', '„': '"', '‚': ',', '‹': '<', '′': "'", '″': '"' };
  const propre = s => [...s.replace(/[^\x00-\xff]/g, c => SUB[c] ?? c)].map(c => c.charCodeAt(0) < 256 || WIN[c] ? c : [...c.normalize('NFKD')].filter(x => x.charCodeAt(0) < 256).join('')).join('');
  const larg = (s, g, t) => { let w = 0; for (const c of s) { let n = LARG[c]; if (n === undefined) { const b = c.normalize('NFD').charCodeAt(0); n = (g ? G : N)[b - 32] ?? 556; } w += n; } return w * t / 1000; };
  const litt = s => '(' + [...s].map(c => { const n = WIN[c] || c.charCodeAt(0); return n === 40 || n === 41 || n === 92 ? '\\' + c : n < 32 || n > 126 ? '\\' + n.toString(8).padStart(3, '0') : c; }).join('') + ')';
  const ST = { h1: [19, 1, 0, 10, '.05 .05 .06'], chapo: [11, 0, 0, 12, '.4 .4 .43'], h2: [14, 1, 14, 6, '.09 .25 .7'], h3: [11.5, 1, 9, 4, '.05 .05 .06'], p: [10.5, 0, 0, 6, '.16 .16 .18'], li: [10.5, 0, 0, 3.5, '.16 .16 .18'], note: [10.5, 0, 3, 8, '.09 .25 .7'], petit: [8.5, 0, 6, 4, '.4 .4 .43'] };
  const SURL = { jaune: '1 .91 .45', vert: '.71 .93 .78', bleu: '.74 .85 1', rose: '1 .77 .84' }; // surlignages personnels
  /* Découpe du HTML en blocs : [style, [[texte, gras], …]] */
  function blocs(html) {
    const d = new DOMParser().parseFromString(html, 'text/html').body, out = []; let c = null;
    const ouvrir = s => { c = [s, []]; out.push(c); };
    const aller = (n, s, g, hl) => n.childNodes.forEach(x => {
      if (x.nodeType === 3) { const t = x.textContent.replace(/[ \t\r\n]+/g, ' '); if (t.trim() || c && t) { if (!c) ouvrir(s); c[1].push([t, g, hl]); } return; }
      if (x.nodeType !== 1 || /^(DETAILS|BUTTON|SCRIPT|STYLE)$/.test(x.tagName)) return; const T = x.tagName;
      if (T === 'BR') { c = null; return; }
      const b = { H1: 'h1', H2: 'h2', H3: 'h3', H4: 'h3', P: x.className === 'note' || x.className === 'chapo' || x.className === 'petit' ? x.className : s === 'li' ? 'li' : 'p', LI: 'li', TR: 'p' }[T];
      const h = T === 'MARK' && SURL[(x.className.match(/an-(jaune|vert|bleu|rose)/) || [])[1]] || hl;
      if (b) { c = null; ouvrir(b); aller(x, b, g, h); c = null; } else if (/^(DIV|UL|OL|TABLE|TBODY|THEAD|SECTION|ARTICLE)$/.test(T)) { c = null; aller(x, s, g, h); c = null; } else { aller(x, s, g || /^(STRONG|B|TH)$/.test(T), h); if (T === 'TD' || T === 'TH') c?.[1].push([' | ', 0]); }
    });
    aller(d, 'p', 0); return out.filter(b => b[1].some(r => r[0].trim()));
  }
  function creer(html) {
    const X = 56, L = 595 - 2 * X, BAS = 58, pages = []; let o = '', y = 0;
    const page = () => { if (o) pages.push(o); o = ''; y = 842 - 56; }; page();
    blocs(html).forEach(([s, runs]) => {
      const [t, gras, av, ap, coul] = ST[s], r = s === 'li' ? 14 : s === 'note' ? 10 : 0, h = t * 1.42, mots = [], lignes = [[]]; let w = 0, colle = true;
      runs.forEach(([tx, g, hl]) => propre(tx).split(/( )/).forEach(m => { if (m === ' ') { colle = false; return; } if (!m) return; const b = g || gras, wm = larg(m, b, t); if (colle && mots.length) mots.at(-1).push([m, b, wm, hl]); else mots.push([[m, b, wm, hl]]); colle = true; }));
      mots.forEach(m => { const wm = m.reduce((a, b) => a + b[2], 0), e = larg(' ', 0, t); if (w && w + e + wm > L - r) { lignes.push([]); w = 0; } lignes.at(-1).push(m); w += (w ? e : 0) + wm; });
      if (y < 786) y -= av; if (y - h * Math.min(lignes.length, 2) - (s[0] === 'h' ? 34 : 0) < BAS) page();
      lignes.forEach((l, i) => {
        if (y - h < BAS) page(); y -= h;
        if (s === 'note') o += `.75 .83 1 rg ${X} ${(y - 3).toFixed(1)} 3 ${h.toFixed(1)} re f\n`;
        { let cx = X + r; const e = larg(' ', 0, t); l.forEach((m, k) => { if (k) { const av = l[k - 1].at(-1)[3]; if (av && av === m[0][3]) o += `${av} rg ${cx.toFixed(1)} ${(y - t * .3).toFixed(1)} ${e.toFixed(1)} ${(t * 1.22).toFixed(1)} re f\n`; cx += e; } m.forEach(([, , w, hl]) => { if (hl) o += `${hl} rg ${cx.toFixed(1)} ${(y - t * .3).toFixed(1)} ${w.toFixed(1)} ${(t * 1.22).toFixed(1)} re f\n`; cx += w; }); }); }
        o += `BT ${coul} rg ${X + r} ${y.toFixed(1)} Td `; if (s === 'li' && !i) o += `/F1 ${t} Tf -11 0 Td (\\225) Tj 11 0 Td `;
        let b = -1, tx = ''; const vider = () => { if (tx) o += `/F${b ? 2 : 1} ${t} Tf ${litt(tx)} Tj `; tx = ''; };
        l.forEach((m, k) => { if (k) tx += ' '; m.forEach(([q, g]) => { g = g ? 1 : 0; if (g !== b) { const esp = /^ $/.test(tx) && b < 0; if (!esp) vider(); b = g; } tx += q; }); }); vider(); o += 'ET\n';
      }); y -= ap;
    });
    pages.push(o);
    const obj = ['<</Type/Catalog/Pages 2 0 R>>', `<</Type/Pages/Count ${pages.length}/Kids[${pages.map((_, i) => `${5 + i * 2} 0 R`).join(' ')}]>>`, ...['Helvetica', 'Helvetica-Bold'].map(f => `<</Type/Font/Subtype/Type1/BaseFont/${f}/Encoding/WinAnsiEncoding>>`)];
    pages.forEach((p, i) => { const pied = `CampusDroit, campusdroit.github.io`, n = `${i + 1} / ${pages.length}`; p += `BT .45 .45 .48 rg /F1 8 Tf ${X} 32 Td ${litt(pied)} Tj ET BT /F1 8 Tf ${(595 - X - larg(n, 0, 8)).toFixed(1)} 32 Td ${litt(n)} Tj ET`; obj.push(`<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Resources<</Font<</F1 3 0 R/F2 4 0 R>>>>/Contents ${6 + i * 2} 0 R>>`, `<</Length ${p.length}>>\nstream\n${p}\nendstream`); });
    let f = '%PDF-1.4\n'; const pos = obj.map((b, i) => { const n = f.length; f += `${i + 1} 0 obj\n${b}\nendobj\n`; return n; }), x = f.length;
    return f + `xref\n0 ${obj.length + 1}\n0000000000 65535 f \n${pos.map(n => String(n).padStart(10, '0') + ' 00000 n \n').join('')}trailer\n<</Size ${obj.length + 1}/Root 1 0 R>>\nstartxref\n${x}\n%%EOF`;
  }
  function telecharger(html, nom) {
    const n = sansHtml(nom).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^\w]+/g, '-').replace(/^-|-$/g, '').slice(0, 80).toLowerCase() + '.pdf';
    Fichier.enregistrer(new Blob([creer(html)], { type: 'application/pdf' }), n, sansHtml(nom)).then(r => { if (r === 'telecharge') toast('PDF téléchargé'); });
  }
  const liste = (t, l, f) => l?.length ? `<h2>${t}</h2><ul>${l.map(x => `<li>${f(x)}</li>`).join('')}</ul>` : '';
  const fiche = f => `<h1>${f.titre}</h1><p class="chapo">${matiere(f.matiere).titre}. ${f.resume}</p>${f.plan.map(p => `<h2>${p.titre}</h2>${p.html}`).join('')}${liste('À retenir', f.aRetenir, x => x)}${liste('Articles à connaître', f.articles, a => `<strong>${a.ref} :</strong> ${a.texte}`)}${liste('Jurisprudence', f.arrets, a => `<strong>${a.ref} :</strong> ${a.portee}`)}${liste('Pièges à éviter', f.pieges, x => x)}${liste('Cartes mémo', f.cartes, c => `<strong>${c.q}</strong> ${c.r}`)}${f.source ? `<p class="petit">Source : ${f.source}</p>` : ''}`;
  /* La fiche telle qu’elle est affichée : mêmes abréviations développées, mêmes surlignages personnels. */
  const affichee = (z, f) => {
    const c = z.cloneNode(true); c.querySelectorAll('.noprint,.tags,.actions,button,textarea,nav,.an-reprise,details,.sources-fiche .gd-enc').forEach(x => x.remove());
    c.querySelectorAll('.chapo').forEach(x => { x.textContent = matiere(f.matiere).titre + '. ' + x.textContent; });
    return c.innerHTML + liste('Cartes mémo', f.cartes, k => `<strong>${k.q}</strong> ${k.r}`);
  };
  const arret = a => `<h1>${a.ref}</h1><p class="chapo">Fiche d’arrêt, ${matiere(a.matiere).titre}${a.theme ? '. ' + a.theme : ''}</p>${[['Faits', a.faits], ['Solution', a.solution], ['Portée', a.portee]].map(([t, x]) => x ? `<h2>${t}</h2><p>${x}</p>` : '').join('')}${a.remarque ? `<p class="note">${a.remarque}</p>` : ''}${liensArret(a.ref).map(([n, u]) => `<p class="petit">${n} : ${u}</p>`).join('')}`;
  const decision = x => `<h1>${esc(x.t)}</h1>${x.s?.length ? `<h2>Sommaire officiel</h2>${x.s.map(l => `<p>${esc(l)}</p>`).join('')}<h2>Texte de la décision</h2>` : ''}${lignesArret(x)}<p class="petit">Texte officiel : ${esc(x.u)}</p>`;
  return { creer, telecharger, html: { fiche, arret, decision }, A: {
    'pdf-fiche'(b) { const f = CD.fiches.find(x => x.id === b.dataset.id), z = document.querySelector(`[data-annot="fiche:${f.id}"]`); telecharger(z ? affichee(z, f) : fiche(f), f.titre); },
    'pdf-arret'(b) { const a = toutesDecisions().find(x => x.slug === b.dataset.id); telecharger(arret(a), 'fiche ' + a.ref); },
    async 'pdf-texte'(b) { b.disabled = true; try { const x = await Textes.charger(b.dataset.id); telecharger(decision(x), x.t); } catch (e) { toast(e.message); } b.disabled = false; },
  } };
})();
