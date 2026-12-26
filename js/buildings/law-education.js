// College of Law, Education I and Education II, after the satellite view (north up; local x east, z south).
// Law and Education I mirror each other across a paved plaza: each is an L of two solar-roofed bars (one along Chung-Cheng Blvd) with brown roof terraces stepping down inside the L. Education II stands east of Education I.
(function(){const SOL='#2c4f86',TER='#b98a72',TER2='#a97a64',GRY='#8f918c';
  const sol=(g,w,d,x,y,z)=>{box(w,.12,d,SOL,x,y,z,g);const v=d>w,n=Math.max(2,Math.round((v?d:w)/1.5));for(let k=1;k<n;k++)v?box(w,.14,.06,'#9fb4cf',x,y,z-d/2+k*d/n,g):box(.06,.14,d,'#9fb4cf',x-w/2+k*w/n,y,z,g)};
  const pots=(g,x,y,z,n)=>{for(let k=0;k<n;k++){box(.5,.3,.5,'#d9cdb4',x+k*1.1,y,z+(k%2)*.7,g);const b=new T.Mesh(new T.IcosahedronGeometry(.3,0),M(k%2?'#4f9f45':'#3f8f48'));b.position.set(x+k*1.1,y+.5,z+(k%2)*.7);g.add(b)}};
  // one L: sg=1 has the cross bar on the north side (Law), sg=-1 on the south side (Education I); F floor height, n floors of the boulevard bar
  const L=(id,sg,BR,F,n)=>{const g=G(id,0),{mass,parapet,ST}=brickKit(g,BR,F);let h;const Z=z=>-sg*z;   // Z(): distance towards the cross-bar side
    h=mass(4.2,8,-8.4,0,n,'wwww');parapet(4.2,8,-8.4,h,0);sol(g,3,4.8,-8.4,h+.5,Z(1.2));for(let k=0;k<3;k++)[-1.3,1.3].forEach(dx=>box(.12,.5,.12,'#8d9499',-8.4+dx,h,Z(1.2)-2+k*2,g));
    box(2.2,1.5,1.9,BR,-8.9,h,Z(-2.9),g);box(2.4,.16,2.1,'#6a6f6c',-8.9,h+1.5,Z(-2.9),g);box(1,.6,.8,'#d3d6d6',-7.2,h+.1,Z(-3.1),g);
    h=mass(14.6,3,1,Z(2.5),n-1,'wwww');parapet(14.6,3,1,h,Z(2.5));sol(g,11.4,2,.2,h+.5,Z(2.5));for(let k=0;k<5;k++)[-.8,.8].forEach(dz=>box(.12,.5,.12,'#8d9499',-5+k*2.6,h,Z(2.5)+dz,g));box(2,1.3,2.2,BR,7.2,h,Z(2.5),g);box(2.2,.16,2.4,'#6a6f6c',7.2,h+1.3,Z(2.5),g);
    // roof terraces stepping down away from the corner, with planters and a dark light well
    [[5.2,-3.7,n-3,TER],[4.6,1.2,n-4,TER2],[3.6,5.3,n-5,TER]].forEach((q,k)=>{if(q[2]<1)return;const hh=mass(q[0],5,q[1],Z(-1.5),q[2],'wwww');parapet(q[0],5,q[1],hh,Z(-1.5),q[3]);pots(g,q[1]-q[0]/2+.8,hh+.1,Z(-1.5)-1.2,3-k>1?3:2);
      if(!k){box(2,.5,2,BR,q[1]-.4,hh+.1,Z(-.4),g);[-.45,.45].forEach(dx=>[-.45,.45].forEach(dz=>box(.75,.1,.75,'#2f3b44',q[1]-.4+dx,hh+.6,Z(-.4)+dz,g)))}});
    return{g,mass,parapet,ST,Z}};
  // College of Law: the taller L
  (()=>{const {g,ST}=L('law',1,'#9f4a40',1.02,8);
    box(3.6,.25,1.4,'#d9c9a8',-4,0,4.2,g);box(3.4,.22,1.5,'#9f4a40',-4,2.3,4.2,g);box(3.5,.08,1.6,ST,-4,2.52,4.2,g);[-5.4,-2.6].forEach(x=>box(.3,2.3,.3,'#9f4a40',x,0,4.7,g))})();
  // College of Education I: a narrow bar along the boulevard at the north, a much deeper bar across the south (solar on its west two thirds, grey roofs with small blocks at the east end), chequered brown terraces with an octagonal planter inside the corner
  (()=>{const g=G('edu1',0),BR='#a14f43',F=1.2,{mass,parapet,ST}=brickKit(g,BR,F);let h;
    h=mass(3.6,4.4,-8.7,-1.8,5,'wwww');parapet(3.6,4.4,-8.7,h,-1.8);sol(g,2.5,2.9,-8.7,h+.5,-1.2);box(2.6,1.2,1.2,BR,-8.9,h,-3.3,g);box(2.8,.16,1.4,'#6a6f6c',-8.9,h+1.2,-3.3,g);
    h=mass(19,3.7,-1,2.2,5,'wwww');parapet(19,3.7,-1,h,2.2);sol(g,11.6,2.7,-4.2,h+.5,2.2);for(let k=0;k<5;k++)[-1.1,1.1].forEach(dz=>box(.12,.5,.12,'#8d9499',-9+k*2.4,h,2.2+dz,g));
    box(5.4,.12,3.2,GRY,5.5,h+.06,2.2,g);box(1.5,.9,1.3,BR,4.4,h,2.9,g);box(1.7,.14,1.5,'#6a6f6c',4.4,h+.9,2.9,g);box(1.6,.7,1.2,BR,6.6,h,1.6,g);box(1.8,.14,1.4,'#6a6f6c',6.6,h+.7,1.6,g);
    const ck=(()=>{const t=document.createElement('canvas');t.width=t.height=64;const x=t.getContext('2d');x.fillStyle='#b98470';x.fillRect(0,0,64,64);x.fillStyle='#d4a892';x.fillRect(4,4,56,56);const tx=new T.CanvasTexture(t);tx.wrapS=tx.wrapT=T.RepeatWrapping;return tx})();
    const terr=(w,d,x,z,fl)=>{const hh=mass(w,d,x,z,fl,'wwww');parapet(w,d,x,hh,z,TER);const t=ck.clone();t.needsUpdate=true;t.repeat.set(Math.round(w/1.1),Math.round(d/1.1));const m=new T.Mesh(new T.PlaneGeometry(w-.5,d-.5),new T.MeshLambertMaterial({map:t}));m.rotation.x=-Math.PI/2;m.position.set(x,hh+.12,z);g.add(m);return hh};
    h=terr(6.2,4.2,-3.7,-1.9,3);box(1.3,.3,1.3,'#2f3b44',-5.7,h+.1,-2.6,g);pots(g,-4.2,h+.12,-3.2,4);pots(g,-3.6,h+.12,-.9,3);
    h=terr(4.4,4.2,1.6,-1.9,2);cyl(1.5,1.5,.45,'#c9a48f',1.9,h+.1,-2,g,8);cyl(1.05,1.05,.2,'#d9c3a8',1.9,h+.55,-2,g,8);for(let k=0;k<6;k++){const a=k/6*6.283;box(.22,.16,.9,'#efe6d6',1.9+Math.cos(a)*.55,h+.76,-2+Math.sin(a)*.55,g).rotation.y=-a+Math.PI/2}
    box(3.2,.14,3.6,'#7fb36c',5.6,0,-1.6,g).castShadow=false;[[5,-2.4],[6.3,-1]].forEach(q=>{cyl(.14,.18,1.7,'#6b5138',q[0],0,q[1],g,6);const t=new T.Mesh(new T.IcosahedronGeometry(1,0),M('#3f8f48'));t.position.set(q[0],2.5,q[1]);t.castShadow=true;g.add(t)})})();
  // plaza between Law and Education I: brown chequered paving stepping down at the east end, a square bed with a stone sculpture in the middle
  (()=>{const t=document.createElement('canvas');t.width=t.height=64;const x=t.getContext('2d');x.fillStyle='#b98470';x.fillRect(0,0,64,64);x.fillStyle='#d4a892';x.fillRect(4,4,56,56);const tx=new T.CanvasTexture(t);tx.wrapS=tx.wrapT=T.RepeatWrapping;tx.repeat.set(10,2);
    const c=W(1318,443),p=new T.Mesh(new T.PlaneGeometry(19,3.6),new T.MeshLambertMaterial({map:tx}));p.rotation.x=-Math.PI/2;p.position.set(c[0],.09,c[1]);p.receiveShadow=true;scene.add(p);
    const f=new T.Group();f.position.set(c[0]+.5,0,c[1]);scene.add(f);bgGroups.push(f);box(1.9,.3,1.9,'#c9b9a4',0,0,0,f);box(1.5,.1,1.5,'#a8b59a',0,.3,0,f);[[0,0,.5],[.4,.3,.3],[-.4,-.2,.34]].forEach(q=>{const b=new T.Mesh(new T.IcosahedronGeometry(q[2],0),M('#d9d2c2'));b.position.set(q[0],.55+q[2]*.5,q[1]);f.add(b)});
    for(let k=0;k<3;k++)box(.45,.08,3.6,'#c79a86',10.1+k*.45,.2-k*.07,0,f)})();
  // College of Education II: a square hall whose grey roof folds along one diagonal, a long bar on the east side (grey roof, solar arrays, a green strip along its east edge), a lower block across the south, small courts to the south-west and the barrel-roofed link from Education I
  (()=>{const g=G('edu2',0),BR='#a14f43',{mass,parapet,green,ST}=brickKit(g,BR,1.2);let h;
    h=mass(5.6,5.6,-2.4,-1.9,4,'wwww');box(5.9,.2,5.9,ST,-2.4,h,-1.9,g);
    (()=>{const a=2.85,r=1.1,ge=new T.BufferGeometry(),P=[[-a,r,-a],[a,0,-a],[a,r,a],[-a,0,a]],v=[];[[0,3,2],[0,2,1],[0,1,2],[0,2,3]].forEach(t=>t.forEach(i=>v.push(...P[i])));ge.setAttribute('position',new T.Float32BufferAttribute(v,3));ge.computeVertexNormals();
      const m=new T.Mesh(ge,new T.MeshLambertMaterial({color:GRY,side:T.DoubleSide}));m.position.set(-2.4,h+.2,-1.9);m.castShadow=true;g.add(m);[[a,-a],[-a,a]].forEach(q=>box(.01,.01,.01,GRY,-2.4+q[0],h,q[1]-1.9,g));
      [[-a,-a,r],[a,a,r]].forEach(q=>box(.25,q[2],.25,BR,-2.4+q[0]*.98,h+.2,-1.9+q[1]*.98,g))})();
    h=mass(3.6,9.6,3.9,-.2,5,'wwww');parapet(3.6,9.6,3.9,h,-.2,'#8a8d88');[[-3,1.8],[-.6,2],[2,2.2]].forEach(q=>sol(g,1.3,q[1],3.5,h+.3,q[0]));box(.7,.12,8.8,'#7fb36c',5.2,h+.1,-.2,g);box(1.6,.7,1.2,'#b9bdc0',3.2,h+.1,3.6,g);box(1.8,1.4,1.8,BR,3.9,h,-4.1,g);box(2,.16,2,'#6a6f6c',3.9,h+1.4,-4.1,g);
    h=mass(7,2.8,-1.4,3.7,3,'wwww');parapet(7,2.8,-1.4,h,3.7,'#8a8d88');box(1.6,.8,1.3,BR,-.2,h,3.6,g);box(1.8,.14,1.5,'#6a6f6c',-.2,h+.8,3.6,g);box(1.2,.5,1,'#b9bdc0',-3,h+.1,3.9,g);
    h=mass(2,1.9,-4.2,1.7,2,'wwww');parapet(2,1.9,-4.2,h,1.7,'#d9cdb4');h=mass(1.7,1.6,-2.2,1.6,1,'wwww');parapet(1.7,1.6,-2.2,h,1.6,'#d9cdb4');
    (()=>{const c=new T.Mesh(new T.CylinderGeometry(.75,.75,4.6,14,1,false,0,Math.PI),M('#b9c0c6'));c.rotation.z=Math.PI/2;c.rotation.x=Math.PI/2;c.position.set(-7.6,3.2,2.4);c.castShadow=true;g.add(c);box(4.6,1.4,1.5,BR,-7.6,1.8,2.4,g)})();
    box(4.4,.4,1.3,'#f29b2c',3.9,2.2,5.25,g);[2.1,5.7].forEach(x=>box(.3,2.2,.3,'#f29b2c',x,0,5.65,g));box(4.6,.2,1.4,'#d9c9a8',3.9,0,5.3,g);box(2.2,.9,.8,'#f3f1ea',6.4,0,2.6,g)})();
})();
// red-brick paving on the boulevard north of the fountain: brick courses with grey bands and paler diamonds
(function(){const t=document.createElement('canvas');t.width=t.height=128;const x=t.getContext('2d');x.fillStyle='#cd7f6e';x.fillRect(0,0,128,128);x.fillStyle='rgba(110,40,30,.16)';for(let r=0;r<16;r++){x.fillRect(0,r*8+7,128,1);for(let k=0;k<8;k++)x.fillRect(k*16+(r%2?8:0),r*8,1,7)}
  x.fillStyle='#e2a595';x.beginPath();x.moveTo(64,22);x.lineTo(104,64);x.lineTo(64,106);x.lineTo(24,64);x.closePath();x.fill();x.fillStyle='#d6cfc5';x.fillRect(0,0,128,7);x.fillRect(0,0,6,128);x.fillRect(122,0,6,128);
  const tx=new T.CanvasTexture(t);tx.wrapS=tx.wrapT=T.RepeatWrapping;tx.repeat.set(1,8);[[404,529,8],[627,790,11]].forEach(q=>{const a=W(1280,q[0]),b=W(1280,q[1]),t2=tx.clone();t2.needsUpdate=true;t2.repeat.set(1,q[2]);const m=new T.Mesh(new T.PlaneGeometry(6,b[1]-a[1]),new T.MeshLambertMaterial({map:t2}));m.rotation.x=-Math.PI/2;m.position.set(a[0],.057,(a[1]+b[1])/2);m.receiveShadow=true;scene.add(m)})})();
rectAt(1371,427,4.6,3.4,'#9aa1a7');(function(){for(let k=0;k<8;k++){const p=W(1362+k*2.7,427),m=new T.Mesh(new T.PlaneGeometry(.1,3.6),new T.MeshBasicMaterial({color:'#ffffff'}));m.rotation.x=-Math.PI/2;m.position.set(p[0],.085,p[1]);scene.add(m)}})();rectAt(1450,464,10.5,3,'#9aa1a7');(function(){for(let k=0;k<10;k++){const p=W(1426+k*5.4,464),m=new T.Mesh(new T.PlaneGeometry(.1,4.6),new T.MeshBasicMaterial({color:'#ffffff'}));m.rotation.x=-Math.PI/2;m.rotation.z=.35;m.position.set(p[0],.085,p[1]);scene.add(m)}})();(()=>{const g=G('free',-Math.PI/2);g.scale.setScalar(1.25);
  box(3.4,.3,2.6,'#d9d6cf',0,0,0,g);const sl=box(2.7,.32,1.8,'#17191d',0,.55,.05,g);sl.rotation.x=.42;
  const cv=document.createElement('canvas');cv.width=810;cv.height=540;const c=cv.getContext('2d'),FT='"Noto Serif TC","PMingLiU","Noto Sans TC",serif';c.textAlign='center';
  const ink=()=>{c.fillStyle='#17191d';c.fillRect(0,0,810,540);c.fillStyle='#e9b84a';c.font='bold 74px '+FT;c.fillText('學 術 自 由',405,104);c.font='bold 30px '+FT;['大學為知識殿堂，探尋真理，沒有包袱，','亦無所畏懼，被視為國家行政、立法、','司法與媒體之外的第五權。因此，學生與','教師以非暴力方式關心公共事務與國家','發展，乃公共知識份子的表現，','不容抹黑與漠視。'].forEach((s,k)=>c.fillText(s,405,190+k*58))};ink();
  const tx=new T.CanvasTexture(cv);tx.anisotropy=8;const t=new T.Mesh(new T.PlaneGeometry(2.6,1.7),new T.MeshBasicMaterial({map:tx}));t.rotation.x=-Math.PI/2;t.position.y=.165;sl.add(t);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{ink();tx.needsUpdate=true});
  [].forEach(q=>{const w=W(q[0],q[1]),b=new T.Mesh(new T.SphereGeometry(.6,10,8),M('#9a8468'));b.scale.set(1,1.9,1);b.position.set(w[0],1.1,w[1]);b.castShadow=true;scene.add(b);cyl(.2,.3,1.4,'#7ea05a',w[0],2,w[1],scene,7);
    for(let k=0;k<6;k++){const f=new T.Mesh(new T.ConeGeometry(.35,2.4,5),M('#4fa85a'));const an=k/6*6.283;f.position.set(w[0]+Math.cos(an)*.95,3.5,w[1]+Math.sin(an)*.95);f.rotation.set(Math.sin(an)*1.1,0,-Math.cos(an)*1.1);f.castShadow=true;scene.add(f)}})})();   // staff car park north of Engineering I; lawn with the Academic Freedom monument south of the Administration Building
[[1362,426,'#4f9be0'],[1372,426,'#ffffff'],[1384,426,'#e8563f'],[1368,435,'#f2c744']].forEach(()=>{});   // car park beside the College of Law