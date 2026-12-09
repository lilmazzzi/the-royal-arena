/* ✦ نصب سایت روی گوشی (PWA) ✦ */
(function(){
'use strict';
if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost'||location.hostname==='127.0.0.1')){
  addEventListener('load',function(){navigator.serviceWorker.register('sw.js').catch(function(){})});
}
var standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
if(standalone)return;
var st=document.createElement('style');
st.textContent='.pwa-i{position:fixed;left:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));z-index:260;display:none;align-items:center;gap:8px;'+
 'padding:10px 16px;border-radius:99px;border:1px solid var(--g,#d4af37);background:rgba(5,5,5,.92);color:var(--g2,#f6e27a);font:inherit;font-size:13px;cursor:pointer;'+
 'box-shadow:0 0 18px rgba(212,175,55,.3)}.pwa-i.on{display:flex}.pwa-i:hover{background:rgba(212,175,55,.2)}'+
 '.pwa-t{position:fixed;left:12px;right:12px;bottom:calc(70px + env(safe-area-inset-bottom,0px));z-index:270;margin:auto;max-width:340px;padding:14px 16px;border-radius:14px;'+
 'background:rgba(5,5,5,.96);border:1px solid var(--g,#d4af37);color:var(--g2,#f6e27a);font-size:13px;line-height:2;text-align:center;box-shadow:0 0 22px rgba(212,175,55,.3)}';
document.head.appendChild(st);
var b=document.createElement('button');b.type='button';b.className='pwa-i';b.textContent='⬇ نصب روی گوشی';
function add(){if(document.body)document.body.appendChild(b);else addEventListener('DOMContentLoaded',add)}add();
var ev=null;
addEventListener('beforeinstallprompt',function(e){e.preventDefault();ev=e;b.classList.add('on')});
addEventListener('appinstalled',function(){ev=null;b.classList.remove('on')});
var isIOS=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
if(isIOS)b.classList.add('on');
b.onclick=function(){
  if(ev){ev.prompt();ev.userChoice.finally(function(){ev=null;b.classList.remove('on')});return}
  if(isIOS){
    var t=document.createElement('div');t.className='pwa-t';
    t.innerHTML='در سافاری دکمه‌ی اشتراک‌گذاری <b>⎙</b> را بزن و «Add to Home Screen» را انتخاب کن.';
    document.body.appendChild(t);setTimeout(function(){t.remove()},6000);
  }
};
})();
