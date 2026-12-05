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
    if (!audio) return;
    [0, .28, .56].forEach((t, i) => { const o = audio.createOscillator(), g = audio.createGain(), a = audio.currentTime + t; o.frequency.value = [660, 830, 990][i]; g.gain.setValueAtTime(.0001, a); g.gain.exponentialRampToValueAtTime(.25, a + .03); g.gain.exponentialRampToValueAtTime(.0001, a + .6); o.connect(g).connect(audio.destination); o.start(a); o.stop(a + .65); });
  }
  function demarrer() { preparerSon(); const m = { ...etat() }; if (m.etat === 'marche') return; compter(); m.etat = 'marche'; m.fin = Date.now() + m.reste * 1000; poser(m); }
  function pause() { const m = { ...etat() }; if (m.etat !== 'marche') return; compter(); m.reste = reste(m); m.etat = 'pause'; poser(m); }
  const basculer = () => etat().etat === 'marche' ? pause() : demarrer();
  function reinit() { const m = etat(); compter(); poser({ ...m, etat: 'arret', reste: m.duree }); }
  function choisir(mode, min) { compter(); const a = etat(); poser({ ...neuf(mode, min), matiere: a.matiere }); }
  function lancer(min, libelle, matiere) { compter(); poser({ ...neuf('libre', min), libelle, matiere }); demarrer(); toast(`Minuteur lancé : ${min} min`); }
  function terminer() {
    compter(); const m = etat(), M = MODES[m.mode]; let n;
    if (m.phase === 'travail' && M.p) n = { ...m, phase: 'pause', duree: M.p * 60, cycles: m.cycles + 1 };
    else if (m.phase === 'pause') n = { ...m, phase: 'travail', duree: M.t * 60 };
    else n = { ...m, cycles: m.cycles + 1 };
    poser({ ...n, etat: 'arret', reste: n.duree }); sonner();
    toast(n.phase === 'pause' ? 'Session terminée. Lance ta pause quand tu veux.' : m.phase === 'pause' ? 'Pause terminée. On reprend ?' : 'Temps écoulé !');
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
    $$('.puce:not(.es-ajout)').forEach(e => { e.classList.toggle('marche', m.etat === 'marche'); e.setAttribute('aria-label', `Minuteur, ${f}`); });
    const b = $('[data-mn=bouton]'); if (b) b.textContent = m.etat === 'marche' ? 'Mettre en pause' : m.etat === 'pause' ? 'Reprendre' : 'Démarrer';
    const a = $('[data-mn=arc]'); if (a) a.style.strokeDashoffset = 578 * (1 - r / m.duree);
    document.title = (m.etat === 'marche' ? f + ' · ' : '') + 'CampusDroit';
  }
  function tic() { if (!Donnees.session()) return; compter(); const m = etat(); if (m.etat === 'marche' && reste(m) <= 0) terminer(); afficher(); }
  setInterval(tic, 1000);
  document.addEventListener('visibilitychange', () => { tic(); if (Donnees.session()) vider(); });
  window.addEventListener('pagehide', () => { if (Donnees.session()) { compter(); vider(); } });
  return { MODES, etat, poser, reste, format, basculer, reinit, choisir, lancer, afficher, demarrer, solder() { if (Donnees.session()) { compter(); vider(); } }, contexte(c) { this.solder(); contexte = c; dernier = activite = Date.now(); } };
})();
