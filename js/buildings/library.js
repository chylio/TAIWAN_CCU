// Library & Information Building, after the drone photo: orange brick banded with pale stone on a grey concrete base, small punched windows, lattice stair towers, glazed top floors with a red awning, and on the lawn side an open brick frame over a semicircular terrace pond
(function(){const g=G('lib',Math.PI/2),BR='#c56b49',RR='#d9534a',CON='#96948e',COL='#dedbd3',{mass,parapet,green,ST}=brickKit(g,BR,1.25,true);let h;   // local +z faces the fountain (east), -z the Phoenix Boulevard lawn (west); faces for mass(): west, north, east, south
  mass(20.6,11.6,0,0,2,'cccc');box(20.8,.14,11.8,'#aeaca6',0,2.5,0,g);
  h=mass(20,11,0,0,4,'qqwq',2.5);box(20.4,.2,11.4,ST,0,h,0,g);
  h=mass(19,10,0,.4,2,'rqrq',h);parapet(19,10,0,h,.4,'#8f8d88');box(7,.9,3,'#cfd3d6',-3,h+.1,-1,g);box(2.4,1.3,2.4,BR,5,h+.1,-1.6,g);box(2.6,.14,2.6,'#6a6f6c',5,h+1.4,-1.6,g);[0,1,2,3].forEach(k=>box(.7,.5,.6,'#c9ccce',1+k*.95,h+.1,1.6,g));
  (()=>{const r=new T.Mesh(new T.BoxGeometry(13.6,.14,1.9),M(RR));r.position.set(0,7.95,-5.95);r.rotation.x=-.5;r.castShadow=true;g.add(r);for(let k=0;k<7;k++)box(.08,.5,.08,'#7d2d28',-6.3+k*2.1,7.5,-6.6,g)})();
  [[-9.6,-5],[9.6,-5]].forEach(p=>{h=mass(3,3,p[0],p[1],9,'llll');parapet(3,3,p[0],h,p[1],'#8f8d88')});
  [[-9.6,5],[9.6,5],[-6,6],[6,6]].forEach(p=>{h=mass(3,3,p[0],p[1],9,'llll');box(3.2,.16,3.2,ST,p[0],h,p[1],g);gable(3.5,1.5,3.5,RR,p[0],h+.16,p[1],g)});
  box(8,1.3,4.5,BR,0,10,3.6,g);box(8.2,.16,4.7,ST,0,11.3,3.6,g);gable(8.4,2.5,4.9,RR,0,11.46,3.6,g);
  // lawn side: stepped lower block, the open brick frame, and the semicircular terrace with its pond carried on columns over an orange-tiled arcade
  mass(12.5,4,0,-7.2,2,'cccc');h=mass(12.5,4,0,-7.2,3,'qqpq',2.5);parapet(12.5,4,0,h,-7.2,'#8f8d88');box(7,1,.12,'#27313a',0,2.9,-9.24,g);
  for(let i=0;i<6;i++){const x=-6+i*2.4;box(.42,4.4,.42,BR,x,1.95,-10.6,g);[3.5,4.75,6].forEach(y=>box(.3,.3,1.3,BR,x,y,-9.9,g))}
  [3.5,4.75,6].forEach(y=>{box(12.5,.34,.42,BR,0,y,-10.6,g);box(12.6,.08,.5,ST,0,y+.34,-10.6,g)});
  cyl(12.4,12.4,.3,'#a6e08a',0,0,-8.8,g,40);(()=>{const r=new T.Mesh(new T.RingGeometry(7,10.6,40,1,0,Math.PI),M('#cf7a4e'));r.rotation.x=-Math.PI/2;r.position.set(0,.33,-8.8);r.receiveShadow=true;g.add(r)})();
  cyl(7,7,1.6,CON,0,.3,-8.8,g,36);cyl(7.05,7.05,.7,'#27313a',0,.75,-8.8,g,36);cyl(9.7,9.7,.34,CON,0,1.62,-8.8,g,40);cyl(9.7,9.7,.3,'#a8a6a0',0,1.96,-8.8,g,40);cyl(8.9,8.9,.32,'#26383b',0,1.97,-8.8,g,40);
  cyl(4.6,4.6,.5,CON,0,1.97,-8.8,g,28);cyl(4.1,4.1,.52,'#5d655a',0,1.97,-8.8,g,28);
  for(let k=0;k<9;k++){const a=Math.PI+(k+.5)/9*Math.PI,cx=Math.cos(a),sz=Math.sin(a);box(.5,1.32,.5,COL,cx*9.2,.3,-8.8+sz*9.2,g);if(k%2===0||k===3){const hd=box(2,.4,.5,'#4c9a44',cx*9.3,2.26,-8.8+sz*9.3,g);hd.rotation.y=-a+Math.PI/2}}
  [1.5,1.25,1.75].forEach(k=>{const a=Math.PI*k,m=box(1.3,.12,1.8,'#f6f2e6',Math.cos(a)*11.5,.32,-8.8+Math.sin(a)*11.5,g);m.rotation.y=Math.PI/2-a});
  for(let k=0;k<5;k++)box(.5,.45,.35,'#eef0ee',-9.6+k*.7,.3,-7.6,g);
  [-1,1].forEach(sd=>{box(2.8,.1,3.6,'#cf7a4e',sd*11.6,0,-3.4,g);[-4.8,-2].forEach(z=>box(.45,2.4,.45,COL,sd*12.6,0,z,g));box(2.8,.3,3.8,CON,sd*11.6,2.4,-3.4,g)});
  // east side: the audio-visual centre and IT office wings and the shared entrance portico facing the fountain
  [-12,12].forEach(x=>{h=mass(7,8,x,2.5,4,'qwwq');box(7.2,.16,8.2,ST,x,h,2.5,g);gable(7.4,1.6,8.4,RR,x,h+.16,2.5,g)});
  box(12,.5,3.6,BR,0,3.8,8,g);box(12.2,.12,3.8,ST,0,4.3,8,g);[-5,-1.7,1.7,5].forEach(x=>{box(.9,3.8,.9,BR,x,0,9.2,g);box(1.05,.3,1.05,ST,x,0,9.2,g)});gable(5,2,3,'#d98a98',0,4.42,8,g)})();