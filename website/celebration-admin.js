(() => {
'use strict';
const api=window.ServeEaseCelebrations,cloud=window.ServeEaseCelebrationCloud;
const by=id=>document.getElementById(id);
const setStatus=(id,msg,error=false)=>{const out=by(id);out.textContent=msg;out.className='ca-status '+(error?'error':'success');};
const form=by('event-form'),dateInput=by('event-date'),statusInput=by('event-status');
let c=null,rows=[],selected=null,kept=[],newFiles=[],previewUrls=[],busy=false,previewToken=0;
function qatarLocal(date=new Date()){
 const parts=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Qatar',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(date);
 const get=k=>parts.find(x=>x.type===k)?.value;
 return get('year')+'-'+get('month')+'-'+get('day')+'T'+get('hour')+':'+get('minute');
}
function startDay(){return api.qatarToday().toISOString().slice(0,10);}
function builtinRow(e){
 const d=api.next(api.qatarToday()).find(x=>x.event.id===e.id)?.date||api.dateFor(e,api.qatarToday().getUTCFullYear());
 return {id:e.id,title:e.name,region:e.region,emoji:e.flag,event_date:d?d.toISOString().slice(0,10):startDay(),annual:e.id!=='qatar-sports',greeting:e.quote,priority:e.priority||4,poster_paths:[],status:'builtin',publish_at:new Date().toISOString(),localPosters:e.localPosters||[]};
}
function items(){
 const map=new Map(api.builtins.map(e=>[e.id,builtinRow(e)]));
 rows.forEach(r=>map.set(r.id,r));
 return [...map.values()].sort((a,b)=>a.title.localeCompare(b.title));
}
function label(r){return r.status==='builtin'?'Built in':r.status==='draft'?'Draft':new Date(r.publish_at)>new Date()?'Scheduled':'Published';}
function drawList(){
 const all=items(),q=by('admin-search').value.trim().toLowerCase(),list=by('admin-list');list.replaceChildren();
 by('count-calendar').textContent=all.length;by('count-published').textContent=rows.filter(r=>label(r)==='Published').length;
 by('count-pending').textContent=rows.filter(r=>label(r)!=='Published').length;
 all.filter(r=>!q||(r.title+' '+r.region).toLowerCase().includes(q)).forEach(r=>{
  const button=document.createElement('button');button.type='button';button.classList.toggle('active',r.id===selected?.id);
  const icon=document.createElement('span');icon.className='ca-list-icon';icon.textContent=r.emoji||'🌍';
  const body=document.createElement('span'),title=document.createElement('strong'),meta=document.createElement('small');
  title.textContent=r.title;meta.textContent=r.region+' · '+label(r);body.append(title,meta);button.append(icon,body);button.onclick=()=>{if(!busy)edit(r);};list.append(button);
 });
}
function cleanPreviewUrls(){for(const u of previewUrls)URL.revokeObjectURL(u);previewUrls=[];}
function preview(){
 const token=++previewToken,box=by('photo-preview');cleanPreviewUrls();box.replaceChildren();
 function imageCard(url,name,onRemove){
  const card=document.createElement('div');card.className='ca-photo';
  const img=document.createElement('img');img.src=url;img.alt=name;
  const text=document.createElement('small');text.textContent=name;card.append(img,text);
  if(onRemove){const button=document.createElement('button');button.type='button';button.textContent='Remove';button.onclick=()=>{if(!busy)onRemove();};card.append(button);}
  box.append(card);
 }
 const paths=[...kept];
 Promise.all(paths.map(path=>cloud.posterUrls({posterPaths:[path]},true))).then(results=>{
  if(token!==previewToken)return;
  results.forEach((urls,i)=>{
   if(urls[0])imageCard(urls[0],'Saved image '+(i+1),()=>{kept=kept.filter(p=>p!==paths[i]);preview();});
   else {const stale=document.createElement('button');stale.type='button';stale.textContent='Remove unavailable photo';stale.onclick=()=>{if(!busy){kept=kept.filter(p=>p!==paths[i]);preview();}};box.append(stale);}
  });
  if(!paths.length&&!newFiles.length)for(const u of selected?.localPosters||[])imageCard(u,'Default website poster',null);
  newFiles.forEach((file,i)=>{const url=URL.createObjectURL(file);previewUrls.push(url);imageCard(url,file.name,()=>{newFiles.splice(i,1);preview();});});
 });
}
function edit(row=null){
 selected=row;kept=[...(row?.poster_paths||[])];newFiles=[];by('event-files').value='';
 by('form-kind').textContent=row?'EDIT CELEBRATION':'NEW CELEBRATION';
 by('form-title').textContent=row?row.title:'Create a greeting';
 by('form-state').textContent=row?label(row):'Draft';
 by('event-title').value=row?.title||'';by('event-region').value=row?.region||'Worldwide';
 dateInput.value=row?.event_date||startDay();by('event-emoji').value=row?.emoji||'🌍';by('event-annual').checked=row?!!row.annual:true;
 by('event-greeting').value=row?.greeting||'';statusInput.value=row?.status==='published'?'published':'draft';
 by('event-publish').value=row&&row.status!=='builtin'?qatarLocal(new Date(row.publish_at)):qatarLocal();
 by('delete-event').hidden=!row||row.status==='builtin';
 setStatus('editor-status','');preview();drawList();
}
async function readRows(){
 const res=await c.from('se_celebrations').select(cloud.fields).order('event_date').limit(1000);
 if(res.error)throw res.error;rows=res.data||[];drawList();
}
function busySet(value){busy=value;by('save-event').disabled=value;by('delete-event').disabled=value;by('new-event').disabled=value;by('event-fields').disabled=value;}
by('event-files').onchange=()=>{const files=[...by('event-files').files];by('event-files').value='';
 const valid=files.filter(f=>['image/jpeg','image/png','image/webp'].includes(f.type)&&f.size>0&&f.size<=5242880);
 if(valid.length!==files.length){setStatus('editor-status','Use JPG, PNG or WEBP files up to 5 MB.',true);return;}
 if(kept.length+newFiles.length+valid.length>6){setStatus('editor-status','Only 6 photos can be saved per celebration.',true);return;}
 newFiles.push(...valid);setStatus('editor-status','');preview();
};
by('new-event').onclick=()=>{if(!busy)edit();};by('admin-search').oninput=drawList;
form.onsubmit=async event=>{
 event.preventDefault();if(busy||!c||!form.reportValidity())return;
 const title=by('event-title').value.trim(),region=by('event-region').value.trim(),greeting=by('event-greeting').value.trim();
 if(!title||!region||!greeting){setStatus('editor-status','Fill in the celebration name, region and greeting.',true);return;}
 const publish=Date.parse(by('event-publish').value+':00+03:00');
 if(!Number.isFinite(publish)){setStatus('editor-status','Select a valid Qatar publishing date and time.',true);return;}
 const slug=title.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,65).replace(/-$/,'')||'event';
 const id=selected?.id||slug+'-'+crypto.randomUUID().slice(0,8);
 const previous=selected?.poster_paths||[],existing=[...kept],uploads=[...newFiles],created=[];
 const payload={id,title,region,event_date:dateInput.value,annual:by('event-annual').checked,emoji:by('event-emoji').value.trim()||'🌍',greeting,priority:selected?.priority||4,status:statusInput.value,publish_at:new Date(publish).toISOString(),updated_at:new Date().toISOString(),poster_paths:existing};
 busySet(true);setStatus('editor-status','Saving celebration and photos...');
 let saved=false;
 try{
  for(const f of uploads){
   const ext={'image/jpeg':'jpg','image/png':'png','image/webp':'webp'}[f.type];
   const path='posters/'+id+'/'+crypto.randomUUID()+'.'+ext;
   const result=await c.storage.from(cloud.bucket).upload(path,f,{contentType:f.type,cacheControl:'300',upsert:false});
   if(result.error)throw result.error;created.push(path);
  }
  payload.poster_paths=[...existing,...created];
  const res=await c.from('se_celebrations').upsert(payload,{onConflict:'id'}).select(cloud.fields).single();
  if(res.error)throw res.error;saved=true;
  const removed=previous.filter(p=>!existing.includes(p));
  let orphan=false;if(removed.length){const deletion=await c.storage.from(cloud.bucket).remove(removed);orphan=!!deletion.error;}
  rows=rows.filter(r=>r.id!==id);rows.push(res.data);edit(res.data);
  setStatus('editor-status','Saved. '+(label(res.data)==='Scheduled'?'The greeting is scheduled.':label(res.data)==='Published'?'The public calendar will update when refreshed.':'This draft is private.')+(orphan?' Some old files could not be removed.':''));
 }catch(error){
  if(created.length&&!saved){try{await c.storage.from(cloud.bucket).remove(created);}catch{}}
  setStatus('editor-status','Could not save: '+(error.message||'Unknown error'),true);
 }finally{busySet(false);}
};
by('delete-event').onclick=async()=>{
 if(busy||!selected||selected.status==='builtin')return;
 if(!confirm('Remove this saved celebration? Built in entries will return to their original greeting.'))return;
 const row=selected;busySet(true);
 try{
  const del=await c.from('se_celebrations').delete().eq('id',row.id).select('id').single();if(del.error)throw del.error;
  const photos=row.poster_paths||[];let failed=false;
  if(photos.length){const result=await c.storage.from(cloud.bucket).remove(photos);failed=!!result.error;}
  rows=rows.filter(r=>r.id!==row.id);edit();setStatus('editor-status','Saved entry removed.'+(failed?' Some images need cleanup in Storage.':''));
 }catch(error){setStatus('editor-status','Could not remove: '+error.message,true);}finally{busySet(false);}
};
async function authorize(){
 const {data:{user},error}=await c.auth.getUser();if(error||!user)return false;
 const permission=await c.rpc('se_is_celebration_admin');if(permission.error||permission.data!==true){await c.auth.signOut();setStatus('login-status','This account is not on the authorized admin list.',true);return false;}
 // Query data before revealing the administration panel.
 await readRows();by('setup-panel').hidden=true;by('admin-panel').hidden=false;by('logout').hidden=false;by('account').textContent=user.email;edit();return true;
}
by('login-form').onsubmit=async event=>{
 event.preventDefault();const btn=by('login-submit');btn.disabled=true;setStatus('login-status','Signing in...');
 try{const r=await c.auth.signInWithPassword({email:by('login-email').value.trim(),password:by('login-password').value});by('login-password').value='';if(r.error)throw r.error;await authorize();}
 catch(error){setStatus('login-status','Sign in failed: '+error.message,true);}finally{btn.disabled=false;}
};
by('logout').onclick=async()=>{if(busy)return;await c.auth.signOut();cleanPreviewUrls();rows=[];selected=null;kept=[];newFiles=[];by('admin-list').replaceChildren();by('photo-preview').replaceChildren();by('admin-panel').hidden=true;by('logout').hidden=true;by('setup-panel').hidden=false;setStatus('login-status','Signed out.');};
async function init(){
 if(!cloud?.configured()){by('connection-message').textContent='Supabase is not connected. Follow the setup guide and add only the public project URL and publishable key to celebration-config.js.';return;}
 by('connection-message').textContent='Sign in with an authorized Serve Ease admin account.';
 try{c=await cloud.client(true);by('login-form').hidden=false;const session=await c.auth.getSession();if(session.data?.session)await authorize();}
 catch(error){setStatus('login-status','Connection error: '+error.message,true);}
}
init();
})();
