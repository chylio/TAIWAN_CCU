// Fountain plaza with stone lantern pillars
const fountain=new T.Group();const jets=[];(function(){const [x,z]=W(1280,578);fountain.position.set(x,0,z);scene.add(fountain);fountain.userData.spot='fount';groups.fount=fountain;{const s=SPOTS.find(s=>s.id==='fount');s.x=x;s.z=z}pick.push(fountain);
  // from the drone photo: brown brick paving, a wide shallow pool of still green water inside a low grey stone rim with a curved bench on its north side, a small ring of jets in the middle, tall stone lantern pillars in round stone planters, and hedged brick planters at the corners
  const cv=document.createElement('canvas');cv.width=cv.height=64;const c=cv.getContext('2d'),tones=['#a58a76','#b39a86','#9a806d','#ac927d'];for(let i=0;i<8;i++)for(let j=0;j<8;j++){c.fillStyle=tones[(i*3+j*5+((i>>1)+(j>>1))%2)%4];c.fillRect(i*8,j*8,8,8)}
  c.strokeStyle='rgba(70,45,30,.22)';for(let i=0;i<=64;i+=8){c.beginPath();c.moveTo(i,0);c.lineTo(i,64);c.moveTo(0,i);c.lineTo(64,i);c.stroke()}
  const tx=new T.CanvasTexture(cv);tx.wrapS=tx.wrapT=T.RepeatWrapping;tx.repeat.set(7,7);tx.center.set(.5,.5);tx.rotation=Math.PI/4;
  const pl=new T.Mesh(new T.CircleGeometry(10.4,56),new T.MeshLambertMaterial({map:tx}));pl.rotation.x=-Math.PI/2;pl.position.y=.085;pl.receiveShadow=true;fountain.add(pl);
  cyl(5.5,5.5,.14,'#8f8b84',0,.05,0,fountain,48);cyl(5.2,5.2,.3,'#b3afa6',0,.05,0,fountain,48);cyl(4.85,4.85,.36,'#9d9992',0,.05,0,fountain,48);
  const w=new T.Mesh(new T.CircleGeometry(4.7,48),new T.MeshLambertMaterial({color:'#4c6e5e'}));w.rotation.x=-Math.PI/2;w.position.y=.43;fountain.add(w);
  const sh=new T.Mesh(new T.RingGeometry(2.4,4.5,48,1,.4,1.5),new T.MeshBasicMaterial({color:'#7f9c8c',transparent:true,opacity:.35}));sh.rotation.x=-Math.PI/2;sh.position.y=.44;fountain.add(sh);
  const rg=new T.Mesh(new T.TorusGeometry(1.5,.14,8,32),M('#7d837f'));rg.rotation.x=Math.PI/2;rg.position.y=.5;fountain.add(rg);
  const jm=new T.MeshBasicMaterial({color:'#f2f9ff',transparent:true,opacity:.75}),jet=(h,r,px,pz)=>{const m=new T.Mesh(new T.ConeGeometry(r,h,8),jm);m.userData.h=h;m.position.set(px,.5+h/2,pz);fountain.add(m);jets.push(m)};
  jet(3.2,.26,0,0);for(let i=0;i<12;i++){const a=i/12*6.283;jet(.9,.14,Math.cos(a)*1.5,Math.sin(a)*1.5)}
  for(let k=0;k<13;k++){const a=-Math.PI/2+(k-6)*.085,m=box(.52,.5,.7,'#aaa69e',Math.cos(a)*5.9,.08,Math.sin(a)*5.9,fountain);m.rotation.y=-a+Math.PI/2;const t=box(.56,.08,.9,'#c4c0b7',Math.cos(a)*5.9,.58,Math.sin(a)*5.9,fountain);t.rotation.y=-a+Math.PI/2}
  const ST='#c9c5bc',CAP='#aeaaa1',lantern=(px,pz,h)=>{cyl(1.05,1.12,.4,'#a39f97',px,.08,pz,fountain,16);cyl(1.1,1.1,.06,'#bdb9b0',px,.38,pz,fountain,16);const t=new T.Mesh(new T.CircleGeometry(.9,14),M('#4a7a43'));t.rotation.x=-Math.PI/2;t.position.set(px,.5,pz);fountain.add(t);
    const y0=.44;box(.8,.24,.8,'#8f8b84',px,y0,pz,fountain);box(.56,.2,.56,'#a7a39b',px,y0+.24,pz,fountain);box(.32,h,.32,ST,px,y0+.44,pz,fountain);
    box(.8,.85,.8,ST,px,y0+.44+h,pz,fountain);[[.41,0],[-.41,0],[0,.41],[0,-.41]].forEach(d=>box(d[0]?.04:.42,.45,d[0]?.42:.04,'#4c555c',px+d[0],y0+.62+h,pz+d[1],fountain));
    box(.36,.2,.36,ST,px,y0+1.29+h,pz,fountain);box(1.7,.16,1.7,CAP,px,y0+1.49+h,pz,fountain);box(1.1,.12,1.1,CAP,px,y0+1.65+h,pz,fountain)};
  for(let i=0;i<12;i++){const a=(i+.5)/12*6.283;lantern(Math.cos(a)*6.4,Math.sin(a)*6.4,2.6+i%2*.4)}
  for(let k=0;k<4;k++)[-1,0,1].forEach(j=>{const a=Math.PI/4+k*Math.PI/2+j*.2,r=j?12.3:13;lantern(Math.cos(a)*r,Math.sin(a)*r,j?3.4:4.2)});
  [[12.2,-14.4],[12.6,15.6],[-8,-16.6],[-8,16.6]].forEach(P=>{const a=Math.atan2(P[1],P[0]),q=new T.Group();q.position.set(P[0],0,P[1]);q.rotation.y=-a+Math.PI/2;fountain.add(q);box(4,.4,2,'#a8604e',0,0,0,q);box(3.6,.5,1.6,'#3f8f48',0,.4,0,q);box(3.2,.25,1.2,'#57a84c',0,.85,0,q);[-1.5,1.5].forEach(x=>{box(.42,.75,.42,'#c9c5bc',x,0,-1.35,q);box(.56,.12,.56,'#aeaaa1',x,.75,-1.35,q)})})})();
// University name wall on the steps between the fountain and the Library: a low wall of red granite panels with the six gold characters, grey rounded stone blocks at both ends; it faces the fountain
(function(){const c=W(1220,578),g=new T.Group();g.position.set(c[0],.8,c[1]);   // at the top of the steps, clear of the fountain's lamp columns
  box(1.6,.8,13,'#d9a892',0,-.8,0,g);scene.add(g);bgGroups.push(g);const L=8,H=1.75,TH=.7;
  box(TH+.3,.5,L+.4,'#6f3a33',0,0,0,g);box(TH,H,L,'#9a4b40',0,.3,0,g);box(TH+.12,.14,L+.1,'#7c3a32',0,.3+H,0,g);
  [-1,1].forEach(s=>{const e=box(1.5,1.05,1.7,'#b9b7b0',.1,0,s*(L/2+.75),g);const r=new T.Mesh(new T.CylinderGeometry(.85,.85,1.5,12,1,false,0,Math.PI),M('#c7c5be'));r.rotation.z=Math.PI/2;r.rotation.y=s>0?0:Math.PI;r.position.set(.1,.55,s*(L/2+1.5));g.add(r)});
  const cv=document.createElement('canvas');cv.width=1536;cv.height=280;const x=cv.getContext('2d');
  const ink=()=>{x.fillStyle='#9a4b40';x.fillRect(0,0,1536,280);for(let i=0;i<900;i++){x.fillStyle=i%2?'rgba(60,20,16,.10)':'rgba(255,220,200,.07)';x.fillRect(Math.random()*1536,Math.random()*280,3+Math.random()*5,2)}
    x.fillStyle='rgba(50,18,14,.55)';for(let k=1;k<6;k++)x.fillRect(k*256-2,0,4,280);x.fillRect(0,0,1536,5);x.fillRect(0,275,1536,5);
    x.font='900 150px "Noto Serif TC","PMingLiU","Songti TC","Noto Sans TC",serif';x.textAlign='center';x.textBaseline='middle';[...'學大正中立國'].forEach((ch,k)=>{x.fillStyle='rgba(60,25,10,.55)';x.fillText(ch,k*256+132,150);x.fillStyle='#e8b93c';x.fillText(ch,k*256+128,146)})};ink();
  const tx=new T.CanvasTexture(cv);tx.anisotropy=8;const f=new T.Mesh(new T.PlaneGeometry(L,H),new T.MeshLambertMaterial({map:tx}));f.rotation.y=Math.PI/2;f.position.set(TH/2+.012,.3+H/2,0);g.add(f);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{ink();tx.needsUpdate=true})})();
