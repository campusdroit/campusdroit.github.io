/* Matières personnelles : créées par l’étudiant, rangées dans ses données (matieresPerso), donc dans sa sauvegarde.
   Pendant la session, elles rejoignent CD.matieres (avec perso: true) : on les choisit exactement comme une matière du site.
   Elles ne touchent ni aux parcours, ni aux matières officielles, ni aux règles des examens et des oraux. */
const MatPerso = (() => {
  const AJOUT = '+matiere';
  const liste = () => Donnees.session() ? Donnees.data().matieresPerso || [] : [];
  const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’']/g, ' ').replace(/\s+/g, ' ').trim();
  const propre = s => String(s || '').replace(/\s+/g, ' ').trim().slice(0, 60);
  /* Met CD.matieres à jour avec les matières du compte connecté. */
  function sync() {
    const l = liste(), k = JSON.stringify(l) + Donnees.session(); if (k === sync.k) return; sync.k = k;
    CD.matieres = CD.matieres.filter(m => !m.perso).concat(l.map(m => ({ id: m.id, titre: m.titre, semestre: 0, ue: 'Mes matières', perso: true })));
  }
  const officielles = () => CD.matieres.filter(m => !m.perso);
  /* Crée une matière ; si le nom existe déjà (chez l’étudiant ou sur le site), renvoie celle qui existe. */
  function creer(nom, choisi) {
    const t = propre(nom); if (t.length < 2) throw Error('Écris le nom de la matière (2 caractères au moins).');
    const deja = [...liste(), ...officielles()].find(m => norm(m.titre) === norm(t));
    if (deja) { toast(`« ${deja.titre} » existe déjà${choisi ? ' : elle est sélectionnée' : ''}.`); return deja.id; }
    const id = 'mp-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    Donnees.maj(d => { (d.matieresPerso ||= []).push({ id, titre: t, cree: Date.now() }); }); sync(); return id;
  }
  function renommer(id, nom) {
    const t = propre(nom); if (t.length < 2) throw Error('Le nom doit compter 2 caractères au moins.');
    if ([...liste(), ...officielles()].some(m => m.id !== id && norm(m.titre) === norm(t))) throw Error('Une matière porte déjà ce nom.');
    Donnees.maj(d => { const m = d.matieresPerso.find(x => x.id === id); if (m) m.titre = t; }); sync();
  }
  /* Ce qui est rangé dans une matière (fiches rédigées, cours importés, glossaire, erreurs, planning). */
  function contenus(id) {
    const d = Donnees.data(), n = l => (l || []).filter(x => x.matiere === id).length;
    return { redigees: n(d.redigees), cours: n(d.cours), glossaire: n(d.glossaire), autres: n(d.fautes) + n(d.agenda) + n(d.resultats) };
  }
  const total = c => c.redigees + c.cours + c.glossaire + c.autres;
  /* Supprime la matière ; ses contenus passent dans la matière choisie (vers), rien n’est effacé. */
  function supprimer(id, vers) {
    const c = contenus(id); if (total(c) && !CD.matieres.some(m => m.id === vers && m.id !== id)) throw Error('Choisis la matière qui accueillera ses contenus.');
    Donnees.maj(d => {
      for (const k of ['redigees', 'cours', 'glossaire', 'fautes', 'agenda', 'resultats']) (d[k] || []).forEach(x => { if (x.matiere === id) { x.matiere = vers; if (k === 'cours' || k === 'redigees') x.maj = Date.now(); } });
      for (const k of ['temps', 'tempsMat']) Object.values(d[k] || {}).forEach(j => { if (j && id in j && typeof j[id] === 'number') { if (vers) j[vers] = (j[vers] || 0) + j[id]; delete j[id]; } });
      d.matieresPerso = d.matieresPerso.filter(m => m.id !== id);
    });
    sync(); MesCours.k = null;
  }
  /* Options d’un menu de matières : groupe « Mes matières », puis « + Ajouter une matière » si ajout. */
  const options = (sel, ajout) => {
    const l = liste(); return (l.length ? `<optgroup label="Mes matières">${l.map(m => `<option value="${m.id}" ${m.id === sel ? 'selected' : ''}>${esc(m.titre)}</option>`).join('')}</optgroup>` : '')
      + (ajout ? `<option value="${AJOUT}">+ Ajouter une matière</option>` : '');
  };

  /* « + Ajouter une matière » choisi dans un menu : petit champ juste en dessous, sans quitter le formulaire en cours. */
  const avant = new WeakMap();
  addEventListener('focusin', e => { if (e.target instanceof HTMLSelectElement && e.target.value !== AJOUT) avant.set(e.target, e.target.value); }, true);
  const intercepter = e => {
    const s = e.target; if (!(s instanceof HTMLSelectElement) || s.value !== AJOUT) return;
    e.stopImmediatePropagation(); if (e.type !== 'change') return;
    s.value = avant.get(s) ?? ''; ouvrirAjout(s);
  };
  addEventListener('input', intercepter, true); addEventListener('change', intercepter, true);
  function ouvrirAjout(s) {
    const ou = s.closest('label') || s; ou.parentElement.querySelector('.mp-ajout')?.remove();
    const z = document.createElement('div'); z.className = 'mp-ajout';
    z.innerHTML = '<label class="champ">Nom de la nouvelle matière<input maxlength="60" autocomplete="off" placeholder="Ex. : Droit de la concurrence"></label><div class="actions"><button type="button" class="btn">Ajouter</button><button type="button" class="btn gris">Annuler</button></div>';
    ou.after(z); const i = z.querySelector('input'), [ok, non] = z.querySelectorAll('button'); i.focus();
    const valider = () => {
      let id; try { id = creer(i.value, true); } catch (x) { toast(x.message); i.focus(); return; }
      if (!s.querySelector(`option[value="${id}"]`)) { // matière nouvelle : on l’ajoute au groupe « Mes matières » de ce menu
        let g = [...s.querySelectorAll('optgroup')].find(x => x.label === 'Mes matières');
        if (!g) { g = document.createElement('optgroup'); g.label = 'Mes matières'; s.insertBefore(g, s.querySelector(`option[value="${AJOUT}"]`)); }
        const o = document.createElement('option'); o.value = id; o.textContent = CD.matieres.find(m => m.id === id).titre; g.append(o);
      }
      s.value = id; avant.set(s, id); z.remove();
      s.dispatchEvent(new Event('input', { bubbles: true })); s.dispatchEvent(new Event('change', { bubbles: true })); s.focus();
    };
    ok.onclick = valider; non.onclick = () => { z.remove(); s.focus(); };
    i.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); valider(); } if (e.key === 'Escape') { e.preventDefault(); non.onclick(); } });
  }

  /* Page Matières : tes matières personnelles et leur gestion. */
  function section() {
    if (!Donnees.session()) return ''; const l = liste();
    return `<h2 class="ue">Mes matières personnelles</h2>${l.length ? `<div class="grille">${l.map(m => { const f = CD.fiches.filter(x => x.matiere === m.id).length + contenus(m.id).redigees, e = CD.exercices.filter(x => x.matiere === m.id).length; return `<a class="carte tuile" href="#/matiere/${m.id}"><div class="tags"><span class="tag">Personnelle</span></div><h3>${esc(m.titre)}</h3><div class="pied">${f + e ? `<span>${pluriel(f, 'fiche')}</span><span>${pluriel(e, 'exercice')}</span>` : '<span>Aucun contenu pour l’instant</span>'}</div></a>`; }).join('')}</div>` : '<p class="nb g" style="text-align:left">Une matière manque ? Crée-la ici ou depuis n’importe quel menu « Matière » avec « + Ajouter une matière ».</p>'}
      <div class="actions" style="margin-top:12px"><button class="btn gris" data-a="mp-gerer">${l.length ? 'Gérer mes matières' : 'Ajouter une matière'}</button></div>`;
  }
  function gerer(msg) {
    const l = liste();
    dialogue(`<h2>Mes matières personnelles</h2><p class="nb" style="text-align:left">Elles servent à ranger tes fiches, tes cours importés et ton glossaire. Les matières du site et ton parcours ne changent pas.</p>${msg ? `<p class="erreur">${esc(msg)}</p>` : ''}
      <form class="form mp-liste" data-f="mp-ajout" style="margin-top:12px"><label class="champ">Nouvelle matière<input name="nom" maxlength="60" required autocomplete="off" placeholder="Ex. : Droit de la concurrence"></label><div><button class="btn">Ajouter</button></div></form>
      ${l.map(m => { const c = contenus(m.id); return `<form class="form mp-ligne" data-f="mp-renommer" data-id="${m.id}"><label class="champ">${pluriel(c.redigees + c.cours, 'fiche')}${c.glossaire ? `, ${pluriel(c.glossaire, 'notion')}` : ''}<input name="nom" maxlength="60" required value="${esc(m.titre)}" aria-label="Nom de la matière"></label><div class="actions"><button class="btn gris">Renommer</button><button type="button" class="btn danger" data-a="mp-supprimer" data-id="${m.id}">Supprimer</button></div></form>`; }).join('')}
      <div class="actions" style="margin-top:16px"><button class="btn clair" data-a="fermer">Fermer</button></div>`);
  }
  const A = {
    'mp-gerer'() { gerer(); },
    'mp-supprimer'(b) {
      const id = b.dataset.id, m = liste().find(x => x.id === id); if (!m) return; const c = contenus(id), n = total(c);
      const autres = CD.matieres.filter(x => x.id !== id), opts = `<option value="">Choisir</option>${autres.filter(x => x.perso).length ? `<optgroup label="Mes matières">${autres.filter(x => x.perso).map(x => `<option value="${x.id}">${esc(x.titre)}</option>`).join('')}</optgroup>` : ''}<optgroup label="Matières du site">${autres.filter(x => !x.perso).map(x => `<option value="${x.id}">${x.titre}</option>`).join('')}</optgroup>`;
      dialogue(`<form class="form" data-f="mp-supprimer" data-id="${id}"><h2 style="margin:0">Supprimer « ${esc(m.titre)} » ?</h2>${n ? `<p>Cette matière contient ${[c.redigees && pluriel(c.redigees, 'fiche rédigée'), c.cours && pluriel(c.cours, 'cours importé'), c.glossaire && pluriel(c.glossaire, 'notion du glossaire')].filter(Boolean).join(', ') || 'des éléments de ton suivi'}. Rien ne sera effacé : choisis la matière où les ranger.</p><label class="champ">Ranger les contenus dans<select name="vers" required>${opts}</select></label>` : '<p>Elle ne contient aucun contenu.</p>'}<div class="actions"><button class="btn danger">Supprimer la matière</button><button type="button" class="btn gris" data-a="mp-gerer">Annuler</button></div></form>`);
    },
  };
  const F = {
    'mp-ajout'(v) { creer(v.nom); gerer(); App.rendre(); },
    'mp-renommer'(v, f) { renommer(f.dataset.id, v.nom); toast('Matière renommée'); gerer(); App.rendre(); },
    'mp-supprimer'(v, f) { supprimer(f.dataset.id, v.vers); toast('Matière supprimée. Ses contenus sont conservés.'); gerer(); if (location.hash === '#/matiere/' + f.dataset.id) location.hash = '#/matieres'; else App.rendre(); },
  };
  return { sync, creer, renommer, supprimer, contenus, options, section, liste, A, F, AJOUT };
})();
