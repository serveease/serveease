(() => {
  'use strict';
  const api=window.ServeEaseCelebrations,cloud=window.ServeEaseCelebrationCloud;
  if(!api)return;
  const by=id=>document.getElementById(id),selector=by('region-filter'),search=by('event-search'),cards=by('calendar-cards');
  let today=api.qatarToday(),selected=null,token=0,manual=!!new URLSearchParams(location.search).get('preview');
  const requested=new URLSearchParams(location.search).get('preview');
  const make=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e;};
  function dateOf(e){return api.next(today).find(x=>x.event.id===e.id)?.date||api.dateFor(e,today.getUTCFullYear());}
  function show(e,scroll=false){
    if(!e)return;
    selected=e;const revision=++token;
    const d=dateOf(e);
    by('occasion-flag').textContent=e.flag;
    by('occasion-type').textContent=e.region+(d?' · '+api.formatDate(d):'');
    by('occasion-title').textContent=e.name;by('occasion-quote').textContent=e.quote;
    by('gc-hero').classList.toggle('gc-christmas',e.id==='christmas');
    by('hero-art').hidden=true;by('hero-poster').removeAttribute('src');
    by('gallery-section').hidden=true;by('gallery').replaceChildren();
    window.ServeEaseShare?.setGreeting(e);
    const promise=cloud?cloud.posterUrls(e):Promise.resolve(e.localPosters||[]);
    promise.then(urls=>{
      if(token!==revision||!urls.length)return;
      by('hero-poster').src=urls[0];by('hero-poster').alt=e.name+' poster';by('hero-poster-link').href=urls[0];by('hero-art').hidden=false;
      by('gallery-title').textContent=e.name+' photos';
      urls.forEach((url,i)=>{const link=make('a','gc-photo');link.href=url;link.target='_blank';link.rel='noopener noreferrer';const img=make('img');img.src=url;img.alt=e.name+' image '+(i+1);img.loading='lazy';link.append(img);by('gallery').append(link);});
      by('gallery-section').hidden=false;
    }).catch(()=>{});
    if(scroll){manual=true;history.replaceState(null,'',location.pathname+'?preview='+encodeURIComponent(e.id));window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});}
    drawCards();
  }
  function drawCards(){
    const query=search.value.toLowerCase().trim(),region=selector.value;
    const upcoming=api.next(today);const dateMap=new Map(upcoming.map(x=>[x.event.id,x.date]));
    const visible=api.events.filter(e=>(region==='All'||e.region===region)&&(!query||(e.name+' '+e.region+' '+e.quote).toLowerCase().includes(query)));
    visible.sort((a,b)=>(dateMap.get(a.id)||new Date('9999-12-31'))-(dateMap.get(b.id)||new Date('9999-12-31'))||a.name.localeCompare(b.name));
    cards.replaceChildren();
    visible.forEach(e=>{
      const date=dateOf(e);const card=make('article','gc-card'+(selected?.id===e.id?' active':''));
      const top=make('div','gc-card-top');top.append(make('span','gc-card-flag',e.flag),make('span','gc-region',e.region));
      const title=make('h3','',e.name);const when=make('p','gc-card-date',date?api.formatDate(date):'Date pending');
      const greeting=make('p','gc-card-quote',e.quote);const button=make('button','gc-card-button','View greeting');button.type='button';button.onclick=()=>show(e,true);
      card.append(top,title,when,greeting,button);cards.append(card);
    });
    if(!visible.length)cards.append(make('p','gc-empty','No matching celebrations found.'));
  }
  function render(){
    today=api.qatarToday();by('year').textContent=today.getUTCFullYear();
    const prior=selector.value;selector.replaceChildren(new Option('All countries and worldwide','All'));
    [...new Set(api.events.map(e=>e.region))].sort((a,b)=>a.localeCompare(b)).forEach(r=>selector.add(new Option(r,r)));
    if([...selector.options].some(o=>o.value===prior))selector.value=prior;
    const active=api.matches(today),next=api.next(today);
    by('today-events').textContent=active.length?'Today: '+active.map(e=>e.name).join(' · '):(next[0]?'Next: '+next[0].event.name+' · '+api.formatDate(next[0].date):'No upcoming celebrations');
    by('gc-upcoming').replaceChildren();
    next.filter(x=>x.date>today).slice(0,4).forEach(({event,date})=>{const b=make('button','gc-upcoming-card');b.type='button';b.append(make('span','gc-upcoming-flag',event.flag),make('strong','',event.name),make('small','',api.formatDate(date)));b.onclick=()=>show(event,true);by('gc-upcoming').append(b);});
    const chosen=manual?api.events.find(e=>e.id===(selected?.id||requested)):null;
    show(chosen||active[0]||next[0]?.event);
  }
  selector.onchange=drawCards;search.oninput=drawCards;
  render();
  if(requested&&!api.events.some(e=>e.id===requested))manual=true;
  async function refresh(){if(await cloud?.loadPublic()){if(requested&&manual&&!api.events.some(e=>e.id===selected?.id))selected=null;const requestedEvent=manual&&requested?api.events.find(e=>e.id===requested):null;if(requestedEvent&&selected?.id!==requested&&new URLSearchParams(location.search).get('preview')===requested)selected=requestedEvent;render();}}
  refresh();
  setInterval(()=>{if(!document.hidden)refresh();},300000);
  setInterval(()=>{if(api.qatarToday().getTime()!==today.getTime())render();},60000);
})();
