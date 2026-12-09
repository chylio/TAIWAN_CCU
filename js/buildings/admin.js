// Administration Building, modelled from site photos: battered pink-tile pyramid on a two-storey podium, grey concrete ribs and curved corner fins,
// four corner pavilions with flared caps, scalloped entrance portico facing the library (west), sky-bridges behind leading to the bell and drum towers.
(function(){const g=G('admin',-Math.PI/2);g.scale.setScalar(.8);const PK='#e9b99c',PK2='#dba789',CN='#a3a19b',CD='#86847f',GL='#3d4a54';
  // sloped block with one window bay per unit and one balcony row per floor
  const tcv=document.createElement('canvas');tcv.width=tcv.height=64;(c=>{c.fillStyle=PK;c.fillRect(0,0,64,64);c.strokeStyle='rgba(150,100,80,.25)';c.lineWidth=1;for(let k=0;k<64;k+=8){c.beginPath();c.moveTo(k,0);c.lineTo(k,64);c.moveTo(0,k);c.lineTo(64,k);c.stroke()}
    c.fillStyle=CN;c.fillRect(0,0,64,5);c.fillStyle='#55626b';c.fillRect(0,5,64,17);c.fillStyle=GL;c.fillRect(5,7,25,14);c.fillRect(34,7,25,14);c.fillStyle='rgba(255,255,255,.22)';c.fillRect(5,7,9,14);c.fillRect(34,7,9,14);c.fillStyle=CD;c.fillRect(0,22,64,3);c.fillStyle='rgba(120,70,50,.18)';c.fillRect(31,25,2,39)})(tcv.getContext('2d'));
  const ttx=new T.CanvasTexture(tcv);ttx.wrapS=ttx.wrapT=T.RepeatWrapping;const TM=new T.MeshLambertMaterial({map:ttx});
  function frust(wb,db,wt,dt,h,m,x,y,z,par,bays=1,floors=1){const P=[],U=[],I=[],B=(a,b)=>[a*wb/2,0,b*db/2],Q=(a,b)=>[a*wt/2,h,b*dt/2];
    const f=(a,b,c,d)=>{const n=P.length/3;[a,b,c,d].forEach(p=>P.push(...p));U.push(0,0,bays,0,bays,floors,0,floors);I.push(n,n+1,n+2,n,n+2,n+3)};
    f(B(-1,1),B(1,1),Q(1,1),Q(-1,1));f(B(1,1),B(1,-1),Q(1,-1),Q(1,1));f(B(1,-1),B(-1,-1),Q(-1,-1),Q(1,-1));f(B(-1,-1),B(-1,1),Q(-1,1),Q(-1,-1));f(Q(-1,1),Q(1,1),Q(1,-1),Q(-1,-1));
    const ge=new T.BufferGeometry();ge.setAttribute('position',new T.Float32BufferAttribute(P,3));ge.setAttribute('uv',new T.Float32BufferAttribute(U,2));ge.setIndex(I);ge.computeVertexNormals();
    const me_=new T.Mesh(ge,typeof m==='string'?M(m):m);me_.position.set(x,y,z);me_.castShadow=me_.receiveShadow=true;par.add(me_);return me_}
  const cap=(w,x,y,z,par)=>{frust(w*.62,w*.62,w,w,.6,CN,x,y,z,par);box(w*1.04,.2,w*1.04,CD,x,y+.6,z,par)};   // flared concrete capital
  // raised base, podium, pyramid
  box(20,1,20,'#b9b5aa',0,0,0,g);block(17,2.4,17,PK,0,1,0,g,2,GL);box(17.6,.3,17.6,CN,0,3.4,0,g);
  frust(15,15,8.6,8.6,6,TM,0,3.7,0,g,10,5);box(10,.32,10,CD,0,9.7,0,g);box(9.2,.2,9.2,CN,0,10.02,0,g);
  frust(8,8,6.6,6.6,2.2,TM,0,10.2,0,g,6,2);box(8.3,.3,8.3,CD,0,12.4,0,g);
  [[-2.6,-2.6],[2.6,-2.6],[-2.6,2.6],[2.6,2.6]].forEach(p=>box(.7,1.3,.7,CN,p[0],12.7,p[1],g));box(5.9,.3,.6,CN,0,13.5,2.6,g);box(5.9,.3,.6,CN,0,13.5,-2.6,g);box(.6,.3,5.9,CN,2.6,13.5,0,g);box(.6,.3,5.9,CN,-2.6,13.5,0,g);
  box(4.2,1,4.2,PK2,0,12.7,0,g);frust(6.2,6.2,8.8,8.8,.55,CN,0,14,0,g);box(9.1,.22,9.1,CD,0,14.55,0,g);
  cyl(.04,.04,1.6,'#e9ecee',0,14.77,0,g,6);box(.95,.58,.04,'#d8262c',.5,15.75,0,g);box(.45,.3,.05,'#17357f',.26,16.03,0,g);
  // on each of the four faces: two concrete ribs running up the slope; on each corner: a curved fin sweeping down to the pavilion
  const th=Math.atan(3.2/6),L=Math.hypot(3.2,6);
  for(let k=0;k<4;k++){const q=new T.Group();q.rotation.y=k*Math.PI/2;g.add(q);
    [-1.7,1.7].forEach(x=>{const r=box(.62,L+.3,.8,CN,x,0,0,q);r.position.set(x,6.7,5.95);r.rotation.x=-th;box(.9,.5,1.1,CD,x,3.5,7.6,q);box(.8,.6,.9,CD,x,9.4,4.4,q)});
    const sh=new T.Shape();sh.moveTo(10.2,3.6);sh.lineTo(11.6,3.6);sh.quadraticCurveTo(11.9,7.4,6.6,9.7);sh.lineTo(5.9,9.7);sh.closePath();
    const fin=new T.Mesh(new T.ExtrudeGeometry(sh,{depth:.6,bevelEnabled:false,curveSegments:14}),M(CN));fin.position.z=-.3;fin.castShadow=true;const fg=new T.Group();fg.rotation.y=-Math.PI/4;fg.add(fin);q.add(fg);
    // corner pavilion: tiled shaft with concrete bands, open top storey, flared cap
    const px=8.3;block(2.6,3.2,2.6,PK,px,1,px,q,2,GL);box(2.9,.25,2.9,CN,px,4.2,px,q);box(2.6,.9,2.6,PK2,px,4.45,px,q);
    [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(p=>box(.45,1,.45,CN,px+p[0],5.35,px+p[1],q));cap(3.9,px,6.35,px,q)}
  // entrance portico on the front (towards the library): piers, scalloped lintels, heavy tiered canopy, wide steps
  box(9,1,4.6,'#b9b5aa',0,0,12.2,g);[[-3.5,10.6],[3.5,10.6],[-3.5,13.8],[3.5,13.8]].forEach(p=>{box(.95,2.7,.95,CN,p[0],1,p[1],g);frust(1.5,1.5,.95,.95,.5,CD,p[0],1,p[1],g)});
  const arch=(w,x,z,ry)=>{const a=w/2,sh=new T.Shape();sh.moveTo(-a,3.75);sh.lineTo(a,3.75);sh.lineTo(a,2.0);sh.quadraticCurveTo(a-.25,2.75,a-.9,2.85);sh.quadraticCurveTo(a-1.1,3.2,a-1.7,3.2);sh.lineTo(-a+1.7,3.2);
    sh.quadraticCurveTo(-a+1.1,3.2,-a+.9,2.85);sh.quadraticCurveTo(-a+.25,2.75,-a,2.0);sh.closePath();const m=new T.Mesh(new T.ExtrudeGeometry(sh,{depth:.5,bevelEnabled:false,curveSegments:8}),M(CN));m.position.set(x,0,z);m.rotation.y=ry;m.castShadow=true;g.add(m)};
  arch(6.1,0,13.55,0);arch(2.3,-3.75,12.2,Math.PI/2);arch(2.3,3.25,12.2,Math.PI/2);
  frust(7.8,4.6,8.6,5.2,.4,CN,0,3.7,12.1,g);frust(8.6,5.2,9.4,5.8,.4,CD,0,4.1,12.1,g);box(9.6,.16,5.9,CN,0,4.5,12.1,g);
  const roll=(len,x,y,z,ry)=>{const m=new T.Mesh(new T.CylinderGeometry(.2,.2,len,10),M(CD));m.rotation.set(0,ry,Math.PI/2);m.position.set(x,y,z);m.castShadow=true;g.add(m)};
  [0,.3].forEach((d,i)=>{roll(9.6-i*.5,0,4.45-d,15.05-i*.22,0);roll(5.9-i*.5,-4.8+i*.22,4.45-d,12.1,Math.PI/2);roll(5.9-i*.5,4.8-i*.22,4.45-d,12.1,Math.PI/2)});
  box(7.6,.22,4.3,CD,0,4.66,11.9,g);frust(7.2,4,5.6,2.8,.5,CN,0,4.88,11.9,g);box(5.8,.14,3,CD,0,5.38,11.9,g);
  for(let i=-3;i<=3;i++)box(.22,.2,5.7,CD,i*1.3,4.66,12.1,g);
  box(4.2,2.5,.25,GL,0,1,9.05,g);[-1.4,0,1.4].forEach(x=>box(.14,2.5,.3,CN,x,1,9.08,g));box(4.6,.3,.5,CN,0,3.5,9.1,g);box(7,1.2,2.4,PK2,0,3.4,9.6,g);
  for(let i=0;i<7;i++)box(7.4,.145,.42,'#c9c5ba',0,i*.143,17.1-i*.42,g);
  [-1,1].forEach(sd=>{for(let i=0;i<6;i++)box(2.6,.167,.4,'#c9c5ba',sd*7.2,i*.167,12.4-i*.4,g);box(.5,1.3,3,CN,sd*5.7,0,11.4,g);box(.5,1.3,3,CN,sd*8.7,0,11.4,g)});
  // cypress shrubs along the base, lamp-lit entrance sign
  [[-5.9,14.3,1.7],[-6.8,15.5,1.4],[6,14.2,1.8],[6.9,15.4,1.4],[-9.4,10.9,1.7],[9.6,10.8,1.8],[-10.6,6,1.6],[10.6,5,1.7],[-10.7,-3,1.8],[10.7,-4,1.6]].forEach(p=>{const c=new T.Mesh(new T.ConeGeometry(.75,p[2]*1.5,9),M('#2f6b3f'));c.position.set(p[0],.4+p[2]*.75,p[1]);c.castShadow=true;g.add(c)});
  const scv=document.createElement('canvas');scv.width=64;scv.height=160;(c=>{c.fillStyle='#22313a';c.fillRect(0,0,64,160);c.fillStyle='#f29b2c';c.fillRect(0,0,64,10);c.fillStyle='#fff';c.font='bold 30px "Noto Sans TC","Microsoft JhengHei",sans-serif';c.textAlign='center';c.textBaseline='middle';[...'行政大樓'].forEach((ch,i)=>c.fillText(ch,32,34+i*34))})(scv.getContext('2d'));
  const sg=new T.Mesh(new T.BoxGeometry(.75,1.9,.14),[M('#22313a'),M('#22313a'),M('#22313a'),M('#22313a'),new T.MeshLambertMaterial({map:new T.CanvasTexture(scv)}),M('#22313a')]);sg.position.set(5.2,.95,17.3);sg.castShadow=true;g.add(sg);
  // roof terrace on the top slab
  [[0,4.3,8.8,.22],[0,-4.3,8.8,.22],[4.3,0,.22,8.8],[-4.3,0,.22,8.8]].forEach(q=>box(q[2],.4,q[3],CN,q[0],14.77,q[1],g));box(2.2,.8,1.6,'#cfd3d6',1.6,14.77,-1.2,g);box(1.2,.6,1.2,'#b9bdc0',-1.8,14.77,1.4,g);
  // from the close aerial photo: a balcony ledge with planter boxes at every floor of the pyramid, stepped terraces with concrete planters along both flanks, and tiers of pale curved steps in the rear court
  for(let k=1;k<=4;k++){const hw=7.5-k*.64*1.0,y=3.7+k*1.2;box(hw*2+.7,.13,hw*2+.7,CD,0,y-.06,0,g);for(let f=0;f<4;f++){const q=new T.Group();q.rotation.y=f*Math.PI/2;g.add(q);[-.62,-.2,.2,.62].forEach((u,i)=>{if((i+k)%2)return;box(1.1,.22,.3,'#8f8d88',u*hw*1.25,y+.06,hw+.2,q);box(.95,.2,.2,'#5fa052',u*hw*1.25,y+.26,hw+.2,q)})}}
  [-1,1].forEach(sd=>{[0,1].forEach(i=>box(2.2-i*.2,.5,13-i*2.4,'#b9b5aa',sd*(11.1+i*1.9),0,-1+i*.4,g).position.y=.25-i*.2+.0);[-5.5,-1.8,1.9,5.6].forEach((z,i)=>{box(1.3,.7,1.3,CN,sd*11.1,.5,z-1,g);const b=new T.Mesh(new T.IcosahedronGeometry(.62,0),M(i%2?'#4f9f45':'#3f8f48'));b.position.set(sd*11.1,1.6,z-1);g.add(b)})});
  [[1,1.6,.22],[1.75,2.35,.4],[2.5,3.1,.58]].forEach(q=>{const m=new T.Mesh(new T.RingGeometry(q[0],q[1],28,1,0,Math.PI),M('#ece8df'));m.rotation.x=-Math.PI/2;m.position.set(0,q[2],-13.2);m.receiveShadow=true;g.add(m);const w=new T.Mesh(new T.CylinderGeometry(q[1],q[1],.18,28,1,true,Math.PI/2,Math.PI),M('#d6d2c8'));w.position.set(0,q[2]-.09,-13.2);g.add(w)});
  [[-5.6,-17.6],[-3.4,-16.2],[-1.6,-17.4]].forEach(p=>{const b=new T.Mesh(new T.IcosahedronGeometry(.55,0),M('#4f9f45'));b.position.set(p[0],5.85,p[1]);g.add(b)});
  // behind the pyramid, after the aerial photo: two-storey bridge wings on columns either side of a curved courtyard, a rear block with a planted roof, capped corner pavilions, and the slender bell and drum towers side by side at the north-east corner
  [-5.7,5.7].forEach(x=>{[3.7,6.3].forEach((y,i)=>{box(5-i*.6,.42,5.6,CN,x,y,-10.9,g);block(3.8-i*.6,2.1,4.6,PK,x,y+.42,-10.9,g,1,GL)});box(4.2,.3,5,CN,x,8.82,-10.9,g);
    [-1.7,1.7].forEach(e=>{[-9.2,-12.6].forEach(z=>{box(.7,3.7,.7,PK,x+e,0,z,g);frust(1.5,1.5,.75,.75,.7,CN,x+e,0,z,g);frust(.75,.75,1.3,1.3,.4,CN,x+e,3.3,z,g)})})});
  (()=>{const fl=new T.Mesh(new T.CircleGeometry(3.3,28,0,Math.PI),M('#d9d5cb'));fl.rotation.x=-Math.PI/2;fl.position.set(0,.12,-13.2);g.add(fl);
    const rf=new T.Mesh(new T.RingGeometry(2.5,3.5,28,1,0,Math.PI),M('#7fb9c9'));rf.rotation.x=-Math.PI/2;rf.position.set(0,3.75,-13.2);g.add(rf);
    for(let k=0;k<=8;k++){const a=Math.PI*k/8;box(.28,3.6,.28,CN,Math.cos(a)*3.4,.12,-13.2-Math.sin(a)*3.4+0,g)}
    for(let k=0;k<=6;k++){const a=Math.PI*k/6;box(.9,.3,.5,CN,Math.cos(a)*3.4,3.6,-13.2-Math.sin(a)*3.4,g).rotation.y=a}})();
  box(7,.42,1.6,CN,0,3.7,-8.9,g);
  block(18.4,5,5.6,PK,0,0,-16.9,g,4,GL);box(18.9,.3,6,CN,0,5,-16.9,g);box(8.6,.14,4,'#7fae7a',-3.6,5.3,-16.9,g);box(8.9,.4,.2,CN,-3.6,5.3,-14.85,g);
  block(7.4,2.6,4.6,PK,4.6,5.3,-16.9,g,2,GL);box(7.8,.3,5,CN,4.6,7.9,-16.9,g);box(2,.7,1.4,'#cfd3d6',4.6,8.2,-16.9,g);
  [[-9,-13.9,5.4],[9,-13.9,5.4],[-9,-19.6,6.2]].forEach(p=>{box(2.4,p[2],2.4,PK,p[0],0,p[1],g);box(2.7,.25,2.7,CN,p[0],p[2]*.5,p[1],g);cap(3.5,p[0],p[2],p[1],g)});
  [[7.3,-20.6,12.6],[10.3,-18.6,11.4]].forEach(t=>{const x=t[0],z=t[1],h=t[2];box(2.1,h,2.1,PK,x,0,z,g);[3,6,9].forEach(y=>box(2.4,.26,2.4,CN,x,y,z,g));[[0,1.06],[0,-1.06]].forEach(q=>box(.9,h-2,.08,GL,x,1,z+q[1],g));
    [[-.8,-.8],[.8,-.8],[-.8,.8],[.8,.8]].forEach(q=>box(.38,1.3,.38,CN,x+q[0],h,z+q[1],g));cap(3.6,x,h+1.3,z,g);box(1.3,.8,1.3,PK2,x,h+2.1,z,g);cap(2.3,x,h+2.9,z,g)})})();
const brickKit=(g,BR,F,band)=>{const ST='#d6c9b6',cvs=fn=>{const t=document.createElement('canvas');t.width=t.height=64;fn(t.getContext('2d'));const x=new T.CanvasTexture(t);x.wrapS=x.wrapT=T.RepeatWrapping;return x};
  const bricks=x=>{x.fillStyle=BR;x.fillRect(0,0,64,64);x.fillStyle='rgba(50,15,10,.11)';for(let r=0;r<8;r++){x.fillRect(0,r*8+7,64,1);for(let k=0;k<4;k++)x.fillRect(k*16+(r%2?8:0),r*8,1,7)}if(band){x.fillStyle='#d9cdb4';x.fillRect(0,0,64,5);x.fillStyle='rgba(0,0,0,.14)';x.fillRect(0,5,64,1)}};
  const WIN=cvs(x=>{bricks(x);x.fillStyle='#cdbfaa';x.fillRect(6,14,52,28);x.fillStyle='#39464f';x.fillRect(8,16,48,24);x.fillStyle='#51616b';x.fillRect(8,16,48,7);x.fillStyle='#cdbfaa';x.fillRect(23,16,2,24);x.fillRect(39,16,2,24);x.fillRect(4,42,56,3);x.fillStyle='#d3d6d6';x.fillRect(42,47,12,8);x.fillStyle='#9aa0a2';x.fillRect(44,49,8,4)}),
    BAL=cvs(x=>{bricks(x);x.fillStyle='#2e2826';x.fillRect(3,8,58,34);x.fillStyle='#b9a58d';x.fillRect(12,14,14,28);x.fillRect(38,14,14,28);x.fillStyle=BR;x.fillRect(0,40,64,24);x.fillStyle=ST;x.fillRect(0,38,64,3);x.fillStyle='rgba(50,15,10,.13)';for(let r=0;r<3;r++)x.fillRect(0,47+r*6,64,1)}),
    SML=cvs(x=>{bricks(x);x.fillStyle='#39464f';x.fillRect(26,20,12,18);x.fillStyle='#cdbfaa';x.fillRect(24,38,16,2)}),TX={w:WIN,b:BAL,s:SML,p:null,
    q:cvs(x=>{bricks(x);x.fillStyle='#2b363e';x.fillRect(11,22,13,16);x.fillRect(40,22,13,16);x.fillStyle='#d9cdb4';x.fillRect(10,38,15,2);x.fillRect(39,38,15,2)}),
    l:cvs(x=>{bricks(x);x.fillStyle='#3a2a26';for(let i=0;i<3;i++)for(let j=0;j<3;j++)x.fillRect(15+i*13,15+j*13,8,8)}),
    r:cvs(x=>{bricks(x);x.fillStyle='#27313a';x.fillRect(0,12,64,34);x.fillStyle='#3d4b56';x.fillRect(0,12,64,9);x.fillStyle='#8a9299';for(let k=0;k<4;k++)x.fillRect(k*16,12,2,34)}),
    c:cvs(x=>{x.fillStyle='#96948e';x.fillRect(0,0,64,64);x.fillStyle='rgba(0,0,0,.1)';x.fillRect(0,0,64,2);x.fillStyle='#2b363e';x.fillRect(9,16,46,30);x.fillStyle='#b9bbb8';for(let k=1;k<4;k++)x.fillRect(9+k*11.5,16,2,30);x.fillRect(9,30,46,2)})};
  const fm=(k,rx,ry)=>{if(k==='p')return M(BR);const t=TX[k].clone();t.needsUpdate=true;t.repeat.set(Math.max(1,Math.round(rx)),ry);return new T.MeshLambertMaterial({map:t})};
  const mass=(w,d,x,z,fl,faces='wwww',y=0)=>{const top=M(BR),f=(i,len)=>fm(faces[i],len/2,fl),m=new T.Mesh(new T.BoxGeometry(w,fl*F,d),[f(1,d),f(3,d),top,top,f(2,w),f(0,w)]);m.position.set(x,y+fl*F/2,z);m.castShadow=m.receiveShadow=true;g.add(m);return y+fl*F};
  const parapet=(w,d,x,y,z,roof='#b9b4a8')=>{box(w-.2,.1,d-.2,roof,x,y,z,g);[[w,.18,0,d/2-.09],[w,.18,0,-d/2+.09],[.18,d,w/2-.09,0],[.18,d,-w/2+.09,0]].forEach(q=>{box(q[0],.45,q[1],BR,x+q[2],y,z+q[3],g);box(q[0]+.06,.08,q[1]+.06,ST,x+q[2],y+.45,z+q[3],g)})};
  const green=(x,y,z,n=3)=>{for(let k=0;k<n;k++){const b=new T.Mesh(new T.IcosahedronGeometry(.42+k%2*.12,0),M(k%2?'#4f9f45':'#3f8f48'));b.position.set(x+k*.9,y+.45,z+(k%2)*.5);g.add(b)}};
  return{mass,parapet,green,ST}};