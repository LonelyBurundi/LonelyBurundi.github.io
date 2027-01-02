{
document.documentElement.classList.add('js');
const $ = q => document.querySelector(q), all = (q, e = document) => [...e.querySelectorAll(q)];
const still = matchMedia('(prefers-reduced-motion:reduce)');
const road = $('#road'), stage = $('#stage'), cv = $('#stage canvas'), head = $('header');
const stops = all('#stage article').map(el => ({ el, id: el.id, scene: el.dataset.scene, name: el.querySelector('h1,h2').textContent, short: el.dataset.short }));
const N = stops.length;
let W = 0, H = 0, S = 0, prog = 0, now = -1, t = 0, last = 0, open = null, dirty = true;
const mouse = { x: 0, y: 0, tx: 0, ty: 0, on: 0, want: 0 };

/* S is the length of one step: the screen with the browser's bars showing. It stays the same when the bars slide away, while H, the visible height, grows */
const ruler = document.createElement('div'); ruler.className = 'step-size'; road.append(ruler);
/* each place gets one screen of scrolling; its id moves to a marker so links and the browser's history work */
stops.forEach((s, i) => { s.el.removeAttribute('id'); s.mark = document.createElement('div'); s.mark.className = 'mark'; s.mark.id = s.id; road.append(s.mark); });
function size() {
  const r = stage.getBoundingClientRect(); W = r.width; H = r.height; S = ruler.getBoundingClientRect().height || H;
  const d = Math.min(devicePixelRatio || 1, 1.75); cv.width = W * d; cv.height = H * d;
  c = cv.getContext('2d'); c.setTransform(d, 0, 0, d, 0, 0); if (!PAT.sun) makePatterns(c);
  road.style.height = (N - 1) * S + H + 'px'; stops.forEach((s, i) => { s.mark.style.top = i * S + 'px'; s.mark.style.height = S + 'px'; const w = s.el.querySelector('.say'), p = w.querySelector('p'); s.foot = w.offsetTop + p.offsetTop + p.offsetHeight; });
  const m = fitMap(W, H, stops.find(s => s.scene === 'map').foot); document.querySelectorAll('.pin-label').forEach(e => { const g = geo(+e.dataset.lon, +e.dataset.lat); e.style.left = m.x + g[0] * m.k + 'px'; e.style.top = m.y + g[1] * m.k + 'px'; });
  scroll(); paint(); dirty = false;
}
const mix = (a, b, f) => { const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), A = p(a), B = p(b); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * f))})`; };
/* on very short screens the drawing reaches up behind the words, so a little sky is laid between them */
function veil(s, sky) {
  const tint = a => sky[0] + Math.round(a * 255).toString(16).padStart(2, '0');
  const fade = (g, r, w, h) => { g.addColorStop(0, tint(.9)); g.addColorStop(r, tint(.86)); g.addColorStop(1, tint(0)); c.fillStyle = g; c.fillRect(0, 0, w, h); };
  if (W <= H) return fade(c.createLinearGradient(0, 0, 0, s.foot + 34), s.foot / (s.foot + 34), W, s.foot + 34);
  fade(c.createLinearGradient(0, 0, 0, 58), .55, W, 58);
  c.save(); c.scale(W * .62, s.foot * 1.35); fade(c.createRadialGradient(.2, .3, 0, .2, .3, .8), .68, 1, 1.1); c.restore();
}
function paint() {
  const i = Math.min(N - 1, Math.floor(prog)), f = prog - i, a = SKIES[stops[i].scene] || SKIES.hero, b = SKIES[stops[Math.min(N - 1, i + 1)].scene] || a;
  const g = c.createLinearGradient(0, 0, 0, H * .7); g.addColorStop(0, mix(a[0], b[0], f)); g.addColorStop(1, mix(a[1], b[1], f)); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const wide = W > H, u = wide ? Math.min(W / 24, H / 15) : Math.min(W / 11, H / 20);
  for (const k of [i, i + 1]) {
    if (k >= N || (k > i && f < .001)) continue;
    const s = stops[k], x = Math.round((k - prog) * W);
    c.save(); c.beginPath(); c.rect(x, 0, W, H); c.clip(); c.translate(x, 0);
    (SCENES[s.scene] || SCENES.hero)({ W, H, foot: s.foot, u, wide, t, px: mouse.x - x, py: mouse.y, on: mouse.on });
    if (H < 500) veil(s, SKIES[s.scene] || SKIES.hero);
    c.restore();
  }
}
function scroll() {
  const r = road.getBoundingClientRect(); prog = Math.max(0, Math.min(N - 1, -r.top / S));
  if (Math.abs(prog - Math.round(prog)) < .002) prog = Math.round(prog);
  const n = Math.round(prog);
  stops.forEach((s, i) => { const d = i - prog; s.el.style.transform = `translateX(${d * 100}%)`; s.el.style.visibility = Math.abs(d) < 1 ? 'visible' : 'hidden'; });
  if (n !== now) {
    now = n; if (open && open !== stops[n]) shut();
    stops.forEach((s, i) => s.el.inert = i !== n);
    const go = (a, s) => { a.textContent = s ? s.short : ''; if (s) a.href = '#' + s.id; };
    go($('#step .prev'), stops[n - 1]); go($('#step .next'), n === 0 ? { short: 'Explore', id: stops[1].id } : stops[n + 1] || { short: 'The classics', id: 'classics' });
    head.classList.toggle('dark', stops[n].el.dataset.tone === 'dark');
  }
  head.classList.toggle('solid', r.bottom < 60);
  dirty = true;
}
function frame(ms) {
  const dt = Math.min(.05, (ms - last) / 1000 || 0); last = ms;
  const seen = road.getBoundingClientRect().bottom > 0;
  if (!still.matches) t += dt;
  const e = 1 - Math.pow(.0009, dt); mouse.x += (mouse.tx - mouse.x) * e; mouse.y += (mouse.ty - mouse.y) * e; mouse.on += (mouse.want - mouse.on) * e;
  if (seen && !document.hidden && (!still.matches || dirty)) { paint(); dirty = false; }
  requestAnimationFrame(frame);
}
const point = e => { const r = stage.getBoundingClientRect(); mouse.tx = e.clientX - r.left; mouse.ty = e.clientY - r.top; if (mouse.on < .02) { mouse.x = mouse.tx; mouse.y = mouse.ty; } mouse.want = 1; if (still.matches) { mouse.x = mouse.tx; mouse.y = mouse.ty; mouse.on = 1; dirty = true; } };
stage.addEventListener('pointermove', point); stage.addEventListener('pointerdown', point);
stage.addEventListener('pointerleave', () => mouse.want = 0);
for (const n of ['pointerup', 'pointercancel']) stage.addEventListener(n, e => { if (e.pointerType !== 'mouse') mouse.want = 0; });
addEventListener('scroll', scroll, { passive: true });
addEventListener('resize', () => { const k = Math.round(prog), inside = road.getBoundingClientRect().bottom > H * .5, w = W; size(); if (inside && w !== W) scrollTo(0, road.offsetTop + k * S); });
new ResizeObserver(() => { const r = stage.getBoundingClientRect(); if (r.width !== W || r.height !== H) size(); }).observe(stage);

/* the places move sideways, so a sideways swipe turns to the next one too */
const turn = d => { const k = Math.round(prog) + d; if (stops[k]) scrollTo({ top: road.offsetTop + k * S, behavior: still.matches ? 'auto' : 'smooth' }); };
let from = null;
stage.addEventListener('touchstart', e => { const p = e.touches[0]; from = e.touches.length === 1 && !e.target.closest('.info') && p.clientX > 24 && p.clientX < W - 24 && (window.visualViewport?.scale || 1) < 1.05 ? [p.clientX, p.clientY] : null; }, { passive: true });
stage.addEventListener('touchend', e => { if (!from) return; const p = e.changedTouches[0], x = p.clientX - from[0], y = p.clientY - from[1]; from = null; if (Math.abs(x) > 50 && Math.abs(x) > 2 * Math.abs(y)) turn(x < 0 ? 1 : -1); }, { passive: true });

/* practical details */
function shut(focus) { if (!open) return; const b = open.el.querySelector('.how'); open.el.querySelector('.info').hidden = true; b.setAttribute('aria-expanded', 'false'); open = null; head.classList.remove('open'); $('#step').hidden = false; $('#step').style.display = ''; if (focus) b.focus(); }
stops.forEach(s => { const b = s.el.querySelector('.how'); if (!b) return; const i = s.el.querySelector('.info');
  b.onclick = () => { if (open === s) return shut(); shut(); open = s; head.classList.add('open'); i.hidden = false; i.scrollTop = 0; b.setAttribute('aria-expanded', 'true'); if (W < 761) $('#step').style.display = 'none'; i.querySelector('.shut').focus({ preventScroll: true }); };
  i.querySelector('.shut').onclick = () => shut(true); });
addEventListener('keydown', e => {
  if (e.key === 'Escape') shut(true);
  const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d || e.metaKey || e.ctrlKey || e.altKey || road.getBoundingClientRect().bottom < H * .5) return;
  if (stops[Math.round(prog) + d]) { e.preventDefault(); turn(d); }
});

/* the postcards and invitations: drawn once when they come near, and moving while the pointer is on them */
const cards = all('.card,.invite').map(el => ({ el, id: el.id, name: el.querySelector('h3').textContent, cv: el.querySelector('canvas'), t: 1 }));
function draw(k, px = -1e4, py = -1e4, on = 0) {
  const W = k.cv.clientWidth, H = k.cv.clientHeight, d = Math.min(devicePixelRatio || 1, 2); if (!W) return;
  if (k.cv.width !== Math.round(W * d)) { k.cv.width = Math.round(W * d); k.cv.height = Math.round(H * d); }
  const keep = c; c = k.cv.getContext('2d'); c.setTransform(d, 0, 0, d, 0, 0); c.save();
  const s = SKIES[k.cv.dataset.draw]; if (s) { const g = c.createLinearGradient(0, 0, 0, H * .7); g.addColorStop(0, s[0]); g.addColorStop(1, s[1]); c.fillStyle = g; c.fillRect(0, 0, W, H); }
  SCENES[k.cv.dataset.draw]({ W, H, foot: 0, u: Math.min(W / 24, H / 15), wide: true, t: k.t, px, py, on }); c.restore(); c = keep;
}
const near1 = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { const k = cards.find(k => k.cv === e.target); draw(k); } }), { rootMargin: '300px' });
cards.forEach(k => { if (!k.cv) return; near1.observe(k.cv); let run = 0, p = [0, 0], was = 0;
  const step = ms => { if (!run) return; k.t += Math.min(.05, (ms - was) / 1000 || 0); was = ms; draw(k, p[0], p[1], 1); requestAnimationFrame(step); };
  k.cv.addEventListener('pointermove', e => { const r = k.cv.getBoundingClientRect(); p = [e.clientX - r.left, e.clientY - r.top]; if (still.matches || run) return; run = 1; was = performance.now(); requestAnimationFrame(step); });
  for (const n of ['pointerleave', 'pointercancel']) k.cv.addEventListener(n, () => { run = 0; draw(k); }); });
document.fonts?.ready.then(() => cards.forEach(k => k.cv?.width > 300 && draw(k)));
addEventListener('resize', () => cards.forEach(k => k.cv && draw(k)));
/* each card leans towards the pointer */
if (!still.matches && matchMedia('(hover:hover)').matches) cards.filter(k => k.el.matches('.card')).forEach(({ el }) => { el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(); el.style.setProperty('--x', ((e.clientX - r.left) / r.width - .5).toFixed(3)); el.style.setProperty('--y', ((e.clientY - r.top) / r.height - .5).toFixed(3)); }); el.addEventListener('pointerleave', () => { el.style.removeProperty('--x'); el.style.removeProperty('--y'); }); });

/* my trip: remembered in this browser only */
const KEY = 'lonely-burundi-trip', places = [...stops, ...cards].filter(s => s.el.querySelector('.add')), title = s => s.el.querySelector('h2,h3');
let trip = []; try { trip = JSON.parse(localStorage.getItem(KEY)) || []; } catch {}
trip = trip.filter(id => places.some(s => s.id === id));
$('#list').innerHTML = places.map(s => `<li><a href="#${s.id}"></a><button type="button" data-id="${s.id}"></button></li>`).join('');
all('#list a').forEach((a, i) => a.innerHTML = title(places[i]).innerHTML);
function show() {
  places.forEach((s, i) => { const on = trip.includes(s.id), a = s.el.querySelector('.add'), b = all('#list button')[i];
    a.setAttribute('aria-pressed', on); a.textContent = on ? 'In my trip' : 'Add to my trip';
    b.setAttribute('aria-pressed', on); b.textContent = on ? 'Added' : 'Add'; b.setAttribute('aria-label', (on ? 'Remove from my trip: ' : 'Add to my trip: ') + s.name); });
  $('#trip p').textContent = trip.length ? `${trip.length} of ${places.length} places in your trip.` : 'Add the places you want, then copy the list to share or plan with.';
  $('#copy').hidden = !trip.length; $('#copy').textContent = 'Copy my list';
}
const flip = id => { trip = trip.includes(id) ? trip.filter(x => x !== id) : [...trip, id]; try { localStorage.setItem(KEY, JSON.stringify(trip)); } catch {} show(); };
places.forEach((s, i) => { s.el.querySelector('.add').onclick = () => flip(s.id); all('#list button')[i].onclick = () => flip(s.id); });
$('#copy').onclick = async () => {
  const text = 'My trip to Burundi\n\n' + places.filter(s => trip.includes(s.id)).map(s => `${s.name} (${s.el.querySelector('.area').textContent})`).join('\n');
  try { await navigator.clipboard.writeText(text); $('#copy').textContent = 'Copied'; } catch { $('#trip p').textContent = text; }
};
show(); size(); requestAnimationFrame(frame);
if (location.hash) { const m = document.getElementById(location.hash.slice(1)); if (m) m.scrollIntoView(); }
document.fonts?.ready.then(size);
}
