/* Assistant en bas à droite. Il cherche dans tout le contenu du site et cite ses sources.
   Si CD.reglages.ia est rempli, les extraits trouvés sont envoyés à un modèle de langage qui rédige la réponse. */
const Assistant = (() => {
  const VIDES = new Set('le la les un une des du de d l a au aux et ou ou en dans par pour sur avec sans ce cette ces cet son sa ses mon ma mes ton ta tes il elle on je tu nous vous ils elles est sont etre a ont avoir que qui quoi dont quel quelle quels quelles comment pourquoi quand combien c qu n ne pas plus moins s se si y peut peux peuvent faire fait dire dis moi explique expliquer expliquez definition definir defini signifie veut difference entre quoi donne donner question cours droit svp stp merci bonjour salut'.split(' '));
  const net = s => String(s).replace(/<[^>]+>/g, ' ').replace(/&[a-z]+;/g, ' ').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const rac = m => /\d/.test(m) ? m : m.length < 5 ? m.replace(/s$/, '') : m.replace(/(?:issements?|ements?|ations?|ateurs?|atrices?|aires?|iques?|ites?|ives?|ifs?|euses?|eurs?|ees?|es|er|ent|ant|s|e)$/, '') || m;
  const mots = s => (net(s).match(/[a-z]*\d[\d.\/-]*\d|\d|[a-z]+/g) || []).filter(m => !VIDES.has(m)).map(rac).filter(m => m.length > 1);
  const plat = s => net(s).replace(/[^a-z0-9]+/g, ' ').trim();
  /* Suites de mots de la question, pour reconnaître une expression comme « abus de droit ». */
  const suites = q => { const w = plat(q).split(' '), o = []; for (let i = 0; i < w.length; i++) for (const k of [2, 3, 4]) { const s = w.slice(i, i + k); if (s.length === k && [s[0], s[k - 1]].every(x => x.length > 2 && (!VIDES.has(x) || x === 'droit')) && s[0] !== 'droit') o.push(' ' + s.join(' ') + ' '); } return o; };
  const numero = q => ((/\bart/i.test(q) || /^[\s\dLRDlrd.-]+$/.test(q)) && q.match(/(?:\b[LRDlrd]\.? ?)?\d{1,4}(?:-\d+)*(?: [A-Z]{1,2}\b)?/) || [''])[0].replace(/[. ]/g, '').toLowerCase();
  let I, df, hist = [], ouvert = false, k0;
  const index = () => {
    if (I && k0 === CD.fiches.length) return; I = []; df = {}; k0 = CD.fiches.length;
    const a = (t, h, u, s, p = 1) => { const c = {}, mt = new Set(mots(t)); mots(t + ' ' + h).forEach(m => { c[m] = (c[m] || 0) + 1; }); const n = Object.keys(c).length; I.push({ t, h, u, s, p, c, mt, n, nt: ' ' + plat(t) + ' ', nh: ' ' + plat(h) + ' ' }); Object.keys(c).forEach(m => { df[m] = (df[m] || 0) + 1; }); };
    CD.lexique.forEach(x => a(x.t, `<p>${x.d}</p>`, x.fiche ? '#/fiche/' + x.fiche : '#/lexique', 'Lexique', 1.5));
    CD.fiches.forEach(f => { f.plan.forEach((p, i) => a(f.titre + ' : ' + p.titre, p.html, '#/fiche/' + f.id, 'Fiche, ' + matiere(f.matiere).titre, /methode/.test(f.id) ? .8 : 1)); if (f.aRetenir?.length) a(f.titre, `<ul>${f.aRetenir.map(x => `<li>${x}</li>`).join('')}</ul>`, '#/fiche/' + f.id, 'À retenir', .9); });
    CD.arrets.forEach(x => a(sansHtml(x.ref) + ' ' + x.theme, `<p>${x.solution}</p><p>${x.portee || ''}</p>`, lienJuris(x), 'Jurisprudence', 1.05));
    (CD.articles || []).forEach(x => a(x.ref, `${CD.texte((CD.explications || {})[x.id] || '')}${x.html}`, '#/jurisprudence?vue=articles&id=' + x.id, 'Article', .85));
    let j = I.length - (CD.articles || []).length; (CD.articles || []).forEach(x => { I[j++].n0 = x.n.replace(/[. ]/g, '').toLowerCase(); });
  };
  const chercher = (q, n = 7) => {
    index(); const m = [...new Set(mots(q))], sq = suites(q), no = numero(q); if (!m.length) return [];
    return I.map(x => { let s = 0, v = 0; m.forEach(w => { const c = x.c[w]; if (!c) return; v++; const r = Math.log(1 + I.length / df[w]); s += r * (c * 2.2 / (c + 1.2 * (.4 + .6 * x.n / 120))) + (x.mt.has(w) ? r * 1.6 : 0); }); s = s * x.p * (v / m.length) ** 1.3; sq.forEach(y => { s += x.nt.includes(y) ? 11 : x.nh.includes(y) ? 8 : 0; }); if (no && x.s === 'Article' && x.n0 === no) s += 60; return [x, s]; }).filter(x => x[1] > 4).sort((a, b) => b[1] - a[1]).slice(0, n);
  };
  const court = (h, q, max = 900) => { // garde les blocs les plus proches de la question, dans l’ordre du cours
    const d = document.createElement('div'); d.innerHTML = h; d.querySelectorAll('h3,h4,table').forEach(x => x.tagName === 'TABLE' && x.remove()); const b = [...d.querySelectorAll('p,li,h3,h4')].filter(x => x.textContent.trim().length > 3 && !x.querySelector('p')), m = new Set(mots(q)), nt = b.map((x, i) => [i, mots(x.textContent).filter(w => m.has(w)).length + (i < 2 ? 1.5 : 0)]).sort((a, c) => c[1] - a[1] || a[0] - c[0]);
    let n = 0; const g = []; for (const [i] of nt) { const l = b[i].textContent.length; if (n && n + l > max) continue; g.push(i); n += l; if (n > max) break; }
    return g.sort((a, c) => a - c).map(i => b[i].tagName === 'LI' ? `<p class="pu">${b[i].innerHTML}</p>` : `<p>${b[i].innerHTML}</p>`).join('');
  };
  const PRATIQUE = [[/couleur|theme/, 'Ouvre <a href="#/parametres">Paramètres</a>, puis choisis une couleur dans Mon profil.'], [/import|mon cours|creer une fiche|mes cours/, 'Va dans <a href="#/mes-cours">Mes cours</a> : choisis un document Word ou PDF, vérifie les titres, puis crée la fiche.'], [/sauvegard|autre appareil|telephone/, 'Dans <a href="#/parametres">Paramètres</a>, télécharge une sauvegarde, puis importe-la sur l’autre appareil.'], [/minuteur|chrono/, 'Le <a href="#/minuteur">minuteur</a> compte ton temps de révision et l’ajoute à tes performances.'], [/contact|avis|signaler|probleme technique/, 'Écris un message dans <a href="#/aide">Aide et avis</a>.']];
  const repondre = async q => {
    const s = net(q); if (/^\s*(bonjour|salut|coucou|hello|bonsoir)\W*$/.test(s)) return '<p>Bonjour ! Pose-moi une question de cours : une notion, un article ou un arrêt.</p>'; if (/^\s*merci/.test(s)) return '<p>Avec plaisir. Bonnes révisions !</p>';
    const p = PRATIQUE.find(([r]) => r.test(s) && /\b(comment|ou|changer|puis-je|site|fiche|importer)\b/.test(s)); if (p && mots(q).length < 7) return `<p>${p[1]}</p>`;
    const suite = hist.length && mots(q).length < 3 && /^(et|pourquoi|donne|un exemple|plus|detaille|developpe|la sanction|les conditions)/.test(s), r = chercher(suite ? hist.at(-1) + ' ' + q : q); if (!suite) hist.push(q);
    if (!r.length) return '<p>Je n’ai rien trouvé sur ce point dans les fiches. Essaie avec le nom exact de la notion, un numéro d’article ou le nom d’un arrêt.</p>';
    const liens = `<div class="src">${[...new Map(r.slice(0, 4).map(([x]) => [x.u, x])).values()].map(x => `<a href="${x.u}">${sansHtml(x.t).slice(0, 70)}<small>${x.s}</small></a>`).join('')}</div>`;
    if (CD.reglages.ia) {
      const rep = await fetch(CD.reglages.ia, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ mode: 'question', question: q, extraits: r.slice(0, 6).map(([x]) => `[${sansHtml(x.t)}] ${sansHtml(x.h)}`.slice(0, 2500)) }) }).then(x => x.ok ? x.json() : null).catch(() => null);
      if (rep?.texte) return CD.texte(esc(rep.texte)) + liens;
    }
    const a = r[0], lex = a[0].s === 'Lexique', f = (r.find(([x]) => x.u.startsWith('#/fiche/') && x.s !== 'Lexique') || a)[0].u, bloc = (x, n) => `<p><strong>${sansHtml(x.t)}</strong></p>` + court(x.h, q, n);
    // plusieurs parties d’une même fiche répondent : on les donne dans l’ordre du cours
    const memes = r.filter(([x, s]) => x.u === f && x.s !== 'Lexique' && s > a[1] * .6).map(([x]) => x).sort((p, n) => I.indexOf(p) - I.indexOf(n)); let h = '';
    if (a[0].u !== f || lex) h += bloc(a[0], 900);
    h += memes.slice(0, 4).map(x => bloc(x, memes.length > 2 ? 420 : memes.length > 1 ? 600 : 1000)).join('');
    const b = r[1]; if (!memes.length && b && b[1] > a[1] * .72) h += bloc(b[0], 550);
    return h + liens;
  };
  const el = document.createElement('div'); el.id = 'assistant'; document.body.append(el);
  const ouvrir = v => { ouvert = v; el.querySelector('.ap').hidden = !v; el.querySelector('.ab').setAttribute('aria-expanded', v); if (v) el.querySelector('input').focus(); else el.querySelector('.ab').focus(); };
  el.innerHTML = `<section class="ap" role="dialog" aria-label="Assistant" hidden><header><span>${ic('balance')}</span><div><strong>Assistant CampusDroit</strong><small>Répond avec le contenu du site</small></div><button class="af" aria-label="Fermer l’assistant">×</button></header><div class="am" role="log" aria-live="polite"><div class="m ia"><p>Quelle notion veux-tu comprendre ?</p></div><div class="ex">${['Les conditions du droit de rétention', 'L’arrêt Jakob Handte', 'C’est quoi la distinctivité ?'].map(x => `<button>${x}</button>`).join('')}</div></div><form><input name="q" maxlength="400" autocomplete="off" placeholder="Pose ta question" aria-label="Ta question"><button class="btn" aria-label="Envoyer">${ic('fleche')}</button></form></section><button class="ab" aria-label="Ouvrir l’assistant" aria-expanded="false">${ic('question')}<span>Une question ?</span></button>`;
  const am = el.querySelector('.am'), dit = (h, c) => { const d = document.createElement('div'); d.className = 'm ' + c; d.innerHTML = h; am.append(d); if (c === 'ia') am.scrollTop = d.offsetTop - 60; else am.scrollTop = am.scrollHeight; return d; };
  const demander = async q => { if (!q.trim()) return; am.querySelector('.ex')?.remove(); dit(`<p>${esc(q)}</p>`, 'moi'); const d = dit('<p>Je cherche…</p>', 'ia'); try { d.innerHTML = await repondre(q); } catch (e) { console.error(e); d.innerHTML = '<p>La recherche a échoué. Recharge la page, puis repose ta question.</p>'; } am.scrollTop = d.offsetTop - 60; };
  el.addEventListener('click', e => { if (e.target.closest('.ab')) ouvrir(!ouvert); else if (e.target.closest('.af')) ouvrir(false); else if (e.target.closest('.ex button')) demander(e.target.textContent); else if (e.target.closest('a') && innerWidth < 701) ouvrir(false); });
  el.addEventListener('submit', e => { e.preventDefault(); const i = e.target.q; demander(i.value); i.value = ''; });
  el.addEventListener('keydown', e => { if (e.key === 'Escape' && ouvert) ouvrir(false); });
  const debut = am.innerHTML;
  return { visible: v => { el.hidden = !v; }, vider() { am.innerHTML = debut; hist.length = 0; ouvert = false; el.querySelector('.ap').hidden = true; el.querySelector('.ab').setAttribute('aria-expanded', false); }, oublier() { I = null; }, repondre, chercher, court, mots };
})();
