/* Navigation historique commune à tout CampusDroit.
   Chaque écran (#/…) est une entrée de l’historique du navigateur, numérotée dans history.state (cd).
   - En quittant un écran, on mémorise sa position de lecture et son état (sections dépliées, corrigé ouvert,
     recherche saisie, QCM en cours…) ; en y revenant, on le restaure.
   - Les fenêtres et le corrigé sont des « étapes » : le bouton Retour (de l’application ou de l’appareil) les referme d’abord.
   - Le bouton Retour de l’en-tête suit l’ordre réel des écrans ; sans écran précédent, il remonte à la rubrique parente.
   Les positions sont gardées le temps de la session (sessionStorage) pour survivre à une actualisation. */
const Nav = (() => {
  const CADRE = window !== window.top, K = 'campusdroit:nav';
  let M = {}; try { if (!CADRE) M = JSON.parse(sessionStorage.getItem(K)) || {}; } catch { }
  const vif = {}, garde = []; // vif : états non enregistrables (étapes, exercice en cours), par entrée
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  const etat = () => history.state || {};
  const push = history.pushState.bind(history), remplacer = history.replaceState.bind(history);
  let n = etat().cd ?? 0, base = etat().base ?? n, hash = location.hash, R = null, dir = 0, aVerifier = false;
  /* debut : première entrée accessible par Retour (le logo la déplace : voir reinitialiser). */
  let debut = 0, rebond = false; try { if (!CADRE && etat().cd != null) debut = +sessionStorage.getItem(K + ':debut') || 0; } catch { }
  if (etat().cd == null) { M = {}; remplacer({ ...etat(), cd: n, base }, ''); } // nouvelle ouverture : historique neuf
  else R = M[base] || null; // après une actualisation : reprendre la position de lecture
  // Les remplacements faits par l’application gardent le numéro de l’entrée.
  history.replaceState = (s, t, u) => remplacer({ ...(s || {}), cd: n, base }, t, u);

  const ecrire = () => { if (CADRE) return; const l = Object.keys(M).map(Number).sort((a, b) => a - b); while (l.length > 150) delete M[l.shift()]; try { sessionStorage.setItem(K, JSON.stringify(M)); } catch { } };
  function capturer() {
    const v = document.getElementById('vue'); if (!v) return;
    const det = [...v.querySelectorAll('details')], c = document.getElementById('corrige'), j = v.querySelector('[data-juri]');
    M[base] = { y: Math.round(scrollY), d: det.map((x, i) => x.open ? i : -1).filter(i => i >= 0), c: c ? !c.hidden : undefined, j: j?.value || '' };
    (vif[base] ||= {}).g = Object.fromEntries(garde.map(([k, f]) => [k, f()]));
    ecrire();
  }
  /* Appelé à chaque changement d’entrée (nouvelle navigation, retour ou avance). */
  function suivre() {
    const s = etat();
    // Avant le dernier clic sur le logo : on revient au point de départ (une seule fois : popstate et hashchange arrivent tous deux).
    if (s.cd != null && s.cd < debut) { if (!rebond) { rebond = true; history.go(debut - s.cd); } return; }
    rebond = false;
    if (s.cd === n && location.hash === hash) return;
    if (s.cd == null || location.hash !== hash) capturer(); // même écran (étape) : rien à mémoriser
    const ancien = hash; hash = location.hash;
    if (s.cd == null) { // nouvel écran
      n++; base = n; remplacer({ ...s, cd: n, base }, ''); R = null; dir = 1;
      Object.keys(M).forEach(k => { if (+k >= n) delete M[k]; }); Object.keys(vif).forEach(k => { if (+k >= n) delete vif[k]; });
      return;
    }
    dir = s.cd < n ? -1 : 1;
    const avant = n; n = s.cd; base = s.base ?? n;
    if (dir < 0) for (let k = avant; k > n; k--) { const e = vif[k]?.etape; if (e?.ouvert()) { e.ferme = true; e.fermer(); } }
    if (ancien === hash) { R = null; verifierEtape(); } // même écran : pas de nouvel affichage
    else { R = M[base] || null; aVerifier = true; }
  }
  /* Une étape refermée à la main ne doit pas « manger » un appui sur Retour : on la saute. */
  function verifierEtape() {
    const e = vif[n]?.etape; if (n === base || e?.ouvert()) return;
    if (dir < 0) history.back(); else history.forward();
  }
  addEventListener('popstate', suivre);
  addEventListener('hashchange', suivre);
  addEventListener('pagehide', () => { capturer(); });

  /* Après l’affichage d’un écran par l’application. */
  function apres(neuf) {
    if (!neuf && !R) return;
    const r = R; R = null;
    if (r) {
      const v = document.getElementById('vue');
      if (v) { const det = [...v.querySelectorAll('details')]; (r.d || []).forEach(i => { if (det[i]) det[i].open = true; }); }
      const c = document.getElementById('corrige'); if (c && r.c) { c.hidden = false; document.querySelector('[data-a=corrige]')?.setAttribute('aria-expanded', 'true'); }
      const j = v?.querySelector('[data-juri]'); if (j && r.j) { j.value = r.j; j.dispatchEvent(new Event('input', { bubbles: true })); }
      let essais = 0; const aller = () => { scrollTo(0, r.y); if (Math.abs(scrollY - r.y) > 2 && essais++ < 12) setTimeout(aller, 80); };
      requestAnimationFrame(aller);
    }
    if (aVerifier) { aVerifier = false; setTimeout(verifierEtape, 0); }
    flotter();
  }
  /* L’écran est-il atteint par Retour ou Avance ? Rend alors l’état mémorisé (ex. QCM en cours). */
  const repris = k => R || aVerifier ? vif[base]?.g?.[k] : undefined;
  const garder = (k, f) => garde.push([k, f]);

  /* Ouvre une étape (fenêtre, corrigé) : Retour la refermera. Renvoie la fonction à appeler quand l’interface la ferme elle-même. */
  function etape(fermer, ouvert) {
    const k = n + 1, h = location.hash; push({ cd: k, base }, ''); n = k;
    Object.keys(vif).forEach(x => { if (+x >= k) delete vif[x]; });
    const e = vif[k] = { etape: { fermer, ouvert, ferme: false } };
    return () => setTimeout(() => { if (n === k && location.hash === h && !e.etape.ferme) { e.etape.ferme = true; history.back(); } }, 0);
  }

  /* Quand l’en-tête n’est plus visible, le bouton Retour flotte pour rester accessible. */
  const flotter = () => document.documentElement.classList.toggle('nav-flottant', scrollY > 90);
  addEventListener('scroll', flotter, { passive: true });
  const peut = () => n > debut;
  /* Logo : le tableau de bord devient le nouveau point de départ. Les écrans d’avant ne sont plus accessibles par Retour. */
  function reinitialiser() {
    n++; base = n; debut = n; push({ cd: n, base }, '', '#/'); hash = location.hash; R = null; aVerifier = false;
    M = {}; Object.keys(vif).forEach(k => delete vif[k]); ecrire();
    if (!CADRE) try { sessionStorage.setItem(K + ':debut', debut); } catch { }
  }
  function retour(secours) { if (peut()) history.back(); else location.hash = secours || '#/'; }
  return { apres, repris, garder, etape, retour, peut, reinitialiser };
})();
