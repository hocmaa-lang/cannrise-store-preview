/* CANNRISE "First Light · v2" — interactive layer. Demo only: nothing is sent anywhere. */
(() => {
'use strict';
const D = document, R = D.documentElement.dataset.root || '', CR = window.CR || {}, X = window.CRX || {};
const $ = (s, el = D) => el.querySelector(s), $$ = (s, el = D) => [...el.querySelectorAll(s)];
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const money = n => '$' + (Math.round(n * 100) / 100).toFixed(2);
const IM = CR.img || {};
const img = (id, want = 480) => { const m = IM[id]; if (!m) return ''; const w = m.w.find(x => x >= want) || m.w[m.w.length - 1]; return `${R}assets/img/${id}-${w}.webp`; };
const VAR = {}; (CR.products || []).forEach(p => p.variants.forEach(v => { VAR[v.id] = {...v, p}; }));
const pad = n => String(n).padStart(2, '0');
const io = (els, fn, th = .25) => { if (!('IntersectionObserver' in window)) { els.forEach(fn); return; } const o = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { fn(e.target); o.unobserve(e.target); } }), {threshold: th}); els.forEach(e => o.observe(e)); };

/* ---------- ship-today countdown (2 PM ET, Mon–Fri) ---------- */
const etParts = d => { const f = new Intl.DateTimeFormat('en-US', {timeZone: 'America/New_York', hour12: false, weekday: 'short', hour: 'numeric', minute: 'numeric', second: 'numeric'}).formatToParts(d); const g = t => f.find(x => x.type === t).value; return {wd: g('weekday'), h: +g('hour') % 24, m: +g('minute'), s: +g('second')}; };
const shipText = () => {
  const p = etParts(new Date()), wk = !['Sat', 'Sun'].includes(p.wd);
  if (wk && p.h < 14) { const left = (14 * 3600) - (p.h * 3600 + p.m * 60 + p.s); const h = Math.floor(left / 3600), m = Math.floor(left % 3600 / 60); return `Order in ${h ? h + 'h ' : ''}${m}m · ships today`; }
  const next = p.wd === 'Fri' && p.h >= 14 || p.wd === 'Sat' || p.wd === 'Sun' ? 'Monday' : 'tomorrow';
  return `Order now · ships ${next}`;
};
const tickShip = () => $$('[data-shipcd]').forEach(e => { e.textContent = shipText(); });
tickShip(); setInterval(tickShip, 30000);

/* ---------- kit countdown ---------- */
const KIT = CR.kit;
const kitLeft = () => KIT ? Math.max(0, Date.parse(KIT.ends) - Date.now()) : 0;
const tickKit = () => {
  const ms = kitLeft(), s = Math.floor(ms / 1000), d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60), sec = s % 60;
  $$('[data-kitcd]').forEach(el => { const u = el.querySelectorAll('b'); if (u.length >= 4) { u[0].textContent = d; u[1].textContent = pad(h); u[2].textContent = pad(m); u[3].textContent = pad(sec); } else el.textContent = `${d}d ${pad(h)}h ${pad(m)}m ${pad(sec)}s`; });
};
if (KIT) { tickKit(); setInterval(tickKit, 1000); }

/* ---------- hotspots ---------- */
$$('.hot button').forEach(b => b.addEventListener('click', e => { e.stopPropagation(); const on = b.getAttribute('aria-expanded') === 'true'; $$('.hot button').forEach(x => x.setAttribute('aria-expanded', 'false')); b.setAttribute('aria-expanded', String(!on)); }));
D.addEventListener('click', () => $$('.hot button').forEach(x => x.setAttribute('aria-expanded', 'false')));
D.addEventListener('keydown', e => { if (e.key === 'Escape') $$('.hot button').forEach(x => x.setAttribute('aria-expanded', 'false')); });

/* ---------- drop timeline + notify (demo) ---------- */
io($$('.drops'), el => el.classList.add('in'), .3);
$$('form[data-notify]').forEach(f => f.addEventListener('submit', e => { e.preventDefault(); const i = $('input', f); if (!i.value || !i.checkValidity()) { i.focus(); i.reportValidity && i.reportValidity(); return; } f.outerHTML = `<p class="ok" role="status">✓ You're on the list. One email when Kit #3 drops. (Demo: nothing was sent.)</p>`; }));

/* ---------- multi-add (kits & planner) ---------- */
const addMany = (btn, items) => { const list = items.filter(([v]) => VAR[v]); if (!list.length) return; list.slice(0, -1).forEach(([v, q]) => X.addQuiet && X.addQuiet(v, q)); const [lv, lq] = list[list.length - 1]; X.add ? X.add(btn, lv, lq) : null; };

/* ---------- planner ---------- */
const PL = $('[data-planner]');
if (PL) {
  const V = {bag1: '48654499840241', bag2: '48654499873009', r5: '48654603583729', r7: '48654603616497', r10: '48654603649265', t33: '48654658830577', t70: '48654658863345', kit: '67909660639473'};
  const st = {space: 'balcony', crop: 'veg', n: 6};
  const pr = id => VAR[id] ? VAR[id].price : 0;
  const riserPacks = n => { let best = null; for (let a = 0; a <= 4; a++) for (let b = 0; b <= 3; b++) for (let c = 0; c <= 3; c++) { const cnt = a * 5 + b * 7 + c * 10; if (cnt < n) continue; const cost = a * pr(V.r5) + b * pr(V.r7) + c * pr(V.r10); const k = cost + (cnt - n) * .01; if (!best || k < best.k) best = {a, b, c, cost, cnt, k}; } return best; };
  const SPACES = {balcony: {label: 'Balcony · top view', rail: true, cols: 6}, patio: {label: 'Patio / deck · top view', rail: false, cols: 7}, window: {label: 'Indoor window · top view', rail: false, cols: 5, win: true}, greenhouse: {label: 'Greenhouse bench · top view', rail: false, cols: 8, bench: true}};
  const calc = () => {
    const n = st.n, items = [];
    let big = st.crop === 'veg' ? n : st.crop === 'mix' ? Math.ceil(n / 2) : 0, small = n - big;
    const p2 = Math.ceil(big / 5), p1 = Math.ceil(small / 5);
    if (p1) items.push({v: V.bag1, q: p1, why: `${small} plant${small > 1 ? 's' : ''} · herbs & greens`, img: 'cut_coco_kit'});
    if (p2) items.push({v: V.bag2, q: p2, why: `${big} plant${big > 1 ? 's' : ''} · tomatoes, peppers, kale`, img: 'p3_00'});
    const rp = riserPacks(n);
    [['r10', rp.c], ['r7', rp.b], ['r5', rp.a]].forEach(([k, q]) => { if (q) items.push({v: V[k], q, why: `one riser under every bag (${rp.cnt} panels)`, img: VAR[V[k]].img}); });
    if (st.crop !== 'herbs') { items.push({v: V.t33, q: 1, why: '12 cm loop · stems to stakes & railings', img: 'p0_00'}); if (big > 6) items.push({v: V.t70, q: 1, why: '8 cm loop · young stems & side shoots', img: 'p0_06'}); }
    const total = items.reduce((s, i) => s + pr(i.v) * i.q, 0), coco = p1 + p2;
    return {items, total, coco, free: total >= CR.ship.free || coco >= CR.ship.cocoPacks, big, small};
  };
  const deck = (n, big) => {
    const S = SPACES[st.space], W = 800, H = 450, cols = Math.min(S.cols, Math.max(3, Math.ceil(Math.sqrt(n * 1.8)))), rows = Math.ceil(n / cols);
    const cell = Math.min((W - 120) / cols, (H - (S.rail ? 150 : 110)) / rows), y0 = S.rail ? 120 : 70, x0 = (W - cell * cols) / 2;
    let g = '';
    for (let i = 0; i < 14; i++) g += `<rect x="0" y="${i * 34}" width="${W}" height="33" fill="${i % 2 ? '#2a5a43' : '#285640'}"/>`;
    if (S.rail) g += `<rect x="0" y="40" width="${W}" height="10" fill="#0f2a1c"/>${Array.from({length: 26}, (_, i) => `<rect x="${i * 32 + 6}" y="40" width="4" height="54" fill="#0f2a1c" opacity=".7"/>`).join('')}<text x="${W - 20}" y="30" text-anchor="end" fill="#c9d2be" font-size="14" font-family="Inter,sans-serif" letter-spacing="2">RAILING</text>`;
    if (S.win) g += `<rect x="${W / 2 - 220}" y="14" width="440" height="34" rx="3" fill="#EDC97E" opacity=".35"/><text x="${W / 2}" y="36" text-anchor="middle" fill="#F8F3E6" font-size="13" font-family="Inter,sans-serif" letter-spacing="2">WINDOW · LIGHT</text>`;
    if (S.bench) g += `<rect x="30" y="${y0 - 26}" width="${W - 60}" height="${rows * cell + 52}" rx="6" fill="#1a3d2c" stroke="#c9d2be" stroke-opacity=".25"/>`;
    for (let i = 0; i < n; i++) {
      const r = Math.floor(i / cols), c = i % cols, cx = x0 + c * cell + cell / 2, cy = y0 + r * cell + cell / 2, sq = cell * .86, isBig = i < big, rad = sq * (isBig ? .42 : .34);
      const leaf = isBig ? '#A5B83C' : '#8fb15a', d = RM ? 0 : i * 40;
      g += `<g class="pot" style="transform-origin:${cx}px ${cy}px;animation:${RM ? 'none' : `popin .5s ${d}ms both`}"><rect x="${cx - sq / 2}" y="${cy - sq / 2}" width="${sq}" height="${sq}" rx="4" fill="#151715"/>${Array.from({length: 4}, (_, k) => `<line x1="${cx - sq / 2 + 6}" x2="${cx + sq / 2 - 6}" y1="${cy - sq / 2 + (k + 1) * sq / 5}" y2="${cy - sq / 2 + (k + 1) * sq / 5}" stroke="#2c2f2c" stroke-width="2"/>`).join('')}<circle cx="${cx}" cy="${cy}" r="${rad}" fill="#8a5a3c"/><circle cx="${cx}" cy="${cy}" r="${rad * .8}" fill="#5e3b26"/>${[0, 72, 144, 216, 288].map(a => `<ellipse cx="${cx + Math.cos(a * Math.PI / 180) * rad * .42}" cy="${cy + Math.sin(a * Math.PI / 180) * rad * .42}" rx="${rad * .42}" ry="${rad * .22}" transform="rotate(${a} ${cx + Math.cos(a * Math.PI / 180) * rad * .42} ${cy + Math.sin(a * Math.PI / 180) * rad * .42})" fill="${leaf}"/>`).join('')}${isBig && st.crop !== 'herbs' ? `<circle cx="${cx + rad * .55}" cy="${cy - rad * .55}" r="${rad * .14}" fill="#C97C4C"/>` : ''}</g>`;
    }
    return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${n} grow bags on plant risers, ${S.label}"><style>@keyframes popin{from{opacity:0;transform:scale(.4)}to{opacity:1;transform:none}}</style>${g}</svg><span class="lbl">${S.label} · ${n} bag${n > 1 ? 's' : ''}</span>`;
  };
  const render = () => {
    const c = calc();
    $('[data-deck]', PL).innerHTML = deck(st.n, c.big);
    $('[data-pl-list]', PL).innerHTML = c.items.map(i => { const v = VAR[i.v]; return `<li><img src="${img(i.img, 240)}" alt="" width="56" height="56" loading="lazy"><div><b>${i.q} × ${v.p.short}${v.p.variants.length > 1 ? ' · ' + v.title.replace('Modular ', '').replace(' / ', ' · ') : ''}</b><span>${i.why}</span></div><div class="pr">${money(v.price * i.q)}<small>${v.per || ''}</small></div></li>`; }).join('');
    $('[data-pl-total]', PL).innerHTML = `${money(c.total)}<small>${c.free ? 'Ships free in the continental US' : `+ $5.99 shipping · ${money(CR.ship.free - c.total)} away from free`}</small>`;
    $('[data-pl-ship] i', PL).style.width = Math.min(100, c.total / CR.ship.free * 100) + '%';
    $('[data-pl-n]', PL).textContent = st.n;
    const nudge = $('[data-kitnudge]', PL), kitOn = kitLeft() > 0 && st.crop !== 'herbs' && st.n >= 4 && st.n <= 6;
    nudge.classList.toggle('on', kitOn);
    if (kitOn) nudge.innerHTML = `<b>Smarter for ${st.n} plants:</b> Kit #2 has 5 two-gallon bags, 5 risers and 103 ties for <b>${money(pr(V.kit))}</b> · this week only. <a href="${R}products/balcony-garden-kit.html">See the kit →</a>`;
    PL._items = c.items.map(i => [i.v, i.q]);
  };
  $$('[data-space]', PL).forEach(b => b.addEventListener('click', () => { st.space = b.dataset.space; $$('[data-space]', PL).forEach(x => x.setAttribute('aria-pressed', x === b)); render(); }));
  $$('[data-crop]', PL).forEach(b => b.addEventListener('click', () => { st.crop = b.dataset.crop; $$('[data-crop]', PL).forEach(x => x.setAttribute('aria-pressed', x === b)); render(); }));
  const rng = $('[data-pl-range]', PL); rng.addEventListener('input', () => { st.n = +rng.value; render(); });
  $('[data-pl-add]', PL).addEventListener('click', e => addMany(e.currentTarget, PL._items || []));
  render();
}

/* ---------- zone calendar ---------- */
const ZN = $('[data-zones]');
if (ZN) {
  // typical last / first frost month per USDA zone (1 = Jan). 0 = frost-free in practice.
  const Z = {3: [6, 9], 4: [5, 9], 5: [5, 10], 6: [4, 10], 7: [4, 11], 8: [3, 11], 9: [2, 12], 10: [0, 0], 11: [0, 0]};
  const COL = {3: '#cfd8c4', 4: '#c4d3a9', 5: '#b9cd8f', 6: '#adc675', 7: '#A5B83C', 8: '#d9c27a', 9: '#EDC97E', 10: '#dfa36f', 11: '#C97C4C'};
  const M = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];
  const TXT = {
    cold: {now: ['Outdoor season is done. Bring herbs and greens inside.', 'Basil, parsley, lettuce and microgreens in 1-gallon bags by your brightest window.', 'Set each bag on a riser so watering never reaches the floor.'], next: ['Order seeds and plan the beds.', 'Late in the month, start onions and leeks indoors.'], gear: ['Coco grow bags, 1 gal', 'products/coco-coir-grow-bags.html']},
    mid: {now: ['Indoor herbs and greens by a sunny window.', 'Outdoors: clear spent plants and store stakes and ties for spring.'], next: ['Start onions and leeks indoors.', 'Peppers follow in February: they are slow.'], gear: ['Plant risers', 'products/plant-riser-square.html']},
    warm: {now: ['Cool-season time outdoors: lettuce, kale, spinach, cilantro.', 'Give bags full sun; water less as the days shorten.'], next: ['Start tomatoes and peppers indoors for spring.', 'Keep sowing greens every 2–3 weeks.'], gear: ['Balcony Garden Kit', 'products/balcony-garden-kit.html']},
    hot: {now: ['Prime season: tomatoes, peppers, herbs and kale outdoors.', 'Tie tomatoes to their stakes as they climb; loosen nothing, the ties stretch.'], next: ['Keep planting. Succession-sow greens.', 'Mulch the top of each bag to hold moisture.'], gear: ['Anchor plant ties', 'products/anchor-plant-ties.html']}
  };
  const grp = z => z <= 5 ? 'cold' : z <= 7 ? 'mid' : z <= 9 ? 'warm' : 'hot';
  const now = new Date().getMonth();
  const draw = z => {
    const [lf, ff] = Z[z];
    $$('.zpick button', ZN).forEach(b => b.setAttribute('aria-pressed', +b.dataset.z === z));
    $('[data-zmonths]', ZN).innerHTML = M.map((m, i) => { const mo = i + 1; let cls = ''; if (!lf) cls = 'grow'; else if (mo >= lf && mo <= ff) cls = 'grow'; else if (mo >= lf - 2 && mo < lf) cls = 'start'; return `<div class="${cls}${i === now ? ' now' : ''}" title="${['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][i]}"><span>${m}</span></div>`; }).join('');
    const t = TXT[grp(z)], mn = new Date().toLocaleString('en-US', {month: 'long'}), nx = new Date(new Date().getFullYear(), now + 1, 1).toLocaleString('en-US', {month: 'long'});
    $('[data-zcards]', ZN).innerHTML = `<div class="zc"><p class="eyebrow">Zone ${z} · now</p><h3>${mn}</h3><ul>${t.now.map(x => `<li>${x}</li>`).join('')}</ul><div class="gear">Gear for this: <a href="${R}${t.gear[1]}">${t.gear[0]} →</a></div></div><div class="zc"><p class="eyebrow">Zone ${z} · coming up</p><h3>${nx}</h3><ul>${t.next.map(x => `<li>${x}</li>`).join('')}</ul><div class="gear">Frost-free window: <b>${lf ? `${new Date(2026, lf - 1, 1).toLocaleString('en-US', {month: 'short'})} –${new Date(2026, ff - 1, 1).toLocaleString('en-US', {month: 'short'})}` : 'most of the year'}</b></div></div>`;
    try { localStorage.setItem('cannrise_demo_zone', z); } catch (e) {}
  };
  $('.zpick', ZN).innerHTML = Object.keys(Z).map(z => `<button type="button" data-z="${z}" style="background:${COL[z]}" aria-pressed="false" aria-label="USDA zone ${z}">${z}</button>`).join('');
  $$('.zpick button', ZN).forEach(b => b.addEventListener('click', () => draw(+b.dataset.z)));
  let z0 = 7; try { z0 = +localStorage.getItem('cannrise_demo_zone') || 7; } catch (e) {}
  draw(z0);
}

/* ---------- kit page ---------- */
const KP = $('[data-kitpage]');
if (KP) {
  const main = $('.kp-main img', KP);
  $$('.kp-th button', KP).forEach(b => b.addEventListener('click', () => { $$('.kp-th button', KP).forEach(x => x.setAttribute('aria-pressed', x === b)); main.style.opacity = 0; setTimeout(() => { main.src = img(b.dataset.img, 1080); main.alt = b.dataset.alt || ''; main.style.opacity = 1; }, 160); }));
  io($$('.vbar'), el => el.classList.add('in'), .4);
  const st = $('.k-sticky'), buy = $('.kp-atc');
  if (st && buy && 'IntersectionObserver' in window) new IntersectionObserver(([e]) => st.classList.toggle('on', !e.isIntersecting && e.boundingClientRect.top < 0)).observe(buy);
}
})();
