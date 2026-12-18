/* ---------- loop ---------- */
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;let last=performance.now(),tt=0;
/* gate barrier: both arms lift while the visitor (or the pineapple-cat guide, or a passer-by) is within a few steps of the guard booth, and lower again once everyone has gone through */
const gateC=W(1280,966);gateC[1]+=1.6;
function gateStep(dt){let near=false;const chk=(x,z)=>{if(Math.abs(x-gateC[0])<5.2&&Math.abs(z-gateC[1])<7)near=true};if(walk)chk(me.x,me.z);if(routeOn&&walk)chk(ct.x,ct.z);npcs.forEach(n=>{const q=n.g.position;if(n.g.visible&&Math.abs(q.x-gateC[0])<2.9&&Math.abs(q.z-gateC[1])<2.6)near=true});
  gateArms.forEach(g=>{const t=near?1.42:0;g.a=still?t:g.a+Math.max(-1.6*dt,Math.min(2.4*dt,t-g.a));g.p.rotation.z=g.sd*g.a})}
function frame(now){const dt=Math.min(.05,(now-last)/1000);last=now;const k=still?1:1-Math.pow(.0015,dt);
  ['x','z','dist','az','pol'].forEach(p=>view[p]+=(goal[p]-view[p])*k);off.x+=(offGoal.x-off.x)*k;off.y+=(offGoal.y-off.y)*k;if(walk){walkStep(dt);drawMM();if(++occT%8===0)SPOTS.forEach(s=>occ[s.id]=s.id!==cur&&hiddenBy(s))}else applyCam();sky.position.copy(cam.position);
  if(pin.visible)pin.position.y=still?0:.35+Math.sin(now*.005)*.3;
  gateStep(dt);
  if(!still){tt+=dt;waterMat.uniforms.t.value=tt;moveNpcs(dt);if(walk)clouds.children.forEach(c=>{c.position.x+=dt*2.2;if(c.position.x>900)c.position.x=-900});
    moveCars(dt);
    balloons.forEach(b=>{b.g.position.y=b.y+Math.sin(tt*.6+b.ph)*1.6;b.g.position.x=b.x+Math.sin(tt*.13+b.ph)*5;b.g.rotation.y=tt*.1+b.ph});
    jets.forEach((j,i)=>{const s=i?.7+.3*Math.sin(tt*3+i*.9):.9+.1*Math.sin(tt*2.2);j.scale.y=s;j.position.y=.5+j.userData.h/2*s});
    const p=1+.12*Math.sin(tt*4);ring.scale.setScalar((cur?(SPOTS.find(s=>s.id===cur).id==='lake'?9:11):11)*p)}
  else ring.scale.setScalar(11);
  renderer.render(scene,cam);placeLabels();requestAnimationFrame(frame)}
function openWelcome(){closeList();closeTours();$('welcome').classList.add('open');$('wzh').setAttribute('aria-pressed',lang==='zh');$('wen').setAttribute('aria-pressed',lang==='en')}
function closeWelcome(){$('welcome').classList.remove('open');try{localStorage.setItem('ccu-seen','1')}catch(e){}}
bind('btnHelp',openWelcome);bind('btnGuide',()=>{closeList();closeTours();startTour(0)});bind('wX',closeWelcome);bind('listX',closeList);bind('wClose',closeWelcome);bind('wMap',()=>{closeWelcome();if(walk)toggleWalk()});bind('wWalk',()=>{closeWelcome();if(!walk)toggleWalk()});
bind('wTour',()=>{closeWelcome();startTour(0)});bind('wRoute',()=>{closeWelcome();openTours()});bind('wFind',()=>{closeWelcome();$('btnList').click()});bind('wzh',()=>{setLang('zh');openWelcome()});bind('wen',()=>{setLang('en');openWelcome()});
$('welcome').addEventListener('click',e=>{if(e.target===$('welcome'))closeWelcome()});
bind('btnBig',()=>{const on=document.body.classList.toggle('big');$('btnBig').setAttribute('aria-pressed',on);measure();try{localStorage.setItem('ccu-big',on?'1':'')}catch(e){}});
let saved='zh';try{saved=localStorage.getItem('ccu-lang')||'zh'}catch(e){}
resize();setLang(saved==='en'?'en':'zh');applyCam();
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(measure);
setTimeout(()=>{if(userTouched||cur)$('hint').classList.add('off')},9000);
try{if(localStorage.getItem('ccu-big'))$('btnBig').click()}catch(e){}
openWelcome();
requestAnimationFrame(frame);