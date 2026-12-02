'use strict';
importScripts('model.js','archive.js','capture.js');
const WEB='https://spam-desk.pages.dev/';
const ACCOUNT='https://spamgame.com/mon-compte';
function allowedSender(sender){
 try{const u=new URL(sender.url);return sender.id===chrome.runtime.id&&sender.frameId===0&&u.origin===new URL(WEB).origin&&['/','/index.html'].includes(u.pathname)}catch{return false}
}
chrome.action.onClicked.addListener(()=>chrome.tabs.create({url:WEB}));

function syncDeadline(promise,ms,label){
 let timer;return Promise.race([Promise.resolve(promise),new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error(label+' – Zeitüberschreitung. SPAM-Kontoseite neu laden und erneut versuchen.')),ms);})]).finally(()=>clearTimeout(timer));
}
let syncing=false;
async function webSync(auto){
 if(syncing)return {ok:false,error:'Eine Synchronisierung läuft bereits. Falls sie hängen bleibt: SPAM-Kontoseite und Erweiterung neu laden.'};
 syncing=true;
 try{
  const tabs=await syncDeadline(chrome.tabs.query({url:'https://spamgame.com/mon-compte*'}),5000,'Kontoseite suchen');
  const target=tabs.sort((a,b)=>(b.lastAccessed||0)-(a.lastAccessed||0)).find(t=>{try{const u=new URL(t.url);return u.origin==='https://spamgame.com'&&/^\/mon-compte\/?$/.test(u.pathname)&&Number.isInteger(t.id)}catch{return false}});
  if(!target){await syncDeadline(chrome.tabs.create({url:ACCOUNT}),5000,'Kontoseite öffnen');return {ok:false,error:'SPAM-Konto geöffnet. Bitte anmelden und nochmals synchronisieren.'}}
  const captureMs=auto?45000:120000,deadline=Date.now()+captureMs;const pending=syncDeadline(chrome.scripting.executeScript({target:{tabId:target.id},world:'MAIN',func:captureOfficialExport,args:[auto,deadline]}),captureMs+3000,'Offizieller Kontoexport').then(v=>({v}),e=>({e}));
  if(!auto){try{await syncDeadline(chrome.tabs.update(target.id,{active:true}),3000,'Kontotab aktivieren');await syncDeadline(chrome.windows.update(target.windowId,{focused:true}),3000,'Kontofenster aktivieren')}catch{}}
  const outcome=await pending;if(outcome.e)throw outcome.e;
  const result=outcome.v?.[0]?.result;
  if(!result?.ok){const code=result?.code;return {ok:false,error:code==='busy'?'Auf der SPAM-Kontoseite läuft noch ein Export. Bitte die Kontoseite neu laden und danach erneut synchronisieren.':code==='timeout'?'Der offizielle Export hat nicht rechtzeitig geantwortet. Bitte Kontoseite neu laden und Anmeldung prüfen.':code==='button'?'Export-Button nicht eindeutig erkannt. Bitte englische Kontoseite oder manuellen Sync verwenden.':'Offizieller Export nicht übernommen ('+String(code||'unbekannt')+'). Bitte Anmeldung prüfen oder manuellen Sync verwenden.'};}
  const next=normalize(result.body),fp=await fingerprint(result.body.account.accountId);
  const saved=await archiveChange(old=>{
   if(old?.accountFingerprint&&old.accountFingerprint!==fp)throw Error('Anderes SPAM-Konto erkannt. Im lokalen Addon zuerst Backup erstellen und Kontowechsel durchführen.');
   const previous=old?.data;
   const latest=previous?.generatedAt&&next.generatedAt&&Date.parse(previous.generatedAt)>Date.parse(next.generatedAt)?previous:next;
   return {data:{...latest,matches:mergeMatches(previous?.matches,next.matches)},accountFingerprint:fp};
  });
  // Return only the explicit normalized data shape, not the original export.
  const d=saved.data;
  return {ok:true,snapshot:{accountFingerprint:fp,data:{version:2,generatedAt:d.generatedAt,summary:d.summary,cards:d.cards,decks:d.decks,matches:d.matches.map(cleanMatch).filter(Boolean),missions:d.missions,shop:d.shop??null}},stamp:new Date().toISOString()};
 }catch(e){return {ok:false,error:String(e.message||'Unbekannter Fehler')}}
 finally{syncing=false}
}
chrome.runtime.onMessage.addListener((msg,sender,reply)=>{
 if(!allowedSender(sender))return false;
 if(msg?.type==='spam-local-open'){chrome.tabs.create({url:chrome.runtime.getURL('index.html')}).then(()=>reply({ok:true}),()=>reply({ok:false}));return true}
 if(msg?.type!=='spam-web-sync'||typeof msg.auto!=='boolean')return false;
 webSync(msg.auto).then(reply,()=>reply({ok:false,error:'Synchronisierung fehlgeschlagen'}));return true;
});
