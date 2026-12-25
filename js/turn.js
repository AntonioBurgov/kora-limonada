// Кадрите на въртящите се кенове: 48 на вкус, зареждат се веднъж и се рисуват в canvas
export const TN=48;const small=innerWidth<900,store={};
const url=(id,i)=>`assets/${small?'tm':'t'}/${id}-${String(i).padStart(2,'0')}.webp`;
export function frames(id,all=true){const s=store[id]??={im:[],w:[]};const one=i=>{if(s.im[i])return;const m=s.im[i]=new Image;m.decoding='async';m.src=url(id,i);m.onload=()=>{m.ok=true;s.w.forEach(f=>f(i))}};one(0);if(all&&!s.all){s.all=true;const go=()=>{for(let i=0;i<TN;i++)one(i)};s.im[0].ok?go():s.im[0].addEventListener('load',go,{once:true})}return s}
export function turner(cv,id,all=true){const x=cv.getContext('2d');let s,want=0,shown=null;const me={id,
  set(p){want=((Math.round(p*TN)%TN)+TN)%TN;paint()},use(n){me.id=id=n;s=frames(id,all);s.w.push(i=>{if(me.id===n&&(i===want||shown===null))paint()});shown=null;paint()},all(){frames(id,true)}};
  function paint(){let k=want;if(!s.im[k]?.ok){k=-1;for(let d=1;d<TN;d++){const a=(want+d)%TN,b=(want-d+TN)%TN;if(s.im[b]?.ok){k=b;break}if(s.im[a]?.ok){k=a;break}}}if(k<0||shown===id+k)return;shown=id+k;x.clearRect(0,0,cv.width,cv.height);x.imageSmoothingQuality='high';x.drawImage(s.im[k],0,0,cv.width,cv.height)}
  me.use(id);return me}
// въртене с пръст или мишка; след пускане се връща с лице
export function drag(cv,t){let x0=null,p=0,raf;cv.addEventListener('pointerdown',e=>{x0=e.clientX-p*520;cancelAnimationFrame(raf);cv.setPointerCapture(e.pointerId);t.all()});cv.addEventListener('pointermove',e=>{if(x0===null)return;p=(e.clientX-x0)/520;t.set(p)});
  const up=()=>{if(x0===null)return;x0=null;const a=p,b=Math.round(p),s=performance.now()+700,f=n=>{const k=Math.max(0,Math.min(1,(n-s)/900)),e=1-(1-k)**4;p=a+(b-a)*e;t.set(p);if(k<1)raf=requestAnimationFrame(f);else p=0};raf=requestAnimationFrame(f)};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up)}
