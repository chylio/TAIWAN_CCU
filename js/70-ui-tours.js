/* ---------- UI state ---------- */
let lang='zh',cur=null,gi=0,routeOn=false;
const $=id=>document.getElementById(id);
const flyTo=s=>{goal.x=s.x;goal.z=s.z;goal.dist=Math.min(goal.dist,innerWidth<720?150:135);if(goal.dist<95)goal.dist=95;clampV(goal)};
function openSpot(id,tele=true){stopSay();const s=SPOTS.find(s=>s.id===id);cur=id;gi=0;closeList();$('card').classList.add('open');setOffsets();flyTo(s);if(walk&&tele)teleport(s);renderCard();
  ring.visible=true;ring.position.set(s.x,.3,s.z);$('hint').classList.add('off');$('cbody').scrollTop=0;
  SPOTS.forEach(t=>t.el.classList.toggle('sel',t.id===id));narrateFrom()}
function closeCard(){stopSay();cur=null;$('card').classList.remove('open');setOffsets();ring.visible=false;SPOTS.forEach(t=>t.el.classList.remove('sel'))}
function seq(){return routeOn&&ROUTE.includes(cur)?ROUTE:SPOTS.map(s=>s.id)}
function step(d){const q=seq(),i=q.indexOf(cur)+d;if(i<0)return;if(i>=q.length){if(routeOn)endTour();closeCard();if(!walk)Object.assign(goal,HOME,{az:goal.az});return}visit(q[i])}
/* photos for a spot: while a tour with its own picture set is running (the photo walk), those come first, then the usual photos of the building */
function tourPh(id){const k=routeOn&&TOURS[tourI].pk;return k?(PHOTOS[k+id]||[]):[]}
function photosOf(id){return tourPh(id).concat(PHOTOS[id]||[])}
function renderCard(){if(!cur)return;const s=SPOTS.find(s=>s.id===cur),u=UI[lang],ph=photosOf(s.id);if(gi>=ph.length)gi=0;
  $('card').style.setProperty('--cat',CATS[s.cat].c);$('ccat').textContent=CATS[s.cat][lang];$('ccat').style.background=CATS[s.cat].c;
  $('cname').textContent=s[lang];$('csub').textContent=lang==='zh'?s.en:s.zh;$('ctxt').textContent=lang==='zh'?s.tz:s.te;
  {let d=$('cdept');if(!d){d=document.createElement('div');d.id='cdept';$('ctxt').parentNode.insertBefore(d,$('ctxt').nextSibling)}const t=lang==='zh'?s.dz:s.de;d.style.display=t?'':'none';d.textContent=t||''}
  {const nt=tourNote(s.id)||(venueNote&&venueNote.id===s.id?venueNote[lang]:'');let n=$('cnote');if(!n){n=document.createElement('div');n.id='cnote';$('ctxt').parentNode.insertBefore(n,$('ctxt'))}n.style.display=nt?'':'none';n.textContent=nt||''}
  const ri=ROUTE.indexOf(s.id);$('cstop').textContent=routeOn&&ri>=0?TOURS[tourI][lang]+' · '+(ri+1)+' / '+ROUTE.length:'';$('fgo').textContent=u.go;$('fgo').style.display=walk?'none':'';tourCtl();
  $('gimg').parentNode.style.display=ph.length?'':'none';$('gimg').src=ph[gi]||'';$('gimg').alt=s[lang];const many=ph.length>1;$('gp').style.display=$('gn').style.display=$('gcount').style.display=many?'':'none';$('gcount').textContent=(gi+1)+' / '+ph.length;
  const cap=gi<tourPh(s.id).length?(lang==='zh'?'《流星花園》取景對照':'Meteor Garden location match'):'';$('gcap').textContent=cap;$('gcap').style.display=cap?'':'none';
  const q=seq(),i=q.indexOf(s.id),r=routeOn&&ri>=0;$('fprev').textContent='‹ '+(r?u.prevStop:u.prev);$('fprev').disabled=i<=0;
  $('fnext').textContent=(r?(i===q.length-1?u.finish:u.nextStop):u.next)+' ›';$('fnext').disabled=!r&&i===q.length-1}
bind('close',closeCard);bind('gp',()=>{const n=photosOf(cur).length;gi=(gi+n-1)%n;renderCard()});bind('gn',()=>{gi=(gi+1)%photosOf(cur).length;renderCard()});
bind('fprev',()=>step(-1));bind('fnext',()=>step(1));
/* automatic introduction at each tour stop: optional voice, then moves on by itself */
const synth=window.speechSynthesis||null;let autoOn=true,voiceOn=!!synth,sayTok=0,sayTimer=0;
try{if(localStorage.getItem('ccu-voice')==='0')voiceOn=false;if(localStorage.getItem('ccu-auto')==='0')autoOn=false}catch(e){}
function stopSay(){sayTok++;clearTimeout(sayTimer);try{synth&&synth.cancel()}catch(e){}$('tState').textContent='';const b=$('tBar');b.style.transition='none';b.style.width='0'}
function say(text,done){stopSay();const tok=sayTok,ms=Math.max(4000,Math.min(26000,text.length*(lang==='zh'?150:48))),b=$('tBar');
  b.offsetWidth;b.style.transition=`width ${ms}ms linear`;b.style.width='100%';const fin=()=>{if(tok===sayTok){sayTok++;clearTimeout(sayTimer);b.style.transition='none';b.style.width='100%';done&&done()}};
  sayTimer=setTimeout(fin,ms);                                   // the reading timer always runs, so the tour moves on even with no sound
  if(!voiceOn||!synth)return;
  setTimeout(()=>{if(tok!==sayTok)return;try{const parts=text.split(/([。！？!?；;])/).reduce((a,t,i)=>{i%2?a[a.length-1]+=t:a.push(t);return a},[]).map(t=>t.trim()).filter(Boolean),vs=synth.getVoices(),
      v=vs.find(x=>(lang==='zh'?/zh[-_]TW/i:/en[-_]US/i).test(x.lang))||vs.find(x=>(lang==='zh'?/zh/i:/en/i).test(x.lang));let started=false;
      parts.forEach((t,i)=>{const u=new SpeechSynthesisUtterance(t);u.lang=lang==='zh'?'zh-TW':'en-US';if(v)u.voice=v;
        u.onstart=()=>{if(tok!==sayTok||started)return;started=true;clearTimeout(sayTimer);sayTimer=setTimeout(fin,ms*1.7+4000);b.style.transition=`width ${ms*1.15}ms linear`};   // voice is really playing: wait for it to finish (with a cap)
        if(i===parts.length-1)u.onend=()=>{if(started)fin()};synth.speak(u)})}catch(e){}},150)}
function tourNote(id){const t=TOURS[tourI];return routeOn&&t.notes&&t.notes[id]?t.notes[id][lang]:''}
function narrate(id){const s=SPOTS.find(s=>s.id===id),u=UI[lang],ri=ROUTE.indexOf(id);gsay(u.here(s[lang]));
  say(u.stopNo(ri+1,s[lang])+(tourNote(id)||(lang==='zh'?s.tz:s.te)),()=>{if(!routeOn||cur!==id)return;const last=ri===ROUTE.length-1;
    if(last){$('tState').textContent=u.done;gsay(u.bye);if(voiceOn)say(u.bye,()=>{$('tState').textContent=u.done});return}
    if(!autoOn){$('tState').textContent='';return}$('tState').textContent=u.nextIn;const tok=sayTok;sayTimer=setTimeout(()=>{if(tok===sayTok&&routeOn&&autoOn&&cur===id)step(1)},2200)})}
  /* state label set after say() because say() resets it */
function tourCtl(){const u=UI[lang],show=routeOn&&cur&&ROUTE.includes(cur)&&walk;$('tourctl').style.display=show?'flex':'none';$('tAuto').textContent=u[autoOn?'autoOn':'autoOff'];$('tAuto').setAttribute('aria-pressed',autoOn);
  $('tVoice').textContent=synth?u[voiceOn?'voiceOn':'voiceOff']:u.noVoice;$('tVoice').setAttribute('aria-pressed',voiceOn);$('tVoice').disabled=!synth}
bind('tAuto',()=>{autoOn=!autoOn;try{localStorage.setItem('ccu-auto',autoOn?'1':'0')}catch(e){}tourCtl();if(cur&&routeOn)narrateFrom()});
bind('tVoice',()=>{voiceOn=!voiceOn;try{localStorage.setItem('ccu-voice',voiceOn?'1':'0')}catch(e){}tourCtl();if(cur&&routeOn)narrateFrom()});
function narrateFrom(){if(routeOn&&walk&&cur&&ROUTE.includes(cur)){narrate(cur);$('tState').textContent=UI[lang].speaking}else stopSay()}
function markRoute(){$('btnRoute').textContent=UI[lang][routeOn?'routeEnd':'route'];$('btnGuide').style.display=routeOn?'none':'';
  SPOTS.forEach(s=>{const i=ROUTE.indexOf(s.id);s.el.classList.toggle('onroute',routeOn&&i>=0);s.el.classList.toggle('dim',routeOn&&i<0);s.el.querySelector('.num').textContent=i+1});measure()}
function startTour(i){tourI=i;ROUTE=TOURS[i].stops;routeOn=true;closeTours();closeCard();markRoute();if(!walk)toggleWalk();if(nav)stopNav(false);
  me.x=W(1222,1025)[0];me.z=W(1222,1025)[1];me.yaw=-.9;me.pitch=.3;me.dist=19;me.face=Math.PI/2;gd.x=me.x+3;gd.z=me.z-1;try{synth&&synth.resume()}catch(e){}visit(ROUTE[0])}
function endTour(){routeOn=false;stopSay();gsay('');if(nav)stopNav(false);markRoute();renderCard()}
function closeTours(){$('tours').classList.remove('open')}
function buildTours(){const T_=$('tours');T_.innerHTML='<div class="phead"><b></b><button class="x" aria-label="關閉 Close">✕</button></div><p style="margin:0 4px 12px;font-size:13.5px;line-height:1.6;color:var(--muted)"></p>';T_.querySelector('b').textContent=UI[lang].tours;T_.querySelector('.x').addEventListener('click',closeTours);T_.children[1].textContent=UI[lang].tourNote;TOURS.forEach((t,i)=>{const b=document.createElement('button');b.className='tour';
  b.innerHTML='<b><span></span><em></em></b><span></span><small></small>';b.querySelector('b span').textContent=t[lang];b.querySelector('em').textContent=UI[lang].stops(t.stops.length);b.children[1].textContent=lang==='zh'?t.dz:t.de;
  b.querySelector('small').textContent=t.stops.map(id=>SPOTS.find(s=>s.id===id)[lang]).join(' → ');b.addEventListener('click',()=>startTour(i));T_.appendChild(b)})}
function openTours(){closeList();closeCard();buildTours();$('tours').classList.add('open')}
bind('btnRoute',()=>routeOn?endTour():$('tours').classList.contains('open')?closeTours():openTours());
bind('fgo',()=>{const id=cur;closeCard();if(!walk)toggleWalk();travel(id)});
bind('goSkip',()=>{const id=$('going').dataset.id;if(!id){const p=pin.position.clone(),cb=nav&&nav.cb;stopNav(false);me.x=p.x;me.z=p.z;cb&&cb();return}stopNav(false);teleport(SPOTS.find(s=>s.id===id));openSpot(id,false)});
const touch=matchMedia('(pointer:coarse)').matches;
function walkText(){if(touch)$('hint').textContent=lang==='zh'?'單指拖曳移動 · 兩指縮放、旋轉 · 點兩下放大 · 點建築看介紹':'Drag to move · Pinch to zoom, twist to rotate · Double-tap to zoom in · Tap a building';$('metag').textContent=lang==='zh'?'你':'You';$('btnWalk').textContent=UI[lang][walk?'map':'walk'];$('whint').textContent=UI[lang][touch?'hintTouch':'hintWalk'];$('near').dataset.id=''}
function toggleWalk(){walk=!walk;document.body.classList.toggle('walk',walk);clouds.visible=walk;el.style.cursor='grab';$('metag').textContent=lang==='zh'?'你':'You';
  if(walk){$('whint').classList.remove('off');if(cur)teleport(SPOTS.find(s=>s.id===cur))}else{camRestore();$('near').style.display='none';goal.x=view.x=Math.max(-232,Math.min(232,me.x));goal.z=view.z=Math.max(-193,Math.min(180,me.z));goal.dist=Math.max(goal.dist,200)}
  if(!walk){if(nav)stopNav(false);stopSay()}walkText();renderCard();resize()}
bind('btnWalk',toggleWalk);bind('near',()=>{const id=$('near').dataset.spot;if(id)openSpot(id,false)});
addEventListener('keydown',e=>{keys[e.code]=true;if(walk&&(e.code==='KeyE'||e.code==='Enter')&&!cur){const n=nearSpot();if(n){e.preventDefault();openSpot(n.id,false)}}});
addEventListener('keyup',e=>{keys[e.code]=false});addEventListener('blur',()=>{for(const k in keys)keys[k]=false});
(function(){const j=$('joy'),k=j.firstElementChild;let id=null;const set=e=>{const r=j.getBoundingClientRect();let x=(e.clientX-r.left-r.width/2)/(r.width/2),y=(e.clientY-r.top-r.height/2)/(r.height/2);const l=Math.hypot(x,y);if(l>1){x/=l;y/=l}joy.x=x;joy.y=y;k.style.transform=`translate(${x*36}px,${y*36}px)`};
  j.addEventListener('pointerdown',e=>{id=e.pointerId;j.setPointerCapture(id);set(e)});j.addEventListener('pointermove',e=>{if(e.pointerId===id)set(e)});
  const end=()=>{id=null;joy.x=joy.y=0;k.style.transform=''};j.addEventListener('pointerup',end);j.addEventListener('pointercancel',end)})();
function closeList(){$('list').classList.remove('open');$('btnList').setAttribute('aria-expanded','false')}
bind('btnList',()=>{closeTours();const o=$('list').classList.toggle('open');$('btnList').setAttribute('aria-expanded',o);if(o){if(innerWidth<=720)closeCard();else $('q').focus()}});
const FCAT={'#3aa76d':'sport','#1c5bb0':'park','#8a8f98':'wc','#f29b2c':'gatec'};let fcat='all';
function buildList(){const u=UI[lang],C_=$('chips');$('q').placeholder=u.searchPh;C_.innerHTML='';
  ['all','land','acad','life','view','sport','park','wc','gatec','other'].forEach(k=>{const b=document.createElement('button');b.textContent=CATS[k]?CATS[k][lang]:u.cats[k];b.setAttribute('aria-pressed',k===fcat);b.addEventListener('click',()=>{fcat=k;buildList()});C_.appendChild(b)});
  const q=$('q').value.trim().toLowerCase(),Rr=$('res');Rr.innerHTML='';listTop=null;
  const row=(o,color,cat,fn,sub)=>{const b=document.createElement('button');b.innerHTML='<i></i><span></span><small></small>';b.firstChild.style.background=color;b.children[1].textContent=o[lang];if(sub){const e=document.createElement('em');e.textContent=sub;b.children[1].appendChild(e)}b.children[2].textContent=q?u.guideGo:cat;if(q)b.classList.add('go');b.addEventListener('click',fn);Rr.appendChild(b)};
  const inCat=(o,fac)=>fcat==='all'||(fac?fcat===(FCAT[o.k]||'other'):(fcat===o.cat||(fcat==='gatec'&&o.id==='gate')));
  if(!q){SPOTS.forEach(s=>{if(inCat(s))row(s,CATS[s.cat].c,CATS[s.cat][lang],()=>visit(s.id))});FACS.forEach(f=>{if(inCat(f,1))row(f,f.k,u.cats[FCAT[f.k]||'other'],()=>goFac(f))})}
  else{   // typed search: names first, then other names and departments, then the description text; choosing a result walks there
    const toks=q.split(/\s+/),host=a=>SPOTS.find(s=>s.id===a)||FACS.find(f=>f.zh===a);
    const one=(o,t,kw)=>{const n=o.zh.toLowerCase(),e=o.en.toLowerCase();if(n===t||e===t)return[100];if(n.startsWith(t)||e.startsWith(t))return[80];if(n.includes(t)||e.includes(t))return[60];
      if((kw||[]).some(k=>{k=k.toLowerCase();return k.includes(t)||(t.length>1&&k.length>1&&t.includes(k))}))return[50];
      const d=((o.dz||'')+' '+(o.de||'')).toLowerCase();if(d.includes(t))return[40,u.deptHere];
      const x=(lang==='zh'?o.tz:o.te)||'',p=x.toLowerCase().indexOf(t);if(t.length>1&&p>=0)return[15,'…'+x.slice(Math.max(0,p-10),p+t.length+14)+'…'];return[0]};
    const sc=(o,kw)=>{let m=1e9,sub='';for(const t of toks){const r=one(o,t,kw);if(!r[0])return null;if(r[0]<m){m=r[0];sub=r[1]||''}}return{m,sub}};
    const out=[];
    VENUES.forEach(v=>{const h=host(v.at),r=h&&sc(v,v.kw);if(r)out.push({o:v,m:r.m+5,sub:u.venueAt(h[lang])+(v.where?' · '+v.where[lang]:''),c:'#e8563f',fn:()=>guideTo(h,v)})});
    SPOTS.forEach(s=>{const r=inCat(s)&&sc(s,KEYWORDS[s.id]);if(r)out.push({o:s,m:r.m+25,sub:r.sub,c:CATS[s.cat].c,fn:()=>guideTo(s)})});
    FACS.forEach(f=>{const r=inCat(f,1)&&sc(f,KEYWORDS[f.zh]);if(r)out.push({o:f,m:r.m,sub:r.sub,c:f.k,fn:()=>guideTo(f)})});
    out.sort((a,b)=>b.m-a.m);if(out.length){const p=document.createElement('p');p.className='ghint';p.textContent=u.guideHint;Rr.appendChild(p);listTop=out[0].fn}out.slice(0,40).forEach(r=>row(r.o,r.c,'',r.fn,r.sub))}
  if(!Rr.querySelector('button')){const p=document.createElement('p');p.textContent=u.none;Rr.appendChild(p)}}
let listTop=null,venueNote=null;
/* search result chosen: go into walking view and lead the visitor there */
function guideTo(o,v){clearTimeout(guideTo.t);$('goSkip').style.display='';closeList();closeCard();if(routeOn)endTour();venueNote=v?{id:o.id||'',zh:v.zh+'：'+(v.where?v.where.zh:''),en:v.en+': '+(v.where?v.where.en:'')}:null;if(!walk)toggleWalk();
  if(o.id){travel(o.id);return}
  // a facility or department tag usually sits on or inside a building: stop on the nearest road or path beside it and turn to face it
  let bx=o.x,bz=o.z,bd=1e9;R.forEach(r=>{const P=r.pts;for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],ax=a.x??a[0],az=a.z??a[1],dx=(b.x??b[0])-ax,dz=(b.z??b[1])-az,k=Math.max(0,Math.min(1,((o.x-ax)*dx+(o.z-az)*dz)/(dx*dx+dz*dz||1))),px=ax+dx*k,pz=az+dz*k,d=Math.hypot(px-o.x,pz-o.z);if(d<bd){bd=d;bx=px;bz=pz}}});
  if(bd<1.5||bd>25||blocked(bx,bz)){bx=o.x;bz=o.z+.01}
  if(nav)stopNav(false);goTo(bx,bz,()=>{me.face=Math.atan2(o.x-me.x,o.z-me.z);hero.rotation.y=me.face;me.yawT=Math.atan2(me.x-o.x,me.z-o.z);me.tDrag=0;const g=$('going');$('goingT').textContent=UI[lang].arrived((v||o)[lang])+(venueNote?'　'+venueNote[lang]:'');$('goSkip').style.display='none';g.style.display='flex';clearTimeout(guideTo.t);guideTo.t=setTimeout(()=>{$('goSkip').style.display='';if(!nav)g.style.display='none'},6000)});clearTimeout(guideTo.t);$('goSkip').style.display='';$('goingT').textContent=UI[lang].going((v||o)[lang]);$('going').dataset.id='';$('going').style.display='flex'}
$('q').addEventListener('keydown',e=>{if(e.key==='Enter'&&listTop){e.preventDefault();listTop()}});
$('q').addEventListener('input',buildList);
function measure(){[...SPOTS,...FACS].forEach(s=>s.w=s.el.offsetWidth||120)}
function setLang(l){const re=lang!==l&&routeOn&&cur;lang=l;document.documentElement.lang=l==='zh'?'zh-Hant':'en';$('lzh').setAttribute('aria-pressed',l==='zh');$('len').setAttribute('aria-pressed',l==='en');
  document.querySelectorAll('[data-i]').forEach(e=>e.textContent=UI[l][e.dataset.i]);$('btnRoute').textContent=UI[l][routeOn?'routeEnd':'route'];document.title=l==='zh'?'中正大學互動校園導覽':'CCU Interactive Campus Tour';
  SPOTS.forEach(s=>{s.el.querySelector('.chip').textContent=CATS[s.cat][l];s.el.querySelector('.nm').textContent=s[l]});FACS.forEach(f=>f.el.querySelector('.nm').textContent=f[l]);buildList();if($('tours').classList.contains('open'))buildTours();if(nav&&$('going').dataset.id)$('goingT').textContent=UI[l].going(SPOTS.find(s=>s.id===$('going').dataset.id)[l]);renderCard();measure();walkText();if(re)narrateFrom();try{localStorage.setItem('ccu-lang',l)}catch(e){}}
bind('lzh',()=>setLang('zh'));bind('len',()=>setLang('en'));
addEventListener('keydown',e=>{if(e.key==='Escape'){mm.classList.remove('big');if($('welcome').classList.contains('open'))closeWelcome();else{closeTours();closeList();closeCard()}}else if(!walk&&cur&&e.key==='ArrowRight')step(1);else if(!walk&&cur&&e.key==='ArrowLeft')step(-1)});
