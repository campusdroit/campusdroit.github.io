/* Navigation, cadre de l'application et actions de l'utilisateur. */
/* Contenu d’exercice réaffiché (question suivante, carte retournée) : abréviations écrites en entier (js/abrev.js). */
function remplirExo(sel, html) { const z = $(sel); z.innerHTML = html; Abrev.developper(z); if (sel === '#qcm') App.minuterQcm(); }
function toast(t) { const d = document.createElement('div'); d.textContent = t; $('#toasts').append(d); setTimeout(() => d.remove(), 4500); }
const App = (() => {
  /* Menu : quatre grands usages, repliables. [icône, adresse, intitulé] ; l’adresse sert aussi de repère de rubrique active. */
  const GROUPES = [
    ['', [['accueil', '', 'Tableau de bord']]],
    ['Réviser', [['matieres', 'matieres', 'Matières'], ['fiches', 'fiches', 'Fiches'], ['exercices', 'exercices', 'Exercices'], ['rythme', 'revisions', 'Révisions']]],
    ['Ressources', [['commentaire', 'jurisprudence', 'Jurisprudence'], ['journal', 'veille', 'Veille juridique'], ['video', 'videotheque', 'Vidéothèque'], ['livre', 'lexique', 'Lexique'], ['methode', 'methodes', 'Méthodologie'], ['balance', 'sources', 'Sources officielles']]],
    ['Mon travail', [['plus', 'mes-cours', 'Mes fiches'], ['livre', 'carnet', 'Mon carnet'], ['espace', 'espace', 'Espace de travail']]],
    ['Organisation', [['planning', 'planning', 'Planning'], ['minuteur', 'minuteur', 'Minuteur'], ['performances', 'performances', 'Performances']]],
  ];
  const NAV = [...GROUPES.flatMap(g => g[1]), ['parametres', 'parametres', 'Paramètres']], cleNav = h => h || 'accueil';
  const PARENT = { document: 'mes-cours', arret: 'jurisprudence', redaction: 'mes-cours', methode: 'methodes', explication: 'mes-cours', interrogation: 'matieres', parcours: 'parametres', aide: 'parametres', guide: 'parametres', confidentialite: 'parametres', soutenir: 'parametres', 'mentions-legales': 'parametres', cgu: 'parametres', admin: 'parametres', alternance: 'parametres', matiere: 'matieres', fiche: 'fiches', exercice: 'exercices', examen: 'exercices', carte: 'matieres', memo: 'matieres' };
  const MENU = 'campusdroit:menu', groupesOuverts = () => { try { return JSON.parse(localStorage.getItem(MENU)) || { Réviser: 1 }; } catch { return { Réviser: 1 }; } };
  const lienNav = ([i, h, t], fermer) => `<a href="#/${h}" data-nav="${cleNav(h)}" ${fermer ? 'data-a="fermer"' : ''}>${ic(i)}${t}</a>`;
  function menuLateral() {
    const o = groupesOuverts(), { p } = route(), actif = PARENT[p] || p;
    return GROUPES.map(([g, l]) => { if (!g) return l.map(x => lienNav(x)).join(''); const ouvert = !!o[g] || l.some(x => cleNav(x[1]) === actif);
      return `<div class="ng"><button class="ng-t" data-a="groupe" data-g="${g}" aria-expanded="${ouvert}">${g}${ic('bas')}</button><div class="ng-l" ${ouvert ? '' : 'hidden'}>${l.map(x => lienNav(x)).join('')}</div></div>`; }).join('');
  }
  let porte = 'connexion', dernierHash = null;
  const route = () => { const [ch, q] = location.hash.replace(/^#\/?/, '').split('?'), [p, id] = ch.split('/'); return { p: p || 'accueil', id, q: new URLSearchParams(q) }; };
  const ex = () => CD.exercices.find(e => e.id === route().id), fi = () => CD.fiches.find(f => f.id === route().id);
  const sansAccent = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’]/g, "'").toLowerCase();

  function notifs() {
    const D = Donnees.data(), j = Donnees.jour(new Date()), l = [], dans = Donnees.jour(Donnees.plus(new Date(), 14));
    D.agenda.filter(e => e.type === 'examen' && e.date >= j && e.date <= dans).sort((a, b) => a.date.localeCompare(b.date)).forEach(e => l.push([e.titre, 'Le ' + dateFr(e.date + 'T12:00', { weekday: 'long', day: 'numeric', month: 'long' }), '#/planning']));
    const n = evtsDu(j).length; if (n) l.push([`${pluriel(n, 'événement')} aujourd’hui`, 'Voir le planning', '#/planning']);
    const rv = Progres.resumeAccueil(); if (rv) l.push(rv); // inclut les fiches marquées « À revoir »
    const r = rv ? 0 : CD.fiches.filter(f => D.fiches[f.id]?.statut === 'revoir').length; if (r) l.push([`${pluriel(r, 'fiche')} à revoir`, 'Reprendre maintenant', '#/fiches?statut=revoir']);
    const vj = Veille.aSignaler(); if (vj) l.push(vj);
    if (Donnees.serie() && Donnees.total(new Date()) < 60) l.push(['Ta série continue ?', 'Révise au moins une minute aujourd’hui', prochainPas()]);
    return l;
  }
  const cleNotifs = l => Donnees.jour(new Date()) + JSON.stringify(l);

  function cadre() {
    const c = Donnees.compte(), l = notifs(), neuf = l.length && Donnees.data().notifsVues !== cleNotifs(l);
    return `<a class="saut" href="#vue" data-ancre="vue">Aller au contenu</a><div class="app"><aside class="cote"><a class="logo" href="#/" data-a="logo"><img src="img/logo.svg" alt="">CampusDroit</a><nav class="nav" aria-label="Navigation principale">${menuLateral()}</nav><nav class="nav nav-pied" aria-label="Réglages">${lienNav(NAV[NAV.length - 1])}</nav></aside>
      <div><header class="haut">${route().p !== 'accueil' || Nav.peut() ? `<button class="puce nav-retour" data-a="nav-retour" aria-label="Retour à l’écran précédent" data-bulle="Retour">${ic('gauche')}</button>` : ''}<a class="logo tete-m" href="#/" data-a="logo" aria-label="CampusDroit, tableau de bord"><img src="img/logo.svg" alt=""><span>CampusDroit</span></a><div class="rech" role="search"><label>${ic('recherche')}<span class="sr">Rechercher</span><input id="rech" type="search" placeholder="Rechercher une fiche, un exercice…" autocomplete="off"><kbd>${/Mac|iP/.test(navigator.platform) ? '⌘ K' : 'Ctrl K'}</kbd></label><div class="res" hidden></div></div>
        ${route().p !== 'accueil' ? `<button class="puce es-ajout" data-es="ajouter" aria-label="Ouvrir dans l’espace de travail" data-bulle="Ouvrir à côté, dans l’espace de travail">${ic('espace')}</button>` : ''}<a class="puce" href="#/minuteur">${ic('minuteur')}<span data-mn="temps"></span></a><button class="cloche ${neuf ? 'neuf' : ''}" data-a="menu" data-v="notifs" aria-label="Notifications" aria-expanded="false">${ic('cloche')}</button>
        <button class="profil" data-a="menu" data-v="profil" aria-label="Mon compte" aria-expanded="false"><b class="avatar">${esc((c.prenom[0] || '') + (c.nom[0] || '')).toUpperCase()}</b><span>${esc(c.prenom)} ${esc(c.nom)}<small>${c.admin ? 'Administration' : Parcours.actuel() ? 'Parcours ' + esc(Parcours.actuel().nom) : 'M1 Droit des affaires'}</small></span>${ic('bas')}</button>
        <div class="menu" id="m-notifs" hidden>${l.map(([t, s, h]) => `<a href="${h}">${esc(t)}<small>${esc(s)}</small></a>`).join('') || '<p>Rien à signaler.</p>'}</div><div class="menu" id="m-profil" hidden>${Vues.sectionsReglages().map(([k, t]) => `<a href="#/parametres${k ? '/' + k : ''}">${t}</a>`).join('')}${c.admin ? '<a href="#/admin">Administration</a><a href="#/alternance">Alternance</a>' : ''}<button data-a="sortir">${c.demo ? 'Quitter la démo' : 'Se déconnecter'}</button></div></header>
      ${Admin.bandeau(route().p)}${Modifs.annonce()}${Tuto.rappel(route().p)}${Parcours.rappel(route().p)}${c.demo ? '<div class="demo"><span>Mode démo : statistiques et planning fictifs.</span><button data-a="sortir">Créer mon compte</button></div>' : ''}<main id="vue" tabindex="-1" style="outline:0"></main>${Legal.pied()}</div></div>
      <nav class="bas" aria-label="Navigation mobile">${[['accueil', '', 'Accueil'], ['matieres', 'matieres', 'Matières'], ['fiches', 'fiches', 'Fiches'], ['exercices', 'exercices', 'Exercices']].map(x => lienNav(x)).join('')}<button data-a="plus">${ic('menu')}Plus</button></nav>`;
  }
  function rendre() {
    Plein.suivre(); // le plein écran se ferme quand on change de page
    MatPerso.sync(); // matières personnelles du compte connecté (aucune sans connexion)
    Notifs.planifier(); // met à jour les rappels prévus (connexion, déconnexion, planning, réglages)
    Theme.appliquer(); Assistant.visible(!!Donnees.compte() && !['admin', 'alternance'].includes(route().p)); if (!Donnees.compte()) { Minuteur.contexte(null); const lp = (Legal.PAGES.includes(route().p) || route().p === 'aide' || route().p === 'soutenir' && Soutien.ouvert() || route().p === 'veille') && route().p; document.title = lp ? Legal.titre(lp) + ' · CampusDroit' : 'CampusDroit'; $('#racine').innerHTML = lp ? Legal.seule(lp, route().id, route().q) : Vues.porte(porte); if (lp) scrollTo(0, 0); return; }
    MesCours.charger(); const { p, id, q } = route(), neuf = location.hash !== dernierHash; dernierHash = location.hash;
    $('#racine').innerHTML = cadre();
    const connue = (p === 'accueil' || NAV.some(n => n[1] === p)) || PARENT[p], actif = PARENT[p] || p;
    $$('[data-nav]').forEach(a => a.dataset.nav === actif && a.setAttribute('aria-current', 'page'));
    const f = p === 'fiche' && fi(), e = p === 'exercice' && ex();
    Minuteur.contexte(f || e ? { matiere: (f || e).matiere } : p === 'interrogation' ? { matiere: id } : null);
    if (f) { if (neuf || !Donnees.data().fiches[id]) Donnees.maj(d => { (d.fiches[id] ||= { statut: 'encours' }).vu = Date.now(); }); if (neuf || !Etat.flash) Etat.flash = (neuf && Nav.repris('flash')) || { i: 0, r: false, ok: 0 }; }
    if (e && e.type === 'qcm' && (neuf || !Etat.qcm)) Etat.qcm = (neuf && Nav.repris('qcm')) || { i: 0, rep: [] };
    $('#vue').innerHTML = connue ? Vues[p](id, q) : Vues.perdu();
    if (neuf) { const v = $('#vue'); v.classList.remove('entree'); void v.offsetWidth; v.classList.add('entree'); }
    if (p === 'accueil' || p === 'performances') Vues.remplirAccueil();
    if (f?.cartes?.length) remplirExo('#flash', Vues.flash(f));
    if (e?.type === 'qcm') remplirExo('#qcm', Vues.qcm(e));
    if (f) $$('.prose .rich, .prose .retenir, .prose .refs, .prose .f-alt', $('#vue')).forEach(x => Liens.poser(x, f.matiere));
    if (e) $$('.enonce .rich, #corrige', $('#vue')).forEach(x => Liens.poser(x, e.matiere));
    if (p === 'jurisprudence') viser(q);
    if (p === 'guide' || p === 'parametres') Guide.prechargement();
    if (p === 'guide') Guide.ouvrirFaq();
    $$('[data-rep]').forEach(compterMots);
    Minuteur.afficher(); if (neuf) scrollTo(0, 0);
    Progres.apresRendu(p, id); if (p === 'document') Docs.monter(id); if (p === 'videotheque') Videotheque.monter(id); if (p === 'carte') CarteMentale.monter(id);
    if (['fiche', 'exercice', 'examen'].includes(p)) Abrev.developper();
    Annot.appliquer();
    Cherche.apresRendu(p, q);
    Nav.apres(neuf);
    Tuto.apresRendu();
  }
  const index = () => [...CD.fiches.map(f => [f.titre, 'Fiche, ' + matiere(f.matiere).titre, '#/fiche/' + f.id, Cherche.texte(f)]), ...CD.exercices.map(e => [e.titre, TYPES[e.type].nom + ', ' + matiere(e.matiere).titre, '#/exercice/' + e.id, e.titre + TYPES[e.type].nom + matiere(e.matiere).titre]), ...CD.matieres.map(m => [m.titre, 'Matière, semestre ' + m.semestre, '#/matiere/' + m.id, m.titre]), ...toutesDecisions().map(a => [a.ref, 'Décision, ' + (a.theme || ''), lienJuris(a), a.solution || '']), ...CD.articles.map(a => [a.ref, 'Article', '#/jurisprudence?vue=articles&id=' + a.id, 'article ' + a.n + ' ' + Refs.CODE[a.c][0]]), ...Methodes.recherche(), ...Redaction.recherche(), ...(Donnees.compte() ? Docs.recherche() : []), ...(Donnees.compte() ? Carnet.recherche() : []), ...CD.lexique.map(x => [x.t, 'Lexique', x.fiche ? '#/fiche/' + x.fiche : '#/lexique', x.t]), ...[...NAV, ['', 'aide', 'Aide et avis'], ['', 'parametres/recompenses', 'Mes récompenses et badges']].map(n => [n[2], 'Page', '#/' + n[1], n[2]])];
  function compterMots(t) { const m = $(`[data-mots="${t.dataset.k}"]`), n = t.value.trim().split(/\s+/).filter(Boolean).length; if (m) m.textContent = n ? pluriel(n, 'mot') : ''; }
  function fermerMenus(sauf) { $$('.menu').forEach(m => { if (m !== sauf) m.hidden = true; }); $$('[data-a=menu]').forEach(b => b.setAttribute('aria-expanded', 'false')); }
  function parent() { // rubrique de secours quand il n’y a pas d’écran précédent
    const { p, id } = route(); if (p === 'accueil') return '#/';
    if (id && NAV.some(n => n[1] === p)) return '#/' + p;
    return '#/' + (PARENT[p] ?? '');
  }
  Nav.garder('qcm', () => Etat.qcm); Nav.garder('flash', () => Etat.flash);
  function resultat(e, score) { Donnees.maj(d => { d.resultats.push({ ex: e.id, type: e.type, matiere: e.matiere, score: Math.round(score), date: Date.now() }); }); Progres.resultat(e, score); }
  function erreur(form, t) { form.querySelector('.erreur')?.remove(); const p = document.createElement('p'); p.className = 'erreur'; p.setAttribute('role', 'alert'); p.textContent = t; form.prepend(p); p.scrollIntoView({ block: 'nearest' }); }

  function total() {
      const B = ex().bareme, t = B.reduce((s, x) => s + x.points, 0), p = B.reduce((s, x, i) => s + x.points * (Etat.notes[i] || 0), 0);
      $('#total').textContent = note(p / t * 100); const s = $('[data-a=enregistrer]'); s.dataset.score = p / t * 100; s.disabled = Object.keys(Etat.notes).length < B.length;
  }
  let aImporter = null, aDocs = null;
  const contenuDe = s => [['résultat', s.resultats], ['fiche suivie', s.fiches, 'fiches suivies'], ['copie', s.copies], ['cours importé', s.cours, 'cours importés'], ['fiche rédigée', s.redigees, 'fiches rédigées'], ['cours importé', s.docs, 'cours importés'], ['note personnelle', s.notes, 'notes personnelles'], ['surlignage', s.surlignages], ['terme de glossaire', s.glossaire, 'termes de glossaire'], ['erreur à retravailler', s.fautes, 'erreurs à retravailler'], ['matière personnelle', s.matieres, 'matières personnelles'], ['événement', s.agenda]].filter(x => x[1]).map(([m, n, p]) => pluriel(n, m, p)).concat(s.temps >= 60 ? duree(s.temps) + ' de révision' : []).join(', ') || 'aucune donnée';
  function confirmerImport(date) {
    const q = date && !isNaN(new Date(date)) ? ' du ' + dateFr(date, { day: 'numeric', month: 'long', year: 'numeric' }) : '';
    const ici = Donnees.data(), recent = Donnees.derniereActivite(ici), ancienne = Donnees.derniereActivite(aImporter) < recent - 6e4;
    dialogue(`<h2>Importer cette sauvegarde ?</h2><p>Sauvegarde${q} : ${contenuDe(Donnees.resume(aImporter))}.</p><p style="margin-top:9px">Elle remplacera ce qui est dans ton compte ici : ${contenuDe(Donnees.resume(ici))}.</p>${ancienne ? `<p class="note" style="margin-top:9px"><strong>Attention : cette sauvegarde est plus ancienne que tes données actuelles</strong> (dernière activité ici le ${dateFr(recent, { day: 'numeric', month: 'long', year: 'numeric' })}). Ce que tu as fait depuis serait remplacé.</p>` : ''}<p class="nb" style="text-align:left;margin-top:9px">Une copie de tes données actuelles est gardée : tu pourras annuler cette restauration dans Paramètres, Sauvegarde et transfert.${Docs.liste().length ? ' Les annotations de tes cours importés présentes dans la sauvegarde remplaceront celles de cet appareil.' : ''}</p><div class="actions" style="margin-top:20px"><button class="btn" data-a="importer-oui">Remplacer mes données</button><button class="btn gris" data-a="fermer">Annuler</button></div>`);
  }
  const A = {
    demo() { Donnees.demo(); Etat.jour = 0; location.hash = '#/'; rendre(); },
    porte(b) { porte = b.dataset.v; rendre(); },
    sortir() { const demo = Donnees.compte()?.demo; Minuteur.solder(); $('#dlg').open && $('#dlg').close(); Admin.fermer(); Donnees.deconnecter(); Modifs.appliquer(); Assistant.vider(); Oral.vider(); Explication.vider(); Parcours.vider(); Progres.vider(); Object.assign(Etat, { qcm: null, flash: null, oral: {}, jour: 0, semaine: 0, fq: '' }); porte = demo ? 'inscription' : 'connexion'; history.replaceState(null, '', '#/'); dernierHash = null; rendre(); },
    menu(b) { const m = $('#m-' + b.dataset.v), o = m.hidden; fermerMenus(); m.hidden = !o; b.setAttribute('aria-expanded', o); if (o && b.dataset.v === 'notifs') { Donnees.maj(d => { d.notifsVues = cleNotifs(notifs()); }); b.classList.remove('neuf'); } },
    plus() { const bas = ['', 'matieres', 'fiches', 'exercices']; dialogue(`<h2>Plus</h2>${[...GROUPES, ['', [NAV[NAV.length - 1]]]].map(([g, l]) => { l = l.filter(x => !bas.includes(x[1])); return l.length ? `${g ? `<h3 class="ng-h">${g}</h3>` : ''}<nav class="nav">${l.map(x => lienNav(x, 1)).join('')}</nav>` : ''; }).join('')}<div class="actions" style="margin-top:16px"><button class="btn gris" data-a="fermer">Fermer</button></div>`); },
    fermer() { $('#dlg').close(); },
    /* Logo : retour au tableau de bord et historique repris de zéro (le lien « Tableau de bord » du menu garde l’historique). */
    logo() { if ($('#dlg').open) $('#dlg').close(); Nav.reinitialiser(); rendre(); scrollTo(0, 0); },
    'nav-retour'() { Nav.retour(parent()); },
    groupe(b) { const o = groupesOuverts(), ouvert = b.getAttribute('aria-expanded') !== 'true'; o[b.dataset.g] = ouvert ? 1 : 0; try { localStorage.setItem(MENU, JSON.stringify(o)); } catch { } b.setAttribute('aria-expanded', ouvert); b.nextElementSibling.hidden = !ouvert; }, 'avis-autre'() { rendre(); },
    jour(b) { Etat.jour = +b.dataset.n ? Etat.jour + +b.dataset.n : 0; const n = b.dataset.n; $('#jour').innerHTML = Vues.jour(); $(`#jour [data-n="${n}"]`).focus(); },
    sem(b) { Etat.semaine = +b.dataset.n ? Etat.semaine + +b.dataset.n : 0; rendre(); },
    statut(b) { Donnees.maj(d => { (d.fiches[b.dataset.id] ||= {}).statut = b.dataset.v; }); Progres.marquer(b.dataset.id, b.dataset.v); $$('[data-a=statut]').forEach(x => x.setAttribute('aria-pressed', x === b)); },
    imprimer() { print(); },
    fav(b) { const id = b.dataset.id; let on; Donnees.maj(d => { on = !d.favoris.includes(id); d.favoris = on ? [id, ...d.favoris] : d.favoris.filter(x => x !== id); });
      if (route().p === 'fiches') rendre(); else { const t = on ? 'Retirer des favoris' : 'Ajouter aux favoris'; $$(`[data-a=fav][data-id="${id}"]`).forEach(x => { x.setAttribute('aria-pressed', on); x.setAttribute('aria-label', t); x.dataset.bulle = t; }); }
      toast(on ? 'Fiche ajoutée à tes favoris' : 'Fiche retirée de tes favoris'); },
    format(b) { Formats.choisir(b.dataset.v); },
    plein() { Plein.ouvrir(); }, 'ch-ouvrir'() { $('.ch-barre') ? Cherche.fermer() : Cherche.ouvrir(); }, 'ch-prec'() { Cherche.aller(-1); }, 'ch-suiv'() { Cherche.aller(1); }, 'ch-fermer'() { Cherche.fermer(); $('[data-a=ch-ouvrir]')?.focus(); }, 'plein-ex'() { Plein.ouvrir('ex'); }, 'plein-vl'() { Plein.ouvrir('veille'); }, 'plein-sortie'() { Plein.fermer(); },
    'flash-tourner'() { Etat.flash.r = !Etat.flash.r; remplirExo('#flash', Vues.flash(fi())); $('.flash').focus(); },
    'flash-suite'(b) { const s = Etat.flash; s.ok += +b.dataset.ok; s.i++; s.r = false; remplirExo('#flash', Vues.flash(fi())); $('#flash button').focus(); },
    'flash-debut'() { Etat.flash = { i: 0, r: false, ok: 0 }; remplirExo('#flash', Vues.flash(fi())); },
    'qcm-erreurs'() { const e = ex(), k = Donnees.data().erreurs?.[e.id] || [], q = e.questions.filter(x => k.includes(cleQ(x))); Etat.qcm = { i: 0, rep: [], ...(q.length && { q }) }; remplirExo('#qcm', Vues.qcm(e)); },
    'qcm-debut'() { Etat.qcm = { i: 0, rep: [], ...(Etat.qcm?.sec && { sec: Etat.qcm.sec }) }; remplirExo('#qcm', Vues.qcm(ex())); },
    'qcm-chrono'() { Etat.qcm = { i: 0, rep: [], sec: Chrono.qcmSec() }; remplirExo('#qcm', Vues.qcm(ex())); $('#qcm').scrollIntoView({ behavior: 'smooth', block: 'start' }); toast(`QCM chronométré : ${Chrono.qcmSec()} s par question`); },
    'duree-examen'(b) { const e = ex(), m = +b.dataset.min; Donnees.maj(d => { (d.durees ||= {})[e.id] = m; }); const i = $('[data-duree-ex]'); if (i) i.value = m; toast(`Durée réglée sur ${duree(m * 60)}`); },
    corrige(b) { const c = $('#corrige'); if (c.hidden) Nav.etape(() => { const x = $('#corrige'); if (x) x.hidden = true; $('[data-a=corrige]')?.setAttribute('aria-expanded', 'false'); }, () => !$('#corrige')?.hidden); c.hidden = false; b.setAttribute('aria-expanded', 'true'); c.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); },
    note(b) {
      Etat.notes[b.dataset.i] = +b.dataset.v; $$(`[data-a=note][data-i="${b.dataset.i}"]`).forEach(x => x.setAttribute('aria-pressed', x === b));
      total();
    },
    enregistrer(b) { resultat(ex(), +b.dataset.score); b.disabled = true; $$('[data-a=note]').forEach(x => { x.disabled = true; }); b.textContent = 'Note enregistrée'; toast('Note ajoutée à tes performances'); },
    chrono(b) { const e = ex(); Minuteur.lancer(+b.dataset.min || Chrono.choisie(e), TYPES[e.type].nom, e.matiere); },
    tirer(b) { const e = ex(), n = e.sujets.length; Oral.arreter(); let s; do s = Math.floor(Math.random() * n); while (n > 1 && s === Etat.oral[e.id]); Etat.oral[e.id] = s; rendre(); },
    mode(b) { Minuteur.choisir(b.dataset.v); rendre(); },
    mn() { Minuteur.basculer(); }, 'mn-reinit'() { Minuteur.reinit(); },
    evt(b) {
      const e = Donnees.data().agenda.find(x => x.id === b.dataset.id) || { titre: '', date: Donnees.jour(Etat.semaine ? Donnees.plus(Donnees.lundi(), Etat.semaine * 7) : new Date()), debut: '09:00', fin: '11:00', type: 'cours' };
      dialogue(`<form class="form" data-f="evt" data-id="${e.id || ''}"><h2 style="margin:0">${e.id ? 'Modifier l’événement' : 'Ajouter un événement'}</h2><label class="champ">Titre<input name="titre" required maxlength="80" value="${esc(e.titre)}"></label><label class="champ">Type<select name="type">${[['cours', 'Cours'], ['td', 'TD ou autre'], ['revision', 'Révision'], ['examen', 'Examen']].map(([v, t]) => `<option value="${v}" ${v === e.type ? 'selected' : ''}>${t}</option>`).join('')}</select></label>${e.type === 'examen' || !e.id ? `<label class="champ">Matière (pour un examen)<select name="matiere"><option value="">Aucune</option>${CD.matieres.filter(m => CD.fiches.some(f => f.matiere === m.id)).map(m => `<option value="${m.id}" ${m.id === e.matiere ? 'selected' : ''}>${m.titre}</option>`).join('')}</select></label>` : ''}${e.prog ? `<p class="note">Séance de ton programme de révision.${e.lien ? ` <a href="${e.lien}" data-a="fermer">Commencer</a>` : ''}</p>` : ''}<label class="champ">Date<input name="date" type="date" required value="${e.date}"></label><div class="duo"><label class="champ">Début<input name="debut" type="time" required value="${e.debut}"></label><label class="champ">Fin<input name="fin" type="time" required value="${e.fin}"></label></div><div class="actions"><button class="btn">Enregistrer</button><button type="button" class="btn gris" data-a="fermer">Annuler</button>${e.prog ? `<button type="button" class="btn clair" data-a="prog-fait" data-id="${e.id}">${e.fait ? 'Pas encore faite' : 'Séance faite'}</button>` : ''}${e.id ? `<button type="button" class="btn danger" data-a="evt-suppr" data-id="${e.id}">Supprimer</button>` : ''}</div></form>`);
    },
    'evt-suppr'(b) { Donnees.maj(d => { d.agenda = d.agenda.filter(e => e.id !== b.dataset.id); }); $('#dlg').close(); rendre(); toast('Événement supprimé'); },
    exporter() {
      if (Docs.liste().length) return dialogue(`<h2>Télécharger une sauvegarde</h2><p>Tes annotations et tes pages de notes sur tes cours importés sont toujours incluses.</p><label class="case" style="margin-top:12px"><input type="checkbox" data-docs-orig> <span>Inclure aussi les fichiers de mes cours importés (${Docs.taille(Docs.tailleTotale())}). La sauvegarde sera plus lourde, mais tu retrouveras tes cours sur un autre appareil.</span></label><div class="actions" style="margin-top:18px"><button class="btn" data-a="exporter-go">Télécharger</button><button class="btn gris" data-a="fermer">Annuler</button></div>`);
      A['exporter-go']();
    },
    async 'exporter-go'() {
      const inclure = !!$('[data-docs-orig]')?.checked; if ($('#dlg')?.open) $('#dlg').close(); Minuteur.solder(); if (inclure) toast('Préparation de la sauvegarde…');
      let documents = null; try { documents = await Docs.sauvegarde(inclure); } catch (e) { toast('Les documents n’ont pas pu être lus : ' + e.message); }
      Fichier.enregistrer(new Blob([JSON.stringify({ application: 'CampusDroit', date: new Date().toISOString(), donnees: Donnees.data(), ...(documents && { documents }) })], { type: 'application/json' }), `campusdroit-${Donnees.jour(new Date())}.json`, 'Sauvegarde CampusDroit');
      Donnees.maj(d => { d.sauvegarde = Date.now(); }); rendre(); toast('Sauvegarde téléchargée. Garde ce fichier.');
    },
    'cours-suppr'(b) { dialogue(`<h2>Supprimer cette fiche ?</h2><p>Elle sera effacée de cet appareil. Ton document d’origine n’est pas touché.</p><div class="actions" style="margin-top:20px"><button class="btn danger" data-a="cours-suppr-oui" data-id="${esc(b.dataset.id)}">Supprimer la fiche</button><button class="btn gris" data-a="fermer">Annuler</button></div>`); },
    'cours-gen'(b) { const id = b.dataset.id, v = +b.dataset.v; Donnees.maj(d => { const c = (d.cours || []).find(x => x.id === id); if (!c) return; if (v === 2) { c.gen = 2; c.regen = 1; } else { delete c.gen; } }); rendre(); toast(v === 2 ? 'Fiche régénérée avec la nouvelle méthode' : 'Ancienne version rétablie'); },
    'cours-suppr-oui'(b) { Donnees.maj(d => { d.cours = (d.cours || []).filter(c => c.id !== b.dataset.id); d.fiches[b.dataset.id] = undefined; d.favoris = d.favoris.filter(x => x !== b.dataset.id); Annot.oublier(d, b.dataset.id); }); $('#dlg').close(); location.hash = '#/mes-cours'; rendre(); toast('Fiche supprimée'); },
    async 'cours-ia'(b) {
      const f = b.closest('form'), t = f.texte.value.trim(); if (t.length < 80) return toast('Ajoute d’abord le texte de ton cours.'); if (t.length > 60000) return toast('Ce texte est trop long pour l’IA. Découpe-le par chapitre.');
      b.disabled = true; b.textContent = 'Rédaction en cours…';
      const r = await fetch(CD.reglages.ia, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ mode: 'fiche', titre: f.titre.value, texte: t, nature: f.src_nature?.value || '' }) }).then(x => x.ok ? x.json() : null).catch(() => null);
      b.disabled = false; b.textContent = 'Clarifier avec l’IA'; if (!r?.texte) return toast('L’IA n’a pas répondu. Réessaie dans un instant.');
      f.texte.value = r.texte; toast('Synthèse rédigée par l’IA. Compare-la avec ton cours : vérifie chaque article et chaque décision avant de créer la fiche.');
    },
    async 'texte-arret'(b) {
      const z = b.closest('details,section'), d = z.querySelector('.integral'); if (d) { d.hidden = !d.hidden; b.textContent = d.hidden ? 'Lire l’arrêt ici' : 'Masquer l’arrêt'; return; }
      b.disabled = true; try { const x = await Textes.charger(b.dataset.id); b.closest('.actions').insertAdjacentHTML('afterend', htmlArret(x)); b.textContent = 'Masquer l’arrêt'; } catch (e) { toast(e.message); } b.disabled = false;
    },
    async 'texte-article'(b) { b.disabled = true; try { const x = await Textes.charger('a-' + b.dataset.id); b.closest('[data-loi]').innerHTML = x.html; } catch (e) { b.disabled = false; toast(e.message); } },
    'annuler-import'() { const c = Donnees.copieAvantImport(); if (!c) return; dialogue(`<h2>Annuler la dernière restauration ?</h2><p>Tu retrouveras tes données telles qu’elles étaient juste avant la restauration du ${dateFr(c.date, { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })}.</p><p style="margin-top:9px">Ce que tu as fait depuis cette restauration sera remplacé. Si besoin, télécharge d’abord une sauvegarde.</p><div class="actions" style="margin-top:20px"><button class="btn" data-a="annuler-import-oui">Revenir à mes anciennes données</button><button class="btn gris" data-a="fermer">Garder les données actuelles</button></div>`); },
    'annuler-import-oui'() { $('#dlg').close(); try { Donnees.annulerImport(); rendre(); toast('Restauration annulée : tes anciennes données sont revenues'); } catch (e) { toast(e.message); } },
    'importer-oui'(b) { $('#dlg').close(); if (!aImporter) return; try { Donnees.importer(aImporter, 'force' in b.dataset); aImporter = null; const docs = aDocs; aDocs = null; Docs.restaurer(docs).catch(e => toast('Annotations des cours importés non restaurées : ' + e.message)).finally(rendre); rendre(); toast('Sauvegarde importée'); } catch (e) { if (!e.copie) return toast(e.message); dialogue(`<h2>Rien n’a été remplacé</h2><p>${e.message}</p><p style="margin-top:9px">Télécharge d’abord une sauvegarde de tes données actuelles. Tu pourras ensuite remplacer tes données sans copie.</p><div class="actions" style="margin-top:20px"><button class="btn" data-a="exporter">Télécharger mes données actuelles</button><button class="btn danger" data-a="importer-oui" data-force>Remplacer sans copie</button><button class="btn gris" data-a="fermer">Annuler</button></div>`); } },
    installer: () => Installer.installer(),
    supprimer() { dialogue('<h2>Supprimer ton compte ?</h2><p>Tes statistiques, tes notes et tes copies seront effacées de cet appareil. C’est définitif.</p><div class="actions" style="margin-top:20px"><button class="btn danger" data-a="supprimer-oui">Supprimer mon compte</button><button class="btn gris" data-a="fermer">Annuler</button></div>'); },
    'supprimer-oui'() { $('#dlg').close(); Minuteur.solder(); Admin.fermer(); Donnees.supprimerCompte(); Modifs.appliquer(); Assistant.vider(); Oral.vider(); Explication.vider(); Parcours.vider(); Progres.vider(); porte = 'inscription'; history.replaceState(null, '', '#/'); dernierHash = null; rendre(); },
  };
  Object.assign(A, Guide.A, Admin.A, Pdf.A, Oral.A, Explication.A, Parcours.A, Notifs.A, Progres.A, MatPerso.A, Carnet.A, Arret.A, Veille.A, CarteMentale.A, Alternance.A, Tuto.A);
  const F = {
    ...Admin.F, ...Parcours.F, ...Notifs.F, ...Progres.F, ...MatPerso.F, ...Annot.F, ...Carnet.F, ...Veille.F, ...Alternance.F,
    inscription(v) { if (!v.prenom.trim() || !v.nom.trim()) throw Error('Indique ton prénom et ton nom.'); Donnees.inscrire(v); Donnees.maj(d => { d.tuto = { etat: 'nouveau', i: 0 }; }); Donnees.proteger(); if (v.parcours) Parcours.initial(v.parcours); history.replaceState(null, '', v.parcours ? '#/parcours' : '#/'); rendre(); },
    connexion(v) { const mdp = Donnees.connecter(v.email, v.mdp); Donnees.proteger(); Modifs.appliquer(); Admin.ouvrir(mdp).catch(() => {}).finally(() => { if (['admin', 'alternance'].includes(route().p)) rendre(); }); rendre(); },
    profil(v) { if (!v.prenom.trim() || !v.nom.trim()) throw Error('Indique ton prénom et ton nom.'); Donnees.modifierCompte({ prenom: v.prenom.trim(), nom: v.nom.trim() }); rendre(); toast('Modifications enregistrées'); },
    objectif(v) { Donnees.maj(d => { d.objectif = Math.min(80, Math.max(1, Math.round(+v.objectif) || 10)); }); rendre(); toast('Objectif enregistré'); },
    async mdp(v, f) { await Admin.changerMdp(v.ancien, v.neuf); Donnees.changerMdp(v.ancien, v.neuf); f.reset(); f.querySelector('.erreur')?.remove(); toast('Mot de passe changé'); },
    avis: envoyerAvis,
    cours(v, f) {
      const texte = v.texte.trim(); if (texte.length < 80) throw Error('Le texte est trop court pour créer une fiche.');
      const q = FicheAuto.qualite(texte); if (q.grave && f.dataset.force !== texte.length + '') { f.dataset.force = texte.length; throw Error('Le texte semble mal lu : ' + q.alertes.join(' ') + ' Corrige-le si possible. Pour créer la fiche quand même, clique à nouveau sur le bouton.'); }
      const id = f.dataset.id || 'perso-' + Date.now().toString(36), src = Object.fromEntries(['ens', 'etab', 'annee', 'nature', 'refs'].map(k => [k, String(v['src_' + k] || '').replace(/\s+/g, ' ').trim().slice(0, 200)]).filter(([k, x]) => x && (k !== 'nature' || x in MesCours.NATURES))), l = { id, titre: v.titre.trim(), matiere: v.matiere, texte, maj: Date.now(), ...(Object.keys(src).length && { src }), ...(['schema', 'tableau'].includes(v.format) && { format: v.format }) }, avant = (Donnees.data().cours || []).find(c => c.id === id);
      if (!avant || avant.gen === 2) l.gen = 2; else if (avant.regen) l.regen = 1; // une fiche créée avant la refonte garde sa méthode tant que l’étudiant ne la régénère pas
      if (texte.length + JSON.stringify(Donnees.data().cours || []).length > 3e6) throw Error('La mémoire de ton navigateur est presque pleine. Retire une ancienne fiche ou découpe ce cours.');
      Donnees.maj(d => { d.cours = (d.cours || []).filter(c => c.id !== id).concat(l); }); location.hash = '#/fiche/' + id; toast(f.dataset.id ? 'Fiche mise à jour' : 'Fiche créée');
      const doc = f._fichier; f._fichier = null; // le document original rejoint Mes cours importés, sans changer la création de la fiche
      if (doc && v.garder) Docs.ajouter(doc, { cours: id, titre: l.titre, matiere: l.matiere }).then(() => { toast('Document original conservé dans Mes cours importés'); if (location.hash === '#/fiche/' + id) rendre(); }).catch(e => toast('Document original non conservé : ' + e.message));
    },
    libre(v) { Minuteur.choisir('libre', Math.round(+v.min)); rendre(); },
    evt(v, f) { if (v.fin <= v.debut) throw Error('L’heure de fin doit être après l’heure de début.'); const id = f.dataset.id; Donnees.maj(d => { const old = d.agenda.find(e => e.id === id) || {}; d.agenda = d.agenda.filter(e => e.id !== id); d.agenda.push({ ...old, ...v, matiere: v.matiere ?? old.matiere, id: id || 'e' + Date.now() }); }); $('#dlg').close(); rendre(); toast('Événement enregistré'); },
    qcm(v, f) {
      const s = Etat.qcm, e = ex(), Q = s.q || e.questions, q = Q[s.i];
      if (s.rep[s.i]) { s.i++; if (s.i === Q.length && !s.q) resultat(e, s.rep.filter(r => r.ok).length / s.i * 100); }
      else { const c = $$('input:checked', f).map(x => +x.value); if (!c.length) throw Error('Choisis une réponse avant de valider.'); s.rep[s.i] = { choix: c, ok: c.length === q.bonnes.length && c.every(x => q.bonnes.includes(x)) }; const ok = s.rep[s.i].ok, kq = cleQ(q); Donnees.maj(d => { const l = ((d.erreurs ||= {})[e.id] || []).filter(x => x !== kq); if (!ok) l.push(kq); if (l.length) d.erreurs[e.id] = l; else delete d.erreurs[e.id]; }); Progres.reponseQcm(e, q, c, ok); }
      const r = s.rep[s.i]; remplirExo('#qcm', Vues.qcm(e)); (r ? $('#qcm .btn') : $('#qq') || $('#qcm .btn')).focus();
    },
  };

  document.addEventListener('click', ev => {
    const an = ev.target.closest('[data-ancre]'); if (an) { ev.preventDefault(); const c = Formats.ancre(an.dataset.ancre) || document.getElementById(an.dataset.ancre); c.scrollIntoView({ behavior: 'smooth' }); if (c.id === 'vue') c.focus(); return; }
    const b = ev.target.closest('[data-a]'); if (!ev.target.closest('.menu') && b?.dataset.a !== 'menu') fermerMenus(); if (!ev.target.closest('.rech') && $('.res')) $('.res').hidden = true;
    if (b?.dataset.a === 'logo') { if (ev.metaKey || ev.ctrlKey || ev.shiftKey) return; ev.preventDefault(); }
    if (b) A[b.dataset.a](b); else if (ev.target.closest('.menu a')) fermerMenus();
    if (ev.target.closest('.res a')) { $('.res').hidden = true; $('#rech').value = ''; }
  });
  document.addEventListener('submit', ev => { const f = ev.target.closest('[data-f]'); if (!f) return; ev.preventDefault();
    const b = $('button:not([type=button])', f); if (b?.disabled) return;
    try { const r = F[f.dataset.f](Object.fromEntries(new FormData(f)), f); if (r?.then) { b.disabled = true; r.then(() => f.querySelector('.erreur')?.remove(), e => erreur(f, e.message)).finally(() => { b.disabled = false; }); } } catch (e) { erreur(f, e.message); }
  });
  document.addEventListener('change', ev => {
    const t = ev.target;
    if (t.dataset.periode) { Etat.per[t.dataset.periode] = +t.value; Vues.remplirAccueil(); }
    if (t.dataset.filtre) { const { p, q } = route(); t.value ? q.set(t.dataset.filtre, t.value) : q.delete(t.dataset.filtre); const { id } = route(); location.hash = `#/${p}${id ? '/' + id : ''}?${q}`; }
    if (t.dataset.dureeEx) { const m = Math.min(300, Math.max(5, Math.round(+t.value) || 0)); t.value = m; Donnees.maj(d => { (d.durees ||= {})[t.dataset.dureeEx] = m; }); }
    if ('qcmSec' in t.dataset) { Donnees.maj(d => { d.qcmSec = +t.value; }); const b = $('[data-a=qcm-chrono]'); if (b) b.lastChild.textContent = ` Chronométrer ${duree(Chrono.estimer(ex()) * 60)}`; if (Etat.qcm?.sec) Etat.qcm.sec = +t.value; }
    if ('mnSon' in t.dataset) { Donnees.maj(d => { d.sonnerie = t.checked; }); if (t.checked) Minuteur.essai(); }
    if ('mnMat' in t.dataset) { Minuteur.solder(); Minuteur.poser({ ...Minuteur.etat(), matiere: t.value }); }
    if ('import' in t.dataset && t.files[0]) lireSauvegarde(t.files[0]).finally(() => { t.value = ''; });
  });
  /* Sauvegarde déposée sur le bouton « Importer » : secours pour les apps Safari du Dock, où le sélecteur de fichiers ne s’ouvre parfois pas. */
  const lireSauvegarde = f => f.text().then(x => { let o; try { o = JSON.parse(x); } catch { throw Error('Ce fichier n’est pas une sauvegarde CampusDroit.'); } aImporter = Donnees.verifierSauvegarde(o); aDocs = o.documents || null; confirmerImport(o.date); }).catch(e => toast(e.message));
  document.addEventListener('dragover', ev => { const z = ev.target.closest?.('.btn-fichier'); if (z) { ev.preventDefault(); z.classList.add('survol'); } });
  document.addEventListener('dragleave', ev => ev.target.closest?.('.btn-fichier')?.classList.remove('survol'));
  document.addEventListener('drop', ev => { const z = ev.target.closest?.('.btn-fichier'); if (!z) return; ev.preventDefault(); z.classList.remove('survol'); const f = ev.dataTransfer.files[0]; if (f) lireSauvegarde(f); });
  document.addEventListener('input', ev => {
    const t = ev.target;
    if (t.dataset.note) Donnees.maj(d => { (d.fiches[t.dataset.note] ||= {}).note = t.value; });
    if (t.dataset.rep) { Donnees.maj(d => { const r = d.reponses[t.dataset.rep] ||= {}; (r.champs ||= {})[t.dataset.k] = t.value; r.maj = Date.now(); }); compterMots(t); }
    if ('chListe' in t.dataset) { clearTimeout(t._t); t._t = setTimeout(() => { Etat.fq = t.value; const z = $('#fl-res'), d = document.createElement('div'); if (!z) return; d.innerHTML = Vues.fiches(null, route().q); z.innerHTML = d.querySelector('#fl-res').innerHTML; $('#fl-liste').hidden = t.value.trim().length > 1; }, 220); }
    if (t.id === 'rech') {
      const r = $('.res'), s = sansAccent(t.value.trim()); r.hidden = !s; if (!s) return;
      const l = index()
        .filter(x => sansAccent(x[0] + x[1] + x[3]).includes(s)).sort((a, b) => sansAccent(b[0]).includes(s) - sansAccent(a[0]).includes(s)).slice(0, 8);
      /* Fiche trouvée par son contenu (et non par son titre) : elle s’ouvrira sur le mot cherché. */
      r.innerHTML = l.map(x => `<a href="${x[2]}${x[2].startsWith('#/fiche/') && !sansAccent(x[0]).includes(s) ? '?q=' + encodeURIComponent(t.value.trim()) : ''}">${x[0]}<small>${x[1]}</small></a>`).join('') || `<p>Aucun résultat pour « ${esc(t.value)} ».</p>`;
    }
  });
  document.addEventListener('keydown', ev => {
    if ((ev.metaKey || ev.ctrlKey) && ev.key.toLowerCase() === 'k' && $('#rech')) { ev.preventDefault(); $('#rech').focus(); }
    if (ev.key === 'Escape' && !$('#dlg').open && Plein.actif() && !document.fullscreenElement) Plein.fermer();
    if (ev.key === 'Escape') { fermerMenus(); if ($('.res')) $('.res').hidden = true; }
    if (ev.key === 'Enter' && ev.target.id === 'rech') { const a = $('.res a'); if (a) { location.hash = a.hash; $('.res').hidden = true; ev.target.value = ''; } }
  });
  const b = document.createElement('div'); b.id = 'bulle'; b.hidden = true; document.body.append(b);
  document.addEventListener('pointerover', ev => { const t = ev.target.closest('[data-bulle]'); b.hidden = !t; if (!t) return; b.textContent = t.dataset.bulle; const r = t.getBoundingClientRect(), l = b.offsetWidth / 2 + 6; b.style.left = Math.min(innerWidth - l, Math.max(l, r.left + r.width / 2)) + 'px'; b.style.top = Math.max(45, r.top) + 'px'; });
  window.addEventListener('hashchange', () => { b.hidden = true; rendre(); });
  let t, l = innerWidth; window.addEventListener('resize', () => { if (innerWidth === l) return; l = innerWidth; clearTimeout(t); t = setTimeout(() => { if (Donnees.compte() && route().p === 'accueil') { $('#jour').innerHTML = Vues.jour(); Vues.remplirAccueil(); } }, 120); });
  /* Rotation de l’écran (iPad, iPhone) : menus et résultats ouverts sont refermés (leur position ne vaut plus),
     puis Safari est obligé de recalculer la place des éléments fixes (barre du bas, boutons flottants). */
  let rot = 0; const apresRotation = () => { clearTimeout(rot); rot = setTimeout(() => { fermerMenus(); if ($('.res')) $('.res').hidden = true; $('#bulle') && ($('#bulle').hidden = true); if (scrollX) scrollTo(0, scrollY); window.dispatchEvent(new Event('scroll')); }, 260); };
  window.addEventListener('orientationchange', apresRotation); screen.orientation?.addEventListener?.('change', apresRotation);
  window.addEventListener('stockage-plein', () => toast('Enregistrement impossible : la mémoire du navigateur est pleine ou bloquée.'));
  /* QCM chronométré : un compte à rebours par question ; à zéro, la question est comptée « sans réponse » et la suivante s’affiche. */
  let qcmIv = null;
  function minuterQcm() {
    clearInterval(qcmIv); qcmIv = null;
    const s = Etat.qcm, e = route().p === 'exercice' && ex(); if (!s?.sec || !e || e.type !== 'qcm') return;
    const Q = s.q || e.questions; if (s.i >= Q.length || s.rep[s.i]) return;
    if (s.finI !== s.i || Date.now() - s.fin > 3000) { s.finI = s.i; s.fin = Date.now() + s.sec * 1000; }
    const maj = () => {
      const z = $('[data-qcm-reste]'); if (!z || Etat.qcm !== s) { clearInterval(qcmIv); return; }
      const r = Math.max(0, Math.ceil((s.fin - Date.now()) / 1000)); z.textContent = r + ' s'; z.closest('.qcm-temps').classList.toggle('urgent', r <= 5);
      if (r > 0) return;
      clearInterval(qcmIv); const q = Q[s.i], kq = cleQ(q);
      s.rep[s.i] = { choix: [], ok: false, vide: true };
      Donnees.maj(d => { const l = ((d.erreurs ||= {})[e.id] || []).filter(x => x !== kq); l.push(kq); d.erreurs[e.id] = l; }); Progres.reponseQcm(e, q, [], false);
      s.i++; if (s.i === Q.length && !s.q) resultat(e, s.rep.filter(x => x.ok).length / s.i * 100);
      remplirExo('#qcm', Vues.qcm(e)); ($('#qq') || $('#qcm .btn'))?.focus({ preventScroll: true });
    };
    maj(); qcmIv = setInterval(maj, 250);
  }
  return { rendre, dialogue, total, index, minuterQcm, resultatPublic: resultat, demarrer() { Modifs.appliquer(); rendre(); } };
})();
App.demarrer();

/* Bouton pour voir ou masquer le mot de passe tapé, sur tous les champs de mot de passe. */
(() => {
  const oeil = i => { if (i.dataset.oeil) return; i.dataset.oeil = 1; Object.assign(i, { autocapitalize: 'none', spellcheck: false }); i.setAttribute('autocorrect', 'off'); /* « Afficher » passe le champ en texte : le clavier ne doit alors rien corriger */ const w = document.createElement('span'); w.className = 'mdp'; i.replaceWith(w); w.append(i); w.insertAdjacentHTML('beforeend', '<button type="button" class="mdp-voir" aria-label="Afficher le mot de passe" aria-pressed="false">Afficher</button>'); };
  const poser = () => document.querySelectorAll('input[type=password]:not([data-oeil])').forEach(oeil);
  new MutationObserver(poser).observe(document.body, { childList: true, subtree: true }); poser();
  document.addEventListener('click', e => { const b = e.target.closest('.mdp-voir'); if (!b) return; const i = b.previousElementSibling, v = i.type === 'password'; i.type = v ? 'text' : 'password'; b.textContent = v ? 'Masquer' : 'Afficher'; b.setAttribute('aria-label', (v ? 'Masquer' : 'Afficher') + ' le mot de passe'); b.setAttribute('aria-pressed', v); i.focus(); });
  document.addEventListener('submit', e => e.target.querySelectorAll?.('input[data-oeil]').forEach(i => { i.type = 'password'; }), true);
})();
