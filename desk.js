'use strict';
// Do not initialize storage or accept messages on the old shared GitHub Pages origin.
if(location.protocol==='https:'&&(location.origin!=='https://spam-desk.pages.dev'||!['/','/index.html'].includes(location.pathname))){
 location.replace('https://spam-desk.pages.dev/');
}else{

'use strict';
const KEY='spam.desk.v04';const $=id=>document.getElementById(id);const el=(tag,txt,cls)=>{const n=document.createElement(tag);if(txt!==undefined)n.textContent=String(txt);if(cls)n.className=cls;return n};
const aliases={"esprit_feu": "Geist des Feuers", "esprit_eau": "Geist des Wassers", "esprit_nature": "Geist der Natur", "esprit_terre": "Geist der Erde", "esprit_lumiere": "Geist des Lichts", "astry": "Astry", "chef_croac_croac": "Chefkoch Croac-Croac", "baleine_farceuse": "Schelmenwal", "sorciere_pyrokinetique": "Pyrokinetische Hexe", "eclat_du_renard_blanc": "Glanz des weissen Fuchses", "moxilys_la_fredonneuse": "Moxilys, die Summende", "godlur": "Godlur", "felin_errant": "Streunende Katze", "le_heraut_des_cendres": "Herold der Asche", "esprit_ombre": "Geist des Schattens", "shado_fleau_abyssal": "Shado, Abgrundgeissel", "tresoriere": "Schatzmeisterin", "rongeur_nuageux": "Wolkennager", "chimere_brasse_chair": "Fleischschmelz-Chimäre", "arbre_des_mysteres": "Baum der Mysterien", "sylvan_protecteur_de_la_verdure": "Sylvan, Beschützer des Grüns", "dragosaure_celeste": "Himmlischer Dragosaurier", "hibernatus": "Hibernatus", "lums": "Lums", "le_transporteur_sauvage": "Der wilde Transporteur"};
const baseCatalog=JSON.parse($('catalogData').textContent);let catalog=baseCatalog, byId=new Map();const elementsDE={fire:'Feuer',water:'Wasser',nature:'Natur',earth:'Erde',light:'Licht',shadow:'Schatten',divine:'Äther'};const rarityDE={common:'Gewöhnlich',rare:'Selten',epic:'Episch',legendary:'Legendär',divine:'Göttlich'};
function setCatalog(c){if(!Array.isArray(c?.cards)||(!c.cards.length&&c!==baseCatalog)||!c.cards.every(x=>cardId(x.id)&&typeof x.name==='string'))throw Error('Ungültiger Kartenkatalog');catalog=c;byId=new Map(c.cards.map(x=>[x.id.toLowerCase(),x]));}setCatalog(baseCatalog);
function catalogName(id){const c=byId.get(id);return c?(catalog.language==='de'?c.name:aliases[c.slug]||c.name):''}
const known={};
function talentName(id,slot){return slot===0?'Talentlos':byId.get(id)?.talents?.find(t=>t.slot===slot)?.name||'Talent '+slot}
function detail(c){const d=el('details'),s=el('summary','Fähigkeiten & Talente');d.append(s);for(const a of list(c.abilities))d.append(el('p',`${a.name} · CD ${a.cooldown} · Präzision ${a.precision}% · Krit ${a.critChance}% ×${a.critMultiplier}: ${a.effect}`));for(const a of list(c.skills))d.append(el('p',`${a.name||a.title||a.id}: ${a.effect||a.description||''}`));for(const a of list(c.talents))d.append(el('p',`Talent ${a.slot}: ${a.name} — ${a.effect}`));d.append(el('p','Resistenzen: '+Object.entries(c.resistances||{}).map(([e,v])=>`${elementsDE[e]||e} ${v}%`).join(' · ')));return d;}
let data=null,names={...known},tab='Übersicht',query='',only='all';
function name(id){return names[id]||catalogName(id)||('Unbekannt · '+id.slice(0,8));}function pct(w,l){return w+l?((100*w/(w+l)).toFixed(1).replace('.',','))+' %':'–'}function date(s){return s?new Date(s).toLocaleString('de-CH'): '–'}function stat(v,t){const n=el('div',undefined,'metric');n.append(el('b',v),el('span',t));return n}function table(headers,rows){const wrap=el('div',undefined,'scroll'),t=el('table'),head=el('thead'),tr=el('tr');headers.forEach(h=>tr.append(el('th',h)));head.append(tr);t.append(head);const body=el('tbody');for(const r of rows){const tr=el('tr');for(const v of r){const td=el('td');if(v instanceof Node)td.append(v);else td.textContent=String(v??'–');tr.append(td)}body.append(tr)}t.append(body);wrap.append(t);return wrap}
const ELS=['fire','water','nature','earth','light','shadow'];
const zeros=()=>Object.fromEntries(ELS.map(e=>[e,0]));
const mean=a=>(num(a.min)+num(a.max))/2;
const heartMap={CoeurFeu_C:'fire',CoeurEau_C:'water',CoeurNature_C:'nature',CoeurTerre_C:'earth',CoeurLumiere_C:'light',CoeurOmbre_C:'shadow'};
function optimizerProfiles(c,owned){
 const slots=[...new Set([0,...owned.talents])];
 return slots.map(slot=>{
  const t=list(c.talents).find(t=>t.slot===slot), gen=zeros(), start=zeros(), hit=zeros(), healHit=zeros();
  let damage=0,heal=0,control=0,income=num(c.spamton),hp=num(c.hp),res=Object.values(c.resistances||{}),effHp=hp/Math.max(.25,1-(res.length?res.reduce((a,b)=>a+b,0)/res.length:0)/100),vamp=0,aoe=0;
  const skills=list(c.skills);const skillIds=skills.map(s=>s.id); if(t?.grantsSkill)skillIds.push(t.grantsSkill);
  for(const id of skillIds){if(heartMap[id])gen[heartMap[id]]+=1;if(id==='Spamland_C')income+=4;if(id==='Primitive heal_C')heal+=hp*.04;if(id==='Aoe_C')aoe=.2;if(id==='Aoe_R')aoe=.4;if(id==='Aoe_E')aoe=.8;if(id==='Life Steal_E')vamp=.75;if(id==='Life Steal_R')vamp=.5;if(id==='Taunt_R')control+=.4;if(id==='Tenacite_C')effHp+=80;}
  if(t?.id==='Resilience'||/Resilienz/i.test(t?.name||''))effHp*=1.13;
  for(const a of list(t?.actions))if(a.effect==='AddAllPlayerAttack'&&ELS.includes(a.element))start[a.element]+=mean(a);
  const abilities=list(c.abilities), scale=Math.max(1,abilities.reduce((s,a)=>s+1/Math.max(1,num(a.cooldown)),0));
  for(const a of abilities){const rate=(1/Math.max(1,num(a.cooldown)))/scale, p=num(a.precision)/100, crit=1+num(a.critChance)/100*(Math.max(1,num(a.critMultiplier))-1), choice=/\bWahl\b|\bChoice\b/i.test(a.effect), acts=list(a.actions), branches=choice?[...new Set(acts.filter(x=>x.chain>0).map(x=>x.chain))]:[], branchFactor=x=>choice&&x.chain>0?1/Math.max(1,branches.length):1;
   for(const x of acts){const q=rate*p*branchFactor(x), v=mean(x), all=/auf alle gegnerischen Karten|all enemy cards/i.test(a.effect)||x.effect==='DamageAll', n=all?4:1+aoe*1.5;
    if(x.kind==='damage'&&x.effect!=='DamageCasterSpamton'){damage+=v*q*crit*n;if(ELS.includes(x.element))hit[x.element]+=q*crit*n;}
    if(x.kind==='heal'){const k=x.effect==='healAllPlayerCard'?4:1;heal+=v*q*crit*k;if(ELS.includes(x.element))healHit[x.element]+=q*crit*k;}
    if(x.effect==='AddAllPlayerAttack'&&ELS.includes(x.element))gen[x.element]+=v*q;
    if(x.effect==='AddAllPlayerAttackRandomTeam')for(const e of ELS)gen[e]+=v*q/6;
    if(x.effect==='AddSpamtonGenerationCaster')income+=v*q*3;
   }
   if(/Einfrieren|Ewigkeit|Provokation|Freeze|Taunt|Eternity/i.test(a.effect))control+=rate*p;
   if(/Vampirismus|Vampirism/i.test(a.effect))vamp=Math.max(vamp,.5);
  }
  heal+=damage*vamp;
  // Separate targeted farming estimate, assumes one action per card per own turn, no death or Tox purchases.
  const farm=zeros();for(const e of ELS){const turns=12, ready=abilities.map(()=>0);let total=start[e]+gen[e]*0;for(let turn=0;turn<turns;turn++){let best=-1,bestValue=0,bestRate=0;for(let i=0;i<abilities.length;i++){const a=abilities[i];if(ready[i]>turn)continue;const acts=list(a.actions);let v=acts.reduce((s,x)=>s+(x.effect==='AddAllPlayerAttack'&&x.element===e?mean(x):x.effect==='AddAllPlayerAttackRandomTeam'?mean(x)/6:0),0)*num(a.precision)/100;const vr=v/Math.max(1,num(a.cooldown));if(v>0&&(vr>bestRate||vr===bestRate&&v>bestValue)){best=i;bestValue=v;bestRate=vr;}}if(best>=0){total+=bestValue;ready[best]=turn+Math.max(1,num(abilities[best].cooldown));}if(skillIds.some(id=>heartMap[id]===e))total+=1;}farm[e]=total;}
  return {id:c.id,slot,hp,effHp,damage,heal,control,income,gen,start,hit,healHit,farm};
 });
}
function rankDecks(mode){const pool=data.cards.filter(k=>byId.has(k.id)).map(k=>optimizerProfiles(byId.get(k.id),k));const results=[];let combinations=0,variants=0;const modeElement=ELS.includes(mode);function score(p){let damage=0,heal=0,effHp=0,income=0,control=0,synergy=0,farm=0;const g=zeros(),st=zeros(),h=zeros(),hh=zeros();for(const x of p){damage+=x.damage;heal+=x.heal;effHp+=x.effHp;income+=x.income;control+=x.control;if(modeElement)farm+=x.farm[mode];for(const e of ELS){g[e]+=x.gen[e];st[e]+=x.start[e];h[e]+=x.hit[e];hh[e]+=x.healHit[e];}}for(const e of ELS)synergy+=(g[e]*5+st[e])*(h[e]+.5*hh[e]);const base=damage+heal*.5+effHp/100+income*1.3+control*6+synergy;return {p:[...p],score:modeElement?farm:mode==='economy'?income:base,base,damage,heal,effHp,income,control,synergy,farm};}
 function visit(indices,at,p,best){if(at===4){variants++;const r=score(p);if(!best.r||r.score>best.r.score||r.score===best.r.score&&r.base>best.r.base)best.r=r;return;}for(const x of pool[indices[at]]){p.push(x);visit(indices,at+1,p,best);p.pop();}}
 for(let a=0;a<pool.length-3;a++)for(let b=a+1;b<pool.length-2;b++)for(let c=b+1;c<pool.length-1;c++)for(let d=c+1;d<pool.length;d++){combinations++;const best={};visit([a,b,c,d],0,[],best);results.push(best.r);}
 results.sort((a,b)=>b.score-a.score||b.base-a.base);return {results:results.slice(0,10),combinations,variants};}
function renderOptimizer(c){const controls=el('div',undefined,'row'),mode=el('select'),go=el('button','Decks berechnen','primary'),out=el('div');for(const [k,v] of [['balanced','Kampf – ausgewogen (experimentell)'],...ELS.map(e=>[e,'Mission: '+elementsDE[e]]),['economy','Spamton-Einkommen (Schätzung)']]){const o=el('option',v);o.value=k;mode.append(o);}controls.append(mode,go);c.append(el('p','Nur eigene Karten und bereits freigeschaltete Talente. Vier verschiedene Karten; keine Aussage zur tatsächlichen Winrate.'),controls,out);go.onclick=()=>{try{const n=data.cards.filter(k=>byId.has(k.id)).length;if(n>45){out.replaceChildren(el('p','Diese lokale Beta ist auf 45 erkannte Karten begrenzt. Grössere Sammlungen benötigen einen schnelleren Suchalgorithmus.'));return;}const r=rankDecks(mode.value);out.replaceChildren(el('p',`${r.combinations.toLocaleString('de-CH')} Deckkombinationen · ${r.variants.toLocaleString('de-CH')} Talentvarianten · Top ${r.results.length}`));const fmt=x=>x.toFixed(1);out.append(table(['Rang','Karten & Talente',ELS.includes(mode.value)?'Bonus / 12 Züge (Modell)':mode.value==='economy'?'Spamtons / Zug (Modell)':'Modellpunkte','Basis-LP','Synergie','Schaden / Zug','Heilung / Zug'],r.results.map((v,i)=>{const box=el('div');v.p.forEach(x=>box.append(el('div',name(x.id)+' · '+talentName(x.id,x.slot))));return [i+1,box,fmt(v.score),v.p.reduce((s,x)=>s+x.hp,0),fmt(v.synergy),fmt(v.damage),fmt(v.heal)]})));}catch(e){out.replaceChildren(el('p','Berechnung fehlgeschlagen: '+e.message));}};const explain=el('details');explain.append(el('summary','Modellannahmen und Grenzen'),el('p','Kampfwert = modellierter Schaden/Zug + 0,5 × Heilung/Zug + effektive LP / 100 + 1,3 × Einkommen + 6 × Kontrollwert + Elementsynergie. Elementsynergie nutzt passende Schadens-/Heiltreffer und Elementproduktion über fünf Züge. Gewichte sind bewusst heuristisch.'),el('p','Abklingzeiten, Trefferchance, Kritmultiplikator, ausgewählte passive Effekte und Flächen-/Mehrfachtreffer werden näherungsweise berücksichtigt. Wahlfähigkeiten werden gemittelt. Für Missionsboni werden 12 eigene Züge mit einer Aktion je Karte, bekannten Startboni, Herz-Passiven und zufälligen Boni (gleichverteilt über sechs Elemente) modelliert. Keine Modellierung von Boxsack, Tox-Käufen, Echo, Kampfende, Gegnerreaktionen, exakten Zielpositionen, allen Talenten oder dynamischen Spezialeffekten. Spamton-Modell berücksichtigt Spamland und angenäherte Erzeugungssteigerung, nicht die tatsächlichen Ausgaben.'),el('p','Dies ist ein Screening, keine vollständige Kampfsimulation. Die tatsächliche Missionserfüllung und Rangfolge müssen im Spiel überprüft werden. Die Zahlen sind keine Winrate und keine garantierten Spielwerte.'));c.append(explain);}


// Dashboard helpers: purely descriptive statistics, no modelled win probabilities.
function dashboardCounts(d,ids){const owned=new Set(d.cards.map(c=>c.id)),recognized=[...owned].filter(id=>ids.has(id)).length,total=ids.size;const wins=d.matches.filter(m=>m.result==='Sieg').length,losses=d.matches.filter(m=>m.result==='Niederlage').length;return {owned:owned.size,recognized,total,missing:total?total-recognized:null,coverage:total?recognized/total:null,wins,losses,draws:d.matches.filter(m=>m.result==='Unentschieden').length,open:d.missions.filter(m=>!m.done).length};}
function winSeries(matches){let w=0,l=0;return [...matches].filter(m=>m.date&&Number.isFinite(Date.parse(m.date))&&['Sieg','Niederlage'].includes(m.result)).sort((a,b)=>Date.parse(a.date)-Date.parse(b.date)||a.id.localeCompare(b.id,undefined,{numeric:true})).map(m=>{if(m.result==='Sieg')w++;else l++;return {date:m.date,rate:100*w/(w+l),n:w+l}});}
const ELEMENT_COLORS={fire:'#f09a77',water:'#7ebcf2',nature:'#83ce9b',earth:'#d9b279',light:'#f2da89',shadow:'#bc9ce9',divine:'#b4e4e9'};
const ELEMENT_SYMBOLS={fire:'♨',water:'≈',nature:'✿',earth:'◆',light:'☀',shadow:'☾',divine:'✧'};
function go(t){tab=t;query='';only='all';render();}
function marked(k){const c=byId.get(k.id),n=el('span',ELEMENT_SYMBOLS[c?.element]||'?', 'element-mark');n.style.setProperty('--element',ELEMENT_COLORS[c?.element]||'#777b91');n.title=elementsDE[c?.element]||'Unbekannt';return n;}
function accent(n,id){n.style.setProperty('--element',ELEMENT_COLORS[byId.get(id)?.element]||'#777b91');}
function infoBlock(title){const n=el('section',undefined,'dash-block');n.append(el('h3',title));return n;}
function progress(v,color){const b=el('div',undefined,'bar'),p=el('div');p.style.width=Math.max(0,Math.min(100,v))+'%';if(color)p.style.background=color;b.append(p);return b;}
function jump(label,t){const b=el('button',label);b.onclick=()=>go(t);return b;}
function lineChart(points){const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 440 158');svg.setAttribute('class','spark');svg.setAttribute('role','img');svg.setAttribute('aria-label','Kumulierte Winrate der archivierten entschiedenen Spiele');
 const make=(tag,attrs,txt)=>{const n=document.createElementNS(svg.namespaceURI,tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);if(txt!==undefined)n.textContent=txt;svg.append(n);return n;};
 const x=i=>34+392*i/Math.max(1,points.length-1),y=v=>12+116*(1-v/100);
 for(const v of [0,50,100]){make('line',{x1:34,x2:426,y1:y(v),y2:y(v),stroke:'#34394d','stroke-dasharray':'3 4'});make('text',{x:0,y:y(v)+4},v+'%');}
 if(points.length){const p=points.map((v,i)=>x(i)+','+y(v.rate)).join(' ');if(points.length>1)make('polyline',{points:p,fill:'none',stroke:'#c5a7ff','stroke-width':2.5,'stroke-linejoin':'round'});const last=points[points.length-1];make('circle',{cx:x(points.length-1),cy:y(last.rate),r:4,fill:'#c5a7ff'});make('text',{x:34,y:149},'Spiel 1');if(points.length>1)make('text',{x:426,y:149,'text-anchor':'end'},'Spiel '+last.n);}
 return svg;}
function renderOverview(c){const a=dashboardCounts(data,new Set(byId.keys()));c.append(el('p','Dein Spielstand, lokale Historie und Sammlungsfortschritt auf einen Blick.'));
 const grid=el('div',undefined,'dash-grid'),collection=infoBlock('Sammlungsfortschritt'),trend=infoBlock('Winrate im Matcharchiv');
 if(a.total){collection.append(el('div',(100*a.coverage).toFixed(1).replace('.',',')+' %','dash-value'),el('p',a.recognized+' von '+a.total+' Katalogkarten · '+a.missing+' fehlen'),progress(100*a.coverage));if(a.owned!==a.recognized)collection.append(el('p',(a.owned-a.recognized)+' eigene Karten nicht im geladenen Katalog erkannt.'));}
 else collection.append(el('p','Katalog fehlt. Bitte deutsche Katalogdatei importieren.','notice'));
 for(const [key,label] of Object.entries(elementsDE)){const n=data.cards.filter(k=>byId.get(k.id)?.element===key).length;if(!a.total)break;const row=el('div',undefined,'element-row');row.append(el('span',label),progress(100*n/Math.max(1,a.owned),ELEMENT_COLORS[key]),el('span',n));collection.append(row);}
 const series=winSeries(data.matches);trend.append(el('div',pct(a.wins,a.losses),'dash-value'),el('p',a.wins+' Siege · '+a.losses+' Niederlagen · '+a.draws+' Unentschieden'));if(series.length)trend.append(lineChart(series));else trend.append(el('p','Noch keine datierten entschiedenen Matches.','notice'));trend.append(el('p','Kumulierte Winrate der datierten Siege/Niederlagen; keine Prognose. Kontostatistik oben kann mehr Spiele enthalten.'));
 grid.append(collection,trend);
 const recent=infoBlock('Letzte Kämpfe'),missions=infoBlock('Missionen & nächste Schritte');
 const ms=[...data.matches].sort((a,b)=>b.date.localeCompare(a.date)||b.id.localeCompare(a.id,undefined,{numeric:true})).slice(0,8),chips=el('div',undefined,'match-chips');for(const m of [...ms].reverse()){const chip=el('span',m.result==='Sieg'?'S':m.result==='Niederlage'?'N':m.result==='Unentschieden'?'U':'?', 'match-chip '+(m.result==='Sieg'?'win':m.result==='Niederlage'?'loss':''));chip.title=date(m.date)+' · '+m.result;chips.append(chip);}recent.append(chips);if(ms.length)recent.append(table(['Datum','Modus','Ergebnis'],ms.slice(0,5).map(m=>[date(m.date),m.bot===true?'Bot':m.mode,el('span',m.result,m.result==='Sieg'?'win':m.result==='Niederlage'?'loss':'')])));else recent.append(el('p','Noch keine archivierten Kämpfe.'));
 missions.append(el('div',a.open+' offen','dash-value'),el('p',data.missions.length-a.open+' von '+data.missions.length+' erledigt'));if(data.missions.length)missions.append(progress(100*(data.missions.length-a.open)/data.missions.length));missions.append(el('p','Missionsdetails hängen vom Export ab. Deck-Empfehlungen sind aktuell heuristisch.'));
 grid.append(recent,missions);c.append(grid);const actions=el('div',undefined,'dash-actions');actions.append(jump('Sammlung ansehen','Sammlung'),jump('Meine Decks vergleichen','Decks'),jump('Decks berechnen (Beta)','Optimierer'),jump('Matcharchiv ansehen','Matches'),jump('Missionen prüfen','Missionen'),jump('Katalog / Backups','Einstellungen'));c.append(actions);}
let collectionView='grid',collectionSort='name',ownership='all';
function renderCollection(c,isOwned){const own=new Map(data.cards.map(k=>[k.id,k])), controls=el('div',undefined,'row collection-toolbar'),search=el('input');search.id='search';search.placeholder='Name, Element oder Fähigkeit suchen';search.value=query;search.setAttribute('aria-label','Karten suchen');
 const f=el('select');f.setAttribute('aria-label','Elementfilter');for(const [v,l] of [['all','Alle Elemente'],...Object.entries(elementsDE),...(isOwned?[['talents','Zusätzliche Talente']]:[])]){const o=el('option',l);o.value=v;f.append(o);}if(![...f.options].some(o=>o.value===only))only='all';f.value=only;
 const sort=el('select');sort.setAttribute('aria-label','Sortierung');for(const [v,l] of [['name','Name A–Z'],['hp','LP ↓'],['income','Einkommen ↓'],['games','Spiele ↓'],['wins','Siege ↓']]){const o=el('option',l);o.value=v;sort.append(o);}sort.value=collectionSort;
 const ownFilter=el('select');ownFilter.setAttribute('aria-label','Kartenbesitz');for(const [v,l] of [['all','Alle Karten'],['owned','Im Besitz'],['missing','Fehlende Karten']]){const o=el('option',l);o.value=v;ownFilter.append(o);}ownFilter.value=ownership;
 const results=el('div'),views=el('div',undefined,'view-buttons'),gridBtn=el('button','Raster'),tableBtn=el('button','Tabelle');views.append(gridBtn,tableBtn);controls.append(search,f,sort);if(!isOwned)controls.append(ownFilter);controls.append(views);
 c.append(el('p','Katalog v'+catalog.version+' · '+catalog.language.toUpperCase()+' · '+byId.size+' Karten · '+data.cards.filter(k=>byId.has(k.id)).length+'/'+data.cards.length+' eigene erkannt.'),controls,results);
 if(!byId.size)c.append(el('p','Katalog noch nicht geladen. Unter Einstellungen importieren.','notice'),jump('Einstellungen öffnen','Einstellungen'));
 function tile(k){const x=byId.get(k.id)||{},owned=own.has(k.id),n=el('article',undefined,'card-tile'+(owned?'':' not-owned'));accent(n,k.id);const top=el('div',undefined,'card-type');top.append(marked(k),el('span',(elementsDE[x.element]||'Unbekannt')+' · '+(rarityDE[x.rarity]||'–')));n.append(top,el('h3',name(k.id)));if(!isOwned)n.append(el('p',owned?'Im Besitz':'Nicht im Besitz'));const stats=el('div',undefined,'card-numbers');for(const [v,l] of [[x.hp??'–','LP'],[x.spamton??'–','Einkommen']]){const cell=el('span',l);cell.prepend(el('b',v));stats.append(cell);}n.append(stats,el('p','Talente: '+(k.talents.map(t=>talentName(k.id,t)).join(', ')||'–')));if(owned)n.append(el('p',k.games+' Spiele · '+k.wins+' Siege · '+pct(k.wins,Math.max(0,k.games-k.wins))));n.append(detail(x));return n;}
 function fill(){gridBtn.classList.toggle('active',collectionView==='grid');tableBtn.classList.toggle('active',collectionView==='table');gridBtn.setAttribute('aria-pressed',String(collectionView==='grid'));tableBtn.setAttribute('aria-pressed',String(collectionView==='table'));
 const source=isOwned?data.cards:[...byId.keys()].map(id=>own.get(id)||{id,talents:[],games:0,wins:0});const rows=source.filter(k=>{const x=byId.get(k.id)||{};return [name(k.id),x.name,k.id,elementsDE[x.element],...list(x.abilities).map(a=>a.name+' '+a.effect)].join(' ').toLowerCase().includes(query.toLowerCase())&&(only==='all'||(only==='talents'?k.talents.some(t=>t!==0):x.element===only))&&(isOwned||ownership==='all'||(ownership==='owned')===own.has(k.id));});
 const value=k=>collectionSort==='hp'?(byId.get(k.id)?.hp||0):collectionSort==='income'?(byId.get(k.id)?.spamton||0):collectionSort==='games'?k.games:collectionSort==='wins'?k.wins:0;rows.sort((a,b)=>value(b)-value(a)||name(a.id).localeCompare(name(b.id),'de'));
 results.replaceChildren(el('p',rows.length+' Karten'));if(collectionView==='grid'){const wrap=el('div',undefined,'tile-grid');wrap.append(...rows.map(tile));results.append(wrap);}else results.append(table(['Karte','Element / Seltenheit','LP / Einkommen','Talente','Spiele / Siege','Details'],rows.map(k=>{const x=byId.get(k.id)||{};return [name(k.id)+(!isOwned?(own.has(k.id)?' · Im Besitz':' · Fehlt'):''),(elementsDE[x.element]||'–')+' / '+(rarityDE[x.rarity]||'–'),(x.hp??'–')+' / '+(x.spamton??'–'),k.talents.map(t=>talentName(k.id,t)).join(', ')||'–',k.games+' / '+k.wins,detail(x)];})));if(!rows.length)results.append(el('p','Keine Karten für diese Filter.','notice'));}
 search.oninput=()=>{query=search.value;fill()};f.onchange=()=>{only=f.value;fill()};sort.onchange=()=>{collectionSort=sort.value;fill()};ownFilter.onchange=()=>{ownership=ownFilter.value;fill()};gridBtn.onclick=()=>{collectionView='grid';fill()};tableBtn.onclick=()=>{collectionView='table';fill()};fill();}
function renderDecks(c){c.append(el('p','Gespeicherte Decks · Positionen wie im Export · Winrates aus dem lokalen Archiv.'));const wrap=el('div',undefined,'deck-grid');
 for(const deck of data.decks){const block=el('article',undefined,'deck'),slots=el('div',undefined,'deck-slots');block.append(el('h3',deck.name||'Deck'));for(const [i,k] of deck.cards.entries()){const x=byId.get(k.id),slot=el('div',undefined,'deck-slot');accent(slot,k.id);slot.append(el('small','POSITION '+(i+1)),el('div'),marked(k),el('h4',name(k.id)),el('p',talentName(k.id,k.talent)),el('p',(x?.hp??'–')+' LP · '+(x?.spamton??'–')+' Einkommen'));slots.append(slot);}block.append(slots);
 const key=deck.cards.map(k=>k.id).sort().join('|'),ms=data.matches.filter(m=>m.cards.map(k=>k.id).sort().join('|')===key),w=ms.filter(m=>m.result==='Sieg').length,l=ms.filter(m=>m.result==='Niederlage').length,meta=el('div',undefined,'deck-meta');const known=deck.cards.every(k=>byId.has(k.id));meta.append(el('span','LP: '+(known?deck.cards.reduce((a,k)=>a+(byId.get(k.id)?.hp||0),0):'–')),el('span','Grundeinkommen: '+(known?deck.cards.reduce((a,k)=>a+(byId.get(k.id)?.spamton||0),0):'–')),el('b',w+' S / '+l+' N · '+pct(w,l)));block.append(meta,el('p','Alle Modi · ohne Positions- und Talentvergleich · '+ms.length+' archivierte Matches.'));wrap.append(block);}
 c.append(wrap);if(!data.decks.length)c.append(el('p','Keine gespeicherten Decks im Export.','notice'));c.append(jump('Deck-Optimierer öffnen','Optimierer'));}
function renderSettings(c){c.append(el('p','Katalog, Synchronisierung, lokale Daten und Backups.'));const a=infoBlock('Kartenkatalog');a.append(el('p','Version '+catalog.version+' · '+byId.size+' Karten · '+catalog.language.toUpperCase()),el('p','Letzte erfolgreiche Online-Prüfung: '+date(localStorage.getItem(KEY+'.catalogChecked')||'')),el('p','Quelle: '+(localStorage.getItem(KEY+'.catalogSource')||'Noch nicht eingerichtet')),el('p','Der öffentliche Abruf erfolgt nur auf Klick. Kein automatischer Kontoexport.'));const actions=el('div',undefined,'dash-actions');for(const [label,id] of [['Katalogdatei importieren','catalogImport'],['Online-Katalog prüfen','catalogCheck'],['Katalogquelle ändern','catalogSource']]){const b=el('button',label);b.onclick=()=>$ (id).click();actions.append(b);}a.append(actions);const b=infoBlock('Speicher & Archiv');b.append(el('p',data.matches.length+' archivierte Matches · IndexedDB im Browser.'),el('p','Die Website und das Addon haben getrennte Speicher. Das Backup ist privat zu halten.'),el('p','Die Domain ist von TradingDesk getrennt.'));c.append(a,b);}
// End dashboard helpers.

function render(){if(!data){$('app').hidden=true;return}$('app').hidden=false;const s=data.summary;const extras=data.cards.reduce((a,c)=>a+c.talents.filter(t=>t!==0).length,0);$('metrics').hidden=tab!=='Übersicht';$('metrics').replaceChildren(stat(data.cards.length,'Karten'),stat(extras,'Zusätzliche Talente'),stat(data.decks.length,'Decks'),stat(pct(s.wins,s.losses),'Winrate gesamt'),stat(pct(s.rankedWins,s.rankedLosses),'Ranked-Winrate'),stat(s.crystals,'Kristalle'),stat(s.spam,'Spam'),stat(s.level,'Level'),stat(data.matches.length,'Archivierte Matches'));$('exportPanel').hidden=tab!=='Einstellungen';const nav=[['Übersicht','◈','Übersicht'],['Sammlung','▦','Sammlung'],['Decks','▤','Meine Decks'],['Optimierer','✧','Optimierer'],['Matches','↗','Matchanalyse'],['Missionen','◎','Missionen'],['Katalog','▥','SpamDex'],['Einstellungen','⚙','Einstellungen']];$('nav').replaceChildren(...nav.map(([t,icon,label])=>{const b=el('button',undefined,t===tab?'active':'');b.append(el('span',icon,'nav-icon'),el('span',label));if(t===tab)b.setAttribute('aria-current','page');b.onclick=()=>go(t);return b}));const c=$('content');c.replaceChildren(el('h2',nav.find(x=>x[0]===tab)?.[2]||tab));if(tab==='Übersicht'){renderOverview(c)}else if(tab==='Einstellungen'){renderSettings(c)}else if(tab==='Optimierer'){renderOptimizer(c)}else if(tab==='Sammlung'||tab==='Katalog'){renderCollection(c,tab==='Sammlung')}else if(tab==='Decks'){renderDecks(c)}else if(tab==='Matches'){const filter=el('select');[['all','Alle'],['Ranked','Ranked'],['human','Nur bestätigte menschliche Gegner'],['bot','Bots']].forEach(([v,t])=>{const o=el('option',t);o.value=v;filter.append(o)});const results=el('div'),more=el('button','Weitere 50 Matches');let limit=50;c.append(filter,el('p','Lokales Matcharchiv aus allen verfügbaren Exporten. Gesamtwinrate oben stammt separat vom Spielkonto. Unbekannte Werte bleiben offen.'),results);function fill(){const ms=data.matches.filter(m=>filter.value==='all'||filter.value===m.mode||(filter.value==='human'&&m.bot===false)||(filter.value==='bot'&&m.bot===true));const w=ms.filter(m=>m.result==='Sieg').length,l=ms.filter(m=>m.result==='Niederlage').length;results.replaceChildren(el('p',`${ms.length} Matches · ${w} Siege · ${l} Niederlagen · ${pct(w,l)}`),table(['Datum','Modus','Resultat','Züge','Mein Deck / Gegner','Schaden','Heilung','Kills'],ms.slice(0,limit).map(m=>{const dt=el('details'),sm=el('summary',m.cards.map(k=>name(k.id)).join(' · '));dt.append(sm,el('p','Gegner: '+m.opponent.map(k=>name(k.id)).join(' · ')),table(['Karte','Schaden','Heilung','Kills'],m.cards.map(k=>[name(k.id),k.damage??'–',k.heal??'–',k.kills??'–'])));return [date(m.date),m.bot===true?'Bot':m.mode,el('span',m.result,m.result==='Sieg'?'win':m.result==='Niederlage'?'loss':''),m.turns,dt,...['damage','heal','kills'].map(k=>totalMetric(m.cards,k))]})));more.hidden=ms.length<=limit;results.append(more)}more.onclick=()=>{limit+=50;fill()};filter.onchange=()=>{limit=50;fill()};fill();}else{for(const type of [...new Set(data.missions.map(m=>m.type))]){const ms=data.missions.filter(m=>m.type===type),n=ms.filter(m=>m.done).length;const block=el('div',undefined,'deck');block.append(el('h3',type+' · '+n+'/'+ms.length));const bar=el('div',undefined,'bar'),p=el('div');p.style.width=(100*n/ms.length)+'%';bar.append(p);block.append(bar,table(['Missions-ID','Fortschritt','Status','Ende'],ms.map(m=>[m.id.slice(0,8),m.progress,m.done?'Erledigt':'Offen',date(m.end)])));c.append(block)}c.append(el('p','Der Export enthält Missions-IDs, aber keine lesbaren Titel oder Zielwerte.'))}}
function download(n,content,type){const u=URL.createObjectURL(new Blob([content],{type})),a=el('a');a.href=u;a.download=n;a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)}function csv(rows){return '\ufeff'+rows.map(r=>r.map(v=>{let s=String(v??'');if(/^[=+\-@\t\r]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"'}).join(';')).join('\r\n')}
$('import').onclick=()=>$('file').click();$('file').onchange=async()=>{try{const f=$('file').files[0];if(!f)return;if(f.size>50*1024*1024)throw Error('Datei zu gross (max. 50 MB).');const raw=JSON.parse((await f.text()).replace(/^\ufeff/,''));const r=await acceptExport(raw);render();$('status').textContent=`Import erfolgreich: ${data.cards.length} Karten, ${data.decks.length} Decks, ${data.matches.length} archivierte Matches (+${r.added}). Stand: ${date(data.generatedAt)}`;}catch(e){$('status').textContent='Import fehlgeschlagen: '+e.message}finally{$('file').value=''}};
$('reset').onclick=async()=>{if(!confirm('Alle lokalen SPAM-Daten inklusive Matcharchiv unwiderruflich löschen? Vorher Archiv-Backup erstellen.'))return;try{await archiveChange(()=>null);for(const k of [KEY,KEY+'.catalog',KEY+'.catalogSource',KEY+'.catalogChecked',KEY+'.lastSync','spam.desk.v02','spam.desk.v03','spam.desk.v03.catalog'])localStorage.removeItem(k);data=null;accountFingerprint='';names={...known};setCatalog(baseCatalog);render();showLastSync();$('status').textContent='Lokale Daten gelöscht.'}catch(e){$('status').textContent='Löschen fehlgeschlagen: '+e.message}};
$('csv').onclick=()=>download('SPAM-Sammlung.csv',csv([['Karten-ID','Name','Element','Seltenheit','LP','Spamtons','Talent-Indizes','Talente','Spiele','Siege','Elementarfragmente'],...data.cards.map(k=>[k.id,name(k.id),byId.get(k.id)?.element,byId.get(k.id)?.rarity,byId.get(k.id)?.hp,byId.get(k.id)?.spamton,k.talents.join(','),k.talents.map(t=>talentName(k.id,t)).join(' | '),k.games,k.wins,k.fragments])]),'text/csv;charset=utf-8');$('matchcsv').onclick=()=>download('SPAM-Matches.csv',csv([['Datum','Modus','Bot','Ergebnis','Zuege','Mein Deck','Gegnerdeck','Schaden','Heilung','Kills'],...data.matches.map(m=>[m.date,m.mode,m.bot,m.result,m.turns,m.cards.map(k=>name(k.id)).join(' | '),m.opponent.map(k=>name(k.id)).join(' | '),...['damage','heal','kills'].map(k=>totalMetric(m.cards,k))])]),'text/csv;charset=utf-8');$('safejson').onclick=()=>download('SPAM-Analyse.json',JSON.stringify({...data,matches:data.matches.map(({id,...m})=>m),names:Object.fromEntries([...new Set([...data.cards.map(k=>k.id),...data.matches.flatMap(m=>[...m.cards,...m.opponent].map(k=>k.id))])].map(k=>[k,name(k)]))},null,2),'application/json');
$('catalogImport').onclick=()=>$('catalogFile').click();$('catalogFile').onchange=async()=>{try{const f=$('catalogFile').files[0];if(!f)return;if(f.size>20*1024*1024)throw Error('Katalog zu gross');const next=JSON.parse((await f.text()).replace(/^\ufeff/,''));setCatalog(next);try{localStorage.setItem(KEY+'.catalog',JSON.stringify(next))}catch{}render();$('status').textContent='Katalog geladen: '+catalog.version+' / '+catalog.language+' · '+byId.size+' Karten';}catch(e){$('status').textContent='Katalogfehler: '+e.message}finally{$('catalogFile').value=''}};try{const c=JSON.parse(localStorage.getItem(KEY+'.catalog'));if(c)setCatalog(c)}catch{};



// No independent API request. Observe only the official export explicitly initiated by the user.
const accountURL='https://spamgame.com/mon-compte';

const isWeb=location.protocol==='https:';
let bridgePending=null;
async function acceptSnapshot(s){
 if(!/^[a-f0-9]{64}$/.test(s?.accountFingerprint||'')||s.data?.version!==2||!Array.isArray(s.data.cards)||!Array.isArray(s.data.matches)||!Array.isArray(s.data.decks)||!Array.isArray(s.data.missions)||!s.data.summary)throw Error('Ungültige Addon-Antwort');
 const next=s.data,fp=s.accountFingerprint;
 let added=0;
 const saved=await archiveChange(old=>{
  if(old?.accountFingerprint&&old.accountFingerprint!==fp)throw Error('Anderes SPAM-Konto. Vor dem Wechsel Website-Backup erstellen und lokale Website-Daten löschen.');
  const previous=old?.data,merged=mergeMatches(previous?.matches,next.matches);
  added=merged.length-(previous?.matches?.length||0);
  const latest=previous?.generatedAt&&next.generatedAt&&Date.parse(previous.generatedAt)>Date.parse(next.generatedAt)?previous:next;
  return {data:{...latest,matches:merged},accountFingerprint:fp};
 });
 data=saved.data;accountFingerprint=fp;return added;
}
function webSync(auto){
 if(bridgePending)return;
 const controls=['sync','syncManual','import','reset','archiveRestore'].map($);
 controls.forEach(b=>b.disabled=true);
 $('status').textContent=auto?'Warte auf SPAM Sync Addon …':'Warte auf Addon. Danach auf der SPAM-Kontoseite Export anklicken.';
 const finish=()=>{if(!bridgePending)return;clearTimeout(bridgePending.timeout);clearTimeout(bridgePending.detect);bridgePending=null;controls.forEach(b=>b.disabled=false)};
 bridgePending={finish,detect:setTimeout(()=>{$('status').textContent='Kein Addon erkannt. SPAM Sync 2.0.1 im bisherigen Ordner installieren, neu laden und diese Seite aktualisieren.';finish()},3000),timeout:setTimeout(()=>{$('status').textContent='Zeitüberschreitung. Bitte erneut versuchen.';finish()},150000)};
}
window.addEventListener('message',async e=>{
 if(!isWeb||e.source!==window||e.origin!==location.origin||e.data?.source!=='spam-sync-v2'||!bridgePending)return;
 const p=bridgePending;
 if(e.data.type==='started'){clearTimeout(p.detect);return}
 if(e.data.type!=='result')return;
 clearTimeout(p.detect);
 try{const r=e.data.result;if(!r?.ok)throw Error(r?.error||'Addon nicht erreichbar');
  const added=await acceptSnapshot(r.snapshot);
  localStorage.setItem(lastSyncKey,r.stamp||new Date().toISOString());showLastSync();render();
  $('status').textContent='Synchronisiert: '+data.cards.length+' Karten, '+data.decks.length+' Decks, '+data.matches.length+' archivierte Matches (+'+added+').';
 }catch(e){$('status').textContent='Sync fehlgeschlagen: '+e.message+' · Bisherige Daten bleiben erhalten.'}
 finally{p.finish()}
});

$('account').onclick=()=>isWeb?window.open(accountURL,'_blank','noopener'):chrome.tabs.create({url:accountURL});
const lastSyncKey=KEY+'.lastSync';
function showLastSync(){let stamp='';try{stamp=localStorage.getItem(lastSyncKey)||''}catch{}$('lastSync').textContent='Letzter erfolgreicher Sync: '+(stamp?date(stamp):'noch keiner');}
showLastSync();

async function synchronize(autoClick){
 const controls=['sync','syncManual','import','reset','archiveRestore'].map($);controls.forEach(b=>b.disabled=true);$('status').textContent='Export vorbereiten …';
 try{
  const tabs=await chrome.tabs.query({url:'https://spamgame.com/mon-compte*'});
  const target=tabs.sort((a,b)=>(b.lastAccessed||0)-(a.lastAccessed||0)).find(t=>{try{const u=new URL(t.url);return u.origin==='https://spamgame.com'&&/^\/mon-compte\/?$/.test(u.pathname)&&Number.isInteger(t.id)}catch{return false}});
  if(!target){await chrome.tabs.create({url:accountURL});throw Error('SPAM-Konto geöffnet. Bitte anmelden und dann erneut synchronisieren.')}
  $('status').textContent=autoClick?'Offiziellen Export auslösen …':'Auf der SPAM-Kontoseite jetzt den offiziellen Datenexport anklicken (innerhalb von 2 Minuten). Danach hierher zurückkehren.';
  const pending=chrome.scripting.executeScript({target:{tabId:target.id},world:'MAIN',func:captureOfficialExport,args:[autoClick]});
  // Attach rejection handler immediately while switching tabs.
  const settled=pending.then(v=>({v}),e=>({e}));
  if(!autoClick){try{await chrome.tabs.update(target.id,{active:true});await chrome.windows.update(target.windowId,{focused:true})}catch{}}
  const outcome=await settled;if(outcome.e)throw outcome.e;
  const r=outcome.v?.[0]?.result;
  if(!r?.ok){const code=r?.code;throw Error(code==='button'?'Englischer Export-Button nicht eindeutig gefunden. Bitte Kontoseite öffnen und «Manueller Sync» verwenden.':code==='click'?'Export-Button konnte nicht ausgelöst werden. Bitte manuellen Sync verwenden.':code==='timeout'?'Keine Exportantwort erkannt. Bitte manuellen Sync verwenden.':code==='busy'?'Es läuft bereits eine Synchronisierung.':code===401||code===403?'Offizieller Export abgelehnt (HTTP '+code+'). Bitte Anmeldung prüfen.':`Export nicht übernommen (${String(code??'unbekannt')}).`)}
  const saved=await acceptExport(r.body);render();
  try{localStorage.setItem(lastSyncKey,new Date().toISOString())}catch{}showLastSync();
  $('status').textContent=`Synchronisiert: ${data.cards.length} Karten, ${data.decks.length} Decks, ${data.matches.length} archivierte Matches (+${saved.added}). Exportstand: ${date(data.generatedAt)} · Abruf: ${new Date().toLocaleString('de-CH')}`;
 }catch(e){$('status').textContent='Sync fehlgeschlagen: '+String(e.message||'Unbekannter Fehler')+' Bisherige Daten bleiben erhalten. Alternativ offiziellen JSON-Import verwenden.'}
 finally{controls.forEach(b=>b.disabled=false);}
}
$('sync').onclick=()=>isWeb?webSync(true):synchronize(true);
$('syncManual').onclick=()=>isWeb?webSync(false):synchronize(false);

$('archiveBackup').onclick=()=>{if(!data)return;if(!accountFingerprint){$('status').textContent='Bitte zuerst einmal synchronisieren, damit das Backup dem richtigen Konto zugeordnet werden kann.';return;}download('SPAM-Matcharchiv-'+new Date().toISOString().slice(0,10)+'.json',JSON.stringify({format:'spamdesk-match-archive',version:1,accountFingerprint,matches:data.matches.map(cleanMatch).filter(Boolean)},null,2),'application/json')};
$('archiveRestore').onclick=()=>$('archiveFile').click();
$('archiveFile').onchange=async()=>{try{const f=$('archiveFile').files[0];if(!f)return;if(f.size>100*1024*1024)throw Error('Backup zu gross');const raw=JSON.parse(await f.text());if(raw.format!=='spamdesk-match-archive'||raw.version!==1||!Array.isArray(raw.matches))throw Error('Kein SPAM-Matcharchiv-Backup');if(!accountFingerprint||raw.accountFingerprint!==accountFingerprint)throw Error('Zuerst dasselbe SPAM-Konto synchronisieren; Backup muss zu diesem Konto gehören.');const incoming=raw.matches.map(cleanMatch);if(incoming.some(x=>!x))throw Error('Ungültige Match-ID im Backup');let added=0;const saved=await archiveChange(old=>{if(old?.accountFingerprint!==accountFingerprint)throw Error('Konto stimmt nicht überein');const m=mergeMatches(old.data.matches,incoming);added=m.length-old.data.matches.length;return {...old,data:{...old.data,matches:m}}});data=saved.data;render();$('status').textContent=`Backup übernommen: ${data.matches.length} archivierte Matches (+${added}).`;}catch(e){$('status').textContent='Backup-Import fehlgeschlagen: '+e.message}finally{$('archiveFile').value=''}};
let accountFingerprint='';
async function acceptExport(raw){const next=normalize(raw);const fp=await fingerprint(raw.account.accountId);let added=0;const saved=await archiveChange(old=>{if(old?.accountFingerprint&&old.accountFingerprint!==fp)throw Error('Anderes SPAM-Konto erkannt. Vor Kontowechsel Backup erstellen und lokale Daten löschen.');const previous=old?.data;const merged=mergeMatches(previous?.matches,next.matches);added=merged.length-(previous?.matches?.length||0);const latest=previous&&previous.generatedAt&&next.generatedAt&&Date.parse(previous.generatedAt)>Date.parse(next.generatedAt)?previous:next;return {data:{...latest,matches:merged},accountFingerprint:fp}});data=saved.data;accountFingerprint=saved.accountFingerprint;return {added}}
async function initialize(){const controls=['sync','syncManual','import','reset','archiveRestore'].map($);controls.forEach(b=>b.disabled=true);try{let legacy=null;try{const v=JSON.parse(localStorage.getItem(KEY)||localStorage.getItem('spam.desk.v03')||localStorage.getItem('spam.desk.v02'));if(v?.data?.version===2&&Array.isArray(v.data.cards))legacy=v.data}catch{}const saved=await archiveChange(old=>old||(legacy?{data:{...legacy,matches:mergeMatches([],legacy.matches)},accountFingerprint:''}:null));if(saved){data=saved.data;accountFingerprint=saved.accountFingerprint||'';$('status').textContent=`Lokales Archiv geladen: ${data.matches.length} Matches. `+(accountFingerprint?'':'Erster Sync ordnet die bisherigen Daten deinem Konto zu.');}render()}catch(e){$('status').textContent='Archiv konnte nicht geöffnet werden: '+e.message;return}controls.forEach(b=>b.disabled=false)}

const catalogSourceKey=KEY+'.catalogSource';
let catalogBusy=false;
async function checkCatalog(changeSource=false){
 if(catalogBusy)return;
 let source=localStorage.getItem(catalogSourceKey)||'';
 if(changeSource||!source)source=prompt('Öffentliche URL der offiziellen index.json (spamgame.com). Nur verwenden, wenn die Nutzungsbedingungen den Abruf erlauben.',source);
 if(!source)return;
 catalogBusy=true;$('catalogCheck').disabled=true;$('catalogImport').disabled=true;$('catalogSource').disabled=true;
 try{
  const url=CatalogUpdate.indexURL(source).href;
  const next=await CatalogUpdate.check(url,catalog.version);
  if(next){localStorage.setItem(KEY+'.catalog',JSON.stringify(next));setCatalog(next);}
  localStorage.setItem(catalogSourceKey,url);localStorage.setItem(KEY+'.catalogChecked',new Date().toISOString());render();
  $('status').textContent=next?'Katalog aktualisiert: '+next.version+' · '+next.cards.length+' Karten':'Katalog bereits aktuell: '+catalog.version;
 }catch(e){$('status').textContent='Katalogprüfung fehlgeschlagen: '+e.message+' · bisheriger Katalog bleibt erhalten.'}
 finally{catalogBusy=false;$('catalogCheck').disabled=false;$('catalogImport').disabled=false;$('catalogSource').disabled=false}
}
$('catalogCheck').onclick=()=>checkCatalog(false);
$('catalogSource').onclick=()=>checkCatalog(true);

$('localAddon').hidden=!isWeb;
$('siteNote').hidden=!isWeb;
initialize();

}
