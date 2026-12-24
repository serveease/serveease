(() => {
  const roots = [...document.querySelectorAll('[data-share-root]')];
  if (!roots.length) return;
  const base = 'https://serveeasebs.com/celebrations.html';
  let event = null;
  function getUrl() { return base + (event?.id ? '?preview='+encodeURIComponent(event.id) : ''); }
  function getText() { return event ? event.flag+' '+event.name+'\n'+event.quote+'\nServe Ease Business Solutions' : 'Worldwide Celebrations from Serve Ease Business Solutions'; }
  function update() {
    for (const root of roots) root.querySelector('[data-share-whatsapp]').href = 'https://wa.me/?text='+encodeURIComponent(getText()+'\n'+getUrl());
  }
  function feedback(root, text) { root.querySelector('[data-share-feedback]').textContent = text; }
  for (const root of roots) {
    const native = root.querySelector('[data-share-native]');
    native.hidden = typeof navigator.share !== 'function';
    native.addEventListener('click', async () => {
      try { await navigator.share({title:event?.name || 'Worldwide Celebrations',text:getText(),url:getUrl()}); }
      catch(error) { if (error.name !== 'AbortError') feedback(root,'Sharing is unavailable. Use WhatsApp or Copy link.'); }
    });
    root.querySelector('[data-share-copy]').addEventListener('click',async () => {
      try {
        if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(getUrl());
        else {
          const field=document.createElement('textarea');field.value=getUrl();field.style.position='fixed';field.style.opacity='0';document.body.append(field);field.select();const ok=document.execCommand('copy');field.remove();if(!ok)throw new Error();
        }
        feedback(root,'Link copied.');
      } catch { feedback(root,'Copy this link: '+getUrl()); }
    });
  }
  window.ServeEaseShare = {setGreeting(greeting) { event=greeting;update(); }};
  update();
})();
