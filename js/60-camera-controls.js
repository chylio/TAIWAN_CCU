/* ---------- camera ---------- */
const HOME={x:innerWidth<720?-8:-6,z:innerWidth<720?14:6,dist:innerWidth<720?640:420,az:.3,pol:.84};
const view={...HOME},goal={...HOME};let off={x:0,y:0},offGoal={x:0,y:0};
const clampV=v=>{v.dist=Math.max(60,Math.min(980,v.dist));v.pol=Math.max(.35,Math.min(1.5,v.pol));v.x=Math.max(-232,Math.min(232,v.x));v.z=Math.max(-193,Math.min(180,v.z))};
function applyCam(){const s=Math.sin(view.pol),w=stage.clientWidth,h=stage.clientHeight;cam.position.set(view.x+view.dist*s*Math.sin(view.az),view.dist*Math.cos(view.pol),view.z+view.dist*s*Math.cos(view.az));cam.lookAt(view.x,0,view.z);
  cam.setViewOffset(w,h,off.x,off.y,w,h)}
function resize(){const w=stage.clientWidth,h=stage.clientHeight;renderer.setSize(w,h,false);cam.aspect=w/h;cam.fov=walk?(w<720?56:46):(w<720?40:32);cam.near=walk?1:10;cam.far=2600;cam.updateProjectionMatrix();setOffsets()}
function setOffsets(){const open=document.getElementById('card').classList.contains('open');const mobile=innerWidth<=720;offGoal=open?(mobile?{x:0,y:stage.clientHeight*.2}:{x:198,y:0}):{x:0,y:0}}
addEventListener('resize',resize);

/* pointer controls: drag pans, right/shift drag rotates, wheel and pinch zoom */
const el=renderer.domElement,ptrs=new Map();let moved=0,pinch=null,userTouched=false;
el.addEventListener('contextmenu',e=>e.preventDefault());
el.addEventListener('pointerdown',e=>{el.setPointerCapture(e.pointerId);ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY,b:e.button,sh:e.shiftKey});moved=0;
  if(ptrs.size===2){const [a,b]=[...ptrs.values()];pinch={d:Math.hypot(a.x-b.x,a.y-b.y),a:Math.atan2(b.y-a.y,b.x-a.x)}}});
el.addEventListener('pointermove',e=>{const p=ptrs.get(e.pointerId);if(!p){hover(e);return}
  const dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;moved+=Math.abs(dx)+Math.abs(dy);userTouched=true;
  if(walk){if(ptrs.size===2&&pinch){const [a,b]=[...ptrs.values()],d=Math.hypot(a.x-b.x,a.y-b.y);me.dist=Math.max(8,Math.min(45,me.dist*pinch.d/d));pinch.d=d;return}me.tDrag=performance.now();me.shot=null;me.yaw-=dx*.0045;me.pitch=Math.max(.08,Math.min(1.15,me.pitch+dy*.0025));return}
  if(ptrs.size===2){const [a,b]=[...ptrs.values()];const d=Math.hypot(a.x-b.x,a.y-b.y),an=Math.atan2(b.y-a.y,b.x-a.x);goal.dist*=pinch.d/d;goal.az-=an-pinch.a;pinch={d,a:an}}
  else if(p.b===2||p.sh){goal.az-=dx*.006;goal.pol-=dy*.004}
  else{const k=goal.dist*.00125*(innerWidth<720?1.5:1),c=Math.cos(goal.az),s=Math.sin(goal.az);goal.x-=(dx*c+dy*s/Math.cos(goal.pol)*.8)*k;goal.z-=(-dx*s+dy*c/Math.cos(goal.pol)*.8)*k}
  clampV(goal);view.x=goal.x;view.z=goal.z;view.az=goal.az;view.pol=goal.pol});
let lastTap={t:0,x:0,y:0};const zoomAt=e=>{const r=el.getBoundingClientRect();v2.set(((e.clientX-r.left)/r.width)*2-1,-((e.clientY-r.top)/r.height)*2+1);ray.setFromCamera(v2,cam);const p=ray.ray.intersectPlane(groundP,new T.Vector3());if(p){goal.x+=(p.x-goal.x)*.6;goal.z+=(p.z-goal.z)*.6}goal.dist*=.55;clampV(goal);userTouched=true};
const up=e=>{const p=ptrs.get(e.pointerId);ptrs.delete(e.pointerId);if(ptrs.size<2)pinch=null;if(p&&moved<6&&p.b===0){const n=performance.now();if(!walk&&e.pointerType!=='mouse'&&n-lastTap.t<330&&Math.hypot(e.clientX-lastTap.x,e.clientY-lastTap.y)<36){lastTap.t=0;closeCard();zoomAt(e)}else{lastTap={t:n,x:e.clientX,y:e.clientY};clickAt(e)}}};el.addEventListener('dblclick',e=>{if(!walk)zoomAt(e)});
el.addEventListener('pointerup',up);el.addEventListener('pointercancel',e=>{ptrs.delete(e.pointerId);pinch=null});
el.addEventListener('wheel',e=>{e.preventDefault();if(walk){me.dist=Math.max(8,Math.min(45,me.dist*Math.exp(e.deltaY*.0012)));return}goal.dist*=Math.exp(e.deltaY*.0012);clampV(goal);userTouched=true},{passive:false});
const ray=new T.Raycaster(),v2=new T.Vector2();
function spotAt(e){const r=el.getBoundingClientRect();v2.set(((e.clientX-r.left)/r.width)*2-1,-((e.clientY-r.top)/r.height)*2+1);ray.setFromCamera(v2,cam);const hit=ray.intersectObjects(pick,true)[0];if(!hit)return null;let o=hit.object;while(o&&!o.userData.spot)o=o.parent;return o?o.userData.spot:null}
const groundP=new T.Plane(new T.Vector3(0,1,0),0);
function clickAt(e){const id=spotAt(e);closeList();closeTours();if(id){walk?travel(id):openSpot(id,false);return}
  if(walk){const p=ray.ray.intersectPlane(groundP,new T.Vector3());if(p&&Math.hypot(p.x-me.x,p.z-me.z)<540){closeCard();goTo(p.x,p.z)}}}
let hv=0;function hover(e){if(e.pointerType!=='mouse')return;const n=performance.now();if(n-hv<60)return;hv=n;el.style.cursor=spotAt(e)?'pointer':'grab'}
const bind=(id,f)=>document.getElementById(id).addEventListener('click',f);
bind('zin',()=>{if(walk){me.dist=Math.max(8,me.dist*.75);return}goal.dist*=.72;clampV(goal)});bind('zout',()=>{if(walk){me.dist=Math.min(45,me.dist*1.33);return}goal.dist*=1.38;clampV(goal)});bind('tilt',()=>{goal.pol=goal.pol<.6?.95:.36;clampV(goal)});
(function(){const dock=document.createElement('div');dock.id='dock';document.body.appendChild(dock);const mq=matchMedia('(max-width:720px)'),tools=document.querySelector('.tools'),ids=['btnWalk','btnGuide','btnRoute','btnList'],place=()=>{if(mq.matches)ids.forEach(i=>dock.appendChild(document.getElementById(i)));else ids.slice().reverse().forEach(i=>tools.insertBefore(document.getElementById(i),tools.firstChild))};place();mq.addEventListener?mq.addEventListener('change',place):mq.addListener(place)})();bind('rl',()=>goal.az-=Math.PI/6);bind('rr',()=>goal.az+=Math.PI/6);
bind('home',()=>{closeCard();Object.assign(goal,HOME,{az:HOME.az+Math.round((view.az-HOME.az)/(2*Math.PI))*2*Math.PI})});
