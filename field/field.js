/* CANNRISE — Concept 03 "Field Supply". Demo only: no network calls, nothing is sent or charged. Cart shares storage with the other demo pages. */
(() => {
'use strict';
const D = document, CR = window.CR || {products: [], img: {}}, $ = (s, e = D) => e.querySelector(s), $$ = (s, e = D) => [...e.querySelectorAll(s)];
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches, money = n => '$' + n.toFixed(2), pad = n => String(n).padStart(2, '0');
const A = '../wow/assets/img/';
const img = (id, want = 240) => { const m = CR.img[id]; if (!m) return ''; const w = m.w.find(x => x >= want) || m.w[m.w.length - 1]; return `${A}${id}-${w}.webp`; };
const VAR = {}; CR.products.forEach(p => p.variants.forEach(v => { VAR[v.id] = {...v, p}; }));

requestAnimationFrame(() => setTimeout(() => D.body.classList.add('ready'), 60));

/* clocks */
const et = () => { const f = new Intl.DateTimeFormat('en-US', {timeZone: 'America/New_York', hour12: false, weekday: 'short', hour: 'numeric', minute: '2-digit', second: '2-digit'}).formatToParts(new Date()); const g = t => f.find(x => x.type === t).value; return {wd: g('weekday'), h: +g('hour') % 24, m: +g('minute'), s: +g('second')}; };
const tick = () => {
  const p = et(); $$('[data-clock]').forEach(e => e.textContent = `${pad(p.h)}:${pad(p.m)} ET`);
  const wk = !['Sat', 'Sun'].includes(p.wd); let t;
  if (wk && p.h < 14) { const left = 14 * 3600 - (p.h * 3600 + p.m * 60 + p.s); t = `Ships today · order in ${pad(Math.floor(left / 3600))}:${pad(Math.floor(left % 3600 / 60))}:${pad(left % 60)}`; }
  else t = `Order now · ships ${p.wd === 'Fri' || p.wd === 'Sat' || p.wd === 'Sun' ? 'Monday' : 'tomorrow'}`;
  $$('[data-ship],[data-ship2]').forEach(e => e.textContent = t);
  if (CR.kit) { const ms = Math.max(0, Date.parse(CR.kit.ends) - Date.now()), s = Math.floor(ms / 1000); $$('[data-kitcd]').forEach(e => e.textContent = ms ? `${pad(Math.floor(s / 86400))}D ${pad(Math.floor(s % 86400 / 3600))}H ${pad(Math.floor(s % 3600 / 60))}M ${pad(s % 60)}S` : 'ISSUE CLOSED'); }
};
tick(); setInterval(tick, 1000);

/* reveal */
$$('.sec-h, .i-head, .parts li, .receipt, .next>div, .rows li, .c-grid, .sheet, .origin>div, .sign>*, .h-specs>div').forEach(e => e.classList.add('rv'));
if ('IntersectionObserver' in window && !RM) { const o = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); o.unobserve(e.target); } }), {threshold: .12, rootMargin: '0px 0px -6% 0px'}); $$('.rv').forEach((e, i) => { e.style.transitionDelay = (i % 4) * 70 + 'ms'; o.observe(e); }); } else $$('.rv').forEach(e => e.classList.add('in'));

/* hero parallax */
const hf = $('[data-parallax] .ph img');
if (hf && !RM) addEventListener('scroll', () => { const y = Math.min(scrollY, 900); hf.style.transform = `scale(1.03) translateY(${y * .08}px)`; }, {passive: true});

/* catalog hover image */
const hi = $('.hover-img'), hiImg = hi && $('img', hi);
if (hi && matchMedia('(pointer:fine)').matches) {
  let x = 0, y = 0, cx = 0, cy = 0, raf;
  const loop = () => { cx += (x - cx) * .14; cy += (y - cy) * .14; hi.style.left = cx + 'px'; hi.style.top = cy + 'px'; raf = requestAnimationFrame(loop); };
  $$('[data-hoverimg] a').forEach(a => { a.addEventListener('mouseenter', e => { hiImg.src = a.dataset.img; x = cx = e.clientX; y = cy = e.clientY; hi.classList.add('on'); cancelAnimationFrame(raf); loop(); }); a.addEventListener('mousemove', e => { x = e.clientX + 170; y = e.clientY; }); a.addEventListener('mouseleave', () => { hi.classList.remove('on'); setTimeout(() => cancelAnimationFrame(raf), 300); }); });
}

/* pinned horizontal moves */
const mv = $('.moves'), track = $('.mv-track'), prog = $('.mv-prog i');
const desk = () => innerWidth > 860;
const onMv = () => { if (!mv || !desk()) return; const r = mv.getBoundingClientRect(), total = mv.offsetHeight - innerHeight, p = Math.min(1, Math.max(0, -r.top / total)); const dist = track.scrollWidth - innerWidth + 40; track.style.transform = `translateX(${-p * Math.max(0, dist)}px)`; prog.style.width = p * 100 + '%'; };
addEventListener('scroll', onMv, {passive: true}); addEventListener('resize', onMv); onMv();
const vid = $('.mv video');
if (vid && 'IntersectionObserver' in window) new IntersectionObserver(([e]) => { if (e.isIntersecting) { if (!vid.src) vid.src = vid.dataset.src; if (!RM) vid.play().catch(() => {}); } else vid.pause(); }, {threshold: .3}).observe(vid);

/* cart */
const KEY = 'cannrise_demo_cart';
const Cart = { get() { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } }, set(c) { try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) {} render(); }, add(v, q = 1) { const c = this.get(), l = c.find(x => x.v === v); l ? l.q = Math.min(99, l.q + q) : c.push({v, q}); this.set(c); } };
const cart = $('#cart');
const openCart = () => { cart.setAttribute('aria-hidden', 'false'); setTimeout(() => $('[data-cart-close]', cart).focus(), 50); };
const closeCart = () => cart.setAttribute('aria-hidden', 'true');
const render = () => {
  const ls = Cart.get().filter(l => VAR[l.v]), sub = ls.reduce((s, l) => s + VAR[l.v].price * l.q, 0), n = ls.reduce((s, l) => s + l.q, 0);
  const coco = ls.filter(l => VAR[l.v].p.line === 'coco').reduce((s, l) => s + l.q, 0), free = sub >= CR.ship.free || coco >= CR.ship.cocoPacks;
  $$('[data-count]').forEach(e => e.textContent = `(${n})`);
  $('[data-lines]').innerHTML = ls.length ? ls.map(l => { const V = VAR[l.v]; return `<div class="c-line"><img src="${img(V.img, 240)}" alt="" width="64" height="64"><div><b>${V.p.short}</b>${V.title === 'Default Title' ? 'Kit' : V.title}<div class="q"><button type="button" data-q="${l.v}:-1" aria-label="Decrease">−</button><span>${l.q}</span><button type="button" data-q="${l.v}:1" aria-label="Increase">+</button></div></div><div>${money(V.price * l.q)}</div></div>`; }).join('') : '<p class="c-empty">Your cart is empty. Start with Issue 02.</p>';
  $('[data-sub]').textContent = money(sub);
  $('[data-meter]').style.width = (free ? 100 : Math.min(100, sub / CR.ship.free * 100)) + '%';
  $('[data-meter-t]').textContent = !ls.length ? 'Free shipping at $99 or 4 coco packs' : free ? 'Free shipping unlocked' : `${money(CR.ship.free - sub)} to free shipping`;
};
D.addEventListener('click', e => {
  const q = e.target.closest('[data-q]'); if (q) { const [v, d] = q.dataset.q.split(':'); const c = Cart.get(), l = c.find(x => x.v === v); if (l) { l.q += +d; Cart.set(c.filter(x => x.q > 0)); } return; }
  if (e.target.closest('[data-cart-open]')) { openCart(); return; }
  if (e.target.closest('[data-cart-close]')) { closeCart(); return; }
  const a = e.target.closest('[data-add]'); if (a) { Cart.add(a.dataset.add, 1); flash(a); openCart(); }
});
D.addEventListener('keydown', e => { if (e.key === 'Escape') closeCart(); });
addEventListener('storage', e => e.key === KEY && render());
const flash = b => { const t = b.innerHTML; b.innerHTML = 'Added ✓'; setTimeout(() => b.innerHTML = t, 1300); };
render();

/* notify forms (demo) */
$$('form[data-notify]').forEach(f => f.addEventListener('submit', e => { e.preventDefault(); const i = $('input', f); if (!i.checkValidity() || !i.value) { i.reportValidity(); return; } f.innerHTML = '<p class="ok" role="status">✓ Noted. You\'ll hear from us when it matters. (Demo: nothing was sent.)</p>'; }));

/* calculator */
const C = $('[data-calc]');
if (C) {
  const V = {b1: '48654499840241', b2: '48654499873009', r5: '48654603583729', r7: '48654603616497', r10: '48654603649265', t33: '48654658830577', t70: '48654658863345', kit: '67909660639473'};
  const pr = id => VAR[id] ? VAR[id].price : 0, st = {n: 6, crop: 'veg'};
  const risers = n => { let best; for (let a = 0; a <= 4; a++) for (let b = 0; b <= 3; b++) for (let c = 0; c <= 3; c++) { const k = a * 5 + b * 7 + c * 10; if (k < n) continue; const cost = a * pr(V.r5) + b * pr(V.r7) + c * pr(V.r10) + (k - n) * .01; if (!best || cost < best.cost) best = {a, b, c, cost, k}; } return best; };
  let items = [];
  const draw = () => {
    const n = st.n, big = st.crop === 'veg' ? n : st.crop === 'mix' ? Math.ceil(n / 2) : 0, small = n - big;
    items = [];
    if (small) items.push([V.b1, Math.ceil(small / 5), `${small} × herbs & greens`]);
    if (big) items.push([V.b2, Math.ceil(big / 5), `${big} × tomatoes, peppers`]);
    const r = risers(n); [['r10', r.c], ['r7', r.b], ['r5', r.a]].forEach(([k, q]) => q && items.push([V[k], q, `${r.k} risers, one per bag`]));
    if (st.crop !== 'herbs') { items.push([V.t33, 1, 'stems to stakes']); if (big > 6) items.push([V.t70, 1, 'young stems']); }
    const tot = items.reduce((s, [v, q]) => s + pr(v) * q, 0), coco = items.filter(([v]) => v === V.b1 || v === V.b2).reduce((s, [, q]) => s + q, 0), free = tot >= CR.ship.free || coco >= CR.ship.cocoPacks;
    $('[data-c-n]', C).textContent = n;
    $('[data-c-list]', C).innerHTML = items.map(([v, q, why]) => { const X = VAR[v]; return `<tr><td>${q} × ${X.p.short.replace(' · 5-Pack', '')}${X.p.variants.length > 1 ? ' · ' + X.title.replace('Modular ', '').replace(' / ', ' · ') : ''}<small>${why}</small></td><td>${money(X.price * q)}</td></tr>`; }).join('');
    $('[data-c-total]', C).textContent = money(tot);
    const kitLive = CR.kit && Date.now() < Date.parse(CR.kit.ends);
    $('[data-c-note]', C).innerHTML = kitLive && st.crop !== 'herbs' && n >= 4 && n <= 6 ? `For ${n} plants, <a href="#kit">Issue 02</a> does it for ${money(pr(V.kit))}: 5 bags, 5 risers, 103 ties.` : free ? 'Ships free in the continental US.' : `+ $5.99 freight · ${money(CR.ship.free - tot)} from free.`;
    $('[data-c-viz]', C).innerHTML = Array.from({length: n}, (_, i) => `<span class="${i < big ? '' : 's'} g" style="animation-delay:${i * 25}ms"></span>`).join('');
  };
  const rng = $('[data-c-range]', C); rng.addEventListener('input', () => { st.n = +rng.value; draw(); });
  $$('[data-c-crop]', C).forEach(b => b.addEventListener('click', () => { st.crop = b.dataset.cCrop; $$('[data-c-crop]', C).forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); }));
  $('[data-c-add]', C).addEventListener('click', e => { const c = Cart.get(); items.forEach(([v, q]) => { const l = c.find(x => x.v === v); l ? l.q += q : c.push({v, q}); }); Cart.set(c); flash(e.currentTarget); openCart(); });
  draw();
}
})();
