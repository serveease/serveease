(() => {
  'use strict';
  const api=window.ServeEaseCelebrations,section=document.getElementById('se-home-celebration');
  if(!api||!section)return;
  const by=id=>document.getElementById(id);
  const flag=by('se-celebration-flag'),eyebrow=by('se-celebration-eyebrow'),title=by('se-home-celebration-title'),quote=by('se-home-celebration-quote'),bg=by('se-home-celebration-image'),list=by('se-celebration-upcoming-list');
  const style=document.createElement('link');style.rel='stylesheet';style.href='celebrations-global.css?v=20261224';document.head.append(style);
  const side=section.querySelector('.se-celebration-side');
  const figure=document.createElement('figure');figure.className='se-global-home-poster';figure.hidden=true;
  const photoLink=document.createElement('a');photoLink.target='_blank';photoLink.rel='noopener noreferrer';photoLink.setAttribute('aria-label','View full celebration poster');
  const img=document.createElement('img');img.alt='Celebration poster';img.loading='eager';photoLink.append(img);figure.append(photoLink);side.prepend(figure);
  const calendar=section.querySelector('a[href="celebrations.html"]');
  let active=[],upcoming=[],index=0,dateKey='',selectedId='',renderToken=0;
  function show(){
    const today=api.qatarToday();const current=active[index%Math.max(active.length,1)];const e=current||upcoming[0]?.event;
    if(!e)return;
    const hasCurrent=!!current;
    flag.textContent=e.flag+'  SERVE EASE BUSINESS SOLUTIONS';
    eyebrow.textContent=(hasCurrent?'TODAY':'WORLDWIDE CELEBRATIONS')+' · '+api.formatDate(today)+' · '+e.region.toUpperCase();
    title.textContent=(hasCurrent?'':'Next: ')+e.name;
    quote.textContent=hasCurrent?e.quote:'Join us in celebrating '+e.name+'. '+e.quote;
    bg.style.backgroundImage=e.id==='qatar-national'?'url("celebration-assets/qatar-celebration-01.webp")':'url("hero-bg.jpg")';
    section.classList.toggle('se-global-christmas',e.id==='christmas');
    if(calendar)calendar.href='celebrations.html?preview='+encodeURIComponent(e.id);
    window.ServeEaseShare?.setGreeting(e);
    selectedId=e.id;const token=++renderToken;
    figure.hidden=true;img.removeAttribute('src');
    const local=e.localPosters||[];
    const result=window.ServeEaseCelebrationCloud?window.ServeEaseCelebrationCloud.posterUrls(e):Promise.resolve(local);
    result.then(urls=>{
      if(token!==renderToken||selectedId!==e.id||!urls.length)return;
      img.alt=e.name+' poster';img.src=urls[0];photoLink.href=urls[0];figure.hidden=false;
    }).catch(()=>{});
  }
  function render(){
    const today=api.qatarToday();dateKey=today.toISOString().slice(0,10);
    active=api.matches(today);upcoming=api.next(today);index=0;
    list.replaceChildren();
    upcoming.filter(x=>x.date>today).slice(0,4).forEach(({event,date})=>{
      const a=document.createElement('a');a.className='se-upcoming-row';a.href='celebrations.html?preview='+encodeURIComponent(event.id);
      const symbol=document.createElement('span');symbol.className='se-upcoming-flag';symbol.textContent=event.flag;
      const info=document.createElement('div'),name=document.createElement('strong'),meta=document.createElement('small');
      name.textContent=event.name;meta.textContent=api.formatDate(date)+' · '+event.region;info.append(name,meta);a.append(symbol,info);list.append(a);
    });
    show();
  }
  function script(src){return new Promise((resolve,reject)=>{const s=document.createElement('script');s.src=src;s.onload=resolve;s.onerror=reject;document.head.append(s);});}
  async function refreshCloud(){
    if(await window.ServeEaseCelebrationCloud?.loadPublic())render();
  }
  render();
  // This self-load keeps the existing main index.html untouched.
  script('celebration-config.js?v=20261224').then(()=>script('celebration-cloud.js?v=20261224')).then(refreshCloud).catch(()=>{});
  setInterval(()=>{if(api.qatarToday().toISOString().slice(0,10)!==dateKey)render();},60000);
  setInterval(()=>{if(!document.hidden)refreshCloud();},300000);
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)setInterval(()=>{if(active.length>1){index++;show();}},8000);
})();
