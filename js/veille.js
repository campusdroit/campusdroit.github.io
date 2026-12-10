/* Veille juridique : rubrique publique, lisible avec ou sans compte.
   Données : veille/index.js (CD.veille : classification et résumé des publications) et veille/publications/<id>.js
   (CD.veillePubs, chargé à la demande). Ces fichiers sont produits par outils/veille/veille.py, jamais écrits par le navigateur.
   Favoris et dernière édition lue : gardés sur cet appareil seulement (localStorage). */
const Veille = (() => {
  const FAV = 'campusdroit:veille-favoris', VU = 'campusdroit:veille-vue', ID = /^\d{4}-\d{2}-\d{2}-[a-z0-9-]{1,60}$/;
  const TYPES = { decision: ['Décision', 'Décisions de justice'], texte: ['Texte', 'Textes législatifs et réglementaires'], doctrine: ['Doctrine', 'Doctrine et ressources'], actualite: ['Actualité', 'Actualité générale'] };
  const IMP = { essentielle: 'Essentielle', importante: 'Importante', 'a-connaitre': 'À connaître' };
  const CAT = { article: 'Article doctrinal', commentaire: 'Commentaire de décision', analyse: 'Analyse juridique', institutionnel: 'Publication institutionnelle', enseignant: 'Ressource recommandée par un enseignant', document: 'Document d’approfondissement' };
  const PERIODES = [['7', '7 derniers jours'], ['30', '30 derniers jours'], ['90', '3 derniers mois'], ['365', '12 derniers mois']];
  const idx = () => (CD.veille && Array.isArray(CD.veille.publications) ? CD.veille : null);
  /* Une publication programmée n’apparaît qu’à son heure (champ « visible », en millisecondes). */
  const pubs = () => (idx()?.publications || []).filter(p => !p.visible || p.visible <= Date.now());
  const cats = () => idx()?.classification?.categories || CAT;
  const axes = () => idx()?.classification?.axes || [];
  const mat = id => { for (const a of axes()) for (const [m, t, partie] of a.matieres) if (m === id) return { id: m, titre: t, axe: a.id, partie }; return { id, titre: id || 'Autre', axe: '' }; };
  /* Cinq axes (format 2). Les anciens axes A, B, C restent lisibles (alias), et l’axe d’un ancien article se déduit de sa matière. */
  const alias = () => idx()?.classification?.alias || { A: '1', B: '2', C: '3' };
  const nAxe = v => alias()[v] || v || '';
  const axeDe = a => nAxe(a.axe || mat(a.matiere).axe);
  const partieDe = a => a.partie || mat(a.matiere).partie || '';
  const axeInfo = id => axes().find(a => a.id === id) || { id: '', titre: 'Autres sujets', court: 'Autres sujets' };
  const regions = () => idx()?.classification?.regions || [];
  const region = r => (regions().find(x => x[0] === r) || [])[1] || '';
  /* Pastille de l’axe (couleur + numéro) ; sr : nom de l’axe lu par les lecteurs d’écran quand rien d’autre ne le dit. */
  const pa = (id, sr) => id ? `<span class="vl-pa vl-a${esc(id)}" title="Axe ${esc(id)} · ${esc(axeInfo(id).titre)}" aria-hidden="true">${esc(id)}</span>${sr ? `<span class="sr">Axe ${esc(id)}</span>` : ''}` : '';
  const badgeImp = a => IMP[a.importance] ? `<span class="tag vl-imp vl-imp-${a.importance}">${IMP[a.importance]}</span>` : '';
  /* Articles d’une publication rangés comme dans le PDF : axes 1 à 5 ; l’axe 4 par partie (A, B, C, régions dans l’ordre), les autres par matière. */
  function groupes(arts) {
    const res = [], pris = new Set(), ordreR = regions().map(r => r[0]);
    for (const ax of axes()) {
      const dans = arts.filter(a => axeDe(a) === ax.id);
      let ss = ax.parties ? ax.parties.map(([k, l, t]) => ({ t: `${l}. ${t}`, l: dans.filter(a => partieDe(a) === k).sort((x, y) => (ordreR.indexOf(x.region) + 1 || 99) - (ordreR.indexOf(y.region) + 1 || 99)) }))
        : ax.matieres.map(([m, t]) => ({ t, l: dans.filter(a => a.matiere === m) }));
      ss.push({ t: '', l: dans.filter(a => !ss.some(x => x.l.includes(a))) }); ss = ss.filter(x => x.l.length);
      if (ss.length) { res.push({ ax, mats: ss }); ss.forEach(x => x.l.forEach(a => pris.add(a))); }
    }
    const hors = arts.filter(a => !pris.has(a));
    if (hors.length) res.push({ ax: { id: '', titre: 'Autres sujets' }, mats: [{ t: '', l: hors }] });
    return res;
  }
  const iso = s => /^\d{4}-\d{2}-\d{2}$/.test(s || '');
  const jour = (d, o = { day: 'numeric', month: 'long', year: 'numeric' }) => iso(d) ? dateFr(d + 'T12:00', o) : esc(d || '');
  const plat = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/’/g, "'").toLowerCase();
  const lire = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
  const favoris = () => { const l = lire(FAV, []); return Array.isArray(l) ? l.filter(x => typeof x === 'string') : []; };
  const estFav = k => favoris().includes(k);
  const genre = p => p.urgent ? 'Information urgente' : p.genre === 'actualite' ? 'Actualité' : p.moment === 'mercredi' ? 'Point du mercredi' : p.moment === 'dimanche' ? 'Grande veille du dimanche' : 'Édition';
  const compte = l => Object.keys(TYPES).map(t => [t, l.filter(a => a.type === t).length]).filter(x => x[1]).map(([t, n]) => pluriel(n, TYPES[t][0].toLowerCase())).join(' · ');

  /* Texte d’Armin : paragraphes, listes « - », **gras** et liens https. Tout est échappé avant mise en forme. */
  const ligne = s => esc(s).replace(/\[([^\]\n]+)\]\((https:\/\/[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>').replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\(?non vérifiée?\)?/gi, m => `<mark class="vl-nv">${m}</mark>`);
  const rich = t => String(t || '').trim().split(/\n\s*\n/).map(b => { const l = b.split('\n').filter(x => x.trim()); return l.length && l.every(x => /^\s*- /.test(x)) ? `<ul>${l.map(x => `<li>${ligne(x.replace(/^\s*- /, ''))}</li>`).join('')}</ul>` : `<p>${l.map(ligne).join(' ')}</p>`; }).join('');

  /* Filtres de l’adresse : q (mots), axe (1 à 5 ; A, B, C acceptés), partie et reg (axe 4), imp (importance), mat, type, per (jours), theme. */
  const filtres = q => ({ q: (q.get('q') || '').trim().slice(0, 120), axe: nAxe(q.get('axe') || ''), partie: q.get('partie') || '', reg: q.get('reg') || '', imp: q.get('imp') || '', mat: q.get('mat') || '', type: q.get('type') || '', per: q.get('per') || '', theme: q.get('theme') || '' });
  const actifs = f => Object.values(f).some(Boolean);
  function articles() { return pubs().flatMap(p => (p.articles || []).map(a => ({ ...a, pub: p }))); }
  function chercher(f) {
    const mots = plat(f.q).split(/\s+/).filter(Boolean), lim = +f.per ? Donnees.jour(Donnees.plus(new Date(), -f.per)) : '';
    return articles().filter(a => {
      if (f.type && a.type !== f.type) return false;
      if (f.mat && a.matiere !== f.mat) return false;
      if (f.axe && axeDe(a) !== f.axe) return false;
      if (f.partie && partieDe(a) !== f.partie) return false;
      if (f.reg && a.region !== f.reg) return false;
      if (f.imp && a.importance !== f.imp) return false;
      if (f.theme && !(a.themes || []).some(t => plat(t) === plat(f.theme))) return false;
      if (lim && a.pub.date < lim) return false;
      if (!mots.length) return true;
      const h = plat([a.titre, a.resume, a.reference, a.origine, ...(a.refs || []), ...(a.themes || []), mat(a.matiere).titre, TYPES[a.type]?.[0], region(a.region), a.pub.titre].join(' '));
      return mots.every(m => h.includes(m));
    });
  }
  const optMats = v => `<option value="">Toutes les matières</option>${axes().map(a => `<optgroup label="Axe ${a.id} · ${esc(a.titre)}">${a.matieres.map(([m, t]) => `<option value="${m}" ${m === v ? 'selected' : ''}>${esc(t)}</option>`).join('')}</optgroup>`).join('')}`;
  const sel = (k, l, v, tous, label) => `<select class="sel" data-filtre="${k}" aria-label="${label}"><option value="">${tous}</option>${l.map(([x, t]) => `<option value="${esc(x)}" ${x === v ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select>`;
  /* Onglets des axes : veille générale, un axe, l’international (axe 4) ou l’actualité générale (axe 5) seule. */
  const ongletsAxes = f => { const q = k => { const u = new URLSearchParams(location.hash.split('?')[1] || ''); ['vue', 'axe', 'partie', 'reg', 'mat'].forEach(x => u.delete(x)); if (k) u.set('axe', k); return '#/veille' + (u.toString() ? '?' + u : ''); };
    return `<nav class="onglets vl-axes" aria-label="Axes de la veille"><a href="${q('')}" ${!f.axe ? 'aria-current="page"' : ''}>Toute la veille</a>${axes().map(a => `<a href="${q(a.id)}" class="vl-a${esc(a.id)}" ${a.id === f.axe ? 'aria-current="page"' : ''}>${pa(a.id)}${esc(a.court || a.titre)}</a>`).join('')}</nav>`; };
  const optThemes = v => { const l = [...new Set(articles().flatMap(a => a.themes || []).map(t => t.trim()).filter(Boolean))].sort((x, y) => x.localeCompare(y, 'fr')); return l.length ? `<select class="sel" data-filtre="theme" aria-label="Thème"><option value="">Tous les thèmes</option>${l.map(t => `<option value="${esc(t)}" ${plat(t) === plat(v) ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select>` : ''; };
  const barre = f => `<form class="filtres vl-filtres" data-f="vl-chercher" role="search"><label class="vl-q"><span class="sr">Chercher dans la veille</span>${ic('recherche')}<input type="search" name="q" value="${esc(f.q)}" placeholder="Mot, arrêt, numéro, article de loi" maxlength="120"></label><button class="btn">Chercher</button>
    ${f.axe === '4' ? sel('partie', axeInfo('4').parties?.map(([k, l, t]) => [k, `${l}. ${t}`]) || [], f.partie, 'Toutes les parties', 'Partie de l’axe 4') + sel('reg', regions(), f.reg, 'Toutes les régions', 'Région') : ''}${sel('imp', Object.entries(IMP), f.imp, 'Toutes les importances', 'Importance')}<select class="sel" data-filtre="mat" aria-label="Matière">${optMats(f.mat)}</select>
    <select class="sel" data-filtre="type" aria-label="Type de contenu"><option value="">Tous les types</option>${Object.entries(TYPES).map(([k, [, t]]) => `<option value="${k}" ${k === f.type ? 'selected' : ''}>${t}</option>`).join('')}</select>
    <select class="sel" data-filtre="per" aria-label="Date"><option value="">Toutes les dates</option>${PERIODES.map(([k, t]) => `<option value="${k}" ${k === f.per ? 'selected' : ''}>${t}</option>`).join('')}</select>${optThemes(f.theme)}
    ${actifs(f) ? '<a class="btn gris" href="#/veille">Effacer</a>' : ''}</form>`;

  const etoile = (k, t) => { const on = estFav(k); return `<button class="btn gris vl-fav" data-a="vl-fav" data-k="${k}" aria-pressed="${on}">${on ? '★ Dans mes favoris' : '☆ ' + t}</button>`; };
  const tagType = a => `<span class="tag vl-t-${a.type}">${TYPES[a.type]?.[0] || ''}</span>`;
  const ligneArt = a => `<a class="carte vl-ligne" href="#/veille/${a.pub.id}?a=${a.id}"><div class="tags">${pa(axeDe(a), 1)}${badgeImp(a)}${tagType(a)}<span class="tag">${esc(mat(a.matiere).titre)}</span>${a.region ? `<span class="tag">${esc(region(a.region))}</span>` : ''}${a.verifie ? '' : '<span class="tag vl-nvt">Non vérifié</span>'}</div><h3>${esc(a.titre)}</h3>${a.resume ? `<p>${esc(a.resume)}</p>` : ''}<small>${esc(genre(a.pub))} · ${jour(a.pub.date)}</small></a>`;
  const tuilePub = (p, neuf) => `<a class="carte tuile vl-tuile${p.urgent ? ' vl-urg' : ''}" href="#/veille/${p.id}"><div class="tags"><span class="tag ${p.urgent ? 'vl-u' : 'o'}">${genre(p)}</span>${neuf ? '<span class="tag v">Nouveau</span>' : ''}</div><h3>${esc(p.titre)}</h3><p>${esc(p.intro || (p.articles[0]?.resume ?? ''))}</p><div class="pied"><span>${jour(p.date)}</span><span>${compte(p.articles)}</span></div></a>`;

  function une() {
    const l = pubs().filter(p => !p.archive), vu = lire(VU, ''), dernier = l.find(p => p.genre === 'edition') || l[0], limite = Donnees.jour(Donnees.plus(new Date(), -10));
    const urg = l.filter(p => p.urgent && p.date >= limite && p !== dernier);
    const couv = dernier ? `<a class="vl-une" href="#/veille/${dernier.id}"><span class="vl-sur">${genre(dernier)}${dernier.id !== vu ? ' · nouveau' : ''}</span><h2>${esc(dernier.titre)}</h2><p>${esc(dernier.intro)}</p><span class="vl-meta">${maj1(jour(dernier.date, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }))} · ${compte(dernier.articles)}</span><span class="btn clair">Lire ${dernier.genre === 'edition' ? 'l’édition' : 'la publication'}${ic('fleche')}</span></a>` : '';
    const autres = l.filter(p => p !== dernier).slice(0, 6), recents = articles().filter(a => a.pub !== dernier && !a.pub.archive).slice(0, 6);
    return `${urg.map(p => `<a class="vl-alerte" href="#/veille/${p.id}"><strong>Information urgente</strong><span>${esc(p.titre)} · ${jour(p.date)}</span></a>`).join('')}${couv}
      ${autres.length ? `<h2 class="ue">Publications précédentes</h2><div class="grille">${autres.map(p => tuilePub(p)).join('')}</div>` : ''}
      ${recents.length ? `<h2 class="ue">Dans les dernières publications</h2><div class="vl-liste">${recents.map(ligneArt).join('')}</div>` : ''}
      ${l.length > 7 ? '<div class="actions" style="margin-top:18px"><a class="btn gris" href="#/veille?vue=archives">Toutes les publications</a></div>' : ''}`;
  }
  function archives() {
    const par = {}; pubs().forEach(p => { const k = p.date.slice(0, 7); (par[k] ||= []).push(p); });
    return Object.keys(par).sort().reverse().map(k => `<section class="vl-mois"><h2 class="ue">${maj1(dateFr(k + '-15T12:00', { month: 'long', year: 'numeric' }))}</h2><div class="vl-liste">${par[k].map(p => `<a class="carte vl-ligne" href="#/veille/${p.id}"><div class="tags"><span class="tag ${p.urgent ? 'vl-u' : 'o'}">${genre(p)}</span>${p.archive ? '<span class="tag">Archivée</span>' : ''}</div><h3>${esc(p.titre)}</h3><small>${jour(p.date, { weekday: 'long', day: 'numeric', month: 'long' })} · ${compte(p.articles)}${p.corrige ? ' · mise à jour le ' + jour(p.corrige) : ''}</small></a>`).join('')}</div></section>`).join('');
  }
  function mesFavoris() {
    const l = favoris(); if (!l.length) return vide('Aucun favori', 'Touche « Ajouter aux favoris » sous une édition ou un article pour le retrouver ici. Tes favoris restent sur cet appareil.');
    return `<div class="vl-liste">${l.map(k => {
      const [pid, aid] = k.split('/'), p = pubs().find(x => x.id === pid), a = aid && p?.articles.find(x => x.id === aid);
      if (!p || (aid && !a)) return `<div class="carte vl-ligne"><h3>Publication retirée</h3><p>Ce favori n’est plus disponible.</p><button class="btn gris" data-a="vl-fav" data-k="${esc(k)}">Retirer</button></div>`;
      return a ? ligneArt({ ...a, pub: p }) : `<a class="carte vl-ligne" href="#/veille/${p.id}"><div class="tags"><span class="tag o">${genre(p)}</span></div><h3>${esc(p.titre)}</h3><small>${jour(p.date)} · ${compte(p.articles)}</small></a>`;
    }).join('')}</div>`;
  }

  function accueil(q) {
    const f = filtres(q), v = q.get('vue') || '', nf = favoris().length, l = pubs();
    setTimeout(() => { const e = document.querySelector('.vl-axes [aria-current]'), n = e?.parentNode; if (n) n.scrollLeft += e.getBoundingClientRect().left - n.getBoundingClientRect().left - 12; }, 30); // onglet actif visible sur téléphone
    const onglets = `<nav class="onglets" aria-label="Veille juridique"><a href="#/veille" ${!v ? 'aria-current="page"' : ''}>À la une</a><a href="#/veille?vue=archives" ${v === 'archives' ? 'aria-current="page"' : ''}>Archives</a><a href="#/veille?vue=favoris" ${v === 'favoris' ? 'aria-current="page"' : ''}>Favoris${nf ? ` (${nf})` : ''}</a></nav>`;
    const tete = titre('Veille juridique', 'Le droit en cinq axes, du droit des affaires au droit étranger, et un point d’actualité générale : le point du mercredi et la grande veille du dimanche.');
    if (!idx()) return tete + vide('Veille indisponible', 'La veille n’a pas pu être chargée. Vérifie ta connexion, puis recharge la page.', '<button class="btn" data-a="vl-recharger">Recharger</button>');
    if (v === 'favoris') return tete + onglets + mesFavoris();
    if (!l.length) return tete + onglets + `<div class="carte vide vl-vide"><div class="pic">${ic('journal')}</div><h2>Aucune publication pour l’instant</h2><p>La première édition paraîtra ici. Chaque mercredi, un point sur l’essentiel ; chaque dimanche, une grande veille. Les informations urgentes sont publiées sans attendre.</p><p class="nb">Axes suivis : ${axes().map(a => esc(a.titre)).join(' · ')}.</p></div>${Notifs.veilleCarte()}`;
    if (actifs(f)) {
      const r = chercher(f), ax = f.axe && axeInfo(f.axe);
      const intro = ax && ax.id ? `<div class="vl-axe-tete vl-a${esc(ax.id)}"><h2>${pa(ax.id)}${esc(ax.titre)}</h2>${ax.id === '5' ? '<p>Rubrique complémentaire d’actualité générale : les faits établis, les déclarations des acteurs et les interprétations sont présentés séparément. CampusDroit ne prend aucune position politique.</p>' : ax.id === '4' ? '<p>A. Union européenne · B. Droit international · C. Droits étrangers, par région.</p>' : ''}</div>` : '';
      return tete + onglets + ongletsAxes(f) + barre(f) + intro + `<p class="vl-nb" role="status">${pluriel(r.length, 'résultat')}</p>` + (r.length ? `<div class="vl-liste">${r.slice(0, 200).map(ligneArt).join('')}</div>` : vide('Aucun résultat', f.axe && !f.q ? 'Rien n’a encore été publié dans cet axe avec ces filtres.' : 'Essaie un autre mot ou retire un filtre.', '<a class="btn gris" href="#/veille">Effacer les filtres</a>'));
    }
    return tete + onglets + (v === 'archives' ? '' : ongletsAxes(f)) + barre(f) + (v === 'archives' ? archives() : une() + Notifs.veilleCarte());
  }

  /* Lecteur : couverture, introduction, sommaire, articles par axe puis par matière, synthèse. */
  const charges = {};
  function charger(id) {
    if (charges[id]) return; charges[id] = 'en cours';
    const s = document.createElement('script'); s.src = `veille/publications/${id}.js?t=${encodeURIComponent(idx()?.maj || '')}`;
    s.onload = () => { charges[id] = CD.veillePubs?.[id] ? 'ok' : 'erreur'; if (location.hash.startsWith('#/veille/' + id)) App.rendre(); };
    s.onerror = () => { charges[id] = 'erreur'; s.remove(); if (location.hash.startsWith('#/veille/' + id)) App.rendre(); };
    document.head.append(s);
  }
  const champ = (t, v, date) => v ? `<div><dt>${t}</dt><dd>${date ? jour(v) : ligne(v)}</dd></div>` : '';
  const bloc = (t, v, cls = '') => v ? `<section class="vl-s ${cls}"><h5>${t}</h5><div class="rich">${rich(v)}</div></section>` : '';
  function corps(a) {
    const c = a.champs || {}, s = a.sections || {}, x = champ('Date de l’événement', c.evenement, iso(c.evenement)) + champ('Pays', c.pays);
    if (a.type === 'decision') return `<dl class="vl-id">${champ('Juridiction', c.juridiction)}${champ('Date', c.date, 1)}${champ('Référence', c.reference)}${champ('Parties', c.parties)}${x}</dl>
      ${bloc('Faits', s.faits)}${bloc('Procédure', s.procedure)}${bloc('Problème juridique', s.probleme)}${bloc('Solution de la juridiction', s.solution, 'vl-sol')}${bloc('Motivation', s.motivation)}${bloc('Portée et intérêt', s.portee)}${bloc('Conséquences pratiques', s.consequences)}`;
    if (a.type === 'texte') return `<dl class="vl-id">${champ('Nature', c.nature)}${champ('Référence', c.reference)}${champ('Adoption', c.adoption, iso(c.adoption))}${champ('Publication', c.publication, iso(c.publication))}${champ('Entrée en vigueur', c.vigueur, iso(c.vigueur))}${x}</dl>
      ${bloc('Dispositions concernées', s.dispositions)}${bloc('Principales modifications', s.modifications, 'vl-sol')}${bloc('Conséquences juridiques et pratiques', s.consequences)}${bloc('Dispositions transitoires', s.transitoires)}`;
    if (a.type === 'actualite') return `<dl class="vl-id">${x}</dl>${bloc('Faits établis', s.faits, 'vl-faits')}${bloc('Déclarations des acteurs', s.declarations, 'vl-decl')}${bloc('Interprétations', s.interpretations, 'vl-interp')}
      ${bloc('Controverses', s.controverses, 'vl-interp')}${bloc('Incertitudes', s.incertitudes, 'vl-incert')}${bloc('Contexte', s.contexte)}`;
    return `<dl class="vl-id">${champ('Catégorie', cats()[c.categorie] || c.categorie)}${champ('Auteur', c.auteur)}${champ('Support', c.support)}${champ('Date de la ressource', c.date, iso(c.date))}${champ('Recommandation', c.recommande)}${x}</dl>
      ${bloc('Présentation', s.presentation)}${bloc('Intérêt pédagogique', s.interet, 'vl-sol')}`;
  }
  /* Information ancienne présentée maintenant (format 2) : la raison, affichée avant le détail. */
  const pourquoi = a => a.champs?.['pourquoi-maintenant'] ? `<p class="note vl-pm"><strong>Pourquoi maintenant :</strong> ${ligne(a.champs['pourquoi-maintenant'])}</p>` : '';
  const srcListe = l => `<ul class="vl-src">${l.map(x => `<li>${x.url ? `<a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.titre)}</a>` : esc(x.titre)}${x.note ? ` : ${esc(x.note)}` : ''}</li>`).join('')}</ul>`;
  function article(p, a) {
    const s = a.sections || {}, k = `${p.id}/${a.id}`;
    return `<article class="vl-art${a.type === 'actualite' ? ' vl-actu' : ''}" id="vl-${a.id}"><div class="tags">${badgeImp(a)}${tagType(a)}<span class="tag">${esc(mat(a.matiere).titre)}</span>${a.region ? `<span class="tag">${esc(region(a.region))}</span>` : ''}${a.type === 'doctrine' && a.champs?.categorie === 'enseignant' ? '<span class="tag v">Recommandé par un enseignant</span>' : ''}${(a.themes || []).map(t => `<a class="tag" href="#/veille?theme=${encodeURIComponent(t)}">${esc(t)}</a>`).join('')}</div>
      <h4>${esc(a.titre)}</h4>${s.resume ? `<div class="vl-chapo rich">${rich(s.resume)}</div>` : ''}${pourquoi(a)}${corps(a)}
      ${s.commentaire ? `<section class="vl-s vl-com"><h5>Commentaire de CampusDroit</h5><p class="vl-av">Analyse proposée par CampusDroit : ce n’est ni la décision ni le texte lui-même.</p><div class="rich">${rich(s.commentaire)}</div></section>` : ''}
      ${a.references?.length ? `<section class="vl-s"><h5>Références</h5><ul class="vl-refs">${a.references.map(r => `<li>${ligne(r)}</li>`).join('')}</ul></section>` : ''}
      ${a.sources?.length ? `<section class="vl-s"><h5>Sources</h5>${srcListe(a.sources)}</section>` : ''}
      <footer class="vl-pied">${a.verifie ? `<span>Vérifié le ${jour(a.verifie)}</span>` : '<span class="vl-nvt tag">Non vérifié : à confirmer sur la source officielle avant de le citer</span>'}<span class="noprint">${etoile(k, 'Ajouter aux favoris')}</span></footer></article>`;
  }
  function lecteur(id, q) {
    const r = pubs().find(x => x.id === id);
    if (!r || !ID.test(id)) return vide('Publication introuvable', 'Elle a peut-être été retirée ou son adresse est incomplète.', '<a class="btn" href="#/veille">Revenir à la veille</a>');
    const p = CD.veillePubs?.[id];
    if (!p) { if (charges[id] === 'erreur') { delete charges[id]; return vide('Lecture impossible', navigator.onLine ? 'Cette publication n’a pas pu être chargée. Réessaie dans un instant.' : 'Tu es hors connexion et cette publication n’a pas encore été ouverte sur cet appareil.', `<a class="btn" href="#/veille/${id}" data-a="vl-recharger">Réessayer</a>`); } charger(id); return `<div class="carte vide" aria-busy="true"><h2>Chargement de la publication…</h2></div>`; }
    if (pubs()[0]?.id === id) try { localStorage.setItem(VU, JSON.stringify(id)); } catch { }
    const G = groupes(p.articles), parId = Object.fromEntries(p.articles.map(a => [a.id, a]));
    const inc = (p.incontournables || []).filter(x => parId[x.id]), comp = p.comprendre || [], surv = p.surveiller || [];
    const rub = (id, t) => `<li><a href="#${id}" data-ancre="${id}">${t}</a></li>`;
    const somm = (inc.length ? rub('vl-inc', 'À ne pas manquer') : '') + G.map(g => `<li><a href="#vl-axe-${g.ax.id}" data-ancre="vl-axe-${g.ax.id}">${g.ax.id ? `Axe ${g.ax.id} · ` : ''}${esc(g.ax.titre)}</a><ul>${g.mats.flatMap(x => x.l).map(a => `<li><a href="#vl-${a.id}" data-ancre="vl-${a.id}">${esc(a.titre)}</a> <small>${TYPES[a.type]?.[0] || ''}</small></li>`).join('')}</ul></li>`).join('')
      + (comp.length ? rub('vl-comp', 'Comprendre l’actualité') : '') + (surv.length ? rub('vl-surv', 'À surveiller') : '');
    const secAxe = g => { const cinq = g.ax.id === '5';
      return `<section class="vl-axe${g.ax.id ? ' vl-a' + esc(g.ax.id) : ''}${cinq ? ' vl-axe5' : ''}">${cinq ? '<p class="vl-axe5-sur">Actualité générale · rubrique complémentaire</p>' : ''}<h2 id="vl-axe-${g.ax.id}">${g.ax.id ? `<small>${pa(g.ax.id)}Axe ${g.ax.id}</small>` : ''}${esc(g.ax.titre)}</h2>
        ${cinq ? '<p class="vl-av">Les faits établis, les déclarations des acteurs et les interprétations sont présentés séparément. CampusDroit ne prend aucune position politique.</p>' : ''}
        ${g.mats.map(x => `${x.t ? `<h3 class="vl-mat">${esc(x.t)}</h3>` : ''}${x.l.map(a => article(p, a)).join('')}`).join('')}</section>`; };

    const i = pubs().indexOf(r), prec = pubs()[i + 1], suiv = pubs()[i - 1];
    const opts = `<div class="actions noprint">${(r.formats || []).includes('pdf') ? `<button class="btn" data-a="vl-fichier" data-id="${id}" data-format="pdf">${ic('imprimer')} Télécharger en PDF</button>` : ''}${(r.formats || []).includes('pptx') ? `<button class="btn gris" data-a="vl-fichier" data-id="${id}" data-format="pptx">Télécharger en PowerPoint</button>` : ''}${etoile(id, 'Ajouter l’édition aux favoris')}<button class="btn gris" data-a="imprimer">Imprimer</button><button class="btn gris" data-a="plein-vl">${ic('plein')} Plein écran</button></div>`;
    setTimeout(() => { const c = q.get('a') && document.getElementById('vl-' + q.get('a')); if (c) c.scrollIntoView({ block: 'start' }); }, 30);
    return `<div class="lecture vl-lecteur"><article class="carte vl-doc" data-mat="">
      <header class="vl-couv${p.urgent ? ' vl-urg' : ''}"><span class="vl-sur">CampusDroit · Veille juridique</span><span class="vl-genre">${genre(p)}</span><h1>${esc(p.titre)}</h1>
        <p class="vl-date">${jour(p.date, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}${p.periode ? ` · période du ${jour(p.periode.du, { day: 'numeric', month: 'long' })} au ${jour(p.periode.au)}` : ''}</p>
        <p class="vl-meta">${compte(p.articles)}${p.corrige ? ` · mise à jour le ${jour(p.corrige)}` : ''}</p>${opts}</header>
      ${p.correction ? `<p class="note vl-corr"><strong>Mise à jour${p.corrige ? ` du ${jour(p.corrige)}` : ''} :</strong> ${ligne(p.correction)}</p>` : ''}
      ${inc.length ? `<section class="vl-inc" id="vl-inc"><h2>À ne pas manquer</h2><ol>${inc.map(x => { const a = parId[x.id]; return `<li><a href="#vl-${a.id}" data-ancre="vl-${a.id}"><span class="tags">${pa(axeDe(a), 1)}${badgeImp(a)}</span><strong>${esc(a.titre)}</strong>${x.texte ? `<span>${ligne(x.texte).replace(/<\/?a[^>]*>/g, '')}</span>` : ''}</a></li>`; }).join('')}</ol></section>` : ''}
      ${p.introduction ? `<section class="vl-intro"><h2 class="sr">Introduction</h2><div class="rich">${rich(p.introduction)}</div></section>` : ''}
      ${p.articles.length > 1 ? `<nav class="vl-sommaire" aria-label="Sommaire de la publication"><h2>Sommaire</h2><ol>${somm}</ol></nav>` : ''}
      ${G.map(secAxe).join('')}
      ${comp.length ? `<section class="vl-comp" id="vl-comp"><h2>Comprendre l’actualité</h2>${comp.map(d => `<article class="vl-dos"><h3>${esc(d.titre)}</h3>${bloc('Contexte', d.sections?.contexte)}${bloc('Acteurs', d.sections?.acteurs)}${bloc('Enjeux', d.sections?.enjeux, 'vl-sol')}${bloc('Conséquences possibles', d.sections?.consequences)}${d.sources?.length ? `<section class="vl-s"><h5>Pour approfondir</h5>${srcListe(d.sources)}</section>` : ''}</article>`).join('')}</section>` : ''}
      ${surv.length ? `<section class="vl-surv" id="vl-surv"><h2>À surveiller</h2><ul>${surv.map(x => `<li>${ligne(x)}</li>`).join('')}</ul></section>` : ''}
      ${p.synthese ? `<section class="vl-synth"><h2>Synthèse</h2><div class="rich">${rich(p.synthese)}</div></section>` : ''}
      <footer class="vl-fin"><p>Publiée le ${jour(p.publie)}${p.corrige ? `, mise à jour le ${jour(p.corrige)}` : ''}. Les informations sont à jour à la date de vérification indiquée sous chaque article. Avant de citer une décision ou un texte, consulte toujours la source officielle.</p>
        ${opts}
        <nav class="vl-pn noprint" aria-label="Autres publications">${prec ? `<a class="btn clair" href="#/veille/${prec.id}">${ic('gauche')}Précédente</a>` : '<span></span>'}${suiv ? `<a class="btn clair" href="#/veille/${suiv.id}">Suivante${ic('droite')}</a>` : ''}</nav></footer>
    </article>${p.articles.length > 1 ? `<aside class="lateral noprint"><nav class="carte somm vl-lat" aria-label="Sommaire"><h2>Sommaire</h2>${inc.length ? '<a href="#vl-inc" data-ancre="vl-inc"><strong>À ne pas manquer</strong></a>' : ''}${G.map(g => `${g.ax.id ? `<a href="#vl-axe-${g.ax.id}" data-ancre="vl-axe-${g.ax.id}" class="vl-lat-axe">${pa(g.ax.id)}<strong>${esc(g.ax.court || g.ax.titre)}</strong></a>` : ''}${g.mats.flatMap(x => x.l).map(a => `<a href="#vl-${a.id}" data-ancre="vl-${a.id}">${esc(a.titre)}</a>`).join('')}`).join('')}${comp.length ? '<a href="#vl-comp" data-ancre="vl-comp"><strong>Comprendre l’actualité</strong></a>' : ''}${surv.length ? '<a href="#vl-surv" data-ancre="vl-surv"><strong>À surveiller</strong></a>' : ''}</nav></aside>` : ''}</div>`;
  }

  const vue = (id, q = new URLSearchParams()) => id ? lecteur(id, q) : accueil(q);
  /* Cloche du tableau de bord : nouvelle publication des 14 derniers jours, pas encore ouverte. */
  function aSignaler() { const p = pubs().find(x => !x.archive); return p && p.id !== lire(VU, '') && p.date >= Donnees.jour(Donnees.plus(new Date(), -14)) ? [p.urgent ? 'Information urgente' : 'Nouvelle veille juridique', p.titre, '#/veille/' + p.id] : null; }
  const lienPorte = () => pubs().length ? '<a class="btn clair" href="#/veille" style="margin-top:8px">Lire la veille juridique</a>' : '';
  const A = {
    'vl-fav'(b) { const k = b.dataset.k, l = favoris(), on = l.includes(k); try { localStorage.setItem(FAV, JSON.stringify(on ? l.filter(x => x !== k) : [k, ...l].slice(0, 300))); } catch { return toast('Favori non enregistré : la mémoire du navigateur est pleine ou bloquée.'); } toast(on ? 'Retiré des favoris' : 'Ajouté aux favoris'); const y = scrollY; App.rendre(); scrollTo(0, y); },
    'vl-recharger'() { location.reload(); },
    /* PDF et PowerPoint : produits par veille.py à partir de la même source que la page (même chemin que le guide PDF). */
    'vl-fichier'(b) {
      const p = pubs().find(x => x.id === b.dataset.id), f = b.dataset.format; if (!p || !ID.test(p.id) || !(p.formats || []).includes(f)) return;
      const u = `veille/publications/${p.id}.${f}?v=${encodeURIComponent(p.corrige || p.publie || "")}`, nom = `CampusDroit-veille-${p.id}.${f}`, t = p.titre + (f === 'pdf' ? ' (PDF)' : ' (PowerPoint)');
      if (Fichier.fenetre()) Fichier.enregistrer(Fichier.charger(u), nom, t, u); else Fichier.charger(u).then(x => Fichier.enregistrer(x, nom, t)).catch(e => toast(e.message));
    },
  };
  const F = { 'vl-chercher'(v) { const q = new URLSearchParams(location.hash.split('?')[1] || ''); q.delete('vue'); v.q.trim() ? q.set('q', v.q.trim()) : q.delete('q'); location.hash = '#/veille' + (q.toString() ? '?' + q : ''); } };
  return { vue, A, F, aSignaler, lienPorte, titre: 'Veille juridique' };
})();
Vues.veille = (id, q) => Veille.vue(id, q);
