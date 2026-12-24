(() => {
  'use strict';
  const config=window.SERVE_EASE_CELEBRATION_CONFIG||{};
  const bucket='se-celebration-posters';
  const fields='id,title,region,emoji,event_date,annual,greeting,priority,poster_paths,status,publish_at';
  function configured(){
    try {
      const u=new URL(config.url);
      return u.protocol==='https:' && u.hostname.endsWith('.supabase.co') && u.pathname==='/' &&
        (String(config.publishableKey).startsWith('sb_publishable_') || (()=>{try{return JSON.parse(atob(config.publishableKey.split('.')[1].replace(/-/g,'+').replace(/_/g,'/'))).role==='anon'}catch{return false}})());
    } catch { return false; }
  }
  let sdkPromise,adminClient,publicClient;
  function sdk(){
    if(window.supabase?.createClient)return Promise.resolve(window.supabase);
    if(!sdkPromise)sdkPromise=new Promise((resolve,reject)=>{
      const tag=document.createElement('script');tag.src='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';tag.async=true;
      const timeout=setTimeout(()=>{tag.remove();reject(new Error('Connection timed out.'));},10000);
      tag.onload=()=>{clearTimeout(timeout);window.supabase?.createClient?resolve(window.supabase):reject(new Error('Supabase library unavailable.'));};
      tag.onerror=()=>{clearTimeout(timeout);reject(new Error('Unable to load Supabase.'));};document.head.append(tag);
    }).catch(error=>{sdkPromise=null;throw error;});
    return sdkPromise;
  }
  async function client(admin=false){
    if(!configured())throw new Error('Connect the Supabase project in celebration-config.js first.');
    const lib=await sdk();
    if(admin)return adminClient||(adminClient=lib.createClient(config.url,config.publishableKey,{auth:{storageKey:'serve-ease-celebrations-admin',persistSession:true,autoRefreshToken:true,detectSessionInUrl:false}}));
    // Public pages never reuse an admin session. Only published data is loaded.
    return publicClient||(publicClient=lib.createClient(config.url,config.publishableKey,{auth:{storageKey:'serve-ease-celebrations-public',persistSession:false,autoRefreshToken:false,detectSessionInUrl:false}}));
  }
  async function loadPublic(){
    if(!configured())return false;
    try{
      const c=await client(false);
      const {data,error}=await c.from('se_celebrations').select(fields).eq('status','published').lte('publish_at',new Date().toISOString()).limit(1000);
      if(error)throw error;
      window.ServeEaseCelebrations.mergeCloud(data);
      return true;
    }catch(error){console.warn('Celebrations cloud unavailable; local calendar retained.',error.message);return false;}
  }
  const signedCache=new Map();
  async function posterUrls(event,admin=false){
    if(!event)return [];
    const paths=event.posterPaths||event.poster_paths||[];
    if(!paths.length)return event.localPosters||[];
    try{
      const c=await client(admin);
      return (await Promise.all(paths.map(async path=>{
        const key=(admin?'admin:':'public:')+path;
        const cached=signedCache.get(key);if(cached&&cached.until>Date.now())return cached.url;
        const {data,error}=await c.storage.from(bucket).createSignedUrl(path,900);
        if(error)return null;
        signedCache.set(key,{url:data.signedUrl,until:Date.now()+780000});
        return data.signedUrl;
      }))).filter(Boolean);
    }catch{return event.localPosters||[];}
  }
  window.ServeEaseCelebrationCloud={configured,client,loadPublic,posterUrls,bucket,fields};
})();
