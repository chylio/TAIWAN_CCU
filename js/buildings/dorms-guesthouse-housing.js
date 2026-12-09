// Graduate dorm: five long bars with pitched roofs stepping down the slope
(function(){const g=G('grad',Math.PI),BR='#a5523f',GR='#97989b',DK='#5a3b37',F=1.15,kb=brickKit(g,BR,F),kg=brickKit(g,GR,F);   // after the close drone photo: rows parallel to Ji Ji Rd; red brick walls with stacks of projecting grey concrete window bays and air-conditioners, a grey top floor under flat roofs with water tanks, brick stair towers with dark hipped caps between the blocks (local +z faces the road)
  const t=document.createElement('canvas');t.width=t.height=64;const x=t.getContext('2d');x.fillStyle='#9c9da0';x.fillRect(0,0,64,64);x.fillStyle='rgba(0,0,0,.16)';x.fillRect(0,0,64,3);x.fillStyle='#f1efe9';x.fillRect(11,10,42,32);x.fillStyle='#35424b';x.fillRect(14,13,36,26);x.fillStyle='#4d5d67';x.fillRect(14,13,36,8);x.fillStyle='#f1efe9';x.fillRect(31,13,2,26);x.fillStyle='#e9ebea';x.fillRect(34,47,16,10);x.fillStyle='#a9adad';x.fillRect(36,49,12,6);
  const bt=new T.CanvasTexture(t);bt.wrapS=bt.wrapT=T.RepeatWrapping;bt.repeat.set(1,4);const bm=new T.MeshLambertMaterial({map:bt}),gm=M('#8b8c90');
  const bay=(x,z,sd)=>{const m=new T.Mesh(new T.BoxGeometry(1.45,4*F-.25,.42),[gm,gm,gm,gm,bm,bm]);m.position.set(x,(4*F-.25)/2+.25,z+sd*2.3);m.castShadow=true;g.add(m)};
  const tank=(x,y,z)=>{const m=new T.Mesh(new T.CylinderGeometry(.42,.42,1.7,12),M('#cdd2d5'));m.rotation.z=Math.PI/2;m.position.set(x,y+.6,z);m.castShadow=true;g.add(m);[-.5,.5].forEach(d=>box(.12,.3,.7,'#8d9499',x+d,y,z,g))};
  [[7.6,5,6.4,0],[0,5,6,1.5],[-7.6,4,6,3.5]].forEach(([z,n,L,x0],r)=>{const X0=-(n*L)/2+L/2-x0;for(let i=0;i<n;i++){const x=X0+i*L,zz=z+(i%2?.45:-.45);
      let h=kb.mass(L,4.2,x,zz,4,'spsp');[-1.9,0,1.9].forEach(dx=>{bay(x+dx,zz,1);bay(x+dx,zz,-1)});box(L+.12,.12,4.4,'#b9babd',x,h,zz,g);
      h=kg.mass(L+.1,4.5,x,zz,1,'wpwp',h);kg.parapet(L+.1,4.5,x,h,zz,'#a9aaad');
      if((i+r)%3===0){box(L*.7,.5,3.2,GR,x,h,zz,g);gable(3.6,1,L*.7+.2,'#b9483c',x,h+.5,zz,g,Math.PI/2)}else{tank(x-1.2,h+.1,zz+.6);if(i%2)tank(x+1.4,h+.1,zz-.8);box(1.5,1,1.5,GR,x+1.6,h+.1,zz+1,g);pyr(1.9,.7,1.9,DK,x+1.6,h+1.1,zz+1,g)}
      if(i<n-1){const tx=x+L/2,tz=z;box(1.5,5*F,4.9,BR,tx,0,tz,g);box(1.5,1,2.4,BR,tx,5*F,tz,g);[1,2,3,4].forEach(k=>[-1,1].forEach(sd=>box(.5,.6,.06,'#35424b',tx,k*F+.1,tz+sd*2.46,g)));box(1.7,.12,2.6,kb.ST,tx,5*F+1,tz,g);pyr(1.9,.8,2.7,DK,tx,5*F+1.12,tz,g)}}
    [X0-L/2-.14,X0+(n-1)*L+L/2+.14].forEach((x,e)=>{const zz=z+((e?n-1:0)%2?.45:-.45);box(.3,5*F+.5,4.6,BR,x,0,zz,g);box(.36,.1,4.7,kb.ST,x,5*F+.5,zz,g)})});
  box(3.2,3,3,'#9a4a39',-14.6,0,-7.4,g);pyr(3.8,1.3,3.6,DK,-14.6,3,-7.4,g)})();
// Undergraduate dorm: five ten-storey towers with stepped caps
(function(){const g=G('dorm',0);[[-9,2],[-4.5,-1.5],[0,2.5],[4.8,-1],[9.5,2.5]].forEach((p,i)=>{const h=11.5+(i%2)*1.5;block(3.8,h,3.8,'#d9c3ad',p[0],0,p[1],g,10,'#8a7f77');box(4.6,.4,4.6,'#a89a8a',p[0],h,p[1],g);box(2.6,1,2.6,'#d9c3ad',p[0],h+.4,p[1],g);box(3.4,.35,3.4,'#a89a8a',p[0],h+1.4,p[1],g)});
  box(22,1.6,3,'#c4826a',0,0,5.5,g)})();
// Guest house: round drum with a ring of columns
(function(){const g=G('guest',0);cyl(4.4,4.4,3.6,'#d9dcd9',0,0,0,g,28);cyl(4.9,4.9,.5,'#c3c7c4',0,3.6,0,g,28);box(11,3.2,5,'#d9dcd9',0,0,-3.4,g);
  for(let i=0;i<6;i++){const a=-1.1+i*.44;cyl(.26,.26,3.6,WHITE,Math.sin(a)*5.3,0,Math.cos(a)*5.3,g,10)}
  for(let i=0;i<3;i++)cyl(6.4-i*.5,6.4-i*.5,.25,'#c9b9a4',0,i*.25,1.2,g,28)})();
// Faculty housing: apartment blocks with single and double pitched roofs on the hill
(function(){const g=G('fac',.3);[[-9,0,7.5],[-3,-3,9],[3.5,1,7],[9.5,-2,8.5]].forEach((p,i)=>{block(5,p[2],4.4,i%2?'#c9856c':BRICK,p[0],0,p[1],g,Math.round(p[2]/1.2),'#efe3cc');gable(5.4,1.5,4.8,DARKROOF,p[0],p[2],p[1],g)});
  [[-13,6],[-6,7],[1,8]].forEach(p=>{box(3,2.4,3,'#e3c9a8',p[0],0,p[1],g);gable(3.4,1.3,3.4,ROOF,p[0],2.4,p[1],g)})})();
// Gao-Shi Pavilion: timber deck with thatched roof
(function(){const g=G('pav',0);cyl(3.2,3.2,.5,'#8a6a48',0,0,0,g,8);for(let i=0;i<8;i++){const a=i/8*Math.PI*2;cyl(.16,.16,2.6,'#6b4f35',Math.cos(a)*2.7,.5,Math.sin(a)*2.7,g,6)}
  const t=new T.Mesh(new T.ConeGeometry(4.3,2.8,10),M('#b39a6e'));t.position.y=4.4;t.castShadow=true;g.add(t)})();