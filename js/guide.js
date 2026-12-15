/* Guide d’utilisation dans le site : accueil, rubriques, recherche et FAQ.
   Le contenu vient de contenu/guide.js, la même source que le PDF (outils/guide). Rien n’est écrit ici en dur. */
const Guide = (() => {
  const G = () => ({ ...CD.guide, rubriques: CD.guide.rubriques.filter(r => !r.si || r.si === 'notifications' && Notifs.ouvert()) }), PDF = 'Guide_utilisateur_Campus_Droit.pdf';
  const rub = id => G().rubriques.find(r => r.id === id);
  const cat = id => G().categories.find(c => c[0] === id);
  const ordre = () => G().categories.flatMap(([c]) => G().rubriques.filter(r => r.cat === c));
  /* **gras** et [[id|texte]] → HTML */
  const txt = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\[\[([\w-]+)\|(.+?)\]\]/g, (_, id, t) => `<a href="#/guide/${id}">${t}</a>`);
  const plat = s => String(s).replace(/\*\*/g, '').replace(/\[\[[\w-]+\|(.+?)\]\]/g, '$1');
  const ENC = { conseil: 'Conseil', astuce: 'Astuce', attention: 'Attention' };
  const bloc = ([t, a, b, c]) => {
    if (t === 'p') return `<p>${txt(a)}</p>`;
    if (t === 'h') return `<h2 id="${ancre(a)}">${esc(a)}</h2>`;
    if (t === 'ou') return `<p class="gd-ou"><span>Où la trouver</span>${txt(a)}</p>`;
    if (t === 'etapes') return `<ol class="gd-etapes">${a.map(x => `<li>${txt(x)}</li>`).join('')}</ol>`;
    if (t === 'liste') return `<ul>${a.map(x => `<li>${txt(x)}</li>`).join('')}</ul>`;
    if (ENC[t]) return `<div class="gd-enc gd-${t}"><strong>${ENC[t]}</strong><p>${txt(a)}</p></div>`;
    if (t === 'img') return `<figure class="gd-img${c === 'mobile' ? ' gd-mobile' : ''}"><a href="img/guide/${a}.jpg" target="_blank" rel="noopener" aria-label="Agrandir la capture"><img src="img/guide/${a}.jpg" alt="${esc(b)}" loading="lazy"></a><figcaption>${esc(b)}</figcaption></figure>`;
    return '';
  };
  const ancre = s => 'g-' + plat(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const pdf = (cl = 'btn') => `<button class="${cl}" data-a="guide-pdf">${ic('imprimer')} Télécharger le guide en PDF</button>${Fichier.partageable() && !Fichier.fenetre() ? `<button class="btn gris" data-a="guide-partager">Partager le guide</button>` : ''}`;
  const T = 'Guide d’utilisation de CampusDroit';
  const A = {
    'guide-pdf'() { if (Fichier.fenetre()) Fichier.enregistrer(Fichier.charger(PDF), PDF, T, PDF); else Fichier.charger(PDF).then(b => Fichier.enregistrer(b, PDF, T)).catch(e => toast(e.message)); },
    'guide-partager'() { Fichier.charger(PDF).then(b => Fichier.partager(b, PDF, T)).catch(e => toast(e.message)); },
  };

  /* Recherche : titres, résumés, textes et FAQ, sans tenir compte des accents ni des majuscules */
  const sans = s => plat(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  let INDEX;
  const index = () => INDEX ||= [
    ...G().rubriques.map(r => ({ h: `#/guide/${r.id}`, t: r.titre, c: cat(r.cat)[1], x: [r.resume, ...r.blocs.flatMap(([t, a, b]) => t === 'img' ? [b] : Array.isArray(a) ? a : [a])].map(plat).join(' ') })),
    ...G().faq.map(([q, r], i) => ({ h: `#/guide/faq`, a: 'faq' + i, t: q, c: 'Questions fréquentes', x: plat(r) })),
  ];
  function chercher(q) {
    const Q = sans(q).trim(), m = Q.split(/\s+/).filter(x => x.length > 1); if (!m.length) return '';
    const r = index().map(e => { const T = sans(e.t), X = sans(e.x); return { e, s: m.every(w => T.includes(w) || X.includes(w)) ? m.reduce((s, w) => s + (T.includes(w) ? 5 : 0) + (X.split(w).length - 1), 0) + (T.includes(Q) ? 30 : 0) + 4 * (X.split(Q).length - 1) : 0 }; }).filter(x => x.s).sort((a, b) => b.s - a.s).slice(0, 12);
    if (!r.length) return `<p class="gd-vide">Aucun résultat pour « ${esc(q)} ». Essaie un autre mot, ou parcours les rubriques ci-dessous.</p>`;
    return `<p class="gd-nb">${pluriel(r.length, 'résultat')}</p>` + r.map(({ e }) => {
      const X = e.x, i = sans(X).indexOf(m[0]), ex = i < 0 ? X.slice(0, 150) : (i > 60 ? '…' : '') + X.slice(Math.max(0, i - 60), i + 110) + '…';
      return `<a class="gd-res" href="${e.h}"${e.a ? ` data-gd-faq="${e.a}"` : ''}><small>${esc(e.c)}</small><strong>${esc(e.t)}</strong><span>${esc(ex)}</span></a>`;
    }).join('');
  }
  addEventListener('input', e => { if (e.target.matches?.('[data-gd-q]')) { const o = $('#gd-res'); o.innerHTML = chercher(e.target.value); o.hidden = !e.target.value.trim(); $('#gd-cats').hidden = !!e.target.value.trim(); } });
  addEventListener('click', e => { const a = e.target.closest?.('[data-gd-faq]'); if (a) sessionStorage.setItem('gd-faq', a.dataset.gdFaq); });

  const sommaire = actif => `<nav class="carte somm gd-somm" aria-label="Sommaire du guide"><h2>Sommaire</h2><a href="#/guide"${!actif ? ' aria-current="page"' : ''}>Accueil du guide</a>${G().categories.map(([c, t]) => `<p>${esc(t)}</p>${G().rubriques.filter(r => r.cat === c).map(r => `<a href="#/guide/${r.id}"${r.id === actif ? ' aria-current="page"' : ''}>${esc(r.titre)}</a>`).join('')}`).join('')}<a href="#/guide/faq"${actif === 'faq' ? ' aria-current="page"' : ''}>Questions fréquentes</a></nav>`;
  const lateral = actif => `<aside class="lateral">${pdf('btn')}${sommaire(actif)}</aside>`;
  const nav = (av, ap) => `<nav class="navfiche noprint" aria-label="Rubriques du guide">${av ? `<a class="btn gris nf-av" href="#/guide/${av.id}" rel="prev"><span class="nf-sens">← <span class="nf-l">Rubrique précédente</span><span class="nf-c">Précédente</span></span><span class="nf-titre">${esc(av.titre)}</span></a>` : '<span></span>'}<span class="nf-pos"></span>${ap ? `<a class="btn gris nf-ap" href="#/guide/${ap.id}" rel="next"><span class="nf-sens"><span class="nf-l">Rubrique suivante</span><span class="nf-c">Suivante</span> →</span><span class="nf-titre">${esc(ap.titre)}</span></a>` : '<span></span>'}</nav>`;

  function accueil() {
    return `<div class="gd-tete carte"><div><p class="gd-sur">CampusDroit</p><h1>Guide d’utilisation</h1><p>${esc(G().intro)}</p></div>
      <label class="gd-cherche"><span class="sr">Rechercher dans le guide</span>${ic('recherche')}<input type="search" data-gd-q placeholder="Rechercher : sauvegarde, importer, PDF, mot de passe…" autocomplete="off"></label>
      <div class="actions">${pdf('btn')}<a class="btn gris" href="#/guide/presentation">Commencer la lecture</a><a class="btn clair" href="#/guide/faq">Questions fréquentes</a></div></div>
      <div id="gd-res" class="carte gd-resultats" hidden></div>
      <div id="gd-cats" class="gd-cats">${G().categories.map(([c, t, s], i) => `<section class="carte gd-cat"><span class="gd-num">${i + 1}</span><h2>${esc(t)}</h2><p>${esc(s)}</p>${G().rubriques.filter(r => r.cat === c).map(r => `<a href="#/guide/${r.id}"><strong>${esc(r.titre)}</strong><small>${esc(r.resume)}</small></a>`).join('')}</section>`).join('')}
      <section class="carte gd-cat"><span class="gd-num">?</span><h2>Questions fréquentes</h2><p>${pluriel(G().faq.length, 'question')}</p>${G().faq.slice(0, 4).map(([q], i) => `<a href="#/guide/faq" data-gd-faq="faq${i}"><strong>${esc(q)}</strong></a>`).join('')}<a href="#/guide/faq"><small>Toutes les questions →</small></a></section></div>
      <p class="nb">${esc(G().demo)} Version ${esc(G().version)}, mise à jour le ${esc(G().maj)}.</p>`;
  }
  function faq() {
    const L = ordre(), ouvrir = sessionStorage.getItem('gd-faq'); sessionStorage.removeItem('gd-faq');
    return `<div class="lecture"><article class="carte prose gd"><p class="gd-fil"><a href="#/guide">Guide d’utilisation</a> · Aide</p><h1>Questions fréquentes</h1><p class="chapo">Les réponses aux questions les plus courantes. Chaque réponse renvoie à la rubrique qui explique le sujet en détail.</p>
      ${G().faq.map(([q, r, id], i) => `<details class="faq" id="faq${i}"${ouvrir === 'faq' + i ? ' open' : ''}><summary>${esc(q)}</summary><p>${txt(r)}${id && rub(id) ? ` <a href="#/guide/${id}">Voir : ${esc(rub(id).titre)}</a>` : ''}</p></details>`).join('')}
      ${nav(L.at(-1), null)}</article>${lateral('faq')}</div>`;
  }
  function rubrique(id) {
    const r = rub(id); if (!r) return Vues.perdu();
    const L = ordre(), i = L.indexOf(r), hs = r.blocs.filter(b => b[0] === 'h');
    return `<div class="lecture"><article class="carte prose gd"><p class="gd-fil"><a href="#/guide">Guide d’utilisation</a> · ${esc(cat(r.cat)[1])}</p><h1>${esc(r.titre)}</h1><p class="chapo">${esc(r.resume)}</p>
      ${hs.length > 1 ? `<nav class="gd-dans" aria-label="Dans cette rubrique">${hs.map(h => `<a href="#${ancre(h[1])}" data-ancre="${ancre(h[1])}">${esc(h[1])}</a>`).join('')}</nav>` : ''}
      ${r.blocs.map(bloc).join('')}
      ${nav(L[i - 1], L[i + 1] || { id: 'faq', titre: 'Questions fréquentes' })}</article>${lateral(id)}</div>`;
  }
  const vue = id => !id ? accueil() : id === 'faq' ? faq() : rubrique(id);
  const carte = () => `<section class="carte form" style="align-content:start"><h2>Guide d’utilisation</h2><p>Le mode d’emploi complet de CampusDroit, avec des captures et une FAQ.</p><div class="actions"><a class="btn" href="#/guide">Ouvrir le guide</a><button class="btn gris" data-a="guide-pdf">Télécharger le PDF</button></div></section>`;
  return { A, prechargement: () => Fichier.charger(PDF).catch(() => {}), vue, carte, chercher, ouvrirFaq: () => { const k = location.hash === '#/guide/faq' && document.querySelector('details.faq[open]'); if (k) k.scrollIntoView({ block: 'center' }); } };
})();
Vues.guide = id => Guide.vue(id);
