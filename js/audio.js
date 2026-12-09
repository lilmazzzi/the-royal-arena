/* ✦ موتور صدای کاخ خاندان — همه‌ی صداها زنده ساخته می‌شوند (بدون فایل mp3) ✦ */
(function(){
'use strict';
var KEY='fa_snd',saved={};
try{saved=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){}
var S={on:saved.on!==false,music:saved.music!==false,vol:typeof saved.vol==='number'?saved.vol:0.6};
var ctx=null,master=null,sfx=null,mus=null,nb=null,ready=false;
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}

function init(){
  if(ctx)return ctx;
  var AC=window.AudioContext||window.webkitAudioContext;
  if(!AC)return null;
  ctx=new AC();
  var comp=ctx.createDynamicsCompressor();
  master=ctx.createGain();master.gain.value=S.on?S.vol:0;
  master.connect(comp);comp.connect(ctx.destination);
  sfx=ctx.createGain();sfx.gain.value=1;sfx.connect(master);
  mus=ctx.createGain();mus.gain.value=.5;mus.connect(master);
  return ctx;
}
function T(){return ctx.currentTime}
function env(g,s,a,d,v){
  g.gain.setValueAtTime(0.0001,s);
  g.gain.exponentialRampToValueAtTime(Math.max(v,0.0002),s+a);
  g.gain.exponentialRampToValueAtTime(0.0001,s+a+d);
}
function tone(o){
  var f=o.f||440,t=o.t||0,d=o.d||.3,a=o.a||.005,v=o.v||.2,s=T()+t;
  var osc=ctx.createOscillator(),g=ctx.createGain();
  osc.type=o.type||'sine';
  osc.frequency.setValueAtTime(f,s);
  if(o.to)osc.frequency.exponentialRampToValueAtTime(o.to,s+a+d);
  if(o.det)osc.detune.value=o.det;
  env(g,s,a,d,v);
  var out=osc;
  if(o.lp){var fl=ctx.createBiquadFilter();fl.type='lowpass';fl.frequency.value=o.lp;osc.connect(fl);out=fl}
  out.connect(g);g.connect(o.bus||sfx);
  osc.start(s);osc.stop(s+a+d+.05);
}
function nbuf(){
  if(nb)return nb;
  var n=ctx.sampleRate*2,b=ctx.createBuffer(1,n,ctx.sampleRate),d=b.getChannelData(0);
  for(var i=0;i<n;i++)d[i]=Math.random()*2-1;
  return nb=b;
}
function noise(o){
  var t=o.t||0,d=o.d||.3,a=o.a||.01,v=o.v||.2,s=T()+t;
  var src=ctx.createBufferSource();src.buffer=nbuf();src.loop=true;
  var fl=ctx.createBiquadFilter();fl.type=o.type||'lowpass';fl.Q.value=o.q||1;
  fl.frequency.setValueAtTime(o.f||1000,s);
  if(o.to)fl.frequency.exponentialRampToValueAtTime(o.to,s+a+d);
  var g=ctx.createGain();env(g,s,a,d,v);
  src.connect(fl);fl.connect(g);g.connect(o.bus||sfx);
  src.start(s);src.stop(s+a+d+.05);
}

/* ---------- کتابخانه‌ی صداها ---------- */
var N={D4:293.66,Fs4:369.99,A4:440,D5:587.33,Fs5:739.99,A5:880,D6:1174.66,G4:392,C5:523.25,E5:659.25};
var SND={
  click:function(){tone({f:1300,to:620,d:.05,type:'triangle',v:.16});tone({f:300,d:.04,type:'sine',v:.08})},
  hover:function(){tone({f:2100,d:.03,type:'sine',v:.035})},
  leave:function(){noise({type:'bandpass',f:350,to:1800,q:.8,d:.28,a:.05,v:.16})},
  curtain:function(){
    noise({type:'lowpass',f:120,to:1500,d:1.6,a:.7,v:.4});
    noise({type:'bandpass',f:2600,to:1200,q:.6,d:1.8,a:.6,v:.07});
    tone({f:62,to:105,d:1.9,a:.5,type:'sine',v:.3});
    tone({f:90,to:140,d:1.6,a:.6,type:'triangle',v:.1,lp:300});
    tone({f:260,to:840,d:.8,a:.15,t:1.7,type:'square',v:.045,lp:1400});
    tone({f:1760,d:1.4,t:1.75,type:'sine',v:.07});
    tone({f:2637,d:1.0,t:1.78,type:'sine',v:.04});
  },
  welcome:function(){
    [N.D5,N.Fs5,N.A5,N.D6].forEach(function(f,i){
      tone({f:f,t:i*.13,d:1.3,type:'triangle',v:.13});
      tone({f:f*2,t:i*.13,d:.8,type:'sine',v:.035});
    });
  },
  vs:function(){
    tone({f:130,to:42,d:.4,type:'sine',v:.55});
    noise({type:'lowpass',f:500,to:120,d:.2,v:.22});
    tone({f:130,to:42,d:.4,t:.16,type:'sine',v:.4});
  },
  pick:function(){
    noise({type:'highpass',f:3000,d:.22,a:.002,v:.32});
    [1240,1870,2630,3590].forEach(function(f,i){tone({f:f,d:.55-i*.07,a:.002,type:'sine',v:.07})});
    tone({f:150,to:60,d:.2,v:.3});
  },
  win:function(){
    tone({f:N.G4,t:.12,d:.35,type:'triangle',v:.16});
    tone({f:N.C5,t:.26,d:.6,type:'triangle',v:.16});
    tone({f:N.E5,t:.26,d:.6,type:'sine',v:.07});
  },
  lose:function(){tone({f:230,to:95,d:.55,t:.05,type:'sawtooth',v:.07,lp:700})},
  champ:function(){
    var seq=[[N.D4,0,.2],[N.Fs4,.2,.2],[N.A4,.4,.2],[N.D5,.65,1.7]];
    seq.forEach(function(n){
      [-7,7].forEach(function(dt){tone({f:n[0],t:n[1],d:n[2],a:.04,type:'sawtooth',det:dt,v:.1,lp:2300})});
      tone({f:n[0]/2,t:n[1],d:n[2],a:.04,type:'triangle',v:.12});
    });
    for(var i=0;i<9;i++){tone({f:95,to:55,t:i*.07,d:.25,type:'sine',v:.2+i*.03})}
    tone({f:60,to:40,t:.65,d:1.6,type:'sine',v:.5});
    noise({type:'highpass',f:5000,t:.65,d:1.4,a:.01,v:.12});
    for(var j=0;j<14;j++){tone({f:3000+Math.random()*3500,t:.7+j*.09,d:.35,a:.003,type:'sine',v:.035})}
  },
  open:function(){
    tone({f:N.C5,to:N.G4*2,d:.25,type:'sine',v:.1});
    tone({f:N.G4*2,t:.08,d:.45,type:'triangle',v:.08});
  },
  close:function(){tone({f:N.G4*2,to:N.C5,d:.2,type:'sine',v:.09})},
  flip:function(){
    noise({type:'bandpass',f:1500,to:3600,q:.9,d:.14,a:.01,v:.13});
    tone({f:900,to:1400,t:.1,d:.05,type:'triangle',v:.06});
  },
  slide:function(){
    noise({type:'bandpass',f:800,to:2200,q:.7,d:.3,a:.08,v:.08});
    tone({f:880,d:.5,t:.08,type:'sine',v:.05});
  },
  err:function(){tone({f:170,d:.18,type:'square',v:.08,lp:600});tone({f:150,t:.2,d:.22,type:'square',v:.08,lp:600})},
  step:function(){tone({f:1000+Math.random()*600,d:.02,a:.002,type:'triangle',v:.03})},
  toggle:function(){tone({f:700,to:1050,d:.1,type:'triangle',v:.12})}
};
function play(n){
  if(!S.on||!ctx||ctx.state!=='running')return;
  try{if(SND[n])SND[n]()}catch(e){}
}

/* ---------- باز شدن قفل صدا (قانون مرورگرها) ---------- */
var hint=null;
function afterRun(){
  ready=true;
  if(hint){hint.remove();hint=null}
  if(window.RoyalMusic)window.RoyalMusic.sync();
}
function unlock(){
  if(!init())return;
  if(ctx.state==='running'){if(!ready)afterRun();return}
  var p=ctx.resume();
  if(p&&p.then)p.then(function(){if(ctx.state==='running')afterRun()});
}
['pointerdown','pointerup','touchstart','touchend','mousedown','keydown','click'].forEach(function(e){
  addEventListener(e,unlock,{capture:true,passive:true});
});
/* تلاش خودکار برای پخش بدون هیچ پیام یا لمسی؛ اگر مرورگر اجازه دهد همان لحظه پخش می‌شود،
   وگرنه بی‌صدا منتظر می‌ماند و با اولین تعامل (حتی کلیک روی لینک) خودش شروع می‌شود */
function autoTry(){if(!ready)unlock()}
autoTry();
document.addEventListener('DOMContentLoaded',autoTry);
addEventListener('load',autoTry);
addEventListener('pageshow',autoTry);
addEventListener('focus',autoTry);
document.addEventListener('visibilitychange',function(){if(!document.hidden)autoTry()});
var tries=0,retry=setInterval(function(){if(ready||++tries>40){clearInterval(retry);return}unlock()},500);

/* ---------- نوار کنترل صدا ---------- */
var ICON_ON='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>';
var ICON_OFF='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="m22 9-6 6"/><path d="m16 9 6 6"/></svg>';
function ui(){
  if(document.getElementById('snd'))return;
  document.body.insertAdjacentHTML('beforeend',
    '<div class="snd" id="snd"><input id="sndV" type="range" min="0" max="100" aria-label="بلندی صدا">'+
    '<button class="sb" id="musT" type="button" title="موسیقی پس‌زمینه" aria-label="موسیقی پس‌زمینه">♪</button>'+
    '<button class="sb" id="sndT" type="button" title="صدا (کلید M)" aria-label="روشن/خاموش صدا"></button>'+
    '<span class="eq" aria-hidden="true"><i></i><i></i><i></i></span></div>');
  var T1=document.getElementById('sndT'),M1=document.getElementById('musT'),V=document.getElementById('sndV');
  V.value=Math.round(S.vol*100);
  function paint(){
    T1.innerHTML=S.on?ICON_ON:ICON_OFF;
    T1.classList.toggle('off',!S.on);
    M1.classList.toggle('off',!S.music);
    document.getElementById('snd').classList.toggle('playing',S.on&&S.music&&ready);
  }
  function apply(){
    if(master)master.gain.setTargetAtTime(S.on?S.vol:0,T(),.04);
    paint();save();
    if(window.RoyalMusic)window.RoyalMusic.sync();
  }
  T1.onclick=function(){S.on=!S.on;apply();if(S.on)setTimeout(function(){play('toggle')},60)};
  M1.onclick=function(){S.music=!S.music;apply();play('toggle')};
  V.oninput=function(){S.vol=V.value/100;if(V.value>0&&!S.on)S.on=true;apply()};
  addEventListener('keydown',function(e){
    var t=e.target&&e.target.tagName;
    if((e.key==='m'||e.key==='M'||e.key==='ڼ')&&t!=='INPUT'&&t!=='TEXTAREA'){S.on=!S.on;apply()}
  });
  RA.repaint=paint;paint();
}

/* ---------- گوش‌دادن به رویدادهای سایت (بدون دست‌زدن به کد قبلی) ---------- */
function has(n,sel){return n.matches&&(n.matches(sel)||n.querySelector(sel))}
var lastHover=0,tc=0;
function watch(){
  var mo=new MutationObserver(function(ms){
    ms.forEach(function(m){
      if(m.type==='childList'){
        m.addedNodes.forEach(function(n){
          if(n.nodeType!==1)return;
          if(has(n,'.duel'))play('vs');
          if(has(n,'.champ'))play('champ');
          if(n.classList.contains('md'))play('open');
          if(n.classList.contains('soft'))void 0;
        });
        if(m.target.id==='ty'||m.target.id==='bq'){if(++tc%3===0)play('step')}
        if(m.target.id==='sv'&&m.addedNodes.length)play('slide');
      }else if(m.type==='attributes'){
        var el=m.target,was=(m.oldValue||'').split(/\s+/);
        var added=function(c){return el.classList.contains(c)&&was.indexOf(c)<0};
        if(el===document.body&&added('out'))play('leave');
        if(el.classList.contains('crt')&&added('open'))play('curtain');
        if(el.classList.contains('soft')&&added('on'))play('welcome');
        if(el.classList.contains('pick')){if(added('win')){play('pick');play('win')}if(added('lose'))play('lose')}
        if(el.classList.contains('fl')&&(added('f')||was.indexOf('f')>=0&&!el.classList.contains('f')))play('flip');
      }
    });
  });
  mo.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class'],attributeOldValue:true});

  document.addEventListener('click',function(e){
    var t=e.target.closest&&e.target.closest('.btn,.chip,nav a,.mb,button');
    if(!t||t.closest('#snd'))return;
    if(t.classList.contains('pick'))return;
    if(t.closest('.md')&&t.tagName==='BUTTON'){play('close');return}
    play('click');
  },true);
  document.addEventListener('pointerover',function(e){
    if(e.pointerType==='touch')return;
    var t=e.target.closest&&e.target.closest('.btn,.chip,nav a,.pick,.mb,.fl');
    if(!t||(e.relatedTarget&&t.contains(e.relatedTarget)))return;
    var n=Date.now();if(n-lastHover<70)return;lastHover=n;play('hover');
  },true);
  /* پیام خطای ورود */
  var msg=document.getElementById('msg');
  if(msg)new MutationObserver(function(){
    if(/را وارد کن/.test(msg.textContent))play('err');else if(msg.textContent)play('step');
  }).observe(msg,{childList:true,characterData:true,subtree:true});
}

var RA=window.RoyalAudio={S:S,play:play,unlock:unlock,
  ctx:function(){return ctx},buses:function(){return{sfx:sfx,mus:mus}},
  isRunning:function(){return !!ctx&&ctx.state==='running'},repaint:function(){}};
ui();watch();
document.addEventListener('visibilitychange',function(){if(window.RoyalMusic)window.RoyalMusic.sync()});
})();
