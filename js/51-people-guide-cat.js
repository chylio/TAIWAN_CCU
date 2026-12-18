/* ---------- people and street lamps ---------- */
const SKIN=new T.MeshLambertMaterial({color:'#ffd9bd'}),EYE_M=new T.MeshBasicMaterial({color:'#2b2320'}),CHEEK=new T.MeshBasicMaterial({color:'#ff9f9a'});
function person(shirt,hair,pants='#3b4a5a',style=0){const g=new T.Group(),L=[],mk=(geo,m,x,y,z,par=g)=>{const o=new T.Mesh(geo,typeof m==='string'?M(m):m);o.position.set(x,y,z);o.castShadow=true;par.add(o);return o};
  [-.2,.2].forEach(x=>{const p=new T.Group();p.position.set(x,.44,0);mk(new T.CylinderGeometry(.16,.18,.44,10),pants,0,-.22,0,p);mk(new T.SphereGeometry(.19,8,6),'#ffffff',0,-.42,.06,p).scale.set(1,.55,1.35);g.add(p);L.push(p)});
  mk(new T.CylinderGeometry(.3,.43,.66,16),shirt,0,.76,0);
  [-.43,.43].forEach(x=>{const a=new T.Group();a.position.set(x,1.02,0);a.rotation.z=x<0?-.28:.28;mk(new T.CylinderGeometry(.1,.11,.44,8),shirt,0,-.22,0,a);mk(new T.SphereGeometry(.12,8,6),SKIN,0,-.47,0,a);g.add(a);L.push(a)});
  mk(new T.SphereGeometry(.64,20,16),SKIN,0,1.66,0);                                   // big head
  const hr=mk(new T.SphereGeometry(.68,20,12,0,Math.PI*2,0,Math.PI*.56),hair,0,1.7,-.02);hr.rotation.x=-.22;
  [-.23,.23].forEach(x=>{mk(new T.SphereGeometry(.085,8,8),EYE_M,x,1.6,.59).scale.set(1,1.35,.6);mk(new T.SphereGeometry(.1,8,6),CHEEK,x*1.75,1.44,.5).scale.set(1,.6,.5)});
  if(style===1)[-.6,.6].forEach(x=>mk(new T.SphereGeometry(.24,10,8),hair,x,2.12,-.05));          // twin buns
  if(style===2){mk(new T.CylinderGeometry(.66,.68,.26,18),shirt,0,2.1,0);mk(new T.CylinderGeometry(.4,.4,.06,14),shirt,0,2,.62).scale.set(1,1,.8)}   // cap
  if(style===3)mk(new T.SphereGeometry(.26,10,8),hair,0,1.75,-.72).scale.set(1,1.5,1);            // ponytail
  if(style===4)mk(new T.BoxGeometry(.56,.6,.26),'#e8563f',0,.8,-.42);                              // backpack
  g.userData.limbs=L;scene.add(g);return g}
const swing=(g,ph,a)=>{const L=g.userData.limbs,s=Math.sin(ph)*a;L[0].rotation.x=s;L[1].rotation.x=-s;L[2].rotation.x=-s;L[3].rotation.x=s};
const hero=person('#ff8a1f','#3a2a20','#3b4a5a',4);(function(){const d=new T.Mesh(new T.ConeGeometry(.22,.4,10),new T.MeshBasicMaterial({color:'#ff8a1f'}));d.rotation.x=Math.PI;d.position.y=2.75;hero.add(d);hero.position.set(me.x,0,me.z);hero.rotation.y=Math.PI})();
/* tour guide: walks a few steps ahead of you along the route, then stands by the stop */
const guide=person('#1c5bb0','#2b2320','#3b4a5a',2);(function(){const p=new T.Mesh(new T.CylinderGeometry(.04,.04,2.3,6),M('#e9ecee'));p.position.set(.62,1.75,.1);guide.add(p);
  const sh=new T.Shape();sh.moveTo(0,0);sh.lineTo(1,-.3);sh.lineTo(0,-.6);const f=new T.Mesh(new T.ShapeGeometry(sh),new T.MeshBasicMaterial({color:'#ff8a1f',side:T.DoubleSide}));f.position.set(.64,2.85,.1);guide.add(f);guide.visible=false})();
const gd={x:0,z:0,face:0,ph:0};
/* pineapple cat mascot: trots beside the guide during a tour */
const cat=new T.Group(),ct={x:0,z:0,face:0,ph:0};(function(){const W_='#ffffff',OR='#f5b62b',PK='#f8b8c0',BK=new T.MeshBasicMaterial({color:'#1d1d1f'}),
  mk=(geo,m,x,y,z,sx=1,sy=1,sz=1)=>{const o=new T.Mesh(geo,typeof m==='string'?M(m):m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.castShadow=true;cat.add(o);return o},S=(r,a=16,b=12)=>new T.SphereGeometry(r,a,b);
  mk(S(.42),W_,0,.58,0,1,1.12,.9);[[-.2,.12],[.2,.12],[-.2,-.14],[.2,-.14]].forEach(p=>mk(S(.15,10,8),W_,p[0],.14,p[1],1,.9,1.15));
  mk(S(.2,10,8),OR,.3,.62,.08,.6,1,1);mk(S(.2,10,8),OR,.26,.36,-.16,.6,.9,1);mk(S(.16,10,8),OR,-.34,.78,.02,.5,.8,.9);
  const arm=mk(S(.13,10,8),W_,-.42,.86,.12,1,1.5,1);arm.rotation.z=.9;
  mk(S(.64,22,16),W_,0,1.42,0,1.12,.92,.96);
  const pt=mk(new T.SphereGeometry(.655,18,10,0,Math.PI*2,0,.82),OR,0,1.42,0,1.12,.92,.96);pt.rotation.set(.15,0,-.72);
  [-1,1].forEach(sd=>{const e=mk(new T.ConeGeometry(.2,.36,4),W_,sd*.46,1.98,0);e.rotation.set(0,Math.PI/4,-sd*.42);const i=mk(new T.ConeGeometry(.12,.24,4),PK,sd*.46,1.96,.07);i.rotation.set(0,Math.PI/4,-sd*.42);
    mk(S(.06,8,8),BK,sd*.2,1.5,.585,1,1.1,.5);mk(S(.17,12,8),PK,sd*.4,1.3,.5,1,.85,.35);
    [-.07,0,.07].forEach((dy,k)=>{const w=mk(new T.BoxGeometry(.16,.022,.02),BK,sd*.44,1.31+dy,.565);w.rotation.z=sd*(k-1)*.25})});
  mk(S(.1,10,8),OR,0,1.36,.61,1.5,.7,.6);mk(S(.045,8,6),BK,0,1.4,.66,1,.6,.5);mk(S(.055,8,6),'#f08a98',0,1.27,.6,1,1.1,.5);
  mk(S(.27,14,10),'#f7c531',0,2.06,.02,1,.85,1);[[0,0],[.1,0],[-.1,0],[0,.1],[0,-.1]].forEach((p,k)=>{const l=mk(new T.ConeGeometry(.07,k?.26:.36,5),'#3f9a3f',p[0],2.36-(k?.04:0),p[1]+.02);l.rotation.set(p[1]*5,0,-p[0]*5)});
  const col=mk(new T.TorusGeometry(.3,.06,8,20),'#55a84a',0,1,0);col.rotation.x=Math.PI/2;
  const md=mk(new T.CylinderGeometry(.16,.16,.04,18),'#f4f4f0',0,.82,.39);md.rotation.x=Math.PI/2;const mb=mk(new T.CylinderGeometry(.11,.11,.05,5),'#1f4a8f',0,.82,.4);mb.rotation.x=Math.PI/2;
  [[.3,.35,-.36,.11],[.44,.42,-.5,.1],[.54,.56,-.56,.1]].forEach(p=>mk(S(p[3],8,8),W_,p[0],p[1],p[2]));mk(S(.11,8,8),OR,.58,.72,-.56);
  (()=>{const p=new T.Mesh(new T.CylinderGeometry(.045,.045,2.6,6),M('#e9ecee'));p.position.set(1.05,1.9,.1);cat.add(p);const sh=new T.Shape();sh.moveTo(0,0);sh.lineTo(1.1,-.33);sh.lineTo(0,-.66);const f=new T.Mesh(new T.ShapeGeometry(sh),new T.MeshBasicMaterial({color:'#ff8a1f',side:T.DoubleSide}));f.position.set(1.08,3.15,.1);cat.add(f)})();
  cat.scale.setScalar(.95);cat.visible=false;scene.add(cat)})();
function guideStep(dt){const on=routeOn&&walk;guide.visible=false;cat.visible=on;$('gtag').style.display=on&&$('gtag').lastChild.textContent&&(nav||performance.now()-gsayT<7000)?'block':'none';if(!on)return;let tx,tz;
  if(nav){let rem=5.5,px=me.x,pz=me.z;tx=px;tz=pz;for(let i=nav.i;i<nav.path.length;i++){const q=nav.path[i],d=Math.hypot(q[0]-px,q[1]-pz);if(d>=rem){tx=px+(q[0]-px)*rem/d;tz=pz+(q[1]-pz)*rem/d;rem=0;break}rem-=d;px=q[0];pz=q[1];tx=px;tz=pz}}
  else{const s=cur&&SPOTS.find(s=>s.id===cur);if(s){const d=Math.hypot(s.x-me.x,s.z-me.z)||1,ux=(s.x-me.x)/d,uz=(s.z-me.z)/d;tx=me.x+ux*3.2-uz*2.6;tz=me.z+uz*3.2+ux*2.6}else{tx=gd.x;tz=gd.z}}
  if(blocked(tx,tz)){tx=me.x+Math.cos(me.yaw)*2.2;tz=me.z-Math.sin(me.yaw)*2.2;if(blocked(tx,tz)){tx=me.x-Math.cos(me.yaw)*2.2;tz=me.z+Math.sin(me.yaw)*2.2}}   // never stand in water or inside a wall
  const dx=tx-gd.x,dz=tz-gd.z,d=Math.hypot(dx,dz);if(d>40){gd.x=tx;gd.z=tz}else if(d>.15){const sp=Math.min(d,9*dt);gd.x+=dx/d*sp;gd.z+=dz/d*sp;gd.face=Math.atan2(dx,dz);gd.ph+=dt*9;swing(guide,gd.ph,.7)}
  else if(nav){gd.ph+=dt*9;swing(guide,gd.ph,.7)}else{swing(guide,0,0);gd.face=Math.atan2(me.x-gd.x,me.z-gd.z)}
  guide.position.set(gd.x,.05,gd.z);guide.rotation.y=gd.face;
  {const cx=gd.x,cz=gd.z,ex=cx-ct.x,ez=cz-ct.z,ed=Math.hypot(ex,ez);
    if(ed>40){ct.x=cx;ct.z=cz}else if(ed>.05){const sp=Math.min(ed,14*dt);ct.x+=ex/ed*sp;ct.z+=ez/ed*sp;ct.face=Math.atan2(ex,ez);ct.ph+=dt*12}else{ct.face=gd.face;if(nav)ct.ph+=dt*12;else ct.ph=0}
    cat.position.set(ct.x,.05+(still?0:Math.abs(Math.sin(ct.ph))*.16),ct.z);cat.rotation.y=ct.face}const w=stage.clientWidth,h=stage.clientHeight;v3.set(gd.x,3.3,gd.z).project(cam);
  {const gw=$('gtag').offsetWidth/2+8,gx=Math.max(gw,Math.min(w-gw,(v3.x*.5+.5)*w)),gy=Math.max(120,(-v3.y*.5+.5)*h);$('gtag').style.transform=`translate(${Math.round(gx)}px,${Math.round(gy)}px) translate(-50%,-100%)`}if(v3.z>1)$('gtag').style.display='none'}
let gsayT=0;function gsay(t){gsayT=performance.now();$('gtag').firstChild.textContent=UI[lang].guide;$('gtag').lastChild.textContent=t}
const npcs=[];(function(){const sh=['#4f9be0','#e8563f','#63b36b','#f2c744','#8a55c7','#ffffff','#2f8f8a','#ff8fb1'],hr=['#2b2320','#5a3a22','#1f1f24','#7a5230','#3a2a20'];
  [3,3,15,15,15,7,7,7,7,4,4,4,8,8,8,5,6,6,9,10,11,13,13,12,16,16,15,3,8,4].forEach((ri,i)=>{const r=R[ri],L=[0];for(let k=1;k<r.pts.length;k++)L.push(L[k-1]+Math.hypot(r.pts[k][0]-r.pts[k-1][0],r.pts[k][1]-r.pts[k-1][1]));
    npcs.push({g:person(sh[i%8],hr[i%5],i%3?'#3b4a5a':'#7a6a58',i%5),pts:r.pts,L,t:(i*.173+.08)%1,dir:i%2?1:-1,sp:(1.5+i%3*.35)/L[L.length-1],off:(r.car?r.w/2+1.1:r.w*.27)*(i%2?1:-1),ph:i})})})();   // on roads people keep to the sidewalk strip
function moveNpcs(dt){npcs.forEach(m=>{m.t+=m.dir*m.sp*dt;if(m.t>1){m.t=1;m.dir=-1}if(m.t<0){m.t=0;m.dir=1}const d=m.t*m.L[m.L.length-1];let i=1;while(i<m.L.length-1&&m.L[i]<d)i++;
    const a=m.pts[i-1],b=m.pts[i],f=(d-m.L[i-1])/(m.L[i]-m.L[i-1]),ang=Math.atan2(b[1]-a[1],b[0]-a[0]);
    m.g.position.set(a[0]+(b[0]-a[0])*f+Math.sin(ang)*m.off,.05,a[1]+(b[1]-a[1])*f-Math.cos(ang)*m.off);m.g.rotation.y=Math.atan2((b[0]-a[0])*m.dir,(b[1]-a[1])*m.dir);m.ph+=dt*7;swing(m.g,m.ph,.55)})}
(function(){const P=[];for(let py=420;py<955;py+=34){if((py>842&&py<912)||(py>530&&py<626)||(py>782&&py<824))continue;[-1,1].forEach(sd=>P.push(W(1280+sd*11.5,py)))}
for(let px=880;px<1260;px+=44)P.push(W(px,(px>1125?796:px>1085?784:772)-9));for(let px=860;px<1440;px+=52)P.push(W(px,392+9));
  const pole=new T.InstancedMesh(new T.CylinderGeometry(.08,.1,2.8,6),M('#3b4a5a'),P.length),bulb=new T.InstancedMesh(new T.SphereGeometry(.26,8,6),new T.MeshBasicMaterial({color:'#ffd766'}),P.length),o=new T.Object3D();
  P.forEach((p,i)=>{o.position.set(p[0],1.4,p[1]);o.updateMatrix();pole.setMatrixAt(i,o.matrix);o.position.y=2.95;o.updateMatrix();bulb.setMatrixAt(i,o.matrix)});pole.castShadow=true;scene.add(pole,bulb)})();

/* ---------- route ribbon ---------- */
const routeGroup=new T.Group();routeGroup.visible=false;scene.add(routeGroup);
(function(){const pts=ROUTE_PATH.map(p=>W(p[0],p[1]));const m=new T.MeshBasicMaterial({color:C('#ff9a1f')});const tmp=[];
  for(let i=0;i<pts.length-1;i++){const a=pts[i],b=pts[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]);for(let t=0;t<L;t+=1.5)tmp.push([a[0]+(b[0]-a[0])*t/L,a[1]+(b[1]-a[1])*t/L])}
  const im=new T.InstancedMesh(new T.CylinderGeometry(.5,.5,.16,10),m,tmp.length);const o=new T.Object3D();tmp.forEach((p,i)=>{o.position.set(p[0],.32,p[1]);o.updateMatrix();im.setMatrixAt(i,o.matrix)});routeGroup.add(im)})();
const ring=new T.Mesh(new T.RingGeometry(1,1.12,48),new T.MeshBasicMaterial({color:C('#ff9a1f'),transparent:true,opacity:.9,side:T.DoubleSide}));ring.rotation.x=-Math.PI/2;ring.position.y=.3;ring.visible=false;scene.add(ring);
