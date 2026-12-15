/* « Explique-moi ce cours » : reprend tout le texte importé, partie par partie, dans l’ordre du raisonnement.
   Le texte de l’étudiant et les compléments du site sont toujours séparés. Aucun complément n’est inventé : il vient du lexique, des articles, des arrêts et des fiches. */
const Explication = (() => {
  const IA = {}, net = h => { const d = document.createElement('div'); d.innerHTML = h; return d.textContent.replace(/\s+/g, ' ').trim(); };
  const SUITE = /^(Il|Elle|Ils|Elles|Ce|Cela|Ceci|Cette|Ces|Celui|Celle|Ceux|On|En|Y|Mais|Or|Donc|Ainsi|De plus|De même|Alors|Puis|Ensuite|Enfin|Par ailleurs|Son|Sa|Ses|Leur|Leurs)\b/;
  const GENRES = [
    ['ex', 'L’exemple de ton cours', 'Repère les personnes, puis la règle utilisée.', /\b(par exemple|exemples?|ex\s?\.|imaginons|supposons)\b|^Ex\b/i],
    ['lim', 'Quelles sont les limites ?', 'Ce sont les cas où la règle ne joue pas, ou joue autrement. Les sujets d’examen portent souvent dessus.', /\b(sauf|toutefois|exceptions?|cependant|néanmoins|par dérogation|à l[’']exclusion|à moins|hormis|en revanche|attention)\b/i],
    ['def', 'De quoi parle-t-on ?', 'Commence par là : sans la définition, la suite ne se comprend pas.', /\b(désigne|signifie|se définit|s[’']entend|on appelle|consiste|correspond à|se compose)\b|^.{2,70}\b(est|sont) (un|une|le|la|les|l[’']|des|celui|celle|ceux)\b|^[^.:]{2,55}\s?: /i],
    ['cond', 'Quand la règle s’applique-t-elle ?', 'Prends ces points un par un. Pour chacun, demande-toi : est-ce le cas dans la situation étudiée ?', /\b(conditions?|il faut|doi(?:t|vent)|suppose|exige|nécessaire|requis|lorsque?|lorsqu|si|s[’']il|dès lors|à partir|délais?|jours?|mois|preuve|prouver)\b/i],
    ['eff', 'Qu’est-ce que cela change ?', 'C’est la conséquence : ce que chacun peut demander ou risque.', /\b(sanctions?|nullité|nul(?:le)?s?|entraîne|conséquences?|effets?|responsab\w+|permet|peu(?:t|vent)|obtenir|condamn\w+|rembours\w+|perd|libér\w+|annul\w+)\b/i],
  ];
  const AUTRE = ['ctx', 'Le contexte', 'Ces éléments aident à comprendre pourquoi la règle existe et où elle se place.'];
  /* Toutes les phrases d’une partie, chacune rangée une seule fois : rien n’est retiré. */
  function trier(html) {
    const d = document.createElement('div'); d.innerHTML = html; const c = d.querySelector('details.complet'); if (c) { c.querySelector('summary')?.remove(); d.innerHTML = c.innerHTML; }
    const g = {}; let av = 'ctx', h = '', n = 0;
    d.querySelectorAll('h4,p,li').forEach(x => {
      const t = x.textContent.replace(/\s+/g, ' ').trim(); if (!t) return; if (x.tagName === 'H4') { h = t; av = 'ctx'; return; }
      const l = x.tagName === 'LI' ? [t] : t.split(/(?<=[a-zà-ÿ0-9»)]{3}[.!?])\s+(?=[A-ZÀ-Ý«])/);
      l.forEach((s, i) => { const k = (i || n) && SUITE.test(s) && !GENRES[0][3].test(s) && !GENRES[1][3].test(s) ? av : GENRES.find(y => y[3].test(s))?.[0] || 'ctx'; av = k; n++; const z = g[k] ||= []; if (SUITE.test(s) && z.length && z.at(-1).n === n - 1) { z.at(-1).t += ' ' + s; z.at(-1).n = n; } else z.push({ t: s, h, n }); });
    });
    return { g, texte: d.textContent.replace(/\s+/g, ' ').trim(), n };
  }
  const plat = s => ' ' + s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’']/g, ' ').replace(/[^a-z0-9œ]+/g, ' ') + ' ';
  /* Mots du lexique présents dans le texte ; la matière du cours passe en premier. */
  function vocabulaire(texte, mat) {
    const p = plat(texte), vus = new Set();
    return CD.lexique.map(x => [x, plat(sansHtml(x.t).replace(/\s*\([^)]*\)/g, '')).trim()]).filter(([, k]) => k.length > 3 && (p.includes(' ' + k + ' ') || p.includes(' ' + k + 's '))).sort((a, b) => (b[0].matiere === mat || b[0].m === mat) - (a[0].matiere === mat || a[0].m === mat) || b[1].length - a[1].length).filter(([, k]) => !vus.has(k) && vus.add(k)).slice(0, 10).map(([x]) => x);
  }
  let EX; const exemples = () => EX?.n === CD.fiches.filter(f => !f.perso).length ? EX : (EX = Object.assign(CD.fiches.filter(f => !f.perso).flatMap(f => f.plan.flatMap((p, i) => [...p.html.matchAll(/<(p|li)\b[^>]*>((?:(?!<\/\1>)[\s\S])*?\b(?:[Ee]xemples?\b|[Ii]maginons|[Ss]upposons)[\s\S]*?)<\/\1>/g)].map(m => net(m[2])).filter(t => t.length > 60 && t.length < 600).map(t => ({ t, f, ou: p.titre, i, m: new Set(Assistant.mots(t + ' ' + sansHtml(p.titre) + ' ' + sansHtml(f.titre))) })))), { n: CD.fiches.filter(f => !f.perso).length }));
  function exemple(texte, titreP, mat) {
    const t = new Set(Assistant.mots(titreP)), m = new Set(Assistant.mots(texte)), l = exemples().map(x => { let s = 0; x.m.forEach(y => { s += t.has(y) ? 3 : m.has(y) ? 1 : 0; }); return [x, s / Math.sqrt(x.m.size) * (x.f.matiere === mat ? 1.5 : 1), [...x.m].filter(y => t.has(y)).length]; }).sort((a, b) => b[1] - a[1]);
    return l[0] && l[0][2] && l[0][1] > 1.6 ? l[0][0] : null;
  }
  const etat = f => Etat.expl?.id === f.id ? Etat.expl : (Etat.expl = { id: f.id, i: 0 }), compris = f => Donnees.data().fiches[f.id]?.compris || [];
  function partie(f, i) {
    const p = f.plan[i], { g, texte } = trier(p.html), titreP = sansHtml(p.titre), voc = vocabulaire(titreP + ' ' + texte, f.matiere), refs = Oral.references(titreP + '. ' + texte, f.matiere, 12), ex = exemple(texte, net(p.titre), f.matiere), ordre = ['def', 'ctx', 'cond', 'lim', 'eff', 'ex'].filter(k => g[k]?.length);
    const defs = f.cartes.filter(c => c.q.startsWith('Définis : ')).map(c => [net(c.q).slice(10), net(c.r)]), ailleurs = defs.map(([m, r]) => [m, f.plan.findIndex(x => net(x.html).includes(r.slice(0, 60)))]).filter(([m, k]) => k >= 0 && k !== i && plat(texte).includes(plat(m).trim())).slice(0, 4), ici = defs.filter(([, r]) => texte.includes(r.slice(0, 60))).slice(0, 2);
    const q = [...ici.map(([m, r]) => [`Avec tes mots, qu’est-ce que : ${m} ?`, r]), ...(g.cond ? [['Quels points dois-tu vérifier avant d’appliquer la règle ?', g.cond.map(x => x.t).join('\n')]] : []), ...(g.lim ? [['Dans quels cas la règle ne joue-t-elle pas normalement ?', g.lim.map(x => x.t).join('\n')]] : []), ...(g.eff ? [['Quelle est la conséquence ?', g.eff.map(x => x.t).join('\n')]] : [])].slice(0, 4);
    const site = (t, h) => `<section class="plus"><h3>${t}</h3><span class="tag">Ajout de CampusDroit, hors de ton cours</span>${h}</section>`;
    return `<p class="note">Pour comprendre cette partie, réponds dans l’ordre à ${pluriel(ordre.length, 'question')}. Les phrases viennent toutes de ton cours.</p>
      ${ordre.map((k, n) => { const [, t, c] = [...GENRES, AUTRE].find(x => x[0] === k); let h = ''; return `<section class="pas"><h3><b>${n + 1}</b> ${t}</h3><p class="nb g">${c}</p><ul>${g[k].map(x => { const s = x.h && x.h !== h ? `<strong>${esc(x.h)} :</strong> ` : ''; h = x.h || h; return `<li>${s}${esc(x.t)}</li>`; }).join('')}</ul></section>`; }).join('')}
      ${voc.length ? site('Les mots à comprendre', `<dl>${voc.map(x => `<dt>${x.t}</dt><dd>${x.d || x.def || x.r || ''}</dd>`).join('')}</dl>`) : ''}
      ${refs.length ? site(`${refs.length > 1 ? 'Les textes et arrêts cités, expliqués' : 'La référence citée, expliquée'}`, refs.map(h => `<div class="ref">${h}</div>`).join('')) : ''}
      ${ex ? site('Un exemple proche', `<p>${esc(ex.t)}</p><p class="nb g">Dans la fiche <a class="lien" href="#/fiche/${ex.f.id}">${ex.f.titre}</a>. Compare-le avec ton cours : les règles peuvent être voisines sans être identiques.</p>`) : ''}
      ${ailleurs.length ? `<section class="pas"><h3>Les liens avec le reste de ton cours</h3><ul>${ailleurs.map(([m, k]) => `<li>« ${esc(m)} » est expliqué dans <button class="lien" data-a="expl-aller" data-i="${k}">${f.plan[k].titre}</button>.</li>`).join('')}</ul></section>` : ''}
      ${q.length ? `<section class="pas"><h3>Vérifie que tu as compris</h3><p class="nb g">Réponds à voix haute, puis ouvre la réponse.</p>${q.map(([a, b]) => `<details class="complet"><summary>${esc(a)}</summary>${b.split('\n').map(y => `<p>${esc(y)}</p>`).join('')}</details>`).join('')}</section>` : ''}`;
  }
  const demande = (f, i) => { const t = k => `# ${net(f.plan[k].titre)}\n${trier(f.plan[k].html).texte}`; return `Tu es un excellent professeur de droit des affaires. Explique-moi ce cours comme si je découvrais la matière. Je suis en M1, je veux comprendre le raisonnement et pas seulement retenir des définitions.

Règles :
1. Suis l'ordre du cours et n'oublie aucune notion.
2. Emploie des phrases simples. Explique chaque mot juridique dès qu'il apparaît.
3. Pour chaque règle : à quoi elle sert, ses conditions une par une, ses exceptions, ses effets, puis un exemple concret avec des personnes et des montants.
4. Explique chaque article et chaque arrêt cité : ce qu'il dit, pourquoi, et ce qu'il change.
5. Montre les liens entre les notions.
6. Reste fidèle au cours. Écris « Complément : » devant tout ce qui n'y figure pas. N'invente jamais un article, une date ou un arrêt. Si tu n'es pas sûr, dis-le.
7. Termine par trois questions pour vérifier que j'ai compris, avec leurs réponses.

Cours : ${net(f.titre)}

${i === undefined ? f.plan.map((_, k) => t(k)).join('\n\n') : t(i)}`; };
  Vues.explication = function (id) {
    const f = CD.fiches.find(x => x.id === id && x.perso); if (!f) return this.perdu(); const s = etat(f), n = f.plan.length; s.i = Math.min(s.i, n - 1); const i = s.i, ok = compris(f), cle = id + i;
    return `<div class="lecture"><article class="carte prose explic"><div class="tags"><a class="tag" href="#/fiche/${id}">Revenir à la fiche</a></div><h1>${f.titre}, expliqué pas à pas</h1><p class="chapo">Partie ${i + 1} sur ${n}</p><div class="prog"><i style="width:${ok.length / n * 100}%"></i></div><h2 id="ep" tabindex="-1">${f.plan[i].titre}</h2>
      ${CD.reglages.ia ? `<div id="prof">${IA[cle] ? IA[cle] : '<button class="btn" data-a="expl-ia">Explication complète du professeur IA</button><p class="nb g">Cette partie de ton cours est envoyée à une IA (Anthropic). N’y mets pas de données personnelles.</p>'}</div>` : ''}
      <div class="rich">${partie(f, i)}</div><div class="actions"><button class="btn" data-a="expl-ok">${i + 1 < n ? 'J’ai compris, partie suivante' : 'J’ai compris, terminer'}</button>${i ? '<button class="btn gris" data-a="expl-aller" data-i="' + (i - 1) + '">Partie précédente</button>' : ''}</div></article>
      <aside class="lateral"><nav class="carte somm" aria-label="Parties du cours"><h2>${pluriel(ok.length, 'partie comprise', 'parties comprises')} sur ${n}</h2>${f.plan.map((p, k) => `<button data-a="expl-aller" data-i="${k}" ${k === i ? 'aria-current="true"' : ''}>${ok.includes(k) ? '✓ ' : ''}${p.titre}</button>`).join('')}</nav>
      <div class="carte form"><h2>Encore flou ?</h2><p>Copie une demande complète, avec ton cours, puis colle-la dans l’IA de ton choix.</p><button class="btn gris" data-a="expl-copie" data-i="${i}">Copier pour cette partie</button><button class="btn gris" data-a="expl-copie">Copier pour tout le cours</button><p class="nb g">Vérifie toujours les articles et les arrêts qu’une IA te donne.</p></div></aside></div>`;
  };
  const fiche = () => CD.fiches.find(x => x.id === Etat.expl?.id), aller = i => { Etat.expl.i = i; App.rendre(); scrollTo(0, 0); $('#ep')?.focus({ preventScroll: true }); };
  return { trier, demande, A: {
    'expl-aller'(b) { aller(+b.dataset.i); },
    'expl-ok'() { const f = fiche(), i = Etat.expl.i, n = f.plan.length; Donnees.maj(d => { const x = d.fiches[f.id] ||= { statut: 'encours' }; x.compris = [...new Set([...(x.compris || []), i])].filter(k => k < n); }); if (i + 1 < n) return aller(i + 1); toast(compris(f).length === n ? 'Bravo, tu as parcouru tout ton cours. Passe aux exercices.' : 'Il te reste des parties à comprendre.'); location.hash = '#/fiche/' + f.id; },
    async 'expl-copie'(b) { const t = demande(fiche(), b.dataset.i === undefined ? undefined : +b.dataset.i); try { await navigator.clipboard.writeText(t); toast('Demande copiée. Colle-la dans ton IA.'); } catch { App.dialogue(`<h2>Copie ce texte</h2><textarea rows="12" style="width:100%" readonly>${esc(t)}</textarea><div class="actions"><button class="btn" data-a="fermer">Fermer</button></div>`); } },
    async 'expl-ia'(b) {
      const f = fiche(), i = Etat.expl.i, k = f.id + i, { texte } = trier(f.plan[i].html), refs = Oral.references(texte, f.matiere, 8).map(net); b.disabled = true; b.textContent = 'Le professeur prépare son explication…';
      const r = await fetch(CD.reglages.ia, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ mode: 'explication', titre: net(f.titre), partie: net(f.plan[i].titre), texte: texte.slice(0, 30000), extraits: refs.map(x => x.slice(0, 2500)) }) }).then(x => x.ok ? x.json() : x.json().then(y => ({ erreur: y.erreur }))).catch(() => null);
      if (!r?.texte) { b.disabled = false; b.textContent = 'Réessayer'; return toast(r?.erreur || 'L’IA n’a pas répondu. Réessaie dans un instant.'); }
      IA[k] = `<section class="plus"><h3>L’explication du professeur</h3><span class="tag">Écrite par une IA, à vérifier</span><div class="rich">${CD.texte(esc(r.texte))}</div></section>`; if ($('#prof') && Etat.expl.i === i) $('#prof').innerHTML = IA[k];
    },
  }, vider() { Object.keys(IA).forEach(k => delete IA[k]); Etat.expl = null; } };
})();
