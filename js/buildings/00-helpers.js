/* ---------- buildings (each built facing +z, then turned) ---------- */
const BRICK='#c06a55',BRICK2='#b25a48',CREAM='#e3d3b4',STONE='#cfc8bb',GREY='#b4b8bc',ROOF='#d9603c',DARKROOF='#8a5b48',WHITE='#f3f1ea';
const pick=[];const groups={};const bgGroups=[];
function G(id,rot=0){const s=SPOTS.find(s=>s.id===id);const [x,z]=W(s.p[0],s.p[1]);const g=new T.Group();g.position.set(x,0,z);g.rotation.y=rot;g.userData.spot=id;scene.add(g);groups[id]=g;pick.push(g);s.x=x;s.z=z;return g}
const cols=(g,n,span,z,h,r=.28,c=WHITE,y=0)=>{for(let i=0;i<n;i++)cyl(r,r,h,c,-span/2+span*i/(n-1),y,z,g,10)};
