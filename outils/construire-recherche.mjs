// Exécuter avec Node.js : node outils/construire-recherche.mjs /chemin/vers/les-depots
// Les sept dépôts du cours sont des dossiers frères. Le catalogue est produit hors ligne.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {fileURLToPath} from 'node:url';
const hub = 'emlv-pilotage-financier';
const root = path.resolve(process.argv[2] || path.join(path.dirname(fileURLToPath(import.meta.url)), '../..'));
const read = (repo, file) => fs.readFileSync(path.join(root, repo, file), 'utf8');
const readWindow = (...scripts) => {
  const box = vm.createContext({window:{}});
  for(const s of scripts) vm.runInContext(s,box,{timeout:3000});
  return box.window;
};
function inline(html, start) {
  const match=Array.from(html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi),m=>m[1].trim()).find(s=>s.startsWith(start));
  if(!match) throw Error('Bloc pédagogique introuvable : '+start);
  return match;
}
function fragment(src, from, to) {
  const a=src.indexOf(from), b=src.indexOf(to,a+from.length);
  if(a<0||b<0) throw Error('Données introuvables : '+from);
  return src.slice(a+from.length,b);
}
function literal(text) {return vm.runInNewContext('('+text+')',{},{timeout:2000});}
function plain(v){
  return String(v||'').replace(/<[^>]+>/g,' ').replace(/&nbsp;|&#160;/g,' ').replace(/&amp;/g,'&').replace(/&#39;|&apos;/g,"'").replace(/&quot;/g,'"').replace(/\s+/g,' ').trim();
}
function excerpt(text){
  text=plain(text);if(text.length<290)return text;
  const cut=text.slice(0,288),end=cut.search(/[.!?](?:\s|$)/);
  if(end>=65)return cut.slice(0,end+1);
  return cut.slice(0,cut.lastIndexOf(' '))+'…';
}
const definitions=new Map(), units=[], lessons=[], visited=new Set(), editors=new Map();
function moduleOf(group,name,repo,dir,route){
  const n=units.length, base='https://azconsultingpro.github.io/'+repo+'/'+(dir?dir+'/':'');
  units.push({name,chapter:Number(group[1]),base});
  if(!editors.has(repo))editors.set(repo,JSON.parse(fragment(read(repo,'pedagogie/atelier.js'),'const editor=',';\n')));
  const editor=editors.get(repo);
  const bank=readWindow(read(repo,'pedagogie/'+group+'.js')).EMLVAtelierData;
  const lesson=(id,original,summary,subject='')=>{
    const key=group+'/'+id,meta=editor[key];if(!meta||visited.has(key))throw Error('Fiche inattendue : '+key);
    visited.add(key);
    const formulas=(bank[key]?.formulas||[]).map(f=>f.name);
    if(meta.swap&&formulas.length>1) [formulas[0],formulas[1]]=[formulas[1],formulas[0]];
    if(meta.primary)formulas[0]=meta.primary;
    const desc=excerpt(summary||meta.question);
    if(!desc)throw Error('Résumé manquant : '+key);
    const keywords=[id.replace(/-/g,' '),original,subject].map(plain).filter(Boolean);
    const item={m:n,t:meta.nav,d:desc,h:route(id)};
    if(formulas.length)item.f=[...new Set(formulas)];
    if(keywords.length)item.a=[...new Set(keywords)].filter(a=>a!==item.t);
    lessons.push(item);
  };
  const term=(title,definition,target,aliases=[])=>{
    const t=plain(title),d=plain(definition);if(!t||!d||!target)throw Error('Définition incomplète dans '+group+' : '+t);
    // Garder les nuances propres aux modules et mutualiser les définitions identiques.
    const k=fold(t)+'|'+fold(d);let def=definitions.get(k);
    if(!def){def={t,d,a:[],r:[]};definitions.set(k,def);}
    for(const a of aliases.map(plain).filter(Boolean))if(!def.a.includes(a)&&a!==t)def.a.push(a);
    const h=typeof target==='string'?route(target):target.h;
    if(!def.r.some(x=>x[0]===n&&x[1]===h))def.r.push([n,h]);
  };
  return {lesson,term};
}
function fold(s){return plain(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/œ/g,'oe').replace(/[’']/g,' ').replace(/\s+/g,' ').trim();}
const p1=['emlv-app00-etats-financiers','emlv-app1-bilan','emlv-app2-compte-resultat','emlv-app3-flux-tresorerie','emlv-app04-ratios-financiers','emlv-chapitre1-prepa-dst'];
{
  const m=moduleOf('c1-etats','États financiers',p1[0],'',id=>'cours/'+id);
  const src=readWindow(read(p1[0],'assets/content.js')).EMLVContent;
  for(const x of src.blocks)m.lesson(x.id,x.title,x.lesson,x.question);
  for(const [t,d,,id] of Object.values(src.terms))m.term(t,d,id);
}
{
  const m=moduleOf('c1-bilan','Bilan',p1[1],'',id=>'course/'+id),html=read(p1[1],'index.html');
  const src=readWindow(inline(html,'window.EMLV_CONTENT =')).EMLV_CONTENT;
  for(const x of src.coursePages){m.lesson(x.id,x.title,x.definition,x.why);for(const [t,d] of x.terms||[])m.term(t,d,x.id);}
  for(const [t,d,id] of literal(fragment(html,'const defs=',';defs.forEach')))m.term(t,d,id);
}
{
  const m=moduleOf('c1-resultat','Compte de résultat et SIG',p1[2],'',id=>'fiche/'+id);
  const src=readWindow(read(p1[2],'js/content.js')).APP_CONTENT, pages=Object.values(src.courses).flat();
  for(const x of pages)m.lesson(x.id,x.title,x.text||x.why);
  for(const [t,d] of Object.entries(src.glossary)){
    const x=pages.find(x=>fold(x.title)===fold(t));if(!x)throw Error('Fiche de vocabulaire manquante : '+t);m.term(t,d,x.id);
  }
}
{
  const m=moduleOf('c1-flux','Flux de trésorerie',p1[3],'',id=>'fiche/'+id);
  const src=readWindow(inline(read(p1[3],'index.html'),'window.APP_CONTENT=')).APP_CONTENT;
  for(const b of src.blocks)for(const x of b.coursePages){const id=b.id+'-'+x.id;m.lesson(id,x.title,x.definition,x.why);for(const [t,d] of x.terms||[])m.term(t,d,id);}
}
{
  const m=moduleOf('c1-ratios','Ratios financiers',p1[4],'',id=>'cours/'+id),html=read(p1[4],'index.html');
  const w=readWindow(inline(html,'window.RatiosCourse =')),c=w.RatiosCourse;
  for(const x of [...c.lessons,...c.transfer,...w.RatiosExtensions.advanced])m.lesson(x.id,x.title,x.lesson?.[0]||x.why,x.why);
  const terms=readWindow(inline(html,'window.EMLV_LEXICON=')).EMLV_LEXICON.terms;
  const added=literal(fragment(html,'const addedTerms = ','.map(([id,label,definition,example])'));
  const simple=literal(fragment(html,'const simpleTerms=',';\n  for(const [id,[definition,example]]'));
  const aliases=literal(fragment(html,"  Object.entries({'BFR':",').forEach').replace(/^/,"{'BFR':"));
  for(const x of [...terms,...added.map(([id,label,definition])=>({id,label,definition}))]){
    const a=Object.keys(aliases).filter(k=>aliases[k]===x.id);
    m.term(x.label,simple[x.id]?.[0]||x.definition,{h:'lexique/'+x.id},[x.acronym,...x.aliases||[],...a]);
  }
}
{
  const m=moduleOf('c1-prepa','Préparation au DST',p1[5],'',id=>'module/'+id);
  const src=readWindow(read(p1[5],'assets/content.js'),...Array.from({length:8},(_,n)=>read(p1[5],'assets/module-'+(n+1)+'.js'))).EMLV_DATA;
  for(const x of src.modules)m.lesson(x.id,x.title,x.objective);
  for(const x of readWindow(read(p1[5],'assets/lexicon.js')).EMLV_LEXICON.terms)m.term(x.label,x.definition,{h:'lexicon/'+x.id},[x.acronym,...x.aliases||[]]);
}
const chapter2={actualisation:'Axe du temps et actualisation',annuites:'Annuités, taux et crédit',van:'Flux d’un projet et VAN',choisir:'Choisir un investissement'};
for(const [dir,name] of Object.entries(chapter2)){
  const m=moduleOf('c2-'+dir,name,hub,dir,id=>'parcours/'+id), html=read(hub,dir+'/index.html');
  const src=readWindow(inline(html,'window.SupportSlides'),inline(html,'window.Module')).Module;
  for(const x of src.lessons)m.lesson(x.id,x.title,x.paragraphs[0]||x.why,x.why);
  for(const x of src.terms)m.term(x.label,x.definition,x.lesson,[x.id,...x.aliases||[]]);
}
{
  const dir='investissement', m=moduleOf('c2-investissement','Choisir un investissement · parcours complémentaire',hub,dir,id=>'cours/'+id+'/0');
  const src=readWindow(read(hub,dir+'/data.js')).M;
  for(const x of src.lessons)m.lesson(x.id,x.title,x.why,x.formulaExplain);
  for(const x of src.terms)m.term(x.title,x.definition,x.lesson||{h:'lexique/'+x.id},[x.id,...x.aliases||[]]);
}
const chapter3=['Coûts, marge et seuil','Budget directeur','Trésorerie et budget flexible','Analyse des écarts'];
for(const [i,name] of chapter3.entries()){
  const dir='chapitre-3/module-'+(i+1),m=moduleOf('c3-'+(i+1),name,hub,dir,id=>'lecon-'+id);
  const src=readWindow(read(hub,dir+'/donnees.js')).C3DATA;
  for(const x of src.lessons)m.lesson(x.id,x.title,x.why||x.mission,x.formula);
  for(const x of src.glossary)m.term(x.term,x.definition,x.lesson,x.aliases||[]);
}
for(const editor of editors.values())for(const key of Object.keys(editor))if(!visited.has(key))throw Error('Fiche omise : '+key);
const routes=new Set(lessons.map(l=>l.m+'|'+l.h));
for(const d of definitions.values())for(const [m,h] of d.r)if(!routes.has(m+'|'+h)&&!/^lexi(que|con)\/[\w-]+$/.test(h))throw Error('Destination inconnue : '+d.t+' '+h);
const catalogue={modules:units,lessons,definitions:[...definitions.values()]};
fs.writeFileSync(path.join(root,hub,'accueil','catalogue.json'),JSON.stringify(catalogue)+'\n');
console.log(units.length+' parcours, '+lessons.length+' fiches, '+definitions.size+' définitions contextualisées.');
