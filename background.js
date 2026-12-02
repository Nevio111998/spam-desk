'use strict';
importScripts('model.js','archive.js','capture.js');
const WEB='https://nevio111998.github.io/spam-desk/';
const ACCOUNT='https://spamgame.com/mon-compte';
function allowedSender(sender){
 try{const u=new URL(sender.url);return sender.id===chrome.runtime.id&&sender.frameId===0&&u.origin===new URL(WEB).origin&&['/spam-desk/','/spam-desk/index.html'].includes(u.pathname)}catch{return false}
}
chrome.action.onClicked.addListener(()=>chrome.tabs.create({url:WEB}));
let syncing=false;
async function webSync(auto){
 if(syncing)return {ok:false,error:'Eine Synchronisierung läuft bereits.'};
 syncing=true;
 try{
  const tabs=await chrome.tabs.query({url:'https://spamgame.com/mon-compte*'});
  const target=tabs.sort((a,b)=>(b.lastAccessed||0)-(a.lastAccessed||0)).find(t=>{try{const u=new URL(t.url);return u.origin==='https://spamgame.com'&&/^\/mon-compte\/?$/.test(u.pathname)&&Number.isInteger(t.id)}catch{return false}});
  if(!target){await chrome.tabs.create({url:ACCOUNT});return {ok:false,error:'SPAM-Konto geöffnet. Bitte anmelden und nochmals synchronisieren.'}}
  const pending=chrome.scripting.executeScript({target:{tabId:target.id},world:'MAIN',func:captureOfficialExport,args:[auto]}).then(v=>({v}),e=>({e}));
  if(!auto){try{await chrome.tabs.update(target.id,{active:true});await chrome.windows.update(target.windowId,{focused:true})}catch{}}
  const outcome=await pending;if(outcome.e)throw outcome.e;
  const result=outcome.v?.[0]?.result;
  if(!result?.ok)return {ok:false,error:'Offizieller Export nicht übernommen ('+String(result?.code||'unbekannt')+'). Bitte Anmeldung prüfen oder manuellen Sync verwenden.'};
  const next=normalize(result.body),fp=await fingerprint(result.body.account.accountId);
  const saved=await archiveChange(old=>{
   if(old?.accountFingerprint&&old.accountFingerprint!==fp)throw Error('Anderes SPAM-Konto erkannt. Im lokalen Addon zuerst Backup erstellen und Kontowechsel durchführen.');
   const previous=old?.data;
   const latest=previous?.generatedAt&&next.generatedAt&&Date.parse(previous.generatedAt)>Date.parse(next.generatedAt)?previous:next;
   return {data:{...latest,matches:mergeMatches(previous?.matches,next.matches)},accountFingerprint:fp};
  });
  // Return only the explicit normalized data shape, not the original export.
  const d=saved.data;
  return {ok:true,snapshot:{accountFingerprint:fp,data:{version:2,generatedAt:d.generatedAt,summary:d.summary,cards:d.cards,decks:d.decks,matches:d.matches.map(cleanMatch).filter(Boolean),missions:d.missions}},stamp:new Date().toISOString()};
 }catch(e){return {ok:false,error:String(e.message||'Unbekannter Fehler')}}
 finally{syncing=false}
}
chrome.runtime.onMessage.addListener((msg,sender,reply)=>{
 if(!allowedSender(sender))return false;
 if(msg?.type==='spam-local-open'){chrome.tabs.create({url:chrome.runtime.getURL('index.html')}).then(()=>reply({ok:true}),()=>reply({ok:false}));return true}
 if(msg?.type!=='spam-web-sync'||typeof msg.auto!=='boolean')return false;
 webSync(msg.auto).then(reply,()=>reply({ok:false,error:'Synchronisierung fehlgeschlagen'}));return true;
});
