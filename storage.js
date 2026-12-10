/* RewardWallet v0.3.2: local-only, compatible with schema 3. */
(function(root){'use strict';
const KEY='rewardwallet-v3', RECOVERY=KEY+'-recovery', META=KEY+'-meta', QUARANTINE=KEY+'-unreadable';
const obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
function decode(raw,E){
 if(Array.isArray(raw)) return E.legacy(raw);
 if(!obj(raw)||!Array.isArray(raw.cards))throw Error('Invalid wallet: cards must be an array.');
 if(raw.schema!==undefined&&raw.schema!==3)throw Error('Unsupported wallet schema: '+raw.schema+'. Use a compatible version.');
 const allowed=(v,values)=>v===undefined||values.includes(v);
 if(!allowed(raw.mode,Object.keys(E.modes))||raw.merchants!==undefined&&!Array.isArray(raw.merchants))throw Error('Invalid wallet preferences or merchants.');
 for(const c of raw.cards){
  if(!obj(c)||typeof c.name!=='string'||!allowed(c.unit,['cash','points','miles'])||c.rules!==undefined&&!Array.isArray(c.rules)||c.methods!==undefined&&!Array.isArray(c.methods))throw Error('Invalid card record.');
  if(['templateId','sourceRefs'].some(k=>c[k]!==undefined&&typeof c[k]!=='string'))throw Error('Invalid template metadata.');
  if(c.benefits!==undefined&&typeof c.benefits!=='string'||c.annualFee!==undefined&&!(typeof c.annualFee==='number'||typeof c.annualFee==='string'))throw Error('Invalid card reference metadata.');
  for(const r of c.rules||[]){if(!obj(r)||!allowed(r.kind,['category','merchant','brand','portal','payment'])||!allowed(r.apply,['replace','add'])||!allowed(r.activation,['none','unknown','active','inactive'])||!allowed(r.channel,['','direct','thirdparty','online','inperson'])||r.enabled!==undefined&&typeof r.enabled!=='boolean')throw Error('Invalid reward rule.');if(['unsupportedReason','qualifier','requiredPayment','sharedCap','exclusiveGroup'].some(k=>r[k]!==undefined&&typeof r[k]!=='string'))throw Error('Invalid unsupported rule metadata.');}
  for(const m of c.methods||[]){if(!obj(m)||!allowed(m.type,['cash','estimate']))throw Error('Invalid redemption method.');}
 }
 return E.cleanState(raw);
}
const BACKUP_FORMAT='RewardWallet', BACKUP_VERSION=1, APP_VERSION='0.4.0-dev.m5.2';
function backupFilename(kind,data,clock=()=>new Date().toISOString()){
 if(kind!=='complete-backup'&&kind!=='legacy-backup')throw Error('Unknown backup type.');
 const when=kind==='complete-backup'?data.exportedAt:clock();
 const stamp=new Date(when).toISOString().slice(0,19).replace(/[-:]/g,'').replace('T','-')+'Z';
 if(kind==='complete-backup'){
  const family=String(data.appVersion).match(/^v?(\d+\.\d+)(?:[.\-+]|$)/);
  return `RewardWallet-Full-${family?'v'+family[1]:'version-unknown'}-${stamp}.json`;
 }
 return `RewardWallet-Legacy-v0.3-${stamp}.json`;
}
function completeBackup(state,E,appVersion=APP_VERSION,clock=()=>new Date().toISOString()){
 const wallet=decode(state,E);wallet.preferences=E.cleanPreferences(wallet.preferences??{},wallet.cards);
 return {format:BACKUP_FORMAT,backupVersion:BACKUP_VERSION,appVersion,exportedAt:clock(),wallet};
}
function readBackup(raw,E){
 let wallet,version='Legacy wallet',source='Earlier RewardWallet backup',date='',preferenceCount=0;
 if(obj(raw)&&('backupVersion' in raw||'format' in raw||'wallet' in raw)){
  if(raw.format!==BACKUP_FORMAT||raw.backupVersion!==BACKUP_VERSION)throw Error('Unsupported backup format or version.');
  if(typeof raw.appVersion!=='string'||typeof raw.exportedAt!=='string'||!Number.isFinite(Date.parse(raw.exportedAt))||!obj(raw.wallet)||raw.wallet.schema!==3||!obj(raw.wallet.preferences))throw Error('Invalid complete backup metadata.');
  if(!Array.isArray(raw.wallet.merchants)||!Object.hasOwn(E.modes,raw.wallet.mode)||!['walletSort','highlight','excludedCards','excludedCategories'].every(k=>Object.hasOwn(raw.wallet.preferences,k)))throw Error('Complete backup is missing required preferences or merchant data.');
  wallet=decode(raw.wallet,E);version=String(raw.backupVersion);source=raw.appVersion;date=raw.exportedAt;preferenceCount=5;
 }else {wallet=decode(raw,E);preferenceCount=(obj(raw)&&Object.hasOwn(raw,'mode')?1:0)+(obj(raw?.preferences)?Object.keys(raw.preferences).filter(k=>['walletSort','highlight','excludedCards','excludedCategories'].includes(k)).length:0);}
 wallet.preferences=E.cleanPreferences(wallet.preferences??{},wallet.cards);
 return {wallet,version,source,date,counts:{cards:wallet.cards.length,drafts:(wallet.drafts||[]).length,merchants:wallet.merchants.length,preferences:preferenceCount}};
}
// Earlier engines do not understand qualifiers, shared caps, mutually exclusive rules or alias matching.
// For affected cards keep a conservative floor and remove all enabled bonus rules to avoid a lower
// replacement being lost or a formerly conflicting combination becoming a guaranteed bonus.
function legacyBackup(state,E){const s=decode(state,E),notes=[];
 const cards=s.cards.map(c=>{
  const unsafe=c.rules.some(r=>r.enabled&&(r.qualifier||r.requiredPayment||r.sharedCap||r.exclusiveGroup||r.kind==='merchant'&&['exxon','mobil','exxonmobil'].includes(E.norm(r.target))));
  const base=unsafe?Math.min(c.base,...c.rules.filter(r=>r.enabled&&r.apply==='replace').map(r=>r.rate)):c.base;
  if(unsafe)notes.push(c.name+': all bonus rules disabled/omitted; conservative base '+E.native(base,c.unit)+'. Reconfigure using original terms.');
  const {templateId,sourceRefs,benefits,annualFee,...card}=c;
  const rules=unsafe?[]:c.rules.filter(r=>r.enabled).map(({unsupportedReason,qualifier,requiredPayment,sharedCap,exclusiveGroup,...r})=>r);
  return {...card,base,rules,notes:[card.notes,unsafe?'Legacy export: advanced rules omitted; conservative base only.':'',benefits?'Benefits reference: '+benefits:'',annualFee===undefined?'':'Annual fee reference: $'+annualFee,sourceRefs?'Sources: '+sourceRefs:''].filter(Boolean).join('\n')};
 });
 return {wallet:{schema:3,cards,merchants:s.merchants,mode:s.mode},notes:['Drafts, comparison selections, wallet sorting, highlighting and template protections are omitted. Disabled/reference-only rules are omitted. Benefits, fees and extra source links are copied into notes when available.',...notes]};
}
function create(getStorage,E,seed,clock=()=>new Date().toISOString()){
 let raw=null, recoveredRaw=null, state=E.cleanState(seed), condition='empty', message='', meta={}, lastRead=false;
 const get=()=>getStorage();
 const read=s=>decode(JSON.parse(s),E);
 const write=(s,k,v)=>{s.setItem(k,v);if(s.getItem(k)!==v)throw Error('Storage read-back did not match.');};
 function load(){
  state=E.cleanState(seed); condition='empty';message='';raw=null;recoveredRaw=null;meta={};lastRead=false;
  try{let s=get();raw=s.getItem(KEY);lastRead=true;
   try{let m=JSON.parse(s.getItem(META)||'{}');if(obj(m))meta=m;}catch{}
   if(raw!==null){try{state=read(raw);condition='healthy';try{let backup=s.getItem(RECOVERY);if(backup===null)write(s,RECOVERY,raw);else read(backup);}catch{message='Wallet loaded, but the local recovery copy could not be verified. Export a private backup.';}return state;}catch{condition='blocked';message='Saved wallet is unreadable.';}}
   let backup=s.getItem(RECOVERY);
   if(backup!==null){try{state=read(backup);recoveredRaw=backup;condition='recovered';message='Showing a local recovery copy. Restore it in Settings before making changes.';return state;}catch{condition='blocked';message='A local recovery copy is unreadable.';}}
   if(condition==='blocked')message+=' Restore a valid backup in Settings; existing data has not been erased.';
  }catch{condition='blocked';message='Local storage cannot be read. No data was erased. Reopen the app or restore a private backup when storage is available.';}
  return state;
 }
 function remember(s){try{write(s,META,JSON.stringify(meta));return true;}catch{return false;}}
 function save(next,{restore=false}={}){
  let clean;
  try{clean=decode(next,E);}catch(e){return {ok:false,error:e.message};}
  if(!lastRead)return {ok:false,error:'Storage was not readable at startup. Reopen before saving.'};
  if((condition==='blocked'||condition==='recovered')&&!restore)return {ok:false,error:'Recovery required. Use Settings to restore a valid wallet before editing.'};
  try{
   const s=get(), current=s.getItem(KEY);if(current!==raw)throw Error('Wallet changed in another tab. Export any unsaved changes, then reopen before saving.');
   const serialized=JSON.stringify(clean);
   if(current!==null){
    let valid=false;try{read(current);valid=true;}catch{}
    if(valid){write(s,RECOVERY,current);}else{ // preserve corrupt original before an explicitly approved repair
     write(s,QUARANTINE,current);
    }
   }else if(recoveredRaw!==null){write(s,RECOVERY,recoveredRaw);}
   else if(condition==='empty'){write(s,RECOVERY,serialized);}
   write(s,KEY,serialized);raw=serialized;state=clean;condition='healthy';message='';recoveredRaw=null;
   meta.lastSave=clock();let metadataSaved=remember(s);
   // A restore may have had no valid previous primary; keep a verified copy of the restored wallet.
   let recoverySaved=true;try{if(s.getItem(RECOVERY)===null||!(()=>{try{read(s.getItem(RECOVERY));return true;}catch{return false;}})())write(s,RECOVERY,serialized);}catch{recoverySaved=false;}
   return {ok:true,state,warning:!metadataSaved||!recoverySaved?'Wallet saved; recovery or diagnostic metadata could not be updated. Export a backup.':''};
  }catch(e){return {ok:false,error:e.message||'Storage write failed.'};}
 }
 function markUpdateCheck(){meta.lastUpdateCheck=clock();try{return remember(get());}catch{return false;}}
 function markExport(){meta.lastExport=clock();try{return remember(get());}catch{return false;}}
 function health(){let recovery='Unavailable';try{let r=get().getItem(RECOVERY);if(r===null)recovery='Not created';else{read(r);recovery='Available';}}catch{}return {condition,message,recovery,lastSave:meta.lastSave||'',lastExport:meta.lastExport||'',lastUpdateCheck:meta.lastUpdateCheck||''};}
 return {load,save,markExport,markUpdateCheck,health,decode:r=>decode(r,E),canRestore:()=>condition==='recovered'};
}
const api={backupFilename,completeBackup,readBackup,legacyBackup,BACKUP_VERSION,KEY,RECOVERY,META,QUARANTINE,create,decode};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.RW_STORAGE=api;
})(globalThis);
