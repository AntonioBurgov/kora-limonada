// Всичко за марката на едно място: ползват го и страниците (build.mjs), и магазинът. Цените са в стотинки евро.
export const BRAND={name:'Кора',code:'КР',credit:'Примерен проект на Elunex',url:'https://antonioburgov.github.io/kora-limonada/',key:'kora-cart'};
export const MAX=20,FREE=3000,SHIP=450,CAN=140;
export const FL=[
 {id:'laim',t:'Кисел като шега на чичо ти.',in:'Вода, сок от лайм 12%, захар, настъргана кора от лайм.',n:'Лайм',c:'#fbe48c',ink:'#1c5a2c',on:'#fffbe8',label:{sub:'лимонада с кора',base:'#cfe6b4',ink:'#1c6a33',peel:'#7fb52a',pith:'#f7f7dc'}},
 {id:'greipfrut',t:'Сладък за секунда, после хваща.',in:'Вода, сок от розов грейпфрут 14%, захар, настъргана кора от грейпфрут.',n:'Грейпфрут',c:'#f4a3a4',ink:'#8a1717',on:'#fff3ee',label:{sub:'лимонада с кора',base:'#ffd9bd',ink:'#c0281c',peel:'#f28a2a',pith:'#fff3e0'}},
 {id:'limon',t:'Като от каната на баба, само че студен.',in:'Вода, сок от лимон 12%, захар, настъргана кора от лимон.',n:'Лимон',c:'#a9d3e6',ink:'#123f66',on:'#f3fbff',label:{sub:'лимонада с кора',base:'#fff0a6',ink:'#14508a',peel:'#f6c21a',pith:'#fffdf0'}}];
FL.forEach(f=>f.img=`assets/t/${f.id}-00.webp`);
export const PACK={6:840,12:1560},BOX=6;
export const fl=id=>FL.find(f=>f.id===id);
// вкус-6, вкус-12 или mix-a.b.c (по колко от всеки вкус, общо BOX)
export const parse=id=>{const [k,v,...r]=String(id).split('-');if(r.length||!v)return null;if(k==='mix'){const m=v.split('.').map(Number);return m.length===FL.length&&/^\d+(\.\d+)*$/.test(v)&&m.reduce((a,x)=>a+x,0)===BOX?{mix:m,n:BOX}:null}return fl(k)&&Object.hasOwn(PACK,v)?{f:fl(k),n:+v}:null};
export const price=id=>PACK[parse(id).n];
export const eur=c=>(c/100).toFixed(2).replace('.',',')+' €';
export const title=id=>{const p=parse(id);return p.f?p.f.n:'Микс'};
export const describe=id=>{const p=parse(id);return p.f?`${p.n} кена по 330 мл`:p.mix.map((q,i)=>q?`${q} × ${FL[i].n}`:'').filter(Boolean).join(', ')};
export const canImg=(f,o='')=>`<img src="${f.img}" alt="" width="930" height="1500" draggable="false" ${o}>`;
export const thumb=id=>{const p=parse(id);return `<span class="th" style="--c:${p.f?p.f.c:'var(--mix)'}">${(p.f?[p.f]:FL.filter((f,i)=>p.mix[i])).map(f=>canImg(f)).join('')}</span>`};
