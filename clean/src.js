(()=>{
const V=__VARS__,SHOP='__SHOP__',FREE=99,FREE_KG=20,FLAT=5.99,K='cr_clean_cart';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const m=n=>'$'+n.toFixed(2);
let cart={};try{cart=JSON.parse(localStorage.getItem(K))||{}}catch(e){}
const imgBase=(document.querySelector('[data-buy]')||{}).dataset?.base||(location.pathname.includes('/p/')?'../../wow/assets/img/':'../wow/assets/img/');
const save=()=>{localStorage.setItem(K,JSON.stringify(cart));render()};
const totals=()=>{let sub=0,kg=0,n=0;for(const id in cart){const v=V[id];if(!v)continue;sub+=v.p*cart[id];kg+=v.kg*cart[id];n+=cart[id]}return{sub,kg,n}};
function render(){
  const {sub,kg,n}=totals();
  $$('[data-count]').forEach(e=>e.textContent=n);
  const lines=$('[data-lines]');if(!lines)return;
  const ids=Object.keys(cart).filter(id=>V[id]);
  lines.innerHTML=ids.length?ids.map(id=>{const v=V[id];const src=v.im?imgBase+v.im+'-480.webp':(v.cdn||'');
    return `<div class="line"><img src="${src}" alt="" width="64" height="64" loading="lazy"><div><b>${v.n}</b><div>${m(v.p)}</div><button class="rm" data-rm="${id}">Remove</button></div><div class="qty"><button data-lq="${id}" data-d="-1" aria-label="Less">−</button><input value="${cart[id]}" readonly aria-label="Quantity"><button data-lq="${id}" data-d="1" aria-label="More">+</button></div></div>`}).join('')
    :'<p class="empty">Your cart is empty.<br>Start with a <a href="'+(location.pathname.includes('/p/')?'../':'')+'index.html#kits"><u>garden kit</u></a>.</p>';
  $('[data-sub]').textContent=m(sub);
  const free=sub>=FREE||kg>=FREE_KG;
  const pct=Math.min(100,Math.max(sub/FREE,kg/FREE_KG)*100);
  $('[data-ship]').innerHTML=!n?'Free US shipping on $99+ or 4+ coco packs.':free?'<b>✓ Your order ships free</b><div class="track"><i style="width:100%"></i></div>':`You’re <b>${m(FREE-sub)}</b> away from free shipping (otherwise ${m(FLAT)}).<div class="track"><i style="width:${pct}%"></i></div>`;
  const co=$('[data-checkout]');co.href=ids.length?SHOP+'/cart/'+ids.map(id=>id+':'+cart[id]).join(','):SHOP+'/cart';
  co.toggleAttribute('aria-disabled',!ids.length);
}
function add(id,q=1){if(!V[id])return;cart[id]=(cart[id]||0)+q;save();open();}
function open(){$('.drawer').hidden=false;$('.scrim').hidden=false;document.body.style.overflow='hidden'}
function close(){$('.drawer').hidden=true;$('.scrim').hidden=true;document.body.style.overflow=''}
document.addEventListener('click',e=>{
  const t=e.target.closest('[data-add],[data-open-cart],[data-close-cart],[data-rm],[data-lq],[data-atc],[data-dq]');if(!t)return;
  if(t.dataset.add!==undefined)add(t.dataset.add);
  else if(t.hasAttribute('data-open-cart'))open();
  else if(t.hasAttribute('data-close-cart'))close();
  else if(t.dataset.rm){delete cart[t.dataset.rm];save()}
  else if(t.dataset.lq){const id=t.dataset.lq;cart[id]=Math.max(0,cart[id]+ +t.dataset.d);if(!cart[id])delete cart[id];save()}
  else if(t.hasAttribute('data-dq')){const i=$('[data-qty] input');i.value=Math.max(1,(+i.value||1)+ +t.dataset.dq);nudge()}
  else if(t.hasAttribute('data-atc')){const id=$('[data-vid]').value;add(id,Math.max(1,+$('[data-qty] input').value||1))}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
// PDP: variant pills
const buy=$('[data-buy]');
function nudge(){const el=$('[data-nudge]');if(!el)return;const q=+$('[data-qty] input').value||1;const id=$('[data-vid]').value;const kg=V[id].kg*q+totals().kg;
  if(kg>=FREE_KG){el.textContent='✓ This adds up to free shipping.';el.classList.add('ok')}else{const left=Math.ceil((FREE_KG-kg)/V[id].kg);el.textContent=`Add ${left} more pack${left>1?'s':''} and shipping is free.`;el.classList.remove('ok')}}
if(buy){
  buy.addEventListener('change',e=>{const r=e.target.closest('input[name=v]');if(!r)return;
    $('[data-vid]').value=r.value;const p=+r.dataset.price;$('[data-price]').textContent=m(p);const s=$('[data-sprice]');if(s)s.textContent=m(p);
    const c=$('[data-compare]');if(c){if(r.dataset.compare){c.hidden=false;c.textContent=m(+r.dataset.compare)}else c.hidden=true}
    if(r.dataset.img){const li=$('[data-gal] li img');if(li){li.srcset='';li.src=buy.dataset.base+r.dataset.img+'-960.webp';li.onerror=()=>{li.onerror=null;li.src=buy.dataset.base+r.dataset.img+'-480.webp'}}$('[data-gal]').scrollTo({left:0,behavior:'smooth'})}
    nudge()});
  $('[data-qty] input').addEventListener('input',nudge);nudge();
  const st=$('[data-sticky]'),btn=$('[data-atc]');
  if(st&&'IntersectionObserver' in window){new IntersectionObserver(([en])=>{st.hidden=en.isIntersecting||en.boundingClientRect.top>0}).observe(btn)}
  const g=$('[data-gal]'),dots=$$('.gal-dots i');
  if(g&&dots.length){g.addEventListener('scroll',()=>{const i=Math.round(g.scrollLeft/(g.firstElementChild.offsetWidth+10));dots.forEach((d,k)=>d.classList.toggle('on',k===i))},{passive:true})}
}
render();
})();

(function(){var vs=document.querySelectorAll('video[data-v]');if(!vs.length)return;
var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches,sd=navigator.connection&&navigator.connection.saveData;
function st(v){v.parentNode.classList.toggle('on',!v.paused)}
vs.forEach(function(v){var b=v.parentNode;
b.querySelector('.vid-play').addEventListener('click',function(){if(v.paused){v.play()}else{v.pause()}});
v.addEventListener('click',function(){if(v.paused){v.play()}else{v.pause()}});
v.addEventListener('play',function(){st(v)});v.addEventListener('pause',function(){st(v)});
var sn=b.querySelector('.vid-snd');if(sn)sn.addEventListener('click',function(){v.muted=!v.muted;sn.setAttribute('aria-pressed',String(!v.muted));sn.setAttribute('aria-label',v.muted?'Turn sound on':'Turn sound off');sn.textContent=v.muted?'\u{1F507}':'\u{1F50A}';if(!v.muted&&v.paused)v.play()});
});
if(rm||sd||!('IntersectionObserver' in window))return;
var io=new IntersectionObserver(function(es){es.forEach(function(e){var v=e.target;if(e.isIntersecting){var p=v.play();if(p&&p.catch)p.catch(function(){})}else if(!v.paused){v.pause()}})},{threshold:.5});
vs.forEach(function(v){io.observe(v)});})();
