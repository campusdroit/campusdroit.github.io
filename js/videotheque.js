/* Vidéothèque : cours en vidéo, chapitre par chapitre.
   Catalogue : contenu/videotheque.js (CD.videotheque) ; sous-titres et plan : videos/<cours>/chapitre-NN.json, chargés à l’ouverture.
   Ces fichiers sont produits par outils/video/publier.py après validation ; le navigateur ne les modifie jamais.
   Seule donnée gardée : la position de lecture de chaque chapitre, sur cet appareil (localStorage). */
const Videotheque = (() => {
  const cat = () => (Array.isArray(CD.videotheque) ? CD.videotheque : []);
  const nn = n => String(n).padStart(2, '0'), fmt = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
  const duree = s => s >= 60 ? `${Math.round(s / 60)} min` : `${s} s`;
  const CLE = (c, n) => `campusdroit:video:${c}:${n}`;
  const pos = (c, n) => { try { return +localStorage.getItem(CLE(c, n)) || 0; } catch { return 0; } };
  const trouver = id => { const m = /^([a-z0-9-]+)-(\d{1,2})$/.exec(id || ''); const c = m && cat().find(x => x.id === m[1]); const ch = c?.chapitres.find(x => x.n === +m[2]); return ch ? { c, ch } : null; };

  function liste() {
    const t = titre('Vidéothèque', 'Les cours expliqués en vidéo, chapitre par chapitre : sous-titres, transcription, plan cliquable et reprise là où tu t’es arrêté.');
    if (!cat().length) return t + '<div class="carte vide"><h2>Aucune vidéo pour l’instant</h2><p>Les premiers cours en vidéo paraîtront ici.</p></div>';
    return t + cat().map(c => {
      const total = c.chapitres.reduce((a, x) => a + x.duree, 0);
      return `<section class="carte vt-cours"><div class="tags"><span class="tag o">${pluriel(c.chapitres.length, 'chapitre')}${c.prevus > c.chapitres.length ? ` sur ${c.prevus}` : ''}</span><span class="tag">${duree(total)} au total</span></div>
        <h2>${esc(c.titre)}</h2>${c.description ? `<p class="vt-desc">${esc(c.description)}</p>` : ''}
        <ol class="vt-liste">${c.chapitres.map(x => { const p = pos(c.id, x.n), pc = Math.min(100, Math.round(p / x.duree * 100));
          return `<li><a href="#/videotheque/${c.id}-${x.n}"><span class="vt-n">${x.n}</span><span class="vt-t">${esc(x.titre)}<small>${duree(x.duree)}${x.questions ? ` · ${pluriel(x.questions, 'question')}` : ''}${pc >= 95 ? ' · vu' : pc > 2 ? ` · en cours (${pc} %)` : ''}</small></span>${pc > 2 ? `<span class="vt-barre"><i style="width:${pc}%"></i></span>` : ''}</a></li>`; }).join('')}</ol></section>`;
    }).join('');
  }

  function vue(id) {
    if (!id) return liste();
    const f = trouver(id);
    if (!f) return '<div class="carte vide"><h2>Vidéo introuvable</h2><p>Elle a peut-être été retirée.</p><a class="btn" href="#/videotheque">Revenir à la vidéothèque</a></div>';
    const { c, ch } = f, i = c.chapitres.indexOf(ch), prec = c.chapitres[i - 1], suiv = c.chapitres[i + 1];
    const vit = [0.75, 1, 1.25, 1.5, 2].map(x => `<button class="btn gris" data-vt-vit="${x}" aria-pressed="${x === 1}">${String(x).replace('.', ',')}×</button>`).join('');
    return `<p class="vt-fil"><a href="#/videotheque">Vidéothèque</a> · ${esc(c.titre)}</p>
      <div class="vt-grille"><section class="vt-princ"><h1 class="vt-h1">Chapitre ${ch.n} — ${esc(ch.titre).replace(/ ([:;!?»])/g, '\u00a0$1')}</h1>
        <div class="vt-cadre" id="vt-cadre"><video id="vt-v" controls playsinline preload="metadata"${ch.affiche ? ` poster="videos/${c.id}/chapitre-${nn(ch.n)}.jpg"` : ''} src="videos/${c.id}/chapitre-${nn(ch.n)}.mp4"></video><button class="btn clair vt-quitter" id="vt-quitter">${ic('fermer')} Quitter</button></div>
        <div class="vt-outils"><span class="vt-m">Vitesse</span>${vit}<button class="btn gris" id="vt-cc" aria-pressed="true">Sous-titres</button><button class="btn gris" id="vt-pe">${ic('plein')} Plein écran</button></div>
        <div class="vt-nav">${prec ? `<a class="btn gris" href="#/videotheque/${c.id}-${prec.n}">${ic('gauche')} Chapitre ${prec.n}</a>` : '<span></span>'}${suiv ? `<a class="btn" href="#/videotheque/${c.id}-${suiv.n}">Chapitre ${suiv.n} ${ic('droite')}</a>` : ''}</div>
        <section class="carte vt-eval" id="vt-eval" hidden></section>
        <div class="carte vt-trans"><div class="vt-tt"><h2>Transcription</h2><label><input type="checkbox" id="vt-suivre" checked> Suivre la lecture</label></div><div id="vt-t" aria-live="off"><p class="vt-m">Chargement…</p></div></div></section>
        <aside class="carte vt-plan"><h2>Plan du chapitre</h2><div id="vt-p"></div></aside></div>`;
  }

  /* Évaluation facultative en fin de vidéo : réponse expliquée tout de suite, note à la fin. Rien n’est enregistré. */
  function evaluer(el, Q) {
    if (!el || !Array.isArray(Q) || !Q.length) return;
    let justes = 0, faites = 0; el.hidden = false;
    el.innerHTML = `<h2>Vérifie que tu as compris</h2><p class="vt-m">${pluriel(Q.length, 'question')} sur cette vidéo.</p><ol>${Q.map((q, i) => `<li data-q="${i}"><p>${esc(q.question)}</p><div class="vt-choix">${q.choix.map((x, j) => `<button type="button" class="btn gris" data-r="${j}">${esc(x)}</button>`).join('')}</div><div class="vt-expl" aria-live="polite"></div></li>`).join('')}</ol><p class="vt-note" role="status"></p>`;
    el.onclick = e => {
      const b = e.target.closest('[data-r]'); if (!b || b.disabled) return;
      const li = b.closest('li'), q = Q[+li.dataset.q], bon = +b.dataset.r === q.bonne; faites++; if (bon) justes++;
      li.querySelectorAll('[data-r]').forEach(x => { x.disabled = true; if (+x.dataset.r === q.bonne) x.classList.add('juste'); }); if (!bon) b.classList.add('faux');
      li.querySelector('.vt-expl').innerHTML = `<b>${bon ? 'Exact.' : 'Ce n’est pas la bonne réponse.'}</b> ${esc(q.explication || '')}`;
      if (faites === Q.length) { el.querySelector('.vt-note').innerHTML = `<b>${justes} / ${Q.length}</b> <button type="button" class="btn gris" data-refaire>Recommencer</button>`; el.querySelector('[data-refaire]').onclick = ev => { ev.stopPropagation(); evaluer(el, Q); }; }
    };
  }

  /* Branche le lecteur après affichage. La page peut changer pendant le chargement : on vérifie que la vidéo est toujours là. */
  async function monter(id) {
    const f = trouver(id), v = document.getElementById('vt-v'); if (!f || !v) return;
    const { c, ch } = f, cle = CLE(c.id, ch.n), cadre = document.getElementById('vt-cadre'), zone = document.getElementById('vt-t');
    let D; try { const r = await fetch(`videos/${c.id}/chapitre-${nn(ch.n)}.json`); if (!r.ok) throw 0; D = await r.json(); } catch { if (zone.isConnected) zone.innerHTML = '<p class="vt-m">La transcription n’a pas pu être chargée. Vérifie ta connexion.</p>'; return; }
    if (!v.isConnected) return;
    const aller = a => { v.currentTime = a + 0.01; v.play().catch(() => {}); };
    const piste = v.addTextTrack('subtitles', 'Français', 'fr'); D.st.forEach(([a, b, t]) => piste.addCue(new VTTCue(a, b, t))); piste.mode = 'showing';
    const P = D.plan.map(([a, t]) => { const x = document.createElement('button'); x.type = 'button'; x.innerHTML = `<small>${fmt(a)}</small>`; x.append(t); x.onclick = () => aller(a); document.getElementById('vt-p').append(x); return [a, x]; });
    const T = []; zone.innerHTML = '';
    D.plan.forEach(([a, t], i) => { const b = D.plan[i + 1]?.[0] ?? 1e9, s = document.createElement('section'), h = document.createElement('h3'), p = document.createElement('p');
      h.innerHTML = `<small>${fmt(a)}</small>`; h.append(t); h.onclick = () => aller(a);
      D.st.filter(([x]) => x >= a && x < b).forEach(([x, , txt]) => { const e = document.createElement('span'); e.textContent = txt; e.onclick = () => aller(x); p.append(e, ' '); T.push([x, e]); });
      s.append(h, p); zone.append(s); });
    evaluer(document.getElementById('vt-eval'), D.evaluation);
    const marquer = (L, t) => { let k = -1; L.forEach(([a], i) => { if (a <= t) k = i; }); L.forEach(([, x], i) => x.classList.toggle('on', i === k)); return L[k]?.[1]; };
    let dernier, ecrit = 0;
    v.ontimeupdate = () => { marquer(P, v.currentTime); const x = marquer(T, v.currentTime);
      if (x && x !== dernier) { dernier = x; if (document.getElementById('vt-suivre')?.checked) zone.scrollTop = x.offsetTop - zone.offsetTop - zone.clientHeight / 3; }
      if (Date.now() - ecrit > 3000) { ecrit = Date.now(); try { localStorage.setItem(cle, Math.floor(v.currentTime)); } catch { } } };
    v.onended = () => { try { localStorage.setItem(cle, Math.floor(v.duration)); } catch { } };
    const reprendre = () => { const t = pos(c.id, ch.n); if (t > 2 && t < v.duration - 5) v.currentTime = t; };
    v.readyState >= 1 ? reprendre() : v.addEventListener('loadedmetadata', reprendre, { once: true });
    $$('[data-vt-vit]').forEach(b => b.onclick = () => { v.playbackRate = +b.dataset.vtVit; $$('[data-vt-vit]').forEach(x => x.setAttribute('aria-pressed', x === b)); });
    document.getElementById('vt-cc').onclick = e => { const on = piste.mode !== 'showing'; piste.mode = on ? 'showing' : 'hidden'; e.currentTarget.setAttribute('aria-pressed', on); };
    /* Plein écran : vrai plein écran si le navigateur l’accepte, sinon la vidéo occupe toute la fenêtre ; sur iPhone, plein écran natif de la vidéo. */
    const cinema = on => { cadre.classList.toggle('cinema', on); document.body.style.overflow = on ? 'hidden' : ''; };
    const plein = () => {
      if (cadre.classList.contains('cinema')) return cinema(false);
      if (document.fullscreenElement || document.webkitFullscreenElement) return (document.exitFullscreen || document.webkitExitFullscreen).call(document);
      if (v.webkitEnterFullscreen && /iPhone|iPod/.test(navigator.userAgent)) return v.webkitEnterFullscreen();
      const fs = cadre.requestFullscreen || cadre.webkitRequestFullscreen;
      if (fs && (document.fullscreenEnabled || document.webkitFullscreenEnabled)) { Promise.resolve(fs.call(cadre)).catch(() => {}); return setTimeout(() => { if (!document.fullscreenElement && !document.webkitFullscreenElement) cinema(true); }, 400); }
      cinema(true);
    };
    document.getElementById('vt-pe').onclick = plein; document.getElementById('vt-quitter').onclick = () => cinema(false);
    v.ondblclick = e => { e.preventDefault(); plein(); };
  }
  /* Quitter la page ferme le mode « fenêtre entière ». */
  addEventListener('hashchange', () => { document.body.style.overflow = ''; });
  addEventListener('keydown', e => { const c = document.getElementById('vt-cadre'); if (e.key === 'Escape' && c?.classList.contains('cinema')) { c.classList.remove('cinema'); document.body.style.overflow = ''; } });
  return { vue, monter };
})();
Vues.videotheque = id => Videotheque.vue(id);
