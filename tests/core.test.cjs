const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const C=require('../catalog.js');
const id='aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee';
const card={id,name:'Test'};
const catalog={schema:1,version:'1.32',language:'de',cards:[card]};
const index={schema:1,latest:'1.32',languages:['de'],cards:'{version}/cards.{language}.json',versions:[{version:'1.32',cards:1}]};
test('Versionen numerisch vergleichen',()=>{assert.equal(C.newer('1.32','1.9'),true);assert.equal(C.newer('1.32','1.32.0'),false);assert.equal(C.newer('1.31','1.32'),false)});
test('Nur offizielle öffentliche URL',()=>{for(const u of ['https://evil.example/index.json','https://spamgame.com/index.json?token=x','https://spamgame.com@evil.example/index.json'])assert.throws(()=>C.indexURL(u))});
test('Katalog validieren',()=>{assert.equal(C.validate(catalog,'1.32',1),catalog);assert.throws(()=>C.validate({...catalog,cards:[card,card]},'1.32',2));assert.throws(()=>C.validate({...catalog,language:'en'},'1.32',1))});
test('Katalogupdate ohne Zugangsdaten und ohne Downgrade',async()=>{let calls=[];const fetcher=async(url,opts)=>{calls.push(url);assert.equal(opts.credentials,'omit');assert.equal(opts.redirect,'error');return {ok:true,text:async()=>JSON.stringify(url.endsWith('index.json')?index:catalog)}};assert.deepEqual(await C.check('https://spamgame.com/data/index.json','1.31',fetcher),catalog);assert.equal(calls.length,2);calls=[];assert.equal(await C.check('https://spamgame.com/data/index.json','1.33',fetcher),null);assert.equal(calls.length,1) });

const ctx=vm.createContext({});vm.runInContext("const list=v=>Array.isArray(v)?v:[];const cardId=v=>typeof v==='string'&&/^[0-9a-f-]{36}$/i.test(v)?v:'';const time=v=>typeof v==='string'?v:'';"+fs.readFileSync('archive.js','utf8')+";globalThis.merge=mergeMatches;globalThis.extract=extractArchiveMatches;",ctx);
const match=(id,damage=1)=>({id:'match-'+id,date:'2026-12-02T10:00:00Z',mode:'Ranked',result:'Sieg',cards:[{id:'aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee',damage,talent:0}],opponent:[]});
test('Archiv dedupliziert und behält ältere Spiele',()=>{const x=ctx.merge([match(1),match(2)],[match(2,10),match(3)]);assert.equal(x.length,3);assert.equal(x.find(m=>m.id==='match-2').cards[0].damage,10);assert.ok(x.some(m=>m.id==='match-1'));assert.equal(ctx.merge(x,[match(3)]).length,3)});
test('Archiv verwirft fremde Matches und sensible Felder',()=>{const x=ctx.extract({account:{accountId:'own',last10Matches:[{id:'match-1',userId1:'own',winner:'own',cards1:[{id,damage:10}],username1:'private'},{id:'match-2',userId1:'other'}]}});assert.equal(x.length,1);assert.equal(x[0].result,'Sieg');assert.ok(!JSON.stringify(x).includes('private'))});
test('Paket hat alle Skripte und konsistente Version',()=>{const m=JSON.parse(fs.readFileSync('manifest.json','utf8'));assert.equal(m.version,'1.4.0');const html=fs.readFileSync('index.html','utf8');for(const f of ['archive.js','catalog.js','desk.js']){assert.ok(html.includes('src="'+f+'"'));assert.ok(fs.existsSync(f))}assert.ok(fs.existsSync(m.background.service_worker))});
