'use strict';
// Public catalogue only. Never send account credentials.
const CatalogUpdate=(()=>{
 const versionPattern=/^\d+(?:\.\d+){1,3}$/;
 function newer(a,b){if(!versionPattern.test(a))throw Error('Ungültige Katalogversion');if(!versionPattern.test(b))return true;const x=a.split('.').map(Number),y=b.split('.').map(Number);for(let i=0;i<Math.max(x.length,y.length);i++){const d=(x[i]||0)-(y[i]||0);if(d)return d>0}return false}
 function indexURL(value){const u=new URL(value);if(u.origin!=='https://spamgame.com'||u.username||u.password||u.search||u.hash||!/^\/[a-zA-Z0-9_./-]*index\.json$/.test(u.pathname))throw Error('Nur öffentliche index.json auf spamgame.com erlaubt');return u}
 function validate(c,version,count){const ids=new Set();if(c?.schema!==1||c.language!=='de'||c.version!==version||!Array.isArray(c.cards)||!c.cards.length||(Number.isInteger(count)&&c.cards.length!==count))throw Error('Katalogversion, Sprache oder Kartenanzahl stimmt nicht');for(const k of c.cards){if(!/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(k.id)||ids.has(k.id.toLowerCase())||typeof k.name!=='string'||!k.name.trim())throw Error('Ungültige oder doppelte Karte');ids.add(k.id.toLowerCase())}return c}
 async function json(url,fetcher){const r=await fetcher(url,{credentials:'omit',redirect:'error',cache:'no-cache',signal:AbortSignal.timeout(20000)});if(!r.ok)throw Error('HTTP '+r.status);const t=await r.text();if(t.length>20*1024*1024)throw Error('Datei zu gross');return JSON.parse(t)}
 async function check(source,current,fetcher=fetch){const u=indexURL(source),i=await json(u.href,fetcher);if(i.schema!==1||!versionPattern.test(i.latest)||!i.languages?.includes('de')||i.cards!=='{version}/cards.{language}.json')throw Error('Unbekanntes Katalogformat');if(!newer(i.latest,current))return null;const v=i.versions?.find(x=>x.version===i.latest);if(!Number.isInteger(v?.cards)||v.cards<1)throw Error('Kartenanzahl fehlt');return validate(await json(new URL(i.latest+'/cards.de.json',u).href,fetcher),i.latest,v.cards)}
 return {newer,indexURL,validate,check};
})();
if(typeof module!=='undefined')module.exports=CatalogUpdate;
