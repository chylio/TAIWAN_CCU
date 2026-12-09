// Common Classroom: U-shaped court block with orange pitched roofs
(function(){const g=G('common',0),BR='#b96e52',BR2='#a85f47',ST='#dcd3c3',RF='#cd6a50',RF2='#bf5f47',WH='#f3efe8',GLS='#46545d',F=1.25;
  const cvs=(fn,w=64,h=64)=>{const t=document.createElement('canvas');t.width=w;t.height=h;fn(t.getContext('2d'));const x=new T.CanvasTexture(t);x.wrapS=x.wrapT=T.RepeatWrapping;return x};
  const bricks=(x,c)=>{x.fillStyle=c;x.fillRect(0,0,64,64);x.fillStyle='rgba(60,20,10,.10)';for(let r=0;r<8;r++){x.fillRect(0,r*8+7,64,1);for(let k=0;k<4;k++)x.fillRect(k*16+(r%2?8:0),r*8,1,7)}x.fillStyle=ST;x.fillRect(0,0,64,5);x.fillStyle='rgba(0,0,0,.12)';x.fillRect(0,5,64,1)};
  const WIN=cvs(x=>{bricks(x,BR);x.fillStyle=WH;x.fillRect(11,15,42,31);x.fillStyle='#3d4b55';x.fillRect(14,18,36,25);x.fillStyle='#55656f';x.fillRect(14,18,36,8);x.fillStyle=WH;x.fillRect(31,18,2,25);x.fillRect(14,26,36,2);x.fillStyle='#e3dccd';x.fillRect(9,46,46,3);x.fillStyle='#cfd2d2';x.fillRect(37,51,13,8);x.fillStyle='#9aa0a2';x.fillRect(39,53,9,4)}),
    GAL=cvs(x=>{bricks(x,BR2);x.fillStyle='#2f2a28';x.fillRect(7,9,50,55);x.fillStyle='#4b423d';x.fillRect(7,9,50,6);x.fillStyle='#c9b9a4';x.fillRect(20,20,10,22);x.fillRect(38,20,10,22);x.fillStyle=BR;x.fillRect(7,42,50,22);x.fillStyle=ST;x.fillRect(5,40,54,3);x.fillStyle='rgba(60,20,10,.14)';for(let r=0;r<3;r++)x.fillRect(7,49+r*6,50,1)}),
    TILE2=cvs(x=>{x.fillStyle=RF;x.fillRect(0,0,64,64);for(let k=0;k<8;k++){x.fillStyle='rgba(120,40,20,.28)';x.fillRect(k*8,0,2,64);x.fillStyle='rgba(255,210,180,.16)';x.fillRect(k*8+4,0,2,64)}x.fillStyle='rgba(90,30,15,.16)';for(let r=0;r<4;r++)x.fillRect(0,r*16+14,64,2)});
  const fm=(tex,rx,ry)=>{const t=tex.clone();t.needsUpdate=true;t.repeat.set(Math.max(1,Math.round(rx)),ry);return new T.MeshLambertMaterial({map:t})};
  const skirt=(w,d,x,y,z,h=.9,t=.62,top=WH)=>{let ge=new T.CylinderGeometry(.7071*t,.7071,1,4);ge.rotateY(Math.PI/4);ge=ge.toNonIndexed();ge.computeVertexNormals();const m=new T.Mesh(ge,fm(TILE2,(w+d)*1.6,1));m.scale.set(w,h,d);m.position.set(x,y+h/2,z);m.castShadow=true;g.add(m);
    box(w+.16,.12,d+.16,WH,x,y-.06,z,g);box(w*t-.15,.14,d*t-.15,top,x,y+h-.04,z,g);if(top===WH)[[w*t,.12,0,d*t/2],[w*t,.12,0,-d*t/2],[.12,d*t,w*t/2,0],[.12,d*t,-w*t/2,0]].forEach(q=>box(q[0],.28,q[1],'#e6e0d4',x+q[2],y+h,z+q[3],g))};
  const mass=(w,d,x,z,fl,c=BR,gs='')=>{const top=M(c),mz=fm(WIN,w/1.9,fl),mx=fm(WIN,d/1.9,fl),f=k=>gs.includes(k)?fm(GAL,(k==='e'||k==='w'?d:w)/1.9,fl):(k==='e'||k==='w'?mx:mz);
    const m=new T.Mesh(new T.BoxGeometry(w,fl*F,d),[f('e'),f('w'),top,top,f('s'),f('n')]);m.position.set(x,fl*F/2,z);m.castShadow=m.receiveShadow=true;g.add(m);box(w+.25,.22,d+.25,ST,x,fl*F,z,g);box(w+.16,.28,d+.16,'#cfc6b6',x,0,z,g);return fl*F+.22};
  const pil=(x,z,hh)=>{box(.42,hh,.42,BR2,x,0,z,g);box(.52,.14,.52,ST,x,hh,z,g)},bal=(x,z,w=1.7)=>{[1,2,3].forEach(k=>{box(w,.1,.6,ST,x,k*F-.02,z,g);box(w,.4,.06,WH,x,k*F+.08,z+.28,g);[-1,1].forEach(sd=>box(.06,.4,.6,WH,x+sd*w/2,k*F+.08,z,g))})},tank=(x,y,z)=>{cyl(.42,.42,.85,'#c5cbd0',x,y+.2,z,g,12);[-.25,.25].forEach(d=>box(.08,.2,.08,'#8d9499',x+d,y,z+d,g))};
  const parapet=(w,d,x,y,z,c=BR)=>{[[w,.16,0,d/2-.08],[w,.16,0,-d/2+.08],[.16,d,w/2-.08,0],[.16,d,-w/2+.08,0]].forEach(q=>{box(q[0],.5,q[1],c,x+q[2],y,z+q[3],g);box(q[0]+.06,.08,q[1]+.06,ST,x+q[2],y+.5,z+q[3],g)})};
  const shed=(w,d,x,y,z,rx,rz=0)=>{const r=new T.Mesh(new T.BoxGeometry(w,.16,d),fm(TILE2,rz?d*1.6:w*1.6,1));if(rz)r.material.map.rotation=Math.PI/2;r.position.set(x,y,z);r.rotation.x=rx;r.rotation.z=rz;r.castShadow=true;g.add(r)};
  const ac=(x,y,z,n=3)=>{for(let k=0;k<n;k++)box(.55,.45,.45,'#c9ccce',x+k*.75,y,z,g)};
  const front=(w,x,y,z)=>{box(w,1.25,.3,BR,x,y,z,g);gable(w,1.15,.3,BR,x,y+1.25,z,g);gable(w+.5,1.4,1.6,RF2,x,y+1.2,z-.75,g);box(.22,.14,1.7,'#e08a6c',x,y+2.56,z-.75,g);box(w+.6,.1,.14,WH,x,y+1.2,z+.12,g);box(w*.78,.16,.12,WH,x,y+.95,z+.2,g);[-1,1].forEach(sd=>box(.16,1,.12,WH,x+sd*w*.39,y+.03,z+.2,g));
    const ar=new T.Mesh(new T.CircleGeometry(1,20,0,Math.PI),M(WH));ar.scale.set(w*.39,.55,1);ar.position.set(x,y+1.05,z+.17);g.add(ar);const gl=new T.Mesh(new T.CircleGeometry(1,20,0,Math.PI),M(GLS));gl.scale.set(w*.31,.4,1);gl.position.set(x,y+1.05,z+.19);g.add(gl);box(w*.62,.9,.1,GLS,x,y+.1,z+.19,g)};
  let h;
  h=mass(6,6.5,-6.5,5.25,4,BR,'e');skirt(6.3,6.8,-6.5,h,5.25,1,.6);ac(-7.3,h+1.1,5.2);front(4.2,-6.5,h-1.3,8.55);
  h=mass(3.5,5.5,-11.25,6.5,3);box(3.3,.14,3.6,WH,-11.25,h,5.6,g);parapet(3.5,3.6,-11.25,h,5.5);shed(3.7,2.2,-11.25,h+.42,8.3,.42);(()=>{const sp=new T.Mesh(new T.BoxGeometry(1.5,.08,1.1),M('#39527e'));sp.position.set(-11.4,h+.4,5.4);sp.rotation.x=.35;g.add(sp)})();
  h=mass(7,10,-8.5,-3,4,BR,'e');box(7,.9,10,BR,-8.5,h,-3,g);parapet(7,3.6,-8.5,h+.9,-6.2);skirt(7.3,6,-8.5,h+.9,-1,1,.62);ac(-9.3,h+2,-1);box(2.6,2.4,2.6,BR2,-6.6,h,-6.3,g);box(2.8,.2,2.8,'#5a5f5c',-6.6,h+2.4,-6.3,g);box(3.4,.25,3,'#8fa890',-10,h+.9,-6.4,g);
  h=mass(3,5,-11.5,-3.5,3);box(2.8,.12,4.8,'#8fa890',-11.5,h,-3.5,g);parapet(3,5,-11.5,h,-3.5);
  h=mass(10,5.5,0,-6.25,4,BR,'s');parapet(10,5.5,0,h,-6.25);box(9.6,.12,5,'#8fa890',0,h,-6.25,g);mass(4.6,1,0,-3.3,4,BR2,'s');box(4.6,.5,1,BR2,0,4*F+.2,-3.3,g);front(4.6,0,4*F-.6,-2.78);gable(5,1.4,5.2,RF2,0,4*F+.62,-5.6,g);
  [-3.4,3.4].forEach(x=>{box(1.8,1.6,1.8,BR2,x,h,-7.6,g);box(2,.18,2,'#5a5f5c',x,h+1.6,-7.6,g)});
  h=mass(7,7,7,3.5,4,BR,'w');skirt(7.3,7.3,7,h,3.5,1,.6);ac(6.2,h+1.1,3.4);front(4.4,7,h-1.3,7.05);box(2.2,1.3,2.2,BR2,5.2,h+.9,1.8,g);box(2.4,.3,2.4,RF,5.2,h+2.2,1.8,g);
  h=mass(6.5,9,7.75,-4.5,4,BR,'w');box(6.5,1,9,BR,7.75,h,-4.5,g);box(6.2,.14,8.7,WH,7.75,h+1,-4.5,g);parapet(6.5,9,7.75,h+1,-4.5);skirt(4.6,4,6.4,h+1,-6.6,1,.55);box(2.6,2,2.6,BR2,9.4,h+1,-2,g);box(2.8,.2,2.8,'#5a5f5c',9.4,h+3,-2,g);shed(3.2,2.6,10.2,h+1.6,-6.4,0,-.4);ac(7.2,h+1.15,-3,2);
  h=mass(2.6,7.5,11.8,1.75,3);box(2.4,.14,5.4,WH,11.8,h,.8,g);parapet(2.6,5.4,11.8,h,.7);shed(2.8,2.3,11.8,h+.45,4.6,.42);
  [[-9.5,8.5],[-3.5,8.5]].forEach(p=>pil(p[0],p[1],4*F));[[3.5,7],[10.5,7]].forEach(p=>pil(p[0],p[1],4*F));bal(-8.6,8.8,1.4);bal(-4.4,8.8,1.4);bal(4.5,7.3,1.5);bal(9.5,7.3,1.5);
  h=mass(2.4,2.4,-4.2,.8,3,BR,'e');parapet(2.4,2.4,-4.2,h,.8);box(2,.12,2,'#8fa890',-4.2,h,.8,g);h=mass(2,2.4,4.4,-1.2,3,BR,'w');parapet(2,2.4,4.4,h,-1.2);box(1.6,.12,2,'#8fa890',4.4,h,-1.2,g);
  tank(-7.4,4*F+2.1,-.2);tank(-6.3,4*F+2.1,-.2);tank(8.6,4*F+1.3,-6.2);tank(6.6,4*F+1.3,-1.4);
  [[-6.5,9.3,4.6],[7.6,7.9,4.2],[-11.3,9.7,2.8]].forEach(q=>{box(q[2],.55,.6,'#4c9a44',q[0],0,q[1],g);box(q[2]-.3,.2,.5,'#63b356',q[0],.5,q[1],g)});
  // low entrance pavilion beside the east wing with its gabled porch on brick columns, and the link to the west wing
  h=mass(4.6,4.2,1.2,5.6,2);skirt(5,4.6,1.2,h,5.6,1.15,.25,RF2);
  h=mass(2.2,3.4,-2.4,4.6,3);skirt(2.5,3.7,-2.4,h,4.6,.8,.5);
  [[-.3,8.3],[2.7,8.3],[-.3,9.9],[2.7,9.9]].forEach(p=>{box(.5,2.5,.5,BR,p[0],.2,p[1],g);box(.62,.16,.62,ST,p[0],.2,p[1],g);box(.62,.16,.62,ST,p[0],2.55,p[1],g)});
  box(3.7,.35,2.5,BR,1.2,2.7,9.1,g);gable(3.9,1,2.5,WH,1.2,3.05,9.1,g);gable(4.3,1.2,2.9,RF2,1.2,3.06,9,g);box(1.7,2.1,.12,'#2f3b44',1.2,.2,7.76,g);
  const cv=document.createElement('canvas');cv.width=320;cv.height=40;const c=cv.getContext('2d');c.fillStyle=BR;c.fillRect(0,0,320,40);c.fillStyle='#f4ead8';c.font='bold 27px "Noto Serif TC","PMingLiU","Noto Sans TC",serif';c.textAlign='center';c.textBaseline='middle';c.fillText('共 同 教 室 大 樓',160,21);
  const nm=new T.Mesh(new T.PlaneGeometry(3.4,.34),new T.MeshLambertMaterial({map:new T.CanvasTexture(cv)}));nm.position.set(1.2,2.88,10.37);g.add(nm);
  box(4.4,.2,3,'#d6cdbd',1.2,0,9.1,g);for(let i=0;i<3;i++)box(5+i*.7,.07,.45,'#cfc8bb',1.2,.14-i*.07,10.8+i*.42,g);
  // chequered forecourt, planted court between the wings with its round table, and side doors towards the library
  (()=>{const t=document.createElement('canvas');t.width=t.height=64;const x=t.getContext('2d');x.fillStyle='#8f9189';x.fillRect(0,0,64,64);x.fillStyle='#e4dfd3';x.fillRect(5,5,54,54);const tx=new T.CanvasTexture(t);tx.wrapS=tx.wrapT=T.RepeatWrapping;tx.repeat.set(6,3);
    const p=new T.Mesh(new T.PlaneGeometry(9,4.5),new T.MeshLambertMaterial({map:tx}));p.rotation.x=-Math.PI/2;p.position.set(1.6,.085,14.4);p.receiveShadow=true;g.add(p)})();
  box(6.6,.08,6.6,'#d9d2c4',0,.02,.2,g).castShadow=false;disc(2.1,'#84c76a',-1,.11,-.4,g);cyl(.7,.7,.12,WH,1.6,.7,.9,g,14);cyl(.1,.1,.7,WH,1.6,0,.9,g,6);
  [[-1.6,-.9,1.5],[.2,1.8,1.2],[-2.4,1.6,1.1]].forEach(p=>{cyl(.15,.2,1.8,'#6b5138',p[0],0,p[1],g,6);const t=new T.Mesh(new T.IcosahedronGeometry(p[2],0),M('#3f8f48'));t.position.set(p[0],2.7,p[1]);t.castShadow=true;g.add(t)});
  [[-12.1,-3.5],[-13.1,6.5]].forEach(p=>{box(.9,.2,2.4,ST,p[0]-.3,2.4,p[1],g);box(.14,2.1,1.5,'#2f3b44',p[0]+.02,.1,p[1],g)});
  [[6.4,11.2],[-4,11.4]].forEach(p=>{box(1.3,.4,1.3,'#b9756a',p[0],0,p[1],g);cyl(.18,.24,2.2,'#6b5138',p[0],.4,p[1],g,7);const t=new T.Mesh(new T.IcosahedronGeometry(1.6,0),M('#4f9f45'));t.position.set(p[0],3.6,p[1]);t.castShadow=true;g.add(t)})})();