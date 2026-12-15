(() => {
 const section = document.getElementById('stats-section');
 if (!section) return;
 const counters = [...section.querySelectorAll('[data-target]')];
 if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
 counters.forEach(el => el.textContent = '0');
 let started = false, ready = false, observer;
 function run() {
   if (started || !ready) return;
   const r = section.getBoundingClientRect();
   if (r.top >= innerHeight || r.bottom <= 0 || !section.getClientRects().length) return;
   started = true; observer?.disconnect();
   window.removeEventListener('scroll', run); window.removeEventListener('resize', run);
   const start = performance.now();
   function tick(now) {
     const t = Math.min(1, Math.max(0,(now-start)/2500));
     const progress = 1 - Math.pow(1-t, 3);
     counters.forEach(el => el.textContent = Math.floor(Number(el.dataset.target)*progress).toLocaleString('en-US'));
     if(t < 1) requestAnimationFrame(tick);
   }
   requestAnimationFrame(tick);
 }
 function enable(){ ready = true; run(); }
 const loader = document.getElementById('preloader');
 if(loader && !loader.classList.contains('slide-up')) {
   const watcher = new MutationObserver(() => { if(loader.classList.contains('slide-up')) {watcher.disconnect(); setTimeout(enable,850);} });
   watcher.observe(loader,{attributes:true,attributeFilter:['class']});
   setTimeout(enable,5000);
 } else { setTimeout(enable,850); }
 if ('IntersectionObserver' in window) { observer = new IntersectionObserver(run,{threshold:0.1}); observer.observe(section); }
 window.addEventListener('scroll',run,{passive:true}); window.addEventListener('resize',run);
})();