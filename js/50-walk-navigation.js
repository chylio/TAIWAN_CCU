/* ---------- walk mode: solids, player ---------- */
const inPolyG=(p,P)=>{let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],b=P[j];if((a[1]>p[1])!==(b[1]>p[1])&&p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0])c=!c}return c};
const solids=[];scene.updateMatrixWorld(true);
(function(){const b3=new T.Box3();[...pick,...bgGroups].forEach(g=>{if(g.userData.spot==='lake'&&g!==fountain)return;g.traverse(o=>{if(!o.isMesh||o.userData.noSolid)return;const ty=o.geometry.type;if(ty==='CircleGeometry'||ty==='PlaneGeometry')return;
    b3.setFromObject(o);if(b3.min.y>1.6||b3.max.y<.7)return;solids.push([b3.min.x,b3.max.x,b3.min.z,b3.max.z,g.userData.spot||'',b3.max.y])})})})();
/* everything else that stands on the ground is solid too: monuments, statues, kiosks, signs, planters, parked cars, hedges, tree trunks.
   Left out: flat things, things overhead, thin poles (under half a unit across) and very large ground pieces. */
const SOLID0=solids.length;   // solids before this index come from the buildings
(function(){const roots=new Set([...pick,...bgGroups]),b3=new T.Box3();scene.children.forEach(ch=>{if(roots.has(ch)||ch.userData.noSolid)return;ch.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||o.userData.noSolid||!o.visible)return;const ty=o.geometry.type;if(ty==='CircleGeometry'||ty==='PlaneGeometry'||ty==='ShapeGeometry'||ty==='RingGeometry')return;
    b3.setFromObject(o);const dx=b3.max.x-b3.min.x,dz=b3.max.z-b3.min.z;if(b3.min.y>1.6||b3.max.y<.7||dx>40||dz>40||(dx<.5&&dz<.5))return;solids.push([b3.min.x,b3.max.x,b3.min.z,b3.max.z,'',Math.min(b3.max.y,2.4)])})});
  TREES.forEach(t=>solids.push([t.x-.3,t.x+.3,t.z-.3,t.z+.3,'',1.5]));
  // nothing added here may stand in a road or path: drop any of these that would stop someone walking along one
  const rp=[];R.forEach(r=>{const P=r.pts;for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],ax=a.x??a[0],az=a.z??a[1],bx=b.x??b[0],bz=b.z??b[1],L=Math.hypot(bx-ax,bz-az)||1;for(let s=0;s<=L;s+=.8)rp.push([ax+(bx-ax)*s/L,az+(bz-az)*s/L])}});
  const m=.95;for(let i=solids.length-1;i>=SOLID0;i--){const q=solids[i];if(rp.some(p=>p[0]>q[0]-m&&p[0]<q[1]+m&&p[1]>q[2]-m&&p[1]<q[3]+m))solids.splice(i,1)}})();
/* is the straight line from the player to a spot blocked by another building? (keeps far labels from showing through walls) */
function hiddenBy(s){const ax=me.x,az=me.z,dx=s.x-ax,dz=s.z-az;for(let i=0;i<solids.length;i++){const b=solids[i];if(b[4]===s.id||b[5]<2.5)continue;let t0=0,t1=.92;
    if(Math.abs(dx)<1e-6){if(ax<b[0]||ax>b[1])continue}else{let a=(b[0]-ax)/dx,c=(b[1]-ax)/dx;if(a>c){const q=a;a=c;c=q}t0=Math.max(t0,a);t1=Math.min(t1,c);if(t0>t1)continue}
    if(Math.abs(dz)<1e-6){if(az<b[2]||az>b[3])continue}else{let a=(b[2]-az)/dz,c=(b[3]-az)/dz;if(a>c){const q=a;a=c;c=q}t0=Math.max(t0,a);t1=Math.min(t1,c);if(t0>t1)continue}
    return true}return false}
let occT=0;const occ={};
(function(){const c=W(1360,578);solids.push([c[0]+9.2,c[0]+10.9,c[1]-2.9,c[1]+2.9,'',5])})();
const EYE=1.15,RAD=.45;
const blocked=(x,z)=>{if(Math.abs(x)>430||Math.abs(z)>390)return true;if(inPolyG([x,z],LAKE1)||inPolyG([x,z],LAKE2))return true;
  for(let i=0;i<solids.length;i++){const b=solids[i];if(x>b[0]-RAD&&x<b[1]+RAD&&z>b[2]-RAD&&z<b[3]+RAD)return true}return false};
const me={x:W(1280,990)[0],z:W(1280,990)[1],yaw:0,pitch:.5,bob:0,dist:17,face:Math.PI};let walk=false;
const keys={},joy={x:0,y:0};
function frontOf(s){if(s.stand){const p=W(s.stand[0],s.stand[1]),q=W(s.look[0],s.look[1]);return{x:p[0],z:p[1],yaw:Math.atan2(p[0]-q[0],p[1]-q[1])}}   // spots with their own viewpoint (the lake: on the bank, looking at the road bridge)
  const r=groups[s.id].rotation.y;let fx=Math.sin(r),fz=Math.cos(r);if(s.id==='gate'){fx=0;fz=1}if(s.id==='lake'){fx=-.2;fz=-1}if(s.id==='gym'){fx=-1;fz=.15}if(s.id==='fount'){fx=0;fz=1}const dmin=s.id==='act'?13:0;   // Activity Center: stand out on the forecourt, clear of the entrance canopy
  let d=s.id==='gate'?7:4;for(let i=0;i<60&&blocked(s.x+fx*d,s.z+fz*d);i++)d+=1;d+=4.5;d=Math.max(d,dmin);for(let i=0;i<20&&blocked(s.x+fx*d,s.z+fz*d);i++)d+=1;return{x:s.x+fx*d,z:s.z+fz*d,yaw:Math.atan2(fx,fz)}}
function teleport(s){const f=frontOf(s);me.x=f.x;me.z=f.z;me.yaw=f.yaw;me.pitch=.3;me.shot=s.shot||null;me.tDrag=0;me.face=s.look?f.yaw+Math.PI:Math.atan2(s.x-me.x,s.z-me.z);me.dist=Math.max(me.dist,17)}
/* walking network: every campus road, path and plaza link, sampled into nodes; used for click-to-walk and tours */
const NAV=[],ADJ=[];
(function(){const own=[],add=(pts,id)=>{let prev=-1;for(let i=0;i<pts.length-1;i++){const a=pts[i],b=pts[i+1],n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/4));
      for(let k=i?1:0;k<=n;k++){NAV.push([a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n]);ADJ.push([]);own.push(id);const j=NAV.length-1;if(prev>=0){ADJ[j].push(prev);ADJ[prev].push(j)}prev=j}}};
  R.forEach((r,i)=>{if(i>1)add(i===3?r.pts.map(p=>[p[0]+1.7,p[1]]):r.pts,i)});
  [[[1280,618],[1308,606],[1319,578],[1308,550],[1280,538]],[[1280,618],[1252,606],[1241,578],[1252,550],[1280,538]],[[1319,578],[1381,578],[1383,565],[1398,565]],[[1400,578],[1426,578]],[[1241,580],[1240,598],[1217,600],[1208,584],[1198,581]],[[1398,516],[1414,516]],
   [[1252,550],[1256,553]],[[1252,606],[1256,603]]].forEach((p,i)=>add(p.map(q=>W(q[0],q[1])),100+i));
  for(let i=0;i<NAV.length;i++)for(let j=i+1;j<NAV.length;j++)if(own[i]!==own[j]&&Math.hypot(NAV[i][0]-NAV[j][0],NAV[i][1]-NAV[j][1])<3.4){ADJ[i].push(j);ADJ[j].push(i)}})();
function pathTo(ax,az,bx,bz){if(Math.hypot(bx-ax,bz-az)<14)return[[bx,bz]];const near=(x,z)=>{let b=0,bd=1e9;for(let i=0;i<NAV.length;i++){const d=(NAV[i][0]-x)**2+(NAV[i][1]-z)**2;if(d<bd){bd=d;b=i}}return b};
  const s=near(ax,az),t=near(bx,bz),N=NAV.length,D=new Float32Array(N).fill(1e9),P=new Int32Array(N).fill(-1),U=new Uint8Array(N);D[s]=0;
  for(;;){let u=-1,m=1e9;for(let i=0;i<N;i++)if(!U[i]&&D[i]<m){m=D[i];u=i}if(u<0||u===t)break;U[u]=1;for(const v of ADJ[u]){const d=m+Math.hypot(NAV[u][0]-NAV[v][0],NAV[u][1]-NAV[v][1]);if(d<D[v]){D[v]=d;P[v]=u}}}
  const out=[[bx,bz]];if(D[t]<1e9)for(let u=t;u>=0;u=P[u])out.push(NAV[u]);return out.reverse()}
const pathDots=new T.InstancedMesh(new T.CylinderGeometry(.36,.36,.12,10),new T.MeshBasicMaterial({color:'#ff8a1f'}),800);pathDots.count=0;pathDots.frustumCulled=false;scene.add(pathDots);
const pin=new T.Group();(function(){const m=new T.MeshBasicMaterial({color:'#ff6a00'}),c=new T.Mesh(new T.ConeGeometry(.7,1.6,14),m);c.rotation.x=Math.PI;c.position.y=1.6;const b=new T.Mesh(new T.SphereGeometry(.75,14,10),m);b.position.y=2.7;pin.add(c,b);pin.visible=false;scene.add(pin)})();
let nav=null;
function goTo(x,z,cb){for(let i=0;i<30&&blocked(x,z);i++){const d=Math.hypot(me.x-x,me.z-z)||1;x+=(me.x-x)/d;z+=(me.z-z)/d}
  nav={path:pathTo(me.x,me.z,x,z),i:0,cb,still:0};const pts=[[me.x,me.z],...nav.path],o=new T.Object3D();let n=0;
  for(let i=0;i<pts.length-1;i++){const a=pts[i],b=pts[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]);for(let t=i?0:1.5;t<L&&n<800;t+=1.7){o.position.set(a[0]+(b[0]-a[0])*t/L,.22,a[1]+(b[1]-a[1])*t/L);o.updateMatrix();pathDots.setMatrixAt(n++,o.matrix)}}
  pathDots.count=n;pathDots.instanceMatrix.needsUpdate=true;pin.position.set(x,0,z);pin.visible=true;$('whint').classList.add('off')}
function stopNav(done){const n=nav;nav=null;pathDots.count=0;pin.visible=false;$('going').style.display='none';if(done&&n&&n.cb)n.cb()}
function faceSpot(s0){const s=s0.look?(q=>({x:q[0],z:q[1],h:s0.h}))(W(s0.look[0],s0.look[1])):s0;me.shot=s0.shot||null;me.face=Math.atan2(s.x-me.x,s.z-me.z);hero.rotation.y=me.face;me.dist=Math.max(17,Math.min(32,s.h*1.3+9));me.pitch=.24;me.tDrag=0;
  // stand the camera behind the visitor; if another building is in the way there, swing round to the nearest side that is clear so the stop is still in view
  const y0=Math.atan2(me.x-s.x,me.z-s.z),cp=Math.cos(me.pitch);let best=y0,bh=-1;for(const o of[0,.45,-.45,.85,-.85,1.2,-1.2]){const y=y0+o,h=camBlocked([me.x+Math.sin(y)*me.dist*cp,1.6+me.dist*Math.sin(me.pitch),me.z+Math.cos(y)*me.dist*cp]);if(h>bh+.02){bh=h;best=y}if(h>=1)break}me.yawT=best}   // camera pulls back behind the visitor far enough to take in the whole building
function travel(id){const s=SPOTS.find(s=>s.id===id),f=frontOf(s);closeCard();closeList();if(nav)stopNav(false);
  if(Math.hypot(f.x-me.x,f.z-me.z)<3||(!routeOn&&Math.hypot(s.x-me.x,s.z-me.z)<24)){faceSpot(s);openSpot(id,false);return}
  const ri=ROUTE.indexOf(id);$('goingT').textContent=routeOn&&ri>=0?UI[lang].nextStopGo(s[lang],ri+1,ROUTE.length):UI[lang].going(s[lang]);$('going').dataset.id=id;$('going').style.display='flex';
  if(routeOn&&ri>=0)gsay(UI[lang].follow(s[lang]));goTo(f.x,f.z,()=>{faceSpot(s);openSpot(id,false)})}
const visit=id=>walk?travel(id):openSpot(id);
function goFac(f){closeList();if(walk)goTo(f.x,f.z+.01);else{goal.x=f.x;goal.z=f.z;goal.dist=Math.min(goal.dist,120);clampV(goal)}}
function nearSpot(){let best=null,bs=1e9;const fx=-Math.sin(me.yaw),fz=-Math.cos(me.yaw);SPOTS.forEach(s=>{const d=Math.hypot(s.x-me.x,s.z-me.z);if(d>30||occ[s.id]||((s.x-me.x)*fx+(s.z-me.z)*fz)/(d+.001)<.25)return;const sc=d*(1.7-.7*((s.x-me.x)*fx+(s.z-me.z)*fz)/(d+.001));if(sc<bs){bs=sc;best=s}});return best}
/* how far along the line from the visitor to the camera is the first building in the way? 1 = nothing (2D slab test against the collision boxes, then a height check where the sight line enters the box) */
function camBlocked(c){let best=1;const dx=c[0]-me.x,dz=c[2]-me.z;for(let i=0;i<solids.length;i++){const b=solids[i];if(b[5]<2.2||b[1]-b[0]<2.2||b[3]-b[2]<2.2)continue;let t0=.06,t1=1;
    if(Math.abs(dx)<1e-6){if(me.x<b[0]||me.x>b[1])continue}else{let a=(b[0]-me.x)/dx,e=(b[1]-me.x)/dx;if(a>e){const q=a;a=e;e=q}t0=Math.max(t0,a);t1=Math.min(t1,e)}
    if(Math.abs(dz)<1e-6){if(me.z<b[2]||me.z>b[3])continue}else{let a=(b[2]-me.z)/dz,e=(b[3]-me.z)/dz;if(a>e){const q=a;a=e;e=q}t0=Math.max(t0,a);t1=Math.min(t1,e)}
    if(t0<t1&&t0<best&&b[5]+3.5>1.6+(c[1]-1.6)*t0)best=t0}return best}
/* hide tree crowns standing on the sight line and passers-by right in front of the lens; everything comes back as soon as it is out of the way */
const camHid=new Set(),ZERO=new T.Matrix4().makeScale(0,0,0);
function camClear(c){const dx=c[0]-me.x,dz=c[2]-me.z,L2=dx*dx+dz*dz||1,now=new Set();
  if(c){TREES.forEach((t,i)=>{const ex=t.x-me.x,ez=t.z-me.z;if(Math.abs(ex)>60||Math.abs(ez)>60)return;const u=(ex*dx+ez*dz)/L2;if(u<.04||u>1.08)return;const px=ex-dx*u,pz=ez-dz*u,r=t.r+1.1;if(px*px+pz*pz<r*r&&1.6+(c[1]-1.6)*u<t.top+1)now.add(i)})}
  let ch=new Set();now.forEach(i=>{if(!camHid.has(i)){const t=TREES[i];t.mesh.setMatrixAt(t.i,ZERO);ch.add(t.mesh);camHid.add(i)}});camHid.forEach(i=>{if(!now.has(i)){const t=TREES[i];t.mesh.setMatrixAt(t.i,t.m);ch.add(t.mesh);camHid.delete(i)}});ch.forEach(m=>m.instanceMatrix.needsUpdate=true);
  npcs.forEach(n=>{const q=n.g.position;n.g.visible=!(Math.hypot(q.x-c[0],q.z-c[2])<4.5&&c[1]<7)})}
function camRestore(){camHid.forEach(i=>{const t=TREES[i];t.mesh.setMatrixAt(t.i,t.m);t.mesh.instanceMatrix.needsUpdate=true});camHid.clear();npcs.forEach(n=>n.g.visible=true);me.arm=1;me.pb=0;me.shot=null;me.sc=null;if(cam.fov!==FOV0){cam.fov=FOV0;cam.updateProjectionMatrix()}}
const FOV0=cam.fov;
function walkStep(dt){const f=(keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?1:0)-joy.y,st=(keys.KeyD?1:0)-(keys.KeyA?1:0)+joy.x;
  me.yaw+=((keys.ArrowLeft?1:0)-(keys.ArrowRight?1:0))*1.9*dt;
  if(me.yawT!=null){if(ptrs.size||nav)me.yawT=null;else{let d=me.yawT-me.yaw;d=Math.atan2(Math.sin(d),Math.cos(d));me.yaw+=d*Math.min(1,dt*2.5);if(Math.abs(d)<.02)me.yawT=null}}   // turn to face the stop on arrival
  guideStep(dt);
  const l=Math.hypot(f,st);if(l>.05){if(nav)stopNav(false);const sp=(keys.ShiftLeft||keys.ShiftRight?12:6)*dt/Math.max(1,l),sn=Math.sin(me.yaw),cs=Math.cos(me.yaw);
    const dx=(-sn*f+cs*st)*sp,dz=(-cs*f-sn*st)*sp;if(!blocked(me.x+dx,me.z))me.x+=dx;if(!blocked(me.x,me.z+dz))me.z+=dz;me.bob+=dt*(keys.ShiftLeft||keys.ShiftRight?13:8.5);$('whint').classList.add('off');
    let da=Math.atan2(dx,dz)-me.face;da=Math.atan2(Math.sin(da),Math.cos(da));me.face+=da*Math.min(1,dt*12);swing(hero,me.bob,.7)}
  else if(nav){const p=nav.path[nav.i],ex=p[0]-me.x,ez=p[1]-me.z,d=Math.hypot(ex,ez),last=nav.i===nav.path.length-1;
    if(d<(last?.6:1.8)){if(last)stopNav(true);else nav.i++}
    else{const sp=Math.min(d,7*dt),dx=ex/d*sp,dz=ez/d*sp,ox=me.x,oz=me.z;if(!blocked(me.x+dx,me.z))me.x+=dx;if(!blocked(me.x,me.z+dz))me.z+=dz;
      nav.still=Math.hypot(me.x-ox,me.z-oz)<sp*.3?nav.still+dt:0;if(nav.still>.8){me.x=p[0];me.z=p[1];nav.still=0}   // something in the way: hop to the next point
      me.bob+=dt*9;let da=Math.atan2(dx,dz)-me.face;da=Math.atan2(Math.sin(da),Math.cos(da));me.face+=da*Math.min(1,dt*12);swing(hero,me.bob,.7);
      if(!ptrs.size){let dy=Math.atan2(-dx,-dz)-me.yaw;dy=Math.atan2(Math.sin(dy),Math.cos(dy));me.yaw+=dy*Math.min(1,dt*1.5)}}}
  else swing(hero,0,0);
  hero.position.set(me.x,.05,me.z);hero.rotation.y=me.face;
  const w=stage.clientWidth,h=stage.clientHeight;
  // follow camera: stays behind and above the visitor; a few seconds after a drag it eases back to the standard angle, it rises over any building that comes between it and the visitor, and trees or passers-by in the way are hidden
  me.pitch=Math.max(.08,Math.min(1.15,me.pitch));me.dist=Math.max(8,Math.min(45,me.dist));
  if(!ptrs.size&&performance.now()-(me.tDrag||0)>2600){const P0=cur?.24:.3;me.pitch+=(P0-me.pitch)*Math.min(1,dt*1.4);if(!cur&&me.dist<12)me.dist+=(14-me.dist)*Math.min(1,dt*1.2)}
  const place=(pt,ds)=>{const cp=Math.cos(pt);return[me.x+Math.sin(me.yaw)*ds*cp,1.6+ds*Math.sin(pt),me.z+Math.cos(me.yaw)*ds*cp]};
  // spring arm: if a building stands between the camera and the visitor, the camera comes in to just this side of it (and looks down more steeply the closer it gets) instead of staying behind or on top of the building
  if(me.arm==null){me.arm=1;me.pb=0}let pbW=0,hit=camBlocked(place(me.pitch,me.dist));
  if(hit<1)for(const p of[.3,.55,.8]){if(me.pitch+p>1.2)break;if(camBlocked(place(me.pitch+p,me.dist))>=1){pbW=p;hit=1;break}}   // first try looking over the obstacle from higher up; only if that fails come in closer
  if(hit<1)pbW=Math.min(.55,1.2-me.pitch);
  me.pb+=pbW>me.pb?(pbW-me.pb)*Math.min(1,dt*6):Math.max(pbW-me.pb,-dt*.35);const pt=Math.min(1.2,me.pitch+me.pb);
  const h2=hit<1?camBlocked(place(pt,me.dist)):1,want=h2<1?Math.max(5.5/me.dist,h2-1.6/me.dist):1;me.arm+=want<me.arm?(want-me.arm)*Math.min(1,dt*9):Math.min(want-me.arm,dt*.5);me.arm=Math.max(.12,Math.min(1,me.arm));
  const c=place(pt,Math.max(5.5,me.dist*me.arm));
  // a stop can have its own framed shot (the lake: eye level on the bank, lined up with the photo of the bridge); it holds until the visitor drags the view, walks on or closes the card
  if(me.shot&&(!cur||nav||l>.05))me.shot=null;
  if(me.shot){const a=W(me.shot.from[0],me.shot.from[1]),b=W(me.shot.to[0],me.shot.to[1]),k=Math.min(1,dt*2.2);if(!me.sc)me.sc={p:cam.position.clone(),t:new T.Vector3(me.x,1.6,me.z)};
    me.sc.p.lerp(v3.set(a[0],me.shot.from[2],a[1]),k);me.sc.t.lerp(v3.set(b[0],me.shot.to[2],b[1]),k);cam.position.copy(me.sc.p);cam.lookAt(me.sc.t);cam.fov+=(me.shot.fov-cam.fov)*k;cam.updateProjectionMatrix();camClear([cam.position.x,cam.position.y,cam.position.z])}
  else{me.sc=null;if(Math.abs(cam.fov-FOV0)>.05){cam.fov+=(FOV0-cam.fov)*Math.min(1,dt*3);cam.updateProjectionMatrix()}cam.position.set(c[0],c[1],c[2]);cam.lookAt(me.x,1.6,me.z);camClear(c)}
  cam.setViewOffset(w,h,off.x,off.y,w,h);
  v3.set(me.x,3.2,me.z).project(cam);$('metag').style.transform=`translate(${Math.round((v3.x*.5+.5)*w)}px,${Math.round((-v3.y*.5+.5)*h)}px) translate(-50%,-100%)`;
  const n=cur||nav?null:nearSpot();const nb=$('near');if(n){if(nb.dataset.id!==n.id+lang){nb.dataset.id=n.id+lang;nb.dataset.spot=n.id;nb.innerHTML=UI[lang].near(n[lang])+'<kbd>E</kbd>'}nb.style.display='block'}else nb.style.display='none'}
/* minimap: the university's own campus map with your position on it; click to enlarge */
const mm=document.getElementById('mm'),mx=mm.getContext('2d'),mapImg=new Image();let mapOK=false;mapImg.onload=()=>mapOK=true;mapImg.src=MAPIMG;
const MP=(x,z)=>[(x/K*5+1210-540),(z/K*5+590-80)];
function drawMM(){if(!mapOK)return;const big=mm.classList.contains('big');mx.drawImage(mapImg,0,0,1300,1020);const q=MP(me.x,me.z),k=big?1.3:4.2;mx.save();mx.translate(q[0],q[1]);
  mx.beginPath();mx.arc(0,0,11*k,0,7);mx.fillStyle='rgba(255,138,31,.25)';mx.fill();mx.rotate(-me.yaw);mx.beginPath();mx.moveTo(0,-13*k);mx.lineTo(8.5*k,9*k);mx.lineTo(0,4.5*k);mx.lineTo(-8.5*k,9*k);mx.closePath();mx.fillStyle='#ff6a00';mx.fill();mx.lineWidth=2.5*k;mx.strokeStyle='#fff';mx.stroke();mx.restore()}
mm.addEventListener('click',()=>mm.classList.toggle('big'));
