/* Recherche locale dans le catalogue public des cours. */
(function(){
  'use strict';
  const normalize=s=>String(s||'').toLocaleLowerCase('fr').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\b(?:[a-z]\.)+[a-z]\.?(?=\s|$)/g,m=>m.replace(/\./g,'')).replace(/œ/g,'oe').replace(/æ/g,'ae').replace(/[^a-z0-9]+/g,' ').trim();
  const ignore=new Set('a au aux avec ce cet cette ces comment d dans de des du en et la le les l mon un une pour par qu que quel quelle quels quelles est se son sur'.split(' '));
  const stem=w=>w.length>3&&w.endsWith('s')&&!w.endsWith('ss')?w.slice(0,-1):w;
  const tokens=s=>normalize(s).split(' ').filter(w=>w&&!ignore.has(w)).map(stem);
  const variants=[
    ['crédit','emprunt','prêt'],['bfr','besoin en fonds de roulement'],['frng','fonds de roulement net global'],
    ['van','valeur actuelle nette'],['tri','taux de rentabilité interne','taux de rendement interne'],
    ['ip','indice de profitabilité'],['ca','chiffre d’affaires'],['ebe','excédent brut d’exploitation'],
    ['caf','capacité d’autofinancement'],['sig','soldes intermédiaires de gestion'],
    ['annuité à terme à échoir','annuité due']
  ].map(group=>group.map(normalize));
  function prepared(item,type){
    const aliases=(item.a||[]).map(normalize),forms=(item.f||[]).map(normalize),title=normalize(item.t);
    const desc=normalize(item.d);
    return {item,type,title,aliases,forms,desc,fields:[title,...forms,...aliases].map(tokens),body:new Set(tokens(desc))};
  }
  function score(e,phrase,words){
    if(!words.length)return 0;
    let base=e.title===phrase?160:0;
    if(e.forms.includes(phrase))base=Math.max(base,148);
    if(e.aliases.includes(phrase))base=Math.max(base,141);
    if((' '+e.title+' ').includes(' '+phrase+' '))base=Math.max(base,99);
    for(const f of e.forms)if((' '+f+' ').includes(' '+phrase+' '))base=Math.max(base,89);
    let quality=0;
    for(const w of words){
      let rank=0;
      for(let j=0;j<e.fields.length;j++){
        const f=e.fields[j],level=j===0?18:j<=e.forms.length?14:10;
        if(f.includes(w))rank=Math.max(rank,level);
        else if(w.length>=3&&f.some(v=>v.startsWith(w)))rank=Math.max(rank,level-4);
      }
      if(e.body.has(w))rank=Math.max(rank,3);
      if(!rank)return 0;
      quality+=rank;
    }
    return base+quality/words.length;
  }
  const splitQuery=q=>{
    const phrase=normalize(q),words=[...new Set(tokens(q))];
    const other=variants.filter(g=>g.includes(phrase)).flat().filter(p=>p!==phrase);
    return {phrase,words,other};
  };
  function definitionKey(label){
    const bare=normalize(label.replace(/\s*\([A-ZÉÈ]{2,6}\)\s*$/,''));
    const family=variants.find(g=>g.includes(bare)&&['bfr','frng','van','tri','ip','ca','ebe','caf','sig'].includes(g[0]));
    return family?family[0]:bare;
  }
  function makeSearch(db){
    const entries=[...db.lessons.map(x=>prepared(x,'lesson')),...db.definitions.map(x=>prepared(x,'definition'))];
    return query=>{
      const {phrase,words,other}=splitQuery(query);
      if(!words.length)return {definitions:[],lessons:[]};
      const found={definitions:[],lessons:[]};
      for(const e of entries){
        let s=score(e,phrase,words);
        for(const v of other)s=Math.max(s,score(e,v,tokens(v))*.83);
        if(s)found[e.type==='lesson'?'lessons':'definitions'].push({entry:e,score:s});
      }
      function order(a,b){return b.score-a.score||a.entry.item.t.localeCompare(b.entry.item.t,'fr');}
      found.lessons.sort(order);found.definitions.sort(order);
      // A repeated notion in several lessons keeps its own links; surface different applications early.
      const counts=new Map();
      for(const hit of found.lessons){
        const m=hit.entry.item.m,n=counts.get(m)||0;hit.score-=Math.min(n,6)*4;counts.set(m,n+1);
        if(db.modules[m].name.includes('complémentaire'))hit.score-=4;
      }
      found.lessons.sort(order);
      const grouped=new Map();
      for(const hit of found.definitions){
        const key=definitionKey(hit.entry.item.t),first=grouped.get(key);
        if(first)first.others.push(hit.entry.item);
        else grouped.set(key,{...hit,others:[]});
      }
      found.definitions=Array.from(grouped.values());
      return found;
    };
  }
  if(typeof module==='object'&&module.exports){module.exports={makeSearch,normalize};return;}
  const $=s=>document.getElementById(s),input=$('course-query'),form=$('course-search'),area=$('course-results'),status=$('course-status');
  const more=$('course-more'),clear=$('course-clear'),retry=$('course-retry'),listD=$('definition-list'),listL=$('lesson-list');
  let load=null,db,find,current,limit,timer,courseTitles,serial=0;
  const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text)n.textContent=text;return n;};
  function fetchCatalogue(){
    if(!load)load=fetch('catalogue.json').then(r=>{if(!r.ok)throw Error('catalogue');return r.json();}).then(data=>{db=data;find=makeSearch(data);courseTitles=new Map(data.lessons.map(l=>[l.m+"|"+l.h,l.t]));}).catch(e=>{load=null;throw e;});
    return load;
  }
  function href(m,h){return db.modules[m].base+'#'+h;}
  function context(m){const mod=db.modules[m];return 'Chapitre '+mod.chapter+' · '+mod.name;}
  function makeLink(m,h,title){const a=el('a',null,title);a.href=href(m,h);return a;}
  function sourceLinks(refs){
    const wrap=el('div','search-sources'),first=refs[0];
    const linkRef=([m,h])=>{
      const lesson=courseTitles.get(m+'|'+h),repeat=refs.some(([other,hash])=>other===m&&hash!==h);
      return makeLink(m,h,context(m)+(lesson&&repeat?' · '+lesson:''));
    };
    wrap.append(linkRef(first));
    if(refs.length>1){
      const other=el('details');other.append(el('summary',null,'Autres passages ('+(refs.length-1)+')'));
      const links=el('ul');for(const ref of refs.slice(1)){const li=el('li');li.append(linkRef(ref));links.append(li);}other.append(links);wrap.append(other);
    }
    return wrap;
  }
  function card(hit){
    const x=hit.entry.item,li=el('li','search-hit');
    if(hit.entry.type==='definition'){
      li.append(el('h4',null,x.t),el('p',null,x.d),sourceLinks(x.r));
      if(hit.others.length){
        const details=el('details','search-contexts');details.append(el('summary',null,'Définitions dans les autres contextes ('+hit.others.length+')'));
        for(const v of hit.others){const box=el('div');box.append(el('strong',null,v.t),el('p',null,v.d),sourceLinks(v.r));details.append(box);}
        li.append(details);
      }
    }else{
      const h=el('h4');h.append(makeLink(x.m,x.h,x.t));li.append(el('small',null,context(x.m)),h,el('p',null,x.d));
      if(x.f?.length)li.append(el('div','search-formula',(x.f.length===1?'Formule · ':'Formules · ')+x.f.join(' / ')));
    }
    return li;
  }
  function display(append=false){
    const initial=append?limit-6:0;
    if(!append){listD.textContent='';listL.textContent='';}
    for(const [key,list] of [['definitions',listD],['lessons',listL]]){
      const items=current[key];list.parentElement.hidden=!items.length;
      for(const hit of items.slice(initial,limit))list.append(card(hit));
      list.parentElement.querySelector('.search-total').textContent=String(items.length);
    }
    const nd=current.definitions.length,nl=current.lessons.length;
    more.hidden=limit>=Math.max(nd,nl);$('search-jumps').hidden=!nd||!nl;
    status.textContent=nd+nl?nd+' définition'+(nd>1?'s':'')+' et '+nl+' fiche'+(nl>1?'s':'')+' de cours pour « '+input.value.trim()+' ».':'Aucun résultat pour « '+input.value.trim()+' ». Essaie un terme plus court ou un sigle.';
    if(append)status.textContent+=' '+Math.min(limit,nd)+' sur '+nd+' dans les définitions, '+Math.min(limit,nl)+' sur '+nl+' dans les fiches.';
  }
  function saveQuery(q){const url=new URL(location.href);if(q)url.searchParams.set('q',q);else url.searchParams.delete('q');if(url.href!==location.href)history.replaceState(history.state,'',url);}
  async function search(){
    clearTimeout(timer);const ticket=++serial,q=input.value.trim();saveQuery(q);clear.hidden=!q;area.hidden=!q;retry.hidden=true;more.hidden=true;$('search-jumps').hidden=true;
    listD.parentElement.hidden=listL.parentElement.hidden=true;status.textContent='';
    if(!q)return;
    if(!find)status.textContent='Chargement du catalogue…';
    try{await fetchCatalogue();}catch(e){if(serial===ticket){status.textContent='Le catalogue n’a pas pu être chargé.';retry.hidden=false;}return;}
    if(ticket!==serial)return;
    current=find(q);limit=6;display();
  }
  form.addEventListener('submit',e=>{e.preventDefault();search();});
  input.addEventListener('input',()=>{++serial;clearTimeout(timer);if(!input.value.trim()){search();return;}timer=setTimeout(search,120);});
  input.addEventListener('focus',()=>fetchCatalogue().catch(()=>{}),{once:true});
  clear.addEventListener('click',()=>{input.value='';search();input.focus();});
  retry.addEventListener('click',search);
  more.addEventListener('click',()=>{const count=listD.children.length+listL.children.length;limit+=6;display(true);if(more.hidden&&count){status.tabIndex=-1;status.focus();}});
  $('search-jumps').addEventListener('click',e=>{
    const button=e.target.closest('button[data-jump]');if(!button)return;
    const target=$(button.dataset.jump);target.focus({preventScroll:true});target.scrollIntoView({block:'start'});
  });
  function restore(){input.value=new URL(location.href).searchParams.get('q')||'';search();}
  window.addEventListener('popstate',restore);
  restore();
})();
