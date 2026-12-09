/* ---------- labels ---------- */
const labelsEl=document.getElementById('labels');
SPOTS.forEach(s=>{const b=document.createElement('button');b.className='lb'+(s.cat==='view'?' view':'');b.style.setProperty('--cat',CATS[s.cat].c);
  b.innerHTML='<span class="num"></span><span class="chip"></span><span class="nm"></span>';b.addEventListener('click',()=>visit(s.id));labelsEl.appendChild(b);s.el=b;s.w=120;
  const pr={admin:10,lib:9,gate:9,lake:8,aud:7,gym:6,act:6,pav:6,fac:6,dorm:6}[s.id]||4;s.pr=pr});
FACS.forEach(f=>{const c=W(f.p[0],f.p[1]);f.x=c[0];f.z=c[1];f.fac=true;f.pr=1;f.w=90;const b=document.createElement('button');b.className='lb fac';b.style.setProperty('--cat',f.k);b.innerHTML='<span class="nm"></span>';
  b.addEventListener('click',()=>goFac(f));labelsEl.appendChild(b);f.el=b});
const v3=new T.Vector3();
/* on foot, only name what is close by (and not hidden behind a building), plus the place you are heading to */
function walkShow(s){if(s.id&&(s.id===cur||(nav&&s.id===$('going').dataset.id)))return true;const d=Math.hypot(s.x-me.x,s.z-me.z);if(routeOn)return false;return s.fac?d<32:d<52&&!occ[s.id]}
function placeLabels(){const w=stage.clientWidth,h=stage.clientHeight,placed=[];
  const order=[...SPOTS,...FACS].sort((a,b)=>(b.id===cur)-(a.id===cur)||(routeOn?(ROUTE.includes(b.id)-ROUTE.includes(a.id)):0)||b.pr-a.pr);
  order.forEach(s=>{v3.set(s.x,s.h-1,s.z).project(cam);const x=(v3.x*.5+.5)*w,y=(-v3.y*.5+.5)*h;const bw=s.w,bh=s.fac?24:30;const r={l:x-bw/2,r:x+bw/2,t:y-bh-6,b:y};
    let hide=v3.z>1||r.r<0||r.l>w||r.b<0||r.t>h||(s.fac&&!walk&&view.dist>(w<720?330:420))||(walk&&!walkShow(s));
    if(!hide&&s.id!==cur)hide=placed.some(p=>r.l<p.r+4&&r.r>p.l-4&&r.t<p.b+3&&r.b>p.t-3);
    s.el.classList.toggle('hid',hide);if(!hide){placed.push(r);s.el.style.transform=`translate(${Math.round(r.l)}px,${Math.round(r.t)}px)`}})}
