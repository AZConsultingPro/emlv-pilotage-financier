(() => {
  'use strict';

  const {
    lessons,
    questions,
    glossary
  } = window.C3DATA;
  window.EMLVNommer('c3-'+window.C3CONFIG.number,lessons);
  const cfg = window.C3CONFIG;
  const milestones = window.C3JALONS[cfg.number] || [];
  const book = window.C3Book,
    visual = window.C3Visual;
  book.init(questions, lessons);
  const loaded = book.load();
  let state = loaded.state || book.fresh();
  const byId = Object.fromEntries(questions.map(q => [q.id, q]));
  const byLesson = Object.fromEntries(lessons.map(l => [l.id, l]));
  const el = s => document.querySelector(s);
  const main = el('#main'),
    dlg = el('#dialog');
  const html = v => String(v ?? '').replace(/[&<>"']/g, c => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[c]);
  const norm = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const nf = n => new Intl.NumberFormat('fr-FR', {
    maximumFractionDigits: 4
  }).format(n);
  const statusNames = {
    pending: 'À travailler',
    direct: 'Réussi directement',
    aided: 'Réussi après indice',
    solution: 'Solution consultée',
    remediated: 'Réussi après micro-transfert'
  };
  const won = r => ['direct', 'aided', 'remediated'].includes(r?.status);
  const items = (group, lesson) => questions.filter(q => q.group === group && (!lesson || q.lesson === lesson));
  const buttons = (href, label, primary = false) => '<a class="btn ' + (primary ? 'primary' : '') + '" href="#' + html(href) + '">' + html(label) + '</a>';
  const ctl = (act, label, atts = '', cls = '') => '<button type="button" class="' + cls + '" data-act="' + act + '" ' + atts + '>' + label + '</button>';
  const head = (k, title, blurb = '') => '<div class="pagetop"><span class="eyebrow">'
    + html(k) + '</span><h1>'
    + html(title) + '</h1>' + (blurb ? '<p>'
    + html(blurb) + '</p>' : '') + '</div>';
  const short = ['Classer les coûts', 'Décomposer un coût mixte', 'Calculer la marge', 'Trouver le seuil', 'Atteindre un résultat cible', 'Mesurer la sécurité', 'Interpréter le levier', 'Raisonner sur le mix'];
  const lessonName = id => (cfg.number === 1 ? short[lessons.findIndex(l => l.id === id)] : byLesson[id]?.title) || id;
  const groupName = {
    practice: 'Entraînement',
    transfer: 'Transfert final',
    quiz: 'Quiz de compréhension',
    dst: 'Devoir type DST'
  };
  const alias = new Map();
  glossary.forEach((g, i) => [g.term, ...g.aliases].forEach(t => {
    if (t.length >= 2 && !alias.has(t.toLocaleLowerCase('fr'))) alias.set(t.toLocaleLowerCase('fr'), i);
  }));
  const rxWord = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const words = [...alias.keys()].sort((a, b) => b.length - a.length).map(rxWord).join('|');
  const rx = new RegExp('(?<![\\p{L}\\p{N}])(' + words + ')(?![\\p{L}\\p{N}])', 'giu');
  function terms(s) {
    s = String(s ?? '');
    let out = '',
      at = 0;
    for (const m of s.matchAll(rx)) {
      const id = alias.get(m[0].toLocaleLowerCase('fr'));
      if (id === undefined) continue;
      out += html(s.slice(at, m.index)) + ctl('term', html(m[0]), 'data-id="' + id + '"', 'termlink');
      at = m.index + m[0].length;
    }
    return out + html(s.slice(at));
  }
  function announce(s) {
    el('#announce').textContent = s;
  }
  function warn(s) {
    const box = el('#issue');
    box.hidden = !s;
    box.innerHTML = s ? html(s) + ' ' + ctl('export', 'Exporter l’état courant') : '';
  }
  if (loaded.error) warn(loaded.error + ' Vous pouvez importer une copie de votre carnet.');
  let storageIssue = !!loaded.error;
  function save() {
    try {
      book.save(state);
      if (storageIssue) {
        storageIssue = false;
        warn('');
      }
    } catch (err) {
      storageIssue = true;
      warn('La sauvegarde locale a échoué. ' + (String(err.message).includes('onglet') ? 'Le carnet a changé dans un autre onglet. ' : '')
        + 'Vos réponses restent disponibles dans cette page. Téléchargez votre carnet avant de la fermer.');
      return false;
    }
    return true;
  }
  function getRec(q) {
    return state.records[q.id] || book.emptyRecord(q);
  }
  function ensure(q) {
    if (!state.records[q.id]) state.records[q.id] = book.emptyRecord(q);
    return state.records[q.id];
  }
  function route() {
    return decodeSafe(location.hash.slice(1).split('/')[0]) || 'accueil';
  }
  function decodeSafe(x) {
    try {
      return decodeURIComponent(x);
    } catch {
      return '';
    }
  }
  function validRoute(r) {
    return ['accueil', 'chapitre', 'identite', 'cours', 'lexique', 'methodes', 'simulateur', 'entrainement', 'transfert', 'quiz', 'devoir', 'bilan', 'carnet', 'revisions', 'approfondir'].includes(r) || lessons.some(l => ['lecon-', 'cours-', 'pratique-'].some(p => r === p + l.id));
  }
  const lessonId = r => r.replace(/^(pratique|lecon|cours)-/, '');
  const count = arr => arr.filter(q => won(state.records[q.id])).length;
  let protectedTarget = '',
    returnTo = null,
    origin = null,
    modalStack = [],
    pendingImport = null,
    activeRoute = '';
  function go(r) {
    if (location.hash === '#' + r) render();else location.hash = r;
  }
  function resume() {
    const r = state.resume;
    return r && validRoute(r) && !['identite', 'accueil', 'chapitre'].includes(r) ? r : 'lecon-' + lessons[0].id;
  }
  function captureOrigin(e) {
    const peers = e.dataset.act === 'term' ? [...main.querySelectorAll('[data-act="term"]')] : [];
    return {
      element: e,
      route: route(),
      y: scrollY,
      key: e.dataset.act === 'term' ? ['term', peers.indexOf(e)] : e.id ? ['id', e.id] : null
    };
  }
  function backCourse() {
    if (!returnTo) return;
    const prev = returnTo;
    returnTo = null;
    const restore = () => {
      const found = prev.key?.[0] === 'id' ? document.getElementById(prev.key[1]) : prev.key?.[0] === 'term' ? main.querySelectorAll('[data-act="term"]')[prev.key[1]] : null;
      scrollTo({
        top: prev.y,
        behavior: 'instant'
      });
      (found || main).focus({
        preventScroll: true
      });
    };
    if (route() === prev.route) {
      render(false);
      restore();
    } else {
      window.addEventListener('hashchange', () => requestAnimationFrame(restore), {
        once: true
      });
      go(prev.route);
    }
  }
  function openModal(kind, title, body, opener, back = false) {
    dlg.classList.toggle('zoom-dialog', kind === 'Pièce de travail');
    if (!dlg.open) {
      origin = captureOrigin(opener || document.activeElement);
      modalStack = [];
    } else if (back) {
      modalStack.push({
        kind: el('#dialog-kind').textContent,
        body: el('#dialog-body').innerHTML,
        scroll: dlg.scrollTop,
        focusIndex: [...dlg.querySelectorAll('button,a,input')].indexOf(document.activeElement)
      });
    }
    el('#dialog-kind').textContent = kind;
    el('#dialog-body').innerHTML = '<h2 id="dialog-title" tabindex="-1">'
      + html(title) + '</h2>' + body + (modalStack.length ? '<p class="tail">'
      + ctl('modal-back', 'Revenir à la fiche précédente') + '</p>' : '');
    if (!dlg.open) dlg.showModal();
    dlg.scrollTop = 0;
    el('#dialog-title').focus({
      preventScroll: true
    });
  }
  dlg.addEventListener('close', () => {
    pendingImport = null;
    modalStack = [];
    if (origin?.element?.isConnected) origin.element.focus({
      preventScroll: true
    });
  });
  el('#dialog-close').onclick = () => dlg.close();
  function showTerm(index, opener) {
    const g = glossary[index];
    if (!g) return;
    const rel = g.related.map(name => glossary.findIndex(x => x.term === name)).filter(i => i >= 0).map(i => ctl('term', html(glossary[i].term), 'data-id="' + i + '"')).join('');
    openModal('Lexique · Diapositives ' + g.slides, g.term, '<p>'
      + html(g.definition)
      + '</p>' + '<emlv-scene cle="c3-' + cfg.number + '/' + l.id + '"></emlv-scene>' + '<div class="method"><strong>Unité et variables</strong>'
      + html(g.unit)
      + '</div><h3>Exemple</h3><p>'
      + html(g.example)
      + '</p><h3>Limite</h3><p>'
      + html(g.limit)
      + '</p><div class="definitions">' + rel
      + '</div><div class="tail">'
      + ctl('linked-course', 'Lire le passage du cours', 'data-lesson="' + g.lesson + '"', 'primary') + '</div>', opener, dlg.open);
  }
  function table(t, opts = {}) {
    const {
      highlight = null,
      q = null,
      zoom = '',
      large = false
    } = opts;
    const selected = q ? getRec(q).pick : null;
    return '<figure class="figure"><div class="sectionline"><figcaption class="caption">'
      + html(t.caption) + '</figcaption>' + (!large && zoom ? ctl('zoom', 'Agrandir le tableau', 'data-id="'
      + html(zoom) + '"', 'zoombtn') : '')
      + '</div><div class="scroll-table" tabindex="0" aria-label="Tableau de données"><table class="data-table"><thead><tr>'
      + t.headers.map(h => '<th scope="col">'
      + html(h) + '</th>').join('')
      + '</tr></thead><tbody>'
      + t.rows.map((row, i) => '<tr>'
      + row.map((v, j) => {
      const picked = selected?.[0] === i && selected?.[1] === j;
      const lit = highlight?.[0] === i && highlight?.[1] === j;
      const tag = j === 0 ? 'th' : 'td';
      const pick = q?.pick && !large;
      return '<' + tag + (j === 0 ? ' scope="row"' : '') + ' class="' + (lit ? 'focuscell' : picked ? 'picked' : '') + '">' + (pick ? ctl('pick', html(v), 'data-q="' + q.id + '" data-row="' + i + '" data-col="' + j + '" aria-pressed="' + !!picked + '" aria-label="'
        + html(t.headers[j] + ', ' + v) + '"', 'cellbtn') : html(v)) + '</' + tag + '>';
    }).join('') + '</tr>').join('') + '</tbody></table></div></figure>';
  }
  window.EMLVLexique = terms;
  // Le composant partagé crée le fil d’Ariane et la formule ensemble, après le titre.
  // Seule la formule rejoint la méthode. L’hypothèse de la leçon fait foi.
  function placeLessonFormulas() {
    for (const card of main.querySelectorAll('.lesson-head emlv-formule .em-form')) {
      card.querySelector('.em-condition')?.remove();
      card.closest('.lesson').querySelector('.method').before(card);
    }
  }
  function lesson(l, only = false) {
    const n = lessons.indexOf(l) + 1,
      next = lessons[n];
    const transition = typeof l.transition === 'string' ? l.transition.trim() : '';
    const formulas = ctl('formula', html(l.formula), 'data-id="' + l.id + '"', 'termlink formula');
    return '<article class="lesson" id="section-' + l.id
      + '"><div class="lesson-head"><span class="eyebrow">Leçon ' + n + ' sur ' + lessons.length + ' · ' + l.objectif + '</span><h2>'
      + html(l.title)
      + '</h2>' + '<emlv-formule cle="c3-' + cfg.number + '/' + l.id + '"></emlv-formule>' + '<span class="meta-tag">Séquence ' + (n <= cfg.split ? '1' : '2') + ' · Diapositives '
      + html(l.slides)
      + '</span></div><h3>Votre mission</h3><p class="lens">'
      + terms(l.mission)
      + '</p><h3>Comprendre</h3><p>'
      + terms(l.why) + '</p><p>'
      + terms(l.terms) + '</p>'
      + table(l.table, {
      highlight: l.table.focus,
      zoom: 'L:' + l.id
    })
      + '<p class="readback">'
      + terms(l.locate)
      + '</p>' + '<emlv-scene cle="c3-' + cfg.number + '/' + l.id + '"></emlv-scene>' + '<div class="method"><strong>Méthode de calcul</strong>' + formulas + '<p>'
      + '<emlv-ecritures cle="c3-' + cfg.number + '/' + l.id + '"></emlv-ecritures>' + terms(l.variables)
      + '</p></div><h3>À la calculatrice</h3><ol class="steps">'
      + l.steps.map(s => '<li>'
      + terms(s) + '</li>').join('') + '</ol>' + (cfg.number === 1 && l.id === 'levier' ? visual.chart(false) : '')
      + '<h3>Interpréter le résultat</h3><p>'
      + terms(l.meaning)
      + '</p><div class="callout"><strong>Hypothèse à vérifier</strong><p>'
      + terms(l.limit)
      + '</p></div><h3>Passer à la pratique</h3><p>'
      + terms(l.next)
      + '</p><div class="actions lesson-cta">'
      + buttons('pratique-' + l.id, 'Appliquer cette leçon', true)
      + (l.id === cfg.simLesson ? buttons('simulateur', cfg.sim) : '')
      + (milestones.some(m => m.after === l.id) ? buttons('revisions','Réviser et accéder au jalon') : '')
      + '</div>'
      + (transition ? '<aside class="lesson-transition"><h3>Vers l’étape suivante</h3><p>' + terms(transition) + '</p></aside>' : '')
      + (next ? '<div class="actions lesson-next">' + buttons((only ? 'lecon-' : 'cours-') + next.id, 'Leçon suivante') + '</div>' : '')
      + '</article>';
  }
  function initialHome() {
    const total = items('practice').length;
    const done = count(items('practice'));
    const id = !!state.identity;
    return '<section class="hero"><div><span class="eyebrow">Contrôle de gestion · Module 1</span><h1>Coûts, marge<br>et <em>seuil de rentabilité.</em></h1><p class="lede">Conseillez la direction de Coral Bay Bicycles. Combien de vélos faut-il vendre pour couvrir les coûts, puis atteindre le bénéfice visé ?</p><div class="meta"><span>2 séances de 90 min</span><span>8 leçons</span></div><div class="actions">'
      + buttons(id ? resume() : 'identite', id ? 'Reprendre mon parcours' : 'Commencer le module', true)
      + ctl('programme', 'Voir le programme', '', 'secondary')
      + '</div></div><div class="hero-art">'
      + visual.chart(true)
      + '</div></section><section id="programme" class="section" tabindex="-1"><div class="sectionline"><h2>Votre parcours en deux séances</h2><span class="meta-tag">Cas pédagogique simulé · Coral Bay Bicycles</span></div><div class="grid2"><article class="card accent-a"><span class="tag">Séance 1 · 90 min</span><h3>Des coûts au bénéfice cible</h3><p>Classez les charges, décomposez une facture et trouvez le volume de ventes qui couvre les coûts ou atteint un bénéfice donné.</p><a href="#lecon-couts">Ouvrir la première leçon</a></article><article class="card accent-b"><span class="tag">Séance 2 · 90 min</span><h3>Du seuil à la décision</h3><p>Mesurez la baisse de ventes supportable. Testez le risque et le mix de deux produits avant de recommander une campagne.</p><a href="#lecon-securite">Ouvrir la seconde séance</a></article></div></section><section class="section"><div class="sectionline"><h2>Vos outils de travail</h2>' + (id ? '<span class="meta-tag">' + done + ' / ' + total
      + ' activités guidées réussies</span>' : '')
      + '</div><div class="cards">'
      + [['cours', 'Cours complet', 'Retrouvez les exemples de Coral Bay, les tableaux et les calculs pas à pas.'], ['simulateur', 'Simulateur de mix', 'Changez la proportion de vélos électriques et observez le seuil.'], ['lexique', 'Lexique et définitions', 'Retrouvez une notion, son unité et un exemple de calcul.']].map(([r, t, d]) => '<a class="card cardlink" href="#' + r + '"><h3>' + t + '</h3><p>' + d + '</p></a>').join('')
      + '</div></section><section class="section panel"><h3>Avant de commencer</h3><p>Vous utiliserez la multiplication, la division et les pourcentages. Sur un tableau, repérez d’abord la ligne, la colonne, la période et l’unité. Une calculatrice et de quoi noter vos calculs suffisent.</p></section>';
  }
  function home() {
    if (cfg.number === 1) return initialHome() + '<p class="tail">' + buttons('revisions','Révisions et Google Forms') + '</p>';
    const profile = !!state.identity;
    return '<section class="hero"><div><span class="eyebrow">Contrôle de gestion · Module '+ cfg.number +'</span><h1>'+html(cfg.title)+'</h1><p class="lede">'+html(cfg.lead)+'</p><div class="meta"><span>'+html(cfg.duration)+'</span><span>'+lessons.length+' leçons</span></div><div class="actions">'+buttons(profile ? resume() : 'identite', profile ? 'Reprendre mon parcours' : 'Commencer le module',true)+ctl('programme','Voir le programme','','secondary')+'</div></div><aside class="factcard"><span class="tag">Cas simulé · '+html(cfg.case)+'</span><h2>'+html(cfg.short)+'</h2><dl>'+cfg.facts.map(([k,v])=>'<div><dt>'+html(k)+'</dt><dd>'+html(v)+'</dd></div>').join('')+'</dl></aside></section>'
      + '<section class="section" id="programme" tabindex="-1"><div class="sectionline"><h2>Votre parcours</h2><span class="meta-tag">'+html(cfg.goals)+'</span></div>'+phaseCards()+'</section>'
      + '<section class="section"><h2>Outils de travail</h2><div class="cards">'+[['cours','Cours complet','Retrouvez les pièces, les méthodes et les exemples résolus.'],['simulateur',cfg.sim,cfg.hint],['revisions','Révisions et Google Forms','Préparez chaque jalon avec ses leçons et exercices.']].map(([r,t,d])=>'<a class="card cardlink" href="#'+r+'"><h3>'+html(t)+'</h3><p>'+html(d)+'</p></a>').join('')+'</div></section><section class="section panel"><h3>Avant de commencer</h3><p>'+html(cfg.intro)+'</p></section>';
  }
  function chapter() {
    return head('Chapitre 3', 'Contrôle de gestion et prise de décision', 'Choisissez un module pour commencer ou reprendre votre travail.')
      + '<div class="grid2">'+window.C3CHAPTER.map(m=>'<a class="card cardlink" style="border-top:4px solid '+m.color+';background:'+m.soft+'" href="../module-'+m.number+'/index.html"><span class="tag">Module '+m.number+' · '+html(m.duration)+'</span><h3>'+html(m.title)+'</h3><p>'+html(m.lead)+'</p></a>').join('')+'</div><p class="tail"><a href="../index.html">Accueil du chapitre et index des jalons</a></p>';
  }
  function identity() {
    return '<section class="panel identity"><span class="eyebrow">Votre carnet · Module ' + cfg.number + '</span><h1 style="font-size:2.55rem">Ouvrir mon parcours</h1><p>Renseignez votre fiche pour retrouver votre travail sur cet appareil. Elle est enregistrée dans votre carnet. Utilisez l’import si vous avez déjà un fichier de ce module.</p><form id="identity"><div class="form-grid">'
      + [['first', 'Prénom', 'given-name'], ['last', 'Nom', 'family-name'], ['student', 'Identifiant étudiant', 'off']].map(([k, l, a]) => '<label class="field">' + l + '<input name="' + k + '" autocomplete="' + a
      + '" maxlength="80" required></label>').join('')
      + '<label class="field">Promotion<select name="promo" required><option value="">Choisir ma promotion</option>'
      + book.PROMOS.map(v => '<option>' + v + '</option>').join('')
      + '</select></label><div class="wide help">Si votre promotion ne figure pas dans la liste, choisissez AUTRE.</div><label class="field wide">Adresse institutionnelle<input type="email" name="email" placeholder="prenom.nom@edu.devinci.fr" autocomplete="email" maxlength="160" required><span class="help">Utilisez votre adresse @edu.devinci.fr.</span></label></div><p class="srmsg" role="alert" id="id-error"></p><div class="actions tail"><button class="primary" type="submit">Accéder au module</button>'
      + ctl('import', 'Importer un carnet existant')
      + '</div></form></section>';
  }
  function course(r) {
    const selected = r.startsWith('cours-') ? lessonId(r) : null;
    return '<div class="paper">'
      + head('Module ' + cfg.number + ' · Cours complet', 'Le cours et les exemples', 'Consultez librement les ' + lessons.length + ' leçons. Chaque exemple est suivi d’une application sur une autre entreprise.') + (returnTo ? ctl('back-course', 'Revenir à mon exercice', '', 'context-return') : '')
      + '<div class="actions noprint">'
      + ctl('project', document.documentElement.classList.contains('projection') ? 'Quitter la projection' : 'Mode projection')
      + ctl('print', 'Imprimer le cours')
      + '</div><div class="course-list">'
      + lessons.map((l, i) => '<a href="#cours-' + l.id + '">' + (i + 1) + '. '
      + html(lessonName(l.id)) + '</a>').join('') + '</div>'
      + lessons.map(l => lesson(l)).join('') + '</div>';
  }
  function phaseCards() {
    return '<div class="grid2">'+[lessons.slice(0,cfg.split),lessons.slice(cfg.split)].filter(arr=>arr.length).map((arr,i)=>'<section class="card phasecard"><span class="tag">'+(cfg.times[i]?'Séance '+(i+1)+' · '+cfg.times[i]:'Étape '+(i+1))+'</span><h3>'+html(cfg.phases[i])+'</h3><div class="tiles">'+arr.map(l=>{
      const qs=items('practice',l.id);
      return '<div class="tile"><div><b>'+html(lessonName(l.id))+'</b><br><a href="#lecon-'+l.id+'">Leçon</a> · <a href="#pratique-'+l.id+'">Exercices</a></div><small>'+count(qs)+' / '+qs.length+' réussis</small></div>';
    }).join('')+'</div></section>').join('')+'</div>';
  }
  function guided() {
    return head('En pratique · '+cfg.duration,'Parcours guidé','Ouvrez une leçon, puis appliquez la méthode sur d’autres données.')+phaseCards()+'<div class="actions section">'+buttons('transfert','Transfert final',true)+buttons('quiz','Quiz de compréhension')+buttons('revisions','Révisions et Google Forms')+'</div>';
  }
  function lexicon() {
    return head('Outils du module', 'Lexique', 'Ouvrez une définition pour retrouver les unités, un exemple et le passage correspondant du cours.')
      + '<div class="panel"><label class="field">Rechercher une notion<input id="lex-search" placeholder="Saisir un terme du module" type="search"></label><p class="help tail" id="lex-n" role="status"></p><div class="definitions" id="lex-terms"></div></div>';
  }
  function updateLex() {
    const n = norm(el('#lex-search').value.trim());
    const gs = glossary.map((g, i) => ({
      g,
      i
    })).filter(({
      g
    }) => [g.term, ...g.aliases].some(s => norm(s).includes(n)));
    el('#lex-n').textContent = gs.length + ' notion' + (gs.length > 1 ? 's' : '') + (gs.length ? '' : ' trouvée');
    el('#lex-terms').innerHTML = gs.map(({
      g,
      i
    }) => ctl('term', html(g.term), 'data-id="' + i + '"')).join('');
  }
  function methods() {
    return head('Outils du module', 'Méthodes et formules', 'Choisissez la méthode à partir de la question posée. Ouvrez la formule pour revoir les variables et leur unité.')
      + '<div class="grid2">'
      + lessons.map(l => '<article class="card"><span class="tag">' + l.objectif + ' · Diapositives '
      + html(l.slides) + '</span><h3>'
      + html(lessonName(l.id)) + '</h3><p>'
      + ctl('formula', html(l.formula), 'data-id="' + l.id + '"', 'termlink')
      + '</p><a href="#cours-' + l.id
      + '">Revoir l’exemple</a></article>').join('') + '</div>';
  }
  function revisions() {
    return head('Chapitre 3 · Module '+cfg.number,'Révisions et Google Forms','Retrouvez le passage du cours, l’entraînement associé et la disponibilité de chaque validation.')
      + '<div class="cards">'+milestones.map((m,i)=>{
        const lesson=byLesson[m.after];
        const link=m.url ? '<a class="btn primary" target="_blank" rel="noopener noreferrer" href="'+html(m.url)+'">Ouvrir le Google Form '+(i+1)+'</a>' : '<p class="form-pending">Google Form en attente d’ouverture.</p>';
        return '<article class="card phasecard"><span class="tag">Jalon '+(i+1)+(lesson?' · '+html(lesson.objectif):'')+'</span><h3>'+html(m.title)+'</h3>'+(lesson?'<p>'+terms(lesson.next)+'</p><p><a href="#cours-'+lesson.id+'">'+html(lessonName(lesson.id))+'</a></p>'+buttons('pratique-'+lesson.id,'M’entraîner'):'')+link+'</article>';
      }).join('')+'</div><p class="note tail">Les réponses au quiz local sont conservées dans votre carnet. La validation en ligne est enregistrée après l’envoi dans Google Forms.</p>';
  }
  function deeper() {
    if (cfg.number !== 1) return head('Autonomie facultative','Pour approfondir','Modifiez une hypothèse puis expliquez à quelle condition votre décision changerait.')+'<div class="grid2"><article class="panel"><h2>'+html(cfg.sim)+'</h2><p>'+html(cfg.hint)+'</p>'+buttons('simulateur','Tester une hypothèse',true)+'</article><article class="panel"><h2>Changer de contexte</h2><p>'+html(cfg.transfer)+'</p>'+buttons('transfert','Travailler sur les autres dossiers')+'</article></div><div class="actions section">'+buttons('devoir','Devoir facultatif')+buttons('revisions','Réviser les jalons')+'</div>';

    return head('En autonomie facultative', 'Pour approfondir', 'Explorez les limites du modèle après les deux séances accompagnées.')
      + '<div class="grid2"><article class="panel"><h3>Et si chaque vente apportait 0 € ?</h3><p>'
      + terms('Une entreprise vend à 40 € un article qui lui coûte 40 € de charges variables. Sa marge unitaire est nulle. Avec des coûts fixes strictement positifs, aucun volume ne permet d’atteindre le seuil. La division par zéro signale une décision de prix ou de coût à revoir.') + '</p>'
      + buttons('cours-seuil', 'Revoir le seuil')
      + '</article><article class="panel"><h3>Vendre les produits par lots</h3><p>'
      + terms('Un seuil théorique peut être fractionnaire. Avec un lot strict de trois vélos standard et un électrique, arrondissez le nombre de lots vers le haut, puis multipliez par quatre.') + '</p>'
      + buttons('simulateur', 'Expérimenter le mix')
      + '</article></div><div class="actions section">'
      + buttons('devoir', 'Ouvrir le devoir facultatif')
      + buttons('revisions', 'Réviser par objectif') + '</div>';
  }
  function format(q) {
    if (q.type !== 'number') return q.type === 'multiple' ? 'Sélectionnez exactement ' + q.answer.length
      + ' réponses. La combinaison exacte valide la question.' : 'Choisissez une réponse.';
    return (q.precision ? 'Arrondissez à ' + q.precision + ' décimale' + (q.precision === 1 ? '' : 's') + ' (tolérance ± '
      + nf(.5 * 10 ** -q.precision) + ').' : 'Saisissez un nombre entier exact.') + ' Unité attendue : ' + q.unit + '. ' + (q.unit === '%' ? 'Pour quarante pour cent, saisissez 40 ou 40 %.' : 'Virgule ou point décimal ; espaces autorisés pour les milliers.');
  }
  function answerFields(q, parentId, draft, micro = false, disabled = false) {
    const attrs = ' data-answer="' + parentId + '" data-micro="' + micro + '" ' + (disabled ? 'disabled' : '');
    const key = (micro ? 'micro-' : 'answer-') + parentId;
    if (q.type === 'number') return '<label class="field numeric" for="' + key
      + '">Votre réponse en '
      + html(q.unit)
      + '<input type="text" inputmode="decimal" autocomplete="off" id="' + key + '"' + attrs
      + ' maxlength="160" value="'
      + html(draft)
      + '" aria-describedby="format-' + key
      + '"></label><p class="help" id="format-' + key + '">'
      + html(format(q)) + '</p>';
    return '<fieldset><legend>'
      + html(format(q)) + '</legend>'
      + q.options.map((o, i) => '<label class="choice"><input type="' + (q.type === 'single' ? 'radio' : 'checkbox') + '" name="' + key + '" value="' + i + '"' + attrs + ' ' + (draft.includes(i) ? 'checked' : '') + '><span>'
      + optionText(o) + '</span></label>').join('') + '</fieldset>';
  }
  function optionText(text) {
    return text.split(' → ').map(html).join('<br>');
  }
  function worked(q) {
    if (!q.formula) return '<p>' + terms(q.solution) + '</p>';
    return '<p><strong>' + terms(q.formula) + '</strong></p><p>' + terms(q.solution)
      + '</p><p>' + terms(q.reading) + '</p>';
  }
  function explain(q) {
    return worked(q) + (q.options ? '<details><summary>Comprendre les quatre propositions</summary><ol>'
      + q.options.map((o, i) => '<li><b>'
      + optionText(o) + '</b> · ' + (q.answer.includes(i) ? 'Réponse attendue. ' : '')
      + terms(q.explanations[i]) + '</li>').join('') + '</ol></details>' : '');
  }
  function lessonLink(id, qid) {
    return ctl('context-course', 'Revoir la leçon « ' + html(lessonName(id)) + ' »', 'data-lesson="' + id + '" id="course-' + qid + '"');
  }
  function answersFeedback(q, r) {
    if (won(r)) return '<div class="feed good" role="status"><h3>' + statusNames[r.status] + '</h3>'
      + explain(q) + (r.status === 'remediated' ? '<h4>Micro-transfert</h4>' + worked(q.micro) : '')
      + '<p class="small">1 point d’entraînement enregistré.</p></div>';
    if (r.status === 'solution') return '<div class="feed" role="status"><h3>Correction détaillée</h3>'
      + explain(q)
      + '<p>Réussissez le micro-transfert pour franchir cette étape.</p></div><div class="panel"><span class="tag">Micro-transfert</span><p class="question">'
      + terms(q.micro.prompt) + '</p>'
      + answerFields(q.micro, q.id, r.microDraft, true)
      + '<p class="srmsg" role="status" id="micro-msg"></p>'
      + ctl('check-micro', 'Vérifier le micro-transfert', 'data-q="' + q.id + '"', 'primary') + (r.microAttempts ? '<div class="note"><strong>Correction du micro-transfert</strong>' + worked(q.micro) + '</div>' : '') + '</div>';
    if (r.attempts) {
      let extra = '';
      if (!q.formula && q.type === 'single' && Array.isArray(r.draft) && r.draft.length && r.attempts === 1 && !q.answer.includes(r.draft[0])) extra = '<p>'
        + terms(q.explanations[r.draft[0]]) + '</p>';
      return '<div class="feed" role="status"><b>Indice ' + r.attempts + ' sur 2</b>' + extra
        + '<p>' + terms(q.hints[r.attempts - 1]) + '</p></div>';
    }
    return '';
  }
  function stageList(r) {
    return r === 'quiz' ? items('quiz') : r === 'transfert' ? items('transfer') : items('practice', lessonId(r));
  }
  function currentQ(r, arr) {
    return arr.find(q => q.id === state.cursors?.[r]) || arr[0];
  }
  function stage(r) {
    const qs = stageList(r),
      q = currentQ(r, qs),
      idx = qs.indexOf(q),
      rec = getRec(q),
      solved = won(rec) || rec.status === 'solution';
    const l = byLesson[q.lesson];
    const title = r === 'quiz' ? groupName.quiz : r === 'transfert' ? groupName.transfer : lessonName(l.id);
    const after = r === 'quiz' ? ['bilan', 'Voir mon bilan'] : r === 'transfert' ? ['quiz', 'Passer au quiz'] : lessons.indexOf(l) < lessons.length - 1 ? ['lecon-' + lessons[lessons.indexOf(l) + 1].id, 'Ouvrir la leçon suivante'] : ['transfert', 'Passer au transfert final'];
    const intro = r === 'quiz' ? 'Vérifiez votre compréhension sur ' + qs.length + ' questions. Chaque nouvelle réussite vaut un point local.' : r === 'transfert' ? cfg.transfer : 'Lisez la pièce de travail, choisissez les données et vérifiez votre réponse.';
    return '<div class="exercise">'
      + head('Module ' + cfg.number + ' · ' + groupName[q.group], title, intro)
      + '<div class="subnav"><span>'
      + count(qs) + ' / ' + qs.length
      + ' réussites</span><a href="#entrainement">Toutes les leçons</a></div><nav class="quiz-steps" aria-label="Choisir une activité">'
      + qs.map((a, i) => ctl('choose-q', String(i + 1), 'data-q="' + a.id
      + '" aria-label="Activité ' + (i + 1) + ', ' + statusNames[getRec(a).status] + '" ' + (a === q ? 'aria-current="step"' : ''), won(state.records[a.id]) ? 'achieved' : '')).join('')
      + '</nav><article class="panel"><span class="tag">'
      + html(q.case) + ' · Activité ' + (idx + 1) + ' sur ' + qs.length
      + '</span><h2 class="question tail">'
      + terms(q.prompt) + '</h2>' + (q.pick ? '<div class="callout"><strong>Repérez la donnée</strong><p>'
      + terms(q.pickPrompt || 'Sélectionnez dans le tableau la cellule utile pour commencer.') + '</p>'
      + ctl('locate', 'Afficher le repère', 'data-q="' + q.id + '"', 'zoombtn') + '</div>' : '')
      + table(q.doc, {
      q,
      zoom: 'Q:' + q.id
    })
      + (!solved && !rec.attempts ? '<p class="help">' + (q.pick ? 'Sélectionnez d’abord la cellule demandée dans le tableau. ' : '')
        + 'Les deux premières erreurs donnent chacune un indice. La troisième affiche le corrigé détaillé.</p>' : '')
      + answerFields(q, q.id, rec.draft, false, solved)
      + '<p class="srmsg" role="alert" id="answer-msg"></p>' + (!solved ? ctl('check', 'Vérifier ma réponse', 'data-q="' + q.id + '"', 'primary') : '')
      + answersFeedback(q, rec) + '<div class="tail">'
      + lessonLink(l.id, q.id)
      + '</div></article><div class="subnav">' + (idx > 0 ? ctl('choose-q', 'Activité précédente', 'data-q="' + qs[idx - 1].id + '"') : '<span></span>') + (idx + 1 < qs.length ? ctl('choose-q', 'Activité suivante', 'data-q="' + qs[idx + 1].id + '"', 'primary') : buttons(after[0], after[1], true)) + '</div></div>';
  }
  function exam() {
    const qs = items('dst'),
      submitted = state.exam;
    return '<div class="exercise">'
      + head('Entraînement facultatif', 'Devoir type DST', qs[0].case + ' · Travail individuel. Utilisez les pièces pour répondre aux cinq questions. Comptez environ 25 minutes, en autonomie facultative.')
      + '<div class="callout"><strong>Barème sur 20</strong><p>Chaque réponse exacte vaut 4 points. Pour une question à choix multiples, sélectionnez toute la combinaison attendue. Le corrigé apparaît après la remise locale.</p></div>'
      + (qs.every(q => JSON.stringify(q.doc) === JSON.stringify(qs[0].doc)) ? table(qs[0].doc, {
      zoom: 'Q:' + qs[0].id
    }) : '') + (submitted ? '<div class="statusbox"><h2>Résultat du devoir : ' + submitted.score
      + ' / 20</h2><p>Remise enregistrée dans ce carnet.</p></div>' : '')
      + '<div class="panel">'
      + qs.map((q, i) => '<section class="exam-answer"><span class="tag">Question ' + (i + 1)
      + ' sur 5 · 4 points</span><h3 class="question">'
      + terms(q.prompt) + '</h3>' + (qs.every(x => JSON.stringify(x.doc) === JSON.stringify(qs[0].doc)) ? '' : table(q.doc, {zoom:'Q:'+q.id}))
      + answerFields(q, q.id, submitted ? submitted.answers[q.id] : getRec(q).draft, false, !!submitted) + (submitted ? '<div class="feed ' + (book.isCorrect(q, submitted.answers[q.id]) ? 'good' : '') + '"><strong>' + (book.isCorrect(q, submitted.answers[q.id]) ? '4 / 4' : '0 / 4') + '</strong>'
      + explain(q) + '</div>' : '') + '</section>').join('') + (submitted ? buttons('bilan', 'Ouvrir mon bilan') : ctl('submit-exam', 'Remettre mon devoir sur cet appareil', '', 'primary'))
      + '<p class="srmsg" role="alert" id="exam-msg"></p></div></div>';
  }
  function bilan() {
    const t = book.summary(state),
      all = questions.filter(q => q.group !== 'dst');
    const rank = lessons.map(l => {
      const qs = all.filter(q => q.lesson === l.id),
        complete = count(qs),
        need = qs.reduce((s, q) => s + (getRec(q).attempts || 0), 0);
      return {
        l,
        score: (qs.length - complete) / qs.length + need / qs.length,
        complete,
        qs
      };
    }).sort((a, b) => b.score - a.score);
    return head('Progression individuelle', 'Mon bilan', 'Les résultats distinguent les réussites directes, les réussites avec indice et les réussites après un exercice de remédiation.')
      + '<div class="stats">'
      + [[t.direct, 'Réussites directes'], [t.aided, 'Après indice'], [t.remediated, 'Après micro-transfert']].map(([n, s]) => '<div class="stat"><strong>' + n + '</strong><span>' + s + '</span></div>').join('')
      + '</div><div class="section grid2"><article class="panel"><h2>Travail réalisé</h2><p>' + state.seen.length
      + ' / ' + lessons.length + ' leçons ouvertes directement.</p>'
      + [['practice', 'Parcours guidé'], ['transfer', 'Transfert final'], ['quiz', 'Quiz']].map(([g, s]) => {
      const a = items(g),
        n = count(a);
      return '<div class="tail"><b>' + s + '</b> · ' + n + ' / ' + a.length + ' réussis<div class="progressbar"><span style="width:' + 100 * n / a.length + '%"></span></div></div>';
    }).join('') + '<p>' + t.solutions
      + ' solution(s) consultée(s). ' + t.points
      + ' point(s) d’entraînement unique(s).</p><p>Devoir facultatif · ' + (state.exam ? state.exam.score + ' / 20' : 'à votre disposition')
      + '</p></article><article class="panel"><h2>Révisions conseillées</h2><div class="tiles">'
      + rank.slice(0, 3).map(({
      l,
      complete,
      qs
    }) => '<a class="tile" href="#cours-' + l.id + '"><b>'
      + html(lessonName(l.id)) + '</b><small>' + complete + ' / ' + qs.length
      + ' réussis</small></a>').join('')
      + '</div></article></div><section class="section panel"><h2>Suivi par objectif</h2>'
      + [...new Set(lessons.map(l => l.objectif))].map(o => {
      const qs = all.filter(q => byLesson[q.lesson].objectif === o);
      const prac = qs.filter(q => q.group === 'practice'),
        trans = qs.filter(q => q.group === 'transfer');
      const rg = trans.length ? trans : qs.filter(q => q.group === 'quiz');
      return '<p><b>' + o + '</b> · '
        + count(prac) + ' / ' + prac.length + ' en pratique · '
        + count(rg) + ' / ' + rg.length + (trans.length ? ' en transfert final' : ' en vérification individuelle sur un autre cas') + '</p>';
    }).join('') + '<div class="actions">' + buttons('carnet', 'Ouvrir mon carnet') + buttons('revisions', 'Fiches de révision') + '</div></section>';
  }
  function notebook() {
    const t = book.summary(state),
      id = state.identity;
    return head('Module ' + cfg.number + ' · Carnet personnel', 'Mon carnet', 'Vos réponses, vos essais et votre position sont conservés sur cet appareil. Téléchargez une copie pour changer de navigateur ou la remettre à votre enseignant.')
      + '<div class="grid2"><article class="panel"><h2>Mon identité déclarée</h2><p>'
      + html(id.first + ' ' + id.last) + ' · '
      + html(id.promo) + '</p><p>'
      + html(id.student) + ' · '
      + html(id.email) + '</p><p>' + t.points
      + ' point(s) localement · Devoir ' + (state.exam ? state.exam.score + '/20' : 'à disposition')
      + '</p><div class="actions">'
      + ctl('export', 'Exporter mon carnet', '', 'primary')
      + ctl('import', 'Importer mon carnet')
      + '</div></article><article class="panel"><h2>Remettre le fichier</h2><ol class="steps"><li>Téléchargez le fichier JSON.</li><li>Depuis votre messagerie Vinci, joignez le fichier lui-même.</li><li>Vérifiez la pièce jointe et l’adresse communiquée en cours, puis envoyez.</li></ol></article></div><p class="tail">'
      + buttons('bilan', 'Détail de ma progression') + '</p>';
  }
  function exportGuide(op) {
    const id = state.identity;
    openModal('Carnet du module', 'Exporter mon carnet', id ? '<p>Votre copie contient votre identité, vos réponses et votre progression dans le chapitre 3, module ' + cfg.number + '.</p><ol class="steps"><li>Choisissez <b>Télécharger le JSON</b>. Retrouvez-le dans Téléchargements ou dans Fichiers sur mobile.</li><li>Gardez une copie sur votre appareil ou dans votre espace personnel Drive ou OneDrive.</li><li>Depuis votre mail Vinci, joignez le fichier .json lui-même à l’adresse communiquée en cours. Vérifiez le destinataire et la pièce jointe avant l’envoi.</li></ol><p><b>Fichier</b> · '
      + html(book.cleanName(id))
      + '<br><b>Objet du mail</b> · '
      + html('EMLV C3 M' + String(cfg.number).padStart(2,'0') + ' · ' + id.promo + ' · ' + id.last + ' ' + id.first) + '</p>'
      + ctl('download', 'Télécharger le JSON', '', 'primary')
      + '<p id="file-msg" role="status" class="tail"></p>' : '<p>Renseignez votre fiche d’identité pour créer votre premier carnet.</p>'
      + ctl('start-ident', 'Ouvrir ma fiche'), op);
  }
  function importGuide(op) {
    pendingImport = null;
    openModal('Carnet du module', 'Importer mon carnet', '<ol class="steps"><li>Récupérez le fichier .json sur votre appareil.</li><li>Sélectionnez un carnet du chapitre 3, module ' + cfg.number + '. Vérifiez l’identité et le point de reprise affichés.</li><li>Confirmez le remplacement de ce carnet pour reprendre. Vous pouvez annuler avant confirmation.</li></ol><label class="field">Choisir mon fichier JSON<input id="import-file" type="file" accept=".json,application/json"></label><div id="import-summary" aria-live="polite"></div><p class="note">Vos réponses restent sur cet appareil. L’import ne transmet aucune réponse aux Google Forms.</p>', op);
  }
  async function readImport(file) {
    const box = el('#import-summary');
    pendingImport = null;
    box.textContent = '';
    if (!file) return;
    try {
      if (file.size > 1048576) throw Error('Le fichier dépasse 1 Mio.');
      const text = await file.text();
      if (!dlg.open || !box.isConnected || el('#import-file')?.files?.[0] !== file) return;
      const next = book.parse(text);
      pendingImport = next;
      const id = next.identity,
        summary = book.summary(next);
      box.innerHTML = '<div class="callout"><strong>'
        + html(id.first + ' ' + id.last) + ' · '
        + html(id.promo)
        + '</strong><p>Chapitre 3 · Module ' + cfg.number + ' · ' + summary.points
        + ' point(s).<br>Reprise : '
        + html(routeLabel(next.resume)) + (next.cursors[next.resume] ? ' · '
        + html(byId[next.cursors[next.resume]].case) : '')
        + '</p><div class="actions">'
        + ctl('confirm-import', 'Confirmer le remplacement', '', 'primary')
        + ctl('cancel', 'Annuler') + '</div></div>';
    } catch (e) {
      if (box.isConnected) box.textContent = 'Import refusé. ' + e.message + ' Le carnet actuel est conservé.';
    }
  }
  function routeLabel(r) {
    if (r.startsWith('pratique-') || r.startsWith('lecon-') || r.startsWith('cours-')) return (r.startsWith('pratique-') ? 'Exercice · ' : 'Leçon · ') + lessonName(lessonId(r));
    return {
      accueil: 'Accueil',
      chapitre: 'Accueil du chapitre',
      identite: 'Identité',
      cours: 'Cours',
      entrainement: 'Parcours guidé',
      lexique: 'Lexique',
      methodes: 'Méthodes',
      simulateur: 'Simulateur',
      transfert: 'Transfert final',
      quiz: 'Quiz',
      devoir: 'Devoir',
      bilan: 'Bilan',
      carnet: 'Carnet',
      revisions: 'Révisions',
      approfondir: 'Approfondir'
    }[r] || 'Accueil';
  }
  function initMenu() {
    const links = [
      ['accueil', 'Accueil'], ['entrainement', 'Parcours guidé'], ['cours', 'Cours'],
      ['simulateur', 'Simulateur'], ['bilan', 'Bilan']
    ];
    const resources = [
      ['lexique', 'Lexique'], ['methodes', 'Méthodes et formules'],
      ['transfert', 'Transfert final'], ['quiz', 'Quiz'],
      ['revisions', 'Révisions et Google Forms'], ['approfondir', 'Pour approfondir'],
      ['devoir', 'Devoir type DST'], ['carnet', 'Mon carnet']
    ];
    el('#menu .menuline').innerHTML = links.map(([id, label]) => '<a href="#' + id + '">' + label + '</a>').join('')
      + '<label class="sr" for="allnav">Ressources</label><select id="allnav"><option value="">Ressources</option>'
      + resources.map(([id, label]) => '<option value="' + id + '">' + label + '</option>').join('')
      + '</select>';
  }
  function render(move = true) {
    let r = route();
    if (!validRoute(r)) r = 'accueil';
    if (!state.identity && !['accueil', 'chapitre', 'identite'].includes(r)) {
      protectedTarget = decodeSafe(location.hash.slice(1));
      r = 'identite';
    }
    if (state.identity && r === 'identite') r = 'accueil';
    activeRoute = r;
    if (state.identity) {
      const linked = decodeSafe(location.hash.slice(1).split('/')[1] || '');
      if (linked && (r.startsWith('pratique-') || r === 'quiz' || r === 'transfert') && stageList(r).some(q => q.id === linked) && state.cursors[r] !== linked) {
        state.cursors[r] = linked;
        save();
      }
      if ((r.startsWith('lecon-') || r.startsWith('cours-')) && !state.seen.includes(lessonId(r))) {
        state.seen.push(lessonId(r));
        save();
      }
    }
    el('#menu').hidden = !state.identity;
    document.querySelectorAll('#menu a').forEach(a => {
      let match = a.hash === '#' + r || a.hash === '#cours' && r.startsWith('cours-') || a.hash === '#entrainement' && /^(lecon-|pratique-)/.test(r);
      if (match) a.setAttribute('aria-current', 'page');else a.removeAttribute('aria-current');
    });
    if (state.identity && !['accueil', 'chapitre', 'identite', 'carnet', 'bilan', 'lexique', 'methodes', 'revisions', 'approfondir'].includes(r) && !returnTo && state.resume !== r) {
      state.resume = r;
      save();
    }
    const views = {
      accueil: home,
      chapitre: chapter,
      identite: identity,
      cours: () => course(r),
      lexique: lexicon,
      methodes: methods,
      entrainement: guided,
      quiz: () => stage(r),
      transfert: () => stage(r),
      devoir: exam,
      bilan,
      carnet: notebook,
      revisions,
      approfondir: deeper,
      simulateur: () => cfg.number !== 1 ? '<div class="paper">'+head('Atelier · Module '+cfg.number,cfg.sim,cfg.hint)+window.C3Scenario.render(cfg.number,state.mix)+'<p class="tail">'+buttons('pratique-'+cfg.simLesson,'Appliquer dans un exercice')+'</p></div>' : '<div class="paper">'
        + head('Séance 2 · Atelier', 'Simulateur de mix', 'Prévoyez l’effet d’un changement dans la composition des ventes. Vérifiez votre prévision avec les données de Coral Bay.')
        + visual.mix(state.mix) + '</div>'
    };
    let out;
    if (r.startsWith('lecon-')) {
      const l = byLesson[lessonId(r)];
      out = '<div class="paper"><div class="subnav"><a href="#entrainement">Parcours guidé</a><a href="#cours-' + l.id
        + '">Voir dans le cours complet</a></div><h1 class="sr">Leçon · '
        + html(l.title) + '</h1>'
        + lesson(l, true) + '</div>';
    } else if (r.startsWith('pratique-')) out = stage(r);else if (r.startsWith('cours-')) out = course(r);else out = views[r]();
    main.innerHTML = out;
    placeLessonFormulas();
    el('#allnav').value = '';
    if (cfg.number===1) visual.bind(main);
    if (cfg.number!==1 && r==='simulateur') window.C3Scenario.bind(main, cfg.number,state.mix,mix=>{state.mix=mix;save();});
    if (r === 'lexique') updateLex();
    document.title = routeLabel(r) + ' · ' + cfg.short + ' · EMLV';
    if (move) {
      main.focus({
        preventScroll: true
      });
      if (r.startsWith('cours-')) document.getElementById('section-' + lessonId(r))?.scrollIntoView({
        behavior: 'instant'
      });else scrollTo({
        top: 0,
        behavior: 'instant'
      });
    }
  }
  function updateDraft(target) {
    const q = byId[target.dataset.answer];
    if (!q || !state.identity) return;
    const micro = target.dataset.micro === 'true',
      part = micro ? q.micro : q,
      r = ensure(q);
    if (won(r) || !micro && r.status === 'solution' || q.group === 'dst' && state.exam) return;
    const value = part.type === 'number' ? target.value : [...main.querySelectorAll('input[data-answer="' + q.id + '"][data-micro="' + micro + '"]:checked')].map(e => Number(e.value));
    r[micro ? 'microDraft' : 'draft'] = value;
    save();
  }
  function admissible(q, draft) {
    return q.type === 'number' ? book.parseNumber(draft, q.unit) !== null : Array.isArray(draft) && draft.length === q.answer.length;
  }
  function check(q, micro) {
    const r = ensure(q),
      part = micro ? q.micro : q,
      draft = micro ? r.microDraft : r.draft,
      msg = el(micro ? '#micro-msg' : '#answer-msg');
    if (won(r) || !micro && r.status === 'solution') return;
    if (!admissible(part, draft)) {
      msg.textContent = part.type === 'number' ? 'Vérifiez le format. Exemple de saisie : ' + (part.precision ? '12,5' : '12') + ' ' + part.unit
        + '. Aucun essai compté.' : format(part)
        + ' Aucun essai compté.';
      return;
    }
    if (!micro && q.pick && (r.pick?.[0] !== q.pick[0] || r.pick?.[1] !== q.pick[1])) {
      msg.textContent = 'Repérez d’abord la cellule demandée dans le tableau. Vous pouvez afficher le repère. Aucun essai de calcul compté.';
      return;
    }
    const ok = book.isCorrect(part, draft);
    if (micro) {
      if (ok) r.status = 'remediated';else r.microAttempts = Math.min(100000, r.microAttempts + 1);
    } else if (ok) r.status = r.attempts ? 'aided' : 'direct';else {
      r.attempts++;
      if (r.attempts === 3) r.status = 'solution';
    }
    save();
    const y = scrollY;
    render(false);
    const result = main.querySelector('.feed');
    result?.setAttribute('tabindex', '-1');
    result?.focus({
      preventScroll: true
    });
    scrollTo({
      top: y,
      behavior: 'instant'
    });
    if (micro && !ok && el('#micro-msg')) el('#micro-msg').textContent = 'Réessayez avec les données du micro-transfert.';
    announce(micro ? ok ? 'Micro-transfert réussi.' : 'Micro-transfert à reprendre.' : ok ? 'Réponse correcte.' : r.attempts === 3 ? 'Correction et micro-transfert disponibles.' : 'Indice ' + r.attempts + ' disponible.');
  }
  function submitExam() {
    const qs = items('dst'),
      answers = {};
    let score = 0;
    for (const [i, q] of qs.entries()) {
      const d = getRec(q).draft;
      if (!admissible(q, d)) {
        el('#exam-msg').textContent = 'Complétez la question ' + (i + 1) + ' avant de remettre le devoir.';
        main.querySelector('[data-answer="' + q.id + '"]')?.focus();
        return;
      }
      answers[q.id] = Array.isArray(d) ? [...d] : d;
      if (book.isCorrect(q, d)) score += 4;
    }
    state.exam = {
      answers,
      score
    };
    save();
    render();
    announce('Devoir remis sur cet appareil. Résultat ' + score + ' sur 20.');
  }
  document.addEventListener('input', e => {
    const t = e.target;
    if (t.matches('[data-answer]')) updateDraft(t);
    if (t.id === 'lex-search') updateLex();
  });
  document.addEventListener('change', e => {
    const t = e.target;
    if (t.id === 'allnav' && t.value) go(t.value);
    if (t.id === 'import-file') readImport(t.files[0]);
    if (t.matches('[data-answer]') && t.type !== 'text') updateDraft(t);
  });
  document.addEventListener('c3-mix-change', e => {
    if (state.identity) {
      state.mix = e.detail;
      save();
    }
  });
  document.addEventListener('submit', e => {
    if (e.target.id !== 'identity') return;
    e.preventDefault();
    const p = Object.fromEntries(new FormData(e.target));
    for (const k of Object.keys(p)) p[k] = p[k].trim();
    if (!book.validIdentity(p)) {
      el('#id-error').textContent = 'Complétez chaque champ et utilisez votre adresse se terminant par @edu.devinci.fr.';
      return;
    }
    state.identity = p;
    save();
    let next = protectedTarget || 'lecon-' + lessons[0].id;
    protectedTarget = '';
    go(next);
  });
  document.addEventListener('click', e => {
    const b = e.target.closest('button[data-act]');
    if (!b) return;
    const a = b.dataset.act,
      q = byId[b.dataset.q],
      l = byLesson[b.dataset.lesson || b.dataset.id];
    if (a === 'dismiss-notice') { el('#notice').hidden = true; main.focus(); return; }
    if (a === 'export') return exportGuide(b);
    if (a === 'import') return importGuide(b);
    if (a === 'cancel') {
      dlg.close();
      return;
    }
    if (a === 'start-ident') {
      dlg.close();
      go('identite');
      return;
    }
    if (a === 'term') return showTerm(Number(b.dataset.id), b);
    if (a === 'modal-back') {
      const prev = modalStack.pop();
      if (prev) {
        el('#dialog-body').innerHTML = prev.body;
        el('#dialog-kind').textContent = prev.kind;
        dlg.scrollTop = prev.scroll;
        [...dlg.querySelectorAll('button,a,input')][prev.focusIndex]?.focus({
          preventScroll: true
        });
      }
      return;
    }
    if (a === 'formula') {
      openModal('Méthode · Diapositives ' + l.slides, lessonName(l.id), '<p class="formula">'
        + html(l.formula) + '</p><p>'
        + '<emlv-ecritures cle="c3-' + cfg.number + '/' + l.id + '"></emlv-ecritures>' + terms(l.variables)
        + '</p><div class="callout">'
        + terms(l.limit) + '</div>'
        + ctl('linked-course', 'Lire le passage du cours', 'data-lesson="' + l.id + '"'), b, dlg.open);
      return;
    }
    if (a === 'linked-course' || a === 'context-course') {
      const prev = a === 'linked-course' ? origin : captureOrigin(b);
      if (prev && /^(pratique-|transfert$|quiz$|devoir$)/.test(prev.route)) returnTo = prev;
      if (dlg.open) dlg.close();
      go('cours-' + l.id);
      return;
    }
    if (a === 'back-course') return backCourse();
    if (a === 'programme') {
      el('#programme')?.scrollIntoView();
      el('#programme')?.focus({
        preventScroll: true
      });
      return;
    }
    if (a === 'project') {
      document.documentElement.classList.toggle('projection');
      b.textContent = document.documentElement.classList.contains('projection') ? 'Quitter la projection' : 'Mode projection';
      b.setAttribute('aria-pressed', String(document.documentElement.classList.contains('projection')));
      return;
    }
    if (a === 'print') {
      window.print();
      return;
    }
    if (a === 'choose-q') {
      const target = byId[b.dataset.q];
      if (!target) return;
      const r = activeRoute;
      state.cursors[r] = target.id;
      history.replaceState(null, '', '#' + r + '/' + target.id);
      save();
      render(false);
      const panel = main.querySelector('.exercise article');
      panel?.setAttribute('tabindex', '-1');
      panel?.focus({
        preventScroll: true
      });
      panel?.scrollIntoView({
        behavior: 'instant',
        block: 'start'
      });
      return;
    }
    if (a === 'pick' && q) {
      const r = ensure(q);
      if (won(r) || r.status === 'solution') return;
      const pos = [Number(b.dataset.row), Number(b.dataset.col)];
      r.pick = pos;
      save();
      const table = b.closest('table');
      table.querySelectorAll('.picked').forEach(c => c.classList.remove('picked'));
      table.querySelectorAll('[aria-pressed]').forEach(x => x.setAttribute('aria-pressed', 'false'));
      b.parentElement.classList.add('picked');
      b.setAttribute('aria-pressed', 'true');
      announce('Cellule sélectionnée.');
      return;
    }
    if (a === 'locate') {
      const [r, c] = q.pick;
      const table = main.querySelector('.data-table'),
        cell = table?.tBodies[0]?.rows[r]?.cells[c];
      cell?.classList.add('focuscell');
      const message = 'Ligne ' + (r + 1) + ', colonne « ' + q.doc.headers[c] + ' » : ' + q.doc.rows[r][c] + '. Sélectionnez cette cellule.';
      el('#answer-msg').textContent = message;
      cell?.querySelector('button')?.focus();
      return;
    }
    if (a === 'zoom') {
      const [kind, id] = b.dataset.id.split(':');
      const src = kind === 'L' ? byLesson[id].table : byId[id].doc;
      openModal('Pièce de travail', 'Tableau agrandi', table(src, {
        large: true,
        highlight: kind === 'L' ? src.focus : null
      }), b);
      return;
    }
    if (a === 'check' || a === 'check-micro') return check(q, a === 'check-micro');
    if (a === 'submit-exam' && !state.exam) return submitExam();
    if (a === 'download' && state.identity) {
      const recap = book.summary(state);
      const exported = {
        ...state,
        bilanLocal: {
          provenance: 'Entraînement enregistré sur cet appareil',
          pointsUniques: recap.points,
          reussitesDirectes: recap.direct,
          reussitesApresIndice: recap.aided,
          reussitesApresMicroTransfert: recap.remediated,
          solutionsConsultees: recap.solutions,
          quiz: {reussites: count(items('quiz')), total: items('quiz').length},
          devoirSur20: state.exam ? state.exam.score : null
        }
      };
      const blob = new Blob([JSON.stringify(exported, null, 2)], {
          type: 'application/json'
        }),
        url = URL.createObjectURL(blob),
        link = document.createElement('a');
      link.href = url;
      link.download = book.cleanName(state.identity);
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 2000);
      el('#file-msg').textContent = 'Fichier téléchargé. Joignez le JSON à votre mail Vinci pour le remettre à votre enseignant.';
      return;
    }
    if (a === 'confirm-import' && pendingImport) {
      const next = pendingImport;
      try {
        book.save(next);
      } catch {
        el('#import-summary').textContent = 'Le remplacement a échoué. Votre progression précédente est conservée.';
        pendingImport = null;
        return;
      }
      state = next;
      pendingImport = null;
      protectedTarget = '';
      returnTo = null;
      warn('');
      storageIssue = false;
      const dest = state.resume;
      dlg.close();
      go(dest);
      const notice = el('#notice');
      notice.hidden = false;
      notice.innerHTML = 'Carnet importé. Vous avez retrouvé votre point de reprise. ' + ctl('dismiss-notice','Fermer');
      announce('Carnet importé. Reprise à la position enregistrée.');
      return;
    }
  });
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    if (a.id === 'skip') {
      e.preventDefault();
      main.focus();
      return;
    }
    if (returnTo && !a.hash.startsWith('#cours-') && a.hash !== '#cours') returnTo = null;
    if (a.hash === location.hash && validRoute(a.hash.slice(1))) {
      e.preventDefault();
      render();
    }
  });
  window.addEventListener('hashchange', () => {
    if (dlg.open) dlg.close();
    if (returnTo && !route().startsWith('cours-') && route() !== 'cours') returnTo = null;
    render();
  });
  initMenu();
  if (!location.hash && state.identity && state.resume !== 'accueil') history.replaceState(null, '', '#' + resume());
  render(false);
  const externalCommand = new URLSearchParams(location.search).get('carnet');
  if (externalCommand === 'import' || externalCommand === 'export') {
    const trigger=el('.head-actions [data-act="'+externalCommand+'"]');
    if (trigger) trigger.click();
  }
})();
