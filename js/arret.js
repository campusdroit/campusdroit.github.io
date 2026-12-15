/* Page « Fiche d’arrêt » (#/arret/slug).
   Fiche complète quand elle a été rédigée d’après le texte officiel (contenu/fiches-arrets.js), sinon le résumé du cours, présenté comme tel. */
const Arret = (() => {
  let M, I;
  const idOff = u => (String(u || '').match(/(JURITEXT\d+|CELEX:\w+)/) || [])[1]?.replace('CELEX:', '');
  /* Fiche complète d’une décision : par sa référence, sinon par son texte officiel (même décision citée autrement dans un autre cours) */
  const detail = slug => {
    M ||= new Map((CD.fichesArrets || []).map(x => [Refs.slug(x.ref), x])); I ||= new Map((CD.fichesArrets || []).map(x => [idOff(x.officiel), x]));
    if (M.has(slug)) return M.get(slug); const a = toutesDecisions().find(d => d.slug === slug), id = a && ((CD.officiels || {})[Refs.cle(a.ref)]); return id ? I.get(id) : undefined;
  };
  const trouver = (slug, m) => { const l = toutesDecisions().filter(a => a.slug === slug); return l.find(a => a.matiere === m) || l[0]; };
  const SECTIONS = [['faits', 'Faits'], ['procedure', 'Procédure'], ['moyens', 'Prétentions et moyens'], ['probleme', 'Problème de droit'], ['solution', 'Solution'], ['portee', 'Portée']];
  /* Contenu de la fiche, commun à la page et au PDF */
  function corps(a) {
    const x = detail(a.slug), off = x?.officiel || liensArret(a.ref)[0]?.[1];
    const refs = x ? [['Juridiction', x.juridiction], ['Date', x.date], ['Numéro', x.numero], ['ECLI', x.ecli], ['Publication', x.publication]].filter(r => r[1]) : [];
    const sec = x ? SECTIONS.filter(([k]) => x[k]).map(([k, t]) => `<h2 id="${k}">${k === 'moyens' && x.question ? 'Question posée à la Cour' : t}</h2>${CD.texte(x[k])}`).join('')
      : [['faits', 'Faits', a.faits], ['solution', 'Solution', a.solution], ['portee', 'Portée', a.portee]].filter(s => s[2]).map(([k, t, v]) => `<h2 id="${k}">${t}</h2><p>${v}</p>`).join('');
    const sources = x ? (x.sources || []) : [];
    return `<h1>${a.ref}</h1><p class="chapo">${a.theme || ''}</p>
      ${x ? `<p class="ar-etat ok">Fiche rédigée d’après le texte officiel de la décision${x.verifie ? `, vérifiée le ${x.verifie}` : ''}.</p>` : `<p class="ar-etat">Résumé tiré du cours. La fiche complète (procédure, problème de droit, références officielles) n’a pas encore été vérifiée sur le texte officiel : relis la décision avant de la citer.</p>`}
      ${refs.length ? `<h2 id="references">Références</h2><ul class="ar-refs">${refs.map(([k, v]) => `<li><strong>${k} :</strong> ${v}</li>`).join('')}</ul>` : ''}
      ${sec}${a.remarque ? `<p class="note">${a.remarque}</p>` : ''}
      ${x?.notions?.length ? `<h2 id="notions">Notions à retenir</h2><ul>${x.notions.map(([t, d]) => `<li><strong>${t}</strong> : ${d}</li>`).join('')}</ul>` : ''}
      <h2 id="sources">Sources et références</h2><ul class="ar-src">${off ? `<li>Texte officiel de la décision : <a href="${off}" target="_blank" rel="noopener">${off.replace(/^https:\/\/(www\.)?/, '').slice(0, 70)}</a></li>` : ''}${sources.map(([t, u]) => `<li>${u ? `<a href="${u}" target="_blank" rel="noopener">${t}</a>` : t}</li>`).join('')}<li>Résumé du cours de CampusDroit, ${matiere(a.matiere).titre}${a.fiche ? ` (fiche « ${CD.fiches.find(f => f.id === a.fiche)?.titre || a.fiche} »)` : ''}.</li></ul>`;
  }
  function vue(slug, q) {
    const a = trouver(slug, q.get('m')); if (!a) return vide('Décision introuvable', 'Cette décision n’est plus dans la liste.', '<a class="btn" href="#/jurisprudence">Voir la jurisprudence</a>');
    const t = texteArret(a.ref);
    return `<div class="lecture"><article class="carte prose fiche-arret" data-annot="arret:${a.slug}" data-mat="${a.matiere}"><div class="tags"><a class="tag" href="#/jurisprudence?matiere=${a.matiere}">${matiere(a.matiere).titre}</a><span class="tag">Fiche d’arrêt</span></div>
      ${corps(a)}
      <div class="actions noprint"><button class="btn" data-a="pdf-arret" data-id="${a.slug}" data-m="${a.matiere}">Fiche en PDF</button><button class="btn gris" data-a="arret-partager" data-id="${a.slug}">Partager</button>${a.fiche ? `<a class="btn clair" href="#/fiche/${a.fiche}">Ouvrir la fiche du cours</a>` : ''}</div>
      <section class="noprint ar-texte"><h2>Texte de la décision</h2><div class="actions">${boutonsArret(a.ref)}</div>${t ? '' : '<p class="nb">Le texte intégral n’est pas enregistré sur CampusDroit : ouvre-le sur le site officiel.</p>'}</section>
    </article></div>`;
  }
  const A = {
    async 'arret-partager'(b) {
      const a = trouver(b.dataset.id), url = location.origin + location.pathname + '#/arret/' + a.slug, titre = sansHtml(a.ref);
      if (navigator.share) { try { await navigator.share({ title: titre, text: 'Fiche d’arrêt sur CampusDroit : ' + titre, url }); } catch { } return; }
      try { await navigator.clipboard.writeText(url); toast('Lien copié'); } catch { A['pdf-arret-dl'](b); }
    },
    'pdf-arret-dl'(b) { $('[data-a="pdf-arret"]')?.click(); },
  };
  return { vue, corps, trouver, detail, A };
})();
Vues.arret = (id, q) => Arret.vue(id, q);
