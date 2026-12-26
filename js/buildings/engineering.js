// Engineering: two long bars, red diamond emblem, colonnade and blue steps
(function(){const g=G('eng',-Math.PI/2),BR='#b5604c',BR2='#a8553f',GY='#c9c5ba',SOL='#2c4f86',BG='#dccbb2';   // Engineering I
  const solar=(x,z,w,d,y)=>{box(w,.1,d,SOL,x,y,z,g);for(let k=1;k<4;k++)box(w,.12,.05,'#9fb4cf',x,y,z-d/2+k*d/4,g)},kit=(x,z,y)=>{box(1.6,.8,1.2,'#cfd3d6',x,y,z,g);cyl(.35,.35,.7,'#b9bdc0',x+1.4,y,z,g,10)};
  block(7,6.2,24,BR,0,0,0,g,5,'#e9dccb');block(7.1,1.3,24.1,GY,0,6.2,0,g,1,'#55626b');box(7.4,.25,24.4,'#a9a59b',0,7.5,0,g);
  solar(0,7.6,5.6,6.6,7.78);solar(0,-1,5.6,5,7.78);solar(0,-8,5.6,5.6,7.78);kit(-.6,3.4,7.75);gable(7.6,1.5,2.6,GY,0,7.75,-3.9,g,Math.PI/2);
  box(1.2,7.5,2.4,BR2,3.9,0,4,g);box(1.2,7.5,2.4,BR2,3.9,0,-5,g);cols(g,3,4.6,12.4,2.8,.28,'#f3f1ea');})();
// Engineering II, the Innovation Building, the Practice Workshop and Management II, after the satellite view (north up; local x east, z south)
(function(){const BR='#b5604c',BR2='#a8553f',RF='#d6d2c8',RF2='#c4c0b6',SOL='#2c4f86',BG='#d9d3c6',GL='#5d6f78',AT=(px,py)=>{const c=W(px,py),g=new T.Group();g.position.set(c[0],0,c[1]);scene.add(g);bgGroups.push(g);return g};
  // sol: solar array with its long rows along z (v) or x (h)
  const sol=(g,w,d,x,y,z)=>{box(w,.12,d,SOL,x,y,z,g);const v=d>w,n=Math.max(2,Math.round((v?d:w)/1.6));for(let k=1;k<n;k++)v?box(w,.14,.06,'#9fb4cf',x,y,z-d/2+k*d/n,g):box(.06,.14,d,'#9fb4cf',x-w/2+k*w/n,y,z,g)};
  const kit=(g,x,y,z)=>{box(1.1,.6,.9,'#cfd3d6',x,y,z,g);cyl(.3,.3,.6,'#b9bdc0',x+1,y,z,g,10)},roof=(g,w,d,x,y,z,c=RF)=>{box(w+.3,.25,d+.3,'#a9a59b',x,y,z,g);box(w-.5,.1,d-.5,c,x,y+.25,z,g)};
  const tree=(g,x,z,r=1.3,c='#4f9f45')=>{cyl(.15,.19,1.9,'#6b5138',x,0,z,g,6);const t=new T.Mesh(new T.IcosahedronGeometry(r,0),M(c));t.position.set(x,2.9,z);t.castShadow=true;g.add(t)};
  // Engineering II: one long bar by the road with solar from end to end; on its west side two ring-shaped blocks, each round a court with a round hall, joined by a middle block
  (()=>{const g=AT(1496,479);block(2.7,5.8,34,BR,2.95,0,0,g,4,'#e9dccb');roof(g,2.7,34,2.95,5.8,0);sol(g,1.9,32,2.95,6.18,0);
    [-1,1].forEach(e=>{const z0=e*9.6;block(1.7,5.4,13,BR,-3.45,0,z0,g,4,'#e9dccb');roof(g,1.7,13,-3.45,5.4,z0);if(e>0)sol(g,1.1,9,-3.45,5.78,z0);else kit(g,-3.7,5.75,z0+3);
      [-1,1].forEach(q=>{block(4.4,5.4,1.9,BR2,-.6,0,z0+q*5.55,g,4,'#e9dccb');roof(g,4.4,1.9,-.6,5.4,z0+q*5.55)});
      box(4.3,.1,9.2,'#b9b5aa',-.45,0,z0,g).castShadow=false;cyl(1.25,1.25,3.6,'#c9c5ba',-.6,0,z0-.4,g,18);cyl(1.4,1.4,.22,'#8f9499',-.6,3.6,z0-.4,g,18);cyl(.5,.5,.3,'#b9bdc0',-.6,3.82,z0-.4,g,10);
      box(3.4,6.6,3.4,BR,-2.4,0,e*15.3,g);roof(g,3.4,3.4,-2.4,6.6,e*15.3,'#e6dcc6');kit(g,-2.8,6.95,e*15.3);
      [3,-3].forEach(dz=>{box(1.1,3.4,1.4,BR2,-4.75,0,z0+dz,g);box(1.3,.2,1.6,'#a9a59b',-4.75,3.4,z0+dz,g)})});
    block(6,6.4,5.4,BR,-1.3,0,0,g,4,'#e9dccb');roof(g,6,5.4,-1.3,6.4,0);kit(g,-2.4,6.75,-1);box(1.6,.5,1.6,'#a6cf8f',-.2,6.7,1.2,g)})();
  // Innovation Building: a square of wings round a low flat-roofed hall, with a tree court on the east side
  (()=>{const g=AT(1549,484);block(4.6,6,13.2,BG,-5.7,0,-1.4,g,4,GL);roof(g,4.6,13.2,-5.7,6,-1.4);sol(g,3.6,10.6,-5.7,6.38,-.4);kit(g,-6.2,6.35,-7.2);
    block(11.4,6,4.3,BG,-2.3,0,5.85,g,4,GL);roof(g,11.4,4.3,-2.3,6,5.85);sol(g,9.6,3.2,-2.9,6.38,5.85);kit(g,-7,6.35,6.6);
    block(8,6,6.4,BG,4,0,-4.8,g,4,GL);roof(g,8,6.4,4,6,-4.8);sol(g,6.6,4.8,4.3,6.38,-4.6);box(3.2,6.6,3.2,BG,-1.6,0,-6.4,g);roof(g,3.2,3.2,-1.6,6.6,-6.4,'#bdb9ae');
    box(6.6,4.6,7.2,'#cfc9bb',-.1,0,-.1,g);roof(g,6.6,7.2,-.1,4.6,-.1,'#c9bfae');[-3.2,3.2].forEach(dz=>box(4.2,.3,.8,'#7fc4c0',.2,4.95,-.1+dz,g));for(let k=1;k<4;k++)box(6,.05,.05,'#a79f8f',-.1,4.98,-3.7+k*1.8,g);
    block(4.8,6.6,5.2,BG,5.6,0,5.4,g,4,GL);roof(g,4.8,5.2,5.6,6.6,5.4,'#bdb9ae');kit(g,5,6.95,6.4);
    box(4.6,.12,4.2,'#a6e08a',5.5,0,.5,g).castShadow=false;[[4.4,-.4],[6.4,.2],[5.2,1.6],[7,1.7]].forEach((q,k)=>tree(g,q[0],q[1],1.15+k%2*.25,k%2?'#3f8f48':'#4f9f45'))})();
  // Practice Workshop: three low sheds in a row east of the Innovation Building
  (()=>{const g=AT(1584,482);block(4.4,4,4.2,BG,.2,0,-4.7,g,2,GL);roof(g,4.4,4.2,.2,4,-4.7);sol(g,3.4,3.2,.2,4.38,-4.7);block(3.6,4.4,3.4,BG,-.9,0,-.6,g,2,GL);roof(g,3.6,3.4,-.9,4.4,-.6,'#bdb9ae');
    block(4.4,4,4.6,BG,.2,0,3.6,g,2,GL);roof(g,4.4,4.6,.2,4,3.6);sol(g,3.4,3.6,.2,4.38,3.6);box(3.2,3.2,2.6,'#e4e0d2',-1.2,0,7.4,g);roof(g,3.2,2.6,-1.2,3.2,7.4,'#e9e6da')})();
  // Management II: one long bar south of the Innovation Building, solar along the roof, a square block at the east end
  (()=>{const g=AT(1551,520);block(11.6,5.6,3.6,BR2,-1.6,0,.2,g,4,'#e9dccb');roof(g,11.6,3.6,-1.6,5.6,.2);sol(g,10,2.5,-1.4,5.98,.2);box(2.4,6.2,4.2,BR,-7.2,0,-.1,g);roof(g,2.4,4.2,-7.2,6.2,-.1,'#bdb9ae');
    block(3.8,6.2,4.4,BR,5.9,0,-.1,g,4,'#e9dccb');roof(g,3.8,4.4,5.9,6.2,-.1,'#bdb9ae');kit(g,5.4,6.55,.4);box(11.6,.5,.5,'#d8c9a8',-1.6,2.9,2.2,g);[-6,-2,2].forEach(x=>tree(g,x,-3.4,1.1,'#3f8f48'))})();
  // Management II car park
  rectAt(1597,518,5.6,3.2,'#9aa1a7');(function(){for(let k=0;k<7;k++){const p=W(1586+k*3.7,518),m=new T.Mesh(new T.PlaneGeometry(.1,4.2),new T.MeshBasicMaterial({color:'#ffffff'}));m.rotation.x=-Math.PI/2;m.position.set(p[0],.085,p[1]);scene.add(m)}})();
})();
