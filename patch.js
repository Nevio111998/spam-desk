'use strict';
// Local catalogue diffs only: no player data, no redistribution, no inferred missing values.
const PatchAnalysis=(()=>{
 const arr=v=>Array.isArray(v)?v:[];
 const validVersion=v=>typeof v==='string'&&/^\d+(?:\.\d+){1,3}$/.test(v);
 const cmp=(a,b)=>{const x=a.split('.').map(Number),y=b.split('.').map(Number);for(let i=0;i<Math.max(x.length,y.length);i++){const n=(x[i]||0)-(y[i]||0);if(n)return Math.sign(n);}return 0;};
 function validate(c){if(!c||c.schema!==1||!validVersion(c.version)||!['de','en'].includes(c.language)||!Array.isArray(c.cards)||!c.cards.length)throw Error('Ungültiger vollständiger Kartenkatalog.');
  const ids=new Set();for(const k of c.cards){if(!/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(k?.id)||ids.has(k.id.toLowerCase())||typeof k.name!=='string')throw Error('Ungültige oder doppelte Karten-ID');ids.add(k.id.toLowerCase());}return c;}
 const stable=v=>v===undefined?'__missing__':v&&typeof v==='object'?(Array.isArray(v)?'['+v.map(stable).join(',')+']':'{'+Object.keys(v).sort().map(k=>JSON.stringify(k)+':'+stable(v[k])).join(',')+'}'):JSON.stringify(v);
 const same=(a,b)=>stable(a)===stable(b);
 const cosmetics=new Set(['artwork','thumbnail','styles','lore','icon','decoration','number','slug','artist']);
 function numericDirection(path,a,b,meta){if(typeof a!=='number'||typeof b!=='number'||!Number.isFinite(a)||!Number.isFinite(b)||a===b)return null;
  const leaf=path.at(-1),scope=path[0],delta=Math.sign(b-a);
  if(scope==='card'&&(leaf==='hp'||leaf==='spamton'||path[1]==='resistances'))return delta;
  if(scope==='ability'&&['cooldown','initialCooldown','spamtonCost','cost'].includes(leaf))return -delta;
  if(scope==='ability'&&['precision','critChance','critMultiplier','cooldownResetChance'].includes(leaf))return delta;
  if(scope==='ability'&&['min','max'].includes(leaf)&&meta.actionDirection===1)return delta;
  return null;}
 function changes(a,b,path,out,meta){if(same(a,b))return;
  if(path[0]==='ability'&&path[1]==='actions'&&path.length===3&&a&&b&&typeof a==='object'&&typeof b==='object'){
   const safe=new Set(['damage','DamageAll','healTarget','healCaster','healCasterWithoutElement','healAllPlayerCard','AddAllPlayerAttack','AddAllPlayerAttackRandomTeam']);const strip=x=>Object.fromEntries(Object.entries(x).filter(([k])=>!['min','max'].includes(k)));meta={...meta,actionDirection:safe.has(a.effect)&&same(strip(a),strip(b))&&[a.min,a.max,b.min,b.max].every(v=>typeof v==='number'&&v>=0)?1:null};
  }
  const ao=a!==null&&typeof a==='object',bo=b!==null&&typeof b==='object';
  if(ao&&bo&&Array.isArray(a)===Array.isArray(b)){
   const keys=Array.isArray(a)?Array.from({length:Math.max(a.length,b.length)},(_,i)=>i):[...new Set([...Object.keys(a),...Object.keys(b)])].sort();
   for(const key of keys)changes(a[key],b[key],[...path,key],out,meta);return;
  }
  out.push({...meta,path:path.join('.'),before:a===undefined?null:a,after:b===undefined?null:b,beforePresent:a!==undefined,afterPresent:b!==undefined,direction:numericDirection(path,a,b,meta),kind:path.at(-1)==='name'||['effect','effectRich','description','descriptionRich'].includes(path.at(-1))?'text':'value'});
 }
 function keyed(xs,key){const seen=new Map(),out=new Map();for(const [i,x] of arr(xs).entries()){const k=String(key(x,i)),n=seen.get(k)||0;seen.set(k,n+1);out.set(JSON.stringify([k,n]),x);}return out;}
 function groups(a,b,scope,key,out){const old=keyed(a,key),next=keyed(b,key);for(const k of new Set([...old.keys(),...next.keys()])){
  const x=old.get(k),y=next.get(k),v=y||x,meta={scope,label:v?.name||v?.title||v?.id||k,talentSlot:scope==='talent'?(v?.slot??null):null};
  if(!x||!y){changes(x,y,[scope],out,meta);continue;}
  const strip=o=>Object.fromEntries(Object.entries(o).filter(([k])=>!cosmetics.has(k)));
  changes(strip(x),strip(y),[scope],out,meta);
 }}
 function tendency(ch){const directions=ch.map(x=>x.direction).filter(x=>x!==null);if(directions.includes(1)&&directions.includes(-1))return 'mixed';
  if(directions.length&&directions.every(x=>x===1))return 'positive';
  if(directions.length&&directions.every(x=>x===-1))return 'negative';return 'review';}
 function compare(old,next){validate(old);validate(next);if(old.language!==next.language)throw Error('Nur gleiche Katalogsprache vergleichen.');if(cmp(old.version,next.version)>=0)throw Error('Die Zielversion muss neuer sein als die Ausgangsversion.');
  const a=new Map(old.cards.map(x=>[x.id.toLowerCase(),x])),b=new Map(next.cards.map(x=>[x.id.toLowerCase(),x])),cards=[];
  for(const id of new Set([...a.keys(),...b.keys()])){
   const x=a.get(id),y=b.get(id),v=y||x;if(!x||!y){cards.push({id,name:v.name,element:v.element??null,status:x?'removed':'added',tendency:'review',changes:[]});continue;}
   const diffs=[],core=o=>Object.fromEntries(Object.entries(o).filter(([k])=>!cosmetics.has(k)&&!['abilities','skills','talents','id'].includes(k)));
   changes(core(x),core(y),['card'],diffs,{scope:'card',label:v.name,talentSlot:null});
   groups(x.abilities,y.abilities,'ability',(k,i)=>k.id??i,diffs);
   groups(x.skills,y.skills,'passive',(k,i)=>k.id??i,diffs);
   groups(x.talents,y.talents,'talent',(k,i)=>k.slot??k.id??i,diffs);
   if(diffs.length)cards.push({id,name:v.name,element:v.element??null,status:'changed',tendency:tendency(diffs),changes:diffs});
  }
  const glossary=[];groups(arr(old.keywords).filter(k=>String(k.id).startsWith('tox.')),arr(next.keywords).filter(k=>String(k.id).startsWith('tox.')),'tox',(k,i)=>k.id??i,glossary);
  const general=[];groups(arr(old.keywords).filter(k=>!String(k.id).startsWith('tox.')),arr(next.keywords).filter(k=>!String(k.id).startsWith('tox.')),'glossary',(k,i)=>k.id??i,general);
  return {schema:'spam.patch.diff/1',from:old.version,to:next.version,language:old.language,sourceDates:{from:old.generatedAt??null,to:next.generatedAt??null},counts:{before:a.size,after:b.size,added:cards.filter(c=>c.status==='added').length,removed:cards.filter(c=>c.status==='removed').length,changed:cards.filter(c=>c.status==='changed').length,unchanged:a.size-cards.filter(c=>c.status!=='added').length},cards:cards.sort((a,b)=>a.name.localeCompare(b.name,'de')),toxGlossaryChanges:glossary,generalGlossaryChanges:general,notes:['Numeric tendency is directional only for selected unambiguous fields; text, action and talent changes require review. Not a meta or win-rate estimate.','Card data snapshots only, not full patch notes or full shop tables. Art and lore excluded.']};
 }
 function impact(report,owned=[],decks=[]){const by=new Map(report.cards.map(x=>[x.id,x])),own=new Map(owned.map(x=>[String(x.id).toLowerCase(),x]));
  return {ownedAffected:report.cards.filter(x=>own.has(x.id)).map(x=>({id:x.id,name:x.name,status:x.status,tendency:x.tendency})),decks:decks.map((d,i)=>{const affected=arr(d.cards).flatMap(k=>{const c=by.get(String(k.id).toLowerCase());if(!c)return [];const slot=Number.isInteger(k.talent)?k.talent:null,active=c.status!=='changed'||c.changes.some(x=>x.scope!=='talent'||x.talentSlot===null||slot===null||x.talentSlot===slot);
   return [{id:c.id,name:c.name,talentSlot:slot,active,otherTalentOnly:!active,tendency:c.tendency,status:c.status}];});return {index:i,name:d.name||'Deck '+(i+1),affected,activeCount:affected.filter(x=>x.active).length};})};}
 let dbPromise;
 function open(){if(!dbPromise)dbPromise=new Promise((resolve,reject)=>{const q=indexedDB.open('spamdesk-catalog-history',1);q.onupgradeneeded=()=>q.result.createObjectStore('catalogues',{keyPath:'key'});q.onsuccess=()=>resolve(q.result);q.onerror=()=>reject(q.error);q.onblocked=()=>reject(Error('Katalogarchiv blockiert'));}).catch(e=>{dbPromise=null;throw e;});return dbPromise;}
 async function tx(mode,run){const db=await open();return new Promise((resolve,reject)=>{const t=db.transaction('catalogues',mode),s=t.objectStore('catalogues');let result;try{const q=run(s);q.onsuccess=()=>{result=q.result;};}catch(e){t.abort();reject(e);return;}t.oncomplete=()=>resolve(result);t.onabort=()=>reject(t.error||Error('Katalogarchiv abgebrochen'));t.onerror=()=>{};});}
 async function save(c,source='local'){validate(c);const key=c.language+':'+c.version;await tx('readwrite',s=>s.put({key,catalog:c,source,savedAt:new Date().toISOString()}));}
 const get=(version,lang)=>tx('readonly',s=>s.get(lang+':'+version));
 const keys=()=>tx('readonly',s=>s.getAllKeys());
 const clear=()=>tx('readwrite',s=>s.clear());
 return {validate,compare,impact,cmp,validVersion,save,get,keys,clear};
})();
if(typeof module!=='undefined')module.exports=PatchAnalysis;
