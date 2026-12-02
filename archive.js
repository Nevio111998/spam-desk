'use strict';
// Local-only archive. No network access; no raw export or player names stored.
const MATCH_ID=/^match-\d{1,30}$/;
const validMetric=v=>typeof v==='number'&&Number.isFinite(v)&&v>=0?v:null;
const totalMetric=(cards,k)=>cards.length&&cards.every(c=>c[k]!=null)?cards.reduce((a,c)=>a+c[k],0):null;
const modeValue=v=>['Ranked','Normal','Training','Casual','Tournament','Bot','Custom'].includes(v)?v:'Unbekannt';
const safeEnd=v=>['normal','surrender','timeout','disconnect','draw'].includes(v)?v:'';
function cleanMatch(m){
 if(!m||typeof m.id!=='string'||!MATCH_ID.test(m.id))return null;
 const cards=cs=>list(cs).slice(0,4).map(k=>({id:cardId(k?.id),talent:Number.isInteger(k?.talent)&&k.talent>=0&&k.talent<=3?k.talent:0,damage:validMetric(k?.damage),heal:validMetric(k?.heal),kills:validMetric(k?.kills),alive:typeof k?.alive==='boolean'?k.alive:null})).filter(k=>k.id);
 const stamp=time(m.date);return {id:m.id,date:stamp&&Number.isFinite(Date.parse(stamp))?stamp:'',mode:modeValue(m.mode),bot:typeof m.bot==='boolean'?m.bot:null,result:['Sieg','Niederlage','Unentschieden'].includes(m.result)?m.result:'Unbekannt',end:safeEnd(m.end),turns:validMetric(m.turns),cards:cards(m.cards),opponent:cards(m.opponent),elements:m.elements?Object.fromEntries(['fire','water','nature','shadow','light','earth'].map(k=>[k,validMetric(m.elements[k])])):null};
}
function mergeOne(a,b){if(!a)return b;const mergeCards=(old,now)=>{if(!now.length)return old;const same=old.length===now.length&&old.every((k,i)=>k.id===now[i].id);if(!same)return now;return now.map((k,i)=>Object.fromEntries(Object.entries(k).map(([p,v])=>[p,v??old[i][p]??null])))};return {...a,...b,date:b.date||a.date,mode:b.mode==='Unbekannt'?a.mode:b.mode,bot:b.bot??a.bot,result:b.result==='Unbekannt'?a.result:b.result,end:b.end||a.end,turns:b.turns??a.turns,elements:b.elements?Object.fromEntries(Object.entries(b.elements).map(([k,v])=>[k,v??a.elements?.[k]??null])):a.elements,cards:mergeCards(a.cards,b.cards),opponent:mergeCards(a.opponent,b.opponent)};}
function mergeMatches(old,incoming){const map=new Map();for(const m of [...list(old),...list(incoming)]){const c=cleanMatch(m);if(c)map.set(c.id,mergeOne(map.get(c.id),c));}return [...map.values()].sort((a,b)=>b.date.localeCompare(a.date)||b.id.localeCompare(a.id,undefined,{numeric:true}));}
function extractArchiveMatches(raw){
 const own=raw.account.accountId,h=raw.matchHistory||{},recent=list(raw.account.last10Matches),history=[...list(h.matchesArchive),...list(h.matches)];
 const details=new Map(history.filter(m=>MATCH_ID.test(m.match_id)).map(m=>[m.match_id,m]));
 const statMap=new Map(list(h.matchPlayerStats).map(s=>[`${s.match_id}:${s.side}`,s]));
 const detailMap=new Map(list(h.matchPlayerDetails).map(s=>[`${s.match_id}:${s.side}`,s]));
 const modes=new Map([['5fc58a06-1516-4ab2-8b21-7e8a5b1990c2','Ranked'],['6a56d19c-0bbd-41f9-bec8-152f3cddfb08','Normal']]);
 for(const r of recent){const m=details.get(r.id);if(m?.match_type_id&&r.gameType)modes.set(m.match_type_id,modeValue(r.gameType));}
 const extras=(m,side)=>{if(!m)return {};const stat=statMap.get(`${m.id}:${side}`)||statMap.get(`${m.match_id}:${side}`);return {turns:validMetric(m.turn_count)??validMetric(stat?.turns),end:safeEnd(m.end_cause),elements:stat?Object.fromEntries(['fire','water','nature','shadow','light','earth'].map(k=>[k,validMetric(stat['element_'+k])])):null};};
 const deck=(m,side)=>{const d=m[side===1?'player_one_deck':'player_two_deck'];const dc=list(detailMap.get(`${m.id}:${side}`)?.cards||detailMap.get(`${m.match_id}:${side}`)?.cards);return list(d?.cards).map(k=>{const v=dc.find(x=>x.c===k.id);return {id:k.id,talent:k.talent,damage:v?.d,heal:v?.h,kills:v?.k,alive:v?.v}});};
 const older=history.flatMap(m=>{if(!MATCH_ID.test(m.match_id)||m.status!=='completed')return [];const side=m.player_one_id===own?1:m.player_two_id===own?2:0;if(!side)return [];return [{id:m.match_id,date:m.end_time||m.start_time||m.created_at,mode:modes.get(m.match_type_id),bot:null,result:m.winner_id===own?'Sieg':m.winner_id===m.player_one_id||m.winner_id===m.player_two_id?'Niederlage':m.end_cause==='draw'?'Unentschieden':'Unbekannt',cards:deck(m,side),opponent:deck(m,3-side),...extras(m,side)}];});
 const current=recent.flatMap(m=>{const side=m.userId1===own?1:m.userId2===own?2:0;if(!side)return [];const cs=cards=>list(cards).map(k=>({id:k.id,talent:k.talent,damage:k.damage,heal:k.heal,kills:k.kills,alive:k.isAlive}));return [{id:m.id,date:m.date,mode:m.gameType,bot:m.isBotMatch,result:m.isDraw?'Unentschieden':m.winner===own?'Sieg':m.winner?'Niederlage':'Unbekannt',cards:cs(m['cards'+side]),opponent:cs(m['cards'+(3-side)]),...extras(details.get(m.id),side)}];});
 return mergeMatches(older,current);
}
async function fingerprint(id){const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('SPAM Desk archive v1:'+id));return Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,'0')).join('')}
let archivePromise;
function archiveOpen(){if(!archivePromise)archivePromise=new Promise((resolve,reject)=>{const r=indexedDB.open('spamdesk-local-archive',1);r.onupgradeneeded=()=>r.result.createObjectStore('state');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);r.onblocked=()=>reject(Error('Archiv durch einen anderen Tab blockiert'));}).catch(e=>{archivePromise=null;throw e});return archivePromise;}
async function archiveChange(fn){const db=await archiveOpen();return new Promise((resolve,reject)=>{const tx=db.transaction('state','readwrite'),store=tx.objectStore('state');let value,reason;tx.oncomplete=()=>resolve(value);tx.onabort=()=>reject(reason||tx.error||Error('Archivtransaktion abgebrochen'));tx.onerror=()=>{};const req=store.get('current');req.onsuccess=()=>{try{value=fn(req.result||null);if(value===null)store.delete('current');else store.put(value,'current')}catch(e){reason=e;tx.abort()}};});}
