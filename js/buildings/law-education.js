// College of Law: brick U-shaped block around an entrance court with a green canopy
// College of Law: tall brick tower with a white roof structure, stepped roof-garden wings to the east and a ribbed metal canopy towards Education I (faces order for mass(): north, east, south, west)
(function(){const g=G('law',0),BR='#9f4a40',{mass,parapet,green,ST}=brickKit(g,BR,1.02);let h;
  h=mass(7.4,6.4,-1.6,-.4,9,'wsbs');parapet(7.4,6.4,-1.6,h,-.4);box(4.6,1.1,3.2,'#eeeae2',-1.4,h,-.9,g);box(5,.14,3.6,'#f7f5f0',-1.4,h+1.1,-.9,g);for(let k=0;k<5;k++)box(.1,.7,3.4,'#dcdad4',-3.4+k,h+1.2,-.9,g);box(1.6,1.9,1.8,BR,1.2,h,1.6,g);box(1.8,.14,2,'#6a6f6c',1.2,h+1.9,1.6,g);
  box(1.9,9*1.02+.9,2.2,BR,-5.9,0,-1.6,g);[2.2,4.4,6.6].forEach(y=>box(.5,.9,.08,'#39464f',-5.9,y,-.48,g));box(2.1,.14,2.4,ST,-5.9,9*1.02+.9,-1.6,g);
  h=mass(4.4,5.6,4.3,-.2,5,'wwbp');parapet(4.4,5.6,4.3,h,-.2,'#9fae93');green(3.1,h,-1.4,3);green(3.3,h,1.2,2);
  h=mass(3.2,4.6,8.1,.4,3,'wwbp');parapet(3.2,4.6,8.1,h,.4,'#9fae93');green(7.3,h,-.4,2);
  h=mass(3,2.2,4.6,3.7,2,'pwbw');parapet(3,2.2,4.6,h,3.7,'#9fae93');green(4,h,3.6,2);
  (()=>{const t=document.createElement('canvas');t.width=64;t.height=8;const x=t.getContext('2d');for(let k=0;k<8;k++){x.fillStyle=k%2?'#b8bec3':'#d5dade';x.fillRect(k*8,0,8,8)}const tx=new T.CanvasTexture(t);tx.wrapS=T.RepeatWrapping;tx.repeat.set(5,1);
    const r=new T.Mesh(new T.BoxGeometry(5.6,.16,4.2),new T.MeshLambertMaterial({map:tx}));r.position.set(-1.9,4.7,5);r.rotation.x=.1;r.castShadow=true;g.add(r);[[-4.4,3.2],[.6,3.2],[-4.4,6.8],[.6,6.8]].forEach(p=>box(.22,4.6,.22,'#8d9499',p[0],0,p[1],g))})();
  box(3.4,.3,1.5,'#d9c9a8',-1.6,0,3.5,g);box(3,.25,1.4,BR,-1.6,2.3,3.5,g);[-2.9,-.3].forEach(x=>box(.3,2.3,.3,BR,x,0,4,g))})();
// College of Education I: long four-storey brick bar under a raised solar roof, ending at the plain brick stair tower in the middle of the block
(function(){const g=G('edu1',0),BR='#a14f43',{mass,parapet,ST}=brickKit(g,BR,1.2);let h;
  h=mass(13,5.4,-.4,0,4,'wwww');parapet(13,5.4,-.4,h,0);
  (()=>{const t=document.createElement('canvas');t.width=t.height=64;const x=t.getContext('2d');x.fillStyle='#5f7fa8';x.fillRect(0,0,64,64);x.fillStyle='#7f9cc0';x.fillRect(2,2,60,60);x.strokeStyle='#dfe6ee';x.lineWidth=2;x.strokeRect(1,1,62,62);x.fillStyle='rgba(255,255,255,.25)';x.fillRect(31,2,2,60);x.fillRect(2,31,60,2);
    const tx=new T.CanvasTexture(t);tx.wrapS=tx.wrapT=T.RepeatWrapping;tx.repeat.set(9,3);const p=new T.Mesh(new T.BoxGeometry(9.6,.12,4.6),[M('#aab2b8'),M('#aab2b8'),new T.MeshLambertMaterial({map:tx}),M('#aab2b8'),M('#aab2b8'),M('#aab2b8')]);p.position.set(-1.6,h+1.25,-.1);p.rotation.x=.12;p.castShadow=true;g.add(p);
    for(let k=0;k<5;k++)[-2,2].forEach(z=>box(.14,z<0?1.5:1,.14,'#8d9499',-6+k*2.2,h+.1,z,g))})();
  box(1.6,.9,1.3,'#d3d6d6',4.6,h+.1,-1.2,g);box(1.2,.7,1,'#d3d6d6',4.8,h+.1,.9,g);
  mass(2.8,6.2,7.5,-.2,5,'spsp');box(2.8,1,6.2,BR,7.5,6,-.2,g);box(3,.16,6.4,ST,7.5,7,-.2,g);box(2.4,.12,5.8,'#8f9590',7.5,7.1,-.2,g);
  box(3.2,.25,1.6,'#d9c9a8',-.4,0,3.3,g);box(3.4,.22,1.5,BR,-.4,2.3,3.4,g);box(3.5,.08,1.6,ST,-.4,2.52,3.4,g);[-1.8,1].forEach(x=>box(.3,2.3,.3,BR,x,0,3.9,g));box(1.6,2,.1,'#2f3b44',-.4,.1,2.76,g)})();
// College of Education II: the same bar carried east with roof terraces, rising to a cluster of flat-roofed brick towers at the east end
(function(){const g=G('edu2',0),BR='#a14f43',{mass,parapet,green,ST}=brickKit(g,BR,1.2);let h;
  h=mass(7.6,5.4,-3.2,.2,4,'wpbp');parapet(7.6,5.4,-3.2,h,.2,'#cfc9bc');green(-6,h,-1.2,3);box(2.2,.5,1.4,'#e8e4da',-3.4,h+.1,.6,g);
  h=mass(6.4,7.6,3.8,-.9,5,'wwbp');parapet(6.4,7.6,3.8,h,-.9);
  h=mass(3.4,3.6,2.6,-2.6,1,'ssss',6);parapet(3.4,3.6,2.6,h,-2.6,'#8f9590');
  h=mass(2.6,3,5.4,.8,1,'ssss',6);parapet(2.6,3,5.4,h,.8,'#8f9590');
  box(1.7,8.2,1.9,BR,.9,0,1.6,g);box(1.9,.16,2.1,ST,.9,8.2,1.6,g);box(1.6,7.6,1.8,BR,6.6,0,-4.2,g);box(1.8,.16,2,ST,6.6,7.6,-4.2,g);
  h=mass(3,4.4,8.3,-1.6,3,'wwbp');parapet(3,4.4,8.3,h,-1.6,'#9fae93');green(7.6,h,-2.4,2);
  box(4.4,.4,1.3,'#f29b2c',-2.6,2.2,3.5,g);[-4.5,-.7].forEach(x=>box(.3,2.2,.3,'#f29b2c',x,0,3.9,g));box(4.6,.2,1.4,'#d9c9a8',-2.6,0,3.55,g);
  [[1.4,0,3.5,1],[2.1,.4,3.7,.7],[1.2,.9,3.5,.55]].forEach(q=>box(q[3],q[3]*.7,q[3],'#e3d3b4',q[0],q[1],q[2],g))})();
// red-brick paving on the boulevard north of the fountain: brick courses with grey bands and paler diamonds
(function(){const t=document.createElement('canvas');t.width=t.height=128;const x=t.getContext('2d');x.fillStyle='#cd7f6e';x.fillRect(0,0,128,128);x.fillStyle='rgba(110,40,30,.16)';for(let r=0;r<16;r++){x.fillRect(0,r*8+7,128,1);for(let k=0;k<8;k++)x.fillRect(k*16+(r%2?8:0),r*8,1,7)}
  x.fillStyle='#e2a595';x.beginPath();x.moveTo(64,22);x.lineTo(104,64);x.lineTo(64,106);x.lineTo(24,64);x.closePath();x.fill();x.fillStyle='#d6cfc5';x.fillRect(0,0,128,7);x.fillRect(0,0,6,128);x.fillRect(122,0,6,128);
  const tx=new T.CanvasTexture(t);tx.wrapS=tx.wrapT=T.RepeatWrapping;tx.repeat.set(1,8);[[404,529,8],[627,790,11]].forEach(q=>{const a=W(1280,q[0]),b=W(1280,q[1]),t2=tx.clone();t2.needsUpdate=true;t2.repeat.set(1,q[2]);const m=new T.Mesh(new T.PlaneGeometry(6,b[1]-a[1]),new T.MeshLambertMaterial({map:t2}));m.rotation.x=-Math.PI/2;m.position.set(a[0],.057,(a[1]+b[1])/2);m.receiveShadow=true;scene.add(m)})})();
rectAt(1366,420,5,5,'#9aa1a7');rectAt(1450,464,10.5,3,'#9aa1a7');(function(){for(let k=0;k<10;k++){const p=W(1426+k*5.4,464),m=new T.Mesh(new T.PlaneGeometry(.1,4.6),new T.MeshBasicMaterial({color:'#ffffff'}));m.rotation.x=-Math.PI/2;m.rotation.z=.35;m.position.set(p[0],.085,p[1]);scene.add(m)}})();(()=>{const p=W(1298,710),g=new T.Group();g.position.set(p[0],0,p[1]);g.rotation.y=-Math.PI/2;g.scale.setScalar(1.25);scene.add(g);
  box(3.4,.3,2.6,'#d9d6cf',0,0,0,g);const sl=box(2.7,.32,1.8,'#17191d',0,.55,.05,g);sl.rotation.x=.42;
  const cv=document.createElement('canvas');cv.width=270;cv.height=180;const c=cv.getContext('2d');c.fillStyle='#17191d';c.fillRect(0,0,270,180);c.fillStyle='#e9b84a';c.font='bold 26px "Noto Serif TC","PMingLiU","Noto Sans TC",serif';c.textAlign='center';c.fillText('學 術 自 由',135,36);
  [[30,210],[30,210],[30,210],[30,210],[30,150],[120,120]].forEach((q,k)=>{for(let x=q[0];x<q[0]+q[1];x+=9)c.fillRect(x,54+k*19,6,9)});
  const t=new T.Mesh(new T.PlaneGeometry(2.6,1.7),new T.MeshBasicMaterial({map:new T.CanvasTexture(cv)}));t.rotation.x=-Math.PI/2;t.position.y=.165;sl.add(t);
  [[1306,714],[1295,717]].forEach(q=>{const w=W(q[0],q[1]),b=new T.Mesh(new T.SphereGeometry(.6,10,8),M('#9a8468'));b.scale.set(1,1.9,1);b.position.set(w[0],1.1,w[1]);b.castShadow=true;scene.add(b);cyl(.2,.3,1.4,'#7ea05a',w[0],2,w[1],scene,7);
    for(let k=0;k<6;k++){const f=new T.Mesh(new T.ConeGeometry(.35,2.4,5),M('#4fa85a'));const an=k/6*6.283;f.position.set(w[0]+Math.cos(an)*.95,3.5,w[1]+Math.sin(an)*.95);f.rotation.set(Math.sin(an)*1.1,0,-Math.cos(an)*1.1);f.castShadow=true;scene.add(f)}})})();   // staff car park north of Engineering I; lawn with the Academic Freedom monument south of the Administration Building
[[1362,426,'#4f9be0'],[1372,426,'#ffffff'],[1384,426,'#e8563f'],[1368,435,'#f2c744']].forEach(()=>{});   // car park beside the College of Law