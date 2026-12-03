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
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const MODE_WEIGHTS={balanced:[1,.65,.60,.65,.60,.70],aggressive:[1.65,.20,.25,.30,.55,.80],defensive:[.45,1.35,1.40,.35,.65,.35],economy:[0,0,0,1,0,0],synergy:[.55,.40,.35,.30,.35,1.75]};
const MODEL_TURNS=8,MISSION_TURNS=12;
const heartMap={Feu:'fire',Eau:'water',Nature:'nature',Terre:'earth',Lumiere:'light',Ombre:'shadow'};
function profileV2(c,slot,skillsById){
 const t=list(c.talents).find(t=>t.slot===slot),hp0=Math.max(0,num(c.hp));let hp=hp0;
 const gen=zeros(),start=zeros(),damageE=zeros(),splashE=zeros(),healE=zeros(),res=Object.fromEntries(ELS.map(e=>[e,num(c.resistances?.[e])]));
 let damage=0,splashBase=0,heal=0,control=0,income=num(c.spamton),incomeGrowth=0,vamp=0,aoe=0,teamAmp=0,heartRes=0,lifeGrow=0,revive=0,unknown=0,risks=0,selfCost=0;
 const notes=[],skillList=[...list(c.skills)],talentActs=list(t?.actions);
 if(t?.grantsSkill&&!skillList.some(s=>s.id===t.grantsSkill)){const skill=skillsById.get(t.grantsSkill);if(skill)skillList.push(skill);else{unknown++;notes.push('Talent-Passiv nicht im Katalog auflösbar');}}
 const isConditional=/(solange|wenn |sobald|stirbt|unter |echo|zu Beginn von Zug|jede[sr]? Mal|verwandelt)/i.test(t?.effect||'');
 for(const a of talentActs){
  const v=mean(a);
  if(a.effect==='AddCardHPMax'&&!isConditional)hp+=v;
  else if(a.effect==='AddAllPlayerAttack'&&!isConditional){for(const e of ELS)if(a.element==null||a.element===e)start[e]+=v;}
  else if(a.effect==='AddCardResistance'&&t?.id==='Resilience'&&ELS.includes(a.element)){res[a.element]+=v*.5;notes.push('Resilienz: halbe Kampfzeit unter 50% LP angenommen');}
  else if(a.effect==='AddCardResistance'&&!isConditional&&ELS.includes(a.element))res[a.element]+=v;
  else if(!t?.grantsSkill){unknown++;}
 }
 if(t&&isConditional&&t.id!=='Resilience')notes.push('Bedingtes Talent: nicht vollständig modelliert');
 hp=Math.max(1,hp);
 for(const s of skillList){
  const id=String(s.id||''),v=num(s.value),heart=/^Coeur(Feu|Eau|Nature|Terre|Lumiere|Ombre)_[A-Z]$/.exec(id);
  if(heart)gen[heartMap[heart[1]]]+=v;
  else if(/^Spamland_/.test(id))income+=v;
  else if(/^Primitive heal_/.test(id))heal+=hp*v/100;
  else if(/^Life Steal_/.test(id))vamp=Math.max(vamp,v/100);
  else if(/^Aoe_/.test(id))aoe=Math.max(aoe,v/100);
  else if(/^Berserk_/.test(id))teamAmp+=v/100;
  else if(/^CoeurResistance_/.test(id))heartRes+=v;
  else if(/^CoeurVital_/.test(id))lifeGrow+=v;
  else if(/^Phoenix_/.test(id))revive=Math.max(revive,v/100);
  else if(/^Taunt_/.test(id))control+=.35;
  else if(/^Frozen_/.test(id))control+=v/100;
  else if(/^ContreCoup_/.test(id)){selfCost+=v/100;risks++;}
  else {unknown++;if(/PunchingBag|Mystere|Cimetiere|Vengeur|Reset|Revenge|Mimetisme/i.test(id))notes.push((s.name||id)+': situationsabhängig');}
 }
 const rates=(a,h)=>{const cd=Math.max(1,num(a.cooldown)),uses=num(a.uses),n=Math.floor(h/cd);return (uses>0?Math.min(n,uses):n)/h;};
 const farm=zeros();for(const e of ELS)farm[e]=start[e]+gen[e]*MISSION_TURNS;
 for(const a of list(c.abilities)){
  const cd=Math.max(1,num(a.cooldown)),p=clamp(num(a.precision)/100,0,1),crit=1+clamp(num(a.critChance)/100,0,1)*(Math.max(1,num(a.critMultiplier))-1),text=String(a.effect||''),acts=list(a.actions),choice=/\bWahl\b|\bChoice\b|\bChoix\b/i.test(text);
  const branches=choice?[...new Set(acts.map(x=>x.chain).filter(v=>Number.isInteger(v)&&v>0))]:[];
  const cost=/\[Kosten|Kosten\s+\d|\[Cost|Coût/i.test(text),r=rates(a,MODEL_TURNS)*p,mr=rates(a,MISSION_TURNS)*p;
  if(cost){unknown++;notes.push((a.name||'Fähigkeit')+': Kosten nicht modelliert, aus Schätzung ausgeschlossen');continue;}
  if(choice||num(a.cooldownResetChance)>0||/Echo|zufällige Karte|transformiert|verwandelt/i.test(text)){unknown++;if(choice)notes.push((a.name||'Fähigkeit')+': Wahlzweige gemittelt');}
  for(const x of acts){
   const v=mean(x),factor=branches.length&&x.chain>0?1/branches.length:1,q=r*factor,mq=mr*factor,e=x.element;
   const plainDamage=x.effect==='damage'||x.effect==='DamageAll',all=x.effect==='DamageAll'||/auf alle gegnerischen Karten|all enemy cards/i.test(text);
   if(x.kind==='damage'&&plainDamage&&!x.percent){
    const n=all?4:1;const value=Math.max(0,v*q*crit*n);
    damage+=value;if(!all)splashBase+=value;if(ELS.includes(e)){damageE[e]+=value;if(!all)splashE[e]+=value;}
   }else if(x.kind==='heal'&&['healTarget','healCaster','healCasterWithoutElement','healAllPlayerCard','healPVmaxTarget'].includes(x.effect)){
    const value=Math.max(0,(x.percent?hp*v/100:v)*q*crit*(x.effect==='healAllPlayerCard'?4:1));heal+=value;if(ELS.includes(e))healE[e]+=value;
   }else if(x.effect==='AddAllPlayerAttack'||x.effect==='AddAllPlayerAttackRandomTeam'){
    for(const k of ELS){const weight=x.effect==='AddAllPlayerAttackRandomTeam'?1/6:e==null||e===k?1:0;gen[k]+=v*q*weight;farm[k]+=v*mq*weight;}
   }else if(x.effect==='AddSpamtonGenerationCaster'){incomeGrowth+=v*q;}
   else if(x.effect==='AddCooldown'||x.effect==='AddOppCardMiss'||x.effect==='AddOppCardResistance'){control+=Math.abs(v)*q/(x.effect==='AddCooldown'?1:20);}
   else if(x.effect==='DamageCasterHP'||x.effect==='DamageCasterSpamton'||x.effect==='AddCardHPMax'&&v<0){risks++;notes.push((a.name||'Fähigkeit')+': Selbstkosten');}
   else if(x.effect!=='_NULL'){unknown++;}
  }
  if(/Einfrieren|Provokation|Freeze|Taunt/i.test(text))control+=r*.6;
  if(/Vampirismus|Vampirism/i.test(text)&&!vamp)notes.push((a.name||'Fähigkeit')+': angriffsspezifischer Vampirismus nicht im Grundwert');
 }
 // Average adjacency exposure across four occupied slots: 1.5 neighbours.
 // This is a potential, not a guaranteed target count; explicit all-target attacks are not amplified again.
 const directDamage=damage;const aoePotential=aoe*1.5;
 // Separate direct output from potential splash; use a conservative half-realisation assumption.
 damage+=splashBase*aoePotential*.5;for(const e of ELS)damageE[e]+=splashE[e]*aoePotential*.5;
 heal+=directDamage*vamp;const avgIncome=income+incomeGrowth*(MODEL_TURNS-1)/2;
 const effHp=ELS.reduce((s,e)=>s+hp*(1+revive)/Math.max(.10,1-clamp(res[e],-100,90)/100),0)/ELS.length+lifeGrow*MODEL_TURNS/2;
 return {id:c.id,slot,hp,baseHp:hp0,effHp,res,damage,heal,control,income:avgIncome,gen,start,farm,damageE,healE,teamAmp,heartRes,unknown,risks,selfCost,notes:[...new Set(notes)],aoe,vamp};
}
function deckKeyV2(cards){return cards.map(k=>k.id+':'+(k.slot??k.talent??0)).sort().join('|');}
function historyV2(matches){const map=new Map();for(const m of matches){if(m.mode!=='Ranked'||m.bot===true||m.cards.length!==4||new Set(m.cards.map(k=>k.id)).size!==4||!['Sieg','Niederlage'].includes(m.result))continue;const key=deckKeyV2(m.cards),v=map.get(key)||{w:0,l:0};v[m.result==='Sieg'?'w':'l']++;map.set(key,v);}return map;}
function scoreDeckV2(p,mode,history,withHistory=false){
 let hp=0,effHp=0,damage=0,heal=0,income=0,control=0,teamAmp=0,heartRes=0,unknown=0,risks=0,farm=0,penalty=0;const g=zeros(),st=zeros(),d=zeros(),h=zeros(),synergyE=zeros(),def=zeros();
 for(const x of p){hp+=x.hp;effHp+=x.effHp;damage+=x.damage;heal+=x.heal;income+=x.income;control+=x.control;teamAmp+=x.teamAmp;heartRes+=x.heartRes;unknown+=x.unknown;risks+=x.risks;penalty+=x.damage*x.selfCost;if(ELS.includes(mode))farm+=x.farm[mode];for(const e of ELS){g[e]+=x.gen[e];st[e]+=x.start[e];d[e]+=x.damageE[e];h[e]+=x.healE[e];def[e]+=x.hp/Math.max(.10,1-clamp(x.res[e],-100,90)/100);}}
 for(const e of ELS){const points=Math.max(0,st[e]+g[e]*(MODEL_TURNS-1)/2);synergyE[e]=.10*points*(d[e]+.5*h[e]);}
 const sy=Object.values(synergyE).reduce((a,b)=>a+b,0),amp=(damage+.5*heal)*teamAmp;
 // Do not stack unverified team-resistance interactions into the HP estimate; show heartRes separately.
 const metrics=[Math.max(0,damage-penalty),heal,effHp/30,income*2,control*12,sy+amp];
 const weights=MODE_WEIGHTS[mode]||MODE_WEIGHTS.balanced;let base=ELS.includes(mode)?farm:mode==='economy'?income:metrics.reduce((s,v,i)=>s+v*weights[i],0);
 const hist=history.get(deckKeyV2(p))||{w:0,l:0},n=hist.w+hist.l,posterior=(hist.w+5)/(n+10);
 // 10 prior matches at 50%; maximum influence 5% and only on combat scores.
 const adjustment=withHistory&&!ELS.includes(mode)&&mode!=='economy'?clamp((posterior-.5)*.10,-.05,.05):0;
 return {p:[...p],score:base*(1+adjustment),base,hp,effHp,damage,heal,income,control,synergy:sy+amp,synergyE,g,st,d,h,def,heartRes,teamAmp,unknown,risks,farm,hist,n,posterior,adjustment};
}
function buildPoolV2(cards,by,locks){const skills=new Map();for(const c of by.values())for(const s of list(c.skills))if(s.id)skills.set(s.id,s);
 const locked=new Map(locks.map(l=>[l.id,l.slot]));if(locked.size!==locks.length)throw Error('Eine Karte darf nur einmal fixiert werden.');
 const pool=[];for(const k of cards){const c=by.get(k.id);if(!c)continue;const allowed=[...new Set([0,...list(k.talents)])].filter(s=>s===0||list(c.talents).some(t=>t.slot===s));const lock=locked.get(k.id);const slots=lock===undefined||lock===-1?allowed:allowed.filter(s=>s===lock);if(locked.has(k.id)&&!slots.length)throw Error('Fixiertes Talent ist nicht freigeschaltet.');pool.push({id:k.id,locked:locked.has(k.id),profiles:slots.map(s=>profileV2(c,s,skills))});}
 if([...locked.keys()].some(id=>!pool.some(k=>k.id===id)))throw Error('Fixierte Karte nicht im Katalog oder nicht im Besitz.');return pool;}
async function rankDecksV2(mode,locks,withHistory,onProgress=()=>{}){
 const snapshot=data,fullPool=buildPoolV2(snapshot.cards,byId,[]),pool=buildPoolV2(snapshot.cards,byId,locks),fixed=pool.filter(k=>k.locked),free=pool.filter(k=>!k.locked),hist=historyV2(snapshot.matches),results=[];let combinations=0,variants=0;
 if(fixed.length>4||pool.length<4)throw Error('Mindestens vier verschiedene erkannte Karten erforderlich.');
 // Count exact talent-variant workload before starting. No silent truncation or restricted search.
 const needed=4-fixed.length,dp=Array(needed+1).fill(0);dp[0]=1;for(const k of free)for(let i=needed;i>0;i--)dp[i]+=dp[i-1]*k.profiles.length;
 const total=dp[needed]*fixed.reduce((v,k)=>v*k.profiles.length,1);
 if(total>2000000)throw Error('Mehr als 2 Mio. Talentvarianten. Bitte weitere Karten fixieren, um die exakte Suche einzugrenzen.');
 function visit(items,at,p,best){if(at===4){variants++;const r=scoreDeckV2(p,mode,hist,withHistory);if(!best.r||r.score>best.r.score)best.r=r;return;}for(const x of items[at].profiles){p.push(x);visit(items,at+1,p,best);p.pop();}}
 async function enumerate(at,chosen){if(chosen.length===needed){combinations++;const best={};visit([...fixed,...chosen],0,[],best);if(best.r){results.push(best.r);results.sort((a,b)=>b.score-a.score);if(results.length>10)results.pop();}if(combinations%350===0){onProgress(variants,total);await new Promise(r=>setTimeout(r,0));}return;}
  for(let i=at;i<=free.length-(needed-chosen.length);i++){chosen.push(free[i]);await enumerate(i+1,chosen);chosen.pop();}}
 await enumerate(0,[]);onProgress(variants,total);
 const allProfiles=pool.flatMap(k=>k.profiles);
 const baseline=snapshot.decks.map(deck=>{const p=deck.cards.map(k=>allProfiles.find(x=>x.id===k.id&&x.slot===k.talent)); // Resolve locked-out talent variants independently for a fair comparison.
 if(deck.cards.length!==4||new Set(deck.cards.map(k=>k.id)).size!==4)return {name:deck.name,r:null};
 const full=deck.cards.map((k,i)=>p[i]||fullPool.find(x=>x.id===k.id)?.profiles.find(x=>x.slot===k.talent));
 return {name:deck.name,r:full.every(Boolean)?scoreDeckV2(full,mode,hist,withHistory):null};});
 return {results,combinations,variants,baseline};
}
function fmtV2(n){return Number.isFinite(n)?n.toFixed(1).replace('.',','):'–';}
function optimizerExplain(r){const lines=[],strong=ELS.slice().sort((a,b)=>r.synergyE[b]-r.synergyE[a]),weak=ELS.slice().sort((a,b)=>r.def[a]-r.def[b]),attack=ELS.slice().sort((a,b)=>r.d[b]-r.d[a]);
 if(r.synergyE[strong[0]]>0)lines.push('Elementmotor: '+elementsDE[strong[0]]+' verbindet durchschnittlich '+fmtV2(r.g[strong[0]])+' Bonus/Zug mit '+fmtV2(r.d[strong[0]])+' Grundschaden/Zug.');else lines.push('Kein klarer gemeinsamer Elementmotor im Modell.');
 if(r.d[attack[0]]>0)lines.push('Hauptschaden: '+elementsDE[attack[0]]+'. '+(r.d[attack[0]]/Math.max(1,r.damage)>.7?'Starke Konzentration; gegnerische Resistenz kann problematisch sein.':'Mehrere Schadensquellen können Flexibilität bringen.'));
 lines.push('Relativ schwächste Basisresistenz im Deck: '+elementsDE[weak[0]]+' (vereinfachter Vergleich, kein Gegnerprofil).');
 if(r.heal<r.damage*.2)lines.push('Wenig modellierte Heilung im Verhältnis zum Schaden.');
 if(r.heartRes>0)lines.push('Resistenzherz: '+fmtV2(r.heartRes)+' zusätzliche Teamresistenz pro Zug laut Katalog; nicht in Grund-LP eingerechnet.');
 if(r.unknown)lines.push(r.unknown+' nicht vollständig modellierte Effekte. Spezialfähigkeiten können die Rangfolge verändern.');
 if(r.risks)lines.push('Selbstkosten oder Rückstoss erkannt: im Spiel besonders beachten.');
 lines.push('Tox-Ideen (nur bei Angebot): '+(r.g[strong[0]]>0?elementsDE[strong[0]]+'-Herz für Elementmotor; ':'passendes Elementherz für Hauptschaden; ')+(r.heal<r.damage*.2?'Heilungs-/Schutz-Tox für Haltbarkeit.':'Vampirismus oder Schutz für gefährdete Karten.'));return lines;}

// Strategic builder 3.0. Independent of the battle simulator and legacy Meta/Shop scores.
const V3_TURNS=12,V3_TARGETS=2.5,V3_BANK=.25,V3_LIMIT=300000;
const V3_WEIGHTS={balanced:[1,.65,.55,.45,.65,.7],aggressive:[1.55,.20,.30,.25,.40,.65],defensive:[.55,1.20,1.10,.30,.70,.35],economy:[0,0,0,1,0,0],synergy:[1,.45,.35,.25,.40,1.3]};
const v3Finite=v=>typeof v==='number'&&Number.isFinite(v);
const v3Mean=a=>v3Finite(a.min)&&v3Finite(a.max)?(a.min+a.max)/2:null;
const v3Sum=x=>Object.values(x).reduce((a,b)=>a+b,0);
function v3Schedule(a,h=V3_TURNS){
 const cd=a.initialCooldown??a.cooldown;if(!v3Finite(cd)||!v3Finite(a.cooldown)||cd<0||a.cooldown<0)return null;
 const initial=Math.max(1,Math.ceil(cd)),repeat=Math.max(1,Math.ceil(a.cooldown)),limit=v3Finite(a.uses)&&a.uses>0?Math.floor(a.uses):h;
 const m=String(a.effect||'').match(/Echo\s*\(\s*(\d+(?:[.,]\d+)?)\s*%/i),echo=m?clamp(Number(m[1].replace(',','.'))/100,0,1):0;
 const q=Array.from({length:h+repeat+2},()=>new Map()),out=Array(h).fill(0);
 if(initial<=h)q[initial].set(0,1);
 for(let turn=1;turn<=h;turn++)for(const [used,p] of q[turn]){
  if(used>=limit)continue;out[turn-1]+=p;const push=(at,w)=>{if(at<=h&&used+1<limit&&w>0)q[at].set(used+1,(q[at].get(used+1)||0)+w);};
  // At most one activation per own turn; Echo availability is a planning assumption.
  push(turn+1,p*echo);push(turn+repeat,p*(1-echo));
 }return out;
}
function v3Blank(){return {d:zeros(),h:zeros(),v:zeros(),g:zeros(),debuff:zeros(),flat:0,flatHeal:0,drain:0,jackpot:0,control:0,incomeGrow:0};}
function v3Profile(c,slot,skills,mode='balanced'){
 const t=list(c.talents).find(x=>x.slot===slot),notes=[],signals=new Set(),unknown=new Set(),mark=(s)=>{unknown.add(s);},baseHp=v3Finite(c.hp)&&c.hp>0?c.hp:0;
 let hp=baseHp,income=v3Finite(c.spamton)?c.spamton:0,critAdd=0,critMult=0,precisionAdd=0,regen=0,vamp=0,aoe=0,amp=0,heartRes=0,lifeGrow=0,brutal=false;
 const start=zeros(),heart=zeros(),res=Object.fromEntries(ELS.map(e=>[e,v3Finite(c.resistances?.[e])?c.resistances[e]:0])),passives=[...list(c.skills)];
 if(!baseHp||!v3Finite(c.spamton)||ELS.some(e=>!v3Finite(c.resistances?.[e])))mark('Basiswerte fehlen – numerische Teilannahme');
 if(slot!==0&&!t)mark('Talent fehlt');
 if(t?.grantsSkill&&!passives.some(s=>s.id===t.grantsSkill)){const s=skills.get(t.grantsSkill);if(s)passives.push(s);else mark('Talent-Passiv nicht auflösbar: '+t.grantsSkill);}
 const conditional=/(solange|wenn |sobald|stirbt|unter |echo|zu Beginn|jede[sr]? Mal|verwandelt|after |when |while |random|zufällig)/i.test(t?.effect||'');
 for(const a of list(t?.actions)){const v=v3Mean(a),e=a.element;if(v===null){mark('Talentwert unbekannt: '+a.effect);continue;}
  if(t.grantsSkill&&/^AddS/.test(a.effect))continue;
  if(!conditional&&a.effect==='AddCardHPMax'&&v>=0)hp+=v;
  else if(!conditional&&a.effect==='AddAllPlayerAttack'){for(const k of ELS)if(e==null||e===k)start[k]+=v;}
  else if(!conditional&&a.effect==='AddCardResistance'&&ELS.includes(e))res[e]+=v;
  else if(!conditional&&a.effect==='AddCardCriticChance')critAdd+=v;
  else if(!conditional&&a.effect==='AddCardCriticRatio')critMult+=v;
  else if(!conditional&&a.effect==='AddCardMiss')precisionAdd-=v;
  else if(!conditional&&a.effect==='AddSpamtonGenerationCaster')income+=v;
  else if(t.id==='Resilience'&&a.effect==='AddCardResistance'){signals.add('Resilienz unter 50 % LP');mark('Resilienz: Auslösezeit unbekannt');}
  else if(a.effect!=='_NULL')mark('Talent: '+(t.name||t.id)+' / '+a.effect);
 }
 for(const s of passives){const id=String(s.id||''),v=s.value,m=/^Coeur(Feu|Eau|Nature|Terre|Lumiere|Ombre)_[A-Z]$/.exec(id),label=s.name||id;
  if(m&&v3Finite(v)){heart[heartMap[m[1]]]+=v;signals.add('Elementmotor');}
  else if(/^Spamland_/.test(id)&&v3Finite(v))income+=v;
  else if(/^Primitive heal_/.test(id)&&v3Finite(v))regen+=v/100;
  else if(/^Life Steal_/.test(id)&&v3Finite(v))vamp=Math.max(vamp,v/100);
  else if(/^Aoe_/.test(id)&&v3Finite(v))aoe=Math.max(aoe,v/100);
  else if(/^Berserk_/.test(id)&&v3Finite(v))amp+=v/100;
  else if(/^CoeurResistance_/.test(id)&&v3Finite(v))heartRes+=v;
  else if(/^CoeurVital_/.test(id)&&v3Finite(v))lifeGrow+=v;
  else if(/^Brut_/.test(id)){brutal=true;signals.add('Brutal: umgeht Resistenzen, Schild und Provokation');}
  else {signals.add(label);mark('Passiv: '+label+' (situationsabhängig)');}
 }
 hp=Math.max(0,hp);const turns=Array.from({length:V3_TURNS},v3Blank);
 for(let i=0;i<V3_TURNS;i++){for(const e of ELS)turns[i].g[e]=heart[e];turns[i].flatHeal=Math.max(0,(hp+lifeGrow*i)*regen);}
 for(const a of list(c.abilities)){
  const label=a.name||a.id,txt=String(a.effect||''),rich=String(a.effectRich||''),schedule=v3Schedule(a);
  if(!schedule||!v3Finite(a.precision)||!v3Finite(a.critChance)||!v3Finite(a.critMultiplier)){mark(label+': Aktivierungs-/Trefferwerte fehlen');continue;}
  if(/Kosten\s*[:(]?\s*\d|\[Kosten|\[Cost|Coût/i.test(txt)){mark(label+': Kosten nicht bewertet');continue;}
  const p=clamp((a.precision+precisionAdd)/100,0,1),critP=clamp((a.critChance+critAdd)/100,0,1),crit=1+critP*(Math.max(1,a.critMultiplier+critMult)-1);
  const actions=list(a.actions),choice=/\bWahl\b|\bChoice\b|\bChoix\b/i.test(txt)||rich.includes('{kw:choice}'),branches=choice?[...new Set(actions.map(x=>x.chain).filter(v=>Number.isInteger(v)&&v>0))]:[];
  // A strategic branch policy; tied branches receive equal scenario weight, never both full effects.
  const branchScore=k=>actions.filter(x=>x.chain===k).reduce((s,x)=>{const v=Math.max(0,v3Mean(x)??0);return s+v*(x.kind==='damage'?(mode==='defensive'?.5:1):x.kind==='heal'?(mode==='defensive'?1.5:mode==='aggressive'?.15:.65):0);},0);
  const best=branches.length?Math.max(...branches.map(branchScore)):0,chosen=branches.filter(k=>branchScore(k)===best);
  if(choice){signals.add('Flexible Wahlfähigkeit');notes.push(label+': Wahlmodell '+(chosen.length?chosen.join('/'):'nicht auflösbar'));if(!chosen.length)mark(label+': Wahlzweige unbekannt');}
  if(/Echo/i.test(txt)){signals.add('Echo');notes.push(label+': Echo-Aktivierungswahrscheinlichkeit, höchstens einmal pro Zug');}
  if(a.cooldownResetChance>0)mark(label+': zusätzlicher Reset nicht eingepreist');
  if(/Vampirismus|Vampirism/i.test(txt)&&!vamp)signals.add('Angriffsvampirismus');
  const castVamp=rich.includes('{kw:tox.Life Steal_R}')?.5:0,steal=Math.max(vamp,castVamp);
  const board=/auf alle gegnerischen Karten|all enemy cards/i.test(txt)&&!choice;
  if(board||actions.some(x=>x.effect==='DamageAll'))signals.add('Flächenangriff');
  if(/Provokation|Taunt/i.test(txt))signals.add('Provokation');
  if(/Einfrieren|Freeze|Frozen/i.test(txt))signals.add('Einfrieren');
  if(/Ewigkeit|Eternity/i.test(txt))signals.add('Ewigkeit');
  if(/Nebel|Smoked/i.test(txt))signals.add('Nebel');
  for(const x of actions){const v=v3Mean(x),e=x.element,ef=x.effect,branch=branches.length&&x.chain>0?(chosen.includes(x.chain)?1/chosen.length:0):1;
   if(v===null){mark(label+': fehlender Aktionswert '+ef);continue;}
   if(!branch)continue;
   for(let i=0;i<V3_TURNS;i++){const z=turns[i],q=schedule[i]*p*branch;if(!q)continue;
    if(x.kind==='damage'&&['damage','DamageAll'].includes(ef)&&!x.percent){const all=ef==='DamageAll'||board;const hit=Math.max(0,v*q*crit*(all?V3_TARGETS:1+aoe*.75));if(ELS.includes(e)){z.d[e]+=hit;z.v[e]+=hit*steal;}else{z.flat+=hit;z.flatHeal+=hit*steal;}}
    else if(x.kind==='heal'&&['healTarget','healCaster','healCasterWithoutElement','healAllPlayerCard'].includes(ef)&&!x.percent){const heal=Math.max(0,v*q*crit*(ef==='healAllPlayerCard'?V3_TARGETS:ef==='healTarget'?1+aoe*.75:1));if(ELS.includes(e))z.h[e]+=heal;else if(ef==='healAllPlayerCard'){for(const k of ELS)z.h[k]+=heal/ELS.length;}else z.flatHeal+=heal;}
    else if(ef==='AddAllPlayerAttack'||ef==='AddAllPlayerAttackRandomTeam'){for(const k of ELS)z.g[k]+=v*q*(ef==='AddAllPlayerAttackRandomTeam'?1/ELS.length:e==null||e===k?1:0);}
    else if(ef==='DamageCasterSpamton'){z.jackpot+=q*crit;signals.add('Jackpot: kontostandabhängiger reiner Schaden');}
    else if(ef==='AddSpamtonGenerationCaster')z.incomeGrow+=v*q;
    else if(ef==='StealOppHPMax'){z.drain+=Math.abs(v)*q*V3_TARGETS;signals.add('Max-LP-Entzug: getrennt vom Angriffsschaden');}
    else if(ef==='AddOppCardResistance'&&v<0&&ELS.includes(e)){z.debuff[e]+=Math.abs(v)*q;signals.add('Resistenzsenkung '+e);}
    else if(ef==='AddCooldown'&&v>0){const cp=/bei kritischem Treffer|on critical hit/i.test(txt)?critP:1;z.control+=v*q*cp;signals.add('Cooldown-Kontrolle');}
    else if(ef!=='_NULL')mark(label+': '+ef);
   }
  }
  if(/Einfrieren|Freeze|Frozen|Provokation|Taunt|Nebel|Smoked|verwandelt|transform|Vampirismus/i.test(txt))mark(label+': Status-/Spezialwirkung nicht vollständig numerisch bewertet');
 }
 // Resistances and income remain scenario parameters; no assumed enemy or purchased Tox.
 const avg=key=>turns.reduce((s,z)=>s+v3Sum(z[key]),0)/V3_TURNS,damage=avg('d')+turns.reduce((s,z)=>s+z.flat,0)/V3_TURNS,heal=avg('h')+avg('v')+turns.reduce((s,z)=>s+z.flatHeal,0)/V3_TURNS;
 const effHp=ELS.reduce((s,e)=>s+hp/(1-clamp(res[e],-50,50)/100),0)/ELS.length;
 const gen=zeros(),farm={...start};for(const e of ELS){gen[e]=turns.reduce((s,z)=>s+z.g[e],0)/V3_TURNS;farm[e]+=gen[e]*V3_TURNS;}
 const roles=[];if(damage>=15||turns.some(z=>z.jackpot>0||z.drain>0))roles.push('Angriff');if(v3Sum(gen)>=1||v3Sum(start)>0)roles.push('Elementmotor');if(heal>=12||heartRes>0||signals.has('Provokation'))roles.push('Support');if(hp>=850||heartRes>0||lifeGrow>0)roles.push('Tank');if(income>=10||turns.some(z=>z.incomeGrow>0))roles.push('Economy');
 return {id:c.id,slot,hp,effHp,res,damage,heal,income,gen,farm,start,turns,amp,heartRes,lifeGrow,brutal,roles,signals:[...signals],unknown:unknown.size,notes:[...notes,...unknown],risks:0};
}
function v3Pool(cards,by,locks,mode){const skills=new Map();for(const c of by.values())for(const s of list(c.skills))if(s.id)skills.set(s.id,s);
 const fixed=new Map(locks.map(k=>[k.id,k.slot]));if(fixed.size!==locks.length)throw Error('Eine Karte darf nur einmal fixiert werden.');
 const pool=[];for(const k of cards){const c=by.get(k.id);if(!c)continue;const allowed=[...new Set([0,...list(k.talents)])].filter(s=>s===0||list(c.talents).some(t=>t.slot===s)),lock=fixed.get(k.id),slots=lock===undefined||lock===-1?allowed:allowed.filter(s=>s===lock);if(!slots.length)throw Error('Fixiertes Talent nicht freigeschaltet.');pool.push({id:k.id,locked:fixed.has(k.id),profiles:slots.map(s=>v3Profile(c,s,skills,mode))});}
 if([...fixed.keys()].some(id=>!pool.some(k=>k.id===id)))throw Error('Fixierte Karte nicht vorhanden.');return pool;
}
function v3Score(p,mode,history,withHistory=false,bank=V3_BANK){
 const hp=p.reduce((s,x)=>s+x.hp,0),st=zeros(),g=zeros(),d=zeros(),h=zeros(),def=zeros(),synergyE=zeros(),bonus=zeros();
 let income=p.reduce((s,x)=>s+x.income,0),bankGross=0,teamRes=0,amp=p.reduce((s,x)=>s+x.amp,0),heartRes=p.reduce((s,x)=>s+x.heartRes,0);
 let baseD=0,baseH=0,sy=0,control=0,drain=0,jackpot=0,effHp=0,incomeAvg=0,ampValue=0;
 const phases=[{damage:0,heal:0,bonus:0,drain:0,jackpot:0},{damage:0,heal:0,bonus:0,drain:0,jackpot:0}];
 for(const e of ELS)for(const x of p){st[e]+=x.start[e];def[e]+=x.hp/(1-clamp(x.res[e],-50,50)/100);}
 Object.assign(bonus,st);
 for(let i=0;i<V3_TURNS;i++){const phase=phases[i<4?0:1],weight=i<4?.45/4:.55/8;
  bankGross+=Math.max(0,income)+(i+1);incomeAvg+=income*weight;teamRes+=heartRes;
  let td=0,th=0,ts=0,tj=0,tl=0;
  for(const x of p){const z=x.turns[i];let rawD=z.flat,rawH=z.flatHeal,scaledD=z.flat,scaledH=z.flatHeal;
   for(const e of ELS){const mult=Math.max(0,1+.10*bonus[e]),bd=z.d[e],bh=z.h[e]+z.v[e];rawD+=bd;rawH+=bh;scaledD+=bd*mult;scaledH+=bh*mult;d[e]+=bd*weight;h[e]+=bh*weight;synergyE[e]+=(bd+.65*bh)*(mult-1)*weight;}
   // Brutal bypass is strategic evidence, not a guessed enemy resistance bonus.
   const deltaD=(scaledD-rawD),deltaH=(scaledH-rawH);baseD+=rawD*weight;baseH+=rawH*weight;sy+=(deltaD+.65*deltaH)*weight;ampValue+=(scaledD+.65*scaledH)*amp*weight;
   const jd=z.jackpot*bankGross*bank;tj+=jd;jackpot+=jd*weight;tl+=z.drain;drain+=z.drain*weight;td+=scaledD*(1+amp)+jd;th+=scaledH*(1+amp);ts+=deltaD+.65*deltaH;control+=z.control*weight;
   for(const e of ELS)effHp+=Math.max(0,x.hp+x.lifeGrow*i)/(1-clamp(x.res[e]+teamRes,-50,50)/100)/ELS.length*weight;
  }
  // Shared bonuses are credited only on subsequent turns to avoid assuming within-turn execution order.
  for(const e of ELS){let inc=0;for(const x of p)inc+=x.turns[i].g[e];bonus[e]+=inc;g[e]+=inc/V3_TURNS;}
  for(const x of p)income+=x.turns[i].incomeGrow;
  phase.damage+=td;phase.heal+=th;phase.bonus+=ts;phase.drain+=tl;phase.jackpot+=tj;
 }
 phases.forEach((q,i)=>{for(const k of Object.keys(q))q[k]/=i===0?4:8;});
 const farm=ELS.includes(mode)?bonus[mode]:0,weights=V3_WEIGHTS[mode]||V3_WEIGHTS.balanced;
 // Max-HP drain is a separate pressure term; discounted for unknown target state and recovery interaction.
 const metrics=[baseD+jackpot+.5*drain,baseH,effHp/30,incomeAvg*2,control*12,sy+ampValue];
 const base=ELS.includes(mode)?farm:mode==='economy'?incomeAvg:metrics.reduce((s,v,i)=>s+v*weights[i],0);
 const hist=history.get(deckKeyV2(p))||{w:0,l:0},n=hist.w+hist.l,posterior=(hist.w+5)/(n+10),adjustment=withHistory&&!ELS.includes(mode)&&mode!=='economy'?clamp((posterior-.5)*.10,-.05,.05):0;
 return {p:[...p],score:base*(1+adjustment),base,hp,effHp,damage:baseD,heal:baseH,income:incomeAvg,control,synergy:sy+ampValue,synergyE,g,st,d,h,def,heartRes,teamAmp:amp,unknown:p.reduce((s,x)=>s+x.unknown,0),risks:0,farm,hist,n,posterior,adjustment,phases,drain,jackpot,metrics,weights,bank,roles:[...new Set(p.flatMap(x=>x.roles))]};
}
async function rankDecksV3(mode,locks,withHistory,onProgress=()=>{},cancel=()=>false,limit=10){
 const snapshot=data,cat=catalog,fullPool=v3Pool(snapshot.cards,byId,[],mode),pool=v3Pool(snapshot.cards,byId,locks,mode),fixed=pool.filter(k=>k.locked),free=pool.filter(k=>!k.locked),hist=historyV2(snapshot.matches.filter(m=>m.bot===false)),results=[];let combinations=0,variants=0;
 if(fixed.length>4||pool.length<4)throw Error('Mindestens vier verschiedene erkannte Karten erforderlich.');
 const needed=4-fixed.length,dp=Array(needed+1).fill(0);dp[0]=1;for(const k of free)for(let i=needed;i>0;i--)dp[i]+=dp[i-1]*k.profiles.length;const total=dp[needed]*fixed.reduce((v,k)=>v*k.profiles.length,1);
 if(total>V3_LIMIT)throw Error('Mehr als '+V3_LIMIT.toLocaleString('de-CH')+' Talentvarianten im erweiterten Modell. Bitte Karten fixieren; keine stille Kürzung.');
 function* sets(at,chosen){if(chosen.length===needed){yield [...fixed,...chosen];return;}for(let i=at;i<=free.length-(needed-chosen.length);i++){chosen.push(free[i]);yield* sets(i+1,chosen);chosen.pop();}}
 function* variantsFor(items,at,p){if(at===4){yield p.slice();return;}for(const x of items[at].profiles){p.push(x);yield* variantsFor(items,at+1,p);p.pop();}}
 for(const items of sets(0,[])){let best=null;for(const p of variantsFor(items,0,[])){if(cancel()||data!==snapshot||catalog!==cat)throw Error('Berechnung abgebrochen oder Daten geändert.');const z=v3Score(p,mode,hist,withHistory);variants++;if(!best||z.score>best.score)best=z;if(variants%500===0){onProgress(variants,total);await new Promise(r=>setTimeout(r,0));}}
  combinations++;if(best){results.push(best);results.sort((a,b)=>b.score-a.score);if(results.length>limit)results.pop();}}
 onProgress(variants,total);
 const baseline=snapshot.decks.map(deck=>{const p=deck.cards.map(k=>fullPool.find(x=>x.id===k.id)?.profiles.find(x=>x.slot===k.talent));return {name:deck.name,r:p.length===4&&p.every(Boolean)&&new Set(p.map(x=>x.id)).size===4?v3Score(p,mode,hist,withHistory):null};});
 return {results,combinations,variants,baseline};
}
function v3Explain(r){const lines=[],e=ELS.slice().sort((a,b)=>r.synergyE[b]-r.synergyE[a])[0],late=r.phases[1],early=r.phases[0];
 if(r.synergyE[e]>0)lines.push('Elementmotor '+elementsDE[e]+': '+fmtV2(r.g[e])+' Bonus/Zug, '+fmtV2(r.d[e])+' Grundschaden/Zug; Erzeuger und Verbraucher gemeinsam betrachten.');
 else lines.push('Kein klarer gemeinsamer Elementmotor im Szenario.');
 lines.push('Kampfphasen: '+fmtV2(early.damage)+' → '+fmtV2(late.damage)+' potenzieller Schaden/Zug; keine Überlebens- oder Gegnerprognose.');
 if(r.drain>0)lines.push('Max-LP-Entzug '+fmtV2(r.drain)+'/Zug separat; im Score zu 50 % als Druck gewichtet.');
 if(r.jackpot>0)lines.push('Jackpot hängt vom verfügbaren Konto ab: Szenario mit 25 % der kumulierten Bruttoeinnahmen. Shopkäufe können diesen Beitrag stark senken.');
 if(r.heartRes>0)lines.push('Resistenzherz '+fmtV2(r.heartRes)+'/Zug: Team-Haltbarkeit bei lebendem Träger, Widerstände im Szenario auf ±50 % begrenzt.');
 const debuff=ELS.filter(e=>r.p.some(x=>x.turns.some(z=>z.debuff[e]>0))&&r.d[e]>0);if(debuff.length)lines.push('Potenzielle Resistenzsenkungs-Synergie: '+debuff.map(e=>elementsDE[e]).join(', ')+'. Nicht zusätzlich bepunktet (Ziel/Dauer unbekannt).');
 if(r.p.some(x=>x.brutal))lines.push('Brutal ermöglicht Resistenz-, Schild- und Provokationsumgehung. Kein fiktiver Gegnerbonus eingerechnet.');
 if(r.unknown)lines.push(r.unknown+' nicht vollständig modellierte Effektgruppen; keine pauschale Bestrafung der Karten, Rangfolge entsprechend unsicher.');
 if(r.roles.length)lines.push('Rollen (heuristisch): '+r.roles.join(', ')+'.');
 lines.push('Tox-Ideen bei passendem Angebot: '+(r.d[e]>0?elementsDE[e]+'-Herz für passenden Schaden; ':'Elementherz passend zur Schadensquelle; ')+(r.heal<r.damage*.25?'Heilung/Schutz bei fragilen Karten.':'Berserk bzw. Schutz für zentrale Erzeuger prüfen.')+' Keine angenommenen Shoppreise oder Dropchancen.');return lines;
}
function v3Details(box,r,mode,withHistory){const b=el('details');b.append(el('summary','Kampfphasen, Rollen und Modellannahmen'),table(['Phase','Potenzial Schaden/Zug','Potenzial Heilung/Zug','Max-LP-Druck/Zug','Jackpot/Zug'],r.phases.map((x,i)=>[i?'Züge 5–12':'Züge 1–4',fmtV2(x.damage),fmtV2(x.heal),fmtV2(x.drain),fmtV2(x.jackpot)])));
 b.append(table(['Karte','Rollen','Strategische Hinweise'],r.p.map(x=>[name(x.id),x.roles.join(' / ')||'–',x.signals.join(' · ')||'–'])));
 if(!ELS.includes(mode)&&mode!=='economy')b.append(table(['Scorebeitrag','Punkte'],['Angriff inkl. bedingtem Druck','Heilung','Haltbarkeit','Economy','Kontrolle','Synergie'].map((k,i)=>[k,fmtV2(r.metrics[i]*r.weights[i])])));
 if(r.jackpot>0){const low=v3Score(r.p,mode,new Map(),false,0),high=v3Score(r.p,mode,new Map(),false,.5);b.append(el('p','Kontostand-Sensitivität (0 / 25 / 50 % Bruttoeinnahmen, ohne Historie): '+fmtV2(low.score)+' / '+fmtV2(r.base)+' / '+fmtV2(high.score)+' Modellpunkte. Keine echte Gewinnprognose.'));}
 box.append(b);}


// Strategic stress test 3.1: stochastic events against explicit synthetic pressure,
// not a reconstruction of server combat. No calls to the legacy battle lab.
const V31_SHORTLIST=48,V31_REPS=16;
const V31_SCENARIOS=[{id:'light',pressure:120,growth:16,resistance:10,focus:false,bank:.5},{id:'focus',pressure:190,growth:24,resistance:20,focus:true,bank:.25},{id:'heavy',pressure:260,growth:32,resistance:30,focus:true,bank:0}];
const V31_ACTIONS=new Set(['damage','DamageAll','healTarget','healCaster','healCasterWithoutElement','healAllPlayerCard','healPVmaxTarget','healPVmaxCaster','AddAllPlayerAttack','AddAllPlayerAttackRandomTeam','AddAllPlayerAttackWithCardType','DamageWithCardElement','AddAllPlayerAttackCountActivation1','DamageCasterSpamton','AddSpamtonGenerationCaster','StealOppHPMax','AddCardCriticChance','AddCardCriticRatio','AddCardMiss','AddAllPlayerCritick','AddAllPlayerMiss','AddAllPlayerResistance','AddCardResistance','AddCardBaseDamage','AddAbilityBaseDamage','AddAllPlayerHPMax','AddCardHPMax','DamageOpponentHPMAX','AddOppCardResistance','AddOppCardCriticChance','AddOppCardCriticRatio','AddOppCardBaseDamage','AddOppCardMiss','AddOppAbilityMiss','AddAllOpponentCritick','AddOppCardBaseDamageCountActivation1','SetHPInPercent','AddOppHPMax','Resurection','AddCooldown','ResetCooldownTarget','StealElement','_NULL']);
function v31Random(seed){let x=seed>>>0;return ()=>{x=(x+0x6D2B79F5)>>>0;let t=Math.imul(x^(x>>>15),x|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296;};}
function v31Roll(x,rng){const lo=Math.min(x.min,x.max),hi=Math.max(x.min,x.max);return Number.isInteger(lo)&&Number.isInteger(hi)?lo+Math.floor(rng()*(hi-lo+1)):lo+rng()*(hi-lo);}
function v31Compile(c,slot,skills){
 const issues=new Set(),mark=x=>issues.add(x),p={id:c.id,slot,element:c.element,hp:c.hp,income:c.spamton,res:{...c.resistances},start:zeros(),heart:zeros(),resilience:zeros(),teamStartRes:zeros(),crit:0,critMult:0,precision:0,base:0,amp:0,regen:0,vamp:0,aoe:0,erosion:0,heartRes:0,lifeGrow:0,phoenix:0,cemetery:0,reflect:0,counter:0,poison:0,critOnHit:0,baseOnDeath:0,steel:0,perTurnCrit:0,perTurnPrecision:0,startBank:0,echo:0,life8:false,reset:false,tenacity:false,brutal:false,punch:false,taunt:false,lowTaunt:false,mult:1,initial:0,cdDelta:0,abilities:[],total:0,covered:0};
 if(!v3Finite(p.hp)||p.hp<=0||!v3Finite(p.income)||ELS.some(e=>!v3Finite(p.res[e])))throw Error('Basiswerte fehlen: '+c.name);
 const talent=list(c.talents).find(t=>t.slot===slot),passives=[...list(c.skills)];
 if(talent?.grantsSkill&&!passives.some(s=>s.id===talent.grantsSkill)){const s=skills.get(talent.grantsSkill);if(s)passives.push(s);else mark('Talent-Passiv nicht verfügbar: '+talent.grantsSkill);}
 if(slot&&!talent)mark('Talent unbekannt');
 for(const s of passives){p.total++;const id=String(s.id||''),v=s.value,m=/^Coeur(Feu|Eau|Nature|Terre|Lumiere|Ombre)_[A-Z]$/.exec(id);let ok=true;
  if(m&&v3Finite(v))p.heart[heartMap[m[1]]]+=v;
  else if(!v3Finite(v))ok=false;
  else if(/^Spamland_/.test(id))p.income+=v;
  else if(/^Primitive heal_/.test(id))p.regen+=v/100;
  else if(/^Life Steal_/.test(id))p.vamp=Math.max(p.vamp,v/100);
  else if(/^Aoe_/.test(id))p.aoe=Math.max(p.aoe,v/100);
  else if(/^Berserk_/.test(id))p.amp+=v/100;
  else if(/^CoeurResistance_/.test(id))p.heartRes+=v;
  else if(/^CoeurVital_/.test(id))p.lifeGrow+=v;
  else if(/^Phoenix_/.test(id))p.phoenix=Math.max(p.phoenix,v/100);
  else if(/^Cimetiere_/.test(id))p.cemetery+=v;
  else if(/^Erosion_/.test(id))p.erosion=Math.max(p.erosion,v/100);
  else if(/^ContreCoup_/.test(id))p.counter+=v/100;
  else if(/^Reflect_/.test(id))p.reflect+=v/100;
  else if(/^Poison_/.test(id))p.poison=Math.max(p.poison,v/100);
  else if(/^Tenacite_/.test(id))p.tenacity=true;
  else if(/^Brut_/.test(id))p.brutal=true;
  else if(/^Reset_/.test(id))p.reset=true;
  else if(/^PunchingBag_/.test(id))p.punch=true;
  else if(/^Taunt_/.test(id))p.taunt=true;
  else if(/^Multiplicator_/.test(id))p.mult=2;
  else if(/^Eternity_/.test(id))p.cdDelta+=1;
  else if(/^Temporality_/.test(id))p.cdDelta-=1;
  else ok=false;
  if(ok)p.covered++;else mark('Passiv: '+(s.name||id)+' ('+id+')');
 }
 if(talent){p.total++;let ok=true;const txt=String(talent.effect||''),cond=/(solange|wenn |sobald|stirbt|jede[sr]? Mal|pro Zug|verwandelt|zufällig|zu Beginn von Zug|nach dem|unter 50)/i.test(txt);
  for(const a of list(talent.actions)){const v=v3Mean(a),e=a.element,ef=a.effect;
   if(v===null){ok=false;continue;}
   if(talent.grantsSkill&&ef==='AddS'+talent.grantsSkill&&passives.some(s=>s.id===talent.grantsSkill))continue;
   if(talent.id==='Resilience'&&ef==='AddCardResistance'&&ELS.includes(e))p.resilience[e]+=v;
   else if(ef==='AddCardCriticChance'&&/jedes Mal.*Schaden.*erleidet/i.test(txt))p.critOnHit+=v;
   else if(ef==='AddCardBaseDamage'&&/jedes Mal.*stirbt/i.test(txt))p.baseOnDeath+=v;
   else if(ef==='AddSCoeurAcier')p.steel+=1;
   else if(ef==='AddOppCardCriticChance'&&/pro Zug/i.test(txt))p.perTurnCrit+=v;
   else if(ef==='AddOppCardMiss'&&/pro Zug/i.test(txt))p.perTurnPrecision-=v;
   else if(ef==='MultiplyAllHP_x2'&&/Zug 8/i.test(txt))p.life8=true;
   else if(ef==='AddSRoulette')p.echo+=.10;
   else if(ef==='AddSResonance')p.echo+=.05;
   else if(ef==='AddSpamton'&&/Spielbeginn/i.test(txt))p.startBank+=v;
   else if((ef==='_NULL'||ef==='RemoveTauntRunning')&&/Provokation.*unter 50/i.test(txt))p.lowTaunt=true;
   else if(!cond&&ef==='AddCardHPMax')p.hp+=v;
   else if(!cond&&ef==='AddCardCriticChance')p.crit+=v;
   else if(!cond&&ef==='AddCardCriticRatio')p.critMult+=v;
   else if(!cond&&ef==='AddCardMiss')p.precision-=v;
   else if(!cond&&ef==='AddCardResistance'&&ELS.includes(e))p.res[e]+=v;
   else if(!cond&&ef==='AddOppCardResistance'&&ELS.includes(e)&&/verbündeten Karten/i.test(txt))p.teamStartRes[e]+=v;
   else if(!cond&&ef==='AddSpamtonGenerationCaster')p.income+=v;
   else if(!cond&&ef==='AddAllPlayerAttack')for(const k of ELS){if(e==null||e===k)p.start[k]+=v;}
   else ok=false;
  }
  if(!list(talent.actions).length&&!talent.grantsSkill)ok=false;
  if(ok)p.covered++;else mark('Talent: '+talent.name+' – '+txt);
 }
 for(const a of list(c.abilities)){
  p.total++;const txt=String(a.effect||''),rich=String(a.effectRich||''),label=a.name||a.id,acts=list(a.actions),choice=/\bWahl\b|\bChoice\b|\bChoix\b/i.test(txt),branches=choice?[...new Set(acts.map(x=>x.chain).filter(v=>Number.isInteger(v)&&v>0))]:[];
  let ok=true;const unknown=x=>{ok=false;mark(label+': '+x);};
  if(!v3Finite(a.cooldown)||!v3Finite(a.precision)||!v3Finite(a.critChance)||!v3Finite(a.critMultiplier)){unknown('Aktivierungswerte fehlen');continue;}
  if(choice&&!branches.length){unknown('Wahlzweige unklar');continue;}
  const cost=txt.match(/\[Kosten\s+(\d+)\s+(LP|Feuer|Wasser|Natur|Erde|Licht|Schatten)\]/i),costElements={feuer:'fire',wasser:'water',natur:'nature',erde:'earth',licht:'light',schatten:'shadow',lp:'hp'};
  if(/Kosten|Cost|Coût/i.test(txt)&&!cost){unknown('Kosten nicht auflösbar');continue;}
  if(/Absorbiert|verwandelt|Metamorph|ersetzt, was|Immunität/i.test(txt)){unknown('komplexer Ziel-/Passivwechsel, Fähigkeit ausgelassen');continue;}
  if(/Nebel|Einfrieren|Verschwinden|Immunität/i.test(txt))unknown('Statuswirkung nicht vollständig im Druckszenario');
  if(/Echo/i.test(txt)&&!(/Echo\s*\(\s*\d+(?:[.,]\d+)?\s*%/i.test(txt)))unknown('Echo-Wert unbekannt');
  const echo=txt.match(/Echo\s*\(\s*(\d+(?:[.,]\d+)?)\s*%/i),castVamp=rich.includes('{kw:tox.Life Steal_R}')?.5:0;
  if(/Vampirismus/i.test(txt)&&!castVamp&&!p.vamp)unknown('Vampirismus-Stärke fehlt');
  const critOnly=/bei kritischem Treffer|bei kritischem|on critical hit/i.test(txt),board=/auf alle gegnerischen Karten|an allen gegnerischen Karten/i.test(txt);
  const safe=[];
  for(const x of acts){if(!V31_ACTIONS.has(x.effect)||v3Mean(x)===null){unknown('Aktionscode '+x.effect);continue;}
   if(x.effect==='_NULL'){if(!/Provokation|Einfrieren/i.test(txt))unknown('Spezialaktion ohne Aktionscode');continue;}
   if(x.effect==='StealElement'){unknown('gegnerische Elementbank nicht modelliert');continue;}
   if(x.effect==='AddOppAbilityMiss'||x.effect==='ResetCooldownTarget'){unknown('kein gegnerischer Fähigkeitsplan');continue;}
   if(x.effect==='AddCooldown'&&x.min>0){unknown('gegnerische Abklingzeit im Druckszenario nicht modelliert');continue;}
   if(x.effect==='AddAllOpponentCritick'||x.effect==='AddOppCardCriticRatio'&&/allen Karten auf dem Feld/i.test(txt))unknown('Gegnerseite des globalen Effekts fehlt');
   if(x.effect==='AddOppCardMiss'&&x.min>0){unknown('gegnerische Präzision im Druckszenario nicht modelliert');continue;}
   if(x.effect==='AddOppCardResistance'&&x.min>=0&&!/Heilt|verbündet/i.test(txt)){unknown('Resistenzziel unklar');continue;}
   if(x.effect==='AddOppHPMax'&&x.min<0){unknown('LP-Transferziel unklar');continue;}
   if(x.effect==='SetHPInPercent'){unknown('LP-Setzungsziel unklar');continue;}
   if(x.effect==='AddOppCardCriticChance'&&!/Heilt|verbündet|Präzision|Grundschaden/i.test(txt)){unknown('Krit-Ziel unklar');continue;}
   if(x.effect==='DamageOpponentHPMAX')unknown('Prozent-LP-Schaden: Multiplikator-/Resistenzregel nicht verifiziert');
   if(x.effect==='AddCardHPMax'||x.effect==='AddAllPlayerHPMax'||x.effect==='AddOppHPMax')if(!/LP und max\. LP/i.test(txt))unknown('Max-LP-Änderung: gleichzeitige aktuelle LP-Änderung angenommen');
   safe.push({...x,critOnly:critOnly&&['AddCardCriticChance','AddOppCardCriticChance','AddCooldown'].includes(x.effect)});
  }
  if(!safe.length&&!/Provokation/i.test(txt)){unknown('keine auswertbare Aktion');continue;}
  p.abilities.push({label,actions:safe,choice,branches,board,txt,precision:a.precision,crit:a.critChance,mult:a.critMultiplier,cd:Math.max(1,Math.ceil(a.cooldown+p.cdDelta)),initial:Math.max(1,Math.ceil((a.initialCooldown??a.cooldown)+p.cdDelta)),limit:a.uses>0?Math.floor(a.uses):Infinity,echo:clamp((echo?Number(echo[1].replace(',','.'))/100:0)+p.echo,0,1),reset:clamp((a.cooldownResetChance||0)/100,0,1),castVamp,taunt:/Provokation.*(?:an|Anwender)/i.test(txt)?Math.max(1,a.duration||1):0,cost:cost?{value:Number(cost[1]),element:costElements[cost[2].toLowerCase()]}:null});
  if(ok)p.covered++;
 }
 p.issues=[...issues];return p;
}
function v31Trial(profiles,mode,scenario,seed,trace=false){
 const rng=v31Random(seed),pick=a=>a[Math.floor(rng()*a.length)],living=a=>a.filter(x=>x.hp>0);
 const own=profiles.map((p,i)=>({p,pos:i,hp:p.hp,maxHp:p.hp,res:{...p.res},income:p.income,crit:p.crit,critMult:p.critMult,precision:p.precision,base:p.base,phoenix:p.phoenix,tenacity:p.tenacity,taunt:0,deadAt:0,abilities:p.abilities.map(a=>({...a,next:a.initial,used:0,base:0})),damage:0,heal:0,vamp:0,generated:0,casts:0}));
 const enemy=Array.from({length:4},(_,i)=>({pos:i,hp:800,maxHp:800,res:Object.fromEntries(ELS.map(e=>[e,scenario.resistance])),poison:0,poisonTurns:0}));
 const bonus=zeros(),start=zeros();let damage=0,heal=0,vampHeal=0,drain=0,generated=0,incomeTotal=0,bank=profiles.reduce((s,p)=>s+p.startBank,0),survival=0,deathCount=0,killCount=0;const events=[],turns=[];
 for(const p of profiles)for(const e of ELS){bonus[e]+=p.start[e];start[e]+=p.start[e];for(const k of own)k.res[e]+=p.teamStartRes[e];}
 const healOne=(c,v,source,leech=false)=>{if(!c||c.hp<=0)return 0;const n=Math.max(0,Math.min(c.maxHp-c.hp,v));c.hp+=n;heal+=n;if(source)source.heal+=n;if(leech){vampHeal+=n;source.vamp+=n;}return n;};
 const grow=(c,v)=>{const old=c.maxHp;c.maxHp=Math.max(1,old+v);c.hp=Math.min(c.maxHp,Math.max(0,c.hp+c.maxHp-old));};
 function death(c,turn,isOwn){if(c.hp>0)return; if(isOwn&&c.tenacity){c.tenacity=false;c.hp=1;return;}if(isOwn&&c.phoenix>0){c.hp=c.maxHp*c.phoenix;c.phoenix=0;return;}
  if(isOwn){c.deadAt=turn;deathCount++;bank+=50;}else killCount++;
  for(const x of living(own)){for(const e of ELS)bonus[e]+=x.p.cemetery;x.base+=x.p.baseOnDeath;}
 }
 function hit(c,v,turn,source){if(!c||c.hp<=0)return 0;const n=Math.max(0,Math.min(c.hp,v));c.hp-=n;damage+=n;if(source)source.damage+=n;death(c,turn,false);return n;}
 function addBonus(c,e,v,random=false){const es=random?[pick(ELS)]:e==null?ELS:[e];for(const k of es){bonus[k]=Math.max(0,bonus[k]+v);generated+=v;if(c)c.generated+=v;}if(trace&&random)events.push({type:'randomElement',card:c.p.id,element:es[0],value:v});}
 const target=(e,brutal=false)=>living(enemy).sort((a,b)=>a.hp/Math.max(.01,1-(brutal?0:a.res[e]||0)/100)-b.hp/Math.max(.01,1-(brutal?0:b.res[e]||0)/100))[0];
 const ally=()=>living(own).sort((a,b)=>(b.maxHp-b.hp)-(a.maxHp-a.hp))[0];
 const resist=(x,e)=>clamp(x.res[e]+(x.hp<x.maxHp/2?(x.p.resilience[e]||0):0),-50,50);
 for(let turn=1;turn<=V3_TURNS;turn++){
  const live=living(own);let income=live.reduce((s,x)=>s+x.income,0);incomeTotal+=income;bank+=(Math.max(0,income)+turn)*scenario.bank;
  for(const c of live){if(c.p.life8&&turn===8){c.hp*=2;c.maxHp*=2;}grow(c,c.p.lifeGrow);healOne(c,c.maxHp*c.p.regen,c);for(const e of ELS){addBonus(c,e,c.p.heart[e]);for(const x of live)x.res[e]+=c.p.heartRes;}for(const x of live){x.crit+=c.p.perTurnCrit;x.precision+=c.p.perTurnPrecision;}}
  // Previous-turn bonus snapshot: avoids relying on unknown server activation order.
  const prior={...bonus};
  for(const c of live){
   if(c.hp<=0)continue;
   for(const a of c.abilities){
    if(c.hp<=0||a.next>turn||a.used>=a.limit)continue;
    if(a.cost&&(a.cost.element==='hp'?c.hp<=a.cost.value:bonus[a.cost.element]<a.cost.value))continue;
    if(a.cost){if(a.cost.element==='hp')c.hp-=a.cost.value;else bonus[a.cost.element]-=a.cost.value;}
    a.used++;c.casts++;a.next=turn+a.cd;
    const echo=rng()<a.echo,resetRoll=rng()<a.reset;if(echo||resetRoll)a.next=turn+1;
    if(rng()>=clamp((a.precision+c.precision)/100,0,1))continue;
    const chance=clamp((a.crit+c.crit)/100,0,1),critical=rng()<chance,mult=critical?Math.max(1,a.mult+c.critMult):1,amp=1+living(own).reduce((s,x)=>s+x.p.amp,0);
    if(trace)events.push({type:'cast',card:c.p.id,ability:a.label,turn,chance,critical});
    let acts=a.actions,selected=null;
    if(a.choice&&a.branches.length){const value=k=>acts.filter(x=>x.chain===k).reduce((s,x)=>s+Math.max(0,v3Mean(x))*(x.kind==='damage'?1:x.kind==='heal'?(mode==='defensive'?1.5:.65)*(ally()?Math.min(1,(ally().maxHp-ally().hp)/Math.max(1,v3Mean(x))):0):0),0),best=Math.max(...a.branches.map(value));selected=pick(a.branches.filter(k=>value(k)===best));acts=acts.filter(x=>!x.chain||x.chain===selected);}
    let dealt=0,kills=killCount,foe=null,friend=null;if(a.taunt||c.p.taunt)c.taunt=Math.max(a.taunt,1);
    const emult=e=>Math.max(0,1+.1*(prior[e]||0)*c.p.mult);
    const hpEffect=(x,v)=>{const old=x.hp;grow(x,v);if(x.hp<=0&&old>0)death(x,turn,own.includes(x));};
    for(const x of acts){
     if(c.hp<=0)break;if(x.critOnly&&!critical)continue;
     const ef=x.effect,v=v31Roll(x,rng),e=ef==='DamageWithCardElement'||ef==='AddAllPlayerAttackWithCardType'?c.p.element:x.element;
     if(!foe||foe.hp<=0)foe=target(e,c.p.brutal);if(!friend||friend.hp<=0)friend=ally();
     if(['damage','DamageAll','DamageWithCardElement','DamageOpponentHPMAX','DamageCasterSpamton'].includes(ef)){
      const all=ef==='DamageAll'||a.board&&!a.choice,targets=all?living(enemy):foe?[foe]:[];
      for(const z of targets){const base=ef==='DamageCasterSpamton'?bank:ef==='DamageOpponentHPMAX'?z.maxHp*v/100:Math.max(0,v+c.base+a.base),raw=base*mult*amp*(ef==='DamageCasterSpamton'||ef==='DamageOpponentHPMAX'?1:emult(e))*(ef==='DamageCasterSpamton'||ef==='DamageOpponentHPMAX'||c.p.brutal?1:1-clamp(z.res[e]||0,-50,50)/100);
       const n=hit(z,raw,turn,c);dealt+=n;
       if(z.hp>0&&c.p.erosion){const cut=Math.min(z.maxHp-1,n*c.p.erosion);z.maxHp-=cut;z.hp=Math.min(z.hp,z.maxHp);drain+=cut;}
       if(z.hp>0&&c.p.poison){z.poison=c.p.poison;z.poisonTurns=3;}
       if(!all&&c.p.aoe>0)for(const adj of living(enemy).filter(y=>Math.abs(y.pos-z.pos)===1))dealt+=hit(adj,n*c.p.aoe,turn,c);
      }
     }else if(['healTarget','healCaster','healCasterWithoutElement','healAllPlayerCard','healPVmaxTarget','healPVmaxCaster'].includes(ef)){
      const self=ef==='healCaster'||ef==='healCasterWithoutElement'||ef==='healPVmaxCaster'||ef==='healPVmaxTarget'&&/Heilt sich/i.test(a.txt),all=ef==='healAllPlayerCard',targets=all?living(own):self?[c]:friend?[friend]:[];
      const element=e==null&&/zufälligen Element/i.test(a.txt)?pick(ELS):e;
      for(const z of targets){const n=healOne(z,(x.percent?z.maxHp*v/100:Math.max(0,v+c.base+a.base)*emult(element))*mult*amp,c);if(!all&&!self&&c.p.aoe>0)for(const adj of living(own).filter(y=>Math.abs(y.pos-z.pos)===1))healOne(adj,n*c.p.aoe,c);}
     }else if(['AddAllPlayerAttack','AddAllPlayerAttackRandomTeam','AddAllPlayerAttackWithCardType','AddAllPlayerAttackCountActivation1'].includes(ef))addBonus(c,e,v+(ef==='AddAllPlayerAttackCountActivation1'?a.used-1:0),ef==='AddAllPlayerAttackRandomTeam');
     else if(ef==='AddCardCriticChance')c.crit+=v;
     else if(ef==='AddCardCriticRatio')c.critMult+=v;
     else if(ef==='AddCardMiss')c.precision-=v;
     else if(ef==='AddCardBaseDamage')c.base+=v;
     else if(ef==='AddAbilityBaseDamage')a.base+=v;
     else if(ef==='AddSpamtonGenerationCaster')c.income+=v;
     else if(ef==='AddCardResistance'&&ELS.includes(e))c.res[e]+=v;
     else if(ef==='AddAllPlayerResistance')for(const z of living(own))for(const k of ELS)z.res[k]+=v;
     else if(ef==='AddAllPlayerCritick'||ef==='AddAllOpponentCritick')for(const z of living(own))z.crit+=v;
     else if(ef==='AddAllPlayerMiss')for(const z of living(own))z.precision-=v;
     else if(ef==='AddOppCardCriticChance'&&friend){const z=/zufälligen verbündeten Karte/i.test(a.txt)?pick(living(own)):friend;if(z)z.crit+=v;}
     else if(ef==='AddOppCardCriticRatio'){if(/allen Karten auf dem Feld/i.test(a.txt))for(const z of living(own))z.critMult+=v;else if(friend)friend.critMult+=v;}
     else if(ef==='AddOppCardMiss'&&friend)friend.precision-=v;
     else if(ef==='AddOppCardBaseDamage'){const targets=/allen verbündeten Karten/i.test(a.txt)?living(own):friend?[friend]:[];for(const z of targets)z.base+=v;}
     else if(ef==='AddOppCardBaseDamageCountActivation1'){const z=pick(living(own));if(z)z.base+=v+a.used-1;}
     else if(ef==='AddCardHPMax')hpEffect(c,v);
     else if(ef==='AddAllPlayerHPMax')for(const z of living(own))hpEffect(z,v);
     else if(ef==='AddOppHPMax'&&friend)hpEffect(friend,v);
     else if(ef==='StealOppHPMax'){let sum=0;for(const z of living(enemy)){const n=Math.min(z.maxHp-1,Math.abs(v));z.maxHp-=n;z.hp=Math.min(z.hp,z.maxHp);sum+=n;}drain+=sum;grow(c,sum);}
     else if(ef==='AddOppCardResistance'){const z=v<0?foe:friend;if(z){const k=e??pick(ELS);z.res[k]+=v;}}
     else if(ef==='Resurection'){const z=own.filter(y=>y.hp<=0).sort((a,b)=>b.deadAt-a.deadAt)[0];if(z)z.hp=z.maxHp*clamp(v/100,0,1);}
     else if(ef==='AddCooldown'&&v<0){for(const z of /allen verbündeten Karten/i.test(a.txt)?living(own):friend?[friend]:[])for(const skill of z.abilities)skill.next=Math.max(turn+1,skill.next+v);}
    }
    // Only actual target HP damage, capped by missing caster HP; no heal on miss or overkill.
    healOne(c,dealt*Math.max(c.p.vamp,a.castVamp),c,true);
    if(c.hp>0&&c.p.counter>0&&dealt>0){c.hp-=Math.min(c.hp,dealt*c.p.counter);death(c,turn,true);}
    if(c.p.reset&&killCount>kills)a.next=turn+1; // no unverified same-turn repeat
   }
  }
  for(const z of living(enemy))if(z.poisonTurns>0){hit(z,z.maxHp*z.poison,turn,null);z.poisonTurns--;}
  // Synthetic opponent pressure; no opponent card AI, no claim of match result.
  const incoming=(scenario.pressure+scenario.growth*(turn-1))*living(enemy).length/4;
  let remaining=incoming;for(let j=0;j<4;j++){const ls=living(own);if(!ls.length||remaining<=0)break;const taunted=ls.filter(x=>x.taunt>0||x.p.lowTaunt&&x.hp<x.maxHp/2),eligible=taunted.length?taunted:ls,c=scenario.focus?eligible.slice().sort((a,b)=>a.hp-b.hp)[0]:pick(eligible),e=pick(ELS),raw=j===3?remaining:incoming/4;remaining-=raw;const dealt=Math.min(c.hp,raw*(1-resist(c,e)/100));c.hp-=dealt;
   if(dealt>0){c.crit+=c.p.critOnHit;for(const k of ELS)c.res[k]+=c.p.steel;if(c.p.punch)addBonus(c,c.p.element,1);if(c.p.reflect>0)hit(target(e),dealt*c.p.reflect,turn,c);}
   death(c,turn,true);
  }
  for(const c of own)c.taunt=Math.max(0,c.taunt-1);
  survival+=living(own).length;turns.push({damage,heal,alive:living(own).length,generated});
 }
 const hpRemaining=own.reduce((s,x)=>s+x.hp,0),enemyRemaining=enemy.reduce((s,x)=>s+x.hp,0);
 const weights=V3_WEIGHTS[mode]||V3_WEIGHTS.balanced;
 const metrics=[(damage+.5*drain)/V3_TURNS,heal/V3_TURNS,hpRemaining/30,incomeTotal/V3_TURNS*2,0,0];
 const score=ELS.includes(mode)?bonus[mode]:mode==='economy'?incomeTotal/V3_TURNS:metrics.reduce((s,v,i)=>s+v*weights[i],0);
 return {score,damage,heal,vampHeal,drain,generated,bonus,hpRemaining,enemyRemaining,alive:living(own).length,survival:survival/V3_TURNS,deathCount,killCount,income:incomeTotal/V3_TURNS,cards:own.map(c=>({id:c.p.id,hp:c.hp,damage:c.damage,heal:c.heal,vamp:c.vamp,generated:c.generated,casts:c.casts})),turns,events};
}
function v31Summary(rows){const mean=k=>rows.reduce((s,x)=>s+x[k],0)/rows.length,distribution=k=>{const sorted=rows.map(x=>x[k]).sort((a,b)=>a-b),avg=mean(k),sd=Math.sqrt(sorted.reduce((s,v)=>s+(v-avg)**2,0)/sorted.length),quantile=p=>sorted[Math.floor((sorted.length-1)*p)];return {mean:avg,sd,p20:quantile(.2),p80:quantile(.8),min:sorted[0],max:sorted.at(-1),cv:avg>0?sd/avg:null};},q=distribution('score'),damageDistribution=distribution('damage');
 return {n:rows.length,...q,rank:.7*q.mean+.3*q.p20,damage:damageDistribution.mean,damageDistribution,heal:mean('heal'),vampHeal:mean('vampHeal'),alive:mean('alive'),survival:mean('survival'),generated:mean('generated'),deaths:mean('deathCount'),income:mean('income')};}
function v31Evaluate(profiles,mode){const all=[],scenarios=[];for(const s of V31_SCENARIOS){const rows=[];for(let i=0;i<V31_REPS;i++)rows.push(v31Trial(profiles,mode,s,(1234567+i*7919)>>>0));all.push(...rows);scenarios.push({id:s.id,...v31Summary(rows)});}
 return {...v31Summary(all),scenarios,coverage:{covered:profiles.reduce((s,p)=>s+p.covered,0),total:profiles.reduce((s,p)=>s+p.total,0),cards:profiles.map(p=>({id:p.id,covered:p.covered,total:p.total,issues:p.issues}))}};}
async function rankDecksV31(mode,locks,withHistory,onProgress=()=>{},cancel=()=>false){
 const snapshot=data,cat=catalog,check=()=>{if(cancel()||data!==snapshot||catalog!==cat)throw Error('Berechnung abgebrochen oder Daten geändert.');};
 const initial=await rankDecksV3(mode,locks,false,onProgress,cancel,V31_SHORTLIST);check();
 const skills=new Map();for(const c of byId.values())for(const s of list(c.skills))if(s.id)skills.set(s.id,s);
 const profiles=new Map(),hist=historyV2(snapshot.matches.filter(m=>m.bot===false)),cache=new Map();
 function evaluate(r){const key=deckKeyV2(r.p);if(cache.has(key))return cache.get(key);
  const p=r.p.map(x=>{const k=x.id+':'+x.slot;if(!profiles.has(k))profiles.set(k,v31Compile(byId.get(x.id),x.slot,skills));return profiles.get(k);}),stress=v31Evaluate(p,mode),h=hist.get(key)||{w:0,l:0},n=h.w+h.l,posterior=(h.w+5)/(n+10),adjustment=withHistory&&!ELS.includes(mode)&&mode!=='economy'?clamp((posterior-.5)*.10,-.05,.05):0;
  const z={...r,staticScore:r.score,score:stress.rank*(1+adjustment),base:stress.rank,hist:h,n,posterior,adjustment,stress};cache.set(key,z);return z;
 }
 const result=[];let done=0;for(const r of initial.results){check();result.push(evaluate(r));done++;onProgress(done,initial.results.length,'stress');await new Promise(r=>setTimeout(r,0));}
 const baseline=[];for(const b of initial.baseline){check();baseline.push({name:b.name,r:b.r?evaluate(b.r):null});await new Promise(r=>setTimeout(r,0));}
 return {...initial,results:result.sort((a,b)=>b.score-a.score).slice(0,10),baseline,shortlist:initial.results.length};
}
function v31Details(box,r){const q=r.stress,b=infoBlock('Robustheitsprofil · 48 Druckszenarien');
 const dd=q.damageDistribution;b.append(table(['Kennzahl','Mittelwert','P20','P80','Std.-Abw.','CV','Min / Max'],[['Szenariopunkte',fmtV2(q.mean),fmtV2(q.p20),fmtV2(q.p80),fmtV2(q.sd),q.cv===null?'–':fmtV2(q.cv*100)+' %',fmtV2(q.min)+' / '+fmtV2(q.max)],['Effektiver Gesamtschaden',fmtV2(dd.mean),fmtV2(dd.p20),fmtV2(dd.p80),fmtV2(dd.sd),dd.cv===null?'–':fmtV2(dd.cv*100)+' %',fmtV2(dd.min)+' / '+fmtV2(dd.max)]]),table(['Szenario','Ø Punkte','P20','Ø Schaden gesamt','Schaden Std.-Abw.','Ø Heilung','Ø Vampirheilung','Ø lebende Karten am Ende'],q.scenarios.map(x=>[x.id,fmtV2(x.mean),fmtV2(x.p20),fmtV2(x.damage),fmtV2(x.damageDistribution.sd),fmtV2(x.heal),fmtV2(x.vampHeal),fmtV2(x.alive)])),el('p','Ø lebende Karten über alle Züge: '+fmtV2(q.survival)+' · Ø erzeugte Elementpunkte: '+fmtV2(q.generated)+' · statisches Modell 3.0: '+fmtV2(r.staticScore)+' (andere Einheit). Rang = 70 % Mittelwert + 30 % unteres 20%-Quantil, ggf. kleine Historienkorrektur.'),el('p','Katalogabdeckung im Druckmodell: '+q.coverage.covered+'/'+q.coverage.total+' Fähigkeiten/Passive/Talente vollständig innerhalb der angenommenen Regeln; keine Aussage über echte Spielabdeckung.','notice'),table(['Karte','Abdeckung','Nicht vollständig bewertete Effekte'],q.coverage.cards.map(x=>[name(x.id),x.covered+'/'+x.total,x.issues.join(' · ')||'–'])));
 box.append(b);}


// Deck comparison: identical evaluation configuration, no mutation of saved decks.
const CMP_REPS=16,CMP_MODES=['balanced','aggressive','defensive','economy','synergy'];
let cmpRecommendations=null,cmpPending=null,cmpDraft=null;
function cmpCards(p){return list(p).map(k=>({id:k.id,talent:k.slot??k.talent??0}));}
function cmpValidate(deck,by,owned){
 const cards=deck?.cards;
 if(!Array.isArray(cards)||cards.length!==4||new Set(cards.map(k=>k.id)).size!==4)throw Error('Genau vier verschiedene Karten erforderlich.');
 for(const k of cards){const c=by.get(k.id),o=owned.get(k.id);if(!c||!o)throw Error('Karte fehlt im Katalog oder im Besitz.');if(!Number.isInteger(k.talent)||k.talent<0||k.talent>3||k.talent!==0&&(!list(o.talents).includes(k.talent)||!list(c.talents).some(x=>x.slot===k.talent)))throw Error('Talent fehlt oder ist nicht freigeschaltet: '+c.name);}
 return cards;
}
function cmpHistory(deck,matches){
 const key=deckKeyV2(deck.cards),groups={human:{games:0,w:0,l:0,draws:0,unknown:0},unknownBot:{games:0,w:0,l:0,draws:0,unknown:0},bot:{games:0,w:0,l:0,draws:0,unknown:0}};
 for(const m of list(matches)){if(m.mode!=='Ranked'||list(m.cards).length!==4||deckKeyV2(m.cards)!==key)continue;const z=groups[m.bot===false?'human':m.bot===true?'bot':'unknownBot'];z.games++;z[m.result==='Sieg'?'w':m.result==='Niederlage'?'l':m.result==='Unentschieden'?'draws':'unknown']++;}
 for(const z of Object.values(groups))z.winRate=z.w+z.l?z.w/(z.w+z.l):null;
 return groups;
}
function cmpAverage(rows,key){return rows.length?rows.reduce((s,x)=>s+x[key],0)/rows.length:null;}
function cmpAggregate(rows){
 const q=v31Summary(rows),turns=Array.from({length:V3_TURNS},(_,i)=>({turn:i+1,damage:rows.reduce((s,x)=>s+x.turns[i].damage,0)/rows.length,heal:rows.reduce((s,x)=>s+x.turns[i].heal,0)/rows.length,alive:rows.reduce((s,x)=>s+x.turns[i].alive,0)/rows.length,generated:rows.reduce((s,x)=>s+x.turns[i].generated,0)/rows.length}));
 const cards=rows[0].cards.map((c,i)=>({id:c.id,...Object.fromEntries(['hp','damage','heal','vamp','generated','casts'].map(k=>[k,rows.reduce((s,x)=>s+x.cards[i][k],0)/rows.length])),survived:rows.filter(x=>x.cards[i].hp>0).length/rows.length}));
 const bonus=Object.fromEntries(ELS.map(e=>[e,rows.reduce((s,x)=>s+x.bonus[e],0)/rows.length]));
 return {...q,turns,cards,bonus,hpRemaining:cmpAverage(rows,'hpRemaining'),enemyRemaining:cmpAverage(rows,'enemyRemaining'),drain:cmpAverage(rows,'drain'),allLostRate:rows.filter(x=>x.alive===0).length/rows.length,earlyDamage:turns[3].damage/4,lateDamage:(turns[11].damage-turns[3].damage)/8};
}
async function cmpEvaluate(deck,by,owned,matches,mode='balanced',reps=CMP_REPS,check=()=>{},progress=()=>{}){
 if(!CMP_MODES.includes(mode)||![16,80].includes(reps))throw Error('Ungültige Vergleichskonfiguration.');
 const cards=cmpValidate(deck,by,owned),skills=new Map();for(const c of by.values())for(const s of list(c.skills))if(s.id)skills.set(s.id,s);
 const p=cards.map(k=>v3Profile(by.get(k.id),k.talent,skills,mode)),profiles=cards.map(k=>v31Compile(by.get(k.id),k.talent,skills)),stat=v3Score(p,mode,new Map(),false);
 const all=[],scenarios=[];for(const s of V31_SCENARIOS){const rows=[];for(let i=0;i<reps;i++){check();rows.push(v31Trial(profiles,mode,s,(1234567+i*7919)>>>0));if((i+1)%16===0){progress(rows.length+all.length,reps*V31_SCENARIOS.length);await new Promise(resolve=>setTimeout(resolve,0));}}all.push(...rows);scenarios.push({id:s.id,...cmpAggregate(rows)});}
 check();return {name:deck.name,source:deck.source,cards:cmpCards(cards),static:{score:stat.score,hp:stat.hp,effHp:stat.effHp,damage:stat.damage,heal:stat.heal,income:stat.income,synergy:stat.synergy,synergyE:stat.synergyE,gen:stat.g,attack:stat.d,roles:stat.roles,cardRoles:p.map(x=>({id:x.id,roles:x.roles,signals:x.signals,notes:x.notes})),phases:stat.phases,unknown:stat.unknown},stress:{...cmpAggregate(all),scenarios,coverage:{covered:profiles.reduce((n,x)=>n+x.covered,0),total:profiles.reduce((n,x)=>n+x.total,0),cards:profiles.map(x=>({id:x.id,covered:x.covered,total:x.total,issues:x.issues}))}},history:cmpHistory(deck,matches)};
}
function cmpLaunch(parent,deck,label='Deck vergleichen'){
 const b=el('button',label);b.onclick=()=>{cmpPending={name:deck.name||'Deck',source:deck.source||'saved',cards:cmpCards(deck.cards)};go('Vergleich');};parent.append(b);
}
function cmpStoreRecommendations(result,model,mode){
 cmpRecommendations={catalog,entries:result.results.map((z,i)=>({name:'Optimierer '+model+' · #'+(i+1)+' · '+mode,source:'optimizer',cards:cmpCards(z.p)}))};
}
function cmpOptions(select,values){select.replaceChildren();for(const [v,label] of values){const o=el('option',label);o.value=String(v);select.append(o);}}
function cmpChart(title,results,field,maxValue=null){
 const block=infoBlock(title),ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 640 235');svg.setAttribute('role','img');svg.setAttribute('aria-label',title+'; genaue Werte in der Tabelle');svg.classList.add('compare-chart');
 const node=(tag,attrs,text)=>{const n=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,String(v));if(text!=null)n.textContent=String(text);svg.append(n);return n;};
 const max=Math.max(1,maxValue??Math.max(...results.flatMap(r=>r.stress.turns.map(t=>t[field])))),left=52,right=624,top=16,bottom=202,colors=['#a78bfa','#6bd2ad','#e5b66f'],xx=i=>left+i*(right-left)/11,yy=v=>bottom-v/max*(bottom-top);
 for(let i=0;i<=4;i++){const v=max*i/4,y=yy(v);node('line',{x1:left,y1:y,x2:right,y2:y,stroke:'currentColor',opacity:.15});node('text',{x:left-7,y:y+4,'text-anchor':'end',fill:'currentColor','font-size':11},Number(v.toFixed(1)));}
 for(const i of [0,3,7,11])node('text',{x:xx(i),y:220,'text-anchor':'middle',fill:'currentColor','font-size':11},i+1);
 results.forEach((r,i)=>{node('polyline',{points:r.stress.turns.map((t,j)=>xx(j)+','+yy(t[field])).join(' '),fill:'none',stroke:colors[i],'stroke-width':2.7,'stroke-linejoin':'round','stroke-linecap':'round'});});block.append(svg);
 const legend=el('div',undefined,'row');results.forEach((r,i)=>{const item=el('span',String.fromCharCode(65+i)+' · '+r.name);item.style.color=colors[i];legend.append(item);});block.append(legend);
 const details=el('details');details.append(el('summary','Zahlen pro Zug'),table(['Zug',...results.map((r,i)=>String.fromCharCode(65+i)+' · '+r.name)],Array.from({length:12},(_,i)=>[i+1,...results.map(r=>fmtV2(r.stress.turns[i][field]))])));block.append(details);return block;
}
function renderComparison(c){
 c.append(el('p','Vergleiche zwei oder drei Decks unter identischen Annahmen. Gespeicherte Decks, letzte Optimierer-Empfehlungen oder eigene Karten und Talente. Empfehlungen übernehmen die berechnete Modellreihenfolge, nicht den separat angezeigten defensiven Positionsvorschlag. Änderungen hier werden nicht ins Spiel übernommen.'));
 if(byId.size<4){c.append(el('p','Bitte zuerst einen Kartenkatalog laden.','notice'));return;}
 const snapshot=data,cat=catalog,owned=new Map(data.cards.map(k=>[k.id,k])),available=[...owned.values()].filter(k=>byId.has(k.id)).sort((a,b)=>name(a.id).localeCompare(name(b.id),'de'));
 if(available.length<4){c.append(el('p','Mindestens vier eigene erkannte Karten erforderlich.','notice'));return;}
 const presets=[...data.decks.map((x,i)=>({name:x.name||'Deck '+(i+1),source:'saved',cards:cmpCards(x.cards)})),...(cmpRecommendations?.catalog===catalog?cmpRecommendations.entries:[])].filter(x=>{try{cmpValidate(x,byId,owned);return true;}catch{return false;}});
 const controls=el('div',undefined,'row'),mode=el('select'),reps=el('select'),third=el('input'),thirdLabel=el('label',undefined,'history-toggle'),run=el('button','Decks vergleichen','primary'),stop=el('button','Abbrechen'),status=el('p',undefined,'notice'),out=el('div'),grid=el('div',undefined,'compare-editors');
 cmpOptions(mode,[['balanced','Ausgewogen'],['aggressive','Aggressiv'],['defensive','Defensiv'],['economy','Economy'],['synergy','Elementsynergie']]);cmpOptions(reps,[[16,'48 Druckszenarien'],[80,'240 Druckszenarien']]);mode.setAttribute('aria-label','Vergleichsmodus');reps.setAttribute('aria-label','Anzahl Szenarien');third.type='checkbox';thirdLabel.append(third,el('span','Drittes Deck hinzufügen'));stop.disabled=true;controls.append(mode,reps,thirdLabel,run,stop);c.append(controls,grid,status,out);
 const editors=[];
 function editor(i){const label='Deck '+String.fromCharCode(65+i),box=infoBlock(label),preset=el('select'),title=el('input'),rows=[];preset.setAttribute('aria-label',label+' Vorlage');title.setAttribute('aria-label',label+' Name');title.value=label;cmpOptions(preset,[['','Individuell'],...presets.map((x,i)=>[i,(x.source==='optimizer'?'Empfehlung: ':'Gespeichert: ')+x.name])]);box.append(preset,title);let source='custom';
 for(let j=0;j<4;j++){const row=el('div',undefined,'sim-card-row'),card=el('select'),talent=el('select'),art=el('div',undefined,'sim-thumb');card.setAttribute('aria-label',label+' Karte '+(j+1));talent.setAttribute('aria-label',label+' Talent '+(j+1));cmpOptions(card,[['','Karte auswählen'],...available.map(x=>[x.id,name(x.id)])]);function update(slot=0){const k=owned.get(card.value),valid=[0,...new Set(list(k?.talents).filter(s=>s>0&&list(byId.get(card.value)?.talents).some(t=>t.slot===s)))];cmpOptions(talent,valid.map(s=>[s,talentName(card.value,s)]));talent.value=valid.includes(slot)?String(slot):'';art.replaceChildren();if(card.value)art.append(artFigure(card.value,'tiny'));}card.onchange=()=>{source='custom';preset.value='';update();};talent.onchange=()=>{source='custom';preset.value='';};row.append(art,card,talent);box.append(row);rows.push({card,talent,update});update();}
 function set(d,index=null){if(!d)return;source=d.source||'custom';title.value=d.name||label;preset.value=index===null?'':String(index);rows.forEach((r,i)=>{r.card.value=d.cards[i]?.id||'';r.update(d.cards[i]?.talent??0);});}
 function get(){return {name:title.value.trim()||label,source,cards:rows.map(r=>({id:r.card.value,talent:r.talent.value===''?null:Number(r.talent.value)}))};}
 preset.onchange=()=>{if(preset.value!=='')set(presets[Number(preset.value)],Number(preset.value));else source='custom';};
 const fields=[preset,title,...rows.flatMap(r=>[r.card,r.talent])];grid.append(box);return {box,set,get,fields};}
 for(let i=0;i<3;i++)editors.push(editor(i));
 const fallback={name:'Individuell',source:'custom',cards:available.slice(0,4).map(k=>({id:k.id,talent:0}))};
 for(let i=0;i<3;i++)editors[i].set(presets[i]||fallback,presets[i]?i:null);
 if(cmpDraft?.catalog===cat){cmpDraft.decks.forEach((d,i)=>editors[i].set(d));mode.value=cmpDraft.mode;reps.value=String(cmpDraft.reps);third.checked=cmpDraft.decks.length===3;}
 if(cmpPending){const pending=cmpPending;cmpPending=null;editors[1].set(pending);if(!cmpDraft||cmpDraft.catalog!==cat||deckKeyV2(editors[0].get().cards)===deckKeyV2(pending.cards)){const first=presets.find(x=>deckKeyV2(x.cards)!==deckKeyV2(pending.cards));if(first)editors[0].set(first);}}
 function visibility(){editors[2].box.hidden=!third.checked;}third.onchange=visibility;visibility();
 let cancelled=false,busy=false;stop.onclick=()=>{cancelled=true;stop.disabled=true;};
 function lock(v){busy=v;for(const k of [mode,reps,third,run,...editors.flatMap(x=>x.fields)])k.disabled=v;stop.disabled=!v;}
 function draw(results,selected,n){out.replaceChildren();const columns=results.map((r,i)=>String.fromCharCode(65+i)+' · '+r.name),head=['Kennzahl',...columns],format=v=>v==null?'–':fmtV2(v),percent=v=>v==null?'–':fmtV2(v*100)+' %',ranked=results.slice().sort((a,b)=>b.stress.rank-a.stress.rank),winner=ranked[0],tie=ranked.length>1&&Math.abs(winner.stress.rank-ranked[1].stress.rank)<1e-8;
  out.append(el('p',(tie?'Gleichstand beim höchsten Modellscore.':'Höchster Robustheitsscore: '+winner.name)+' · '+n+' Druckszenarien je Deck · Katalog '+cat.version+' · keine Siegprognose.','notice'));
  const metricRows=[['Robustheitsscore',r=>r.stress.rank],['Ø Szenariopunkte',r=>r.stress.mean],['Schwaches Szenario (P20 Punkte)',r=>r.stress.p20],['Effektiver Gesamtschaden',r=>r.stress.damage],['Schaden P20',r=>r.stress.damageDistribution.p20],['Schaden P80',r=>r.stress.damageDistribution.p80],['Schaden Standardabweichung',r=>r.stress.damageDistribution.sd],['Schaden Variationskoeffizient',r=>r.stress.damageDistribution.cv,'pct'],['Schaden/Zug 1–4',r=>r.stress.earlyDamage],['Schaden/Zug 5–12',r=>r.stress.lateDamage],['Effektive Heilung',r=>r.stress.heal],['Davon Vampirheilung',r=>r.stress.vampHeal],['Max-LP-Entzug / Erosion',r=>r.stress.drain],['Rest-LP',r=>r.stress.hpRemaining],['Ø lebende Karten am Ende',r=>r.stress.alive],['Ø lebende Karten über alle Züge',r=>r.stress.survival],['Alle Karten verloren (Szenarioanteil)',r=>r.stress.allLostRate,'pct'],['Spamton-Einkommen/Zug',r=>r.stress.income],['Erzeugte Elementpunkte',r=>r.stress.generated]];
  const overview=infoBlock('Robustheit und effektive Leistung (3.1)');overview.append(table(head,metricRows.map(([label,f,type])=>[label,...results.map(r=>(type==='pct'?percent:format)(f(r)))])),el('p','P20/P80 sind empirische Quantile der synthetischen Szenarien. Ein kleiner CV bedeutet relativ weniger Streuung, nicht automatisch höhere Spielstärke. 70 % Mittelwert + 30 % P20; Historie hat hier keinen Einfluss.'));out.append(overview);
  out.append(cmpChart('Kumulativer effektiver Schaden · 12 Züge',results,'damage'),cmpChart('Überlebende Karten · 12 Züge',results,'alive',4),cmpChart('Kumulativ erzeugte Elementpunkte · 12 Züge',results,'generated'));
  const phase=infoBlock('Belastungsstufen');phase.append(table(['Deck','Szenario','Robustheit','Ø Schaden','P20 Schaden','Ø Rest-LP','Ø lebende Karten'],results.flatMap((r,i)=>r.stress.scenarios.map(s=>[columns[i],({light:'Leicht',focus:'Fokus',heavy:'Stark'})[s.id]||s.id,format(s.rank),format(s.damage),format(s.damageDistribution.p20),format(s.hpRemaining),format(s.alive)]))));out.append(phase);
  const staticBlock=infoBlock('Strategisches Potenzial (3.0, getrennte Skala)');staticBlock.append(table(head,[['Statischer Modellwert',...results.map(r=>format(r.static.score))],['Start-LP inkl. fester Talente',...results.map(r=>format(r.static.hp))],['Effektive LP (statisch)',...results.map(r=>format(r.static.effHp))],['Grundschaden/Zug',...results.map(r=>format(r.static.damage))],['Element-/Team-Synergie',...results.map(r=>format(r.static.synergy))],['Rollen',...results.map(r=>r.static.roles.join(' · ')||'–')]]),table(['Element / Kennzahl',...columns],ELS.flatMap(e=>[[elementsDE[e]+' · Bonus/Zug (3.0)',...results.map(r=>format(r.static.gen[e]))],[elementsDE[e]+' · Grundschaden/Zug (3.0)',...results.map(r=>format(r.static.attack[e]))],[elementsDE[e]+' · Restbonus (3.1)',...results.map(r=>format(r.stress.bonus[e]))]])));out.append(staticBlock);
  const hist=infoBlock('Beobachtete Ranked-Ergebnisse');hist.append(el('p','Exakte Karten- und Talentkombination, Reihenfolge ignoriert. Patchversion nicht im Archiv hinterlegt. Unbekannter Botstatus getrennt; keine Schätzung fehlender Ergebnisse.'),table(['Deck','Gegnerstatus','Spiele','S / N / U','Unbekannt','Winrate S/(S+N)'],results.flatMap((r,i)=>Object.entries(r.history).map(([k,z])=>[columns[i],({human:'Mensch bestätigt',unknownBot:'Unbekannt',bot:'Bot bestätigt'})[k],z.games,z.w+' / '+z.l+' / '+z.draws,z.unknown,percent(z.winRate)]))));out.append(hist);
  const detail=infoBlock('Kartenbeiträge und strategische Schwächen');for(const [i,r] of results.entries()){const b=el('details');b.append(el('summary',columns[i]+' · Abdeckung '+r.stress.coverage.covered+'/'+r.stress.coverage.total),table(['Position / Karte','Talent','Rolle','Ø Schaden','Ø Heilung','Ø Elementpunkte','Am Ende lebend','Ø Aktivierungen'],r.cards.map((k,j)=>{const v=r.stress.cards[j],p=r.static.cardRoles[j];return [(j+1)+' · '+name(k.id),talentName(k.id,k.talent),p.roles.join(' / ')||'–',format(v.damage),format(v.heal),format(v.generated),percent(v.survived),format(v.casts)];})));
   const notes=[];if(r.stress.earlyDamage>0&&r.stress.lateDamage<r.stress.earlyDamage*.75)notes.push('Spätere Schadensleistung fällt deutlich ab (auch durch bereits besiegte Ziele möglich).');if(r.stress.alive<2)notes.push('Im Druckmodell bleiben durchschnittlich weniger als zwei Karten übrig.');if(r.stress.damageDistribution.cv!==null&&r.stress.damageDistribution.cv>.35)notes.push('Hohe relative Schadensstreuung in diesen Szenarien.');if(r.stress.cards.some(x=>x.generated>r.stress.generated*.6&&x.survived<.7))notes.push('Ein dominanter Elementerzeuger ist häufig nicht mehr am Leben.');if(r.stress.coverage.covered<r.stress.coverage.total)notes.push('Unvollständig modellierte Effekte können den Vergleich verzerren.');b.append(el('p',notes.join(' ')||'Keine der definierten Warnschwellen überschritten. Das ist keine Garantie für Spielstärke.'),table(['Karte','Abdeckung','Offene Effekte'],r.stress.coverage.cards.map(x=>[name(x.id),x.covered+'/'+x.total,x.issues.join(' · ')||'–'])));detail.append(b);}out.append(detail);
  const dl=el('button','Deck-Vergleich als JSON exportieren');dl.onclick=()=>download('SPAM-Deckvergleich-v'+cat.version+'.json',JSON.stringify({schema:'spam.deck.compare/1',exportedAt:new Date().toISOString(),catalogVersion:cat.version,mode:selected,model:'3.1',staticModel:'3.0',scenariosPerDeck:n,scenarios:V31_SCENARIOS,seeds:{start:1234567,step:7919},notes:['Synthetic pressure, not head-to-head fights or win probability.','Same configuration and seeds, random paths differ by deck.','Observed history uses exact card/talent sets, not position or patch.','No history adjustment.'],results},null,2),'application/json');out.append(dl);
 }
 run.onclick=async()=>{if(busy)return;cancelled=false;lock(true);out.replaceChildren();try{const decks=editors.slice(0,third.checked?3:2).map(e=>e.get()),selected=mode.value,count=Number(reps.value);decks.forEach(x=>cmpValidate(x,byId,owned));cmpDraft={catalog:cat,decks,mode:selected,reps:count};const results=[];const check=()=>{if(cancelled||data!==snapshot||catalog!==cat||!grid.isConnected)throw Error('Vergleich abgebrochen oder Daten geändert.');};
  for(const [i,deck] of decks.entries()){check();status.textContent='Deck '+String.fromCharCode(65+i)+' wird ausgewertet …';results.push(await cmpEvaluate(deck,byId,owned,snapshot.matches,selected,count,check,(n,total)=>{status.textContent='Deck '+String.fromCharCode(65+i)+' · '+n+'/'+total+' Szenarien';}));}check();draw(results,selected,count*V31_SCENARIOS.length);status.textContent='Vergleich abgeschlossen.';
 }catch(e){status.textContent='Vergleich: '+e.message;}finally{lock(false);}};
 const method=el('details');method.append(el('summary','Methode, Vergleichbarkeit und Grenzen'),el('p','Gleiche 12-Zug-Druckszenarien wie Optimierer 3.1: 4 synthetische Ziele zu 800 LP; leichte/fokussierte/starke Belastung, 10/20/30 % gegnerische Resistenz. 16 oder 80 Wiederholungen je Stufe mit denselben Startseeds. Die Reihenfolge und Zufallspfade können je Deck abweichen; kein statistischer Paarvergleich. Die Kartenpositionen werden in der Eingabereihenfolge ausgewertet; das Modell kennt nicht alle Positions- und Zielregeln. Keine Shop-Simulation oder vollständige Gegner-KI. Alle Ergebnisse sind Modellwerte ausser explizit markierter Archivstatistik.'));c.append(method);
}

function renderOptimizer(c){
 c.append(el('p','Deck-Builder · Vier verschiedene eigene Karten, nur freigeschaltete Talente. Kampf-Optimizer 4.7 – Ranked (Beta) oder bisherige Potenzial-/Druckmodelle. Keine reale Siegquote.'));
 const controls=el('div',undefined,'row optimizer-toolbar'),mode=el('select'),model=el('select'),intensity=el('select'),budgetHint=el('p',undefined,'notice'),run=el('button','Decks berechnen','primary'),stop=el('button','Abbrechen'),out=el('div'),histLabel=el('label',undefined,'history-toggle'),hist=el('input');hist.type='checkbox';histLabel.append(hist,el('span','Ranked-Historie gering gewichten (optional)'));
 for(const [k,v] of [['balanced','Ausgewogen'],['aggressive','Aggressiv'],['defensive','Defensiv'],['economy','Economy – Spamtons'],['synergy','Elementsynergie'],...ELS.map(e=>[e,'Mission: '+elementsDE[e]])]){const o=el('option',v);o.value=k;mode.append(o);}
 mode.setAttribute('aria-label','Optimierungsmodus');for(const [v,label] of [['v31','Robustheitsmodell 3.1'],['b4opt','Kampf-Optimizer 4.7 – Ranked (Beta)'],['v3','Strategisches Modell 3.0 (Vergleich)'],['v2','Klassisches Modell 2.0 (Vergleich)']]){const o=el('option',label);o.value=v;model.append(o);}model.setAttribute('aria-label','Bewertungsmodell');stop.disabled=true;intensity.setAttribute('aria-label','Suchintensität');for(const key of Object.keys(B4_OPT_PRESETS)){const b=b4OptBudget(key,true),o=el('option',b.label+' · bis '+b.refs+' Gegner / '+b.generations+' Gen.');o.value=key;intensity.append(o);}model.value='b4opt';intensity.value='standard';const syncIntensity=()=>{const battle=model.value==='b4opt',b=b4OptBudget(intensity.value,true);intensity.hidden=!battle;budgetHint.hidden=!battle;budgetHint.textContent=b.label+': bis '+b.refs+' Gegner, '+b.generations+' Generationen à '+b.children+' Kinder, '+b.screen+' / '+b.refine+' / '+b.final+' Ranked-Kämpfe je Gegner (Screening / Vertiefung / Finale); zusätzlich gleich viele Kontrollkämpfe ohne Shop im Finale, bis '+b.refineCandidates+' vertiefte Kandidaten. Finalisten-Turnier: '+b.tournament+' Kämpfe je Paarung und Shop (max. '+b.tournamentFights.toLocaleString('de-CH')+'). Max. '+b.maxFights.toLocaleString('de-CH')+' Kämpfe; tatsächlicher Umfang kann kleiner sein.';};model.onchange=syncIntensity;intensity.onchange=syncIntensity;controls.append(model,mode,intensity,run,stop,histLabel);c.append(controls,budgetHint);syncIntensity();
 const lockPanel=el('details',undefined,'optimizer-locks');lockPanel.append(el('summary','Individuell: bis zu vier Karten und Talente fixieren'));
 const locks=el('div',undefined,'lock-grid'),rows=[],owned=data.cards.filter(k=>byId.has(k.id)).sort((a,b)=>name(a.id).localeCompare(name(b.id),'de'));
 for(let i=0;i<4;i++){const row=el('div',undefined,'lock-row'),card=el('select'),talent=el('select');card.setAttribute('aria-label','Fixierte Karte '+(i+1));talent.setAttribute('aria-label','Fixiertes Talent '+(i+1));const any=el('option','Keine Fixierung');any.value='';card.append(any);for(const k of owned){const o=el('option',name(k.id));o.value=k.id;card.append(o);}
 function update(){talent.replaceChildren();const any=el('option','Talent frei optimieren');any.value='-1';talent.append(any);const k=owned.find(k=>k.id===card.value);if(k)for(const s of [...new Set([0,...k.talents])]){const o=el('option',talentName(k.id,s));o.value=String(s);talent.append(o);}talent.disabled=!k;}
 card.onchange=update;update();row.append(card,talent);locks.append(row);rows.push({card,talent});}
 lockPanel.append(locks,el('p','Individuell lässt sich mit jedem Modus kombinieren. Talentlos oder ein bestimmtes freigeschaltetes Talent wählen.'));const metaPanel=renderB4Meta(c,count=>{const route=b4PoolRouting('meta',count,intensity.value);model.value=route.model;intensity.value=route.intensity;syncIntensity();});model.onchange=()=>{if(model.value!=='b4opt')metaPanel.useReference();syncIntensity();};c.append(lockPanel,out);const refreshChampions=renderB4Champions(c);renderB4ReplayPanel(c);const method4=el('details');method4.append(el('summary','Kampf-Optimizer 4.7 – Ranked – Methode und Grenzen'),el('p','Drei Suchbudgets (Schnell/Standard/Intensiv) steuern Vorauswahl, Beam-Breite, Referenzanzahl, Evolution und Stichproben. Fixierungen gelten für Kandidaten. Bis zwei eigene Decks und zwei bestätigte Archivgegner, danach unterschiedliche synthetische Rollen-/Elementarchetypen; maximal zwei Einsätze einer Karte in synthetischen Referenzen angestrebt, bei kleinem Katalog begründet gelockert. Karten-Sets ohne Berücksichtigung der Talente dedupliziert. Keine echte Meta-Repräsentativität. Adaptive KI, je Startspieler gepaarte Seeds. Ranked-Suche ausschliesslich mit Tox-Shop (1.32 erweitert; sonst Teilmodell); ohne Shop nur Kontrolltest im Finale. Nach Evolution vertiefte Vorauswahl der besten vielfältigen Kandidaten mit zusätzlichen disjunkten Seeds (gleiche Stichprobengrösse für alle Vertieften); Finale nur daraus mit separaten Seeds, bis zwei Varianten je Kartenset und reservierten Benchmarks für gespeichertes Deck und frühere Finalisten. Bis acht lokale Favoriten zusätzlich in der Vorauswahl, alle erneut simuliert. Archivtalente können unbekannt und als Slot 0 normalisiert sein. Ranked-Score 70 % mittlere Shop-Siegquote + 30 % schlechteste Shop-Matchup-Siegquote. Kontrollkämpfe beeinflussen weder Score noch Auswahl. Separates Finalisten-Turnier: jeder gegen jeden, beide Startseiten, ohne/mit Shop, neue Seeds. Turnierrang beeinflusst weder Referenzranking noch Favoriten. Keine echte Ranked-Winrate, keine vollständige Suche, keine Historiengewichtung. Die Auswahl des Kampfmodus beeinflusst die statische Vorauswahl, nicht die endgültige Siegwertung.'));c.append(method4);
 const method31=el('details');method31.append(el('summary','Robustheitsmodell 3.1 – Methode und Grenzen'),el('p','Exakte statische Vorauswahl nach 3.0 bis 300’000 Varianten. Die besten 48 verschiedenen Karten-Sets mit jeweils bester statischer Talentvariante und deine gespeicherten Decks erhalten je 48 reproduzierbare 12-Zug-Druckszenarien (16 pro Druckstufe). Kein globales Optimum für Robustheit garantiert. Einfache synthetische Ziele: 4 × 800 LP, 10/20/30 % Resistenz. Gegenseite verursacht angenommenen wachsenden Schaden 120+16t / 190+24t / 260+32t pro Zug (t=0…11), zufällige Elemente, Streu-/Fokuszielwahl, proportional zu verbleibenden Zielen. Kein echter Gegner, keine Shop-Käufe, keine kalibrierte Winrate.'),el('p','Zufallsereignisse einzeln, Treffer/Krit, veränderliche Krit-/Präzisionswerte, LP und Tod, tatsächlicher begrenzter Schaden und Heilung, lebende Elementmotoren, ausgewählte Todes-/Schadens-Trigger. Zufallsboni gleichverteilt über sechs Elemente (Annahme), vorherige Bonuswerte je Zug. Krit- und Echo-Wurf je Fähigkeit, max. eine Aktivierung pro Zug. Unklare Effekte bleiben in Abdeckungsliste. Rang = 70 % Mittelwert + 30 % P20 der Szenariopunkte. Score verwendet effektiven Schaden, Heilung, Rest-LP, Einkommen; Kontroll-/Synergiebeiträge nicht separat bepunktet, um Doppelzählung zu vermeiden. Economy/Elementmissionen separat. Kein Vergleich der Punktwerte zwischen Modellversionen.'));c.append(method31);const v3Method=el('details',undefined,'optimizer-method');v3Method.append(el('summary','Strategisches Modell 3.0 – Methodik und Grenzen'),el('p','12 eigene Züge als Planungsfenster, frühe Züge 1–4 erhalten 45 %, Züge 5–12 55 % Gewicht. Alle Karten bleiben im Szenario verfügbar. Grundwerte, Cooldowns, Nutzungen, Präzision, Krit, feste Talentwerte, Herz- und Einkommensboni aus dem geladenen Katalog. Echo aus Beschreibung, höchstens eine Aktivierung pro Zug. Wahlzweige nach Strategie, bei Gleichstand Erwartungsmix. Flächenschaden/-heilung: 2,5 Ziele als Annahme; Nachbar-AoE: 0,75 zusätzliche effektive Ziele × Effektstärke. Elementbonus +10 % je Punkt aus früheren Zügen; keine angenommene Reihenfolge innerhalb desselben Zugs.'),el('p','Jackpot: 25 % der kumulierten Bruttoeinnahmen als verfügbarer Kontostand (Sensitivität 0/50 %). Max-LP-Entzug separat und zu 50 % als Druck gewichtet. Resistenzherz und Berserk unter Annahme lebender Träger, Resistenzgrenze ±50 %. Kein konkreter Gegner, keine echte Trefferfolge, keine Shop-Simulation, unbekannte Spezialeffekte werden angezeigt statt frei bewertet. Historie nur bestätigt menschliche Ranked-Spiele, Beta(5,5), maximal ±5 %; keine Patchzuordnung. Rollen sind heuristische Labels, keine Bonuspunkte.'),el('p','Modellgewichte für Angriff, Heilung, effektive LP/30, Einkommen×2, Kontrolle×12 und Synergie: '+Object.entries(V3_WEIGHTS).map(([m,w])=>m+': '+w.join('/')).join(' · ')+'. Economy und Elementmissionen behalten eigene Einheiten. Keine Modellpunkte zwischen Versionen oder Modi vergleichen. Katalog '+catalog.version+'.'));c.append(v3Method);const explain=el('details',undefined,'optimizer-method');explain.append(el('summary','Klassisches Modell 2.0 – Methodik'),el('p','Grundschaden und Heilung: Mittelwert der Katalogwerte × Trefferchance × erwarteter Kritfaktor × verfügbare Aktivierungen in 8 eigenen Zügen. Alle verfügbaren Fähigkeiten werden unabhängig gezählt; begrenzte Nutzungen berücksichtigt. Elementbonus separat: 10 % pro Punkt, durchschnittlicher Aufbau über 8 Züge. 12 Züge für Elementmissionen. Keine Gegneraktionen, Kostenfähigkeiten ausgeschlossen, keine exakte Wahl- oder Echo-Simulation.'),el('p','Kampfscore gewichtet Grundschaden abzüglich modelliertem Rückstoss, Heilung, effektive LP/30, Einkommen×2, Kontrolle×12 und Element-/Team-Synergie. Modusgewichte (in dieser Reihenfolge): '+Object.entries(MODE_WEIGHTS).map(([m,w])=>m+': '+w.join('/')).join(' · ')+'. Economy bewertet durchschnittliche Spamtons ohne Rundeneinkommen, Mission den erzeugten Bonus. Gewichte sind heuristisch, nicht trainiert.'),el('p','Positionen: widerstandsfähige Karten können als Schutz gegen benachbarte AoE-Treffer innen stehen. Keine automatische Ziel- oder Positionswertung. Tox-Angebote und Käufe werden nicht simuliert; Hinweise sind bedingte Ideen. Historie: exakte Karten-/Talentkombination, nur Ranked ohne bestätigte Bots, Beta(5,5)-Glättung; bei Aktivierung maximal ±5 % Einfluss.'),el('p','Katalog '+catalog.version+' · Mechanik-Hinweise aus öffentlichen Drittanbieter-Guides (MetaBot, Spielclient v1.28.1; nicht offiziell bestätigt für alle aktuellen Patchregeln). Offizielle Patchnotes und Spieltests bleiben massgeblich.'));c.append(explain);
 let cancelled=false;stop.onclick=()=>{cancelled=true;stop.disabled=true;};run.onclick=async()=>{cancelled=false;if(metaPanel.isSelected()&&model.value!=='b4opt'){out.replaceChildren(el('p','Der importierte Gegnerpool benötigt den Kampf-Optimizer. Bitte Kampf-Optimizer auswählen.','notice'));return;}const isBattle=model.value==='b4opt',isV31=model.value==='v31',isV3=isV31||model.value==='v3';run.disabled=true;model.disabled=true;intensity.disabled=true;metaPanel.setLocked(true);stop.disabled=!(isV3||isBattle);mode.disabled=true;hist.disabled=true;rows.forEach(r=>{r.card.disabled=true;r.talent.disabled=true});out.replaceChildren(el('p','Berechnung läuft …','notice'));
 const selected=mode.value,withHistory=hist.checked;
 try{if(isBattle){const q=await b4RankOptimizer(selected,rows.filter(x=>x.card.value).map(x=>({id:x.card.value,slot:Number(x.talent.value)})),{seed:42,intensity:intensity.value,metaSnapshot:metaPanel.getSnapshot()},(phase,n,total)=>out.replaceChildren(el('p',(({static:'Statische Vorauswahl',screen:'Kampf-Screening',refine:'Vertiefte Vorauswahl',final:'Finale',tournament:'Finalisten-Turnier'})[phase]||(phase.startsWith('evolution')?'Evolution · Generation '+phase.replace('evolution',''):'Beam-Suche · Stufe '+phase.replace('beam','')))+': '+n.toLocaleString('de-CH')+' / '+total.toLocaleString('de-CH'),'notice')),()=>cancelled||!c.isConnected);cmpRecommendations={catalog,entries:q.results.map((r,i)=>({name:'Kampf-Optimizer #'+(i+1),source:'optimizer',cards:cmpCards(r.cards)}))};try{const rows=b4OptChampionRows(q,byId,new Map(data.cards.map(k=>[k.id,k])));if(rows.length)b4OptChampionSave(rows);q.archiveStats.saved=rows.length;refreshChampions();}catch(e){q.archiveStats.warning=e.message;}renderB4OptimizerResults(out,q);return;}const rank=isV31?rankDecksV31:isV3?rankDecksV3:rankDecksV2;const r=await rank(selected,rows.filter(x=>x.card.value).map(x=>({id:x.card.value,slot:Number(x.talent.value)})),withHistory,(n,total,phase)=>{out.replaceChildren(el('p',(phase==='stress'?'Robustheit: ':'Vorauswahl: ')+n.toLocaleString('de-CH')+' / '+total.toLocaleString('de-CH')+(phase==='stress'?' Decks':' Talentvarianten'),'notice'))},()=>cancelled||!c.isConnected);
 cmpStoreRecommendations(r,isV31?'3.1':isV3?'3.0':'2.0',selected);out.replaceChildren(el('p',(isV31?'Modell 3.1 · '+r.shortlist+' vorausgewählte Karten-Sets, je 48 Szenarien · ':isV3?'Modell 3.0 · ':'Modell 2.0 · ')+r.combinations.toLocaleString('de-CH')+' Deckkombinationen · '+r.variants.toLocaleString('de-CH')+' Talentvarianten · Top '+r.results.length));
 const b=el('section',undefined,'dash-block');b.append(el('h3','Vergleich mit deinen gespeicherten Decks'),table(['Deck','Modellwert',isV3?'Ranked S/N (Mensch)':'Ranked S/N','Beobachtete Winrate'],r.baseline.map(x=>[x.name||'Deck',x.r?fmtV2(x.r.score):'Nicht bewertbar',x.r?x.r.hist.w+' / '+x.r.hist.l:'–',x.r?pct(x.r.hist.w,x.r.hist.l):'–'])));out.append(b);
 const resultList=el('div',undefined,'optimizer-results');r.results.forEach((v,i)=>{const box=el('article',undefined,'dash-block opt-result'),head=el('div',undefined,'opt-heading');head.append(el('h3','#'+(i+1)+' · '+v.p.map(x=>name(x.id)).join(' / ')),el('strong',fmtV2(v.score),'opt-score'));box.append(head);
 const slots=el('div',undefined,'deck-slots');const sorted=[...v.p].sort((a,b)=>b.effHp-a.effHp);const order=[sorted[2],sorted[0],sorted[1],sorted[3]];for(const [j,x] of order.entries()){const slot=el('div',undefined,'deck-slot');accent(slot,x.id);slot.append(el('small','POSITION '+(j+1)+' · Vorschlag'),artFigure(x.id,'tiny'),marked(x),cardDetailButton(x.id,name(x.id)),el('p',talentName(x.id,x.slot)),el('p',fmtV2(x.damage)+' Schaden · '+fmtV2(x.heal)+' Heilung'));slots.append(slot);}box.append(slots,el('p','Positionen sind ein defensiver Vorschlag, kein Bestandteil des Scores.'));
 if(isV31)box.append(el('p','Folgende Grundwerte und Synergie stammen aus dem statischen Vorauswahlmodell 3.0; Robustheit separat unten.'));const metric=el('div',undefined,'opt-metrics');for(const [label,value] of [['LP inkl. feste Talente',v.hp],['Effektive LP (Modell)',v.effHp],['Grundschaden/Zug',v.damage],['Heilung/Zug',v.heal],['Spamtons/Zug',v.income],['Synergie',v.synergy],...(ELS.includes(selected)?[['Elementbonus/12 Züge',v.farm]]:[])]){const m=el('div',undefined,'metric');m.append(el('b',fmtV2(value)),el('span',label));metric.append(m);}box.append(metric);
 box.append(el('p',(isV3?'Eigene Ranked-Historie (bestätigt menschlich): ':'Eigene Ranked-Historie: ')+v.hist.w+' S / '+v.hist.l+' N · '+pct(v.hist.w,v.hist.l)+' · '+(v.n<10?'kleine Stichprobe':'weiterhin keine prognostizierte Winrate')+(withHistory?' · Scorekorrektur '+fmtV2(v.adjustment*100)+' %':'')));
 const details=el('details');details.append(el('summary','Stärken, Risiken, Tox und Talentdetails'));const ul=el('ul');for(const t of (isV3?v3Explain(v):optimizerExplain(v)))ul.append(el('li',t));details.append(ul,table(['Element','Bonus/Zug','Startbonus','Grundschaden','Synergie'],ELS.map(e=>[elementsDE[e],fmtV2(v.g[e]),fmtV2(v.st[e]),fmtV2(v.d[e]),fmtV2(v.synergyE[e])])));
 for(const x of v.p){const t=byId.get(x.id)?.talents?.find(t=>t.slot===x.slot);if(t||x.notes.length)details.append(el('p',name(x.id)+' · '+talentName(x.id,x.slot)+': '+(t?.effect||'')+(x.notes.length?' · '+x.notes.join('; '):'')));}box.append(details);if(isV31)v31Details(box,v);if(isV3)v3Details(box,isV31?{...v,base:v.staticScore}:v,selected,withHistory);cmpLaunch(box,{name:'Optimierer #'+(i+1),source:'optimizer',cards:cmpCards(v.p)},'Deck vergleichen (Modellreihenfolge)');perfTrackButton(box,{name:'Optimierer #'+(i+1),cards:cmpCards(v.p)},{source:'optimizer',model:isV31?'3.1':isV3?'3.0':'2.0',mode:selected,score:v.score,rank:i+1,historyWeighted:withHistory});simLaunch(box,v.p);resultList.append(box);});out.append(resultList);
 }catch(e){out.replaceChildren(el('p','Berechnung fehlgeschlagen: '+e.message,'notice'));}
 finally{run.disabled=false;model.disabled=false;intensity.disabled=false;metaPanel.setLocked(false);stop.disabled=true;mode.disabled=false;hist.disabled=false;rows.forEach(x=>{x.card.disabled=false;x.talent.disabled=!x.card.value});}
 };
}


// Shop advisor: evaluates one acquisition at a time, against the existing best deck or a selected saved deck.
const SHOP_CURRENCY={free:'Gratis-Auswahl',crystals:'Kristalle',spam:'Spam',unknown:'Unbekannte Währung'};
function shopOfferState(g,now=Date.now()){
 if(g.used===true)return 'Als genutzt markiert';
 if(g.end&&Number.isFinite(Date.parse(g.end))&&Date.parse(g.end)<=now)return 'Abgelaufen';
 if(g.used!==false||!g.end||!Number.isFinite(Date.parse(g.end))||g.currency==='unknown')return 'Status unklar';
 return 'Unbenutzt · im Spiel prüfen';
}
function shopAcquisition(o,owned,by){
 const c=by.get(o.id),k=owned.get(o.id);
 if(!c)return {kind:'unknown',label:'Katalogeintrag fehlt'};
 if(!o.standard)return {kind:'cosmetic',label:'Andere Kartenvariante – nicht bewertet'};
 if(!k&&o.slot===0)return {kind:'card',label:'Neue Karte'};
 if(!k)return {kind:'unknown',label:'Talent ohne eigene Basiskarte – Freischaltung unklar'};
 if(o.slot>0&&!list(k.talents).includes(o.slot)&&list(c.talents).some(t=>t.slot===o.slot))return {kind:'talent',label:'Neues Talent'};
 return {kind:'duplicate',label:'Bereits vorhanden – möglicher Duplikatnutzen unbekannt'};
}
function shopCandidate(profile,cores,baseline,mode){
 let best=null,removed=null;
 for(const deck of cores){
  if(deck.length!==4)continue;
  const existing=deck.findIndex(k=>k.id===profile.id);
  const positions=existing>=0?[existing]:[0,1,2,3];
  for(const i of positions){const p=deck.slice();p[i]=profile;if(new Set(p.map(x=>x.id)).size!==4)continue;const r=scoreDeckV2(p,mode,new Map(),false);if(!best||r.score>best.score){best=r;removed=deck[i];}}
 }
 if(!best)return null;
 const delta=best.score-baseline.score;
 return {r:best,removed,delta,percent:baseline.score>0?100*delta/baseline.score:null};
}
function shopAdvice(g,o,kind,assessment,budget,now=Date.now()){
 const state=shopOfferState(g,now);
 if(state!=='Unbenutzt · im Spiel prüfen')return state;
 if(kind==='duplicate')return 'Überspringen für Deckstärke';
 if(!['card','talent'].includes(kind))return 'Nicht bewertbar';
 if(g.currency==='free'&&o.cost===0)return 'Gratis-Auswahl prüfen';
 if(g.currency!=='crystals'&&g.currency!=='spam')return 'Preis/Währung unklar';
 if(o.cost>budget[g.currency])return 'Ausserhalb Budget';
 if(!assessment)return 'Noch nicht berechnet';
 if(assessment.delta<=0)return 'Sparen – kein Plus im getesteten Modell';
 if(assessment.percent!==null&&assessment.percent>=5)return 'Hohe Modellpriorität · prüfen';
 return 'Kleine Verbesserung · abwägen';
}

// Acquisition research: exactly one hypothetical unlock, never a purchase or inventory mutation.
const ACQ_CORES=12,ACQ_SHORTLIST=12,ACQ_VARIANTS=2;
function acqCandidates(by,owned){const out=[];for(const c of by.values()){const o=owned.get(c.id);if(!o){out.push({id:c.id,slot:0,kind:'card'});continue;}for(const s of new Set(list(c.talents).map(x=>x.slot).filter(x=>Number.isInteger(x)&&x>=1&&x<=3&&!list(o.talents).includes(x))))out.push({id:c.id,slot:s,kind:'talent'});}return out;}
function acqAlternatives(candidate,profile,cores,mode,score=v3Score){
 const found=new Map(),improved=new Set();let evaluated=0;
 for(const core of cores){const prev=core.p,existing=prev.findIndex(x=>x.id===candidate.id);
  for(const i of existing>=0?[existing]:prev.map((_,i)=>i)){
   const p=prev.slice();p[i]=profile;if(new Set(p.map(x=>x.id)).size!==4)continue;
   const r=score(p,mode,new Map(),false);evaluated++;const key=p.map(x=>x.id+':'+x.slot).join('|'),entry={p,score:r.score,removed:{id:prev[i].id,slot:prev[i].slot},core:core.name,coreScore:core.score,coreDelta:r.score-core.score};
   if(entry.coreDelta>1e-8)improved.add(core.key);
   const old=found.get(key);if(!old||entry.coreDelta>old.coreDelta)found.set(key,entry);
  }
 }
 const sorted=[...found.values()].sort((a,b)=>b.score-a.score||deckKeyV2(a.p).localeCompare(deckKeyV2(b.p)));return {best:sorted[0]||null,alternatives:sorted.slice(0,ACQ_VARIANTS),improvedCores:improved.size,distinctDecks:new Set(sorted.map(x=>deckKeyV2(x.p))).size,evaluated};
}
function acqDelta(next,baseline){return {delta:next-baseline,percent:baseline>0?100*(next-baseline)/baseline:null};}
function acqBudget(summary,reserves){const available=v=>Number.isFinite(v)&&v>=0?v:null;return Object.fromEntries(['crystals','spam'].map(k=>{const balance=available(summary?.[k]),reserve=Number(reserves[k]);if(balance===null||reserves[k]==null||String(reserves[k]).trim()===''||!Number.isFinite(reserve)||reserve<0)return [k,null];return [k,Math.max(0,balance-reserve)];}));}
function acqOfferDecision(g,o,kind,assessment,budget,now=Date.now()){
 const state=shopOfferState(g,now);if(state!=='Unbenutzt · im Spiel prüfen')return state;
 if(!['card','talent'].includes(kind))return kind==='duplicate'?'Bereits vorhanden – für Deckstärke sparen':'Nicht als einzelner Kauf bewertbar';
 if(!['free','crystals','spam'].includes(g.currency)||g.currency==='free'&&o.cost!==0)return 'Preis/Währung unklar';
 if(g.currency!=='free'&&(budget[g.currency]===null||budget[g.currency]===undefined))return 'Budget unbekannt';
 if(g.currency!=='free'&&o.cost>budget[g.currency])return 'Ausserhalb Budget';
 if(!assessment?.stress)return 'Nur statisch geprüft – Robustheit offen';
 if(assessment.stress.delta<=0)return g.currency==='free'?'Gratis: Sammlung erweitern, kein Robustheitsplus':'Sparen – kein Robustheitsplus im Test';
 if(assessment.stress.percent!==null&&assessment.stress.percent>=5)return 'Hohe Modellpriorität – im Spiel prüfen';
 return 'Kleines Modellplus – abwägen';
}
async function acqResearch(snapshot,by,mode,target,check=()=>{},progress=()=>{}){
 const own=new Map(snapshot.cards.map(k=>[k.id,k])),skills=new Map();for(const c of by.values())for(const s of list(c.skills))if(s.id)skills.set(s.id,s);
 const cores=[],seen=new Set(),errors=[],compiled=new Map(),cache=new Map();
 const add=(p,name)=>{if(p.length!==4||!p.every(Boolean)||new Set(p.map(x=>x.id)).size!==4)return;const key=p.map(x=>x.id+':'+x.slot).join('|');if(seen.has(key))return;seen.add(key);cores.push({key,p,name,score:v3Score(p,mode,new Map(),false).score});};
 if(target==='all'){
  const initial=await rankDecksV3(mode,[],false,(n,total)=>progress('baseline',n,total),()=>{check();return false;},ACQ_CORES);check();
  initial.results.forEach((x,i)=>add(x.p,'Optimierer 3.0 #'+(i+1)));initial.baseline.forEach(x=>{if(x.r)add(x.r.p,x.name||'Gespeichertes Deck');});
 }else{
  const deck=snapshot.decks[Number(target)];if(!deck)throw Error('Vergleichsdeck fehlt.');cmpValidate(deck,by,own);add(deck.cards.map(k=>v3Profile(by.get(k.id),k.talent,skills,mode)),deck.name||'Gewähltes Deck');
 }
 if(!cores.length)throw Error('Kein vollständiges eigenes Vergleichsdeck.');
 const benchmark=cores.reduce((a,b)=>a.score>=b.score?a:b),candidates=acqCandidates(by,own),results=[];
 for(const [i,k] of candidates.entries()){check();try{const p=v3Profile(by.get(k.id),k.slot,skills,mode),a=acqAlternatives(k,p,cores,mode);if(a.best)results.push({...k,...a,static:acqDelta(a.best.score,benchmark.score),stress:null});else errors.push({...k,error:'Keine gültige Alternative'});}catch(e){errors.push({...k,error:e.message});}
  if((i+1)%8===0||i===candidates.length-1){progress('screen',i+1,candidates.length);await new Promise(r=>setTimeout(r,0));}}
 const trial=async p=>{const key=p.map(x=>x.id+':'+x.slot).join('|');if(cache.has(key))return cache.get(key);const profiles=p.map(x=>{const k=x.id+':'+x.slot;if(!compiled.has(k))compiled.set(k,v31Compile(by.get(x.id),x.slot,skills));return compiled.get(k);});const q=v31Evaluate(profiles,mode);cache.set(key,q);await new Promise(r=>setTimeout(r,0));check();return q;};
 const robustCores=[];for(const [i,core] of cores.entries()){check();try{robustCores.push({...core,stress:await trial(core.p)});}catch(e){check();throw Error('Vergleichsdeck nicht robust bewertbar: '+core.name+' · '+e.message);}progress('robustBase',i+1,cores.length);}
 const robustBase=robustCores.reduce((a,b)=>a.stress.rank>=b.stress.rank?a:b);
 const sorted=results.slice().sort((a,b)=>b.static.delta-a.static.delta||a.id.localeCompare(b.id)||a.slot-b.slot),chosen=new Set();
 for(const kind of ['card','talent'])for(const x of sorted.filter(z=>z.kind===kind).slice(0,ACQ_SHORTLIST))chosen.add(x.id+':'+x.slot);
 // Every eligible current offer receives a robustness check even outside the static shortlist.
 const now=Date.now();for(const g of list(snapshot.shop?.groups))if(shopOfferState(g,now)==='Unbenutzt · im Spiel prüfen')for(const o of list(g.offers))if(o.standard)chosen.add(o.id+':'+o.slot);
 const selected=sorted.filter(x=>chosen.has(x.id+':'+x.slot));
 for(const [i,k] of selected.entries()){check();try{let best=null;for(const a of k.alternatives){const q=await trial(a.p);if(!best||q.rank>best.q.rank)best={a,q};}if(best)k.stress={...acqDelta(best.q.rank,robustBase.stress.rank),rank:best.q.rank,mean:best.q.mean,p20:best.q.p20,damage:best.q.damage,alive:best.q.alive,coverage:best.q.coverage,deck:cmpCards(best.a.p),removed:best.a.removed,sourceCore:best.a.core};}catch(e){check();k.stressError=e.message;}progress('robust',i+1,selected.length);}
 return {mode,target,cores:cores.length,screened:candidates.length,staticEvaluations:results.reduce((s,x)=>s+x.evaluated,0),stressCandidates:selected.length,stressDecks:cache.size,benchmark:{name:benchmark.name,score:benchmark.score,deck:cmpCards(benchmark.p)},robustBase:{name:robustBase.name,rank:robustBase.stress.rank,mean:robustBase.stress.mean,p20:robustBase.stress.p20,deck:cmpCards(robustBase.p),coverage:robustBase.stress.coverage},results:sorted,errors};
}
function renderAcquisition(c){
 c.append(el('p','Sammlungsstrategie · Welche einzelne Karte oder welches Talent verbessert deine Sammlung am meisten? Statisches Screening des gesamten geladenen Katalogs, anschliessend Robustheitstest ausgewählter Kandidaten. Keine Käufe oder Änderungen am Konto.'));
 if(byId.size<4||data.cards.filter(k=>byId.has(k.id)).length<4){c.append(el('p','Mindestens vier eigene erkannte Karten und ein Katalog erforderlich.','notice'));return;}
 const snapshot=data,cat=catalog,owned=new Map(snapshot.cards.map(k=>[k.id,k])),panel=infoBlock('Ziel und Budget'),controls=el('div',undefined,'shop-controls'),mode=el('select'),target=el('select'),reserve=el('input'),premium=el('input'),run=el('button','Sammlungsstrategie berechnen','primary'),stop=el('button','Abbrechen'),status=el('p',undefined,'notice'),out=el('div');
 cmpOptions(mode,[['balanced','Ausgewogen'],['aggressive','Aggressiv'],['defensive','Defensiv'],['economy','Economy'],['synergy','Elementsynergie']]);cmpOptions(target,[['all','Beste eigene Decks + gespeicherte Decks'],...snapshot.decks.map((d,i)=>[i,d.name||'Deck '+(i+1)])]);
 for(const [n,v] of [[reserve,Math.min(250,Math.max(0,Number(snapshot.summary.crystals)||0))],[premium,Math.max(0,Number(snapshot.summary.spam)||0)]]){n.type='number';n.min='0';n.step='1';n.value=String(v);}
 const field=(label,n)=>{const f=el('label',undefined,'shop-field');f.append(el('span',label),n);return f;};controls.append(field('Strategie',mode),field('Ausgangsbasis',target),field('Kristalle zurückhalten',reserve),field('Spam zurückhalten',premium));const balance=el('p');const getBudget=()=>acqBudget(snapshot.summary,{crystals:reserve.value,spam:premium.value});function balances(){const b=getBudget();balance.textContent='Verfügbar nach Reserve: '+(b.crystals??'unbekannt')+' Kristalle · '+(b.spam??'unbekannt')+' Spam. Kontostand aus letztem Sync.';}
 stop.disabled=true;panel.append(controls,balance,el('p','Vorgabe: bis zu 250 Kristalle und den gesamten Spam-Bestand schützen. Reserven sind änderbar. Preise nur aus deinem Export, nicht erfunden; jedes Angebot wird einzeln bewertet.'),run,stop);c.append(panel,status,out);balances();
 let result=null,busy=false,cancelled=false;
 function lock(v){busy=v;for(const x of [mode,target,run])x.disabled=v;stop.disabled=!v;}
 function label(k){return name(k.id)+' · '+talentName(k.id,k.slot);}
 function fmtGain(x){return x?fmtV2(x.delta)+(x.percent===null?'':' / '+fmtV2(x.percent)+' %'):'–';}
 function draw(){out.replaceChildren();if(!result)return;const z=result,budget=getBudget(),map=new Map(z.results.map(k=>[k.id+':'+k.slot,k])),summary=infoBlock('Deine Vergleichsbasis');
 summary.append(table(['Modell','Bestes getestetes Ausgangsdeck','Punkte'],[['3.0 statisch',z.benchmark.name+' · '+z.benchmark.deck.map(k=>name(k.id)).join(' / '),fmtV2(z.benchmark.score)],['3.1 robust',z.robustBase.name+' · '+z.robustBase.deck.map(k=>name(k.id)).join(' / '),fmtV2(z.robustBase.rank)]]),el('p',z.screened+' fehlende Karten/Talente geprüft · '+z.cores+' unterschiedliche Ausgangsdecks · '+z.staticEvaluations+' statische Ersetzungen · '+z.stressCandidates+' Kandidaten für Robustheit ausgewählt · '+z.stressDecks+' getestete Modellreihenfolgen.'));out.append(summary);
 const offers=infoBlock('Aktuelle Kaufentscheidung aus dem letzten Kontoexport'),shop=snapshot.shop;offers.append(el('p','Exportstand: '+date(shop?.generatedAt)+' · kein Live-Shop. Unbenutzte, nicht abgelaufene Angebote können zukünftige Auswahlen sein. Verfügbarkeit und endgültigen Preis im Spiel prüfen.'));
 const now=Date.now(),rows=list(shop?.groups).flatMap(g=>list(g.offers).map(o=>({g,o,k:shopAcquisition(o,owned,byId),a:map.get(o.id+':'+o.slot)}))).sort((a,b)=>(b.a?.stress?.delta??-Infinity)-(a.a?.stress?.delta??-Infinity));
 const shown=rows.filter(x=>shopOfferState(x.g,now)==='Unbenutzt · im Spiel prüfen');
 if(shown.length)offers.append(table(['Karte / Talent','Preis / Währung','Art','Robustheitsplus','Punkte je 100 Währung','Entscheidung'],shown.map(({g,o,k,a})=>[label(o),o.cost+' '+(SHOP_CURRENCY[g.currency]||g.currency),k.label,['card','talent'].includes(k.kind)?fmtGain(a?.stress):'–',['card','talent'].includes(k.kind)&&a?.stress&&o.cost>0&&['crystals','spam'].includes(g.currency)?fmtV2(100*a.stress.delta/o.cost):'–',acqOfferDecision(g,o,k.kind,a,budget,now)])));
 else offers.append(el('p','Keine unbenutzten und noch nicht abgelaufenen Angebote im letzten Export. Wunschliste bleibt nutzbar.','notice'));out.append(offers);
 const filters=el('div',undefined,'row'),filter=el('select'),query=el('input'),sort=el('select'),listBox=el('div');cmpOptions(filter,[['all','Karten und Talente'],['card','Fehlende Karten'],['talent','Fehlende Talente']]);cmpOptions(sort,[['robust','Robustheit (getestete zuerst)'],['static','Statisches Modellplus'],['breadth','Anzahl verbesserter Ausgangsdecks']]);query.placeholder='Karte suchen';query.setAttribute('aria-label','Wunschliste durchsuchen');filters.append(filter,sort,query);out.append(filters,listBox);
 function listDraw(){listBox.replaceChildren();const all=z.results.filter(k=>(filter.value==='all'||filter.value===k.kind)&&label(k).toLowerCase().includes(query.value.toLowerCase())).sort((a,b)=>sort.value==='static'?b.static.delta-a.static.delta:sort.value==='breadth'?b.improvedCores-a.improvedCores||b.static.delta-a.static.delta:(b.stress?1:0)-(a.stress?1:0)||(b.stress?.delta??b.static.delta)-(a.stress?.delta??a.static.delta));
 listBox.append(el('p',all.length+' Kandidaten · Robustheitsplus relativ zum stärksten robust getesteten Ausgangsdeck. Statisches Plus relativ zum besten statischen Ausgangsdeck. Anzahl verbesserter Ausgangsdecks ist ein statisches Vielseitigkeitsmass, keine Anzahl neuer optimaler Decks.'));
 const block=infoBlock('Prioritäten und Wunschliste');block.append(table(['Karte / Talent','Art','Statisches Plus','Robustheitsplus','Verbesserte Ausgangsdecks','Ersetzt im besten getesteten Vorschlag','Details'],all.map(k=>{const a=k.stress,b=k.best,btt=el('button','Ansehen');btt.onclick=()=>{const dialog=el('dialog',undefined,'card-detail-dialog'),close=el('button','Schliessen');close.onclick=()=>dialog.close();dialog.onclose=()=>dialog.remove();dialog.append(el('h3',label(k)),el('p','Hypothetischer Einzelkauf · '+(k.kind==='card'?'neue Basiskarte ohne Talent':'ein neues Talent')),el('p','Statisch: '+fmtGain(k.static)+' · Robust: '+fmtGain(a)),el('p','Vorschlag: '+(a?.deck||cmpCards(b.p)).map(x=>name(x.id)+' · '+talentName(x.id,x.talent)).join(' / ')),el('p','Ersetzt: '+label(a?.removed||b.removed)),el('p','Robustheitsvergleich: '+(a?'P20 '+fmtV2(a.p20)+' · Ø lebende Karten '+fmtV2(a.alive)+' · Abdeckung '+a.coverage.covered+'/'+a.coverage.total:k.stressError||'Nicht getestet')),el('p','Kein angenommener Kaufpreis ausserhalb konkreter Angebote. Unbekannte Effekte können die Rangfolge verändern.'));if(a)dialog.append(table(['Karte','Offene Effekte'],a.coverage.cards.map(x=>[name(x.id),x.issues.join(' · ')||'–'])));dialog.append(close);document.body.append(dialog);dialog.showModal();};return [label(k),k.kind==='card'?'Karte':'Talent',fmtGain(k.static),a?fmtGain(a):'Offen',k.improvedCores+' / '+z.cores,label(a?.removed||b.removed),btt];})));listBox.append(block);}
 filter.onchange=sort.onchange=query.oninput=listDraw;listDraw();
 const dl=el('button','Sammlungsstrategie JSON exportieren');dl.onclick=()=>download('SPAM-Sammlungsstrategie-v'+cat.version+'.json',JSON.stringify({schema:'spam.collection.strategy/1',catalogVersion:cat.version,exportedAt:new Date().toISOString(),mode:z.mode,target:z.target,benchmark:z.benchmark,robustBase:z.robustBase,counts:{screened:z.screened,cores:z.cores,staticEvaluations:z.staticEvaluations,stressCandidates:z.stressCandidates,stressDecks:z.stressDecks},budget,results:z.results.map(k=>({id:k.id,slot:k.slot,kind:k.kind,static:k.static,staticDeck:cmpCards(k.best.p),staticRemoved:k.best.removed,improvedCores:k.improvedCores,distinctDecks:k.distinctDecks,stress:k.stress,stressError:k.stressError??null})),errors:z.errors,notes:['Single acquisition only; top static cores and substitutions, not exhaustive post-purchase deck optimization.','Top 12 cards and top 12 talents plus eligible offers, at most two static alternatives per candidate get 48 pressure scenarios.','No price inference or automatic purchase. No real win probability.']},null,2),'application/json');out.append(dl);if(z.errors.length)out.append(el('p',z.errors.length+' Kandidaten nicht statisch bewertbar. Details im JSON-Bericht.','notice'));
 }
 reserve.oninput=premium.oninput=()=>{balances();if(!busy)draw();};mode.onchange=target.onchange=()=>{result=null;out.replaceChildren();status.textContent='Ziel geändert – neu berechnen.';};stop.onclick=()=>{cancelled=true;stop.disabled=true;};
 run.onclick=async()=>{if(busy)return;cancelled=false;result=null;out.replaceChildren();lock(true);try{const check=()=>{if(cancelled||data!==snapshot||catalog!==cat||!panel.isConnected)throw Error('Berechnung abgebrochen oder Daten geändert.');};result=await acqResearch(snapshot,byId,mode.value,target.value,check,(phase,n,total)=>{status.textContent=({baseline:'Eigene Decks',screen:'Katalog-Screening',robustBase:'Robuste Ausgangsdecks',robust:'Kaufkandidaten – Robustheit'})[phase]+' · '+n.toLocaleString('de-CH')+'/'+total.toLocaleString('de-CH');});check();draw();status.textContent='Analyse abgeschlossen.';}catch(e){result=null;status.textContent=e.message;}finally{lock(false);}};
 const method=el('details');method.append(el('summary','Methodik und Grenzen'),el('p','Einzelkäufe: fehlende Basiskarte (Slot 0) oder ein fehlendes Talent einer eigenen Karte. Keine Annahme, dass ein Talentangebot zugleich eine fehlende Basiskarte freischaltet. Testet jeweils einen Ersatz in den besten 12 statischen eigenen Karten-Sets und gespeicherten Decks oder im ausgewählten Deck; keine vollständige Neuberechnung aller Kombinationen nach jedem Kauf. Statische Vorauswahl bis 300’000 Talentvarianten, bei Überschreitung ein gespeichertes Deck wählen. Die besten 12 Karten und 12 Talente sowie passende unbenutzte Shopangebote erhalten für bis zu zwei statische Alternativen je 48 Druckszenarien. Robuste Referenz ist das stärkste der gleichen unveränderten Ausgangsdecks im Druckmodell. Ungetestete Kandidaten bleiben ausdrücklich offen. Keine Mehrfachkäufe, keine globalen Meta-Winrates, keine echten Kaufpreise ausser aus dem Kontoexport. Keine vollständige Kampfsimulation.'));c.append(method);
}

function renderShop(c){
 c.append(el('p','Shop-Berater · klassisches Modell 2.0. Keine automatischen Käufe, keine angenommenen Preise.'),jump('Neue Sammlungsstrategie (3.0 / 3.1)','Strategie'));
 const shop=data.shop,owned=new Map(data.cards.map(k=>[k.id,k])),skills=new Map();for(const k of byId.values())for(const s of list(k.skills))if(s.id)skills.set(s.id,s);
 const panel=infoBlock('Budget und Ziel'),budget=el('div',undefined,'shop-controls'),mode=el('select'),target=el('select'),reserve=el('input'),premiumReserve=el('input'),run=el('button','Kaufprioritäten berechnen','primary'),out=el('div'),offersBox=el('div');
 for(const [v,l] of [['balanced','Ausgewogen'],['aggressive','Aggressiv'],['defensive','Defensiv'],['economy','Economy'],['synergy','Elementsynergie']]){const o=el('option',l);o.value=v;mode.append(o);}
 const any=el('option','Bestes eigenes Deck (Top 10 + gespeicherte Decks)');any.value='all';target.append(any);
 data.decks.forEach((d,i)=>{if(d.cards.length===4){const o=el('option',d.name||'Deck '+(i+1));o.value=String(i);target.append(o);}});
 const field=(label,node)=>{const f=el('label',undefined,'shop-field');f.append(el('span',label),node);return f;};
 reserve.type=premiumReserve.type='number';reserve.min=premiumReserve.min='0';reserve.step=premiumReserve.step='1';reserve.max=String(data.summary.crystals);premiumReserve.max=String(data.summary.spam);reserve.value=String(Math.min(250,data.summary.crystals));premiumReserve.value=String(data.summary.spam);
 const getBudget=()=>({crystals:Math.max(0,data.summary.crystals-clamp(Math.trunc(Number(reserve.value)||0),0,data.summary.crystals)),spam:Math.max(0,data.summary.spam-clamp(Math.trunc(Number(premiumReserve.value)||0),0,data.summary.spam))});
 budget.append(field('Optimierungsziel',mode),field('Vergleichsdeck',target),field('Kristallreserve',reserve),field('Spam-Reserve',premiumReserve));
 const bal=el('p');function balances(){const b=getBudget();bal.textContent='Verfügbar nach Reserve: '+b.crystals.toLocaleString('de-CH')+' Kristalle · '+b.spam.toLocaleString('de-CH')+' Spam (Kontostand: '+data.summary.crystals+' / '+data.summary.spam+').';}
 renderMetaShopGoal(c,mode);panel.append(budget,bal,el('p','Voreinstellung: 250 Kristalle bzw. vorhandener kleinerer Bestand zurückhalten; gesamten Spam-Bestand schützen. Beides veränderbar. Preise gelten je Angebot, nicht als Einkaufswagen.'),run);c.append(panel);
 let assessments=null,lastMode='',showAll=false;
 function price(g,o){return o.cost.toLocaleString('de-CH')+' '+(g.currency==='free'?'(Gratis-Auswahl)':SHOP_CURRENCY[g.currency]);}
 function drawOffers(){
  offersBox.replaceChildren(el('h3','Angebote aus dem Kontoexport'));
  if(!shop||shop.version!==1||!Array.isArray(shop.groups)){offersBox.append(el('p','Noch keine Shopdaten. Sync-Addon 2.1.0 einmal im bestehenden Ordner aktualisieren und synchronisieren. Alternativ offiziellen JSON-Export manuell importieren. Die Kauf-Wunschliste unten funktioniert trotzdem.','notice'));return;}
  const b=getBudget(),now=Date.now(),groups=shop.groups.filter(g=>showAll||shopOfferState(g,now)==='Unbenutzt · im Spiel prüfen');
  offersBox.append(el('p','Exportstand: '+date(shop.generatedAt)+' · Kein Live-Shop. Ablaufzeit und Nutzungsflag stammen aus dem Export; ein noch nicht abgelaufener Eintrag kann auch eine spätere Auswahl sein. Verfügbarkeit, Auswahlregeln und endgültigen Preis im Spiel prüfen.'));
  const toggle=el('button',showAll?'Nur unbenutzte / nicht abgelaufene Gruppen':'Auch genutzte, abgelaufene und unklare Gruppen zeigen');toggle.onclick=()=>{showAll=!showAll;drawOffers()};offersBox.append(toggle);
  for(const g of groups){
   const block=infoBlock(SHOP_CURRENCY[g.currency]||'Unbekannt');block.append(el('p',shopOfferState(g,now)+' · Ende: '+date(g.end)));
   const rows=list(g.offers).map(o=>{const k=shopAcquisition(o,owned,byId),a=assessments?.get(o.id+':'+o.slot),valid=['card','talent'].includes(k.kind),delta=valid&&a?fmtV2(a.delta)+(a.percent===null?' Punkte':' Pkt. / '+fmtV2(a.percent)+' %'):'–';
    const efficiency=valid&&a&&o.cost>0&&g.currency!=='free'&&g.currency!=='unknown'?fmtV2(100*a.delta/o.cost):'–';
    return {o,k,a,valid,delta,efficiency};}).sort((x,y)=>(y.valid&&y.a?y.a.delta:-Infinity)-(x.valid&&x.a?x.a.delta:-Infinity));
   block.append(table(['Karte / Talent','Preis','Art','Modellplus','Punkte / 100 Währung','Hinweis'],rows.map(({o,k,a,valid,delta,efficiency})=>[name(o.id)+' · '+talentName(o.id,o.slot),price(g,o),k.label,delta,efficiency,shopAdvice(g,o,k.kind,valid?a:null,b,now)])));offersBox.append(block);
  }
  if(!groups.length)offersBox.append(el('p','Keine unbenutzten, noch nicht abgelaufenen Gruppen im letzten Export.','notice'));
 }
 function invalidate(){assessments=null;out.replaceChildren(el('p','Ziel geändert – bitte neu berechnen.','notice'));drawOffers();}
 mode.onchange=target.onchange=invalidate;reserve.oninput=premiumReserve.oninput=()=>{balances();drawOffers();};balances();drawOffers();c.append(offersBox,out);
 run.onclick=async()=>{
  const snapshot=data,selected=mode.value,chosen=target.value;run.disabled=mode.disabled=target.disabled=true;assessments=null;drawOffers();out.replaceChildren(el('p','Berechne Vergleichsdeck und mögliche Einzelkäufe …','notice'));
  try{
   if(byId.size===0)throw Error('Deutscher Kartenkatalog fehlt.');
   let baseline,cores;
   if(chosen==='all'){
    const result=await rankDecksV2(selected,[],false,(n,total)=>out.replaceChildren(el('p','Vergleich: '+n.toLocaleString('de-CH')+' / '+total.toLocaleString('de-CH')+' Talentvarianten','notice')));
    if(!result.results.length)throw Error('Mindestens vier erkannte eigene Karten nötig.');
    baseline=result.results[0];cores=[...result.results.map(x=>x.p),...result.baseline.filter(x=>x.r).map(x=>x.r.p)];
   }else{
    const pool=buildPoolV2(snapshot.cards,byId,[]),d=snapshot.decks[Number(chosen)],p=d?.cards.map(k=>pool.find(x=>x.id===k.id)?.profiles.find(x=>x.slot===k.talent));
    if(!p||p.length!==4||!p.every(Boolean)||new Set(p.map(k=>k.id)).size!==4)throw Error('Dieses Deck kann nicht vollständig bewertet werden.');
    baseline=scoreDeckV2(p,selected,new Map(),false);cores=[p];
   }
   if(data!==snapshot)throw Error('Daten wurden während der Berechnung aktualisiert. Bitte erneut berechnen.');
   const result=new Map(),wish=[],talents=[];
   for(const k of byId.values()){
    const own=owned.get(k.id),slots=own?list(k.talents).map(t=>t.slot).filter(s=>s>0&&!list(own.talents).includes(s)):[0];
    for(const slot of [...new Set(slots)]){const a=shopCandidate(profileV2(k,slot,skills),cores,baseline,selected);if(a){result.set(k.id+':'+slot,a);(own?talents:wish).push({id:k.id,slot,a});}}
   }
   assessments=result;lastMode=selected;drawOffers();out.replaceChildren();
   const overview=infoBlock('Modell-Benchmark');overview.append(el('div',fmtV2(baseline.score),'dash-value'),el('p',baseline.p.map(k=>name(k.id)+' · '+talentName(k.id,k.slot)).join(' / ')),el('p','Einzelkauf-Screening: neue Karte bzw. neues Talent wird in den getesteten Decks an einer Stelle ersetzt. '+(chosen==='all'?'Ausgangspunkt ist das stärkste berechnete eigene Deck; Top 10 und gespeicherte Decks bilden die Kandidatenbasis.':'Ausgangspunkt ist das gewählte Deck.')+' Keine erschöpfende Neuberechnung sämtlicher Decks nach jedem Kauf. Keine Kombination mehrerer Käufe.'));
   out.append(overview);
   function drawWish(title,arr){const block=infoBlock(title);const top=arr.sort((a,b)=>b.a.delta-a.a.delta).slice(0,15);block.append(el('p','Preis und tatsächliche Verfügbarkeit unbekannt, ausser wenn im Export oben aufgeführt. Nur modellierte Einzelverbesserung; kein Kaufauftrag.'));if(top.length)block.append(table(['Karte / Talent','Modellplus','Ersetzt','Vorschlag'],top.map(x=>[name(x.id)+' · '+talentName(x.id,x.slot),fmtV2(x.a.delta)+(x.a.percent===null?'':' / '+fmtV2(x.a.percent)+' %'),name(x.a.removed.id)+' · '+talentName(x.a.removed.id,x.a.removed.slot),x.a.r.p.map(p=>name(p.id)+' · '+talentName(p.id,p.slot)).join(' / ')])));else block.append(el('p','Keine bewertbaren Kandidaten.'));out.append(block);}
   drawWish('Wunschliste: fehlende Karten',wish);drawWish('Wunschliste: fehlende Talente',talents);
   out.append(el('p','Modellpunkte sind keine Winrate. Kleine Unterschiede können Modellrauschen sein. Gratis-Auswahlen können auch ohne Deckverbesserung sammelwürdig sein. Preise für unterschiedliche Währungen niemals direkt vergleichen.','notice'));
  }catch(e){out.replaceChildren(el('p','Berechnung fehlgeschlagen: '+e.message,'notice'));}
  finally{run.disabled=mode.disabled=target.disabled=false;}
 };
}


const MA_FIELDS=['damage','heal','kills','alive'];
const maValid=v=>typeof v==='number'&&Number.isFinite(v)&&v>=0;
function maEmpty(){return {n:0,w:0,l:0,d:0,u:0,metrics:Object.fromEntries(MA_FIELDS.map(k=>[k,{sum:0,n:0}]))};}
function maAdd(s,m,values={}){s.n++;s[m.result==='Sieg'?'w':m.result==='Niederlage'?'l':m.result==='Unentschieden'?'d':'u']++;for(const k of MA_FIELDS){if(maValid(values[k])){s.metrics[k].sum+=values[k];s.metrics[k].n++;}}return s;}
function maRate(s){return s.w+s.l?s.w/(s.w+s.l):null;}
function maWilson(s){const n=s.w+s.l;if(!n)return null;const p=s.w/n,z=1.96,den=1+z*z/n,mid=(p+z*z/(2*n))/den,half=z*Math.sqrt(p*(1-p)/n+z*z/(4*n*n))/den;return [Math.max(0,mid-half),Math.min(1,mid+half)];}
function maComplete(cs){return Array.isArray(cs)&&cs.length===4&&new Set(cs.map(x=>x.id)).size===4&&cs.every(x=>x.id);}
function maValues(k){return {damage:k.damage,heal:k.heal,kills:k.kills,alive:typeof k.alive==='boolean'?Number(k.alive):null};}
function maTotals(cs){if(!maComplete(cs))return {};return Object.fromEntries(MA_FIELDS.map(k=>{const v=cs.map(x=>maValues(x)[k]);return [k,v.every(maValid)?v.reduce((a,b)=>a+b,0):null];}));}
function maKey(cs,talent=false,order=false){const a=cs.map(x=>x.id+(talent?':'+x.talent:''));return (order?a:a.sort()).join('|');}
function maFilter(ms,f,now=Date.now()){return ms.filter(m=>(f.mode==='all'||m.mode===f.mode)&&(f.opp==='all'||(f.opp==='human'?m.bot===false:f.opp==='bot'?m.bot===true:m.bot==null))&&(f.result==='all'||m.result===f.result)&&(!f.days||(Date.parse(m.date)>=now-f.days*86400000&&Date.parse(m.date)<=now))&&(!f.deck||maComplete(m.cards)&&maKey(m.cards,true)===f.deck));}
function maGroups(ms,by){const all=maEmpty(),win=maEmpty(),loss=maEmpty(),maps=Object.fromEntries(['decks','talents','positions','cards','cardTalents','enemies','elements','enemyDecks'].map(k=>[k,new Map()])),pairs=Object.fromEntries(MA_FIELDS.map(k=>[k,{own:0,enemy:0,n:0}]));let fullOwn=0,fullEnemy=0,turnSum=0,turnN=0;
 const put=(map,key,label,m,v={})=>{if(!map.has(key))map.set(key,{key,label,...maEmpty()});maAdd(map.get(key),m,v);};
 for(const m of ms){const own=maTotals(m.cards),opp=maTotals(m.opponent);maAdd(all,m,own);if(m.result==='Sieg')maAdd(win,m,own);if(m.result==='Niederlage')maAdd(loss,m,own);if(maValid(m.turns)){turnSum+=m.turns;turnN++;}
 if(maComplete(m.cards)){fullOwn++;put(maps.decks,maKey(m.cards),m.cards.map(k=>({id:k.id})).sort((a,b)=>a.id.localeCompare(b.id)),m,own);put(maps.talents,maKey(m.cards,true),m.cards.slice().sort((a,b)=>a.id.localeCompare(b.id)),m,own);put(maps.positions,maKey(m.cards,true,true),m.cards,m,own);}
 const seen=new Set();for(const k of m.cards||[]){if(seen.has(k.id))continue;seen.add(k.id);put(maps.cards,k.id,{id:k.id},m,maValues(k));put(maps.cardTalents,k.id+':'+k.talent,k,m,maValues(k));}
 if(maComplete(m.opponent)){fullEnemy++;put(maps.enemyDecks,maKey(m.opponent),m.opponent.map(k=>({id:k.id})).sort((a,b)=>a.id.localeCompare(b.id)),m);if(m.opponent.every(k=>by.has(k.id))){for(const e of new Set(m.opponent.map(k=>by.get(k.id)?.element).filter(Boolean)))put(maps.elements,e,e,m);}}
 const es=new Set();for(const k of m.opponent||[]){if(es.has(k.id))continue;es.add(k.id);put(maps.enemies,k.id,{id:k.id},m);}
 if(m.result==='Niederlage')for(const k of MA_FIELDS)if(maValid(own[k])&&maValid(opp[k])){pairs[k].own+=own[k];pairs[k].enemy+=opp[k];pairs[k].n++;}
 }return {all,win,loss,maps,pairs,fullOwn,fullEnemy,turnSum,turnN};}
function maPct(v){return v==null?'–':(100*v).toFixed(1).replace('.',',')+' %';}
function maInterval(s){const a=maWilson(s);return a?Math.round(100*a[0])+'–'+Math.round(100*a[1])+' %':'–';}
function maSample(s){const n=s.w+s.l;return !n?'Keine Entscheidung':n<5?'Sehr klein':n<15?'Klein':n<30?'Begrenzt':'Deskriptiv';}
function maMean(s,k,ratio=false){const v=s.metrics[k];return v.n?(ratio?maPct(v.sum/v.n):fmtV2(v.sum/v.n))+' (n='+v.n+')':'–';}
function maLabel(k){return name(k.id)+(k.talent===undefined?'':' · '+talentName(k.id,k.talent));}
function maGroupLabel(r){return Array.isArray(r.label)?r.label.map(maLabel).join(' / '):typeof r.label==='string'?(elementsDE[r.label]||r.label):maLabel(r.label);}

// Prospective personal performance: only observed archive outcomes, no model calibration claim.
const PERF_WINDOWS=[10,20,50],PERF_MAX_TRACKS=100;
function perfKey(cs,order=false){if(!maComplete(cs)||cs.some(k=>!Number.isInteger(k.talent)||k.talent<0||k.talent>3))return null;return maKey(cs,true,order);}
function perfFilter(matches,{mode='Ranked',opponent='all',days=0,deck='',order=false}={},now=Date.now()){
 return list(matches).filter(m=>(mode==='all'||m.mode===mode)&&(opponent==='all'||(opponent==='human'?m.bot===false:opponent==='bot'?m.bot===true:m.bot==null))&&(!days||Number.isFinite(Date.parse(m.date))&&Date.parse(m.date)>=now-days*86400000&&Date.parse(m.date)<=now)&&(!deck||perfKey(m.cards,order)===deck));
}
function perfChronology(matches,now=Date.now()){
 const dated=list(matches).filter(m=>m.date&&Number.isFinite(Date.parse(m.date))&&Date.parse(m.date)<=now).slice().sort((a,b)=>Date.parse(a.date)-Date.parse(b.date)||String(a.id||'').localeCompare(String(b.id||''),undefined,{numeric:true}));
 return {dated,excluded:list(matches).length-dated.length};
}
function perfCount(ms){const s={n:0,w:0,l:0,d:0,u:0};for(const m of ms){s.n++;s[m.result==='Sieg'?'w':m.result==='Niederlage'?'l':m.result==='Unentschieden'?'d':'u']++;}return {...s,winRate:s.w+s.l?s.w/(s.w+s.l):null,interval:maWilson(s)};}
function perfStats(matches,now=Date.now()){
 const {dated,excluded}=perfChronology(matches,now),decided=dated.filter(m=>m.result==='Sieg'||m.result==='Niederlage'),points=[],prefix=[0];let current=0,bestWin=0,bestLoss=0;
 for(const [i,m] of decided.entries()){const win=m.result==='Sieg';prefix.push(prefix[i]+Number(win));current=win?Math.max(current,0)+1:Math.min(current,0)-1;bestWin=Math.max(bestWin,current);bestLoss=Math.max(bestLoss,-current);const point={index:i+1,date:m.date,cumulative:prefix[i+1]/(i+1)};for(const n of PERF_WINDOWS)point['r'+n]=i+1>=n?(prefix[i+1]-prefix[i+1-n])/n:null;points.push(point);}
 const windows=PERF_WINDOWS.map(n=>{const recent=decided.slice(-n),previous=decided.slice(Math.max(0,decided.length-2*n),Math.max(0,decided.length-n)),a=perfCount(recent),b=perfCount(previous);return {window:n,available:a.n,winRate:a.n===n?a.winRate:null,previousWinRate:b.n===n?b.winRate:null,delta:a.n===n&&b.n===n?a.winRate-b.winRate:null,interval:a.n===n?a.interval:null};});
 const daily=new Map(),weekly=new Map();for(const m of dated){const stamp=new Date(m.date),day=stamp.toISOString().slice(0,10),week=new Date(Date.UTC(stamp.getUTCFullYear(),stamp.getUTCMonth(),stamp.getUTCDate()));week.setUTCDate(week.getUTCDate()-((week.getUTCDay()+6)%7));const key=week.toISOString().slice(0,10);for(const [map,k] of [[daily,day],[weekly,key]]){if(!map.has(k))map.set(k,[]);map.get(k).push(m);}}
 const periods=map=>[...map].map(([period,ms])=>({period,...perfCount(ms)}));
 const own=maGroups(matches,new Map()),duration=own.turnN?own.turnSum/own.turnN:null;
 return {overall:perfCount(matches),dated:dated.length,excludedDates:excluded,decisions:decided.length,points,windows,streak:{current,bestWin,bestLoss},daily:periods(daily),weekly:periods(weekly),metrics:Object.fromEntries(MA_FIELDS.map(k=>[k,{mean:own.all.metrics[k].n?own.all.metrics[k].sum/own.all.metrics[k].n:null,n:own.all.metrics[k].n}])),duration:{mean:duration,n:own.turnN}};
}
function perfDecks(matches,order=false,now=Date.now()){const groups=new Map();for(const m of matches){const key=perfKey(m.cards,order);if(!key)continue;if(!groups.has(key))groups.set(key,{key,cards:cmpCards(m.cards),matches:[]});groups.get(key).matches.push(m);}
 return [...groups.values()].map(x=>({key:x.key,cards:x.cards,stats:perfStats(x.matches,now)})).sort((a,b)=>b.stats.overall.n-a.stats.overall.n);}
function perfTrackStats(track,matches,now=Date.now()){
 const start=Date.parse(track.startedAt),stop=track.stoppedAt?Date.parse(track.stoppedAt):now,key=perfKey(track.cards,false),after=list(matches).filter(m=>m.mode==='Ranked'&&key&&perfKey(m.cards,false)===key&&Number.isFinite(Date.parse(m.date))&&Date.parse(m.date)>start&&Date.parse(m.date)<=Math.min(now,stop));
 const human=after.filter(m=>m.bot===false),unknown=after.filter(m=>m.bot==null),bot=after.filter(m=>m.bot===true);
 return {all:perfStats(after,now),human:perfStats(human,now),unknownBot:perfCount(unknown),bot:perfCount(bot),total:after.length};
}
const perfStoreKey=KEY+'.performanceTracks';
function perfRead(){if(!accountFingerprint)return [];const raw=localStorage.getItem(perfStoreKey);if(!raw)return [];const x=JSON.parse(raw);if(x?.schema!==1||x.account!==accountFingerprint||!Array.isArray(x.tracks))return [];return x.tracks;}
function perfWrite(tracks){if(!accountFingerprint)throw Error('Bitte zuerst das Konto synchronisieren.');localStorage.setItem(perfStoreKey,JSON.stringify({schema:1,account:accountFingerprint,tracks}));}
function perfCreate(deck,meta={}){const cards=cmpCards(deck.cards);cmpValidate({cards},byId,new Map(data.cards.map(k=>[k.id,k])));const tracks=perfRead();if(tracks.length>=PERF_MAX_TRACKS)throw Error('Maximal 100 Beobachtungen; ältere Beobachtungen löschen.');const key=perfKey(cards,false);if(tracks.some(x=>!x.stoppedAt&&perfKey(x.cards,false)===key))throw Error('Diese Karten-/Talentkombination wird bereits beobachtet.');
 const track={id:crypto.randomUUID(),name:String(deck.name||'Deck').slice(0,160),cards,startedAt:new Date().toISOString(),stoppedAt:null,catalogVersion:catalog.version,source:meta.source||'saved',model:meta.model??null,mode:meta.mode??null,score:typeof meta.score==='number'&&Number.isFinite(meta.score)?meta.score:null,rank:meta.rank??null,historyWeighted:meta.historyWeighted===true};perfWrite([...tracks,track]);return track;}
function perfTrackButton(parent,deck,meta={}){const b=el('button','Ab jetzt beobachten');b.onclick=()=>{try{perfCreate(deck,meta);go('Performance');}catch(e){alert(e.message);}};parent.append(b);}
function perfChart(points){
 const b=infoBlock('Winrate-Verlauf · datierte entschiedene Spiele');if(!points.length){b.append(el('p','Noch keine datierten Siege oder Niederlagen.'));return b;}
 const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 640 240');svg.setAttribute('role','img');svg.setAttribute('aria-label','Kumulierte und rollierende Winrates; genaue Werte in Tabelle und JSON');svg.classList.add('compare-chart');
 const add=(tag,a,text)=>{const n=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(a))n.setAttribute(k,String(v));if(text!=null)n.textContent=String(text);svg.append(n);return n;},xx=i=>50+(i-1)/Math.max(1,points.length-1)*572,yy=v=>204-184*v;
 for(const v of [0,.25,.5,.75,1]){add('line',{x1:50,x2:622,y1:yy(v),y2:yy(v),stroke:'currentColor',opacity:v===.5?.35:.12,'stroke-dasharray':v===.5?'4 4':'none'});add('text',{x:43,y:yy(v)+4,'text-anchor':'end',fill:'currentColor','font-size':11},Math.round(v*100)+'%');}
 const lines=[['cumulative','Kumuliert','#a9b1c6'],['r10','10 Spiele','#a78bfa'],['r20','20 Spiele','#6bd2ad'],['r50','50 Spiele','#e5b66f']];
 const legend=el('div',undefined,'row');for(const [key,label,color] of lines){const values=points.filter(p=>p[key]!==null);if(!values.length)continue;add('polyline',{points:values.map(p=>xx(p.index)+','+yy(p[key])).join(' '),stroke:color,'stroke-width':2.3,fill:'none'});if(values.length===1)add('circle',{cx:xx(values[0].index),cy:yy(values[0][key]),r:3,fill:color});const tag=el('span',label);tag.style.color=color;legend.append(tag);}
 for(const i of [...new Set([1,Math.max(1,Math.round(points.length/2)),points.length])])add('text',{x:xx(i),y:224,'text-anchor':'middle',fill:'currentColor','font-size':11},i);b.append(svg,legend,el('p','X-Achse: entschiedene Spiele in chronologischer Reihenfolge. Fehlende volle Fenster werden nicht gezeichnet.'));return b;
}
function renderPerformance(c){
 c.append(el('p','Persönliche Performance · echte archivierte Ergebnisse, rollierende Winrates und vorab festgehaltene Decktests. Standard: alle Partien und alle Gegner, auch unbekannter Botstatus. Keine MMR-/Ranghistorie im Kontoexport; keine geschätzte Winrate.'));
 const snapshot=data,controls=el('div',undefined,'ma-filters'),mode=el('select'),opp=el('select'),days=el('select'),deck=el('select'),order=el('input'),orderLabel=el('label',undefined,'history-toggle'),out=el('div'),tracking=el('div');
 cmpOptions(mode,[['all','Alle Partien'],['Ranked','Ranked'],...[...new Set(snapshot.matches.map(m=>m.mode))].filter(x=>x!=='Ranked').map(x=>[x,x])]);cmpOptions(opp,[['all','Alle Gegner (inkl. unbekannt)'],['human','Bestätigt menschlich'],['unknown','Botstatus unbekannt'],['bot','Bestätigte Bots']]);cmpOptions(days,[[0,'Gesamtes Archiv'],[7,'Letzte 7 Tage'],[30,'Letzte 30 Tage'],[90,'Letzte 90 Tage']]);order.type='checkbox';orderLabel.append(order,el('span','Positionen unterscheiden'));
 const field=(label,n)=>{const b=el('label',undefined,'shop-field');b.append(el('span',label),n);return b;};controls.append(field('Modus',mode),field('Gegner',opp),field('Zeitraum',days),field('Deck inkl. Talente',deck),orderLabel);c.append(controls,out,tracking);
 function options(){const prev=deck.value,groups=perfDecks(snapshot.matches,order.checked);cmpOptions(deck,[['','Alle Decks'],...groups.map(x=>[x.key,x.cards.map(k=>name(k.id)+' · '+talentName(k.id,k.talent)).join(' / ')])]);if(groups.some(x=>x.key===prev))deck.value=prev;}
 const rate=v=>maPct(v),interval=v=>v?Math.round(v[0]*100)+'–'+Math.round(v[1]*100)+' %':'–',signed=v=>v==null?'–':(v>0?'+':'')+fmtV2(v*100)+' PP',streak=s=>s>0?s+' Siege':s<0?-s+' Niederlagen':'–';
 function draw(){out.replaceChildren();const filters={mode:mode.value,opponent:opp.value,days:Number(days.value),deck:deck.value,order:order.checked},ms=perfFilter(snapshot.matches,filters),q=perfStats(ms),s=q.overall;
 const metrics=el('div',undefined,'grid ma-summary');for(const [v,k] of [[s.n,'Matches'],[s.w+' / '+s.l,'Siege / Niederlagen'],[rate(s.winRate),'Winrate S/(S+N)'],[interval(s.interval),'95%-Wilson-Intervall'],[streak(q.streak.current),'Aktuelle Entscheidungsserie'],[q.streak.bestWin+' / '+q.streak.bestLoss,'Längste S-/N-Serie']])metrics.append(stat(String(v),k));out.append(metrics,el('p',s.d+' Unentschieden · '+s.u+' unbekannte Ergebnisse · '+q.excludedDates+' Matches ohne gültiges/vergangenes Datum (nur in Gesamtstatistik, soweit Filter erlaubt). Serien ignorieren Unentschieden und unbekannte Ergebnisse. Archiv kann Lücken haben.','notice'),perfChart(q.points));
 const recent=infoBlock('Rollierende Performance');recent.append(table(['Fenster','Entscheidungen vorhanden','Winrate','Vorheriges gleich grosses Fenster','Veränderung','95%-Intervall'],q.windows.map(x=>[x.window,x.available,rate(x.winRate),rate(x.previousWinRate),signed(x.delta),interval(x.interval)])),el('p','Nur vollständige Fenster; Veränderungen in Prozentpunkten. Wilson-Intervalle sind deskriptive Orientierungen, keine unabhängigen Spielstichproben.'));out.append(recent);
 const period=infoBlock('Tage und Wochen (UTC)');const periodSelect=el('select'),periodOut=el('div');cmpOptions(periodSelect,[['weekly','Wochen (Montag–Sonntag)'],['daily','Tage']]);function periods(){periodOut.replaceChildren(table(['Zeitraum','Matches','S / N / U / ?','Winrate','95%-Intervall'],q[periodSelect.value].slice().reverse().slice(0,90).map(x=>[x.period,x.n,x.w+' / '+x.l+' / '+x.d+' / '+x.u,rate(x.winRate),interval(x.interval)])));}periodSelect.onchange=periods;periods();period.append(periodSelect,periodOut,el('p','Bis zu 90 letzte aktive Zeiträume in der Anzeige; vollständige Zeitreihe im Export.'));out.append(period);
 const ds=perfDecks(ms,order.checked),block=infoBlock('Deckentwicklung');block.append(el('p','Exakte Karten-/Talentkombination'+(order.checked?' inklusive Positionen.':', Position ignoriert.')+' Keine isolierte Aussage über Deckstärke; Gegner und Spielweise unterscheiden sich.'),table(['Deck','Matches','S / N','Winrate','Letzte 10','Letzte 20','Letzte 50','95%-Intervall'],ds.map(x=>[x.cards.map(k=>name(k.id)+' · '+talentName(k.id,k.talent)).join(' / '),x.stats.overall.n,x.stats.overall.w+' / '+x.stats.overall.l,rate(x.stats.overall.winRate),...x.stats.windows.map(w=>rate(w.winRate)),interval(x.stats.overall.interval)])));out.append(block);
 const m=infoBlock('Tatsächliche Kampfleistung');m.append(table(['Kennzahl','Ø','Messwerte'],[...Object.entries(q.metrics).map(([k,x])=>[({damage:'Schaden',heal:'Heilung',kills:'Kills',alive:'Überlebende Karten'})[k],x.mean===null?'–':fmtV2(x.mean),x.n]),['Züge',q.duration.mean===null?'–':fmtV2(q.duration.mean),q.duration.n]]));out.append(m);
 const dl=el('button','Performance JSON exportieren');dl.onclick=()=>download('SPAM-Performance-'+new Date().toISOString().slice(0,10)+'.json',JSON.stringify({schema:'spam.performance/1',exportedAt:new Date().toISOString(),catalogVersion:catalog.version,filters,overall:q,decks:ds,tracked:perfRead().map(({id,...t})=>({...t,results:perfTrackStats(t,snapshot.matches)})),notes:['Actual local archive, not complete account history.','Game patch and rank/MMR not recorded; catalogue version is not match version.','Talent slot zero may be normalized from missing legacy data.','Dated decisions only for rolling windows; UTC calendar.','Tracking matches exact cards and talents, ignoring position. No match IDs, account fingerprint or player names.']},null,2),'application/json');out.append(dl);
 }
 function drawTracks(){tracking.replaceChildren();const block=infoBlock('Decktests · ab jetzt beobachten');block.append(el('p','Starte eine Beobachtung vor dem ersten Testspiel. Ausgewertet werden nur spätere Ranked-Partien mit exakt diesen Karten und Talenten (Position ignoriert). Keine rückwirkende Auswahl. Modellwert dient als unveränderter Referenzwert, nicht als prognostizierte Winrate. Katalogversion ist kein Nachweis der Spielversion. Historische Talent-Slots können aus fehlenden Werten zu 0 normalisiert sein.'));
 let tracks;try{tracks=perfRead();}catch(e){block.append(el('p','Beobachtungen nicht lesbar: '+e.message,'notice'));tracking.append(block);return;}
 const select=el('select'),start=el('button','Gespeichertes Deck beobachten');cmpOptions(select,[['','Deck auswählen'],...snapshot.decks.map((d,i)=>[i,d.name||'Deck '+(i+1)])]);start.disabled=!accountFingerprint||!snapshot.decks.length;start.onclick=()=>{try{if(select.value==='')throw Error('Deck auswählen.');perfCreate(snapshot.decks[Number(select.value)],{source:'saved'});drawTracks();}catch(e){alert(e.message);}};const row=el('div',undefined,'row');row.append(select,start);block.append(row,el('p','Optimierer-Empfehlungen direkt mit «Ab jetzt beobachten» erfassen. Beobachtungen bleiben lokal und kontogebunden; nicht Teil des bestehenden Matcharchiv-Backups.'));
 for(const t of tracks.slice().reverse()){const a=perfTrackStats(t,snapshot.matches),s=a.all.overall,b=el('details',undefined,'dash-block');b.append(el('summary',t.name+' · '+(t.stoppedAt?'Beendet':'Aktiv')+' · '+s.n+' Ranked-Spiele (alle Gegner) · '+rate(s.winRate)),el('p','Beginn: '+date(t.startedAt)+' · Ende: '+(t.stoppedAt?date(t.stoppedAt):'offen')+' · Katalog '+t.catalogVersion+' · Modell '+(t.model||'–')+' · Modus '+(t.mode||'–')+' · Score '+(t.score===null?'–':fmtV2(t.score))+(t.historyWeighted?' (mit Historiengewichtung)':'')),el('p',t.cards.map(k=>name(k.id)+' · '+talentName(k.id,k.talent)).join(' / ')),table(['Gegnerstatus','Matches','S / N','Winrate','95%-Intervall'],[['Alle Gegner',s],['Mensch bestätigt',a.human.overall],['Unbekannt',a.unknownBot],['Bot bestätigt',a.bot]].map(([k,x])=>[k,x.n,x.w+' / '+x.l,rate(x.winRate),interval(x.interval)])),el('p',s.w+s.l<20?'Weniger als 20 Entscheidungen – sehr vorläufig.':'Deskriptive Ergebnisse; keine kausale Modellvalidierung.'));if(a.all.points.length)b.append(perfChart(a.all.points));const buttons=el('div',undefined,'row');if(!t.stoppedAt){const stop=el('button','Beobachtung beenden');stop.onclick=()=>{try{perfWrite(perfRead().map(x=>x.id===t.id?{...x,stoppedAt:new Date().toISOString()}:x));drawTracks();}catch(e){alert(e.message);}};buttons.append(stop);}const del=el('button','Beobachtung löschen');del.onclick=()=>{if(confirm('Nur diese Beobachtung löschen? Matches bleiben erhalten.'))try{perfWrite(perfRead().filter(x=>x.id!==t.id));drawTracks();}catch(e){alert(e.message);}};buttons.append(del);b.append(buttons);block.append(b);}
 if(!tracks.length)block.append(el('p','Noch keine vorab gestarteten Decktests.'));tracking.append(block);
 }
 for(const n of [mode,opp,days,deck])n.onchange=draw;order.onchange=()=>{options();draw();};options();draw();drawTracks();
}

function renderMatchAnalysis(c){
 c.append(el('p','Lokales Matcharchiv · persönliche Statistik, keine Aussage über globale Meta oder kausale Kartenstärke.'));
 const filters=el('div',undefined,'ma-filters'),mode=el('select'),opp=el('select'),days=el('select'),result=el('select'),deck=el('select'),sort=el('select'),minimum=el('select');
 const options=(n,items)=>{for(const [v,l] of items){const o=el('option',l);o.value=String(v);n.append(o);}};
 const field=(label,n)=>{const x=el('label',undefined,'shop-field');x.append(el('span',label),n);return x;};
 options(mode,[['all','Alle Modi'],...[...new Set(data.matches.map(m=>m.mode))].map(x=>[x,x])]);options(opp,[['all','Alle Gegner'],['human','Bestätigt menschlich'],['bot','Bestätigte Bots'],['unknown','Bot-Status unbekannt']]);options(days,[[0,'Gesamtes Archiv'],[7,'Letzte 7 Tage'],[30,'Letzte 30 Tage'],[90,'Letzte 90 Tage']]);options(result,[['all','Alle Ergebnisse'],['Sieg','Siege'],['Niederlage','Niederlagen'],['Unentschieden','Unentschieden'],['Unbekannt','Unbekannt']]);
 const ds=new Map();for(const m of data.matches)if(maComplete(m.cards))ds.set(maKey(m.cards,true),m.cards);options(deck,[['','Alle Deckvarianten'],...[...ds].map(([k,v])=>[k,v.map(maLabel).join(' / ')])]);options(sort,[['sample','Meiste Spiele'],['confidence','Beste konservative Winrate'],['weak','Niedrigste Winrate']]);options(minimum,[[1,'Ab 1 Match'],[3,'Ab 3 Matches'],[5,'Ab 5 Matches'],[10,'Ab 10 Matches']]);filters.append(field('Modus',mode),field('Gegner',opp),field('Zeitraum',days),field('Ergebnis',result),field('Deck inkl. Talente',deck),field('Sortierung',sort),field('Mindestanzahl',minimum));c.append(filters);
 const tabs=el('div',undefined,'ma-tabs'),body=el('div'),views=['Übersicht','Decks','Karten & Talente','Matchups','Niederlagen','Matcharchiv'];let active=0,limit=50;const buttons=views.map((v,i)=>{const b=el('button',v);b.onclick=()=>{active=i;limit=50;draw()};tabs.append(b);return b;});c.append(tabs,body);
 function draw(){buttons.forEach((b,i)=>{b.classList.toggle('active',i===active);b.setAttribute('aria-pressed',String(i===active));});const ms=maFilter(data.matches,{mode:mode.value,opp:opp.value,days:Number(days.value),result:result.value,deck:deck.value}),a=maGroups(ms,byId),s=a.all;body.replaceChildren();const summary=el('div',undefined,'grid ma-summary');for(const [v,l] of [[s.n,'Matches'],[s.w,'Siege'],[s.l,'Niederlagen'],[maPct(maRate(s)),'Winrate (S/N)'],[s.d,'Unentschieden'],[s.u,'Unbekannt']])summary.append(stat(v,l));body.append(summary,el('p','95%-Wilson-Intervall: '+maInterval(s)+' · '+maSample(s)+' · '+(s.w+s.l)+' entschiedene Spiele. '+a.fullOwn+' vollständige eigene / '+a.fullEnemy+' vollständige Gegnerdecks. Ergebnisfilter beeinflusst die Winrate.','notice'));if(!ms.length){body.append(el('p','Keine passenden Matches.'));return;}
 const rows=map=>[...map.values()].filter(r=>r.n>=Number(minimum.value)).sort((a,b)=>sort.value==='confidence'?((maWilson(b)?.[0]??-1)-(maWilson(a)?.[0]??-1)||b.n-a.n):sort.value==='weak'?((maRate(a)??2)-(maRate(b)??2)||b.n-a.n):b.n-a.n);
 const group=(title,map,note,metrics=false,card=false,max=Infinity)=>{const b=infoBlock(title);b.append(el('p',note));const r=rows(map).slice(0,max);if(r.length)b.append(table(['Gruppe','Spiele','S / N / U / ?','Winrate','95%-Intervall','Stichprobe',...(metrics?['Ø Schaden','Ø Heilung','Ø Kills',card?'Überlebensquote':'Ø Überlebende']:[])],r.map(x=>[maGroupLabel(x),x.n,x.w+' / '+x.l+' / '+x.d+' / '+x.u,maPct(maRate(x)),maInterval(x),maSample(x),...(metrics?MA_FIELDS.map(k=>maMean(x,k,card&&k==='alive')):[])])));else b.append(el('p','Keine Gruppen mit gewählter Mindestanzahl.'));body.append(b);};
 const labels={damage:'Schaden',heal:'Heilung',kills:'Kills',alive:'Überlebende'};
 if(active===0){const grid=el('div',undefined,'dash-grid'),t=infoBlock('Kumulierte Winrate'),p=infoBlock('Leistung pro Match'),series=winSeries(ms);if(series.length)t.append(lineChart(series));else t.append(el('p','Keine datierten entschiedenen Spiele.'));const recent=maEmpty();for(const m of [...ms].filter(m=>Number.isFinite(Date.parse(m.date))&&['Sieg','Niederlage'].includes(m.result)).sort((a,b)=>Date.parse(b.date)-Date.parse(a.date)).slice(0,10))maAdd(recent,m);t.append(el('p','Letzte '+recent.n+' datierte Entscheidungen: '+maPct(maRate(recent))+' · Kein MMR-Verlauf verfügbar.'));p.append(table(['Kennzahl','Durchschnitt'],[...MA_FIELDS.map(k=>[labels[k],maMean(s,k)]),['Züge',a.turnN?fmtV2(a.turnSum/a.turnN)+' (n='+a.turnN+')':'–']]));grid.append(t,p);body.append(grid);group('Eigene Deckvarianten',a.maps.talents,'Karten und Talente, Position ignoriert.',false,false,5);}
 else if(active===1){group('Decks',a.maps.decks,'Vier verschiedene Karten; Talente und Position ignoriert.',true);group('Decks inkl. Talente',a.maps.talents,'Exakte Karten-/Talentkombination, Position ignoriert.',true);group('Decks inkl. Reihenfolge',a.maps.positions,'Reihenfolge laut Export, keine optimale Position abgeleitet.');}
 else if(active===2){group('Eigene Karten',a.maps.cards,'Winrate aller Matches mit dieser Karte; Mittelwerte nur bei vorhandenen Messwerten.',true,true);group('Eigene Karten & Talente',a.maps.cardTalents,'Keine isolierte Talentwirkung: Decks und Gegner unterscheiden sich.',true,true);}
 else if(active===3){group('Gegnerische Elemente',a.maps.elements,'Nur vollständige erkannte Gegnerdecks. Ein Match zählt pro enthaltenem Element einmal; Winrate aus deiner Perspektive.');group('Gegnerische Karten',a.maps.enemies,'Ein Match pro beobachteter Gegnerkarte.');group('Gegnerische Decks',a.maps.enemyDecks,'Vier verschiedene Karten ohne Talente/Position.');}
 else if(active===4){const b=infoBlock('Siege vs. Niederlagen');b.append(el('p','Unterschiede sind deskriptiv, keine Ursachen. Dauer, Deck und Gegner können die Werte beeinflussen.'),table(['Kennzahl','Siege','Niederlagen'],MA_FIELDS.map(k=>[labels[k],maMean(a.win,k),maMean(a.loss,k)])));body.append(b);const p=infoBlock('Eigene Leistung vs. Gegner bei Niederlagen');p.append(el('p','Nur vollständig bekannte Werte auf beiden Seiten im selben Kampf.'),table(['Kennzahl','Eigener Ø','Gegnerischer Ø','n'],MA_FIELDS.map(k=>{const v=a.pairs[k];return [labels[k],v.n?fmtV2(v.own/v.n):'–',v.n?fmtV2(v.enemy/v.n):'–',v.n]})));body.append(p);if(a.loss.n<5)body.append(el('p','Zu wenige Niederlagen für belastbare Muster.','notice'));}
 else{const b=infoBlock('Einzelne Kämpfe'),sorted=[...ms].sort((a,b)=>(b.date||'').localeCompare(a.date||''));b.append(table(['Datum','Modus / Gegner','Ergebnis','Züge','Decks / Kartenwerte','Schaden','Heilung','Kills'],sorted.slice(0,limit).map(m=>{const detail=el('details');detail.append(el('summary',m.cards.map(maLabel).join(' · ')||'Deck unbekannt'));for(const [l,cs] of [['Eigenes Deck',m.cards],['Gegnerdeck',m.opponent]])detail.append(el('p',l),table(['Karte / Talent','Schaden','Heilung','Kills','Überlebt'],cs.map(k=>[maLabel(k),k.damage??'–',k.heal??'–',k.kills??'–',k.alive===true?'Ja':k.alive===false?'Nein':'–'])));const v=maTotals(m.cards);return [date(m.date),m.mode+' / '+(m.bot===true?'Bot':m.bot===false?'Mensch':'Unbekannt'),el('span',m.result,m.result==='Sieg'?'win':m.result==='Niederlage'?'loss':''),m.turns??'–',detail,v.damage??'–',v.heal??'–',v.kills??'–'];})));const more=el('button','Weitere 50 Matches');more.hidden=ms.length<=limit;more.onclick=()=>{limit+=50;draw()};const exp=el('button','Gefilterte Matches als CSV');exp.onclick=()=>download('SPAM-gefilterte-Matches.csv',csv([['Datum','Modus','Bot','Ergebnis','Zuege','Deck','Gegner','Schaden','Heilung','Kills'],...sorted.map(m=>{const v=maTotals(m.cards);return [m.date,m.mode,m.bot,m.result,m.turns,m.cards.map(maLabel).join(' / '),m.opponent.map(maLabel).join(' / '),v.damage,v.heal,v.kills];})]),'text/csv;charset=utf-8');const actions=el('div',undefined,'row');actions.append(more,exp);b.append(actions);body.append(b);}
 }
 for(const n of [mode,opp,days,result,deck,sort,minimum])n.onchange=()=>{limit=50;draw()};draw();
}


// Meta lab: theoretical catalogue ranking, never a global empirical tier list.
const META_MODES={balanced:'Ausgewogen',aggressive:'Aggressiv',defensive:'Defensiv',economy:'Economy',synergy:'Elementsynergie'};
const META_WIDTH=48;
let metaShopContext=null,metaCache=null;
function metaPool(by,allTalents){const skills=new Map();for(const c of by.values())for(const s of list(c.skills))if(s.id)skills.set(s.id,s);
 return [...by.values()].map(c=>({id:c.id,element:c.element,profiles:[...new Set([0,...(allTalents?list(c.talents).map(t=>t.slot).filter(s=>Number.isInteger(s)&&s>=1&&s<=3):[])])].map(s=>profileV2(c,s,skills))}));}
function metaAvailability(p,owned){const k=owned.get(p.id);return !k?'card':p.slot!==0&&!list(k.talents).includes(p.slot)?'talent':'owned';}
function metaTier(rank,n){const q=(rank-1)/Math.max(1,n);return q<.10?'S':q<.30?'A':q<.60?'B':q<.85?'C':'D';}
function metaCardRanks(pool,mode){const empty=new Map();return pool.map(k=>{const profiles=k.profiles.map(p=>({p,r:scoreDeckV2([p],mode,empty,false)})).sort((a,b)=>b.r.score-a.r.score||a.p.slot-b.p.slot);return {id:k.id,element:k.element,...profiles[0]};}).sort((a,b)=>b.r.score-a.r.score||a.id.localeCompare(b.id)).map((x,i,arr)=>({...x,rank:i+1,tier:metaTier(i+1,arr.length)}));}
function metaCardKey(p){return p.map(x=>x.id).sort().join('|');}
function metaHumanHistory(matches){return historyV2(matches.filter(m=>m.bot===false));}
async function metaSearch(pool,mode,onProgress=()=>{},width=META_WIDTH){
 if(pool.length<4)return {results:[],evaluated:0};
 const profiles=pool.flatMap(k=>k.profiles),empty=new Map();let beam=[{p:[],score:0}],evaluated=0;
 // Full catalogue considered at each depth. Beam prunes partial decks, not individual catalogue cards.
 for(let depth=1;depth<=4;depth++){
  const candidates=new Map();let steps=0;
  for(const prev of beam){for(const p of profiles){
   if(prev.p.some(x=>x.id===p.id))continue;
   const next=[...prev.p,p],key=depth===4?metaCardKey(next):deckKeyV2(next);
   const value=scoreDeckV2(next,mode,empty,false).score;evaluated++;
   if(!Number.isFinite(value))continue;
   const old=candidates.get(key);if(!old||value>old.score)candidates.set(key,{p:next,score:value,key});
   if(++steps%2000===0){onProgress(depth,evaluated);await new Promise(r=>setTimeout(r,0));}
  }}
  const sorted=[...candidates.values()].sort((a,b)=>b.score-a.score||a.key.localeCompare(b.key));
  beam=sorted.slice(0,width);
  // Preserve some element diversity in the initial frontier to retain specialist candidates.
  if(depth===1){const elements=[...new Set(pool.map(k=>k.element))];for(const e of elements){const ids=new Set(pool.filter(k=>k.element===e).map(k=>k.id));for(const x of sorted.filter(x=>ids.has(x.p[0].id)).slice(0,3))if(!beam.some(b=>b.key===x.key))beam.push(x);}}
  onProgress(depth,evaluated);
  await new Promise(r=>setTimeout(r,0));
 }
 return {results:beam.slice(0,10).map(x=>scoreDeckV2(x.p,mode,empty,false)),evaluated};
}
function metaOwnedAlternative(p,ownPool,mode){const empty=new Map(),owned=new Map(ownPool.map(k=>[k.id,k.profiles]));let next=p.slice(),changes=[];
 for(let i=0;i<next.length;i++){
  const old=next[i],same=owned.get(old.id)||[];
  if(same.some(x=>x.slot===old.slot))continue;
  // Keep an owned card when only its talent is missing. Replace missing cards without duplicates.
  const options=same.length?same:ownPool.flatMap(x=>x.profiles).filter(x=>!next.some((k,j)=>j!==i&&k.id===x.id));
  let best=null;for(const alt of options){const q=next.slice();q[i]=alt;const r=scoreDeckV2(q,mode,empty,false);if(!best||r.score>best.score)best={alt,score:r.score};}
  if(!best)return null;next[i]=best.alt;changes.push({from:old,to:best.alt});
 }
 if(new Set(next.map(x=>x.id)).size!==4||next.some(x=>!owned.get(x.id)?.some(k=>k.slot===x.slot)))return null;
 return {r:scoreDeckV2(next,mode,empty,false),changes};
}
function metaMatchingOffers(shop,p,owned,now=Date.now()){const targets=p.filter(x=>metaAvailability(x,owned)!=='owned');const rows=[];
 for(const g of list(shop?.groups)){if(shopOfferState(g,now)!=='Unbenutzt · im Spiel prüfen')continue;for(const o of list(g.offers)){if(!o.standard)continue;const target=targets.find(x=>x.id===o.id&&x.slot===o.slot)||targets.find(x=>x.id===o.id&&o.slot===0&&metaAvailability(x,owned)==='card');if(target)rows.push({g,o,target});}}
 return rows;}
function metaName(p){return name(p.id)+' · '+talentName(p.id,p.slot);}
function metaGoalText(p,owned){const kind=metaAvailability(p,owned);return kind==='owned'?'Bereit':kind==='talent'?'Talent fehlt':p.slot?'Karte + Talent fehlen':'Karte fehlt';}
function metaShopLink(c,p,mode){const b=el('button','Dieses Ziel im Shop-Berater öffnen');b.onclick=()=>{metaShopContext={p:p.map(x=>({id:x.id,slot:x.slot})),mode};go('Shop');};c.append(b);}
function renderMeta(c){
 c.append(el('p','Meta-Labor · theoretische Tier-Liste und Decksuche über den gesamten lokal geladenen Katalog. Keine globalen Matchdaten; Modellwerte sind keine tatsächlichen Winrates.'));
 if(!byId.size){c.append(el('p','Bitte zuerst den Kartenkatalog importieren.','notice'),jump('Einstellungen öffnen','Einstellungen'));return;}
 const own=new Map(data.cards.map(k=>[k.id,k])),history=metaHumanHistory(data.matches),personal=maGroups(data.matches.filter(m=>m.mode==='Ranked'&&m.bot===false),byId),known=byId.size;
 const controls=el('div',undefined,'meta-controls'),mode=el('select'),talents=el('select'),element=el('select'),ownershipFilter=el('select'),tier=el('select'),search=el('input'),run=el('button','Meta-Decks berechnen','primary');
 const opts=(n,values)=>{for(const [v,label] of values){const o=el('option',label);o.value=v;n.append(o);}};
 const field=(label,n)=>{const f=el('label',undefined,'shop-field');f.append(el('span',label),n);return f;};
 opts(mode,Object.entries(META_MODES));opts(talents,[['all','Alle Katalogtalente (hypothetisch)'],['base','Nur talentlose Karten']]);opts(element,[['all','Alle Elemente'],...Object.entries(elementsDE)]);opts(ownershipFilter,[['all','Alle Karten'],['owned','Karte vorhanden'],['missing','Karte fehlt']]);opts(tier,[['all','Alle Tiers'],...['S','A','B','C','D'].map(x=>[x,x+'-Tier'])]);search.placeholder='Karte suchen';search.setAttribute('aria-label','Karte suchen');
 controls.append(field('Strategie',mode),field('Talentannahme',talents),field('Element',element),field('Besitz',ownershipFilter),field('Tier',tier),field('Suche',search));c.append(controls);
 const rankBox=el('div'),deckBox=el('div'),nav=el('div',undefined,'ma-tabs'),rankBtn=el('button','Tier-Liste'),deckBtn=el('button','Meta-Decks');nav.append(rankBtn,deckBtn);c.append(nav,rankBox,deckBox);
 let view='rank',pool=[],ranks=[],key='',busy=false;
 function show(v){view=v;rankBox.hidden=v!=='rank';deckBox.hidden=v!=='deck';rankBtn.classList.toggle('active',v==='rank');deckBtn.classList.toggle('active',v==='deck');rankBtn.setAttribute('aria-pressed',String(v==='rank'));deckBtn.setAttribute('aria-pressed',String(v==='deck'));}
 rankBtn.onclick=()=>show('rank');deckBtn.onclick=()=>show('deck');
 function rebuild(){pool=metaPool(byId,talents.value==='all');ranks=metaCardRanks(pool,mode.value);key=catalog.version+'|'+catalog.language+'|'+known+'|'+mode.value+'|'+talents.value;drawRanks();deckBox.replaceChildren(el('p','Alle '+known+' Karten werden in jedem Suchschritt berücksichtigt; Beam-Suche mit Breite '+META_WIDTH+' und zusätzlicher Elementvielfalt. Nicht erschöpfend, das globale Optimum ist nicht garantiert.'),run);if(metaCache?.key===key&&metaCache.catalog===catalog)drawDecks(metaCache.result);}
 function drawRanks(){rankBox.replaceChildren(el('p','Relative Modell-Tiers: S = oberste 10 %, A = nächste 20 %, B = nächste 30 %, C = nächste 25 %, D = letzte 15 %. Ein Kartenprofil wird einzeln bewertet, inklusive eigener Elementboni; Teamkombinationen können stark abweichen. Tiers bleiben bei Filtern unverändert.'));
 const overview=el('div',undefined,'meta-tier-overview');for(const k of ['S','A','B','C','D']){const n=ranks.filter(x=>x.tier===k).length;const b=el('button',undefined,'meta-tier-button tier-'+k);b.append(el('b',k),el('span',n+' Karten'));b.onclick=()=>{tier.value=tier.value===k?'all':k;drawRanks()};b.setAttribute('aria-pressed',String(tier.value===k));overview.append(b);}rankBox.append(overview);
 const rows=ranks.filter(x=>(element.value==='all'||x.element===element.value)&&(ownershipFilter.value==='all'||(ownershipFilter.value==='owned')===own.has(x.id))&&(tier.value==='all'||tier.value===x.tier)&&name(x.id).toLowerCase().includes(search.value.toLowerCase()));
 rankBox.append(el('p',rows.length+' / '+ranks.length+' Karten · Katalog '+catalog.version));
 rankBox.append(table(['Rang / Tier','Karte','Talent im Modell','Modellpunkte','Schaden / Heilung','Besitz','Eigene Ranked-Winrate'],rows.map(x=>{const k=personal.maps.cards.get(x.id),badge=el('span',x.tier,'tier-label tier-'+x.tier);const pos=el('div');pos.append(badge,el('small',' #'+x.rank));const cell=el('div',undefined,'meta-card-cell');cell.append(artFigure(x.id,'tiny'),cardDetailButton(x.id,name(x.id)));return [pos,cell,talentName(x.id,x.p.slot),fmtV2(x.r.score),fmtV2(x.p.damage)+' / '+fmtV2(x.p.heal),metaGoalText(x.p,own),k?maPct(maRate(k))+' · n='+ (k.w+k.l)+' · '+maInterval(k):'–'];})));
 rankBox.append(el('p','Persönliche Winrate nur aus archivierten Ranked-Spielen mit bestätigt menschlichem Gegner; Karteneinsatz ≠ isolierte Kartenstärke. Unmodellierte Effekte können die Tiers verschieben.','notice'));}
 function drawDecks(result){
 deckBox.replaceChildren(el('p',result.evaluated.toLocaleString('de-CH')+' bewertete Teil-/Vollkombinationen · Top '+result.results.length+' verschiedene Vier-Karten-Sets · heuristische Suche.'),run);
 const ownPool=buildPoolV2(data.cards,byId,[]),ownLimited=talents.value==='base'?ownPool.map(k=>({...k,profiles:k.profiles.filter(p=>p.slot===0)})):ownPool;
 for(const [i,r] of result.results.entries()){
  const b=infoBlock('#'+(i+1)+' · '+r.p.map(p=>name(p.id)).join(' / ')),metric=el('div',undefined,'opt-metrics'),missing=r.p.filter(p=>metaAvailability(p,own)!=='owned'),slots=el('div',undefined,'deck-slots');
  for(const [v,l] of [[fmtV2(r.score),'Modellpunkte'],[fmtV2(r.damage),'Schaden/Zug'],[fmtV2(r.heal),'Heilung/Zug'],[fmtV2(r.synergy),'Synergie'],[4-missing.length+'/4','Karten/Talente bereit']])metric.append(stat(v,l));b.append(metric);
  for(const p of r.p){const s=el('div',undefined,'deck-slot');accent(s,p.id);s.append(artFigure(p.id,'tiny'),cardDetailButton(p.id,name(p.id)),el('p',talentName(p.id,p.slot)),el('small',metaGoalText(p,own)));slots.append(s);}b.append(slots);
  const hist=history.get(deckKeyV2(r.p));b.append(el('p',hist?'Eigene Ranked-Historie dieser Karten-/Talentkombination: '+hist.w+' S / '+hist.l+' N · '+pct(hist.w,hist.l):'Keine eigenen bestätigten menschlichen Ranked-Spiele mit exakt dieser Karten-/Talentkombination.'));
  const details=el('details');details.append(el('summary','Stärken, Risiken und Tox-Ideen'));const ul=el('ul');for(const s of optimizerExplain(r))ul.append(el('li',s));details.append(ul);b.append(details);
  if(missing.length){const alternative=metaOwnedAlternative(r.p,ownLimited,mode.value);if(alternative){b.append(el('h4','Mit deiner Sammlung spielbare Alternative'),el('p',alternative.r.p.map(metaName).join(' / ')),el('p','Modellwert '+fmtV2(alternative.r.score)+' · Differenz zum Ziel '+fmtV2(alternative.r.score-r.score)+' Punkte. Schrittweiser Ersatz, keine exakte Neuoptimierung.'));if(alternative.changes.length)b.append(table(['Fehlend / nicht freigeschaltet','Ersatz'],alternative.changes.map(x=>[metaName(x.from),metaName(x.to)])));}else b.append(el('p','Keine vollständige Alternative aus der eigenen Sammlung gefunden.'));
   const offers=metaMatchingOffers(data.shop,r.p,own);if(offers.length)b.append(table(['Passendes Exportangebot','Preis'],offers.map(x=>[metaName(x.o),x.o.cost+' '+(SHOP_CURRENCY[x.g.currency]||x.g.currency)])));else b.append(el('p','Keine passenden unbenutzten Angebote im letzten Shop-Export erkannt.'));
   metaShopLink(b,r.p,mode.value);
  }else b.append(el('p','Dieses Deck ist mit deinem aktuellen Karten- und Talentbesitz spielbar.'));
  simLaunch(b,r.p);deckBox.append(b);
 }
 }
 mode.onchange=talents.onchange=()=>{metaCache=null;rebuild();};element.onchange=ownershipFilter.onchange=tier.onchange=search.oninput=drawRanks;
 run.onclick=async()=>{if(busy)return;busy=true;run.disabled=mode.disabled=talents.disabled=true;const snapshot=data,cat=catalog,selected=mode.value,currentKey=key;const status=el('p','Berechnung …','notice');deckBox.replaceChildren(run,status);try{const result=await metaSearch(pool,selected,(depth,n)=>{status.textContent='Suchstufe '+depth+'/4 · '+n.toLocaleString('de-CH')+' bewertete Kombinationen';});if(data!==snapshot||catalog!==cat)throw Error('Daten haben sich geändert. Bitte erneut berechnen.');metaCache={key:currentKey,catalog:cat,result};drawDecks(result);}catch(e){deckBox.replaceChildren(run,el('p','Berechnung fehlgeschlagen: '+e.message,'notice'));}finally{busy=false;run.disabled=mode.disabled=talents.disabled=false;}};
 rebuild();show('rank');
}
function renderMetaShopGoal(c,mode){if(!metaShopContext)return;const context=metaShopContext;mode.value=context.mode;const own=new Map(data.cards.map(k=>[k.id,k])),b=infoBlock('Zieldeck aus dem Meta-Labor');b.append(el('p',context.p.map(metaName).join(' / ')),table(['Karte / Talent','Status'],context.p.map(p=>[metaName(p),metaGoalText(p,own)])));const offers=metaMatchingOffers(data.shop,context.p,own);if(offers.length)b.append(table(['Passende Angebote im letzten Export','Preis'],offers.map(x=>[metaName(x.o),x.o.cost+' '+(SHOP_CURRENCY[x.g.currency]||x.g.currency)])));else b.append(el('p','Keine passenden Angebote im letzten Export erkannt.'));b.append(el('p','Zieldeck ist eine Wunschliste. Die reguläre Kaufpriorität unten bewertet weiterhin die Verbesserung deiner aktuell spielbaren Decks.'));const clear=el('button','Zieldeck entfernen');clear.onclick=()=>{metaShopContext=null;b.remove();};b.append(clear);c.append(b);}


// Battle lab: deliberately limited, reproducible sandbox. No live game interaction.
const SIM_VERSION='0.3';
const SIM_EFFECTS=new Set(['damage','DamageAll','healTarget','healCaster','healCasterWithoutElement','healAllPlayerCard','AddAllPlayerAttack','AddAllPlayerAttackRandomTeam','DamageCasterSpamton','AddSpamtonGenerationCaster','StealOppHPMax','AddAllPlayerHPMax','AddOppCardCriticRatio','AddCardCriticChance','_NULL']);
let simPreset=null;
function simRng(seed){let x=seed>>>0;return ()=>{x=(x+0x6D2B79F5)>>>0;let t=x;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296;};}
function simRoll(a,rng){const lo=Math.min(a.min,a.max),hi=Math.max(a.min,a.max);return Number.isInteger(lo)&&Number.isInteger(hi)?lo+Math.floor(rng()*(hi-lo+1)):lo+rng()*(hi-lo);}
function simActionOK(a){if(!a||!SIM_EFFECTS.has(a.effect)||!Number.isFinite(a.min)||!Number.isFinite(a.max)||a.percent)return false;
 if(a.effect==='damage'||a.effect==='DamageAll')return a.kind==='damage'&&ELS.includes(a.element)&&a.min>=0&&a.max>=0;
 if(a.effect.startsWith('heal'))return a.kind==='heal'&&(ELS.includes(a.element)||a.element==null)&&a.min>=0&&a.max>=0;
 if(a.effect==='AddAllPlayerAttack'||a.effect==='AddAllPlayerAttackRandomTeam')return a.element==null||ELS.includes(a.element);
 return true;}
function simCompileCard(c,slot,skills){if(!c||!Number.isFinite(c.hp)||c.hp<=0)throw Error('Ungültige Karten-LP im Katalog.');
 const talent=list(c.talents).find(t=>t.slot===slot);if(slot!==0&&!talent)throw Error('Talent nicht im Katalog.');
 const issues=[],start=zeros(),heart=zeros(),res=Object.fromEntries(ELS.map(e=>[e,clamp(num(c.resistances?.[e]),-100,100)]));let hp=c.hp,regen=0,vamp=0,supported=0,total=0,income=Math.max(0,num(c.spamton)),resilience=zeros(),aoe=0,brutal=false,berserk=0,reset=false;
 const conditional=/(solange|wenn |sobald|stirbt|unter |echo|zu Beginn|pro Zug|jede[sr]? Mal|verwandelt|gegner|verbündet|zufällig|nachdem|zu Beginn)/i;
 const skillList=[...list(c.skills)];
 if(talent?.grantsSkill&&!skillList.some(s=>s.id===talent.grantsSkill)){const s=skills.get(talent.grantsSkill);if(s)skillList.push(s);else{total++;issues.push('Talent-Passiv nicht auflösbar');}}
 for(const a of list(talent?.actions)){total++;const fixed=!conditional.test(talent.effect||'')&&Number.isFinite(a.min)&&a.min===a.max;
  if(talent.id==='Resilience'&&a.effect==='AddCardResistance'&&ELS.includes(a.element)&&Number.isFinite(a.min)&&a.min===a.max){resilience[a.element]+=a.min;supported++;}
  else if(fixed&&a.effect==='AddCardHPMax'&&hp+a.min>0){hp+=a.min;supported++;}
  else if(fixed&&a.effect==='AddCardResistance'&&ELS.includes(a.element)){res[a.element]=clamp(res[a.element]+a.min,-100,100);supported++;}
  else if(fixed&&a.effect==='AddAllPlayerAttack'&&(a.element==null||ELS.includes(a.element))){for(const e of ELS)if(a.element==null||e===a.element)start[e]+=a.min;supported++;}
  else issues.push('Talent '+(talent.name||slot)+': '+a.effect);
 }
 if(talent&&!list(talent.actions).length&&!talent.grantsSkill){total++;issues.push('Talent '+(talent.name||slot)+': keine modellierbaren Aktionen');}
 for(const s of skillList){total++;const id=String(s.id||''),v=num(s.value),m=/^Coeur(Feu|Eau|Nature|Terre|Lumiere|Ombre)_[A-Z]$/.exec(id);
  if(m&&v>=0){heart[heartMap[m[1]]]+=v;supported++;}
  else if(/^Aoe_/.test(id)&&v>=0){aoe=Math.max(aoe,v/100);supported++;}
  else if(/^Brut_/.test(id)){brutal=true;supported++;}
  else if(/^Berserk_/.test(id)&&v>=0){berserk+=v/100;supported++;}
  else if(/^Reset_E$/.test(id)){reset=true;supported++;}
  else if(/^Spamland_/.test(id)&&v>=0){income+=v;supported++;}
  else if(/^Primitive heal_/.test(id)&&v>=0){regen+=v/100;supported++;}
  else if(/^Life Steal_/.test(id)&&v>=0){vamp=Math.max(vamp,v/100);supported++;}
  else issues.push('Passiv '+(s.name||id));
 }
 const abilities=[];
 for(const a of list(c.abilities)){total++;let actions=list(a.actions);const txt=String(a.effect||'');
  // Catalogue encodes some full-board hits as ordinary damage; known ID + explicit targeting text.
  const board=a.id==='Galop arctique'||/Schaden auf alle gegnerischen Karten|damage to all enemy cards/i.test(txt);
  if(board&&!/Wahl|Choice|Choix/i.test(txt))actions=actions.map(x=>x.effect==='damage'?{...x,effect:'DamageAll'}:x);
  const shado=a.id==='Tenebreal'&&/Vampirismus/.test(txt),choice=['Hurle frappe','Aqua-Sombre'].includes(a.id)&&/Wahl/.test(txt)&&actions.some(x=>x.chain===1&&x.kind==='damage')&&actions.some(x=>x.chain===2&&x.kind==='damage');
  if(choice){actions=actions.filter(x=>x.kind==='damage'&&[1,2].includes(x.chain));issues.push('Fähigkeit '+(a.name||a.id)+': Schadens-Wahlzweig modelliert, Status fehlt');}
  const taunt=['Digue','Soin sacré'].includes(a.id)&&/Provokation/.test(txt)&&num(a.duration)>0;const special=/\bWahl\b|\bChoice\b|\bChoix\b|Kosten|Coût|Echo|transform|verwandelt|zufällig(?:e[rsn]? Karte|es Ziel)|wenn |sobald |solange |pro fehlend|pro lebend|wiederholt|Vampirismus|Einfrieren|Provokation|Schild|Gift|Vergeltung|ignore|ignoriert/i.test(txt);
  if((special&&!taunt&&!shado&&!choice)||!actions.length||!actions.every(simActionOK)||!Number.isFinite(a.precision)||!Number.isFinite(a.cooldown)||num(a.cooldownResetChance)>0||(num(a.duration)>0&&!taunt)){issues.push('Fähigkeit '+(a.name||a.id)+' (komplex/unklar)');continue;}
  abilities.push({name:a.name||a.id,actions,taunt:taunt?Math.ceil(a.duration):0,randomHeal:a.id==='Soin sacré',choice,castVamp:shado?.5:0,cd:Math.max(1,Math.ceil(a.cooldown)),uses:num(a.uses)>0?Math.floor(a.uses):Infinity,precision:clamp(a.precision/100,0,1),crit:clamp(num(a.critChance)/100,0,1),mult:Math.max(1,num(a.critMultiplier)),priority:taunt||actions.some(x=>x.effect.startsWith('AddAllPlayerAttack')||x.effect==='AddAllPlayerHPMax'||x.effect==='AddOppCardCriticRatio')?0:actions.some(x=>x.kind==='damage'||x.effect==='StealOppHPMax')?1:2});if(!choice)supported++;
 }
 return {id:c.id,slot,hp,res,resilience,start,heart,regen,vamp,income,aoe,brutal,berserk,reset,freeSlots:Math.max(0,3-list(c.abilities).length-skillList.length),abilities,issues,supported,total};
}
function simCompileDeck(deck,by){if(!Array.isArray(deck)||deck.length!==4||new Set(deck.map(p=>p.id)).size!==4)throw Error('Vier verschiedene Karten je Deck erforderlich.');const skills=new Map();for(const c of by.values())for(const s of list(c.skills))if(s.id)skills.set(s.id,s);return deck.map(p=>simCompileCard(by.get(p.id),p.slot??p.talent??0,skills));}
function simDamage(base,bonus,resistance,crit=1){return Math.max(0,Math.round(base*Math.max(0,1+.1*bonus)*crit*(1-clamp(resistance,-50,50)/100)));}
// Restricted Tox scenario, not a reconstruction of the full shop distribution.
// Values/prices from published v1.20 tables. Offer family weights are equal in this subset.
const SIM_TOX={heart:{values:[1,2,5,8],prices:[15,30,60,120]},berserk:{values:[12,25,50,100],prices:[30,60,100,180]},aoe:{values:[20,40,80,100],prices:[45,90,135,180]}};
function simRarity(turn,rng){const table=[[2,[1,0,0,0]],[4,[.8,.2,0,0]],[6,[.5,.45,.05,0]],[8,[.27,.53,.2,0]],[10,[.1,.5,.4,0]],[14,[0,.35,.6,.05]],[20,[0,.15,.5,.35]]];let i=table.findIndex(x=>x[0]>=turn);if(i<0)i=table.length-1;const hi=table[i],lo=table[Math.max(0,i-1)],f=hi[0]===lo[0]?0:clamp((turn-lo[0])/(hi[0]-lo[0]),0,1);let u=rng();for(let k=0;k<4;k++){u-=lo[1][k]+f*(hi[1][k]-lo[1][k]);if(u<=0)return k;}return 3;}
function simShop(team,rng,turn){const live=team.cards.filter(c=>c.hp>0),eligible=live.filter(c=>c.slots>0),pressure=zeros(),power=c=>c.abilities.reduce((n,a)=>n+a.actions.filter(x=>x.kind==='damage').reduce((q,x)=>q+(x.min+x.max)/2/Math.max(1,a.cd),0),0);
 for(const c of live)for(const a of c.abilities)for(const x of a.actions)if(x.kind==='damage'&&ELS.includes(x.element))pressure[x.element]+=(x.min+x.max)/2/Math.max(1,a.cd)*(x.effect==='DamageAll'?3:1);
 const families=[...ELS.map(e=>({kind:'heart',element:e})),{kind:'berserk'},{kind:'aoe'}],offers=[];
 for(let i=0;i<3;i++){const f=families[Math.floor(rng()*families.length)],rarity=simRarity(turn,rng),v=SIM_TOX[f.kind].values[rarity],cost=SIM_TOX[f.kind].prices[rarity];if(cost>team.spamtons)continue;
  for(const c of eligible){const value=f.kind==='heart'?pressure[f.element]*v*.1*Math.max(1,Math.min(6,19-turn)):f.kind==='berserk'?live.reduce((n,x)=>n+power(x),0)*v/100:c.aoe?0:power(c)*v/100;if(value>0)offers.push({...f,rarity,v,cost,c,value});}}
 const pick=offers.sort((a,b)=>b.value-a.value||a.cost-b.cost||a.c.pos-b.c.pos)[0];
 if(!pick){team.spamtons+=10;return null;}
 team.spamtons-=pick.cost;team.spent+=pick.cost;team.buys++;pick.c.slots--;
 if(pick.kind==='heart')pick.c.heart[pick.element]+=pick.v;else if(pick.kind==='berserk')pick.c.berserk+=pick.v/100;else pick.c.aoe=pick.v/100;
 return {kind:pick.kind,element:pick.element,value:pick.v,cost:pick.cost,card:pick.c.p.id};}
function simFight(a,b,opts){
 const rng=simRng(opts.seed),first=opts.first===1?1:0,maxRounds=clamp(Math.floor(opts.rounds||40),1,40),trace=[],alive=t=>t.cards.filter(c=>c.hp>0);
 const teams=[a,b].map((deck,i)=>({cards:deck.map((p,j)=>({p,pos:j,hp:p.hp,maxHp:p.hp,income:p.income||0,critBonus:0,critChanceBonus:0,taunt:0,heart:{...p.heart},aoe:p.aoe||0,berserk:p.berserk||0,slots:p.freeSlots||0,damage:0,heal:0,kills:0,abilities:p.abilities.map(x=>({...x,next:Math.max(1,x.cd-(i===first?0:1)),remaining:x.uses}))})),bonus:zeros(),turn:0,spamtons:0,spent:0,buys:0,overtimeLoss:0,casts:0,hits:0,damage:0,heal:0}));
 for(const team of teams)for(const c of team.cards)for(const e of ELS)team.bonus[e]+=c.p.start[e];
 const resistance=(target,e)=>clamp((target.p.res[e]||0)+(target.hp<target.maxHp/2?(target.p.resilience?.[e]||0):0),-50,50);
 const effective=(target,e)=>target.hp/Math.max(.01,1-resistance(target,e)/100);
 const enemyTarget=(enemy,e,policy,brutal=false)=>{const all=alive(enemy),taunted=all.filter(c=>c.taunt>0),cs=taunted.length&&!brutal?taunted:all;if(!cs.length)return null;if(policy==='random')return cs[Math.floor(rng()*cs.length)];return cs.sort((x,y)=>policy==='weakness'?resistance(x,e)-resistance(y,e)||x.hp-y.hp:effective(x,e)-effective(y,e)||x.hp-y.hp)[0];};
 const friendTarget=team=>alive(team).sort((x,y)=>(y.maxHp-y.hp)-(x.maxHp-x.hp)||x.hp-y.hp)[0];
 function heal(team,c,target,amount){if(!target||target.hp<=0)return 0;const v=Math.min(target.maxHp-target.hp,Math.max(0,Math.round(amount)));target.hp+=v;team.heal+=v;c.heal+=v;return v;}
 function hit(team,c,target,v){if(!target||target.hp<=0)return 0;const n=Math.min(target.hp,Math.max(0,v));target.hp-=n;team.damage+=n;c.damage+=n;if(n>0)team.hits++;if(target.hp<=0){c.kills++;teams.find(t=>t.cards.includes(target)).spamtons+=50;}return n;}
 let events=[];const log=event=>{if(opts.trace)events.push(event);};
 function record(round,i){trace.push({events:events.splice(0),round,side:i,hp:teams.map(t=>t.cards.reduce((s,c)=>s+c.hp,0)),alive:teams.map(t=>alive(t).length),damage:teams.map(t=>t.damage),heal:teams.map(t=>t.heal),casts:teams.map(t=>t.casts),hits:teams.map(t=>t.hits),spamtons:teams.map(t=>t.spamtons),overtime:teams.map(t=>t.overtimeLoss)});}
 let winner=null,round=0;
 for(round=1;round<=maxRounds;round++){
  for(const i of [first,1-first]){
   const team=teams[i],enemy=teams[1-i];team.turn++;
   if(round>=20){for(const c of alive(team)){const lost=Math.min(c.hp,Math.max(1,Math.round(.1*c.maxHp*(1+.5*(round-20)))));c.hp-=lost;team.overtimeLoss+=lost;if(c.hp<=0)team.spamtons+=50;}if(!alive(team).length){winner=1-i;if(opts.trace)record(round,i);break;}}
   team.spamtons+=round+alive(team).reduce((s,c)=>s+c.income,0);
   for(const c of alive(team)){for(const e of ELS)team.bonus[e]+=c.heart[e];if(c.p.regen>0)heal(team,c,c,c.maxHp*c.p.regen);}
   if(opts.shop&&team.turn%2===0){const purchase=simShop(team,rng,team.turn);log(purchase?{type:'shop',...purchase}:{type:'skip'});}
   const amp=()=>1+alive(team).reduce((n,c)=>n+c.berserk,0);
   const ready=alive(team).flatMap(c=>c.abilities.filter(x=>x.next<=team.turn&&x.remaining>0).map(x=>({c,x}))).sort((u,v)=>u.x.priority-v.x.priority||u.c.pos-v.c.pos);
   for(let qi=0;qi<ready.length;qi++){const {c,x}=ready[qi];if(c.hp<=0||!alive(enemy).length)break;
    if(!x.taunt&&x.actions.every(z=>z.kind==='heal')&&alive(team).every(k=>k.hp===k.maxHp))continue;
    x.next=team.turn+x.cd;x.remaining--;team.casts++;if(rng()>=x.precision){log({type:'miss',card:c.p.id,ability:x.name});continue;}
    const killsBefore=c.kills,damageBefore=team.damage,healBefore=team.heal;
    if(x.taunt)c.taunt=x.taunt;
    const crit=rng()<clamp(x.crit+c.critChanceBonus,0,1)?Math.max(1,x.mult+c.critBonus):1;let damage=0;const targets=new Map();let ally=null;
    let actions=x.actions;if(x.choice){const branches=[1,2].map(k=>x.actions.filter(a=>a.chain===k));const value=acts=>{const live=alive(enemy),taunted=live.filter(z=>z.taunt>0),eligible=taunted.length&&!c.p.brutal?taunted:live;return Math.max(0,...eligible.map(target=>acts.reduce((n,a)=>n+simDamage((a.min+a.max)/2,team.bonus[a.element]||0,c.p.brutal?0:resistance(target,a.element),amp()),0)));};actions=branches.sort((a,b)=>value(b)-value(a))[0];}
    for(const act of actions){const e=x.randomHeal&&act.kind==='heal'?ELS[Math.floor(rng()*ELS.length)]:act.element,v=simRoll(act,rng),bonus=team.bonus[e]||0;
     if(act.effect==='AddAllPlayerAttack'||act.effect==='AddAllPlayerAttackRandomTeam'){const es=act.effect==='AddAllPlayerAttackRandomTeam'?[ELS[Math.floor(rng()*ELS.length)]]:e==null?ELS:[e];for(const k of es)team.bonus[k]+=v;}
     else if(act.effect==='DamageCasterSpamton'){const target=enemyTarget(enemy,null,opts.policy?.[i]);if(target)damage+=hit(team,c,target,Math.max(0,Math.round(team.spamtons*crit)));}
     else if(act.effect==='AddSpamtonGenerationCaster'){c.income=Math.max(0,c.income+v);}
     else if(act.effect==='AddCardCriticChance'){c.critChanceBonus=clamp(c.critChanceBonus+v/100,0,1);}
     else if(act.effect==='AddOppCardCriticRatio'){for(const t of teams)for(const target of alive(t))target.critBonus+=v;}
     else if(act.effect==='AddAllPlayerHPMax'){for(const target of alive(team)){const delta=Math.max(1,target.maxHp+v)-target.maxHp;target.maxHp+=delta;target.hp=Math.max(1,Math.min(target.maxHp,target.hp+delta));}}
     else if(act.effect==='StealOppHPMax'){let gained=0;for(const target of alive(enemy)){const amount=Math.min(target.maxHp-1,Math.abs(v));target.maxHp-=amount;target.hp=Math.min(target.hp,target.maxHp);gained+=amount;}c.maxHp+=gained;c.hp+=gained;}
     else if(act.kind==='damage'){if(act.effect==='DamageAll'){for(const target of alive(enemy))damage+=hit(team,c,target,simDamage(v,bonus,c.p.brutal?0:resistance(target,e),crit*amp()));}else{let target=targets.get('single');if(!target||target.hp<=0){target=enemyTarget(enemy,e,opts.policy?.[i],c.p.brutal);targets.set('single',target);}if(target){const dealt=hit(team,c,target,simDamage(v,bonus,c.p.brutal?0:resistance(target,e),crit*amp()));damage+=dealt;if(c.aoe>0)for(const neighbor of alive(enemy).filter(z=>Math.abs(z.pos-target.pos)===1))damage+=hit(team,c,neighbor,Math.round(dealt*c.aoe));}}}
     else if(act.kind==='heal'){const amount=v*Math.max(0,1+.1*bonus)*crit*amp();if(act.effect==='healAllPlayerCard'){for(const target of alive(team))heal(team,c,target,amount);}else if(act.effect==='healCaster'||act.effect==='healCasterWithoutElement'){heal(team,c,c,amount);}else{if(!ally||ally.hp<=0)ally=friendTarget(team);const healed=heal(team,c,ally,amount);if(ally&&c.aoe>0)for(const neighbor of alive(team).filter(z=>Math.abs(z.pos-ally.pos)===1))heal(team,c,neighbor,healed*c.aoe);}}
    }
    const vamp=Math.max(c.p.vamp||0,x.castVamp||0);if(vamp>0)heal(team,c,c,damage*vamp);
    log({type:'cast',card:c.p.id,ability:x.name,damage:team.damage-damageBefore,heal:team.heal-healBefore,kills:c.kills-killsBefore});
    if(c.p.reset&&c.kills>killsBefore&&x.remaining>0&&alive(enemy).length){x.next=team.turn;ready.splice(qi+1,0,{c,x});}
   }
   for(const target of enemy.cards)target.taunt=Math.max(0,target.taunt-1);
   if(opts.trace)record(round,i);
   if(!alive(enemy).length){winner=i;break;}
  }if(winner!==null)break;
 }
 return {winner,rounds:Math.min(round,maxRounds),first,trace,teams:teams.map(t=>({damage:t.damage,heal:t.heal,casts:t.casts,hits:t.hits,spamtons:t.spamtons,spent:t.spent,buys:t.buys,overtimeLoss:t.overtimeLoss,cards:t.cards.map(c=>({id:c.p.id,slot:c.p.slot,hp:c.hp,maxHp:c.maxHp,damage:c.damage,heal:c.heal,kills:c.kills}))}))};
}
async function simBatch(a,b,opts,onProgress=()=>{},cancel=()=>false){
 const n=Number(opts.n);if(!Number.isInteger(n)||n<2||n>2000||n%2)throw Error('Gerade Anzahl von 2 bis 2’000 Kämpfen erforderlich.');
 const s={n:0,w:0,l:0,timeout:0,draw:0,rounds:0,overtime:0,preW:0,preL:0,zeroDamage:0,castLimits:0,unmodelled:0,diagnostics:[{casts:0,hits:0,damage:0,overtime:0,buys:0,spent:0,rerolls:0,skips:0},{casts:0,hits:0,damage:0,overtime:0,buys:0,spent:0,rerolls:0,skips:0}],first:[{n:0,w:0,l:0,timeout:0},{n:0,w:0,l:0,timeout:0}],teams:[a,b].map(deck=>deck.map(p=>({id:p.id,slot:p.slot,damage:0,heal:0,kills:0,survive:0}))),example:null};
 const master=simRng(opts.seed);let pairSeed=0;
 for(let i=0;i<n;i++){if(cancel())throw Error('Simulation abgebrochen.');if(i%2===0)pairSeed=Math.floor(master()*4294967296);const f=(opts.engine==='b4'?b4Fight:simFight)(a,b,{...opts,seed:pairSeed,first:i%2,trace:i===0});if(i===0)s.example=f;s.n++;s.rounds+=f.rounds;if(f.rounds<20){s.preW+=Number(f.winner===0);s.preL+=Number(f.winner===1);}s.overtime+=Number(f.rounds>=20);s.zeroDamage+=Number(f.teams.every(t=>t.damage===0));s.castLimits+=Number(!!f.castLimitReached);s.unmodelled+=Number(!!f.unmodelled?.length);f.teams.forEach((t,j)=>{const z=s.diagnostics[j];z.casts+=t.casts;z.hits+=t.hits;z.damage+=t.damage;z.overtime+=t.overtimeLoss;z.buys+=t.buys;z.spent+=t.spent;z.rerolls+=t.rerolls||0;z.skips+=t.skips||0;});const field=f.winner===0?'w':f.winner===1?'l':'timeout';s[field]++;if(f.draw)s.draw++;s.first[f.first].n++;s.first[f.first][field]++;
  f.teams.forEach((t,j)=>t.cards.forEach((c,k)=>{const x=s.teams[j][k];x.damage+=c.damage;x.heal+=c.heal;x.kills+=c.kills;x.survive+=Number(c.hp>0);}));
  if(i%20===19||i===n-1){onProgress(i+1,n);await new Promise(r=>setTimeout(r,0));}
 }return s;
}

// Event-based head-to-head engine. Rule assumptions are deliberately visible.
const B4_VERSION='0.7.4';
const B4_VALIDATION_VERSION='1';
// Historical reference prices/values (1.28.1), with only documented 1.30/1.32 adjustments.
// https://metabot.gg/en/spam/tox ; https://steamdb.info/patchnotes/26619300/ ; https://steamdb.info/patchnotes/27092980/
const B4_SHOP_ROWS=[
 ...Object.keys(heartMap).map(k=>['Coeur'+k,[[1,15],[2,30],[5,60],[8,120]]]),
 ['CoeurResistance',[[3,10],[6,30],[10,70],[15,120]]],['Spamland',[[4,1],[8,10],[24,16],[48,24]]],['Lucky',[[.5,5],[1,10],[2,15],[4,20]]],
 ['Berserk',[[12,30],[25,60],[50,100],[100,180]]],['Aoe',[[20,45],[40,90],[80,135],[100,180]]],['Life Steal',[[25,30],[50,70],[75,110],[100,160]]],
 ['Primitive heal',[[4,20],[9,40],[14,60],[19,120]]],['CoeurVital',[[15,10],[30,30],[60,70],[100,150]]],['Shield',[[25,30],[50,60],[75,120],[100,180]]],
 ['Phoenix',[[25,100],[50,150],[75,200],[100,250]]],['Reflect',[[25,24],[50,48],[75,72],[100,96]]],['Poison',[[1,10],[3,50],[6,130],[8,180]]],
 ['PunchingBag',[[1,25],[2,50],[3,100],[4,150]]],['Cimetiere',[[3,20],[5,40],[8,60],[12,80]]],['Erosion',[[50,15],null,[100,75]]],
 ['Bomba',[null,null,[0,150]]],['Tenacite',[[0,10]]],['Brut',[null,[0,65]]],['Multiplicator',[null,[2,100]]],
 ['Mimetisme',[null,[0,50]]],['Taunt',[null,[0,70]]],['Vengeur',[null,null,[0,120]]],['Reset',[null,null,[0,160]]],
 ['Immunity',[null,null,[0,90]]],['Frozen',[null,null,[60,140]]],['Eternity',[null,null,null,[0,220]]],['Temporality',[null,null,null,[0,190]]],['Disparition',[null,null,null,[0,180]]]
];
const B4_SHOP_TOX=B4_SHOP_ROWS.flatMap(([family,tiers])=>tiers.flatMap((row,rarity)=>row?[{family,rarity,id:family+'_'+['C','R','E','L'][rarity],value:row[0],cost:row[1]}]:[]));
// Complete the six epic elemental hearts from the versioned shop reference, not the limited card-passive pool.
function b4EpicHearts(byPassive,version){return Object.keys(heartMap).map(k=>{const id='Coeur'+k+'_E',known=byPassive.get(id),fallback=version==='1.32'?B4_SHOP_TOX.find(x=>x.id===id):null;return known||fallback;}).filter(Boolean).map(p=>({id:p.id,value:p.value,originalId:null}));}
// Rounded integer-Luck odds reported for client 1.31.2 (spamgg.com/regles).
// Fractional Luck uses linear interpolation; beyond 50 clamp to the last published row.
const B4_SHOP_ODDS=[[100,0,0,0],[100,0,0,0],[100,0,0,0],[92.9,7.1,0,0],[80.1,19.9,0,0],[64.4,34.3,1.3,0],[50.1,45,4.9,0],[38.9,49.9,11.2,0],[27.1,53,19.9,0],[16.5,53.3,30.2,0],[10.1,50,39.9,0],[6.9,45.6,47.2,.3],[4.5,41.6,52.8,1.1],[1.7,38.3,57.3,2.7],[.1,35,60,4.9],[.1,31.4,60.1,8.4],[.1,27.8,58.8,13.3],[.1,24.2,56.8,18.9],[.1,20.8,54.5,24.6],[.1,17.7,52.1,30.1],[.1,14.9,50,35],[.1,12.3,48.3,39.3],[.1,10,46.4,43.5],[.1,7.8,44.6,47.5],[.1,5.8,42.8,51.3],[.1,4.1,40.8,55],[.1,2.7,38.7,58.5],[.1,1.5,36.7,61.7],[.1,.7,34.5,64.7],[.1,.2,32.2,67.5],[.1,0,30,69.9],[.1,0,27.7,72.2],[.1,0,25.4,74.5],[.1,0,23.2,76.7],[.1,0,21.1,78.8],[.1,0,19.1,80.8],[.1,0,17,82.9],[.1,0,15.1,84.8],[.1,0,13.2,86.7],[.1,0,11.4,88.5],[.1,0,9.7,90.2],[.1,0,8,91.9],[.1,0,6.5,93.4],[.1,0,5.1,94.8],[.1,0,3.8,96.1],[.1,0,2.7,97.2],[.1,0,1.7,98.2],[.1,0,.9,99],[.1,0,.4,99.5],[.1,0,0,99.9],[.1,0,0,99.9]];
function b4ShopWeights(luck){const n=clamp(Number.isFinite(luck)?luck:0,0,50),lo=Math.floor(n),hi=Math.ceil(n),v=B4_SHOP_ODDS[lo].map((x,i)=>x+(B4_SHOP_ODDS[hi][i]-x)*(n-lo)),sum=v.reduce((a,b)=>a+b,0);return v.map(x=>x/sum);}
function b4WeightedIndex(weights,rng){const total=weights.reduce((a,b)=>a+b,0);if(!(total>0))return -1;let u=rng()*total;for(let i=0;i<weights.length;i++){u-=weights[i];if(weights[i]>0&&u<0)return i;}return weights.findLastIndex(x=>x>0);}
function b4ShopRarity(luck,rng){return b4WeightedIndex(b4ShopWeights(luck),rng);}
function b4ShopOffers(luck,rng,bans=[]){let available=B4_SHOP_TOX.filter(x=>!bans.includes(x.family));const offers=[],weights=b4ShopWeights(luck);for(let i=0;i<3;i++){const pools=weights.map((_,r)=>available.filter(x=>x.rarity===r)),rarity=b4WeightedIndex(weights.map((v,r)=>pools[r].length?v:0),rng);if(rarity<0)break;const pool=pools[rarity],x=pool[Math.floor(rng()*pool.length)];offers.push(x);available=available.filter(y=>y.id!==x.id);}return offers;}
function b4ShopRerollCost(attempt,casino){return attempt===0&&casino?0:10+5*attempt;}
// Expected best positive net utility of three independent offers (approximation of distinct draws).
function b4ShopExpected(luck,available,scores){const weights=b4ShopWeights(luck),counts=weights.map((_,r)=>available.filter(x=>x.rarity===r).length),total=weights.reduce((n,w,r)=>n+(counts[r]?w:0),0);if(!total)return 0;const rows=available.filter(x=>weights[x.rarity]>0).map(x=>({v:Math.max(0,scores.get(x.id)||0),p:weights[x.rarity]/counts[x.rarity]/total})).sort((a,b)=>a.v-b.v);let cdf=0,expected=0;for(const row of rows){const next=Math.min(1,cdf+row.p);expected+=row.v*(next**3-cdf**3);cdf=next;}return expected;}
function b4ShopTalent(t){const n=String(t?.name||'').trim().toLowerCase(),id=String(t?.id||'').toLowerCase();if(n==='casino'||id==='casino')return 'ShopCasino';if(['schnäppchen','small price','petit prix'].includes(n)||id==='petit prix')return 'ShopRefund';if(['magische münze','magic coin','pièce magique'].includes(n)||id==='pièce magique')return 'ShopLuck';return null;}
// Explicit talent triggers, keyed by catalogue ID rather than translated wording.
const B4_TALENT_EVENTS=new Set(['Incisif','BouleDeCrit','convalescence','sac_de_crit','Cavalerie','Heritage','Heure funeste','Dernier souffle','Armure des Ames','Vitalite des Ames','Reset ultime','13eme mois','echo','Corrosion','Racket','TAttackMulticolor','Affaiblissement','TInsensibleEternite','TInsensibleDisparition','Paradoxe','Fortune','Focus','Longueur','Reducteur','Imprecision','Dette','A la caisse','SursautVital','TPlumePhoenix','Erreur Croissante','Bombe-8','Immunite-6','Souffle-8','Evolution','TChanceVitale','TRevitalisation','Anticipation','Contre','Jugement-6','Nouvelle vie','TCoeurCorrompu']);
const B4_MAX_CASTS=256;
const B4_RARITIES=['C','R','E','L'];
const B4_APPROX_TALENTS=new Set(['Focus','Fortune','Erreur Croissante','Bombe-8','Immunite-6','Souffle-8','Evolution','TChanceVitale','TRevitalisation','Anticipation','Contre','Jugement-6','Nouvelle vie','TCoeurCorrompu']);
// Slot ordering is not exported: prefer a free slot; otherwise last passive, then last ability.
function b4LastSlot(c,kind,item){if(c.slots>0)c.slots--;else if(c.passives.length)c.passives.pop();else if(c.abilities.length)c.abilities.pop();else return false;(kind==='passive'?c.passives:c.abilities).push(item);return true;}
// Target randomness and elemental randomness are independent catalogue concepts.
function b4RandomTarget(txt){return /\bzufällig\b(?=\s*(?:X\d+|[\n\r]|$|\w+ Bonus))|zufällige[rn]? (?:gegner|verbündete[nr]? karte)|\bzufällige karte ohne provokation/i.test(txt);}
function b4TransferAction(x,a){return x.effect==='AddOppHPMax'&&x.min<0&&/stiehlt.*max\. LP von einem Verbündeten|steals.*max\.? HP from an ally/i.test(a.txt);}
function b4TransferAbility(a){return a.actions.some(x=>b4TransferAction(x,a))&&a.actions.some(x=>x.effect==='healCasterWithoutElement');}
function b4RandomElement(txt){return /in einem zufälligen Element/i.test(txt);}
// Historical coefficient; not confirmed by catalogue 1.32.
const B4_MISSING_HP_BONUS=.5;
function b4Amount(base,baseBonus,elementMultiplier,critical,berserk,extra=0){return Math.max(0,((base+baseBonus)*elementMultiplier*critical+extra)*berserk);}
const B4_CODES_EXTRA=new Set(['DamageCasterHP','ResetSpamton','RemoveTauntRunning','DamageOnShield2','ChangeElementTargetRandom','HealCasterWithOppHPMAX','destroy','AddPImmunity','AddSMystere_C']);
const B4_PASSIVE=/^(Coeur(Feu|Eau|Nature|Terre|Lumiere|Ombre|Resistance|Vital)|Spamland|Primitive heal|Life Steal|Aoe|Berserk|Brut|Phoenix|Cimetiere|Erosion|ContreCoup|Reflect|Poison|Tenacite|Reset|PunchingBag|Taunt|Multiplicator|Eternity|Temporality|Frozen|Immunity|Disparition|Mimetisme|Vengeur|Bomba|Shield|Mystere|Lucky)_[A-Z]$|^Camouflage$/;
function b4CompileCard(c,slot,skills,version){
 if(!c||!Number.isFinite(c.hp)||c.hp<=0||!Number.isFinite(c.spamton)||ELS.some(e=>!Number.isFinite(c.resistances?.[e])))throw Error('Unvollständige Basiswerte.');
 const talent=list(c.talents).find(x=>x.slot===slot);if(slot&&!talent)throw Error('Talent fehlt.');
 const passives=list(c.skills).map(x=>({...x,originalId:x.id})),issues=[],abilities=[];let total=0,supported=0;
 if(talent?.grantsSkill&&!['Nouvelle vie','TCoeurCorrompu'].includes(talent.id)){const s=skills.get(talent.grantsSkill);if(s&&!passives.some(x=>x.id===s.id))passives.push({...s});if(!s)issues.push('Talent-Passiv fehlt: '+talent.grantsSkill);}
 const stripped=talent?{...talent,grantsSkill:null,actions:list(talent.actions).filter(x=>x.effect!=='AddS'+talent.grantsSkill)}:null;
 const shopTalent=b4ShopTalent(talent),special=!!talent&&(B4_TALENT_EVENTS.has(talent.id)||!!shopTalent),p=v31Compile({...c,skills:[],abilities:[],talents:!special&&stripped?[stripped]:[]},special?0:slot,new Map());
 const eventTalent=special?{id:shopTalent||talent.id,actions:list(talent.actions).map(x=>({...x}))}:null;
 if(talent){total++;if(special){supported++;if(B4_APPROX_TALENTS.has(talent.id))issues.push('Talent teilweise modelliert: Trigger-/Slot-/Auswahlregel nicht serververifiziert: '+talent.name);}else if(p.issues.length&&!(talent.grantsSkill&&!stripped.actions.length))issues.push(...p.issues);else if(!talent.grantsSkill||skills.has(talent.grantsSkill))supported++;}
 for(const s of passives){total++;if(B4_PASSIVE.test(s.id)&&Number.isFinite(s.value)&&(!/^Bomba_/.test(s.id)||version==='1.32')){supported++;if(/^Mystere_/.test(s.id))issues.push('Mysterium: zufälliger Passivpool nur aus geladenem Katalog.');}else issues.push('Passiv nicht modelliert: '+s.name+' / '+s.id);}
 for(const a of list(c.abilities)){total++;let ok=true;const warn=x=>{ok=false;issues.push((a.name||a.id)+': '+x);},txt=String(a.effect||''),rich=String(a.effectRich||''),raw=list(a.actions),choice=/\bWahl\b|\bChoice\b|\bChoix\b/i.test(txt)||rich.includes('{kw:choice}'),branches=choice?[...new Set(raw.map(x=>x.chain).filter(x=>Number.isInteger(x)&&x>0))]:[];
  if(![a.cooldown,a.precision,a.critChance,a.critMultiplier].every(Number.isFinite)||choice&&!branches.length){warn('Aktivierung/Wahl nicht auflösbar');continue;}
  const cost=txt.match(/\[Kosten\s+(\d+)\s+(LP|Feuer|Wasser|Natur|Erde|Licht|Schatten)\]/i),costMap={lp:'hp',feuer:'fire',wasser:'water',natur:'nature',erde:'earth',licht:'light',schatten:'shadow'};
  if(/Kosten|Coût|\bCost\b/i.test(txt)&&!cost){warn('Kosten unbekannt');continue;}
  const echo=txt.match(/Echo\s*\(\s*(\d+(?:[.,]\d+)?)\s*%/i);
  const actions=[];for(const x of raw){if(!V31_ACTIONS.has(x.effect)&&!B4_CODES_EXTRA.has(x.effect)||![x.min,x.max].every(Number.isFinite)){warn('Aktionscode '+x.effect);continue;}
   if(x.effect==='AddOppHPMax'&&x.min<0)warn('Max-LP-Transfer: Zielwahl und Untergrenze angenommen');
   if(x.effect==='DamageCasterHP')warn('Fehlende-LP-Bonus: historische 50%-Annahme, nicht im Katalog verifiziert');
   if(x.effect==='SetHPInPercent'||x.effect==='AddPImmunity'||x.effect==='AddSMystere_C')warn('Freie Ziel-/Slotwahl: Modellstrategie, nicht serververifiziert: '+x.effect);
   if(x.effect==='_NULL'){if(!/Provokation|Einfrieren|Wahl|Nebel/i.test(txt))warn('Spezialaktion ohne Aktionscode');continue;}
   if(x.effect==='AddOppCardResistance'||x.effect==='AddOppCardBaseDamage'||x.effect==='AddOppCardCriticChance'||x.effect==='AddOppCardMiss'||x.effect==='DamageOpponentHPMAX')warn('Ziel, Dauer oder Schadensregel teilweise angenommen');
   actions.push({...x,critOnly:/bei kritischem Treffer|bei kritischem|on critical hit/i.test(txt)&&['AddCardCriticChance','AddOppCardCriticChance','AddCooldown','AddAllPlayerAttack'].includes(x.effect)});
  }
  if(/Nebel|Smoked|verwandelt|Metamorph|zufällige Karten auf dem Feld/i.test(txt))warn('Spezialeffekt nicht vollständig umgesetzt');
  if(/Absorbiert eine Karte/.test(txt))warn('Absorbieren: freie Zielwahl im Modell als Gegnerziel angenommen');
  const freezeBranches=choice?txt.split(/-{2,}\s*oder\s*-{2,}/i).map(x=>/Einfrieren/.test(x)):null;
  if(!actions.length&&!/Provokation/.test(txt)){warn('keine ausführbare Aktion');continue;}
  abilities.push({name:a.name||a.id,txt,actions,choice,branches,freezeBranches,board:/alle[n]? gegnerischen Karten|all enemy cards/i.test(txt),cd:Math.max(1,Math.ceil(a.cooldown)),initial:Math.max(1,Math.ceil(a.initialCooldown??a.cooldown)),uses:a.uses>0?Math.floor(a.uses):Infinity,precision:a.precision,crit:a.critChance,mult:a.critMultiplier,echo:clamp((echo?Number(echo[1].replace(',','.'))/100:(a.cooldownResetChance||0)/100)+p.echo,0,1),reset:0,cost:cost?{value:Number(cost[1]),element:costMap[cost[2].toLowerCase()]}:null,castVamp:rich.includes('{kw:tox.Life Steal_R}')?.5:0,taunt:/Wendet Provokation/.test(txt)?Math.max(1,Math.ceil((a.duration||2)/2)):0,freeze:/Einfrieren|Freeze/.test(txt),priority:actions.some(x=>x.effect.startsWith('AddAllPlayerAttack'))?0:actions.some(x=>x.kind==='damage')?1:2});if(ok)supported++;
 }
 return {id:c.id,slot,element:c.element,hp:p.hp,income:p.income,res:p.res,talent:p,eventTalent,passives,abilities,issues,supported,total,freeSlots:Math.max(0,3-list(c.abilities).length-passives.length),version};
}
function b4AuditCatalog(by,version){const skills=new Map();for(const c of by.values())for(const k of list(c.skills))if(k.id)skills.set(k.id,k);const rows=[];for(const c of by.values())for(const slot of [0,...list(c.talents).map(t=>t.slot).filter(x=>Number.isInteger(x)&&x>0)]){try{const p=b4CompileCard(c,slot,skills,version);rows.push({id:c.id,slot,total:p.total,supported:p.supported,issues:p.issues});}catch(e){rows.push({id:c.id,slot,total:0,supported:0,issues:[String(e.message||e)]});}}return rows;}
function b4CompileDeck(deck,by,version){if(!Array.isArray(deck)||deck.length!==4||new Set(deck.map(x=>x.id)).size!==4)throw Error('Vier verschiedene Karten je Deck erforderlich.');const skills=new Map();for(const c of by.values())for(const s of list(c.skills))if(s.id)skills.set(s.id,s);return deck.map(k=>b4CompileCard(by.get(k.id),k.slot??k.talent??0,skills,version));}
function b4AbilityPool(by,version){const byName=new Map();for(const c of by.values()){try{const p=b4CompileCard(c,0,new Map(),version);for(const a of p.abilities)if(a.actions.some(x=>x.kind==='damage')&&!byName.has(a.name))byName.set(a.name,a);}catch{/* incomplete source card; omitted */}}return [...byName.values()];}
function b4Fight(a,b,opts){
 const rng=simRng(opts.seed),first=opts.first===1?1:0,maxRounds=clamp(Math.floor(opts.rounds||40),1,40),trace=[],pick=xs=>xs[Math.floor(rng()*xs.length)],live=t=>t.cards.filter(c=>c.hp>0);
 let round=0,events=[],seq=0,winner=null,draw=false,castLimitReached=false,activeSide=null,reactions=[],reactionCount=0,unmodelled=[],castLimitDetail=null;const log=x=>{if(x.type==='unmodelled')unmodelled.push({card:x.card,ability:x.ability,round,side:activeSide,reason:x.reason||null});if(opts.trace)events.push(x);};
 const teams=[a,b].map((deck,i)=>({i,cards:deck.map((p,pos)=>({p,pos,side:i,hp:p.hp,maxHp:p.hp,res:{...p.res},element:p.element,income:p.income,crit:p.talent.crit,critMult:p.talent.critMult,precision:p.talent.precision,base:p.talent.base,taunt:0,frozen:0,poison:0,poisonTurns:0,poisonHp:0,shieldUsed:false,revealed:false,deathAt:0,eventUsed:false,slots:p.freeSlots,passives:p.passives.map(s=>({...s})),abilities:p.abilities.map(x=>({...x,next:Math.max(1,x.initial-(i===first?0:1)),remaining:x.uses,used:0,base:0})),damage:0,heal:0,kills:0,vamp:0,casts:0})),bonus:zeros(),turn:0,spamtons:deck.reduce((s,p)=>s+p.talent.startBank,0),spent:0,buys:0,rerolls:0,skips:0,luck:deck.filter(p=>p.eventTalent?.id==='ShopLuck').length*2,shopRefundUsed:false,overtimeLoss:0,casts:0,hits:0,damage:0,heal:0,drain:0}));
 const has=(c,k)=>c.passives.some(s=>s.id===k||s.id.startsWith(k+'_')),val=(c,k)=>c.passives.filter(s=>s.id.startsWith(k+'_')).reduce((v,s)=>Math.max(v,s.value||0),0),sum=(c,k)=>c.passives.filter(s=>s.id.startsWith(k+'_')).reduce((v,s)=>v+(s.value||0),0),remove=(c,k)=>{const i=c.passives.findIndex(s=>s.id===k||s.id.startsWith(k+'_'));if(i>=0)c.passives.splice(i,1);};
 const talentId=c=>c.p.eventTalent?.id,isTalent=(c,id)=>talentId(c)===id,talentValue=(c,code,fallback=0)=>{const x=c.p.eventTalent?.actions.find(a=>a.effect===code);return x&&Number.isFinite(x.min)&&x.min===x.max?x.min:fallback;};
 const team=c=>teams[c.side],foes=c=>teams[1-c.side],amp=c=>1+live(team(c)).reduce((s,x)=>s+sum(x,'Berserk')/100,0),res=(c,e)=>clamp((c.res[e]||0)+(c.hp<c.maxHp/2?(c.p.talent.resilience[e]||0):0),-50,50);
 const allPassives=[...new Map([...list(opts.passivePool),...a.flatMap(p=>p.passives),...b.flatMap(p=>p.passives)].map(s=>[s.id,s])).values()].filter(s=>B4_PASSIVE.test(s.id)&&Number.isFinite(s.value));
 const pool=allPassives.filter(s=>!/^Mystere_|^Bomba_/.test(s.id));
 const byPassive=new Map(allPassives.map(s=>[s.id,s]));
 for(const t of teams)for(const c of t.cards){for(const e of ELS){t.bonus[e]+=c.p.talent.start[e];for(const z of t.cards)z.res[e]+=c.p.talent.teamStartRes[e];}if(has(c,'Mystere')&&pool.length){remove(c,'Mystere');c.passives.push({...pick(pool)});}if(isTalent(c,'Nouvelle vie')||isTalent(c,'TCoeurCorrompu')){const choices=isTalent(c,'Nouvelle vie')?['Phoenix_C','Cimetiere_C'].map(id=>byPassive.get(id)).filter(Boolean):b4EpicHearts(byPassive,c.p.version);if(choices.length){const chosen=pick(choices);if(applySlot(c,'passive',{...chosen,originalId:null}))log({type:'talent',card:c.p.id,side:c.side,ability:talentId(c),granted:chosen.id,value:chosen.value});else log({type:'unmodelled',card:c.p.id,ability:talentId(c),reason:'No eligible slot for passive'});}else log({type:'unmodelled',card:c.p.id,ability:talentId(c),reason:'No eligible passive in loaded catalogue pool'});}}
 for(const t of teams)for(const c of t.cards){if(isTalent(c,'Dette'))bank(foes(c),talentValue(c,'SetSpamton'));if(isTalent(c,'A la caisse'))bank(t,talentValue(c,'AddSpamton'));if(isTalent(c,'Imprecision')){const z=pick(live(foes(c)));if(hostile(c,z))z.precision-=talentValue(c,'AddOppCardMiss');}if(isTalent(c,'Paradoxe'))for(const e of ELS)c.res[e]=-c.res[e];if(isTalent(c,'Cavalerie'))for(const z of live(t))if(z!==c)grow(z,talentValue(c,'AddOppHPMax'),false);}
 function evolve(c){if(!isTalent(c,'Evolution')||c.hp<=0)return;const ratio=c.hp/c.maxHp,step=ratio<=.25?3:ratio<=.5?2:ratio<=.75?1:0;for(let i=0;i<c.passives.length;i++){const s=c.passives[i],id=s.originalId,match=id&&/^(.*)_([CREL])$/.exec(id);if(!match)continue;const rank=B4_RARITIES.indexOf(match[2]),wanted=Math.min(3,rank+step);let next=null;for(let j=wanted;j>=rank;j--){const key=match[1]+'_'+B4_RARITIES[j];if(byPassive.has(key)){next=byPassive.get(key);break;}}if(next&&next.id!==s.id){c.passives[i]={...next,originalId:id};log({type:'evolution',card:c.p.id,ability:next.id,previous:s.id});}}}
 function applySlot(c,kind,item){if(!c||c.hp<=0)return false;if(!b4LastSlot(c,kind,item))return false;log({type:'slot-change',card:c.p.id,ability:item.id||item.name,kind});if(c.frozen)shatter(c,null,0);return true;}
 function bank(t,v){t.spamtons+=v;for(const c of live(t))if(isTalent(c,'13eme mois')&&!c.eventUsed&&t.spamtons>=100){c.eventUsed=true;const n=talentValue(c,'AddSpamton');t.spamtons+=n;log({type:'talent',card:c.p.id,ability:'13eme mois',value:n});}}
 function changeRes(c,e,v){c.res[e]=clamp(c.res[e]+v,-50,50);}
 function bonus(t,e,v,mirror=true){if(!ELS.includes(e))return;const before=t.bonus[e];t.bonus[e]=Math.max(0,before+v);if(t.bonus[e]>before&&mirror&&live(teams[1-t.i]).some(x=>has(x,'Mimetisme')))bonus(teams[1-t.i],e,1,false);if(t.bonus[e]!==before)log({type:'element',side:t.i,element:e,value:t.bonus[e]-before});}
 function threat(z){const t=team(z);let value=Math.max(0,z.income+sum(z,'Spamland'))*2;for(const a of z.abilities){if(a.remaining<=0)continue;for(const x of a.actions){const v=Math.max(0,(x.min+x.max)/2);if(x.effect==='DamageCasterSpamton')value+=(t.spamtons+3*live(t).reduce((s,c)=>s+c.income+sum(c,'Spamland'),0))/a.cd;else if(x.kind==='damage')value+=v*(1+.1*(t.bonus[x.element]||0))*(a.board?live(foes(z)).length:1)/a.cd;else if(x.effect.startsWith('AddAllPlayerAttack'))value+=v*12/a.cd;else if(x.kind==='heal')value+=v*.5/a.cd;}}for(const e of Object.keys(heartMap))value+=sum(z,'Coeur'+e)*12;return value+sum(z,'CoeurResistance')*10+sum(z,'Berserk')*2;}
 function legalTargets(c){const ls=live(foes(c)),visible=ls.filter(z=>!has(z,'Camouflage')||z.revealed),pool=visible.length?visible:ls,taunt=pool.filter(z=>z.taunt>0||z.p.talent.lowTaunt&&z.hp<z.maxHp/2);return taunt.length&&!has(c,'Brut')?taunt:pool;}
 function target(c,e,random=false){const cs=legalTargets(c),policy=opts.policy?.[c.side];if(!cs.length)return null;if(random||policy==='random')return pick(cs);const eff=z=>z.hp/Math.max(.01,1-(has(c,'Brut')?0:res(z,e))/100),cost=z=>eff(z)/(['strategic','adaptive'].includes(policy)?1+Math.sqrt(Math.max(0,threat(z))/40):1);return cs.slice().sort((x,y)=>policy==='weakness'?res(x,e)-res(y,e)||x.hp-y.hp:cost(x)-cost(y)||x.pos-y.pos)[0];}
 const ally=(c,random=false,excludeSelf=false)=>{const ls=live(team(c)).filter(x=>!excludeSelf||x!==c);return random?pick(ls):ls.slice().sort((x,y)=>(y.maxHp-y.hp)-(x.maxHp-x.hp)||x.hp-y.hp)[0];};
 function cool(c,v,reset=false,reason='cooldown',source=null,ability=null){if(v>0&&isTalent(c,'TInsensibleEternite'))return;const t=team(c),floor=t.turn+(activeSide===c.side?0:1);for(const a of c.abilities){const before=a.next;a.next=reset?t.turn+a.cd:Math.max(floor,a.next+v);if(opts.trace&&before!==a.next)log({type:'cooldown-change',card:c.p.id,side:c.side,ability:a.name,before,after:a.next,turn:t.turn,delta:v,reason,source:source?.p.id||null,sourceSide:source?.side??null,sourceAbility:ability});}}
 function death(c,source,depth=0,force=false){if(c.hp>0||c.deathAt)return;
  if(!force&&has(c,'Tenacite')){remove(c,'Tenacite');c.hp=1;log({type:'tenacity',card:c.p.id});return;}
  if(!force&&val(c,'Phoenix')>0){const old=c.passives.find(s=>s.id.startsWith('Phoenix_'));c.hp=Math.max(1,Math.round(c.maxHp*val(c,'Phoenix')/100));remove(c,'Phoenix');if(isTalent(c,'TPlumePhoenix')&&!c.eventUsed&&old){c.eventUsed=true;c.passives.push({...old});log({type:'talent',card:c.p.id,ability:'TPlumePhoenix'});}log({type:'phoenix',card:c.p.id,value:c.hp});return;}
  c.hp=0;c.deathAt=++seq;bank(team(c),50+(isTalent(c,'Heritage')?talentValue(c,'AddSpamton'):0));if(source&&source.side!==c.side)source.kills++;log({type:'death',card:c.p.id,side:c.side});
  if(isTalent(c,'Heure funeste'))for(const z of live(foes(c)))cool(z,talentValue(c,'AddCooldown'));if(isTalent(c,'Dernier souffle'))for(const z of live(team(c)))cool(z,talentValue(c,'AddCooldown'));
  for(const t of teams)for(const z of live(t)){if(isTalent(z,'Armure des Ames'))for(const e of ELS)changeRes(z,e,talentValue(z,'AddCardResistance'));if(isTalent(z,'Vitalite des Ames'))grow(z,talentValue(z,'AddCardHPMax'),true);if(val(z,'Cimetiere'))for(const e of ELS)bonus(t,e,val(z,'Cimetiere'));z.base+=z.p.talent.baseOnDeath;if(z!==source&&has(z,'Vengeur'))for(const sk of z.abilities)sk.next=Math.min(sk.next,t.turn+(activeSide===z.side?0:1));}
  if(depth<16&&has(c,'Bomba')&&c.p.version==='1.32'){const z=target(c,null);if(z)hit(c,z,100+50*round,{raw:true,react:false,depth:depth+1});}
 }
 // Prefer a donor whose current HP and remaining max HP suffer least; deterministic tie-breaking.
 function donor(c,amount){return live(team(c)).filter(z=>z!==c&&z.maxHp>1).map(z=>{const cut=Math.min(z.maxHp-1,Math.max(0,amount)),hpLoss=Math.max(0,z.hp-(z.maxHp-cut));return {z,cut,hpLoss,cost:hpLoss+.25*cut+20*cut/z.maxHp};}).filter(x=>x.cut>0).sort((a,b)=>a.cost-b.cost||b.z.maxHp-a.z.maxHp||a.z.pos-b.z.pos)[0]||null;}
 function transferReady(c,a){return !b4TransferAbility(a)||c.hp<c.maxHp&&!!donor(c,Math.max(0,...a.actions.filter(x=>b4TransferAction(x,a)).map(x=>-x.min)));}
 function grow(c,v,healDelta=false){if(!c||c.hp<=0)return;const old=c.maxHp;c.maxHp=Math.max(1,old+v);c.hp=Math.min(c.maxHp,Math.max(0,c.hp+(healDelta?c.maxHp-old:0)));if(c.hp<=0)death(c,null);evolve(c);}
 function shatter(c,source,depth){if(!c.frozen||c.hp<=0)return;c.frozen=0;log({type:'shatter',card:c.p.id,value:60});hit(source,c,60,{raw:true,react:false,breakIce:false,depth:depth+1});}
 function hit(source,c,amount,{element=null,react=true,breakIce=true,raw=false,depth=0,direct=false}={}){
  if(!c||c.hp<=0||depth>16)return 0;if(breakIce&&c.frozen)shatter(c,source,depth);if(c.hp<=0)return 0;
  const brutal=source&&has(source,'Brut');let damage=Math.max(0,amount);if(!raw){if(brutal){remove(c,'Shield');c.taunt=0;}else{if(!c.shieldUsed&&has(c,'Shield')){damage*=1-val(c,'Shield')/100;c.shieldUsed=true;}damage*=1-res(c,element)/100;}}
  if(direct&&source&&source.side!==c.side&&damage>0&&isTalent(c,'TChanceVitale')&&rng()<.10){heal(c,c,damage);log({type:'talent',card:c.p.id,ability:'TChanceVitale'});return 0;}
  const n=Math.min(c.hp,Math.max(0,Math.round(damage))),beforeHp=c.hp;c.hp-=n;log({type:'hit',card:source?.p.id,target:c.p.id,targetSide:c.side,element,damage:n,raw,rolled:amount,hpBefore:beforeHp,hpAfter:c.hp});if(source&&source.side!==c.side){source.damage+=n;team(source).damage+=n;if(n>0){team(source).hits++;if(isTalent(source,'Racket')&&source.hp>0){const stolen=Math.min(Math.max(0,team(c).spamtons),talentValue(source,'StealSpamtonTaken'));team(c).spamtons-=stolen;bank(team(source),stolen);if(stolen)log({type:'talent',card:source.p.id,ability:'Racket',value:stolen});}}}
  if(n>0){c.crit+=c.p.talent.critOnHit;if(source&&source.side!==c.side&&isTalent(c,'sac_de_crit'))c.crit+=talentValue(c,'AddCardCriticChance');if(source&&source.side!==c.side&&isTalent(c,'Corrosion'))for(const e of ELS)changeRes(source,e,talentValue(c,'AddOppCardResistance'));for(const e of ELS)changeRes(c,e,c.p.talent.steel);if(source&&source.side!==c.side&&has(c,'PunchingBag'))bonus(team(c),c.element,Math.max(1,val(c,'PunchingBag')));}
  const reflect=react&&source&&source.side!==c.side&&val(c,'Reflect')/100;
  if(c.hp<=0)death(c,source,depth);evolve(c);if(direct&&n>0&&source&&source.side!==c.side&&source.hp>0&&c.hp>0&&c.hp<c.maxHp*.25&&isTalent(c,'Contre')&&!c.eventUsed){c.eventUsed=true;reactions.push({c,z:source,kind:'counter'});}if(reflect&&source.hp>0)hit(c,source,n*reflect,{raw:true,react:false,depth:depth+1});return n;
 }
 function heal(source,c,amount,leech=false){if(!c||c.hp<=0)return 0;if(c.frozen)shatter(c,source,0);if(c.hp<=0)return 0;const n=Math.min(c.maxHp-c.hp,Math.max(0,Math.round(amount))),beforeHp=c.hp;c.hp+=n;evolve(c);if(n>0&&source&&source.side===c.side&&isTalent(c,'convalescence'))c.crit+=talentValue(c,'AddCardCriticChance');log({type:'heal',card:source?.p.id,target:c.p.id,targetSide:c.side,heal:n,hpBefore:beforeHp,hpAfter:c.hp});if(source){source.heal+=n;team(source).heal+=n;if(leech)source.vamp+=n;}return n;}
 function hostile(c,z){return z&&z.hp>0&&!has(z,'Immunity');}
 function freeze(source,z){if(z?.hp>0&&(z.side===source.side||hostile(source,z))){const expiry=z.side===source.side?foes(z):team(z);z.frozen={side:expiry.i,turn:expiry.turn+1};log({type:'freeze',card:z.p.id,side:z.side});}}
 function pay(c,a){return !a.cost||(a.cost.element==='hp'?c.hp>a.cost.value:team(c).bonus[a.cost.element]>=a.cost.value);}
 function cast(c,a,forced=null,plan=null){const t=team(c),enemy=foes(c);if(c.hp<=0||!c.abilities.includes(a)||!pay(c,a)||c.frozen||a.remaining<=0||(!forced&&a.next>t.turn))return false;
  if(a.cost){if(a.cost.element==='hp')c.hp-=a.cost.value;else bonus(t,a.cost.element,-a.cost.value,false);}
  if(opts.trace)log({type:'cast-start',card:c.p.id,side:c.side,position:c.pos,ability:a.name,turn:t.turn,next:a.next,cd:a.cd,remaining:Number.isFinite(a.remaining)?a.remaining:null,used:a.used,trigger:forced?.kind||'normal',passives:c.passives.map(x=>x.id)});a.used++;a.remaining--;a.next=t.turn+a.cd;c.casts++;t.casts++;if(rng()>=clamp((a.precision+c.precision)/100,0,1)){log({type:'miss',card:c.p.id,ability:a.name});return true;}
  const chance=clamp((a.crit+c.crit)/100,0,1),critical=rng()<chance,crit=critical?Math.max(1,a.mult+c.critMult):1,echo=rng()<a.echo,damageBefore=t.damage,healBefore=t.heal,kills=c.kills;
  let actions=a.actions,branch=null;if(a.choice&&plan&&a.branches.includes(plan.branch)){branch=plan.branch;actions=actions.filter(x=>!x.chain||x.chain===branch);}else if(a.choice){const score=k=>actions.filter(x=>x.chain===k).reduce((s,x)=>{const v=Math.max(0,(x.min+x.max)/2),z=target(c,x.element),f=ally(c);return s+(x.kind==='damage'?v*(1+(t.bonus[x.element]||0)*.1)*(a.board?live(enemy).length:1)*(1-(z?res(z,x.element):0)/100):x.kind==='heal'?Math.min(v,f?f.maxHp-f.hp:0)*1.2:x.effect==='AddCooldown'?20:0);},0);const scores=a.branches.map(k=>({k,v:score(k)})),best=Math.max(...scores.map(x=>x.v));branch=pick(scores.filter(x=>x.v===best)).k;actions=actions.filter(x=>!x.chain||x.chain===branch);}
  let dealt=0,foe=forced?.z?.hp>0?forced.z:plan?.foe&&legalTargets(c).includes(plan.foe)?plan.foe:null,friend=plan?.friend?.hp>0&&plan.friend.side===c.side?plan.friend:null,chain=null,absorb=null,transferredHp=null;const touched=new Set(),healed=new Set(),m=e=>Math.max(0,1+.1*((t.bonus[e]||0)+(ELS.includes(e)&&opts.terrain===e?5:0))*(has(c,'Multiplicator')?2:1)),allAllies=/alle[n]? verbündeten Karten/.test(a.txt),random=b4RandomTarget(a.txt);
  if(a.taunt){const z=/zufällige.*Karte/.test(a.txt)?pick(live(t).filter(z=>!z.taunt)):c;if(z)z.taunt=a.taunt;}
  for(const x of actions){if(c.hp<=0)break;if(x.critOnly&&!critical)continue;const ef=x.effect,v=simRoll(x,rng),e=ef==='DamageWithCardElement'||ef==='AddAllPlayerAttackWithCardType'?c.element:x.element==null&&x.kind==='damage'&&ef==='damage'&&b4RandomElement(a.txt)?pick(ELS):x.element;
   if(forced){foe=forced.z?.hp>0?forced.z:null;}else if(!foe||foe.hp<=0||random&&chain!==x.chain)foe=target(c,ef==='DamageCasterSpamton'||ef==='DamageOpponentHPMAX'?null:e,random);if(!friend||friend.hp<=0||random&&chain!==x.chain)friend=ally(c,random);chain=x.chain;
   if(['damage','DamageAll','DamageWithCardElement','DamageOpponentHPMAX','DamageCasterSpamton','DamageOnShield2','DamageCasterHP'].includes(ef)){c.revealed=true;if(has(c,'Taunt'))c.taunt=1;const all=ef==='DamageAll'||a.board,zs=all?live(enemy):foe?[foe]:[];
    for(const z of zs){if(c.hp<=0)break;const base=ef==='DamageCasterSpamton'?t.spamtons:ef==='DamageOpponentHPMAX'?z.maxHp*v/100:Math.max(0,v)*(ef==='DamageOnShield2'&&(z.taunt>0||z.p.talent.lowTaunt&&z.hp<z.maxHp/2)?2:1),raw=ef==='DamageCasterSpamton'||ef==='DamageOpponentHPMAX',extra=ef==='DamageCasterHP'?Math.max(0,c.maxHp-c.hp)*B4_MISSING_HP_BONUS:0,n=hit(c,z,raw?base*crit:b4Amount(base,c.base+a.base,m(e),crit,amp(c),extra),{element:e,raw,direct:true});dealt+=n;touched.add(z);
     if(hostile(c,z)&&n>0){if(val(c,'Erosion')){const cut=Math.min(z.maxHp-1,n*val(c,'Erosion')/100);z.maxHp-=cut;z.hp=Math.min(z.hp,z.maxHp);t.drain+=cut;}if(val(c,'Poison')){z.poison=val(c,'Poison');z.poisonTurns=3;z.poisonHp=z.maxHp;z.poisonSource=c;}if(has(c,'Eternity'))cool(z,1);if(has(c,'Disparition')&&!isTalent(z,'TInsensibleDisparition'))z.passives.pop();}
     if(!all&&val(c,'Aoe'))for(const adj of live(enemy).filter(y=>Math.abs(y.pos-z.pos)===1)){dealt+=hit(c,adj,n*val(c,'Aoe')/100,{raw:true});touched.add(adj);}
    }
   }else if(['healTarget','healCaster','healCasterWithoutElement','healAllPlayerCard','healPVmaxTarget','healPVmaxCaster'].includes(ef)){const self=['healCaster','healCasterWithoutElement','healPVmaxCaster'].includes(ef)||/Heilt sich/.test(a.txt),all=ef==='healAllPlayerCard'||/Heilt[^\n]*auf alle verbündeten Karten/.test(a.txt),zs=all?live(t):self?[c]:friend?[friend]:[],el=e==null&&/zufälligen Element/.test(a.txt)?pick(ELS):e;
    for(const z of zs){const n=heal(c,z,ef==='healCasterWithoutElement'&&transferredHp!==null?transferredHp:(x.percent||ef.startsWith('healPVmax')?z.maxHp*v/100:Math.max(0,(v+c.base+a.base)*m(el)))*crit*amp(c));healed.add(z);if(n>0&&has(c,'Temporality'))cool(z,-1,false,'Temporality',c,a.name);if(!all&&!self&&val(c,'Aoe'))for(const adj of live(t).filter(y=>Math.abs(y.pos-z.pos)===1)){heal(c,adj,n*val(c,'Aoe')/100);healed.add(adj);}}
   }else if(['AddAllPlayerAttack','AddAllPlayerAttackRandomTeam','AddAllPlayerAttackWithCardType','AddAllPlayerAttackCountActivation1'].includes(ef)){for(const k of ef==='AddAllPlayerAttackRandomTeam'?[pick(ELS)]:e==null?ELS:[e])bonus(t,k,v+(ef==='AddAllPlayerAttackCountActivation1'?a.used-1:0));}
   else if(ef==='AddCooldown'){const zs=/allen Karten auf dem Feld/.test(a.txt)?teams.flatMap(live):v>0?(a.board?live(enemy):foe?[foe]:[]):allAllies?live(t):friend?[friend]:[];for(const z of zs)if(z.side===c.side||hostile(c,z))cool(z,v,false,'AddCooldown',c,a.name);}
   else if(ef==='ResetCooldownTarget'&&hostile(c,foe))cool(foe,0,true);
   else if(ef==='AddCardCriticChance')c.crit+=v;
   else if(ef==='AddCardCriticRatio')c.critMult+=v;
   else if(ef==='AddCardMiss')c.precision-=v;
   else if(ef==='AddCardBaseDamage')c.base+=v;
   else if(ef==='AddAbilityBaseDamage')a.base+=v;
   else if(ef==='AddSpamtonGenerationCaster')c.income=Math.max(0,c.income+v);
   else if(ef==='AddCardResistance'&&ELS.includes(e))c.res[e]=clamp(c.res[e]+v,-50,50);
   else if(ef==='AddOppCardResistance'){const z=v<0?foe:friend,k=ELS.includes(e)?e:pick(ELS);if(z&&(z.side===c.side||hostile(c,z)))z.res[k]=clamp(z.res[k]+v,-50,50);}
   else if(ef==='AddAllPlayerResistance')for(const z of live(t))for(const k of ELS)changeRes(z,k,v);
   else if(ef==='AddAllPlayerCritick'||ef==='AddAllOpponentCritick'){for(const z of ef==='AddAllPlayerCritick'?live(t):/aller Karten auf dem Feld|allen Karten auf dem Feld|all cards on the field/i.test(a.txt)?teams.flatMap(live):live(enemy))if(z.side===c.side||hostile(c,z))z.crit+=v;}
   else if(ef==='AddAllPlayerMiss')for(const z of live(t))z.precision-=v;
   else if(ef==='AddOppCardCriticChance'&&friend)friend.crit+=v;
   else if(ef==='AddOppCardCriticRatio'){for(const z of /allen Karten auf dem Feld/.test(a.txt)?teams.flatMap(live):friend?[friend]:[])if(z.side===c.side||hostile(c,z))z.critMult+=v;}
   else if(ef==='AddOppCardMiss'||ef==='AddOppAbilityMiss'){for(const z of v>0?(a.board?live(enemy):foe?[foe]:[]):allAllies?live(t):friend?[friend]:[])if(z.side===c.side||hostile(c,z))z.precision-=v;}
   else if(ef==='AddOppCardBaseDamage')for(const z of allAllies?live(t):friend?[friend]:[])z.base+=v;
   else if(ef==='AddOppCardBaseDamageCountActivation1'){const z=pick(live(t));if(z)z.base+=v+a.used-1;}
   else if(ef==='AddCardHPMax')grow(c,v,/LP und max\. LP/.test(a.txt));
   else if(ef==='AddAllPlayerHPMax')for(const z of live(t))grow(z,v,/\bLP und max\. LP/i.test(a.txt));
   else if(ef==='SetHPInPercent'){const candidates=[...live(t),...live(enemy).filter(z=>hostile(c,z))],delta=z=>Math.round(z.maxHp*clamp(v/100,0,1))-z.hp,benefit=z=>z.side===c.side?delta(z):-delta(z),z=candidates.sort((x,y)=>benefit(y)-benefit(x))[0];if(z&&benefit(z)>0){const d=delta(z);if(d>0)heal(c,z,d);else if(d<0){const old=z.hp;z.hp=Math.max(0,z.hp+d);log({type:'set-hp',card:c.p.id,target:z.p.id,targetSide:z.side,hpBefore:old,hpAfter:z.hp});if(!z.hp)death(z,c);evolve(z);}}}
   else if(ef==='AddPImmunity'||ef==='AddSMystere_C'){const z=ally(c),item=ef==='AddPImmunity'?byPassive.get('Immunity_E'):pick(pool);if(item)applySlot(z,'passive',{...item,originalId:null});}
   else if(ef==='AddOppHPMax'){if(v<0&&b4TransferAction(x,a)){const d=donor(c,-v);transferredHp=d?.cut??0;if(d){const before=d.z.maxHp;grow(d.z,-transferredHp,false);log({type:'hp-transfer',card:c.p.id,side:c.side,target:d.z.p.id,targetSide:d.z.side,value:transferredHp,maxHpBefore:before,maxHpAfter:d.z.maxHp});}}else if(friend&&v>=0)grow(friend,v,/LP und max\. LP/.test(a.txt));}
   else if(ef==='StealOppHPMax'){let n=0;for(const z of live(enemy).filter(z=>hostile(c,z))){const cut=Math.min(z.maxHp-1,Math.abs(v));z.maxHp-=cut;z.hp=Math.min(z.hp,z.maxHp);n+=cut;}t.drain+=n;grow(c,n);}
   else if(ef==='Resurection'){const z=t.cards.filter(y=>y.hp<=0).sort((a,b)=>b.deathAt-a.deathAt)[0];if(z){z.hp=Math.max(1,z.maxHp*clamp(v/100,0,1));z.deathAt=0;log({type:'resurrection',card:z.p.id});}}
   else if(ef==='StealElement'&&ELS.includes(e)){const n=Math.min(enemy.bonus[e],Math.max(0,v));bonus(enemy,e,-n,false);bonus(t,e,n);}
   else if(ef==='ResetSpamton')enemy.spamtons=0;
   else if(ef==='RemoveTauntRunning'){const z=live(t).find(z=>z.taunt>0);if(z){z.taunt=0;friend=z;}}
   else if(ef==='ChangeElementTargetRandom'&&friend)friend.element=pick(ELS);
   else if(ef==='HealCasterWithOppHPMAX'){absorb=/verbündete Karte/.test(a.txt)?ally(c,false,true):foe;if(absorb&&absorb!==c&&(absorb.side===c.side||hostile(c,absorb)))grow(c,absorb.maxHp);}
   else if(ef==='destroy'&&absorb&&absorb!==c&&(absorb.side===c.side||hostile(c,absorb))){absorb.hp=0;death(absorb,c,0,true);}
  }
  const applyFreeze=a.freeze&&(!a.choice||a.freezeBranches?.[branch-1])&&(!/Einfrieren\].*bei kritischem Treffer/.test(a.txt)||critical);
  if(applyFreeze||has(c,'Frozen'))for(const z of [...touched,...healed])freeze(c,z);
  if(applyFreeze&&!touched.size&&foe)freeze(c,foe);
  if(c.hp>0&&dealt>0){const leech=Math.max(val(c,'Life Steal')/100,a.castVamp);if(leech>0)heal(c,c,dealt*leech,true);if(val(c,'ContreCoup'))hit(null,c,dealt*val(c,'ContreCoup')/100,{raw:true});}
  if(c.hp>0&&actions.some(x=>x.kind==='damage')){if(isTalent(c,'TAttackMulticolor'))for(const e of ELS)bonus(t,e,talentValue(c,'AddSAttackMulticolor'));if(isTalent(c,'Erreur Croissante')){const z=pick(live(enemy));if(hostile(c,z))z.precision-=talentValue(c,'AddOppCardMiss');}}if(c.hp>0&&c.kills>kills&&isTalent(c,'Reset ultime'))heal(c,c,c.maxHp);if(c.hp>0&&echo&&isTalent(c,'echo'))grow(c,talentValue(c,'AddCardHPMax'),true);
  if(c.hp>0&&(echo||has(c,'Reset')&&c.kills>kills)){a.next=t.turn;log({type:echo?'echo':'reset',card:c.p.id,side:c.side,ability:a.name,turn:t.turn,used:a.used});}
  log({type:'cast',card:c.p.id,ability:a.name,damage:t.damage-damageBefore,heal:t.heal-healBefore,critical,chance,branch,trigger:forced?.kind||'normal'});return true;
 }
 // Deterministic, non-mutating one-step utility planner. No combat RNG is consumed by scoring.
 function adaptivePlan(c,a){
  const t=team(c),enemy=foes(c),friends=live(t),enemies=live(enemy),legal=legalTargets(c),random=b4RandomTarget(a.txt),hitChance=clamp((a.precision+c.precision)/100,0,1),criticalChance=clamp((a.crit+c.crit)/100,0,1),expectedCrit=1+criticalChance*(Math.max(1,a.mult+c.critMult)-1),horizon=Math.max(1,Math.min(3,20-round)),scale=e=>Math.max(0,1+.1*((t.bonus[e]||0)+(ELS.includes(e)&&opts.terrain===e?5:0))*(has(c,'Multiplicator')?2:1)),mean=x=>(x.min+x.max)/2;
  const powerCache=new Map();const futurePower=(element=null,side=t)=>{const key=side.i+':'+element;if(powerCache.has(key))return powerCache.get(key);const total=live(side).reduce((sum,z)=>sum+z.abilities.reduce((v,b)=>{if(b.remaining<=0||b===a)return v;const wait=Math.max(0,b.next-side.turn),times=wait>horizon?0:Math.min(b.remaining,1+Math.floor((horizon-wait)/b.cd));return v+times*b.actions.filter(x=>['damage','DamageAll','DamageCasterHP','DamageWithCardElement','DamageOnShield2'].includes(x.effect)&&(!element||(x.effect==='DamageWithCardElement'?z.element:x.element)===element)).reduce((n,x)=>n+Math.max(0,mean(x)+z.base+b.base)*(x.effect==='DamageAll'||b.board?live(teams[1-side.i]).length:1),0);},0),0);powerCache.set(key,total);return total;};
  const riskCache=new Map(),risk=z=>{if(!riskCache.has(z))riskCache.set(z,Math.max(0,threat(z)));return riskCache.get(z);},killValue=z=>35+Math.min(220,risk(z)*1.5),healingWeight=z=>.85+.65*(1-z.hp/z.maxHp)+Math.min(.65,risk(z)/180),bankValue=()=>friends.some(z=>z.abilities.some(b=>b.actions.some(x=>x.effect==='DamageCasterSpamton')))?1:.3;
  const damageEstimate=(x,z)=>{const ef=x.effect,e=ef==='DamageWithCardElement'?c.element:x.element,raw=ef==='DamageCasterSpamton'||ef==='DamageOpponentHPMAX',v=Math.max(0,mean(x)),base=ef==='DamageCasterSpamton'?Math.max(0,t.spamtons):ef==='DamageOpponentHPMAX'?z.maxHp*v/100:v*(ef==='DamageOnShield2'&&(z.taunt>0||z.p.talent.lowTaunt&&z.hp<z.maxHp/2)?2:1),extra=ef==='DamageCasterHP'?Math.max(0,c.maxHp-c.hp)*B4_MISSING_HP_BONUS:0,elementScale=e==null&&b4RandomElement(a.txt)?ELS.reduce((n,k)=>n+scale(k),0)/ELS.length:scale(e),d=raw?base*expectedCrit:b4Amount(base,c.base+a.base,elementScale,expectedCrit,amp(c),extra);let n=d;if(!raw&&!has(c,'Brut')){n*=1-res(z,e)/100;if(!z.shieldUsed&&has(z,'Shield'))n*=1-val(z,'Shield')/100;}return Math.max(0,n+(z.frozen?60:0));};
  if(b4TransferAbility(a)){const d=donor(c,Math.max(0,...a.actions.filter(x=>b4TransferAction(x,a)).map(x=>-mean(x)))),gain=d?Math.min(c.maxHp-c.hp,d.cut):0,utility=d?gain*healingWeight(c)-d.cost:0;return {c,a,foe:null,friend:d?.z??null,branch:null,score:gain>0?utility*hitChance:0,damage:0,healValue:gain};}
 const branches=a.choice?a.branches:[null],plans=[];
  for(const branch of branches){const actions=a.actions.filter(x=>branch===null||!x.chain||x.chain===branch),hasDamage=actions.some(x=>x.kind==='damage'),hasHealing=actions.some(x=>x.kind==='heal'),hostileEffect=actions.some(x=>x.kind==='damage'||x.effect==='ResetCooldownTarget'||x.effect==='AddCooldown'&&mean(x)>0||x.effect==='AddOppCardResistance'&&mean(x)<0)||a.freeze;
   for(const foe of (hostileEffect&&!random&&legal.length?legal:[null]))for(const friend of (hasHealing&&!random?friends:[null])){let utility=0,damage=0,healValue=0;const projected=new Map(enemies.map(z=>[z,z.hp])),ownProjected=new Map(friends.map(z=>[z,z.hp]));
    for(const x of actions){const ef=x.effect,v=mean(x),e=ef==='DamageWithCardElement'||ef==='AddAllPlayerAttackWithCardType'?c.element:x.element,prob=x.critOnly?criticalChance:1;
     if(x.kind==='damage'){const all=ef==='DamageAll'||a.board,zs=all?enemies:random?legal:foe?[foe]:[],w=random&&!all?1/Math.max(1,zs.length):1;for(const z of zs){const hp=projected.get(z)||0,d=damageEstimate(x,z),n=Math.min(hp,d),k=hp>0&&d>=hp&&!has(z,'Phoenix')&&!has(z,'Tenacite')?killValue(z):0;damage+=n*w*prob;utility+=(n+k)*w*prob;if(!random||all)projected.set(z,Math.max(0,hp-n*prob));if(!all&&val(c,'Aoe'))utility+=live(enemy).filter(y=>Math.abs(y.pos-z.pos)===1).reduce((sum,y)=>sum+Math.min(y.hp,n*val(c,'Aoe')/100),0)*w*prob;}}
     else if(x.kind==='heal'){const self=['healCaster','healCasterWithoutElement','healPVmaxCaster'].includes(ef)||/Heilt sich/.test(a.txt),all=ef==='healAllPlayerCard'||/Heilt[^\n]*auf alle verbündeten Karten/.test(a.txt),zs=all?friends:self?[c]:random?friends:friend?[friend]:[],w=random&&!self&&!all?1/Math.max(1,zs.length):1;for(const z of zs){const amount=Math.max(0,(x.percent||ef.startsWith('healPVmax')?z.maxHp*v/100:(v+c.base+a.base)*scale(e))*expectedCrit*amp(c)),n=Math.min(z.maxHp-ownProjected.get(z),amount),h=n*healingWeight(z)-(z.frozen?60:0);healValue+=h*w*prob;utility+=h*w*prob;if(!random||self||all)ownProjected.set(z,ownProjected.get(z)+n*prob);}}
     else if(ef.startsWith('AddAllPlayerAttack')){const base=ef==='AddAllPlayerAttackRandomTeam'?futurePower()/6:e==null?futurePower():futurePower(e);utility+=v*.1*base*.8*prob;}
     else if(ef==='ResetSpamton')utility+=Math.max(0,enemy.spamtons)*(enemies.some(z=>z.abilities.some(b=>b.actions.some(y=>y.effect==='DamageCasterSpamton')))?1.1:.3)*prob;
     else if(ef==='AddSpamtonGenerationCaster')utility+=Math.max(0,v)*horizon*bankValue()*prob;
     else if(ef==='AddCooldown'||ef==='ResetCooldownTarget'){const zs=v>0||ef==='ResetCooldownTarget'?(a.board?enemies:foe?[foe]:legal):/alle[n]? verbündeten Karten/.test(a.txt)?friends:friend?[friend]:[c];utility+=zs.reduce((n,z)=>n+Math.min(2,Math.abs(v)||1)*Math.min(100,risk(z))*.6*(z.side!==c.side&&!hostile(c,z)?0:1),0)*prob;}
     else if(ef==='AddAllPlayerResistance'||ef==='AddCardResistance')utility+=Math.max(0,v)*futurePower(null,enemy)/100*.6*prob;
     else if(ef==='AddCardBaseDamage'||ef==='AddAbilityBaseDamage'||ef==='AddOppCardBaseDamage')utility+=Math.max(0,v)*horizon*2*prob;
     else if(ef==='AddCardCriticChance'||ef==='AddAllPlayerCritick')utility+=Math.max(0,v)*futurePower()/100*.7*prob;
     else if(ef==='Resurection')utility+=t.cards.filter(z=>z.hp<=0).reduce((n,z)=>Math.max(n,z.maxHp*Math.max(0,v)/100*.8),0)*prob;
     else if(ef==='SetHPInPercent')utility+=Math.max(0,...friends.map(z=>z.maxHp*v/100-z.hp),...enemies.filter(z=>hostile(c,z)).map(z=>z.hp-z.maxHp*v/100))*.8*prob;
     else if(ef==='StealOppHPMax')utility+=enemies.length*Math.abs(v)*.8*prob;
     else if(ef==='StealElement'&&e)utility+=Math.min(Math.max(0,v),enemy.bonus[e]||0)*.1*(futurePower(e)+futurePower(e,enemy))*.6*prob;
     else utility+=1*prob; // do not suppress unfamiliar but executable actions
    }
    if(a.freeze&&(!a.choice||a.freezeBranches?.[branch-1]))utility+=(foe?[foe]:legal).reduce((n,z)=>n+(hostile(c,z)&&!z.frozen?Math.min(140,risk(z))*.65:0),0)/(a.board?1:Math.max(1,foe?1:legal.length));
    if(a.taunt&&!c.taunt)utility+=friends.filter(z=>z!==c).reduce((n,z)=>Math.max(n,risk(z)),0)*.35*Math.min(1,c.hp/c.maxHp+.2);
    if(hasDamage&&damage>0){utility+=Math.min(c.maxHp-c.hp,damage*Math.max(val(c,'Life Steal')/100,a.castVamp))*healingWeight(c);utility-=damage*val(c,'ContreCoup')/100;}
    if(a.cost){utility-=a.cost.element==='hp'?a.cost.value*healingWeight(c):a.cost.value*.1*futurePower(a.cost.element)*.6;}
    const score=utility*hitChance*(1+Math.min(.8,a.echo||0));plans.push({c,a,foe,friend,branch,score:Number.isFinite(score)?score:-1e9,damage,healValue});
   }
  }
  return plans.sort((x,y)=>y.score-x.score||((x.foe?.pos??0)-(y.foe?.pos??0))||((x.friend?.pos??0)-(y.friend?.pos??0))||((x.branch??0)-(y.branch??0)))[0]||{c,a,score:-1e9};
 }
 function limitReached(kind,c,a,count){castLimitReached=true;castLimitDetail={kind,round,activeSide,turn:activeSide===null?null:teams[activeSide].turn,count,limit:B4_MAX_CASTS,card:c?.p.id||null,cardSide:c?.side??null,ability:a?.name||null,ready:teams.flatMap(t=>live(t).flatMap(z=>z.abilities.filter(sk=>sk.next<=t.turn&&sk.remaining>0&&!z.frozen&&pay(z,sk)).map(sk=>({card:z.p.id,side:z.side,position:z.pos,ability:sk.name,next:sk.next,turn:t.turn,cd:sk.cd,used:sk.used,remaining:Number.isFinite(sk.remaining)?sk.remaining:null,echo:sk.echo,passives:z.passives.map(p=>p.id)}))))};log({type:'cast-limit',...castLimitDetail});}
 function flushReactions(){while(reactions.length){const job=reactions.shift(),{c,z,kind}=job;if(c.hp<=0||!z||z.hp<=0)continue;log({type:'reaction',card:c.p.id,target:z.p.id,targetSide:z.side,ability:kind});for(const a of [...c.abilities]){if(c.hp<=0||z.hp<=0)break;if(++reactionCount>B4_MAX_CASTS){limitReached('reaction',c,a,reactionCount-1);reactions=[];return;}cast(c,a,job);}}}
 function expandedShop(t){
  for(const c of live(t))c.slots=Math.max(0,3-c.abilities.length-c.passives.length);
  const friends=live(t),enemy=teams[1-t.i],enemies=live(enemy),horizon=Math.max(1,Math.min(8,Math.ceil(live(t).reduce((n,c)=>n+c.hp,0)/Math.max(1,live(enemy).reduce((n,c)=>n+Math.max(10,threat(c)),0))),maxRounds-round+1)),bans=list(opts.shopBans),power=(c,element=null,heals=false)=>c.abilities.reduce((n,a)=>n+(a.remaining<=0?0:a.actions.filter(x=>(heals?x.kind==='heal':x.kind==='damage'&&!['DamageCasterSpamton','DamageOpponentHPMAX'].includes(x.effect))&&(!element||(x.effect==='DamageWithCardElement'?c.element:x.element)===element)).reduce((m,x)=>m+Math.max(0,(x.min+x.max)/2+c.base+a.base)*(1+.1*(t.bonus[x.element]||0))*(a.board||x.effect==='DamageAll'?Math.min(3,enemies.length):1)/a.cd,0)),0),
  teamPower=friends.reduce((n,c)=>n+power(c)+power(c,null,true)*.5,0),jackpots=friends.flatMap(c=>c.abilities).filter(a=>a.remaining>0&&a.actions.some(x=>x.effect==='DamageCasterSpamton')),bankWeight=jackpots.length?Math.min(3,jackpots.reduce((n,a)=>n+Math.min(a.remaining,horizon/a.cd),0)):.25,
  danger=Math.max(10,enemies.reduce((n,z)=>n+Math.max(0,threat(z)),0)/Math.max(1,friends.length)),survival=c=>Math.max(.25,Math.min(1,c.hp/Math.max(1,danger*horizon*.6))),elementPower=e=>friends.reduce((n,c)=>n+power(c,e)/Math.max(1,1+.1*(t.bonus[e]||0)),0);
  function benefit(x,c,existing=false){const f=x.family,v=x.value,p=power(c),h=power(c,null,true),s=survival(c),incoming=Math.min(c.hp,danger*horizon),old=existing?0:val(c,f),delta=Math.max(0,v-old),weighted=s*horizon;
   if(Object.hasOwn(heartMap,f.slice(5))&&f.startsWith('Coeur'))return elementPower(heartMap[f.slice(5)])*.1*v*weighted*(horizon+1)/2;
   if(f==='Spamland')return v*Math.max(0,horizon-1)*s*bankWeight;
   if(f==='Lucky'){const shops=Math.floor(horizon/2);return shops>0?v*s*shops*(shops+1)*2:0;}
   if(f==='Berserk')return teamPower*v/100*weighted;
   if(f==='CoeurResistance')return friends.length*Math.min(v*horizon,50)*danger*horizon/200*s;
   if(f==='CoeurVital')return v*weighted*.5;
   if(f==='Primitive heal')return Math.min(c.maxHp*delta/100,danger)*weighted;
   if(f==='Shield'||f==='Reflect')return incoming*delta/100*.7;
   if(f==='Phoenix')return !existing&&has(c,f)?0:(1-s)*c.maxHp*v/100;
   if(f==='Tenacite')return !existing&&has(c,f)?0:(1-s)*Math.min(c.maxHp,100);
   if(f==='Aoe')return enemies.length>1?(p+h*.6)*delta/100*weighted:0;
   if(f==='Life Steal')return Math.min(danger,p*delta/100)*weighted;
   if(f==='Poison')return p>0?Math.min(3,horizon)*delta/100*(enemies.reduce((n,z)=>n+z.maxHp,0)/Math.max(1,enemies.length))*weighted:0;
   if(f==='Erosion')return p*delta/100*weighted*.45;
   if(f==='PunchingBag')return elementPower(c.element)*v*.1*weighted;
   if(f==='Cimetiere')return teamPower*v*.1*Math.max(0,Math.min(3,(1-s)*friends.length+1))*horizon*.5;
   if(f==='Bomba')return !existing&&has(c,f)?0:(1-s)*(100+50*(round+2));
   if(!existing&&has(c,f))return 0;
   if(f==='Brut')return p*weighted*.30;
   if(f==='Multiplicator')return p*weighted*.30;
   if(f==='Mimetisme')return teamPower*weighted*.12;
   if(f==='Taunt')return s*danger*horizon*.25;
   if(f==='Vengeur'||f==='Reset')return p*weighted*.35;
   if(f==='Immunity')return danger*weighted*.20;
   if(f==='Frozen'||f==='Eternity'||f==='Disparition')return p>0?danger*weighted*.4:0;
   if(f==='Temporality')return h>0?teamPower*weighted*.3:0;
   return 0;
  }
  const casino=friends.some(c=>isTalent(c,'ShopCasino')),refund=()=>!t.shopRefundUsed&&friends.some(c=>isTalent(c,'ShopRefund'));function candidates(offers,budget=t.spamtons){const result=[];for(const x of offers){if(x.cost>budget)continue;for(const c of friends){let replace=null,loss=0;
     if(c.slots<=0){const losses=[...c.passives.map((p,i)=>({kind:'passive',i,loss:benefit({...p,family:p.id.replace(/_[CREL]$|_SHOP$/,'')},c,true)})),...c.abilities.map((a,i)=>({kind:'ability',i,loss:a.remaining<=0?0:Math.max(0,a.actions.reduce((n,y)=>n+(y.effect==='DamageCasterSpamton'?t.spamtons*bankWeight:y.kind==='damage'||y.kind==='heal'?Math.max(0,(y.min+y.max)/2)*(1+.1*(t.bonus[y.element]||0)):y.effect.startsWith('AddAllPlayerAttack')?teamPower*.3:40),0))*horizon/a.cd}))];replace=losses.sort((a,b)=>a.loss-b.loss)[0];if(!replace)continue;loss=replace.loss;}
     const gain=benefit(x,c),score=gain-loss-(refund()?0:x.cost)*bankWeight-10*bankWeight;if(score>0)result.push({x,c,replace,score});}}
   return result.sort((a,b)=>b.score-a.score||a.x.cost-b.x.cost||a.c.pos-b.c.pos);
  }
  // At most four rerolls for runtime safety; decision uses reachable rarities and post-reroll budget, not future RNG.
  for(let attempt=0;attempt<=4;attempt++){
   const offers=b4ShopOffers(t.luck,rng,bans),best=candidates(offers)[0],cost=b4ShopRerollCost(attempt,casino);
   let expected=0;const available=B4_SHOP_TOX.filter(x=>!bans.includes(x.family));
   if(attempt<4&&(cost===0||t.spamtons>=cost)&&horizon>=2){const weights=b4ShopWeights(t.luck),reachable=available.filter(x=>weights[x.rarity]>0),scores=new Map();for(const y of candidates(reachable,t.spamtons-cost))if(!scores.has(y.x.id))scores.set(y.x.id,y.score);expected=b4ShopExpected(t.luck,available,scores)-cost*bankWeight;}
   log({type:'shop-offers',side:t.i,luck:t.luck,bank:t.spamtons,attempt,offers:offers.map(x=>({id:x.id,cost:x.cost,value:x.value})),bestScore:best?.score??0,rerollExpected:expected,rerollCost:cost});
   if(attempt<4&&(cost===0||t.spamtons>=cost)&&expected>Math.max(0,best?.score??0)){t.spamtons-=cost;t.spent+=cost;t.rerolls++;log({type:'reroll',side:t.i,cost,attempt:attempt+1});continue;}
   if(best){const {x,c,replace,score}=best,rebate=refund()?x.cost:0;if(replace)c[replace.kind==='passive'?'passives':'abilities'].splice(replace.i,1);else c.slots--;c.passives.push({id:x.id,value:x.value,originalId:null});t.spamtons-=x.cost;t.spent+=x.cost-rebate;t.buys++;if(rebate){t.shopRefundUsed=true;bank(t,rebate);log({type:'shop-refund',side:t.i,value:rebate});}if(c.frozen)shatter(c,null,0);log({type:'shop',side:t.i,card:c.p.id,kind:x.family,id:x.id,value:x.value,cost:x.cost,netCost:x.cost-rebate,score,replaced:replace?.kind??null});return;}
   bank(t,10);t.skips++;log({type:'skip',side:t.i,value:10,reason:'No positive net value'});return;
  }
 }
 function shop(t){if(opts.shop==='expanded')return expandedShop(t);const eligible=live(t).filter(c=>c.slots>0);if(!eligible.length){bank(t,10);return;}
  const families=[...ELS.map(e=>({kind:'heart',element:e})),{kind:'berserk'},{kind:'aoe'}],offers=[];
  for(let i=0;i<3;i++){const f=pick(families),rar=simRarity(t.turn,rng),v=SIM_TOX[f.kind].values[rar],cost=SIM_TOX[f.kind].prices[rar];if(cost>t.spamtons)continue;for(const c of eligible){const power=live(t).reduce((s,z)=>s+z.abilities.reduce((a,b)=>a+b.actions.filter(x=>x.kind==='damage'&&(!f.element||x.element===f.element)).reduce((n,x)=>n+(x.min+x.max)/2/b.cd,0),0),0);if(power>0)offers.push({...f,v,cost,c,value:power*v/Math.max(1,cost)});}}
  const x=offers.sort((a,b)=>b.value-a.value||a.cost-b.cost)[0];if(!x){bank(t,10);log({type:'skip'});return;}
  t.spamtons-=x.cost;t.spent+=x.cost;t.buys++;x.c.slots--;const id=x.kind==='heart'?'Coeur'+Object.keys(heartMap).find(k=>heartMap[k]===x.element)+'_SHOP':x.kind==='berserk'?'Berserk_SHOP':'Aoe_SHOP';x.c.passives.push({id,value:x.v});if(x.c.frozen)shatter(x.c,null,0);log({type:'shop',card:x.c.p.id,kind:x.kind,element:x.element,value:x.v,cost:x.cost});
 }
 function record(i){if(opts.trace)trace.push({round,side:i,events:events.splice(0),hp:teams.map(t=>t.cards.reduce((s,c)=>s+c.hp,0)),alive:teams.map(t=>live(t).length),damage:teams.map(t=>t.damage),heal:teams.map(t=>t.heal),casts:teams.map(t=>t.casts),hits:teams.map(t=>t.hits),spamtons:teams.map(t=>t.spamtons),overtime:teams.map(t=>t.overtimeLoss),boards:teams.map(t=>({luck:t.luck,bonus:{...t.bonus},cards:t.cards.map(c=>({id:c.p.id,hp:c.hp,maxHp:c.maxHp,element:c.element,income:c.income,crit:c.crit,precision:c.precision,res:{...c.res},taunt:c.taunt,frozen:!!c.frozen,poison:c.poisonTurns,passives:c.passives.map(p=>p.id),cooldowns:c.abilities.map(a=>({name:a.name,remaining:Math.max(0,a.next-t.turn),uses:Number.isFinite(a.remaining)?a.remaining:null}))}))}))});}
 function result(){const aa=live(teams[0]).length,bb=live(teams[1]).length;if(!aa&&!bb){draw=true;return true;}if(!aa||!bb){winner=aa?0:1;return true;}return false;}
 for(const i of [first,1-first]){activeSide=i;for(const c of live(teams[i]))if(isTalent(c,'Anticipation')){const z=target(c,null,true);if(z)reactions.push({c,z,kind:'anticipation'});}if(reactions.length){flushReactions();record(i);}if(result()||castLimitReached)break;}
 outer:for(round=1;winner===null&&!draw&&!castLimitReached&&round<=maxRounds;round++)for(const i of [first,1-first]){
  const t=teams[i],enemy=teams[1-i];activeSide=i;reactionCount=0;t.turn++;for(const z of live(enemy))z.shieldUsed=false;
  if(round>=20){for(const c of live(t)){const n=hit(null,c,c.maxHp*(.1+.05*(round-20)),{raw:true});t.overtimeLoss+=n;}if(result()){record(i);break outer;}}
  for(const c of live(t))if(c.poisonTurns>0){hit(c.poisonSource,c,c.poisonHp*c.poison/100,{raw:true,react:false});c.poisonTurns--;}
  if(result()){record(i);break outer;}
  for(const c of live(t)){if(!c.eventUsed&&((isTalent(c,'Bombe-8')&&t.turn===8)||(isTalent(c,'Immunite-6')&&t.turn===6))){c.eventUsed=true;const id=isTalent(c,'Bombe-8')?'Bomba_E':'Immunity_E',item=byPassive.get(id);if(item)applySlot(c,'passive',{...item,originalId:null});else log({type:'unmodelled',card:c.p.id,ability:id});}if(!c.eventUsed&&isTalent(c,'Jugement-6')&&t.turn===6){c.eventUsed=true;const skill=pick(list(opts.abilityPool));if(skill)applySlot(c,'ability',{...skill,actions:skill.actions.map(x=>({...x})),next:t.turn,remaining:skill.uses,used:0,base:0});else log({type:'unmodelled',card:c.p.id,ability:'Jugement-6'});}if(!c.eventUsed&&isTalent(c,'Souffle-8')&&t.turn===8){c.eventUsed=true;if(c.p.version==='1.32')applySlot(c,'ability',{id:'Souffle elementaire',name:'Elementaratem',txt:'Verursacht 30 Schaden in seinem Element',actions:[{effect:'DamageWithCardElement',kind:'damage',min:30,max:30,element:null,chain:0}],choice:false,board:false,cd:1,initial:1,uses:Infinity,remaining:Infinity,used:0,base:0,precision:100,crit:1,mult:2,echo:0,reset:0,cost:null,castVamp:0,taunt:0,freeze:false,priority:1,next:t.turn});else log({type:'unmodelled',card:c.p.id,ability:'Elementaratem'});}if(!c.eventUsed&&isTalent(c,'TRevitalisation')&&t.turn<=20&&c.hp<=c.maxHp*.5){c.eventUsed=true;heal(c,c,c.maxHp);log({type:'talent',card:c.p.id,ability:'TRevitalisation'});}if(isTalent(c,'Fortune'))c.income=Math.max(0,c.income+talentValue(c,'AddSpamtonGenerationCaster'));if(isTalent(c,'Focus')&&rng()<.25)c.taunt=Math.max(c.taunt,1);if(isTalent(c,'SursautVital')&&c.hp<c.maxHp*.1)heal(c,c,c.maxHp);if(t.turn===1&&isTalent(c,'Longueur')){const z=pick(live(enemy));if(hostile(c,z))cool(z,talentValue(c,'AddCooldown'));}if(t.turn===1&&isTalent(c,'Reducteur')){const z=pick(live(t));if(z)cool(z,talentValue(c,'AddCooldown'));}}
  t.luck+=1+live(t).reduce((n,c)=>n+sum(c,'Lucky'),0);bank(t,round+live(t).reduce((n,c)=>n+c.income+sum(c,'Spamland'),0));
  for(const c of live(t)){if(c.p.talent.life8&&t.turn===8){c.hp*=2;c.maxHp*=2;}grow(c,sum(c,'CoeurVital'));if(val(c,'Primitive heal'))heal(c,c,c.maxHp*val(c,'Primitive heal')/100);for(const e of ELS){const k=Object.keys(heartMap).find(k=>heartMap[k]===e);bonus(t,e,sum(c,'Coeur'+k));for(const z of live(t))changeRes(z,e,sum(c,'CoeurResistance'));}for(const z of live(t)){z.crit+=c.p.talent.perTurnCrit;z.precision+=c.p.talent.perTurnPrecision;if(isTalent(c,'Incisif')){z.crit+=talentValue(c,'AddOppCardCriticChance');z.precision-=talentValue(c,'AddOppCardMiss');}}if(isTalent(c,'BouleDeCrit'))c.crit+=talentValue(c,'AddCardCriticChance');if(isTalent(c,'Affaiblissement'))for(const z of live(enemy))if(hostile(c,z))for(const e of ELS)changeRes(z,e,talentValue(c,'AddOppCardResistance'));}
  if(opts.shop&&t.turn%2===0)shop(t);if(result()){record(i);break outer;}
  const adaptive=opts.policy?.[i]==='adaptive';
  const eligible=()=>{const ready=live(t).flatMap(c=>c.abilities.map(a=>({c,a}))).filter(({c,a})=>!c.frozen&&a.next<=t.turn&&a.remaining>0&&pay(c,a)&&transferReady(c,a)&&!(a.actions.length&&a.actions.every(x=>x.kind==='heal')&&!a.taunt&&!has(c,'Frozen')&&live(t).every(z=>z.hp===z.maxHp&&!z.frozen)));return adaptive?ready.map(({c,a})=>adaptivePlan(c,a)).filter(p=>p.score>0||(!b4TransferAbility(p.a)&&!p.a.cost&&!p.a.actions.every(x=>x.kind==='heal'||['Resurection','ResetSpamton','SetHPInPercent','StealElement'].includes(x.effect)))).sort((x,y)=>y.score-x.score||x.a.priority-y.a.priority||x.c.pos-y.c.pos):ready.sort((x,y)=>x.a.priority-y.a.priority||x.c.pos-y.c.pos);};
  let count=0;while(true){const next=eligible()[0];if(!next)break;if(count++>=B4_MAX_CASTS){limitReached('normal',next.c,next.a,count-1);record(i);break outer;}if(adaptive){log({type:'plan',card:next.c.p.id,ability:next.a.name,target:next.foe?.p.id,targetSide:next.foe?.side,ally:next.friend?.p.id,branch:next.branch,score:next.score,expectedDamage:next.damage,expectedHealUtility:next.healValue});}if(!cast(next.c,next.a,null,adaptive?next:null))throw Error('Aktionsplanung inkonsistent');flushReactions();if(castLimitReached){record(i);break outer;}if(result()){record(i);break outer;}}
  for(const board of teams)for(const c of board.cards)if(c.frozen&&c.frozen.side===i&&c.frozen.turn<=t.turn)c.frozen=0;for(const c of enemy.cards)c.taunt=Math.max(0,c.taunt-1);record(i);
 }
 return {winner,draw,castLimitReached,castLimitDetail,unmodelled,seed:opts.seed,rounds:Math.min(round,maxRounds),first,trace,teams:teams.map(t=>({damage:t.damage,heal:t.heal,casts:t.casts,hits:t.hits,spamtons:t.spamtons,spent:t.spent,buys:t.buys,rerolls:t.rerolls,skips:t.skips,luck:t.luck,overtimeLoss:t.overtimeLoss,cards:t.cards.map(c=>({id:c.p.id,slot:c.p.slot,hp:c.hp,maxHp:c.maxHp,damage:c.damage,heal:c.heal,kills:c.kills}))}))};
}

// Validation measures internal consistency and sensitivity, not agreement with the game server.
function b4ValidationIssues(f,rounds){
 const errors=[];if(![null,0,1].includes(f.winner))errors.push('invalid-winner');
 if(!Number.isInteger(f.rounds)||f.rounds<0||f.rounds>rounds)errors.push('invalid-rounds');
 if((f.draw||f.castLimitReached)&&f.winner!==null)errors.push('open-with-winner');
 if(f.teams?.length!==2)return [...errors,'invalid-teams'];
 for(const t of f.teams){for(const k of ['damage','heal','casts','hits','spent','buys','rerolls','skips','luck','overtimeLoss'])if(!Number.isFinite(t[k])||t[k]<0)errors.push('invalid-team-'+k);
  if(!Number.isFinite(t.spamtons))errors.push('invalid-bank'); // debt can legitimately be negative
  if(t.cards?.length!==4){errors.push('invalid-cards');continue;}
  for(const c of t.cards){if(!Number.isFinite(c.hp)||!Number.isFinite(c.maxHp)||c.hp<0||c.maxHp<=0||c.hp>c.maxHp+1e-8)errors.push('invalid-hp');for(const k of ['damage','heal','kills'])if(!Number.isFinite(c[k])||c[k]<0)errors.push('invalid-card-'+k);}
  if(Math.abs(t.damage-t.cards.reduce((n,c)=>n+c.damage,0))>1e-6)errors.push('damage-accounting');
  if(Math.abs(t.heal-t.cards.reduce((n,c)=>n+c.heal,0))>1e-6)errors.push('heal-accounting');
 }
 const alive=f.teams.map(t=>t.cards.some(c=>c.hp>0));if(f.winner!==null&&(!alive[f.winner]||alive[1-f.winner]))errors.push('winner-alive-mismatch');if(f.draw&&alive.some(Boolean))errors.push('draw-alive-mismatch');return [...new Set(errors)];
}
function b4ValidationScenarios(opts,version){
 const base={terrain:opts.terrain||'',shopBans:list(opts.shopBans)},rows=[
  {id:'adaptive-off',label:'Adaptiv / ohne Tox',policy:['adaptive','adaptive'],shop:false},
  {id:'focus-off',label:'Fokus / ohne Tox',policy:['focus','focus'],shop:false},
  {id:'selected',label:'Gewählte Strategien / Shop',policy:[...opts.policy],shop:opts.shop},
  {id:'adaptive-partial',label:'Adaptiv / Tox-Teilmodell',policy:['adaptive','adaptive'],shop:true}];
 if(version==='1.32')rows.push({id:'adaptive-expanded',label:'Adaptiv / erweiterter Tox-Shop',policy:['adaptive','adaptive'],shop:'expanded'});
 const seen=new Set();return rows.map(r=>({...base,...r,shopBans:r.shop==='expanded'?base.shopBans:[]})).filter(r=>{const k=JSON.stringify([r.policy,r.shop,r.shopBans]);if(seen.has(k))return false;seen.add(k);return true;});
}
function b4ValidationSummary(rows){
 const n=rows.length,pairs=n/2,w=rows.filter(x=>x.winner===0).length,l=rows.filter(x=>x.winner===1).length,open=n-w-l,rate=w/n;
 // Each seed pair is the independent bounded observation; not each individual battle.
 // Hoeffding 95% interval is conservative and remains nonzero at 0% / 100%.
 const margin=Math.sqrt(Math.log(40)/(2*pairs)),byStart=[0,1].map(first=>{const xs=rows.filter(x=>x.first===first);return {n:xs.length,w:xs.filter(x=>x.winner===0).length,l:xs.filter(x=>x.winner===1).length,open:xs.filter(x=>x.winner===null).length};});
 const blocks=[...new Set(rows.map(x=>x.block))].map(block=>{const xs=rows.filter(x=>x.block===block);return {block,n:xs.length,w:xs.filter(x=>x.winner===0).length,l:xs.filter(x=>x.winner===1).length,open:xs.filter(x=>x.winner===null).length};});
 return {n,pairs,w,l,open,draw:rows.filter(x=>x.draw).length,castLimits:rows.filter(x=>x.castLimitReached).length,rate,interval:[Math.max(0,rate-margin),Math.min(1,rate+margin)],startDelta:byStart[0].w/byStart[0].n-byStart[1].w/byStart[1].n,byStart,blocks,seedSpread:Math.max(...blocks.map(x=>x.w/x.n))-Math.min(...blocks.map(x=>x.w/x.n)),avgRounds:rows.reduce((n,x)=>n+x.rounds,0)/n,overtime:rows.filter(x=>x.rounds>=20).length/n,zeroDamage:rows.filter(x=>x.zeroDamage).length,invalid:rows.filter(x=>x.issues.length).length,unmodelled:rows.filter(x=>x.unmodelled.length).length};
}
async function b4Validate(a,b,opts,onProgress=()=>{},cancel=()=>false){
 const perBlock=Number(opts.perBlock||40);if(!Number.isInteger(perBlock)||perBlock<2||perBlock>200||perBlock%2)throw Error('Gerade Anzahl von 2 bis 200 Kämpfen pro Seed-Block erforderlich.');
 const scenarios=b4ValidationScenarios(opts,opts.version),master=simRng(opts.seed),blocks=Array.from({length:3},()=>Array.from({length:perBlock/2},()=>Math.floor(master()*4294967296))),total=scenarios.length*3*perBlock;
 let done=0;const report=[];
 for(const scenario of scenarios){const rows=[],checks=[];for(let block=0;block<blocks.length;block++)for(const [pair,seed] of blocks[block].entries())for(const first of [0,1]){
  if(cancel())throw Error('Validierung abgebrochen.');
  const settings={...opts,...scenario,seed,first,trace:false},f=b4Fight(a,b,settings),issues=b4ValidationIssues(f,opts.rounds);
  const row={block,pair,seed,first,winner:f.winner,rounds:f.rounds,draw:f.draw,castLimitReached:f.castLimitReached,castLimitDetail:f.castLimitDetail,zeroDamage:f.teams.every(t=>t.damage===0),issues,unmodelled:f.unmodelled||[]};rows.push(row);
  if(pair===0&&first===0){const repeat=b4Fight(a,b,settings),swap=b4Fight(b,a,{...settings,first:1,policy:[...scenario.policy].reverse()});checks.push({block,seed,deterministic:JSON.stringify(f)===JSON.stringify(repeat),swapWinner:swap.winner===(f.winner===null?null:1-f.winner),swapState:JSON.stringify(f.teams)===JSON.stringify([...swap.teams].reverse()),swapIssues:b4ValidationIssues(swap,opts.rounds)});}
  done++;if(done%10===0||done===total){onProgress(done,total);await new Promise(r=>setTimeout(r,0));}
 }report.push({scenario,summary:b4ValidationSummary(rows),checks,rows});}
 return {schema:'spamdesk-validation-v1',model:B4_VERSION,validator:B4_VALIDATION_VERSION,catalog:opts.version,seed:opts.seed,perBlock,total,extraDiagnosticFights:scenarios.length*6,report};
}
// Battle optimizer: bounded, two-stage search, fixed references, independent final seeds.
const B4_OPT_VERSION='4.7',B4_OPT_SHORTLIST=24,B4_OPT_FINALISTS=8,B4_OPT_MAX_SAVED=8,B4_OPT_BEAM=48,B4_OPT_EXACT_LIMIT=30000,B4_OPT_GENERATIONS=3,B4_OPT_CHILDREN=12;
const B4_OPT_PRESETS=Object.freeze({quick:Object.freeze({label:'Schnell',refs:5,shortlist:16,beam:32,generations:1,children:8,screen:6,refine:18,refineCandidates:12,final:24,finalists:6}),standard:Object.freeze({label:'Standard',refs:8,shortlist:24,beam:48,generations:3,children:12,screen:8,refine:24,refineCandidates:16,final:40,finalists:8}),intensive:Object.freeze({label:'Intensiv',refs:12,shortlist:32,beam:72,generations:6,children:16,screen:12,refine:36,refineCandidates:24,final:60,finalists:12})});
const B4_OPT_ARCHIVE_CAP=8,B4_OPT_ARCHIVE_KEY='spam.desk.v04.optimizerChampions';
function b4OptBudget(key='standard',ranked=false){const p=B4_OPT_PRESETS[key];if(!p)throw Error('Ungültige Suchintensität.');const tournamentFights=p.finalists*(p.finalists-1)*p.final;return {...p,key,tournament:p.final,tournamentFights,maxFights:p.refs*((ranked?1:2)*((p.shortlist+B4_OPT_MAX_SAVED+B4_OPT_ARCHIVE_CAP+p.generations*p.children)*p.screen+p.refineCandidates*(p.refine-p.screen))+2*p.finalists*p.final)+tournamentFights};}
function b4OptOrder(p){const x=[...p].sort((a,b)=>b.effHp-a.effHp||a.id.localeCompare(b.id));return [x[2],x[0],x[1],x[3]].map(k=>({id:k.id,slot:k.slot??k.talent??0}));}
function b4OptKey(p){return p.map(k=>k.id+':'+(k.slot??k.talent??0)).sort().join('|');}
const B4_META_KEY='spam.desk.v04.metaSnapshot';
function b4ManualSnapshot(raw,by,version){
 const str=(v,max)=>typeof v==='string'&&v.trim().length>0&&v.length<=max;
 if(raw?.schema!=='spamdesk-benchmark-v1'||raw.patch!==version||!str(raw.source,100)||!Array.isArray(raw.decks)||raw.decks.length<3||raw.decks.length>12)throw Error('Benchmark: exakter Katalogpatch, Bezeichnung und 3–12 eigene Testdecks erforderlich.');
 const seen=new Set(),rows=raw.decks.map((d,i)=>{
  if(!d||!str(d.name,100)||!Array.isArray(d.cards)||d.cards.length!==4||new Set(d.cards.map(k=>k?.id)).size!==4)throw Error('Benchmark: ungültiges Deck '+(i+1)+'.');
  const cards=d.cards.map(k=>{if(!k||!by.has(k.id)||!Number.isInteger(k.slot)||k.slot<0||k.slot>3||k.slot!==0&&!list(by.get(k.id).talents).some(t=>t.slot===k.slot))throw Error('Benchmark: unbekannte Karte oder Talent in Deck '+(i+1)+'.');return {id:k.id,slot:k.slot};});
  const key=cards.map(k=>k.id+':'+k.slot).sort().join('|');if(seen.has(key))throw Error('Benchmark: doppelte Deckvariante.');seen.add(key);
  return {name:d.name,cards,orderKnown:false};
 });
 return {schema:raw.schema,patch:version,source:raw.source,mode:'Benchmark',decks:rows,assumptions:'Manuell gewählte Testvarianten; Talente und Reihenfolge sind Modellannahmen, keine beobachteten Ranked-Daten.'};
}
function b4MetaSnapshot(raw,by,version,now=Date.now()){
 if(raw?.schema==='spamdesk-benchmark-v1')return b4ManualSnapshot(raw,by,version);
 const str=(v,max)=>typeof v==='string'&&v.trim().length>0&&v.length<=max,day=v=>typeof v==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(v)&&Number.isFinite(Date.parse(v))&&new Date(Date.parse(v)).toISOString().slice(0,10)===v;
 if(raw?.schema!=='spamdesk-meta-v1'||raw.permissionConfirmed!==true||raw.mode!=='Ranked'||raw.patch!==version||!str(raw.source,100)||!str(raw.rankScope,120)||!day(raw.from)||!day(raw.to)||raw.from>raw.to||Date.parse(raw.to)>now||now-Date.parse(raw.to)>15*86400000||!Number.isSafeInteger(raw.totalAppearances)||raw.totalAppearances<1||!Array.isArray(raw.decks)||raw.decks.length<3||raw.decks.length>1000)throw Error('Meta-Import: Schema, Freigabe, Ranked, exakter Patch, Rangbereich, aktuelle Datumsgrenzen (bis 14 Kalendertage alt), Gesamt-Deckauftritte und 3–1000 Deckvarianten erforderlich.');
 if(typeof raw.sourceUrl!=='string'||!/^https:\/\/[^\s]+$/.test(raw.sourceUrl)||raw.sourceUrl.length>500)throw Error('Meta-Import: HTTPS-Quellenlink erforderlich.');
 const rows=[],seen=new Set();let sum=0;for(const [i,d] of raw.decks.entries()){
  if(!d||!str(d.name,100)||!Number.isSafeInteger(d.appearances)||d.appearances<1||typeof d.orderKnown!=='boolean'||!Array.isArray(d.cards)||d.cards.length!==4||new Set(d.cards.map(k=>k?.id)).size!==4)throw Error('Meta-Import: ungültiges Deck '+(i+1)+'.');
  let cards=d.cards.map(k=>{if(!k||!by.has(k.id)||!Object.prototype.hasOwnProperty.call(k,'slot')||k.slot!==null&&(!Number.isInteger(k.slot)||k.slot<0||k.slot>3||k.slot!==0&&!list(by.get(k.id).talents).some(t=>t.slot===k.slot)))throw Error('Meta-Import: unbekannte Karte / Talent in Deck '+(i+1)+'.');return {id:k.id,slot:k.slot};});
  if(!d.orderKnown)cards=cards.slice().sort((a,b)=>a.id.localeCompare(b.id));const key=cards.map(k=>k.id+':'+String(k.slot)).join('|');if(seen.has(key))throw Error('Meta-Import: doppelte Deckvariante '+(i+1)+'. Auftritte vor Import zusammenführen.');seen.add(key);sum+=d.appearances;
  if(!Number.isSafeInteger(sum)||sum>raw.totalAppearances)throw Error('Meta-Import: Auftritte übersteigen Gesamtzahl.');
  rows.push({name:d.name,appearances:d.appearances,orderKnown:d.orderKnown,cards});
 }
 rows.sort((a,b)=>b.appearances-a.appearances||a.cards.map(k=>k.id+':'+k.slot).join('|').localeCompare(b.cards.map(k=>k.id+':'+k.slot).join('|')));
 return {schema:raw.schema,permissionConfirmed:true,mode:'Ranked',patch:version,source:raw.source,sourceUrl:raw.sourceUrl,rankScope:raw.rankScope,from:raw.from,to:raw.to,totalAppearances:raw.totalAppearances,importedAppearances:sum,decks:rows};
}
function b4MetaRefs(snapshot,by,version,maxRefs){
 if(snapshot.schema==='spamdesk-benchmark-v1'){
  const refs=[],skipped=[];
  for(const [i,d] of snapshot.decks.entries()){
   if(refs.length>=maxRefs)break;
   try{const compiled=b4CompileDeck(d.cards,by,version);if(!compiled.some(c=>c.abilities.some(a=>a.actions.some(x=>x.kind==='damage'))))throw Error('Kein modellierbarer Angriff.');refs.push({name:'Benchmark #'+(i+1)+' · '+d.name,source:'meta',cards:d.cards,compiled,orderKnown:false,unknownTalentSlots:0,assumedTalents:true,assumedOrder:true});}catch(e){skipped.push({name:d.name,reason:e.message});}
  }
  if(refs.length<3)throw Error('Mindestens drei modellierbare Benchmark-Decks erforderlich.');
  for(const r of refs)r.weight=1/refs.length;
  const {decks,...metadata}=snapshot;
  return {refs,meta:{...metadata,selectedDecks:refs.length,importedDecks:decks.length,coverage:null,skipped,weighting:'equal_weight_manual_benchmark',score:'70% equal-weight mean across both shop scenarios + 30% worst unweighted cell',verifiedByProvider:false}};
 }
 const refs=[],skipped=[];for(const [i,d] of snapshot.decks.entries()){if(refs.length>=maxRefs)break;const cards=d.cards.map(k=>({id:k.id,slot:k.slot??0}));try{const compiled=b4CompileDeck(cards,by,version);if(!compiled.some(c=>c.abilities.some(a=>a.actions.some(x=>x.kind==='damage'))))throw Error('Kein modellierbarer Angriff.');refs.push({name:'Meta #'+(i+1)+' · '+d.name,source:'meta',appearances:d.appearances,weight:d.appearances,orderKnown:d.orderKnown,unknownTalentSlots:d.cards.filter(k=>k.slot===null).length,cards,compiled});}catch(e){skipped.push({name:d.name,appearances:d.appearances,reason:e.message});}}
 if(refs.length<3)throw Error('Mindestens drei modellierbare Meta-Decks erforderlich. Kein synthetischer Ersatz im Meta-Modus.');
 const included=refs.reduce((n,r)=>n+r.appearances,0);for(const r of refs)r.weight=r.appearances/included;
 const {decks,...metadata}=snapshot;return {refs,meta:{...metadata,selectedAppearances:included,coverage:included/snapshot.totalAppearances,selectedDecks:refs.length,importedDecks:decks.length,unknownTalentDecks:refs.filter(r=>r.unknownTalentSlots>0).length,unknownOrderDecks:refs.filter(r=>!r.orderKnown).length,skipped,weighting:'relative_frequency_of_selected_deck_appearances',score:'70% frequency-weighted mean across both shop scenarios + 30% worst unweighted cell',verifiedByProvider:false}};
}
function b4PoolRouting(pool,count,intensity){
 if(pool!=='meta')return null;
 const minimum=count>8?'intensive':count>5?'standard':'quick';
 const levels=['quick','standard','intensive'];
 return {model:'b4opt',intensity:levels.indexOf(intensity)>=levels.indexOf(minimum)?intensity:minimum};
}
function renderB4Meta(c,onSelect=()=>{}){
 const panel=infoBlock('Meta-Gegnerpool · Ranked-Daten oder manueller Benchmark'),input=el('input'),select=el('select'),status=el('p'),preview=el('div'),template=el('button','Leere Meta-JSON-Vorlage'),mapping=el('button','Karten- und Talent-IDs exportieren'),clear=el('button','Meta-Snapshot löschen');
 for(const [v,t] of [['reference','Standard – bisherige Referenzen'],['meta','Importierter Gegnerpool – Ranked oder Benchmark']]){const o=el('option',t);o.value=v;select.append(o);}select.setAttribute('aria-label','Gegnerpool');input.type='file';input.accept='.json,application/json';panel.append(el('p','Nur Daten, die du zur Nutzung übernehmen darfst. Kein Website-Scraping und kein automatischer Abruf. Exakter Katalogpatch, Ranked-Zeitfenster, Rangbereich, Deckauftritte (nicht Siege oder Matchzahl), vier Karten-IDs und Talent-Slots. null = Talent unbekannt (als talentlos simuliert); unbekannte Reihenfolge wird nach IDs sortiert. Auswahl maximal 5/8/12 häufigste modellierbare Varianten, ohne synthetische Auffüllung. Gewichte beziehen sich nur auf abgedeckte Auftritte. Eigene hypothetische Testdecks können separat als Benchmark-JSON (spamdesk-benchmark-v1) ohne externe Statistiken importiert werden; alle gewählten Varianten gleich gewichtet, Reihenfolge und Talente angenommen. Die Auswahl des importierten Pools aktiviert automatisch den Kampf-Optimizer mit ausreichendem Suchbudget; ältere Modelle nutzen keinen Gegnerpool.'),select,input,template,mapping,clear,status,preview);c.append(panel);
 let current=null,locked=false;function load(){try{const raw=localStorage.getItem(B4_META_KEY);current=raw?b4MetaSnapshot(JSON.parse(raw),byId,catalog.version):null;if(current?.schema==='spamdesk-benchmark-v1'){status.textContent='Manueller Benchmark: '+current.source+' · Patch '+current.patch+' · '+current.decks.length+' Testdecks. Gleichgewichtet; Talente und Reihenfolge angenommen, keine Ranked-Statistik.';preview.replaceChildren(table(['Deck','Karten / angenommene Talente'],current.decks.map(d=>[d.name,d.cards.map(k=>name(k.id)+' · '+talentName(k.id,k.slot)).join(' / ')])));}else if(current){status.textContent='Importiert: '+current.source+' · Patch '+current.patch+' · '+current.from+' bis '+current.to+' · '+current.rankScope+' · '+current.importedAppearances+'/'+current.totalAppearances+' Auftritte (Quelle nicht unabhängig geprüft).';preview.replaceChildren(table(['Deck','Auftritte','Karten / Talente','Reihenfolge'],current.decks.slice(0,12).map(d=>[d.name,d.appearances,d.cards.map(k=>name(k.id)+' · '+(k.slot===null?'Unbekannt':talentName(k.id,k.slot))).join(' / '),d.orderKnown?'Bekannt':'Unbekannt'])));}else{status.textContent='Noch kein Meta-Snapshot oder manueller Benchmark importiert.';preview.replaceChildren();}}catch(e){current=null;status.textContent=e.message;preview.replaceChildren();}select.disabled=locked;}
 input.onchange=async()=>{const f=input.files?.[0],cat=catalog;if(!f)return;try{if(locked||f.size>2*1024*1024)throw Error('Import nicht verfügbar oder Datei zu gross.');const raw=JSON.parse(await f.text());if(locked||catalog!==cat)throw Error('Daten geändert.');const next=b4MetaSnapshot(raw,byId,catalog.version);localStorage.setItem(B4_META_KEY,JSON.stringify(next));load();select.value='meta';if(current)onSelect(current.decks.length);}catch(e){status.textContent='Import fehlgeschlagen: '+e.message;}finally{input.value='';}};
 template.onclick=()=>download('SPAM-Meta-Vorlage.json',JSON.stringify({schema:'spamdesk-meta-v1',permissionConfirmed:false,source:'',sourceUrl:'',patch:catalog.version,mode:'Ranked',rankScope:'',from:'',to:'',totalAppearances:0,decks:[]},null,2),'application/json');
 mapping.onclick=()=>download('SPAM-Meta-Karten-IDs.json',JSON.stringify({patch:catalog.version,cards:[...byId.values()].map(k=>({id:k.id,name:k.name,talents:[{slot:0,name:'Talentlos'},...list(k.talents).map(t=>({slot:t.slot,name:t.name}))]}))},null,2),'application/json');
 clear.onclick=()=>{if(!confirm('Meta-Snapshot lokal löschen?'))return;localStorage.removeItem(B4_META_KEY);select.value='reference';load();};
 select.onchange=()=>{if(select.value==='meta')onSelect(current?.decks.length??0);};load();if(current){select.value='meta';onSelect(current.decks.length);}return {isSelected:()=>select.value==='meta',useReference:()=>{if(select.value==='meta'){select.value='reference';status.textContent='Importierter Pool gespeichert, aber in diesem Bewertungsmodell nicht aktiv. Für echte Gegner den importierten Pool erneut auswählen.';}},getSnapshot:()=>{if(select.value!=='meta')return null;if(!current)throw Error('Bitte zuerst einen gültigen Meta-Snapshot oder Benchmark importieren.');return b4MetaSnapshot(current,byId,catalog.version);},setLocked:v=>{locked=v;for(const x of [select,input,template,mapping,clear])x.disabled=v;}};
}
function b4OptRefs(snapshot,by,version,maxRefs=5){
 if(!Number.isInteger(maxRefs)||maxRefs<3||maxRefs>12)throw Error('Ungültige Referenzanzahl.');
 const refs=[],keys=new Set(),names=new Set(),uses=new Map(),syntheticUses=new Map(),skills=new Map();for(const c of by.values())for(const s of list(c.skills))if(s.id)skills.set(s.id,s);
 const cardSet=p=>p.map(k=>k.id).sort().join('|'),add=(name,source,cards,archetype=null)=>{
  if(refs.length>=maxRefs||!Array.isArray(cards)||cards.length!==4||new Set(cards.map(k=>k.id)).size!==4)return false;
  const p=cards.map(k=>({id:k.id,slot:k.slot??k.talent??0})),key=cardSet(p);if(keys.has(key)||p.some(k=>!by.has(k.id)||!Number.isInteger(k.slot)||k.slot<0||k.slot>3||k.slot!==0&&!list(by.get(k.id).talents).some(t=>t.slot===k.slot)))return false;
  try{const compiled=b4CompileDeck(p,by,version);if(!compiled.some(c=>c.abilities.some(a=>a.actions.some(x=>x.kind==='damage'))))return false;let label=name,n=2;while(names.has(label))label=name+' #'+n++;names.add(label);refs.push({name:label,source,archetype,cards:p,compiled});keys.add(key);for(const k of p){uses.set(k.id,(uses.get(k.id)||0)+1);if(source==='synthetic')syntheticUses.set(k.id,(syntheticUses.get(k.id)||0)+1);}return true;}catch{return false;}
 };
 let saved=0;for(const d of list(snapshot.decks)){if(saved>=2||refs.length>=maxRefs-1)break;if(add(d.name||'Gespeichertes Deck','saved',d.cards))saved++;}
 const history=new Map();for(const m of list(snapshot.matches)){if(m.mode!=='Ranked'||m.bot!==false||!Array.isArray(m.opponent)||m.opponent.length!==4||m.opponent.some(k=>!k?.id))continue;const key=b4OptKey(m.opponent),v=history.get(key)||{cards:m.opponent,count:0};v.count++;history.set(key,v);}
 let archives=0;for(const h of [...history.values()].sort((a,b)=>b.count-a.count||b4OptKey(a.cards).localeCompare(b4OptKey(b.cards)))){if(archives>=2||refs.length>=maxRefs-1)break;if(add('Archiv-Gegner ('+h.count+' Partien)','archive',h.cards))archives++;}
 const profiles=[];for(const c of by.values())try{const p=v3Profile(c,0,skills,'balanced'),compiled=b4CompileCard(c,0,skills,version);if(p.hp>0)profiles.push({...p,hasAttack:compiled.abilities.some(a=>a.actions.some(x=>x.kind==='damage'))});}catch{}
 const g=(p,e)=>p.gen[e]+p.start[e]/12,d=(p,e)=>p.turns.reduce((n,z)=>n+(z.d[e]||0),0)/12;
 const ranked=(score,pool=profiles)=>pool.slice().sort((a,b)=>score(b)-score(a)||a.id.localeCompare(b.id)),positive=(score,pool=profiles)=>ranked(score,pool.filter(p=>score(p)>0));
 const attack=ranked(p=>p.damage+15*p.turns.reduce((n,z)=>n+z.jackpot,0)/12,profiles.filter(p=>p.hasAttack)),tank=ranked(p=>p.effHp+25*p.heal+100*p.heartRes),heal=positive(p=>p.heal+5*p.heartRes),economy=positive(p=>p.income+5*p.turns.reduce((n,z)=>n+z.incomeGrow,0)/12),jackpot=positive(p=>p.turns.reduce((n,z)=>n+z.jackpot,0),profiles.filter(p=>p.hasAttack)),control=positive(p=>p.turns.reduce((n,z)=>n+z.control,0)),amp=positive(p=>p.amp+p.heartRes+p.lifeGrow/20);
 const elemental=ELS.map(e=>({e,damage:positive(p=>d(p,e),profiles.filter(p=>p.hasAttack)),motor:positive(p=>g(p,e))})).filter(x=>x.damage.length&&x.motor.length);
 // Use a hard synthetic reuse cap of two when feasible. Prefer low total reuse and high role ranks; relax only if required.
 function build(rankings,cap,offset){const chosen=[];for(const ranking of rankings){const available=ranking.map((p,i)=>({p,i})).filter(({p})=>!chosen.some(x=>x.id===p.id)&&(syntheticUses.get(p.id)||0)<cap);available.sort((a,b)=>(a.i+4*(uses.get(a.p.id)||0))-(b.i+4*(uses.get(b.p.id)||0))||a.p.id.localeCompare(b.p.id));const p=available[Math.min(offset,available.length-1)]?.p;if(!p)return null;chosen.push(p);}return chosen;}
 const specs=[['Angriff / Support',[attack,attack,tank,heal.length?heal:tank]],['Economy / Jackpot',[jackpot,economy,economy,tank]],...elemental.map(({e,damage,motor})=>[e+'-Synergie',[damage,motor,motor,damage.length>=2?damage:tank]]),['Heilung / Ausdauer',[attack,heal,heal,tank]],['Kontrolle',[attack,control,control,tank]],['Verstärkung / Schutz',[attack,amp,amp,tank]]];
 function attempt(label,rankings){if(rankings.some(r=>!r.length))return false;for(const cap of [2,3,Infinity])for(let offset=0;offset<8;offset++){const p=build(rankings,cap,offset);if(p&&add('Katalog: '+label,'synthetic',b4OptOrder(p),label))return true;}return false;}
 // First pass respects archetype diversity; if the catalogue is small, explicitly labelled mixed fallbacks.
 for(const [label,rankings] of specs){if(refs.length>=maxRefs)break;attempt(label,rankings);}
 for(let i=0;refs.length<maxRefs&&i<maxRefs;i++)if(!attempt('Gemischt '+(i+1),[attack,tank,ranked(p=>p.damage+p.heal),ranked(p=>p.income+p.effHp/100)]))break;
 if(refs.length<3)throw Error('Mindestens drei verschiedene modellierbare Referenzdecks erforderlich.');return refs;
}
function b4OptRefStats(refs,target){const usage=new Map();for(const r of refs)for(const k of r.cards){const row=usage.get(k.id)||{id:k.id,total:0,synthetic:0};row.total++;if(r.source==='synthetic')row.synthetic++;usage.set(k.id,row);}const cards=[...usage.values()].sort((a,b)=>b.total-a.total||b.synthetic-a.synthetic||a.id.localeCompare(b.id));return {target,actual:refs.length,distinctCards:cards.length,maxReuse:Math.max(0,...cards.map(x=>x.total)),maxSyntheticReuse:Math.max(0,...cards.map(x=>x.synthetic)),sources:Object.fromEntries(['saved','archive','synthetic','meta'].map(s=>[s,refs.filter(r=>r.source===s).length])),usage:cards};}
function b4OptSummary(rows){
 const n=rows.length,w=rows.filter(x=>x.winner===0).length,l=rows.filter(x=>x.winner===1).length,invalid=rows.filter(x=>x.invalid).length;
 return {n,w,l,open:n-w-l,invalid,unmodelled:rows.filter(x=>x.unmodelled).length,castLimits:rows.filter(x=>x.castLimit).length,rate:w/n,rounds:rows.reduce((n,x)=>n+x.rounds,0)/n,first:[0,1].map(i=>{const z=rows.filter(x=>x.first===i);return z.filter(x=>x.winner===0).length/z.length;})};
}
function b4OptScore(allCells,ranked=false){
 const cells=ranked?allCells.filter(x=>x.scenario!=='off'):allCells;
 if(!cells.length)throw Error('Keine bewerteten Szenariozellen.');
 const control=ranked?allCells.filter(x=>x.scenario==='off'):[],controlStats=control.length?b4OptScore(control):null;
 const weightSum=cells.reduce((n,x)=>n+(x.weight??1),0),mean=cells.reduce((n,x)=>n+x.rate*(x.weight??1),0)/weightSum,worst=Math.min(...cells.map(x=>x.rate)),open=cells.reduce((n,x)=>n+x.open,0),n=cells.reduce((n,x)=>n+x.n,0),invalid=cells.reduce((n,x)=>n+x.invalid,0),unmodelled=cells.reduce((n,x)=>n+x.unmodelled,0),castLimits=cells.reduce((n,x)=>n+x.castLimits,0);
 return {scoringMode:ranked?'ranked-shop-only':'mixed',...(controlStats?{control:{mean:controlStats.mean,worst:controlStats.worst,n:controlStats.n,open:controlStats.open,invalid:controlStats.invalid,unmodelled:controlStats.unmodelled,castLimits:controlStats.castLimits}}:{}),score:.7*mean+.3*worst,mean,worst,open,n,invalid,unmodelled,castLimits,eligible:invalid===0&&castLimits===0,startDelta:cells.reduce((n,x)=>n+(x.first[0]-x.first[1])*(x.weight??1),0)/weightSum,weighted:cells.some(x=>x.weight!=null),byScenario:Object.fromEntries([...new Set(allCells.map(x=>x.scenario))].map(id=>{const z=allCells.filter(x=>x.scenario===id);return [id,z.reduce((n,x)=>n+x.rate*(x.weight??1),0)/z.reduce((n,x)=>n+(x.weight??1),0)];})),cells:allCells};
}
function b4OptOrderedKey(cards){return cards.map(k=>k.id+':'+k.slot).join('|');}
function b4OptGenomeValid(cards,pool){
 if(cards.length!==4||new Set(cards.map(k=>k.id)).size!==4)return false;
 const by=new Map(pool.map(k=>[k.id,k]));return cards.every(k=>by.get(k.id)?.profiles.some(p=>p.slot===k.slot))&&pool.filter(k=>k.locked).every(k=>cards.some(p=>p.id===k.id));
}
// Genome = ordered four card/talent pairs. Every operator preserves ownership and locks.
function b4OptMutate(parent,other,pool,kind,rng){
 const pick=xs=>xs.length?xs[Math.floor(rng()*xs.length)]:null,profile=k=>({id:k.id,slot:pick(k.profiles).slot}),fixed=new Set(pool.filter(k=>k.locked).map(k=>k.id)),by=new Map(pool.map(k=>[k.id,k])),p=parent.map(k=>({...k}));
 if(kind==='card'){const i=pick(p.map((k,i)=>fixed.has(k.id)?null:i).filter(i=>i!==null)),k=pick(pool.filter(k=>!p.some(x=>x.id===k.id)));if(i===null||!k)return null;p[i]=profile(k);}
 else if(kind==='talent'){const i=pick(p.map((k,i)=>by.get(k.id).profiles.some(x=>x.slot!==k.slot)?i:null).filter(i=>i!==null));if(i===null)return null;p[i].slot=pick(by.get(p[i].id).profiles.filter(x=>x.slot!==p[i].slot)).slot;}
 else if(kind==='position'){const i=Math.floor(rng()*4),j=pick([0,1,2,3].filter(j=>j!==i));[p[i],p[j]]=[p[j],p[i]];}
 else if(kind==='crossover'){if(!other)return null;const genes=other.filter(k=>!p.some(x=>x.id===k.id)),free=p.map((k,i)=>fixed.has(k.id)?null:i).filter(i=>i!==null);if(!genes.length||!free.length)return null;p[pick(free)]={...pick(genes)};if(genes.length>1&&free.length>1&&rng()<.5){const i=pick(free.filter(i=>!other.some(k=>k.id===p[i].id))),g=pick(genes.filter(k=>!p.some(x=>x.id===k.id)));if(i!==null&&g)p[i]={...g};}}
 else if(kind==='random'){const all=pool.filter(k=>k.locked).map(profile),free=pool.filter(k=>!k.locked);while(all.length<4){const k=pick(free.filter(k=>!all.some(x=>x.id===k.id)));if(!k)return null;all.push(profile(k));}for(let i=3;i>0;i--){const j=Math.floor(rng()*(i+1));[all[i],all[j]]=[all[j],all[i]];}return b4OptGenomeValid(all,pool)?all:null;}
 else return null;
 return b4OptGenomeValid(p,pool)&&b4OptOrderedKey(p)!==b4OptOrderedKey(parent)?p:null;
}
function b4OptCardSet(cards){return cards.map(k=>k.id).sort().join('|');}
function b4OptSelectFinalists(out,limit,diverse=true,phase='screen'){
 const valid=out.filter(x=>x[phase]?.eligible),chosen=[],counts=new Map(),reserved=[];
 const take=(c,cap=2)=>{if(!c||chosen.includes(c)||chosen.length>=limit)return false;const k=b4OptCardSet(c.cards);if((counts.get(k)||0)>=cap)return false;chosen.push(c);counts.set(k,(counts.get(k)||0)+1);return true;};
 if(!diverse)return {selected:valid.slice(0,limit),reserved:[],distinctSets:null,maxPerSet:null};
 if(limit>1){const saved=valid.find(x=>x.source==='saved');if(take(saved))reserved.push({key:saved.key,source:'saved'});}
 if(limit>2){const historical=valid.find(x=>x.source==='champion'&&!counts.has(b4OptCardSet(x.cards)))||valid.find(x=>x.source==='champion');if(take(historical))reserved.push({key:historical.key,source:'champion'});}
 for(const c of valid)take(c,1);
 for(const c of valid)take(c,2);
 return {selected:chosen,reserved,distinctSets:counts.size,maxPerSet:2};
}
// Pool disjoint seed blocks without treating their means as equally weighted.
function b4OptCombine(a,b){
 if(a.cells.length!==b.cells.length)throw Error('Abweichende Vorauswahlzellen.');
 return b4OptScore(a.cells.map((x,i)=>{const y=b.cells[i];if(x.reference!==y.reference||x.scenario!==y.scenario||x.source!==y.source||x.weight!==y.weight)throw Error('Abweichende Vorauswahlzelle.');const n=x.n+y.n,w=x.w+y.w;return {...x,n,w,l:x.l+y.l,open:x.open+y.open,invalid:x.invalid+y.invalid,unmodelled:x.unmodelled+y.unmodelled,castLimits:x.castLimits+y.castLimits,rate:w/n,rounds:(x.rounds*x.n+y.rounds*y.n)/n,first:[0,1].map(j=>(x.first[j]*x.n+y.first[j]*y.n)/n)};}),a.scoringMode==='ranked-shop-only');
}
function b4OptChampionRows(report,by,owned){
 if(!report||!['4.0','4.0.1','4.1','4.1.1','4.1.2','4.2','4.3','4.4','4.5','4.6','4.6.1','4.6.2','4.7'].includes(report.optimizer)||typeof report.catalog!=='string'||!Array.isArray(report.results)||report.results.length>24)throw Error('Kein unterstützter Kampf-Optimizer-Bericht.');
 const rows=[],sets=new Set();for(const r of report.results){if(!r.final?.eligible||r.final.invalid!==0||r.final.castLimits!==0||!Number.isFinite(r.final.score)||r.final.score<0||r.final.score>1||!Array.isArray(r.cards))continue;
 const cards=r.cards.map(k=>({id:k.id,talent:k.slot??k.talent}));try{cmpValidate({cards},by,owned);}catch{continue;}const p=cards.map(k=>({id:k.id,slot:k.talent})),set=b4OptCardSet(p);if(sets.has(set))continue;sets.add(set);rows.push({cards:p,name:String(r.name||'Früherer Finalist').slice(0,120),optimizer:report.optimizer,catalog:report.catalog,score:r.final.score});if(rows.length>=3)break;}return rows;
}
function b4OptChampionMerge(old,rows){const result=[],sets=new Set();for(const r of [...rows,...old]){if(!Array.isArray(r?.cards)||r.cards.length!==4||new Set(r.cards.map(k=>k?.id)).size!==4)continue;const set=b4OptCardSet(r.cards);if(sets.has(set))continue;sets.add(set);result.push(r);if(result.length>=B4_OPT_ARCHIVE_CAP)break;}return result;}
function b4OptChampionRead(){if(!accountFingerprint)return [];const raw=localStorage.getItem(B4_OPT_ARCHIVE_KEY);if(!raw)return [];const v=JSON.parse(raw);return v?.schema===1&&v.account===accountFingerprint&&Array.isArray(v.rows)?v.rows.slice(0,B4_OPT_ARCHIVE_CAP):[];}
function b4OptChampionSave(rows){if(!accountFingerprint)throw Error('Bitte zuerst dein Konto synchronisieren.');const merged=b4OptChampionMerge(b4OptChampionRead(),rows);localStorage.setItem(B4_OPT_ARCHIVE_KEY,JSON.stringify({schema:1,account:accountFingerprint,rows:merged}));return merged;}
function renderB4Champions(c){
 const panel=infoBlock('Optimizer-Favoriten · frühere Finalisten behalten'),input=el('input'),status=el('p'),rows=el('div'),clear=el('button','Optimizer-Favoriten löschen');input.type='file';input.accept='.json,application/json';panel.append(el('p','Bis acht verschiedene Kartensets lokal pro synchronisiertem Konto. Nach jedem erfolgreichen Lauf werden bis drei verschiedene beste Finalisten übernommen. Frühere Scores dienen nur zur Dokumentation; jedes Deck wird neu simuliert. Importiere auch frühere Optimizer-JSONs (z. B. 4.1.2 mit Economy Blauwal). Nicht Teil des Archiv-Backups.'),input,clear,status,rows);c.append(panel);
 function refresh(){try{const list=b4OptChampionRead();rows.replaceChildren(table(['Deck','Karten / Talente','Ursprünglicher Optimizer','Alter Score (nicht vergleichbar)'],list.map(r=>[r.name,r.cards.map(k=>name(k.id)+' · '+talentName(k.id,k.slot)).join(' / '),r.optimizer,fmtV2(r.score*100)])));}catch(e){status.textContent='Favoriten nicht lesbar: '+e.message;}}
 input.onchange=async()=>{const f=input.files?.[0],fp=accountFingerprint,cat=catalog,snapshot=data;if(!f)return;try{if(f.size>12*1024*1024)throw Error('Bericht zu gross.');const report=JSON.parse(await f.text());if(fp!==accountFingerprint||cat!==catalog||snapshot!==data)throw Error('Daten während Import geändert.');const imported=b4OptChampionRows(report,byId,new Map(data.cards.map(k=>[k.id,k])));if(!imported.length)throw Error('Keine gültigen eigenen Finalisten im Bericht.');b4OptChampionSave(imported);status.textContent=imported.length+' unterschiedliche Kartensets übernommen.';refresh();}catch(e){status.textContent='Import: '+e.message;}finally{input.value='';}};
 clear.onclick=()=>{if(!confirm('Nur lokal gespeicherte Optimizer-Favoriten löschen?'))return;try{localStorage.removeItem(B4_OPT_ARCHIVE_KEY);status.textContent='Favoriten gelöscht.';refresh();}catch(e){status.textContent=e.message;}};refresh();return refresh;
}
function b4OptParents(out,cap=6){
 const eligible=out.filter(x=>x.screen.eligible),chosen=[],sets=new Set();
 for(const c of eligible){const k=b4OptCardSet(c.cards);if(sets.has(k))continue;sets.add(k);chosen.push(c);if(chosen.length===cap)return chosen;}
 for(const c of eligible){if(!chosen.includes(c))chosen.push(c);if(chosen.length===cap)break;}return chosen;
}
function b4OptChildren(parents,pool,seen,rng,limit,compile,generation){
 const kinds=['card','talent','position','crossover','random'],children=[],stats={card:0,talent:0,position:0,crossover:0,random:0},failures=[];
 if(!parents.length)return {children,stats,failures};
 const pick=xs=>xs[Math.floor(rng()*xs.length)];
 for(let attempt=0;attempt<limit*30&&children.length<limit;attempt++){
  // Alternate elite exploitation and diverse parents; cycle all operators even when one is impossible.
  const kind=kinds[attempt%kinds.length],parent=attempt%3===0?parents[0]:pick(parents),other=pick(parents),cards=b4OptMutate(parent.cards,other.cards,pool,kind,rng);if(!cards)continue;
  const key=b4OptOrderedKey(cards);if(seen.has(key))continue;seen.add(key);
  try{const compiled=compile(cards);if(!compiled.some(c=>c.abilities.some(a=>a.actions.some(x=>x.kind==='damage'))))throw Error('Kein modellierbarer Angriff.');
   children.push({key,name:'Generation '+generation+' · '+kind+' '+(children.length+1),source:'evolution',generation,mutation:kind,parentKey:kind==='random'?null:parent.key,otherParentKey:kind==='crossover'?other.key:null,cards,compiled,staticScore:null});stats[kind]++;
  }catch(e){failures.push({key,generation,mutation:kind,reason:e.message});}
 }
 return {children,stats,failures};
}
// Round robin is a separate diagnostic: it does not alter the reference ranking.
async function b4OptTournament(finalists,scenarios,seeds,opts,anomalies,progress=()=>{},cancel=()=>false){
 const pairs=[],keys=finalists.map(c=>c.key),n=finalists.length,total=n*(n-1)/2*scenarios.length*seeds.length*2;let done=0;
 const stats=new Map(finalists.map((c,i)=>[c.key,{key:c.key,name:c.name,referenceRank:i+1,n:0,w:0,l:0,open:0,invalid:0,castLimits:0,unmodelled:0,byScenario:{}}]));
 function accumulate(key,cell,reverse){const t=stats.get(key),z=t.byScenario[cell.scenario]??(t.byScenario[cell.scenario]={n:0,w:0,l:0,open:0,invalid:0,castLimits:0,unmodelled:0});for(const x of [t,z]){x.n+=cell.n;x.w+=reverse?cell.l:cell.w;x.l+=reverse?cell.w:cell.l;for(const k of ['open','invalid','castLimits','unmodelled'])x[k]+=cell[k];}}
 if(!seeds.length||n<2)return {seeds,keys,pairs,fights:0,ranking:[]};
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){const a=finalists[i],b=finalists[j],cells=[];
  for(const scenario of scenarios){const rows=[];for(const seed of seeds)for(const first of [0,1]){
   if(cancel())throw Error('Optimizer abgebrochen oder Daten geändert.');
   const f=b4Fight(a.compiled,b.compiled,{...opts,seed,first,rounds:40,trace:false,policy:['adaptive','adaptive'],terrain:'',shop:scenario.shop,shopBans:[]}),issues=b4ValidationIssues(f,40),invalid=issues.length>0,castLimit=!!f.castLimitReached,unmodelled=!!f.unmodelled?.length;
   if(invalid||castLimit||unmodelled)anomalies.push({phase:'tournament',stage:'tournament',candidateKey:a.key,referenceKey:b.key,reference:b.name,scenario:scenario.id,seed,first,rounds:f.rounds,issues,castLimit:f.castLimitDetail,unmodelled:f.unmodelled});
   rows.push({winner:invalid||castLimit?null:f.winner,invalid,castLimit,unmodelled,rounds:f.rounds,first});done++;if(done%16===0||done===total){progress('tournament',done,total);await new Promise(r=>setTimeout(r,0));}
  }const cell={scenario:scenario.id,...b4OptSummary(rows)};cells.push(cell);accumulate(a.key,cell,false);accumulate(b.key,cell,true);}
  pairs.push({a:a.key,b:b.key,cells});
 }
 const ranking=[...stats.values()].map(x=>({...x,rate:x.w/x.n,eligible:x.invalid===0&&x.castLimits===0,byScenario:Object.fromEntries(Object.entries(x.byScenario).map(([k,z])=>[k,{...z,rate:z.w/z.n}]))})).sort((a,b)=>Number(b.eligible)-Number(a.eligible)||b.rate-a.rate||a.referenceRank-b.referenceRank);
 return {seeds,keys,pairs,fights:total,ranking};
}
async function b4OptEvaluate(candidates,refs,opts,progress=()=>{},cancel=()=>false){
 const screen=opts.screen??8,final=opts.final??24,finalists=opts.finalists??B4_OPT_FINALISTS,refine=opts.refine??screen,refineCandidates=opts.refineCandidates??Math.min(48,finalists*2),tournament=opts.tournament??0;
 if(![screen,final].every(n=>Number.isInteger(n)&&n>=2&&n<=100&&n%2===0)||!Number.isInteger(finalists)||finalists<1||finalists>24||!refs.length||!candidates.length)throw Error('Ungültige Optimizer-Stichprobe.');
 if(!Number.isInteger(refine)||refine<screen||refine>100||refine%2||!Number.isInteger(refineCandidates)||refineCandidates<finalists||refineCandidates>48)throw Error('Ungültiges Vertiefungsbudget.');
 if(!Number.isInteger(tournament)||tournament<0||tournament>100||tournament%2)throw Error('Ungültige Turnierstichprobe.');
 const scenarios=[{id:'off',shop:false},{id:opts.version==='1.32'?'expanded':'partial',shop:opts.version==='1.32'?'expanded':true}];
 const ranked=opts.ranked===true,searchScenarios=ranked?scenarios.filter(s=>s.shop):scenarios;
 const master=simRng(opts.seed??42),usedSeeds=new Set(),seeds=n=>Array.from({length:n/2},()=>{let v;do{v=Math.floor(master()*4294967296);}while(usedSeeds.has(v));usedSeeds.add(v);return v;});
 const anomalies=[],screenSeeds=seeds(screen),finalSeeds=seeds(final),refineSeeds=seeds(refine-screen),tournamentSeeds=seeds(tournament),out=[],total=candidates.length*refs.length*searchScenarios.length*screen,evo=opts.evolution,history=[],evolutionFailures=[];let done=0;
 async function evaluate(c,ss,phase,max){
  const cells=[];for(const ref of refs)for(const scenario of (phase==='final'?scenarios:searchScenarios)){const rows=[];
   for(const seed of ss)for(const first of [0,1]){if(cancel())throw Error('Optimizer abgebrochen oder Daten geändert.');const f=b4Fight(c.compiled,ref.compiled,{...opts,seed,first,rounds:40,trace:false,policy:['adaptive','adaptive'],terrain:'',shop:scenario.shop,shopBans:[]}),issues=b4ValidationIssues(f,40),invalid=issues.length>0;if(invalid||f.castLimitReached||f.unmodelled?.length)anomalies.push({phase:phase==='final'?'final':phase==='refine'?'refineExtra':'screen',stage:phase,candidateKey:c.key,reference:ref.name,scenario:scenario.id,seed,first,rounds:f.rounds,issues,castLimit:f.castLimitDetail,unmodelled:f.unmodelled});rows.push({winner:invalid||f.castLimitReached?null:f.winner,invalid,unmodelled:!!f.unmodelled?.length,castLimit:!!f.castLimitReached,rounds:f.rounds,first});done++;if(done%16===0||done===max){progress(phase,done,max);await new Promise(r=>setTimeout(r,0));}}
   cells.push({reference:ref.name,source:ref.source,scenario:scenario.id,...(ref.weight==null?{}:{weight:ref.weight}),...b4OptSummary(rows)});
  }return b4OptScore(cells,ranked);
 }
 for(const c of candidates)out.push({...c,screen:await evaluate(c,screenSeeds,'screen',total)});
 const compare=(a,b,phase)=>Number(b[phase].eligible)-Number(a[phase].eligible)||b[phase].score-a[phase].score||b[phase].mean-a[phase].mean||a.key.localeCompare(b.key);
 out.sort((a,b)=>compare(a,b,'screen'));let evolutionFights=0;
 if(evo){const generations=evo.generations??B4_OPT_GENERATIONS,childrenPerGeneration=evo.children??B4_OPT_CHILDREN;if(!Number.isInteger(generations)||generations<0||generations>6||!Number.isInteger(childrenPerGeneration)||childrenPerGeneration<1||childrenPerGeneration>24)throw Error('Ungültiges Evolutionsbudget.');const seen=new Set(out.map(x=>x.key)),rng=simRng((opts.seed??42)^0x9e3779b9);
  for(let g=1;g<=generations;g++){if(cancel())throw Error('Optimizer abgebrochen oder Daten geändert.');const parents=b4OptParents(out),before=out.find(x=>x.screen.eligible)?.screen.score??null,generated=b4OptChildren(parents,evo.pool,seen,rng,childrenPerGeneration,evo.compile,g);evolutionFailures.push(...generated.failures);if(!generated.children.length)break;done=0;const max=generated.children.length*refs.length*searchScenarios.length*screen;
   for(const c of generated.children)out.push({...c,screen:await evaluate(c,screenSeeds,'evolution'+g,max)});evolutionFights+=max;out.sort((a,b)=>compare(a,b,'screen'));history.push({generation:g,parents:parents.map(x=>x.key),children:generated.children.length,operators:generated.stats,screenFights:max,before,after:out.find(x=>x.screen.eligible)?.screen.score??null});
  }
 }
 let refineFights=0,refineSelection=null,finalPool=out,rankPhase='screen';if(refine>screen){const shortlist=b4OptSelectFinalists(out,refineCandidates,true);refineSelection={keys:shortlist.selected.map(c=>c.key),reserved:shortlist.reserved,distinctSets:shortlist.distinctSets,perCell:refine,basePerCell:screen};done=0;refineFights=shortlist.selected.length*refs.length*searchScenarios.length*(refine-screen);for(const c of shortlist.selected){c.refineExtra=await evaluate(c,refineSeeds,'refine',refineFights);c.refined=b4OptCombine(c.screen,c.refineExtra);}finalPool=shortlist.selected.slice().sort((a,b)=>compare(a,b,'refined'));rankPhase='refined';}
 const selection=b4OptSelectFinalists(finalPool,finalists,!!evo||refine>screen,rankPhase),selected=selection.selected;done=0;const finalTotal=selected.length*refs.length*scenarios.length*final;
 for(const c of selected)c.final=await evaluate(c,finalSeeds,'final',finalTotal);
 selected.sort((a,b)=>compare(a,b,'final'));const results=selected.filter(x=>x.final.eligible),tournamentResult=await b4OptTournament(results,scenarios,tournamentSeeds,opts,anomalies,progress,cancel);return {model:B4_VERSION,optimizer:B4_OPT_VERSION,scoringMode:ranked?'ranked-shop-only':'mixed',scenarioWeights:ranked?{off:0,[searchScenarios[0].id]:1}:Object.fromEntries(scenarios.map(x=>[x.id,1/scenarios.length])),seed:opts.seed??42,scenarios,screenSeeds,finalSeeds,refineSeeds,refineFights,refineSelection,screenFights:total,evolutionFights,evolution:history,evolutionFailures,anomalies,finalSelection:{reserved:selection.reserved,distinctSets:selection.distinctSets,maxPerSet:selection.maxPerSet},finalFights:finalTotal,tournament:tournamentResult,tournamentFights:tournamentResult.fights,screened:out,results,rejected:selected.filter(x=>!x.final.eligible)};
}
function b4OptSearchSpace(pool){
 const fixed=pool.filter(x=>x.locked),free=pool.filter(x=>!x.locked),need=4-fixed.length;
 if(need<0||pool.length<4||pool.some(x=>!x.profiles.length))throw Error('Mindestens vier verschiedene erkannte Karten mit gültigen Talenten erforderlich.');
 const dp=Array(need+1).fill(0),sets=Array(need+1).fill(0);dp[0]=sets[0]=1;
 for(const k of free)for(let i=need;i>0;i--){dp[i]+=dp[i-1]*k.profiles.length;sets[i]+=sets[i-1];}
 return {fixed,free,need,total:dp[need]*fixed.reduce((n,x)=>n*x.profiles.length,1),sets:sets[need]};
}
// Approximate large-collection search. All allowed profiles enter the first expansion.
async function b4OptBeamSearch(pool,mode,progress=()=>{},cancel=()=>false,{width=B4_OPT_BEAM,limit=B4_OPT_SHORTLIST,score=v3Score}={}){
 const {fixed,free,need,total,sets}=b4OptSearchSpace(pool),history=new Map(),counts=[],eligibleProfiles=pool.reduce((n,k)=>n+k.profiles.length,0);
 const key=p=>b4OptKey(p),cardSet=p=>p.map(x=>x.id).sort().join('|'),compare=(a,b)=>b.score-a.score||a.key.localeCompare(b.key);
 let evaluated=0,complete=0,visitedProfiles=new Set(),beam=[{p:[],score:0,key:''}];
 function check(){if(cancel())throw Error('Optimizer abgebrochen oder Daten geändert.');}
 function evaluate(p){const z=score(p,mode,history,false);evaluated++;if(p.length===4)complete++;for(const x of p)visitedProfiles.add(x.id+':'+x.slot);return {p,score:z.score,key:key(p)};}
 function retain(rows,cap,maxPerSet){const kept=[],per=new Map();for(const row of rows.sort(compare)){const k=cardSet(row.p),n=per.get(k)||0;if(n>=maxPerSet)continue;kept.push(row);per.set(k,n+1);if(kept.length>=cap)break;}return kept;}
 for(const k of fixed){const next=[];for(const b of beam)for(const p of k.profiles){check();next.push(evaluate([...b.p,p]));}beam=next;}
 if(need===0){const results=retain(beam,limit,1);return {results,combinations:new Set(beam.map(x=>cardSet(x.p))).size,variants:complete,search:{type:'exact-locked',totalPossible:total,totalSets:sets,evaluated,eligibleProfiles,visitedProfiles:visitedProfiles.size,layers:counts}};}
 const fullSets=new Set();
 for(let depth=0;depth<need;depth++){
  const last=depth===need-1,seen=new Set(),rows=[],attempts=beam.reduce((n,b)=>n+free.filter(k=>!b.p.some(p=>p.id===k.id)).reduce((m,k)=>m+k.profiles.length,0),0);let done=0,unique=0;
  for(const b of beam){const ids=new Set(b.p.map(p=>p.id));for(const k of free){if(ids.has(k.id))continue;for(const p of k.profiles){check();done++;const next=[...b.p,p],id=key(next);if(!seen.has(id)){seen.add(id);const row=evaluate(next);unique++;rows.push(row);if(last)fullSets.add(cardSet(next));}
   if(done%500===0){progress('beam'+(depth+1),done,attempts);await new Promise(r=>setTimeout(r,0));}
  }}}
  progress('beam'+(depth+1),done,attempts);check();beam=retain(rows,last?limit:width,last?1:2);counts.push({depth:fixed.length+depth+1,attempts,evaluated:unique,retained:beam.length});await new Promise(r=>setTimeout(r,0));
 }
 return {results:beam,combinations:fullSets.size,variants:complete,search:{type:'beam',width,totalPossible:total,totalSets:sets,evaluated,eligibleProfiles,visitedProfiles:visitedProfiles.size,layers:counts}};
}
async function b4RankOptimizer(mode,locks,opts,progress=()=>{},cancel=()=>false){
 if(ELS.includes(mode))throw Error('Kampf-Optimizer bewertet Siege, keine Elementmissionen. Bitte Kampfmodus wählen.');
 const budget=b4OptBudget(opts.intensity??'standard',true),snapshot=data,cat=catalog,by=byId,check=()=>cancel()||snapshot!==data||cat!==catalog||by!==byId,pool0=v3Pool(snapshot.cards,by,locks,mode),space=b4OptSearchSpace(pool0);let initial;if(space.total<=B4_OPT_EXACT_LIMIT){initial=await rankDecksV3(mode,locks,false,(n,total)=>progress('static',n,total),check,budget.shortlist);initial.search={type:'exact',totalPossible:space.total,totalSets:space.sets,evaluated:initial.variants,eligibleProfiles:pool0.reduce((n,k)=>n+k.profiles.length,0)};}else initial=await b4OptBeamSearch(pool0,mode,progress,check,{width:budget.beam,limit:budget.shortlist});
 if(check())throw Error('Optimizer abgebrochen.');const imported=opts.metaSnapshot?b4MetaRefs(b4MetaSnapshot(opts.metaSnapshot,by,cat.version),by,cat.version,budget.refs):null,refs=imported?imported.refs:b4OptRefs(snapshot,by,cat.version,budget.refs),candidates=[],seen=new Set(),excluded=[];
 const add=(p,label,source,staticScore)=>{const key=p.map(k=>k.id+':'+k.slot).join('|');if(seen.has(key))return false;seen.add(key);try{const compiled=b4CompileDeck(p,by,cat.version);if(!compiled.some(c=>c.abilities.some(a=>a.actions.some(x=>x.kind==='damage'))))throw Error('Kein modellierbarer Angriff.');candidates.push({key,name:label,source,cards:p,staticScore,compiled});return true;}catch(e){excluded.push({key,name:label,reason:e.message});return false;}};
 const own=new Map(snapshot.cards.map(k=>[k.id,k]));let saved=0;for(const d of snapshot.decks){if(saved>=B4_OPT_MAX_SAVED)break;try{cmpValidate(d,by,own);if(!locks.every(k=>d.cards.some(x=>x.id===k.id&&(k.slot===-1||k.slot===x.talent))))continue;saved++;add(d.cards.map(k=>({id:k.id,slot:k.talent})),d.name||'Gespeichertes Deck','saved',null);}catch{}}
 let champions=[],championWarning=null;try{champions=b4OptChampionRead();}catch(e){championWarning=e.message;}const archiveStats={available:champions.length,added:0,duplicate:0,invalid:0,warning:championWarning};for(const d of champions){try{if(!b4OptGenomeValid(d.cards,pool0)){archiveStats.invalid++;continue;}if(seen.has(b4OptOrderedKey(d.cards))){archiveStats.duplicate++;continue;}if(add(d.cards,'Favorit: '+d.name,'champion',null))archiveStats.added++;else archiveStats.invalid++;}catch{archiveStats.invalid++;}}initial.results.forEach((r,i)=>add(b4OptOrder(r.p),'Vorauswahl #'+(i+1),'static',r.score));
 if(!candidates.length)throw Error('Keine modellierbaren Deckkandidaten.');
 const pool=[...new Map([...by.values()].flatMap(c=>list(c.skills)).map(s=>[s.id,s])).values()],q=await b4OptEvaluate(candidates,refs,{...opts,ranked:true,screen:budget.screen,refine:budget.refine,refineCandidates:budget.refineCandidates,final:budget.final,finalists:budget.finalists,tournament:imported?0:budget.tournament,version:cat.version,passivePool:pool,abilityPool:b4AbilityPool(by,cat.version),evolution:{generations:budget.generations,children:budget.children,pool:pool0,compile:cards=>b4CompileDeck(cards,by,cat.version)}},progress,check);
 return {...q,budget,meta:imported?{...imported.meta,score:'70% shop-only weighted mean + 30% worst shop matchup; no-shop control excluded'}:null,archiveStats,referenceStats:b4OptRefStats(refs,budget.refs),mode,catalog:cat.version,combinations:initial.combinations,variants:initial.variants,search:initial.search,excluded,refs:refs.map(({compiled,...r})=>({...r,coverage:compiled.map(c=>({id:c.id,slot:c.slot,issues:c.issues}))}))};
}
// Replay only anomalous cells from exported 4.1/4.1.1 reports, retaining their exact decks and seeds.
function b4OptReplayPlan(report){
 if(!report||!['4.1','4.1.1','4.1.2','4.2','4.3','4.4','4.5','4.6','4.6.1','4.6.2','4.7'].includes(report.optimizer)||!['0.7.1','0.7.2','0.7.3','0.7.4'].includes(report.model)||typeof report.catalog!=='string'||!Array.isArray(report.screened)||report.screened.length>200||!Array.isArray(report.refs)||report.refs.length>12)throw Error('Nur unterstützte Kampf-Optimizer-Berichte 4.1 / 4.1.1 / 4.1.2 / 4.2 / 4.3 / 4.4 / 4.5 / 4.6 / 4.6.1 / 4.6.2 / 4.7.');
 const seedList=(v)=>{if(!Array.isArray(v)||!v.length||v.length>50||new Set(v).size!==v.length||v.some(x=>!Number.isInteger(x)||x<0||x>4294967295))throw Error('Ungültige Seed-Liste.');return v;};
 const screen=seedList(report.screenSeeds),final=seedList(report.finalSeeds),extra=Array.isArray(report.refineSeeds)&&report.refineSeeds.length?seedList(report.refineSeeds):[],refs=new Map(report.refs.map(x=>[x.name,x])),scenarios=new Map([['off',false],['expanded','expanded'],['partial',true]]),cells=[],seen=new Set();let total=0;
 if(refs.size!==report.refs.length)throw Error('Referenznamen nicht eindeutig.');
 const deck=x=>{if(!Array.isArray(x)||x.length!==4||new Set(x.map(k=>k?.id)).size!==4||x.some(k=>typeof k?.id!=='string'||!Number.isInteger(k.slot)||k.slot<0||k.slot>3))throw Error('Ungültige Deckdaten im Bericht.');return x.map(k=>({id:k.id,slot:k.slot}));};
 for(const c of report.screened)for(const phase of ['screen','refineExtra','final'])if(c[phase]){
  const seeds=phase==='final'?final:phase==='refineExtra'?extra:screen;if(!seeds.length)throw Error('Vertiefungs-Seeds fehlen.');if(!Array.isArray(c[phase].cells)||c[phase].cells.length>24)throw Error('Ungültige Szenariozellen.');
  for(const cell of c[phase].cells){if(![cell.invalid,cell.castLimits,cell.unmodelled].every(v=>Number.isInteger(v)&&v>=0&&v<=cell.n))throw Error('Ungültige Fehlerzahlen.');
   if(!cell.invalid&&!cell.castLimits&&!cell.unmodelled)continue;const ref=refs.get(cell.reference);
   if(!ref||!scenarios.has(cell.scenario)||cell.n!==seeds.length*2)throw Error('Szenario oder Stichprobe nicht reproduzierbar.');
   const a=deck(c.cards),b=deck(ref.cards),key=JSON.stringify([a,b,phase,cell.reference,cell.scenario]);if(seen.has(key))continue;seen.add(key);total+=cell.n;
   if(total>2000)throw Error('Diagnosebudget 2’000 Wiederholungen überschritten. Bitte kleineren Bericht verwenden.');
   cells.push({phase,candidate:c.name,candidateKey:c.key,reference:ref.name,scenario:cell.scenario,shop:scenarios.get(cell.scenario),a,b,seeds,expected:{n:cell.n,castLimits:cell.castLimits,invalid:cell.invalid,unmodelled:cell.unmodelled,w:cell.w,l:cell.l,open:cell.open}});
  }
 }
 if(report.tournament?.pairs?.length){const t=report.tournament,ss=seedList(t.seeds),byKey=new Map(report.screened.map(c=>[c.key,c]));if(!Array.isArray(t.pairs)||t.pairs.length>276)throw Error('Ungültige Turnierpaarungen.');for(const pair of t.pairs){const ca=byKey.get(pair.a),cb=byKey.get(pair.b);if(!ca?.final?.eligible||!cb?.final?.eligible||pair.a===pair.b||!Array.isArray(pair.cells)||pair.cells.length>2)throw Error('Ungültige Turnierdeckdaten.');for(const cell of pair.cells){if(![cell.invalid,cell.castLimits,cell.unmodelled].every(v=>Number.isInteger(v)&&v>=0&&v<=cell.n)||!scenarios.has(cell.scenario)||cell.n!==ss.length*2)throw Error('Ungültige Turnierzelle.');if(!cell.invalid&&!cell.castLimits&&!cell.unmodelled)continue;const a=deck(ca.cards),b=deck(cb.cards),key=JSON.stringify([a,b,'tournament',cell.scenario]);if(seen.has(key))continue;seen.add(key);total+=cell.n;if(total>2000)throw Error('Diagnosebudget 2’000 Wiederholungen überschritten. Bitte kleineren Bericht verwenden.');cells.push({phase:'tournament',candidate:ca.name,candidateKey:ca.key,reference:cb.name+' · '+cb.key,scenario:cell.scenario,shop:scenarios.get(cell.scenario),a,b,seeds:ss,expected:{n:cell.n,castLimits:cell.castLimits,invalid:cell.invalid,unmodelled:cell.unmodelled,w:cell.w,l:cell.l,open:cell.open}});}}}
 return {total,cells};
}
async function b4OptReplayReport(report,by,version,progress=()=>{},cancel=()=>false){
 if(report.catalog!==version)throw Error('Katalogversion stimmt nicht überein: '+report.catalog+' / '+version+'.');
 const plan=b4OptReplayPlan(report),passivePool=[...new Map([...by.values()].flatMap(c=>list(c.skills)).map(s=>[s.id,s])).values()],abilityPool=b4AbilityPool(by,version),compiled=new Map(),results=[],failures=[],traces=[],traceKeys=new Set();let done=0,traceRuns=0;
 const compile=cards=>{const k=b4OptOrderedKey(cards);if(!compiled.has(k))compiled.set(k,b4CompileDeck(cards,by,version));return compiled.get(k);};
 for(const cell of plan.cells){const a=compile(cell.a),b=compile(cell.b),actual={n:0,castLimits:0,invalid:0,unmodelled:0,w:0,l:0,open:0};
  for(const seed of cell.seeds)for(const first of [0,1]){if(cancel())throw Error('Diagnose abgebrochen oder Daten geändert.');const settings={seed,first,rounds:40,policy:['adaptive','adaptive'],shop:cell.shop,terrain:'',shopBans:[]},opts={...settings,passivePool,abilityPool},f=b4Fight(a,b,{...opts,trace:false}),issues=b4ValidationIssues(f,40),bad=issues.length>0,limit=f.castLimitReached,gap=!!f.unmodelled.length;
   actual.n++;actual.invalid+=Number(bad);actual.castLimits+=Number(limit);actual.unmodelled+=Number(gap);actual[bad||limit||f.winner===null?'open':f.winner===0?'w':'l']++;
   if(bad||limit||gap){const row={phase:cell.phase,candidate:cell.candidate,candidateKey:cell.candidateKey,reference:cell.reference,scenario:cell.scenario,a:cell.a,b:cell.b,settings,issues,castLimit:f.castLimitDetail,unmodelled:f.unmodelled,rounds:f.rounds,winner:f.winner,traceIndex:null};
    const fingerprint=limit||bad?JSON.stringify([cell.candidateKey,cell.reference,cell.scenario,seed,first]):JSON.stringify(f.unmodelled.map(x=>[x.card,x.ability,x.reason]));
    if(traces.length<16&&!traceKeys.has(fingerprint)){traceKeys.add(fingerprint);const full=b4Fight(a,b,{...opts,trace:true});traceRuns++;const same=JSON.stringify({...f,trace:[]})===JSON.stringify({...full,trace:[]}),events=full.trace.flatMap(x=>x.events.map(e=>({...e,round:x.round,activeSide:x.side}))),limitEvents=events.filter(e=>e.type==='cast-limit'),turnEvents=limitEvents.length?events.filter(e=>e.round===full.castLimitDetail?.round&&e.activeSide===full.castLimitDetail?.activeSide):events;
     const casts=new Map(),reasons=new Map();for(const e of turnEvents){if(e.type==='cast-start'){const key=e.side+'|'+e.card+'|'+e.ability,entry=casts.get(key)||{card:e.card,side:e.side,ability:e.ability,count:0};entry.count++;casts.set(key,entry);}if(['cooldown-change','echo','reset'].includes(e.type)){const key=e.reason||e.type;reasons.set(key,(reasons.get(key)||0)+1);}}
     row.traceIndex=traces.length;traces.push({failure:{...row},same,activationCounts:[...casts.values()].sort((x,y)=>y.count-x.count),resetCounts:Object.fromEntries(reasons),fight:full});
    }failures.push(row);
   }
   done++;if(done%8===0||done===plan.total){progress(done,plan.total);await new Promise(r=>setTimeout(r,0));}
  }results.push({phase:cell.phase,candidate:cell.candidate,reference:cell.reference,scenario:cell.scenario,expected:cell.expected,actual,matches:Object.keys(cell.expected).every(k=>actual[k]===cell.expected[k])});
 }
 return {schema:'spamdesk-diagnostics-v1',sourceModel:report.model,sourceOptimizer:report.optimizer,model:B4_VERSION,catalog:version,total:plan.total,traceRuns,results,failures,traces,traceLimit:16};
}
function renderB4ReplayPanel(c){
 const box=infoBlock('Fehlerdiagnose · vorhandenen Optimizer-Bericht analysieren'),input=el('input'),run=el('button','Fehlerhafte Kämpfe reproduzieren','primary'),stop=el('button','Abbrechen'),status=el('p'),out=el('div');input.type='file';input.accept='.json,application/json';stop.disabled=true;run.disabled=true;input.onchange=()=>{run.disabled=!input.files?.length;};box.append(el('p','Importiere SPAM-Kampfoptimizer-4.1.json bis 4.7.json. Nur Zellen mit Aktivierungslimit, ungültigem Zustand oder Laufzeitlücke werden mit originalen Seeds und Decks neu simuliert. Bis zu 16 vollständige Fehlerprotokolle; keine Änderung der Sammlung.'),input,run,stop,status,out);c.append(box);
 let cancelled=false;stop.onclick=()=>{cancelled=true;stop.disabled=true;};run.onclick=async()=>{const snapshot=data,cat=catalog,by=byId,file=input.files?.[0];if(!file)return;run.disabled=true;input.disabled=true;stop.disabled=false;cancelled=false;out.replaceChildren();try{if(file.size>12*1024*1024)throw Error('Bericht zu gross.');const report=JSON.parse(await file.text()),q=await b4OptReplayReport(report,by,cat.version,(n,total)=>{status.textContent='Diagnose '+n+' / '+total+' Kämpfe';},()=>cancelled||!c.isConnected||snapshot!==data||cat!==catalog||by!==byId);
 status.textContent=q.total+' Wiederholungen · '+q.failures.length+' auffällige Kämpfe · '+q.traceRuns+' zusätzliche Protokoll-Wiederholungen · '+q.results.filter(x=>x.matches).length+'/'+q.results.length+' Zellen exakt reproduziert.';
 out.append(table(['Kandidat','Phase','Gegner','Shop','Limit alt / neu','Lücken alt / neu','Ergebnis'],q.results.map(r=>[r.candidate,r.phase,r.reference,r.scenario,r.expected.castLimits+' / '+r.actual.castLimits,r.expected.unmodelled+' / '+r.actual.unmodelled,r.matches?'Reproduziert':'Abweichung'])));
 for(const t of q.traces){const r=t.failure,d=el('details');d.append(el('summary',r.candidate+' · '+r.reference+' · Seed '+r.settings.seed+' · '+(r.castLimit?'Aktivierungslimit':'Laufzeitlücke / Zustand')),el('p','Startseite '+(r.settings.first?'B':'A')+' · Runde '+r.rounds+' · Protokoll reproduzierbar: '+(t.same?'Ja':'Nein')+' · '+(r.castLimit?r.castLimit.kind+' / '+name(r.castLimit.card)+' / '+r.castLimit.ability:r.unmodelled.map(x=>name(x.card)+' · '+x.ability+' · '+(x.reason||'')).join(' / '))),table(['Seite','Karte','Fähigkeit','Aktivierungen im analysierten Abschnitt'],t.activationCounts.slice(0,15).map(x=>[x.side?'B':'A',name(x.card),x.ability,x.count])),el('p','Cooldown-Ereignisse: '+JSON.stringify(t.resetCounts)));out.append(d);}
 const dl=el('button','Fehlerdiagnose als JSON exportieren');dl.onclick=()=>download('SPAM-Fehlerdiagnose-'+B4_VERSION+'.json',JSON.stringify(q,null,2),'application/json');out.append(dl);
 }catch(e){status.textContent='Diagnose: '+e.message;}finally{run.disabled=false;input.disabled=false;stop.disabled=true;}};
}
function renderB4OptimizerResults(out,q){
 out.replaceChildren(el('p','Experimenteller Kampf-Optimizer '+q.optimizer+' · Engine '+q.model+' · '+q.screenFights+' Vorauswahlkämpfe + '+q.evolutionFights+' Evolutionskämpfe + '+q.refineFights+' Vertiefungskämpfe + '+q.finalFights+' Finalkämpfe + '+q.tournamentFights+' Turnierkämpfe · '+q.screened.length+' Kandidaten · '+q.refs.length+' feste Gegner. Keine reale Winrate.','notice'));
 const search=infoBlock('Kandidatensuche');search.append(el('p',(q.search.type==='beam'?'Begrenzte Beam-Suche ('+q.search.width+' Teilkandidaten pro Stufe), keine vollständige Suche.':'Vollständige statische Suche innerhalb der Fixierungen.')+' · '+q.variants.toLocaleString('de-CH')+' vollständige Talentvarianten geprüft von '+q.search.totalPossible.toLocaleString('de-CH')+' theoretisch möglichen · '+q.combinations.toLocaleString('de-CH')+' verschiedene Kartensets geprüft.'));if(q.search.type==='beam')search.append(el('p',q.search.visitedProfiles+' / '+q.search.eligibleProfiles+' zugelassene Karten-/Talentprofile berücksichtigt (auch in Teildecks). Bewertungen inkl. Teildecks: '+q.search.evaluated.toLocaleString('de-CH')+'.'),table(['Karten im Teildeck','Bewertungen','Behalten'],q.search.layers.map(x=>[x.depth,x.evaluated,x.retained])));out.append(search);const evolution=infoBlock('Evolution · kampfbasierte Kandidatensuche');evolution.append(el('p','Eltern nach Screening-Ergebnis gewählt, unveränderte Elite bleibt erhalten. Neue Karten, Talente, Positionen, Kreuzungen und zufällige Decks werden gegen denselben Gegnerpool getestet. Finale mit unbenutzten Seeds.'),table(['Generation','Neue Decks','Kartenwechsel','Talentwechsel','Position','Kreuzung','Zufall','Bester Screening-Score vorher / nachher'],q.evolution.map(x=>[x.generation,x.children,x.operators.card,x.operators.talent,x.operators.position,x.operators.crossover,x.operators.random,fmtV2((x.before??0)*100)+' / '+fmtV2((x.after??0)*100)])));out.append(evolution);
 if(q.meta?.schema==='spamdesk-benchmark-v1'){const m=q.meta,box=infoBlock('Manueller Benchmark · keine Ranked-Statistik');box.append(el('p',m.source+' · Patch '+m.patch+' · '+m.selectedDecks+'/'+m.importedDecks+' gewählte Testdecks. Gleichgewichtet; keine beobachtete Häufigkeit, keine empirische Meta-Abdeckung. Talente und Positionen sind Annahmen.'),table(['Gegner','Gewicht','Karten / angenommene Talente'],q.refs.map(r=>[r.name,maPct(r.weight),r.cards.map(k=>name(k.id)+' · '+talentName(k.id,k.slot)).join(' / ')])));if(m.skipped.length)box.append(el('p',m.skipped.length+' Varianten nicht modellierbar; siehe Export.','notice'));out.append(box);}else if(q.meta){const m=q.meta,box=infoBlock('Importierte Ranked-Meta · Stichprobe');box.append(el('p',m.source+' · '+m.patch+' · '+m.from+' bis '+m.to+' · '+m.rankScope+' · '+m.selectedAppearances+'/'+m.totalAppearances+' Deckauftritte ('+maPct(m.coverage)+') abgedeckt. '+m.selectedDecks+'/'+m.importedDecks+' importierte Varianten; '+m.unknownTalentDecks+' mit unbekanntem Talent, '+m.unknownOrderDecks+' mit unbekannter Reihenfolge. Nur gewählte Auftritte normiert; keine globale oder reale Siegquote. Quellangaben vom Importeur, nicht unabhängig verifiziert.'),table(['Gegner','Auftritte','Gewicht','Talent unbekannt','Reihenfolge'],q.refs.map(r=>[r.name,r.appearances,maPct(r.weight),r.unknownTalentSlots,r.orderKnown?'Bekannt':'Annahme'])));if(m.skipped.length)box.append(el('p',m.skipped.length+' Varianten nicht modellierbar; siehe Export.','notice'));out.append(box);}const refs=infoBlock('Fester Referenzpool');if(q.referenceStats){const r=q.referenceStats;refs.append(el('p',q.budget.label+' · '+r.actual+'/'+r.target+' Referenzen · '+r.distinctCards+' verschiedene Karten · maximale Wiederholung insgesamt '+r.maxReuse+', synthetisch '+r.maxSyntheticReuse+'. Eigene/Archiv/Synthetisch: '+r.sources.saved+'/'+r.sources.archive+'/'+r.sources.synthetic+' · Meta '+r.sources.meta+'.'),table(['Häufigste Karten','In Referenzen','Davon synthetisch'],r.usage.slice(0,8).map(x=>[name(x.id),x.total,x.synthetic])));if(r.actual<r.target||r.maxSyntheticReuse>2)refs.append(el('p','Zielzahl oder Diversitätsgrenze aufgrund verfügbarer Archetypen nicht vollständig erreicht.','notice'));}refs.append(table(['Gegner','Quelle','Karten / Talente'],q.refs.map(r=>[r.name,({saved:'Eigenes Deck',archive:'Bestätigt menschliches Ranked-Archiv',synthetic:'Synthetische Katalog-Referenz',meta:q.meta?.schema==='spamdesk-benchmark-v1'?'Manueller Benchmark':'Importierte Ranked-Meta'})[r.source],r.cards.map(k=>name(k.id)+' · '+talentName(k.id,k.slot)).join(' / ')])));out.append(refs);
 const selection=infoBlock('Vielfalt und frühere Gewinner');selection.append(el('p',q.finalSelection.distinctSets+' unterschiedliche Kartensets im Finale · höchstens zwei Varianten je Kartenset · '+q.finalSelection.reserved.length+' reservierte Benchmark-Plätze. Favoriten: '+q.archiveStats.added+' neu berücksichtigt, '+q.archiveStats.duplicate+' bereits als gespeichertes Deck vorhanden, '+q.archiveStats.invalid+' nicht verfügbar / fixiert / nicht kompilierbar. '+(q.archiveStats.saved??0)+' Kartensets für spätere Läufe übernommen.'));if(q.archiveStats.warning)selection.append(el('p','Favoritenspeicher: '+q.archiveStats.warning,'notice'));out.append(selection);if(q.refineSelection){const deep=infoBlock('Vertiefte Vorauswahl');deep.append(el('p',q.refineSelection.keys.length+' Kandidaten · '+q.refineSelection.distinctSets+' Kartensets · '+q.refineSelection.basePerCell+' + '+(q.refineSelection.perCell-q.refineSelection.basePerCell)+' = '+q.refineSelection.perCell+' Ranked-Kämpfe je Gegner. Nur vertieft geprüfte, technisch gültige Kandidaten gelangen ins Finale. Alte und zusätzliche Stichprobe werden nach Anzahl Kämpfe zusammengeführt; Finale nutzt separate Seeds.'),table(['Deck','Screening','Vertieft','Schlechtestes Szenario','Finale'],q.screened.filter(r=>r.refined).sort((a,b)=>Number(b.refined.eligible)-Number(a.refined.eligible)||b.refined.score-a.refined.score||a.key.localeCompare(b.key)).map(r=>[r.cards.map(k=>name(k.id)).join(' / '),fmtV2(r.screen.score*100),fmtV2(r.refined.score*100),maPct(r.refined.worst),r.final?'Getestet':r.refined.eligible?'Nicht ausgewählt':'Technisch ausgeschlossen'])));out.append(deep);}const result=infoBlock('Finales Ranking – neue, unabhängige Simulations-Seeds');result.append(el('p',(q.scoringMode==='ranked-shop-only'?'Ranked-Score = 70 % '+(q.meta&&q.meta.schema!=='spamdesk-benchmark-v1'?'nach Auftritten gewichtete ':'gleichgewichtete ')+'mittlere Shop-Siegquote + 30 % schlechteste Shop-Matchup-Siegquote. Ohne Shop nur separate Kontrolle, Gewicht 0 %. ':'Score = 70 % mittlere + 30 % schlechteste Szenario-Siegquote. ')+' '+(q.budget?.final??40)+' Finalkämpfe mit Shop und zusätzlich gleich viele Kontrollkämpfe ohne Shop je Gegner; weiterhin kleine Stichproben, kein globales Optimum. Je ein Platz für das beste gültige gespeicherte Deck und einen früheren Finalisten (sofern vorhanden); zuerst verschiedene Kartensets, dann höchstens zwei Varianten je Set. Weniger Finalisten möglich. Offene Kämpfe zählen nicht als Siege. Ungültige Zustände und Aktivierungslimit im Ranked-Szenario schliessen die Rangwertung aus; Kontrollfehler werden separat berichtet, übrige Modelllücken bleiben Warnungen.'),table(['Rang','Deck','Ranked-Score / 100','Ø Siege mit Shop','Schlechtestes Shop-Matchup','Startdifferenz','Offen (Ranked)'],q.results.map((r,i)=>[i+1,r.cards.map(k=>name(k.id)).join(' / '),fmtV2(r.final.score*100),maPct(r.final.mean),maPct(r.final.worst),fmtV2(r.final.startDelta*100)+' PP',r.final.open+'/'+r.final.n])));out.append(result);if(q.scoringMode==='ranked-shop-only'||q.meta)result.append(table(['Referenzrang','Deck','Ohne Tox (Kontrolle, 0 %)','Mit Tox (Ranked, 100 %)'],q.results.map((r,i)=>[i+1,r.name,maPct(r.final.byScenario.off),maPct(r.final.byScenario.expanded??r.final.byScenario.partial)])));
 for(const [i,r] of q.results.entries()){const f=r.final,b=infoBlock('#'+(i+1)+' · '+r.cards.map(k=>name(k.id)).join(' / '));b.append(el('p',r.cards.map((k,j)=>(j+1)+'. '+name(k.id)+' · '+talentName(k.id,k.slot)).join(' | ')),table(['Gegner','Shop','S / N / Offen','Ø Runden','Siegquote'],f.cells.map(x=>[x.reference,x.scenario==='off'?'Ohne Shop (Kontrolle)':x.scenario+' (Ranked)',x.w+' / '+x.l+' / '+x.open,fmtV2(x.rounds),maPct(x.rate)])),el('p','Ranked-Modelllücken in '+f.unmodelled+' Laufzeitfällen. '+(f.control?'Kontrolle: '+f.control.n+' Kämpfe, '+f.control.open+' offen, '+(f.control.invalid+f.control.castLimits)+' technische Fehler, '+f.control.unmodelled+' Modelllücken. ':'')+'Statische Kataloglücken: '+r.compiled.reduce((n,c)=>n+c.issues.length,0)+'. Referenzlücken siehe Export. Keine reale Kalibrierung.','notice'));simLaunch(b,r.cards);out.append(b);}
 if(q.tournament?.pairs.length){const t=q.tournament,block=infoBlock('Finalisten-Turnier · direkte Duelle'),rank=new Map(t.keys.map((k,i)=>[k,i+1])),labels=k=>'#'+rank.get(k),byKey=new Map(q.results.map(r=>[r.key,r]));block.append(el('p',t.pairs.length+' direkte Paarungen · '+t.fights+' Kämpfe · '+t.seeds.length*2+' je Paarung und Shop · separate Seeds. Beide Startseiten pro Seed. Turnier-Siege / alle Kämpfe; offene Kämpfe zählen für beide nicht als Siege. Technische Fehler schliessen beide betroffenen Decks nur vom Turnierranking aus. Referenzranking und automatische Favoriten bleiben unverändert.'),table(['Turnierrang','Referenzrang / Deck','S / N / Offen','Ø Siege','Ohne Shop','Mit Shop','Fehler / Lücken'],t.ranking.map((x,i)=>[x.eligible?i+1:'–',labels(x.key)+' · '+byKey.get(x.key).cards.map(k=>name(k.id)).join(' / '),x.w+' / '+x.l+' / '+x.open,maPct(x.rate),maPct(x.byScenario.off.rate),maPct((x.byScenario.expanded||x.byScenario.partial).rate),(x.invalid+x.castLimits)+' / '+x.unmodelled])));for(const scenario of q.scenarios){const cells=new Map();for(const p of t.pairs){const z=p.cells.find(x=>x.scenario===scenario.id);cells.set(p.a+'~'+p.b,maPct(z.w/z.n));cells.set(p.b+'~'+p.a,maPct(z.l/z.n));}block.append(el('h4',scenario.id==='off'?'Ohne Tox-Shop – Siegquote Zeile gegen Spalte':'Mit Tox-Shop – Siegquote Zeile gegen Spalte'),table(['Deck',...t.keys.map(labels)],t.keys.map(a=>[labels(a),...t.keys.map(b=>a===b?'–':cells.get(a+'~'+b))])));}block.append(el('h4','Alle direkten Paarungen'),table(['Deck A','Deck B','Shop','Siege A / B / Offen','Ø Runden','Fehler / Lücken'],t.pairs.flatMap(p=>p.cells.map(z=>[labels(p.a),labels(p.b),z.scenario,z.w+' / '+z.l+' / '+z.open,fmtV2(z.rounds),(z.invalid+z.castLimits)+' / '+z.unmodelled]))));out.append(block);}
 if(!q.results.length)out.append(el('p','Keine technisch gültigen Finalisten. Bitte Modelllücken und Ausschlüsse prüfen.','notice'));const screen=infoBlock('Vorauswahl (separate Stichprobe)');screen.append(table(['Deck','Quelle','Statisch','Screening-Score','Finale'],q.screened.map(r=>[r.cards.map(k=>name(k.id)).join(' / '),r.source,r.staticScore==null?'–':fmtV2(r.staticScore),fmtV2(r.screen.score*100),r.final?r.final.eligible?'Getestet':'Technisch ausgeschlossen':r.screen.eligible?'Nicht im Finale':'Technisch ausgeschlossen'])));out.append(screen);
 if(q.excluded.length)out.append(el('p',q.excluded.length+' Kandidaten nicht kompilierbar (Details im Export).','notice'));if(q.anomalies.length)out.append(el('p',q.anomalies.length+' auffällige Kämpfe mit Seed, Startseite und Ursachenhinweisen im Export. Importiere den Bericht in die Fehlerdiagnose für vollständige Protokolle.','notice'));
 const dl=el('button','Kampf-Optimizer als JSON exportieren'),named=cards=>cards.map(k=>({...k,cardName:name(k.id),talentName:talentName(k.id,k.slot)})),clean=r=>{const {compiled,...rest}=r;return {...rest,cards:named(r.cards),coverage:compiled.map(c=>({id:c.id,slot:c.slot,issues:c.issues}))};};dl.onclick=()=>download('SPAM-Kampfoptimizer-'+q.optimizer+'.json',JSON.stringify({...q,refs:q.refs.map(r=>({...r,cards:named(r.cards)})),screened:q.screened.map(clean),results:q.results.map(clean),rejected:q.rejected.map(clean)},null,2),'application/json');out.append(dl);
}
function simLaunch(c,p){const b=el('button','Im Kampflabor testen');b.onclick=()=>{simPreset=p.map(x=>({id:x.id,slot:x.slot??x.talent??0}));go('Simulation');};c.append(b);}
function renderSimulation(c){
 c.append(el('p','Kampflabor Beta '+B4_VERSION+' · Zwei Vier-Karten-Decks treten lokal gegeneinander an. Modell-Siege sind keine reale Ranked-Winrate.'));
 if(byId.size<4){c.append(el('p','Bitte zuerst einen vollständigen Katalog laden.','notice'));return;}
 const audit=el('details');audit.append(el('summary','Katalog-Audit: alle Karten und Talente prüfen'));const auditBtn=el('button','Katalog lokal prüfen'),auditOut=el('div');audit.append(auditBtn,auditOut);c.append(audit);auditBtn.onclick=()=>{const rows=b4AuditCatalog(byId,catalog.version),gaps=rows.filter(x=>x.issues.length);auditOut.replaceChildren(el('p',byId.size+' Karten · '+rows.length+' Karten-/Talentvarianten · '+gaps.length+' mit offenen Regeln. Unterstützt bedeutet nicht serververifiziert.'),table(['Karte / Talent','Modellabdeckung','Offene Punkte'],gaps.map(x=>[name(x.id)+' · '+talentName(x.id,x.slot),x.supported+'/'+x.total,x.issues.join(' · ')])));};
 const controls=el('div',undefined,'sim-grid'),own=new Map(data.cards.map(k=>[k.id,k])),cards=[...byId.values()].sort((a,b)=>a.name.localeCompare(b.name,'de')),saved=data.decks.filter(d=>d.cards.length===4&&new Set(d.cards.map(k=>k.id)).size===4&&d.cards.every(k=>byId.has(k.id)));
 const setOptions=(select,values)=>{select.replaceChildren();for(const [v,label] of values){const o=el('option',label);o.value=String(v);select.append(o);}};
 function editor(label,index){
  const box=infoBlock(label),preset=el('select'),policy=el('select'),rows=[];setOptions(preset,[['','Individuell'],...saved.map((d,i)=>[i,d.name||'Deck '+(i+1)])]);setOptions(policy,[['adaptive','Adaptiv: dynamische Aktions- und Zielplanung (Beta)'],['focus','Fokus: geringste effektive LP'],['strategic','Strategisch: Bedrohung und LP (Beta)'],['weakness','Niedrigste Elementresistenz'],['random','Zufälliges Ziel']]);box.append(el('p','Gespeichertes Deck laden'),preset,el('p','Kampfstrategie / Zielauswahl'),policy);
  for(let i=0;i<4;i++){const row=el('div',undefined,'sim-card-row'),card=el('select'),talent=el('select'),art=el('div',undefined,'sim-thumb');card.setAttribute('aria-label',label+' Karte '+(i+1));talent.setAttribute('aria-label',label+' Talent '+(i+1));setOptions(card,[['','Karte auswählen'],...cards.map(k=>[k.id,k.name+(own.has(k.id)?' · im Besitz':'')])]);function update(slot=0){const k=byId.get(card.value);setOptions(talent,[[0,'Talentlos'],...list(k?.talents).filter(t=>Number.isInteger(t.slot)&&t.slot>0&&t.slot<=3).map(t=>[t.slot,t.name+(own.get(k.id)?.talents.includes(t.slot)?' · frei':' · hypothetisch')])]);talent.value=String(slot);if(talent.value==='')talent.value='0';art.replaceChildren();if(k)art.append(artFigure(k.id,'tiny'));}card.onchange=()=>{preset.value='';update()};talent.onchange=()=>{preset.value=''};row.append(art,card,talent);box.append(row);rows.push({card,talent,update});}
  function fill(deck){rows.forEach((r,i)=>{r.card.value=deck[i]?.id||'';r.update(deck[i]?.slot??deck[i]?.talent??0)});}
  preset.onchange=()=>{if(preset.value!=='')fill(saved[Number(preset.value)].cards);};
  if(saved[index]){preset.value=String(index);fill(saved[index].cards);}else if(saved[0]){preset.value='0';fill(saved[0].cards);}else fill([...own.keys()].filter(id=>byId.has(id)).slice(0,4).map(id=>({id,slot:0})));
  if(index===0&&simPreset){preset.value='';fill(simPreset);}controls.append(box);return {rows,policy,preset,get:()=>rows.map(r=>({id:r.card.value,slot:Number(r.talent.value)}))};
 }
 const A=editor('Deck A',0),B=editor('Deck B',1);c.append(controls);const form=el('div',undefined,'meta-controls'),n=el('select'),rounds=el('select'),engine=el('select'),shop=el('select'),banA=el('select'),banB=el('select'),terrain=el('select'),seed=el('input'),run=el('button','Kämpfe simulieren','primary'),validate=el('button','Robustheit prüfen'),validationN=el('select'),stop=el('button','Abbrechen'),out=el('div');setOptions(n,[[100,'100 Kämpfe'],[500,'500 Kämpfe'],[1000,'1’000 Kämpfe'],[2000,'2’000 Kämpfe']]);n.value='500';setOptions(validationN,[[20,'20 je Seed-Block (schnell)'],[40,'40 je Seed-Block (Standard)'],[100,'100 je Seed-Block (vertieft)']]);validationN.value='40';setOptions(rounds,[[8,'8 Runden'],[12,'12 Runden'],[19,'19 Runden (vor Overtime)'],[40,'40 Runden (mit Overtime)']]);rounds.value='40';setOptions(engine,[['b4','Neue Ereignis-Engine '+B4_VERSION],['legacy','Klassisches Modell 0.3']]);setOptions(shop,[['expanded','Erweiterter Tox-Shop (historische Daten + bekannte Patches, Beta)'],['partial','Tox-Teilszenario (Hearts, Berserk, AoE)'],['off','Ohne Tox (Kontrolltest)']]);shop.value='off';for(const x of [banA,banB])setOptions(x,[['','Kein Bann'],...B4_SHOP_ROWS.map(([f])=>[f,f])]);setOptions(terrain,[['','Kein Gelände (Kontrolle)'],...ELS.map(e=>[e,e])]);seed.type='number';seed.min='0';seed.max='4294967295';seed.step='1';seed.value='42';stop.disabled=true;
 for(const [label,node] of [['Engine',engine],['Stichprobe',n],['Validierung',validationN],['Max. Runden',rounds],['Shop-Szenario',shop],['Tox-Bann A (erweiterter Shop)',banA],['Tox-Bann B (erweiterter Shop)',banB],['Arena-Gelände (neue Engine)',terrain],['Zufalls-Seed',seed]]){const f=el('label',undefined,'shop-field');f.append(el('span',label),node);form.append(f);}c.append(form);const buttons=el('div',undefined,'row');buttons.append(run,validate,stop);c.append(buttons,out);
 const method=el('details');method.append(el('summary','Modellregeln und Grenzen'),el('p','Engine '+B4_VERSION+': zusätzliche katalogbasierte Talentereignisse (Tod, Heilung, Echo, Krit, Spamtons, Resistenzen, Start- und Zugbeginn), getrennte Ziel- und Elementzufälle, Slot-Ersatz und Evolution mit ausdrücklich approximierten Regeln; korrigierte Grundschadens- und Heilungsformel; Echo, Reset und reduzierte Cooldowns können im selben Zug weitere Aktionen auslösen. Sicherheitslimit 256 Aktivierungen pro Zug; betroffene Kämpfe bleiben offen. Gift speichert die Max-LP bei Anwendung. Fehlende-LP-Bonusschaden nutzt historische 50 % als markierte Annahme. Treffer und Heilungen werden mit Ziel und LP protokolliert. Kein vollständig verifiziertes Spielmodell.'),el('p','Adaptive Kampf-KI (Beta) bewertet vor jeder Aktion Schaden, Kill-Chancen, Heilung, Kontrolle, Element-Synergien, Kosten und Zielbedrohung; kurze deterministische Erwartungswert-Heuristik (kein optimaler Spielagent, keine Kenntnis zukünftiger Zufallswürfe). Alte Zielmodi bleiben verfügbar. Reihenfolge, Statusdauer, Wurfgranularität, Shop und Overtime bleiben approximiert. Optionales Gelände (+5 Elementpunkte auf beiden Seiten); erweiterter Shop mit historischen Preisen plus bekannten Patch-Anpassungen, Glückstabelle 1.31.2 (Interpolation bei halben Werten), unterschiedlichen Angeboten, Casino/Erstkauf-Rückerstattung/Startglück und Kauf-/Spar-/Reroll-Heuristik (maximal vier Rerolls); kein vollständiger aktueller Shop, keine reale Winrate. AoE und Jackpot-Spezialregeln sind nicht abschliessend verifiziert. Unterstützte Codes bedeuten nicht automatisch exakte Spielmechanik.'));c.append(method);
 let cancelled=false;
 stop.onclick=()=>{cancelled=true;stop.disabled=true;};
 run.onclick=async()=>{const snapshot=data,cat=catalog,rawA=A.get(),rawB=B.get(),seedNum=Number(seed.value);if(!Number.isInteger(seedNum)||seedNum<0||seedNum>4294967295){out.replaceChildren(el('p','Seed muss eine ganze Zahl von 0 bis 4294967295 sein.','notice'));return;}
  const inputs=[n,validationN,rounds,engine,shop,banA,banB,terrain,seed,A.policy,B.policy,A.preset,B.preset,...[...A.rows,...B.rows].flatMap(x=>[x.card,x.talent])];inputs.forEach(x=>x.disabled=true);run.disabled=true;validate.disabled=true;stop.disabled=false;cancelled=false;out.replaceChildren();
  try{const modern=engine.value==='b4';if(!modern&&shop.value==='expanded')throw Error('Erweiterter Tox-Shop benötigt die Ereignis-Engine.');if(shop.value==='expanded'&&cat.version!=='1.32')throw Error('Erweiterter Shop: Referenzszenario derzeit nur für Katalog 1.32 eingerichtet.');const compile=modern?b4CompileDeck:simCompileDeck,a=compile(rawA,byId,catalog.version),b=compile(rawB,byId,catalog.version),coverage=infoBlock('Modellabdeckung');
   for(const [label,deck] of [['A',a],['B',b]]){const total=deck.reduce((s,p)=>s+p.total,0),ok=deck.reduce((s,p)=>s+p.supported,0);coverage.append(el('p','Deck '+label+': '+ok+'/'+total+' Fähigkeiten, Passive und Talent-Aktionen modelliert. Anzahl ist keine gewichtete Abdeckung.'),table(['Karte','Nicht modelliert'],deck.map(p=>[name(p.id),p.issues.join(' · ')||'–'])));}out.append(coverage);if(shop.value==='expanded')out.append(el('p','Erweiterter Shop: '+B4_SHOP_TOX.length+' Varianten in '+B4_SHOP_ROWS.length+' Familien; historische Referenz (1.28.1) plus bekannte 1.30/1.32-Patches, approximierte Glückskurve, gleichgewichtete Ziehung innerhalb der eingeschränkten Seltenheitspools. Kein vollständiger aktueller Shop. Maximal zwei modellierte Rerolls pro Shop, Banns als Szenariovorgabe für beide Decks.','notice'));
   if(![a,b].every(deck=>deck.some(p=>p.abilities.some(x=>x.actions.some(y=>y.kind==='damage')))))throw Error('Mindestens ein Deck hat keine modellierbare Schadensfähigkeit. Keine sinnvolle Kampfbewertung.');
   const status=el('p','Simulation startet …','notice');out.append(status);
   const s=await simBatch(a,b,{engine:engine.value,abilityPool:modern?b4AbilityPool(byId,cat.version):[],passivePool:[...new Map([...byId.values()].flatMap(c=>list(c.skills)).map(s=>[s.id,s])).values()],n:Number(n.value),rounds:Number(rounds.value),shop:modern?shop.value==='expanded'?'expanded':shop.value==='partial':shop.value!=='off',shopBans:[banA.value,banB.value].filter(Boolean),terrain:terrain.value,seed:seedNum,policy:[A.policy.value,B.policy.value].map(v=>!modern&&v==='adaptive'?'focus':v)},(done,total)=>{status.textContent=done+'/'+total+' Kämpfe simuliert';},()=>cancelled||!c.isConnected||data!==snapshot||catalog!==cat);
   status.textContent='Abgeschlossen · Seed '+seedNum+' · Modell '+(modern?B4_VERSION:SIM_VERSION)+' · Katalog '+catalog.version;
   const diag=infoBlock('Kampfdiagnose – werden Fähigkeiten ausgeführt?');diag.append(table(['Deck','Ø Aktivierungen (inkl. Fehlschläge)','Ø Schadentreffer','Ø effektiver Angriffsschaden','Ø Overtime-LP-Verlust','Ø Tox-Käufe','Ø Spamtons ausgegeben','Ø Rerolls (erweitert)','Ø Shop-Skips (erweitert)'],s.diagnostics.map((x,i)=>['Deck '+(i?'B':'A'),fmtV2(x.casts/s.n),fmtV2(x.hits/s.n),fmtV2(x.damage/s.n),fmtV2(x.overtime/s.n),fmtV2(x.buys/s.n),fmtV2(x.spent/s.n),fmtV2(x.rerolls/s.n),fmtV2(x.skips/s.n)])),el('p','Kämpfe ohne effektiven Angriffsschaden: '+s.zeroDamage+' / '+s.n+' · Overtime und Max-LP-Effekte zählen nicht als Angriffsschaden.'));out.append(diag);if(s.timeout/s.n>.5||s.zeroDamage>0||s.overtime/s.n>.5)out.append(el('p','Achtung: Viele offene, schadenslose oder erst in der Overtime beendete Kämpfe können auf unzureichende Modellabdeckung hinweisen. Nicht als belastbare Siegprognose verwenden.','notice'));
   if(s.castLimits)out.append(el('p','Aktivierungslimit erreicht: '+s.castLimits+' / '+s.n+' Kämpfe. Diese Fälle sind offen, keine Siege.','notice'));if(s.unmodelled)out.append(el('p','Nicht modellierte Laufzeit-Ereignisse in '+s.unmodelled+' / '+s.n+' Kämpfen.','notice'));const incomplete=!!s.castLimits||!!s.unmodelled||[a,b].some(deck=>deck.some(p=>p.issues.length));out.append(el('p',incomplete?'Unvollständiges Modell – keine belastbare Deck-Siegquote.':'Teilszenario, nicht auf reale Spiele kalibriert.','notice'));const stats=el('div',undefined,'grid ma-summary');for(const [v,label] of [[maPct(s.preW/s.n),'A vor Overtime'],[maPct(s.preL/s.n),'B vor Overtime'],[maPct((s.w-s.preW)/s.n),'A in Overtime'],[maPct((s.l-s.preL)/s.n),'B in Overtime'],[maPct((s.timeout-s.draw-s.castLimits)/s.n),'Rundenlimit'],[maPct(s.castLimits/s.n),'Aktivierungslimit'],[maPct(s.draw/s.n),'Gleichzeitige Auslöschung'],[fmtV2(s.rounds/s.n),'Ø Runden'],[maPct(s.overtime/s.n),'Overtime erreicht']])stats.append(stat(v,label));out.append(stats);
   const split=infoBlock('Ergebnis nach Startspieler');split.append(table(['Start','Kämpfe','A gewinnt','B gewinnt','Limit'],s.first.map((x,i)=>['Deck '+(i?'B':'A'),x.n,x.w,x.l,x.timeout])),el('p','Alle Prozentwerte beziehen sich auf alle simulierten Kämpfe. Limitfälle bleiben offen; keine echte Spiel-Winrate.'));out.append(split);
   const hist=data.matches.filter(m=>m.mode==='Ranked'&&m.bot===false&&maComplete(m.cards)&&maComplete(m.opponent)&&deckKeyV2(m.cards)===deckKeyV2(rawA)&&deckKeyV2(m.opponent)===deckKeyV2(rawB)),hs=maEmpty();for(const m of hist)maAdd(hs,m);
   out.append(el('p','Realer Archivvergleich (A als eigenes Deck, B als Gegner, gleiche Karten/Talente, Reihenfolge ignoriert): '+hs.w+' S / '+hs.l+' N · '+maPct(maRate(hs))+' · n='+hist.length+'. Keine automatische Kalibrierung.','notice'));
   for(const [i,team] of s.teams.entries()){const b=infoBlock('Deck '+(i?'B':'A')+' · Leistung pro Karte');b.append(table(['Karte / Talent','Ø effektiver Schaden','Ø effektive Heilung','Ø Kills','Überlebt am Ende'],team.map(x=>[name(x.id)+' · '+talentName(x.id,x.slot),fmtV2(x.damage/s.n),fmtV2(x.heal/s.n),fmtV2(x.kills/s.n),maPct(x.survive/s.n)])));out.append(b);}
   const ex=infoBlock('Beispielkampf #1');ex.append(el('p','Start: Deck A · '+(s.example.draw?'Gleichzeitige Auslöschung':s.example.winner===null?'Rundenlimit':s.example.winner===0?'A gewinnt':'B gewinnt')+' · kumulierte Werte nach jedem Zug.'),table(['Runde','Am Zug','LP A / B','Lebende A / B','Schaden A / B','Heilung A / B','Aktivierungen A / B','Spamtons A / B','Overtime-LP-Verlust A / B'],s.example.trace.map(x=>[x.round,x.side?'B':'A',x.hp.join(' / '),x.alive.join(' / '),x.damage.join(' / '),x.heal.join(' / '),x.casts.join(' / '),x.spamtons.join(' / '),x.overtime.join(' / ')])));const events=el('details');events.append(el('summary','Aktionsprotokoll des Beispielkampfs'),table(['Runde / Seite','Karte','Fähigkeit / Tox','Ziel','Ziel-LP vorher → nachher','Schaden','Heilung'],s.example.trace.flatMap(x=>x.events.map(e=>[x.round+' / '+(x.side?'B':'A'),e.card?name(e.card):'–',e.type==='cast'?e.ability+(e.critical?' · Krit':'')+(e.chance===undefined?'':' · Kritchance '+Math.round(e.chance*100)+'%')+(e.branch==null?'':' · Wahl '+e.branch):e.type==='miss'?e.ability+' (Fehlschlag)':e.type==='plan'?'KI: '+e.ability+' · Nutzen '+fmtV2(e.score)+(e.branch==null?'':' · Wahl '+e.branch)+(e.ally?' · Verbündeter '+name(e.ally):''):e.type==='shop'?e.kind+' '+(e.element||'')+' '+e.value+' / '+e.cost+' Spamtons':e.type==='shop-offers'?'Angebote: '+e.offers.map(o=>o.id+' ('+o.cost+')').join(', ')+' · Glück '+e.luck:e.type==='reroll'?'Reroll −'+e.cost+' Spamtons':e.type==='skip'?'Shop übersprungen'+(e.reason?' · '+e.reason:''):e.type+' '+(e.element||'')+' '+(e.value??''),e.target?name(e.target)+' ('+(e.targetSide?'B':'A')+')':'–',e.hpBefore===undefined?'–':e.hpBefore+' → '+e.hpAfter,e.damage??'–',e.heal??'–']))));ex.append(events);const traceSettings={engine:engine.value,rounds:Number(rounds.value),shop:shop.value,shopBans:shop.value==='expanded'?[banA.value,banB.value].filter(Boolean):[],shopReference:shop.value==='expanded'?'historical-1.28.1-plus-known-1.30-1.32-patches':null,terrain:terrain.value,policy:[A.policy.value,B.policy.value].map(v=>!modern&&v==='adaptive'?'focus':v)},exportFight=el('button','Beispielkampf als JSON exportieren');exportFight.onclick=()=>download('SPAM-Kampf-'+(modern?B4_VERSION:SIM_VERSION)+'-Seed-'+seedNum+'.json',JSON.stringify({schema:'spamdesk-battle-trace-v1',model:modern?B4_VERSION:SIM_VERSION,catalog:cat.version,seed:seedNum,settings:traceSettings,decks:[rawA,rawB],coverage:[a,b].map(d=>d.map(p=>({id:p.id,slot:p.slot,issues:p.issues}))),fight:s.example},null,2),'application/json');ex.append(exportFight);out.append(ex);
  }catch(e){out.append(el('p',e.message,'notice'));}finally{inputs.forEach(x=>x.disabled=false);run.disabled=false;validate.disabled=false;stop.disabled=true;}
 };
 validate.onclick=async()=>{const snapshot=data,cat=catalog,rawA=A.get(),rawB=B.get(),seedNum=Number(seed.value);if(!Number.isInteger(seedNum)||seedNum<0||seedNum>4294967295){out.replaceChildren(el('p','Ungültiger Seed.','notice'));return;}if(engine.value!=='b4'||shop.value==='expanded'&&cat.version!=='1.32'){out.replaceChildren(el('p','Robustheitsprüfung benötigt die Ereignis-Engine; erweiterter Shop nur für 1.32.','notice'));return;}
  const inputs=[n,validationN,rounds,engine,shop,banA,banB,terrain,seed,A.policy,B.policy,A.preset,B.preset,...[...A.rows,...B.rows].flatMap(x=>[x.card,x.talent])];inputs.forEach(x=>x.disabled=true);run.disabled=true;validate.disabled=true;stop.disabled=false;cancelled=false;out.replaceChildren();const status=el('p','Robustheitsprüfung startet …','notice');out.append(status);
  try{const a=b4CompileDeck(rawA,byId,cat.version),b=b4CompileDeck(rawB,byId,cat.version);if(![a,b].every(d=>d.some(p=>p.abilities.some(x=>x.actions.some(y=>y.kind==='damage')))))throw Error('Mindestens ein Deck ohne modellierten Angriff.');const settings={version:cat.version,seed:seedNum,perBlock:Number(validationN.value),rounds:Number(rounds.value),shop:shop.value==='expanded'?'expanded':shop.value==='partial',shopBans:[banA.value,banB.value].filter(Boolean),terrain:terrain.value,policy:[A.policy.value,B.policy.value]};const report=await b4Validate(a,b,{...settings,abilityPool:b4AbilityPool(byId,cat.version),passivePool:[...new Map([...byId.values()].flatMap(c=>list(c.skills)).map(s=>[s.id,s])).values()]},(done,total)=>{status.textContent=done+'/'+total+' Validierungskämpfe';},()=>cancelled||!c.isConnected||snapshot!==data||cat!==catalog);status.textContent='Abgeschlossen · '+report.total+' Kämpfe · drei Seed-Blöcke · '+report.extraDiagnosticFights+' zusätzliche Diagnosekämpfe';
  const pct=maPct,pp=x=>(100*x).toFixed(1).replace('.',',')+' PP',summary=infoBlock('Robustheit und Modell-Sensitivität');summary.append(el('p','Alle Siege bezogen auf alle Kämpfe, offene Fälle separat. Konservative 95%-Monte-Carlo-Intervalle auf Startspieler-Paaren; keine Unsicherheit über Spielregeln oder reale Winrate.'),table(['Szenario','A-Siege','B-Siege','Offen','95%-MC-Intervall A','Startvorteil A','Seed-Spanne A','Ø Runden','Overtime'],report.report.map(r=>{const s=r.summary;return [r.scenario.label,pct(s.w/s.n),pct(s.l/s.n),pct(s.open/s.n),s.interval.map(pct).join(' – '),pp(s.startDelta),pp(s.seedSpread),fmtV2(s.avgRounds),pct(s.overtime)];})));out.append(summary);
  const checks=infoBlock('Technische Konsistenz');checks.append(table(['Szenario','Ungültige Zustände','Nicht modellierte Laufzeit-Ereignisse (Kämpfe)','Aktivierungslimit','Ohne Schaden','Reproduzierbar','A/B-Tausch: Ergebnis','A/B-Tausch: Zustand'],report.report.map(r=>[r.scenario.label,r.summary.invalid,r.summary.unmodelled,r.summary.castLimits,r.summary.zeroDamage,r.checks.filter(x=>x.deterministic).length+'/3',r.checks.filter(x=>x.swapWinner).length+'/3',r.checks.filter(x=>x.swapState).length+'/3'])),el('p','A/B-Tausch ist ein Diagnosetest: Abweichungen können auf feste Reihenfolgen oder Zufallszuordnung hinweisen; keine automatische Fehlerkorrektur.'));out.append(checks);
  const blocks=infoBlock('Ergebnisse pro Seed-Block');blocks.append(table(['Szenario','Block','Kämpfe','A-Siege','B-Siege','Offen'],report.report.flatMap(r=>r.summary.blocks.map(x=>[r.scenario.label,x.block+1,x.n,x.w,x.l,x.open]))));out.append(blocks);
  const historical=snapshot.matches.filter(m=>m.mode==='Ranked'&&maComplete(m.cards)&&maComplete(m.opponent)&&deckKeyV2(m.cards)===deckKeyV2(rawA)&&deckKeyV2(m.opponent)===deckKeyV2(rawB)),archive=[['Bestätigte Menschen',historical.filter(m=>m.bot===false)],['Botstatus unbekannt',historical.filter(m=>m.bot==null)],['Bestätigte Bots',historical.filter(m=>m.bot===true)]].map(([label,ms])=>({label,n:ms.length,w:ms.filter(m=>m.result==='Sieg').length,l:ms.filter(m=>m.result==='Niederlage').length}));const real=infoBlock('Archivvergleich – keine Kalibrierung');real.append(table(['Gruppe','Partien','Siege','Niederlagen'],archive.map(x=>[x.label,x.n,x.w,x.l])),el('p','Exakte Deck-/Talent-Kombination, A eigenes Deck, Reihenfolge ignoriert. Patch, Shop und Spielentscheidungen im Archiv nicht vollständig bekannt. Keine realen Replay-Daten.'));out.append(real);
  const issues=[a,b].map(d=>d.map(p=>({id:p.id,slot:p.slot,issues:p.issues})));const button=el('button','Validierungsbericht als JSON exportieren');button.onclick=()=>download('SPAM-Validierung-'+B4_VERSION+'-Seed-'+seedNum+'.json',JSON.stringify({...report,settings,decks:[rawA,rawB],coverage:issues,archive},null,2),'application/json');out.append(button,el('p','Modelllücken bleiben offen. Robustheit bedeutet nicht Spieltreue.','notice'));
  }catch(e){status.textContent=e.message;}finally{inputs.forEach(x=>x.disabled=false);run.disabled=false;validate.disabled=false;stop.disabled=true;}
 };
}

// Dashboard helpers: purely descriptive statistics, no modelled win probabilities.
function dashboardCounts(d,ids){const owned=new Set(d.cards.map(c=>c.id)),recognized=[...owned].filter(id=>ids.has(id)).length,total=ids.size;const wins=d.matches.filter(m=>m.result==='Sieg').length,losses=d.matches.filter(m=>m.result==='Niederlage').length;return {owned:owned.size,recognized,total,missing:total?total-recognized:null,coverage:total?recognized/total:null,wins,losses,draws:d.matches.filter(m=>m.result==='Unentschieden').length,open:d.missions.filter(m=>!m.done).length};}
function winSeries(matches){let w=0,l=0;return [...matches].filter(m=>m.date&&Number.isFinite(Date.parse(m.date))&&['Sieg','Niederlage'].includes(m.result)).sort((a,b)=>Date.parse(a.date)-Date.parse(b.date)||a.id.localeCompare(b.id,undefined,{numeric:true})).map(m=>{if(m.result==='Sieg')w++;else l++;return {date:m.date,rate:100*w/(w+l),n:w+l}});}
const ELEMENT_COLORS={fire:'#f09a77',water:'#7ebcf2',nature:'#83ce9b',earth:'#d9b279',light:'#f2da89',shadow:'#bc9ce9',divine:'#b4e4e9'};
const ELEMENT_SYMBOLS={fire:'♨',water:'≈',nature:'✿',earth:'◆',light:'☀',shadow:'☾',divine:'✧'};
function go(t){tab=t;query='';only='all';render();}

// Official artwork paths only, opt-in. No assets are copied to this repository.
const ART_TERMS='https://spamgame.com/conditions-donnees-cartes',ART_ROOT='https://spamgame.com/data/';
const artKey=KEY+'.officialArtwork',artSourceKey=KEY+'.artSource';
let artEnabled=false,artRoot=ART_ROOT,artVerified=false,artChecking=false,artNotice='Noch nicht geprüft.';
function validateArtRoot(value){const u=new URL(value);if(!['https://spamgame.com','https://www.spamgame.com'].includes(u.origin)||u.username||u.password||u.search||u.hash||!/^\/(?:[a-zA-Z0-9_-]+\/)*data\/$/.test(u.pathname))throw Error('Nur ein offizieller HTTPS-Datenordner von spamgame.com ist erlaubt (mit /data/ am Ende).');return u.href;}
try{artEnabled=localStorage.getItem(artKey)==='1';const v=localStorage.getItem(artSourceKey);if(v)artRoot=validateArtRoot(v);}catch{}
function officialArtURL(card,size='small'){
 const fields=size==='large'?['file','small','tiny']:size==='tiny'?['tiny','small','file']:['small','tiny','file'];
 for(const k of fields){const p=card?.artwork?.[k];if(typeof p==='string'&&/^img\/illustrations\/(?:128|512|1024)\/[a-zA-Z0-9_-]+\.[a-fA-F0-9]{8,64}\.webp$/.test(p))return artRoot+p;}return '';
}
function probeArtwork(url,timeout=8000){return new Promise(resolve=>{if(!url){resolve(false);return;}const img=new Image();let done=false;const finish=ok=>{if(done)return;done=true;clearTimeout(timer);img.onload=img.onerror=null;if(!ok)img.removeAttribute('src');resolve(ok);};const timer=setTimeout(()=>finish(false),timeout);img.crossOrigin='anonymous';img.referrerPolicy='no-referrer';img.onload=()=>finish(img.naturalWidth>0);img.onerror=()=>finish(false);img.src=url;});}
function refreshArtViews(){if(tab==='Einstellungen'){render();return;}for(const figure of document.querySelectorAll('figure[data-art-id]'))figure.replaceWith(artFigure(figure.dataset.artId,figure.dataset.artSize));const notice=$('artCollectionNotice');if(notice)notice.textContent=artCollectionText();}
function artCollectionText(){return artEnabled?(artVerified?'Offizielle Bilder aktiv · Künstlernachweis an den Bildern.':artNotice+' Unter Einstellungen prüfen.'):'Kartenbilder optional unter Einstellungen aktivieren.';}
async function checkArtwork(){if(artChecking||!artEnabled)return;artChecking=true;artVerified=false;artNotice='Ein einzelnes Testbild wird geprüft (max. 8 Sekunden).';refreshArtViews();const url=[...byId.values()].map(c=>officialArtURL(c,'tiny')).find(Boolean);try{artVerified=await probeArtwork(url);artNotice=artVerified?'Bildquelle erreichbar.':'Bildquelle nicht erreichbar oder anonymer CORS-Abruf nicht erlaubt. Keine weiteren Bildanfragen.';}catch{artNotice='Bildprüfung fehlgeschlagen.';}finally{artChecking=false;refreshArtViews();}}
function artFigure(id,size='small'){
 const c=byId.get(id),wrap=el('figure',undefined,'art-figure art-'+size);accent(wrap,id);wrap.dataset.artId=id;wrap.dataset.artSize=size;
 const visual=el('div',undefined,'art-visual'),fallback=el('div',undefined,'art-fallback');fallback.append(marked({id}),el('span',name(id)));visual.append(fallback);
 const url=artEnabled&&artVerified?officialArtURL(c,size):'';
 if(url){const img=el('img');img.alt='Illustration: '+name(id);img.loading=size==='large'?'eager':'lazy';img.decoding='async';img.referrerPolicy='no-referrer';img.crossOrigin='anonymous';img.className='art-image';img.onload=()=>{img.classList.add('art-loaded');fallback.hidden=true;};img.onerror=()=>{const tiny=officialArtURL(c,'tiny');if(tiny&&img.src!==tiny){img.src=tiny;return;}img.remove();fallback.hidden=false;fallback.title='Illustration nicht erreichbar.';};visual.append(img);img.src=url;}
 wrap.append(visual);const artist=c?.artwork?.artist?.name;if(url&&typeof artist==='string'&&artist.trim())wrap.append(el('figcaption','Illustration: '+artist));return wrap;
}
function artSetting(parent){
 const n=el('div',undefined,'art-settings'),status=el('p',artEnabled?artNotice:'Online-Illustrationen deaktiviert.');const terms=el('a','Offizielle Nutzungsbedingungen der Kartendaten');terms.href=ART_TERMS;terms.target='_blank';terms.rel='noopener noreferrer';
 const b=el('button',artEnabled?'Kartenbilder deaktivieren':'Kartenbilder aktivieren'),test=el('button','Bildquelle testen'),source=el('button','Offiziellen Datenordner ändern');b.disabled=source.disabled=artChecking;test.disabled=!artEnabled||artChecking;
 b.onclick=()=>{if(!artEnabled&&!confirm('Hast du die offiziellen Nutzungsbedingungen geprüft und erlauben sie diese persönliche Anzeige? Anonymer Direktabruf von der offiziellen SPAM-Domain.'))return;try{artEnabled=!artEnabled;artVerified=false;localStorage.setItem(artKey,artEnabled?'1':'0');if(artEnabled)checkArtwork();else render();}catch{status.textContent='Einstellung konnte nicht gespeichert werden.'}};
 source.onclick=()=>{const v=prompt('Offizieller Datenordner aus der tatsächlichen Bild- oder index.json-Adresse (endet auf /data/).',artRoot);if(!v)return;try{artRoot=validateArtRoot(v);localStorage.setItem(artSourceKey,artRoot);artVerified=false;artNotice='Neue Quelle noch nicht geprüft.';if(artEnabled)checkArtwork();else render();}catch(e){status.textContent=e.message;}};
 test.onclick=()=>checkArtwork();n.append(status,el('p','Bildquelle: '+artRoot),el('p','Erst nach erfolgreichem Einzelbildtest werden weitere Illustrationen geladen. Kein Upload, keine Drittanbieter-Bildquelle.'),terms,b,test,source);parent.append(n);
}
function openCardDetail(id){
 const c=byId.get(id);if(!c)return;document.getElementById('cardDetailDialog')?.remove();
 const dlg=el('dialog',undefined,'card-detail-dialog');dlg.id='cardDetailDialog';dlg.setAttribute('aria-label',name(id));
 const owned=data.cards.find(k=>k.id===id),head=el('div',undefined,'card-detail-head'),title=el('div'),close=el('button','Schliessen');close.onclick=()=>dlg.close();title.append(el('h2',name(id)),el('p',(elementsDE[c.element]||'–')+' · '+(rarityDE[c.rarity]||'–')+' · '+(owned?'Im Besitz':'Nicht im Besitz')));head.append(title,close);dlg.append(head);
 const grid=el('div',undefined,'card-detail-grid'),art=artFigure(id,'large'),body=el('div');grid.append(art,body);
 const metrics=el('div',undefined,'grid');metrics.append(stat(c.hp??'–','Basis-LP'),stat(c.spamton??'–','Spamtons/Zug'));if(owned)metrics.append(stat(owned.games,'Spiele laut Konto'),stat(pct(owned.wins,Math.max(0,owned.games-owned.wins)),'Karten-Winrate'));body.append(metrics);
 const resist=infoBlock('Resistenzen');for(const [e,label] of Object.entries(elementsDE)){const v=c.resistances?.[e];if(typeof v==='number'&&Number.isFinite(v)){const row=el('div',undefined,'element-row');row.append(el('span',label),progress(Math.max(0,v),ELEMENT_COLORS[e]),el('span',v+'%'));resist.append(row);}}body.append(resist);
 const abilities=infoBlock('Fähigkeiten');for(const a of list(c.abilities)){const item=el('div',undefined,'card-detail-ability');item.append(el('h4',a.name||'Fähigkeit'),el('p',a.effect||''),el('small','CD '+(a.cooldown??'–')+' · Präzision '+(a.precision??'–')+' % · Krit '+(a.critChance??'–')+' % ×'+(a.critMultiplier??'–')+(a.uses>0?' · Nutzungen '+a.uses:'')));abilities.append(item);}body.append(abilities);
 if(list(c.skills).length){const pass=infoBlock('Passive Fähigkeiten');for(const s of c.skills)pass.append(el('h4',s.name||s.title||s.id),el('p',s.effect||s.description||''));body.append(pass);}
 const talents=infoBlock('Talente');for(const t of list(c.talents)){const item=el('div',undefined,'card-detail-ability'),tag=owned&&list(owned.talents).includes(t.slot)?'Freigeschaltet':'Nicht freigeschaltet';item.append(el('h4',t.name||'Talent '+t.slot),el('small',tag),el('p',t.effect||''));talents.append(item);}if(!list(c.talents).length)talents.append(el('p','Keine Talente im Katalog.'));body.append(talents);
 if(typeof c.artwork?.artist?.name==='string')body.append(el('p','Künstler: '+c.artwork.artist.name+' · Quelle: offizieller SPAM-Katalog v'+catalog.version));
 dlg.append(grid);document.body.append(dlg);dlg.addEventListener('close',()=>dlg.remove(),{once:true});dlg.showModal();
}
function cardDetailButton(id,label='Kartendetails'){const b=el('button',label,'card-detail-button');b.disabled=!byId.has(id);b.onclick=()=>openCardDetail(id);return b;}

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
 grid.append(recent,missions);c.append(grid);const actions=el('div',undefined,'dash-actions');actions.append(jump('Sammlung ansehen','Sammlung'),jump('Meine Decks vergleichen','Decks'),jump('Decks berechnen (Beta)','Optimierer'),jump('Matcharchiv ansehen','Matches'),jump('Performance-Tracker öffnen','Performance'),jump('Missionen prüfen','Missionen'),jump('Shop-Berater öffnen','Shop'),jump('Meta-Labor öffnen','Meta'),jump('Kampflabor öffnen','Simulation'),jump('Katalog / Backups','Einstellungen'));c.append(actions);}
let collectionView='grid',collectionSort='name',ownership='all',rarityFilter='all';

// Full collection export: preserve source records without applying optimizer assumptions.
const FULL_EXPORT_SCHEMA='spam.collection.full/1';
const fxNum=v=>typeof v==='number'&&Number.isFinite(v)?v:null;
const fxStr=v=>typeof v==='string'&&v.trim()?v:null;
const fxArray=v=>Array.isArray(v)?v:null;
function fxMap(c){if(!c||c.schema!==1||!['de','en'].includes(c.language)||!/^\d+(?:\.\d+){1,3}$/.test(c.version)||!Array.isArray(c.cards)||!c.cards.length)throw Error('Ungültiger DE/EN-Katalog.');const m=new Map();for(const x of c.cards){const id=cardId(x.id);if(!id||m.has(id)||!fxStr(x.name))throw Error('Ungültige oder doppelte Karten-ID im Katalog.');m.set(id,x);}return m;}
function fxGameplay(c){const omit=new Set(['name','effect','effectRich']);const clean=arr=>Array.isArray(arr)?arr.map(x=>Object.fromEntries(Object.entries(x).filter(([k])=>!omit.has(k)).sort(([a],[b])=>a.localeCompare(b)))):null;return JSON.stringify([c.element??null,c.rarity??null,c.hp??null,c.spamton??null,Object.entries(c.resistances||{}).sort(),clean(c.abilities),clean(c.skills),clean(c.talents)]);}
function fxPair(de,en){const a=de?fxMap(de):new Map(),b=en?fxMap(en):new Map();if(de&&de.language!=='de'||en&&en.language!=='en')throw Error('Katalogsprache stimmt nicht.');if(de&&en&&(de.version!==en.version||a.size!==b.size||[...a.keys()].some(id=>!b.has(id))))throw Error('DE/EN-Version oder Kartenbestand unterschiedlich – Export blockiert.');if(de&&en&&[...a].some(([id,c])=>fxGameplay(c)!==fxGameplay(b.get(id))))throw Error('DE/EN-Spielwerte unterscheiden sich trotz gleicher Versionsnummer. Export blockiert.');return {a,b};}
function fxActions(a){const actions=fxArray(a?.actions);return actions===null?null:{all:actions,damage:actions.filter(x=>x.kind==='damage'),healing:actions.filter(x=>x.kind==='heal'),elementGeneration:actions.filter(x=>['AddAllPlayerAttack','AddAllPlayerAttackRandomTeam'].includes(x.effect)),other:actions.filter(x=>x.kind!=='damage'&&x.kind!=='heal'&&!['AddAllPlayerAttack','AddAllPlayerAttackRandomTeam'].includes(x.effect))};}
function fxAbility(a,b){const x=a||b,acts=fxActions(x);return {keywordReferences:fxRefs(a,b),actionKinds:acts? [...new Set(acts.all.map(v=>v.kind).filter(Boolean))]:null,id:x.id??null,name:{de:a?.name??null,en:b?.name??null},description:{de:a?.effect??null,en:b?.effect??null},descriptionRich:{de:a?.effectRich??null,en:b?.effectRich??null},type:x.type??null,elements:fxArray(x.elements),baseDamageActions:acts?.damage??null,baseHealingActions:acts?.healing??null,elementGenerationActions:acts?.elementGeneration??null,otherEffectActions:acts?.other??null,spamtonCost:fxNum(x.spamtonCost??x.cost),cooldown:fxNum(x.cooldown),initialCooldown:fxNum(x.initialCooldown),target:x.target??null,precision:fxNum(x.precision),criticalChance:fxNum(x.critChance),criticalMultiplier:fxNum(x.critMultiplier),duration:fxNum(x.duration),uses:fxNum(x.uses),cooldownResetChance:fxNum(x.cooldownResetChance),effectProbability:fxNum(x.effectProbability),scaling:x.scaling??null,conditions:x.conditions??null,actions:acts?.all??null,raw:{de:a??null,en:b??null}};}
function fxUnion(a,b,key,fn){if(!Array.isArray(a)&&!Array.isArray(b))return null;const m=new Map();function add(arr,side){const seen=new Map();for(const [i,x] of (arr||[]).entries()){const k=key(x,i),n=seen.get(k)||0;seen.set(k,n+1);const unique=JSON.stringify([k,n]);if(!m.has(unique))m.set(unique,[null,null]);m.get(unique)[side]=x;}}add(a,0);add(b,1);return [...m.values()].map(([x,y])=>fn(x,y));}
function fxRefs(...records){return [...new Set(records.filter(Boolean).flatMap(x=>[...String(x.effectRich||'').matchAll(/\{kw:([^}]+)\}/g)].map(m=>m[1])))];}
function fxCard(id,a,b,k,decks){const x=a||b,owned=!!k,details=k?.exportDetails??null;
 const unlocked=owned?(details?fxArray(details.unlockedTalentSlots):null):[],legacySlots=owned&&!details&&Array.isArray(k.talents)&&k.talents.length?k.talents:null;
 const games=owned?(details?fxNum(details.games):k.games>0?fxNum(k.games):null):null,wins=owned?(details?fxNum(details.wins):k.wins>0?fxNum(k.wins):null):null;
 const deckUses=decks.flatMap((d,i)=>(d.cards||[]).filter(c=>c.id===id).map(c=>({deckIndex:i,deckName:d.name??null,talentSlot:fxNum(c.talent)})));
 const talents=fxUnion(a?.talents,b?.talents,(v,i)=>String(v.slot??i),(p,q)=>{const v=p||q,slot=v.slot??null,known=unlocked??legacySlots,free=!owned?false:known===null?null:known.includes(slot);return {slot,keywordReferences:fxRefs(p,q),id:v.id??null,name:{de:p?.name??null,en:q?.name??null},description:{de:p?.effect??null,en:q?.effect??null},descriptionRich:{de:p?.effectRich??null,en:q?.effectRich??null},unlockStatus:free===true?'unlocked':free===false?'locked':'unknown',unlockSource:!owned?'not_owned':unlocked!==null?'account_export':legacySlots?.length?'legacy_normalized':null,equipped:deckUses.some(d=>d.talentSlot===slot)?true:deckUses.some(d=>d.talentSlot===null)?null:false,equippedInSavedDecks:deckUses.filter(d=>d.talentSlot===slot),grantsSkill:v.grantsSkill??null,elements:fxArray(v.elements),actions:fxArray(v.actions),conditions:v.conditions??null,duration:fxNum(v.duration),probability:fxNum(v.probability),raw:{de:p??null,en:q??null}};});
 const passive=fxUnion(a?.skills,b?.skills,(v,i)=>String(v.id??i),(p,q)=>{const v=p||q;return {id:v.id??null,name:{de:p?.name??null,en:q?.name??null},description:{de:p?.effect??null,en:q?.effect??null},value:fxNum(v.value),element:v.element??null,rarity:v.rarity??null,raw:{de:p??null,en:q??null}};});
 const knownLoss=details?fxNum(details.losses):null;
 return {id,name:{de:a?.name??null,en:b?.name??null},catalogRecognized:!!x,owned,rarity:x?.rarity??null,element:x?.element??null,maxHp:fxNum(x?.hp),spamtonsPerRound:fxNum(x?.spamton),cardLevel:details?fxNum(details.level):null,statistics:{games,wins,losses:knownLoss,nonWins:games!==null&&wins!==null&&games>=wins?games-wins:null,winRate:games>0&&wins!==null&&wins<=games?wins/games:null,source:!owned?null:details?'account_export':'legacy_normalized_positive_counts_only'},ownership:{unlockedTalentSlots:unlocked??legacySlots,source:!owned?'not_owned':details?'account_export':'legacy_normalized',favorite:owned?(details?details.favorite??null:k.favorite===true?true:null):null,elementaryFragments:owned?(details?fxNum(details.fragments):k.fragments>0?fxNum(k.fragments):null):null,ownedStyles:details?fxArray(details.styles):null,savedDeckUses:deckUses},abilities:fxUnion(a?.abilities,b?.abilities,(v,i)=>String(v.id??i),fxAbility),passiveSkills:passive,talents,startTox:x?.startTox??null,resistances:x?.resistances??null,immunities:x?.immunities??null,weaknesses:x?.weaknesses??null,vampirism:fxNum(x?.vampirism),damageMultiplier:fxNum(x?.damageMultiplier),healingMultiplier:fxNum(x?.healingMultiplier),specialMechanics:x?.specialMechanics??null,conditionalEffects:x?.conditionalEffects??null,toxReferences:[...new Set([...(a?.abilities||[]),...(b?.abilities||[]),...(a?.skills||[]),...(b?.skills||[]),...(a?.talents||[]),...(b?.talents||[])].flatMap(z=>fxRefs(z)).filter(k=>k.startsWith('tox.')))],rawCatalog:{de:a??null,en:b??null}};}

function fxArchiveResearch(snapshot){
 if(!Array.isArray(snapshot.matches))return null;
 const ms=snapshot.matches,dates=ms.map(m=>m.date).filter(v=>typeof v==='string'&&Number.isFinite(Date.parse(v))).sort((a,b)=>Date.parse(a)-Date.parse(b));
 const empty=()=>({games:0,wins:0,losses:0,draws:0,unknown:0,winRate:null});
 const add=(v,m)=>{v.games++;v[m.result==='Sieg'?'wins':m.result==='Niederlage'?'losses':m.result==='Unentschieden'?'draws':'unknown']++;v.winRate=v.wins+v.losses?v.wins/(v.wins+v.losses):null;};
 const aggregate=rows=>{const overall=empty(),cards=new Map(),decks=new Map();
 for(const m of rows){add(overall,m);const own=Array.isArray(m.cards)?m.cards:[],ids=[...new Set(own.map(k=>cardId(k.id)).filter(Boolean))];for(const id of ids){if(!cards.has(id))cards.set(id,{cardId:id,...empty()});add(cards.get(id),m);}
 if(own.length===4&&ids.length===4&&own.every(k=>Number.isInteger(k.talent)&&k.talent>=0&&k.talent<=3)){const variants=own.map(k=>({cardId:cardId(k.id),talentSlot:k.talent})).sort((a,b)=>a.cardId.localeCompare(b.cardId));const key=JSON.stringify(variants);if(!decks.has(key))decks.set(key,{cards:variants,...empty()});add(decks.get(key),m);}}
 return {overall,byCard:[...cards.values()].sort((a,b)=>b.games-a.games||a.cardId.localeCompare(b.cardId)),byDeckAndTalent:[...decks.values()].sort((a,b)=>b.games-a.games)};};
 return {source:'local_match_archive',gameVersion:null,versionStatus:'not_recorded_in_archive',dateFrom:dates[0]??null,dateTo:dates.at(-1)??null,winRateDefinition:'wins / (wins + losses); null if no decided games',notes:['Personal sample, not global meta. No patch assignment from date or catalogue version.','Talent slots use archive-normalized values; unknown slots may have been normalized to zero.','Unknown bot status is separate; no player, opponent or match identifiers.'],allModes:aggregate(ms),rankedConfirmedHuman:aggregate(ms.filter(m=>m.mode==='Ranked'&&m.bot===false)),rankedBotStatusUnknown:aggregate(ms.filter(m=>m.mode==='Ranked'&&m.bot==null)),rankedConfirmedBot:aggregate(ms.filter(m=>m.mode==='Ranked'&&m.bot===true))};
}
function fxResearch(de,en,snapshot){
 const version=de?.version??en?.version??null;
 const catalogueTox=c=>c?Array.isArray(c.keywords)?c.keywords.filter(x=>typeof x.id==='string'&&x.id.startsWith('tox.')).length:null:null;
 return {schema:'spam.analysis.references/1',researchDate:'2026-12-03',targetCatalogVersion:version,
 toxShop:{status:'partial',completeCurrentCatalog:null,currentRarityOdds:null,currentOfferDistribution:null,officialGlossaryCoverage:{de:catalogueTox(de),en:catalogueTox(en)},notes:['Official definitions are in toxGlossary and catalogMetadata; the glossary is not a complete shop table.','Versioned patch evidence is not a complete shop database. Do not silently combine historical rules with current cards.'],
 currentPatchEvidence:version==='1.32'?{gameVersion:'1.32',patchDate:'2026-12-02',source:'https://steamdb.info/patchnotes/27092980/',sourceType:'Steam patch notes mirrored by SteamDB',complete:false,changes:[{name:'Bomba',rarity:'epic',priceSpamtons:150,previousPriceSpamtons:130,rawDamageFormula:{constant:100,perTurn:50},trigger:'on death (see catalogue glossary)'}]}:null,
 historicalReference:{gameVersion:'1.28.1',dataExtractedAt:'2026-11-04',source:'https://metabot.gg/en/spam/tox-shop',status:'third_party_historical_not_verified_for_target',shopIntervalTurns:2,offersPerShop:3,maxPurchasesPerShop:1,initialRerollPrice:10,additionalRerollPriceIncrement:5,skipRewardSpamtons:10,bansPerPlayerPerMatch:1,luckPerTurn:1,ownCardDeathRewardSpamtons:50,rarityOddsExamples:[{luck:10,epic:.40},{luck:20,legendary:.35}],fullRarityTable:null},references:['https://metabot.gg/en/spam/tox','https://spamgg.com/tox','https://steamdb.info/patchnotes/26619300/']},
 executionRules:{status:'partial',exactServerExecution:null,currentVerifiedFormula:null,notes:['Historical reference only; rounding, status order, target resolution, trigger queues, shop sampling and current exceptions are not established for target version.','These values must not be consumed as an authoritative simulator configuration.'],historicalReference:{source:'https://metabot.gg/en/spam/mechanics',methodology:'https://metabot.gg/en/spam/methodology',sourceType:'third_party',gameVersion:'1.28.1',dataExtractedAt:'2026-11-04',status:'not_verified_for_target',cardsPerDeck:4,alternatingTurns:true,firstPlayer:'coin_flip',secondPlayerInitialCooldownReduction:1,elementBonusPerPoint:.10,resistanceBounds:[-.50,.50],etherIgnoresResistance:true,overtimeStartRound:20,damageFactors:['base_roll_plus_bonus','element_multiplier','critical_multiplier','berserk_multiplier','shield_reduction','resistance_reduction'],exactHealingFormula:null,rounding:null,triggerOrder:null},references:['https://spamgg.com/regles','https://steamdb.info/patchnotes/27092980/','https://steamdb.info/patchnotes/26619300/']},
 meta:{status:'no_verified_patch_only_dataset',globalWinRates:null,patchOnlyCommunityWinRates:null,communitySource:{name:'Tierz',url:'https://en.tierz.gg/spam/meta?period=all&sort=winrate',methodology:'https://en.tierz.gg/confidentialite',sourceType:'voluntary_tracker_matches',observedOn:'2026-12-03',snapshot:{matches:5724,versionRange:['1.21','1.32'],latestReportedMatch:'2026-12-02',coverage:'mixed_patches_not_representative_of_all_players'},apiOrExportPermissionVerified:false,notes:['Public aggregate observations exist; do not label a mixed-version tracker sample as current-patch global win rates. No automatic scrape or private API use.']},modeledReference:{url:'https://metabot.gg/en/spam/tier-list',gameVersion:'1.28.1',type:'modeled_not_observed_win_rates'}},
 personalHistory:fxArchiveResearch(snapshot)};
}

function fxBuild(de,en,snapshot,scope,provenance={},now=new Date().toISOString()){
 if(!['owned','all'].includes(scope))throw Error('Unbekannter Exportumfang.');
 const {a,b}=fxPair(de,en),own=new Map();for(const k of snapshot.cards||[]){const id=cardId(k.id);if(!id||own.has(id))throw Error('Ungültige oder doppelte eigene Karten-ID.');own.set(id,k);}
 const ids=scope==='owned'?[...own.keys()]:[...new Set([...a.keys(),...b.keys(),...own.keys()])];
 const cards=ids.sort().map(id=>fxCard(id,a.get(id),b.get(id),own.get(id),snapshot.decks||[]));
 const metadata=c=>c?Object.fromEntries(Object.entries(c).filter(([k])=>k!=='cards')):null;
 const count=(arr,key)=>arr.reduce((n,x)=>n+(Array.isArray(x[key])?x[key].length:0),0);
 const catalogCounts=c=>c?{cards:c.cards.length,abilities:count(c.cards,'abilities'),talents:count(c.cards,'talents'),passiveSkills:count(c.cards,'skills')}:null;
 return {schema:FULL_EXPORT_SCHEMA,exportedAt:now,scope,catalogVersion:de?.version??en?.version??null,installedGameVersion:null,accountSnapshotAt:fxStr(snapshot.generatedAt),sources:{de:de?{version:de.version,generatedAt:de.generatedAt??null,source:provenance.de??'local_import_or_cache'}:null,en:en?{version:en.version,generatedAt:en.generatedAt??null,source:provenance.en??'local_import_or_cache'}:null,latestIndex:provenance.index??null,latestCheckAt:provenance.checkedAt??null,account:'official_account_export_normalized_locally',terms:'https://spamgame.com/conditions-donnees-cartes'},notes:['null = not supplied or not safely known; empty arrays = supplied empty or explicitly known empty.','Losses are not inferred from games minus wins; nonWins is not a loss count. WinRate is wins/games, not wins/(wins+losses).','Equipped refers only to saved deck assignments, not a live equipped slot.','No inferred numeric costs, targets, status probabilities, immunities or scaling. Read the complete localized descriptions and original action codes; rawCatalog preserves every provided field.','Catalog version is not proof of installed client version. No account identifiers or opponents are exported.','analysisSupplement separates patch evidence, historical third-party rules, community source coverage and personal archive aggregates. Research date is fixed, not a live refresh.'],quality:{catalogCounts:{de:catalogCounts(de),en:catalogCounts(en)},exportedCards:cards.length,ownedCards:cards.filter(c=>c.owned).length,unknownCatalogIds:cards.filter(c=>!c.catalogRecognized).map(c=>c.id),missingGermanNames:cards.filter(c=>c.name.de===null).length,missingEnglishNames:cards.filter(c=>c.name.en===null).length,abilities:count(cards,'abilities'),talents:count(cards,'talents'),passiveSkills:count(cards,'passiveSkills'),legacyOwnedRows:cards.filter(c=>c.owned&&c.ownership.source==='legacy_normalized').length},catalogMetadata:{de:metadata(de),en:metadata(en)},toxGlossary:{de:de?fxArray(de.keywords)?.filter(x=>String(x.id).startsWith('tox.'))??null:null,en:en?fxArray(en.keywords)?.filter(x=>String(x.id).startsWith('tox.'))??null:null},analysisSupplement:fxResearch(de,en,snapshot),cards};}
function fxCsv(doc){const headers=['record_type','card_id','name_de','name_en','owned','rarity','element','max_hp','spamtons_per_round','card_level','games','wins','losses','non_wins','win_rate','unlocked_talent_slots_json','abilities_json','passive_skills_json','talents_json','resistances_json','full_record_json'];const meta={...doc};delete meta.cards;
 const j=v=>JSON.stringify(v??null),rows=[headers,['metadata',...Array(headers.length-2).fill(null),j(meta)],...doc.cards.map(c=>['card',c.id,c.name.de,c.name.en,c.owned,c.rarity,c.element,c.maxHp,c.spamtonsPerRound,c.cardLevel,c.statistics.games,c.statistics.wins,c.statistics.losses,c.statistics.nonWins,c.statistics.winRate,j(c.ownership.unlockedTalentSlots),j(c.abilities),j(c.passiveSkills),j(c.talents),j(c.resistances),j(c)])];
 return '\ufeff'+rows.map(row=>row.map(v=>{let s=v===null?'null':String(v);if(typeof v==='string'&&/^[=+\-@\t\r]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"';}).join(';')).join('\r\n');}
function fullExportButton(c,isOwned){
 const btn=el('button','Vollständiger Sammlungsexport','primary');btn.onclick=()=>openFullExport(isOwned);c.append(btn);
}
let fxSession=null;
function openFullExport(isOwned){
 const dlg=el('dialog',undefined,'card-detail-dialog');dlg.setAttribute('aria-label','Vollständiger Sammlungsexport');
 const header=el('div',undefined,'card-detail-head'),close=el('button','Schliessen');header.append(el('h2','Vollständiger Sammlungsexport'),close);close.onclick=()=>dlg.close();dlg.append(header);
 let de=catalog.language==='de'&&catalog.cards.length?catalog:null,en=catalog.language==='en'&&catalog.cards.length?catalog:null,provenance={};if(fxSession?.base===catalog){({de,en,provenance}=fxSession);}
 const options=el('select'),own=el('option','Nur meine eigenen Karten'),all=el('option','Alle Katalogkarten inkl. Besitzstatus');own.value='owned';all.value='all';options.append(own,all);options.value=isOwned?'owned':'all';
 const status=el('p',undefined,'notice'),source=el('input'),load=el('button','Aktuellsten DE/EN-Katalog prüfen und laden'),importDe=el('button','DE-Datei hinzufügen'),importEn=el('button','EN-Datei hinzufügen'),json=el('button','Vollständiges JSON','primary'),csvBtn=el('button','Vollständiges CSV'),input=el('input');input.type='file';input.accept='.json,application/json';input.hidden=true;let expected='en',busy=false;
 source.value=localStorage.getItem(KEY+'.catalogSource')||'https://spamgame.com/data/index.json';source.setAttribute('aria-label','Öffentliche offizielle index.json');
 function refresh(msg=''){let doc;try{doc=fxBuild(de,en,data,options.value,provenance);status.textContent=(msg?msg+' · ':'')+'Exportversion '+(doc.catalogVersion??'unbekannt')+' · '+doc.quality.exportedCards+' Karten · '+doc.quality.abilities+' Fähigkeiten · '+doc.quality.talents+' Talente · DE '+(de?'vorhanden':'fehlt')+' / EN '+(en?'vorhanden':'fehlt')+' · '+doc.quality.unknownCatalogIds.length+' unbekannte Karten-IDs · '+doc.quality.legacyOwnedRows+' ältere Besitzdatensätze. '+(provenance.index?'Letzter Indexstand: '+provenance.index.latest:'Aktualität nicht online bestätigt.');json.disabled=csvBtn.disabled=busy||!doc.cards.length;}catch(e){status.textContent=e.message;json.disabled=csvBtn.disabled=true;}load.disabled=importDe.disabled=importEn.disabled=busy;}
 function remember(){fxSession={base:catalog,de,en,provenance};}
 function pick(lang){expected=lang;input.click();}
 importDe.onclick=()=>pick('de');importEn.onclick=()=>pick('en');input.onchange=async()=>{try{const f=input.files[0];if(!f)return;if(f.size>20*1024*1024)throw Error('Datei zu gross.');const x=JSON.parse((await f.text()).replace(/^\ufeff/,''));fxMap(x);if(x.language!==expected)throw Error('Falsche Sprachdatei.');const a=expected==='de'?x:de,b=expected==='en'?x:en;fxPair(a,b);de=a;en=b;provenance={...provenance,[expected]:'local_file',index:null,checkedAt:null};remember();refresh('Sprachdatei geprüft');}catch(e){refresh(e.message);}finally{input.value='';}};
 load.onclick=async()=>{if(busy)return;busy=true;refresh('Öffentlichen Index prüfen …');try{const result=await CatalogUpdate.pair(source.value);if((de||en)&&CatalogUpdate.newer((de||en).version,result.de.version))throw Error('Online-Katalog älter als geladen – kein Downgrade.');de=result.de;en=result.en;provenance={de:result.urls.de,en:result.urls.en,index:result.index,checkedAt:new Date().toISOString()};remember();refresh('Online-Kataloge erfolgreich geprüft');}catch(e){busy=false;refresh('Online-Prüfung fehlgeschlagen: '+e.message+' · bisherige Daten unverändert');return;}finally{busy=false;load.disabled=importDe.disabled=importEn.disabled=false;}refresh('Online-Kataloge erfolgreich geprüft');};
 function save(format){try{const doc=fxBuild(de,en,data,options.value,provenance);if((!de||!en||doc.quality.unknownCatalogIds.length)&&!confirm('Der Export enthält fehlende Sprach- oder Katalogdaten. Trotzdem mit null-Werten exportieren?'))return;const suffix=doc.scope+'-v'+(doc.catalogVersion||'unknown');download('SPAM-Sammlung-vollstaendig-'+suffix+'.'+format,format==='json'?JSON.stringify(doc,null,2):fxCsv(doc),format==='json'?'application/json':'text/csv;charset=utf-8');refresh('Export erstellt');}catch(e){refresh(e.message);}}
 json.onclick=()=>save('json');csvBtn.onclick=()=>save('csv');options.onchange=()=>refresh();
 dlg.append(el('p','Export unabhängig von Suchfiltern. Originaldaten beider Sprachen bleiben unverändert; keine Konto-IDs, keine Uploads. Prüfe die offiziellen Nutzungsbedingungen vor Weitergabe.'),options,el('p','Optional aktuelle öffentliche Sprachkataloge laden oder passende JSON-Dateien importieren. Online-Update gilt nur für diesen Export und ändert nicht deinen Spielkatalog.'),source,load,el('div',undefined,'row'));dlg.lastChild.append(importDe,importEn);dlg.append(input,status,el('p','Zusatzdaten: Tox-Patchbelege, historische Regelreferenzen, Tierz-Quellenstatus und eigene Matchstatistiken. Fehlende aktuelle Shop-/Meta-Daten bleiben null. Keine automatische Drittanbieter-Abfrage.'),el('p','Für exakte Nullwerte und Besitzdaten aus dem Konto: Sync 2.1.2 oder manuellen offiziellen JSON-Import verwenden. Alte Snapshots bleiben gültig, aber unsichere Nullwerte werden als unbekannt exportiert.'),el('div',undefined,'row'));dlg.lastChild.append(json,csvBtn);document.body.append(dlg);dlg.addEventListener('close',()=>dlg.remove(),{once:true});dlg.showModal();refresh();}

function renderCollection(c,isOwned){fullExportButton(c,isOwned);const own=new Map(data.cards.map(k=>[k.id,k])), controls=el('div',undefined,'row collection-toolbar'),search=el('input');search.id='search';search.placeholder='Name, Element oder Fähigkeit suchen';search.value=query;search.setAttribute('aria-label','Karten suchen');
 const f=el('select');f.setAttribute('aria-label','Elementfilter');for(const [v,l] of [['all','Alle Elemente'],...Object.entries(elementsDE),...(isOwned?[['talents','Zusätzliche Talente']]:[])]){const o=el('option',l);o.value=v;f.append(o);}if(![...f.options].some(o=>o.value===only))only='all';f.value=only;
 const rarity=el('select');rarity.setAttribute('aria-label','Seltenheit');for(const [v,l] of [['all','Alle Seltenheiten'],...Object.entries(rarityDE)]){const o=el('option',l);o.value=v;rarity.append(o);}rarity.value=rarityFilter;const sort=el('select');sort.setAttribute('aria-label','Sortierung');for(const [v,l] of [['name','Name A–Z'],['hp','LP ↓'],['income','Einkommen ↓'],['games','Spiele ↓'],['wins','Siege ↓']]){const o=el('option',l);o.value=v;sort.append(o);}sort.value=collectionSort;
 const ownFilter=el('select');ownFilter.setAttribute('aria-label','Kartenbesitz');for(const [v,l] of [['all','Alle Karten'],['owned','Im Besitz'],['missing','Fehlende Karten']]){const o=el('option',l);o.value=v;ownFilter.append(o);}ownFilter.value=ownership;
 const results=el('div'),views=el('div',undefined,'view-buttons'),gridBtn=el('button','Raster'),tableBtn=el('button','Tabelle');views.append(gridBtn,tableBtn);controls.append(search,f,rarity,sort);if(!isOwned)controls.append(ownFilter);controls.append(views);
 const artNoticeNode=el('p',artCollectionText());artNoticeNode.id='artCollectionNotice';c.append(artNoticeNode,el('p','Katalog v'+catalog.version+' · '+catalog.language.toUpperCase()+' · '+byId.size+' Karten · '+data.cards.filter(k=>byId.has(k.id)).length+'/'+data.cards.length+' eigene erkannt.'),controls,results);
 if(!byId.size)c.append(el('p','Katalog noch nicht geladen. Unter Einstellungen importieren.','notice'),jump('Einstellungen öffnen','Einstellungen'));
 function tile(k){const x=byId.get(k.id)||{},owned=own.has(k.id),n=el('article',undefined,'card-tile'+(owned?'':' not-owned'));accent(n,k.id);const top=el('div',undefined,'card-type');top.append(marked(k),el('span',(elementsDE[x.element]||'Unbekannt')+' · '+(rarityDE[x.rarity]||'–')));n.append(top,artFigure(k.id),el('h3',name(k.id)));if(!isOwned)n.append(el('p',owned?'Im Besitz':'Nicht im Besitz'));const stats=el('div',undefined,'card-numbers');for(const [v,l] of [[x.hp??'–','LP'],[x.spamton??'–','Einkommen']]){const cell=el('span',l);cell.prepend(el('b',v));stats.append(cell);}n.append(stats,el('p','Talente: '+(k.talents.map(t=>talentName(k.id,t)).join(', ')||'–')));if(owned)n.append(el('p',k.games+' Spiele · '+k.wins+' Siege · '+pct(k.wins,Math.max(0,k.games-k.wins))));n.append(cardDetailButton(k.id),detail(x));return n;}
 function fill(){gridBtn.classList.toggle('active',collectionView==='grid');tableBtn.classList.toggle('active',collectionView==='table');gridBtn.setAttribute('aria-pressed',String(collectionView==='grid'));tableBtn.setAttribute('aria-pressed',String(collectionView==='table'));
 const source=isOwned?data.cards:[...byId.keys()].map(id=>own.get(id)||{id,talents:[],games:0,wins:0});const rows=source.filter(k=>{const x=byId.get(k.id)||{};return [name(k.id),x.name,k.id,elementsDE[x.element],...list(x.abilities).map(a=>a.name+' '+a.effect)].join(' ').toLowerCase().includes(query.toLowerCase())&&(only==='all'||(only==='talents'?k.talents.some(t=>t!==0):x.element===only))&&(rarityFilter==='all'||x.rarity===rarityFilter)&&(isOwned||ownership==='all'||(ownership==='owned')===own.has(k.id));});
 const value=k=>collectionSort==='hp'?(byId.get(k.id)?.hp||0):collectionSort==='income'?(byId.get(k.id)?.spamton||0):collectionSort==='games'?k.games:collectionSort==='wins'?k.wins:0;rows.sort((a,b)=>value(b)-value(a)||name(a.id).localeCompare(name(b.id),'de'));
 results.replaceChildren(el('p',rows.length+' Karten'));if(collectionView==='grid'){const wrap=el('div',undefined,'tile-grid');wrap.append(...rows.map(tile));results.append(wrap);}else results.append(table(['Karte','Element / Seltenheit','LP / Einkommen','Talente','Spiele / Siege','Details'],rows.map(k=>{const x=byId.get(k.id)||{};return [cardDetailButton(k.id,name(k.id)+(!isOwned?(own.has(k.id)?' · Im Besitz':' · Fehlt'):'')),(elementsDE[x.element]||'–')+' / '+(rarityDE[x.rarity]||'–'),(x.hp??'–')+' / '+(x.spamton??'–'),k.talents.map(t=>talentName(k.id,t)).join(', ')||'–',k.games+' / '+k.wins,detail(x)];})));if(!rows.length)results.append(el('p','Keine Karten für diese Filter.','notice'));}
 search.oninput=()=>{query=search.value;fill()};f.onchange=()=>{only=f.value;fill()};rarity.onchange=()=>{rarityFilter=rarity.value;fill()};sort.onchange=()=>{collectionSort=sort.value;fill()};ownFilter.onchange=()=>{ownership=ownFilter.value;fill()};gridBtn.onclick=()=>{collectionView='grid';fill()};tableBtn.onclick=()=>{collectionView='table';fill()};fill();}
function renderDecks(c){c.append(el('p','Gespeicherte Decks · Positionen wie im Export · Winrates aus dem lokalen Archiv.'));const wrap=el('div',undefined,'deck-grid');
 for(const deck of data.decks){const block=el('article',undefined,'deck'),slots=el('div',undefined,'deck-slots');block.append(el('h3',deck.name||'Deck'));for(const [i,k] of deck.cards.entries()){const x=byId.get(k.id),slot=el('div',undefined,'deck-slot');accent(slot,k.id);slot.append(el('small','POSITION '+(i+1)),artFigure(k.id,'tiny'),marked(k),cardDetailButton(k.id,name(k.id)),el('p',talentName(k.id,k.talent)),el('p',(x?.hp??'–')+' LP · '+(x?.spamton??'–')+' Einkommen'));slots.append(slot);}block.append(slots);
 const key=deck.cards.map(k=>k.id).sort().join('|'),ms=data.matches.filter(m=>m.cards.map(k=>k.id).sort().join('|')===key),w=ms.filter(m=>m.result==='Sieg').length,l=ms.filter(m=>m.result==='Niederlage').length,meta=el('div',undefined,'deck-meta');const known=deck.cards.every(k=>byId.has(k.id));meta.append(el('span','LP: '+(known?deck.cards.reduce((a,k)=>a+(byId.get(k.id)?.hp||0),0):'–')),el('span','Grundeinkommen: '+(known?deck.cards.reduce((a,k)=>a+(byId.get(k.id)?.spamton||0),0):'–')),el('b',w+' S / '+l+' N · '+pct(w,l)));block.append(meta,el('p','Alle Modi · ohne Positions- und Talentvergleich · '+ms.length+' archivierte Matches.'));cmpLaunch(block,{name:deck.name,source:'saved',cards:deck.cards});perfTrackButton(block,deck,{source:'saved'});simLaunch(block,deck.cards);wrap.append(block);}
 c.append(wrap);if(!data.decks.length)c.append(el('p','Keine gespeicherten Decks im Export.','notice'));c.append(jump('Deck-Optimierer öffnen','Optimierer'));}

let patchState=null;
async function patchSave(c,source){if(!c?.cards?.length)return;await PatchAnalysis.save(c,source);}
async function preserveCatalogChange(next,source){PatchAnalysis.validate(next);if(catalog.cards.length)await patchSave(catalog,'previous_active');await patchSave(next,source);}
function patchLabel(k){return ({positive:'Numerisch positiv',negative:'Numerisch negativ',mixed:'Gemischt',review:'Prüfen',added:'Neu',removed:'Entfernt',changed:'Geändert'})[k]||k;}
function patchValue(v,present){if(!present)return '(Feld fehlt)';if(v===null)return 'null';return typeof v==='object'?JSON.stringify(v,null,2):String(v);}
function patchModelComparison(a,b,decks){
 const make=c=>{const by=new Map(c.cards.map(x=>[x.id.toLowerCase(),x])),skills=new Map();for(const k of c.cards)for(const s of list(k.skills))if(s.id)skills.set(s.id,s);return {by,skills};},old=make(a),next=make(b);
 const evaluate=(cat,deck)=>{if(deck.cards.length!==4||new Set(deck.cards.map(x=>x.id)).size!==4)return null;const p=deck.cards.map(k=>{const c=cat.by.get(k.id);if(!c||k.talent&& !list(c.talents).some(t=>t.slot===k.talent))return null;return v3Profile(c,k.talent||0,cat.skills,'balanced');});if(!p.every(Boolean))return null;const z=v3Score(p,'balanced',new Map());return {score:z.score,unknown:z.unknown};};
 return decks.map((deck,i)=>({index:i,name:deck.name||'Deck '+(i+1),before:evaluate(old,deck),after:evaluate(next,deck)}));
}
function renderPatch(c){
 c.append(el('p','Vergleiche zwei offizielle, gleichsprachige Katalogstände. Historische Kataloge bleiben lokal; dein aktiver Katalog, deine Decks und dein Optimierer werden durch den Vergleich nicht geändert.'));
 const controls=el('div',undefined,'meta-controls'),source=el('input'),lang=el('select'),from=el('select'),to=el('select'),load=el('button','Versionen online abrufen'),latest=el('button','Neuesten Patch analysieren','primary'),compare=el('button','Patch vergleichen','primary'),importBtn=el('button','Historischen Katalog importieren'),file=el('input'),status=el('p',undefined,'notice'),out=el('div');
 file.type='file';file.accept='.json,application/json';file.hidden=true;source.value=localStorage.getItem(KEY+'.catalogSource')||'https://spamgame.com/data/index.json';source.setAttribute('aria-label','Öffentliche index.json');from.setAttribute('aria-label','Ausgangsversion');to.setAttribute('aria-label','Zielversion');lang.setAttribute('aria-label','Katalogsprache');
 for(const v of ['de','en']){const o=el('option',v==='de'?'Deutsch':'Englisch');o.value=v;lang.append(o);}lang.value=catalog.language==='en'?'en':'de';
 const field=(label,input)=>{const wrap=el('label');wrap.append(el('small',label),input);return wrap;};controls.append(field('Öffentliche Quelle',source),field('Sprache',lang),field('Von',from),field('Nach',to),latest,load,importBtn,compare);c.append(controls,file,status,out);
 let index=null,busy=false,localKeys=[],loadedSource=null;
 function lock(v){busy=v;for(const k of [source,lang,from,to,latest,load,importBtn,compare])k.disabled=v; if(!v)compare.disabled=!from.value||!to.value||PatchAnalysis.cmp(from.value,to.value)>=0;}
 function populate(preferredFrom,preferredTo){const local=localKeys.filter(k=>typeof k==='string'&&k.startsWith(lang.value+':')).map(k=>k.split(':')[1]),remote=index?.languages.includes(lang.value)?index.versions.map(x=>x.version):[],active=catalog.language===lang.value&&catalog.cards.length?[catalog.version]:[],vs=[...new Set([...local,...remote,...active])].filter(PatchAnalysis.validVersion).sort(PatchAnalysis.cmp);
  for(const select of [from,to]){select.replaceChildren();for(const v of vs){const o=el('option',v+(active.includes(v)?' · aktiv':local.includes(v)?' · lokal':''));o.value=v;select.append(o);}}
  to.value=vs.includes(preferredTo)?preferredTo:vs.at(-1)||'';const older=vs.filter(v=>to.value&&PatchAnalysis.cmp(v,to.value)<0);from.value=older.includes(preferredFrom)?preferredFrom:older.at(-1)||'';lock(false);status.textContent=vs.length<2?'Mindestens zwei Versionen erforderlich. Online-Index laden oder einen historischen Katalog importieren.':vs.length+' Versionen verfügbar. Vergleich ändert den aktiven Katalog nicht.';
 }
 async function localRefresh(){try{if(catalog.cards.length)await patchSave(catalog,'active');localKeys=await PatchAnalysis.keys();}catch(e){status.textContent='Lokales Katalogarchiv: '+e.message;}populate(from.value,to.value);}
 from.onchange=to.onchange=()=>lock(false);lang.onchange=()=>populate();source.onchange=()=>{index=null;loadedSource=null;populate();};
 importBtn.onclick=()=>file.click();file.onchange=async()=>{if(busy)return;lock(true);try{const f=file.files[0];if(!f)return;if(f.size>20*1024*1024)throw Error('Datei zu gross');const raw=JSON.parse((await f.text()).replace(/^\ufeff/,''));PatchAnalysis.validate(raw);await patchSave(raw,'manual_import');localKeys=await PatchAnalysis.keys();lang.value=raw.language;populate();status.textContent='Historischer Katalog '+raw.version+' lokal gespeichert.';}catch(e){status.textContent='Import fehlgeschlagen: '+e.message;}finally{file.value='';lock(false);}};
 load.onclick=async()=>{if(busy)return;lock(true);try{index=await CatalogUpdate.versions(source.value);loadedSource=index.url;localKeys=await PatchAnalysis.keys();populate();status.textContent='Öffentlicher Index geprüft: '+index.latest+' · '+index.versions.length+' veröffentlichte Versionen. Kein Katalogwechsel.';}catch(e){status.textContent='Online-Index nicht verfügbar: '+e.message+' · Lokaler Import bleibt möglich.';}finally{lock(false);}};
 async function get(v){if(catalog.language===lang.value&&catalog.version===v&&catalog.cards.length)return {catalog,source:'active'};const saved=await PatchAnalysis.get(v,lang.value);if(saved)return saved;
  if(!index||!loadedSource)throw Error('Version '+v+' fehlt lokal. Bitte Online-Index laden oder Datei importieren.');
  const x=await CatalogUpdate.version(loadedSource,v,lang.value,fetch,index);await patchSave(x.catalog,x.url);return {catalog:x.catalog,source:x.url};}
 function draw(state){out.replaceChildren();const {report,old,next}=state,imp=PatchAnalysis.impact(report,data.cards,data.decks),model=patchModelComparison(old,next,data.decks);
  const metrics=el('div',undefined,'grid ma-summary');for(const [v,k] of [[report.from+' → '+report.to,'Katalogvergleich'],[report.counts.changed,'Geänderte Karten'],[report.counts.added,'Neue Karten'],[report.counts.removed,'Entfernte Karten'],[imp.ownedAffected.length,'Eigene Karten betroffen'],[imp.decks.filter(d=>d.activeCount).length,'Decks direkt betroffen']])metrics.append(stat(String(v),k));out.append(metrics);
  const dl=el('button','Patch-Bericht JSON exportieren');dl.onclick=()=>download('SPAM-Patch-'+report.from+'-zu-'+report.to+'.json',JSON.stringify({...report,impact:imp,deckModelComparison:model,exportedAt:new Date().toISOString()},null,2),'application/json');out.append(dl);
  const deck=infoBlock('Auswirkungen auf deine gespeicherten Decks');deck.append(el('p','Direkt betroffen = Basiswerte, Fähigkeiten, Passive oder ausgerüstetes Talent geändert. Andere Talentoptionen werden separat markiert. Modellvergleich: statisches 3.0 ausgewogen, gleiche Karten und Talente, keine Winrate.'),table(['Deck','Direkt betroffen','Andere Talentoption','Vorher (3.0)','Nachher (3.0)','Differenz','Unvollständige Effekte vorher/nachher'],imp.decks.map((d,i)=>{const m=model[i];return [d.name,d.affected.filter(x=>x.active).map(x=>x.name).join(', ')||'–',d.affected.filter(x=>!x.active).map(x=>x.name).join(', ')||'–',m.before?fmtV2(m.before.score):'–',m.after?fmtV2(m.after.score):'–',m.before&&m.after?fmtV2(m.after.score-m.before.score):'–',m.before&&m.after?m.before.unknown+' / '+m.after.unknown:'–'];})));out.append(deck);
  const filters=el('div',undefined,'row'),scope=el('select'),type=el('select'),query=el('input'),listBox=el('div');query.placeholder='Kartenname suchen';query.setAttribute('aria-label','Geänderte Karten suchen');for(const [s,opts] of [[scope,[['all','Alle betroffenen Karten'],['owned','Nur eigene Karten']]],[type,[['all','Alle Änderungen'],['positive','Numerisch positiv (Buff-Hinweis)'],['negative','Numerisch negativ (Nerf-Hinweis)'],['mixed','Gemischt'],['review','Manuell prüfen'],['added','Neu'],['removed','Entfernt']]]])for(const [v,l] of opts){const o=el('option',l);o.value=v;s.append(o);}filters.append(scope,type,query);out.append(filters,listBox);
  const owned=new Set(data.cards.map(x=>x.id));
  function rows(){listBox.replaceChildren();const result=report.cards.filter(k=>(scope.value==='all'||owned.has(k.id))&&(type.value==='all'||(type.value==='added'||type.value==='removed'?k.status===type.value:k.status==='changed'&&k.tendency===type.value))&&k.name.toLocaleLowerCase().includes(query.value.toLocaleLowerCase()));listBox.append(el('p',result.length+' / '+report.cards.length+' betroffene Karten. Numerische Tendenz ist kein abschliessender Buff/Nerf; Texte, Aktionen und unbekannte Änderungen prüfen.'));
   for(const k of result){const item=el('details',undefined,'dash-block'),title=k.name+' · '+(k.status==='changed'?patchLabel(k.tendency):patchLabel(k.status))+(owned.has(k.id)?' · Im Besitz':'')+' · '+k.changes.length+' Änderungen';item.append(el('summary',title));
    if(k.changes.length){item.append(table(['Bereich / Feld','Vorher','Nachher','Numerische Tendenz'],k.changes.map(x=>{const cell=(v,p)=>{const n=el('pre',patchValue(v,p),'patch-value');return n;};return [x.label+' · '+x.path,cell(x.before,x.beforePresent),cell(x.after,x.afterPresent),x.direction===1?'↑ positiv':x.direction===-1?'↓ negativ':'Prüfen'];})));}
    else item.append(el('p',k.status==='added'?'Neu im Zielkatalog.':'Im Zielkatalog nicht mehr vorhanden.'));listBox.append(item);}
  }scope.onchange=type.onchange=query.oninput=rows;rows();
  for(const [title,changes] of [['Tox-Glossar',report.toxGlossaryChanges],['Weitere Regel-/Glossaränderungen',report.generalGlossaryChanges]]){const group=infoBlock(title+' · '+changes.length);group.append(el('p','Nur Änderungen im offiziellen Katalog-Glossar. Keine vollständige Tox-Preisliste oder serverseitige Regelhistorie.'));if(changes.length)group.append(table(['Eintrag / Feld','Vorher','Nachher'],changes.map(x=>[x.label+' · '+x.path,patchValue(x.before,x.beforePresent),patchValue(x.after,x.afterPresent)])));out.append(group);}
  const notes=infoBlock('Quellen und Grenzen');notes.append(el('p',state.sources.from+' → '+state.sources.to),el('p','Katalogdaten erzeugt: '+(report.sourceDates.from||'unbekannt')+' → '+(report.sourceDates.to||'unbekannt')),el('p','Vergleich per Karten-ID, Fähigkeiten/Passive nach ID und Auftreten, Talente nach Slot. Artwork, Lore und Darstellung nicht bewertet. Aktionsreihenfolgen werden verglichen. Fehlende Felder und null getrennt. Nicht alle Spielupdates ändern den Katalog.'));const link=el('a','Offizielle Patchnotes (ergänzende Quelle)');link.href='https://spamgame.com/patch-notes';link.target='_blank';link.rel='noopener noreferrer';notes.append(link);out.append(notes);
 }
 async function executeCompare(){if(!from.value||!to.value||PatchAnalysis.cmp(from.value,to.value)>=0)throw Error('Zwei aufsteigende Versionen erforderlich.');const [a,b]=await Promise.all([get(from.value),get(to.value)]);const report=PatchAnalysis.compare(a.catalog,b.catalog);patchState={report,old:a.catalog,next:b.catalog,sources:{from:a.source,to:b.source}};localKeys=await PatchAnalysis.keys();draw(patchState);status.textContent='Vergleich abgeschlossen: '+report.from+' → '+report.to+' · aktiver Katalog unverändert.';}
 compare.onclick=async()=>{if(busy)return;lock(true);try{await executeCompare();}catch(e){status.textContent='Vergleich fehlgeschlagen: '+e.message;}finally{lock(false);}};
 latest.onclick=async()=>{if(busy)return;lock(true);try{index=await CatalogUpdate.versions(source.value);loadedSource=index.url;localKeys=await PatchAnalysis.keys();const v=index.versions.map(x=>x.version).filter(x=>PatchAnalysis.cmp(x,index.latest)<0).sort(PatchAnalysis.cmp).at(-1);if(!v||!index.languages.includes(lang.value))throw Error('Keine ältere Version in dieser Sprache im öffentlichen Index. Historischen Katalog importieren.');populate(v,index.latest);lock(true);await executeCompare();}catch(e){status.textContent='Automatische Patch-Analyse fehlgeschlagen: '+e.message;}finally{lock(false);}};

 localRefresh().then(()=>{if(patchState){populate(patchState.report.from,patchState.report.to);draw(patchState);}});
}

function renderSettings(c){c.append(el('p','Katalog, Synchronisierung, lokale Daten und Backups.'));const a=infoBlock('Kartenkatalog');a.append(el('p','Version '+catalog.version+' · '+byId.size+' Karten · '+catalog.language.toUpperCase()),el('p','Letzte erfolgreiche Online-Prüfung: '+date(localStorage.getItem(KEY+'.catalogChecked')||'')),el('p','Quelle: '+(localStorage.getItem(KEY+'.catalogSource')||'Noch nicht eingerichtet')),el('p','Der öffentliche Abruf erfolgt nur auf Klick. Kein automatischer Kontoexport.'));const actions=el('div',undefined,'dash-actions');for(const [label,id] of [['Katalogdatei importieren','catalogImport'],['Online-Katalog prüfen','catalogCheck'],['Katalogquelle ändern','catalogSource']]){const b=el('button',label);b.onclick=()=>$ (id).click();actions.append(b);}a.append(actions);const art=infoBlock('Kartenbilder & SpamDex');artSetting(art);const b=infoBlock('Speicher & Archiv');b.append(el('p',data.matches.length+' archivierte Matches · IndexedDB im Browser.'),el('p','Die Website und das Addon haben getrennte Speicher. Das Backup ist privat zu halten.'),el('p','Die Domain ist von TradingDesk getrennt.'));if(isWeb)b.append(el('p',$('siteNote').textContent));c.append(a,art,b);}
// End dashboard helpers.

function render(){if(!data){$('app').hidden=true;return}$('app').hidden=false;const s=data.summary;const extras=data.cards.reduce((a,c)=>a+c.talents.filter(t=>t!==0).length,0);$('metrics').hidden=tab!=='Übersicht';$('metrics').replaceChildren(stat(data.cards.length,'Karten'),stat(extras,'Zusätzliche Talente'),stat(data.decks.length,'Decks'),stat(pct(s.wins,s.losses),'Winrate gesamt'),stat(pct(s.rankedWins,s.rankedLosses),'Ranked-Winrate'),stat(s.crystals,'Kristalle'),stat(s.spam,'Spam'),stat(s.level,'Level'),stat(data.matches.length,'Archivierte Matches'));$('exportPanel').hidden=tab!=='Einstellungen';const nav=[['Übersicht','◈','Übersicht'],['Sammlung','▦','Sammlung'],['Decks','▤','Meine Decks'],['Optimierer','✧','Optimierer'],['Vergleich','⇄','Deck-Vergleich'],['Matches','↗','Matchanalyse'],['Performance','◴','Performance'],['Missionen','◎','Missionen'],['Shop','◇','Shop-Berater'],['Strategie','◎','Sammlungsstrategie'],['Meta','★','Meta-Labor'],['Simulation','⚔','Kampflabor'],['Katalog','▥','SpamDex'],['Patch','↻','Patch-Analyse'],['Einstellungen','⚙','Einstellungen']];$('nav').replaceChildren(...nav.map(([t,icon,label])=>{const b=el('button',undefined,t===tab?'active':'');b.append(el('span',icon,'nav-icon'),el('span',label));if(t===tab)b.setAttribute('aria-current','page');b.onclick=()=>go(t);return b}));const c=$('content');c.replaceChildren(el('h2',nav.find(x=>x[0]===tab)?.[2]||tab));if(tab==='Übersicht'){renderOverview(c)}else if(tab==='Einstellungen'){renderSettings(c)}else if(tab==='Vergleich'){renderComparison(c)}else if(tab==='Patch'){renderPatch(c)}else if(tab==='Simulation'){renderSimulation(c)}else if(tab==='Meta'){renderMeta(c)}else if(tab==='Strategie'){renderAcquisition(c)}else if(tab==='Shop'){renderShop(c)}else if(tab==='Optimierer'){renderOptimizer(c)}else if(tab==='Sammlung'||tab==='Katalog'){renderCollection(c,tab==='Sammlung')}else if(tab==='Decks'){renderDecks(c)}else if(tab==='Performance'){renderPerformance(c)}else if(tab==='Matches'){renderMatchAnalysis(c)}else{for(const type of [...new Set(data.missions.map(m=>m.type))]){const ms=data.missions.filter(m=>m.type===type),n=ms.filter(m=>m.done).length;const block=el('div',undefined,'deck');block.append(el('h3',type+' · '+n+'/'+ms.length));const bar=el('div',undefined,'bar'),p=el('div');p.style.width=(100*n/ms.length)+'%';bar.append(p);block.append(bar,table(['Missions-ID','Fortschritt','Status','Ende'],ms.map(m=>[m.id.slice(0,8),m.progress,m.done?'Erledigt':'Offen',date(m.end)])));c.append(block)}c.append(el('p','Der Export enthält Missions-IDs, aber keine lesbaren Titel oder Zielwerte.'))}}
function download(n,content,type){const u=URL.createObjectURL(new Blob([content],{type})),a=el('a');a.href=u;a.download=n;a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)}function csv(rows){return '\ufeff'+rows.map(r=>r.map(v=>{let s=String(v??'');if(/^[=+\-@\t\r]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"'}).join(';')).join('\r\n')}
$('import').onclick=()=>$('file').click();$('file').onchange=async()=>{try{const f=$('file').files[0];if(!f)return;if(f.size>50*1024*1024)throw Error('Datei zu gross (max. 50 MB).');const raw=JSON.parse((await f.text()).replace(/^\ufeff/,''));const r=await acceptExport(raw);render();$('status').textContent=`Import erfolgreich: ${data.cards.length} Karten, ${data.decks.length} Decks, ${data.matches.length} archivierte Matches (+${r.added}). Stand: ${date(data.generatedAt)}`;}catch(e){$('status').textContent='Import fehlgeschlagen: '+e.message}finally{$('file').value=''}};
$('reset').onclick=async()=>{if(!confirm('Alle lokalen SPAM-Daten inklusive Matcharchiv unwiderruflich löschen? Vorher Archiv-Backup erstellen.'))return;try{await PatchAnalysis.clear();patchState=null;await archiveChange(()=>null);for(const k of [KEY,KEY+'.catalog',KEY+'.catalogSource',KEY+'.catalogChecked',KEY+'.officialArtwork',KEY+'.artSource',KEY+'.lastSync',perfStoreKey,B4_OPT_ARCHIVE_KEY,B4_META_KEY,'spam.desk.v02','spam.desk.v03','spam.desk.v03.catalog'])localStorage.removeItem(k);data=null;accountFingerprint='';fxSession=null;metaShopContext=null;metaCache=null;simPreset=null;cmpRecommendations=null;cmpPending=null;cmpDraft=null;artEnabled=false;artVerified=false;artRoot=ART_ROOT;names={...known};setCatalog(baseCatalog);render();showLastSync();$('status').textContent='Lokale Daten gelöscht.'}catch(e){$('status').textContent='Löschen fehlgeschlagen: '+e.message}};
$('csv').onclick=()=>download('SPAM-Sammlung.csv',csv([['Karten-ID','Name','Element','Seltenheit','LP','Spamtons','Talent-Indizes','Talente','Spiele','Siege','Elementarfragmente'],...data.cards.map(k=>[k.id,name(k.id),byId.get(k.id)?.element,byId.get(k.id)?.rarity,byId.get(k.id)?.hp,byId.get(k.id)?.spamton,k.talents.join(','),k.talents.map(t=>talentName(k.id,t)).join(' | '),k.games,k.wins,k.fragments])]),'text/csv;charset=utf-8');$('matchcsv').onclick=()=>download('SPAM-Matches.csv',csv([['Datum','Modus','Bot','Ergebnis','Zuege','Mein Deck','Gegnerdeck','Schaden','Heilung','Kills'],...data.matches.map(m=>[m.date,m.mode,m.bot,m.result,m.turns,m.cards.map(k=>name(k.id)).join(' | '),m.opponent.map(k=>name(k.id)).join(' | '),...['damage','heal','kills'].map(k=>totalMetric(m.cards,k))])]),'text/csv;charset=utf-8');$('safejson').onclick=()=>download('SPAM-Analyse.json',JSON.stringify({...data,matches:data.matches.map(({id,...m})=>m),names:Object.fromEntries([...new Set([...data.cards.map(k=>k.id),...data.matches.flatMap(m=>[...m.cards,...m.opponent].map(k=>k.id))])].map(k=>[k,name(k)]))},null,2),'application/json');
$('catalogImport').onclick=()=>$('catalogFile').click();$('catalogFile').onchange=async()=>{try{const f=$('catalogFile').files[0];if(!f)return;if(f.size>20*1024*1024)throw Error('Katalog zu gross');const next=JSON.parse((await f.text()).replace(/^\ufeff/,''));await preserveCatalogChange(next,'manual_active_import');localStorage.setItem(KEY+'.catalog',JSON.stringify(next));setCatalog(next);render();if(artEnabled&&!artVerified)checkArtwork();$('status').textContent='Katalog geladen: '+catalog.version+' / '+catalog.language+' · '+byId.size+' Karten';}catch(e){$('status').textContent='Katalogfehler: '+e.message}finally{$('catalogFile').value=''}};try{const c=JSON.parse(localStorage.getItem(KEY+'.catalog'));if(c)setCatalog(c)}catch{};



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
 bridgePending={finish,detect:setTimeout(()=>{$('status').textContent='Kein Addon erkannt. SPAM Sync 2.1.1 oder neuer im bisherigen Ordner installieren, neu laden und diese Seite aktualisieren.';finish()},3000),timeout:setTimeout(()=>{$('status').textContent='Zeitüberschreitung beim Kontoexport. SPAM-Kontoseite neu laden und anmelden; danach erneut synchronisieren. Bestehende Daten bleiben erhalten.';finish()},auto?85000:165000)};
}
window.addEventListener('message',async e=>{
 if(!isWeb||e.source!==window||e.origin!==location.origin||e.data?.source!=='spam-sync-v2'||!bridgePending)return;
 const p=bridgePending;
 if(e.data.type==='started'){clearTimeout(p.detect);$('status').textContent='Addon verbunden. Warte auf offiziellen Kontoexport (automatisch bis ca. 45 Sekunden; manuell bis 2 Minuten).';return}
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
  if(next){await preserveCatalogChange(next,'official_online_update');localStorage.setItem(KEY+'.catalog',JSON.stringify(next));setCatalog(next);}
  localStorage.setItem(catalogSourceKey,url);localStorage.setItem(KEY+'.catalogChecked',new Date().toISOString());render();
  $('status').textContent=next?'Katalog aktualisiert: '+next.version+' · '+next.cards.length+' Karten':'Katalog bereits aktuell: '+catalog.version;
 }catch(e){$('status').textContent='Katalogprüfung fehlgeschlagen: '+e.message+' · bisheriger Katalog bleibt erhalten.'}
 finally{catalogBusy=false;$('catalogCheck').disabled=false;$('catalogImport').disabled=false;$('catalogSource').disabled=false}
}
$('catalogCheck').onclick=()=>checkCatalog(false);
$('catalogSource').onclick=()=>checkCatalog(true);

$('localAddon').hidden=!isWeb;
$('siteNote').hidden=true;
initialize().then(()=>{if(data&&artEnabled&&byId.size)checkArtwork();});

}
