/* ---------- three setup ---------- */
const fail=m=>{const f=document.getElementById('fail');f.style.display='grid';f.textContent=m};
if(!window.THREE){fail(UI.zh.fail+' / '+UI.en.fail);throw new Error('three missing')}
const T=THREE,stage=document.getElementById('stage');
let renderer;
try{renderer=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance',logarithmicDepthBuffer:true})}catch(e){fail(UI.zh.fail+' / '+UI.en.fail);throw e}
renderer.setPixelRatio(Math.min(devicePixelRatio||1,innerWidth<720?1.6:2));
const C=c=>new T.Color(c);
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
stage.appendChild(renderer.domElement);
const scene=new T.Scene();scene.background=C('#9ddb84');scene.fog=new T.Fog('#d4f0d0',1000,2100);
const cam=new T.PerspectiveCamera(32,1,1,3000);
scene.add(new T.HemisphereLight('#ffffff','#d6eec0',.84));
const sun=new T.DirectionalLight('#fff6e4',.46);sun.position.set(-150,240,125);sun.castShadow=true;
sun.shadow.mapSize.set(innerWidth<720?2048:4096,innerWidth<720?2048:4096);Object.assign(sun.shadow.camera,{left:-310,right:310,top:270,bottom:-270,near:10,far:800});sun.shadow.bias=-.0006;scene.add(sun);

const K=1.8,W=(px,py)=>[(px-1210)/5*K,(py-590)/5*K];
const mats={};const M=c=>mats[c]||(mats[c]=new T.MeshLambertMaterial({color:c}));
function box(w,h,d,c,x=0,y=0,z=0,parent){const m=new T.Mesh(new T.BoxGeometry(w,h,d),typeof c==='string'?M(c):c);m.position.set(x,y+h/2,z);m.castShadow=m.receiveShadow=true;parent&&parent.add(m);return m}
function cyl(r1,r2,h,c,x,y,z,parent,seg=20){const m=new T.Mesh(new T.CylinderGeometry(r1,r2,h,seg),M(c));m.position.set(x,y+h/2,z);m.castShadow=m.receiveShadow=true;parent&&parent.add(m);return m}
function gable(w,h,d,c,x,y,z,parent,ry=0){const s=new T.Shape();s.moveTo(-w/2,0);s.lineTo(w/2,0);s.lineTo(0,h);s.closePath();
  const g=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false});g.translate(0,0,-d/2);const m=new T.Mesh(g,M(c));m.position.set(x,y,z);m.rotation.y=ry;m.castShadow=true;parent&&parent.add(m);return m}
function pyr(w,h,d,c,x,y,z,parent){const m=new T.Mesh(new T.ConeGeometry(.7071,1,4),M(c));m.rotation.y=Math.PI/4;m.scale.set(w,h,d);m.position.set(x,y+h/2,z);m.castShadow=true;parent&&parent.add(m);return m}
const mat=c=>typeof c==='string'?M(c):c,suv=g=>g,bgeo=(w,h,d)=>new T.BoxGeometry(w,h,d),TILE=4;
/* a block with dark window bands per floor */
function block(w,h,d,c,x,y,z,parent,floors,glass='#4f6570'){box(w,h,d,c,x,y,z,parent);const fh=h/floors;
  for(let i=0;i<floors;i++){const b=new T.Mesh(bgeo(w+.12,fh*.38,d+.12),M(glass));b.position.set(x,y+fh*(i+.55),z);parent.add(b)}}
function flat(pts,c,y,recv=true){const s=new T.Shape();pts.forEach((p,i)=>i?s.lineTo(p[0],-p[1]):s.moveTo(p[0],-p[1]));const g=suv(new T.ShapeGeometry(s,24),()=>[1/TILE,1/TILE]);g.rotateX(-Math.PI/2);
  const m=new T.Mesh(g,typeof c==='string'?M(c):c);m.position.y=y;m.receiveShadow=recv;scene.add(m);return m}
function disc(r,c,x,y,z,parent=scene){const m=new T.Mesh(suv(new T.CircleGeometry(r,40),()=>[2*r/TILE,2*r/TILE]),mat(c));m.rotation.x=-Math.PI/2;m.position.set(x,y,z);m.receiveShadow=true;parent.add(m);return m}
function road(pp,w,c,y=.06){const pts=pp.map(p=>W(p[0],p[1]));for(let i=0;i<pts.length-1;i++){const a=pts[i],b=pts[i+1],dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz);
    const m=new T.Mesh(suv(new T.PlaneGeometry(L,w),()=>[L/TILE,w/TILE]),M(c));m.rotation.set(-Math.PI/2,0,Math.atan2(-dz,dx),'YXZ');m.rotation.set(-Math.PI/2,0,0);m.rotation.z=-Math.atan2(dz,dx);
    m.position.set((a[0]+b[0])/2,y,(a[1]+b[1])/2);m.receiveShadow=true;scene.add(m)}
  pts.forEach(p=>disc(w/2,c,p[0],y,p[1]));return pts}
