// Axis in front of the Auditorium, from the photo: brick walk with hedges and stone flower urns, clipped topiary, and the pink stone marker framing the fountain
(function(){const c=W(1360,578),g=new T.Group();g.position.set(c[0],0,c[1]);scene.add(g);const PKS='#e6aa9a',ST='#d9d6cf';
  const br=box(16.5,.06,3.4,'#d99a84',.6,.05,0,g);br.castShadow=false;for(let i=0;i<6;i++){const b=box(.5,.07,3.4,'#f0e2d0',-6.2+i*2.7,.05,0,g);b.castShadow=false}
  [-1,1].forEach(sd=>{box(15,.25,.4,'#b9756a',.9,0,sd*2,g);box(12.4,.75,.8,'#5fae4a',-.4,.1,sd*2.7,g);
    for(let i=0;i<4;i++){const x=-4.6+i*3.9,z=sd*3.7;box(.7,1,.7,ST,x,0,z,g);const u=new T.Mesh(new T.CylinderGeometry(.95,.4,.5,14),M('#c9c6c0'));u.position.set(x,1.25,z);u.castShadow=true;g.add(u);
      const f=new T.Mesh(new T.SphereGeometry(.6,10,6),M(['#ff8fb1','#f2c744','#e8563f','#b58bc9'][i]));f.scale.y=.3;f.position.set(x,1.52,z);g.add(f)}
    [-9.5,-7.4].forEach((x,k)=>{const z=sd*(5.2+k*1.2);cyl(.12,.16,2.6,'#6b4f35',x,0,z,g,6);[[.95,.9],[.75,1.7],[.55,2.4],[.4,2.95]].forEach(q=>{const m=new T.Mesh(new T.SphereGeometry(q[0],9,7),M('#2f7d3a'));m.scale.y=.55;m.position.set(x,q[1],z);m.castShadow=true;g.add(m)})})});
  // marker, from the close-up photo: two pink granite halves forming a rounded slab with a scalloped arch opening you can walk through,
  // a slot with rungs at the top, and two inscribed plaques (school motto on the left, founding record on the right) facing the library side
  const mk=new T.Group();mk.position.set(9.9,.06,0);mk.rotation.y=Math.PI/2;mk.scale.setScalar(1.15);g.add(mk);
  const sh=new T.Shape();sh.moveTo(-2.15,0);sh.lineTo(-2.15,.45);sh.lineTo(-1.95,.6);sh.lineTo(-1.95,1);sh.lineTo(-2.15,1.15);sh.lineTo(-2.15,3.45);sh.quadraticCurveTo(-2.15,3.9,-1.7,3.9);sh.lineTo(-.5,3.9);sh.lineTo(-.5,5.2);sh.lineTo(-.14,5.2);sh.lineTo(-.14,3.2);
  const A=[97,124,151,178,205],cx=0,cy=1.95,pt=(d,r)=>[cx+Math.cos(d*Math.PI/180)*r,cy+Math.sin(d*Math.PI/180)*r];
  for(let k=0;k<A.length-1;k++){const c=pt((A[k]+A[k+1])/2,1.95),e=pt(A[k+1],1.28);sh.quadraticCurveTo(c[0],c[1],e[0],e[1])}
  sh.lineTo(-.62,1.38);sh.lineTo(-.62,0);sh.closePath();
  const ge=new T.ExtrudeGeometry(sh,{depth:.8,bevelEnabled:false,curveSegments:10}),h1=new T.Mesh(ge,M(PKS)),h2=new T.Mesh(ge,M(PKS));h2.rotation.y=Math.PI;h2.position.z=.8;[h1,h2].forEach(m=>{m.castShadow=m.receiveShadow=true;mk.add(m)});
  [4.25,4.6,4.95].forEach(y=>{const r=new T.Mesh(new T.CylinderGeometry(.045,.045,.34,6),M('#c9ccd0'));r.rotation.z=Math.PI/2;r.position.set(0,y,.4);mk.add(r)});
  const plaque=(lines,size,x)=>{const cv=document.createElement('canvas');cv.width=128;cv.height=176;const c=cv.getContext('2d');c.fillStyle='#a8452f';c.fillRect(0,0,128,176);c.strokeStyle='rgba(60,20,10,.5)';c.lineWidth=3;c.strokeRect(2,2,124,172);
    c.fillStyle='#e9c46a';c.font=`bold ${size}px "Noto Serif TC","PMingLiU","Noto Sans TC",serif`;c.textAlign='center';c.textBaseline='middle';const n=lines?lines.length:1,cw=128/(n+.4);
    if(!lines){for(let ci=0;ci<8;ci++)for(let ri=0;ri<13;ri++)c.fillRect(14+ci*13.5,16+ri*11.5,7,7);lines=[]}   // founding inscription: shown as small gold characters, too fine to read at this scale
    lines.forEach((t,ci)=>{const X=128-(ci+.7)*cw;[...t].forEach((ch,ri)=>c.fillText(ch,X,(ri+.75)*size*1.12+(176-t.length*size*1.12)/2-size*.2))});
    const p=new T.Mesh(new T.PlaneGeometry(.95,1.3),new T.MeshLambertMaterial({map:new T.CanvasTexture(cv)}));p.rotation.y=Math.PI;p.position.set(x,.72,-.012);mk.add(p)};
  plaque(['校訓','積極創新','修德澤人'],30,1.28);plaque(null,0,-1.28);
  box(1.6,.06,6.6,'#e3c9b4',10.3,.02,0,g).castShadow=false})();
(function(){const c=W(1280,578);for(let i=0;i<8;i++){const m=new T.Mesh(new T.RingGeometry(15.6+i*.8,16.4+i*.8,56,1,Math.PI*.87,Math.PI*.26),M(i%2?'#b9756a':'#d9a08c'));m.rotation.x=-Math.PI/2;m.position.set(c[0],.1+i*.11,c[1]);m.receiveShadow=true;scene.add(m)}
  rectAt(1284,662,6.4,13,'#e9c9b6',.066);[638,650,662,674,686].forEach((py,k)=>rectAt(1284,py,k%2?4.4:6.4,.9,'#c98f86',.076));rectAt(1284,662,.9,13,'#c98f86',.076)})();
(function(){const c=W(1414.5,580);disc(4.9,'#f3ead8',c[0],.09,c[1]);const r=new T.Mesh(new T.RingGeometry(4.9,5.25,48),M('#c98f86'));r.rotation.x=-Math.PI/2;r.position.set(c[0],.1,c[1]);scene.add(r);
  new T.TextureLoader().load(EMBLEM,t=>{const m=new T.Mesh(new T.PlaneGeometry(8.2,7.8),new T.MeshBasicMaterial({map:t,transparent:true,alphaTest:.4}));m.rotation.x=-Math.PI/2;m.rotation.z=-Math.PI/2;m.position.set(c[0],.13,c[1]);scene.add(m)})})();   // university emblem set into the paving in front of the Auditorium
// Auditorium: symmetrical brick hall with gabled portico
rectAt(1339,721.5,18.8,7.9,'#aee58f',.07);(function(){const c=W(1340,775);[[14.4,58],[19.1,40],[23.8,40]].forEach(q=>{const a0=q[1]*Math.PI/180,m=new T.Mesh(new T.RingGeometry(q[0]-.3,q[0]+.3,56,1,a0,Math.PI-2*a0),M('#f3efe6'));m.rotation.x=-Math.PI/2;m.position.set(c[0],.078,c[1]);m.receiveShadow=true;scene.add(m)});const r=W(1352,728),st=new T.Mesh(new T.DodecahedronGeometry(1,0),new T.MeshLambertMaterial({color:'#9c9a94',flatShading:true}));st.scale.set(1.2,1,.9);st.position.set(r[0],.7,r[1]);st.castShadow=true;scene.add(st)})();   // the broad lawn between the Administration Building and Social Sciences, crossed by curving paths
(function(){[[1378,712,0],[1379,734,1]].forEach(q=>{const p=W(q[0],q[1]);cyl(.18,.22,1.2,'#6b5138',p[0],0,p[1],scene,6);const t=new T.Mesh(q[2]?new T.ConeGeometry(1.3,4,8):new T.IcosahedronGeometry(1.5,0),M(q[2]?'#3f8f48':'#5fb04e'));t.position.set(p[0],q[2]?3.1:2.6,p[1]);t.castShadow=true;scene.add(t)})})();   // lawn plaza south of the Administration Building
(function(){const g=G('aud',-Math.PI/2),BR='#c0705a',ST='#d9d2c4',RT='#c9543f',SOL='#27467a';   // after the aerial photo: brick hall with a tall hipped stage block, solar roofs, stepped front and a glazed gabled portico facing the emblem plaza
  block(17,7.6,12,BR,0,0,-1,g,5,'#e6ddcd');[2.6,5.2].forEach(y=>box(17.2,.22,12.2,ST,0,y,-1,g));box(17.4,.3,12.4,ST,0,7.6,-1,g);
  block(9.4,10.4,10,BR,0,0,-1.6,g,6,'#e6ddcd');box(9.8,.3,10.4,ST,0,10.4,-1.6,g);pyr(10.2,2.4,10.8,RT,0,10.7,-1.6,g);
  [-6.5,6.5].forEach(x=>{const p=box(3.4,.08,8.6,SOL,x,7.95,-1.2,g);p.rotation.z=x<0?.12:-.12;for(let k=0;k<4;k++)box(3.4,.1,.06,'#9fb4cf',x,8,-4.4+k*2.15,g)});
  block(12.5,5.2,3,BR,0,0,6.2,g,3,'#e6ddcd');box(12.8,.3,3.3,ST,0,5.2,6.2,g);[-7.4,7.4].forEach(x=>{box(2.6,6.4,2.6,BR,x,0,5.6,g);box(2.9,.3,2.9,ST,x,6.4,5.6,g)});
  box(8.4,.5,3.6,ST,0,4.2,9,g);cols(g,4,7,10.4,4.2,.36,ST);box(7.4,3,.2,'#3d4a54',0,.6,7.9,g);
  (()=>{const sh=new T.Shape();sh.moveTo(-4.3,0);sh.lineTo(4.3,0);sh.lineTo(0,2);sh.closePath();const m=new T.Mesh(new T.ExtrudeGeometry(sh,{depth:3.8,bevelEnabled:false}),M(ST));m.position.set(0,4.7,7.1);m.castShadow=true;g.add(m);
    const gl=new T.Mesh(new T.ShapeGeometry((()=>{const q=new T.Shape();q.moveTo(-3.3,0);q.lineTo(3.3,0);q.lineTo(0,1.5);q.closePath();return q})()),M('#7fb0c4'));gl.position.set(0,4.85,10.92);g.add(gl)})();
  box(3.2,3,2.6,'#f1e6e2',-5.4,0,8.6,g);box(3.4,.25,2.8,'#e79aa6',-5.4,3,8.6,g);
  for(let i=0;i<4;i++)box(9.4-i*.5,.2,.6,ST,0,.6-i*.2,11.3+i*.6,g);box(10,.6,2.2,'#d8cfc0',0,0,10,g)})();