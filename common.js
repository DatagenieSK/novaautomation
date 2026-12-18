const $=sel=>document.querySelector(sel), app=document.body.dataset.app, base=app?'../':'',home=app?'../index.html':'';
const brand='<a class="logo" href="'+base+'index.html"><img alt="" src="'+base+'mark.svg">NovaOps <span>Automate</span></a>';
$('header').innerHTML='<nav class="wrap">'+brand+'<div id="links" class="links">'+['Services','Demos','Process','Pricing','FAQ'].map(t=>'<a href="'+home+'#'+t.toLowerCase()+'">'+(t==='Process'?'How it works':t)+'</a>').join('')+'</div><a class="btn" href="'+home+'#contact">Get in touch <b>↗</b></a><button class="menu outline" aria-expanded="false" aria-controls="links">Menu</button></nav>';
$('.menu').onclick=()=>$('.menu').setAttribute('aria-expanded',$('.links').classList.toggle('show'));
$('.links').onclick=()=>{$('.links').classList.remove('show');$('.menu').setAttribute('aria-expanded','false')};
$('footer').innerHTML='<div class="wrap foot">'+brand+'<a href="https://web.novaops.in/">NovaOps Web ↗</a><a href="mailto:sk@novaops.in">sk@novaops.in</a></div>';
const money=n=>n.toLocaleString('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:2,minimumFractionDigits:0});
