/* Application installable (PWA) : même site, mêmes comptes, mêmes données. */
const Installer = (() => {
  let invite = null;
  const autonome = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const ios = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const safariMac = () => /Macintosh/.test(navigator.userAgent) && /Safari\//.test(navigator.userAgent) && !/Chrome|Chromium|Edg|Firefox/.test(navigator.userAgent) && !ios();
  if ('serviceWorker' in navigator && isSecureContext) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
  /* Nouvelle version publiée pendant que l’application restait ouverte (fréquent sur iPhone, qui la garde en veille) :
     on le signale au retour sur l’application ; la mise à jour se fait d’un toucher, sans rien perdre (les données restent sur l’appareil). */
  let version = null, proposee = false;
  const lireVersion = () => fetch('version.txt', { cache: 'no-store' }).then(r => r.ok ? r.text() : null).then(t => t?.trim() || null).catch(() => null);
  if (isSecureContext && location.protocol === 'https:') {
    lireVersion().then(v => version = v);
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState !== 'visible' || proposee || !version) return;
      lireVersion().then(v => {
        if (!v || v === version || proposee) return; proposee = true;
        const d = document.createElement('div'); d.className = 'maj-dispo'; d.setAttribute('role', 'status');
        d.innerHTML = '<span>Une nouvelle version de CampusDroit est disponible.</span><button class="btn" type="button">Mettre à jour</button>';
        d.querySelector('button').onclick = () => location.reload(); document.body.append(d);
      });
    });
  }
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); invite = e; if (location.hash.startsWith('#/parametres')) App.rendre(); });
  addEventListener('appinstalled', () => { invite = null; if (location.hash.startsWith('#/parametres')) App.rendre(); });
  const NOTE_IOS = '<p class="nb g" style="text-align:left">Sur iPhone et iPad, l’application installée a sa propre mémoire, séparée de Safari. Avant d’installer, télécharge ta sauvegarde ci-dessous. Dans l’application, crée ton compte puis importe cette sauvegarde : tu retrouves tout.</p>';
  function carte() {
    let c;
    if (autonome()) c = '<p>Tu utilises CampusDroit installé. Les mises à jour arrivent toutes seules, comme sur le site.</p>';
    else if (invite) c = '<p>Ajoute CampusDroit à ton appareil : une icône, une fenêtre à part, sans barre d’adresse. C’est le même site et le même compte.</p><div class="actions"><button class="btn" data-a="installer">Installer l’application</button></div>';
    else if (ios()) c = `<p>Dans Safari, touche <strong>Partager</strong> (le carré avec une flèche), puis <strong>Sur l’écran d’accueil</strong>, puis <strong>Ajouter</strong>.</p>${NOTE_IOS}`;
    else if (safariMac()) c = '<p>Dans Safari, ouvre le menu <strong>Fichier</strong>, puis <strong>Ajouter au Dock</strong>.</p>';
    else c = '<p>Sur Android, ouvre le menu du navigateur (⋮) puis <strong>Installer l’application</strong> ou <strong>Ajouter à l’écran d’accueil</strong>. Sur ordinateur, utilise Chrome ou Edge : l’icône d’installation apparaît à droite de la barre d’adresse. Firefox ne permet pas toujours l’installation.</p>';
    return `<section class="carte form" style="align-content:start"><h2>Installer l’application</h2>${c}</section>`;
  }
  const indice = () => autonome() && ios() ? '<p class="nb g" style="margin-top:14px">Tu avais déjà un compte dans Safari ? L’application a sa propre mémoire. Crée ton compte ici, puis importe ta sauvegarde dans Paramètres.</p>' : '';
  async function installer() { if (!invite) return; invite.prompt(); const r = await invite.userChoice.catch(() => null); invite = null; App.rendre(); if (r?.outcome === 'accepted') toast('CampusDroit est installé'); }
  return { carte, indice, installer, autonome, ios };
})();
