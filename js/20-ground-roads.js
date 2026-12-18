/* ---------- ground ---------- */
const LAKE1=[[1128,876],[1160,871],[1224,873],[1236,848],[1266,844],[1268,908],[1232,912],[1180,908],[1140,898]].map(p=>W(p[0],p[1]));
const LAKE2=[[1294,848],[1346,846],[1402,858],[1422,876],[1388,892],[1330,904],[1294,900]].map(p=>W(p[0],p[1]));
const LAKE_Y=-2.7;   // the lake surface lies below the ground, so the boulevard crosses it on a bridge with arches
/* a flat polygon with the two lakes cut out of it */
function flatHoled(pts,c,y){const s=new T.Shape();pts.forEach((p,i)=>i?s.lineTo(p[0],-p[1]):s.moveTo(p[0],-p[1]));[LAKE1,LAKE2].forEach(L=>{const h=new T.Path();L.forEach((p,i)=>i?h.lineTo(p[0],-p[1]):h.moveTo(p[0],-p[1]));s.holes.push(h)});const g=new T.ShapeGeometry(s,24);g.rotateX(-Math.PI/2);const m=new T.Mesh(g,M(c));m.position.y=y;m.receiveShadow=true;scene.add(m);return m}
const CAMPUS=[[830,345],[700,380],[612,440],[602,505],[700,560],[652,660],[705,742],[830,772],[872,832],[958,902],[948,1012],[1280,1008],[1385,962],[1562,850],[1502,700],[1592,560],[1702,482],[1812,400],[1800,340],[1640,268],[1560,200],[1500,112],[1350,98],[1160,170],[1100,270]].map(p=>W(p[0],p[1]));
const HILL=[[1105,290],[1170,185],[1350,112],[1490,128],[1548,210],[1620,280],[1440,385],[1120,385]].map(p=>W(p[0],p[1]));
const base=flatHoled([[-1200,-1200],[1200,-1200],[1200,1200],[-1200,1200]],'#9ddb84',-.05);
flatHoled(CAMPUS,'#b3e69a',0);
flat(HILL,'#aee294',.02);
flat([[1160,250],[1250,180],[1370,160],[1440,215],[1380,300],[1240,320]].map(p=>W(p[0],p[1])),'#d2f2b8',.03);
flat([[1290,225],[1340,190],[1355,230],[1330,275],[1250,265]].map(p=>W(p[0],p[1])),'#6fb347',.04);
/* central plaza paving */
flat([[1318,548],[1485,548],[1485,608],[1318,608]].map(p=>W(p[0],p[1])),'#f1e3c8',.043);
flat([[1296,596],[1408,596],[1408,690],[1296,690]].map(p=>W(p[0],p[1])),'#f1e3c8',.043);

(function(){const c=W(1280,578),r=new T.Mesh(new T.RingGeometry(9.8,15.4,64),M('#efe6d6'));r.rotation.x=-Math.PI/2;r.position.set(c[0],.062,c[1]);r.receiveShadow=true;scene.add(r);
  [567.5,588.5].forEach(py=>{const p=W(1354,py),m=new T.Mesh(new T.PlaneGeometry(19,1.7),M('#9ad67f'));m.rotation.x=-Math.PI/2;m.position.set(p[0],.07,p[1]);m.receiveShadow=true;scene.add(m)});
  [557,578,599].forEach(py=>{const p=W(1354,py),m=new T.Mesh(new T.PlaneGeometry(22,1.9),M('#d5d6e0'));m.rotation.x=-Math.PI/2;m.position.set(p[0],.065,p[1]);m.receiveShadow=true;scene.add(m)})})();
const ROADC='#9aa1a8',PATHC='#f8ecd2';
const R=[];
const addRoad=(pp,w,c=ROADC)=>{const car=c===ROADC;if(car){road(pp,w+4.4,'#f8ecd2',.02);road(pp,w+.56,'#b9b3a6',.035)}R.push({pts:road(pp,w,c,car?.08:c===PATHC?.05:.06),w,car})};   // layers kept well apart in height so they never flicker: footpaths lowest, then sidewalk, kerb, roadway on top
/* footpaths sit under roadways, so where a path meets a road the road surface always wins */   // sidewalk, kerb, then roadway
addRoad([[640,1005],[760,1036],[1280,1036],[1500,1012],[1700,880],[1800,640],[1792,200]],6);          // County Road 106
addRoad([[560,330],[830,300],[1110,155]],5);                                                          // Nanhua Rd
addRoad([[800,312],[827,345]],3.4);
addRoad([[1280,978],[1280,796]],4.6);                                                                 // Chung-Cheng Blvd: two lanes with a median, cars only up to the Ji Ji Rd T-junction
addRoad([[827,392],[1440,392],[1472,410],[1792,410]],3.4);                                            // Xiou De Rd
addRoad([[827,345],[827,742],[852,775]],3.4);                                                         // Zen Ren Rd
addRoad([[970,392],[970,772]],3.2);                                                                   // Jian Kang Rd
addRoad([[841,577],[1118,577]],12.5,'#98de78');                                                                  // Phoenix Blvd
addRoad([[852,772],[1085,772],[1125,796],[1280,796]],3.2);                                                                  // Ji Ji Rd
addRoad([[1280,796],[1398,796]],3.2);                                                                 // east arm of the T-junction (cars)
addRoad([[1516,536],[1516,764],[1504,786],[1470,796],[1398,796]],3);                                  // Chuang Xin Rd, east of the Auditorium, curving down to Qian Zhan Rd
addRoad([[1280,935],[1160,984],[1004,984],[984,880],[998,800],[1035,772]],2,PATHC);   // dormitory footpath
addRoad([[1472,410],[1560,335],[1642,312]],2,PATHC);                                    // path up to faculty housing
addRoad([[1110,300],[1195,205],[1380,150],[1478,205],[1425,305],[1255,345],[1110,300]],1.4,PATHC);   // hill trail
addRoad([[1280,392],[1300,345]],1.4,PATHC);
addRoad([[1280,790],[1280,618]],6,PATHC);                                                           // 15: pedestrian promenade (no cars) from the T-junction to the central plaza
addRoad([[1280,538],[1280,392]],6,PATHC);                                                           // 16: boulevard north of the fountain, also on foot
[-9,-4.5,0,4.5,9].forEach(d=>{const p=W(1280+d,783);cyl(.22,.22,.9,'#e8563f',p[0],0,p[1],scene,10);cyl(.24,.24,.18,'#ffffff',p[0],.55,p[1],scene,10)});   // bollards closing the promenade to cars
rectAt(1352,821,13,3.6,'#9aa1a7');[[1318,800,'#e8563f'],[1330,800,'#ffffff'],[1346,800,'#4f9be0'],[1326,812,'#f2c744'],[1352,812,'#63b36b']].forEach(()=>{});   // car park east of the junction
addRoad([[1398,536],[1610,536],[1640,510],[1640,412]],2.8);                                                               // road south of Engineering I linking to Chuang Xin Rd
addRoad([[1246,1038],[1246,1010],[1247,1001],[1251,993],[1256,986],[1263,981],[1271,977],[1280,976],[1289,977],[1297,981],[1304,986],[1309,993],[1313,1001],[1314,1010],[1314,1038]],3);   // main gate: semicircular loop (Shennong Rd) joining the boulevard to the county road, one leg in and one leg out
road([[1280,972],[1280,915]],1,'#7ccf63',.095);road([[1280,840],[1280,818]],1,'#7ccf63',.095);                // boulevard median
(function(){const c=W(1280,1011),g=new T.Group();g.position.set(c[0],0,c[1]);scene.add(g);
  cyl(5,5.1,.22,'#c9b98a',0,.02,0,g,48);cyl(4.85,4.85,.34,'#4c7a45',0,.02,0,g,48);const hd=new T.Mesh(new T.TorusGeometry(3.75,.26,8,48),M('#9bd84a'));hd.rotation.x=Math.PI/2;hd.position.y=.42;g.add(hd);
  cyl(2.55,2.55,.4,'#ece8dc',0,.02,0,g,40);[-1,1].forEach(sd=>box(2.4,.06,.5,'#a9a59b',sd*3.7,.36,0,g));
  let sd_=5;const rn=()=>(sd_=(sd_*1664525+1013904223)>>>0)/4294967296,dots=(n,r0,r1,cols)=>cols.forEach(col=>{const im=new T.InstancedMesh(new T.SphereGeometry(.17,6,5),M(col),n),o=new T.Object3D();
    for(let k=0;k<n;k++){const a=rn()*6.283,r=r0+rn()*(r1-r0);if(Math.abs(Math.sin(a))*r<.35){o.position.set(0,-5,0)}else o.position.set(Math.cos(a)*r,.42,Math.sin(a)*r);o.updateMatrix();im.setMatrixAt(k,o.matrix)}g.add(im)});
  dots(60,4.1,4.75,['#b48ad0','#8f6fb8','#d9a6dd']);dots(36,2.75,3.4,['#e8563f','#f08a5a']);
  new T.TextureLoader().load(EMBLEM,t=>{const m=new T.Mesh(new T.PlaneGeometry(4.3,4.08),new T.MeshBasicMaterial({map:t,transparent:true,alphaTest:.4}));m.rotation.x=-Math.PI/2;m.position.y=.44;g.add(m)})})();
addRoad([[1398,628],[1398,549]],4.2,'#c4c0ba');                                            // Qian Zhan Rd in front of Management and the Administration Building: a paved walk, no cars
(function(){const m=M('#c98f86'),g=new T.PlaneGeometry(3.7,1.1);for(let py=558;py<626;py+=13){if(Math.abs(py-578)<8)continue;const p=W(1398-(py<536?(536-py)/72:0),py),b=new T.Mesh(g,m);b.rotation.x=-Math.PI/2;b.position.set(p[0],.068,p[1]);b.receiveShadow=true;scene.add(b)}
  [-9,-4.5,0,4.5,9].forEach(d=>{const p=W(1398+d*.9,626);cyl(.22,.22,.9,'#e8563f',p[0],0,p[1],scene,10)})})();   // red paver bands; bollards where the walk meets the road
addRoad([[1284,698],[1398,698]],2.8,PATHC);   // shaded avenue between the Administration Building and Social Sciences
addRoad([[1252,550],[1214,522],[1106,522],[1108,570]],2.6,PATHC);addRoad([[1252,606],[1212,638],[1106,638],[1108,584]],2.6,PATHC);   // shaded walks either side of the library, linking the fountain plaza with the Phoenix Boulevard lawn
addRoad([[846,551.5],[1107,551.5]],2.2,PATHC);addRoad([[846,602.5],[1107,602.5]],2.2,PATHC);   // shaded walks along both edges of the Phoenix Boulevard lawn
addRoad([[1296,473.5],[1398,473.5]],2);
// rounded corner in front of the Activity Center: the kerb sweeps round in an arc, with a curved sidewalk and a fan of brick paving behind it
[[1273.6,800.4,-1,1,10,1],[1286.4,800.4,1,1,6,0],[1271.7,791.6,-1,-1,3.2,0],[1288.3,791.6,1,-1,3.2,0]].forEach(([cx,cy,sx,sy,Rr,brick])=>{const c0=W(cx,cy),O=[c0[0]+sx*Rr,c0[1]+sy*Rr],pts=[[c0[0],c0[1]]];for(let k=0;k<=14;k++){const a=Math.PI/2*k/14;pts.push([O[0]-sx*Rr*Math.sin(a),O[1]-sy*Rr*Math.cos(a)])}flat(pts,ROADC,.08);
  const th=sx<0?(sy>0?0:Math.PI*1.5):(sy>0?Math.PI/2:Math.PI),sec=(r0,r1,c,y)=>{const m=new T.Mesh(r0?new T.RingGeometry(r0,r1,28,1,th,Math.PI/2):new T.CircleGeometry(r1,28,th,Math.PI/2),M(c));m.rotation.x=-Math.PI/2;m.position.set(O[0],y,O[1]);m.receiveShadow=true;scene.add(m)};
  const sw=Math.min(2.2,Rr*.6);sec(Rr-sw,Rr,'#f8ecd2',.06);sec(Rr-.28,Rr,'#b9b3a6',.07);if(brick){sec(0,Rr-2.2,'#c98f7c',.092);[2.6,5.2].forEach(r=>sec(r,r+.22,'#e3b3a2',.1));sec(Rr-2.5,Rr-2.2,'#ddd4c6',.1)}else sec(0,Rr-sw,'#f8ecd2',.06)});
// the car park on Ji Ji Rd west of Humanities: dark asphalt with marked bays and hatched islands; and the yellow barrier across the road
(function(){const t=document.createElement('canvas');t.width=640;t.height=200;const x=t.getContext('2d');x.fillStyle='#565b60';x.fillRect(0,0,640,200);x.strokeStyle='#eef0f0';x.lineWidth=2;
  const row=(y0,y1,x0,x1)=>{for(let k=x0;k<=x1;k+=22){x.beginPath();x.moveTo(k,y0);x.lineTo(k,y1);x.stroke()}};row(6,40,20,620);x.beginPath();x.moveTo(20,6);x.lineTo(620,6);x.stroke();
  row(82,118,64,580);x.beginPath();x.moveTo(64,100);x.lineTo(580,100);x.stroke();row(160,194,20,620);x.beginPath();x.moveTo(20,194);x.lineTo(620,194);x.stroke();
  x.strokeStyle='#e9c23a';x.lineWidth=3;[[22,82,36,36],[586,82,36,36]].forEach(q=>{x.strokeRect(q[0],q[1],q[2],q[3]);for(let k=0;k<q[2];k+=9){x.beginPath();x.moveTo(q[0]+k,q[1]+q[3]);x.lineTo(q[0]+k+9,q[1]);x.stroke()}});
  x.fillStyle='#eef0f0';x.beginPath();x.moveTo(300,60);x.lineTo(330,60);x.lineTo(330,54);x.lineTo(346,63);x.lineTo(330,72);x.lineTo(330,66);x.lineTo(300,66);x.fill();
  const c=W(1136,742),p=new T.Mesh(new T.PlaneGeometry(22,11.5),new T.MeshLambertMaterial({map:new T.CanvasTexture(t)}));p.rotation.x=-Math.PI/2;p.position.set(c[0],.072,c[1]);p.receiveShadow=true;scene.add(p);
  const e=W(1136,771);const dr=new T.Mesh(new T.PlaneGeometry(3,10),M('#565b60'));dr.rotation.x=-Math.PI/2;dr.position.set(e[0],.071,e[1]);scene.add(dr);
  const b=W(1134,796);[-2.3,2.3].forEach(dz=>cyl(.14,.14,1.1,'#f2c230',b[0],0,b[1]+dz,scene,8));for(let k=0;k<8;k++)box(.14,.22,.56,k%2?'#2c2f33':'#f2c230',b[0],.95,b[1]-2+k*.57,scene)})();
// car park between Jian Kang Rd and the back of the grandstand, as in the drone photo from the west: lanes running east-west with rows of marked bays
(function(){const t=document.createElement('canvas');t.width=192;t.height=336;const x=t.getContext('2d');x.fillStyle='#565b60';x.fillRect(0,0,192,336);x.strokeStyle='#eef0f0';x.lineWidth=2;
  [[6,36],[102,162],[174,234],[300,330]].forEach(q=>{for(let k=14;k<=178;k+=18){x.beginPath();x.moveTo(k,q[0]);x.lineTo(k,q[1]);x.stroke()}if(q[1]-q[0]>40){x.beginPath();x.moveTo(14,(q[0]+q[1])/2);x.lineTo(178,(q[0]+q[1])/2);x.stroke()}});
  x.fillStyle='#6fb55a';x.fillRect(60,160,90,16);
  const c=W(1003,720),p=new T.Mesh(new T.PlaneGeometry(12,21),new T.MeshLambertMaterial({map:new T.CanvasTexture(t)}));p.rotation.x=-Math.PI/2;p.position.set(c[0],.072,c[1]);p.receiveShadow=true;scene.add(p);
  [700,738].forEach(py=>{const e=W(984.5,py),dr=new T.Mesh(new T.PlaneGeometry(1.6,2.6),M('#565b60'));dr.rotation.x=-Math.PI/2;dr.position.set(e[0],.071,e[1]);scene.add(dr)});
  [[996,720],[1008,720]].forEach(q=>{const w=W(q[0],q[1]);cyl(.16,.2,1.6,'#6b5138',w[0],0,w[1],scene,6);const b=new T.Mesh(new T.IcosahedronGeometry(1.5,0),M('#4f9f45'));b.position.set(w[0],2.6,w[1]);b.castShadow=true;scene.add(b)})})();
// along the boulevard, from the drone flight in from the gate: double yellow centre line over the lake, a small white shelter and the bicycle parking beside the Activity Center
(function(){const a=W(1280,842),b=W(1280,913);[-.2,.2].forEach(d=>{const m=new T.Mesh(new T.PlaneGeometry(.12,b[1]-a[1]),new T.MeshBasicMaterial({color:'#e9c23a'}));m.rotation.x=-Math.PI/2;m.position.set(a[0]+d,.1,(a[1]+b[1])/2);scene.add(m)});
  const k=W(1262,830);box(2.6,.12,1.5,'#f4f5f3',k[0],2.3,k[1],scene);[[-1.1,-.6],[1.1,-.6],[-1.1,.6],[1.1,.6]].forEach(p=>box(.1,2.3,.1,'#dfe3e6',k[0]+p[0],0,k[1]+p[1],scene));box(2.2,.9,.06,'#cfe3ea',k[0]-.0,.9,k[1]-.66,scene);box(1.8,.4,.4,'#b98a62',k[0],.1,k[1]-.3,scene);
  rectAt(1258,838,2.4,2.2,'#d9d3c7');for(let r=0;r<2;r++)for(let i=0;i<6;i++){const p=W(1253+i*2,835.5+r*5);box(.08,.5,1,['#3a3f44','#c0392f','#2f6fb0'][(i+r)%3],p[0],.1,p[1],scene)}})();
addRoad([[1398,796],[1398,638],[1516,638]],3);   // car road past Social Sciences and the Administration Building, turning east between the Auditorium and Management to Chuang Xin Rd
addRoad([[1396,398],[1398,536]],3);   // car road from Xiou De Rd down past Education and the Common Classroom Building to the Auditorium, where it meets the road running east
(function(){const c=W(1411,549),g=new T.Group();g.position.set(c[0],0,c[1]);scene.add(g);   // after the drone photo: an oval parking loop round a long planted island at the north-west corner of the Auditorium, opening onto the road
  const d=(rx,rz,col,y)=>{const m=new T.Mesh(new T.CircleGeometry(1,40),M(col));m.rotation.x=-Math.PI/2;m.scale.set(rx,rz,1);m.position.y=y;m.receiveShadow=true;g.add(m)};d(7.6,4.6,'#f8ecd2',.03);d(6.9,3.9,ROADC,.082);d(3.6,1.1,'#b9b3a6',.09);d(3.4,.9,'#7ccf63',.1);
  box(5.6,.45,1,'#4c9a44',0,.1,0,g);[-1.8,1.8].forEach(x=>{cyl(.12,.16,1.1,'#6b5138',x,.1,0,g,6);const t=new T.Mesh(new T.IcosahedronGeometry(.95,0),M('#4f9f45'));t.position.set(x,1.9,0);g.add(t)});
  for(let k=0;k<7;k++){const m=new T.Mesh(new T.PlaneGeometry(.1,1.4),new T.MeshBasicMaterial({color:'#ffffff'}));m.rotation.x=-Math.PI/2;m.position.set(-4.2+k*1.4,.1,2.9-Math.abs(k-3)*.22);g.add(m)}
  [-6,-2,2,6].forEach(dx=>{const p=W(1398+dx*.9,547);cyl(.22,.22,.9,'#e8563f',p[0],0,p[1]+3.6,scene,10)})})();
addRoad([[1516,536],[1516,411]],3);   // Chuang Xin Rd carried on north between Engineering II and the Innovation Building to Xiou De Rd
// median of Phoenix Blvd and gate boulevard

/* lane dashes down the middle of every roadway, zebra crossings at the main junctions */
(function(){const g=new T.PlaneGeometry(1.5,.24),m=new T.MeshBasicMaterial({color:'#fbfbf6'}),tmp=[];
  R.forEach((r,ri)=>{if(!r.car||ri===7||ri===3)return;const pts=r.pts;for(let i=0;i<pts.length-1;i++){const a=pts[i],b=pts[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]);for(let t=3;t<L-3;t+=4)tmp.push([a[0]+(b[0]-a[0])*t/L,a[1]+(b[1]-a[1])*t/L,Math.atan2(b[1]-a[1],b[0]-a[0])])}});
  const im=new T.InstancedMesh(g,m,tmp.length),o=new T.Object3D();tmp.forEach((p,i)=>{o.position.set(p[0],.1,p[1]);o.rotation.set(-Math.PI/2,0,-p[2]);o.updateMatrix();im.setMatrixAt(i,o.matrix)});scene.add(im);
  const Z=[[1280,810,'v',4.6],[1266,796,'h',3.2],[1294,796,'h',3.2],[1280,948,'v',4.6],[1280,912,'v',4.6],[970,577,'v',3.2],[1262,392,'h',3.4],[1298,392,'h',3.4],[970,756,'v',3.2],[1040,772,'h',3.2]];
  const bars=[];Z.forEach(z=>{const c=W(z[0],z[1]),n=Math.floor(z[3]/.8);for(let i=0;i<n;i++){const t=-z[3]/2+.4+i*.8;bars.push(z[2]==='v'?[c[0]+t,c[1],0]:[c[0],c[1]+t,1])}});
  const zb=new T.InstancedMesh(new T.PlaneGeometry(.46,2.3),m,bars.length);bars.forEach((b,i)=>{o.position.set(b[0],.105,b[1]);o.rotation.set(-Math.PI/2,0,b[2]?Math.PI/2:0);o.updateMatrix();zb.setMatrixAt(i,o.matrix)});scene.add(zb)})();

/* lake */
/* shader water: layered waves, fresnel sky reflection, sun glints, like a Minecraft shader pack */
const waterMat=new T.ShaderMaterial({transparent:true,uniforms:{t:{value:0},sunDir:{value:sun.position.clone().normalize()}},
 vertexShader:`#include <common>
#include <logdepthbuf_pars_vertex>
varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;
#include <logdepthbuf_vertex>
}`,
 fragmentShader:`#include <logdepthbuf_pars_fragment>
uniform float t;uniform vec3 sunDir;varying vec3 vW;
 float wv(vec2 p){return sin(p.x*.55+t*1.1)*.5+sin(p.y*.8-t*.9)*.38+sin((p.x+p.y)*1.5+t*1.7)*.22+sin(p.x*2.3-p.y*2.9+t*2.3)*.12+sin(p.x*4.7+p.y*3.9-t*3.1)*.06;}
 void main(){
#include <logdepthbuf_fragment>
  vec2 p=vW.xz;float e=.08,h=wv(p);
  vec3 n=normalize(vec3(wv(p-vec2(e,0.))-wv(p+vec2(e,0.)),.55,wv(p-vec2(0.,e))-wv(p+vec2(0.,e))));
  vec3 V=normalize(cameraPosition-vW);float f=.05+.75*pow(1.-max(dot(n,V),0.),4.);
  vec3 R=reflect(-V,n);vec3 sky=mix(vec3(.80,.90,1.),vec3(.16,.42,.86),clamp(R.y*1.3,0.,1.));
  vec3 body=mix(vec3(.01,.13,.30),vec3(.03,.36,.55),.5+.4*h);
  float sp=pow(max(dot(R,sunDir),0.),220.)*6.+pow(max(dot(R,sunDir),0.),24.)*.35;
  float ca=pow(abs(sin(h*5.+p.x*.7)),10.)*.06;
  vec3 col=mix(body,sky,f)+sp*vec3(1.,.86,.62)+ca;
  gl_FragColor=vec4(col,.9);
  #include <tonemapping_fragment>
  #include <encodings_fragment>
 }`});
[LAKE1,LAKE2].forEach(L=>{flat(L,waterMat,LAKE_Y);
  // stone-faced banks down to the water
  const v=[],ix=[];L.forEach((p,i)=>{const q=L[(i+1)%L.length],k=v.length/3;v.push(p[0],0,p[1],q[0],0,q[1],q[0],LAKE_Y-.3,q[1],p[0],LAKE_Y-.3,p[1]);ix.push(k,k+1,k+2,k,k+2,k+3)});
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();const m=new T.Mesh(g,new T.MeshLambertMaterial({color:'#a9a493',side:T.DoubleSide}));scene.add(m);
  const rim=L.map(p=>p);rim.push(L[0]);road(rim.map(p=>[p[0]/K*5+1210,p[1]/K*5+590]),.5,'#d8d2c2',.03)});
(function(){for(let i=0;i<7;i++){const p=W(1209+i*3.6,871.6+i*.12);box(1.4,.75,.7,i%2?'#4c9a44':'#57a84c',p[0],0,p[1],scene);box(1.2,.3,.55,'#63b356',p[0],.7,p[1],scene)}})();   // clipped hedge on the north bank, in front of the photo spot
/* the Chung-Cheng Boulevard bridge over Ningjing Lake, as in the photo: a stone face on each side with one broad arch and a row of small arches in the spandrels */
(function(){const t=document.createElement('canvas');t.width=1024;t.height=128;const x=t.getContext('2d');x.fillStyle='#b9b2a2';x.fillRect(0,0,1024,128);x.fillStyle='rgba(0,0,0,.07)';for(let i=0;i<1024;i+=32)x.fillRect(i,0,1,128);x.fillStyle='#d2ccbd';x.fillRect(0,0,1024,10);x.fillStyle='rgba(0,0,0,.18)';x.fillRect(0,10,1024,3);
  x.fillStyle='#2e3a40';x.beginPath();x.moveTo(170,128);x.quadraticCurveTo(512,-52,854,128);x.closePath();x.fill();x.fillStyle='#b9b2a2';x.beginPath();x.moveTo(170,128);x.quadraticCurveTo(512,-52,854,128);x.lineTo(820,128);x.quadraticCurveTo(512,-8,204,128);x.closePath();
  x.fillStyle='#3a474e';x.beginPath();x.moveTo(204,128);x.quadraticCurveTo(512,-8,820,128);x.closePath();x.fill();
  const small=(cx,w,h)=>{x.fillStyle='#34424a';x.beginPath();x.moveTo(cx-w/2,128);x.lineTo(cx-w/2,128-h+w/2);x.arc(cx,128-h+w/2,w/2,Math.PI,0);x.lineTo(cx+w/2,128);x.closePath();x.fill()};
  [[40,44,92],[100,40,80],[156,34,62],[984,44,92],[924,40,80],[868,34,62]].forEach(q=>small(q[0],q[1],q[2]));
  [[250,26,40],[300,26,52],[352,26,60],[672,26,60],[724,26,52],[774,26,40]].forEach(q=>{x.fillStyle='#34424a';x.beginPath();x.arc(q[0],128-q[2]-26,q[1]/2,Math.PI,0);x.lineTo(q[0]+q[1]/2,128-q[2]-8);x.lineTo(q[0]-q[1]/2,128-q[2]-8);x.closePath();x.fill()});
  const tx=new T.CanvasTexture(t),mat=new T.MeshLambertMaterial({map:tx});
  [[LAKE1[4],LAKE1[5],-1],[LAKE2[0],LAKE2[6],1]].forEach(([p,q,sd])=>{const len=Math.hypot(q[0]-p[0],q[1]-p[1]),m=new T.Mesh(new T.PlaneGeometry(len,-LAKE_Y+.1),mat);m.position.set((p[0]+q[0])/2+sd*.06,LAKE_Y/2+.02,(p[1]+q[1])/2);m.rotation.y=sd*Math.PI/2+Math.atan2(q[0]-p[0],q[1]-p[1])*0;scene.add(m)})})();
