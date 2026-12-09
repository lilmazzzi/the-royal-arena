/* ✦ ساخته‌شده توسط مازیار ✦ */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const ls=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}};
const sv=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const fa=n=>String(n).replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d]);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const sh=a=>[...a].sort(()=>Math.random()-.5);
const rq=()=>Q[Math.random()*Q.length|0];
const av=(id,t)=>`<div class="av" data-id="${id}">${t[0]}</div>`;
const pg=document.body.dataset.page,app=$('#app'),P={};
const NAV=[['dashboard','داشبورد'],['arena','میدان نبرد'],['clans','نبرد خانواده‌ها'],['archive','دانشنامه'],['fame','تالار افتخار'],['tree','درخت خاندان'],['gallery','گالری'],['quotes','دیوار جمله‌ها'],['guide','راهنمای تصاویر'],['creator','خالق قلمرو']];
const open=['index','login'].includes(pg);
if(!open&&!localStorage.getItem('fa_user'))location.replace('login.html');

function type(el,t,sp=45){clearInterval(el._k);el.textContent='';let i=0;el._k=setInterval(()=>{el.textContent+=t[i++];if(i>=t.length)clearInterval(el._k)},sp)}
function loadImgs(r=document){$$('.av[data-id]',r).forEach(e=>{if(e.dataset.d)return;e.dataset.d=1;let i=0;const t=()=>{if(i>=X.length)return;const im=new Image();im.onload=()=>{e.style.backgroundImage=`url("${im.src}")`;e.classList.add('ph')};im.onerror=()=>{i++;t()};im.src=`images/${e.dataset.id}.${X[i]}`};t()})}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1});
function rv(){$$('.rv:not(.in)').forEach((e,i)=>{e.style.transitionDelay=(i%8)*70+'ms';io.observe(e)})}

/* ---------- shell & effects ---------- */
if(!open)document.body.insertAdjacentHTML('afterbegin',`<nav><b class="gold sf">MAZIAR ✦</b><span class="usr">♛ ${esc(localStorage.getItem('fa_user')||'')}</span>${NAV.map(n=>`<a href="${n[0]}.html" class="${n[0]==pg?'on':''}">${n[1]}</a>`).join('')}<a href="login.html" onclick="localStorage.removeItem('fa_user')">خروج</a></nav>`);
document.body.insertAdjacentHTML('beforeend','<canvas id="fx"></canvas><div class="seal">✦ ساخته‌شده توسط مازیار</div><div class="cur"></div>');
const cv=$('#fx'),cx=cv.getContext('2d');let ps=[],bu=[];
const rs=()=>{cv.width=innerWidth;cv.height=innerHeight};rs();addEventListener('resize',rs);
for(let i=0;i<70;i++)ps.push({x:Math.random()*cv.width,y:Math.random()*cv.height,r:Math.random()*1.8+.4,v:Math.random()*.4+.1,a:Math.random()*6});
(function lp(){cx.clearRect(0,0,cv.width,cv.height);
ps.forEach(p=>{p.y-=p.v;p.a+=.02;if(p.y<-5){p.y=cv.height+5;p.x=Math.random()*cv.width}cx.globalAlpha=.25+.35*Math.abs(Math.sin(p.a));cx.fillStyle='#e8c75a';cx.beginPath();cx.arc(p.x,p.y,p.r,0,7);cx.fill()});
bu=bu.filter(b=>b.l>0);bu.forEach(b=>{b.x+=b.vx;b.y+=b.vy;b.vy+=.12;b.l--;cx.globalAlpha=Math.min(1,b.l/40);cx.fillStyle=b.c;cx.fillRect(b.x,b.y,4,7)});
requestAnimationFrame(lp)})();
const gold=()=>{for(let i=0;i<180;i++)bu.push({x:cv.width/2,y:cv.height/3,vx:(Math.random()-.5)*14,vy:Math.random()*-12,l:60+Math.random()*50,c:['#d4af37','#f6e27a','#fff3b0'][i%3]})};
if(matchMedia('(hover:hover)').matches){const c=$('.cur');addEventListener('pointermove',e=>{c.style.transform=`translate(${e.clientX-7}px,${e.clientY-7}px)`})}else $('.cur').remove();
document.addEventListener('click',e=>{const a=e.target.closest('a[href$=".html"]');if(a&&!a.onclick){e.preventDefault();document.body.classList.add('out');setTimeout(()=>location.href=a.href,300)}});

/* ---------- pages ---------- */
P.index=()=>{app.innerHTML=`<section class="ctr"><div><div class="mono rv">M</div><h1 class="gold big sf">کاخ خاندان</h1><p class="sf eng">THE ROYAL ARENA</p><p id="ty" class="quote"></p><a class="btn" href="login.html">ورود به کاخ</a><p class="by">ساخته‌شده توسط مازیار</p></div></section>`;const t=()=>type($('#ty'),rq());t();setInterval(t,6500)};

P.login=()=>{const gt=u=>{const g=document.createElement('div');g.className='soft';g.innerHTML='<b class="gold sf"></b>';g.lastChild.textContent='خوش آمدی، '+u;document.body.append(g);requestAnimationFrame(()=>requestAnimationFrame(()=>g.classList.add('on')));setTimeout(()=>g.classList.add('out'),2600);setTimeout(()=>location.href='dashboard.html',3600)};app.innerHTML=`<section class="ctr"><div class="lw"><div class="wl"><svg class="stk" viewBox="0 0 200 200"><defs><linearGradient id="gg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6e27a"/><stop offset=".5" stop-color="#d4af37"/><stop offset="1" stop-color="#8a6a1f"/></linearGradient><path id="cp" d="M100,100 m-72,0 a72,72 0 1,1 144,0 a72,72 0 1,1 -144,0"/></defs><circle cx="100" cy="100" r="96" fill="url(#gg)"/><circle cx="100" cy="100" r="88" fill="none" stroke="#050505" stroke-width="2"/><circle cx="100" cy="100" r="56" fill="#050505"/><g class="rt"><text font-size="13" font-weight="700" fill="#050505" letter-spacing="2"><textPath href="#cp">THE ROYAL ARENA ✦ THE ROYAL ARENA ✦ </textPath></text></g><text x="100" y="120" text-anchor="middle" font-size="54" fill="url(#gg)">♛</text></svg><h1 class="gold sf wt">WELCOME TO THE ROYAL ARENA</h1></div><div class="card lg"><div class="mono">M</div><h2 class="gold sf">ورود به قلمرو</h2><p class="sub">هر نام کاربری و رمزی، کلید این دروازه است.</p><input id="u" placeholder="نام کاربری" autocomplete="off"><input id="p" type="password" placeholder="رمز عبور"><button class="btn" id="go">ورود</button><p id="msg" class="msg"></p><p class="by">ساخته‌شده توسط مازیار</p></div></div></section>`;
const go=()=>{const u=$('#u').value.trim(),p=$('#p').value,m=$('#msg');if(!u||!p){m.textContent='نام کاربری و رمز عبور را وارد کن.';return}
localStorage.setItem('fa_user',u);$('#go').disabled=true;const ms=['در حال تأیید هویت…','بررسی نام در دفتر خاندان…','دروازه در حال گشوده شدن…'];let i=0;
const t=setInterval(()=>{if(i<ms.length){m.textContent=ms[i++];return}clearInterval(t);gt(u)},900)};
$('#go').onclick=go;$('#p').onkeydown=e=>{if(e.key=='Enter')go()};const su=localStorage.getItem('fa_user');document.body.insertAdjacentHTML('beforeend','<div class="crt"><i></i><i></i></div>');setTimeout(()=>$('.crt').classList.add('open'),400);setTimeout(()=>$('.crt').remove(),3200);if(su){$('#msg').textContent='خوش آمدی دوباره…';setTimeout(()=>gt(su),3200)}};

P.dashboard=()=>{const sum=o=>Object.values(o).reduce((a,b)=>a+b,0);
app.innerHTML=`<h2 class="t gold sf">به قلمرو خودت خوش آمدی، ${esc(localStorage.getItem('fa_user'))}</h2><p class="sub">${rq()}</p><div class="grid st">${[['♟',M.length,'عضو خاندان'],['⚔',sum(ls('fa_w',{})),'پیروزی در دوئل‌ها'],['♛',sum(ls('fa_c',{})),'تاج‌های ثبت‌شده'],['✦',Object.keys(F).length,'خانواده']].map(s=>`<div class="card rv"><span class="ic">${s[0]}</span><b class="num" data-n="${s[1]}">۰</b><p>${s[2]}</p></div>`).join('')}</div><div class="card rv cta"><h3 class="sf gold">نبرد بعدی، داستان توست.</h3><p>اعضا را یکی‌یکی کنار بزن و قهرمان خاندان را انتخاب کن.</p><a class="btn" href="arena.html">شروع نبرد</a> <a class="btn ghost" href="clans.html">نبرد خانواده‌ها</a></div>`;
$$('.num').forEach(e=>{const n=+e.dataset.n;let i=0;const k=setInterval(()=>{i=Math.min(n,i+Math.ceil(n/30));e.textContent=fa(i);if(i>=n)clearInterval(k)},35)})};

function run(t,s,L,kw,kc){app.innerHTML=`<h2 class="t gold sf">${t}</h2><p class="sub">${s}</p><div id="stage"></div>`;const st=$('#stage');let pool=sh(L),nx=[],r=1;
const card=x=>`<div class="pick card" data-id="${x.id}">${av(x.id,x.n)}<h3>${x.n}</h3><p>${x.s}</p></div>`;
const step=()=>{if(!pool.length){if(nx.length==1)return fin(nx[0]);pool=sh(nx);nx=[];r++}
if(pool.length==1){nx.push(pool.pop());return step()}
const a=pool.shift(),b=pool.shift();let lk=0;
st.innerHTML=`<p class="rd">دور ${fa(r)} · ${fa(pool.length+nx.length+2)} نفر در میدان</p><div class="duel">${card(a)}<span class="vs sf">VS</span>${card(b)}</div>`;loadImgs(st);
$$('.pick',st).forEach((e,i)=>e.onclick=()=>{if(lk)return;lk=1;const w=i?b:a;e.classList.add('win');$$('.pick',st)[1-i].classList.add('lose');const W=ls(kw,{});W[w.id]=(W[w.id]||0)+1;sv(kw,W);setTimeout(()=>{nx.push(w);step()},800)})};
const fin=x=>{const C=ls(kc,{});C[x.id]=(C[x.id]||0)+1;sv(kc,C);st.innerHTML=`<div class="champ"><p class="sf eng">THE CHAMPION</p><div class="crown">♛</div>${card(x)}<h2 class="gold sf">قهرمان نهایی قلمرو</h2><p class="quote">${rq()}</p><button class="btn" id="re">شروع دوباره</button></div>`;loadImgs(st);gold();$('#re').onclick=()=>run(t,s,L,kw,kc)};
step()}
P.arena=()=>run('میدان نبرد','یکی را انتخاب کن؛ دیگری از قلمرو حذف می‌شود.',M.map(m=>({id:m[0],n:m[1],s:m[3]})),'fa_w','fa_c');
P.clans=()=>run('نبرد خانواده‌ها','پنج خاندان، یک تاج. کدام را برمی‌گزینی؟',Object.keys(F).map(f=>({id:'clan-'+f,n:F[f],s:fa(M.filter(m=>m[2]==f).length)+' عضو'})),'fa_cw','fa_cc');

P.archive=()=>{app.innerHTML=`<h2 class="t gold sf">دانشنامه خاندان</h2><p class="sub">پرونده‌ی تمام اعضای قلمرو. روی هر کارت بزن.</p><div class="bar"><input id="q" placeholder="جستجوی نام…"><div class="chips">${['all',...Object.keys(F)].map(f=>`<button class="chip ${f=='all'?'on':''}" data-f="${f}">${f=='all'?'همه':F[f]}</button>`).join('')}</div></div><div class="grid" id="g"></div>`;let f='all',q='';
const dr=()=>{$('#g').innerHTML=M.filter(m=>(f=='all'||m[2]==f)&&m[1].includes(q)).map(m=>`<div class="fl rv"><div><div class="s card">${av(m[0],m[1])}<h3>${m[1]}</h3><p>${F[m[2]]}</p></div><div class="s b card"><h3 class="gold sf">${m[3]}</h3><p>خاندان ${F[m[2]]}</p><p class="qt">${rq()}</p></div></div></div>`).join('')||'<p class="sub">کسی پیدا نشد.</p>';$$('.fl').forEach(e=>e.onclick=()=>e.classList.toggle('f'));loadImgs();rv()};
$('#q').oninput=e=>{q=e.target.value.trim();dr()};$$('.chip').forEach(c=>c.onclick=()=>{$$('.chip').forEach(x=>x.classList.remove('on'));c.classList.add('on');f=c.dataset.f;dr()});dr()};

P.fame=()=>{const rank=(kc,kw,L)=>{const c=ls(kc,{}),w=ls(kw,{});return L.map(x=>({...x,c:c[x.id]||0,w:w[x.id]||0})).filter(x=>x.c||x.w).sort((a,b)=>b.c-a.c||b.w-a.w)};
const blk=(h,r)=>`<h3 class="sf gold sec">${h}</h3>`+(r.length?`<div class="pod">${[1,0,2].map(i=>r[i]?`<div class="pd p${i+1} rv">${av(r[i].id,r[i].n)}<b>${r[i].n}</b><span>♛ ${fa(r[i].c)} · ⚔ ${fa(r[i].w)}</span><i>${fa(i+1)}</i></div>`:'').join('')}</div>`+r.slice(3).map((x,i)=>`<div class="row card rv"><b>${fa(i+4)}</b><span>${x.n}</span><em>♛ ${fa(x.c)} · ⚔ ${fa(x.w)}</em></div>`).join(''):'<p class="sub">هنوز نبردی ثبت نشده؛ به میدان برو.</p>');
app.innerHTML=`<h2 class="t gold sf">تالار افتخار</h2><p class="sub">قهرمانانی که نامشان در تاریخ خاندان ثبت شده است.</p>`+blk('اعضا',rank('fa_c','fa_w',M.map(m=>({id:m[0],n:m[1]}))))+blk('خانواده‌ها',rank('fa_cc','fa_cw',Object.keys(F).map(f=>({id:'clan-'+f,n:F[f]}))))};

P.tree=()=>{app.innerHTML=`<h2 class="t gold sf">درخت خاندان</h2><p class="sub">پنج شاخه، یک ریشه. روی هر نفر بزن تا پرونده‌اش باز شود.</p><div class="root card sf gold">✦ خاندان ✦</div><div class="tr">${Object.keys(F).map(f=>`<div class="fm rv"><h3 class="sf gold">${F[f]}</h3>${M.filter(m=>m[2]==f).map(m=>`<div class="mb" data-id="${m[0]}" tabindex="0">${av(m[0],m[1])}<span>${m[1]}</span></div>`).join('')}</div>`).join('')}</div>`;$$('.mb').forEach(e=>{e.onclick=()=>prof(e.dataset.id);e.onkeydown=v=>{if(v.key=='Enter')prof(e.dataset.id)}})};

P.gallery=()=>{let i=0,tm;app.innerHTML=`<h2 class="t gold sf">گالری خاندان</h2><p class="sub">قاب‌هایی از افسانه‌ی ما.</p><div class="card sl"><div id="sv"></div><div class="ctl"><button class="btn ghost" id="pv">›</button><button class="btn ghost" id="nx">‹</button></div></div>`;
const s=()=>{const m=M[i];$('#sv').innerHTML=`<div class="sld">${av(m[0],m[1])}<h2 class="gold sf">${m[1]}</h2><p>${m[3]} · ${F[m[2]]}</p></div>`;loadImgs($('#sv'))};
const go=d=>{i=(i+d+M.length)%M.length;s()},auto=()=>{clearInterval(tm);tm=setInterval(()=>go(1),4000)};
$('#pv').onclick=()=>{go(-1);auto()};$('#nx').onclick=()=>{go(1);auto()};s();auto()};

P.quotes=()=>{app.innerHTML=`<h2 class="t gold sf">دیوار جمله‌ها</h2><p class="sub">کلماتی که خاندان را تعریف می‌کنند.</p><div class="card bq"><p id="bq" class="quote"></p><button class="btn" id="nq">جمله‌ی تازه</button></div><div class="qg">${Q.map(q=>`<blockquote class="card rv">${q}</blockquote>`).join('')}</div>`;const s=()=>type($('#bq'),rq());s();$('#nq').onclick=s};

P.guide=()=>{app.innerHTML=`<h2 class="t gold sf">راهنمای فایل تصاویر</h2><p class="sub">عکس هر نفر را با نام زیر در پوشه‌ی <code>images</code> بگذار. هر فرمتی کار می‌کند: ${X.slice(0,8).join('، ')} و غیره. اگر عکس پیدا شود، همین‌جا نمایش داده می‌شود.</p><div class="card rv"><p>نمونه: <code>images/baba.jpg</code> یا <code>images/maziar.webp</code></p></div>${[...M.map(m=>[m[1],m[0]]),...Object.keys(F).map(f=>['خانواده '+F[f],'clan-'+f])].map(r=>`<div class="row card rv">${av(r[1],r[0])}<span>${r[0]}</span><code>images/${r[1]}.jpg</code></div>`).join('')}`};

P.creator=()=>{app.innerHTML=`<section class="ctr"><div><div class="mono big rv">M</div><h2 class="gold sf big">مازیار</h2><p class="sf eng">FOUNDER · DESIGNER · DEVELOPER</p><p class="quote">این قلمرو با ایده، طراحی و کدنویسی مازیار ساخته شده است؛ جایی برای خانواده، رقابت و ساختن خاطره‌های تازه.</p></div></section>`};

P[pg]();loadImgs();rv();
app.insertAdjacentHTML('beforeend','<footer>✦ ساخته‌شده توسط مازیار · MADE BY MAZIAR · © ۲۰۲۶ ✦</footer>');

function prof(id){const m=M.find(x=>x[0]==id),p=PR[id],L=['جذابیت','مهربانی','شوخ‌طبعی','شجاعت','آشپزی','خوش‌خوابی'],o=document.createElement('div');o.className='md';
o.innerHTML=`<div class="card pf">${av(id,m[1])}<h2 class="gold sf">${m[1]} ${F[m[2]]}</h2><p class="lk">${m[3]} · خاندان ${F[m[2]]}</p><div class="bars">${L.map((l,i)=>`<div><span>${l}</span><em>${fa(p[0][i])}٪</em><i><u style="--w:${p[0][i]}%"></u></i></div>`).join('')}</div><ul><li>قدرت ویژه: ${p[1]}</li><li>نقطه‌ضعف محبوب: ${p[2]}</li><li>غذای محبوب: ${p[4]}</li><li>رتبه‌ی خطر: ${p[5]}</li></ul><p class="quote">${p[3]}</p><p class="nt">این پرونده کاملاً خیالی و برای خنده است ✦ ساخته‌شده توسط مازیار</p><button class="btn">بستن</button></div>`;
document.body.append(o);loadImgs(o);const cl=()=>{o.remove();removeEventListener('keydown',kd)},kd=e=>{if(e.key=='Escape')cl()};addEventListener('keydown',kd);o.onclick=e=>{if(e.target==o||e.target.tagName=='BUTTON')cl()}}
