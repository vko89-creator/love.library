/* Любимая библиотека */
const A={b:Array.from({length:22},(_,i)=>`book${String(i+1).padStart(2,"0")}.jpg`)};
const B=[
["451° по Фаренгейту","Рэй Брэдбери","Мир, где книги запрещены и сжигаются, а пожарный начинает сомневаться в своей работе."],
["Учитель","Шарлотта Бронте","Молодой англичанин преподаёт в Брюсселе и учится понимать себя и любовь."],
["Замок. Превращение. Процесс","Франц Кафка","Три главные истории Кафки об одиночестве человека перед непостижимой системой."],
["Граф Монте-Кристо. Том 2","Александр Дюма","Эдмон Дантес возвращается богачом, чтобы вершить месть и справедливость."],
["Два капитана","Вениамин Каверин","Мальчик ищет следы пропавшей полярной экспедиции и не сдаётся."],
["Мастер и Маргарита","Михаил Булгаков","Москва, дьявол со свитой и роман о Понтии Пилате: о любви, трусости и совести."],
["Отверженные","Виктор Гюго","Судьба Жана Вальжана на фоне Франции XIX века, история о милосердии."],
["Тайная история","Донна Тартт","Группа студентов-классиков, одно убийство и его последствия."],
["Ярмарка тщеславия","Уильям Теккерей","Ироничный роман о двух девушках и о том, как общество ценит деньги и статус."],
["Преступление и наказание","Фёдор Достоевский","Бедный студент в Петербурге решается на преступление и платит за него совестью."],
["Тридцатилетняя женщина","Оноре де Бальзак","Роман о женской судьбе, браке и несбывшихся надеждах."],
["Полночь в саду добра и зла","Джон Берендт","Документальный детектив о громком убийстве в американской Саванне."],
["Я за тебя умру","Фрэнсис Скотт Фицджеральд","Рассказы о любви, деньгах и эпохе джаза."],
["Ада, или Радости страсти","Владимир Набоков","Роман о страсти двух героев на выдуманной планете Антитерра."],
["Дон Кихот","Мигель де Сервантес","Рыцарь печального образа и его верный оруженосец отправляются спасать мир."],
["Общество потребления","Жан Бодрийяр","Как вещи и реклама определяют жизнь современного человека."],
["Сонная лощина","Вашингтон Ирвинг","Легенда о всаднике без головы и школьном учителе, встретившем его ночью."],
["Тайна жёлтой комнаты","Гастон Леру","Классический детектив: преступление в запертой комнате и юный репортёр-сыщик."],
["Соперницы","Шарлотта Бронте","Классика Бронте о судьбах двух женщин и их выборе."],
["Кельтские сумерки","Уильям Батлер Йейтс","Ирландские сказания и поверья о феях, духах и деревенских чудесах."],
["Собор Парижской Богоматери","Виктор Гюго","Квазимодо, Эсмеральда и собор в средневековом Париже."],
["Унесённые ветром. Том 2","Маргарет Митчелл","Скарлетт О’Хара и Ретт Батлер в послевоенной Америке."]];
const PL=[
{id:"free",n:"Бесплатная",p:0,l:["10–20 открытых книг"]},
{id:"base",n:"Базовая",p:399,l:["Все книги в онлайн-формате"]},
{id:"gift",n:"Подарочная",p:1299,l:["Все книги онлайн","Одна любимая книга в месяц в печати бесплатно"]},
{id:"prem",n:"Премиум",p:4999,l:["Все книги онлайн","Любые понравившиеся книги в печати бесплатно"]}];
const AU=[[5,"Булгаков","О любви, творческой свободе и трусости, которая страшнее любого злодейства."],
[9,"Достоевский","О том, как идея оправдывает преступление и как совесть возвращает человека к людям."],
[0,"Брэдбери","О мире без книг и о людях, которые хранят их в памяти."],
[6,"Гюго","О справедливости закона и силе милосердия."]];
const MN=["январь","февраль","март","апрель","май","июнь","июль","август","сентябрь","октябрь","ноябрь","декабрь"];
const MS=MN.map(m=>m.slice(0,3));
const $=s=>document.querySelector(s);
const sg=(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}};
const ss=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
let fav=sg("fav",[]),reads=sg("reads2",[]),plan=sg("plan","free"),user=sg("user",null),cur=0,selM=null,selY=null;
const hsh=s=>{let x=5381;for(const c of s)x=(x*33^c.charCodeAt(0))>>>0;return x.toString(36)};
let acct=sg("acct",null),rates=sg("rates",{}),cols=sg("cols",{"Хочу прочитать":[],"Любимое":[],"Классика":[],"На зимние вечера":[]}),lastMem=-1,rate=0;
const MEM=Array.from({length:10},(_,i)=>`meme${String(i+1).padStart(2,"0")}.jpg`);
const now=new Date(),CM=now.getMonth(),CY=now.getFullYear();
const toast=m=>{const t=$("#toast");t.textContent=m;t.style.display="block";clearTimeout(toast.t);toast.t=setTimeout(()=>t.style.display="none",3400)};
function go(h){$("#menu").classList.remove("on");$("#nav").classList.remove("open");if(location.hash!=="#"+h)location.hash=h;else route()}
function route(){const h=location.hash.slice(1),c=h==="catalog";$("#home").hidden=c;$("#catalog").hidden=!c;if(c){renderCat();scrollTo(0,0)}else if(h&&h!=="home"){const e=document.getElementById(h);e&&e.scrollIntoView()}else scrollTo(0,0)}
addEventListener("hashchange",route);
/* charts */
function bars(el,lab,val,sel,key){const m=Math.max(3,...val),w=300/lab.length;let s='<svg viewBox="0 0 300 150" role="img" aria-label="Диаграмма">';
val.forEach((v,i)=>{const h=v/m*90,x=i*w+2,bw=w-4;s+=`<g data-s="${key}${i}" class="${sel===i?"on":""}" tabindex="0" role="button" aria-label="${lab[i]}: ${v}"><rect class="slot" x="${x}" y="10" width="${bw}" height="115" rx="6"/><rect x="${x+bw*.2}" y="${122-h}" width="${bw*.6}" height="${h}" rx="3" fill="#d8b8a0"/><text class="v" x="${x+bw/2}" y="${116-h}" text-anchor="middle">${v||""}</text><text x="${x+bw/2}" y="143" text-anchor="middle">${lab[i]}</text></g>`});
$(el).innerHTML=s+'<line x1="0" x2="300" y1="123" y2="123" stroke="#6a3a2e"/></svg>'}
const inM=r=>r.y===CY&&r.m===CM;
function charts(){const wk=[0,0,0,0,0],yr=Array(12).fill(0);reads.forEach(r=>{if(r.y===CY){yr[r.m]++;if(r.m===CM)wk[r.w]++}});
bars("#chM",["нед 1","нед 2","нед 3","нед 4","нед 5"],wk,selM,"m");bars("#chY",MS,yr,selY,"y")}
function show(k){const t=k[0],i=+k.slice(1);let list,lab;
if(t==="m"){selM=i;list=reads.filter(r=>inM(r)&&r.w===i);lab=`${MN[CM]}, неделя ${i+1}`}else{selY=i;list=reads.filter(r=>r.y===CY&&r.m===i);lab=`${MN[i]} ${CY}`}
charts();$(t==="m"?"#inM":"#inY").innerHTML=list.length?`<b>${lab}:</b> `+list.map(r=>`«${B[r.i][0]}», ${B[r.i][1]}`).join("; "):`<b>${lab}:</b> прочитанных книг нет.`}
document.addEventListener("click",e=>{const g=e.target.closest("[data-s]");if(g)show(g.dataset.s)});
document.addEventListener("keydown",e=>{const g=e.target.closest&&e.target.closest("[data-s]");if(g&&(e.key==="Enter"||e.key===" ")){e.preventDefault();show(g.dataset.s)}});
/* render */
function upd(){$("#favN").textContent=fav.length;$("#planN").textContent=PL.find(p=>p.id===plan).n;
$("#planList").innerHTML=PL.map(p=>`<div class="plan ${p.id===plan?"sel":""}"><h3>${p.n}</h3><div class="pr">${p.p?`<s>${p.p} ₽</s> ${Math.round(p.p*.8)} ₽ в месяц`:"0 ₽"}</div><ul>${p.l.map(x=>`<li>${x}</li>`).join("")}</ul><button class="btn sm" data-p="${p.id}">${p.id===plan?"Выбрано":(p.p?"Оформить подписку":"Выбрать")}</button></div>`).join("");
$("#regBtn").hidden=!!user;$("#mReg").hidden=!!user;$("#mOut").hidden=!user;$("#hello").textContent=user?`Здравствуйте, ${user.name}`:"Мой аккаунт";charts()}
function openBook(i){cur=i;const b=B[i];$("#mi").src=A.b[i];$("#mt").textContent=b[0];$("#ma").textContent=b[1];$("#md").textContent=b[2];myR();$("#bFav").textContent=fav.includes(i)?"Убрать из избранного":"В избранное";$("#modal").classList.add("on")}
function renderCat(){const q=$("#q").value.toLowerCase(),f=$("#onlyFav").checked;const r=B.map((b,i)=>i).filter(i=>(!f||fav.includes(i))&&(!$("#colSel").value||(cols[$("#colSel").value]||[]).includes(i))&&(B[i][0]+B[i][1]).toLowerCase().includes(q));
$("#cnt").textContent=`Показано ${r.length} из ${B.length} книг подборки. Всего в библиотеке более 100 000 книг.`;
$("#list").innerHTML=r.map(i=>`<button class="row" data-i="${i}"><img src="${A.b[i]}" alt=""><div><b>${B[i][0]}</b><span>${B[i][1]}</span></div><span>›</span></button>`).join("")||"<p>Ничего не найдено. Измените запрос.</p>"}
function canOrder(i){const r=reads.find(x=>x.i===i);if(!r)return"Сначала прочитайте книгу: непрочитанные книги заказать нельзя";
if(!inM(r)&&reads.some(inM))return"Эту книгу вы прочитали в прошлом месяце, а в этом уже есть прочитанные. Заказать её нельзя";
return plan==="gift"||plan==="prem"?"Печатное издание заказано бесплатно, мерч в подарок":"Печатное издание входит в подписки «Подарочная» и «Премиум»"}
/* events */
document.addEventListener("click",e=>{const t=e.target,r=t.closest(".row"),g=t.closest("[data-go]"),a=t.closest("[data-act]");
if(r)openBook(+r.dataset.i);
if(g){e.preventDefault();go(g.dataset.go)}
if(a){const k=a.dataset.act;$("#menu").classList.remove("on");if(k==="reg")openReg("login");if(k==="fav"){$("#onlyFav").checked=true;go("catalog");renderCat()}if(k==="out"){user=null;ss("user",null);upd();toast("Вы вышли из аккаунта")}}
if(t.dataset.p)choose(t.dataset.p);
if(!t.closest(".acc"))$("#menu").classList.remove("on");
if(!t.closest("nav")&&!t.closest("#burger"))$("#nav").classList.remove("open");
if(t.classList.contains("modal")||t.id==="bX"||t.id==="rx"||"close" in t.dataset)document.querySelectorAll(".modal").forEach(m=>m.classList.remove("on"))});
$("#avBtn").onclick=()=>{const m=$("#menu");m.classList.toggle("on");$("#avBtn").setAttribute("aria-expanded",m.classList.contains("on"))};
$("#burger").onclick=()=>{const n=$("#nav");n.classList.toggle("open");$("#burger").setAttribute("aria-expanded",n.classList.contains("open"))};
$("#nav").onclick=e=>{if(e.target.tagName==="A")$("#nav").classList.remove("open")};
$("#regBtn").onclick=()=>openReg("login");
$("#bFav").onclick=()=>{fav=fav.includes(cur)?fav.filter(x=>x!==cur):[...fav,cur];ss("fav",fav);$("#bFav").textContent=fav.includes(cur)?"Убрать из избранного":"В избранное";upd();renderCat()};
$("#bRead").onclick=()=>{if(!reads.some(r=>r.i===cur)){reads.push({i:cur,y:CY,m:CM,w:Math.min(4,Math.floor((new Date().getDate()-1)/7))});ss("reads2",reads);upd()}showRead(cur)};
$("#bOrd").onclick=()=>toast(canOrder(cur));
$("#q").oninput=renderCat;$("#onlyFav").onchange=renderCat;
$("#collage").onclick=()=>go("catalog");$("#collage").onkeydown=e=>{if(e.key==="Enter")go("catalog")};
/* validation */
const NAME=v=>{v=v.trim();return v.length<3?"Имя должно быть длиннее двух символов":!/^[A-Za-zА-Яа-яЁё][A-Za-zА-Яа-яЁё\s'’-]*$/.test(v)?"Имя может содержать только буквы":""};
const PHONE=v=>{let d=v.replace(/\D/g,"");if(d.length===11&&(d[0]==="7"||d[0]==="8"))d=d.slice(1);return d.length===10&&d[0]==="9"&&!/(\d)\1{6,}/.test(d)?"":"Введите настоящий российский номер: +7 (9XX) XXX-XX-XX"};
const MAIL=v=>/^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(v.trim())?"":"Введите корректный e-mail";
const MIN=(n,m)=>v=>v.trim().length<n?m:"";
function chk(id,fn){const el=$("#"+id),m=fn(el.value);el.setAttribute("aria-invalid",!!m);const s=el.closest("label").querySelector(".err");s.textContent=m;return!m}
function mask(el){el.addEventListener("input",()=>{let d=el.value.replace(/\D/g,"");if(d[0]==="7"||d[0]==="8")d=d.slice(1);d=d.slice(0,10);let s="+7";if(d.length)s+=" ("+d.slice(0,3);if(d.length>=3)s+=")";if(d.length>3)s+=" "+d.slice(3,6);if(d.length>6)s+="-"+d.slice(6,8);if(d.length>8)s+="-"+d.slice(8,10);el.value=d.length?s:""})}
mask($("#pc"));mask($("#rp"));
[["pn",NAME],["pc",PHONE],["pb",MIN(2,"Введите название книги")],["pa",v=>NAME(v)?"Введите имя автора (минимум 3 буквы)":""],["rn",NAME],["rp",PHONE],["re",MAIL]].forEach(([id,fn])=>$("#"+id).addEventListener("blur",()=>chk(id,fn)));
$("#pf").onsubmit=e=>{e.preventDefault();const ok=[chk("pn",NAME),chk("pc",PHONE),chk("pb",MIN(2,"Введите название книги")),chk("pa",v=>NAME(v)?"Введите имя автора (минимум 3 буквы)":"")].every(Boolean);
if(!ok)return toast("Проверьте выделенные поля");toast("Спасибо! Заявка принята, мы свяжемся с вами");$("#pf").reset()};
const PW=v=>v.length<8?"Пароль должен быть не короче 8 символов":!/[A-Za-zА-Яа-я]/.test(v)||!/\d/.test(v)?"Нужны буквы и цифры":"";
$("#eye").onclick=()=>{const p=$("#rw");p.type=p.type==="password"?"text":"password"};
$("#rf").onsubmit=e=>{e.preventDefault();
const r=[chk("rn",NAME),chk("rp",PHONE),chk("re",MAIL),chk("rw",PW),chk("rw2",v=>v!==$("#rw").value?"Пароли не совпадают":"")];
const c=$("#rc").checked;$("#rce").textContent=c?"":"Нужно согласие, чтобы продолжить";
if(!r.every(Boolean)||!c)return;
user={name:$("#rn").value.trim().split(/\s+/)[0],phone:$("#rp").value,email:$("#re").value.trim()};ss("user",user);acct={name:user.name,phone:user.phone,email:user.email.toLowerCase(),h:hsh($("#rw").value)};ss("acct",acct);
$("#regM").classList.remove("on");$("#rf").reset();upd();toast(`Добро пожаловать, ${user.name}! Аккаунт создан`);if(pend)openPay()};
/* init */
$("#collage").innerHTML=[5,0,6,9,3,21,7,17].map(i=>`<img src="${A.b[i]}" alt="${B[i][0]}">`).join("");
$("#authBox").innerHTML=AU.map(([i,a,t])=>`<div class="q"><b>${a}</b>«${B[i][0]}»: ${t}</div>`).join("");
["good things take time","vintage soul","old but gold","collect beautiful moments","take it easy","you got this","to new beginnings","more self love","a kinder, brighter you","good ideas take time"].forEach((t,i)=>{const s=document.createElement("span");s.textContent=t;s.style.cssText=`left:${(i*37+8)%86}%;top:${(i*23+6)%92}%;transform:rotate(${(i%5-2)*4}deg)`;$("#words").appendChild(s)});
const end=new Date("2027-01-10T23:59:59");function tick(){let d=Math.max(0,end-new Date())/1e3|0;const v=[d/86400|0,d%86400/3600|0,d%3600/60|0,d%60],l=["дн","ч","мин","сек"];$("#cd").innerHTML=v.map((x,i)=>`<div><b>${String(x).padStart(2,"0")}</b>${l[i]}</div>`).join("")}
tick();setInterval(tick,1000);
const au=new Audio("welcome.mp3");
$("#disc").onclick=()=>{const d=$("#disc");if(d.classList.contains("on")){au.pause();d.classList.remove("on");$("#plTxt").textContent="Пауза"}else au.play().then(()=>{d.classList.add("on");$("#plTxt").textContent="Играет плейлист для чтения"}).catch(()=>$("#plTxt").textContent="Аудио сейчас недоступно, попробуйте позже")};
au.ontimeupdate=()=>$("#pg").style.width=(au.currentTime/(au.duration||1)*100)+"%";
au.onended=()=>{$("#disc").classList.remove("on");$("#plTxt").textContent="Нажмите на диск, чтобы включить снова"};
upd();

/* оформление подписки */
let pend=sg("pending",null);
const price=p=>Math.round(p.p*.8);
function choose(id){if(id===plan)return toast("Эта подписка у вас уже выбрана");const p=PL.find(x=>x.id===id);
if(!p.p){plan=id;ss("plan",id);upd();return toast("Выбрана бесплатная подписка")}pend=id;ss("pending",id);if(user)openPay();else openReg("reg",true)}
function renderCk(){const p=PL.find(x=>x.id===pend);if(!p){go("home");return}
$("#ckSum").innerHTML=`<h3>${p.n}</h3><div class="pr"><s>${p.p} ₽</s> ${price(p)} ₽ в месяц</div><ul>${p.l.map(x=>`<li>${x}</li>`).join("")}</ul><p class="note">Скидка −20% по новогодней акции. К оплате сегодня: <b>${price(p)} ₽</b></p>`;
$("#payBtn").textContent=`Оплатить ${price(p)} ₽`;
if(user){if(!$("#cn").value)$("#cn").value=user.name;if(!$("#cp").value)$("#cp").value=user.phone;if(!$("#ce").value)$("#ce").value=user.email}}
mask($("#cp"));
$("#cc").addEventListener("input",e=>{const d=e.target.value.replace(/\D/g,"").slice(0,16);e.target.value=d.replace(/(.{4})/g,"$1 ").trim()});
$("#cx").addEventListener("input",e=>{let d=e.target.value.replace(/\D/g,"").slice(0,4);e.target.value=d.length>2?d.slice(0,2)+"/"+d.slice(2):d});
$("#cv").addEventListener("input",e=>e.target.value=e.target.value.replace(/\D/g,"").slice(0,3));
const luhn=d=>{let s=0;[...d].reverse().forEach((x,i)=>{x=+x;if(i%2){x*=2;if(x>9)x-=9}s+=x});return s%10===0};
const CARD=v=>{const d=v.replace(/\D/g,"");return d.length===16&&luhn(d)?"":"Введите действительный номер карты (16 цифр)"};
const EXP=v=>{const m=/^(\d\d)\/(\d\d)$/.exec(v);if(!m)return"Формат ММ/ГГ";if(+m[1]<1||+m[1]>12)return"Неверный месяц";return new Date(2000+ +m[2],+m[1],1)<=new Date()?"Срок действия карты истёк":""};
const CVC=v=>/^\d{3}$/.test(v)?"":"3 цифры с обратной стороны карты";
[["cn",NAME],["cp",PHONE],["ce",MAIL],["cc",CARD],["cx",EXP],["cv",CVC]].forEach(([id,fn])=>$("#"+id).addEventListener("blur",()=>chk(id,fn)));
$("#cf").onsubmit=e=>{e.preventDefault();const r=[chk("cn",NAME),chk("cp",PHONE),chk("ce",MAIL),chk("cc",CARD),chk("cx",EXP),chk("cv",CVC)].every(Boolean);
const c=$("#ck").checked;$("#cke").textContent=c?"":"Нужно согласие, чтобы продолжить";if(!r||!c)return;
const p=PL.find(x=>x.id===pend);plan=pend;ss("plan",plan);pend=null;ss("pending",null);$("#cf").reset();upd();$("#payM").classList.remove("on");toast(`Подписка «${p.n}» оформлена (демо-оплата). Приятного чтения!`)};

/* вход / регистрация */
function openReg(tab,note){tab=tab==="login"?"login":"reg";$("#rf").hidden=tab!=="reg";$("#lf").hidden=tab!=="login";$("#tReg").classList.toggle("on",tab==="reg");$("#tLog").classList.toggle("on",tab==="login");$("#rt").textContent=tab==="reg"?"Регистрация":"Вход";$("#rNote").hidden=!note;$("#regM").classList.add("on");$(tab==="reg"?"#rn":"#li").focus()}
$("#tReg").onclick=()=>openReg("reg",!$("#rNote").hidden);$("#tLog").onclick=()=>openReg("login",!$("#rNote").hidden);
document.addEventListener("click",e=>{const a=e.target.closest("[data-tab]");if(a){e.preventDefault();openReg(a.dataset.tab,!$("#rNote").hidden)}});
$("#lf").onsubmit=e=>{e.preventDefault();const v=$("#li").value.trim(),w=$("#lw").value;const ei=$("#li"),ew=$("#lw");
const se=(el,m)=>{el.setAttribute("aria-invalid",!!m);el.closest("label").querySelector(".err").textContent=m;return!m};
let ok=se(ei,v?"":"Введите e-mail или телефон");ok=se(ew,w?"":"Введите пароль")&&ok;if(!ok)return;
if(!acct)return se(ei,"Аккаунт не найден. Сначала зарегистрируйтесь");
const dg=v.replace(/\D/g,"").slice(-10),mine=v.toLowerCase()===acct.email||(dg.length===10&&dg===acct.phone.replace(/\D/g,"").slice(-10));
if(!mine)return se(ei,"Аккаунт с такими данными не найден");
if(hsh(w)!==acct.h)return se(ew,"Неверный пароль");
user={name:acct.name,phone:acct.phone,email:acct.email};ss("user",user);$("#regM").classList.remove("on");$("#lf").reset();upd();toast(`С возвращением, ${user.name}!`);if(pend)openPay()};
/* оплата в окне */
function openPay(){renderCk();$("#payM").classList.add("on")}
/* читать: окно с мемом */
function showRead(i){let k;do{k=Math.floor(Math.random()*MEM.length)}while(k===lastMem&&MEM.length>1);lastMem=k;$("#rdI").src=MEM[k];$("#rdB").textContent=`«${B[i][0]}»: книга добавлена в вашу статистику`;$("#modal").classList.remove("on");$("#readM").classList.add("on")}
/* оценка */
const stars=n=>"★".repeat(n)+"☆".repeat(5-n);
function myR(){const r=rates[cur];$("#myRate").textContent=r?`Ваша оценка: ${stars(r.s)}`:""}
function paint(n){document.querySelectorAll("#stars button").forEach((b,i)=>b.classList.toggle("on",i<n))}
$("#stars").innerHTML=[1,2,3,4,5].map(n=>`<button type="button" data-st="${n}" aria-label="${n} из 5">★</button>`).join("");
$("#stars").onclick=e=>{const b=e.target.closest("[data-st]");if(b){rate=+b.dataset.st;paint(rate);$("#rtE").textContent=""}};
$("#bRate").onclick=()=>{const r=rates[cur];rate=r?r.s:0;paint(rate);$("#rv").value=r?r.t:"";$("#rvc").textContent=`${$("#rv").value.length} / 500`;$("#rtE").textContent="";$("#rtB").textContent=`«${B[cur][0]}», ${B[cur][1]}`;$("#modal").classList.remove("on");$("#rateM").classList.add("on")};
$("#rv").oninput=()=>$("#rvc").textContent=`${$("#rv").value.length} / 500`;
$("#rtOk").onclick=()=>{if(!rate)return $("#rtE").textContent="Поставьте оценку: нажмите на звёзды";rates[cur]={s:rate,t:$("#rv").value.slice(0,500)};ss("rates",rates);$("#rateM").classList.remove("on");toast("Спасибо за оценку и отзыв!")};
/* подборки */
function fillSel(){const s=$("#colSel"),v=s.value;s.innerHTML='<option value="">Все книги</option>'+Object.keys(cols).map(n=>`<option>${n.replace(/</g,"&lt;")}</option>`).join("");s.value=cols[v]?v:""}
function drawCols(){$("#colList").innerHTML=Object.keys(cols).map((n,i)=>`<label><input type="checkbox" data-c="${i}" ${cols[n].includes(cur)?"checked":""}>${n.replace(/</g,"&lt;")}</label>`).join("")}
$("#bCol").onclick=()=>{$("#cB").textContent=`«${B[cur][0]}»: выберите подборки`;$("#cE").textContent="";drawCols();$("#modal").classList.remove("on");$("#colM").classList.add("on")};
$("#colNew").onclick=()=>{const n=$("#newCol").value.trim();const m=n.length<2?"Название подборки: минимум 2 символа":cols[n]?"Такая подборка уже есть":"";$("#cE").textContent=m;if(m)return;const keep=[...document.querySelectorAll("#colList input")].filter(x=>x.checked).map(x=>Object.keys(cols)[+x.dataset.c]);cols[n]=[];drawCols();document.querySelectorAll("#colList input").forEach(x=>{if(keep.includes(Object.keys(cols)[+x.dataset.c]))x.checked=true});$("#newCol").value=""};
$("#colOk").onclick=()=>{const ks=Object.keys(cols);document.querySelectorAll("#colList input").forEach(x=>{const n=ks[+x.dataset.c];cols[n]=cols[n].filter(v=>v!==cur);if(x.checked)cols[n].push(cur)});ss("cols",cols);fillSel();renderCat();$("#colM").classList.remove("on");toast("Подборки обновлены")};
$("#colSel").onchange=renderCat;fillSel();
/* цитата дня */
const QS=["Хорошая книга — как тёплый плед: открыл и сразу стало уютнее.","Ещё одна глава — и честное слово, спать.","Лучшее место на свете — уголок дивана с книгой и чаем.","Каждая новая книга — маленькая дверь в другой мир.","Страницы пахнут уютом, а вечер становится добрее.","Книги не торопят: они спокойно ждут на полке, когда ты будешь готов.","Читать — значит дружить с самим собой.","Пусть сегодня будет хотя бы одна страница, которая тебя обнимет.","Закладка знает, где ты остановился, и никогда не осуждает.","Утро становится лучше, если в нём есть чашка кофе и глава из любимой книги.","Дождь за окном — отличный повод открыть новую историю.","Любимая книга — это друг, который всегда рад тебя видеть.","Маленькие радости: свежая книга, мягкий свет и тишина.","Не бойся читать медленно: хорошие истории не убегают.","Сегодняшний день пахнет новыми страницами.","В каждой книге прячется кусочек тепла для тебя.","Пусть тебе сегодня попадётся строчка, которая обрадует сердце.","Книжная полка — самая красивая картина в доме.","Если день был трудным, у тебя есть история, куда можно спрятаться.","Каждый читатель немного волшебник: он оживляет буквы.","Пожелание дня: меньше суеты, больше хороших глав.","Тёплый свет лампы и любимая книга — вот и весь рецепт уюта.","Старые книги хранят тепло рук, которые их листали.","Ты уже молодец, что нашёл время для чтения.","Пусть в твоей стопке «к прочтению» всегда будет что-то особенное.","Сказка на ночь нужна не только детям.","Книга — это маленький отпуск, который помещается в сумку.","Читай то, что радует: у каждой души свой любимый жанр.","Зимний вечер, какао и новая глава: что может быть лучше?","Страница за страницей — и вот ты уже в другом городе, веке и настроении.","Пусть сегодняшний день будет добрым, как финал любимой сказки.","Бережно загнутый уголок страницы — признак настоящей любви к книге.","Хорошие слова согревают лучше шарфа.","Сегодня можно ничего не успеть, кроме одной хорошей книги.","Каждая прочитанная книга делает тебя немного добрее и мудрее.","Пусть тебе сегодня улыбнутся и люди, и страницы.","Любимая книга всегда открывается на самом нужном месте.","Нет ничего уютнее, чем читать, когда рядом мурлычет кот.","Маленький ритуал: одна глава перед сном и спокойные мысли.","Всё лучшее начинается с первой страницы."];
const dn=Math.round((new Date(now.getFullYear(),now.getMonth(),now.getDate())-new Date(2026,0,1))/864e5);
$("#qt").textContent="«"+QS[((dn%QS.length)+QS.length)%QS.length]+"»";$("#qdate").textContent=now.toLocaleDateString("ru-RU",{day:"numeric",month:"long"});
route();
