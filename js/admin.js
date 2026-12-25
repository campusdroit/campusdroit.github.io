/* Espace administrateur : modifier les contenus, puis les publier pour tous les étudiants.
   La clé GitHub donne seule le droit de publier. Elle est chiffrée avec le mot de passe du compte,
   reste sur l’appareil de l’administrateur et n’est envoyée qu’à api.github.com. */
const Admin = (() => {
  let cle = null, occupe = '', dirty = false;
  const E64 = b => { let s = ''; b.forEach(x => { s += String.fromCharCode(x); }); return btoa(s); }, D64 = t => Uint8Array.from(atob(t), c => c.charCodeAt(0));
  const depot = () => {
    const m = location.hostname.match(/^([\w-]+)\.github\.io$/i), d = location.pathname.split('/').filter(x => x && !/\.html$/.test(x))[0];
    return m ? `${m[1]}/${d || m[1] + '.github.io'}` : CD.reglages.depot || '';
  };

  /* ---------- Clé ---------- */
  async function coffre(mdp, sel) {
    if (!crypto.subtle) throw Error('Ouvre le site avec une adresse en https pour utiliser l’administration.');
    const k = await crypto.subtle.importKey('raw', new TextEncoder().encode(mdp), 'PBKDF2', false, ['deriveKey']);
    return crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: sel, iterations: 310000 }, k, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
  }
  async function ranger(c, mdp) {
    const sel = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
    const x = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await coffre(mdp, sel), new TextEncoder().encode(c)));
    Donnees.modifierCompte({ admin: { sel: E64(sel), iv: E64(iv), cle: E64(x) } });
  }
  async function sortirCle(mdp) {
    const a = Donnees.compte()?.admin; if (!a) return null;
    try { return new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: D64(a.iv) }, await coffre(mdp, D64(a.sel)), D64(a.cle))); }
    catch { throw Error('Mot de passe incorrect.'); }
  }
  const ouvrir = async mdp => { const s = Donnees.session(), c = await sortirCle(mdp); if (c && Donnees.session() === s) cle = c; };
  const fermer = () => { cle = null; dirty = false; occupe = ''; };
  async function changerMdp(ancien, neuf) { if (!Donnees.compte()?.admin || !Donnees.verifier(Donnees.session(), ancien)) return; const c = await sortirCle(ancien); await ranger(c, neuf); cle = c; }

  /* ---------- GitHub ---------- */
  const api = (chemin, o = {}, c = cle) => git(`/repos/${depot()}${chemin}`, o, c);
  async function git(chemin, o = {}, c = cle) {
    const r = await fetch(`https://api.github.com${chemin}`, { ...o, cache: 'no-store', headers: { Accept: o.accept || 'application/vnd.github+json', Authorization: 'Bearer ' + c, 'X-GitHub-Api-Version': '2022-11-28', ...(o.body && { 'Content-Type': 'application/json' }) } }).catch(() => { throw Error('GitHub ne répond pas. Vérifie ta connexion, puis réessaie.'); });
    if (r.status === 401) throw Error('GitHub refuse cette clé : elle est fausse ou expirée. Crée une nouvelle clé.');
    if (r.status === 403 || r.status === 429) throw Error('GitHub bloque la demande. Vérifie que la clé permet d’écrire dans le site, ou réessaie dans quelques minutes.');
    return r;
  }
  const FICHIER = '/contents/contenu/modifications.js', ENTETE = '/* Modifications publiées depuis l’espace administrateur du site. Ne pas modifier à la main. */\nCD.modifs = ';
  const decoder = t => { const m = t.match(/CD\.modifs = ([\s\S]*?);\s*$/); if (!m) throw Error('Le fichier des modifications en ligne est illisible. Rien n’a été publié.'); return JSON.parse(m[1]); };
  async function enLigne() {
    const r = await api(FICHIER); if (r.status === 404) return { M: {} }; if (!r.ok) throw Error('GitHub n’a pas donné la version en ligne. Réessaie.');
    const j = await r.json(), t = j.content ? new TextDecoder().decode(D64(j.content.replace(/\s/g, ''))) : await (await api(FICHIER, { accept: 'application/vnd.github.raw+json' })).text();
    return { M: decoder(t), sha: j.sha };
  }
  const nombre = (b = Modifs.brouillon()) => Object.keys(b.elements || {}).length + ('annonce' in b ? 1 : 0) + ('parcours' in b ? 1 : 0);
  const dire = t => { occupe = t; const z = $('#ad-etat'); if (z) z.innerHTML = etatHtml(); };
  async function publier() {
    if (occupe) return; const b = Modifs.brouillon(); if (!nombre(b)) return toast('Rien à publier.');
    dire('Publication en cours…');
    try {
      let ok = false, maj;
      for (let essai = 0; essai < 3 && !ok; essai++) {
        const { M, sha } = await enLigne(); maj = Math.max(Date.now(), (M.maj || 0) + 1);
        const N = { ...M, maj, elements: Modifs.fusion(M.elements || {}, b.elements) }; if ('annonce' in b) { if (b.annonce) N.annonce = b.annonce; else delete N.annonce; } if ('parcours' in b) { if (b.parcours) N.parcours = b.parcours; else delete N.parcours; }
        const qui = { name: 'CampusDroit', email: depot().split('/')[0] + '@users.noreply.github.com' };
        const r = await api(FICHIER, { method: 'PUT', body: JSON.stringify({ message: 'Modification des contenus', content: E64(new TextEncoder().encode(ENTETE + JSON.stringify(N) + ';\n')), sha, author: qui, committer: qui }) });
        ok = r.ok; if (!ok && r.status !== 409 && r.status !== 422) throw Error('GitHub n’a pas accepté la publication. Vérifie les droits de la clé.');
      }
      if (!ok) throw Error('Une autre publication est en cours. Réessaie dans une minute.');
      const a = Donnees.brouillon.lire(); if (JSON.stringify(a) === JSON.stringify(b)) Donnees.brouillon.ecrire({ ...a, envoi: maj });
      dire('Envoyé. Mise en ligne en cours, environ une minute…'); attendre(maj);
    } catch (e) { occupe = ''; dire(''); toast(e.message); }
  }
  /* Annonce « en ligne » seulement quand le site public donne vraiment la nouvelle version. */
  async function attendre(maj, n = 0) {
    const t = await fetch('contenu/modifications.js?t=' + Date.now(), { cache: 'no-store' }).then(r => r.ok ? r.text() : '').catch(() => '');
    let M = null; try { M = t && decoder(t); } catch { /* version incomplète */ }
    if (M?.maj >= maj) { CD.modifs = M; occupe = ''; Modifs.appliquer(); toast('En ligne. Les étudiants verront les changements en actualisant la page.'); if (!dirty) App.rendre(); return; }
    if (n > 45) { dire(''); toast('La mise en ligne est plus longue que prévu. Tes modifications sont bien envoyées : reviens vérifier dans quelques minutes.'); return; }
    setTimeout(() => attendre(maj, n + 1), 8000);
  }

  /* ---------- Textes mis en forme ---------- */
  const PERMIS = new Set('P H3 H4 UL OL LI STRONG EM U BR DIV TABLE THEAD TBODY TR TH TD SUP SUB A'.split(' ')), CLASSES = new Set(['dev', 'note', 'sous', 'questions', 'tab']), REMPL = { B: 'strong', I: 'em', H1: 'h3', H2: 'h3', H5: 'h4', H6: 'h4' }, BLOC = /^(P|H3|H4|UL|OL|DIV|TABLE)$/;
  function nettoyer(html, bloc = true) {
    const doc = new DOMParser().parseFromString(html || '', 'text/html'), out = doc.createElement('div');
    const suivre = (de, vers) => de.childNodes.forEach(n => {
      if (n.nodeType === 3) return vers.append(n.textContent.replace(/[ \t\r\n]+/g, ' ')); if (n.nodeType !== 1 || /^(SCRIPT|STYLE|IFRAME|OBJECT|SVG|TEMPLATE|META|LINK)$/i.test(n.tagName)) return;
      const nom = REMPL[n.tagName] || (PERMIS.has(n.tagName) ? n.tagName.toLowerCase() : ''); if (!nom) return suivre(n, vers);
      const e = doc.createElement(nom), c = [...n.classList].filter(x => CLASSES.has(x)).join(' '); if (c) e.className = c;
      if (nom === 'a') { const h = n.getAttribute('href') || ''; if (!/^(https:\/\/|#\/)/.test(h)) return suivre(n, vers); e.setAttribute('href', h); if (h[0] === 'h') { e.target = '_blank'; e.rel = 'noopener'; } }
      suivre(n, e); if (nom === 'br' || e.textContent.trim() || e.querySelector('td')) vers.append(e);
    });
    suivre(doc.body, out);
    if (!bloc) return out.innerHTML.replace(/<\/(p|div|li|h3|h4)>\s*(?=<(p|div|li|ul|h3|h4))/g, '<br>').replace(/<\/?(p|div|ul|ol|li|h3|h4|table|thead|tbody|tr|td|th)\b[^>]*>/g, '').replace(/&nbsp;/g, ' ').replace(/^(\s|<br>)+|(\s|<br>)+$/g, '');
    let p = null; [...out.childNodes].forEach(n => { if (n.nodeType === 1 && BLOC.test(n.tagName)) { p = null; return; } if (!p) { if (!n.textContent.trim()) return n.remove(); p = doc.createElement('p'); n.before(p); } p.append(n); });
    return out.innerHTML.trim();
  }
  const texteDe = h => new DOMParser().parseFromString(h ?? '', 'text/html').body.textContent, ech = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  /* ---------- Formulaires : [clé, libellé, genre, sous-champs] ---------- */
  const COMMUN = [['titre', 'Titre', 'texte'], ['matiere', 'Matière', 'matiere']], LIEE = ['fiche', 'Fiche liée', 'fiche'], SOURCE = ['source', 'Source', 'texte'];
  const BAREME = ['bareme', 'Barème, 20 points au total', 'liste', [['critere', 'Critère', 'texte'], ['points', 'Points', 'nombre']]];
  const REDIGE = [...COMMUN, LIEE, ['duree', 'Durée, en minutes', 'nombre'], ['enonce', 'Énoncé', 'riche'], ['corrige', 'Corrigé', 'liste', [['titre', 'Titre', 'texte'], ['html', 'Texte', 'riche']]], BAREME, SOURCE];
  const SCHEMAS = {
    fiche: [...COMMUN, ['duree', 'Durée de lecture, en minutes', 'nombre'], ['resume', 'Résumé', 'ligne'], ['plan', 'Parties de la fiche', 'liste', [['titre', 'Titre de la partie', 'texte'], ['html', 'Texte', 'riche']]], ['aRetenir', 'À retenir', 'liste', 'ligne'], ['articles', 'Articles à connaître', 'liste', [['ref', 'Référence', 'texte'], ['texte', 'Ce qu’il dit', 'ligne']]], ['arrets', 'Jurisprudence', 'liste', [['ref', 'Référence', 'texte'], ['portee', 'Portée', 'ligne']]], ['pieges', 'Pièges à éviter', 'liste', 'ligne'], ['cartes', 'Cartes mémo', 'liste', [['q', 'Question', 'ligne'], ['r', 'Réponse', 'ligne']]], SOURCE],
    qcm: [...COMMUN, LIEE, ['duree', 'Durée, en minutes', 'nombre'], ['questions', 'Questions', 'liste', [['q', 'Question', 'ligne'], ['choix', 'Réponses proposées. Coche les bonnes.', 'choix'], ['explication', 'Explication', 'ligne']]], SOURCE],
    oral: [...COMMUN, LIEE, ['preparation', 'Préparation, en minutes', 'nombre'], ['passage', 'Passage, en minutes', 'nombre'], ['sujets', 'Sujets', 'liste', [['sujet', 'Sujet', 'ligne'], ['attendus', 'Points attendus', 'liste', 'ligne'], ['questions', 'Questions du jury', 'liste', 'ligne'], ['correction', 'Réponse rédigée (facultatif)', 'riche']]], BAREME, SOURCE],
    cas: REDIGE, commentaire: REDIGE, question: REDIGE, notule: REDIGE,
    mot: [['t', 'Mot', 'texte'], ['matiere', 'Matière', 'matiere'], ['d', 'Définition', 'ligne'], LIEE],
    arret: [['ref', 'Référence', 'texte'], ['matiere', 'Matière', 'matiere'], ['theme', 'Thème', 'ligne'], ['faits', 'Faits', 'ligne'], ['solution', 'Solution', 'ligne'], ['portee', 'Portée', 'ligne'], LIEE, ['remarque', 'Remarque', 'ligne']],
  };
  const NOMS = { fiche: 'Fiche', qcm: 'QCM', cas: 'Cas pratique', commentaire: 'Commentaire d’arrêt', question: 'Question de cours', notule: 'Notule', oral: 'Oral', mot: 'Mot du lexique', arret: 'Arrêt' };
  const genre = (c, o) => c.startsWith('exercice:') ? o.type : c.split(':')[0];
  const boutons = '<span class="ed-b"><button type="button" data-a="ed-haut" aria-label="Monter">↑</button><button type="button" data-a="ed-bas" aria-label="Descendre">↓</button><button type="button" data-a="ed-retirer" aria-label="Retirer">×</button></span>';
  const zone = (v, nom, riche) => `<div class="ed-z${riche ? ' rich' : ''}" contenteditable="true" role="textbox" aria-multiline="true" aria-label="${nom}">${nettoyer(v, riche)}</div>`;
  const BARRE = `<div class="ed-o">${[['bold', '<b>G</b>', 'Gras'], ['italic', '<i>I</i>', 'Italique'], ['insertUnorderedList', '• Liste', 'Liste à puces'], ['h4', 'Titre', 'Sous-titre'], ['p', 'Texte', 'Texte normal']].map(([c, t, n]) => `<button type="button" data-a="ed-cmd" data-v="${c}" title="${n}" aria-label="${n}">${t}</button>`).join('')}</div>`;
  const choixLigne = (c = '', bon = false) => `<div class="ed-c"><input type="checkbox" aria-label="Bonne réponse" ${bon ? 'checked' : ''}>${zone(c, 'Réponse', false)}<button type="button" data-a="ed-choix-x" aria-label="Retirer cette réponse">×</button></div>`;
  const item = (sous, v, i) => `<div class="ed-i" data-o="${i}">${boutons}<div>${Array.isArray(sous) ? sous.map(s => champ(s, v?.[s[0]])).join('') : zone(v, 'Texte', false)}</div></div>`;
  function champ([k, nom, g, sous], v) {
    const t = `data-k="${k}"`;
    if (g === 'texte') return `<label class="champ" ${t}>${nom}<input value="${esc(texteDe(v))}"></label>`;
    if (g === 'nombre') return `<label class="champ ed-n" ${t}>${nom}<input type="number" inputmode="decimal" min="0" max="600" step="any" value="${v ?? ''}"></label>`;
    if (g === 'matiere') return `<label class="champ" ${t}>${nom}<select>${optsMatieres(v, 'Choisir')}</select></label>`;
    if (g === 'fiche') return `<label class="champ" ${t}>${nom}<select><option value="">Aucune</option>${CD.matieres.map(m => { const l = CD.fiches.filter(f => f.matiere === m.id && !f.perso); return l.length ? `<optgroup label="${esc(m.titre)}">${l.map(f => `<option value="${f.id}" ${f.id === v ? 'selected' : ''}>${f.titre}</option>`).join('')}</optgroup>` : ''; }).join('')}</select></label>`;
    if (g === 'choix') return `<div class="champ" ${t}>${nom}<div class="ed-cs">${(v?.l || []).map((c, i) => choixLigne(c, v.b.includes(i))).join('')}</div><button type="button" class="btn gris ed-p" data-a="ed-choix">Ajouter une réponse</button></div>`;
    if (g === 'liste') return `<div class="champ ed-liste" ${t}><span>${nom}</span><div class="ed-l">${(v || []).map((x, i) => item(sous, vueItem(sous, x), i)).join('')}</div><button type="button" class="btn gris ed-p" data-a="ed-ajout">Ajouter</button></div>`;
    return `<div class="champ" ${t}>${nom}${g === 'riche' ? BARRE : ''}${zone(v, nom, g === 'riche')}</div>`;
  }
  const vueItem = (sous, x) => Array.isArray(sous) && sous.some(s => s[2] === 'choix') ? { ...x, choix: { l: x?.choix || ['', '', ''], b: x?.bonnes || [] } } : x;
  const enfant = (el, k) => [...el.children].find(c => c.dataset.k === k);
  const garder = (v, o, f) => f(v) === f(o ?? '') && typeof o === 'string' ? o : f(v);
  /* Relit le formulaire. Un champ non touché garde exactement son texte d’origine. */
  function relire(el, schema, o) {
    const r = { ...o };
    schema.forEach(([k, , g, sous]) => {
      const c = enfant(el, k), av = o?.[k];
      if (g === 'texte') { const v = c.querySelector('input').value.trim(); r[k] = texteDe(av).trim() === v ? av ?? '' : ech(v); }
      else if (g === 'nombre') r[k] = +c.querySelector('input').value || 0;
      else if (g === 'matiere' || g === 'fiche') r[k] = c.querySelector('select').value;
      else if (g === 'choix') { const l = [...c.querySelectorAll('.ed-c')].map(x => [garder(x.querySelector('.ed-z').innerHTML, (av || []).find(y => nettoyer(y, false) === nettoyer(x.querySelector('.ed-z').innerHTML, false)), h => nettoyer(h, false)), x.querySelector('input').checked]).filter(x => x[0]); r.choix = l.map(x => x[0]); r.bonnes = l.flatMap((x, i) => x[1] ? [i] : []); }
      else if (g === 'liste') r[k] = [...c.querySelector('.ed-l').children].map(x => {
        const a = x.dataset.o === '' ? undefined : av?.[+x.dataset.o], d = x.lastElementChild;
        return Array.isArray(sous) ? relire(d, sous, a) : garder(d.querySelector('.ed-z').innerHTML, a, h => nettoyer(h, false));
      }).filter(x => typeof x === 'string' ? x : Object.values(x).some(y => Array.isArray(y) ? y.length : y));
      else { const b = g === 'riche'; r[k] = garder(c.querySelector('.ed-z').innerHTML, av, h => nettoyer(h, b)); }
      if (av === undefined && (r[k] === '' || r[k]?.length === 0)) delete r[k];
    });
    return r;
  }
  function controler(g, o) {
    const manque = t => { throw Error(t); };
    if (!CD.matieres.some(m => m.id === o.matiere)) manque('Choisis une matière.');
    if (g === 'mot') return o.t && o.d || manque('Indique le mot et sa définition.');
    if (g === 'arret') return o.ref && o.solution || manque('Indique la référence et la solution.');
    if (!o.titre) manque('Indique un titre.');
    if (g === 'fiche') { if (!o.resume) manque('Écris un résumé.'); if (!o.plan?.length || o.plan.some(p => !p.titre || !p.html)) manque('Chaque partie doit avoir un titre et un texte.'); ['aRetenir', 'articles', 'arrets', 'pieges', 'cartes'].forEach(k => { o[k] ||= []; }); return; }
    if (g === 'qcm') { if (!o.questions?.length) manque('Ajoute au moins une question.'); o.questions.forEach((q, i) => { if (!q.q || (q.choix || []).length < 2 || !q.bonnes?.length) manque(`Question ${i + 1} : il faut un énoncé, deux réponses au moins et une bonne réponse cochée.`); q.explication ||= ''; }); return; }
    if (g === 'oral') { if (!o.sujets?.length || o.sujets.some(s => !s.sujet)) manque('Ajoute au moins un sujet, avec son intitulé.'); o.sujets.forEach(s => { s.attendus ||= []; s.questions ||= []; }); o.duree = o.preparation + o.passage; }
    else { if (!o.enonce) manque('Écris l’énoncé.'); if (!o.corrige?.length) manque('Écris le corrigé.'); o.corrige.forEach(c => { c.titre ||= ''; c.html ||= ''; }); }
    const t = (o.bareme || []).reduce((s, b) => s + (b.points || 0), 0); if (Math.abs(t - 20) > .01) manque(`Le barème doit faire 20 points. Il en fait ${t}.`);
    if (o.duree <= 0) manque('Indique une durée.');
  }
  const poser = (c, p) => {
    const b = { ...Modifs.brouillon() }; b.elements = { ...b.elements }; delete b.envoi;
    if (p && Object.keys(p).length) b.elements[c] = p; else if (Modifs.publies()[c]) b.elements[c] = null; else delete b.elements[c];
    if (!Donnees.brouillon.ecrire(b)) throw Error('La mémoire du navigateur est pleine. Publie ou annule des modifications.'); Modifs.appliquer();
  };
  function enregistrer(c, n) {
    const o = Modifs.origine(c), a = Modifs.actifs()[c], p = {};
    if (o) { for (const k in n) if (JSON.stringify(n[k]) !== JSON.stringify(o[k])) p[k] = n[k]; } else Object.assign(p, n, { ajout: true });
    if (a?.masque) p.masque = true; poser(c, p);
  }

  /* ---------- Pages ---------- */
  const F0 = { t: 'fiche', m: '', q: '' }, plat = s => texteDe(s).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/’/g, "'").toLowerCase();
  const titreDe = o => o.titre || o.t || o.ref;
  function etatHtml() {
    const n = nombre(), b = Modifs.brouillon();
    if (occupe) return `<p class="note" role="status">${occupe}</p>`;
    if (b.envoi) return '<p class="note" role="status">Tes modifications sont envoyées. Actualise la page dans une minute pour vérifier qu’elles sont en ligne.</p>';
    return n ? `<p class="note">${pluriel(n, 'modification')} en attente. Les étudiants ne les voient pas pour l’instant.</p><div class="actions"><button class="btn" data-a="ad-publier">Publier pour les étudiants</button><button class="btn gris" data-a="ad-annuler">Tout annuler</button></div>` : '<p>Tout est publié.</p>';
  }
  function listeHtml() {
    const s = plat(F0.q), l = Modifs.liste(F0.t).filter(x => (!F0.m || x.o.matiere === F0.m) && (!s || plat(titreDe(x.o)).includes(s)) && (!F0.e || x.etat));
    return (l.slice(0, 60).map(x => `<div class="lc"><a href="#/admin/modifier?c=${encodeURIComponent(x.cle)}"><strong>${titreDe(x.o)}</strong><span>${[x.o.type && NOMS[x.o.type], matiere(x.o.matiere).titre, x.etat && x.etat + (x.attente ? ', à publier' : '')].filter(Boolean).join(' · ')}</span></a><a class="btn gris" href="#/admin/modifier?c=${encodeURIComponent(x.cle)}">Modifier</a></div>`).join('') || '<p>Aucun contenu trouvé.</p>') + (l.length > 60 ? `<p class="nb">${l.length - 60} autres. Précise ta recherche.</p>` : '');
  }
  function porte(t = 'Administration', s = 'Réservé à la personne qui gère CampusDroit.') {
    const c = Donnees.compte(), tete = titre(t, s);
    if (c.demo) return tete + '<section class="carte"><p>Crée ton compte, puis reviens ici.</p></section>';
    if (!depot()) return tete + '<section class="carte"><p>L’administration s’ouvre sur le site en ligne, pas sur cette copie.</p></section>';
    if (c.admin) return tete + '<section class="carte" style="max-width:520px"><form class="form" data-f="ad-ouvrir"><h2>Déverrouiller</h2><label class="champ">Ton mot de passe CampusDroit<input name="mdp" type="password" autocomplete="current-password" required></label><div class="actions"><button class="btn">Ouvrir</button><button type="button" class="btn gris" data-a="ad-oublier">Retirer la clé de cet appareil</button></div></form></section>';
    return tete + `<section class="carte" style="max-width:640px"><form class="form" data-f="ad-activer"><h2>Activer sur cet appareil</h2><p>Colle la clé GitHub du site. Elle est vérifiée, puis chiffrée avec ton mot de passe. Sans elle, personne ne peut modifier le site.</p><label class="champ">Clé GitHub<input name="cle" type="password" autocomplete="off" required></label><label class="champ">Ton mot de passe CampusDroit<input name="mdp" type="password" autocomplete="current-password" required></label><div><button class="btn">Activer</button></div></form></section>`;
  }
  function accueil() {
    const a = 'annonce' in Modifs.brouillon() ? Modifs.brouillon().annonce : CD.modifs?.annonce;
    return titre('Administration', 'Modifie les contenus, vérifie-les, puis publie-les.') + `<div class="deux"><section class="carte form" style="align-content:start"><h2>Publication</h2><div id="ad-etat" class="form">${etatHtml()}</div></section>
      <section class="carte"><form class="form" data-f="ad-annonce"><h2>Annonce aux étudiants</h2><label class="champ">Message en haut du site<textarea name="texte" rows="3" maxlength="300" placeholder="Par exemple : nouvelle fiche sur l’hypothèque.">${esc(a?.texte || '')}</textarea><small>Laisse vide pour ne rien afficher.</small></label><div><button class="btn gris">Enregistrer l’annonce</button></div></form></section></div>
      <section class="carte form" style="margin-top:var(--ecart)"><h2>Parcours et épreuves</h2><p>${Parcours.liste().map(p => esc(p.nom) + (p.ferme ? ' (fermé)' : '')).join(', ') || 'Aucun parcours'}</p><div class="actions"><a class="btn clair" href="#/admin/parcours">Gérer les parcours</a></div></section>
      <section class="carte form" style="margin-top:var(--ecart)"><h2>Mon espace personnel</h2><p>Recherche d’alternance : tâches, candidatures et ressources. Visible par toi seule.</p><div class="actions"><a class="btn clair" href="#/alternance">Ouvrir Alternance</a></div></section>
      <section class="carte form" style="margin-top:var(--ecart)"><h2>Contenus</h2><div class="ad-f"><label class="champ">Type<select data-ad="t">${[['fiche', 'Fiches'], ['exercice', 'Exercices'], ['mot', 'Lexique'], ['arret', 'Jurisprudence']].map(([v, t]) => `<option value="${v}" ${F0.t === v ? 'selected' : ''}>${t}</option>`).join('')}</select></label><label class="champ">Matière<select data-ad="m">${optsMatieres(F0.m, 'Toutes')}</select></label><label class="champ">Titre<input type="search" data-ad="q" value="${esc(F0.q)}" placeholder="Rechercher"></label></div><label class="ad-c"><input type="checkbox" data-ad="e" ${F0.e ? 'checked' : ''}> Seulement les contenus modifiés, ajoutés ou masqués</label>
      <div class="actions">${['fiche', 'qcm', 'cas', 'commentaire', 'question', 'notule', 'oral', 'mot', 'arret'].filter(g => F0.t === 'exercice' ? TYPES[g] : g === F0.t).map(g => `<a class="btn clair" href="#/admin/nouveau?g=${g}">Ajouter : ${NOMS[g]}</a>`).join('')}</div><div id="ad-liste" class="form">${listeHtml()}</div></section>`;
  }
  let enCours = null; // { c, o, g } : élément ouvert dans l’éditeur
  function editeur(c, o, g, neuf) {
    enCours = { c, o, g }; dirty = false;
    const p = Modifs.actifs()[c], voir = c.startsWith('fiche:') ? '#/fiche/' + o.id : c.startsWith('exercice:') ? '#/exercice/' + o.id : c.startsWith('mot:') ? '#/lexique' : lienJuris(o);
    return titre(neuf ? `Nouveau contenu : ${NOMS[g]}` : 'Modifier', neuf ? '' : `${NOMS[g]}, ${matiere(o.matiere).titre}`, `<div class="actions"><a class="btn gris" href="#/admin">Retour</a>${neuf || p?.masque ? '' : `<a class="btn gris" href="${voir}">Voir la page</a>`}</div>`) + `<form class="carte form ed" data-f="ad-element" novalidate><div class="form" data-racine>${SCHEMAS[g].map(s => champ(s, o[s[0]])).join('')}</div>
      <div class="actions ed-fin"><button class="btn">Enregistrer</button>${neuf ? '' : p?.ajout ? '<button type="button" class="btn danger" data-a="ad-retablir">Supprimer ce contenu</button>' : `<button type="button" class="btn gris" data-a="ad-masquer">${p?.masque ? 'Réafficher' : 'Masquer aux étudiants'}</button>${p ? '<button type="button" class="btn gris" data-a="ad-retablir">Revenir à la version d’origine</button>' : ''}`}</div></form>`;
  }
  Vues.admin = (id, q) => {
    if (!cle) return porte();
    if (id === 'modifier') { const c = q.get('c') || '', x = Modifs.liste(c.split(':')[0] in { fiche: 1, exercice: 1, mot: 1, arret: 1 } ? c.split(':')[0] : 'fiche').find(y => y.cle === c); return x ? editeur(c, x.o, genre(c, x.o)) : Vues.perdu(); }
    if (id === 'nouveau' && SCHEMAS[q.get('g')]) {
      const g = q.get('g'), n = 'adm-' + Date.now().toString(36), ex = TYPES[g] && Modifs.modele(g), o = { matiere: F0.m, ...(g === 'fiche' || ex ? { id: n } : {}), ...(ex && { type: g, duree: ex.duree, ...(ex.bareme && { bareme: ex.bareme }), ...(g === 'oral' && { preparation: ex.preparation, passage: ex.passage }) }), ...(g === 'fiche' && { duree: 10 }) };
      return editeur((ex ? 'exercice' : g) + ':' + n, o, g, true);
    }
    if (id === 'parcours') return parcours(q.get('id'));
    return accueil();
  };
  /* ---------- Parcours : matières, approfondissements et épreuves ---------- */
  const poserParcours = l => { const b = { ...Modifs.brouillon() }; delete b.envoi; if (JSON.stringify(l) === JSON.stringify(Parcours.publie())) delete b.parcours; else b.parcours = l; if (!Donnees.brouillon.ecrire(b)) throw Error('La mémoire du navigateur est pleine. Publie ou annule des modifications.'); };
  function parcours(id) {
    const L = Parcours.liste(), p = id === 'nouveau' ? { id: '', nom: '', epreuve: 'ecrit3', matieres: [], fixes: [], choix: [] } : L.find(x => x.id === id), opt = (l, v) => l.map(([k, t]) => `<option value="${k}" ${k === v ? 'selected' : ''}>${t}</option>`).join(''), EP = Object.entries(Parcours.MODES);
    if (!p) return titre('Parcours et épreuves', 'Les changements s’appliquent aux étudiants après la publication.', '<a class="btn gris" href="#/admin">Retour</a>') + `<section class="carte form">${L.map(x => `<div class="lc"><a href="#/admin/parcours?id=${x.id}"><strong>${esc(x.nom)}</strong><span>${pluriel(x.matieres.length, 'matière')}, ${x.choix.length ? `${pluriel(x.fixes.length, 'approfondissement imposé', 'approfondissements imposés')} et ${x.choix.length} au choix` : 'deux approfondissements imposés'}${x.ferme ? ', fermé' : ''}</span></a><a class="btn gris" href="#/admin/parcours?id=${x.id}">Modifier</a></div>`).join('')}<div class="actions"><a class="btn" href="#/admin/parcours?id=nouveau">Ajouter un parcours</a><button class="btn gris" data-a="ad-pc-origine">Revenir à la configuration de départ</button></div></section>`;
    const role = m => p.fixes.includes(m) ? 'fixe' : p.choix.includes(m) ? 'choix' : (p.matieres.find(x => x[0] === m) || [])[1] || '';
    dirty = false; return titre(p.nom ? `Parcours ${esc(p.nom)}` : 'Nouveau parcours', 'Indique pour chaque matière si elle est obligatoire et comment elle est évaluée.', '<a class="btn gris" href="#/admin/parcours">Retour</a>') + `<form class="carte form ed" data-f="ad-parcours" data-id="${p.id}"><div class="duo"><label class="champ">Nom du parcours<input name="nom" required maxlength="40" value="${esc(p.nom)}"></label><label class="champ">Épreuve des approfondissements<select name="epreuve">${opt(EP, p.epreuve)}</select></label></div>
      ${[7, 8].map(s => `<h2>Semestre ${s}</h2><div class="pc-a">${CD.matieres.filter(m => m.semestre === s).map(m => `<label><span>${m.titre}</span><select name="m-${m.id}"><option value="">Hors parcours</option><optgroup label="Matière obligatoire">${opt(EP, role(m.id))}</optgroup><optgroup label="Approfondissement">${opt([['fixe', 'Approfondissement imposé'], ['choix', 'Approfondissement au choix']], role(m.id))}</optgroup></select></label>`).join('')}</div>`).join('')}
      <label class="ad-c"><input type="checkbox" name="ferme" ${p.ferme ? 'checked' : ''}> Ne plus proposer ce parcours (les étudiants qui l’ont choisi le gardent)</label><div class="actions ed-fin"><button class="btn">Enregistrer</button>${p.id ? '<button type="button" class="btn danger" data-a="ad-pc-suppr">Supprimer</button>' : ''}</div></form>`;
  }
  const bandeau = p => {
    if (!Donnees.compte()?.admin) return ''; const n = nombre(), m = location.hash.match(/^#\/(fiche|exercice)\/([\w-]+)/), c = m && m[1] + ':' + m[2], ok = c && !m[2].startsWith('perso-');
    return (n && p !== 'admin') || ok ? `<div class="demo"><span>${n ? `${pluriel(n, 'modification')} en attente de publication.` : 'Administration'}</span><span class="actions">${ok ? `<button data-a="ad-aller" data-h="#/admin/modifier?c=${encodeURIComponent(c)}">Modifier</button>` : ''}${n ? '<button data-a="ad-aller" data-h="#/admin">Publier</button>' : ''}</span></div>` : '';
  };

  const boite = b => b.closest('.ed-i'), touche = () => { dirty = true; };
  const A = {
    'ad-aller'(b) { location.hash = b.dataset.h; }, 'ad-publier': publier,
    'ad-annuler'() { App.dialogue(`<h2>Annuler toutes tes modifications ?</h2><p>Celles qui ne sont pas publiées seront effacées. Le site en ligne ne change pas.</p><div class="actions" style="margin-top:20px"><button class="btn danger" data-a="ad-annuler-oui">Tout annuler</button><button class="btn gris" data-a="fermer">Garder</button></div>`); },
    'ad-annuler-oui'() { $('#dlg').close(); Donnees.brouillon.ecrire({}); Modifs.appliquer(); App.rendre(); toast('Modifications annulées'); },
    'ad-oublier'() { fermer(); Donnees.modifierCompte({ admin: undefined }); Modifs.appliquer(); App.rendre(); toast('Clé retirée de cet appareil'); },
    'ad-masquer'() { const { c } = enCours, p = { ...Modifs.actifs()[c] }; if (p.masque) delete p.masque; else p.masque = true; poser(c, p); dirty = false; App.rendre(); toast(p.masque ? 'Masqué. Publie pour l’appliquer aux étudiants.' : 'Réaffiché. Publie pour l’appliquer aux étudiants.'); },
    'ad-retablir'() { const a = Modifs.actifs()[enCours.c]?.ajout; App.dialogue(`<h2>${a ? 'Supprimer ce contenu ?' : 'Revenir à la version d’origine ?'}</h2><p>${a ? 'Il disparaîtra du site' : 'Tes changements sur ce contenu seront effacés'} à la prochaine publication.</p><div class="actions" style="margin-top:20px"><button class="btn danger" data-a="ad-retablir-oui">${a ? 'Supprimer' : 'Revenir à l’origine'}</button><button class="btn gris" data-a="fermer">Annuler</button></div>`); },
    'ad-retablir-oui'() { $('#dlg').close(); dirty = false; const { c } = enCours; poser(c, null); if (Modifs.origine(c)) App.rendre(); else location.hash = '#/admin'; toast('C’est fait. Publie pour l’appliquer aux étudiants.'); },
    'ad-pc-suppr'(b) { const id = b.closest('form').dataset.id; App.dialogue(`<h2>Supprimer ce parcours ?</h2><p>Les étudiants qui l’ont choisi devront en choisir un autre. Leurs données de révision ne changent pas.</p><div class="actions" style="margin-top:20px"><button class="btn danger" data-a="ad-pc-suppr-oui" data-id="${id}">Supprimer</button><button class="btn gris" data-a="fermer">Annuler</button></div>`); },
    'ad-pc-suppr-oui'(b) { $('#dlg').close(); dirty = false; poserParcours(Parcours.liste().filter(p => p.id !== b.dataset.id)); location.hash = '#/admin/parcours'; toast('Parcours supprimé. Publie pour l’appliquer aux étudiants.'); },
    'ad-pc-origine'() { poserParcours(Parcours.valider(CD.parcours)); App.rendre(); toast('Configuration de départ remise. Publie pour l’appliquer.'); },
    'annonce-vue'(b) { Donnees.maj(d => { d.annonceVue = b.dataset.id; }); b.closest('.demo').remove(); },
    'ed-cmd'(b) { const v = b.dataset.v; document.execCommand('defaultParagraphSeparator', false, 'p'); if (v === 'h4' || v === 'p') document.execCommand('formatBlock', false, v); else document.execCommand(v); touche(); },
    'ed-haut'(b) { const i = boite(b), p = i.previousElementSibling; if (p) { p.before(i); b.focus(); touche(); } }, 'ed-bas'(b) { const i = boite(b), p = i.nextElementSibling; if (p) { p.after(i); b.focus(); touche(); } },
    'ed-retirer'(b) { const i = boite(b), l = i.parentElement, s = i.nextElementSibling; i.remove(); touche(); const a = document.createElement('button'); a.type = 'button'; a.className = 'btn clair ed-p'; a.textContent = 'Remettre ce qui vient d’être retiré'; a.onclick = () => { l.insertBefore(i, s?.parentElement === l ? s : null); a.remove(); }; l.parentElement.querySelectorAll(':scope>.btn.clair').forEach(x => x.remove()); l.after(a); a.focus(); },
    'ed-ajout'(b) { // retrouve la description du champ en remontant les listes
      const ch = []; for (let e = b.closest('.ed-liste'); e; e = e.parentElement.closest('.ed-liste')) ch.unshift(e.dataset.k);
      let s = SCHEMAS[enCours.g]; ch.forEach(k => { s = s.find(x => x[0] === k)[3]; });
      const l = b.parentElement.querySelector('.ed-l'); l.insertAdjacentHTML('beforeend', item(s, vueItem(s, undefined), '')); l.lastElementChild.querySelector('input:not([type=checkbox]),.ed-z').focus(); touche();
    },
    'ed-choix'(b) { const l = b.parentElement.querySelector('.ed-cs'); l.insertAdjacentHTML('beforeend', choixLigne()); l.lastElementChild.querySelector('.ed-z').focus(); touche(); },
    'ed-choix-x'(b) { b.parentElement.remove(); touche(); },
  };
  const F = {
    async 'ad-activer'(v) {
      if (!Donnees.verifier(Donnees.session(), v.mdp)) throw Error('Mot de passe CampusDroit incorrect.');
      const c = v.cle.trim(), r = await api('', {}, c), j = r.ok && await r.json();
      if (!j?.permissions?.push) throw Error('Cette clé ne permet pas de modifier ce site. Vérifie le compte GitHub et les droits de la clé.');
      await ranger(c, v.mdp); cle = c; Modifs.appliquer(); App.rendre(); toast('Administration activée');
    },
    'ad-parcours'(v, f) {
      const nom = v.nom.trim(), L = Parcours.liste(), R = CD.matieres.map(m => [m.id, v['m-' + m.id]]).filter(x => x[1]), g = t => R.filter(x => x[1] === t).map(x => x[0]), fixes = g('fixe'), choix = g('choix');
      if (!nom) throw Error('Indique le nom du parcours.'); if (L.some(p => p.id !== f.dataset.id && p.nom.toLowerCase() === nom.toLowerCase())) throw Error('Un parcours porte déjà ce nom.');
      if (fixes.length > Parcours.NB) throw Error('Un parcours a deux approfondissements. Mets les autres « au choix ».'); if (fixes.length + choix.length < Parcours.NB) throw Error('Indique au moins deux approfondissements, imposés ou au choix.'); if (fixes.length === Parcours.NB && choix.length) throw Error('Deux approfondissements sont déjà imposés. Retire ceux qui sont au choix.');
      const p = { id: f.dataset.id || 'p' + Date.now().toString(36), nom, epreuve: v.epreuve, fixes, choix, matieres: R.filter(x => Parcours.MODES[x[1]]), ...(v.ferme && { ferme: true }) };
      poserParcours(Parcours.valider(f.dataset.id ? L.map(x => x.id === p.id ? p : x) : [...L, p])); dirty = false; location.hash = '#/admin/parcours'; toast('Enregistré. Publie pour l’appliquer aux étudiants.');
    },
    async 'ad-ouvrir'(v) { await ouvrir(v.mdp); App.rendre(); },
    'ad-annonce'(v) { const b = { ...Modifs.brouillon() }, t = v.texte.trim(); delete b.envoi; if (t === (CD.modifs?.annonce?.texte || '')) delete b.annonce; else b.annonce = t ? { texte: t, id: Date.now().toString(36) } : null; Donnees.brouillon.ecrire(b); App.rendre(); toast('Annonce enregistrée. Publie pour l’afficher.'); },
    'ad-element'(v, f) {
      const { c, o, g } = enCours, n = relire(f.querySelector('[data-racine]'), SCHEMAS[g], o); controler(g, n); enregistrer(c, n); dirty = false;
      const h = '#/admin/modifier?c=' + encodeURIComponent(c); if (location.hash === h) App.rendre(); else location.hash = h; toast('Enregistré. Publie pour l’appliquer aux étudiants.');
    },
  };
  document.addEventListener('input', e => { const t = e.target; if (t.dataset?.ad === 'q') { F0.q = t.value; $('#ad-liste').innerHTML = listeHtml(); } else if (t.closest?.('.ed')) touche(); });
  document.addEventListener('change', e => { const t = e.target, k = t.dataset?.ad; if (!k || k === 'q') return; F0[k] = k === 'e' ? t.checked : t.value; App.rendre(); });
  document.addEventListener('paste', e => { const z = e.target.closest?.('.ed-z'); if (!z) return; e.preventDefault(); const d = e.clipboardData, r = z.classList.contains('rich'); document.execCommand('insertHTML', false, nettoyer(d.getData('text/html') || ech(d.getData('text/plain')).split(/\n{1,}/).map(l => `<p>${l}</p>`).join(''), r)); });
  document.addEventListener('mousedown', e => { if (e.target.closest('[data-a=ed-cmd]')) e.preventDefault(); }); // garde la sélection
  document.addEventListener('click', e => { const a = e.target.closest('a[href^="#/"],[data-a=sortir]'); if (dirty && a && a.target !== '_blank') { if (confirm('Quitter sans enregistrer tes changements ?')) dirty = false; else { e.preventDefault(); e.stopImmediatePropagation(); } } }, true);
  window.addEventListener('beforeunload', e => { if (dirty) e.preventDefault(); });
  return { A, F, git, porte, ouvert: () => !!cle, proprietaire: () => depot().split('/')[0], ouvrir, fermer, changerMdp, bandeau, nettoyer, essai: { relire, SCHEMAS, genre, champ } };
})();
