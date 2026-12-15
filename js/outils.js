/* Petits outils d'affichage et graphiques SVG. */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const duree = s => { const m = Math.round(s / 60), h = Math.floor(m / 60); return h ? `${h} h ${Donnees.p2(m % 60)}` : `${m} min`; };
const pluriel = (n, mot, p = mot + 's') => `${n} ${n > 1 ? p : mot}`;
const dateFr = (d, o) => new Date(d).toLocaleDateString('fr-FR', o);
const maj1 = s => s.charAt(0).toUpperCase() + s.slice(1);
const joursCourts = ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'];

const TRACES = {
  video: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m10 9.2 5 2.800-5 2.800z"/>', etoile: '<path d="m12 3.500 2.600 5.300 5.900.9-4.300 4.100 1 5.800L12 16.800l-5.200 2.800 1-5.800-4.300-4.100 5.900-.9z"/>', plein: '<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>', reduire: '<path d="M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5"/>',
  espace: '<path d="M3.500 5.500A1.500 1.500 0 0 1 5 4h14a1.500 1.500 0 0 1 1.500 1.500v13A1.500 1.500 0 0 1 19 20H5a1.500 1.500 0 0 1-1.500-1.500zM12 4v16M3.500 8.500h17"/>',
  accueil: '<path d="m4 10.500 8-6.500 8 6.500V19a1.500 1.500 0 0 1-1.500 1.500h-13A1.500 1.500 0 0 1 4 19z"/><path d="M9 16h6"/>',
  matieres: '<path d="M3.500 6.500A1.500 1.500 0 0 1 5 5h4l2.500 3H19a1.500 1.500 0 0 1 1.500 1.500V18a1.500 1.500 0 0 1-1.500 1.500H5A1.500 1.500 0 0 1 3.500 18z"/>',
  fiches: '<path d="M6 3.500h12A1.500 1.500 0 0 1 19.500 5v14a1.500 1.500 0 0 1-1.500 1.500H6A1.500 1.500 0 0 1 4.500 19V5A1.500 1.500 0 0 1 6 3.500zM8.500 8.500h7M8.500 12h7M8.500 15.500h4"/>',
  exercices: '<path d="m4 20 1-4.500L16.500 4 20 7.500 8.500 19zM14 6.500l3.500 3.500"/>',
  planning: '<rect x="3.500" y="5" width="17" height="15.500" rx="2.500"/><path d="M3.500 10h17M8 3v4M16 3v4M8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01"/>',
  minuteur: '<circle cx="12" cy="13.500" r="7.500"/><path d="M12 9.500v4l2.500 1.500M9.500 2.500h5"/>',
  performances: '<rect x="3.500" y="3.500" width="17" height="17" rx="4"/><path d="m7 14 3-3.500 3 2.500 4-5"/>',
  parametres: '<circle cx="12" cy="12" r="3"/><path d="m12 2.800 2 2.700 3.300-.7.700 3.300 2.800 1.900-1.700 2.900.7 3.300-3.400.700L14.500 20h-5l-1.900-3.100-3.400-.7.700-3.300L3.200 10 6 8.100l.7-3.300 3.300.7z"/>',
  fleche: '<path d="M4 12h16M14 6l6 6-6 6"/>', gauche: '<path d="m14.500 6-6 6 6 6"/>', droite: '<path d="m9.500 6 6 6-6 6"/>', bas: '<path d="m5 9 7 7 7-7"/>', haut: '<path d="m6 15 6-6 6 6"/>', fermer: '<path d="M6 6l12 12M18 6 6 18"/>',
  recherche: '<circle cx="10.500" cy="10.500" r="6.500"/><path d="m15.500 15.500 5 5"/>', cloche: '<path d="M12 3a6 6 0 0 0-6 6v4l-2 4h16l-2-4V9a6 6 0 0 0-6-6zM10 20h4"/>',
  horloge: '<circle cx="12" cy="12" r="9" fill="currentColor"/><path d="M12 7v5l3 2" stroke="#000"/>', rythme: '<rect x="3" y="4" width="18" height="16" rx="4" fill="currentColor"/><path d="M5.500 12.500h3l2-3.500 3 6 2-2.500h3" stroke="#000"/>',
  journal: '<path d="M5 4.500h11.500A1.500 1.500 0 0 1 18 6v12.500a1.500 1.500 0 0 0 1.500 1.500H6a2.500 2.500 0 0 1-2.500-2.500V6A1.500 1.500 0 0 1 5 4.500z"/><path d="M18 9h1.500A1.500 1.500 0 0 1 21 10.500v8a1.500 1.500 0 0 1-1.500 1.500M7 8.500h7M7 12h7M7 15.500h4"/>',
  livre: '<path d="M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zM12 6v14"/>', coupe: '<path d="M7 4h10v6a5 5 0 0 1-10 0zM7 6H3.500c0 4 1.500 5 3.700 5M17 6h3.500c0 4-1.500 5-3.700 5M12 15v4M8 20h8"/>',
  balance: '<path d="M12 3.500v16M7.500 20h9M5 6.500h14M5 6.500l-3 7h6zM19 6.500l-3 7h6z"/><path d="M2 13.500a3 3 0 0 0 6 0M16 13.500a3 3 0 0 0 6 0" fill="currentColor"/>',
  qcm: '<path d="m3.500 6 1.500 1.500L8 4.500M3.500 13l1.500 1.500 3-3M11.500 6h9M11.500 13h9M11.500 19.500h9M4 19.500h3"/>', cas: '<rect x="3.500" y="7.500" width="17" height="12.500" rx="2.500"/><path d="M9 7.500V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2.500M3.500 13h17"/>',
  commentaire: '<path d="m13.500 4 6.500 6.500M10.500 7l6.500 6.500M12 12l-8 8M15 2.500 9 8.500M21.500 9l-6 6M12 21h9"/>', question: '<circle cx="12" cy="12" r="8.800"/><path d="M9.500 9.500a2.600 2.600 0 1 1 3.700 2.400c-.8.400-1.200.9-1.200 1.800M12 17h.01"/>',
  oral: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3M8.500 21h7"/>', methode: '<path d="M9 5h10M9 12h10M9 19h10"/><path d="M4 4.500l1.200 1.200L7.500 3.500M4 11.500l1.200 1.200 2.300-2.200M4 18.500l1.200 1.200 2.300-2.200"/>', plus: '<path d="M12 5v14M5 12h14"/>', menu: '<path d="M4 7h16M4 12h16M4 17h16"/>', imprimer: '<path d="M7 8V3.500h10V8M7 17H4.500A1.500 1.500 0 0 1 3 15.500v-6A1.500 1.500 0 0 1 4.500 8h15A1.500 1.500 0 0 1 21 9.500v6a1.500 1.500 0 0 1-1.500 1.500H17M7 14h10v6.500H7z"/>',
};
const ic = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${TRACES[n]}</svg>`;
const flamme = on => `<svg viewBox="0 0 19 22" aria-hidden="true"><path d="M10 0c1 4-4 5.500-4 10C4.500 9 4.500 7.500 4.700 6 2 8.500 0 11 0 14.300 0 19 4 22 9.400 22S19 19 19 14c0-5-4.500-7-5.300-11-.9 1-1.200 2-1.200 3.500C12.500 4 12 1.500 10 0z" fill="${on ? 'var(--accent)' : '#b2b2b5'}"/><path d="M9.700 10c.4 3-3.700 4-3.700 7.300C6 19.800 7.600 21 9.500 21s3.800-1.300 3.800-3.600c0-3.200-2.800-4-3.600-7.400z" fill="${on ? 'var(--vif)' : '#dedee0'}"/></svg>`;

/* Courbe lisse qui ne dépasse jamais les valeurs (interpolation monotone). */
function courbe(p) {
  const n = p.length, m = [], s = [];
  for (let i = 0; i < n - 1; i++) s.push((p[i + 1][1] - p[i][1]) / (p[i + 1][0] - p[i][0]));
  for (let i = 0; i < n; i++) m.push(i === 0 ? s[0] : i === n - 1 ? s[n - 2] : s[i - 1] * s[i] <= 0 ? 0 : 2 * s[i - 1] * s[i] / (s[i - 1] + s[i]));
  let d = `M${p[0][0]} ${p[0][1]}`;
  for (let i = 0; i < n - 1; i++) { const h = (p[i + 1][0] - p[i][0]) / 3; d += `C${(p[i][0] + h).toFixed(1)} ${(p[i][1] + m[i] * h).toFixed(1)} ${(p[i + 1][0] - h).toFixed(1)} ${(p[i + 1][1] - m[i + 1] * h).toFixed(1)} ${p[i + 1][0].toFixed(1)} ${p[i + 1][1].toFixed(1)}`; }
  return d;
}
const bulle = t => `data-bulle="${esc(t)}"`;
const jourLong = d => maj1(dateFr(d, { weekday: 'long', day: 'numeric', month: 'long' }));

const Graph = {
  aire(el, dec) {
    const j = Donnees.periode(dec), v = j.map(d => Donnees.total(d)), W = el.clientWidth || 400, H = 142, max = Math.max(3600, ...v);
    const pts = v.map((s, i) => [i * W / 6, H - 14 - (s / max) * (H - 24)]), c = courbe(pts);
    el.innerHTML = `<svg width="${W}" height="${H}" role="img" aria-label="Temps par jour : ${esc(j.map((d, i) => `${joursCourts[d.getDay()]} ${duree(v[i])}`).join(', '))}"><defs><linearGradient id="ga" x2="0" y2="1"><stop stop-color="var(--accent)" stop-opacity=".75"/><stop offset="1" stop-color="var(--accent)" stop-opacity=".04"/></linearGradient></defs><path d="${c}L${W} ${H}L0 ${H}Z" fill="url(#ga)"/><path d="${c}" fill="none" stroke="var(--accent)" stroke-width="2"/>${pts.map((p, i) => `<rect x="${p[0] - W / 12}" y="0" width="${W / 6}" height="${H}" fill="transparent" ${bulle(`${jourLong(j[i])} : ${duree(v[i])}`)}/>`).join('')}</svg>`;
  },
  rythme(el, dec) {
    const W = el.clientWidth || 600, H = el.clientHeight || 152, x0 = 52, y0 = 10, y1 = H - 27, n = 56, l = (W - x0) / n;
    const bornes = [[0, 40], [40, 48], [48, 56], [56, 64], [64, 72], [72, 80], [80, 88], [88, 96]]; // en quarts d'heure
    const j = Donnees.periode(dec), v = [], moy = [];
    j.forEach(d => bornes.forEach(([a, b]) => { v.push(Donnees.total(d, a, b)); let s = 0; for (let k = 1; k <= 4; k++) s += Donnees.total(Donnees.plus(d, -7 * k), a, b); moy.push(s / 4); }));
    const max = Math.max(3600, ...v, ...moy), pas = max > 7200 ? 3600 : 1800, haut = Math.ceil(max / pas) * pas, y = s => y1 - s / haut * (y1 - y0);
    const pics = [...v.keys()].filter(i => v[i] > 0).sort((a, b) => v[b] - v[a]).reduce((r, i) => (r.length < 2 && r.every(k => Math.abs(k - i) > 5) ? [...r, i] : r), []);
    const plage = b => b === 0 ? 'avant 10 h' : `${bornes[b][0] / 4} h à ${bornes[b][1] / 4} h`;
    let o = `<svg role="img" aria-label="Temps de révision par créneau sur 7 jours, comparé à la moyenne des 4 semaines précédentes"><defs><linearGradient id="gg" x2="0" y2="1"><stop stop-color="#ececee"/><stop offset="1" stop-color="#cfcfd2"/></linearGradient><linearGradient id="go" x2="0" y2="1"><stop stop-color="var(--vif)"/><stop offset="1" stop-color="var(--accent)"/></linearGradient></defs>`;
    for (let i = 0; i <= 2; i++) { const s = haut * i / 2; o += `<text x="0" y="${y(s) + 4}">${s === 0 ? '0' : duree(s)}</text><path d="M${x0} ${y(s)}H${W}" stroke="#ededef"/>`; }
    v.forEach((s, i) => { const h = Math.max(3, y1 - y(s)), o2 = s && pics.some(k => Math.abs(k - i) < 3); o += `<rect x="${x0 + i * l + .5}" y="${y1 - h}" width="${Math.max(1, l - 1)}" height="${h}" rx="1.500" fill="url(#${o2 ? 'go' : 'gg'})"/>`; });
    o += `<path d="${courbe(moy.map((_, i) => { const f = moy.slice(Math.max(0, i - 3), i + 4); return f.reduce((a, b) => a + b, 0) / f.length; }).map((s, i) => [x0 + (i + .5) * l, y(s)]))}" fill="none" stroke="#1c1c1e" stroke-width="1.400"/>`;
    pics.forEach(i => { o += `<circle cx="${x0 + (i + .5) * l}" cy="${y(v[i])}" r="4.500" fill="var(--accent)" stroke="#fff" stroke-width="1.500"/>`; });
    v.forEach((s, i) => { o += `<rect x="${x0 + i * l}" y="0" width="${l}" height="${y1}" fill="transparent" ${bulle(`${joursCourts[j[i / 8 | 0].getDay()]}, ${plage(i % 8)} : ${duree(s)} (moyenne ${duree(moy[i])})`)}/>`; });
    j.forEach((d, i) => { o += `<text x="${x0 + (i * 8 + 4) * l}" y="${H - 4}" text-anchor="middle">${joursCourts[d.getDay()]}</text>`; });
    el.innerHTML = o + '</svg>';
  },
  anneau(pct, libelle, coul, piste, n) {
    const C = 2 * Math.PI * 47;
    return `<div class="ann" ${bulle(`${libelle} : ${pluriel(n, 'exercice')}`)}><svg viewBox="0 0 104 104" aria-hidden="true"><circle cx="52" cy="52" r="47" fill="none" stroke="${piste}" stroke-width="5"/>${pct ? `<circle cx="52" cy="52" r="47" fill="none" stroke="${coul}" stroke-width="5" stroke-linecap="round" stroke-dasharray="${C * pct / 100} ${C}" transform="rotate(-90 52 52)"/>` : ''}</svg><div>${pct} %<small>${libelle}</small></div></div>`;
  },
};

/* Fenêtre de l’application (#dlg). Le bouton Retour de l’appareil la referme (voir js/nav.js). */
function dialogue(html) { const d = $('#dlg'); d.innerHTML = html; if (d.open) return; d.showModal(); const fini = Nav.etape(() => d.close(), () => d.open); d.addEventListener('close', fini, { once: true }); }

/* Fichiers produits par CampusDroit (guide, fiches en PDF, sauvegarde).
   Dans l’application installée (et sur iPhone ou iPad), un lien de téléchargement ouvrirait le fichier à la place de l’application,
   sans bouton de retour. On ouvre donc une fenêtre de CampusDroit : « Partager ou enregistrer » ouvre le menu du système
   (Enregistrer dans Fichiers, AirDrop, Mail…) au toucher, et « Ouvrir » affiche le fichier dans une fenêtre à part, qui se referme par « OK ».
   Dans un navigateur d’ordinateur ou d’Android : téléchargement classique. */
const Fichier = (() => {
  const ios = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const appli = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const objet = (blob, nom) => new File([blob], nom, { type: blob.type || 'application/octet-stream' });
  const partageable = (blob, nom) => { try { return !!navigator.canShare?.({ files: [objet(blob, nom)] }); } catch { return false; } };
  function telecharger(blob, nom) {
    const u = URL.createObjectURL(blob), a = document.createElement('a'); a.href = u; a.download = nom; a.rel = 'noopener';
    document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000);
  }
  async function partager(blob, nom, titre) {
    if (!partageable(blob, nom)) { telecharger(blob, nom); return 'telecharge'; }
    try { await navigator.share({ files: [objet(blob, nom)], title: titre || nom }); return 'partage'; }
    catch (e) { if (e.name === 'AbortError') return 'annule'; if (e.name === 'NotAllowedError') { toast('Touche à nouveau le bouton pour ouvrir le menu de partage.'); return 'refuse'; } telecharger(blob, nom); return 'telecharge'; }
  }
  /* Fenêtre « Ton fichier est prêt ». fichier : le contenu (ou sa promesse) ; url : adresse publique du fichier, s’il en a une. */
  let courant = null;
  function proposer(fichier, nom, titre, url) {
    const id = courant = {};
    const corps = b => {
      const p = b && partageable(b, nom), ouvrir = url ? new URL(url, location.href).href : '';
      return `<h2>${esc(titre || nom)}</h2>${!b ? '<p>Préparation du fichier…</p>' : `<p>${p ? 'Touche « Partager ou enregistrer », puis choisis <strong>Enregistrer dans Fichiers</strong>, une application ou un contact.' : 'Ton appareil ne propose pas le menu de partage ici.'}${ouvrir ? ' « Ouvrir » affiche le fichier dans une fenêtre à part : touche <strong>OK</strong> (ou la croix) pour revenir à CampusDroit.' : ''}</p>`}
        <div class="actions" style="margin-top:18px">${b && p ? '<button class="btn" data-fichier="partager">Partager ou enregistrer</button>' : ''}${b && ouvrir ? `<a class="btn gris" href="${esc(ouvrir)}" target="_blank" rel="noopener">Ouvrir</a>` : ''}${b && !p && !ouvrir && !ios ? '<button class="btn" data-fichier="telecharger">Télécharger</button>' : ''}<button class="btn clair" data-a="fermer">Fermer</button></div>`;
    };
    dialogue(corps(fichier instanceof Blob ? fichier : null));
    Promise.resolve(fichier).then(b => { if (courant !== id || !$('#dlg').open) return; courant.b = b; $('#dlg').innerHTML = corps(b); })
      .catch(e => { if (courant === id) $('#dlg').innerHTML = `<h2>Fichier indisponible</h2><p>${esc(e.message)}</p><div class="actions" style="margin-top:18px"><button class="btn gris" data-a="fermer">Fermer</button></div>`; });
    courant.nom = nom; courant.titre = titre; if (fichier instanceof Blob) courant.b = fichier;
    return Promise.resolve('propose');
  }
  /* Le menu de partage doit s’ouvrir dans le toucher lui-même : le fichier est déjà prêt, rien n’est attendu avant. */
  addEventListener('click', e => {
    const k = e.target.closest?.('[data-fichier]'); if (!k || !courant?.b) return;
    const { b, nom, titre } = courant;
    if (k.dataset.fichier === 'telecharger') return telecharger(b, nom);
    navigator.share({ files: [objet(b, nom)], title: titre || nom }).then(() => $('#dlg').close()).catch(x => { if (x.name !== 'AbortError') toast('Le partage n’a pas abouti. Réessaie, ou touche « Ouvrir ».'); });
  });
  const fenetre = () => ios || appli();
  /* « Télécharger » : téléchargement direct dans un navigateur ; fenêtre de partage dans l’application installée et sur iPhone ou iPad. */
  const enregistrer = (blob, nom, titre, url) => fenetre() ? proposer(blob, nom, titre, url) : Promise.resolve(blob).then(b => (telecharger(b, nom), 'telecharge'));
  /* Fichier publié sur le site (ex. le guide) : gardé en mémoire pour que le menu de partage s’ouvre tout de suite. */
  const memo = {};
  const charger = url => memo[url] ||= fetch(url).then(r => { if (!r.ok) throw Error(); return r.blob(); }).catch(() => { delete memo[url]; throw Error('Fichier indisponible. Vérifie ta connexion.'); });
  return { ios, fenetre, partageable: () => !!navigator.canShare && partageable(new Blob(['x'], { type: 'application/pdf' }), 'x.pdf'), enregistrer, partager, charger };
})();

/* Durée d’entraînement d’un exercice, calculée d’après le travail demandé (et non d’après sa seule catégorie) :
   longueur de l’énoncé ou de la décision, nombre de questions, ampleur du corrigé attendu.
   Les examens blancs (e.epreuve) gardent leur durée réelle d’examen ; l’étudiant peut toujours changer la durée proposée. */
const Chrono = (() => {
  const txt = h => String(h || '').replace(/<[^>]+>/g, ' ');
  const arr = (m, pas = 5) => Math.max(pas, Math.round(m / pas) * pas);
  const lim = (m, a, b) => Math.min(b, Math.max(a, m));
  /* Nombre de questions posées : éléments de liste s’il y en a, sinon points d’interrogation ; au plus 10. */
  const questions = e => lim((String(e.enonce || '').match(/<li/g) || []).length || (txt(e.enonce).match(/\?/g) || []).length, 1, 10);
  const QCM_SEC = [30, 45, 60];
  const qcmSec = () => { const s = +Donnees.data()?.qcmSec; return QCM_SEC.includes(s) ? s : 30; };
  function estimer(e) {
    if (e.epreuve || e.type === 'oral') return e.duree;
    const L = txt(e.enonce).length, C = (e.corrige || []).reduce((s, c) => s + txt(c.html).length, 0);
    switch (e.type) {
      case 'qcm': return Math.max(1, Math.ceil((e.questions?.length || 1) * qcmSec() / 60));
      /* Cas pratique : lecture et analyse des faits (selon leur longueur) + 6 min par question + raisonnement attendu (selon l’ampleur
         du corrigé). 3 questions simples ≈ 40 min ; dossier long à plusieurs questions jusqu’à 2 h. */
      case 'cas': return lim(arr(5 + L / 250 + questions(e) * 6 + C / 300), 10, 120);
      /* Question de cours : notion précise 15 à 20 min ; sujet de réflexion (plan détaillé) 1 h. */
      case 'question': return /réflexion|dissertation/i.test(e.titre + txt(e.enonce)) ? 60 : lim(arr(10 + C / 400 + (questions(e) - 1) * 8), 10, 60);
      /* Commentaire (fiche d’arrêt + plan détaillé) : 1 h, plus si la décision est longue. */
      case 'commentaire': return lim(arr(60 + L / 200), 60, 90);
      /* Notule : faits, procédure, problème, solution et courte analyse. */
      case 'notule': return lim(arr(20 + L / 100), 20, 45);
      default: return e.duree;
    }
  }
  /* Durée en conditions d’examen, quand elle diffère nettement de l’entraînement (sujets de 3 h, par exemple). */
  const examen = e => !e.epreuve && e.type !== 'qcm' && e.duree >= estimer(e) + 30 ? e.duree : 0;
  const choisie = e => e.epreuve ? e.duree : +Donnees.data()?.durees?.[e.id] || estimer(e);
  return { estimer, examen, choisie, qcmSec, QCM_SEC };
})();
