/* Serve Ease: Qatar-time celebration calendar and automatic occasion landing page. */
(function () {
  'use strict';
  const parts = new Intl.DateTimeFormat('en-GB', {timeZone:'Asia/Qatar',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());
  const val = key => Number(parts.find(p=>p.type===key).value);
  const y=val('year'), m=val('month'), d=val('day');
  const firstFebruaryDay=new Date(Date.UTC(y,1,1)).getUTCDay();
  const sportsDay=1+(2-firstFebruaryDay+7)%7+7;
  const occasions=[
    [12,18,'Happy Qatar National Day'],
    [2,sportsDay,'Happy Qatar National Sports Day'],
    [2,26,'Qatar Environment Day'],
    [4,15,'Qatar Family Day'],
    [5,1,'International Workers’ Day'],
    [6,5,'World Environment Day'],
    [10,5,'World Teachers’ Day']
  ];
  const active=occasions.find(e=>e[0]===m&&e[1]===d);
  if (!active) return;
  const key='serveease-celebration-opened-'+y+'-'+m+'-'+d;
  // Open the celebration landing page automatically once per browsing session,
  // allowing visitors to return to the main site without a redirect loop.
  if (!sessionStorage.getItem(key) && !new URLSearchParams(location.search).has('skipCelebration')) {
    sessionStorage.setItem(key,'1');
    location.replace('celebrations.html?auto=1');
    return;
  }
  const b=document.getElementById('se-celebration-banner');
  if (b) {
    b.hidden=false;
    const strong=document.createElement('strong'); strong.textContent=active[2];
    const link=document.createElement('a');link.href='celebrations.html';link.textContent='View celebration dashboard';
    b.append('🇶🇦 ',strong,' — Warm wishes from Serve Ease Business Solutions. ',link);
  }
})();
