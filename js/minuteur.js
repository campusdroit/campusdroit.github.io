/* Minuteur intégré + comptage automatique du temps de révision. */
const Minuteur = (() => {
  const MODES = {
    court: { nom: '25 / 5 min', t: 25, p: 5 }, long: { nom: '50 / 10 min', t: 50, p: 10 },
    libre: { nom: 'Durée libre', t: 60, p: 0 }, examen: { nom: 'Examen 3 h', t: 180, p: 0 },
  };
  const neuf = (mode = 'court', min) => ({ mode, phase: 'travail', etat: 'arret', duree: (min || MODES[mode].t) * 60, reste: (min || MODES[mode].t) * 60, fin: 0, cycles: 0, libelle: '', matiere: '' });
  const etat = () => Donnees.data().minuteur || neuf();
  const poser = m => { Donnees.maj(d => { d.minuteur = m; }); afficher(); };
  const reste = (m = etat()) => m.etat === 'marche' ? Math.max(0, Math.ceil((m.fin - Date.now()) / 1000)) : m.reste;
  const format = s => { const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60); return (h ? h + ':' + Donnees.p2(m) : Donnees.p2(m)) + ':' + Donnees.p2(s % 60); };
  let audio;
  function preparerSon() { try { audio ||= new (window.AudioContext || window.webkitAudioContext)(); audio.resume(); } catch { /* pas de son */ } }
  function sonner() {
    if (!audio || Donnees.data().sonnerie === false) return;
    audio.resume?.();
    [0, .28, .56].forEach((t, i) => { const o = audio.createOscillator(), g = audio.createGain(), a = audio.currentTime + t; o.frequency.value = [660, 830, 990][i]; g.gain.setValueAtTime(.0001, a); g.gain.exponentialRampToValueAtTime(.25, a + .03); g.gain.exponentialRampToValueAtTime(.0001, a + .6); o.connect(g).connect(audio.destination); o.start(a); o.stop(a + .65); });
  }
  /* Fenêtre « Temps écoulé » : toujours affichée, quelle que soit la page ouverte (le son, lui, dépend du réglage). */
  function alerte(texte) {
    let b = $('#mn-fin');
    if (!b) { b = document.createElement('div'); b.id = 'mn-fin'; b.setAttribute('role', 'alertdialog'); b.setAttribute('aria-labelledby', 'mn-fin-t'); document.body.append(b); }
    b.innerHTML = `<span class="pic">${ic('minuteur')}</span><div><h2 id="mn-fin-t">Temps écoulé</h2><p></p><div class="actions"><button class="btn" data-mn-fermer>Fermer</button>${location.hash.startsWith('#/minuteur') ? '' : '<a class="btn gris" href="#/minuteur" data-mn-fermer>Voir le minuteur</a>'}</div></div>`;
    b.querySelector('p').textContent = texte; b.hidden = false; b.querySelector('button').focus({ preventScroll: true });
  }
  const fermerAlerte = () => { const b = $('#mn-fin'); if (b) b.hidden = true; };
  document.addEventListener('click', e => { if (e.target.closest('[data-mn-fermer]')) fermerAlerte(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && $('#mn-fin:not([hidden])')) fermerAlerte(); });
  /* Une seule sonnerie par fin : le premier onglet qui constate la fin la « réserve » ; les autres affichent seulement la fenêtre. */
  const CLE_FIN = 'campusdroit:minuteur-fin';
  window.addEventListener('storage', e => { if (e.key !== CLE_FIN || !e.newValue) return; try { const v = JSON.parse(e.newValue); if (v.s === Donnees.session()) alerte(v.texte); } catch { /* ignoré */ } });
  function demarrer() { preparerSon(); const m = { ...etat() }; if (m.etat === 'marche') return; compter(); m.etat = 'marche'; m.fin = Date.now() + m.reste * 1000; poser(m); }
  function pause() { const m = { ...etat() }; if (m.etat !== 'marche') return; compter(); m.reste = reste(m); m.etat = 'pause'; poser(m); }
  const basculer = () => etat().etat === 'marche' ? pause() : demarrer();
  function reinit() { const m = etat(); compter(); poser({ ...m, etat: 'arret', reste: m.duree }); }
  function choisir(mode, min) { compter(); const a = etat(); poser({ ...neuf(mode, min), matiere: a.matiere }); }
  function lancer(min, libelle, matiere) { compter(); poser({ ...neuf('libre', min), libelle, matiere }); demarrer(); toast(`Minuteur lancé : ${min} min`); }
  function terminer() {
    const m = etat(), id = Donnees.session() + ':' + m.fin;
    try { if (JSON.parse(localStorage.getItem(CLE_FIN) || '{}').id === id) return; } catch { /* valeur illisible : on continue */ }
    compter(); const M = MODES[m.mode]; let n;
    if (m.phase === 'travail' && M.p) n = { ...m, phase: 'pause', duree: M.p * 60, cycles: m.cycles + 1 };
    else if (m.phase === 'pause') n = { ...m, phase: 'travail', duree: M.t * 60 };
    else n = { ...m, cycles: m.cycles + 1 };
    const texte = n.phase === 'pause' ? 'Session terminée. Lance ta pause quand tu veux.' : m.phase === 'pause' ? 'Pause terminée. On reprend ?' : 'Ta session de révision est terminée.';
    try { localStorage.setItem(CLE_FIN, JSON.stringify({ id, s: Donnees.session(), texte })); } catch { /* stockage plein : sans effet sur le minuteur */ }
    poser({ ...n, etat: 'arret', reste: n.duree }); if (Date.now() - m.fin < 60000) sonner(); alerte(texte);
    if (location.hash.startsWith('#/minuteur')) App.rendre();
  }

  /* Le temps compte quand le minuteur tourne (phase de travail), ou quand une fiche
     ou un exercice est ouvert et que l'étudiant est actif depuis moins de 2 minutes. */
  let dernier = Date.now(), activite = Date.now(), tampon = 0, matTampon = '', contexte = null;
  ['pointerdown', 'pointermove', 'keydown', 'scroll', 'touchstart'].forEach(e => window.addEventListener(e, () => { activite = Date.now(); }, { passive: true, capture: true }));
  function vider() { if (tampon > .5) Donnees.ajouterTemps(tampon, matTampon); tampon = 0; }
  function compter() {
    const t = Date.now(), m = etat(), travail = m.etat === 'marche' && m.phase === 'travail';
    const ici = contexte && document.visibilityState === 'visible' && t - activite < 120000;
    let s = 0;
    if (travail) s = Math.min(90, Math.max(0, (Math.min(t, m.fin) - dernier) / 1000)); else if (ici) s = Math.min(5, (t - dernier) / 1000);
    dernier = t;
    const mat = (ici && contexte.matiere) || (travail && m.matiere) || '';
    if (mat !== matTampon) { vider(); matTampon = mat; }
    tampon += s; if (tampon >= 10) vider();
  }
  function afficher() {
    const m = etat(), r = reste(m), f = format(r);
    $$('[data-mn=temps]').forEach(e => { e.textContent = f; });
    $$('a.puce[href="#/minuteur"]').forEach(e => { e.classList.toggle('marche', m.etat === 'marche'); e.setAttribute('aria-label', `Minuteur, ${f}`); });
    const b = $('[data-mn=bouton]'); if (b) b.textContent = m.etat === 'marche' ? 'Mettre en pause' : m.etat === 'pause' ? 'Reprendre' : 'Démarrer';
    const a = $('[data-mn=arc]'); if (a) a.style.strokeDashoffset = 578 * (1 - r / m.duree);
    document.title = (m.etat === 'marche' ? f + ' · ' : '') + 'CampusDroit';
  }
  function tic() { if (!Donnees.session()) return; compter(); const m = etat(); if (m.etat === 'marche' && reste(m) <= 0) terminer(); afficher(); }
  setInterval(tic, 1000);
  document.addEventListener('visibilitychange', () => { tic(); if (Donnees.session()) vider(); });
  window.addEventListener('pagehide', () => { if (Donnees.session()) { compter(); vider(); } });
  return { MODES, etat, essai() { preparerSon(); sonner(); }, poser, reste, format, basculer, reinit, choisir, lancer, afficher, demarrer, solder() { if (Donnees.session()) { compter(); vider(); } }, contexte(c) { this.solder(); contexte = c; dernier = activite = Date.now(); } };
})();
