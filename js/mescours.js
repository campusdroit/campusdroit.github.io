/* Mes cours : lit un document (.docx, .pdf, .txt, .md), en extrait le plan et crée une fiche au format du site.
   La fiche est rangée dans le compte sous forme de texte simple, jamais de HTML. */
const Lecture = {
  async inflate(u8, f) { return new Uint8Array(await new Response(new Blob([u8]).stream().pipeThrough(new DecompressionStream(f))).arrayBuffer()); },
  async docx(buf) {
    const b = new Uint8Array(buf), v = new DataView(buf); let e = b.length - 22; while (e >= 0 && v.getUint32(e, true) !== 0x06054b50) e--;
    if (e < 0) throw Error('Ce document Word est illisible.');
    let p = v.getUint32(e + 16, true), xml = '';
    for (let i = v.getUint16(e + 10, true); i--;) {
      const n = v.getUint16(p + 28, true), nom = new TextDecoder().decode(b.subarray(p + 46, p + 46 + n));
      if (nom === 'word/document.xml') { const o = v.getUint32(p + 42, true), d = o + 30 + v.getUint16(o + 26, true) + v.getUint16(o + 28, true), z = b.subarray(d, d + v.getUint32(p + 20, true)); xml = new TextDecoder().decode(v.getUint16(p + 10, true) ? await this.inflate(z, 'deflate-raw') : z); }
      p += 46 + n + v.getUint16(p + 30, true) + v.getUint16(p + 32, true);
    }
    const W = 'http://schemas.openxmlformats.org/wordprocessingml/2006/main', g = (x, t) => [...x.getElementsByTagNameNS(W, t)];
    return g(new DOMParser().parseFromString(xml, 'text/xml'), 'p').map(x => {
      const t = [...x.getElementsByTagNameNS(W, '*')].map(n => n.localName === 't' ? n.textContent : n.localName === 'tab' || n.localName === 'br' ? ' ' : '').join('').trim(), s = g(x, 'pStyle')[0]?.getAttributeNS(W, 'val') || '';
      if (!t) return ''; const h = s.match(/(?:heading|titre)\s?(\d)/i);
      return h ? '#'.repeat(Math.min(3, +h[1])) + ' ' + t : g(x, 'numPr').length ? '- ' + t : t;
    }).join('\n');
  },
  /* Texte d’un PDF : on décompresse chaque page et on traduit ses polices. Un PDF scanné ne contient pas de texte. */
  async pdf(buf) {
    const lat = u => { let r = ''; for (let i = 0; i < u.length; i += 8192) r += String.fromCharCode.apply(null, u.subarray(i, i + 8192)); return r; }, b = new Uint8Array(buf), s = lat(b), O = {}, oct = x => Uint8Array.from(x, c => c.charCodeAt(0) & 255);
    if (/\/Encrypt\s+\d+ \d+ R/.test(s)) throw Error('Ce PDF est protégé. Copie son texte, puis colle-le dans le cadre.');
    const flux = async (d, deb) => { let l = +(d.match(/\/Length (\d+)(?! \d+ R)/) || [])[1]; if (!l) { const f = s.indexOf('endstream', deb); l = f - deb; } const z = b.subarray(deb, deb + l); if (!/FlateDecode/.test(d)) return z; try { return await this.inflate(z, 'deflate'); } catch { const f = s.indexOf('endstream', deb); for (const k of [1, 2, 0]) try { return await this.inflate(b.subarray(deb, f - k), 'deflate'); } catch { /* essai suivant */ } return new Uint8Array(); } };
    const re = /(\d+) 0 obj\b/g; let m;
    while ((m = re.exec(s))) {
      const i = m.index + m[0].length, fin = s.indexOf('endobj', i), st = s.indexOf('stream', i);
      if (st > 0 && st < fin) { let d = st + 6; if (s[d] === '\r') d++; if (s[d] === '\n') d++; O[m[1]] = { d: s.slice(i, st), deb: d }; const e = s.indexOf('endstream', d); if (e > 0) re.lastIndex = e; } else O[m[1]] = { d: s.slice(i, fin) };
    }
    for (const o of Object.values(O).filter(o => /\/ObjStm/.test(o.d))) { const t = lat(await flux(o.d, o.deb)), n = +o.d.match(/\/N (\d+)/)[1], f = +o.d.match(/\/First (\d+)/)[1], h = t.slice(0, f).trim().split(/\s+/).map(Number); for (let i = 0; i < n; i++) O[h[2 * i]] ||= { d: t.slice(f + h[2 * i + 1], i + 1 < n ? f + h[2 * i + 3] : undefined) }; }
    const ref = (d, k) => { const x = d.match(new RegExp('/' + k + '\\s*(\\d+) 0 R')); return x && O[x[1]]; };
    const dico = (d, k) => { const r = ref(d, k); if (r) return r.d; const i = d.search(new RegExp('/' + k + '\\s*<<')); if (i < 0) return ''; let j = d.indexOf('<<', i), n = 0, a = j; do { if (d.startsWith('<<', j)) { n++; j += 2; } else if (d.startsWith('>>', j)) { n--; j += 2; } else j++; } while (n && j < d.length); return d.slice(a, j); };
    const polices = {}, police = async id => {
      if (id in polices) return polices[id]; const d = O[id]?.d || '', u = ref(d, 'ToUnicode'), e = /MacRoman/.test(d) || /MacRoman/.test(ref(d, 'Encoding')?.d || '') ? 'macintosh' : 'windows-1252', P = polices[id] = { n: /\/Type0/.test(d) ? 2 : 1, m: null, e: new TextDecoder(e) }; if (!u) return P;
      const t = lat(await flux(u.d, u.deb)), M = P.m = {}, ch = h => h.replace(/\s/g, '').match(/.{4}/g)?.map(x => String.fromCharCode(parseInt(x, 16))).join('') || '', N = h => parseInt(h, 16);
      for (const [, z] of t.matchAll(/beginbfchar([\s\S]*?)endbfchar/g)) for (const [, a, c] of z.matchAll(/<([\da-f]+)>\s*<([\da-f\s]+)>/gi)) M[N(a)] = ch(c);
      for (const [, z] of t.matchAll(/beginbfrange([\s\S]*?)endbfrange/g)) for (const [, a, c, x, l] of z.matchAll(/<([\da-f]+)>\s*<([\da-f]+)>\s*(?:<([\da-f\s]+)>|\[([^\]]*)\])/gi)) { if (l) [...l.matchAll(/<([\da-f]+)>/gi)].forEach((y, i) => { M[N(a) + i] = ch(y[1]); }); else { const q = ch(x), k = q.charCodeAt(q.length - 1); for (let i = N(a); i <= N(c) && i - N(a) < 65536; i++) M[i] = q.slice(0, -1) + String.fromCharCode(k + i - N(a)); } }
      return P;
    };
    const A0 = new TextDecoder('windows-1252'), pages = Object.values(O).filter(o => /\/Type\s*\/Page\b(?!s)/.test(o.d)), lignes = [];
    for (const pg of pages) {
      let res = dico(pg.d, 'Resources'), par = pg; while (!res && (par = ref(par.d, 'Parent'))) res = dico(par.d, 'Resources');
      const F = {}; for (const [, n, id] of dico(res, 'Font').matchAll(/\/([^\s/<>[\]]+)\s+(\d+) 0 R/g)) F[n] = await police(id);
      const c = pg.d.match(/\/Contents\s*(?:\[([^\]]*)\]|(\d+) 0 R)/); if (!c) continue;
      let t = ''; for (const [, id] of (c[1] || c[2] + ' 0 R').matchAll(/(\d+) 0 R/g)) if (O[id]?.deb) t += lat(await flux(O[id].d, O[id].deb)) + '\n';
      let po = { n: 1 }, x = 0, y = 0, lx = 0, ly = 0, E = 1, L = 0, out = []; const dec = u => { const ansi = po.e || A0; if (po.m) { let r = ''; for (let i = 0; i < u.length; i += po.n) r += po.m[po.n === 2 ? u[i] << 8 | u[i + 1] : u[i]] ?? (po.n === 1 ? ansi.decode(u.subarray(i, i + 1)) : ''); return r; } return po.n === 2 ? '' : ansi.decode(u); };
      const chaine = z => { if (z[0] === '<') { const h = z.slice(1, -1).replace(/\s/g, ''); return dec(Uint8Array.from((h.length % 2 ? h + '0' : h).match(/../g) || [], q => parseInt(q, 16))); } return dec(oct(z.slice(1, -1).replace(/\\(\d{1,3}|\r?\n|[\s\S])/g, (_, q) => /^\d/.test(q) ? String.fromCharCode(parseInt(q, 8)) : ({ n: '\n', r: '\r', t: '\t', b: '\b', f: '\f' })[q] ?? (/\n/.test(q) ? '' : q)))); };
      let M = [1, 0, 0, 1, 0, 0]; const Q = [], ajoute = v => { if (v) out.push([M[1] * x + M[3] * y + M[5], M[0] * x + M[2] * y + M[4], v]); }, pile = [];
      for (const [k] of t.matchAll(/\((?:\\[\s\S]|[^\\()]|\((?:\\[\s\S]|[^\\()])*\))*\)|<<|>>|<[\da-fA-F\s]*>|\[|\]|\/[^\s/<>[\]()]*|[-+]?\d*\.?\d+|[A-Za-z'"*]+\d?/g)) {
        if (/^[(<[\]/\d.+-]/.test(k) && k !== '<<') { pile.push(k); continue; }
        const n = pile.slice(-6).map(Number);
        if (k === 'q') Q.push(M); else if (k === 'Q') M = Q.pop() || M; else if (k === 'cm') { const [a, b2, c2, d, e, f] = n; M = [a * M[0] + b2 * M[2], a * M[1] + b2 * M[3], c2 * M[0] + d * M[2], c2 * M[1] + d * M[3], e * M[0] + f * M[2] + M[4], e * M[1] + f * M[3] + M[5]]; }
        else if (k === 'Tf') po = F[(pile.at(-2) || '').slice(1)] || { n: 1 };
        else if (k === 'BT') { x = y = lx = ly = 0; E = 1; } else if (k === 'Tm') { lx = x = n[4]; ly = y = n[5]; E = n[3] || 1; }
        else if (k === 'Td' || k === 'TD') { lx = x = lx + pile.at(-2) * E; ly = y = ly + pile.at(-1) * E; if (k === 'TD') L = -pile.at(-1); }
        else if (k === 'TL') L = +pile.at(-1); else if (k === 'T*') { ly = y = ly - L * E; x = lx; }
        else if (k === 'Tj' || k === "'") { if (k === "'") { ly = y = ly - L * E; } ajoute(chaine(pile.at(-1) || '()')); x += .01; }
        else if (k === 'TJ') { let r = ''; pile.slice(pile.lastIndexOf('[') + 1).forEach(z => { if (/^[(<]/.test(z)) r += chaine(z); else if (+z < -180) r += ' '; }); ajoute(r); x += .01; }
        pile.length = 0;
      }
      let dy = null, l = ''; out.forEach(([a, , v]) => { if (dy !== null && Math.abs(a - dy) > 2.5) { lignes.push(l); if (Math.abs(a - dy) > 26) lignes.push(''); l = ''; } else if (l && !/\s$/.test(l) && /^[A-ZÀ-Ý]/.test(v) && /[.:;,]$/.test(l)) l += ' '; l += v; dy = a; }); lignes.push(l, '');
    }
    return lignes.map(x => x.replace(/\s+/g, ' ').trim()).join('\n');
  },
  async fichier(f) {
    if (f.size > 25e6) throw Error('Ce fichier dépasse 25 Mo. Découpe-le par chapitre.');
    const n = f.name.toLowerCase(), t = n.endsWith('.docx') ? await this.docx(await f.arrayBuffer()) : n.endsWith('.pdf') ? await this.pdf(await f.arrayBuffer()) : /\.(txt|md)$/.test(n) ? await f.text() : null;
    if (t === null) throw Error('Format non lu. Utilise un fichier .docx, .pdf, .txt ou .md, ou colle ton texte.');
    if (t.replace(/\s/g, '').length < 80) throw Error('Aucun texte trouvé. Si c’est un document scanné, copie son texte à la main.');
    return this.structurer(t);
  },
  /* Reconnaît les titres et recolle les lignes coupées. Résultat : « # titre », « - puce », paragraphes. */
  structurer(t) {
    const G = /^(?:(?:chapitre|titre|partie|section|leçon|séance|introduction|conclusion)\b.{0,130}|[IVX]{1,5}\s?[.)–-]\s*(?=\S).{2,130}|§\s?\d.{0,130})$/i, P = /^(?:[A-H]|\d{1,2}(?:\.\d{1,2}){0,3}|[a-h])\s?[.)–-]\s*(?=\S).{2,110}$/;
    // ligatures, et « ti » perdu par certains PDF de Word (« déclara2on », « sanc*ons »)
    t = t.replace(/\r/g, '').replace(/ﬁ/g, 'fi').replace(/ﬂ/g, 'fl').replace(/ﬀ/g, 'ff').replace(/ﬃ/g, 'ffi').replace(/ﬄ/g, 'ffl').replace(/([a-zà-ÿ])[0-9*;](?=[a-zà-ÿ])/g, '$1ti').replace(/([a-zà-ÿ]{2}[a-ceg-su-zà-ÿ])-(?=ons?\b)/g, '$1ti');
    const l = t.split('\n').map(x => x.replace(/\s+/g, ' ').trim()), o = [], freq = {}; l.forEach(x => { if (x.length > 3 && x.length < 90) freq[x] = (freq[x] || 0) + 1; });
    let vide = true, grand = l.some(x => /^# /.test(x));
    for (let i = 0; i < l.length; i++) {
      let x = l[i]; if (!x) { vide = true; continue; } if (/^(?:page\s*)?\d{0,4}(?:\s*(?:\/|sur)\s*\d+)?$/i.test(x) || freq[x] > 3) continue; // numéros de page, en-têtes répétés
      const p = o.at(-1); let n = /^#{1,3} /.test(x) ? 0 : G.test(x) ? 1 : P.test(x) ? 2 : x.length > 3 && x.length < 90 && x === x.toUpperCase() && /[A-ZÀ-Ý]{3}/.test(x) ? 3 : null;
      if (n === 1 || n === 2) { let j = i, y = x; while (l[j + 1] && /^[a-zà-ÿ(«]/.test(l[j + 1]) && y.length < 170) y += ' ' + l[++j]; if (y.length > 150 || /[;,.]$/.test(y) && y.length > 60) n = null; else { x = y; i = j; } }
      if (n === 0) o.push(x); else if (/^[•●▪◦‣·o➢➔→–—-]\s+/.test(x)) o.push('- ' + x.replace(/^\S+\s+/, ''));
      else if (n) { const h = n === 2 && grand ? '## ' : '# '; if (n !== 2) grand = true; o.push(h + (n === 3 ? x[0] + x.slice(1).toLowerCase() : x).replace(/\s*:$/, '')); }
      else if (p && !/^#/.test(p) && (!/[.!?:»]$/.test(p) || /^[a-zà-ÿ(]/.test(x)) && (!vide || /^[a-zà-ÿ(,;]/.test(x))) o[o.length - 1] = p.replace(/([a-zà-ÿ])-$/, '$1') + (/[a-zà-ÿ]-$/.test(p) ? '' : ' ') + x; else o.push(x);
      vide = false;
    }
    return o.filter((x, i) => !(/^#/.test(x) && x === o.slice(0, i).reverse().find(y => /^#/.test(y) && y.match(/^#+/)[0] === x.match(/^#+/)[0]))).join('\n'); // titre répété d’une diapositive à l’autre
  },
};

/* Entraînements tirés d’une fiche personnelle : QCM, questions de cours et oral. Tout vient du cours. */
function Entrainement(f) {
  const T = h => sansHtml(h).replace(/\s+/g, ' ').trim(), o = { matiere: f.matiere, fiche: f.id, perso: true, source: 'Créé avec ton cours' }, doc = h => new DOMParser().parseFromString(h, 'text/html').body, uniq = l => [...new Set(l)];
  const P = f.plan.map(p => { const d = doc(p.html); d.querySelectorAll('details').forEach(x => x.remove()); return { t: p.titre, h: d.innerHTML, l: [...d.querySelectorAll('li,p')].map(x => x.textContent.trim()).filter(x => x.length > 25) }; }).filter(p => p.l.length), Q = [], bon = (q, b, faux, explication) => { const a = uniq(faux.filter(x => x !== b)).sort((x, y) => Math.abs(x.length - b.length) - Math.abs(y.length - b.length)).slice(0, 3); if (a.length > 1) Q.push({ q, choix: [b, ...a], bonnes: [0], explication }); };
  const defs = f.cartes.filter(c => c.q.startsWith('Définis : ')).map(c => [c.q.slice(10), c.r, c.r.replace(/^.*?\b(est|désigne|signifie|se définit comme|correspond à)\s+/, '')]);
  defs.slice(0, 5).forEach(([m, r, d]) => bon(`Quelle est la définition de : ${m} ?`, d, defs.map(x => x[2]), r));
  f.articles.slice(0, 12).forEach(a => { if (Q.length < 9 && a.texte.length < 330 && a.texte.split(a.ref).join('').length > 60) bon(`Quel texte est cité pour cette règle ? « ${a.texte.split(a.ref).join('…')} »`, a.ref, f.articles.filter(x => !a.texte.includes(x.ref)).map(x => x.ref), a.texte); });
  const NB = /\b(\d{1,3}|un|deux|trois|quatre|cinq|six|dix|quinze|vingt|trente)(\s(?:jours?|mois|ans?|années?|%|euros?))(?![\wà-ÿ])/i;
  P.flatMap(p => p.l).filter(x => NB.test(x) && x.length < 300).slice(0, 4).forEach(x => { const m = x.match(NB), l = /^\d/.test(m[1]) ? [1, 2, 3, 5, 6, 10, 15, 30, 50].map(String) : ['deux', 'trois', 'cinq', 'six', 'dix', 'trente']; const k = (l.indexOf(m[1].toLowerCase()) + 1), a = [...l.slice(k), ...l].filter(y => y !== m[1].toLowerCase()).slice(0, 3); Q.push({ q: `Complète : « ${esc(x.replace(NB, '…$2'))} »`, choix: [m[1], ...a], bonnes: [0], explication: esc(x) }); });
  if (P.length > 2) P.forEach(p => { const x = p.l.find(y => y.length > 50 && y.length < 280); if (x && Q.length < 15) bon(`Dans quelle partie du cours se trouve cette idée ? « ${esc(x)} »`, p.t, P.map(y => y.t), `Elle est dans « ${p.t} ».`); });
  const R = [], bar = l => l.map(([critere, points]) => ({ critere, points }));
  if (Q.length > 2) R.push(CD.melanger({ ...o, id: f.id + '-qcm', type: 'qcm', titre: `QCM : ${f.titre}`, duree: Math.max(3, Q.length), questions: Q }));
  const qu = (n, titre, en, c) => R.push({ ...o, id: `${f.id}-q${n}`, type: 'question', titre, duree: n ? 20 : 45, enonce: `<p><strong>${en}</strong></p><p>Définis les notions, donne les règles avec leurs textes, puis un exemple. Annonce un plan.</p>`, corrige: c, bareme: bar([['Définitions et textes exacts', 5], ['Règles et conditions complètes', 8], ['Jurisprudence ou exemples', 3], ['Plan apparent et réponse claire', 4]]) });
  if (P.length) qu(0, `Question de synthèse : ${f.titre}`, `Présente l’essentiel : ${f.titre}.`, P.map(p => ({ titre: p.t, html: p.h }))); if (P.length > 1) P.filter(p => p.l.length > 1).slice(0, 6).forEach((p, i) => qu(i + 1, p.t, `${p.t} : explique cette partie du cours.`, [{ titre: 'Ce qu’il faut dire', html: p.h }]));
  const S = P.filter(p => p.l.length > 1).slice(0, 12).map(p => ({ sujet: p.t, attendus: p.l.slice(0, 6).map(esc), questions: defs.filter(d => p.l.some(x => esc(x).includes(d[1]))).slice(0, 2).map(d => `Comment définis-tu : ${d[0]} ?`).concat('Quel exemple concret peux-tu donner ?') }));
  if (S.length && !/compta/.test(f.matiere)) R.push({ ...o, id: f.id + '-oral', type: 'oral', titre: `Oral : ${f.titre}`, preparation: 10, passage: 5, duree: 15, sujets: S, bareme: bar([['Introduction : définition, texte, annonce du plan', 5], ['Points attendus présents', 8], ['Illustration par un arrêt ou un exemple', 3], ['Voix, rythme et réponses au jury', 4]]) });
  return R;
}
const MesCours = {
  /* Construit une fiche complète à partir du texte structuré. Tout vient du cours : rien n’est inventé. */
  fiche(c) {
    const gras = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/^([^:.]{3,48}) :/, '<strong>$1 :</strong>'), S = []; let s = null;
    (/^#/m.test(c.texte) ? c.texte : Lecture.structurer(c.texte)).split('\n').map(x => x.trim()).filter(Boolean).forEach(x => { const h = x.match(/^(#{1,3})\s+(.+)/); if (h && (h[1].length === 1 || !s)) { const d = S.slice(-4).find(y => y.t === h[2]); if (d) s = d; else S.push(s = { t: h[2], l: [] }); } else { if (!s) S.push(s = { t: 'L’essentiel', l: [] }); s.l.push(h ? '## ' + h[2] : x); } });
    const pl = S.filter(x => x.l.length), html = l => { let h = '', u = false; l.forEach(x => { const p = x.startsWith('- '); if (p !== u) { h += p ? '<ul>' : '</ul>'; u = p; } h += p ? `<li>${gras(x.slice(2))}</li>` : x.startsWith('## ') ? `<h4>${esc(x.slice(3))}</h4>` : `<p>${gras(x)}</p>`; }); return h + (u ? '</ul>' : ''); };
    const corps = pl.flatMap(x => x.l.filter(y => !y.startsWith('## ')).map(y => y.replace(/^- /, '').replace(/\*\*/g, ''))), ph = corps.flatMap(x => x.split(/(?<=[a-zà-ÿ0-9»)]{3}[.!?])\s+(?=[A-ZÀ-Ý«])/)).map(x => x.trim()).filter(x => x.length > 30 && x.length < 330), uniq = l => [...new Set(l)];
    const cle = ph.map((x, i) => [x, (/\b(principe|règle|condition|il faut|doit|doivent|obligatoire|à retenir|important|essentiel|interdit|sanction|effet)\b/i.test(x) ? 3 : 0) + (/\b(art\.|article)/i.test(x) ? 2 : 0) + (/\b(est|sont) (?:un|une|le|la|les|des|celui|celle)\b/i.test(x) ? 2 : 0) - i / ph.length]).sort((a, b) => b[1] - a[1]), ret = uniq(cle.filter(x => x[1] > 1).map(x => x[0])).slice(0, 8);
    const pieges = uniq(ph.filter(x => /^(attention|mais|toutefois|cependant|en revanche|par exception|exception)\b|\b(ne pas confondre|sauf|à distinguer|à ne pas|piège)\b/i.test(x))).slice(0, 7);
    const defs = uniq(ph).map(x => x.match(/^(?:(?:L[ea]s?|Un|Une)\s+|L[’'])?([^,.;:]{3,60}?)\s+(?:est|désigne|signifie|se définit comme|correspond à)\s+(?=(?:un|une|le|la|l[’']|des|celui|celle|ce)\b)(.{15,})$/i)).filter(m => m && !/^(il|elle|ce|cela|on|qui|où)\b/i.test(m[1])).slice(0, 10).map(m => ({ q: `Définis : ${esc(m[1])}`, r: esc(m[0]) }));
    const rA = /\bart(?:icles?|\.)\s+(?:[LRD]\.?\s?)?\d[\d-]*(?:\s(?:et s\.|al\. ?\d))?(?:\s(?:du\s)?(?:[Cc]ode\s(?:de la |de |des |du )?[a-zà-ÿ]+(?: [a-zà-ÿ]+)?|C\. ?[a-zéè]+\.?|CPC|CPI|CMF|CGI|LPF|CPP))?/g, rJ = /\b(?:Cass\.|Ch\. mixte|Ass\. plén\.|Civ\. [123](?:re|e)|Com\.|Soc\.|Crim\.|CJ[CU]E|CEDH|Cons\. const\.|CE)[, ].{0,30}?\b\d{1,2}(?:er)? [a-zéû]+\.? \d{4}(?:[^.;()]{0,40}?n°\s?[\d‑.-]+)?/g;
    const autour = r => { const v = {}; ph.concat(corps).forEach(x => (x.match(r) || []).forEach(y => { v[y.trim()] ||= x.length > 420 ? x.slice(0, 417) + '…' : x; })); return Object.entries(v).slice(0, 25); };
    const poids = x => (/\b(principe|règle|condition|il faut|doit|doivent|obligatoire|à retenir|important|essentiel|interdit|sanction|effet|exception|toutefois|sauf|délai)\b/i.test(x) ? 3 : 0) + (/\b(art\.|articles? |Cass|CJUE|CJCE|Civ\.|Com\.)/.test(x) ? 2 : 0) + (/\b(est|sont|désigne) (?:un|une|le|la|les|des|celui|celle)\b/i.test(x) ? 4 : 0) + (/\d/.test(x) ? .5 : 0);
    const nm = x => x.split(/\s+/).length, synth = l => {
      const u = []; let h = null; l.forEach(x => { if (x.startsWith('## ')) { h = x; return; } const p = x.startsWith('- '), y = x.replace(/^- /, ''); (p || nm(y) < 34 ? [y] : y.split(/(?<=[a-zà-ÿ0-9»)]{3}[.!?])\s+(?=[A-ZÀ-Ý«])/)).forEach((z, i) => u.push({ z, h, i: u.length, s: poids(z) + (i ? 0 : 1) + (p ? .5 : 0) + (z.length > 330 ? -1 : 0) })); });
      const tot = u.reduce((s, x) => s + nm(x.z), 0); if (tot < 90) return { l, court: false };
      const max = Math.max(80, Math.min(170, tot * .4)); let n = 0; const g = new Set(); [...u].sort((a, b) => b.s - a.s || a.i - b.i).forEach(x => { const w = nm(x.z); if (g.size < 2 || n + w <= max) { g.add(x); n += w; } });
      const o = []; let d = null; u.filter(x => g.has(x)).forEach(x => { if (x.h && x.h !== d) o.push(x.h); d = x.h; o.push('- ' + x.z); }); return { l: o, court: true };
    };
    const parts = pl.map(x => ({ x, s: synth(x.l) }));
    const mots = corps.join(' ').split(/\s+/).length;
    const q = pl.slice(0, 8).map(x => ({ q: `Que dis-tu sur : ${esc(x.t)} ?`, r: esc((x.l.find(y => !y.startsWith('## ')) || '').replace(/^- /, '').replace(/\*\*/g, '').slice(0, 320)) }));
    return { id: c.id, matiere: c.matiere, perso: true, titre: esc(c.titre), duree: Math.max(2, Math.round(parts.reduce((s, p) => s + nm(p.s.l.join(' ')), 0) / 150)), resume: `L’essentiel de ton cours en ${pluriel(pl.length, 'partie')}. Le texte complet (${mots.toLocaleString('fr-FR')} mots) reste sous chaque partie.`, source: 'Ton cours. Relis la fiche : le classement est automatique.',
      plan: parts.map(({ x, s }) => ({ titre: esc(x.t), html: html(s.l) + (s.court ? `<details class="complet"><summary>Voir le cours complet</summary>${html(x.l)}</details>` : '') })), aRetenir: ret.map(esc), articles: autour(rA).map(([ref, t]) => ({ ref: esc(ref), texte: esc(t) })), arrets: autour(rJ).map(([ref, t]) => ({ ref: esc(ref), portee: esc(t) })), pieges: pieges.map(esc), cartes: defs.concat(q) };
  },
  exercices: f => Entrainement(f),
  liste: () => (Donnees.compte() && Donnees.data().cours || []).filter(c => c && /^perso-[\w-]+$/.test(c.id) && typeof c.texte === 'string'),
  charger() { // les fiches personnelles rejoignent les autres fiches le temps de la session
    const l = this.liste(), k = JSON.stringify(l.map(c => [c.id, c.maj])) + (Donnees.compte()?.email || ''); if (k === this.k) return; this.k = k;
    CD.fiches = CD.fiches.filter(f => !f.perso); CD.exercices = CD.exercices.filter(e => !e.perso); l.forEach(c => { try { const f = this.fiche({ ...c, titre: String(c.titre), matiere: CD.matieres.some(m => m.id === c.matiere) ? c.matiere : CD.matieres[0].id }); CD.fiches.push(f); CD.exercices.push(...this.exercices(f)); } catch (e) { console.error(e); } });
  },
};
Vues.importer = (id) => {
  const c = MesCours.liste().find(x => x.id === id) || { titre: '', matiere: '', texte: '' }, l = MesCours.liste();
  return titre('Importer un cours', 'Transforme ton cours en fiche : plan, points à retenir, articles, arrêts, pièges et cartes mémo.', '<a class="btn gris" href="#/mes-cours">← Mes fiches</a>') + `<div class="atelier mc"><section class="carte"><h2>${c.id ? 'Modifier la fiche' : 'Nouvelle fiche'}</h2><form class="form" data-f="cours" data-id="${c.id || ''}">
    <label class="depot">${ic('livre')}<strong>Choisir un document</strong><span>Word (.docx), PDF, .txt ou .md, ou l’enregistrement audio d’un cours</span><input type="file" data-cours accept=".docx,.pdf,.txt,.md,audio/*,.m4a,.mp3,.wav"></label><p class="note" role="status" data-cours-etat hidden></p>
    <div class="duo"><label class="champ">Titre de la fiche<input name="titre" required maxlength="120" value="${esc(c.titre)}"></label><label class="champ">Matière<select name="matiere" required>${optsMatieres(c.matiere, 'Choisir')}</select></label></div>
    <label class="champ">Texte du cours<textarea name="texte" rows="16" required minlength="80" placeholder="Colle ton cours ici, ou choisis un document.">${esc(c.texte)}</textarea><small>Mets # devant un titre de partie, ## devant un sous-titre, - devant une puce.</small></label>
    <div class="actions"><button class="btn">${c.id ? 'Enregistrer' : 'Créer la fiche'}</button>${CD.reglages.ia ? '<button type="button" class="btn gris" data-a="cours-ia" title="Ton texte est envoyé à une IA (Anthropic). N’y mets pas de données personnelles.">Clarifier avec l’IA</button>' : ''}${c.id ? `<button type="button" class="btn danger" data-a="cours-suppr" data-id="${c.id}">Supprimer</button>` : ''}</div></form></section>
    <section class="carte form" style="align-content:start"><h2>Mes cours importés</h2>${l.length ? l.map(x => `<div class="lc"><a href="#/fiche/${x.id}"><strong>${esc(x.titre)}</strong><span>${matiere(x.matiere).titre}</span></a><a class="btn gris" href="#/mes-cours/${x.id}">Modifier</a></div>`).join('') : '<p>Aucune fiche pour le moment. Elles apparaîtront ici et dans leur matière.</p>'}<p class="note">Ton document reste sur ton appareil. Vérifie les titres avant de créer la fiche : ils forment le sommaire.</p></section></div>`;
};
/* Enregistrement d’un cours : transcrit sur l’appareil, puis relu par l’étudiant avant de créer la fiche. */
async function audioCours(f, n) {
  const z = $('[data-cours-etat]', f), dit = t => { z.hidden = !t; z.textContent = t; }, b = $('button.btn', f), u = URL.createObjectURL(n);
  const s = await new Promise(ok => { const a = new Audio(); a.preload = 'metadata'; a.onloadedmetadata = () => ok(a.duration); a.onerror = () => ok(0); setTimeout(() => ok(0), 8000); a.src = u; }); URL.revokeObjectURL(u);
  if (s > 3600 && s < Infinity) return dit('Cet enregistrement dure plus d’une heure. Découpe-le en morceaux d’une heure au plus.');
  b.disabled = true; try {
    const t = await Transcription.lire(n, m => dit(m + '. Garde cette page ouverte.')), ph = t.split(/(?<=[.!?])\s+/), l = []; for (let i = 0; i < ph.length; i += 4) l.push(ph.slice(i, i + 4).join(' '));
    f.texte.value = (f.texte.value.trim() ? f.texte.value.trim() + '\n' : '') + l.join('\n'); if (!f.titre.value) f.titre.value = n.name.replace(/\.\w+$/, '').replace(/[_-]+/g, ' '); dit('Transcription terminée. Relis-la : les noms, les articles et les mots techniques peuvent être mal reconnus. Ajoute # devant les titres.');
  } catch (x) { dit(x.message); } b.disabled = false;
}
document.addEventListener('change', async e => {
  const t = e.target; if (!('cours' in t.dataset) || !t.files[0]) return; const f = t.closest('form'), n = t.files[0]; if (n.type.startsWith('audio/') || /\.(m4a|mp3|wav|aac|ogg|opus|webm)$/i.test(n.name)) { t.value = ''; return audioCours(f, n); }
  try { toast('Lecture du document…'); f.texte.value = await Lecture.fichier(n); if (!f.titre.value) f.titre.value = n.name.replace(/\.\w+$/, '').replace(/[_-]+/g, ' '); toast('Texte importé. Vérifie les titres, puis crée la fiche.'); } catch (x) { toast(x.message.length < 160 ? x.message : 'Document illisible. Copie son texte, puis colle-le.'); } t.value = '';
});
