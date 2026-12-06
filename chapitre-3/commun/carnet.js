/* Carnet local du chapitre 3. Schéma de données 1. */
(() => {
  'use strict';
  const config = window.C3CONFIG;
  const number = config === undefined ? 1 : config.number;
  if (![1,2,3,4].includes(number)) throw new Error('Numéro de module inconnu.');
  const moduleId = 'M0' + number;
  const VERSION = config && config.version !== undefined ? config.version : '1.0';
  if (typeof VERSION !== 'string' || !/^\d+\.\d+(?:\.\d+)?$/.test(VERSION)) {
    throw new Error('Version de module invalide.');
  }
  const versionSuffix = VERSION === '1.0' ? '' : '.module.' + VERSION;
  const KEY = 'emlv.ch3.' + moduleId.toLowerCase() + '.carnet.v1' + versionSuffix;
  const simulator = config && config.simulator;
  if (number !== 1 && simulator) {
    const {min, max, step} = simulator;
    if ((min !== undefined && !Number.isFinite(min)) || (max !== undefined && !Number.isFinite(max)) ||
        (min !== undefined && max !== undefined && max < min) ||
        (step !== undefined && (!Number.isFinite(step) || step <= 0))) {
      throw new Error('Bornes du simulateur invalides.');
    }
  }
  const MAX_BYTES = 1024 * 1024;
  const PROMOS = Object.freeze(['MSID1', 'DRH1', 'DRH2', 'FCG1', 'FCG2', 'MSID2', 'DMDA1', 'AUTRE']);
  const MAIN_ROUTES = ['accueil', 'chapitre', 'identite', 'cours', 'lexique', 'methodes',
    'simulateur', 'entrainement', 'transfert', 'quiz', 'devoir', 'bilan', 'carnet', 'revisions', 'approfondir'];
  const ROUTE_GROUPS = {transfert:'transfer', quiz:'quiz', devoir:'dst'};
  let questions = new Map();
  let lessonCount = 0;
  let simulationValues = null;
  let routes = new Set(MAIN_ROUTES);
  let snapshot; // Dernière valeur effectivement lue ou écrite par cet onglet.

  function init(questionList, lessons) {
    questions = new Map(questionList.map(q => [q.id, q]));
    lessonCount = lessons.length;
    simulationValues = null;
    if (number !== 1) {
      const available = simulator && simulator.values !== undefined ? simulator.values :
        window.C3Scenario && typeof window.C3Scenario.values === 'function' ? window.C3Scenario.values(number) : undefined;
      if (available !== undefined) {
        if (!Array.isArray(available) || !available.length || !available.every(Number.isFinite)) {
          throw new Error('Choix du simulateur invalides.');
        }
        simulationValues = new Set(available);
      }
      if (simulator && simulator.initial !== undefined) {
        copyMix({value:simulator.initial,prediction:'',observed:false});
      }
    }
    routes = new Set(MAIN_ROUTES);
    for (const lesson of lessons) {
      const id = typeof lesson === 'string' ? lesson : lesson.id;
      for (const prefix of ['lecon', 'cours', 'pratique']) routes.add(prefix + '-' + id);
    }
    snapshot = undefined;
  }
  function fresh() {
    return {schema:1, chapter:'C3', module:moduleId, version:VERSION, identity:null, resume:'accueil',
      records:{}, exam:null, mix:null, cursors:{}, seen:[]};
  }
  function emptyDraft(q) { return !q || q.type === 'number' ? '' : []; }
  function emptyRecord(q) {
    return {draft:emptyDraft(q), attempts:0, status:'pending', microDraft:emptyDraft(q.micro),
      microAttempts:0, pick:null};
  }
  const hasOwn = (object, key) => Object.prototype.hasOwnProperty.call(object, key);
  function object(value) { return value !== null && typeof value === 'object' && !Array.isArray(value); }
  function rejectIf(invalid, message) { if (invalid) throw new Error(message); }
  function boundedInt(x, min, max) { return Number.isInteger(x) && x >= min && x <= max; }
  function simpleString(x, max, required = true) {
    return typeof x === 'string' && x.length <= max && (!required || x.trim().length > 0) &&
      !/[\u0000-\u001f\u007f]/u.test(x);
  }
  function validIdentity(id) {
    return object(id) && simpleString(id.first,100) && simpleString(id.last,100) &&
      simpleString(id.student,100) && PROMOS.includes(id.promo) && simpleString(id.email,254) &&
      /^[^\s@<>]+@edu\.devinci\.fr$/i.test(id.email.trim());
  }
  function copyIdentity(id) {
    rejectIf(!validIdentity(id), 'Vérifiez le prénom, le nom, la promotion, l’identifiant étudiant et l’adresse @edu.devinci.fr.');
    return {first:id.first.trim(), last:id.last.trim(), promo:id.promo, student:id.student.trim(), email:id.email.trim()};
  }
  function cleanName(id) {
    const clean = s => s.normalize('NFKC').replace(/[^\p{L}\p{M}\p{N}-]+/gu, '_').replace(/^_+|_+$/g, '').slice(0,64) || 'Etudiant';
    return [clean(id.last).toLocaleUpperCase('fr-FR'),clean(id.first),id.promo,'Ch3',moduleId].join('_') + '.json';
  }
  function parseNumber(raw, unit = '') {
    if (typeof raw === 'number') return Number.isFinite(raw) && Math.abs(raw) <= Number.MAX_SAFE_INTEGER ? raw : null;
    if (typeof raw !== 'string' || raw.length > 160) return null;
    let s = raw.normalize('NFKC').trim().replace(/−/g,'-');
    if (!s || /[\n\r\t]/.test(s)) return null;
    // L'unité propre au champ peut suivre la valeur. Le symbole € est accepté pour un prix unitaire.
    const expected = String(unit || '').normalize('NFKC').trim().toLocaleLowerCase('fr');
    const suffixes = new Set();
    if (expected) suffixes.add(expected);
    const money = expected.includes('€') || /\beuros?\b/i.test(expected);
    if (money) ['€','eur','euro','euros'].forEach(s => suffixes.add(s));
    if (expected.includes('%')) ['%', 'pour cent'].forEach(s => suffixes.add(s));
    const lower = s.toLocaleLowerCase('fr');
    const suffix = [...suffixes].sort((a,b) => b.length-a.length).find(v => lower.endsWith(v));
    if (suffix) s = s.slice(0,-suffix.length).trimEnd();
    else if (money && s.startsWith('€')) s = s.slice(1).trimStart();
    // Les espaces groupent les milliers. Virgule et point sont exclusivement décimaux.
    if (!/^[+-]?(?:(?:\d{1,3}(?: \d{3})+|\d+)(?:[.,]\d+)?|[.,]\d+)$/.test(s)) return null;
    const value = Number(s.replace(/ /g,'').replace(',','.'));
    return Number.isFinite(value) && Math.abs(value) <= Number.MAX_SAFE_INTEGER ? value : null;
  }
  function correctOptions(q) { return Array.isArray(q.answer) ? q.answer : [q.answer]; }
  function completeDraft(q, draft) {
    if (q.type === 'number') return parseNumber(draft, q.unit) !== null;
    return Array.isArray(draft) && draft.length === correctOptions(q).length &&
      new Set(draft).size === draft.length && draft.every(i => boundedInt(i,0,q.options.length-1));
  }
  function isCorrect(q, draft) {
    if (!completeDraft(q, draft)) return false;
    if (q.type !== 'number') {
      const expected = correctOptions(q);
      return draft.every(i => expected.includes(i));
    }
    const value = parseNumber(draft,q.unit);
    const digits = Number.isInteger(q.precision) ? q.precision : 0;
    if (digits <= 0) return value === q.answer;
    const tolerance = 0.5 * 10 ** -digits;
    const roundingNoise = 2 * Number.EPSILON * Math.max(1, Math.abs(value), Math.abs(q.answer));
    return Math.abs(value-q.answer) <= tolerance + roundingNoise;
  }
  function copyDraft(q, value) {
    if (!q || q.type === 'number') {
      rejectIf(!simpleString(value,160,false), 'Une saisie numérique enregistrée est invalide.');
      return value;
    }
    rejectIf(!Array.isArray(value) || new Set(value).size !== value.length ||
      value.length > (q.type === 'single' ? 1 : q.options.length) ||
      !value.every(i => boundedInt(i,0,q.options.length-1)), 'Une sélection enregistrée est invalide.');
    return [...value];
  }
  function empty(value) { return value.length === 0; }
  function copyRecord(q, r) {
    rejectIf(!object(r), 'Une réponse enregistrée est illisible.');
    const draft = copyDraft(q,r.draft);
    const microDraft = copyDraft(q.micro,r.microDraft);
    const {attempts, microAttempts, status} = r;
    rejectIf(!boundedInt(attempts,0,3) || !boundedInt(microAttempts,0,100000) ||
      !['pending','direct','aided','solution','remediated'].includes(status), 'Les tentatives ou le statut de progression sont invalides.');
    const corrected = status === 'solution' || status === 'remediated';
    const attemptsValid = status === 'pending' ? attempts <= 2 :
      status === 'direct' ? attempts === 0 : status === 'aided' ? [1,2].includes(attempts) : attempts === 3;
    rejectIf(!attemptsValid, 'Les tentatives ne correspondent pas au statut de cette réponse.');
    if (q.group === 'dst') rejectIf(status !== 'pending' || attempts !== 0, 'Un devoir utilise une remise globale.');
    if (status === 'direct' || status === 'aided') rejectIf(!isCorrect(q,draft), 'Une réponse déclarée réussie est incohérente.');
    if (corrected) rejectIf(!q.micro || !completeDraft(q,draft) || isCorrect(q,draft), 'La remédiation ne correspond pas à la réponse enregistrée.');
    if (!corrected) rejectIf(microAttempts !== 0 || !empty(microDraft), 'Un micro-transfert apparaît avant la remédiation.');
    if (status === 'remediated') rejectIf(!isCorrect(q.micro,microDraft), 'Le micro-transfert déclaré réussi est incohérent.');
    let pick = null;
    if (r.pick !== null) {
      rejectIf(!Array.isArray(q.pick) || !Array.isArray(r.pick) || r.pick.length !== 2 ||
        !boundedInt(r.pick[0],0,q.doc.rows.length-1) || !boundedInt(r.pick[1],0,q.doc.headers.length-1),
        'La cellule sélectionnée ne figure pas dans le document de l’activité.');
      pick = [...r.pick];
    }
    return {draft, attempts, status, microDraft, microAttempts, pick};
  }
  function copyExam(exam) {
    if (exam === null) return null;
    rejectIf(!object(exam) || !object(exam.answers), 'La remise du devoir est illisible.');
    const items = [...questions.values()].filter(q => q.group === 'dst');
    rejectIf(items.length !== 5 || Object.keys(exam.answers).length !== items.length, 'La remise doit contenir toutes les questions du devoir.');
    const answers = {};
    let score = 0;
    for (const q of items) {
      rejectIf(!hasOwn(exam.answers,q.id), 'Une question du devoir manque.');
      const answer = copyDraft(q,exam.answers[q.id]);
      rejectIf(!completeDraft(q,answer), 'Une des réponses du devoir est incomplète.');
      answers[q.id] = answer;
      if (isCorrect(q,answer)) score += 4;
    }
    rejectIf(exam.score !== score, 'Le score du devoir ne correspond pas aux réponses.');
    return {answers,score};
  }
  function copyCursors(value) {
    if (value === undefined) return {}; // Les premiers carnets du même schéma reprennent à la leçon.
    rejectIf(!object(value), 'Les points de reprise sont illisibles.');
    const result = {};
    for (const [route,id] of Object.entries(value)) {
      const q = questions.get(id);
      const lessonRoute = route.startsWith('pratique-') && q && q.group === 'practice' && route === 'pratique-' + q.lesson;
      const groupRoute = q && hasOwn(ROUTE_GROUPS,route) && ROUTE_GROUPS[route] === q.group;
      rejectIf(!routes.has(route) || (!lessonRoute && !groupRoute), 'Une question de reprise ne correspond pas à son parcours.');
      result[route] = id;
    }
    return result;
  }
  function copyMix(mix) {
    if (mix === null) return null;
    const message = 'L’état du simulateur est incompatible.';
    rejectIf(!object(mix) || !['','up','same','down'].includes(mix.prediction) ||
      typeof mix.observed !== 'boolean' || (mix.observed && !mix.prediction), message);
    const {prediction, observed} = mix;
    if (number === 1) {
      rejectIf(!['3:1','4:1','1:1','1:3'].includes(mix.ratio), message);
      return {ratio:mix.ratio,prediction,observed};
    }
    const value = mix.value;
    rejectIf(!Number.isFinite(value) || Math.abs(value) > Number.MAX_SAFE_INTEGER, message);
    rejectIf(simulationValues !== null && !simulationValues.has(value), message);
    if (simulator) {
      const {min, max, step} = simulator;
      rejectIf((min !== undefined && value < min) || (max !== undefined && value > max), message);
      if (step !== undefined) {
        const position = (value - (min === undefined ? 0 : min)) / step;
        const precision = 8 * Number.EPSILON * Math.max(1,Math.abs(position));
        rejectIf(!Number.isFinite(position) || Math.abs(position - Math.round(position)) > precision, message);
      }
    }
    return {value,prediction,observed};
  }
  function validate(value, allowBlank) {
    rejectIf(!object(value), 'Un fichier de carnet JSON est attendu.');
    rejectIf(value.chapter !== 'C3' || value.module !== moduleId, 'Ce fichier appartient à un autre chapitre ou module.');
    rejectIf(value.schema !== 1 || value.version !== VERSION, 'Cette version du carnet ou du module est incompatible.');
    rejectIf(!routes.has(value.resume), 'Le point de reprise est inconnu.');
    rejectIf(!object(value.records), 'Les réponses du carnet sont illisibles.');
    const state = fresh();
    if (value.identity === null && allowBlank) {
      rejectIf(Object.keys(value.records).length || value.exam !== null || value.mix !== null ||
        Object.keys(value.cursors || {}).length, 'Un carnet avec du travail doit contenir une identité.');
    } else state.identity = copyIdentity(value.identity);
    const seen = value.seen === undefined ? [] : value.seen;
    rejectIf(!Array.isArray(seen) || seen.length > lessonCount || new Set(seen).size !== seen.length || seen.some(id => typeof id !== 'string' || !routes.has('lecon-'+id)) || (!state.identity && seen.length), 'Les leçons consultées sont incohérentes.');
    state.seen = [...seen];
    state.resume = value.resume;
    for (const [id,r] of Object.entries(value.records)) {
      const q = questions.get(id);
      rejectIf(!q, 'Une activité du carnet est inconnue dans cette version.');
      state.records[id] = copyRecord(q,r);
    }
    state.exam = copyExam(value.exam);
    state.mix = copyMix(value.mix);
    state.cursors = copyCursors(value.cursors);
    return state;
  }
  function decode(text, allowBlank) {
    rejectIf(typeof text !== 'string' || text.length > MAX_BYTES || new TextEncoder().encode(text).length > MAX_BYTES,
      'Le carnet dépasse la limite de 1 Mio.');
    let data;
    try { data = JSON.parse(text); }
    catch { throw new Error('Ce fichier ne contient pas de JSON lisible.'); }
    return validate(data,allowBlank);
  }
  function parse(text) { return decode(text,false); }
  function load() {
    let source;
    try {
      source = window.localStorage.getItem(KEY);
      snapshot = source;
      return {state:source === null ? fresh() : decode(source,true),error:null};
    } catch (error) {
      return {state:fresh(),error:'Lecture du carnet impossible. ' + (error.message || 'Stockage indisponible.')};
    }
  }
  function save(state) {
    const serialized = JSON.stringify(validate(state,true));
    const storage = window.localStorage;
    const current = storage.getItem(KEY);
    // Conserver la progression plus récente d'un autre onglet et les données précédentes en cas de quota.
    rejectIf(snapshot !== undefined && current !== snapshot && current !== serialized,
      'Le carnet a changé dans un autre onglet. Exportez votre travail actuel avant de recharger.');
    storage.setItem(KEY,serialized);
    snapshot = serialized;
  }
  function summary(state) {
    const result = {points:0, direct:0, aided:0, remediated:0, solutions:0};
    for (const [id,r] of Object.entries(state.records)) {
      if (!questions.has(id) || questions.get(id).group === 'dst') continue;
      if (r.status === 'solution' || r.status === 'remediated') result.solutions++;
      if (r.status === 'direct' || r.status === 'aided' || r.status === 'remediated') {
        result[r.status]++;
        result.points++;
      }
    }
    return result;
  }
  window.C3Book = Object.freeze({KEY,PROMOS,init,fresh,emptyRecord,validIdentity,cleanName,
    parseNumber,isCorrect,summary,load,save,parse});
})();
