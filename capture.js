'use strict';
async function captureOfficialExport(autoClick=false,deadline=Date.now()+(autoClick?45000:120000)){
 if(!Number.isFinite(deadline)||Date.now()>=deadline)return {ok:false,code:'timeout'};
 if(location.origin!=='https://spamgame.com'||!/^\/mon-compte\/?$/.test(location.pathname))return {ok:false,code:'page'};
 const endpoint='https://api.crocodyle.fr/me/export';
 const isExport=(url,method)=>{try{return new URL(url,location.href).href===endpoint&&String(method).toUpperCase()==='GET'}catch{return false}};
 const marker=Symbol.for('spamdesk.capture.active');
 if(window[marker])return {ok:false,code:'busy'};
 window[marker]=true;
 return new Promise(resolve=>{
  let done=false,timer; const origOpen=XMLHttpRequest.prototype.open,origSend=XMLHttpRequest.prototype.send,origFetch=window.fetch;
  const tracked=new WeakSet();
  function finish(result){if(done)return;done=true;clearTimeout(timer);if(XMLHttpRequest.prototype.open===wrappedOpen)XMLHttpRequest.prototype.open=origOpen;if(XMLHttpRequest.prototype.send===wrappedSend)XMLHttpRequest.prototype.send=origSend;if(window.fetch===wrappedFetch)window.fetch=origFetch;delete window[marker];resolve(result)}
  async function readBody(body){try{if(body instanceof Blob){if(body.size>50*1024*1024)throw Error('size');body=await body.text()}else if(body instanceof ArrayBuffer){if(body.byteLength>50*1024*1024)throw Error('size');body=new TextDecoder().decode(body)}if(typeof body==='string'){if(body.length>50*1024*1024)throw Error('size');body=JSON.parse(body.replace(/^\ufeff/,''))}if(!body||!body.account||!Array.isArray(body.collection?.userCards))throw Error('format');finish({ok:true,body})}catch{finish({ok:false,code:'format'})}}
  function wrappedOpen(method,url,...rest){const result=origOpen.call(this,method,url,...rest);tracked.delete(this);if(isExport(url,method))tracked.add(this);return result}
  function wrappedSend(...args){if(tracked.has(this))this.addEventListener('loadend',()=>{if(this.status!==200){finish({ok:false,code:this.status||'network'});return}try{readBody(this.responseType===''||this.responseType==='text'?this.responseText:this.response)}catch{finish({ok:false,code:'format'})}},{once:true});return origSend.apply(this,args)}
  function wrappedFetch(input,init){const result=origFetch.apply(this,arguments);const url=input instanceof Request?input.url:input;const method=init?.method||(input instanceof Request?input.method:'GET');if(isExport(url,method))result.then(async r=>{if(!r.ok){finish({ok:false,code:r.status});return}try{const size=Number(r.headers.get('content-length'));if(size>50*1024*1024)throw Error('size');await readBody(await r.clone().text())}catch{finish({ok:false,code:'format'})}},()=>finish({ok:false,code:'network'}));return result}
  timer=setTimeout(()=>finish({ok:false,code:'timeout'}),Math.max(0,Math.min(autoClick?45000:120000,deadline-Date.now())));
  try{XMLHttpRequest.prototype.open=wrappedOpen;XMLHttpRequest.prototype.send=wrappedSend;window.fetch=wrappedFetch}catch{finish({ok:false,code:'setup'});return}
  if(autoClick){
   const clean=s=>String(s||'').replace(/\s+/g,' ').trim().toLowerCase();
   const selector='button,[role="button"],input[type="button"],input[type="submit"]';
   const visible=b=>b.getClientRects().length>0&&getComputedStyle(b).visibility==='visible'&&!b.closest('[hidden],[inert]');
   const candidates=[...document.querySelectorAll(selector)].filter(b=>visible(b)&&!b.disabled&&b.getAttribute('aria-disabled')!=='true'&&clean(b.innerText||b.value||b.textContent)==='export');
   const safe=candidates.filter(b=>{let parent=b.parentElement;for(let depth=0;parent&&depth<5;depth++,parent=parent.parentElement){
    const heading=[...parent.querySelectorAll('h1,h2,h3,h4,h5,h6,p,div,span,strong,label')].some(n=>clean(n.textContent)==='export my data');
    if(heading&&[...parent.querySelectorAll(selector)].filter(visible).length===1)return true;
   }return false});
   if(safe.length!==1){finish({ok:false,code:'button'});return}
   if(Date.now()>=deadline){finish({ok:false,code:'timeout'});return;}
   try{safe[0].click()}catch{finish({ok:false,code:'click'})}
  }
 });
}
