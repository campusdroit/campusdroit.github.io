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
    const W = 'http://schemas.openxmlformats.org/wordprocessingml/2006/main', g = (x, t) => [...x.getElementsByTagNameNS(W, t)], val = e => e?.getAttributeNS(W, 'val') || '';
    const runs = p => { let o = ''; for (const r of g(p, 'r')) { const pr = g(r, 'rPr')[0], on = t => { const e = pr && g(pr, t)[0]; return !!e && !/^(0|false|none)$/.test(val(e)); }; let s = ''; for (const n of r.childNodes) s += n.localName === 't' ? n.textContent : n.localName === 'tab' || n.localName === 'br' ? ' ' : ''; if (!s.trim()) { o += s; continue; } o += on('b') ? s.replace(/^(\s*)(.*?)(\s*)$/, '$1**$2**$3') : on('i') ? s.replace(/^(\s*)(.*?)(\s*)$/, '$1*$2*$3') : s; } return o.replace(/\*\*(\s*)\*\*/g, '$1').replace(/(?<!\*)\*(\s*)\*(?!\*)/g, '$1').replace(/\s+/g, ' ').trim(); };
    const items = [], va = n => { for (const c of n.children) {
      if (c.localName === 'p') { const t = runs(c); if (!t) continue; const s = val(g(c, 'pStyle')[0]), h = s.match(/^(?:heading|titre|title)\s?(\d)?$/i), ol = g(c, 'outlineLvl')[0], niv = h ? +(h[1] || 1) : ol ? +val(ol) + 1 : 0, nu = t.replace(/\*+/g, '');
        items.push({ t, nu, niv: niv && niv < 10 && nu.length < 220 ? Math.min(6, niv) : 0, li: g(c, 'numPr').length > 0, gras: /^\*\*[^*]+\*\*$/.test(t) && nu.length < 120 && !/[.,;:]$/.test(nu) }); }
      else if (c.localName === 'tbl') g(c, 'tr').forEach(tr => { const l = [...tr.children].filter(x => x.localName === 'tc').map(tc => g(tc, 'p').map(runs).join(' ').replace(/\|/g, '/')); if (l.some(Boolean)) items.push({ tr: '| ' + l.join(' | ') + ' |' }); });
      else if (['sdt', 'sdtContent', 'customXml', 'body'].includes(c.localName)) va(c);
    } };
    va(g(new DOMParser().parseFromString(xml, 'text/xml'), 'body')[0]);
    const styles = items.some(i => i.niv), gras = items.filter(i => i.gras).length < items.length * .25;
    return items.map(i => i.tr || (i.niv ? '#'.repeat(i.niv) + ' ' + i.nu : i.gras && gras && !i.li ? (styles ? '###### ' : '# ') + i.nu : i.li ? '- ' + i.t : i.t)).join('\n');
  },
  /* Ancien format Word (.doc, Word 97 à 2003) : fichier composé, texte rangé dans la table des morceaux (« piece table »). */
  doc(buf) {
    const b = new Uint8Array(buf), v = new DataView(buf), non = () => Error('Ce document Word (.doc) est illisible. Enregistre-le au format .docx ou PDF depuis Word.');
    if (v.getUint32(0, true) !== 0xe011cfd0) throw non();
    const sec = 1 << v.getUint16(30, true), mini = 1 << v.getUint16(32, true), off = s => 512 + s * sec, nfat = v.getUint32(44, true), dir0 = v.getUint32(48, true), mini0 = v.getUint32(60, true);
    const fat = []; for (let i = 0; i < Math.min(nfat, 109); i++) { const s = v.getUint32(76 + i * 4, true); for (let j = 0; j < sec / 4; j++) fat.push(v.getUint32(off(s) + j * 4, true)); }
    const chaine = (s, t) => { const l = []; while (s < 0xfffffffa && l.length < 1e6) { l.push(s); s = t[s]; } return l; };
    const lire = (s, n) => { const o = new Uint8Array(n); let p = 0; for (const x of chaine(s, fat)) { if (p >= n) break; o.set(b.subarray(off(x), off(x) + Math.min(sec, n - p)), p); p += sec; } return o; };
    const dir = chaine(dir0, fat).flatMap(s => Array.from({ length: sec / 128 }, (_, i) => off(s) + i * 128)).map(o => ({ nom: new TextDecoder('utf-16le').decode(b.subarray(o, o + Math.max(0, v.getUint16(o + 64, true) - 2))), deb: v.getUint32(o + 116, true), n: v.getUint32(o + 120, true) }));
    const racine = dir[0], minif = [], ms = lire(racine.deb, racine.n);
    for (const s of chaine(mini0, fat)) for (let j = 0; j < sec / 4; j++) minif.push(v.getUint32(off(s) + j * 4, true));
    const flux = nom => { const e = dir.find(x => x.nom === nom); if (!e) throw non(); if (e.n >= 4096) return lire(e.deb, e.n); const o = new Uint8Array(e.n); let p = 0; for (const x of chaine(e.deb, minif)) { o.set(ms.subarray(x * mini, x * mini + Math.min(mini, e.n - p)), p); p += mini; if (p >= e.n) break; } return o; };
    const wd = flux('WordDocument'), w = new DataView(wd.buffer), tbl = flux(w.getUint16(10, true) & 0x200 ? '1Table' : '0Table'), t = new DataView(tbl.buffer);
    let p = w.getUint32(0x1a2, true); const fin = p + w.getUint32(0x1a6, true);
    while (p < fin && tbl[p] === 1) p += 3 + t.getUint16(p + 1, true);
    if (tbl[p] !== 2) throw non(); const lg = t.getUint32(p + 1, true), n = (lg - 4) / 12, cp = i => t.getUint32(p + 5 + i * 4, true); let txt = '';
    for (let i = 0; i < n; i++) { const pcd = p + 5 + (n + 1) * 4 + i * 8, fc = t.getUint32(pcd + 2, true), nb = cp(i + 1) - cp(i);
      txt += fc & 0x40000000 ? new TextDecoder('windows-1252').decode(wd.subarray((fc & 0x3fffffff) / 2, (fc & 0x3fffffff) / 2 + nb)) : new TextDecoder('utf-16le').decode(wd.subarray(fc, fc + nb * 2)); }
    return txt.replace(/\r/g, '\n').replace(/[\x07]/g, ' | ').replace(/[\x00-\x08\x0b\x0c\x0e-\x1f]/g, '').replace(/\u0013[^\u0014\u0015]*\u0014?|\u0015/g, '');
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
      if (id in polices) return polices[id]; const d = O[id]?.d || '', u = ref(d, 'ToUnicode'), e = /MacRoman/.test(d) || /MacRoman/.test(ref(d, 'Encoding')?.d || '') ? 'macintosh' : 'windows-1252', P = polices[id] = { n: /\/Type0/.test(d) ? 2 : 1, m: null, e: new TextDecoder(e), b: /\/BaseFont\s*\/[^\s/<>]*?(?:Bold|Black|Heavy|Semibold|SemiBold|Demi|Gras)/i.test(d) }; if (!u) return P;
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
      let po = { n: 1 }, fs = 12, x = 0, y = 0, lx = 0, ly = 0, E = 1, L = 0, out = []; const dec = u => { const ansi = po.e || A0; if (po.m) { let r = ''; for (let i = 0; i < u.length; i += po.n) r += po.m[po.n === 2 ? u[i] << 8 | u[i + 1] : u[i]] ?? (po.n === 1 ? ansi.decode(u.subarray(i, i + 1)) : ''); return r; } return po.n === 2 ? '' : ansi.decode(u); };
      const chaine = z => { if (z[0] === '<') { const h = z.slice(1, -1).replace(/\s/g, ''); return dec(Uint8Array.from((h.length % 2 ? h + '0' : h).match(/../g) || [], q => parseInt(q, 16))); } return dec(oct(z.slice(1, -1).replace(/\\(\d{1,3}|\r?\n|[\s\S])/g, (_, q) => /^\d/.test(q) ? String.fromCharCode(parseInt(q, 8)) : ({ n: '\n', r: '\r', t: '\t', b: '\b', f: '\f' })[q] ?? (/\n/.test(q) ? '' : q)))); };
      let M = [1, 0, 0, 1, 0, 0]; const Q = [], ajoute = v => { if (v) out.push([M[1] * x + M[3] * y + M[5], M[0] * x + M[2] * y + M[4], v, fs * Math.abs(E || 1) * Math.hypot(M[2], M[3]), !!po.b]); }, pile = [];
      for (const [k] of t.matchAll(/\((?:\\[\s\S]|[^\\()]|\((?:\\[\s\S]|[^\\()])*\))*\)|<<|>>|<[\da-fA-F\s]*>|\[|\]|\/[^\s/<>[\]()]*|[-+]?\d*\.?\d+|[A-Za-z'"*]+\d?/g)) {
        if (/^[(<[\]/\d.+-]/.test(k) && k !== '<<') { pile.push(k); continue; }
        const n = pile.slice(-6).map(Number);
        if (k === 'q') Q.push(M); else if (k === 'Q') M = Q.pop() || M; else if (k === 'cm') { const [a, b2, c2, d, e, f] = n; M = [a * M[0] + b2 * M[2], a * M[1] + b2 * M[3], c2 * M[0] + d * M[2], c2 * M[1] + d * M[3], e * M[0] + f * M[2] + M[4], e * M[1] + f * M[3] + M[5]]; }
        else if (k === 'Tf') { po = F[(pile.at(-2) || '').slice(1)] || { n: 1 }; fs = Math.abs(+pile.at(-1)) || fs; }
        else if (k === 'BT') { x = y = lx = ly = 0; E = 1; } else if (k === 'Tm') { lx = x = n[4]; ly = y = n[5]; E = n[3] || 1; }
        else if (k === 'Td' || k === 'TD') { lx = x = lx + pile.at(-2) * E; ly = y = ly + pile.at(-1) * E; if (k === 'TD') L = -pile.at(-1); }
        else if (k === 'TL') L = +pile.at(-1); else if (k === 'T*') { ly = y = ly - L * E; x = lx; }
        else if (k === 'Tj' || k === "'") { if (k === "'") { ly = y = ly - L * E; } ajoute(chaine(pile.at(-1) || '()')); x += .01; }
        else if (k === 'TJ') { let r = ''; pile.slice(pile.lastIndexOf('[') + 1).forEach(z => { if (/^[(<]/.test(z)) r += chaine(z); else if (+z < -180) r += ' '; }); ajoute(r); x += .01; }
        pile.length = 0;
      }
      let dy = null, l = '', sz = 0, bo = true; const pousse = () => lignes.push({ t: l, s: sz, b: bo && /\S/.test(l) });
      out.forEach(([a, , v, s, g]) => { if (dy !== null && Math.abs(a - dy) > 2.5) { pousse(); if (Math.abs(a - dy) > 26) lignes.push({ t: '' }); l = ''; sz = 0; bo = true; } else if (l && !/\s$/.test(l) && /^[A-ZÀ-Ý]/.test(v) && /[.:;,]$/.test(l)) l += ' '; l += v; if (v.trim()) { sz = Math.max(sz, s || 0); bo = bo && g; } dy = a; }); pousse(); lignes.push({ t: '' });
    }
    // titres repérés par la taille (trois niveaux au plus), puis par le gras si le cours n’en abuse pas
    const L = lignes.map(o => ({ ...o, t: (o.t || '').replace(/\s+/g, ' ').trim() })), cle = s => Math.round(s * 2) / 2, poids = {}, puce = /^[•●▪◦‣·➢➔→–—-]\s/;
    L.forEach(o => { if (o.t && o.s) poids[cle(o.s)] = (poids[cle(o.s)] || 0) + o.t.length; });
    const corps = +(Object.entries(poids).sort((a, b) => b[1] - a[1])[0] || [0])[0], titre = o => o.t.length <= 140 && /[A-Za-zÀ-ÿ]{3}/.test(o.t) && !puce.test(o.t) && !/[,;]$/.test(o.t) && !/^\d+$/.test(o.t) && !/^(?:vu\b|attendu|considérant|mais attendu|[«"“])/i.test(o.t);
    const tailles = [...new Set(L.filter(o => o.t && corps && o.s >= corps * 1.15 && titre(o)).map(o => cle(o.s)))].sort((a, b) => b - a).slice(0, 3);
    const nb = L.filter(o => o.t).length, gras = new Set(L.filter(o => o.t && o.b && Math.abs(o.s - corps) < 1 && o.t.length < 110 && titre(o) && !/[.:]$/.test(o.t))), okGras = gras.size < nb * .2;
    return L.map(o => { if (!o.t) return ''; const i = tailles.indexOf(cle(o.s || 0)); return i >= 0 && titre(o) ? '#'.repeat(i + 1) + ' ' + o.t : okGras && gras.has(o) && titre(o) ? '#'.repeat(Math.min(tailles.length + 1, 4)) + ' ' + o.t : o.t; }).join('\n');
  },
  async fichier(f) {
    if (f.size > 25e6) throw Error('Ce fichier dépasse 25 Mo. Découpe-le par chapitre.');
    const n = f.name.toLowerCase(), t = n.endsWith('.docx') ? await this.docx(await f.arrayBuffer()) : n.endsWith('.doc') ? this.doc(await f.arrayBuffer()) : n.endsWith('.pdf') ? await this.pdf(await f.arrayBuffer()) : /\.(txt|md)$/.test(n) ? await f.text() : null;
    if (t === null) throw Error('Format non lu. Utilise un fichier .docx, .doc, .pdf, .txt ou .md, ou colle ton texte.');
    if (t.replace(/\s/g, '').length < 80) throw Error('Aucun texte trouvé. Si c’est un document scanné, copie son texte à la main.');
    return this.structurer(t);
  },
  /* Ligatures mal traduites par certains PDF de Word : « ti » devient 2, *, ;, < ou -, « tt » devient V ou C
     (« déclara2on », « garan-e », « AVendu », « meCre »). On ne répare que si le document en contient plusieurs. */
  reparer(t) {
    const n = (t.match(/[a-zà-ÿ][<;*0-9][a-zà-ÿ]/g) || []).length + (t.match(/[a-zà-ÿ][VC][a-zà-ÿ]/g) || []).length + (t.match(/[a-zà-ÿ][.E](?:on|ons|onnel|onnelle|onnelles)\b/g) || []).length + (t.match(/\b[a-zà-ÿ]{2,}[a-ceg-su-zà-ÿ]-(?:e|es|on|ons|f|fs|ve|ves|que|ques)\b/g) || []).length;
    if (n < 3) return t;
    const nE = (t.match(/[a-zà-ÿ]E[a-zà-ÿ]/g) || []).length, nT = (t.match(/[a-zà-ÿ][VCP][a-zà-ÿ]/g) || []).length;
    return t.replace(/([a-zà-ÿ])[<;*0-9](?=[a-zà-ÿ])/g, '$1ti').replace(/([a-zà-ÿ])[.E](?=(?:on|ons|onnel|onnelle|onnelles|onnellement)\b)/g, '$1ti').replace(/(\b[a-zà-ÿ]{1,}[a-ceg-su-zà-ÿ])-(?=(?:e|es|on|ons|onnel|onnelle|f|fs|ve|ves|vement|que|ques|er|ère|ères|el|elle|elles|ent|ence|ences|aire|aires|tude|ndre)\b)/g, '$1ti').replace(/(\b[A-Z]|[a-zà-ÿ])[VC](?=[a-zà-ÿ]{2})/g, '$1tt').replace(/([a-zà-ÿ])([VCP]|E)(?=[a-zà-ÿ])/g, (m, a, x) => (x === 'E' ? nE : nT) >= 3 ? a + (x === 'E' ? 'ti' : 'tt') : m);
  },
  /* Reconnaît les titres et recolle les lignes coupées. Résultat : « # titre », « - puce », paragraphes. */
  structurer(t) {
    const G = /^(?:(?:chapitre|titre|partie|section|leçon|séance|introduction|conclusion)\b.{0,130}|[IVX]{1,5}\s?[.)–-]\s*(?=\S).{2,130}|§\s?\d.{0,130})$/i, P = /^(?=.*[A-Za-zÀ-ÿ]{3})(?:[A-H]|\d{1,2}(?:\.\d{1,2}){0,3}|[a-h])\s?[.)–-]\s*(?=\S).{2,110}$/;
    // ligatures, et « ti » perdu par certains PDF de Word (« déclara2on », « sanc*ons »)
    t = this.reparer(t.replace(/\r/g, '').replace(/ﬁ/g, 'fi').replace(/ﬂ/g, 'fl').replace(/ﬀ/g, 'ff').replace(/ﬃ/g, 'ffi').replace(/ﬄ/g, 'ffl'));
    const l = t.split('\n').map(x => x.replace(/\s+/g, ' ').trim()), o = [], freq = {}; l.forEach(x => { if (x.length > 3 && x.length < 90) freq[x] = (freq[x] || 0) + 1; });
    let vide = true, grand = l.some(x => /^# /.test(x));
    for (let i = 0; i < l.length; i++) {
      let x = l[i]; if (!x) { vide = true; continue; } if (/^(?:page\s*)?\d{0,4}(?:\s*(?:\/|sur)\s*\d+)?$/i.test(x) || freq[x] > 3) continue; // numéros de page, en-têtes répétés
      const p = o.at(-1); const caps = s => !!s && s.length > 3 && s === s.toUpperCase() && /[A-ZÀ-Ý]{3}/.test(s); let n = /^#{1,6} /.test(x) ? 0 : G.test(x) ? 1 : P.test(x) && !/^\d+\s+[a-zà-ÿ]/.test(x) ? 2 : caps(x) && x.length < 90 && x.split(/\s+/).length < 12 && !caps(l[i + 1]) && !caps(l[i - 1]) ? 3 : null;
      if (n === 1 || n === 2) { let j = i, y = x; while (l[j + 1] && /^[a-zà-ÿ(«]/.test(l[j + 1]) && y.length < 170) y += ' ' + l[++j]; if (y.length > 150 || /[;,.]$/.test(y) && y.length > 60) n = null; else { x = y; i = j; } }
      if (n === 0) { const h = x.match(/^#+/)[0], q = p && p.match(/^#+ /); if (q && q[0].trim() === h && /^#+\s+[a-zà-ÿ(]/.test(x) && p.length < 160) o[o.length - 1] = p + ' ' + x.replace(/^#+\s+/, ''); else o.push(x); } else if (/^[•●▪◦‣·o➢➔→–—-]\s+/.test(x)) o.push('- ' + x.replace(/^\S+\s+/, ''));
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
  fiche(c) { return FicheAuto.construire(c); },
  exercices: f => Entrainement(f),
  /* Nature du document importé. Les supports de l’enseignant restent son œuvre (art. L. 111-1 et L. 122-4 CPI). */
  NATURES: { notes: 'Notes personnelles', support: 'Support de cours de l’enseignant', diaporama: 'Diaporama de l’enseignant', polycopie: 'Polycopié', autre: 'Autre document' },
  enseignant: n => ['support', 'diaporama', 'polycopie'].includes(n),
  /* Section « Sources et références » d’une fiche personnelle : seulement ce que l’étudiant a indiqué, rien d’inventé. */
  sources(c, f) {
    const s = c.src || {}, m = matiere(c.matiere).titre, ens = MesCours.enseignant(s.nature);
    const travail = [`cours de ${m}`, s.ens && `enseignement de ${s.ens}`, s.etab, s.annee && `année universitaire ${s.annee}`].filter(Boolean).map(esc).join(', ');
    const na = f.articles?.length || 0, nd = f.arrets?.length || 0;
    return `<section class="sources-fiche"><h2 id="sources">Sources et références</h2>
      <p><strong>Source de travail :</strong> ${travail}.${s.nature ? ` Document : ${esc(MesCours.NATURES[s.nature] || '').toLowerCase()}.` : ''}</p>
      ${s.refs ? `<p><strong>Autres références indiquées :</strong> ${esc(s.refs)}</p>` : ''}
      ${na + nd ? `<p><strong>Références juridiques officielles :</strong> ${[na && pluriel(na, 'article'), nd && pluriel(nd, 'décision')].filter(Boolean).join(' et ')} cité${na + nd > 1 ? 's' : ''} dans le cours. Ce sont des textes officiels, distincts du cours lui-même : vérifie-les dans une source officielle (Légifrance, EUR-Lex).</p>` : ''}
      <p>Fiche de travail mise en forme automatiquement à partir du document que tu as fourni, pour ton usage personnel. Elle n’a été ni rédigée ni validée par ton enseignant ou ton établissement.</p>
      ${ens ? '<div class="gd-enc gd-attention"><strong>Document de ton enseignant</strong><p>Il reste son œuvre, et cette fiche reprend son contenu : garde-la pour toi. Ne la partage pas et ne la publie pas sans son autorisation ; citer son nom ne remplace pas cette autorisation.</p></div>' : ''}</section>`;
  },
  liste: () => (Donnees.compte() && Donnees.data().cours || []).filter(c => c && /^perso-[\w-]+$/.test(c.id) && typeof c.texte === 'string'),
  charger() { // les fiches personnelles rejoignent les autres fiches le temps de la session
    const l = this.liste(), k = JSON.stringify(l.map(c => [c.id, c.maj, c.gen])) + (Donnees.compte()?.email || ''); if (k === this.k) return; this.k = k;
    CD.fiches = CD.fiches.filter(f => !f.perso); CD.exercices = CD.exercices.filter(e => !e.perso); l.forEach(c => { try { const mat = CD.matieres.some(m => m.id === c.matiere) ? c.matiere : CD.matieres[0].id, f = this.fiche({ ...c, titre: String(c.titre), matiere: mat }); f.sources = this.sources({ ...c, matiere: mat }, f); CD.fiches.push(f); CD.exercices.push(...this.exercices(f)); } catch (e) { console.error(e); } });
  },
};
Vues.importer = (id) => {
  const c = MesCours.liste().find(x => x.id === id) || { titre: '', matiere: '', texte: '' }, l = MesCours.liste(), s = c.src || {};
  return titre('Importer un cours', 'Ton cours devient une fiche de révision : son plan, ses définitions, ses articles et ses décisions, mis en forme comme les fiches du site. Rien n’est ajouté au cours, et la fiche reste sur ton appareil, pour ton usage personnel.', '<a class="btn gris" href="#/mes-cours">← Mes fiches</a>') + `<div class="atelier mc"><section class="carte"><h2>${c.id ? 'Modifier la fiche' : 'Nouvelle fiche'}</h2><form class="form" data-f="cours" data-id="${c.id || ''}">
    <label class="depot">${ic('livre')}<strong>Choisir un document</strong><span>Word (.docx ou .doc), PDF, .txt ou .md, ou l’enregistrement audio d’un cours</span><input type="file" data-cours accept=".docx,.doc,.pdf,.txt,.md,audio/*,.m4a,.mp3,.wav"></label><p class="note" role="status" data-cours-etat hidden></p>
    <label class="case" data-garder hidden><input type="checkbox" name="garder" checked> <span>Conserver aussi le document original dans <b>Mes cours importés</b>, pour le lire, le surligner et l’annoter</span></label>
    <div class="duo"><label class="champ">Titre de la fiche<input name="titre" required maxlength="120" value="${esc(c.titre)}"></label><label class="champ">Matière<select name="matiere" required>${optsMatieres(c.matiere, 'Choisir', 2)}</select></label></div>
    <label class="champ">Texte du cours<textarea name="texte" rows="16" required minlength="80" placeholder="Colle ton cours ici, ou choisis un document.">${esc(c.texte)}</textarea><small>Mets # devant un titre de partie, ## devant un sous-titre, - devant une puce.</small></label>
    <details class="mc-sources"${s.ens || s.etab || s.annee || s.nature || s.refs ? ' open' : ''}><summary>Sources du cours (facultatif)</summary><p class="nb" style="text-align:left">Elles s’affichent en bas de la fiche, dans « Sources et références ». N’indique que ce que tu sais : rien n’est complété à ta place.</p>
      <label class="champ">Nature du document<select name="src_nature"><option value="">Non précisée</option>${Object.entries(MesCours.NATURES).map(([k, t]) => `<option value="${k}" ${k === s.nature ? 'selected' : ''}>${t}</option>`).join('')}</select></label>
      <p class="note" data-src-alerte ${MesCours.enseignant(s.nature) ? '' : 'hidden'}>Ce document est l’œuvre de ton enseignant. La fiche créée à partir de lui est réservée à ton usage personnel : ne la partage pas et ne la publie pas sans son autorisation.</p>
      <div class="duo"><label class="champ">Enseignant<input name="src_ens" maxlength="100" value="${esc(s.ens || '')}" placeholder="Nom"></label><label class="champ">Université ou établissement<input name="src_etab" maxlength="120" value="${esc(s.etab || '')}"></label></div>
      <div class="duo"><label class="champ">Année universitaire<input name="src_annee" maxlength="20" value="${esc(s.annee || '')}" placeholder="2025-2026"></label><label class="champ">Autres références<input name="src_refs" maxlength="200" value="${esc(s.refs || '')}" placeholder="Ouvrage, manuel, séance…"></label></div></details>
    <fieldset class="fmt-choix"><legend>Format de la fiche</legend>${[['classique', 'Fiche classique', 'Le cours rédigé et mis en forme, partie par partie.'], ['schema', 'Fiche schématique', 'Les règles en schémas : conditions, principe, effets, exceptions, étapes.'], ['tableau', 'Fiche tableau', 'Des tableaux : règles par partie, définitions, articles et décisions.']].map(([k, t, d]) => `<label><input type="radio" name="format" value="${k}" ${k === (c.format || 'classique') ? 'checked' : ''}><span><strong>${t}</strong>${d}</span></label>`).join('')}<small>La version classique reste toujours disponible depuis la fiche.</small></fieldset>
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
  const t = e.target; if (t.name === 'src_nature') { const a = t.form?.querySelector('[data-src-alerte]'); if (a) a.hidden = !MesCours.enseignant(t.value); return; } if (!('cours' in t.dataset) || !t.files[0]) return; const f = t.closest('form'), n = t.files[0]; if (n.type.startsWith('audio/') || /\.(m4a|mp3|wav|aac|ogg|opus|webm)$/i.test(n.name)) { t.value = ''; return audioCours(f, n); }
  const z = $('[data-cours-etat]', f); try { toast('Lecture du document…'); f.texte.value = await Lecture.fichier(n); f._fichier = Donnees.compte() ? n : null; const g = $('[data-garder]', f); if (g) g.hidden = !f._fichier; delete f.dataset.force; if (!f.titre.value) f.titre.value = n.name.replace(/\.\w+$/, '').replace(/[_-]+/g, ' '); const q = FicheAuto.qualite(f.texte.value); z.hidden = false; z.innerHTML = `Texte lu : ${q.mots.toLocaleString('fr-FR')} mots, ${pluriel(q.titres, 'titre')} repéré${q.titres > 1 ? 's' : ''}.` + (q.alertes.length ? `<br><strong>${q.grave ? 'Lecture douteuse' : 'À vérifier'} :</strong> ${q.alertes.map(esc).join(' ')}` : ' Vérifie les titres (#), puis crée la fiche.'); toast(q.grave ? 'Le document semble mal lu : vérifie le texte.' : 'Texte importé. Vérifie les titres, puis crée la fiche.'); } catch (x) { toast(x.message.length < 160 ? x.message : 'Document illisible. Copie son texte, puis colle-le.'); } t.value = '';
});
