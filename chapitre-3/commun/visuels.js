/* Coûts, volumes et résultat de Coral Bay. Montants des données en euros. */
(() => {
  'use strict';
  const fmt = new Intl.NumberFormat('fr-FR', {maximumFractionDigits: 2});
  const number = x => fmt.format(x);
  const fixed = 300000;
  const petroleum = '#00645d';
  const ochre = '#976019';
  const grey = '#647b75';
  const standardMargin = 100;
  const electricMargin = 240;
  const ratios = ['3:1', '4:1', '1:1', '1:3'];
  const choices = {down:'Il diminue', same:'Il reste identique', up:'Il augmente'};
  const revenues = qty => qty * 250;
  const costs = qty => fixed + qty * 150;
  const tickVolumes = Array.from({length:7}, (_,i) => i * 1000);

  function financialTable() {
    return '<table><caption>Données annuelles de Coral Bay Bicycles</caption><thead><tr><th scope="col">Vélos vendus</th><th scope="col">Chiffre d’affaires (k€)</th><th scope="col">Coût total (k€)</th><th scope="col">Coûts fixes (k€)</th><th scope="col">Résultat (k€)</th></tr></thead><tbody>'
      + tickVolumes.map(qty => '<tr><th scope="row">'+number(qty)+'</th><td>'+number(revenues(qty)/1000)+'</td><td>'+number(costs(qty)/1000)+'</td><td>300</td><td>'+number((revenues(qty)-costs(qty))/1000)+'</td></tr>').join('')
      + '</tbody></table>';
  }

  function chart(compact = false) {
    return '<figure class="c3v-chart '+(compact ? 'c3v-chart-small' : 'c3v-chart-full')+'" data-c3v-chart data-no-gloss>'
      + '<div class="c3v-chart-head"><span class="c3v-kicker">Coral Bay Bicycles</span><span class="c3v-scope">Cas simulé · Année</span></div>'
      + '<figcaption>Le seuil de rentabilité</figcaption>'
      + '<div class="c3v-legend"><span><i class="c3v-ca"></i>Chiffre d’affaires</span><span><i class="c3v-ct"></i>Coût total</span>'
      + (compact ? '' : '<span><i class="c3v-cf"></i>Coûts fixes</span>') + '</div>'
      + '<div class="c3v-plot"><canvas role="img" aria-label="Graphique de 0 à 6 000 vélos et de 0 à 1 500 milliers d’euros. Le chiffre d’affaires et le coût total se croisent à 3 000 vélos et 750 000 euros. En dessous, l’activité est déficitaire. Au-delà, elle est bénéficiaire.">Seuil de rentabilité au croisement des deux droites, à 3 000 vélos et 750 000 € par an.</canvas></div>'
      + (compact ? '<div class="c3v-chart-foot"><span>Volume au seuil <strong>3 000 vélos</strong></span><span>Ventes au seuil <strong>750 000 €</strong></span></div>' :
        '<div class="c3v-chart-tools"><label>Volume annuel à lire <input type="range" min="0" max="6000" step="100" value="5000" aria-label="Volume annuel à lire, en vélos"></label><output class="c3v-volume">5 000 vélos</output></div><div class="c3v-chart-readout" role="status" aria-live="polite"></div><details class="c3v-chart-details"><summary>Lire les sept points du graphique en tableau</summary><div class="c3v-scroll" role="region" aria-label="Tableau des valeurs, défilement horizontal possible" tabindex="0">'+financialTable()+'</div></details><p class="c3v-note">Repère du cours · Diapositive 43. Le prix de vente reste de 250 € par vélo, le coût variable de 150 € par vélo et les coûts fixes de 300 000 € par an sur la plage représentée.</p>')
      + '</figure>';
  }

  function paintChart(figure) {
    const canvas = figure.querySelector('canvas');
    const box = canvas.getBoundingClientRect();
    const w = Math.round(box.width), h = Math.round(box.height);
    if (!w || !h) return;
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 3);
    canvas.width = Math.round(w * pixelRatio);
    canvas.height = Math.round(h * pixelRatio);
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.setTransform(pixelRatio,0,0,pixelRatio,0,0);
    const small = figure.classList.contains('c3v-chart-small');
    const compactWidth = w < 360;
    const left = compactWidth ? 36 : 43, right = w - (compactWidth ? 14 : 19);
    const top = 27, bottom = h - 42;
    const xx = q => left + q/6000 * (right-left);
    const yy = v => bottom - v/1500000 * (bottom-top);
    const line = (x1,y1,x2,y2,stroke,width=1,dash=[]) => {
      ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.setLineDash(dash); ctx.beginPath(); ctx.moveTo(x1,y1); ctx.lineTo(x2,y2); ctx.stroke(); ctx.setLineDash([]);
    };
    const label = (s,x,y,align='left',size=11,color='#465f58',bold=false) => {
      ctx.fillStyle = color; ctx.font = (bold?'600 ':'')+size+'px system-ui, sans-serif'; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillText(s,x,y);
    };
    const triangle = (a,b,c,color) => {
      ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...b);ctx.lineTo(...c);ctx.closePath();ctx.fill();
    };
    triangle([xx(0),yy(0)],[xx(0),yy(costs(0))],[xx(3000),yy(750000)],'#faf0e2');
    triangle([xx(3000),yy(750000)],[xx(6000),yy(revenues(6000))],[xx(6000),yy(costs(6000))],'#e1f1e9');
    const tickSize = compactWidth ? 10 : 11;
    const ylabels = [0,375000,750000,1125000,1500000];
    ylabels.forEach(v => {
      line(left,yy(v),right,yy(v),'#d1dfd7');
      label(number(v/1000),left-6,yy(v),'right',tickSize);
    });
    tickVolumes.forEach(v => {
      line(xx(v),top,xx(v),bottom,'#dfe8e1',1,[2,4]);
      if (!compactWidth || [0,1000,3000,5000,6000].includes(v))
        label(number(v),xx(v),bottom+13,'center',tickSize,v===3000?petroleum:'#465f58',v===3000);
    });
    line(left,bottom,right,bottom,'#8ba299');
    line(left,top,left,bottom,'#8ba299');
    label('Milliers d’euros',left,10,'left',tickSize);
    label('Vélos vendus',right,h-6,'right',tickSize);
    const crossX=xx(3000), crossY=yy(750000);
    line(crossX,crossY,crossX,bottom,'#558e7e',1,[3,3]);
    if (!small) line(left,yy(fixed),right,yy(fixed),grey,1.8,[2,4]);
    line(left,yy(costs(0)),right,yy(costs(6000)),ochre,2.4,[8,4]);
    line(left,yy(0),right,yy(revenues(6000)),petroleum,2.8);
    if (!small) {
      const current = Number(figure.querySelector('input').value);
      if (current!==3000) {
        const px=xx(current);
        line(px,yy(costs(current)),px,yy(revenues(current)),'#374f48',1.8,[2,3]);
        [revenues(current),costs(current)].forEach((value,i)=>{
          ctx.fillStyle=i?ochre:petroleum;ctx.beginPath();ctx.arc(px,yy(value),3.7,0,Math.PI*2);ctx.fill();
        });
      }
    }
    ctx.lineWidth=2;ctx.strokeStyle=petroleum;ctx.fillStyle='#fcfdf8';ctx.beginPath();ctx.arc(crossX,crossY,4.6,0,Math.PI*2);ctx.fill();ctx.stroke();
    ctx.font='600 11px system-ui, sans-serif';
    const word='Seuil', tagWidth=Math.ceil(ctx.measureText(word).width)+16;
    ctx.fillStyle=petroleum;ctx.fillRect(crossX-tagWidth-9,crossY-30,tagWidth,19);
    line(crossX-10,crossY-12,crossX-4,crossY-5,petroleum,1);
    label(word,crossX-tagWidth/2-9,crossY-20,'center',11,'#ffffff',true);
  }

  function readChart(figure) {
    const slider = figure.querySelector('input[type="range"]');
    if (!slider) return;
    const qty = Number(slider.value), sales=revenues(qty), total=costs(qty), result=sales-total;
    figure.querySelector('.c3v-volume').textContent=number(qty)+' vélos';
    figure.querySelector('.c3v-chart-readout').textContent='Pour '+number(qty)+' vélos, les ventes représentent '+number(sales)+' € et le coût total '+number(total)+' €. '+(result===0 ? 'Les ventes couvrent exactement les coûts.' : result>0 ? 'Le bénéfice atteint '+number(result)+' €.' : 'La perte atteint '+number(-result)+' €.');
  }

  function predictionState(input) {
    const state=input && typeof input === 'object' ? input : {};
    const ratio=ratios.includes(state.ratio) ? state.ratio : '3:1';
    const prediction=Object.prototype.hasOwnProperty.call(choices,state.prediction) ? state.prediction : '';
    return {ratio,prediction,observed:Boolean(prediction) && state.observed===true};
  }
  function calculate(ratio) {
    const [regular,electric]=ratio.split(':').map(Number);
    const pack=regular+electric, margin=regular*standardMargin+electric*electricMargin;
    const average=margin/pack, theoretical=fixed/average;
    const lots=Math.ceil(fixed/margin), floorLots=lots-1;
    return {regular,electric,pack,margin,average,theoretical,lots,min:lots*pack,
      standards:lots*regular,electrics:lots*electric,previous:floorLots*margin-fixed,result:lots*margin-fixed};
  }
  function mixResult(state) {
    if (!state.observed) return '';
    const data=calculate(state.ratio), baseline=calculate('3:1');
    const expected=data.theoretical < baseline.theoretical ? 'down' : data.theoretical > baseline.theoretical ? 'up' : 'same';
    const conclusion=expected==='down'?'Le seuil théorique diminue. La part du modèle électrique progresse et chaque vélo vendu apporte davantage de marge en moyenne.':expected==='up'?'Le seuil théorique augmente. La part du modèle standard progresse et chaque vélo vendu apporte moins de marge en moyenne.':'La composition est identique au lot de référence. La marge moyenne et le seuil restent identiques.';
    return '<h4>Résultat de votre scénario</h4><p><strong>'+ (state.prediction===expected?'Prévision confirmée.':'Prévision à revoir.') +'</strong> '+conclusion+'</p>'
      + '<div class="c3v-mix-kpis"><div><small>Marge moyenne</small><strong>'+number(data.average)+' €/vélo</strong></div><div><small>Premier volume réalisable</small><strong>'+number(data.min)+' vélos</strong></div></div>'
      + '<ol class="c3v-calc"><li><strong>Marge d’un lot de '+data.pack+' vélos.</strong> ('+data.regular+' × 100 €) + ('+data.electric+' × 240 €) = '+number(data.margin)+' €.</li>'
      + '<li><strong>Seuil théorique.</strong> La marge moyenne vaut '+number(data.margin)+' € ÷ '+data.pack+' = '+number(data.average)+' €/vélo. Les 300 000 € de coûts fixes sont couverts au seuil de '+number(data.theoretical)+' vélos (valeur affichée à deux décimales au plus).</li>'
      + '<li><strong>Lots entiers.</strong> 300 000 € ÷ '+number(data.margin)+' € par lot donne '+number(fixed/data.margin)+' lots avant arrondi. Il faut '+number(data.lots)+' lots, soit '+number(data.standards)+' standard et '+number(data.electrics)+' électriques.</li>'
      + '<li><strong>Vérification.</strong> Avec '+number(data.lots-1)+' lots, il manque '+number(-data.previous)+' € pour couvrir les coûts fixes. Avec '+number(data.lots)+' lots, le résultat atteint '+number(data.result)+' €.</li></ol>'
      + '<p class="c3v-note">Le calcul suppose les prix, les coûts unitaires et les coûts fixes inchangés. Le lot représente une proportion stricte des ventes sur la période.</p>'
      + '<a href="#pratique-mix" class="c3v-exercise">Rejoindre l’exercice sur le mix</a>';
  }
  let mixSequence=0;
  function mix(input={}) {
    const state=predictionState(input);
    const instance=++mixSequence;
    const options=ratios.map(ratio=>{
      const [a,b]=ratio.split(':');
      const wording=a+' standard / '+b+' électrique'+(b==='1'?'':'s');
      return '<option value="'+ratio+'"'+(ratio===state.ratio?' selected':'')+'>'+wording+'</option>';
    }).join('');
    const radios=Object.entries(choices).map(([v,txt])=>'<label class="c3v-radio"><input type="radio" name="c3v-mix-'+instance+'" value="'+v+'"'+(v===state.prediction?' checked':'')+'><span>'+txt+'</span></label>').join('');
    return '<section class="c3v-mix" data-c3v-mix data-no-gloss data-observed="'+state.observed+'"><div class="c3v-chart-head"><span class="c3v-kicker">Coral Bay Bicycles</span><span class="c3v-scope">Cas simulé · Année</span></div>'
      + '<h3>Faites varier le mix de ventes</h3><p>Le lot de référence compte trois vélos standard pour un électrique. Un standard apporte 100 € de marge et un électrique, 240 €. Les coûts fixes annuels s’élèvent à 300 000 €.</p>'
      + '<div class="c3v-baseline"><span>Référence · 3 pour 1</span><strong>135 €/vélo de marge moyenne</strong><span>300 000 ÷ 135 ≈ 2 222,22 vélos au seuil théorique.</span></div>'
      + '<label class="c3v-select-label">Choisissez une composition à comparer<select>'+options+'</select></label>'
      + '<fieldset class="c3v-guess"><legend>Par rapport au lot de référence, que devient le seuil théorique en vélos&nbsp;?</legend>'+radios+'</fieldset>'
      + '<button type="button" class="c3v-reveal"'+(!state.prediction?' disabled':'')+'>Observer le résultat</button>'
      + '<div class="c3v-mix-result" aria-live="polite" aria-atomic="true">'+mixResult(state)+'</div></section>';
  }

  function wireMix(el) {
    function current() {
      return predictionState({ratio:el.querySelector('select').value,prediction:el.querySelector('input:checked')?.value || '',observed:el.dataset.observed==='true'});
    }
    function publish() {
      const state=current();
      el.querySelector('.c3v-reveal').disabled=!state.prediction;
      el.querySelector('.c3v-mix-result').innerHTML=mixResult(state);
      el.dispatchEvent(new CustomEvent('c3-mix-change',{bubbles:true,detail:state}));
    }
    el.addEventListener('change',event=>{
      el.dataset.observed='false';
      if (event.target.tagName==='SELECT') el.querySelectorAll('input').forEach(input=>input.checked=false);
      publish();
    });
    el.querySelector('.c3v-reveal').addEventListener('click',()=>{
      if (!el.querySelector('input:checked')) return;
      el.dataset.observed='true';publish();
    });
  }

  const liveCharts = new Set();
  const observer=typeof ResizeObserver==='function' ? new ResizeObserver(entries=>{
    for (const entry of entries) {
      const figure=entry.target.closest('[data-c3v-chart]');
      if(figure?.isConnected) paintChart(figure);
    }
  }) : null;
  function prune() {
    for(const f of liveCharts) if (!f.isConnected) {observer?.unobserve(f.querySelector('.c3v-plot')); liveCharts.delete(f);}
  }
  const watched=new WeakSet();
  function select(root,selector) {return [...(root.matches?.(selector)?[root]:[]),...root.querySelectorAll(selector)];}
  function bind(root=document) {
    prune();
    select(root,'[data-c3v-chart]').forEach(f=>{
      if(!watched.has(f)) {
        watched.add(f);liveCharts.add(f);
        const sizeTarget=f.querySelector('.c3v-plot');
        if(observer) observer.observe(sizeTarget);
        f.querySelector('input')?.addEventListener('input',()=>{readChart(f);paintChart(f);});
      }
      readChart(f);paintChart(f);
    });
    select(root,'[data-c3v-mix]').forEach(el=>{if(!watched.has(el)){watched.add(el);wireMix(el);}});
  }
  function repaint() {prune();liveCharts.forEach(paintChart);}
  if(!observer) window.addEventListener('resize',repaint);
  window.addEventListener('beforeprint',repaint);
  window.addEventListener('afterprint',repaint);
  window.C3Visual={chart,mix,bind};
})();
