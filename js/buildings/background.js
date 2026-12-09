/* a few unnamed background buildings shown on the map (education, law, innovation) */
const bg=(px,py,w,h,d,c,r=0)=>{const [x,z]=W(px,py);const g=new T.Group();bgGroups.push(g);g.position.set(x,0,z);g.rotation.y=r;scene.add(g);block(w,h,d,c,0,0,0,g,Math.max(2,Math.round(h/1.4)),'#efe3cc')};

bg(1126,956,6,3,4,'#d9a57f');bg(960,838,6,4,4,'#c98f78');
