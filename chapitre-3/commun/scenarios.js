/* Ateliers de Meridian • Les montants des calculs sont en euros, sauf indication contraire. */
(function () {
  'use strict';
  const formatter=new Intl.NumberFormat('fr-FR',{maximumFractionDigits:2});
  const fr=value=>formatter.format(value);
  const euro=value=>fr(value)+' €';
  const signed=value=>value>0?'+'+fr(value):value<0?'−'+fr(-value):'0';
  const impact=value=>value>0?'favorable':value<0?'défavorable':'nul';
  const movement=(newValue,reference)=>newValue>reference?'up':newValue<reference?'down':'same';
  const predictionWords={up:'Augmentation',same:'Stabilité',down:'Diminution'};
  const scenarios={
    2:{
      title:'Du stock de sacs aux mètres de tissu',
      mission:'Vous préparez les commandes de tissu de Meridian pour le premier trimestre. La direction modifie uniquement le nombre de sacs qu’elle souhaite conserver à la clôture.',
      reference:'Le budget initial prévoit un stock final de 1 200 sacs, 4 400 sacs à produire et 8 900 m de tissu à acheter.',
      question:'Par rapport au budget initial, comment évolue la quantité de tissu à acheter au T1 ?',
      label:'Stock final de sacs souhaité au T1',values:[600,800,1000,1200,1400,1600],initial:1400,unit:' sacs',
      sources:'Diapos 77–78, 82–84 et 88–90. Les stocks de produits finis autres que 1 200 sacs sont des variantes simulées.',
      inputs:[
        ['Sacs à vendre au T1','4 000 sacs','Prévision de ventes'],
        ['Sacs déjà en stock au début du T1','800 sacs','Inventaire de produits finis'],
        ['Tissu par sac et prix du tissu','2 m/sac à 5 €/m','Fiche technique et tarif d’achat'],
        ['Tissu en stock au début du T1','900 m','Inventaire de matières'],
        ['Tissu à conserver en fin de T1','1 000 m','Politique de stock de matières']
      ]
    },
    3:{
      title:'Des ventes facturées au solde bancaire',
      mission:'Vous préparez le budget de trésorerie du premier trimestre. La direction veut clôturer avec au moins 50 000 € en banque. Seule la vitesse d’encaissement des ventes facturées au T1 varie.',
      reference:'Avec 70 % des ventes T1 encaissées pendant le trimestre, les encaissements atteignent 338 000 €. Le T1 se termine à 95 050 € avant financement.',
      question:'Par rapport au plan à 70 %, comment évolue la trésorerie finale du T1 avant financement ?',
      label:'Part des ventes T1 encaissée avant la fin du T1',values:[35,50,55,60,70,80,100],initial:50,unit:' %',
      sources:'Diapos 77–78 et 113–115. Le scénario à 70 % reprend le support. Les autres taux changent uniquement le recouvrement des factures T1.',
      inputs:[
        ['Trésorerie au début du T1','50 000 €','Solde d’ouverture'],
        ['Créances du T4 encaissées au T1','114 000 €','380 000 € de ventes T4 × 30 % restant à encaisser'],
        ['Ventes facturées au T1','320 000 €','4 000 sacs × 80 €/sac'],
        ['Paiements au T1','292 950 €','Voir le détail des décaissements'],
        ['Solde minimum à conserver','50 000 €','Politique de trésorerie de Meridian']
      ]
    },
    4:{
      title:'Relier le volume, le prix et la marge',
      mission:'Vous expliquez à la direction commerciale l’effet d’une remise sur les sacs de Meridian. Le prix réellement pratiqué reste à 78 € par sac. Seul le nombre de sacs vendus change entre les simulations.',
      reference:'Le budget initial représente 4 000 sacs à 80 € et une marge totale de 222 000 €. Le cas du support observe 4 300 sacs vendus à 78 €.',
      question:'Si l’on applique le prix et le coût variable budgétés à ce volume, comment évolue la marge totale du budget flexible par rapport au budget initial ?',
      label:'Volume effectivement vendu au T1',values:[3600,3900,4000,4100,4150,4300,4600],initial:4300,unit:' sacs',
      sources:'Diapos 179–185, notamment le pont de marge de la diapo 183. Les volumes autres que 4 300 sont des variantes simulées.',
      inputs:[
        ['Ventes initialement prévues','4 000 sacs','Budget statique du T1'],
        ['Prix de vente budgété','80 €/sac','Tarif de référence'],
        ['Coût variable, prévu et réalisé','24,50 €/sac','Hypothèse constante du pont de marge'],
        ['Marge unitaire budgétée','55,50 €/sac','80 € − 24,50 €'],
        ['Prix réel après remise','78 €/sac','Tarif constaté sur les ventes réelles']
      ]
    }
  };
  const decodeModule=value=>[2,3,4].includes(value)?value:0;
  let componentSequence=0;
  function cleanState(code,raw) {
    const definition=scenarios[code];
    const state=raw&&typeof raw==='object'?raw:{};
    const value=definition.values.includes(state.value)?state.value:definition.initial;
    const prediction=['down','same','up'].includes(state.prediction)?state.prediction:'';
    return {value:value,prediction:prediction,observed:!!prediction&&state.observed===true};
  }
  function stock(target) {
    const made=4000+target-800;
    const consumed=made*2;
    const ordered=consumed+1000-900;
    return {made:made,consumed:consumed,ordered:ordered,purchase:ordered*5};
  }
  function cash(rate) {
    const receipt=320000*rate/100;
    const remaining=320000-receipt;
    const receipts=114000+receipt;
    const payments=44500+39600+34100+61000+53750+60000;
    const before=50000+receipts-payments;
    const loan=Math.max(0,50000-before);
    return {receipt:receipt,remaining:remaining,receipts:receipts,payments:payments,before:before,loan:loan,ending:before+loan};
  }
  function margin(actualQuantity) {
    const standardMargin=80-24.5;
    const stat=4000*standardMargin,flex=actualQuantity*standardMargin,actual=actualQuantity*(78-24.5);
    const volume=(actualQuantity-4000)*standardMargin;
    const price=(78-80)*actualQuantity;
    return {stat:stat,flex:flex,actual:actual,volume:volume,price:price,net:actual-stat};
  }
  function table(caption,headers,rows) {
    return '<div class="c3sc-scroll" role="region" aria-label="'+caption+'" tabindex="0"><table><caption>'+caption+'</caption><thead><tr>'
      +headers.map(text=>'<th scope="col">'+text+'</th>').join('')+'</tr></thead><tbody>'
      +rows.map(row=>'<tr><th scope="row">'+row[0]+'</th>'+row.slice(1).map(text=>'<td>'+text+'</td>').join('')+'</tr>').join('')
      +'</tbody></table></div>';
  }
  const stat=(label,value)=>'<div class="c3sc-stat"><span>'+label+'</span><strong>'+value+'</strong></div>';
  function verifyPrediction(selected,correct,interpretation) {
    return '<p class="c3sc-feedback"><strong>'+(selected===correct?'Prévision confirmée.':'Prévision à reprendre.')+'</strong> '+interpretation+'</p>';
  }
  function compare(label,unit,before,after) {
    const max=Math.max(before,after,1);
    const line=(name,value,className)=>'<div class="c3sc-meter"><span>'+name+'</span><i aria-hidden="true"><b class="'+className+'" style="width:'+(value*100/max).toFixed(3)+'%"></b></i><strong>'+fr(value)+' '+unit+'</strong></div>';
    return '<div class="c3sc-comparison"><h5>'+label+'</h5>'+line('Initial',before,'c3sc-baseline')+line('Scénario',after,'c3sc-new')+'</div>';
  }
  function stockResults(state) {
    const result=stock(state.value),ref=stock(1200),diff=result.ordered-ref.ordered;
    const observation=diff===0?'Les quantités de sacs et de tissu restent aux niveaux du budget initial.':
      'Par rapport au budget initial, '+(diff>0?'il faut produire ':'on produit ')+fr(Math.abs(result.made-ref.made))+' sacs '+(diff>0?'supplémentaires':'de moins')+'. Les commandes de tissu '+(diff>0?'augmentent':'diminuent')+' donc de '+fr(Math.abs(diff))+' m.';
    const rows=[
      ['Sacs à produire', '4 000 + '+fr(state.value)+' − 800',fr(result.made)+' sacs'],
      ['Tissu à consommer',fr(result.made)+' sacs × 2 m/sac',fr(result.consumed)+' m'],
      ['Tissu à acheter',fr(result.consumed)+' + 1 000 − 900',fr(result.ordered)+' m'],
      ['Budget des achats',fr(result.ordered)+' m × 5 €/m',euro(result.purchase)]
    ];
    return verifyPrediction(state.prediction,movement(result.ordered,ref.ordered),observation)
      +'<figure class="c3sc-figure"><figcaption>Du changement de stock à la commande</figcaption><div class="c3sc-pair">'
      +compare('Production de sacs','sacs',ref.made,result.made)+compare('Commandes de tissu','m',ref.ordered,result.ordered)+'</div><p>Chaque paire compare deux quantités dans une même unité, à partir de zéro.</p></figure>'
      +table('Calculs du T1 pour un stock final de '+fr(state.value)+' sacs',['Étape','Calcul','Résultat'],rows)
      +'<p><strong>Contrôle du stock.</strong> 800 sacs en début de trimestre + '+fr(result.made)+' sacs produits − 4 000 sacs vendus = '+fr(state.value)+' sacs restants. Pour le tissu, 900 m + '+fr(result.ordered)+' m achetés − '+fr(result.consumed)+' m consommés = 1 000 m restants.</p>'
      +'<p><strong>Décision.</strong> Dimensionnez la commande à '+fr(result.ordered)+' m pour tenir la politique de stock. La prévision de ventes, le besoin de tissu par sac et le tarif d’achat restent inchangés.</p>';
  }
  function cashResults(state) {
    const x=cash(state.value),baseline=cash(70),diff=x.before-baseline.before;
    const text=diff===0?'Le même calendrier de recouvrement conserve les 95 050 € prévus avant financement.':(diff>0?'Encaisser davantage':'Encaisser moins')+' sur les factures du T1 '+(diff>0?'augmente':'réduit')+' de '+euro(Math.abs(diff))+' le solde de fin de trimestre avant financement. Les créances issues de T4 restent identiques.';
    const rows=[
      ['Encaissements sur ventes T1',fr(state.value)+' % × 320 000 €',euro(x.receipt)],
      ['Créances T1 à encaisser en T2','320 000 € − '+euro(x.receipt),euro(x.remaining)],
      ['Total encaissé pendant T1','114 000 € + '+euro(x.receipt),euro(x.receipts)],
      ['Solde avant financement','50 000 € + '+euro(x.receipts)+' − 292 950 €',euro(x.before)],
      ['Emprunt pour atteindre le minimum','Maximum de 0 € et de [50 000 € − ('+euro(x.before)+')]',euro(x.loan)],
      ['Solde de clôture après emprunt',euro(x.before)+' + '+euro(x.loan),euro(x.ending)]
    ];
    return verifyPrediction(state.prediction,movement(x.before,baseline.before),text)
      +'<figure class="c3sc-figure"><figcaption>Décision de financement au T1</figcaption><div class="c3sc-stats">'
      +stat('Avant financement',euro(x.before))+stat('Plancher à respecter','50 000 €')+stat('Emprunt nécessaire',euro(x.loan))+'</div></figure>'
      +table('Du règlement des factures au solde après financement',['Poste','Calcul','Montant'],rows)
      +'<p><strong>Décision.</strong> '+(x.loan>0?'Prévoir un emprunt de '+euro(x.loan)+' pour atteindre le minimum de 50 000 €.':'L’entreprise couvre le minimum de 50 000 € et conserve '+euro(x.before-50000)+' au-delà du minimum. Aucun emprunt supplémentaire n’est requis.')+'</p>'
      +'<p><strong>Interprétation.</strong> Les factures du T1 représentent toujours 320 000 € de chiffre d’affaires. Avancer ou retarder leur encaissement change la trésorerie et les créances. Le résultat d’exploitation reste identique dans cette simulation. Les intérêts et le remboursement d’un éventuel emprunt sont hors du trimestre étudié.</p>';
  }
  function marginResults(state) {
    const x=margin(state.value),vol=state.value;
    const note=x.volume===0?'Le volume réel est égal au volume prévu. Le budget flexible retrouve le montant du budget initial.':'Les '+fr(Math.abs(vol-4000))+' sacs '+(vol>4000?'supplémentaires':'vendus en moins')+' font '+(vol>4000?'augmenter':'diminuer')+' la marge calculée au tarif budgété de '+euro(Math.abs(x.volume))+'.';
    const rows=[
      ['Marge du budget initial','4 000 × (80 € − 24,50 €)',euro(x.stat)],
      ['Effet volume','('+fr(vol)+' − 4 000) × 55,50 €',signed(x.volume)+' € · '+impact(x.volume)],
      ['Marge du budget flexible',fr(vol)+' × (80 € − 24,50 €)',euro(x.flex)],
      ['Effet prix','(78 € − 80 €) × '+fr(vol),signed(x.price)+' € · '+impact(x.price)],
      ['Marge réelle à coût unitaire constant',fr(vol)+' × (78 € − 24,50 €)',euro(x.actual)],
      ['Écart net sur marge',euro(x.actual)+' − '+euro(x.stat),signed(x.net)+' € · '+impact(x.net)]
    ];
    const noteDecision=x.net>0?'La marge totale dépasse le budget initial de '+euro(x.net)+'.':x.net===0?'La marge totale rejoint le budget initial.':'La marge totale reste en dessous du budget initial de '+euro(-x.net)+'.';
    return verifyPrediction(state.prediction,movement(x.flex,x.stat),note)
      +'<figure class="c3sc-figure"><figcaption>Le pont de marge du T1</figcaption><ol class="c3sc-bridge"><li><span>Budget initial</span><strong>'+euro(x.stat)+'</strong></li><li><small>Effet volume · '+signed(x.volume)+' € · '+impact(x.volume)+'</small><span>Budget flexible</span><strong>'+euro(x.flex)+'</strong></li><li><small>Effet prix · '+signed(x.price)+' € · '+impact(x.price)+'</small><span>Marge réelle</span><strong>'+euro(x.actual)+'</strong></li></ol></figure>'
      +table('Rapprochement de la marge initiale avec la marge réelle',['Étape','Calcul','Montant ou effet sur la marge'],rows)
      +'<p><strong>Rapprochement.</strong> Effet volume ('+signed(x.volume)+' €) + effet prix ('+signed(x.price)+' €) = '+signed(x.net)+' €. Un montant positif améliore la marge et un montant négatif la réduit.</p>'
      +'<p><strong>Enquête.</strong> '+noteDecision+' Avant de conclure sur la remise, comparez les commandes et les tarifs effectivement négociés avec le service commercial. Cette décomposition maintient le coût variable à 24,50 €/sac. Si celui-ci varie, il faut isoler aussi son effet pour retrouver la marge réelle.</p>';
  }
  const resultFor={2:stockResults,3:cashResults,4:marginResults};
  function render(moduleNumber,savedState) {
    const code=decodeModule(moduleNumber);
    if (!code) return '';
    const def=scenarios[code],state=cleanState(code,savedState);
    const name='c3sc-'+code+'-'+(++componentSequence);
    const options=def.values.map(v=>'<option value="'+v+'"'+(v===state.value?' selected':'')+'>'+fr(v)+def.unit+'</option>').join('');
    const radios=['down','same','up'].map(key=>'<label class="c3sc-option"><input type="radio" name="'+name+'" value="'+key+'"'+(state.prediction===key?' checked':'')+'><span>'+predictionWords[key]+'</span></label>').join('');
    let extra='';
    if(code===3) extra='<details class="c3sc-expenses"><summary>Consulter les six décaissements</summary>'+table('Décaissements prévus au T1',['Poste','Montant'],[
      ['Achats de matières','44 500 €'],['Main-d’œuvre directe','39 600 €'],['Frais généraux décaissés','34 100 €'],['Marketing','61 000 €'],['Frais administratifs','53 750 €'],['Achat d’équipement','60 000 €'],['Total','292 950 €']
    ])+'</details>';
    return '<section class="c3sc" data-c3-scenario="'+code+'" data-no-gloss><header class="c3sc-head"><div class="c3sc-meta"><span>Meridian Outdoor Gear</span><span>Cas simulé · T1 2027</span></div><h3>'+def.title+'</h3><p>'+def.mission+'</p></header>'
      +'<div class="c3sc-document">'+table('Hypothèses communes aux scénarios',['Donnée du T1','Valeur','Lecture de la pièce'],def.inputs)+extra+'</div>'
      +'<p class="c3sc-reference"><strong>Situation de référence.</strong> '+def.reference+'</p>'
      +'<div class="c3sc-control"><label>'+def.label+'<select data-c3sc-value>'+options+'</select></label><fieldset><legend>'+def.question+'</legend>'
      +radios+'</fieldset><button type="button" class="c3sc-reveal"'+(!state.prediction?' disabled':'')+'>Observer et vérifier</button></div>'
      +'<div data-c3sc-result role="region" aria-label="Résultat du scénario" aria-live="polite">'+(state.observed?resultFor[code](state):'')+'</div>'
      +'<p class="c3sc-source">Support du chapitre 3 · '+def.sources+'</p></section>';
  }
  const bindings=new WeakMap();
  function bind(root,moduleNumber,savedState,onSave) {
    const code=decodeModule(moduleNumber);
    if(!root || !code) return;
    const selector='[data-c3-scenario="'+code+'"]';
    const els=Array.from(root.querySelectorAll(selector));
    if(root.matches && root.matches(selector)) els.unshift(root);
    for(const el of els) {
      // A host may refresh the same screen after restoring an imported notebook.
      const existing=bindings.get(el);
      if(existing){
        existing.onSave=onSave;
        if(savedState!==undefined){
          existing.state=cleanState(code,savedState);
          existing.sync(false);
        }
        continue;
      }
      const context={state:cleanState(code,savedState),onSave:onSave};
      bindings.set(el,context);
      const select=el.querySelector('[data-c3sc-value]');
      const radios=Array.from(el.querySelectorAll('input[type="radio"]'));
      const button=el.querySelector('.c3sc-reveal'),panel=el.querySelector('[data-c3sc-result]');
      function sync(notify) {
        const s=context.state;
        select.value=String(s.value);
        radios.forEach(input=>{input.checked=input.value===s.prediction;});
        button.disabled=!s.prediction;
        panel.innerHTML=s.observed?resultFor[code](s):'';
        if(notify&&typeof context.onSave==='function') context.onSave({value:s.value,prediction:s.prediction,observed:s.observed});
      }
      context.sync=sync;
      el.addEventListener('change',event=>{
        if(event.target===select) {
          context.state=cleanState(code,{value:Number(select.value),prediction:'',observed:false});
        } else if(radios.includes(event.target)){
          context.state=cleanState(code,{value:context.state.value,prediction:event.target.value,observed:false});
        } else return;
        sync(true);
      });
      button.addEventListener('click',()=>{
        if(!context.state.prediction)return;
        context.state.observed=true;sync(true);
      });
      sync(false);
    }
  }
  window.C3Scenario={
    render:render,
    bind:bind,
    values:function(code){return decodeModule(code)?scenarios[code].values.slice():[];},
    initial:function(code){return decodeModule(code)?cleanState(code,{}):null;}
  };
})();
