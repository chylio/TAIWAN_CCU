// Management: banded brick with taller centre and round emblem
(function(){const g=G('mgmt',-Math.PI/2),BR='#b04a3a',ST='#e6e2d8',RFG='#b4b1a8',PKB='#d9796c',GL='#2f3a44';   // after the close aerial photo: red brick framed by a white stone grid with square windows, two front wings, open courtyard crossed by pink beam bridges, taller rear centre with an oval medallion, flat roofs with water tanks
  const cv=document.createElement('canvas');cv.width=cv.height=64;(c=>{c.fillStyle=BR;c.fillRect(0,0,64,64);c.fillStyle='rgba(0,0,0,.10)';for(let y=0;y<64;y+=4)c.fillRect(0,y,64,1);
    c.fillStyle=ST;c.fillRect(0,0,64,7);c.fillRect(0,0,6,64);c.fillStyle='#f4f1ea';c.fillRect(17,17,34,34);c.fillStyle=GL;c.fillRect(20,20,28,28);c.fillStyle='rgba(255,255,255,.22)';c.fillRect(20,20,11,28);c.fillStyle='#f4f1ea';c.fillRect(33,20,2,28);c.fillRect(20,33,28,2);
    c.fillStyle='#d9d6cf';c.fillRect(22,53,12,7)})(cv.getContext('2d'));
  const mats={},gm=(rx,ry)=>{const k=rx+'_'+ry;if(!mats[k]){const t=new T.CanvasTexture(cv);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=4;mats[k]=new T.MeshLambertMaterial({map:t})}return mats[k]},top=M(RFG),
    gb=(w,h,d,x,y,z,fl)=>{const bx=Math.max(1,Math.round(w/1.75)),bz=Math.max(1,Math.round(d/1.75)),m=new T.Mesh(new T.BoxGeometry(w,h,d),[gm(bz,fl),gm(bz,fl),top,top,gm(bx,fl),gm(bx,fl)]);m.position.set(x,y+h/2,z);m.castShadow=m.receiveShadow=true;g.add(m);
      box(w+.5,.45,d+.5,ST,x,y+h,z,g);box(w-.3,.12,d-.3,RFG,x,y+h+.34,z,g)},
    tanks=(x,y,z,n)=>{for(let k=0;k<n;k++){cyl(.45,.45,.85,'#f2f3f1',x+k*1.1,y,z,g,12);cyl(.47,.47,.08,'#c9cdd0',x+k*1.1,y+.4,z,g,12)}};
  gb(28,5.6,5,0,0,-10.8,4);[-10.6,10.6].forEach(x=>{gb(7,5.6,14.4,x,0,-2.6,4);gb(7.8,5.6,6.6,x,0,6.9,4);tanks(x-1.2,6.1,7.4,2);box(3.4,.5,2.4,'#8fae8a',x+.6,6.05,5.4,g);box(1.3,.6,1,'#cfd3d6',x-2.2,6.05,-4,g)});
  gb(13.6,9.8,8,0,0,-3.2,7);[-6,6].forEach(x=>{gb(2.6,10.9,2.6,x,0,.6,7)});gb(8.6,1.6,5,0,10.25,-3.4,1);
  tanks(-1.65,12.3,-2.4,4);(()=>{const v=new T.Mesh(new T.CylinderGeometry(1.5,1.5,6,16,1,false,0,Math.PI),M('#f2f3f1'));v.rotation.z=Math.PI/2;v.rotation.y=Math.PI/2;v.position.set(0,12.25,-4.4);g.add(v)})();
  box(3.6,3.9,.18,ST,0,5.4,.86,g);(()=>{const o=new T.Mesh(new T.CircleGeometry(1,26),M('#2c3a46'));o.scale.set(1.05,1.4,1);o.position.set(0,7.35,.97);g.add(o);const r=new T.Mesh(new T.RingGeometry(1,1.16,26),M('#f4f1ea'));r.scale.set(1.05,1.4,1);r.position.set(0,7.35,.98);g.add(r)})();
  // open courtyard between the wings: paved floor, two levels of pink beam bridges with pergola ribs, grey entrance columns and steps
  box(13.6,.12,9.4,'#d9d2c4',0,0,5.6,g).castShadow=false;
  [[2.7,6.2,3.4],[4.5,8.3,2.2]].forEach((L,n)=>{box(13.6,.3,L[2],PKB,0,L[0],L[1],g);box(13.6,.55,.2,PKB,0,L[0]+.3,L[1]+L[2]/2,g);box(13.6,.55,.2,PKB,0,L[0]+.3,L[1]-L[2]/2,g);
    for(let k=0;k<7;k++)box(.22,.9,L[2]+.2,'#f1ece4',-6+k*2,L[0]+.3,L[1],g)});
  box(13.6,.3,2,PKB,0,2.7,2.6,g);box(13.6,.3,2,PKB,0,4.5,2.6,g);[-4.6,-1.5,1.5,4.6].forEach(x=>{box(.55,4.5,.55,'#bdbab2',x,0,9.2,g);box(.55,2.7,.55,'#bdbab2',x,0,4.6,g)});
  for(let i=0;i<4;i++)box(9.4-i*.5,.17,.5,ST,0,.5-i*.17,10.2+i*.5,g);
  [-9.6,-3.4,3.4,9.6].forEach((x,k)=>{const t=new T.Mesh(new T.IcosahedronGeometry(1.5+k%2*.3,0),M(k%2?'#4f9f45':'#5fb04e'));t.position.set(x,3.3,12.6);t.castShadow=true;g.add(t);cyl(.16,.2,2.1,'#6b5138',x,0,12.6,g,6)})})();