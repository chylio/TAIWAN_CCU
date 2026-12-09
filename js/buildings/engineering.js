// Engineering: two long bars, red diamond emblem, colonnade and blue steps
(function(){const g=G('eng',-Math.PI/2),BR='#b5604c',BR2='#a8553f',GY='#c9c5ba',SOL='#2c4f86',BG='#dccbb2';   // after the aerial photo, south to north: Engineering I (long north-south bar), Engineering II, the Innovation Building, the Practice Workshop
  const solar=(x,z,w,d,y)=>{box(w,.1,d,SOL,x,y,z,g);for(let k=1;k<4;k++)box(w,.12,.05,'#9fb4cf',x,y,z-d/2+k*d/4,g)},kit=(x,z,y)=>{box(1.6,.8,1.2,'#cfd3d6',x,y,z,g);cyl(.35,.35,.7,'#b9bdc0',x+1.4,y,z,g,10)};
  block(7,6.2,24,BR,0,0,0,g,5,'#e9dccb');block(7.1,1.3,24.1,GY,0,6.2,0,g,1,'#55626b');box(7.4,.25,24.4,'#a9a59b',0,7.5,0,g);
  solar(0,7.6,5.6,6.6,7.78);solar(0,-1,5.6,5,7.78);solar(0,-8,5.6,5.6,7.78);kit(-.6,3.4,7.75);gable(7.6,1.5,2.6,GY,0,7.75,-3.9,g,Math.PI/2);
  box(1.2,7.5,2.4,BR2,3.9,0,4,g);box(1.2,7.5,2.4,BR2,3.9,0,-5,g);cols(g,3,4.6,12.4,2.8,.28,'#f3f1ea');
  block(20,5.6,6.4,BR,-.7,0,-16,g,4,'#e9dccb');block(20.1,1.2,6.5,GY,-.7,5.6,-16,g,1,'#55626b');box(20.4,.25,6.8,'#a9a59b',-.7,6.8,-16,g);gable(5.2,1.9,7,GY,-.7,7.05,-16,g);kit(-6,-16,7.05);kit(5,-16,7.05);cols(g,5,9,-12.5,2.6,.26,'#f3f1ea');
  block(28,5,6.6,BR2,-5.4,0,-30.6,g,4,'#e9dccb');block(28.1,1.1,6.7,GY,-5.4,5,-30.6,g,1,'#55626b');box(28.4,.25,7,'#a9a59b',-5.4,6.1,-30.6,g);
  [-18.2,7.4].forEach(x=>{box(4.2,7,7.4,BR,x,0,-30.6,g);box(4.5,.25,7.7,'#a9a59b',x,7,-30.6,g)});box(6,7.4,7.2,BR,-5.4,0,-30.6,g);gable(6.4,1.4,7.6,GY,-5.4,7.4,-30.6,g);cols(g,6,10,-26.9,2.6,.26,'#f3f1ea');g.children.slice(-6).forEach(c=>c.position.x-=5.4);kit(-12,-30.6,6.35);kit(1,-30.6,6.35);
  block(22,5,8,BG,-5,0,-41.9,g,3,'#6b7a80');box(22.4,.25,8.4,'#bfb39c',-5,5,-41.9,g);box(12,.9,5,'#eef1f2',-3,5.25,-41.9,g);box(3.6,7.4,3.6,BG,-14.2,0,-40.9,g);box(3.9,.25,3.9,'#bfb39c',-14.2,7.4,-40.9,g);
  block(6,5.6,6,BG,-21,0,-40.3,g,3,'#6b7a80');box(6.3,.25,6.3,'#bfb39c',-21,5.6,-40.3,g);solar(-21,-40.3,4.6,4.6,5.9)})();