'use strict';
// Only the exact SPAM Desk page and a real user click may initiate a transfer.
(()=> {
 if(window.top!==window||location.origin!=='https://nevio111998.github.io'||!['/spam-desk/','/spam-desk/index.html'].includes(location.pathname))return;
 let busy=false;
 const emit=(type,payload={})=>window.postMessage({source:'spam-sync-v2',type,...payload},location.origin);
 document.addEventListener('click',async e=>{
  if(!e.isTrusted||busy)return;
  const button=e.target instanceof Element?e.target.closest('button'):null;
  if(!button||button.disabled||!['sync','syncManual','localAddon'].includes(button.id))return;
  if(button.id==='localAddon'){try{await chrome.runtime.sendMessage({type:'spam-local-open'})}catch{}return}
  busy=true;emit('started');
  try{
   if(!confirm('SPAM Sync: Deinen offiziellen Kontoexport abrufen und die bereinigten Spielstatistiken lokal an SPAM Desk auf GitHub Pages übergeben? Keine Zugangsdaten oder Rohdaten werden übertragen.')){emit('result',{result:{ok:false,error:'Synchronisierung abgebrochen.'}});return}
   const result=await chrome.runtime.sendMessage({type:'spam-web-sync',auto:button.id==='sync'});
   emit('result',{result});
  }catch(e){emit('result',{result:{ok:false,error:String(e.message||e)}})}
  finally{busy=false}
 },true);
})();
