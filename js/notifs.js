/* Mes notifications : rappels du planning, encouragements et objectif de la semaine (avec un compte) ;
   nouvelles veilles juridiques (sans compte, réglage propre à l’appareil : appareil().veille).
   Le texte est préparé sur l’appareil, à partir des données de l’étudiant, et rangé dans une copie locale lue par sw.js.
   Le serveur d’envoi (dossier outils/notifications) reçoit seulement : un identifiant tiré au hasard, l’adresse d’abonnement
   du navigateur et des heures de réveil. Jamais de titre, de fiche, de cours, de note, de nom ni d’adresse e-mail.
   Sans adresse de serveur dans contenu/reglages.js, la rubrique n’apparaît pas. */
const Notifs = (() => {
  const serveur = () => (CD.reglages.notifications?.serveur || '').trim().replace(/\/+$/, '');
  const ouvert = () => /^https:\/\/[\w.-]+$/.test(serveur());
  const CLE = 'campusdroit:notifs-appareil', MIROIR = 'campusdroit-notifs', JOUR = 864e5, H = 36e5;
  const NOMS = [[1, 'Lun'], [2, 'Mar'], [3, 'Mer'], [4, 'Jeu'], [5, 'Ven'], [6, 'Sam'], [0, 'Dim']];
  const DEF = { planning: true, encouragements: true, objectifs: true, jours: [1, 2, 3, 4, 5, 6, 0], debut: '08:00', fin: '21:00', heure: '18:00', freq: '2j', avance: 30, pause: 0 };
  const ENC = ['Même 20 minutes de révision peuvent faire la différence !', 'Tes fiches t’attendent sur CampusDroit !', 'C’est le moment de reprendre tes révisions.', 'Un petit QCM pour garder le rythme ?', 'Une fiche relue aujourd’hui, c’est une notion acquise pour l’examen.'];

  const appareil = () => { try { return JSON.parse(localStorage.getItem(CLE)) || null; } catch { return null; } };
  const poser = a => a ? localStorage.setItem(CLE, JSON.stringify(a)) : localStorage.removeItem(CLE);
  const prefs = () => { const p = { ...DEF, ...(Donnees.data()?.notifs || {}) }; if (!Array.isArray(p.jours)) p.jours = DEF.jours; for (const k of ['debut', 'fin', 'heure']) if (!/^\d\d:\d\d$/.test(p[k])) p[k] = DEF[k]; return p; };
  const b64u = b => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const octets = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
  const mn = s => +s.slice(0, 2) * 60 + +s.slice(3, 5);
  const aHeure = (d, hm) => { const r = new Date(d); r.setHours(+hm.slice(0, 2), +hm.slice(3, 5), 0, 0); return r.getTime(); };
  const heure = hm => `${+hm.slice(0, 2)} h${hm.slice(3, 5) === '00' ? '' : ' ' + hm.slice(3, 5)}`;
  const quand = t => new Date(t).toLocaleString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' });

  function support() {
    if (!isSecureContext || !('serviceWorker' in navigator) || !('PushManager' in window) || typeof Notification === 'undefined') return Installer.ios() && !Installer.autonome() ? 'ios' : 'non';
    return Notification.permission === 'denied' ? 'bloque' : 'ok';
  }
  const actif = () => { const a = appareil(); return support() === 'ok' && Notification.permission === 'granted' && !!a && a.compte === Donnees.session() && !Donnees.compte()?.demo; };
  const enPause = () => prefs().pause > Date.now();
  const veilleActive = () => support() === 'ok' && Notification.permission === 'granted' && !!appareil()?.veille;
  const pret = () => Promise.race([navigator.serviceWorker.ready, new Promise((_, n) => setTimeout(() => n(Error('L’application n’est pas encore prête. Recharge la page puis réessaie.')), 8000))]);

  /* Les moments où l’étudiant veut être prévenu, sur les 14 prochains jours, dans ses jours et heures. */
  function creneaux() {
    const p = prefs(), D = Donnees.data(), now = Date.now(), l = [], auj = new Date(); auj.setHours(0, 0, 0, 0);
    const ok = t => { const d = new Date(t), m = d.getHours() * 60 + d.getMinutes(); return t > now + 6e4 && t < now + 14 * JOUR && t > p.pause && p.jours.includes(d.getDay()) && m >= mn(p.debut) && m <= mn(p.fin); };
    const a = (t, titre, corps, url) => { if (ok(t)) l.push({ t, titre, corps, url }); };
    if (p.planning) for (const e of D.agenda || []) {
      const t0 = new Date(`${e.date}T${e.debut}`).getTime(), nom = `« ${e.titre} »`, h = heure(e.debut);
      if (!(t0 > now)) continue;
      if (e.type === 'examen') {
        a(aHeure(t0 - JOUR, p.heure), 'Examen demain', `N’oublie pas ton examen de demain : ${nom}, à ${h}. Une dernière relecture de tes fiches ?`, '#/planning');
        a(t0 - p.avance * 6e4, 'Examen bientôt', `Ton examen ${nom} commence à ${h}. Bon courage !`, '#/planning');
      } else if (e.type === 'revision') a(t0 - p.avance * 6e4, 'Séance de révision', `Tu avais prévu une séance de révision aujourd’hui à ${h} : ${nom}.`, '#/planning');
      else a(t0 - p.avance * 6e4, e.type === 'td' ? 'TD bientôt' : 'Cours bientôt', `${e.type === 'td' ? 'Ta séance' : 'Ton cours'} ${nom} commence à ${h}.`, '#/planning');
    }
    if (p.objectifs) for (let s = 0; s < 3; s++) {
      const lun = Donnees.plus(Donnees.lundi(), 7 * s), j = [3, 4, 5].find(x => p.jours.includes((x + 1) % 7));
      if (j === undefined) break;
      const fait = s ? 0 : Array.from({ length: 7 }, (_, i) => Donnees.total(Donnees.plus(lun, i))).reduce((x, y) => x + y, 0), reste = D.objectif * 3600 - fait;
      if (reste > 0) a(aHeure(Donnees.plus(lun, j), p.heure), 'Objectif de la semaine', s ? `Ton objectif : ${D.objectif} h de révision cette semaine. Où en es-tu ?` : `Il te reste ${duree(reste)} pour atteindre ton objectif de ${D.objectif} h cette semaine. Tu peux y arriver !`, '#/performances');
    }
    let der = 0; for (let k = 0; k < 30; k++) if (Donnees.total(Donnees.plus(auj, -k)) >= 300) { der = Donnees.plus(auj, -k).getTime(); break; }
    if (p.encouragements) for (let i = 0; i < 15; i++) {
      const d = Donnees.plus(auj, i), n = Math.round((d - new Date(2024, 0, 1)) / JOUR), t = aHeure(d, p.heure), j = d.getDay();
      const choisi = p.freq === 'jour' || (p.freq === '2j' ? n % 2 === 0 : j === (p.jours.includes(3) ? 3 : p.jours[0]));
      if (!choisi || (i === 0 && Donnees.total(new Date()) >= 900) || l.some(x => Math.abs(x.t - t) < 3 * H)) continue;
      a(t, 'CampusDroit', der && (d - der) >= 3 * JOUR ? 'Cela fait quelques jours que tu n’as pas révisé. On s’y remet ?' : ENC[n % ENC.length], '#/fiches');
    }
    return l.sort((x, y) => x.t - y.t).slice(0, 100);
  }

  /* Copie locale lue par sw.js à la réception d’un réveil. Elle reste sur l’appareil. */
  const adresse = () => new URL('notifs-miroir.json', document.baseURI).href;
  async function miroir(l) {
    const c = await caches.open(MIROIR), r = await c.match(adresse()), m = r ? await r.json().catch(() => ({})) : {}, vus = (m.vus || []).filter(t => t > Date.now() - JOUR);
    // veille : sw.js demande au serveur quelle veille est annoncée ; veilleVue évite de montrer deux fois la même.
    await c.put(adresse(), new Response(JSON.stringify({ l, vus, rappels: actif(), veille: veilleActive(), serveur: serveur(), veilleVue: m.veilleVue || '' }), { headers: { 'Content-Type': 'application/json' } }));
  }
  async function appel(chemin, corps) {
    const r = await fetch(serveur() + chemin, { method: corps ? 'POST' : 'GET', headers: corps ? { 'Content-Type': 'application/json' } : {}, body: corps && JSON.stringify(corps), keepalive: !!corps, cache: 'no-store' }).catch(() => null);
    if (!r?.ok) throw Error('Le service de notifications ne répond pas. Vérifie ta connexion puis réessaie.');
    return r.json();
  }

  let dernier = '', minuterie;
  async function synchroniser(force) {
    const a = appareil(); if (!a || !ouvert() || support() !== 'ok') return;
    const s = await (await pret()).pushManager.getSubscription();
    if (!s) { poser(null); await miroir([]); return appel('/desabonnement', { id: a.id }).catch(() => {}); } // abonnement retiré par l’appareil
    if (s.endpoint !== a.endpoint) poser({ ...a, endpoint: s.endpoint });
    const l = actif() ? creneaux() : [];
    if (a.test > Date.now()) l.push({ t: a.test, titre: 'Test réussi', corps: 'Les notifications de CampusDroit fonctionnent, même quand l’application est fermée.', url: '#/parametres' });
    const cle = JSON.stringify([s.endpoint, l, veilleActive()]) + Donnees.jour(new Date());
    if (!force && cle === dernier) return;
    await miroir(l);
    await appel('/abonnement', { id: a.id, endpoint: s.endpoint, creneaux: l.map(x => x.t), veille: veilleActive() });
    dernier = cle; bravo();
  }
  const planifier = () => { clearTimeout(minuterie); minuterie = setTimeout(() => synchroniser().catch(() => {}), 1500); };

  /* Félicitations, une fois par semaine, quand l’objectif est atteint. */
  function bravo() {
    if (!actif()) return;
    const D = Donnees.data(), p = prefs(), lun = Donnees.jour(Donnees.lundi());
    if ( !p.objectifs || enPause() || D.notifs?.bravo === lun) return;
    const fait = Array.from({ length: 7 }, (_, i) => Donnees.total(Donnees.plus(Donnees.lundi(), i))).reduce((x, y) => x + y, 0);
    if (fait < D.objectif * 3600) return;
    Donnees.maj(d => { d.notifs = { ...d.notifs, bravo: lun }; });
    pret().then(r => r.showNotification('Objectif atteint !', { body: `Bravo, tu as atteint ton objectif de ${D.objectif} h de révision cette semaine !`, icon: 'img/app/icon-192.png', tag: 'cd-bravo', data: { url: '#/performances' } })).catch(() => {});
  }

  /* veille : true = seulement « me prévenir des nouvelles veilles » (possible sans compte) ; sinon les rappels du compte. */
  async function activer(b, veille) {
    if (support() !== 'ok') return App.rendre();
    b.disabled = true;
    try {
      const perm = await Notification.requestPermission(); // demandée seulement ici, après un geste de l’étudiant
      if (perm !== 'granted') { App.rendre(); return toast(perm === 'denied' ? 'Notifications refusées. Tu peux les autoriser plus tard dans les réglages du navigateur.' : 'Notifications non activées.'); }
      const [reg, { cle }] = await Promise.all([pret(), appel('/cle')]);
      let s = await reg.pushManager.getSubscription();
      if (s && s.options?.applicationServerKey && b64u(s.options.applicationServerKey) !== cle) { await s.unsubscribe(); s = null; }
      s ||= await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: octets(cle) });
      const a = appareil(), id = a?.id || b64u(crypto.getRandomValues(new Uint8Array(16)));
      poser(veille ? { id, endpoint: s.endpoint, compte: a?.compte ?? null, veille: true } : { id, endpoint: s.endpoint, compte: Donnees.session(), veille: !!a?.veille });
      await synchroniser(true); App.rendre(); toast(veille ? 'Tu seras prévenu à chaque nouvelle veille' : 'Notifications activées');
    } catch (e) { b.disabled = false; toast(e.message || 'Activation impossible sur cet appareil.'); }
  }
  /* Plus de veille : si les rappels du compte restent actifs, on garde l’abonnement ; sinon on le supprime. */
  async function arreterVeille() {
    const a = appareil(); if (!a) return;
    if (actif()) { poser({ ...a, veille: false }); await synchroniser(true); } else { await desactiver(); }
  }

  /* Encart de la rubrique Veille juridique (avec ou sans compte). Rien si le service n’est pas réglé ou si le navigateur ne sait pas faire. */
  function veilleCarte() {
    if (!ouvert()) return '';
    const s = support(), t = '<h2>Être prévenu des nouvelles veilles</h2>';
    let c;
    if (s === 'non') return '';
    if (s === 'ios') c = '<p>Sur iPhone et iPad, installe d’abord CampusDroit sur l’écran d’accueil (iOS 16.4 ou plus récent), puis ouvre-le depuis son icône.</p>';
    else if (s === 'bloque') c = '<p>Les notifications sont bloquées pour CampusDroit dans ce navigateur. Autorise-les dans les réglages du site, puis recharge la page.</p>';
    else if (veilleActive()) c = '<p>Activé sur cet appareil : une notification le mercredi matin et le dimanche à 19 h, seulement quand une nouvelle veille paraît.</p><div class="actions"><button class="btn gris" data-a="nt-veille-off">Ne plus être prévenu</button></div>';
    else c = '<p>Une notification le mercredi matin et le dimanche à 19 h, seulement quand une nouvelle veille paraît. Pas besoin de compte.</p><div class="actions"><button class="btn" data-a="nt-veille">Me prévenir</button></div>';
    return `<section class="carte vl-notif noprint">${t}${c}</section>`;
  }
  async function desactiver() {
    const a = appareil(); poser(null); dernier = '';
    await miroir([]).catch(() => {});
    const s = await pret().then(r => r.pushManager.getSubscription()).catch(() => null); await s?.unsubscribe().catch(() => {});
    if (a) await appel('/desabonnement', { id: a.id }).catch(() => toast('Désactivées sur cet appareil. Le service sera prévenu à ta prochaine connexion.'));
  }

  function carte() {
    if (!ouvert()) return '';
    const s = support(), on = actif(), p = prefs(), pr = on && !enPause() && creneaux()[0];
    let c;
    if (Donnees.compte()?.demo) c = '<p>Crée un compte pour recevoir les rappels de ton planning et des encouragements.</p>';
    else if (s === 'ios') c = '<p>Sur iPhone et iPad, les notifications fonctionnent seulement avec l’application installée sur l’écran d’accueil (iOS 16.4 ou plus récent). Installe CampusDroit (carte « Installer l’application »), ouvre-le depuis son icône, puis reviens ici.</p>';
    else if (s === 'non') c = '<p>Ce navigateur ne permet pas de recevoir les notifications de CampusDroit. Utilise une version récente de Chrome, Edge, Firefox ou Safari. Sur iPhone et iPad, il faut iOS 16.4 ou plus récent.</p>';
    else if (s === 'bloque') c = `<p>Les notifications sont bloquées pour CampusDroit dans ce navigateur.</p><p class="nb">${Installer.ios() ? 'Pour les autoriser : <strong>Réglages</strong> de l’iPhone ou de l’iPad, puis <strong>Notifications</strong>, puis <strong>CampusDroit</strong>.' : 'Pour les autoriser : touche le cadenas ou l’icône à gauche de l’adresse du site, puis <strong>Notifications</strong> : <strong>Autoriser</strong>. Recharge ensuite la page.'}</p>`;
    else if (!on) c = '<p>Reçois des rappels de ton planning, des encouragements et un point sur ton objectif de la semaine. Tu choisis les jours, les heures et la fréquence, et tu peux tout arrêter à tout moment.</p><p class="nb">Ton navigateur va te demander l’autorisation. Le texte des notifications est préparé sur cet appareil : ni tes fiches, ni tes cours, ni ton planning ne sont envoyés. <a href="#/guide/notifications">En savoir plus</a></p><div class="actions"><button class="btn" data-a="nt-activer">Activer les notifications</button></div>';
    else c = `<p>${enPause() ? `En pause jusqu’au ${quand(p.pause)}.` : 'Activées sur cet appareil.'} ${pr ? `Prochaine : ${quand(pr.t)}.` : enPause() ? '' : 'Aucune notification prévue pour l’instant.'}</p><div class="actions"><button class="btn" data-a="nt-regler">Régler</button>${enPause() ? '<button class="btn gris" data-a="nt-reprendre">Reprendre</button>' : ''}<button class="btn gris" data-a="nt-tester">Tester</button><button class="btn gris" data-a="nt-desactiver">Désactiver</button></div>`;
    return `<section class="carte form" style="align-content:start"><h2>Mes notifications</h2>${c}</section>`;
  }

  function reglages() {
    const p = prefs(), coche = (n, t) => `<label class="pc-c"><input type="checkbox" name="${n}" ${p[n] ? 'checked' : ''}>${t}</label>`, opt = (v, t, x) => `<option value="${v}" ${String(v) === String(x) ? 'selected' : ''}>${t}</option>`;
    App.dialogue(`<form class="form" data-f="notifs"><h2 style="margin:0">Mes notifications</h2>
      <fieldset class="nt-g"><legend>Je veux recevoir</legend>${coche('planning', 'Les rappels de mon planning : cours, révisions, examens')}${coche('encouragements', 'Des encouragements')}${coche('objectifs', 'Le point sur mon objectif de la semaine')}<label class="pc-c"><input type="checkbox" name="veille" ${appareil()?.veille ? 'checked' : ''}>Veille juridique : chaque nouvelle édition (mercredi matin, dimanche 19 h), sur cet appareil</label></fieldset>
      <fieldset class="nt-g"><legend>Les jours</legend><div class="nt-j">${NOMS.map(([j, t]) => `<label><input type="checkbox" name="j${j}" ${p.jours.includes(+j) ? 'checked' : ''}>${t}</label>`).join('')}</div></fieldset>
      <div class="duo"><label class="champ">Pas avant<input type="time" name="debut" required value="${p.debut}"></label><label class="champ">Pas après<input type="time" name="fin" required value="${p.fin}"></label></div>
      <div class="duo"><label class="champ">Encouragements<select name="freq">${opt('jour', 'Chaque jour', p.freq)}${opt('2j', 'Un jour sur deux', p.freq)}${opt('semaine', 'Une fois par semaine', p.freq)}</select></label><label class="champ">À quelle heure<input type="time" name="heure" required value="${p.heure}"></label></div>
      <label class="champ">Rappel avant un cours, une révision ou un examen<select name="avance">${[[15, '15 minutes avant'], [30, '30 minutes avant'], [60, '1 heure avant'], [120, '2 heures avant']].map(([v, t]) => opt(v, t, p.avance)).join('')}</select></label>
      <label class="champ">Pause<select name="pause">${enPause() ? opt('garder', `En pause jusqu’au ${quand(p.pause)}`, 'garder') + opt('0', 'Reprendre maintenant') : opt('0', 'Pas de pause', '0')}${opt('1', 'Pause d’un jour')}${opt('3', 'Pause de 3 jours')}${opt('7', 'Pause d’une semaine')}</select></label>
      <div class="actions"><button class="btn">Enregistrer</button><button type="button" class="btn gris" data-a="fermer">Annuler</button></div></form>`);
  }

  const F = {
    notifs(v) {
      const jours = NOMS.map(([j]) => j).filter(j => v['j' + j]), x = { planning: !!v.planning, encouragements: !!v.encouragements, objectifs: !!v.objectifs, jours, debut: v.debut, fin: v.fin, heure: v.heure, freq: v.freq, avance: +v.avance || 30 };
      if (!jours.length) throw Error('Choisis au moins un jour.');
      if (mn(v.fin) <= mn(v.debut)) throw Error('L’heure « Pas après » doit être après l’heure « Pas avant ».');
      if (x.encouragements && (mn(v.heure) < mn(v.debut) || mn(v.heure) > mn(v.fin))) throw Error('L’heure des encouragements doit être comprise entre tes heures de début et de fin.');
      x.pause = v.pause === 'garder' ? prefs().pause : +v.pause ? Date.now() + +v.pause * JOUR : 0;
      Donnees.maj(d => { d.notifs = { ...d.notifs, ...x }; });
      if (appareil()) poser({ ...appareil(), veille: !!v.veille }); // réglage de l’appareil, pas du compte
      $('#dlg').close(); App.rendre(); synchroniser(true).then(() => toast('Préférences enregistrées'), e => toast(e.message));
    },
  };
  const A = {
    'nt-activer': b => activer(b),
    'nt-veille': b => activer(b, true),
    async 'nt-veille-off'() { await arreterVeille().catch(() => {}); App.rendre(); toast('Tu ne seras plus prévenu des nouvelles veilles'); },
    'nt-regler': reglages,
    'nt-reprendre'() { Donnees.maj(d => { d.notifs = { ...d.notifs, pause: 0 }; }); App.rendre(); synchroniser(true).catch(e => toast(e.message)); },
    'nt-desactiver'() { App.dialogue('<h2>Désactiver les notifications ?</h2><p>Tu ne recevras plus de notification sur cet appareil, et ton abonnement sera supprimé du service d’envoi. Tes préférences sont gardées si tu les réactives.</p><div class="actions" style="margin-top:20px"><button class="btn danger" data-a="nt-desactiver-oui">Désactiver</button><button class="btn gris" data-a="fermer">Annuler</button></div>'); },
    async 'nt-desactiver-oui'() { $('#dlg').close(); await desactiver(); App.rendre(); toast('Notifications désactivées'); },
    'nt-tester'() { App.dialogue('<h2>Tester les notifications</h2><p>Le premier test vérifie l’affichage. Le second vérifie l’envoi quand CampusDroit est fermé : la notification arrive dans 2 à 7 minutes.</p><div class="actions" style="margin-top:20px"><button class="btn" data-a="nt-test-ici">Afficher un test maintenant</button><button class="btn gris" data-a="nt-test-ferme">Tester application fermée</button></div>'); },
    async 'nt-test-ici'() { $('#dlg').close(); try { await (await pret()).showNotification('Test CampusDroit', { body: 'Les notifications s’affichent bien sur cet appareil.', icon: 'img/app/icon-192.png', tag: 'cd-test', data: { url: '#/parametres' } }); } catch (e) { toast(e.message || 'Affichage impossible.'); } },
    async 'nt-test-ferme'() {
      $('#dlg').close(); const a = appareil(); if (!a) return;
      poser({ ...a, test: Date.now() + 2 * 6e4 });
      try { await synchroniser(true); App.dialogue('<h2>Test lancé</h2><p>Ferme maintenant CampusDroit (ou verrouille ton appareil) et attends <strong>2 à 7 minutes</strong>. Une notification « Test réussi » doit apparaître.</p><p class="nb">Rien après 10 minutes ? Vérifie que les notifications de CampusDroit sont autorisées dans les réglages de ton appareil et que le mode Concentration ou Ne pas déranger est coupé.</p><div class="actions" style="margin-top:20px"><button class="btn" data-a="fermer">Compris</button></div>'); } catch (e) { toast(e.message); }
    },
  };

  if ('serviceWorker' in navigator) navigator.serviceWorker.addEventListener('message', e => { if (typeof e.data?.ouvrir === 'string' && e.data.ouvrir.startsWith('#/')) location.hash = e.data.ouvrir; });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') synchroniser().catch(() => {}); });
  return { carte, veilleCarte, planifier, A, F, ouvert };
})();
