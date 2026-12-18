const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const menu=$('.menu'),nav=$('nav')
function toggle(on){nav.classList.toggle('open',on);menu.setAttribute('aria-expanded',on);menu.textContent=on?'×':'☰';menu.setAttribute('aria-label',on?'Menü schließen':'Menü öffnen')}
menu.onclick=()=>toggle(!nav.classList.contains('open'))
document.addEventListener('click',e=>{if(!e.target.closest('nav details')||e.target.closest('a'))$('nav details').open=false;if(!e.target.closest('header')||e.target.closest('a'))toggle(false)})
document.onkeydown=e=>{if(e.key==='Escape'){toggle(false);$('nav details').open=false}}
all('.filters button').forEach(b=>b.onclick=()=>{all('.filters button').forEach(x=>x.setAttribute('aria-pressed',x===b));all('.card').forEach(c=>c.hidden=b.innerText!=='Alle'&&c.dataset.type!==b.innerText)})
if($('.hero')){
let i=0,scene=$('.scene'),copy=$('.copy'),first=copy.innerHTML
let slides=[['hero',first],['pic1','<div class="label">Inspektion</div><h1>Das Dach<br>im Blick<i>.</i></h1><p>Detailaufnahmen zeigen lose Ziegel, beschädigte Anschlüsse und Risse an schwer erreichbaren Stellen.</p><a class="btn" href="/inspektion/">Zur Inspektion</a>'],['pic3','<div class="label">Photovoltaik</div><h1>Freie Fläche<br>für die Sonne<i>.</i></h1><p>Wir prüfen Solaranlagen auf sichtbare Verschmutzungen und klären, wann eine Reinigung sinnvoll ist.</p><a class="btn" href="/blog/solar/">Zum PV-Ratgeber</a>']]
all('.slider button').forEach((b,j)=>b.onclick=()=>{i=(i+(j?1:2))%3;scene.style.backgroundImage='url(/'+slides[i][0]+'.webp)';scene.classList.toggle('alternate',i!==0);copy.innerHTML=slides[i][1];all('.lines b').forEach((x,k)=>x.style.opacity=k===i?1:.4);if(!matchMedia('(prefers-reduced-motion: reduce)').matches)copy.animate([{opacity:.3,transform:'translateY(12px)'},{opacity:1,transform:'none'}],350)})
$('form').onsubmit=e=>{e.preventDefault();let d=Object.fromEntries(new FormData(e.target)),body='Guten Tag,\n\nich interessiere mich für '+d.service+' in '+d.ort+'.\n'+d.info+'\n\nViele Grüße\n'+d.name;$('#fallback textarea').value=body;$('#fallback').hidden=false;location.href='mailto:info@form-drohnenservice.de?subject='+encodeURIComponent('Anfrage – '+d.service)+'&body='+encodeURIComponent(body)}
}
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
let obs=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.animate([{opacity:0,transform:'translateY(24px)'},{opacity:1,transform:'none'}],{duration:620,easing:'ease-out'});obs.unobserve(e.target)}}))
all('section h2,.card,.steps h3').forEach(x=>obs.observe(x))
if($('.scene'))addEventListener('scroll',()=>{if(scrollY<1000)$('.scene').style.transform='translateY('+scrollY*.13+'px)'},{passive:true})
}
