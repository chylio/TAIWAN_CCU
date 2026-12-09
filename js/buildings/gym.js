// Gymnasium: brick tower, glass hall, exposed red steel trusses
(function(){const g=G('gym',-Math.PI/2),RD='#d8452f',BR='#c8765f',WH='#f4f3ee',GL='#8fc3cf';   // local +z = west (front), local +x = south
  // sports hall: brick box with a big arched window on the front, under an exposed red steel space-frame roof
  box(16,6.4,13,BR,-9,0,0,g);box(16.4,.5,13.4,'#e9dccb',-9,5.2,0,g);const arch=new T.Mesh(new T.CircleGeometry(2.6,20,0,Math.PI),M('#2f3940'));arch.position.set(-9,.6,6.52);g.add(arch);box(5.4,.6,.1,'#2f3940',-9,0,6.52,g);
  for(let i=0;i<8;i++){const x=-17.6+i*2.46;box(.26,.26,15.6,RD,x,8.6,0,g);box(.26,.26,15.6,RD,x,6.7,0,g);for(let k=0;k<8;k++){const b=box(.2,2.2,.2,RD,x,6.7,-6.8+k*1.95,g);b.rotation.x=k%2?.5:-.5}}
  [-7.6,-3.8,0,3.8,7.6].forEach(z=>{box(17.6,.24,.24,RD,-9,8.6,z,g);box(17.6,.24,.24,RD,-9,6.7,z,g);for(let k=0;k<7;k++){const b=box(2.6,.18,.18,RD,-16.4+k*2.46,7.65,z,g);b.rotation.z=k%2?.7:-.7}});
  box(17.2,.12,15.2,'#f1ece4',-9,8.4,0,g);[-7.6,7.6].forEach(z=>{const l=box(.3,9.6,.3,RD,-19.2,0,z,g);l.rotation.z=-.22;const d=box(.22,9,.22,RD,-18.4,.2,z,g);d.rotation.z=.25});
  // tower with the name sign
  box(2.8,10.6,2.8,BR,.8,0,5.6,g);box(3.2,.4,3.2,'#b9b0a0',.8,10.6,5.6,g);box(2.2,.8,2.2,BR,.8,11,5.6,g);
  const cv=document.createElement('canvas');cv.width=64;cv.height=200;const c=cv.getContext('2d');c.fillStyle='#b9654f';c.fillRect(0,0,64,200);c.fillStyle='#fff';c.font='bold 44px "Noto Sans TC","Microsoft JhengHei",sans-serif';c.textAlign='center';c.textBaseline='middle';[...'體育館'].forEach((ch,k)=>c.fillText(ch,32,40+k*60));
  const sg=new T.Mesh(new T.PlaneGeometry(1.5,4.6),new T.MeshLambertMaterial({map:new T.CanvasTexture(cv)}));sg.position.set(.8,6.6,7.02);g.add(sg);
  // two glazed pool halls with white piers and rows of red roof fins; the southern one stands forward
  const hall=(x,z,w,n)=>{block(w,6,9,'#dfeef0',x,0,z,g,2,GL);box(w+.4,.3,9.4,WH,x,6,z,g);for(let i=0;i<=n;i++)box(.5,6,.5,WH,x-w/2+i*w/n,0,z+4.5,g);
    for(let i=0;i<n;i++){const fx=x-w/2+(i+.5)*w/n,sh=new T.Shape();sh.moveTo(-4.9,0);sh.lineTo(4.9,0);sh.lineTo(4.9,2.2);sh.closePath();const f=new T.Mesh(new T.ExtrudeGeometry(sh,{depth:.3,bevelEnabled:false}),M(RD));f.rotation.y=-Math.PI/2;f.position.set(fx+.15,6.3,z);f.castShadow=true;g.add(f)}};
  hall(8.2,-1.5,11,5);hall(20.6,1.5,12.5,6);
  // white colonnades linking the three parts, forecourt, and the outdoor pool with its curved colonnade and palms
  [[9,5.2,17,2.9],[10,8,20,2.2]].forEach(q=>{box(q[2],.3,1.8,WH,q[0],q[3],q[1],g);for(let i=0;i<=8;i++)box(.34,q[3],.34,WH,q[0]-q[2]/2+.4+i*(q[2]-.8)/8,0,q[1]+.6,g)});
  const pv=box(15,.08,6,'#e6dccb',6,0,11.5,g);pv.castShadow=false;
  const dk=box(10.5,.12,6.6,WH,21,0,10.2,g);dk.castShadow=false;const w=new T.Mesh(new T.PlaneGeometry(9.2,5.2),waterMat);w.rotation.x=-Math.PI/2;w.position.set(21,.14,10.2);g.add(w);
  for(let i=-2;i<=2;i++){const m=new T.Mesh(new T.PlaneGeometry(9.2,.08),new T.MeshBasicMaterial({color:'#ffffff'}));m.rotation.x=-Math.PI/2;m.position.set(21,.16,10.2+i*.9);g.add(m)}
  for(let i=0;i<9;i++){const a=Math.PI*(.62+i*.6/8),px=19+Math.cos(a)*-7.6,pz=7.5+Math.sin(a)*7.6;box(.34,2.4,.34,WH,px,0,pz,g)}
  const rb=new T.Mesh(new T.TorusGeometry(7.6,.22,6,24,Math.PI*.6),M(WH));rb.rotation.x=Math.PI/2;rb.rotation.z=-Math.PI*(.62+.6)+Math.PI;rb.position.set(19,2.5,7.5);g.add(rb);
  [[13.5,13.6],[27.4,13.2],[15,15]].forEach(p=>{cyl(.16,.22,3.4,'#9a7a55',p[0],0,p[1],g,7);const b=new T.Mesh(new T.SphereGeometry(1.5,9,7),M('#4fa85a'));b.scale.y=.45;b.position.set(p[0],3.7,p[1]);b.castShadow=true;g.add(b)})})();