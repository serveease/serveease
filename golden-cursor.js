(()=>{if(!matchMedia('(hover:hover) and (pointer:fine)').matches)return;
const root=document.documentElement,dot=document.createElement('div'),ring=document.createElement('div');
dot.className='se-gold-cursor se-gold-dot';ring.className='se-gold-cursor se-gold-ring';for(const e of [dot,ring]){e.setAttribute('aria-hidden','true');document.body.append(e);}
let x=0,y=0,rx=0,ry=0,active=false;const place=(e,a,b)=>{e.style.left=a+'px';e.style.top=b+'px';};
function theme(el){let dark=false;for(let n=el;n&&n.nodeType===1;n=n.parentElement){const c=getComputedStyle(n);if(c.backgroundImage!=='none'){dark=true;break;}const m=c.backgroundColor.match(/[\d.]+/g);if(m&&m.length>=3&&(m.length===3||Number(m[3])>.65)){dark=(.2126*m[0]+.7152*m[1]+.0722*m[2])<145;break;}}root.classList.toggle('se-cursor-dark',dark);}
function hide(){active=false;root.classList.remove('se-cursor-active');}
addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||e.target.closest?.('textarea,input:not([type=checkbox]):not([type=radio]),[contenteditable=true],iframe')){hide();return;}theme(e.target);x=e.clientX;y=e.clientY;if(!active){rx=x;ry=y;place(ring,x,y);}active=true;root.classList.add('se-cursor-active');place(dot,x,y);ring.classList.toggle('is-hover',!!e.target.closest?.('a,button,select,summary,[role=button],[onclick],label'));},{passive:true});
document.documentElement.addEventListener('pointerleave',hide);addEventListener('blur',hide);document.addEventListener('visibilitychange',()=>{if(document.hidden)hide();});
const reduced=matchMedia('(prefers-reduced-motion: reduce)');function tick(){if(active){const k=reduced.matches?1:.22;rx+=(x-rx)*k;ry+=(y-ry)*k;place(ring,rx,ry);}requestAnimationFrame(tick);}requestAnimationFrame(tick);
})();