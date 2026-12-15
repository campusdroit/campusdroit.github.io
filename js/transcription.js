/* Transcription d’un enregistrement sur l’appareil : lecture du son, puis texte (voir transcription-moteur.js).
   Fonctionne dans Safari, Chrome, Edge et Firefox. Aucun son n’est envoyé sur Internet. */
const Transcription = (() => {
  const HZ = 16000; let w, num = 0, cours = null;
  /* Son en mono à 16 000 mesures par seconde, le format attendu par le modèle. */
  async function son(blob) {
    const octets = await blob.arrayBuffer(); if (!octets.byteLength) throw Error('L’enregistrement est vide. Vérifie que le micro est bien autorisé, puis recommence.');
    const Hors = window.OfflineAudioContext || window.webkitOfflineAudioContext; let a;
    const decoder = (c, b) => new Promise((ok, non) => { const p = c.decodeAudioData(b, ok, e => non(e || Error('format'))); p?.catch?.(non); });
    try { a = await decoder(new Hors(1, HZ, HZ), octets.slice(0)); } catch {
      let c; try { c = new (window.AudioContext || window.webkitAudioContext)(); a = await decoder(c, octets); } catch { throw Error('Ce navigateur ne sait pas lire ce format audio. Essaie un fichier .m4a, .mp3 ou .wav.'); } finally { c?.close(); }
    }
    if (a.sampleRate !== HZ || a.numberOfChannels > 1) { const c = new Hors(1, Math.ceil(a.duration * HZ), HZ), s = c.createBufferSource(); s.buffer = a; s.connect(c.destination); s.start(); a = await c.startRendering(); }
    const x = new Float32Array(a.getChannelData(0)); let max = 0; for (let i = 0; i < x.length; i += 4) { const v = Math.abs(x[i]); if (v > max) max = v; }
    if (x.length < HZ) throw Error('L’enregistrement dure moins d’une seconde. Parle un peu plus longtemps.');
    if (max < .004) throw Error('Aucun son dans l’enregistrement. Le micro choisi est peut-être coupé : vérifie les réglages de son de ton appareil.');
    if (max < .5) for (let i = 0, k = .7 / max; i < x.length; i++) x[i] *= k; // voix trop basse
    return x;
  }
  function arreter() { w?.terminate(); w = null; const c = cours; cours = null; if (c) { clearInterval(c.h); c.non(Error('Transcription arrêtée.')); } }
  async function lire(blob, suivre = () => {}) {
    if (cours) throw Error('Une transcription est déjà en cours. Attends qu’elle se termine.');
    if (!window.Worker || !window.WebAssembly) throw Error('Ce navigateur est trop ancien pour la transcription. Mets-le à jour.');
    const c = cours = { vu: Date.now() }; let x; suivre('Lecture du son…');
    try { x = await son(blob); } catch (e) { if (cours === c) cours = null; throw e; }
    if (cours !== c) throw Error('Transcription arrêtée.');
    return new Promise((ok, non) => {
      const id = ++num, t0 = {}, fin = (f, v) => { clearInterval(c.h); if (cours === c) cours = null; f(v); }, rate = m => { w?.terminate(); w = null; fin(non, Error(m)); };
      c.non = non; c.h = setInterval(() => { if (!c.texte && Date.now() - c.vu > 9e4) rate('Le téléchargement de l’outil de transcription est bloqué. Vérifie ta connexion, puis réessaie.'); }, 5000);
      try { w ||= new Worker('js/transcription-moteur.js?v=2', { type: 'module' }); } catch { return rate('Ce navigateur est trop ancien pour la transcription. Mets-le à jour.'); }
      w.onerror = () => rate('L’outil de transcription n’a pas pu démarrer. Vérifie ta connexion, puis réessaie.');
      w.onmessage = ({ data: d }) => {
        c.vu = Date.now(); if (d.etape === 'modele') return suivre(`Préparation de l’outil, la première fois seulement : ${Math.round(d.part * 100)} %`); if (d.id !== id) return;
        if (d.etape === 'texte') { c.texte = true; t0.d ||= Date.now(); const r = d.part > 0 ? (Date.now() - t0.d) / d.part * (1 - d.part) / 6e4 : 0; return suivre(`Transcription : ${Math.round(d.part * 100)} %${r > 1 ? `, encore ${Math.ceil(r)} min environ` : ''}`, d.texte); }
        if (d.fini) return d.texte.trim() ? fin(ok, d.texte.trim()) : fin(non, Error('Aucune parole reconnue. Rapproche-toi du micro et réessaie dans un endroit calme.'));
        console.error('Transcription', d.erreur); rate(/fetch|network|load failed|import/i.test(d.erreur) ? 'L’outil de transcription n’a pas pu être téléchargé. Vérifie ta connexion, puis réessaie.' : /memory|alloc/i.test(d.erreur) ? 'Ton appareil manque de mémoire. Ferme d’autres onglets ou essaie sur un ordinateur.' : 'La transcription a échoué. L’enregistrement est gardé : tu peux réessayer.');
      };
      w.postMessage({ id, son: x }, [x.buffer]);
    });
  }
  return { lire, arreter };
})();
