// Management: banded brick with taller centre and round emblem
(function(){const g=G('mgmt',-Math.PI/2),BR='#b04a3a',ST='#e6e2d8',RFG='#b4b1a8',PKB='#d9796c',GL='#2f3a44';   // after the close aerial photo: red brick framed by a white stone grid with square windows, two front wings, open courtyard crossed by pink beam bridges, taller rear centre with an oval medallion, flat roofs with water tanks
  const cv=document.createElement('canvas');cv.width=cv.height=64;(c=>{c.fillStyle=BR;c.fillRect(0,0,64,64);c.fillStyle='rgba(0,0,0,.10)';for(let y=0;y<64;y+=4)c.fillRect(0,y,64,1);
    c.fillStyle=ST;c.fillRect(0,0,64,7);c.fillRect(0,0,6,64);c.fillStyle='#f4f1ea';c.fillRect(17,17,34,34);c.fillStyle=GL;c.fillRect(20,20,28,28);c.fillStyle='rgba(255,255,255,.22)';c.fillRect(20,20,11,28);c.fillStyle='#f4f1ea';c.fillRect(33,20,2,28);c.fillRect(20,33,28,2);
    c.fillStyle='#d9d6cf';c.fillRect(22,53,12,7)})(cv.getContext('2d'));
  const mats={},gm=(rx,ry)=>{const k=rx+'_'+ry;if(!mats[k]){const t=new T.CanvasTexture(cv);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=4;mats[k]=new T.MeshLambertMaterial({map:t})}return mats[k]},top=M(RFG),
    gb=(w,h,d,x,y,z,fl)=>{const bx=Math.max(1,Math.round(w/1.75)),bz=Math.max(1,Math.round(d/1.75)),m=new T.Mesh(new T.BoxGeometry(w,h,d),[gm(bz,fl),gm(bz,fl),top,top,gm(bx,fl),gm(bx,fl)]);m.position.set(x,y+h/2,z);m.castShadow=m.receiveShadow=true;g.add(m);
      box(w+.5,.45,d+.5,ST,x,y+h,z,g);box(w-.3,.12,d-.3,RFG,x,y+h+.34,z,g)},
    tanks=(x,y,z,n)=>{for(let k=0;k<n;k++){cyl(.45,.45,.85,'#f2f3f1',x+k*1.1,y,z,g,12);cyl(.47,.47,.08,'#c9cdd0',x+k*1.1,y+.4,z,g,12)}};
  // H plan, after the satellite view (orientation unchanged: the wings run east-west, local z; local -x is north):
  // two long parallel wings with a square block at each end, joined only in the middle by the taller main block; a stepped pergola court on the west, a tree court on the east closed by a low covered walk
  const BX=9.75,BL=24,CAP=7.4;
  [-BX,BX].forEach((x,k)=>{const sh=k?-1.2:1.2;gb(6.4,5.6,BL,x,0,sh,4);[1,-1].forEach(e=>{const z=sh+e*(BL/2+CAP/2-.6),ox=x+Math.sign(x)*.9;gb(CAP,6.6,CAP,ox,0,z,5);tanks(ox-1.4,7.1,z+1.6,2);box(1.6,.7,1.2,'#cfd3d6',ox+1.4,7.05,z-1.6,g)});
    for(let i=0;i<5;i++)box(.5,.5,2.6,'#d9d6cf',x-Math.sign(x)*1.2,6.05,sh-8+i*4,g);box(2.6,.12,BL-3,'#a9a69c',x+Math.sign(x)*1,6.06,sh,g)});
  // main block across the middle: taller, brown tiled roof terraces, a ribbed grey roof and three round tanks
  gb(13.1,9.8,9.4,0,0,0,7);[[-4.4,-2.6],[-4.4,2.6],[4.4,-2.6],[4.4,2.6],[0,3.3]].forEach(q=>{box(3.6,.5,3,'#a5644e',q[0],10.25,q[1],g);box(3.2,.12,2.6,'#8f5241',q[0],10.75,q[1],g)});
  box(4.6,1.3,4.2,'#aeb3b8',.2,10.25,-1.4,g);for(let i=0;i<8;i++)box(.14,.14,4.2,'#d5d9dc',-1.9+i*.6,11.55,-1.4,g);[-1.3,0,1.3].forEach(dz=>{cyl(.62,.62,.9,'#e9e7e0',-2.9,10.75,-.4+dz,g,14);cyl(.3,.3,.3,'#bdbab2',-2.9,11.65,-.4+dz,g,10)});
  box(3.6,3.9,.18,ST,0,5.4,4.76,g);(()=>{const o=new T.Mesh(new T.CircleGeometry(1,26),M('#2c3a46'));o.scale.set(1.05,1.4,1);o.position.set(0,7.35,4.87);g.add(o);const r=new T.Mesh(new T.RingGeometry(1,1.16,26),M('#f4f1ea'));r.scale.set(1.05,1.4,1);r.position.set(0,7.35,4.88);g.add(r)})();
  // west court: paved, with concrete pergola frames stepping down from the main block towards the entrance steps
  box(13.1,.12,12.2,'#d9d2c4',0,0,10.8,g).castShadow=false;const PG='#cfcabf';
  [[4.4,6.2,3],[3.2,9.4,3.2],[2.1,12.8,3.4]].forEach(L=>{[-5.6,-1.9,1.9,5.6].forEach(x=>[-1,1].forEach(e=>box(.4,L[0],.4,PG,x,0,L[1]+e*L[2]/2,g)));[-1,1].forEach(e=>box(11.8,.34,.4,PG,0,L[0],L[1]+e*L[2]/2,g));
    [-5.6,-3.75,-1.9,0,1.9,3.75,5.6].forEach(x=>box(.3,.3,L[2]+.4,PG,x,L[0]+.02,L[1],g));box(11,.1,L[2]-.6,'#b9765f',0,.07,L[1],g)});
  for(let i=0;i<4;i++)box(10-i*.5,.17,.5,ST,0,.5-i*.17,15.3+i*.5,g);
  // east court: lawn and trees, and the low grey-roofed walk that joins the two wings at the far end
  box(13.1,.14,11.4,'#a6e08a',0,0,-10.6,g).castShadow=false;[[-3.4,-8.2],[1.2,-7.4],[3.6,-10.6],[-1.4,-11.4],[-4,-12.2]].forEach((q,k)=>{cyl(.16,.2,2,'#6b5138',q[0],0,q[1],g,6);const t=new T.Mesh(new T.IcosahedronGeometry(1.45+k%2*.4,0),M(k%2?'#3f8f48':'#4f9f45'));t.position.set(q[0],3.2,q[1]);t.castShadow=true;g.add(t)});
  box(13.1,.3,2.8,'#b9bcc0',0,3,-15,g);for(let i=0;i<9;i++)box(13.1,.06,.08,'#d9dcdf',0,3.3,-16.2+i*.3,g);[-5.6,-1.9,1.9,5.6].forEach(x=>[-16,-14].forEach(z=>box(.35,3,.35,'#bdbab2',x,0,z,g)));
  [-12.6,12.6].forEach((x,k)=>[6,10,14].forEach(z=>{const t=new T.Mesh(new T.IcosahedronGeometry(1.4,0),M(k?'#4f9f45':'#5fb04e'));t.position.set(x+Math.sign(x)*3.2,3.2,z-8);t.castShadow=true;g.add(t);cyl(.16,.2,2.1,'#6b5138',x+Math.sign(x)*3.2,0,z-8,g,6)}))
})();