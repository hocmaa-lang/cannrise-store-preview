// Cannrise "Clean" concept: static, light, fast. Run: node build.js
const fs = require('fs');
const path = require('path');
const IMGDIR = path.join(__dirname, '..', 'wow', 'assets', 'img');
const files = fs.readdirSync(IMGDIR);
const widths = k => files.filter(f => f.startsWith(k + '-') && f.endsWith('.webp'))
  .map(f => +f.slice(k.length + 1, -5)).filter(n => n > 0).sort((a, b) => a - b);

const SHOP = 'https://cannrise.com';
const CDN_K3 = 'https://cdn.shopify.com/s/files/1/0813/0795/9537/files/Kit3_TieTrain_square_1080_v2.png?v=1797260748';
const CDN_K1 = 'https://cdn.shopify.com/s/files/1/0813/0795/9537/files/InstantGardenKit_main.png?v=1796305173';

// ---------- data (prices/IDs/weights pulled from Shopify Admin API 27-Dec-2026) ----------
const P = [
  { slug: 'coco-grow-bags', name: 'Coco Coir Grow Bags', sub: '5-pack · pre-filled · 1 or 2 gallon', cat: 'bags',
    rating: [4.3, 45], card: 'p3_00', alt: 'C_basil',
    gallery: ['cut_coco_kit', 'p3_00', 'C_basil', 'C_hero', 'C_step1', 'C_step2', 'C_step3', 'p3_01', 'p3_02'],
    opt: 'Bag size',
    variants: [
      { id: '48654499840241', label: '1 gallon', meta: 'Herbs, lettuce, strawberries', price: 29.99, kg: 5, img: 'cut_coco_kit' },
      { id: '48654499873009', label: '2 gallon', meta: 'Peppers, tomatoes, kale', price: 41.99, kg: 10, img: 'p3_00' }],
    lead: 'The bag is the pot. Open it, pour in water, and the coir inside expands to fill it in minutes. Then plant.',
    bullets: ['No bucket, no soaking, no transfer: the coir is already inside the bag',
      'Ready in 3–5 minutes: compressed coir expands to roughly 10× its packed volume',
      'pH 5.8–6.8, 20–30% air porosity, 0% peat',
      'Pre-cut drainage holes and UV-protected film for outdoor use'],
    acc: [['How it works', 'Open the top. Pour water straight into the bag. The coir swells and fills it on its own. Level it off and plant one crop per bag: basil, peppers, strawberries, lettuce, tomatoes.'],
      ['What’s in the box', 'Five grow bags, each pre-filled with a compressed brick of coconut coir. Choose 1 gallon or 2 gallon bags.'],
      ['Shipping', 'Flat $5.99 in the US. Free on orders $99+ or 4+ coco packs.']] },

  { slug: 'anchor-plant-ties', name: 'Anchor Rubber Plant Ties', sub: 'Tool-free loop & anchor · 5 sizes', cat: 'ties',
    rating: [4.6, 107], card: 'p0_00', alt: 'B_done1',
    gallery: ['p0_00', 'B_done1', 'B_wrap1', 'B_lock2', 'B_macro', 'p0_01', 'p0_02', 'p0_03'],
    opt: 'Loop size',
    variants: [
      { id: '48654658830577', label: '12 cm', meta: '33 ties · all-rounder', price: 19.99, kg: .05, img: 'p0_00' },
      { id: '48654658863345', label: '8 cm', meta: '70 ties · thin stems', price: 19.99, kg: .05, img: 'p0_06' },
      { id: '48654658896113', label: '5 cm', meta: '110 ties · herbs, fine stems', price: 19.99, compare: 20.99, kg: .05, img: 'p0_07' },
      { id: '48654658961649', label: '14 cm', meta: '155 ties · heavier canes', price: 39.99, kg: .05, img: 'p0_09' },
      { id: '48654658928881', label: '16 cm', meta: '140 ties · thick trunks', price: 39.99, kg: .05, img: 'p0_08' }],
    lead: 'Wrap the band around the stem and the support, hook the anchor, done. It stretches with the plant, so it holds without cutting in.',
    bullets: ['Tool-free loop-and-anchor design: installs in seconds',
      'Flexible rubber that won’t girdle or cut into stems',
      'UV-protected for outdoor use in sun and rain',
      'For vines, tomatoes, roses, fruit trees and trellises. Made in Spain'],
    acc: [['Which size?', '5 cm for herbs and fine stems · 8 cm for young shoots · 12 cm the all-rounder (stem + stake up to about 2 cm) · 14 cm for heavier canes · 16 cm for thicker trunks.'],
      ['Shipping', 'Flat $5.99 in the US. Free on orders $99+.']] },

  { slug: 'plant-riser', name: 'Plant Riser · Square Panel', sub: 'Lift pots off the floor · black or white', cat: 'risers',
    rating: [4.4, 203], card: 'p1_08', alt: 'L_bag_on_riser',
    gallery: ['p1_08', 'L_bag_on_riser', 'S_bag_on_panel2', 'cut_sq_three', 'p1_00', 'p1_01', 'p1_02', 'p1_06'],
    opt: 'Pack',
    variants: [
      { id: '48654603583729', label: 'Black · 5', meta: '5 panels', price: 39.99, kg: .05, img: 'p1_08' },
      { id: '48654603616497', label: 'Black · 7', meta: '7 panels', price: 44.99, kg: .5, img: 'p1_09' },
      { id: '48654603649265', label: 'Black · 10', meta: '10 panels', price: 49.99, kg: .5, img: 'p1_10' },
      { id: '48728968757489', label: 'White · 5', meta: '5 panels', price: 39.99, kg: .05, img: 'p1_06' },
      { id: '48728968790257', label: 'White · 7', meta: '7 panels', price: 44.99, kg: .05, img: 'p1_06' },
      { id: '48728968823025', label: 'White · 10', meta: '10 panels', price: 49.99, kg: .05, img: 'p1_06' }],
    lead: 'One panel under each pot or grow bag. Water drains out the bottom, air gets under the roots, and your deck stays clean.',
    bullets: ['Lifts pots so excess water drains fast: no puddles, no soggy roots',
      'Air under the pot helps roots breathe',
      'Snap-together panels fit any pot or grow bag',
      'Polypropylene with built-in UV protection'],
    acc: [['Where to use it', 'Balconies, patios, decks, greenhouses and indoor grow tents. Under grow bags, plastic pots and planters.'],
      ['Shipping', 'Flat $5.99 in the US. Free on orders $99+.']] },

  { slug: 'plant-riser-connector', name: 'Plant Riser · Connector Panel', sub: 'Long panels that link under a whole row', cat: 'risers',
    rating: [4.0, 41], card: 'p2_00', alt: 'M_planters',
    gallery: ['p2_00', 'M_planters', 'p2_01', 'p2_02', 'p2_03', 'p2_05', 'p2_06'],
    opt: 'Pack',
    variants: [
      { id: '48654603583729', label: '5 pack', meta: 'Modular black', price: 49.99, kg: .05, img: 'p2_00', alias: 'mod5' },
      { id: '48654603616497', label: '7 pack', meta: 'Modular black', price: 54.99, kg: .5, img: 'p2_05', alias: 'mod7' },
      { id: '48654603649265', label: '10 pack', meta: 'Modular black', price: 59.99, kg: .5, img: 'p2_06', alias: 'mod10' }],
    lead: 'Long panels that click together end to end, so you can lift a whole row of planters and grow bags at once.',
    bullets: ['Links end to end under long planters and rows of bags',
      'Drains water and keeps air moving under every pot',
      'UV-protected polypropylene for outdoor use'],
    acc: [['Shipping', 'Flat $5.99 in the US. Free on orders $99+.']] },

  { slug: 'instant-garden-kit', name: 'Instant Garden Kit', sub: '10 grow bags + 70 plant ties', cat: 'kits', kit: true,
    card: 'kit1', cdn: CDN_K1, gallery: ['kit1', 'C_basil', 'B_done1'],
    variants: [{ id: '67806734942449', label: 'Kit', price: 69.99, compare: 91.97, kg: 15.05, img: 'kit1' }],
    lead: 'Everything it takes to start ten plants, in one box. No soil to haul, no pots to buy, nothing to mix.',
    bullets: ['5 coco grow bags, 1 gallon: herbs, lettuce, strawberries',
      '5 coco grow bags, 2 gallon: peppers, bush tomatoes, bigger herbs',
      '70 anchor rubber plant ties (8 cm / 3.14 in)'],
    acc: [['Shipping', 'Flat $5.99 in the US.']] },

  { slug: 'balcony-garden-kit', name: 'Balcony Garden Kit', sub: '5 grow bags + 5 risers + 103 ties', cat: 'kits', kit: true,
    card: 'kit2', gallery: ['kit2', 'k2_bags', 'k2_risers', 'k2_ties', 'k2_extra'],
    variants: [{ id: '67909660639473', label: 'Kit', price: 92.99, compare: 121.96, kg: 10.15, img: 'kit2' }],
    lead: 'A small-space garden in one box: bags that are their own pots, risers that lift them off the deck, and ties for everything that climbs.',
    bullets: ['5 coco grow bags, 2 gallon: peppers, patio tomatoes, kale',
      '5 plant risers (black): drainage and airflow under each bag',
      '70 + 33 anchor rubber plant ties for stems, stakes and railings'],
    acc: [['Shipping', 'Flat $5.99 in the US. Free on orders $99+.']] },

  { slug: 'tie-and-train-kit', name: 'Tie & Train Kit', sub: '3 packs of plant ties · 3 sizes', cat: 'kits', kit: true,
    card: null, cdn: CDN_K3, gallery: [],
    variants: [{ id: '68003796189425', label: 'Kit', price: 47.99, compare: 59.97, kg: .15, img: null }],
    lead: 'Everything you need to guide vines, tomatoes, roses and climbing plants up a trellis, stake or fence.',
    bullets: ['33 ties, 12 cm (4.72 in)', '70 ties, 8 cm (3.14 in)', '110 ties, 5 cm (1.96 in)'],
    acc: [['Shipping', 'Flat $5.99 in the US. Free on orders $99+.']] },
];
// Connector variant IDs above were placeholders: real ones are on the modular product.
const MODULAR = { mod5: '48654575796465', mod7: '48654575829233', mod10: '48654575862001' };
P.find(p => p.slug === 'plant-riser-connector').variants.forEach(v => v.id = MODULAR[v.alias]);

// ---------- reviews: from Clients/Cannrise/reviews-dec26/data (reviews.json + public.json, pulled 16-Dec-2026) ----------
// Quotes are verbatim excerpts ("…" = cut). Verified purchases only. No load numbers, no lifespan numbers (brand rules).
const REV = {
  'anchor-plant-ties': {
    hist: [76, 13, 9, 2, 0],
    aspects: [['Quality', 10], ['Easy to use', 8], ['Works as described', 7], ['Secure hold', 6], ['Durable', 5], ['Reusable', 5]],
    quotes: [
      { s: 5, t: 'Tough enough for high-UV conditions and gentle on tender vines!', q: 'These rubber vine ties have quickly become an essential everyday tool on the property… They don’t cut into, rub, or girdle the vines or tender new shoots… These hold up significantly better than most other rubber products I’ve tried, retaining their elasticity and strength season after season.', a: 'Jodi H.', w: 'Vineyard manager, New Mexico', d: 'Sep 2026' },
      { s: 5, t: 'Perfect for securing lights', q: 'So easy to use and I love that they are reusable! I have this arch up from October through March. These bands work perfectly for securing color-changing lights to the poles.', a: 'Mac M.', d: 'Oct 2026' },
      { s: 5, q: 'I am loving these for our grape vines! They are stretchy enough but give nice tight hold. Easy to use.', a: 'Verified buyer' },
      { s: 5, q: 'These work great. Reusable, gentle on plants. You can link more than one together, if you need a longer tie.', a: 'Verified buyer' },
      { s: 5, q: 'Bought a Peggy Martin rose and these were a breeze to hold her many branches with.', a: 'Verified buyer' }] },
  'plant-riser': {
    hist: [73, 12, 8, 2, 5],
    aspects: [['Sturdy', 24], ['Quality', 20], ['Works as described', 17], ['Value for money', 11], ['Keeps plants in place', 10], ['Drainage', 7]],
    quotes: [
      { s: 5, t: 'Grow bags? Pots on wood or ceramic patio or deck?', q: 'UPDATE: 2 seasons later. These are still my fave plant risers and I try a lot of plant stuff… These keep the plants well drained, even heavy ones, and keep the deck clean.', a: 'Verified buyer', d: 'Apr 2024' },
      { s: 5, t: 'Garden Girl!', q: 'These worked perfectly under my 10 gallon grow bags!! Just hard to find them in stock!', a: 'Miko', d: 'Dec 2026' },
      { s: 5, t: 'Sturdy AND durable!', q: 'Very sturdy and durable… I’ve had them for a month now and they’ve held up to the 90 degree summer weather in Southern California. I needed these for my grow bags to provide some air circulation at the base.', a: 'Jeff X.', w: 'Southern California', d: 'Aug 2026' },
      { s: 5, t: 'Works well in grow tents', q: 'The product is exactly as described and it feels rather solid. It works great in a grow tent where round [stands] do not fit so well due the right angle corners.', a: 'Josh', d: 'Mar 2025' },
      { s: 5, t: 'Just what I needed!', q: 'Nice and sturdy. I bought them for elevating my flower pots off the patio so they would have better drainage, which has worked out perfectly.', a: 'Judy L.', d: 'Dec 2025' },
      { s: 5, q: 'I bought cheap risers on temu. I was sorry. Spend the money for these. They are sturdy.', a: 'Verified buyer' },
      { s: 5, q: 'Bought these to go under my plant bags. They fit and work like a charm. No need to be as concerned about root rot with these.', a: 'Verified buyer' }] },
};
// Home picks: [product slug, quote index]
const HOME_Q = [['anchor-plant-ties', 0], ['plant-riser', 1], ['plant-riser', 0], ['anchor-plant-ties', 1], ['plant-riser', 2], ['anchor-plant-ties', 2]];
// Real photos (brand shoot + real use; image set built from real photos only, no AI plates)
const REAL = [['L_deck_wide', 'Risers under grow bags on a backyard deck'], ['C_pep', 'Peppers in a 2-gallon coco grow bag'], ['L_gh_tomato', 'Tomatoes on risers in the greenhouse'],
  ['B_stake', 'Anchor tie holding a stem to a bamboo stake'], ['L_bags_flowers', 'Flower bags lifted off the deck'], ['C_flow', 'Flowers in a coco grow bag'], ['L_entry_bags', 'Grow bags by the front door'], ['B_done2', 'Plant tie, locked and done']];

function quoteCard(x, product) {
  return `<figure class="rv"><div class="rv-s" aria-label="${x.s} out of 5 stars">${'★'.repeat(x.s)}${'☆'.repeat(5 - x.s)}</div>${x.t ? `<b class="rv-t">${esc(x.t)}</b>` : ''}
<blockquote>“${esc(x.q)}”</blockquote><figcaption><span>${esc(x.a)}${x.w ? ` · ${esc(x.w)}` : ''}</span><small>Verified purchase${x.d ? ' · ' + x.d : ''}${product ? ' · ' + esc(product) : ''}</small></figcaption></figure>`;
}
function reviewsBlock(p) {
  const R = REV[p.slug];
  if (!p.rating) return '';
  const head = `<div class="rv-sum"><div class="rv-big"><b>${p.rating[0].toFixed(1)}</b>${stars(p.rating).replace(/>\d\.\d <small>\(\d+\)<\/small>/, '>')}<small>${p.rating[1]} verified ratings</small></div>
${R ? `<ul class="hist">${R.hist.map((h, i) => `<li><span>${5 - i}★</span><i><em style="width:${h}%"></em></i><small>${h}%</small></li>`).join('')}</ul>` : ''}
${R ? `<div class="aspects"><span class="lbl">Most mentioned</span>${R.aspects.map(a => `<span class="chip">${a[0]} <small>${a[1]}</small></span>`).join('')}</div>` : ''}</div>`;
  const body = R ? `<div class="rv-grid">${R.quotes.map(q => quoteCard(q)).join('')}</div>` : `<p class="rv-none">Written reviews for this product are on their way. The rating above is from verified buyers.</p>`;
  return `<section class="wrap sec" id="reviews" aria-labelledby="rv-h"><div class="sec-hd"><h2 id="rv-h" class="h2">What growers say</h2></div>${head}${body}</section>`;
}
function realStrip(base) {
  return `<section class="sec real" aria-labelledby="real-h"><div class="wrap"><div class="sec-hd"><h2 id="real-h" class="h2">Real gardens. Real photos.</h2><p>No renders. Our products, in use.</p></div></div>
<ul class="real-track">${REAL.map(([k, c]) => `<li><figure>${img(k, { base, sizes: '(min-width:900px) 24vw, 70vw', alt: c })}<figcaption>${esc(c)}</figcaption></figure></li>`).join('')}</ul></section>`;
}


// ---------- videos (real footage; files live in ../wow/assets/video, posters in clean/v) ----------
const V = {
  coco: { f: 'coco', t: 'Open, water, plant', c: 'Coir expands in the bag, then straight to planting', vert: false },
  real_coco: { f: 'real_coco', t: 'Planting a seedling, unedited', c: 'Real footage from a grower’s yard', vert: true, sound: 'real_coco_sound' },
  risers: { f: 'risers', t: 'Lifted off the deck', c: 'Grow bags, pots and planters on risers', vert: false },
  real_riser: { f: 'real_riser', t: 'Watch it drain', c: 'Real footage: watered on a deck, water runs out under the riser', vert: true, sound: 'real_riser_sound' },
  ties: { f: 'ties', t: 'Wrap, hook, done', c: 'Tying a stem to a stake in seconds', vert: false },
};
const PV = { 'coco-grow-bags': ['coco', 'real_coco'], 'plant-riser': ['risers', 'real_riser'], 'plant-riser-connector': ['risers', 'real_riser'],
  'anchor-plant-ties': ['ties'], 'tie-and-train-kit': ['ties'], 'instant-garden-kit': ['coco', 'ties'], 'balcony-garden-kit': ['risers', 'coco'] };
function videoBlock(p) {
  const list = (PV[p.slug] || []).map(k => V[k]);
  if (!list.length) return '';
  const vb = '../../wow/assets/video/';
  const cards = list.map(v => `<figure class="vid${v.vert ? ' vert' : ''}"><div class="vid-box"><video muted loop playsinline preload="none" poster="../v/${v.f}.webp" data-v${v.sound ? ` data-sound="${vb}${v.sound}.mp4"` : ''}><source src="${vb}${v.sound ? v.sound : v.f}.mp4" type="video/mp4"></video>
<button class="vid-play" type="button" aria-label="Play video"></button>${v.sound ? '<button class="vid-snd" type="button" aria-pressed="false" aria-label="Turn sound on">🔇</button>' : ''}</div>
<figcaption><b>${esc(v.t)}</b>${esc(v.c)}</figcaption></figure>`).join('');
  return `<section class="wrap sec vids" aria-labelledby="vid-h"><div class="sec-hd"><h2 id="vid-h" class="h2">See it in action</h2><p>Real footage, no renders.</p></div><div class="vid-grid n${list.length}">${cards}</div></section>`;
}

const money = n => '$' + n.toFixed(2);
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

function img(key, { base, sizes = '100vw', alt = '', cls = '', eager = false, w, h, cdn } = {}) {
  const lazy = eager ? 'fetchpriority="high" decoding="async"' : 'loading="lazy" decoding="async"';
  if (cdn && (!key || !widths(key).length)) {
    const set = [400, 800, 1080].map(x => `${cdn}&width=${x} ${x}w`).join(', ');
    return `<img class="${cls}" src="${cdn}&width=800" srcset="${set}" sizes="${sizes}" alt="${esc(alt)}" width="${w || 800}" height="${h || 800}" ${lazy}>`;
  }
  const ws = widths(key);
  if (!ws.length) throw new Error('missing image ' + key);
  const set = ws.filter(x => x <= 1600 || x === ws[0]).map(x => `${base}${key}-${x}.webp ${x}w`).join(', ');
  const mid = ws.find(x => x >= 960) || ws[ws.length - 1];
  return `<img class="${cls}" src="${base}${key}-${mid}.webp" srcset="${set}" sizes="${sizes}" alt="${esc(alt)}" width="${w || 800}" height="${h || 800}" ${lazy}>`;
}

const CSS = fs.readFileSync(path.join(__dirname, 'src.css'), 'utf8').replace(/\s*\n\s*/g, '').replace(/\s*([{};:,])\s*/g, '$1');

function stars(r) {
  if (!r) return '';
  return `<span class="stars" aria-label="Rated ${r[0]} out of 5 from ${r[1]} ratings"><i style="--r:${r[0]}"></i>${r[0].toFixed(1)} <small>(${r[1]})</small></span>`;
}

function page({ title, desc, depth, body }) {
  const up = depth ? '../' : '';
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}"><meta name="robots" content="noindex">
<link rel="preload" href="${up}f/fjalla.woff2" as="font" type="font/woff2" crossorigin>
<style>@font-face{font-family:Fjalla;src:url(${up}f/fjalla.woff2) format("woff2");font-display:swap}${CSS}</style></head><body>
<div class="bar">Free US shipping on $99+ or 4+ coco packs<span class="hide-s"> · otherwise a flat $5.99</span></div>
<header class="hd"><div class="wrap hd-in">
<a href="${up}index.html" class="logo" aria-label="Cannrise home"><img src="${up}f/logo_word-661.webp" alt="Cannrise" width="140" height="37"></a>
<nav class="nav" aria-label="Shop"><a href="${up}index.html#bags">Grow bags</a><a href="${up}index.html#ties">Plant ties</a><a href="${up}index.html#risers">Risers</a><a href="${up}index.html#kits">Kits</a><a href="${up}about.html">About</a></nav>
<button class="cart-btn" data-open-cart aria-label="Open cart"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 7h14l-1.2 12H6.2L5 7z"/><path d="M9 7a3 3 0 0 1 6 0"/></svg><b data-count>0</b></button>
</div></header>
<main>${body}</main>
<footer class="ft"><div class="wrap ft-in">
<div><img src="${up}f/logo_word-661.webp" alt="Cannrise" width="120" height="31" loading="lazy" class="ft-logo"><p>Thinking green since day one. Grow bags, plant ties and risers for small-space gardens.</p></div>
<div><b>Shop</b><a href="${up}p/coco-grow-bags.html">Coco grow bags</a><a href="${up}p/anchor-plant-ties.html">Plant ties</a><a href="${up}p/plant-riser.html">Plant risers</a><a href="${up}index.html#kits">Garden kits</a></div>
<div><b>Help</b><a href="${up}about.html">About us</a><a href="${SHOP}/pages/faqs">FAQs</a><a href="${SHOP}/policies/shipping-policy">Shipping</a><a href="${SHOP}/policies/refund-policy">30-day returns</a><a href="mailto:support@cannrise.com">support@cannrise.com</a></div>
</div><p class="wrap fine">Concept preview, not the live store. Checkout buttons open the real Cannrise cart. Ratings shown are from verified marketplace buyers.</p></footer>
<aside class="drawer" aria-label="Cart" hidden><div class="dr-in"><div class="dr-hd"><b>Your cart</b><button data-close-cart aria-label="Close">✕</button></div>
<div class="ship" data-ship></div><div class="lines" data-lines></div>
<div class="dr-ft"><div class="row"><span>Subtotal</span><b data-sub>$0.00</b></div><a class="btn btn-lg" data-checkout href="${SHOP}/cart">Checkout</a><p class="fine c">Shipping and discounts are applied at checkout.</p></div></div></aside>
<div class="scrim" data-close-cart hidden></div>
<script src="${up}c.js" defer></script></body></html>`;
}

// ---------- product card ----------
function card(p, base, depth) {
  const v = p.variants[0];
  const href = (depth ? '' : 'p/') + p.slug + '.html';
  const from = p.variants.length > 1 && p.variants.some(x => x.price !== v.price) ? 'From ' : '';
  const pic = p.card ? img(p.card, { base, sizes: '(min-width:900px) 23vw, 46vw', alt: p.name, cls: 'a' }) : img(null, { cdn: p.cdn, sizes: '(min-width:900px) 23vw, 46vw', alt: p.name, cls: 'a' });
  const alt = p.alt ? img(p.alt, { base, sizes: '(min-width:900px) 23vw, 46vw', alt: '', cls: 'b' }) : '';
  return `<article class="card"><a href="${href}" class="card-img">${pic}${alt}${p.kit && v.compare ? `<span class="tag">Save ${money(v.compare - v.price)}</span>` : ''}</a>
<div class="card-b"><a href="${href}" class="card-t">${esc(p.name)}</a><span class="card-s">${esc(p.sub)}</span>${stars(p.rating)}
<div class="card-f"><span class="price">${from}${money(v.price)}${v.compare && p.kit ? ` <s>${money(v.compare)}</s>` : ''}</span>
${p.variants.length === 1 ? `<button class="btn btn-sm" data-add="${v.id}">Add</button>` : `<a class="btn btn-sm btn-o" href="${href}">Choose</a>`}</div></div></article>`;
}

// ---------- home ----------
function home() {
  const base = '../wow/assets/img/';
  const by = s => P.find(p => p.slug === s);
  const kits = P.filter(p => p.kit);
  const body = `
<section class="hero"><div class="wrap hero-in">
<div class="hero-copy"><p class="eyebrow">Small-space gardening, made simple</p>
<h1>Open. Water. Plant.</h1>
<p class="lead">Pre-filled coco grow bags, plant risers and tool-free plant ties. Everything a balcony garden needs, nothing it doesn’t.</p>
<div class="cta"><a class="btn btn-lg" href="#kits">Shop garden kits</a><a class="btn btn-lg btn-o" href="p/coco-grow-bags.html">Shop grow bags</a></div>
<p class="trust-line">${stars([4.6, 107])} on our plant ties · 30-day returns</p></div>
<div class="hero-img">${img('C_basil', { base, eager: true, sizes: '(min-width:900px) 50vw, 100vw', alt: 'Basil growing in a Cannrise coco grow bag on a plant riser', w: 960, h: 960 })}</div>
</div></section>

<section class="wrap sec" aria-labelledby="cat-h"><h2 id="cat-h" class="h2">Shop by what you’re growing</h2>
<div class="cats">
<a class="cat" id="bags" href="p/coco-grow-bags.html">${img('C_hero', { base, sizes: '(min-width:900px) 31vw, 80vw', alt: 'Flowers in a coco grow bag' })}<span><b>Grow bags</b>The bag is the pot. From $29.99</span></a>
<a class="cat" id="ties" href="p/anchor-plant-ties.html">${img('B_done1', { base, sizes: '(min-width:900px) 31vw, 80vw', alt: 'Rubber plant tie holding a stem to a stake' })}<span><b>Plant ties</b>Hold without cutting in. From $19.99</span></a>
<a class="cat" id="risers" href="p/plant-riser.html">${img('L_bag_on_riser', { base, sizes: '(min-width:900px) 31vw, 80vw', alt: 'Grow bag lifted on a plant riser' })}<span><b>Plant risers</b>Drainage and airflow. From $39.99</span></a>
</div></section>

<section class="band" id="kits"><div class="wrap sec">
<div class="sec-hd"><h2 class="h2">Start with a kit</h2><p>Everything in one box, for less than buying separately.</p></div>
<div class="grid g3">${kits.map(p => card(p, base, 0)).join('')}</div></div></section>

<section class="wrap sec" aria-labelledby="best-h"><div class="sec-hd"><h2 id="best-h" class="h2">Best sellers</h2></div>
<div class="grid g4">${['coco-grow-bags', 'anchor-plant-ties', 'plant-riser', 'plant-riser-connector'].map(s => card(by(s), base, 0)).join('')}</div></section>

<section class="wrap sec" id="reviews" aria-labelledby="rv-h"><div class="sec-hd"><h2 id="rv-h" class="h2">What growers say</h2><p class="rv-agg">${stars([4.6, 107])} plant ties <span class="dot">·</span> ${stars([4.4, 203])} plant risers</p></div>
<div class="rv-grid">${HOME_Q.map(([sl, i]) => quoteCard(REV[sl].quotes[i], P.find(p => p.slug === sl).name)).join('')}</div></section>
${realStrip(base)}

<section class="band-dark"><div class="wrap sec steps-wrap"><h2 class="h2">From box to planted in 5 minutes</h2>
<ol class="steps"><li><b>Open</b>Each bag arrives with a compressed brick of coco coir inside.</li><li><b>Water</b>Pour water straight in. No bucket, no soaking overnight.</li><li><b>Plant</b>The coir expands and fills the bag. Level it off and plant.</li></ol>
<a class="btn btn-lg btn-lime" href="p/coco-grow-bags.html">Get grow bags</a></div></section>

<section class="wrap sec"><div class="trust">
<div><b>${stars([4.6, 107])}</b>Anchor plant ties</div><div><b>${stars([4.4, 203])}</b>Plant risers</div>
<div><b>30-day returns</b>Not happy? Send it back.</div><div><b>Real people</b>support@cannrise.com</div></div></section>

<section class="wrap sec about-t" aria-labelledby="ab-h">
<div class="about-img">${img('P_about_gh', { base, sizes: '(min-width:900px) 50vw, 100vw', alt: 'A parent and child checking seedlings on plant risers in a greenhouse' })}</div>
<div class="about-copy"><p class="eyebrow">About Cannrise</p><h2 id="ab-h" class="h2">Growing better starts with better tools.</h2>
<p>Cannrise started with a simple frustration: home gardeners were stuck choosing between flimsy consumer-grade tools that fall apart in a season, or professional agricultural equipment they had no real way to access. We decided to close that gap.</p>
<a class="btn btn-o" href="about.html">Our story</a></div></section>

<section class="wrap sec faq-wrap"><div><h2 class="h2">Questions, answered</h2>
<details><summary>Do I need soil or a pot?</summary><p>No. Each grow bag is the pot and comes pre-filled with coco coir. Just add water.</p></details>
<details><summary>How much is shipping?</summary><p>A flat $5.99 anywhere in the US. Free on orders of $99+ or 4+ packs of coco grow bags.</p></details>
<details><summary>Which plant tie size do I need?</summary><p>12 cm is the all-rounder. Go 5–8 cm for herbs and young shoots, 14–16 cm for thick canes and trunks.</p></details>
<details><summary>What is your return policy?</summary><p>30-day returns. Email support@cannrise.com and we’ll sort it out.</p></details></div>
<form class="news" onsubmit="event.preventDefault();this.innerHTML='<p><b>You’re in.</b> Check your inbox for your code.</p>'"><h3>Get 10% off your first order</h3><p>Planting tips and first dibs on new kits. No spam.</p><div class="news-row"><input type="email" required placeholder="Email address" aria-label="Email address"><button class="btn">Join</button></div></form>
</section>`;
  return page({ title: 'Cannrise · Grow bags, plant ties & risers', desc: 'Pre-filled coco grow bags, tool-free plant ties and plant risers for small-space gardens.', depth: 0, body });
}

// ---------- PDP ----------
function pdp(p) {
  const base = '../../wow/assets/img/';
  const v = p.variants[0];
  const gal = p.gallery.length ? p.gallery : null;
  const slides = gal ? gal.map((k, i) => `<li>${img(k, { base, eager: i === 0, sizes: '(min-width:900px) 50vw, 88vw', alt: i === 0 ? p.name : '' })}</li>`).join('')
    : `<li>${img(null, { cdn: p.cdn, eager: true, sizes: '(min-width:900px) 50vw, 88vw', alt: p.name })}</li>`;
  const opts = p.variants.length > 1 ? `<fieldset class="opts"><legend>${p.opt}</legend>${p.variants.map((x, i) => `<label class="opt"><input type="radio" name="v" value="${x.id}" data-price="${x.price}" ${x.compare ? `data-compare="${x.compare}"` : ''} ${x.img ? `data-img="${x.img}"` : ''} ${i === 0 ? 'checked' : ''}><span><b>${esc(x.label)}</b><small>${esc(x.meta || '')} · ${money(x.price)}</small></span></label>`).join('')}</fieldset>` : '';
  const isCoco = p.slug === 'coco-grow-bags';
  const qty = `<div class="qty-row"><span class="lbl">Quantity</span><div class="qty" data-qty><button type="button" data-dq="-1" aria-label="Less">−</button><input value="1" inputmode="numeric" aria-label="Quantity"><button type="button" data-dq="1" aria-label="More">+</button></div></div>
${isCoco ? '<p class="nudge" data-nudge>Add 3 more packs and shipping is free.</p>' : ''}`;
  const kitUp = isCoco ? P.find(x => x.slug === 'instant-garden-kit') : (p.cat === 'ties' ? P.find(x => x.slug === 'tie-and-train-kit') : P.find(x => x.slug === 'balcony-garden-kit'));
  const related = P.filter(x => x.slug !== p.slug && !x.kit).slice(0, 4);
  const body = `
<div class="wrap crumbs"><a href="../index.html">Home</a> / <span>${esc(p.name)}</span></div>
<section class="wrap pdp">
<div class="gal"><ul class="gal-track" data-gal>${slides}</ul>${gal && gal.length > 1 ? `<div class="gal-dots">${gal.map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div>` : ''}</div>
<div class="buy" data-buy data-base="${base}">
<h1 class="pdp-t">${esc(p.name)}</h1>${p.rating ? `<a href="#reviews" class="to-rv">${stars(p.rating)}</a>` : ''}
<p class="pdp-price"><span data-price>${money(v.price)}</span>${v.compare ? ` <s data-compare>${money(v.compare)}</s> <span class="save">Save ${money(v.compare - v.price)}</span>` : ' <s data-compare hidden></s>'}</p>
<p class="pdp-lead">${esc(p.lead)}</p>
${opts}${qty}
<input type="hidden" data-vid value="${v.id}">
<button class="btn btn-lg btn-wide" data-atc>Add to cart</button>
<ul class="assure"><li>Flat $5.99 US shipping · free on $99+</li><li>30-day returns</li><li>Secure checkout on cannrise.com</li></ul>
<ul class="bullets">${p.bullets.map(b => `<li>${esc(b)}</li>`).join('')}</ul>
${p.acc.map((a, i) => `<details ${i === 0 ? 'open' : ''}><summary>${esc(a[0])}</summary><p>${esc(a[1])}</p></details>`).join('')}
${kitUp && kitUp.slug !== p.slug ? `<a class="upsell" href="${kitUp.slug}.html"><span><b>Complete the set: ${esc(kitUp.name)}</b>${esc(kitUp.sub)} · ${money(kitUp.variants[0].price)} <s>${money(kitUp.variants[0].compare)}</s></span><i>→</i></a>` : ''}
</div></section>
${videoBlock(p)}
${reviewsBlock(p)}
<section class="wrap sec"><div class="sec-hd"><h2 class="h2">You may also like</h2></div><div class="grid g4">${related.map(x => card(x, base, 1)).join('')}</div></section>
<div class="sticky" data-sticky hidden><div class="wrap sticky-in"><span><b>${esc(p.name)}</b><small data-sprice>${money(v.price)}</small></span><button class="btn" data-atc>Add to cart</button></div></div>`;
  return page({ title: `${p.name} · Cannrise`, desc: p.lead, depth: 1, body });
}

// ---------- cart data for c.js ----------
const VAR = {};
P.forEach(p => p.variants.forEach(v => {
  VAR[v.id] = VAR[v.id] || { n: p.name + (p.variants.length > 1 ? ' · ' + v.label : ''), p: v.price, kg: v.kg, im: v.img || null, cdn: (!v.img && p.cdn) ? p.cdn + '&width=160' : null, coco: p.slug === 'coco-grow-bags' };
}));
const JS = fs.readFileSync(path.join(__dirname, 'src.js'), 'utf8').replace('__VARS__', JSON.stringify(VAR)).replace('__SHOP__', SHOP);


// ---------- about page (text from live /pages/about-us, 8-Nov-2026) ----------
function about() {
  const base = '../wow/assets/img/';
  const body = `
<section class="ab-hero"><div class="wrap ab-hero-in"><div><p class="eyebrow">About Cannrise</p><h1>Growing better starts with better tools.</h1>
<p class="lead">Cannrise started with a simple frustration: home gardeners were stuck choosing between flimsy consumer-grade tools that fall apart in a season, or professional agricultural equipment they had no real way to access. We decided to close that gap.</p></div>
<div class="ab-hero-img">${img('P_about_gh', { base, eager: true, sizes: '(min-width:900px) 50vw, 100vw', alt: 'A parent and child checking seedlings on plant risers in a greenhouse', w: 960, h: 640 })}</div></div></section>

<section class="wrap sec ab-cols">
<div><span class="ab-n">01</span><h2>We set the standard first</h2><p>Rather than manufacturing products ourselves, we focus on understanding what serious home growers actually need, and then finding manufacturers around the world who already build products to that standard.</p></div>
<div><span class="ab-n">02</span><h2>Professional quality, made for home growers</h2><p>Our products are sourced from experienced manufacturers with backgrounds in professional growing and agricultural equipment. Our rubber plant ties come from a supplier in Spain with years of experience engineering UV-protected, weatherproof anchoring for professional growers.</p></div>
<div><span class="ab-n">03</span><h2>Built for real seasons</h2><p>We look for durable materials, practical designs, and products built to withstand real growing seasons, not simply look good in a product photo. We choose kraft packaging and minimal plastic wherever possible, because better growing shouldn’t have to mean unnecessary waste.</p></div>
</section>

<section class="band-dark"><div class="wrap sec ab-quote"><p class="eyebrow" style="color:var(--lime)">Made for real growing</p>
<blockquote>Gardening is about more than plants. It’s about stepping away from screens, getting your hands in the soil, and sharing that with the people around you.</blockquote>
<p>Whether you’re growing alone or teaching your kids where food and plants come from, that time is worth investing in. That’s why we create and source gear you can depend on season after season.</p></div></section>

<section class="wrap sec ab-split">
<div>${img('L_gh_wide', { base, sizes: '(min-width:900px) 50vw, 100vw', alt: 'Seedlings on plant risers in a greenhouse' })}</div>
<div><h2 class="h2">Thinking Green</h2><p>For Cannrise, Thinking Green means bringing two things together: professional-grade equipment and the personal satisfaction of growing something yourself.</p>
<div class="cta"><a class="btn btn-lg" href="index.html#kits">Shop garden kits</a><a class="btn btn-lg btn-o" href="mailto:support@cannrise.com">Talk to us</a></div></div>
</section>`;
  return page({ title: 'About Cannrise · Thinking Green', desc: 'Cannrise brings professional-grade growing gear to home gardeners.', depth: 0, body });
}

fs.writeFileSync(path.join(__dirname, 'index.html'), home());
fs.writeFileSync(path.join(__dirname, 'about.html'), about());
P.forEach(p => fs.writeFileSync(path.join(__dirname, 'p', p.slug + '.html'), pdp(p)));
fs.writeFileSync(path.join(__dirname, 'c.js'), JS);
console.log('built', 1 + P.length, 'pages; css', CSS.length, 'bytes; js', JS.length, 'bytes');
