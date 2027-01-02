/* Английска версия. Речникът е D (български: английски, {} пази място за число или име).
   Българският сайт не се променя: преводът се пуска само при избран английски.
   Адрес с ?lang=en отваря направо английската версия, ?lang=bg българската. */
(() => {
const KEY = 'lang:kora-limonada', ANCHORS = [["header.hd > .bag", "before"]], NAME = 'кора', AT = [];
const D = {
"Основно меню":"Main menu",
"Меню":"Menu",
"Вкусове":"Flavours",
"Предишен вкус":"Previous flavour",
"Следващ вкус":"Next flavour",
"Затвори количката":"Close the cart",
"Затвори менюто":"Close the menu",
"Към съдържанието":"Skip to content",
"Въпроси":"Questions",
"Количка":"Cart",
"6 кена":"6 cans",
"12 кена":"12 cans",
"Добави":"Add",
"Колко струва доставката?":"How much is delivery?",
"4,50 €. Над 30,00 € е безплатна.":"€4.50. Free over €30.00.",
"Кога пристига?":"When does it arrive?",
"Доставка и връщане":"Delivery and returns",
"Примерен проект на Elunex. Марката, съставът и цените са измислени.":"A sample project by Elunex. The brand, the ingredients and the prices are made up.",
"Общо":"Total",
"Към поръчката":"Go to checkout",
"Доставка":"Delivery",
"Цени и срокове за доставка и връщане.":"Prices and times for delivery and returns.",
"Примерен проект на Elunex. Условията са примерни.":"A sample project by Elunex. The terms are examples.",
"До офис на куриер или до адрес струва 4,50 €. Над 30,00 € е безплатна. Поръчките до обяд тръгват същия ден.":"Delivery to a courier office or to your door costs €4.50. It’s free over €30.00. Orders placed before noon leave the same day.",
"Плащане":"Payment",
"Плащаш на куриера при получаване, в брой или с карта. Онлайн плащане няма.":"You pay the courier on delivery, in cash or by card. There is no online payment.",
"Връщане":"Returns",
"Неотворен пакет можеш да върнеш до 14 дни. Ако кен пристигне смачкан, прати ни снимка и получаваш нов.":"You can return an unopened pack within 14 days. If a can arrives dented, send us a photo and you’ll get a new one.",
"Съставки":"Ingredients",
"Захар":"Sugar",
"Обем":"Volume",
"330 мл":"330 ml",
"Как се пие":"How to drink it",
"Завърши поръчката си.":"Complete your order.",
"Поръчка":"Order",
"Това е демонстрация. Нищо не се изпраща и не се плаща, а данните остават само в тази страница.":"This is a demo. Nothing is sent and nothing is paid, and your details stay on this page only.",
"За кого е":"Who is it for",
"Име и фамилия":"Full name",
"Телефон":"Phone",
"Куриерът звъни на него.":"The courier will call this number.",
"Къде да пристигне":"Where should it go",
"До офис на куриер":"To a courier office",
"До адрес":"To an address",
"Град или село":"Town or village",
"Офис на куриера":"Courier office",
"Бележка към поръчката (по желание)":"Note for the order (optional)",
"Твоята поръчка":"Your order",
"Пакети":"Packs",
"Поръчай":"Place order",
"С ДДС. Плащаш на куриера, в брой или с карта.":"VAT included. You pay the courier, in cash or by card.",
"Количката е празна.":"Your cart is empty.",
"Избери вкус или си направи микс.":"Pick a flavour or make your own mix.",
"Виж вкусовете":"See the flavours",
"· {} бр.":"· {} pcs",
"безплатна":"free",
"Напиши име и фамилия.":"Enter your full name.",
"Провери номера: 0888 123 456 или +359…":"Check the number: 0888 123 456 or +359…",
"Напиши телефон за куриера.":"Enter a phone number for the courier.",
"Напиши град или село.":"Enter a town or village.",
"Напиши улица и номер.":"Enter a street and number.",
"Напиши кой офис на куриера.":"Enter the courier office.",
"Улица, номер, вход, етаж":"Street, number, entrance, floor",
"Записваме…":"Saving…",
"Номер":"Number",
"Плащаш на куриера":"You pay the courier",
"Демонстрация: истинска поръчка няма и никой няма да ти звънне.":"This is a demo: there is no real order and nobody will call you.",
"Към началото":"Back to the start",
"{}, поръчката ти е записана.":"{}, your order is in.",
"Примерен проект на Elunex":"A sample project by Elunex",
"Микс":"Mix",
"{} кена по 330 мл":"{} cans, 330 ml each",
"Количка, {} {}":"Cart, {} {}",
"пакет":"pack",
"пакета":"packs",
"По-малко: {}":"Fewer: {}",
"Повече: {}":"More: {}",
"Махни":"Remove",
"Най-много {} в една поръчка":"{} at most in one order",
"Още е празна.":"Still empty.",
"Направи микс":"Make a mix",
"Още {} и доставката е безплатна.":"{} more for free delivery.",
"Доставката е безплатна.":"Delivery is free.",
"{}, {}: добавено в количката.":"{}, {}: added to the cart.",
"Лимонада с настъргана кора в три вкуса: лайм, грейпфрут и лимон. Поръчай 6 или 12 кена или си нареди шестица.":"Lemonade with grated peel in three flavours: lime, grapefruit and lemon. Order 6 or 12 cans, or build your own six.",
"Кора: лимонада с кора от цитруси":"Kora: lemonade with citrus peel",
"Кора, начало":"Kora, home",
"Лимон, чиято кора се обелва на спирала":"A lemon whose peel comes off in a spiral",
"Колко кена Лайм":"How many cans of Lime",
"Добави Лайм в количката":"Add Lime to the cart",
"Колко кена Грейпфрут":"How many cans of Grapefruit",
"Добави Грейпфрут в количката":"Add Grapefruit to the cart",
"Колко кена Лимон":"How many cans of Lemon",
"Добави Лимон в количката":"Add Lemon to the cart",
"Кора":"Kora",
"Кората":"The peel",
"Шестица":"Six-pack",
"Лайм":"Lime",
"Кисел като шега на чичо ти.":"Sour as your uncle’s jokes.",
"Грейпфрут":"Grapefruit",
"Сладък за секунда, после хваща.":"Sweet for a second, then it bites.",
"Лимон":"Lemon",
"Като от каната на баба, само че студен.":"Like your grandma’s jug, only cold.",
"6 кена за 8,40 €":"6 cans for €8.40",
"Без кората е просто сок.":"No peel, just juice.",
"Стъргаме я.":"We grate it.",
"Ароматът на цитруса е в кората, не в сока. Затова я слагаме вътре.":"Citrus keeps its aroma in the peel, not in the juice. So we put it in.",
"Чакаме една нощ.":"We wait overnight.",
"Кората кисне в сока и му дава маслото си. Есенция не ни трябва.":"The peel soaks in the juice and gives up its oil. We need no essence.",
"Затваряме.":"We seal it.",
"Вода, сок, захар и кора. Това е целият списък.":"Water, juice, sugar and peel. That’s the whole list.",
"Три кори":"Three peels",
"Нареди си шестица":"Build your six-pack",
"Докосни кен и той се обръща на друг вкус.":"Tap a can to turn it into another flavour.",
"Добави за 8,40 €":"Add for €8.40",
"Питат ни за кората":"They ask us about the peel",
"Кората не горчи ли?":"Isn’t the peel bitter?",
"Малко, и това ѝ е хубавото. Стъргаме само цветния слой. Бялото отдолу остава настрана.":"A little, and that’s the good part. We grate only the coloured layer. The white pith stays out.",
"Колко захар има?":"How much sugar is in it?",
"Колкото в домашна лимонада: 6 грама на 100 мл. Затова е лимонада, а не вода.":"As much as in homemade lemonade: 6 grams per 100 ml. That’s why it’s lemonade and not water.",
"Има ли парченца?":"Are there bits in it?",
"Да, ситни. Обърни кена веднъж, преди да го отвориш.":"Yes, tiny ones. Turn the can over once before you open it.",
"Поръчките до обяд тръгват същия ден.":"Orders placed before noon leave the same day.",
"© 2026 Кора":"© 2026 Kora",
"Доставка и връщане: Кора":"Delivery and returns: Kora",
"Сладък за секунда, после хваща. Лимонада с кора, кенове по 330 мл.":"Sweet for a second, then it bites. Lemonade with peel, 330 ml cans.",
"Грейпфрут: Кора":"Grapefruit: Kora",
"С ДДС. Доставката над 30,00 € е безплатна. Завърти кена с пръст, отзад пише какво има вътре.":"VAT included. Delivery is free over €30.00. Turn the can with your finger, the back says what’s inside.",
"Вътре":"Inside",
"Вода, сок от розов грейпфрут 14%, захар, настъргана кора от грейпфрут.":"Water, pink grapefruit juice 14%, sugar, grated grapefruit peel.",
"6 г на 100 мл":"6 g per 100 ml",
"Преди да отвориш":"Before you open it",
"Обърни кена веднъж, кората пада на дъното":"Turn the can over once, the peel settles at the bottom",
"Студена, с лед или без":"Cold, with or without ice",
"Другите две кори":"The other two peels",
"Кисел като шега на чичо ти. Лимонада с кора, кенове по 330 мл.":"Sour as your uncle’s jokes. Lemonade with peel, 330 ml cans.",
"Лайм: Кора":"Lime: Kora",
"Вода, сок от лайм 12%, захар, настъргана кора от лайм.":"Water, lime juice 12%, sugar, grated lime peel.",
"Като от каната на баба, само че студен. Лимонада с кора, кенове по 330 мл.":"Like your grandma’s jug, only cold. Lemonade with peel, 330 ml cans.",
"Лимон: Кора":"Lemon: Kora",
"Вода, сок от лимон 12%, захар, настъргана кора от лимон.":"Water, lemon juice 12%, sugar, grated lemon peel.",
"Поръчка: Кора":"Order: Kora",
"Сложи я да изстине.":"Put it in the fridge.",
"КР":"KR",
"лимонада с кора":"lemonade with peel",
"Кен {}: {}. Смени вкуса":"Can {}: {}. Change the flavour",
"януари":"January",
"февруари":"February",
"март":"March",
"април":"April",
"май":"May",
"юни":"Jun",
"юли":"Jul",
"август":"August",
"септември":"September",
"октомври":"October",
"ноември":"November",
"декември":"December",
"яну":"Jan",
"фев":"Feb",
"мар":"Mar",
"апр":"Apr",
"авг":"Aug",
"сеп":"Sep",
"окт":"Oct",
"ное":"Nov",
"дек":"Dec",
"понеделник":"Monday",
"вторник":"Tuesday",
"сряда":"Wednesday",
"четвъртък":"Thursday",
"петък":"Friday",
"събота":"Saturday",
"неделя":"Sunday",
"пн":"Mon",
"вт":"Tue",
"ср":"Wed",
"чт":"Thu",
"пт":"Fri",
"сб":"Sat",
"нд":"Sun",
"пон":"Mon",
"вто":"Tue",
"сря":"Wed",
"чет":"Thu",
"пет":"Fri",
"съб":"Sat",
"нед":"Sun",
"{} януари":"{} January",
"{} февруари":"{} February",
"{} март":"{} March",
"{} април":"{} April",
"{} май":"{} May",
"{} юни":"{} June",
"{} юли":"{} July",
"{} август":"{} August",
"{} септември":"{} September",
"{} октомври":"{} October",
"{} ноември":"{} November",
"{} декември":"{} December",
"изчерпан":"sold out",
"{} часа и {} мин":"{} hours and {} min",
"1 час и {} мин":"1 hour and {} min",
"Махни {}":"Remove {}",
"няма часове":"no free times",
"Гръб, врат и рамене, {} мин":"Back, neck and shoulders, {} min",
"Демо":"Demo",
", поръчката ти е записана.":", your order is in.",
"кена по 330 мл":"cans, 330 ml each",
"По-малко:":"Fewer:",
"Повече:":"More:"
};
const html = document.documentElement, q = new URLSearchParams(location.search), want = q.get('lang');
const read = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
const write = (v) => { try { localStorage.setItem(KEY, v); return true; } catch { return false; } };
if (want === 'en' || want === 'bg') write(want);
const lang = (want === 'en' || want === 'bg' ? want : read()) === 'en' ? 'en' : 'bg', en = lang === 'en';

function go() {
  const next = en ? 'bg' : 'en', u = new URL(location.href);
  if (write(next)) u.searchParams.delete('lang'); else u.searchParams.set('lang', next);
  if (u.href === location.href || (u.hash && u.pathname + u.search === location.pathname + location.search)) location.reload();
  else location.replace(u.href);
}
// върнат от паметта на браузъра изглед може да е на стария език
addEventListener('pageshow', (e) => { if (e.persisted && read() && read() !== lang) location.reload(); });

/* превод */
const CYR = /[А-Яа-яЁё]/, flat = (s) => s.replace(/[\s\u00a0\u202f]+/g, ' ').trim();
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
let pats = null;
const memo = new Map();
const low = new Map(Object.keys(D).map((k) => [k.toLowerCase(), D[k]]));
const euro = (s) => s.replace(/(\d{1,3}(?:[ \u00a0\u202f]\d{3})+|\d+(?:,\d{3}(?!\d))?)(?:[.,](\d{1,2}))?[ \u00a0\u202f]*€/g, (_, a, b) => '€' + a.replace(/[ \u00a0\u202f]/g, ',') + (b ? '.' + b : '')).replace(/(\d),(\d{1,2})(?!\d)/g, '$1.$2');
function look(s, deep) {
  if (Object.hasOwn(D, s)) return D[s];
  if (!CYR.test(s)) return euro(s);
  const l = low.get(s.toLowerCase());
  if (l) return s === s.toLowerCase() && !/^(January|February|March|April|May|June|July|August|September|October|November|December|(Mon|Tues|Wednes|Thurs|Fri|Satur|Sun)day|BIAB|French)\b/.test(l) && !/^[A-Z][A-Z]/.test(l) ? l[0].toLowerCase() + l.slice(1) : l[0].toUpperCase() + l.slice(1);
  pats ||= Object.keys(D).filter((k) => k.includes('{}')).sort((a, b) => b.length - a.length)
    .map((k) => [new RegExp('^' + k.split('{}').map(esc).join('(.*?)') + '$'), D[k]]);
  if (deep < 4) for (const [re, out] of pats) {
    const m = s.match(re); if (!m) continue;
    const got = m.slice(1).map((c) => (c.trim() ? c.replace(c.trim(), () => look(c.trim(), deep + 1) ?? c.trim()) : c));
    if (got.some((g) => CYR.test(g))) continue;
    let i = 0; return euro(out.replace(/\{\}/g, () => got[i++]));
  }
  // съставен текст: превежда частите между запетаи, точки и тирета
  for (const sep of [/(\. )/, /( · )/, /(: )/, /(, )/, /( [–+×/] )/, /( \()/]) {
    const p = s.split(sep); if (p.length < 3) continue;
    const got = p.map((x, i) => (i % 2 || !x ? x : look(x, deep + 1)));
    if (!got.includes(null)) return got.join('');
  }
  let m = s.match(/^(.*?)([.,:;!?)…]+)$/); if (m && m[1]) { const g = look(m[1], deep + 1); if (g !== null) return g + m[2]; }
  m = s.match(/^([\d.,:–+×%#№ €-]+)(\D.*)$/); if (m && m[2] !== s) { const g = look(m[2].trim(), deep + 1); if (g !== null) return euro(m[1]).trimEnd() + ' ' + g; }
  return null;
}
function tr(s) {
  if (!s || (!CYR.test(s) && !/€|\d,\d{1,2}(?!\d)/.test(s))) return s;
  if (memo.has(s)) return memo.get(s);
  const k = flat(s), r = look(k, 0), lead = s.match(/^\s*/)[0], tail = s.match(/\s*$/)[0];
  const out = r === null ? s : (lead && ' ') + r + (tail && ' ');
  if (memo.size > 4000) memo.clear();
  memo.set(s, out); return out;
}
const ATTR = ['alt', 'aria-label', 'placeholder', 'title', 'aria-valuetext', 'aria-roledescription', 'content', 'label', 'data-label', 'data-n'];
const SKIP = /^(SCRIPT|STYLE|NOSCRIPT)$/;
const wait = new Set();
const unfinished = (n) => { if (document.readyState !== 'loading') return false; for (let x = n; x && x !== html; x = x.parentNode) if (x.nextSibling) return false; return true; };
// останалият български текст (логото) пази българската форма на буквите
function keep(p, v) { if (CYR.test(v) && !p.closest('[lang=bg]')) { p.setAttribute('lang', 'bg'); p.dataset.bgText = 1; } }
function text(n) {
  const p = n.parentNode; if (!p || SKIP.test(p.nodeName) || p.className === 'lang-sw') return;
  if (unfinished(n)) return void wait.add(n);   // текстът още се чете от файла
  const v = n.data, at = AT.find(([s, w]) => w === flat(v) && p.matches(s)), t = at ? at[2] : tr(v); if (t === v) return keep(p, v);
  if (flat(v).toLowerCase() === NAME && p.closest('.logo,.brand,.home,.lg,.tab,.foot-logo,.wordmark')) return keep(p, v);   // логото остава същото
  if (p.nodeName === 'OPTION' && !p.hasAttribute('value')) p.setAttribute('value', flat(v));
  if (p.dataset?.bgText) { delete p.dataset.bgText; p.removeAttribute('lang'); }
  n.data = t;
}
function attrs(e) { for (const a of ATTR) { const v = e.getAttribute?.(a); if (v) { const t = tr(v); if (t !== v) e.setAttribute(a, t); } } }
function walk(n) {
  if (n.nodeType === 3) return text(n);
  if (n.nodeType !== 1 && n.nodeType !== 11) return;
  if (SKIP.test(n.nodeName)) return n.nodeType === 1 && attrs(n);
  attrs(n); if (n.nodeName === 'TEMPLATE') walk(n.content);
  for (let c = n.firstChild; c; c = c.nextSibling) walk(c);
}
if (en) {
  html.lang = 'en';
  const box = HTMLTextAreaElement.prototype, val = Object.getOwnPropertyDescriptor(box, 'value');
  Object.defineProperty(box, 'value', { ...val, set(v) { val.set.call(this, tr(String(v))); } });
  const swap = (l) => (l === undefined || /^bg/i.test(String(l)) ? 'en-GB' : l);
  for (const [C, names] of [[Date, ['toLocaleString', 'toLocaleDateString', 'toLocaleTimeString']], [Number, ['toLocaleString']]])
    for (const k of names) { const f = C.prototype[k]; C.prototype[k] = function (l, o) { return f.call(this, swap(l), o); }; }
  for (const k of ['DateTimeFormat', 'NumberFormat', 'PluralRules']) Intl[k] = new Proxy(Intl[k], { construct: (T, [l, o]) => new T(swap(l), o), apply: (T, _, [l, o]) => T(swap(l), o) });
  // изтеглените файлове (календар, таблица) също са на английски
  const B = window.Blob, cell = (s) => s.split(';').map((c) => tr(c)).join(';');
  const file = (s) => s.replace(/\r?\n[ \t]/g, '').split(/(\r?\n)/).map((l) => { if (!CYR.test(l)) return l; const w = tr(l); if (w !== l) return w; const m = l.match(/^([A-Z-]+(?:;[^:]*)?:)(.*)$/); return m ? m[1] + tr(m[2].replace(/\\([,;])/g, '$1')).replace(/([,;])/g, '\\$1') : cell(l); }).map((l) => (/^[A-Z-]+[:;]/.test(l) ? l.replace(/(.{70})(?=.)/g, '$1\r\n ') : l)).join('');
  window.Blob = new Proxy(B, { construct: (T, [parts, o]) => new T(/calendar|csv/.test(o?.type || '') ? parts.map((x) => (typeof x === 'string' ? file(x) : x)) : parts, o) });
  new MutationObserver((list) => {
    for (const m of list) {
      if (m.type === 'characterData') text(m.target);
      else if (m.type === 'attributes') { const v = m.target.getAttribute(m.attributeName); if (v) { const t = tr(v); if (t !== v) m.target.setAttribute(m.attributeName, t); } }
      else for (const n of m.addedNodes) walk(n);
    }
    if (wait.size) { const w = [...wait]; wait.clear(); w.forEach(text); }
  }).observe(document, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTR });
  document.addEventListener('DOMContentLoaded', () => { wait.clear(); walk(html); });
}

/* бутонът в горната лента */
const css = document.createElement('style');
css.textContent = `:root button.lang-sw.lang-sw{all:unset;box-sizing:border-box;position:relative;flex:none;display:inline-grid;place-items:center;min-width:44px;min-height:44px;padding:0 4px;color:inherit;font:inherit;font-size:14px;font-weight:600;line-height:1;letter-spacing:.02em;text-transform:none;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none}
button.lang-sw.lang-sw::before{content:"";position:absolute;inset:5px 1px;border:1px solid currentColor;border-radius:99px;opacity:.38;transition:opacity .2s}
button.lang-sw.lang-sw:active{transform:scale(.96)}
button.lang-sw.lang-sw:focus-visible{outline:2px solid currentColor;outline-offset:2px;border-radius:99px}
@media (hover:hover) and (pointer:fine){button.lang-sw.lang-sw:hover::before{opacity:1}}
@media (max-width:374px){:root button.lang-sw.lang-sw{min-width:36px;padding:0}button.lang-sw.lang-sw::before{inset:6px 0}button.lang-sw.lang-sw::after{content:"";position:absolute;inset:0 -4px}}
@media (max-width:374px){header.hd{gap:10px}:root button.lang-sw.lang-sw{margin-inline:-4px}}`;
document.head.append(css);
function put() {
  for (const [sel, where] of ANCHORS) for (const a of document.querySelectorAll(sel)) {
    if (a.closest('header,nav')?.querySelector('.lang-sw') || (where === 'prepend' || where === 'append' ? a : a.parentNode).querySelector(':scope > .lang-sw')) continue;
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'lang-sw'; b.textContent = en ? 'БГ' : 'EN'; b.lang = en ? 'bg' : 'en';
    b.setAttribute('aria-label', en ? 'Български' : 'English'); b.onclick = go;
    a[where](b);
  }
}
new MutationObserver(put).observe(document, { subtree: true, childList: true });
document.addEventListener('DOMContentLoaded', put);
})();
