(() => {
  const root = document.getElementById('ec-showcase');
  if (!root) return;
  const steps = [...root.querySelectorAll('[data-ec-step]')];
  const scenes = [...root.querySelectorAll('[data-scene-content]')];
  const captions = [
    'Create a unique visual identity and responsive page layout.',
    'Organize products, photos, prices, stock and shopping carts.',
    'Plan delivery options and approved payment gateway integration.',
    'Prepare the finished website for domain connection, testing and launch.'
  ];
  const addresses = ['studio.example / builder','studio.example / shop','studio.example / checkout','studio.example'];
  const progress = root.querySelector('.ec-progress > div');
  const play = root.querySelector('.ec-play');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let index = 0, elapsed = 0, playing = !motion.matches, visible = false, last = 0;
  const duration = 5200;
  function render(next) {
    index = next;
    scenes.forEach((scene,i) => { scene.hidden = i !== index; scene.classList.toggle('is-current',i === index); });
    steps.forEach((button,i) => button.setAttribute('aria-pressed',String(i === index)));
    root.querySelector('.ec-stage-caption').textContent = captions[index];
    root.querySelector('#ec-address-text').textContent = addresses[index];
    elapsed = 0; progress.style.width = '0%';
  }
  function updateButton() { play.textContent = playing ? 'Pause' : 'Play'; play.setAttribute('aria-pressed',String(!playing)); }
  steps.forEach((button,i) => button.addEventListener('click',() => { playing = false; render(i); updateButton(); }));
  play.addEventListener('click',() => { playing = !playing; updateButton(); last = 0; });
  if (window.IntersectionObserver) new IntersectionObserver(entries => { visible = entries.some(e => e.isIntersecting); last = 0; },{threshold:.15}).observe(root);
  else visible = true;
  motion.addEventListener?.('change',event => { if (event.matches) { playing = false; updateButton(); } });
  function tick(now) {
    if (playing && visible && !root.hidden && !document.hidden && root.getClientRects().length) {
      if(last)elapsed += Math.min(now-last,150);
      if(elapsed >= duration)render((index+1)%scenes.length);
      progress.style.width = (elapsed/duration*100)+'%';
      last = now;
    } else last = 0;
    requestAnimationFrame(tick);
  }
  root.addEventListener('ec-open',() => { playing = !motion.matches; render(0); updateButton(); });
  updateButton(); render(0); requestAnimationFrame(tick);
})();
