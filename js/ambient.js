/* ✦ موسیقی پس‌زمینه‌ی کاخ — آهنگ آرامِ ساخته‌شده با ریاضی، در مایه‌ی همایونی/شور ✦ */
(function(){
'use strict';
var A=window.RoyalAudio;if(!A)return;
var running=false,timer=null,nextT=0,idx=3,droneNodes=null,pluckBus=null;
/* D  Eb  F#  G  A  Bb  C  D  Eb  F#  G */
var SC=[293.66,311.13,369.99,392,440,466.16,523.25,587.33,622.25,739.99,783.99];

function buildBus(c,out){
  pluckBus=c.createGain();pluckBus.gain.value=1;
  var dl=c.createDelay(1.5),fb=c.createGain(),wet=c.createGain();
  dl.delayTime.value=.46;fb.gain.value=.38;wet.gain.value=.45;
  pluckBus.connect(out);pluckBus.connect(dl);dl.connect(fb);fb.connect(dl);dl.connect(wet);wet.connect(out);
}
function startDrone(c,out){
  var g=c.createGain();g.gain.value=0.0001;
  var lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=520;lp.Q.value=.7;
  var lfo=c.createOscillator(),lg=c.createGain();lfo.frequency.value=.07;lg.gain.value=170;
  lfo.connect(lg);lg.connect(lp.frequency);lfo.start();
  var oscs=[[73.42,-4],[73.42,4],[110,0],[146.83,3]].map(function(p){
    var o=c.createOscillator();o.type='triangle';o.frequency.value=p[0];o.detune.value=p[1];
    var og=c.createGain();og.gain.value=p[0]<100?.5:.22;
    o.connect(og);og.connect(lp);o.start();return o;
  });
  lp.connect(g);g.connect(out);
  g.gain.setTargetAtTime(.5,c.currentTime,2.5);
  droneNodes={g:g,oscs:oscs,lfo:lfo};
}
function stopDrone(c){
  if(!droneNodes)return;
  var d=droneNodes;droneNodes=null;
  d.g.gain.setTargetAtTime(0.0001,c.currentTime,.6);
  setTimeout(function(){try{d.oscs.forEach(function(o){o.stop()});d.lfo.stop()}catch(e){}},3500);
}
function pluck(c,f,t,v){
  var o=c.createOscillator(),o2=c.createOscillator(),g=c.createGain();
  o.type='triangle';o2.type='sine';o.frequency.value=f;o2.frequency.value=f*2;
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.008);
  g.gain.exponentialRampToValueAtTime(.0001,t+1.8);
  var g2=c.createGain();g2.gain.value=.25;
  o.connect(g);o2.connect(g2);g2.connect(g);g.connect(pluckBus);
  o.start(t);o2.start(t);o.stop(t+1.9);o2.stop(t+1.9);
}
function schedule(){
  var c=A.ctx();if(!c)return;
  if(nextT<c.currentTime)nextT=c.currentTime+.2;
  while(nextT<c.currentTime+3.5){
    var r=Math.random();
    if(r<.18){nextT+=.9;continue}                       // مکث
    var step=r<.6?(Math.random()<.5?1:-1):(r<.85?2*(Math.random()<.5?1:-1):0);
    idx=Math.max(0,Math.min(SC.length-1,idx+step));
    if(Math.random()<.12)idx=0;                          // بازگشت به «ر»
    pluck(c,SC[idx],nextT,.07+Math.random()*.05);
    var lens=[.55,.55,.9,.9,1.4,.28];
    nextT+=lens[Math.random()*lens.length|0]*1.05;
  }
}
function start(){
  var c=A.ctx();if(!c||running)return;
  running=true;
  var b=A.buses().mus;
  if(!pluckBus)buildBus(c,b);
  startDrone(c,b);
  nextT=c.currentTime+1.2;
  schedule();timer=setInterval(schedule,1200);
}
function stop(){
  var c=A.ctx();if(!running)return;
  running=false;clearInterval(timer);timer=null;
  if(c)stopDrone(c);
}
window.RoyalMusic={
  sync:function(){
    var want=A.S.on&&A.S.music&&A.isRunning()&&!document.hidden;
    if(want&&!running)start();else if(!want&&running)stop();
    if(A.repaint)A.repaint();
  }
};
/* اگر صدا پیش از آماده‌شدن موسیقی باز شده بود، همین حالا همگام شود */
window.RoyalMusic.sync();
})();
