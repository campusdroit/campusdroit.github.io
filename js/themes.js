/* Couleur du site, choisie dans Paramètres. */
const THEMES = { bleu: ['Bleu', '#1f5eff'], rose: ['Rose', '#d42f6b'], vert: ['Vert', '#17794b'], orange: ['Orange', '#cb4700'], jaune: ['Jaune', '#f4c40d'], violet: ['Violet', '#6a3ae0'], beige: ['Beige', '#c9a87c'] };
/* Apparence : automatique (comme l’appareil), claire ou sombre. Le choix est rangé dans le compte (donc dans la sauvegarde)
   et recopié sur l’appareil (campusdroit:mode) pour être appliqué avant l’affichage, sans flash blanc (voir index.html). */
const MODES = { auto: 'Automatique', clair: 'Clair', sombre: 'Sombre' }, MODE_CLE = 'campusdroit:mode';
const sombreSysteme = matchMedia('(prefers-color-scheme: dark)');
const Theme = {
  lire() { const t = Donnees.compte() && Donnees.data().theme; return THEMES[t] ? t : 'bleu'; },
  mode() { let m = Donnees.compte() && Donnees.data().mode; if (!MODES[m]) try { m = localStorage.getItem(MODE_CLE); } catch { } return MODES[m] ? m : 'auto'; },
  appliquer() {
    const h = document.documentElement, m = this.mode(), sombre = m === 'sombre' || m === 'auto' && sombreSysteme.matches;
    h.dataset.theme = this.lire(); h.dataset.mode = sombre ? 'sombre' : 'clair';
    document.querySelector('meta[name=theme-color]')?.setAttribute('content', sombre ? '#141417' : '#f3f3f3');
    try { if (Donnees.compte() && localStorage.getItem(MODE_CLE) !== m) localStorage.setItem(MODE_CLE, m); } catch { }
  },
  choix() {
    const a = this.lire(), m = this.mode();
    return `<fieldset class="couleurs modes"><legend>Apparence</legend>${Object.entries(MODES).map(([k, n]) => `<label><input type="radio" name="mode" value="${k}" data-mode-choix ${k === m ? 'checked' : ''}>${n}</label>`).join('')}</fieldset><p class="nb" style="text-align:left;margin:-4px 0 14px">Automatique : CampusDroit suit le mode clair ou sombre de ton appareil, même s’il change pendant que tu révises.</p>`
      + `<fieldset class="couleurs"><legend>Couleur du site</legend>${Object.entries(THEMES).map(([k, [n, c]]) => `<label><input type="radio" name="theme" value="${k}" data-theme-choix ${k === a ? 'checked' : ''}><i style="background:${c}"></i>${n}</label>`).join('')}</fieldset>`;
  },
};
document.addEventListener('change', e => {
  if ('themeChoix' in e.target.dataset) { Donnees.maj(d => { d.theme = e.target.value; }); Theme.appliquer(); }
  if ('modeChoix' in e.target.dataset && MODES[e.target.value]) { Donnees.maj(d => { d.mode = e.target.value; }); Theme.appliquer(); }
});
/* L’appareil passe en clair ou en sombre : en mode automatique, le site suit aussitôt. */
const suivreSysteme = () => Theme.appliquer();
sombreSysteme.addEventListener ? sombreSysteme.addEventListener('change', suivreSysteme) : sombreSysteme.addListener?.(suivreSysteme);

/* Aide et avis. Les messages ne sont ni affichés ni enregistrés sur le site. */
const FAQ = [
  ['Où sont enregistrées mes données ?', 'Dans ce navigateur, sur cet appareil. Dans Paramètres, télécharge une sauvegarde pour les passer sur un autre appareil.'],
  ['Vais-je perdre mes données quand le site est mis à jour ?', 'Non. Les mises à jour changent les contenus, pas ton compte. Tes données disparaissent seulement si tu vides les données du navigateur, si tu utilises la navigation privée ou si tu supprimes ton compte. Garde une sauvegarde récente.'],
  ['J’ai oublié mon mot de passe. Que faire ?', 'Il ne peut pas être envoyé par e-mail. Crée un compte avec une autre adresse, puis importe ta dernière sauvegarde.'],
  ['Comment changer la couleur du site ?', 'Ouvre Paramètres, puis choisis une couleur dans Mon profil.'],
  ['Comment créer une fiche avec mon cours ?', 'Ouvre Mes cours, importe ton document ou colle ton texte, vérifie les titres, puis crée la fiche. Elle est enregistrée sur ton appareil.'],
  ['Puis-je citer une fiche dans une copie ?', 'Cite l’article ou l’arrêt, jamais la fiche. Ouvre le texte officiel pour vérifier la référence.'],
];
Vues.aide = () => titre('Aide et avis', 'Pose une question, signale une erreur ou donne ton avis.') + `<div class="deux"><section class="carte"><form class="form" data-f="avis"><h2>Écrire un message</h2>
  <label class="champ">Sujet<select name="sujet"><option>Question</option><option>Avis</option><option>Erreur dans une fiche</option><option>Problème technique</option><option>Idée</option><option>Mes données personnelles</option><option>Signaler un contenu (droits d’auteur)</option></select></label>
  <label class="champ">Note du site<select name="note"><option value="">Sans note</option>${[5, 4, 3, 2, 1].map(n => `<option value="${n} sur 5">${n} sur 5</option>`).join('')}</select></label>
  <label class="champ">Message<textarea name="message" rows="7" required minlength="5" maxlength="1500"></textarea></label>
  <label class="champ">Ton adresse e-mail, pour recevoir une réponse (facultatif)<input name="email" type="email" autocomplete="email"></label><div class="piege" aria-hidden="true"><input name="_honey" tabindex="-1" autocomplete="off"></div><p class="nb" style="text-align:left">Ton message est envoyé par e-mail à la personne qui gère le site, grâce au service FormSubmit. Les autres étudiants ne le voient pas.</p><div><button class="btn">Envoyer</button></div></form></section>
  <section class="carte form" style="align-content:start"><h2>Questions fréquentes</h2>${FAQ.map(([q, r]) => `<details class="faq"><summary>${q}</summary><p>${r}</p></details>`).join('')}</section></div>`;
/* Le message part vers FormSubmit, qui le transmet par e-mail. Le site ne connaît qu’un code, jamais l’adresse. */
async function envoyerAvis(v, f) {
  const code = CD.reglages.avis, message = v.message.trim(), email = (v.email || '').trim();
  if (message.length < 5) throw Error('Écris ton message avant de l’envoyer.');
  if (!code) throw Error('La réception des messages n’est pas encore activée. Garde une copie de ton texte et réessaie plus tard.');
  if (v._honey) throw Error('Le message n’est pas parti. Recharge la page, puis réessaie.');
  const b = $('button:not([type=button])', f), t = b.textContent, arret = new AbortController(), m = setTimeout(() => arret.abort(), 25000); b.textContent = 'Envoi en cours…';
  let ok = false;
  try {
    const r = await fetch('https://formsubmit.co/ajax/' + code, { method: 'POST', signal: arret.signal, headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ _subject: `CampusDroit : ${v.sujet}`, _template: 'table', _captcha: 'false', Sujet: v.sujet, ...(v.note && { Note: v.note }), Message: message, ...(email ? { email } : { Réponse: 'Adresse non indiquée' }) }) });
    const j = await r.json(); ok = r.ok && String(j.success) === 'true';
  } catch { /* pas de réseau, délai dépassé ou réponse illisible */ }
  clearTimeout(m); b.textContent = t;
  if (!ok) throw Error('Le message n’est pas parti. Ton texte est toujours là : vérifie ta connexion, puis appuie de nouveau sur Envoyer.');
  if (!f.isConnected) return toast('Message envoyé. Merci !');
  f.closest('section').innerHTML = `<div class="form envoye" role="status"><h2>Message envoyé</h2><p>Merci. ${email ? `Une réponse pourra t’être envoyée à ${esc(email)}.` : 'Tu n’as pas laissé d’adresse : tu ne recevras donc pas de réponse.'}</p><div><button class="btn gris" data-a="avis-autre">Écrire un autre message</button></div></div>`;
}
