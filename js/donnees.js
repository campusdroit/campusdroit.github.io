/* Comptes, données personnelles et calculs de temps.
   Tout l'accès au stockage passe par cet objet : c'est le seul fichier à remplacer
   pour brancher une base de données en ligne. */
const Donnees = (() => {
  const CLE = 'campusdroit:';
  const DEMO = 'demo@exemple';
  /* Une valeur illisible est mise de côté, jamais écrasée. */
  const lire = (k, d) => {
    let t = null;
    try { t = localStorage.getItem(CLE + k); return JSON.parse(t) ?? d; }
    catch { if (t) try { localStorage.setItem(CLE + 'abime:' + k, t); } catch { /* mémoire bloquée */ } return d; }
  };
  const ecrire = (k, v) => {
    try { localStorage.setItem(CLE + k, JSON.stringify(v)); return true; }
    catch { window.dispatchEvent(new CustomEvent('stockage-plein')); return false; }
  };
  /* MISES À JOUR DU SITE. Règles pour ne jamais faire perdre de données :
     - ne pas changer le préfixe CLE ni le nom des clés existantes ;
     - pour une nouvelle donnée, ajouter une clé dans vide() : les anciens comptes la reçoivent avec sa valeur de départ ;
     - pour changer la forme d’une donnée, augmenter VERSION et ajouter la conversion dans CONVERSIONS. */
  const VERSION = 2;
  const CONVERSIONS = { 2: d => { if (!d.sauvegarde) d.sauvegarde = 0; } };
  const vide = () => ({ version: VERSION, sauvegarde: 0, temps: {}, tempsMat: {}, resultats: [], erreurs: {}, fiches: {}, reponses: {}, agenda: [], objectif: 10, minuteur: null, sonnerie: true, dernierComptage: 0, notifsVues: '', annonceVue: '', theme: '', cours: [], parcours: '', approfs: {}, voix: {}, redigees: [], notifs: {}, fautes: [], examens: [], glossaire: [], perso: {}, matieresPerso: [], mode: 'auto', annot: {}, lecture: {}, derniere: '', corbeille: [], docs: [], favoris: [], notions: {}, tuto: {} });

  /* SHA-256 en JavaScript : crypto.subtle n'existe pas quand le site est ouvert en http sur le réseau local. */
  const K = [], H0 = [];
  for (let n = 2; K.length < 64; n++) {
    let premier = true;
    for (let i = 2; i * i <= n; i++) if (n % i === 0) { premier = false; break; }
    if (!premier) continue;
    if (H0.length < 8) H0.push((Math.sqrt(n) % 1) * 4294967296 | 0);
    K.push((Math.cbrt(n) % 1) * 4294967296 | 0);
  }
  function sha256(texte) {
    const o = [...new TextEncoder().encode(texte)], bits = o.length * 8, h = H0.slice();
    o.push(128); while (o.length % 64 !== 56) o.push(0);
    for (let i = 7; i >= 0; i--) o.push(i > 3 ? 0 : (bits >>> (i * 8)) & 255);
    const rot = (x, n) => (x >>> n) | (x << (32 - n)), w = new Int32Array(64);
    for (let b = 0; b < o.length; b += 64) {
      for (let i = 0; i < 64; i++) {
        if (i < 16) { const j = b + i * 4; w[i] = (o[j] << 24) | (o[j + 1] << 16) | (o[j + 2] << 8) | o[j + 3]; continue; }
        const a = w[i - 15], c = w[i - 2];
        w[i] = w[i - 16] + (rot(a, 7) ^ rot(a, 18) ^ (a >>> 3)) + w[i - 7] + (rot(c, 17) ^ rot(c, 19) ^ (c >>> 10));
      }
      let [A, B, C, D, E, F, G, I] = h;
      for (let i = 0; i < 64; i++) {
        const t1 = (I + (rot(E, 6) ^ rot(E, 11) ^ rot(E, 25)) + ((E & F) ^ (~E & G)) + K[i] + w[i]) | 0;
        const t2 = ((rot(A, 2) ^ rot(A, 13) ^ rot(A, 22)) + ((A & B) ^ (A & C) ^ (B & C))) | 0;
        I = G; G = F; F = E; E = (D + t1) | 0; D = C; C = B; B = A; A = (t1 + t2) | 0;
      }
      [A, B, C, D, E, F, G, I].forEach((v, i) => { h[i] = (h[i] + v) | 0; });
    }
    return h.map(v => (v >>> 0).toString(16).padStart(8, '0')).join('');
  }
  const empreinte = (mdp, sel) => { let h = sel + mdp; for (let i = 0; i < 3000; i++) h = sha256(h + sel); return h; };
  const nouveauSel = () => [...crypto.getRandomValues(new Uint8Array(16))].map(x => x.toString(16).padStart(2, '0')).join('');

  let cache = null;
  const session = () => lire('session', null);
  const compte = () => { const s = session(); return s === DEMO ? { prenom: 'Alex', nom: 'Martin', email: DEMO, demo: true } : s ? lire('comptes', {})[s] || null : null; };
  const memeType = (a, b) => Array.isArray(a) === Array.isArray(b) && (a === null || (b !== null && typeof a === typeof b));
  function convertir(o) {
    const v = vide(), d = { ...v, ...o, version: o.version || 1 };
    for (const k in v) if (!memeType(v[k], d[k])) d[k] = v[k];
    for (let n = d.version + 1; n <= VERSION; n++) CONVERSIONS[n]?.(d);
    d.version = Math.max(d.version, VERSION); return d;
  }
  const charger = () => convertir(lire('donnees:' + session(), {}));
  const data = () => cache || (cache = charger());
  /* Toujours relire avant d'écrire : deux onglets ouverts ne s'écrasent pas. */
  function maj(fn) { if (!session()) return false; cache = charger(); fn(cache); return ecrire('donnees:' + session(), cache); }
  window.addEventListener('storage', () => { cache = null; });

  function inscrire({ prenom, nom, email, mdp }) {
    email = email.trim().toLowerCase();
    const c = lire('comptes', {});
    if (c[email] || email === DEMO) throw Error('Un compte existe déjà avec cette adresse. Connecte-toi.');
    if (mdp !== mdp.trim()) throw Error('Ton mot de passe commence ou finit par une espace : retire-la, elle serait difficile à retaper.');
    const sel = nouveauSel();
    c[email] = { prenom: prenom.trim(), nom: nom.trim(), email, sel, hash: empreinte(norme(mdp), sel), cree: Date.now() };
    if (!ecrire('comptes', c)) throw Error('Le navigateur refuse d’enregistrer le compte. Quitte la navigation privée et réessaie.');
    ecrire('session', email); cache = null;
  }
  /* Le mot de passe est comparé tel qu’il a été tapé, puis sous les formes qu’un clavier de téléphone peut produire à l’insu de l’étudiant :
     codage différent des accents, espace ajoutée au bout, majuscule automatique sur la première lettre, verrouillage des majuscules.
     Renvoie la forme reconnue, ou null. */
  const norme = m => String(m).normalize('NFC');
  const variantes = m => { const t = m.trim(), inv = x => [...x].map(ch => ch === ch.toLowerCase() ? ch.toUpperCase() : ch.toLowerCase()).join(''), prem = x => x && (x[0] === x[0].toLowerCase() ? x[0].toUpperCase() : x[0].toLowerCase()) + x.slice(1);
    return [...new Set([m, norme(m), m.normalize('NFD'), t, norme(t), prem(norme(t)), inv(norme(t))])]; };
  const reconnu = (c, mdp) => c && typeof c.hash === 'string' && typeof c.sel === 'string' ? variantes(String(mdp)).find(v => c.hash === empreinte(v, c.sel)) ?? null : null;
  const verifier = (email, mdp) => reconnu(lire('comptes', {})[email], mdp) !== null;
  function connecter(email, mdp) {
    email = email.trim().toLowerCase();
    const compte = lire('comptes', {})[email];
    if (!compte) throw Error('Aucun compte avec cette adresse dans ce navigateur. Vérifie l’adresse. Un compte n’existe que dans le navigateur où il a été créé : sur iPhone et iPad, Safari et l’application installée sur l’écran d’accueil ont chacun leurs comptes, et la navigation privée ou l’effacement des données du site les supprime.');
    const m = reconnu(compte, mdp);
    if (m === null) throw Error('Mot de passe incorrect. Vérifie les majuscules et les accents, ou touche « Afficher » pour relire ce que tu as tapé.');
    ecrire('session', email); cache = null; return m;
  }
  const deconnecter = () => { localStorage.removeItem(CLE + 'session'); cache = null; };
  function modifierCompte(ch) { const c = lire('comptes', {}), s = session(); if (c[s]) { Object.assign(c[s], ch); ecrire('comptes', c); } }
  function changerMdp(ancien, neuf) {
    if (!verifier(session(), ancien)) throw Error('Le mot de passe actuel est incorrect.');
    if (neuf !== neuf.trim()) throw Error('Le nouveau mot de passe commence ou finit par une espace : retire-la.');
    const sel = nouveauSel(); modifierCompte({ sel, hash: empreinte(norme(neuf), sel) });
  }
  function supprimerCompte() {
    const s = session(), c = lire('comptes', {}); delete c[s];
    ecrire('comptes', c); ['donnees:', 'brouillon:', 'abime:donnees:', 'espace:', 'avant-import:'].forEach(k => localStorage.removeItem(CLE + k + s)); if (typeof Docs === 'object') Docs.purger(s); deconnecter();
  }
  /* Vérifie une sauvegarde avant de toucher aux données. Renvoie les données nettoyées. */
  function verifierSauvegarde(obj) {
    const non = () => Error('Ce fichier n’est pas une sauvegarde CampusDroit.'), s = obj?.donnees, v = vide(), objet = x => x && typeof x === 'object' && !Array.isArray(x);
    if (obj?.application !== 'CampusDroit' || !objet(s) || Object.keys(v).some(k => k in s && !memeType(v[k], s[k]))) throw non();
    const d = convertir(JSON.parse(JSON.stringify(s))), id = x => String(x || '').replace(/[^\w-]/g, '');
    /* Matières personnelles d’abord : les contenus rangés dedans restent valables. */
    d.matieresPerso = d.matieresPerso.filter(m => objet(m) && /^mp-[a-z0-9]+$/.test(m.id) && String(m.titre || '').trim()).map(m => ({ id: m.id, titre: String(m.titre).replace(/\s+/g, ' ').trim().slice(0, 60), cree: +m.cree || 0 })).filter((m, i, l) => l.findIndex(x => x.id === m.id) === i);
    if (!('matieresPerso' in s)) d.matieresPerso = data().matieresPerso || [];
    const connue = m => CD.matieres.some(x => x.id === m && !x.perso) || d.matieresPerso.some(x => x.id === m);
    d.agenda = d.agenda.filter(e => objet(e) && /^\d{4}-\d\d-\d\d$/.test(e.date) && /^\d\d:\d\d$/.test(e.debut) && /^\d\d:\d\d$/.test(e.fin)).map((e, i) => ({ ...e, id: id(e.id) || 'i' + i, titre: String(e.titre || ''), type: ['cours', 'td', 'revision', 'examen'].includes(e.type) ? e.type : 'cours' }));
    d.resultats = d.resultats.filter(r => objet(r) && Number.isFinite(r.score) && Number.isFinite(r.date));
    d.mode = ['auto', 'clair', 'sombre'].includes(d.mode) ? d.mode : 'auto';
    d.cours = d.cours.filter(c => objet(c) && /^perso-[a-z0-9]+$/.test(c.id) && typeof c.texte === 'string' && connue(c.matiere)).map(c => ({ ...c, titre: String(c.titre || 'Sans titre'), format: ['schema', 'tableau'].includes(c.format) ? c.format : undefined, gen: c.gen === 2 ? 2 : undefined, regen: c.regen ? 1 : undefined, src: objet(c.src) ? Object.fromEntries(['ens', 'etab', 'annee', 'nature', 'refs'].filter(k => typeof c.src[k] === 'string' && c.src[k]).map(k => [k, c.src[k].slice(0, 200)])) : undefined }));
    const nombres = o => Object.fromEntries(Object.entries(o).filter(([, x]) => objet(x)).map(([k, x]) => [k, Object.fromEntries(Object.entries(x).filter(([, n]) => Number.isFinite(n) && n >= 0))]));
    d.temps = nombres(d.temps); d.tempsMat = nombres(d.tempsMat);
    for (const k of ['fiches', 'reponses']) d[k] = Object.fromEntries(Object.entries(d[k]).filter(([, x]) => objet(x)));
    d.erreurs = Object.fromEntries(Object.entries(d.erreurs).filter(([, x]) => Array.isArray(x)));
    d.voix = nombres(d.voix); d.approfs = Object.fromEntries(Object.entries(d.approfs).filter(([, l]) => Array.isArray(l)).map(([k, l]) => [k, l.map(id)])); d.parcours = id('parcours' in s ? d.parcours : data().parcours);
    if (!('approfs' in s)) d.approfs = data().approfs;
    /* Fiches rédigées et synthèses, avec leurs anciennes versions ; la corbeille garde les fiches supprimées 30 jours */
    const redac = f => ({ id: f.id, titre: String(f.titre || 'Sans titre').slice(0, 120), matiere: connue(f.matiere) ? f.matiere : CD.matieres[0].id, html: f.html, cree: +f.cree || Date.now(), maj: +f.maj || Date.now(), ...(f.genre === 'synthese' && { genre: 'synthese' }), ...(Array.isArray(f.v) && { v: f.v.filter(x => objet(x) && typeof x.html === 'string').slice(-10).map(x => ({ t: +x.t || 0, titre: String(x.titre || '').slice(0, 120), html: x.html })) }), ...(f.sup && { sup: +f.sup }) });
    const redacOk = f => objet(f) && /^redac-[a-z0-9]+$/.test(f.id) && typeof f.html === 'string';
    d.redigees = d.redigees.filter(redacOk).map(redac);
    d.corbeille = d.corbeille.filter(f => redacOk(f) && +f.sup > Date.now() - 30 * 864e5).map(redac).slice(0, 20);
    if (!('corbeille' in s)) d.corbeille = data().corbeille || [];
    /* Cours importés : seulement leurs informations ici ; fichiers et annotations sont dans IndexedDB (js/docs.js) */
    d.docs = 'docs' in s ? d.docs.filter(x => objet(x) && /^doc-[a-z0-9]+$/.test(x.id)).slice(0, 500).map(x => ({ id: x.id, titre: String(x.titre || 'Cours sans titre').slice(0, 120), nom: String(x.nom || '').slice(0, 160), type: ['pdf', 'docx', 'doc', 'md', 'txt'].includes(x.type) ? x.type : 'pdf', taille: Math.max(0, +x.taille || 0), date: +x.date || Date.now(), cours: /^perso-[\w-]+$/.test(x.cours) ? x.cours : '', matiere: connue(x.matiere) ? x.matiere : '', ...(x.pages && { pages: Math.max(0, +x.pages | 0) }), ...(x.conv && { conv: 1 }) })) : data().docs || [];
    if (!('redigees' in s)) d.redigees = data().redigees || []; // une ancienne sauvegarde ne fait pas disparaître les fiches rédigées
    const txt = (x, n) => String(x ?? '').slice(0, n), liste = x => Array.isArray(x) ? x.map(y => txt(y, 600)).slice(0, 20) : [];
    d.fautes = d.fautes.filter(objet).map(f => ({ id: id(f.id), ex: id(f.ex), cle: txt(f.cle, 100), fiche: id(f.fiche), matiere: id(f.matiere), type: ['qcm', 'examen', 'redac'].includes(f.type) ? f.type : 'qcm', qt: txt(f.qt, 600), ch: liste(f.ch), bon: liste(f.bon), expl: txt(f.expl, 900), date: +f.date || Date.now(), n: Math.max(1, +f.n || 1), fait: +f.fait || 0, ...(f.note && { note: txt(f.note, 1000) }) })).filter(f => f.id);
    d.examens = d.examens.filter(x => objet(x) && objet(x.rep) && objet(x.qcm)).map(x => ({ ...x, id: id(x.id), ex: id(x.ex), etat: x.etat === 'fini' ? 'fini' : 'encours', ecoule: Math.max(0, +x.ecoule || 0), rep: Object.fromEntries(Object.entries(x.rep).map(([k, v]) => [id(k), txt(v, 50000)])), qcm: Object.fromEntries(Object.entries(x.qcm).map(([k, v]) => [k, liste(v)])) })).filter(x => x.id);
    d.glossaire = d.glossaire.filter(x => objet(x) && x.terme).map(x => ({ id: id(x.id), terme: txt(x.terme, 100), def: txt(x.def, 2000), ex: txt(x.ex, 1000), rq: txt(x.rq, 1000), matiere: id(x.matiere), theme: txt(x.theme, 60), lex: txt(x.lex, 200), lien: /^(fiche|arret):[\w-]{1,120}$/.test(x.lien) ? x.lien : '', an: id(x.an), ...(x.carte && { carte: 1 }), cree: +x.cree || Date.now(), maj: +x.maj || Date.now(), ok: +x.ok || 0, ko: +x.ko || 0 })).filter(x => x.id);
    /* Surlignages, annotations et reprise de lecture */
    const cleA = k => /^(fiche|arret):[\w-]{1,120}$/.test(k), COUL = ['jaune', 'vert', 'bleu', 'rose'];
    d.annot = Object.fromEntries(Object.entries(objet(d.annot) ? d.annot : {}).filter(([k, l]) => cleA(k) && Array.isArray(l)).map(([k, l]) => [k, l.filter(a => objet(a) && typeof a.q === 'string' && a.q).slice(0, 500).map(a => ({ id: id(a.id), c: COUL.includes(a.c) ? a.c : 'jaune', q: txt(a.q, 3000), av: txt(a.av, 40), ap: txt(a.ap, 40), note: txt(a.note, 2000), sec: txt(a.sec, 120), titre: txt(a.titre, 160), mat: id(a.mat), t: +a.t || 0, ...(a.m && { m: +a.m }), ...(a.epingle && { epingle: 1 }) }))]).filter(([, l]) => l.length));
    d.lecture = Object.fromEntries(Object.entries(objet(d.lecture) ? d.lecture : {}).filter(([k, p]) => cleA(k) && objet(p)).map(([k, p]) => [k, { k, r: Math.min(1, Math.max(0, +p.r || 0)), sec: txt(p.sec, 120), ancre: id(p.ancre), titre: txt(p.titre, 160), mat: id(p.mat), t: +p.t || 0 }]));
    d.derniere = cleA(d.derniere) ? d.derniere : '';
    d.favoris = [...new Set(d.favoris.filter(x => typeof x === 'string' && /^[\w-]{1,120}$/.test(x)))].slice(0, 1000);
    for (const k of ['fautes', 'examens', 'glossaire', 'perso', 'annot', 'lecture', 'favoris']) if (!(k in s)) d[k] = data()[k]; // une ancienne sauvegarde ne fait rien disparaître
    if (!('alternance' in s) && data().alternance) d.alternance = data().alternance; // espace personnel de l’administratrice (js/alternance.js)
    /* Tutoriel de bienvenue (js/tutoriel.js) : terminé ou passé d’un côté ou de l’autre, il ne revient pas */
    const ti = data().tuto || {}, ts = d.tuto; d.tuto = ['fini', 'passe'].includes(ti.etat) ? ti : ['encours', 'fini', 'passe'].includes(ts.etat) ? { etat: ts.etat, i: Math.min(20, Math.max(0, Math.round(+ts.i) || 0)), maj: +ts.maj || 0 } : {};
    d.objectif = Math.min(80, Math.max(1, Math.round(d.objectif) || 10)); d.minuteur = null;
    return d;
  }
  const resume = d => ({ resultats: d.resultats.length, fiches: Object.values(d.fiches).filter(f => f?.statut).length, notes: Object.values(d.fiches).filter(f => f?.note?.trim()).length, surlignages: Object.values(d.annot || {}).reduce((s, l) => s + l.length, 0), glossaire: (d.glossaire || []).length, fautes: (d.fautes || []).length, matieres: (d.matieresPerso || []).length, favoris: (d.favoris || []).length, copies: Object.keys(d.reponses).length, cours: d.cours.length, redigees: (d.redigees || []).length, docs: (d.docs || []).length, agenda: d.agenda.length, temps: Object.values(d.temps).reduce((s, j) => s + Object.values(j).reduce((a, b) => a + b, 0), 0) });
  /* Restauration : les données actuelles sont gardées dans « avant-import » pour pouvoir annuler.
     Sans cette copie (mémoire pleine), rien n’est remplacé, sauf si l’étudiant le confirme (sansCopie). */
  const COPIE = () => 'avant-import:' + session();
  function importer(d, sansCopie) {
    const actuel = localStorage.getItem(CLE + 'donnees:' + session());
    if (actuel && !sansCopie) try { localStorage.setItem(CLE + COPIE(), JSON.stringify({ date: Date.now(), donnees: actuel })); } catch { throw Object.assign(Error('Pas assez de place pour garder une copie de tes données actuelles. Rien n’a été remplacé.'), { copie: true }); }
    if (!ecrire('donnees:' + session(), d)) throw Error('La mémoire du navigateur est pleine. Rien n’a été remplacé.'); cache = null;
  }
  const copieAvantImport = () => { const c = lire(COPIE(), null); return c && typeof c.donnees === 'string' && Number.isFinite(c.date) ? c : null; };
  function annulerImport() {
    const c = copieAvantImport(); if (!c) throw Error('Aucune restauration à annuler.');
    try { localStorage.setItem(CLE + 'donnees:' + session(), c.donnees); } catch { throw Error('La mémoire du navigateur est pleine. Rien n’a été modifié.'); }
    localStorage.removeItem(CLE + COPIE()); cache = null;
  }
  /* Date de la dernière activité enregistrée : sert à prévenir quand une sauvegarde est plus ancienne. */
  const derniereActivite = d => Math.max(+d.dernierComptage || 0, +d.sauvegarde || 0, ...d.resultats.map(r => +r.date || 0), ...(d.redigees || []).map(f => +f.maj || 0), ...Object.values(d.annot || {}).flat().map(a => +a.m || +a.t || 0), ...Object.values(d.lecture || {}).map(p => +p.t || 0), ...(d.glossaire || []).map(x => +x.maj || 0), ...Object.values(d.reponses || {}).map(r => +r?.maj || 0));
  /* Demande au navigateur de ne pas effacer ces données quand il manque de place. */
  const proteger = () => navigator.storage?.persist?.().catch(() => false);
  const brouillon = { lire: () => lire('brouillon:' + session(), {}), ecrire: b => ecrire('brouillon:' + session(), b) };

  /* ---------- Dates et temps ---------- */
  const p2 = n => String(n).padStart(2, '0');
  const jour = d => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`;
  const plus = (d, n) => { const r = new Date(d); r.setDate(r.getDate() + n); return r; };
  const quart = d => d.getHours() * 4 + Math.floor(d.getMinutes() / 15);
  function ajouterTemps(sec, matiere) {
    const t = new Date(), j = jour(t), q = quart(t);
    maj(d => {
      const s = Math.min(sec, (t - d.dernierComptage) / 1000); // deux onglets ne comptent pas double
      d.dernierComptage = +t;
      if (s <= 0) return;
      (d.temps[j] ||= {})[q] = Math.round((d.temps[j][q] || 0) + s);
      if (matiere) (d.tempsMat[j] ||= {})[matiere] = Math.round((d.tempsMat[j][matiere] || 0) + s);
    });
  }
  /* secondes étudiées un jour donné, entre deux quarts d'heure */
  const total = (d, de = 0, a = 96) => { let s = 0; const t = data().temps[jour(d)] || {}; for (const q in t) if (+q >= de && +q < a) s += t[q]; return s; };
  const periode = (decalage = 0) => Array.from({ length: 7 }, (_, i) => plus(new Date(), i - 6 - decalage * 7));
  function serie() {
    let n = 0, d = new Date();
    if (total(d) < 60) d = plus(d, -1);
    while (total(d) >= 60) { n++; d = plus(d, -1); }
    return n;
  }
  const lundi = (d = new Date()) => plus(d, -((d.getDay() + 6) % 7));

  function demo() {
    ecrire('session', DEMO); cache = null;
    const d = vide(), now = new Date(); let g = 11;
    const r = () => (g = (g * 16807) % 2147483647) / 2147483647;
    const mats = ['suretes', 'fiscal-1', 'dip-1', 'propriete-industrielle', 'marches-financiers'];
    const force = [1, .75, 1.6, .55, 1.25, .5, .7];
    for (let i = 34; i >= 0; i--) {
      const x = plus(now, -i), j = jour(x); if (i === 5) continue;
      const f = force[(x.getDay() + 6) % 7] * (i < 7 ? 1.15 : .85);
      d.temps[j] = {}; d.tempsMat[j] = {};
      const blocs = [[9 + r() * 2, 1.1 * f], [14 + r() * 2, 1.3 * f], [18.5 + r() * 2, .9 * f]];
      blocs.forEach(([h, dur], b) => {
        for (let q = Math.round(h * 4); q < Math.round((h + dur) * 4) && q < 96; q++) {
          if (i === 0 && q >= quart(now)) break;
          const s = Math.round(240 + r() * 660); d.temps[j][q] = s;
          const m = mats[(b + x.getDay()) % 5]; d.tempsMat[j][m] = (d.tempsMat[j][m] || 0) + s;
        }
      });
      if (i === 0 && !Object.keys(d.temps[j]).length) d.temps[j][Math.max(0, quart(now) - 1)] = 600;
    }
    const ex = [['qcm-cautionnement', 'qcm'], ['cas-cautionnement', 'cas'], ['question-protection-caution', 'question'], ['oral-suretes', 'oral'], ['commentaire-chmixte-2007', 'commentaire']];
    [60, 45, 80, 35, 70, 75, 55, 80, 72, 85, 65, 90, 78, 80].forEach((score, i) => d.resultats.push({ ex: ex[i % 5][0], type: ex[i % 5][1], matiere: 'suretes', score, date: +plus(now, -27 + i * 2) }));
    const l = lundi();
    [[0, 'Droit des sûretés', '09:00', '11:00', 'cours'], [0, 'TD Droit fiscal', '14:00', '15:30', 'td'], [1, 'Marchés financiers', '10:00', '12:00', 'cours'], [2, 'Réviser les sûretés', '13:30', '16:00', 'revision'], [3, 'DIP 1', '08:00', '10:00', 'cours'], [4, 'Propriété industrielle', '09:00', '11:30', 'cours'], [4, 'Oral blanc', '16:00', '18:30', 'td'], [4, 'Réviser : cautionnement', '13:00', '17:30', 'revision'], [4, 'Déjeuner', '12:00', '13:30', 'td'], [5, 'Cas pratique', '10:00', '12:00', 'revision']]
      .forEach(([n, titre, debut, fin, type], i) => d.agenda.push({ id: 'd' + i, titre, date: jour(plus(l, n)), debut, fin, type }));
    d.agenda.push({ id: 'dx', titre: 'Partiel de droit des sûretés', date: jour(plus(now, 9)), debut: '09:00', fin: '12:00', type: 'examen' });
    d.fiches['suretes-cautionnement'] = { statut: 'encours', vu: Date.now() }; d.objectif = 20; d.parcours = 'jae'; d.approfs = { jae: ['fiscal-approfondi-1', 'dip-approfondi-1'] };
    ecrire('donnees:' + DEMO, d);
  }
  return { session, compte, data, maj, inscrire, connecter, deconnecter, modifierCompte, changerMdp, supprimerCompte, verifier, verifierSauvegarde, resume, importer, copieAvantImport, annulerImport, derniereActivite, proteger, brouillon, demo, jour, plus, quart, total, periode, serie, lundi, ajouterTemps, sha256, p2 };
})();
