/* ---------- ambient: cars, balloons ---------- */
const movers=[];
(function(){const colors=['#f2c744','#e8563f','#4f9be0','#ffffff','#63b36b','#f29b2c','#8a55c7','#ff8fb1','#59c9c0','#f2c744','#e8563f','#4f9be0'];
  const T1=[[1280,1036],[1280,796],[1125,796],[1085,772],[852,772]].map(p=>W(p[0],p[1])),T2=[[1280,1036],[1280,796],[1398,796]].map(p=>W(p[0],p[1]));
  const paths=[[R[0].pts,1.5],[R[0].pts,1.5],[R[0].pts,1.5],[R[1].pts,1.2]];   // only the public roads outside the campus carry cars for now
  paths.forEach(([pts,lane],i)=>{const g=new T.Group();box(2.3,.75,1.25,colors[i],0,.3,0,g);box(1.3,.62,1.1,'#e9f3f7',-.1,1.05,0,g);box(1.4,.08,1.16,colors[i],-.1,1.67,0,g);
    [[-.72,.62],[.72,.62],[-.72,-.62],[.72,-.62]].forEach(w=>{const m=new T.Mesh(new T.CylinderGeometry(.3,.3,.2,12),M('#2b2f33'));m.rotation.x=Math.PI/2;m.position.set(w[0],.3,w[1]);g.add(m)});
    [.38,-.38].forEach(z=>{const h=new T.Mesh(new T.SphereGeometry(.13,8,6),new T.MeshBasicMaterial({color:'#fff6c4'}));h.position.set(1.16,.62,z);g.add(h)});scene.add(g);
    const L=[0];for(let k=1;k<pts.length;k++)L.push(L[k-1]+Math.hypot(pts[k][0]-pts[k-1][0],pts[k][1]-pts[k-1][1]));
    movers.push({g,pts,L,lane,t:(i*.37+.1)%1,dir:i%2?1:-1,sp:(6+i%3*1.5)/L[L.length-1]})})})();
function moveCars(dt){movers.forEach(m=>{m.t+=m.dir*m.sp*dt;if(m.t>=1){m.t=1;m.dir=-1}else if(m.t<=0){m.t=0;m.dir=1}const d=m.t*m.L[m.L.length-1];let i=1;while(i<m.L.length-1&&m.L[i]<d)i++;
  const a=m.pts[i-1],b=m.pts[i],f=(d-m.L[i-1])/(m.L[i]-m.L[i-1]),ang=Math.atan2(b[1]-a[1],b[0]-a[0]);   // offset to the right of travel: vehicles keep right
  m.g.position.set(a[0]+(b[0]-a[0])*f-Math.sin(ang)*m.lane*m.dir,.1,a[1]+(b[1]-a[1])*f+Math.cos(ang)*m.lane*m.dir);m.g.rotation.y=-ang+(m.dir<0?Math.PI:0)})}
const balloons=[];
[].forEach((b,i)=>{const [x,z]=W(b[0],b[1]);const g=new T.Group();
  for(let k=0;k<8;k++){const m=new T.Mesh(new T.SphereGeometry(3.4,6,10,k/8*Math.PI*2,Math.PI/4),M(k%2?b[2]:b[3]));m.scale.y=1.15;g.add(m)}
  const n=new T.Mesh(new T.CylinderGeometry(1.2,.7,1.8,8),M(b[2]));n.position.y=-4;g.add(n);box(1.1,.9,1.1,'#8a6a48',0,-6.6,0,g);
  g.position.set(x,24+i*3,z);g.traverse(o=>o.castShadow=true);scene.add(g);balloons.push({g,y:24+i*3,ph:i*1.7,x,z})});

/* ---------- sky dome, sun and block clouds ---------- */
const sky=new T.Mesh(new T.SphereGeometry(2000,24,12),new T.ShaderMaterial({side:T.BackSide,depthTest:false,depthWrite:false,fog:false,
  vertexShader:`varying vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec3 vP;uniform vec3 sunDir;void main(){vec3 d=normalize(vP);float h=clamp(d.y,0.,1.);
   vec3 c=mix(vec3(.80,.92,.98),vec3(.36,.66,.96),pow(h,.6));float s=max(dot(d,sunDir),0.);c+=vec3(1.,.72,.38)*(pow(s,6.)*.35+pow(s,60.)*.5);
   gl_FragColor=vec4(c,1.);
   #include <tonemapping_fragment>
   #include <encodings_fragment>
  }`,uniforms:{sunDir:{value:sun.position.clone().normalize()}}}));sky.renderOrder=-10;sky.frustumCulled=false;scene.add(sky);
const sunBox=new T.Mesh(new T.BoxGeometry(110,110,110),new T.MeshBasicMaterial({color:C('#fff3c4'),fog:false}));sunBox.position.copy(sun.position).normalize().multiplyScalar(1700);sunBox.lookAt(0,0,0);scene.add(sunBox);
const clouds=new T.Group();clouds.visible=false;scene.add(clouds);
(function(){let s=99;const rnd=()=>(s=(s*1664525+1013904223)>>>0)/4294967296;const m=new T.MeshBasicMaterial({color:C('#ffffff'),transparent:true,opacity:.92,fog:false});
  for(let i=0;i<34;i++){const g=new T.Group();g.position.set(-900+rnd()*1800,95+rnd()*30,-900+rnd()*1800);const n=2+Math.floor(rnd()*3);
    for(let k=0;k<n;k++){const b=new T.Mesh(new T.BoxGeometry(30+rnd()*50,7,24+rnd()*36),m);b.position.set(k*22-rnd()*10,0,rnd()*24-12);g.add(b)}clouds.add(g)}})();
