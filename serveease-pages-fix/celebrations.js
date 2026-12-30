/* Home page: automatic worldwide celebrations in Qatar local time. */
(function(){'use strict';const api=window.ServeEaseCelebrations;if(!api)return;const today=api.qatarToday(),active=api.matches(today),section=document.getElementById('se-home-celebration');if(!section||!active.length)return;
section.hidden=false;let index=0;const flag=document.querySelector('.se-celebration-flag'),eyebrow=document.querySelector('.se-celebration-eyebrow'),title=document.getElementById('se-home-celebration-title'),quote=document.getElementById('se-home-celebration-quote'),bg=document.getElementById('se-home-celebration-image');
function render(){const e=active[index%active.length];flag.textContent=e.flag+'  SERVE EASE BUSINESS SOLUTIONS';eyebrow.textContent=e.region.toUpperCase()+' · '+api.formatDate(today)+(active.length>1?' · '+(index+1)+' OF '+active.length:'');title.textContent=e.name;quote.textContent=e.quote+' — Serve Ease Business Solutions';}
render();let photo=0;function changeBackground(){photo=photo%50+1;bg.style.backgroundImage='url("/celebration-assets/qatar-celebration-'+String(photo).padStart(2,'0')+'.webp")';}
changeBackground();if(!matchMedia('(prefers-reduced-motion: reduce)').matches){setInterval(changeBackground,4500);if(active.length>1)setInterval(()=>{index++;render();},7000);}
})();
