/* Trois formats pour une même fiche : Classique (la fiche du site, inchangée), Schéma et Tableau.
   Les versions Schéma et Tableau sont rangées à part (contenu/formats-*.js, CD.formats[id de la fiche]) :
   même identifiant, donc mêmes favoris, notes, avancement et surlignages. Les surlignages restent sur la version classique.
   Chaque bloc porte « p », le numéro de la partie de la fiche classique qu’il reprend : en changeant de format,
   l’étudiant retrouve la même partie du cours. */
const Formats = (() => {
  const CLE = 'campusdroit:format-fiche', NOMS = { classique: 'Classique', schema: 'Schéma', tableau: 'Tableau' };
  const pref = () => { try { return localStorage.getItem(CLE) || 'classique'; } catch { return 'classique'; } };
  const de = f => CD.formats?.[f.id] || f.formats || null; // f.formats : fiches créées depuis un cours importé
  const dispo = f => { const x = de(f); return ['classique', ...['schema', 'tableau'].filter(k => x?.[k]?.length)]; };
  /* Fiche d’un cours importé : elle s’ouvre dans le format choisi à l’import, sauf si l’étudiant en change. */
  const choixFiche = {};
  const actuel = f => { const l = dispo(f), v = f.formatDemande ? choixFiche[f.id] || f.formatDemande : pref(); return l.includes(v) ? v : 'classique'; };
  const ref = r => r ? `<span class="fx-ref">${r}</span>` : '';
  const liste = l => l?.length ? `<ul>${l.map(x => `<li>${x}</li>`).join('')}</ul>` : '';
  const note = n => n ? `<p class="fx-note">${n}</p>` : '';
  const fl = '<span class="fx-fl" aria-hidden="true"></span>';

  /* ---------- Schémas ---------- */
  const SCHEMAS = {
    /* Étapes successives d’un mécanisme */
    etapes: b => `<ol class="fx-etapes">${b.etapes.map(e => `<li><div class="fx-boite"><strong>${String(e.t).replace(/^\d+[.)]\s+/, '')}</strong>${e.d ? `<p>${e.d}</p>` : ''}${ref(e.ref)}</div></li>`).join('')}</ol>`,
    /* Arbre de décision : une question, des branches « si… alors… » */
    arbre: b => `<div class="fx-arbre"><div class="fx-question">${b.question}</div><div class="fx-branches">${b.branches.map(x => `<div class="fx-branche"><span class="fx-si">${x.si}</span>${fl}<div class="fx-boite fx-csq"><p>${x.alors}</p>${ref(x.ref)}${x.suite ? `<div class="fx-suite">${x.suite}</div>` : ''}</div></div>`).join('')}</div></div>`,
    /* Règle : conditions → principe → effets, avec ses exceptions */
    regle: b => `<div class="fx-regle">${b.conditions?.length ? `<div class="fx-boite fx-cond"><span class="fx-et">Conditions</span>${liste(b.conditions)}</div>${fl}` : ''}<div class="fx-boite fx-principe"><span class="fx-et">${b.etiquette || 'Principe'}</span><p>${b.principe}</p>${ref(b.ref)}</div>${b.effets?.length ? `${fl}<div class="fx-boite fx-effet"><span class="fx-et">Effets</span>${liste(b.effets)}</div>` : ''}${b.exceptions?.length ? `<div class="fx-boite fx-exc"><span class="fx-et">${b.etiquetteExc || 'Exceptions et limites'}</span>${liste(b.exceptions)}</div>` : ''}</div>`,
    /* Carte de notions : une notion centrale reliée à ses éléments */
    carte: b => `<div class="fx-carte"><div class="fx-centre">${b.centre}</div><div class="fx-liens">${b.branches.map(x => `<div class="fx-boite"><strong>${x.t}</strong>${x.d ? `<p>${x.d}</p>` : ''}${liste(x.l)}${ref(x.ref)}</div>`).join('')}</div></div>`,
  };
  const bloc = (b, html) => `<section class="fx-bloc" data-p="${b.p ?? 0}"><h2>${b.titre}</h2>${b.intro ? `<p class="fx-intro">${b.intro}</p>` : ''}${html}${note(b.note)}</section>`;
  const schema = l => l.map(b => bloc(b, SCHEMAS[b.type]?.(b) || '')).join('');
  /* Sur petit écran, chaque ligne devient une carte : l’en-tête de colonne est rappelé devant chaque case (data-l). */
  const tableau = l => l.map(t => bloc(t, `<div class="fx-table"><table><thead><tr>${t.cols.map(c => `<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>${t.lignes.map(r => `<tr>${r.map((c, i) => i ? `<td data-l="${esc(sansHtml(t.cols[i]))}">${c}</td>` : `<th scope="row">${c}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`)).join('');

  const selecteur = f => { const l = dispo(f); if (f.formatDemande && !l.includes(f.formatDemande)) return `<p class="note noprint" style="margin:0 0 22px">Ce cours ne se prête pas à une version « ${NOMS[f.formatDemande]} » : rien n’y a été repéré qui puisse être présenté ainsi sans inventer. La fiche est affichée en version classique.</p>`; if (l.length < 2) return ''; const v = actuel(f);
    return `<div class="seg fx-sel noprint" role="group" aria-label="Format de la fiche">${l.map(k => `<button data-a="format" data-v="${k}" aria-pressed="${k === v}">${NOMS[k]}</button>`).join('')}</div>`; };
  const vues = f => { const x = de(f), v = actuel(f); if (!x) return '';
    return ['schema', 'tableau'].filter(k => x[k]?.length).map(k => `<div class="f-alt rich fx-${k}" data-vue="${k}" data-sans-annot${k === v ? '' : ' hidden'}>${f.perso ? `<p class="fx-note" style="margin:0 0 24px">${k === 'schema' ? 'Schémas' : 'Tableaux'} construits automatiquement avec les phrases de ton cours, classées selon leurs mots (« sauf », « à condition », « entraîne »…). Rien n’est ajouté, mais le classement peut se tromper : vérifie avec la version classique.</p>` : ''}${k === 'schema' ? schema(x[k]) : tableau(x[k])}</div>`).join(''); };
  const ouvert = f => actuel(f) !== 'classique';

  /* Partie du cours en haut de l’écran : sert à retrouver la même partie dans l’autre format. */
  const visible = () => document.querySelector('.f-classique:not([hidden]), .f-alt:not([hidden])');
  function partie() {
    const z = visible(); if (!z) return null;
    const l = z.classList.contains('f-classique') ? [...z.querySelectorAll(':scope > h2[id^=p]')].map(e => [e, +e.id.slice(1)]) : [...z.querySelectorAll('.fx-bloc')].map(e => [e, +e.dataset.p]);
    let r = null; for (const [e, p] of l) { if (e.getBoundingClientRect().top <= 120) r = { e, p }; else break; }
    return r && { p: r.p, y: r.e.getBoundingClientRect().top };
  }
  const cible = (v, p) => {
    if (v === 'classique') return document.getElementById('p' + p);
    const l = [...document.querySelectorAll(`.f-alt[data-vue="${v}"] .fx-bloc`)];
    return l.filter(e => +e.dataset.p <= p).sort((a, b) => b.dataset.p - a.dataset.p)[0] || l[0]; // le bloc le plus proche avant cette partie
  };
  function choisir(v) {
    const avant = partie();
    const id = $('[data-annot^="fiche:"]')?.dataset.annot.slice(6), f = CD.fiches.find(x => x.id === id);
    if (f?.formatDemande) choixFiche[f.id] = v; else try { localStorage.setItem(CLE, v); } catch { /* préférence non retenue */ }
    $$('.f-classique').forEach(e => { e.hidden = v !== 'classique'; });
    $$('.f-alt').forEach(e => { e.hidden = e.dataset.vue !== v; });
    $$('[data-a=format]').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === v));
    Cherche.relancer(); // recherche en cours dans la fiche : elle porte sur la version affichée
    const c = avant && cible(v, avant.p);
    if (c) scrollBy(0, c.getBoundingClientRect().top - avant.y); else if (scrollY > ($('.fx-sel')?.offsetTop || 0)) $('.fx-sel')?.scrollIntoView();
  }
  /* Sommaire de la fiche : dans un autre format, il mène à la partie correspondante. */
  function ancre(id) {
    const z = visible(); if (!z || z.classList.contains('f-classique') || !/^p\d+$/.test(id)) return null;
    return cible(z.dataset.vue, +id.slice(1));
  }
  return { selecteur, vues, ouvert, choisir, ancre, dispo, schema, tableau };
})();
