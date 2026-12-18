const demos=[
['support','AI customer support','Ask a café about its menu or opening hours and see how uncertain questions get routed.','M3 4h18v13H9l-6 4z M7 9h10M7 13h6'],
['appointments','Appointment scheduling','Pick a service and reserve a time. See the calendar block overlapping bookings.','M3 5h18v16H3zM3 10h18M8 3v5M16 3v5M9 15l2 2 4-4'],
['invoices','Invoice generator','Turn line items and tax into a printable invoice you can save as a PDF.','M5 2h14v20l-4-2-3 2-3-2-4 2zM9 7h6M9 11h6M9 15h3'],
['leads','Lead management','Collect enquiries, search contacts and move each deal from new to won.','M3 4h18v16H3zM9 4v16M15 4v16M5 9h2M11 12h2M17 8h2'],
['email','AI email assistant','Draft a reply with your preferred tone and next step. Review it before copying.','M2 5h20v14H2zM2 6l10 8L22 6'],
['dashboard','Business dashboard','Explore sales, enquiries and conversion rates, then add your own sample figures.','M3 3v18h18M8 16v-5M13 16V6M18 16V9']];
$('.cards').innerHTML=demos.map(([id,t,p,d])=>'<article><div class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><path d="'+d+'"/></svg></div><h3>'+t+'</h3>'+p+'<a aria-label="Try '+t+'" href="'+id+'/index.html">Try demo ↗</a></article>').join('');
$('.prices').innerHTML=[['Starter','2,999','One simple task, such as an enquiry form feeding a spreadsheet.'],['Business','7,999','A multi-step workflow with routing, notifications and handover.'],['Advanced AI','14,999','Custom AI assistance with business knowledge and approval steps.']].map(([t,c,d])=>'<article><h3>'+t+'</h3>From <strong>₹'+c+'</strong>'+d+'<a href="#contact">Discuss '+t+' ↗</a></article>').join('');
$('#run').onclick=async()=>{
 const btn=$('#run'),nodes=[...document.querySelectorAll('.node')],orig=btn.innerHTML;
 btn.disabled=true;btn.textContent='Running…';nodes.forEach(n=>n.classList.remove('on'));
 const steps=['Mira asks for a quote for 12 lunch boxes.','Intent identified · Catering enquiry for 12 people','Sample row created · Mira / Catering / 12','Draft ready · “Hi Mira, what date and delivery area should we quote for?”'];
 const labels=['Enquiry received','Catering · 12','Sample row saved','Reply ready'];
 for(const [i,n] of nodes.entries()){
 n.classList.add('on');n.querySelector('small').textContent=labels[i];$('.log').textContent='Simulation · '+steps[i];await new Promise(resolve=>setTimeout(resolve,1450))}
 btn.innerHTML=orig;btn.disabled=false;
};
function savings(){const [a,b,c]=['count','mins','cost'].map(id=>Math.max(0,Number($('#'+id).value))),h=a*b*22/60;
 $('#estimate').textContent=Number.isFinite(h*c)?Number(h.toFixed(1))+' h · '+money(h*c):'Check values'}
document.querySelectorAll('input[type=number]').forEach(x=>x.oninput=savings);savings();
const f=$('#enquiry');
function draft(){return encodeURIComponent('Hello NovaOps, I’m '+f.elements.person.value+'. I’d like a free automation call.\n'+f.elements.task.value)}
f.onsubmit=e=>{e.preventDefault();location.href='mailto:sk@novaops.in?subject=Automation%20consultation&body='+draft()};
$('#share').onclick=()=>{if(f.reportValidity())window.open('https://wa.me/?text='+draft(),'_blank','noopener')};
const canvas=$('canvas'),ctx=canvas.getContext('2d');
function wave(){
 const w=canvas.clientWidth,h=canvas.clientHeight,d=Math.min(2,devicePixelRatio);
 canvas.width=w*d;canvas.height=h*d;ctx.scale(d,d);
 if(w<680)ctx.translate(0,182);
 let seed=322;function rnd(){seed=seed*16807%2147483647;return seed/2147483647}
 for(let side=0;side<2;side++){
 ctx.save();if(side){ctx.translate(w,0);ctx.scale(-1,1)}
 const rgb=side?'139,75,255':'49,114,255',fade=ctx.createLinearGradient(0,0,w*.47,0);
 fade.addColorStop(0,'rgba('+rgb+',.48)');fade.addColorStop(.55,'rgba('+rgb+',.21)');fade.addColorStop(1,'rgba('+rgb+',0)');
 ctx.strokeStyle=fade;ctx.globalCompositeOperation='lighter';
 const y=(u,k)=>h*(.49+.22*u-.15*Math.sin(4*u+.65+side*.13)+k*(.17*Math.cos(5*u)+.025)+.029*Math.sin(8*u+3*k+side));
 for(let j=0;j<94;j++){let k=j/94-.5;ctx.beginPath();ctx.lineWidth=j%9===0?1.15:.52;ctx.globalAlpha=(.35+rnd()*.64)*(w<700?.52:1);
 for(let t=0;t<=120;t++){let u=t/120;ctx.lineTo(u*w*.47,y(u,k))}ctx.stroke()}
 for(let j=0;j<1700;j++){let u=rnd(),k=rnd()-.5;ctx.fillStyle='rgb('+rgb+')';ctx.globalAlpha=rnd()*(1-u)*.85;let r=rnd()**4*1.8+.35;ctx.fillRect(u*w*.46,y(u,k)+(rnd()-.5)*h*.46,r,r)}
 ctx.restore()}}
wave();window.addEventListener('resize',wave);
