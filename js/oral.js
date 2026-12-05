/* Oraux : enregistrement de la voix, transcription et correction détaillée.
   L’audio et sa transcription restent en mémoire : rien n’est envoyé au site ni écrit sur l’appareil. */
const Oral = (() => {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition, prises = {}; let cours = null;
  const cle = e => e.id + '/' + Etat.oral[e.id], mmss = s => `${s / 60 | 0}:${Donnees.p2(Math.floor(s % 60))}`;
  function bloc(e) {
    const p = prises[cle(e)], ici = cours?.k === cle(e);
    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) return '<p class="note">Ce navigateur ne permet pas d’enregistrer ta voix.</p>';
    return `<div id="prise" class="form"><h3>Enregistre-toi</h3>${ici ? `<p role="status"><span class="rouge"></span> Enregistrement : <strong data-dur>${mmss((Date.now() - cours.t0) / 1000)}</strong></p><div><button class="btn danger" data-a="oral-stop">Arrêter l’enregistrement</button></div><p class="nb g" data-direct>${esc(cours.texte + cours.bout) || (cours.sr ? 'La transcription s’affichera ici.' : '')}</p>`
      : `${p ? `<audio controls src="${p.url}"></audio><label class="champ">Transcription, à corriger si besoin<textarea rows="7" data-oral-texte placeholder="Aucune parole reconnue. Tu peux écrire ici les points que tu as dits.">${esc(p.texte)}</textarea></label>${p.avis ? `<p class="note">${p.avis}</p>` : ''}<div class="actions"><button class="btn gris" data-a="oral-notes">Copier dans mes notes</button><button class="btn gris" data-a="oral-suppr">Effacer l’enregistrement</button></div>` : ''}
      ${SR ? '<label class="ad-c"><input type="checkbox" data-oral-sr checked> Transcrire ma voix en texte</label>' : '<p class="note">La transcription n’existe pas dans ce navigateur. Utilise Chrome, Edge ou Safari.</p>'}<div><button class="btn" data-a="oral-debut">${p ? 'Recommencer' : 'Démarrer l’enregistrement'}</button></div><p class="nb g">L’audio reste dans cette page et disparaît quand tu te déconnectes, actualises ou fermes le site.${SR ? ' Pour la transcription, ton navigateur peut envoyer ta voix à son propre service (Google, Microsoft ou Apple). Décoche la case pour l’éviter.' : ''}</p>`}</div>`;
  }
  const ex = () => CD.exercices.find(e => location.hash === '#/exercice/' + e.id), maj = () => { const z = $('#prise'), e = ex(); if (z && e) z.outerHTML = bloc(e); };
  async function debut() {
    if (cours) return; const e = ex(), k = cle(e), veut = !!$('[data-oral-sr]')?.checked; let flux;
    try { flux = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (x) { return toast(x.name === 'NotFoundError' ? 'Aucun micro trouvé.' : 'Micro refusé. Autorise-le dans les réglages du navigateur, puis réessaie.'); }
    if (ex() !== e || cle(e) !== k || cours) return flux.getTracks().forEach(t => t.stop());
    effacer(k); const m = new MediaRecorder(flux), c = cours = { k, m, flux, t0: Date.now(), texte: '', bout: '', morceaux: [], sr: null, avis: '' };
    m.ondataavailable = v => { if (v.data.size) c.morceaux.push(v.data); };
    m.onstop = () => { clearInterval(c.h); flux.getTracks().forEach(t => t.stop()); const b = new Blob(c.morceaux, { type: m.mimeType || 'audio/webm' }); if (!c.jeter) { if (veut && SR && !(c.texte + c.bout).trim() && !c.avis) c.avis = 'Aucun texte reconnu. Sur certains téléphones, le micro ne peut pas enregistrer et transcrire en même temps.'; prises[k] = { url: URL.createObjectURL(b), texte: (c.texte + c.bout).trim(), avis: c.avis }; } if (cours === c) cours = null; maj(); };
    m.start(1000); if (veut && SR) ecouter(c, flux.getAudioTracks()[0]);
    c.h = setInterval(() => { const d = $('[data-dur]'); if (d) d.textContent = mmss((Date.now() - c.t0) / 1000); if (Date.now() - c.t0 > 36e5) arreter(); }, 500); maj();
  }
  function ecouter(c, piste) {
    const r = c.sr = new SR(); r.lang = 'fr-FR'; r.continuous = true; r.interimResults = true;
    r.onresult = v => { let b = ''; for (let i = v.resultIndex; i < v.results.length; i++) { const t = v.results[i][0].transcript.trim(); if (v.results[i].isFinal) c.texte += (c.texte ? ' ' : '') + t; else b += ' ' + t; } c.bout = b; const z = $('[data-direct]'); if (z) z.textContent = c.texte + c.bout; };
    r.onerror = v => { if (/not-allowed|service|language|network|audio-capture/.test(v.error)) { c.fin = true; c.avis = 'La transcription s’est arrêtée : le service de ton navigateur n’est pas disponible. L’audio est bien enregistré.'; } };
    r.onend = () => { if (c.bout) { c.texte += c.bout; c.bout = ''; } if (cours === c && !c.fin && c.m.state === 'recording') setTimeout(() => { try { if (cours === c && !c.fin) r.start(); } catch { /* déjà relancée */ } }, 250); };
    try { r.start(piste); } catch { try { r.start(); } catch { c.avis = 'La transcription n’a pas pu démarrer.'; } }
  }
  function arreter(jeter) { const c = cours; if (!c || c.fini) return; c.fini = c.fin = true; c.jeter = jeter; try { c.sr?.stop(); } catch { /* déjà arrêtée */ } setTimeout(() => { if (c.m.state !== 'inactive') c.m.stop(); }, jeter || !c.sr ? 0 : 700); }
  function effacer(k) { if (prises[k]) { URL.revokeObjectURL(prises[k].url); delete prises[k]; } }
  const vider = () => { arreter(true); Object.keys(prises).forEach(effacer); };

  /* ---------- Correction ---------- */
  const net = sansHtml, lien = (u, t) => `<a class="lien" href="${u}">${t}</a>`;
  function developper(t, sujet, e, max) { // décisions et articles cités, puis passage du cours le plus proche
    const refs = Liens.reperer(t, e.matiere), vus = new Set(), o = [];
    refs.forEach(r => { if (vus.has(r[2]) || o.length > 2) return; vus.add(r[2]);
      const d = r[2].includes('?a=') && toutesDecisions().find(a => lienJuris(a) === r[2]), a = !d && CD.articles.find(x => r[2].endsWith('id=' + x.id));
      if (d) o.push(`<p>${lien(r[2], d.ref)}</p>${[['Faits', d.faits], ['Solution', d.solution], ['Portée', d.portee]].map(([n, x]) => x ? `<p><strong>${n} :</strong> ${x}</p>` : '').join('')}`);
      else if (a && CD.explications[a.id]) o.push(`<p>${lien(r[2], a.ref)}</p>${CD.texte(CD.explications[a.id])}`); });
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
  return { bloc, vider, arreter, correction, A: {
    'oral-debut': debut, 'oral-stop'() { arreter(); }, 'oral-suppr'() { effacer(cle(ex())); maj(); },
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
