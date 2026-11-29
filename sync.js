/* J&J CineClub: sincronização privada, com controle de revisão e cópia offline. */
(function(){
'use strict';
const clone=v=>structuredClone(v);
function canon(v){if(v===undefined)return 'undefined';if(v===null||typeof v!=='object')return JSON.stringify(v);if(Array.isArray(v))return '['+v.map(canon).join(',')+']';return '{'+Object.keys(v).sort().map(k=>JSON.stringify(k)+':'+canon(v[k])).join(',')+'}'}
const same=(a,b)=>canon(a)===canon(b);
const profiles=['je','jo','couple'];
const safeKeys=obj=>Object.keys(obj||{}).filter(k=>!['__proto__','constructor','prototype'].includes(k));
function validRows(list){return Array.isArray(list)&&list.every(r=>r&&typeof r.id==='string'&&typeof r.title==='string'&&Array.isArray(r.tags)&&r.tags.every(t=>typeof t==='string')&&(r.rating==null||(Number.isInteger(r.rating)&&r.rating>=1&&r.rating<=5)))&&new Set(list.map(r=>r.id)).size===list.length}
function queueIds(list,p){return list.filter(r=>Number.isInteger(r.queueOrder?.[p])&&r.queueOrder[p]>0).sort((a,b)=>a.queueOrder[p]-b.queueOrder[p]||a.id.localeCompare(b.id)).map(r=>r.id)}
function withoutQueues(row){if(!row)return undefined;let {queueOrder,...r}=row;return r}
function mergeCatalog(base,local,remote,prefer=''){
 const conflicts=[];let B=new Map(base.map(r=>[r.id,withoutQueues(r)])),L=new Map(local.map(r=>[r.id,withoutQueues(r)])),R=new Map(remote.map(r=>[r.id,withoutQueues(r)]));
 function pick(b,l,r,path){if(same(l,r))return l;if(same(l,b))return r;if(same(r,b))return l;conflicts.push(path);return prefer==='local'?l:r}
 let result=[];
 for(let id of new Set([...R.keys(),...L.keys(),...B.keys()])){
  let b=B.get(id),l=L.get(id),r=R.get(id),label=l?.title||r?.title||b?.title||id;
  let row;
  if(!b||!l||!r||same(l,r)||same(b,l)||same(b,r))row=pick(b,l,r,label);
  else {
   row={id};let names=new Set([...safeKeys(b),...safeKeys(l),...safeKeys(r)]);
   let watch=pick(profiles.map(p=>b[p]),profiles.map(p=>l[p]),profiles.map(p=>r[p]),label+' (assistidos)');
   for(let i=0;i<profiles.length;i++)if(watch[i]!==undefined)row[profiles[i]]=watch[i];
   for(let k of names){if(k==='id'||profiles.includes(k))continue;let v=pick(b[k],l[k],r[k],label+' ('+(k==='details'?'ficha/capa':k==='rating'?'estrelas':k==='tags'?'gêneros':k)+')');if(v!==undefined)row[k]=v}
  }
  if(row)result.push(clone(row))
 }
 let ids=new Map(result.map(r=>[r.id,r]));
 for(let p of profiles){let list=pick(queueIds(base,p),queueIds(local,p),queueIds(remote,p),'Próximos 10: '+({je:'Jé',jo:'Jô',couple:'Casal'})[p]);list=list.filter(id=>ids.has(id));if(list.length>10){conflicts.push('Lista com mais de dez títulos: '+p);list=list.slice(0,10)}list.forEach((id,i)=>{let r=ids.get(id);r.queueOrder={...(r.queueOrder||{}),[p]:i+1}})}
 return {rows:result,conflicts:[...new Set(conflicts)]}
}
function configuration(){try{let c=window.JJ_SYNC_CONFIG||{},u=new URL(c.url),k=String(c.publishableKey||'');if(u.protocol!=='https:'||!/^([a-z0-9-]+)\.supabase\.co$/i.test(u.hostname)||u.username||u.password||u.port||u.pathname!=='/'||u.search||u.hash)return null;
 let publicKey=k.startsWith('sb_publishable_');if(!publicKey&&k.split('.').length===3){try{let data=JSON.parse(atob(k.split('.')[1].replace(/-/g,'+').replace(/_/g,'/')));publicKey=data.role==='anon'}catch{}}
 return publicKey?{url:u.origin,key:k}:null}catch{return null}}
let cfg,cb,session=null,base=null,baseLoaded=false,owner='',busy=false,timer=0,blocked='',enabled=false,lastStatus='';
const sessionKey=()=> 'jj-cineclub-auth:'+cfg.url;
const ownerKey='jj-cineclub-sync-owner';
function status(message,kind='local',conflicts=[]){lastStatus=message;cb?.status(message,kind,conflicts)}
function storedSession(){try{return JSON.parse(localStorage.getItem(sessionKey()))}catch{return null}}
function saveSession(s){session=s;try{localStorage.setItem(sessionKey(),JSON.stringify(s))}catch{}}
function dropSession(){session=null;try{localStorage.removeItem(sessionKey())}catch{}}
function accountKey(userId){return cfg.url+'|'+userId}
function db(){return new Promise((resolve,reject)=>{let request=indexedDB.open('jj-cineclub-sync',1);request.onupgradeneeded=()=>request.result.createObjectStore('bases');request.onsuccess=()=>resolve(request.result);request.onerror=()=>reject(Error('Armazenamento de sincronização indisponível.'));request.onblocked=()=>reject(Error('Feche outras abas do CineClub e tente novamente.'))})}
async function readBase(k){let d=await db();try{return await new Promise((resolve,reject)=>{let t=d.transaction('bases','readonly'),r=t.objectStore('bases').get(k);r.onsuccess=()=>resolve(r.result||null);r.onerror=()=>reject(r.error)})}finally{d.close()}}
async function writeBase(k,value){let d=await db();try{await new Promise((resolve,reject)=>{let t=d.transaction('bases','readwrite');t.objectStore('bases').put(value,k);t.oncomplete=resolve;t.onerror=()=>reject(t.error);t.onabort=()=>reject(t.error||Error('Não foi possível gravar a base.'))})}finally{d.close()}}
async function http(path,options={},token=''){
 let controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),20000);try{let headers={apikey:cfg.key,Accept:'application/json',...(options.body?{'Content-Type':'application/json'}:{}),...(token?{Authorization:'Bearer '+token}:{}),...(options.headers||{})};
 let resp=await fetch(cfg.url+path,{...options,headers,signal:controller.signal,cache:'no-store',credentials:'omit'});let data=null;try{data=await resp.json()}catch{}
 if(!resp.ok){let e=Error(resp.status===401?'Sessão expirada.':resp.status===403?'Acesso não autorizado ao catálogo.':resp.status===404?'Banco de dados ainda não configurado.':'Serviço respondeu com erro '+resp.status+'.');e.status=resp.status;throw e}return data
 }finally{clearTimeout(timeout)}
}
function parseSession(x){if(!x?.access_token||!x?.refresh_token||!x?.user?.id)throw Error('O serviço não devolveu uma sessão válida.');return {access_token:x.access_token,refresh_token:x.refresh_token,user:{id:x.user.id},expires_at:Number(x.expires_at)||Math.floor(Date.now()/1000)+Number(x.expires_in||3600)}}
async function accessToken(force=false){
 if(!session)throw Error('Entre na conta do CineClub.');
 if(!force&&session.expires_at>Date.now()/1000+90)return session.access_token;
 let doRefresh=async()=>{let latest=storedSession();if(latest?.user?.id===session?.user?.id&&latest.refresh_token!==session.refresh_token){session=latest;if(session.expires_at>Date.now()/1000+60)return session.access_token}
 let old=session;let response=await http('/auth/v1/token?grant_type=refresh_token',{method:'POST',body:JSON.stringify({refresh_token:old.refresh_token})});let fresh=parseSession(response);if(fresh.user.id!==old.user.id)throw Error('Conta diferente.');saveSession(fresh);return fresh.access_token};
 return navigator.locks?navigator.locks.request('jj-cineclub-auth:'+cfg.url,doRefresh):doRefresh()
}
async function dataRequest(path,opts={}){let token=await accessToken();try{return await http('/rest/v1/jj_cineclub_catalog'+path,opts,token)}catch(e){if(e.status!==401)throw e;return http('/rest/v1/jj_cineclub_catalog'+path,opts,await accessToken(true))}}
function filter(){return '?user_id=eq.'+encodeURIComponent(session.user.id)}
async function getRemote(){let x=await dataRequest(filter()+'&select=revision,catalog');if(!Array.isArray(x)||x.length>1)throw Error('Resposta inesperada do banco.');if(!x.length)return null;let row=x[0];if(!Number.isSafeInteger(row.revision)||row.revision<1||!validRows(row.catalog))throw Error('O catálogo da nuvem não passou pela validação. Nenhum dado local foi alterado.');return {revision:row.revision,rows:row.catalog}}
async function putRemote(expected,list){if(!validRows(list))throw Error('O catálogo local não passou pela validação. Exporte um backup antes de continuar.');
 let update={catalog:list,revision:expected===null?1:expected+1,updated_at:new Date().toISOString()};
 try{let ret=expected===null?await dataRequest('',{method:'POST',headers:{Prefer:'return=representation'},body:JSON.stringify({user_id:session.user.id,...update})}):await dataRequest(filter()+'&revision=eq.'+expected,{method:'PATCH',headers:{Prefer:'return=representation'},body:JSON.stringify(update)});return Array.isArray(ret)&&ret.length===1?{revision:update.revision,rows:list}:null}
 catch(e){if(e.status===409)return null;throw e}
}
function schedule(delay=900){clearTimeout(timer);if(enabled&&session&&!blocked)timer=setTimeout(()=>sync(false),delay)}
async function loadBase(){
 if(baseLoaded)return;let k=accountKey(session.user.id);let previousOwner;try{previousOwner=localStorage.getItem(ownerKey)}catch{}
 if(previousOwner&&previousOwner!==k)throw Error('Este navegador contém dados de outra conta. Exporte o backup antes de trocar de conta. Nenhum dado foi enviado.');
 owner=k;base=await readBase(k);if(base&&(!validRows(base.rows)||!Number.isSafeInteger(base.revision)))base=null;baseLoaded=true
}
async function sync(interactive=false,prefer=''){
 if(!enabled||!session||busy)return false;if(blocked&&!interactive)return false;busy=true;clearTimeout(timer);
 try{
  await loadBase();
  let local=clone(cb.getRows());if(cb.localState?.()==='invalid'){blocked='storage';status('A cópia local não pôde ser lida. Não será enviada à nuvem. Recupere um backup antes de sincronizar.','pending');return false}if(!validRows(local))throw Error('O catálogo local não passou pela validação.');
  if(base&&same(base.rows,local)&&!interactive){let meta=await dataRequest(filter()+'&select=revision');if(Array.isArray(meta)&&meta.length===1&&meta[0].revision===base.revision){blocked='';status('Catálogo sincronizado com a nuvem.','ok');return true}}
  status('Sincronizando catálogo…','busy');
  let remote=await getRemote();local=clone(cb.getRows());
  if(!remote){
   if(base&&cb.localState?.()==='empty'){blocked='initial';status('Não há cópia local nem catálogo na nuvem. Recupere um backup antes de iniciar novamente.','pending');return false}
   if(!interactive||!confirm('Enviar o catálogo que está neste dispositivo para iniciar a nuvem? Faça isso primeiro no celular que contém seu histórico.')){blocked='initial';status('A nuvem está vazia. Use este botão somente no dispositivo que contém o catálogo que deseja preservar.','pending');return false}
   remote=await putRemote(null,local);if(!remote){status('Outro dispositivo iniciou a nuvem. Tentaremos novamente.','pending');blocked='';schedule(1000);return false}
  }
  let first=!base;
  // Ausência de uma cópia local é uma recuperação, nunca uma ordem para apagar a nuvem.
  if(cb.localState?.()==='empty'&&!same(local,remote.rows)){
   if(!cb.applyRows(clone(remote.rows))){blocked='storage';status('Não foi possível recuperar o catálogo neste navegador. A nuvem permanece intacta.','pending');return false}
   base={revision:remote.revision,rows:clone(remote.rows)};await writeBase(owner,base);try{localStorage.setItem(ownerKey,owner)}catch{}blocked='';status('Catálogo recuperado da nuvem.','ok');return true
  }
  if(first&&!same(local,remote.rows)&&!same(local,cb.seed)){
   if(!interactive||!confirm('Este dispositivo e a nuvem têm informações diferentes. Combinar as alterações tomando o catálogo inicial como referência? Se houver conflito, nada será sobrescrito sem sua escolha.')){blocked='initial';status('Há dados diferentes neste dispositivo. Exporte um backup e use Sincronizar agora para combinar.','pending');return false}
  }
  // A cópia inicial do aplicativo nunca sobrescreve os dados já existentes na nuvem.
  let reference=base?.rows||cb.seed;
  let merged=mergeCatalog(reference,local,remote.rows,prefer);
  if(merged.conflicts.length&&!prefer){blocked='conflict';status('Há alterações diferentes nos dois dispositivos. Nenhum dado foi sobrescrito.','conflict',merged.conflicts);return false}
  let target=merged.rows;
  if(!same(target,remote.rows)){
   let written=await putRemote(remote.revision,target);if(!written){blocked='';status('Outro dispositivo alterou o catálogo. Tentando sincronizar novamente.','pending');schedule(1200);return false}remote=written;
  }
  // Alterações feitas enquanto a requisição estava em andamento não podem ser descartadas.
  let now=clone(cb.getRows());let after=mergeCatalog(local,now,remote.rows);
  if(after.conflicts.length){blocked='conflict';status('Uma nova edição coincidiu com outra alteração. Seus dados locais continuam salvos.','conflict',after.conflicts);return false}
  if(!same(now,after.rows)&&!cb.applyRows(after.rows)){blocked='storage';status('Não foi possível salvar a cópia da nuvem neste navegador. Os dados da nuvem e a versão local foram preservados.','pending');return false}
  base={revision:remote.revision,rows:clone(remote.rows)};await writeBase(owner,base);try{localStorage.setItem(ownerKey,owner)}catch{}
  blocked='';let dirty=!same(cb.getRows(),base.rows);
  status(dirty?'Alterações locais aguardando envio.':'Catálogo sincronizado com a nuvem.',''+(dirty?'pending':'ok'));
  if(dirty)schedule(600);return true
 }catch(e){if(e.status===401||e.status===400&&session?.expires_at<Date.now()/1000){dropSession();baseLoaded=false;base=null;blocked='';status('Sessão expirada. Entre novamente; suas alterações locais foram preservadas.','local')}else status('Sincronização indisponível. As alterações permanecem salvas neste dispositivo. '+(e.message||''),'pending');return false
 }finally{busy=false}
}
async function login(email,password){if(!cfg||busy)throw Error('A sincronização está indisponível.');busy=true;try{
 let response=await http('/auth/v1/token?grant_type=password',{method:'POST',body:JSON.stringify({email,password})});let s=parseSession(response),previousOwner=localStorage.getItem(ownerKey);if(previousOwner&&previousOwner!==accountKey(s.user.id))throw Error('Este navegador já está associado a outro catálogo. Exporte os dados antes de trocar de conta.');
 saveSession(s);base=null;baseLoaded=false;blocked='';status('Conta conectada. Preparando a sincronização…','busy')
 }finally{busy=false}return sync(true)}
function signout(){if(busy){status('Conclua a sincronização antes de desconectar.','busy');return false}clearTimeout(timer);dropSession();base=null;baseLoaded=false;blocked='';status('Desconectado. O catálogo continua neste navegador.','local');return true}
function init(options){cb=options;cfg=configuration();enabled=!!cfg;if(!cfg){status('Sincronização ainda não configurada. Os dados continuam locais.','unconfigured');return}
 session=storedSession();if(session?.user?.id){status('Conectando à nuvem…','busy');sync(false)}else{session=null;status('Entre na conta compartilhada para sincronizar.','local')}
 setInterval(()=>{if(!document.hidden)sync(false)},15000);window.addEventListener('online',()=>schedule(100));document.addEventListener('visibilitychange',()=>{if(!document.hidden)schedule(100)})
}
window.JJSync={init,isConfigured:()=>enabled,isConnected:()=>!!session,login,signout,syncNow:()=>sync(true),resolve:prefer=>sync(true,prefer),changed:()=>{if(session){status(blocked?'Alterações locais salvas. Resolva a pendência de sincronização.':'Alterações locais salvas; sincronizando…',blocked==='conflict'?'conflict':'pending');schedule()}},lastStatus:()=>lastStatus};
})();
