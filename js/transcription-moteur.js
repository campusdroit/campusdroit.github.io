/* Transcription sur l’appareil : le modèle Whisper tourne ici, dans le navigateur. La voix n’est envoyée nulle part.
   La bibliothèque et le modèle (environ 80 Mo) sont téléchargés une seule fois, puis gardés par le navigateur. */
import { pipeline, env } from 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1';
env.allowLocalModels = false;
const HZ = 16000; let moteur;
const charger = () => moteur ||= (() => {
  const f = {};
  return pipeline('automatic-speech-recognition', 'onnx-community/whisper-base', { revision: '27a07b4b52b3a4c5886134bb4320e93e1a4bbc7c', device: 'wasm', dtype: 'q8', progress_callback(p) {
    if (p.status !== 'progress' || !p.total) return; f[p.file] = [p.loaded, p.total]; const l = Object.values(f), t = Math.max(80e6, l.reduce((s, x) => s + x[1], 0));
    postMessage({ etape: 'modele', part: Math.min(1, l.reduce((s, x) => s + x[0], 0) / t) });
  } }).catch(e => { moteur = null; throw e; });
})();
/* Coupe le son en morceaux de 28 s au plus, à l’endroit le plus calme, pour ne pas trancher un mot. */
function morceaux(x) {
  const o = [], pas = HZ / 10; let d = 0;
  while (x.length - d > 29 * HZ) {
    let m = Infinity, c = d + 28 * HZ; for (let i = d + 20 * HZ; i < d + 28 * HZ; i += pas) { let s = 0; for (let j = i; j < i + pas; j++) s += x[j] * x[j]; if (s < m) { m = s; c = i + pas / 2; } }
    o.push(x.subarray(d, c)); d = c;
  }
  o.push(x.subarray(d)); return o;
}
const force = x => { let s = 0; for (let i = 0; i < x.length; i += 8) s += x[i] * x[i]; return Math.sqrt(s / (x.length / 8 || 1)); };
onmessage = async ({ data: { id, son } }) => {
  try {
    const m = await charger(), l = morceaux(son), r = [];
    for (let i = 0; i < l.length; i++) {
      postMessage({ id, etape: 'texte', part: i / l.length, texte: r.join(' ') });
      if (l[i].length < HZ / 2 || force(l[i]) < .0015) continue; // silence : le modèle y inventerait des mots
      const t = (await m(l[i], { language: 'french', task: 'transcribe', max_new_tokens: 220, no_repeat_ngram_size: 6 })).text.trim();
      if (t && !/sous-titr|amara\.org|radio-canada/i.test(t)) r.push(t);
    }
    postMessage({ id, fini: true, texte: r.join(" ").replace(/\s+/g, " ").replace(/\bde (bonne|mauvaise) fois\b(?! pour)/g, "de $1 foi") });
  } catch (e) { postMessage({ id, erreur: String(e?.message || e) }); }
};
