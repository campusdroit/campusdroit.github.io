/* Espace personnel « Alternance » : réservé à l’administratrice, ouvert seulement quand l’administration est déverrouillée (js/admin.js).
   CONFIDENTIALITÉ : ce fichier est public, comme tout le site. Il ne contient que des modèles neutres ; ne jamais y écrire une information personnelle.
   Les données sont enregistrées dans le compte (Donnees, clé « alternance ») et, si elle l’a activé, dans un dépôt GitHub PRIVÉ, avec la clé de l’administration. */
const Alternance = (() => {
  const DEPOT = 'campusdroit-prive', FICHIER = 'alternance.json';
  const ETAPES = [['prep', 'Préparation'], ['rech', 'Recherche'], ['cand', 'Candidatures'], ['suivi', 'Suivi'], ['fin', 'Finalisation']];
  const PRIOS = [['haute', 'Haute'], ['normale', 'Normale'], ['basse', 'Basse']];
  const STATUTS = [['preparer', 'À préparer'], ['envoyee', 'Envoyée'], ['attente', 'En attente'], ['entretien', 'Entretien'], ['refusee', 'Refusée'], ['acceptee', 'Acceptée']];
  const CATS = [['recherche', 'Recherche d’alternance'], ['outils', 'Outils pour mes candidatures'], ['conseils', 'Ressources et conseils']];
  const LISTES = ['taches', 'candidatures', 'entreprises', 'liens'];
  const nom = (l, k) => (l.find(x => x[0] === k) || [])[1] || '';

  /* ---------- Contenu de départ (neutre, entièrement modifiable) ---------- */
  /* Identifiants fixes : deux appareils partent des mêmes éléments. Leur ordre alphabétique donne l’ordre d’affichage. */
  const T = (id, etape, prio, titre, notes = '') => ({ id, etape, prio, titre, notes, echeance: '', fait: 0, maj: 1 });
  const L = (id, cat, nomL, url, desc) => ({ id, cat, nom: nomL, url, desc, maj: 1 });
  const depart = () => ({
    profil: { maj: 0 }, sup: {}, candidatures: [], entreprises: [],
    taches: [
      T('t-cv', 'prep', 'haute', 'Mettre mon CV à jour', 'Une page. Rythme d’alternance et date de début visibles dès le haut.'),
      T('t-linkedin', 'prep', 'normale', 'Compléter mon profil LinkedIn', 'Titre clair, formation, recherche d’alternance et date de début.'),
      T('t-lettre', 'prep', 'haute', 'Rédiger une lettre de motivation de base', 'Une trame à adapter à chaque structure.'),
      T('t-parcours', 'prep', 'normale', 'Préparer la présentation de mon parcours en deux minutes'),
      T('t-liste', 'rech', 'haute', 'Établir une première liste d’entreprises et de cabinets', 'À enregistrer dans Mes candidatures, partie Entreprises et cabinets.'),
      T('t-pages', 'rech', 'normale', 'Repérer leurs pages de recrutement et les bons interlocuteurs'),
      T('t-vague', 'cand', 'haute', 'Envoyer une première série de candidatures adaptées'),
      T('t-spontanees', 'cand', 'normale', 'Envoyer des candidatures spontanées'),
      T('t-relances', 'suivi', 'normale', 'Relancer les candidatures restées sans réponse', 'La date de relance se note dans chaque candidature.'),
      T('t-entretien', 'suivi', 'normale', 'Préparer mes réponses aux questions d’entretien'),
      T('t-comparer', 'fin', 'normale', 'Comparer les propositions reçues', 'Missions, encadrement, rythme, rémunération, trajet.'),
      T('t-contrat', 'fin', 'haute', 'Faire valider les missions par la formation, puis signer le contrat'),
    ],
    liens: [
      L('l-1-linkedin', 'recherche', 'LinkedIn Jobs', 'https://www.linkedin.com/jobs/', 'Offres et réseau professionnel'),
      L('l-2-lba', 'recherche', 'La Bonne Alternance', 'https://labonnealternance.apprentissage.beta.gouv.fr/', 'Service public dédié à l’alternance'),
      L('l-3-apec', 'recherche', 'APEC', 'https://www.apec.fr/', 'Offres de niveau cadre et jeunes diplômés'),
      L('l-4-ft', 'recherche', 'France Travail', 'https://www.francetravail.fr/', 'Offres d’emploi et d’alternance'),
      L('l-5-cvd', 'outils', 'CVDesignR', 'https://cvdesignr.com/', 'Création et mise en page de CV'),
      L('l-6-europass', 'outils', 'Europass', 'https://europa.eu/europass/fr', 'CV et profil au format européen'),
    ],
  });
  const GUIDES = [
    ['Construire un CV professionnel et compatible ATS', 'Un ATS est un logiciel qui lit et trie les CV avant le recruteur.', `<ul><li><strong>Une page, une seule colonne</strong>, une police courante et des titres habituels : Formation, Expériences, Compétences, Langues.</li><li><strong>Pas d’information dans une image</strong>, un tableau ou l’en-tête du document : certains logiciels ne les lisent pas.</li><li><strong>Un titre précis</strong> : « Alternance juriste en propriété intellectuelle », suivi du rythme et de la date de début.</li><li><strong>Reprends les mots de l’annonce</strong> lorsqu’ils correspondent à ce que tu sais faire : recherche d’antériorités, rédaction de clauses, conformité RGPD, veille juridique.</li><li><strong>Décris des actions</strong> plutôt que des intitulés : « Rédaction de notes de synthèse sur la contrefaçon de marque ». Un mémoire, un cas pratique collectif ou une clinique juridique comptent aussi.</li><li>Enregistre en PDF, puis copie-colle son texte dans un document vide : si l’ordre est correct, un logiciel pourra le lire.</li></ul>`],
    ['Rédiger une lettre de motivation adaptée à chaque candidature', 'Une page, trois idées, aucune phrase qui conviendrait à une autre structure.', `<ul><li><strong>Eux d’abord</strong> : cite un élément vérifiable (un domaine du cabinet, une marque du groupe, une publication de l’équipe) et dis pourquoi il t’intéresse.</li><li><strong>Toi ensuite</strong> : deux compétences demandées dans l’annonce, chacune prouvée par un exemple.</li><li><strong>L’alternance enfin</strong> : diplôme préparé, rythme, date de début, et ce que tu veux apprendre auprès d’eux.</li><li>Termine par une proposition d’échange, sans formule compliquée.</li><li>Relis le nom de la structure, la civilité et l’orthographe : dans un métier du droit, une erreur se remarque vite.</li></ul>`],
    ['Effectuer une candidature spontanée', 'Utile en droit : beaucoup de cabinets publient peu d’annonces.', `<ul><li><strong>Cible la bonne personne</strong> : l’associé ou le collaborateur du département concerné dans un cabinet, la direction juridique ou les ressources humaines dans une entreprise.</li><li><strong>Objet clair</strong> : « Candidature spontanée, alternance juriste PI, rentrée [année] ».</li><li><strong>Message court</strong>, huit lignes environ : qui tu es, ce que tu cherches, pourquoi eux, ce que tu peux apporter.</li><li>Joins le CV et la lettre en PDF, avec ton nom dans le nom des fichiers.</li><li>Note l’envoi et une date de relance dans Mes candidatures.</li></ul>`],
    ['Contacter un recruteur ou un cabinet', 'Demande un échange ou un conseil avant de demander un poste.', `<p>Exemple de message sur LinkedIn :</p><blockquote>Bonjour Maître [Nom], étudiante en droit, je prépare un M2 en propriété intellectuelle et recherche une alternance pour la rentrée. Votre pratique en [domaine] m’intéresse particulièrement. Accepteriez-vous un court échange sur votre métier et les profils que votre équipe recherche ? Merci par avance.</blockquote><ul><li>Personnalise toujours la phrase sur leur activité.</li><li>« Maître » s’emploie pour un avocat ; « Madame » ou « Monsieur » pour un juriste d’entreprise ou un recruteur.</li><li>Pense aussi aux anciens étudiants du master, à tes enseignants et aux salons de l’alternance.</li></ul>`],
    ['Relancer après une candidature', 'Compte dix à quinze jours, sauf si l’annonce indique un délai.', `<p>Exemple :</p><blockquote>Bonjour Madame [Nom], je vous ai adressé le [date] ma candidature pour l’alternance [intitulé]. Ce poste m’intéresse toujours vivement et je reste disponible pour un échange. Pourriez-vous m’indiquer où en est le recrutement ? Je vous remercie.</blockquote><ul><li>Réponds dans le même fil de discussion et rejoins ton CV.</li><li>Une seconde relance est possible deux semaines plus tard, de préférence par téléphone. Ensuite, passe à une autre piste.</li><li>Après un refus, remercie et demande un retour : la réponse peut servir pour la suite.</li></ul>`],
    ['Préparer un entretien', 'Prépare la structure, tes exemples et l’actualité du domaine.', `<ul><li><strong>La structure</strong> : activité, marques ou clients connus, organisation du service juridique, actualité récente.</li><li><strong>Le droit</strong> : révise les bases du domaine visé et choisis une décision ou une réforme récente que tu sais expliquer simplement.</li><li><strong>Trois exemples</strong> racontés dans l’ordre : situation, tâche, action, résultat.</li><li><strong>Les questions fréquentes</strong> : pourquoi ce domaine, pourquoi nous, une difficulté surmontée, l’organisation entre cours et entreprise.</li><li><strong>Tes questions</strong> : missions confiées, encadrement, outils, suites possibles après l’alternance.</li><li>Aie en tête le calendrier et le rythme de ta formation : la question est presque toujours posée.</li><li>Ne cite jamais une information confidentielle apprise lors d’un stage.</li></ul>`],
    ['Présenter son parcours et valoriser ses compétences', 'Deux minutes, en trois temps : passé, présent, projet.', `<ul><li><strong>Passé</strong> : le fil conducteur de tes études, sans réciter le CV.</li><li><strong>Présent</strong> : ce que tu étudies et ce que tu sais déjà faire.</li><li><strong>Projet</strong> : le métier visé et la place de cette alternance dans ce projet.</li><li><strong>Traduis tes études en compétences</strong> : un commentaire d’arrêt montre l’analyse, un cas pratique la qualification juridique, un exposé la prise de parole, un job étudiant la relation client.</li><li>Entraîne-toi à voix haute et chronomètre-toi.</li></ul>`],
  ];

  /* ---------- Lecture, nettoyage, enregistrement ---------- */
  const txt = (x, n) => String(x ?? '').slice(0, n), idOk = x => /^[\w-]{1,60}$/.test(x), dateOk = x => /^\d{4}-\d\d-\d\d$/.test(x) ? x : '', objet = x => x && typeof x === 'object' && !Array.isArray(x);
  /* Adresse saisie : seulement http(s), ou un document importé dans CampusDroit. */
  function adresse(u) {
    u = txt(u, 1000).trim(); if (!u) return ''; if (/^#\/document\/doc-[a-z0-9]+$/.test(u)) return u;
    if (!/^[a-z][a-z0-9+.-]*:/i.test(u)) u = 'https://' + u;
    try { const x = new URL(u); return /^https?:$/.test(x.protocol) && x.hostname.includes('.') ? x.href : ''; } catch { return ''; }
  }
  const dans = (l, k, d) => l.some(x => x[0] === k) ? k : d, lignes = x => (Array.isArray(x) ? x : []).map(y => txt(y, 120).trim()).filter(Boolean).slice(0, 30);
  const NET = {
    taches: x => ({ titre: txt(x.titre, 160), etape: dans(ETAPES, x.etape, 'prep'), prio: dans(PRIOS, x.prio, 'normale'), echeance: dateOk(x.echeance), notes: txt(x.notes, 3000), fait: +x.fait || 0 }),
    candidatures: x => ({ entreprise: txt(x.entreprise, 120), poste: txt(x.poste, 160), lien: adresse(x.lien), date: dateOk(x.date), statut: dans(STATUTS, x.statut, 'preparer'), relance: dateOk(x.relance), notes: txt(x.notes, 5000), docs: (Array.isArray(x.docs) ? x.docs : []).filter(objet).map(y => ({ t: txt(y.t, 100), u: adresse(y.u) })).filter(y => y.u).slice(0, 10) }),
    entreprises: x => ({ nom: txt(x.nom, 120), secteur: txt(x.secteur, 120), ville: txt(x.ville, 120), lien: adresse(x.lien), notes: txt(x.notes, 3000) }),
    liens: x => ({ nom: txt(x.nom, 80), url: adresse(x.url), desc: txt(x.desc, 140), cat: dans(CATS, x.cat, 'recherche') }),
  };
  function nettoyer(o) {
    o = objet(o) ? o : {}; const p = objet(o.profil) ? o.profil : {}, r = { profil: { objectif: txt(p.objectif, 200), formation: txt(p.formation, 120), etablissement: txt(p.etablissement, 160), rentree: txt(p.rentree, 60), rythme: txt(p.rythme, 120), zones: lignes(p.zones), domaines: lignes(p.domaines), cibles: lignes(p.cibles), maj: +p.maj || 0 }, sup: {} };
    if (objet(o.sup)) Object.keys(o.sup).filter(k => idOk(k) && +o.sup[k]).sort().forEach(k => { r.sup[k] = +o.sup[k]; });
    LISTES.forEach(k => { const vus = new Set(); r[k] = (Array.isArray(o[k]) ? o[k] : []).filter(x => objet(x) && idOk(x.id) && !vus.has(x.id) && vus.add(x.id)).map(x => ({ id: x.id, ...NET[k](x), maj: +x.maj || 1 })).sort((a, b) => a.id < b.id ? -1 : 1); });
    return r;
  }
  /* Réunit deux versions (deux appareils, un fichier importé) : la plus récente gagne élément par élément, une suppression reste une suppression. */
  function fusion(a, b) {
    a = nettoyer(a); b = nettoyer(b); const sup = { ...a.sup }; for (const k in b.sup) sup[k] = Math.max(sup[k] || 0, b.sup[k]);
    const r = { profil: b.profil.maj > a.profil.maj ? b.profil : a.profil, sup };
    LISTES.forEach(k => { const m = new Map(a[k].map(x => [x.id, x])); b[k].forEach(x => { const y = m.get(x.id); if (!y || x.maj > y.maj) m.set(x.id, x); }); r[k] = [...m.values()].filter(x => !(sup[x.id] >= x.maj)); });
    return nettoyer(r);
  }
  const meme = (a, b) => JSON.stringify(a) === JSON.stringify(b), ouvert = () => !!Donnees.compte()?.admin && Admin.ouvert();
  const lire = () => nettoyer(Donnees.data().alternance || depart());
  function ecrire(fn, envoi = true) {
    if (!ouvert()) throw Error('Déverrouille d’abord l’administration.');
    if (!Donnees.maj(d => { const x = nettoyer(d.alternance || depart()); d.alternance = nettoyer(fn(x) || x); })) throw Error('Enregistrement impossible : la mémoire du navigateur est pleine ou bloquée.');
    if (envoi) { clearTimeout(minuterie); minuterie = setTimeout(() => synchro(), 1200); }
  }
  const neufId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7), date1 = x => Math.max(Date.now(), (x?.maj || 0) + 1);
  const poser = (k, id, ch) => ecrire(d => { const x = d[k].find(y => y.id === id); if (x) Object.assign(x, ch, { maj: date1(x) }); else d[k].push({ id: id || neufId(), ...ch, maj: Date.now() }); });
  const retirer = (k, id) => ecrire(d => { d.sup[id] = date1(d[k].find(x => x.id === id)); d[k] = d[k].filter(x => x.id !== id); });

  /* ---------- Copie en ligne privée ----------
     Dépôt GitHub privé du même compte que le site, créé seulement sur demande. Rien n’est envoyé si le dépôt n’est pas privé. */
  let etat = { m: 'attente' }, enCours = false, encore = false, minuterie = 0, pour = null, vuLe = 0;
  const E64 = t => { let s = ''; new TextEncoder().encode(t).forEach(x => { s += String.fromCharCode(x); }); return btoa(s); }, D64 = t => new TextDecoder().decode(Uint8Array.from(atob(t.replace(/\s/g, '')), c => c.charCodeAt(0)));
  function dire(m, t = '') { etat = { m, t }; const z = $('#al-sauv'); if (z) z.innerHTML = sauvHtml(); }
  async function synchro(creer) {
    if (!ouvert()) return; if (enCours) { encore = true; return; }
    const s = Donnees.session(), ici = () => ouvert() && Donnees.session() === s, base = `/repos/${Admin.proprietaire()}/${DEPOT}`; enCours = true;
    try {
      if (etat.m === 'ligne' || creer) dire('envoi');
      let r = await Admin.git(base);
      if (r.status === 404) {
        if (!creer) return dire('local');
        r = await Admin.git('/user/repos', { method: 'POST', body: JSON.stringify({ name: DEPOT, description: 'Données privées de CampusDroit', private: true, has_issues: false, has_wiki: false, has_projects: false }) });
      }
      if (!r.ok) throw Error('Ta clé GitHub ne permet pas de créer ou de lire l’espace privé. Il faut une clé avec la case « repo » cochée.');
      const info = await r.json(); if (info.private !== true || String(info.full_name).toLowerCase() !== base.slice(7).toLowerCase()) throw Error('L’espace en ligne n’est pas privé : rien n’a été envoyé.');
      let ok = false;
      for (let i = 0; i < 3 && !ok; i++) {
        const g = await Admin.git(`${base}/contents/${FICHIER}`); let sha, loin = null;
        if (g.ok) { const j = await g.json(); sha = j.sha; try { loin = nettoyer(JSON.parse(D64(j.content)).donnees); } catch { throw Error('La copie en ligne est illisible. Elle n’a pas été remplacée.'); } } else if (g.status !== 404) throw Error('GitHub n’a pas donné la copie en ligne. Réessaie.');
        if (!ici()) return; const local = lire(), tout = loin ? fusion(local, loin) : local;
        if (!meme(local, tout)) { ecrire(() => tout, false); if (!$('#dlg').open && surPage()) App.rendre(); }
        if (loin && meme(loin, tout)) { ok = true; break; }
        const qui = { name: 'CampusDroit', email: Admin.proprietaire() + '@users.noreply.github.com' };
        const p = await Admin.git(`${base}/contents/${FICHIER}`, { method: 'PUT', body: JSON.stringify({ message: 'Mise à jour', content: E64(JSON.stringify({ application: 'CampusDroit', type: 'alternance', donnees: tout })), ...(sha && { sha }), author: qui, committer: qui }) });
        ok = p.ok; if (!ok && p.status !== 409 && p.status !== 422) throw Error('GitHub n’a pas accepté l’enregistrement. Vérifie les droits de la clé.');
      }
      if (!ok) throw Error('Un autre appareil enregistre en même temps. Réessaie dans un instant.');
      dire('ligne', new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }));
    } catch (e) { if (ici()) dire('erreur', e.message); } finally { enCours = false; if (encore) { encore = false; synchro(); } }
  }
  const surPage = () => /^#\/alternance(\/|\?|$)/.test(location.hash);
  window.addEventListener('online', () => { if (surPage()) synchro(); });
  document.addEventListener('visibilitychange', () => { if (!document.hidden && surPage() && etat.m !== 'local') synchro(); });

  /* ---------- Calculs ---------- */
  const auj = () => Donnees.jour(new Date()), ajoute = (j, n) => Donnees.jour(Donnees.plus(new Date(j + 'T12:00'), n)), jolie = j => dateFr(j + 'T12:00', { day: 'numeric', month: 'short', ...(j.slice(0, 4) !== auj().slice(0, 4) && { year: 'numeric' }) });
  const quand = j => { const a = auj(); return j < a ? `En retard, ${jolie(j)}` : j === a ? 'Aujourd’hui' : j === ajoute(a, 1) ? 'Demain' : jolie(j); };
  const rang = t => ['haute', 'normale', 'basse'].indexOf(t.prio), rangE = t => ETAPES.findIndex(e => e[0] === t.etape);
  /* Ordre : ce qui est en retard ou dû dans la semaine, puis la priorité, la date et l’étape. */
  const presse = t => t.echeance && t.echeance <= ajoute(auj(), 7) ? 0 : 1;
  const trier = l => [...l].sort((a, b) => presse(a) - presse(b) || (presse(a) ? 0 : a.echeance.localeCompare(b.echeance)) || rang(a) - rang(b) || (a.echeance || '9').localeCompare(b.echeance || '9') || rangE(a) - rangE(b));
  const aRelancer = d => d.candidatures.filter(c => c.relance && !['refusee', 'acceptee'].includes(c.statut)).sort((a, b) => a.relance.localeCompare(b.relance));
  const cle = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();

  /* ---------- Éléments d’interface ---------- */
  const opts = (l, v) => l.map(([k, t]) => `<option value="${k}" ${k === v ? 'selected' : ''}>${t}</option>`).join('');
  const para = t => esc(t).replace(/\n/g, '<br>'), EXT = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v4.500a1.500 1.500 0 0 1-1.500 1.500h-11A1.500 1.500 0 0 1 4 18.500v-11A1.500 1.500 0 0 1 5.500 6H10"/></svg>';
  const lienExt = (u, t, c = 'btn gris petit') => u.startsWith('#') ? `<a class="${c}" href="${esc(u)}">${t}</a>` : `<a class="${c}" href="${esc(u)}" target="_blank" rel="noopener noreferrer">${t}${EXT}<span class="sr"> (nouvel onglet)</span></a>`;
  const fin = (k, id, suppr) => `<div class="actions"><button class="btn">Enregistrer</button><button type="button" class="btn gris" data-a="fermer">Annuler</button>${id ? `<button type="button" class="btn danger" data-a="al-suppr" data-k="${k}" data-id="${id}">${suppr}</button>` : ''}</div>`;
  const RUB = [['', 'Vue d’ensemble', 'accueil'], ['feuille', 'Ma feuille de route', 'methode'], ['candidatures', 'Mes candidatures', 'cas'], ['ressources', 'Mes ressources', 'livre']];
  const onglets = id => `<nav class="al-ong" aria-label="Rubriques de l’espace Alternance">${RUB.map(([k, t, i]) => `<a href="#/alternance${k ? '/' + k : ''}" ${k === (id || '') ? 'aria-current="page"' : ''}>${ic(i)}<span>${t}</span></a>`).join('')}</nav>`;

  function sauvHtml() {
    const { m, t } = etat;
    return (m === 'ligne' ? `<p>Enregistré sur cet appareil et dans ton espace en ligne privé (${t}). Tu retrouves tout sur tes autres appareils, après avoir ouvert l’administration.</p>`
      : m === 'envoi' ? '<p role="status">Enregistrement en ligne…</p>'
      : m === 'erreur' ? `<p class="erreur" role="alert">Tes données sont bien enregistrées sur cet appareil, mais pas en ligne. ${esc(t)}</p><div><button class="btn gris petit" data-a="al-synchro">Réessayer</button></div>`
      : m === 'local' ? '<p>Tes données sont enregistrées <strong>sur cet appareil seulement</strong>. Active la copie en ligne privée pour les retrouver sur tes autres appareils et ne pas les perdre si le navigateur est effacé.</p><div><button class="btn petit" data-a="al-activer">Activer la copie en ligne privée</button></div>'
      : '<p role="status">Vérification de la sauvegarde…</p>');
  }
  const dl = l => `<dl class="al-dl">${l.map(([t, v]) => `<div><dt>${t}</dt><dd>${v ? esc(v) : '<span class="al-gris">À compléter</span>'}</dd></div>`).join('')}</dl>`;

  /* ---------- A. Vue d’ensemble ---------- */
  function ensemble(d) {
    const p = d.profil, env = d.candidatures.filter(c => c.statut !== 'preparer').length, faites = d.taches.filter(t => t.fait).length, tot = d.taches.length, pct = tot ? Math.round(faites / tot * 100) : 0;
    const reste = trier(d.taches.filter(t => !t.fait)), rel = aRelancer(d), urg = rel.find(c => c.relance <= auj()), t0 = reste[0];
    const ech = [...reste.filter(t => t.echeance).map(t => [t.echeance, t.titre, 'Tâche', '#/alternance/feuille']), ...rel.map(c => [c.relance, 'Relancer ' + c.entreprise, 'Candidature', '#/alternance/candidatures'])].sort((a, b) => a[0].localeCompare(b[0])).slice(0, 5);
    const tags = (t, l) => l.length ? `<div><h3>${t}</h3><div class="tags">${l.map(x => `<span class="tag">${esc(x)}</span>`).join('')}</div></div>` : '';
    return `<section class="carte al-obj"><div class="al-tete"><div><p class="al-sur">Mon objectif</p><h2>${esc(p.objectif) || 'Définis ton objectif'}</h2></div><button class="btn gris petit" data-a="al-profil">Modifier</button></div>
      ${dl([['Formation', p.formation], ['Établissement', p.etablissement], ['Rentrée', p.rentree], ['Rythme', p.rythme]])}
      ${p.zones.length + p.domaines.length + p.cibles.length ? `<details class="al-crit"><summary>Mes critères de recherche</summary><div class="form">${tags('Zones géographiques', p.zones)}${tags('Domaines d’intérêt', p.domaines)}${tags('Structures à cibler', p.cibles)}</div></details>` : ''}</section>
      <div class="al-chif"><a class="carte" href="#/alternance/candidatures"><strong>${env}</strong><span>${env > 1 ? 'candidatures envoyées' : 'candidature envoyée'}</span></a><a class="carte" href="#/alternance/candidatures?vue=entreprises"><strong>${d.entreprises.length}</strong><span>${d.entreprises.length > 1 ? 'entreprises suivies' : 'entreprise suivie'}</span></a><a class="carte" href="#/alternance/feuille"><strong>${faites} sur ${tot}</strong><span>${faites > 1 ? 'tâches terminées' : 'tâche terminée'}</span><i class="al-barre" role="img" aria-label="${pct} % des tâches terminées"><b style="width:${pct}%"></b></i></a></div>
      <div class="deux al-deux"><section class="carte"><p class="al-sur">Prochaine action prioritaire</p>${urg ? `<h2>Relancer ${esc(urg.entreprise)}</h2><p class="al-meta">${esc(urg.poste)}${urg.poste ? ' · ' : ''}${quand(urg.relance)}</p><div class="actions"><button class="btn" data-a="al-cand" data-id="${urg.id}">Ouvrir la candidature</button></div>`
        : t0 ? `<h2>${esc(t0.titre)}</h2><p class="al-meta">${nom(ETAPES, t0.etape)}${t0.echeance ? ' · ' + quand(t0.echeance) : ''}</p>${t0.notes ? `<p>${para(t0.notes)}</p>` : ''}<div class="actions"><button class="btn" data-a="al-fait" data-id="${t0.id}">Marquer comme terminée</button><button class="btn gris" data-a="al-reporter" data-id="${t0.id}">Reporter</button></div>` : '<h2>Tout est à jour</h2><p class="al-meta">Aucune tâche en attente.</p>'}
        ${reste.length > (urg ? 0 : 1) ? `<h3>Ensuite</h3><ul class="al-suite">${reste.slice(urg ? 0 : 1, urg ? 3 : 4).map(t => `<li><a href="#/alternance/feuille">${esc(t.titre)}</a></li>`).join('')}</ul>` : ''}</section>
      <section class="carte"><p class="al-sur">Prochaines échéances</p>${ech.length ? `<ul class="al-ech">${ech.map(([j, t, k, h]) => `<li><a href="${h}"><span class="${j < auj() ? 'al-ret' : ''}">${quand(j)}</span><strong>${esc(t)}</strong><small>${k}</small></a></li>`).join('')}</ul>` : '<p class="al-meta">Aucune date pour l’instant. Ajoute une échéance à une tâche ou une date de relance à une candidature.</p>'}</section></div>
      <section class="carte al-sauv"><h2>Sauvegarde</h2><div id="al-sauv" class="form">${sauvHtml()}</div><div class="actions"><button class="btn gris petit" data-a="al-exporter">Télécharger une copie</button><label class="btn gris petit btn-fichier">Importer un fichier<input type="file" class="sr" accept=".json,application/json" data-al-import></label></div></section>`;
  }

  /* ---------- B. Feuille de route ---------- */
  function feuille(d, q) {
    const v = q.get('voir') || '', L1 = d.taches.filter(t => v === 'finies' ? t.fait : v === 'toutes' ? true : !t.fait), n = d.taches.filter(t => !t.fait).length;
    const chip = (k, t) => `<a class="chip" href="#/alternance/feuille${k ? '?voir=' + k : ''}" ${k === v ? 'aria-current="true"' : ''}>${t}</a>`;
    return `<div class="filtres">${chip('', `À faire (${n})`)}${chip('finies', `Terminées (${d.taches.length - n})`)}${chip('toutes', 'Toutes')}<button class="btn al-droite" data-a="al-tache">${ic('plus')}Ajouter une tâche</button></div>` +
      ETAPES.map(([k, t], i) => {
        const tous = d.taches.filter(x => x.etape === k), l = trier(L1.filter(x => x.etape === k)).sort((a, b) => !!a.fait - !!b.fait);
        return `<section class="carte al-etape"><div class="al-tete"><h2>${i + 1}. ${t}</h2><span class="al-gris">${tous.length ? `${tous.filter(x => x.fait).length} sur ${tous.length}` : ''}</span><button class="btn gris petit" data-a="al-tache" data-etape="${k}" aria-label="Ajouter une tâche dans ${t}">Ajouter</button></div>
          ${l.length ? `<ul>${l.map(x => `<li class="al-t ${x.fait ? 'ok' : ''}"><label><input type="checkbox" data-al-fait="${x.id}" ${x.fait ? 'checked' : ''}><span><strong>${esc(x.titre)}</strong>${x.prio === 'haute' && !x.fait ? ' <span class="tag o">Prioritaire</span>' : x.prio === 'basse' && !x.fait ? ' <span class="tag">Priorité basse</span>' : ''}${x.echeance ? `<small class="${!x.fait && x.echeance < auj() ? 'al-ret' : ''}">${x.fait ? jolie(x.echeance) : quand(x.echeance)}</small>` : ''}${x.notes ? `<span class="al-n">${para(x.notes)}</span>` : ''}</span></label><div class="actions">${x.fait ? '' : `<button class="btn gris petit" data-a="al-reporter" data-id="${x.id}" aria-label="Reporter : ${esc(x.titre)}">Reporter</button>`}<button class="btn gris petit" data-a="al-tache" data-id="${x.id}" aria-label="Modifier : ${esc(x.titre)}">Modifier</button></div></li>`).join('')}</ul>` : `<p class="al-meta">${tous.length && !v ? 'Étape terminée.' : 'Aucune tâche ici.'}</p>`}</section>`;
      }).join('');
  }

  /* ---------- C. Candidatures et entreprises ---------- */
  function candidatures(d, q) {
    const ent = q.get('vue') === 'entreprises', s = nom(STATUTS, q.get('statut')) ? q.get('statut') : '';
    const tete = `<div class="filtres"><a class="chip" href="#/alternance/candidatures" ${ent ? '' : 'aria-current="true"'}>Candidatures (${d.candidatures.length})</a><a class="chip" href="#/alternance/candidatures?vue=entreprises" ${ent ? 'aria-current="true"' : ''}>Entreprises et cabinets (${d.entreprises.length})</a>${ent ? '' : `<select class="sel" data-filtre="statut" aria-label="Filtrer par statut"><option value="">Tous les statuts</option>${opts(STATUTS, s)}</select>`}<button class="btn al-droite" data-a="${ent ? 'al-ent' : 'al-cand'}">${ic('plus')}${ent ? 'Ajouter une structure' : 'Ajouter une candidature'}</button></div>`;
    if (ent) return tete + (d.entreprises.length ? `<div class="grille">${[...d.entreprises].sort((a, b) => a.nom.localeCompare(b.nom, 'fr')).map(e => { const n = d.candidatures.filter(c => cle(c.entreprise) === cle(e.nom)).length; return `<article class="carte tuile"><h3>${esc(e.nom)}</h3>${e.secteur || e.ville ? `<p>${[e.secteur, e.ville].filter(Boolean).map(esc).join(' · ')}</p>` : ''}${e.notes ? `<p class="al-n">${para(e.notes)}</p>` : ''}<p>${n ? pluriel(n, 'candidature') : 'Pas encore de candidature'}</p><div class="actions al-bas">${e.lien ? lienExt(e.lien, 'Recrutement') : ''}<button class="btn gris petit" data-a="al-cand" data-ent="${e.id}">Candidater</button><button class="btn gris petit" data-a="al-ent" data-id="${e.id}" aria-label="Modifier ${esc(e.nom)}">Modifier</button></div></article>`; }).join('')}</div>`
      : vide('Aucune structure suivie', 'Enregistre les entreprises et cabinets qui t’intéressent, même sans offre publiée.', '<button class="btn" data-a="al-ent">Ajouter une structure</button>'));
    const l = d.candidatures.filter(c => !s || c.statut === s).sort((a, b) => STATUTS.findIndex(x => x[0] === a.statut) - STATUTS.findIndex(x => x[0] === b.statut) || (b.date || '').localeCompare(a.date || '') || a.entreprise.localeCompare(b.entreprise, 'fr'));
    if (!l.length) return tete + (d.candidatures.length ? vide('Aucune candidature avec ce statut', 'Choisis un autre statut pour voir les autres.', '<a class="btn" href="#/alternance/candidatures">Toutes les candidatures</a>') : vide('Aucune candidature pour l’instant', 'Ajoute la première dès que tu repères une offre, même si elle reste à préparer.', '<button class="btn" data-a="al-cand">Ajouter une candidature</button>'));
    return tete + `<div class="al-liste">${l.map(c => `<article class="carte al-c"><div class="al-c1"><h3>${esc(c.entreprise)}</h3>${c.poste ? `<p>${esc(c.poste)}</p>` : ''}</div>
      <select class="sel al-s s-${c.statut}" data-al-statut="${c.id}" aria-label="Statut de la candidature ${esc(c.entreprise)}">${opts(STATUTS, c.statut)}</select>
      <div class="al-c2"><span>${c.date ? 'Envoyée le ' + jolie(c.date) : 'Pas encore envoyée'}</span>${c.relance ? `<span class="${c.relance < auj() && !['refusee', 'acceptee'].includes(c.statut) ? 'al-ret' : ''}">Relance : ${jolie(c.relance)}</span>` : ''}</div>
      <div class="actions">${c.lien ? lienExt(c.lien, 'Offre') : ''}<button class="btn gris petit" data-a="al-cand" data-id="${c.id}" aria-label="Modifier la candidature ${esc(c.entreprise)}">Modifier</button></div>
      ${c.notes || c.docs.length ? `<div class="al-c3">${c.notes ? `<p class="al-n">${para(c.notes)}</p>` : ''}${c.docs.length ? `<div class="actions">${c.docs.map(x => lienExt(x.u, esc(x.t || 'Document'), 'al-doc')).join('')}</div>` : ''}</div>` : ''}</article>`).join('')}</div>`;
  }

  /* ---------- D. Ressources ---------- */
  function ressources(d) {
    return CATS.map(([k, t]) => { const l = d.liens.filter(x => x.cat === k && x.url);
      return `<section class="al-cat"><div class="al-tete"><h2>${t}</h2><button class="btn gris petit al-blanc" data-a="al-lien" data-cat="${k}" aria-label="Ajouter un raccourci dans ${t}">Ajouter un raccourci</button></div>
        ${l.length ? `<div class="al-liens">${l.map(x => `<div class="carte al-l"><a href="${esc(x.url)}" target="_blank" rel="noopener noreferrer"><b class="pic" aria-hidden="true">${esc((x.nom[0] || '?').toUpperCase())}</b><span><strong>${esc(x.nom)}</strong><small>${esc(x.desc || new URL(x.url).hostname.replace(/^www\./, ''))}</small><span class="sr"> (nouvel onglet)</span></span>${EXT}</a><button data-a="al-lien" data-id="${x.id}" aria-label="Modifier le raccourci ${esc(x.nom)}">Modifier</button></div>`).join('')}</div>` : k === 'conseils' ? '' : '<p class="al-meta">Aucun raccourci ici.</p>'}
        ${k === 'conseils' ? `<div class="al-guides">${GUIDES.map(([a, b, c]) => `<details class="carte"><summary><strong>${a}</strong><span>${b}</span></summary><div class="rich">${c}</div></details>`).join('')}</div>` : ''}</section>`; }).join('');
  }

  function vue(id, q) {
    if (!Donnees.compte()?.admin) return Vues.perdu(); // pour les étudiants, cette page n’existe pas
    if (!Admin.ouvert()) return Admin.porte('Alternance', 'Ton espace personnel. Il s’ouvre avec ton mot de passe.');
    if (id && !RUB.some(r => r[0] === id)) return Vues.perdu();
    if (!Donnees.data().alternance) try { ecrire(() => depart(), false); } catch (e) { toast(e.message); }
    if (pour !== Donnees.session()) { pour = Donnees.session(); etat = { m: 'attente' }; vuLe = 0; }
    if (Date.now() - vuLe > 6e4) { vuLe = Date.now(); setTimeout(() => synchro()); } // reprend ce qui a changé sur un autre appareil
    const d = lire();
    return `<div class="al">${titre('Alternance', 'Ton espace personnel de recherche. Personne d’autre n’y a accès.')}${onglets(id)}${id === 'feuille' ? feuille(d, q) : id === 'candidatures' ? candidatures(d, q) : id === 'ressources' ? ressources(d) : ensemble(d)}</div>`;
  }

  /* ---------- Fenêtres de saisie ---------- */
  const champ = (t, n, v, a = '') => `<label class="champ">${t}<input name="${n}" value="${esc(v || '')}" ${a}></label>`, zone = (t, n, v, a = 'rows="3" maxlength="3000"', s = '') => `<label class="champ">${t}<textarea name="${n}" ${a}>${esc(v || '')}</textarea>${s && `<small>${s}</small>`}</label>`, choix = (t, n, l, v) => `<label class="champ">${t}<select name="${n}">${opts(l, v)}</select></label>`;
  const boite = (f, id, t, h) => dialogue(`<form class="form" data-f="${f}" data-id="${id || ''}"><h2 style="margin:0">${t}</h2>${h}</form>`);
  const trouve = (k, b) => lire()[k].find(x => x.id === b.dataset.id);
  const docLigne = (x = {}) => `<div class="al-dl1"><input name="dt" maxlength="100" placeholder="Nom (CV, lettre…)" aria-label="Nom du document" value="${esc(x.t || '')}"><input name="du" maxlength="1000" placeholder="Lien" aria-label="Lien du document" value="${esc(x.u || '')}" inputmode="url"><button type="button" data-a="al-doc-x" aria-label="Retirer ce document">${ic('fermer')}</button></div>`;
  const fini = t => { $('#dlg').close(); App.rendre(); toast(t); };
  const requis = (v, m) => { v = v.replace(/\s+/g, ' ').trim(); if (!v) throw Error(m); return v; };
  const lienSaisi = v => { const u = adresse(v); if (v.trim() && !u) throw Error('Ce lien n’est pas valide. Il doit ressembler à https://exemple.fr'); return u; };
  const basculer = (id, on) => { try { poser('taches', id, { fait: on ? Date.now() : 0 }); } catch (e) { toast(e.message); } App.rendre(); };
  const A = {
    'al-profil'() {
      const p = lire().profil, li = (t, n) => zone(t, n, p[n].join('\n'), 'rows="4" maxlength="3000"', 'Un élément par ligne.');
      boite('al-profil', '', 'Mon objectif et mes critères', champ('Objectif', 'objectif', p.objectif, 'maxlength="200"') + champ('Formation recherchée', 'formation', p.formation, 'maxlength="120"') + champ('Université ou établissement', 'etablissement', p.etablissement, 'maxlength="160"') + `<div class="duo">${champ('Rentrée', 'rentree', p.rentree, 'maxlength="60"')}${champ('Rythme', 'rythme', p.rythme, 'maxlength="120"')}</div>` + li('Zones géographiques', 'zones') + li('Domaines d’intérêt', 'domaines') + li('Structures à cibler', 'cibles') + fin());
    },
    'al-tache'(b) {
      const t = b.dataset.id ? trouve('taches', b) : { etape: b.dataset.etape || 'prep', prio: 'normale' }; if (!t) return App.rendre();
      boite('al-tache', t.id, t.id ? 'Modifier la tâche' : 'Ajouter une tâche', champ('Tâche', 'titre', t.titre, 'required maxlength="160"') + choix('Étape', 'etape', ETAPES, t.etape) + `<div class="duo">${champ('Échéance', 'echeance', t.echeance, 'type="date"')}${choix('Priorité', 'prio', PRIOS, t.prio)}</div>` + zone('Notes', 'notes', t.notes) + fin('taches', t.id, 'Supprimer'));
    },
    'al-fait'(b) { basculer(b.dataset.id, true); toast('Tâche terminée'); },
    'al-reporter'(b) {
      const t = trouve('taches', b); if (!t) return App.rendre(); const base = t.echeance > auj() ? t.echeance : auj();
      boite('al-reporter', t.id, 'Reporter la tâche', `<p>${esc(t.titre)}</p><div class="actions">${[[3, '3 jours'], [7, '1 semaine'], [14, '2 semaines']].map(([n, x]) => `<button type="button" class="btn gris petit" data-a="al-dans" data-j="${ajoute(base, n)}">+ ${x}</button>`).join('')}</div>${champ('Nouvelle échéance', 'echeance', ajoute(base, 7), 'type="date" required')}` + fin());
    },
    'al-dans'(b) { b.closest('form').echeance.value = b.dataset.j; },
    'al-cand'(b) {
      const d = lire(), e = b.dataset.ent && d.entreprises.find(x => x.id === b.dataset.ent), c = b.dataset.id ? trouve('candidatures', b) : { entreprise: e?.nom, lien: e?.lien, statut: 'preparer', docs: [] }; if (!c) return App.rendre();
      const docs = Docs.liste();
      boite('al-cand', c.id, c.id ? 'Modifier la candidature' : 'Ajouter une candidature', `<label class="champ">Entreprise ou cabinet<input name="entreprise" list="al-noms" required maxlength="120" autocomplete="off" value="${esc(c.entreprise || '')}"></label><datalist id="al-noms">${d.entreprises.map(x => `<option value="${esc(x.nom)}">`).join('')}</datalist>` + champ('Intitulé du poste', 'poste', c.poste, 'maxlength="160"') + champ('Lien vers l’offre ou la page de recrutement', 'lien', c.lien, 'maxlength="1000" inputmode="url" placeholder="https://"') + choix('Statut', 'statut', STATUTS, c.statut) + `<div class="duo">${champ('Date de candidature', 'date', c.date, 'type="date"')}${champ('Date de relance', 'relance', c.relance, 'type="date"')}</div>` + zone('Notes personnelles', 'notes', c.notes, 'rows="4" maxlength="5000"') +
        `<div class="champ" role="group" aria-label="Documents associés">Documents associés<div class="al-docs">${c.docs.map(docLigne).join('')}</div><div class="actions"><button type="button" class="btn gris petit" data-a="al-doc">Ajouter un lien</button>${docs.length ? `<select class="sel" data-al-doc aria-label="Associer un document déjà importé"><option value="">Document déjà importé…</option>${docs.map(x => `<option value="${esc(x.id)}">${esc(x.titre)}</option>`).join('')}</select>` : ''}</div><small>Lien vers un fichier en ligne (Drive, iCloud…)${docs.length ? ', ou document importé dans CampusDroit sur cet appareil' : ''}.</small></div>` + fin('candidatures', c.id, 'Supprimer'));
    },
    'al-doc'(b) { const z = b.closest('form').querySelector('.al-docs'); if (z.children.length >= 10) return toast('Dix documents au maximum.'); z.insertAdjacentHTML('beforeend', docLigne()); z.lastElementChild.querySelector('input').focus(); },
    'al-doc-x'(b) { b.parentElement.remove(); },
    'al-ent'(b) {
      const e = b.dataset.id ? trouve('entreprises', b) : {}; if (!e) return App.rendre();
      boite('al-ent', e.id, e.id ? 'Modifier la structure' : 'Ajouter une entreprise ou un cabinet', champ('Nom', 'nom', e.nom, 'required maxlength="120"') + `<div class="duo">${champ('Secteur ou spécialité', 'secteur', e.secteur, 'maxlength="120"')}${champ('Ville', 'ville', e.ville, 'maxlength="120"')}</div>` + champ('Page de recrutement', 'lien', e.lien, 'maxlength="1000" inputmode="url" placeholder="https://"') + zone('Notes', 'notes', e.notes) + fin('entreprises', e.id, 'Supprimer'));
    },
    'al-lien'(b) {
      const x = b.dataset.id ? trouve('liens', b) : { cat: b.dataset.cat }; if (!x) return App.rendre();
      boite('al-lien', x.id, x.id ? 'Modifier le raccourci' : 'Ajouter un raccourci', champ('Nom', 'nom', x.nom, 'required maxlength="80"') + champ('Adresse du site', 'url', x.url, 'required maxlength="1000" inputmode="url" placeholder="https://"') + champ('Description (facultatif)', 'desc', x.desc, 'maxlength="140"') + choix('Catégorie', 'cat', CATS, x.cat) + fin('liens', x.id, 'Supprimer'));
    },
    'al-suppr'(b) { const { k, id } = b.dataset, x = lire()[k].find(y => y.id === id); if (!x) return fini('Déjà supprimé'); dialogue(`<h2>Supprimer « ${esc(x.titre || x.entreprise || x.nom)} » ?</h2><p>C’est définitif.${k === 'entreprises' ? ' Les candidatures liées sont conservées.' : ''}</p><div class="actions" style="margin-top:20px"><button class="btn danger" data-a="al-suppr-oui" data-k="${k}" data-id="${id}">Supprimer</button><button class="btn gris" data-a="fermer">Annuler</button></div>`); },
    'al-suppr-oui'(b) { try { retirer(b.dataset.k, b.dataset.id); fini('Supprimé'); } catch (e) { toast(e.message); } },
    'al-synchro'() { synchro(); },
    'al-activer'() { dialogue('<h2>Activer la copie en ligne privée ?</h2><p>Un espace de stockage <strong>privé</strong> sera créé dans le compte GitHub du site, avec ta clé d’administration. Il est séparé du site public : seules les personnes qui ont accès à ce compte GitHub peuvent le lire.</p><div class="actions" style="margin-top:20px"><button class="btn" data-a="al-activer-oui">Activer</button><button class="btn gris" data-a="fermer">Pas maintenant</button></div>'); },
    'al-activer-oui'() { $('#dlg').close(); synchro(true); },
    'al-exporter'() { Fichier.enregistrer(new Blob([JSON.stringify({ application: 'CampusDroit', type: 'alternance', date: new Date().toISOString(), donnees: lire() }, null, 1)], { type: 'application/json' }), `alternance-${auj()}.json`, 'Copie de mon espace Alternance'); },
  };
  const F = {
    'al-profil'(v) { const li = x => x.split('\n').map(y => y.trim()).filter(Boolean); ecrire(d => { d.profil = { ...v, zones: li(v.zones), domaines: li(v.domaines), cibles: li(v.cibles), maj: date1(d.profil) }; }); fini('Objectif enregistré'); },
    'al-tache'(v, f) { poser('taches', f.dataset.id, { ...v, titre: requis(v.titre, 'Indique la tâche à faire.') }); fini('Tâche enregistrée'); },
    'al-reporter'(v, f) { if (!dateOk(v.echeance)) throw Error('Choisis une date.'); poser('taches', f.dataset.id, { echeance: v.echeance }); fini('Tâche reportée au ' + jolie(v.echeance)); },
    'al-cand'(v, f) {
      const fd = new FormData(f), t = fd.getAll('dt'), docs = fd.getAll('du').map((u, i) => { if (!u.trim()) { if (t[i].trim()) throw Error(`Ajoute le lien du document « ${t[i].trim()} », ou retire-le.`); return null; } return { t: t[i].trim(), u: lienSaisi(u) }; }).filter(Boolean);
      if (v.date && v.relance && v.relance < v.date) throw Error('La date de relance doit être après la date de candidature.');
      poser('candidatures', f.dataset.id, { entreprise: requis(v.entreprise, 'Indique l’entreprise ou le cabinet.'), poste: v.poste.trim(), lien: lienSaisi(v.lien), statut: v.statut, date: v.date, relance: v.relance, notes: v.notes.trim(), docs }); fini('Candidature enregistrée');
    },
    'al-ent'(v, f) {
      const n = requis(v.nom, 'Indique le nom de la structure.'); if (lire().entreprises.some(e => e.id !== f.dataset.id && cle(e.nom) === cle(n))) throw Error('Cette structure est déjà dans ta liste.');
      poser('entreprises', f.dataset.id, { nom: n, secteur: v.secteur.trim(), ville: v.ville.trim(), lien: lienSaisi(v.lien), notes: v.notes.trim() }); fini('Structure enregistrée');
    },
    'al-lien'(v, f) { const n = requis(v.nom, 'Indique le nom du site.'), url = lienSaisi(v.url); if (!/^https?:/.test(url)) throw Error('Indique une adresse qui commence par https://'); poser('liens', f.dataset.id, { nom: n, url, desc: v.desc.trim(), cat: v.cat }); fini('Raccourci enregistré'); },
  };
  document.addEventListener('change', async e => {
    const t = e.target, x = t.dataset; if (!x) return;
    if (x.alFait) { basculer(x.alFait, t.checked); $(`[data-al-fait="${x.alFait}"]`)?.focus({ preventScroll: true }); }
    if (x.alStatut) {
      const c = lire().candidatures.find(y => y.id === x.alStatut), dater = c && t.value === 'envoyee' && !c.date;
      try { if (c) poser('candidatures', c.id, { statut: t.value, ...(dater && { date: auj() }) }); toast(dater ? 'Statut enregistré, envoyée aujourd’hui' : 'Statut enregistré'); } catch (err) { toast(err.message); } App.rendre();
    }
    if ('alDoc' in x && t.value) { const z = t.closest('form').querySelector('.al-docs'), o = Docs.liste().find(y => y.id === t.value); if (o && z.children.length < 10) z.insertAdjacentHTML('beforeend', docLigne({ t: o.titre, u: '#/document/' + o.id })); t.value = ''; }
    if ('alImport' in x && t.files[0]) {
      try { const o = JSON.parse(await t.files[0].text()); if (o?.application !== 'CampusDroit' || o.type !== 'alternance' || !objet(o.donnees)) throw 0; ecrire(d => fusion(d, o.donnees)); App.rendre(); toast('Fichier importé et réuni avec tes données'); }
      catch (err) { toast(err instanceof Error && !(err instanceof SyntaxError) ? err.message : 'Ce fichier n’est pas une copie de l’espace Alternance.'); }
      t.value = '';
    }
  });
  return { vue, A, F, fusion, nettoyer };
})();
Vues.alternance = (id, q) => Alternance.vue(id, q);
