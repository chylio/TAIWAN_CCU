// College of Science I and II, after the satellite view (north up; local x east, z south).
// West to east: Science II (a long tall bar with a courtyard block on its east side), a car park, then Science I (the square Physics block round a low hall, joined at its north-east corner to the long tall bar beside Chung-Cheng Blvd). The Earthquake Science Education Hall stands south of the Physics block, reached by a covered walk from Science II.
(function(){const SOL='#2c4f86',TER='#b98a72',RFD='#6f5a50',RFG='#8a8d88';
  const AT=(px,py)=>{const c=W(px,py),g=new T.Group();g.position.set(c[0],0,c[1]);scene.add(g);bgGroups.push(g);return g};
  const sol=(g,w,d,x,y,z)=>{box(w,.12,d,SOL,x,y,z,g);const v=d>w,n=Math.max(2,Math.round((v?d:w)/1.5));for(let k=1;k<n;k++)v?box(w,.14,.06,'#9fb4cf',x,y,z-d/2+k*d/n,g):box(.06,.14,d,'#9fb4cf',x-w/2+k*w/n,y,z,g)};
  const tree=(g,x,z,r=1.2,c='#4f9f45')=>{cyl(.15,.19,1.8,'#6b5138',x,0,z,g,6);const t=new T.Mesh(new T.IcosahedronGeometry(r,0),M(c));t.position.set(x,2.7,z);t.castShadow=true;g.add(t)};
  const pots=(g,x,y,z,n)=>{for(let k=0;k<n;k++){box(.5,.3,.5,'#d9cdb4',x+k*1.1,y,z+(k%2)*.7,g);const b=new T.Mesh(new T.IcosahedronGeometry(.3,0),M(k%2?'#4f9f45':'#3f8f48'));b.position.set(x+k*1.1,y+.5,z+(k%2)*.7);g.add(b)}};
  // ---- Science II ----
  (()=>{const g=AT(1122,464),BR='#8f4436',k=brickKit(g,BR,1.2,true);let h;
    // the long bar: seven storeys of dark brick, stepped roof blocks along the west side, a solar strip along the east
    h=k.mass(4.4,26,0,0,7,'qqqq');k.parapet(4.4,26,0,h,0,RFD);sol(g,1.3,20,1.1,h+.3,-1.4);for(let i=0;i<5;i++){box(1.7,.9,2.6,BR,-1,h,-10.4+i*4.6,g);box(1.9,.14,2.8,'#5f4a42',-1,h+.9,-10.4+i*4.6,g)}
    [-12.2,12.2].forEach(z=>{const t=k.mass(3.2,2.6,-.4,z,8,'ssss');k.parapet(3.2,2.6,-.4,t,z,RFD)});
    // courtyard block on the east side of the north half: three wings with solar roofs round a planted court
    const cx=9.4,cz=-9.7;h=k.mass(14.4,3,cx,cz-4.6,4,'qqqq');k.parapet(14.4,3,cx,h,cz-4.6,RFG);sol(g,11.6,1.9,cx+.4,h+.4,cz-4.6);
    h=k.mass(14.4,3,cx,cz+4.6,4,'qqqq');k.parapet(14.4,3,cx,h,cz+4.6,RFG);sol(g,11.6,1.9,cx+.4,h+.4,cz+4.6);
    h=k.mass(3.2,6.2,cx+5.6,cz,4,'qqqq');k.parapet(3.2,6.2,cx+5.6,h,cz,RFG);sol(g,2,4.6,cx+5.6,h+.4,cz);
    box(9,.12,6.2,'#84c76a',cx-1.6,0,cz,g).castShadow=false;[[cx-4,cz-1],[cx-1,cz+1.2],[cx+1.6,cz-1.2]].forEach((q,i)=>tree(g,q[0],q[1],1.1+i%2*.2,i%2?'#3f8f48':'#4f9f45'));box(1.6,.5,1.2,'#e9e9e4',cx-2.6,.1,cz+1.6,g);
    // brown stepped terrace at the south end, and the covered walk leading east
    h=k.mass(5,4.4,4.6,10.6,2,'qqqq');k.parapet(5,4.4,4.6,h,10.6,TER);pots(g,3,h+.1,9.6,3);h=k.mass(3.4,3.2,8.6,11.2,1,'qqqq');k.parapet(3.4,3.2,8.6,h,11.2,TER);
    box(15.6,.22,1.7,'#e2c9b6',17.6,2.6,9.4,g);box(15.6,.1,1.7,'#d9c9b4',17.6,.06,9.4,g).castShadow=false;for(let i=0;i<6;i++)[-.7,.7].forEach(dz=>{box(.24,2.6,.24,'#c9b29e',10.6+i*2.8,0,9.4+dz,g).userData.noSolid=true})})();
  // car park between the two colleges, and the bridge that joins them above it
  rectAt(1174.5,436,2.4,5.6,'#9aa1a7');(function(){for(let k=0;k<7;k++){const p=W(1174.5,424+k*4),m=new T.Mesh(new T.PlaneGeometry(4,.1),new T.MeshBasicMaterial({color:'#ffffff'}));m.rotation.x=-Math.PI/2;m.position.set(p[0],.085,p[1]);scene.add(m)}})();
  (()=>{const g=AT(1174.5,452),k=brickKit(g,'#a64f3d',1.2,true);const h=k.mass(5.2,2.4,0,0,2,'qpqp',2.8);k.parapet(5.2,2.4,0,h,0,RFG);[-2.2,2.2].forEach(x=>[-.9,.9].forEach(z=>box(.4,2.8,.4,'#a64f3d',x,0,z,g)))})();
  // ---- Science I ----
  (()=>{const g=G('sci',0),BR='#b4543f',k=brickKit(g,BR,1.2,true);let h;   // origin at the middle of the Physics block
    // Physics: a square of four wings with solar roofs round a low flat-roofed hall
    [[0,-6,18,3.8],[0,6,18,3.8]].forEach(q=>{h=k.mass(q[2],q[3],q[0],q[1],4,'qqqq');k.parapet(q[2],q[3],q[0],h,q[1],'#d9d4c6');sol(g,15,2.6,q[0]-.4,h+.4,q[1])});
    [[-7.1,0,3.8,8.2],[7.1,0,3.8,8.2]].forEach((q,i)=>{h=k.mass(q[2],q[3],q[0],q[1],4,'pqpq');k.parapet(q[2],q[3],q[0],h,q[1],'#d9d4c6');if(!i)sol(g,2.6,6.4,q[0],h+.4,q[1]);else{box(2,1.1,2,BR,q[0],h,-2,g);box(2.2,.14,2.2,'#6a6f6c',q[0],h+1.1,-2,g)}});
    box(10.4,2.9,8.2,'#b9b3a6',0,0,0,g);box(10.6,.2,8.4,'#a39f93',0,2.9,0,g);box(9.6,.1,7.4,'#9aa594',0,3.1,0,g);box(3.4,.14,3,'#d9d6c8',2.6,3.16,1.6,g);box(3,.5,1.4,'#c9cdd0',-2.4,3.1,-1.8,g);
    // link to the long bar at the north-east corner
    h=k.mass(3.6,3.4,10.6,-5.2,4,'qpqp');k.parapet(3.6,3.4,10.6,h,-5.2,RFG);
    // the long bar beside the boulevard: seven storeys, planted strip and solar along the roof, brown terraces stepping down at the south end
    const bx=14.9,bz=5.9;h=k.mass(5,27.6,bx,bz,7,'qqqq');k.parapet(5,27.6,bx,h,bz,'#9aa594');box(1.4,.14,22,'#7fb36c',bx-1.3,h+.1,bz-1,g);sol(g,1.9,22,bx+1,h+.3,bz+1.4);
    [[-12.6,3.2,3],[12.6,3.2,3]].forEach(q=>{const t=k.mass(3.4,q[2],bx-.4,bz+q[0],8,'ssss');k.parapet(3.4,q[2],bx-.4,t,bz+q[0],'#6a6866')});box(2.4,1.5,2.2,'#f1f1ee',bx-.6,h+.1,bz-6,g);box(2.6,.12,2.4,'#dcdcd8',bx-.6,h+1.6,bz-6,g);
    h=k.mass(4.4,4.4,bx+.3,bz+16,3,'qqqq');k.parapet(4.4,4.4,bx+.3,h,bz+16,TER);pots(g,bx-.8,h+.1,bz+15.2,2);h=k.mass(3.4,2.6,bx+.6,bz+19.4,1,'qqqq');k.parapet(3.4,2.6,bx+.6,h,bz+19.4,TER);
    // entrance porch on tall brick columns facing the boulevard
    [[bx+3.2,bz-2],[bx+3.2,bz+2],[bx+5,bz-2],[bx+5,bz+2]].forEach(q=>{box(.5,2.8,.5,BR,q[0],0,q[1],g);box(.62,.16,.62,k.ST,q[0],2.64,q[1],g)});h=k.mass(2.6,5.2,bx+3.8,bz,1,'pqpp',2.8);k.parapet(2.6,5.2,bx+3.8,h,bz,'#6a6866');box(2.8,.14,5.4,k.ST,bx+3.8,2.8,bz,g);
    box(2.6,.14,6,'#b9b3a8',bx+4.2,0,bz,g).castShadow=false})();
  // ---- Earthquake Science Education Hall: a long low grey-roofed block south of the Physics block ----
  (()=>{const g=AT(1209,491.5),k=brickKit(g,'#a65a48',1.25,true);const h=k.mass(16,5.6,0,0,2,'qqqq');k.parapet(16,5.6,0,h,0,'#8f8b80');box(5.6,.5,.9,'#c9cdd0',-1,h+.1,-.4,g);for(let i=0;i<6;i++)box(.1,.56,.9,'#8f9499',-3.4+i*.95,h+.1,-.4,g);box(1.6,1,1.4,'#a65a48',-6.6,h,1.4,g);box(1.8,.14,1.6,'#6a6f6c',-6.6,h+1,1.4,g);
    box(3,.14,2.4,'#d9a892',9.2,0,1.2,g).castShadow=false})();
})();
