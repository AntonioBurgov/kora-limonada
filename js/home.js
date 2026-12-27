import {steps} from './steps.js';
import {$,$$,calm} from './shop.js';import './page.js';import {FL,BOX} from './data.js';import {turner,drag} from './turn.js';
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),N=FL.length,main=$('main'),hero=$('.hero');
// завесата: новият цвят влиза отдясно (или отляво), двата кена се въртят с еднакъв ъгъл, затова шевът не личи
const lay=$$('.lay').map(e=>({e,t:turner($('.turn',e),$('.turn',e).dataset.f,e.dataset.l==='0'),fr:$$('.fr span',e)}));let cur=0,busy=false;
lay.forEach(l=>drag($('.turn',l.e),l.t));
const ease=t=>t<.5?8*t**4:1-(-2*t+2)**4/2;
function go(d){if(busy)return;const a=lay[cur];cur=(cur+d+N)%N;const b=lay[cur],f=FL[cur];b.t.all();lay[(cur+1)%N].t.all();
  $$('.say').forEach((e,i)=>e.classList.toggle('on',i===cur));$('.stamp').dataset.add=f.id+'-6';
  const tint=()=>{for(const [k,v] of [['--c',f.c],['--ink',f.ink],['--on',f.on]])main.style.setProperty(k,v);document.body.style.setProperty('--hd',f.ink);$('meta[name=theme-color]').content=f.c};
  b.e.hidden=false;b.e.style.zIndex=2;a.e.style.zIndex=1;busy=true;let mid=false;const W=innerWidth,D=calm?1:1250,t0=performance.now();
  const step=n=>{const p=ease(clamp((n-t0)/D));b.e.style.clipPath=d>0?`inset(0 0 0 ${100-p*100}%)`:`inset(0 ${100-p*100}% 0 0)`;a.t.set(p*d);b.t.set(p*d);
    a.fr.forEach(s=>s.style.transform=`translateX(${-d*p*W*.42*s.dataset.d}px)`);b.fr.forEach(s=>s.style.transform=`translateX(${d*(1-p)*W*.42*s.dataset.d}px)`);
    if(p>.5&&!mid){mid=true;tint()}if(p<1)requestAnimationFrame(step);else{b.e.style.clipPath='';a.e.hidden=true;a.fr.forEach(s=>s.style.transform='');busy=false}};requestAnimationFrame(step)}
document.body.style.setProperty('--hd',FL[0].ink);
$$('[data-go]').forEach(b=>b.addEventListener('click',()=>go(+b.dataset.go)));
hero.addEventListener('keydown',e=>{if(e.key==='ArrowRight')go(1);if(e.key==='ArrowLeft')go(-1)});
let sx=null,sy;hero.addEventListener('pointerdown',e=>{if(e.target.closest('.turn,button'))return;sx=e.clientX;sy=e.clientY});addEventListener('pointerup',e=>{if(sx===null)return;const d=e.clientX-sx;if(Math.abs(d)>50&&Math.abs(d)>Math.abs(e.clientY-sy))go(d<0?1:-1);sx=null});
// обелването върви със скрола
const peel=$('.peel'),cv=$('.peel canvas'),cx=cv.getContext('2d'),PN=60,P=[],li=$$('.peel li');let pf=-1,loaded=false;
const draw=k=>{while(k>=0&&!P[k]?.ok)k--;if(k<0||k===pf)return;pf=k;cx.clearRect(0,0,cv.width,cv.height);cx.drawImage(P[k],0,0,cv.width,cv.height)};
const load=()=>{if(loaded)return;loaded=true;for(let i=0;i<PN;i++){const m=P[i]=new Image;m.src=`assets/${innerWidth<900?'pm':'p'}/${String(i).padStart(2,'0')}.webp`;m.onload=()=>{m.ok=true;scroll()}}};
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){load();o.disconnect()}},{rootMargin:'1200px'}).observe(peel);
// кеновете на рафта се извъртат, докато минават през екрана
const sh=$$('.shelf .turn').map((c,i)=>({c,i,t:turner(c,c.dataset.f,false)}));new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){sh.forEach(s=>s.t.all());o.disconnect()}},{rootMargin:'700px'}).observe($('.shelf'));
let q=false;function scroll(){q=false;const r=peel.getBoundingClientRect(),p=clamp(-r.top/(r.height-innerHeight));if(loaded)draw(calm?PN-1:Math.round(p*(PN-1)));li.forEach((e,i)=>e.classList.toggle('on',calm||p>=[.16,.5,.84][i]));
  if(!calm)sh.forEach(s=>{const b=s.c.getBoundingClientRect(),k=clamp((innerHeight-b.top)/(innerHeight*.62+b.height*.4));s.t.set((1-k)*(.55+s.i*.12))})}
addEventListener('scroll',()=>{if(!q){q=true;requestAnimationFrame(scroll)}},{passive:true});addEventListener('resize',scroll);scroll();
// шестицата
const six=FL.flatMap((_,i)=>Array(BOX/N).fill(i)),row=$$('.row button').map((b,i)=>({b,t:turner($('canvas',b),FL[six[i]].id,false),z:0}));
function sum(){row.forEach((r,i)=>r.b.setAttribute('aria-label',`Кен ${i+1}: ${FL[six[i]].n}. Смени вкуса`));const m=FL.map((_,i)=>six.filter(x=>x===i).length);$('[data-mix]').dataset.add='mix-'+m.join('.');$('.six [role=status]').textContent=m.map((q,i)=>q?`${q} × ${FL[i].n}`:'').filter(Boolean).join(', ')}
row.forEach((r,i)=>r.b.addEventListener('click',()=>{six[i]=(six[i]+1)%N;sum();const to=FL[six[i]].id;if(calm)return r.t.use(to);const t0=performance.now(),me=++r.z;r.t.all();let sw=false;const f=n=>{if(me!==r.z)return;const k=clamp((n-t0)/700),e=ease(k);if(e>.5&&!sw){sw=true;r.t.use(to);r.t.all()}r.t.set(e);if(k<1)requestAnimationFrame(f);else if(!sw)r.t.use(to)};requestAnimationFrame(f)}));sum();
// един скрол, цялата анимация
steps(peel,{stops:[0,1/3,2/3,1],ms:1300});
