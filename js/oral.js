/* Oraux : enregistrement de la voix, transcription et correction détaillée.
   L’audio et sa transcription restent en mémoire : rien n’est envoyé au site ni écrit sur l’appareil.
   Safari coupe le micro quand sa reconnaissance vocale et un enregistrement fonctionnent ensemble : on enregistre d’abord, puis on transcrit le son. */
const Oral = (() => {
  const prises = {}; let cours = null;
  const cle = e => e.id + '/' + Etat.oral[e.id], mmss = s => `${s / 60 | 0}:${Donnees.p2(Math.floor(s % 60))}`;
  const FORMATS = ['audio/webm;codecs=opus', 'audio/mp4', 'audio/ogg;codecs=opus'], REGLAGE = /apple/i.test(navigator.vendor || '') ? 'Dans Safari, ouvre le menu Réglages du site (à gauche ou à droite de l’adresse), puis mets Micro sur Autoriser.' : 'Clique sur l’icône à gauche de l’adresse du site, puis autorise le micro.';
  const REFUS = { NotAllowedError: 'Le micro est refusé. ' + REGLAGE, SecurityError: 'Le micro est refusé. ' + REGLAGE, NotFoundError: 'Aucun micro trouvé. Branche un micro ou un casque.', NotReadableError: 'Le micro est déjà utilisé par une autre application. Ferme-la, puis réessaie.', AbortError: 'Le micro s’est arrêté. Réessaie.' };
  function bloc(e) {
    const k = cle(e), p = prises[k], ici = cours?.k === k;
    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) return `<p class="note">${isSecureContext ? 'Ce navigateur ne permet pas d’enregistrer ta voix. Mets-le à jour.' : 'L’enregistrement marche seulement à l’adresse sécurisée du site (https).'}</p>`;
    return `<div id="prise" class="form"><h3>Enregistre-toi</h3>${ici ? `<p role="status"><span class="rouge"></span> Enregistrement : <strong data-dur>${mmss((Date.now() - cours.t0) / 1000)}</strong></p><div class="niveau" aria-hidden="true"><i></i></div><p class="note" data-muet hidden>Aucun son reçu. Vérifie que le bon micro est choisi et qu’il n’est pas coupé.</p><div><button class="btn danger" data-a="oral-stop">Arrêter l’enregistrement</button></div>`
      : `${p ? `<audio controls src="${p.url}"></audio>${p.etat ? `<p class="note" role="status" data-etat>${p.etat}</p><p class="nb g" data-direct>${esc(p.texte)}</p><div><button class="btn gris" data-a="oral-annuler">Arrêter la transcription</button></div>` : `${p.avis ? `<p class="note" role="alert">${p.avis}</p>` : ''}${p.texte || p.essai ? `<label class="champ">Transcription, à relire et à corriger<textarea rows="8" data-oral-texte placeholder="Tu peux écrire ici les points que tu as dits.">${esc(p.texte)}</textarea></label>` : ''}<div class="actions">${p.texte ? e.voix ? '' : '<button class="btn gris" data-a="oral-notes">Copier dans mes notes</button>' : `<button class="btn" data-a="oral-transcrire">${p.essai ? 'Réessayer la transcription' : 'Transcrire en texte'}</button>`}<button class="btn gris" data-a="oral-suppr">Effacer l’enregistrement</button></div>`}` : ''}
      ${p?.etat ? '' : `<div><button class="btn${p ? ' gris' : ''}" data-a="oral-debut">${p ? 'Recommencer' : 'Démarrer l’enregistrement'}</button></div>`}<p class="nb g">Ta voix reste sur ton appareil, même pour la transcription. L’enregistrement disparaît quand tu te déconnectes, actualises ou fermes le site. La première transcription télécharge un outil d’environ 80 Mo : préfère le Wi-Fi.</p>`}</div>`;
  }
  const ex = () => location.hash.startsWith('#/interrogation/') ? Parcours.voix() : CD.exercices.find(e => location.hash === '#/exercice/' + e.id), maj = () => { const z = $('#prise'), e = ex(); if (z && e) z.outerHTML = bloc(e); };
  async function debut() {
    if (cours) return; const e = ex(), k = cle(e); let flux, m;
    try { flux = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } }); } catch (x) { return App.dialogue(`<h2>Micro indisponible</h2><p>${REFUS[x.name] || 'Le micro n’a pas pu démarrer. Réessaie.'}</p><div class="actions" style="margin-top:20px"><button class="btn" data-a="fermer">J’ai compris</button></div>`); }
    if (ex() !== e || cle(e) !== k || cours) return flux.getTracks().forEach(t => t.stop());
    const f = FORMATS.find(x => MediaRecorder.isTypeSupported?.(x)); try { m = new MediaRecorder(flux, f ? { mimeType: f, audioBitsPerSecond: 64000 } : {}); } catch { m = new MediaRecorder(flux); }
    effacer(k); const c = cours = { k, m, flux, t0: Date.now(), morceaux: [], avis: '' };
    m.ondataavailable = v => { if (v.data?.size) c.morceaux.push(v.data); };
    m.onerror = () => { c.avis = 'L’enregistrement s’est interrompu. Écoute ce qui a été gardé.'; arreter(); };
    flux.getAudioTracks()[0].onended = () => { if (!c.fini) { c.avis = 'Le micro s’est coupé pendant l’enregistrement.'; arreter(); } };
    m.onstop = () => {
      clearInterval(c.h); c.son?.close(); flux.getTracks().forEach(t => t.stop()); if (cours === c) cours = null; if (c.jeter) return maj();
      const b = new Blob(c.morceaux, { type: m.mimeType || f || 'audio/mp4' }); if (!b.size) { maj(); return toast('Rien n’a été enregistré. Vérifie le micro, puis recommence.'); }
      prises[k] = { url: URL.createObjectURL(b), blob: b, texte: '', avis: c.avis }; maj(); transcrire(k);
    };
    m.start(); // sans découpage : Safari donne un fichier complet et lisible
    let an, v, calme = 0; try { c.son = new (window.AudioContext || window.webkitAudioContext)(); c.son.resume?.(); an = c.son.createAnalyser(); an.fftSize = 1024; c.son.createMediaStreamSource(flux).connect(an); v = new Uint8Array(1024); } catch { an = null; }
    c.h = setInterval(() => {
      const d = $('[data-dur]'), s = (Date.now() - c.t0) / 1000; if (d) d.textContent = mmss(s); if (s > 3600) arreter();
      if (!an || c.son.state !== 'running') return; an.getByteTimeDomainData(v); const n = Math.max(...v.map(x => Math.abs(x - 128))); calme = n < 2 ? calme + 1 : 0;
      const b = $('.niveau i'), q = $('[data-muet]'); if (b) b.style.width = Math.min(100, n * 1.6) + '%'; if (q) q.hidden = calme < 25;
    }, 150); maj();
  }
  async function transcrire(k) {
    const p = prises[k]; if (!p || p.etat) return; p.etat = 'Lecture du son…'; p.avis = ''; p.texte = ''; maj();
    const ici = () => { const e = ex(); return e && cle(e) === k; };
    try { const t = await Transcription.lire(p.blob, (m, x) => { p.etat = m; if (x !== undefined) p.texte = x; if (ici()) { const a = $('[data-etat]'), b = $('[data-direct]'); if (a) a.textContent = m; if (b) b.textContent = p.texte; } }); p.texte = t; } catch (x) { p.avis = esc(x.message); }
    p.etat = ''; p.essai = true; if (ici()) maj(); else if (prises[k] === p && p.texte) toast('La transcription de ton oral est prête.');
  }
  function arreter(jeter) { const c = cours; if (!c || c.fini) return; c.fini = true; c.jeter = jeter; if (c.m.state !== 'inactive') c.m.stop(); else c.m.onstop(); }
  function effacer(k) { const p = prises[k]; if (!p) return; if (p.etat) Transcription.arreter(); URL.revokeObjectURL(p.url); delete prises[k]; }
  const vider = () => { arreter(true); Transcription.arreter(); Object.keys(prises).forEach(effacer); };

  /* ---------- Correction ---------- */
  const net = sansHtml, lien = (u, t) => `<a class="lien" href="${u}">${t}</a>`;
  /* Décisions et articles cités dans un texte, avec l’explication du site. */
  function references(t, mat, max) {
    const vus = new Set(), o = []; Liens.reperer(t, mat).forEach(r => { if (vus.has(r[2]) || o.length >= max) return; vus.add(r[2]);
      const d = r[2].includes('#/arret/') && toutesDecisions().find(a => lienJuris(a) === r[2]), a = !d && CD.articles.find(x => r[2].endsWith('id=' + x.id));
      if (d) o.push(`<p>${lien(r[2], d.ref)}</p>${[['Faits', d.faits], ['Solution', d.solution], ['Portée', d.portee]].map(([n, x]) => x ? `<p><strong>${n} :</strong> ${x}</p>` : '').join('')}`);
      else if (a && CD.explications[a.id]) o.push(`<p>${lien(r[2], a.ref)}</p>${CD.texte(CD.explications[a.id])}`); }); return o;
  }
  function developper(t, sujet, e, max) { // décisions et articles cités, puis passage du cours le plus proche
    const o = references(t, e.matiere, 3);
    const de = u => CD.fiches.find(f => u === '#/fiche/' + f.id), f = Assistant.chercher(t + ' ' + sujet, 40).filter(([x]) => { const y = x.s !== 'Lexique' && de(x.u); return y && !y.perso && y.matiere === e.matiere && !/methode/.test(y.id); }).sort((a, b) => b[1] * (b[0].u.endsWith('/' + e.fiche) ? 1.2 : 1) - a[1] * (a[0].u.endsWith('/' + e.fiche) ? 1.2 : 1))[0];
    if (f) o.push(Assistant.court(f[0].h, t + ' ' + t + ' ' + sujet, o.length ? 260 : max) + `<p class="nb g">Dans le cours : ${lien(f[0].u, net(f[0].t))}</p>`);
    return o.join('');
  }
  const repere = (a, t) => { const m = [...new Set(Assistant.mots(net(a)))], d = new Set(Assistant.mots(t)); return m.length && m.filter(x => d.has(x)).length / m.length >= .5; };
  function correction(e) {
    const x = e.sujets[Etat.oral[e.id]], s = net(x.sujet), t = prises[cle(e)]?.texte || '', n = x.attendus.length, min = e.passage, par = Math.max(1, Math.round((min - 2) / Math.max(1, n) * 2) / 2); Etat.points = {};
    return `<h2>Correction</h2><div class="corr"><h3>Déroulé conseillé, ${min} min</h3><div class="rich"><ul><li><strong>Introduction, 1 min :</strong> définis les mots du sujet, cite le texte principal, pose la question et annonce ton plan.</li><li><strong>Développement :</strong> ${pluriel(n, 'point')} à traiter, environ ${String(par).replace('.', ',')} min chacun. Pour chaque point : la règle, son texte ou son arrêt, puis un exemple.</li><li><strong>Conclusion, 1 min :</strong> réponds à la question en une phrase, puis ouvre sur une limite ou une réforme.</li></ul></div></div>
      ${x.correction ? `<div class="corr"><h3>Réponse rédigée</h3><div class="rich">${x.correction}</div></div>` : ''}
      <div class="corr"><h3>Les points attendus, expliqués</h3><p>${t ? 'La comparaison avec ta transcription est automatique : elle repère des mots, pas la qualité du raisonnement. Corrige-la si besoin.' : 'Réécoute-toi, puis dis pour chaque point si tu l’as traité.'}</p>${x.attendus.map((a, i) => { const r = t && repere(a, t); return `<section class="att"><h4>${i + 1}. ${a}${t ? ` <span class="tag ${r ? 'v' : 'o'}">${r ? 'Repéré dans ton oral' : 'Pas repéré'}</span>` : ''}</h4><div class="rich">${e.perso ? '' : developper(net(a), s, e, 620) || '<p>Le cours ne consacre pas de partie à ce point. Relie-le à la règle du point précédent.</p>'}</div><div class="bar"><span>L’as-tu traité ?</span><div class="seg" role="group" aria-label="Point ${i + 1}">${[['0', 'Non'], ['.5', 'En partie'], ['1', 'Oui, avec précision']].map(([v, l]) => `<button data-a="oral-point" data-i="${i}" data-v="${v}" aria-pressed="false">${l}</button>`).join('')}</div></div></section>`; }).join('')}<p id="bilan" role="status"></p></div>
      ${x.questions.length ? `<div class="corr"><h3>Questions du jury : les passages du cours pour répondre</h3>${x.questions.map(q => `<section class="att"><h4>${q}</h4><div class="rich">${e.perso ? '<p>Vérifie ta réponse dans ta fiche.</p>' : developper(net(q), s, e, 480) || '<p>Réponds avec la règle, un texte et un exemple.</p>'}</div></section>`).join('')}</div>` : ''}
      <div class="corr"><h3>Réécoute-toi avec cette liste</h3><div class="rich"><ul><li>Le plan est annoncé et on entend le passage d’une partie à l’autre.</li><li>Chaque règle a son article ou son arrêt, avec la date.</li><li>Les phrases sont courtes, sans « euh » répétés ni lecture.</li><li>Le temps est respecté, à une minute près.</li></ul></div></div>${Vues.bareme(e)}`;
  }
  document.addEventListener('input', ev => { if ('oralTexte' in ev.target.dataset) { const p = prises[cle(ex())]; if (p) p.texte = ev.target.value; } });
  window.addEventListener('hashchange', () => arreter());
  return { bloc, vider, arreter, correction, references, A: {
    'oral-debut': debut, 'oral-stop'() { arreter(); }, 'oral-transcrire'() { transcrire(cle(ex())); }, 'oral-annuler'() { Transcription.arreter(); }, 'oral-suppr'() { effacer(cle(ex())); maj(); },
    'oral-notes'() { const t = $(`[data-rep][data-k="s${Etat.oral[ex().id]}"]`), p = prises[cle(ex())]; if (!p?.texte.trim()) return toast('La transcription est vide.'); t.value = (t.value.trim() ? t.value.trim() + '\n\n' : '') + p.texte.trim(); t.dispatchEvent(new Event('input', { bubbles: true })); toast('Ajouté à tes notes'); },
    'oral-corrige'(b) { const c = $('#corrige'), e = ex(); c.innerHTML = correction(e); c.hidden = false; b.textContent = 'Actualiser la correction'; $$('.corr .rich', c).forEach(z => Liens.poser(z, e.matiere)); c.scrollIntoView({ behavior: 'smooth' }); },
    'oral-point'(b) {
      const e = ex(), n = e.sujets[Etat.oral[e.id]].attendus.length; Etat.points[b.dataset.i] = +b.dataset.v; $$(`[data-a=oral-point][data-i="${b.dataset.i}"]`).forEach(x => x.setAttribute('aria-pressed', x === b));
      const f = Object.keys(Etat.points).length, s = Object.values(Etat.points).reduce((a, c) => a + c, 0), i = e.bareme.findIndex(x => /attendu|contenu|fond/i.test(x.critere));
      $('#bilan').textContent = f < n ? `${f} points évalués sur ${n}.` : `Tu as traité ${String(s).replace('.', ',')} points sur ${n}.${i >= 0 ? ` Cela compte pour ${(s / n * e.bareme[i].points).toFixed(1).replace('.', ',')} sur ${e.bareme[i].points} dans ta note.` : ''}`;
      if (f === n && i >= 0) { Etat.notes[i] = s / n; $$(`[data-a=note][data-i="${i}"]`).forEach(x => x.setAttribute('aria-pressed', +x.dataset.v === s / n)); App.total(); }
    },
  } };
})();
