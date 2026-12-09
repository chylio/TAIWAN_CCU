/* sports fields */
function rectAt(px,py,w,d,c,y=.07,rot=0){const [x,z]=W(px,py);const m=new T.Mesh(suv(new T.PlaneGeometry(w*K,d*K),()=>[w*K/TILE,d*K/TILE]),mat(c));m.rotation.x=-Math.PI/2;m.rotation.z=rot;m.position.set(x,y,z);m.receiveShadow=true;scene.add(m);return m}
rectAt(900,440,17,10.5,'#d9c79a');rectAt(898,505,19,13,'#8fd67a');
const CTH=.2,crot=(dx,dz)=>[900+dx*Math.cos(CTH)+dz*Math.sin(CTH),690-dx*Math.sin(CTH)+dz*Math.cos(CTH)];
(function(){   // courts west of Jian Kang Rd, after the drone photo: tennis nearest Ji Ji Rd, basketball to the north-west, volleyball to the north-east, all blue, set at a slight angle among groves of trees, with a clay court and a small pavilion beside the tennis courts
  const mk=(dx,dz)=>{const q=crot(dx,dz),w=W(q[0],q[1]),g=new T.Group();g.position.set(w[0],.07,w[1]);g.rotation.y=CTH;scene.add(g);return g},
    pl=(g,w,d,c,x,z,y)=>{const m=new T.Mesh(new T.PlaneGeometry(w,d),M(c));m.rotation.x=-Math.PI/2;m.position.set(x,y,z);m.receiveShadow=true;g.add(m);return m},
    fr=(g,w,d,x,z)=>{pl(g,w,.08,'#ffffff',x,z-d/2,.03);pl(g,w,.08,'#ffffff',x,z+d/2,.03);pl(g,.08,d,'#ffffff',x-w/2,z,.03);pl(g,.08,d,'#ffffff',x+w/2,z,.03)},
    BLUE='#2f86d0',LB='#74bfe8',GRN='#46ad8a';
  let g=mk(-12,32);pl(g,30.5,12.6,GRN,0,0,0);[-9.8,0,9.8].forEach(x=>[-3,3].forEach(z=>{pl(g,9.2,5.2,LB,x,z,.01);pl(g,7.6,3.5,BLUE,x,z,.02);fr(g,7.6,3.5,x,z);fr(g,4.2,2.6,x,z);pl(g,4.2,.07,'#ffffff',x,z,.03);
    box(.06,.5,3.9,'#f4f4f0',x,.12,z,g);[-2,2].forEach(dz=>cyl(.06,.06,.75,'#5a6066',x,0,z+dz,g,6))}));
  [[-15.25,0,.1,12.6],[15.25,0,.1,12.6],[0,-6.3,30.5,.1],[0,6.3,30.5,.1]].forEach(q=>box(q[2],1.5,q[3],'#8fa59a',q[0],0,q[1],g).material=new T.MeshLambertMaterial({color:'#9fb5aa',transparent:true,opacity:.35}));
  g=mk(-24,-35);pl(g,18,10.6,GRN,0,0,0);[-5.8,0,5.8].forEach(x=>{pl(g,5,9.2,LB,x,0,.01);pl(g,4.3,8,BLUE,x,0,.02);fr(g,4.3,8,x,0);pl(g,4.3,.07,'#ffffff',x,0,.03);const r=new T.Mesh(new T.RingGeometry(.62,.7,20),M('#ffffff'));r.rotation.x=-Math.PI/2;r.position.set(x,.03,0);g.add(r);
    [-1,1].forEach(sd=>{pl(g,1.5,1.7,'#e8734f',x,sd*3.15,.025);cyl(.08,.08,2.3,'#5a6066',x,0,sd*4.4,g,6);box(1.2,.75,.08,'#ffffff',x,1.9,sd*4.15,g);box(.36,.05,.36,'#e8563f',x,2,sd*3.9,g)})});
  g=mk(34,-42);pl(g,10.4,15.6,GRN,0,0,0);[-2.5,2.5].forEach(x=>[-3.8,3.8].forEach(z=>{pl(g,4.4,7,LB,x,z,.01);pl(g,3.3,6,BLUE,x,z,.02);fr(g,3.3,6,x,z);box(3.7,.1,.05,'#f4f4f0',x,1.05,z,g);box(3.7,.6,.03,'#e9eef0',x,.5,z,g).material=new T.MeshLambertMaterial({color:'#ffffff',transparent:true,opacity:.45});[-1.85,1.85].forEach(dx=>cyl(.06,.06,1.2,'#5a6066',x+dx,0,z,g,6))}));
  g=mk(42,44);pl(g,6.6,4.6,'#d9743f',0,0,0);fr(g,5.6,3.6,0,0);pl(g,.07,3.6,'#ffffff',0,0,.03);
  g=mk(41,17);box(5.4,.14,2.6,'#c9ccce',0,1.9,0,g);[[-2.4,-1],[2.4,-1],[-2.4,1],[2.4,1]].forEach(p=>box(.16,1.9,.16,'#8d9499',p[0],0,p[1],g));box(4.6,.35,.5,'#b98a62',0,.2,.3,g);pl(g,6.4,3.6,'#d9d3c7',0,0,0)})();
(function(){const [x,z]=W(1070,702);const g=new T.Group();g.position.set(x,.07,z);g.rotation.y=-Math.PI/2+.26;scene.add(g);const el=(sx,sz,c,y)=>{const m=new T.Mesh(new T.CircleGeometry(1,48),M(c));m.rotation.x=-Math.PI/2;m.scale.set(sx,sz,1);m.position.y=y;m.receiveShadow=true;g.add(m)};
  el(16,9,'#3f9ad0',0);el(15.2,8.3,'#d9684e',.01);[14.4,13.6,12.8].forEach((r,i)=>{el(r,r-6.9,'#f6f6f2',.02+i*.02);el(r-.1,r-7,'#d9684e',.03+i*.02)});el(11.8,5,'#6fc35a',.09);
  [[0,0,.1,9.6],[0,0,23,.1]].forEach(q=>{const m=new T.Mesh(new T.PlaneGeometry(q[2],q[3]),M('#ffffff'));m.rotation.x=-Math.PI/2;m.position.set(q[0],.11,q[1]);g.add(m)});
  for(let i=0;i<4;i++)box(15,.5+i*.5,1.1,i%2?'#4fae72':'#45a067',0,0,10.2+i*1.1,g);box(15.4,.2,5,'#d9603c',0,3.6,12,g);[-7,-2.3,2.3,7].forEach(px=>cyl(.1,.1,3.6,'#e9ecee',px,0,14.2,g,6));box(4,2.6,3,'#c06a55',10.5,0,12,g);box(4,2.6,3,'#c06a55',-10.5,0,12,g);
  [[-15,-8.5],[15,-8.5],[-15,8.5],[15,8.5]].forEach(p=>{cyl(.12,.16,9,'#cfd3d6',p[0],0,p[1],g,6);box(1.4,.6,.3,'#f3f3ee',p[0],9,p[1],g)})})();


(function(){const [x,z]=W(802,640),R=21,g=new T.Group();g.position.set(x,.07,z);scene.add(g);   // baseball field, after the drone photo: beyond the trees west of the courts, home plate in the north-east corner and the outfield fanning out to the south-west
  const sec=(r0,r1,c,y,a0=Math.PI,al=Math.PI/2)=>{const m=new T.Mesh(r0?new T.RingGeometry(r0,r1,40,1,a0,al):new T.CircleGeometry(r1,40,a0,al),M(c));m.rotation.x=-Math.PI/2;m.position.y=y;m.receiveShadow=true;g.add(m)},
    pl=(w,d,c,px,pz,y,ry=0)=>{const m=new T.Mesh(new T.PlaneGeometry(w,d),M(c));m.rotation.x=-Math.PI/2;m.rotation.z=ry;m.position.set(px,y,pz);g.add(m)};
  sec(0,R,'#6fb347',0);sec(R-1.3,R,'#cfa277',.01);sec(R-.16,R,'#2f6f3a',.02);sec(0,8.6,'#d98a5a',.015);pl(5.6,5.6,'#74ba4b',-3.6,3.6,.025);
  [[-.8,.8],[-6.4,.8],[-6.4,6.4],[-.8,6.4]].forEach((p,i)=>pl(i?.5:.6,i?.5:.6,'#ffffff',p[0],p[1],.04,i?0:Math.PI/4));{const m=new T.Mesh(new T.CircleGeometry(.8,16),M('#d98a5a'));m.rotation.x=-Math.PI/2;m.position.set(-3.6,.035,3.6);g.add(m)}
  pl(R-.8,.09,'#ffffff',-(R-.8)/2-.8,.8,.03);pl(.09,R-.8,'#ffffff',-.8,(R-.8)/2+.8,.03);sec(0,1.7,'#d98a5a',.03,0,Math.PI*2);
  [[-7,-1.2,0],[-1.2+2.4,7,Math.PI/2]].forEach(q=>{const d=box(4.6,1.1,1.2,'#8f9aa3',q[0],0,q[1],g);d.rotation.y=q[2];const r=box(5,.12,1.6,'#5f7d92',q[0],1.1,q[1],g);r.rotation.y=q[2]});
  for(let k=0;k<9;k++){const a=Math.PI+(k+.5)/9*Math.PI/2;cyl(.05,.05,1.6,'#5a6066',Math.cos(a)*R,0,-Math.sin(a)*R,g,5)}})();

