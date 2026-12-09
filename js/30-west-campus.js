/* ---------- west campus and sports facilities, following the campus map ---------- */
(function(){const xg=(px,py,r=0)=>{const [x,z]=W(px,py),g=new T.Group();g.position.set(x,0,z);g.rotation.y=r;scene.add(g);bgGroups.push(g);return g};
  const ball=(g,r,c,x,y,z,sy=1)=>{const m=new T.Mesh(new T.SphereGeometry(r,9,7),typeof c==='string'?M(c):c);m.position.set(x,y,z);m.scale.y=sy;m.castShadow=true;g.add(m);return m};
  const parked=()=>{};
  const post=(g,x,z,h,c='#e9ecee')=>cyl(.09,.09,h,c,x,0,z,g,6);
  // nursery: planting rows and a small greenhouse
  let g=xg(752,425);box(7.5,.12,15,'#b89468',0,0,0,g);for(let i=0;i<5;i++){box(6,.3,1.2,'#7a5a3a',0,.1,-6+i*2.2,g);for(let k=0;k<6;k++)ball(g,.42,k%2?'#5fb04e':'#3f8f48',-2.5+k,.55,-6+i*2.2)}
  box(5.5,1.5,2.6,'#dff1f4',0,.1,5.6,g);gable(5.5,1,2.6,'#c9e6ec',0,1.6,5.6,g,Math.PI/2);
  // animal psychology lab
  g=xg(797,415);block(3,4,11,'#e3d3b4',0,0,0,g,3);box(3.4,.3,11.4,'#b9b0a0',0,4,0,g);
  // environmental hygiene and safety centre: office block and round treatment tank
  g=xg(650,492);block(8,3.8,4.6,'#d5dde0',2.5,0,-3,g,3);box(8.4,.3,5,'#aab6bb',2.5,3.8,-3,g);cyl(3.4,3.4,1.5,'#3f7fc4',-2,0,2.5,g,28);
  const tw=new T.Mesh(new T.CircleGeometry(3.1,28),waterMat);tw.rotation.x=-Math.PI/2;tw.position.set(-2,1.52,2.5);g.add(tw);box(7.2,.2,.5,'#e9ecee',-2,1.6,2.5,g);cyl(.3,.3,2.2,'#e9ecee',-2,0,2.5,g,10);
  // landscape garden: paved circle, pond, flower ring and palms
  g=xg(786,562);disc(6,'#f1e3c8',0,.08,0,g);disc(2.4,waterMat,0,.11,0,g);const rim=new T.Mesh(new T.TorusGeometry(2.5,.22,8,28),M('#cfc8bb'));rim.rotation.x=Math.PI/2;rim.position.y=.22;g.add(rim);
  for(let i=0;i<14;i++){const a=i/14*6.283;ball(g,.45,['#ff8fb1','#f2c744','#e8563f','#b58bc9'][i%4],Math.cos(a)*4.3,.4,Math.sin(a)*4.3,.7)}
  [[-4.5,-4.5],[4.5,-4.5],[-4.5,4.5],[4.5,4.5],[0,-6.2],[0,6.2]].forEach(p=>{cyl(.16,.22,3.4,'#9a7a55',p[0],0,p[1],g,7);ball(g,1.5,'#4fa85a',p[0],3.7,p[1],.45)});
  // baseball: backstop, scooter and car parking
  g=xg(806,636,-Math.PI/4);box(6,3,.12,'#8fa3ad',0,0,0,g).material=new T.MeshLambertMaterial({color:'#8fa3ad',transparent:true,opacity:.55});[-3,3].forEach(dx=>cyl(.08,.08,3.2,'#5a6066',dx,0,0,g,6));rectAt(790,724,8,4.4,'#9aa1a7');
  // softball field: grass outfield and infield
  rectAt(900,442,15,10.5,'#93cf68',.08);(()=>{const c=W(884,458);const m=new T.Mesh(new T.CircleGeometry(6,20,0,Math.PI/2),M('#d9b98a'));m.rotation.x=-Math.PI/2;m.position.set(c[0],.09,c[1]);scene.add(m)})();
  g=xg(882,460,-.78);box(4.5,2.4,.12,'#8fa3ad',0,0,0,g);
  // golf practice: tee line, flags and tall net posts
  g=xg(898,505);[[-9,-3],[-3,-6],[3,-1],[8,-5],[-6,4],[2,5]].forEach((p,i)=>{post(g,p[0],p[1],1.8);box(.8,.45,.06,['#e8563f','#f2c744'][i%2],p[0]+.4,1.4,p[1],g);disc(.9,'#bfe6a0',p[0],.1,p[1],g)});
  box(1.6,.2,17,'#3f8a5a',12.2,0,0,g);box(2.6,.18,17.4,'#f1f3f4',12.2,2.5,0,g);for(let i=0;i<9;i++)post(g,13.3,-8.4+i*2.1,2.5);                       // long covered tee line along the east edge
  for(let i=0;i<8;i++){post(g,-13.2,-9+i*2.6,5.5,'#7f8a90');post(g,-13.2+i*3.7,-9.1,5.5,'#7f8a90');post(g,-13.2+i*3.7,9.1,5.5,'#7f8a90')}                    // net fence posts
  // basketball hoops, volleyball and tennis nets
  // paving where Jian Kang Rd crosses the Phoenix Boulevard lawn, and the square paved patch on the lawn west of the CCU letters
  rectAt(970,577,6,12.5,'#e0b7a6',.11);rectAt(862,577,5,5,'#cdb99a',.085);
  // car parks
  
  rectAt(1100,490,4,5,'#9aa1a7');parked(1084,430,'#8a55c7',Math.PI/2);parked(1084,444,'#ffffff',Math.PI/2);
  // restrooms
  [[946,546],[993,676]].forEach(p=>{g=xg(p[0],p[1]);box(2.4,1.7,1.8,'#f1e9d8',0,0,0,g);box(2.8,.25,2.2,'#4f9be0',0,1.7,0,g)});
  // CCU landmark: big red letters on the Phoenix Boulevard lawn near the basketball court
  g=xg(928,582);g.scale.setScalar(1.35);const RED=new T.MeshLambertMaterial({color:'#f2451f'}),ring=new T.MeshLambertMaterial({color:'#f6f6f2'});
  [-3.7,0].forEach(x=>{const c=new T.Mesh(new T.TorusGeometry(1.32,.44,12,28,Math.PI*1.5),RED);c.rotation.z=Math.PI/4;c.position.set(x,1.78,0);c.castShadow=true;g.add(c);
    const r=new T.Mesh(new T.TorusGeometry(.8,.05,6,24),ring);r.position.set(x+.1,1.78,0);g.add(r)});
  [-1.05,1.05].forEach(dx=>{const b=new T.Mesh(new T.CylinderGeometry(.44,.44,1.7,14),RED);b.position.set(3.7+dx,2.3,0);b.castShadow=true;g.add(b)});
  const u=new T.Mesh(new T.TorusGeometry(1.05,.44,12,20,Math.PI),RED);u.rotation.z=Math.PI;u.position.set(3.7,1.5,0);u.castShadow=true;g.add(u);
  // side gates: stone posts either side of the road
  [[827,362,1,0],[850,772,.8,-.6]].forEach(q=>{[-1,1].forEach(sd=>{g=xg(q[0],q[1]);const ox=sd*q[2]*4.6,oz=sd*q[3]*4.6;box(1.1,2.8,1.1,'#b4b8bc',ox,0,oz,g);box(1.5,.3,1.5,'#9da2a6',ox,2.8,oz,g);box(.7,.5,.7,'#f3f1ea',ox,3.1,oz,g)})});
})();
