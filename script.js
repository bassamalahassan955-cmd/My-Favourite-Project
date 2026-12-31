// غيّري الأسباب هنا
const reasons=[
"عشان ضحكتك بتغيّر يومي كله",
"عشان بتسمعني بجد حتى لما أرغي كتير",
"عشان بحس معاك بالأمان",
"عشان بتفتكر التفاصيل الصغيرة",
"عشان وجودك بيخلّي اليوم العادي يوم مميز",
"عشان بتعرف تهزر وتخليني أضحك وأنا زعلانة",
"عشان قلبك طيب مع كل الناس",
"عشان بتتعب على أحلامك",
"عشان أقدر أكون على طبيعتي معاك",
"عشان صوتك بيهديني",
"عشان حتى سكوتنا سوا حلو",
"عشان إنت إنت، ومفيش حد زيك"];
const ar=n=>n.toLocaleString('ar-EG');
const seen=new Set();
const count=document.getElementById('count');
const show=()=>count.textContent=`فتحت ${ar(seen.size)} من ${ar(reasons.length)}`;
const tiles=document.getElementById('tiles');
reasons.forEach(()=>tiles.append(document.createElement('span')));
reasons.forEach((r,i)=>{
  const b=document.createElement('button');
  b.className='card';b.type='button';b.setAttribute('aria-label','افتح الكارت '+ar(i+1));
  b.innerHTML=`<span class="in"><span class="face front"><b>${ar(i+1)}</b><span>افتحني ♥</span></span><span class="face back" aria-hidden="true">${r}</span></span>`;
  b.onclick=()=>{
    document.querySelectorAll('.card.open').forEach(c=>{if(c!==b)flip(c,false)});
    flip(b,!b.classList.contains('open'));
    seen.add(i);show();
    tiles.children[i].classList.add('gone');
    if(seen.size===reasons.length)document.getElementById('cap').textContent='وأحلى سبب.. إنك إنت ♥';
    if(seen.size===reasons.length)document.getElementById('end').hidden=false;
  };
  function label(o){return o?r:'افتح الكارت '+ar(i+1)}
  b.label=label;
  document.getElementById('grid').append(b);
});
show();
function flip(c,o){c.classList.toggle('open',o);c.setAttribute('aria-label',c.label(o))}
document.getElementById('cake').onclick=e=>{
  e.currentTarget.innerHTML='✨💖✨<br>🎂';
  document.getElementById('wish').textContent='يارب أمنيتك تتحقق يا حبيبي';
};
for(let i=0;i<12;i++){
  const h=document.createElement('span');h.className='heart';h.textContent='♥';h.setAttribute('aria-hidden','true');
  h.style.left=(i*8+3)+'%';h.style.animationDelay=(i*1.7%9)+'s';h.style.fontSize=(14+i%3*6)+'px';
  document.body.append(h);
}
