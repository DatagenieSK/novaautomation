const $=sel=>document.querySelector(sel), app=document.body.dataset.app, base=app?'../':'',home=app?'../index.html':'';
const icon=(d,size=20)=>'<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="'+d+'"/></svg>';
const arrow=icon('M5 19 19 5M5 5h14v14',17);
const brand='<a class="logo" href="'+base+'index.html"><img alt="" width="38" height="38" src="'+base+'mark.svg">NovaOps<span>Automate</span></a>';
$('main').id='main';
$('header').innerHTML='<a class="skip" href="#main">Skip to content</a><nav class="wrap">'+brand+'<div id="links" class="links">'+['Demos','Services','Process','Pricing','FAQ'].map(t=>'<a href="'+home+'#'+t.toLowerCase()+'">'+(t==='Process'?'How it works':t)+'</a>').join('')+'</div><a class="btn black" href="'+home+'#contact">Book a free call '+arrow+'</a><button class="menu outline" aria-expanded="false" aria-controls="links">Menu</button></nav>';
$('.links').insertAdjacentHTML('beforeend','<a class="mobile-contact" href="'+home+'#contact">Book a free call '+arrow+'</a>');
const menu=$('.menu');
function toggleMenu(open){
 $('.links').classList.toggle('show',open);
 menu.setAttribute('aria-expanded',String(open));
 menu.textContent=open?'Close':'Menu';
}
menu.onclick=()=>toggleMenu(!$('.links').classList.contains('show'));
$('.links').onclick=()=>toggleMenu(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('.links').classList.contains('show')){toggleMenu(false);menu.focus()}});
$('footer').innerHTML='<div class="wrap foot">'+brand+'<a href="https://web.novaops.in/">NovaOps Web ↗</a><a href="mailto:sk@novaops.in">sk@novaops.in</a></div>';
const money=n=>n.toLocaleString('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:2,minimumFractionDigits:0});
