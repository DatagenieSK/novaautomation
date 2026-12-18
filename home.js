const demos=[
['support','AI customer support','Ask a café about its menu or opening hours and see how uncertain questions get routed.','M3 4h18v13H9l-6 4z M7 9h10M7 13h6'],
['appointments','Appointment scheduling','Pick a service and reserve a time. See the calendar block overlapping bookings.','M3 5h18v16H3zM3 10h18M8 3v5M16 3v5M9 15l2 2 4-4'],
['invoices','Invoice generator','Turn line items and tax into a printable invoice you can save as a PDF.','M5 2h14v20l-4-2-3 2-3-2-4 2zM9 7h6M9 11h6M9 15h3'],
['leads','Lead management','Collect enquiries, search contacts and move each deal from new to won.','M3 4h18v16H3zM9 4v16M15 4v16M5 9h2M11 12h2M17 8h2'],
['email','AI email assistant','Draft a reply with your preferred tone and next step. Review it before copying.','M2 5h20v14H2zM2 6l10 8L22 6'],
['dashboard','Business dashboard','Explore sales, enquiries and conversion rates, then add your own sample figures.','M3 3v18h18M8 16v-5M13 16V6M18 16V9']];

const samples=[
 ['Can I order takeaway?','Pickup is free. Delivery within 5 km costs ₹40.'],
 ['Studio session','10:00 am','11:00 am','2:00 pm'],
 ['Website setup','₹2,999','Tax (18%)','₹539.82','Total','₹3,538.82'],
 ['Asha','Class booking','Proposal','Ravi','FAQ assistant','New'],
 ['Re: Booking a call','Thanks for your scheduling request. Could you send two convenient times and your time zone?'],
 ['₹1,11,200','Revenue over three months']
];
function renderSample(i){
 const s=samples[i];
 return [
 ()=>'<div class="bubble mine">'+s[0]+'</div><div class="bubble">'+s[1]+'</div>',
 ()=>'<strong>'+s[0]+'</strong><div class="slots">'+s.slice(1).map(x=>'<span>'+x+'</span>').join('')+'</div>',
 ()=>[0,2,4].map(n=>'<div class="row">'+s[n]+'<b>'+s[n+1]+'</b></div>').join(''),
 ()=>[0,3].map(n=>'<div class="row"><b>'+s[n]+'</b>'+s[n+1]+'<span>'+s[n+2]+'</span></div>').join(''),
 ()=>'<b>'+s[0]+'</b><p>'+s[1]+'</p>',
 ()=>'<strong>'+s[0]+'</strong><small>'+s[1]+'</small><div class="bars"><i></i><i></i><i></i></div>'
 ][i]();
}
const preview=$('.preview');
function choose(i){
 const [id,t,p]=demos[i];
 document.querySelectorAll('.choices button').forEach((b,n)=>b.setAttribute('aria-pressed',String(i===n)));
 preview.innerHTML='<div class="sample" aria-hidden="true">'+renderSample(i)+'</div><div><h3>'+t+'</h3><p>'+p+'</p><a class="btn black" href="'+id+'/index.html">Open demo '+arrow+'</a></div>';
}
demos.forEach(([id,t,p,d],i)=>{
 const b=document.createElement('button');b.innerHTML=icon(d,24)+t+arrow;
 b.onclick=()=>{
  choose(i);
  if(matchMedia('(max-width:740px)').matches)preview.scrollIntoView({block:'nearest'});
 };
 $('.choices').append(b)
});
choose(0);
$('.prices').innerHTML=[['Starter','2,999','One simple task, such as an enquiry form feeding a spreadsheet.'],['Business','7,999','A multi-step workflow with routing, notifications and handover.'],['Advanced AI','14,999','Custom AI assistance with business knowledge and approval steps.']].map(([t,c,d])=>'<article><h3>'+t+'</h3>From <strong>₹'+c+'</strong>'+d+'<a href="#contact">Discuss '+t+' ↗</a></article>').join('');

const [whatsapp,ai,sheets,gmail]=["<span class=\"appicon wa\"><svg viewBox=\"0 0 32 32\"><path d=\"M6 23a12 12 0 1 1 4 4l-6 1.5Z\" fill=\"none\" stroke=\"white\" stroke-width=\"2\"/><path fill=\"white\" d=\"M11 9q-4 2 0 8t10 6q3-1 2-4l-4-2-2 2q-4-2-5-5l2-2-2-3Z\"/></svg></span>","<span class=\"appicon star\"><svg viewBox=\"0 0 32 32\" fill=\"white\"><path d=\"M14 4Q15 15 26 16Q15 17 14 29Q13 17 2 16Q13 15 14 4M25 2Q25 7 30 8Q25 9 25 14Q24 9 19 8Q24 7 25 2\"/></svg></span>","<span class=\"appicon sheets\"><svg viewBox=\"0 0 32 32\"><path fill=\"#16ab64\" d=\"M6 2H20L26 8V30H6Z\"/><path fill=\"#92efbd\" d=\"M20 2V8H26\"/><path d=\"M10 14H22V24H10ZM16 14V24M10 19H22\" fill=\"none\" stroke=\"white\" stroke-width=\"1.6\"/></svg></span>","<span class=\"appicon mail\"><svg viewBox=\"0 0 32 32\" fill=\"none\" stroke-width=\"5\"><path stroke=\"#4385ed\" d=\"M4 26V8\"/><path stroke=\"#34a853\" d=\"M28 26V8\"/><path stroke=\"#ea4335\" d=\"M3 7 16 17 29 7\"/><path stroke=\"#fbbc04\" d=\"M28 7V12\"/></svg></span>"];
const calendar='<span class="appicon calendar">'+icon(demos[1][3],24)+'</span>';
const flows=[
 {steps:[[whatsapp,'WhatsApp','Booking request'],[ai,'AI assistant','Find a free slot'],[calendar,'Calendar','Reserve time'],[gmail,'Gmail','Draft confirmation']],
 lines:['“Could I book a session tomorrow morning?”','Mira wants a morning slot. Checking the sample calendar…','10:00 am is open. The time is now reserved.','“Hi Mira, your appointment is confirmed for tomorrow at 10:00 am.”']},
 {steps:[[whatsapp,'WhatsApp','Catering request'],[ai,'AI assistant','Read the order'],[sheets,'Google Sheets','Save the lead'],[gmail,'Gmail','Draft a reply']],
 lines:['“How much for 12 lunch boxes?”','Catering request for 12 people. The date and venue are missing.','Saved Mira’s request in the sample catering list.','“Hi Mira, what date and delivery area should we quote for?”']},
 {steps:[[sheets,'Google Sheets','Open quotes'],[ai,'AI assistant','Find overdue leads'],[gmail,'Gmail','Draft follow-up'],[calendar,'Calendar','Set reminder']],
 lines:['Three quotes are waiting for a response.','Ravi requested a quote five days ago. No reply yet.','“Hi Ravi, do you have any questions about the studio package?”','Draft ready for review. Follow-up reminder set for Friday.']}
];
const run=$('#run'),picker=$('#scenario'),log=$('.log');
let timer;
function resetFlow(){
 clearTimeout(timer);timer=null;
 const flow=flows[picker.selectedIndex];
 $('.steps').innerHTML=flow.steps.map(([ic,t,s])=>'<div class="node">'+ic+'<div>'+t+'<small>'+s+'</small></div></div>').join('');
 log.textContent=flow.lines[0];run.innerHTML='Run demo '+icon('M6 4 19 12 6 20Z',17)
}
resetFlow();picker.onchange=resetFlow;
function play(){
 resetFlow();
 const nodes=[...document.querySelectorAll('.node')],flow=flows[picker.selectedIndex];
 let i=0;
 run.textContent='Reset';
 function advance(){
 nodes[i].classList.add('on');log.textContent=flow.lines[i++];
 if(i<nodes.length)timer=setTimeout(advance,1350);
 else{timer=null;run.textContent='Replay ↻'}
 }
 advance()
}
run.onclick=()=>timer?resetFlow():play();
$('#watch').onclick=()=>{run.focus({preventScroll:true});$('#sim').scrollIntoView({block:'center'});play()};
function savings(){const [a,b,c]=['count','mins','cost'].map(id=>Math.max(0,Number($('#'+id).value))),h=a*b*22/60;
 $('#estimate').textContent=Number.isFinite(h*c)?Number(h.toFixed(1))+' h · '+money(h*c):'Check values'}
document.querySelectorAll('input[type=number]').forEach(x=>x.oninput=savings);savings();
const f=$('#enquiry');
function draft(){return encodeURIComponent('Hello NovaOps, I’m '+f.elements.person.value+'. I’d like a free automation call.\n'+f.elements.task.value)}
f.onsubmit=e=>{e.preventDefault();location.href='mailto:sk@novaops.in?subject=Automation%20consultation&body='+draft()};
$('#share').onclick=()=>{if(f.reportValidity())window.open('https://wa.me/?text='+draft(),'_blank','noopener')};
