'use strict';
const UUID=/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;const cardId=v=>typeof v==='string'&&UUID.test(v)?v.toLowerCase():'';const num=v=>typeof v==='number'&&Number.isFinite(v)?v:0;const str=(v,max=120)=>typeof v==='string'?v.slice(0,max):'';const list=v=>Array.isArray(v)?v:[];const indices=v=>[...new Set(list(v).filter(x=>Number.isInteger(x)&&x>=0&&x<=3))].sort((a,b)=>a-b);const time=v=>typeof v==='string'&&/^\d{4}-\d{2}-\d{2}T/.test(v)?v.slice(0,35):'';

// Only gameplay offer fields, no roll ID, account ID, purchase receipts or pool hash.
function normalizeShop(raw){
 const c=raw?.collection||{},present=Array.isArray(c.dailyRolls)||Array.isArray(c.halfDailyRolls);
 if(!present)return null;
 const groups=[];
 for(const [type,rows] of [['daily',list(c.dailyRolls)],['halfDaily',list(c.halfDailyRolls)]]){
  for(const r of rows.slice(0,100)){
   if(!r||typeof r!=='object')continue;
   const currency=type==='daily'?'free':r.name==='free_money'?'crystals':r.name==='premium_money'?'spam':'unknown';
   const end=time(r.end_date),generated=time(r.generated_at);
   const offers=list(r.cards).slice(0,100).flatMap(x=>{
    const id=cardId(x?.id),slot=x?.talent,cost=x?.cost;
    if(!id||!Number.isInteger(slot)||slot<0||slot>3||!Number.isSafeInteger(cost)||cost<0)return [];
    return [{id,slot,cost,standard:x.style==='cardstyle-standard'}];
   });
   if(offers.length)groups.push({type,currency,used:typeof r.is_used==='boolean'?r.is_used:null,end:Date.parse(end)?end:'',generated:Date.parse(generated)?generated:'',offers});
  }
 }
 return {version:1,generatedAt:time(raw.generatedAt),groups};
}

function collectionExportDetails(x){const n=v=>typeof v==='number'&&Number.isFinite(v)&&v>=0?v:null;return {games:n(x.number_of_games),wins:n(x.number_of_wins),losses:n(x.number_of_losses),level:n(x.card_level??x.level),fragments:n(x.elementary_fragments),favorite:typeof x.is_favorite==='boolean'?x.is_favorite:null,unlockedTalentSlots:Array.isArray(x.card_talent)?indices(x.card_talent):null,styles:Array.isArray(x.card_type)?x.card_type.filter(z=>typeof z?.type==='string').map(z=>({type:z.type.slice(0,120)})):null};}
function normalize(raw){if(!raw||!raw.account||!Array.isArray(raw.collection?.userCards))throw Error('Kein offizieller SPAM-Kontoexport erkannt.');const a=raw.account,c=raw.collection;const own=a.accountId; if(typeof own!=='string'||!own)throw Error('Konto-Zuordnung fehlt.');const cards=list(c.userCards).map(x=>({id:cardId(x.card_id),talents:indices(x.card_talent),games:num(x.number_of_games),wins:num(x.number_of_wins),fragments:num(x.elementary_fragments),favorite:x.is_favorite===true,exportDetails:collectionExportDetails(x)})).filter(x=>x.id);const decks=list(c.decks).map(x=>({name:str(x.name),cards:list(x.cards).map(k=>({id:cardId(k.id),talent:num(k.talent)})).filter(k=>k.id),games:num(x.number_of_games),wins:num(x.number_of_wins)}));const matches=extractArchiveMatches(raw);const missions=list(raw.missions?.userMissions).map(m=>({id:cardId(m.mission_id),type:str(m.mission_type,20),progress:num(m.progress),done:m.is_finish===true,end:time(m.end_time)}));return {version:2,generatedAt:time(raw.generatedAt),summary:{level:num(a.level),xp:num(a.xp),crystals:num(a.freeMoney),spam:num(a.premiumMoney),premium:a.isPremiumPass===true,wins:num(a.victories),losses:num(a.defeats),rankedWins:num(a.rankedVictories),rankedLosses:num(a.rankedDefeats),matches:num(a.matches)},cards,decks,matches,missions,shop:normalizeShop(raw)};}
