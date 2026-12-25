/* The drawings. Each function in SCENES paints one place on the shared canvas.
   Everything is original illustration: cut-paper shapes filled with printed-cloth patterns.
   To add a place: write a function here, then give its <article> data-scene="name" in index.html. */
const C = { indigo:'#1d2464', ink:'#181338', orange:'#f2691c', yellow:'#ffc425', red:'#d42a41', leaf:'#12875a', deep:'#0b5341', cream:'#fff6e0', teal:'#17a3ad', sky:'#7fd3dc', clay:'#b5522b', sand:'#eebf7c', pink:'#f5859b', brown:'#5a2d1c' };
const SKIN = ['#4a2817','#5f3520','#3a1f14','#704127'];
const TAU = Math.PI * 2;
let c, PAT = {};

/* ---------- printed cloth ---------- */
function makePatterns(ctx) {
  const tile = (n, bg, f) => {
    const k = document.createElement('canvas'); k.width = k.height = n * 2;
    const g = k.getContext('2d'); g.scale(2, 2); g.fillStyle = bg; g.fillRect(0, 0, n, n); f(g, n);
    const p = ctx.createPattern(k, 'repeat'); p.setTransform(new DOMMatrix().scale(.5)); return p;
  };
  const dot = (g, x, y, r, f) => { g.fillStyle = f; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); };
  const wrap = (n, f) => { for (const a of [-n, 0, n]) for (const b of [-n, 0, n]) f(a, b); };
  const discs = (bg, a, b, d) => tile(64, bg, (g, n) => {
    for (const [x, y] of [[0,0],[n,0],[0,n],[n,n],[n/2,n/2]]) { dot(g,x,y,21,a); dot(g,x,y,15,b); dot(g,x,y,9,a); dot(g,x,y,4,d); }
    for (const [x, y] of [[32,0],[0,32],[64,32],[32,64]]) dot(g,x,y,3.5,d);
  });
  const waves = (bg, a, b) => tile(56, bg, (g, n) => {
    for (let r = 0; r < 5; r++) for (let i = -1; i < 3; i++) {
      const x = i * 28 + (r % 2) * 14 + 14, y = r * 14;
      for (const [q, f] of [[16,a],[12,bg],[8,b],[4,bg]]) { g.fillStyle = f; g.beginPath(); g.arc(x, y + 14, q, Math.PI, TAU); g.fill(); }
    }
  });
  const leaves = (bg, a, b) => tile(60, bg, (g, n) => wrap(n, (ox, oy) => {
    for (const [x, y, r] of [[15,15,.7],[45,45,.7],[45,15,-.7],[15,45,-.7]]) {
      g.save(); g.translate(x + ox, y + oy); g.rotate(r); g.fillStyle = a;
      g.beginPath(); g.moveTo(0,-17); g.quadraticCurveTo(13,0,0,17); g.quadraticCurveTo(-13,0,0,-17); g.fill();
      g.strokeStyle = b; g.lineWidth = 1.8; g.beginPath(); g.moveTo(0,-14); g.lineTo(0,14); g.stroke(); g.restore();
    }
  }));
  const zig = (bg, a, b) => tile(48, bg, (g, n) => {
    for (let y = -12; y < n + 24; y += 24) for (const [o, f, w] of [[0,a,6],[10,b,2.5]]) {
      g.strokeStyle = f; g.lineWidth = w; g.beginPath(); for (let x = -12; x <= n + 12; x += 12) g.lineTo(x, y + o + ((x / 12) & 1 ? 8 : 0)); g.stroke();
    }
  });
  const diamonds = (bg, a, b) => tile(48, bg, (g, n) => wrap(n, (ox, oy) => {
    const d = (r, f) => { g.fillStyle = f; g.beginPath(); g.moveTo(24+ox,24-r+oy); g.lineTo(24+r+ox,24+oy); g.lineTo(24+ox,24+r+oy); g.lineTo(24-r+ox,24+oy); g.fill(); };
    d(19, a); d(12, bg); d(6, b); dot(g, ox, oy, 4, b);
  }));
  const seeds = (bg, a) => tile(36, bg, g => { for (const [x, y] of [[6,8],[24,4],[15,20],[31,23],[5,30],[22,32]]) dot(g, x, y, 2, a); });
  const check = (bg, a, b) => tile(48, bg, (g, n) => { g.fillStyle = a; g.globalAlpha = .55; g.fillRect(0,0,24,n); g.fillRect(0,0,n,24); g.globalAlpha = 1; g.fillStyle = b; g.fillRect(35,0,2,n); g.fillRect(0,35,n,2); });
  PAT = {
    hillDawn: leaves('#c2436a','#a93263','#e0627a'), hillFar: seeds('#7b4a92','#9a64a8'), road: seeds('#f6a25b','#e58741'),
    green: leaves('#12875a','#0c6f4b','#38a873'), dark: leaves('#0b5341','#08402f','#1c7a59'), grass: seeds('#2f9a55','#1d7f45'), tea: waves('#1b8d4f','#4fbb62','#11713f'), tea2: waves('#4aab4e','#9bd44d','#2f8f45'),
    clay: zig('#b5522b','#8e3c20','#e08a4c'), clay2: zig('#d9793a','#b5522b','#f7b167'), sand: seeds('#eebf7c','#d79f57'), earth: seeds('#c9803f','#ad6830'),
    lake: waves('#17a3ad','#7fd9d6','#0e7f8f'), flood: waves('#2b8fa0','#8ccfcb','#1f7183'), dusk: waves('#6b2f86','#f2691c','#48217a'), night: waves('#1d2464','#3a45a0','#141847'),
    sun: discs('#ffc425','#f2691c','#ffe08a','#d42a41'), indigo: discs('#1d2464','#3946a8','#fff6e0','#ffc425'), red: discs('#d42a41','#a31739','#ffc425','#fff6e0'), orange: discs('#f2691c','#d42a41','#ffc425','#1d2464'), teal: discs('#17a3ad','#0b6f80','#fff6e0','#f2691c'),
    mud: waves('#a8692c','#d9a05a','#8a5220'), ochre: zig('#e3a647','#c47f2f','#f6cf83'),
    dia: diamonds('#ffc425','#1d2464','#d42a41'), dia2: diamonds('#fff6e0','#17a3ad','#f2691c'), dia3: diamonds('#d42a41','#ffc425','#fff6e0'), pot: diamonds('#fff6e0','#2356a8','#12875a'), zigy: zig('#1d2464','#ffc425','#17a3ad'), zigr: zig('#fff6e0','#d42a41','#1d2464'),
    cloth: check('#fff6e0','#e94f4f','#1d2464'), table: discs('#1d2464','#d42a41','#ffc425','#17a3ad'), hippo: seeds('#6d4a63','#5b3b53')
  };
  PAT.wear = [PAT.dia, PAT.red, PAT.teal, PAT.orange, PAT.dia2, PAT.zigy, PAT.dia3, PAT.zigr];
}

/* ---------- small kit ---------- */
const lerp = (a, b, t) => a + (b - a) * t, clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const rnd = i => { const v = Math.sin(i * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); };
const circ = (x, y, r, f) => { c.fillStyle = f; c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const oval = (x, y, a, b, f, r = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), r, 0, TAU); c.fill(); };
const box = (x, y, w, h, r, f) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const poly = (p, f) => { c.fillStyle = f; c.beginPath(); p.forEach(a => c.lineTo(a[0], a[1])); c.fill(); };
const line = (p, f, w) => { c.strokeStyle = f; c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; c.beginPath(); p.forEach(a => c.lineTo(a[0], a[1])); c.stroke(); };
const at = (x, y, s, f, r = 0) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(s, s); f(); c.restore(); };
/* a hill: smooth curve through points given as fractions of the scene, closed at the bottom */
function hill(s, pts, f) {
  c.fillStyle = f; c.beginPath(); c.moveTo(pts[0][0] * s.W, s.H + 9);
  c.lineTo(pts[0][0] * s.W, pts[0][1] * s.H);
  for (let i = 0; i < pts.length - 1; i++) { const a = pts[i], b = pts[i + 1], m = (a[0] + b[0]) / 2 * s.W; c.bezierCurveTo(m, a[1] * s.H, m, b[1] * s.H, b[0] * s.W, b[1] * s.H); }
  c.lineTo(pts.at(-1)[0] * s.W, s.H + 9); c.fill();
}
/* a person, about 100 units tall, feet at 0,0 */
function person(x, y, s, o = {}) {
  const i = o.i || 0, skin = SKIN[i % 4], top = o.top || [C.red, C.yellow, C.cream, C.teal, C.orange, C.pink][i % 6], ph = o.run;
  at(x, y, s, () => {
    if (o.flip) c.scale(-1, 1);
    if (ph !== undefined) {
      const a = Math.sin(ph) * 17, b = -a, up = Math.abs(Math.cos(ph)) * 5; c.translate(0, -up); c.rotate(.09);
      for (const k of [a, b]) line([[0,-44],[k*.7+5,-24],[k-(k<0?9:0), k<0?-11:0]], skin, 7.5);
      line([[0,-72],[b*.8,-57],[b*.8+9,-65]], skin, 5.5);
      box(-9,-80,18,28,7,top); box(-9.5,-56,19,15,4,o.low || [C.indigo,C.ink,C.red,C.deep][i % 4]);
      line([[0,-72],[a*.8,-57],[a*.8+9,-65]], skin, 5.5); circ(3,-91,8.5,skin);
    } else {
      line([[-5,-20],[-5,0]], skin, 6); line([[5,-20],[5,0]], skin, 6);
      if (o.wrap !== undefined) poly([[-10,-54],[10,-54],[14,-10],[-14,-10]], PAT.wear[o.wrap % 8]); else box(-10,-52,20,46,3,o.low || C.indigo);
      if (o.arm === 'up') { line([[-9,-74],[-15,-92],[-7,-104]], skin, 5.5); line([[9,-74],[15,-92],[7,-104]], skin, 5.5); }
      else if (o.arm === 'out') { line([[8,-73],[20,-62],[31,-66]], skin, 5.5); line([[-9,-73],[-14,-54]], skin, 5.5); }
      else { line([[-9,-73],[-14,-50]], skin, 5.5); line([[9,-73],[14,-50]], skin, 5.5); }
      box(-10,-80,20,32,7,top); circ(0,-91,8.5,skin);
      if (o.wrap !== undefined && i % 2) { c.fillStyle = PAT.wear[(o.wrap + 3) % 8]; c.beginPath(); c.arc(0,-93,9.5,Math.PI,TAU); c.fill(); }
      if (o.load) { oval(0,-103,20,5,C.clay); for (let k = -2; k < 3; k++) circ(k*7,-108-(2-Math.abs(k))*2,5,[C.yellow,C.orange,C.leaf][(k+2)%3]); }
    }
  });
}
function tree(x, y, s, f = PAT.dark, r = 0) { at(x, y, s, () => { line([[0,0],[0,-40]], C.brown, 7); oval(0,-62,34,30,f); oval(-22,-48,22,18,f); oval(23,-46,22,18,f); }, r); }
function palm(x, y, s, bend) { at(x, y, s, () => {
  const tx = bend * 50, q = t => [2*(1-t)*t*bend*8 + t*t*tx, -t*190];
  line(Array.from({ length: 9 }, (_, i) => q(i / 8)), C.brown, 9);
  c.translate(tx, -190); c.rotate(bend * .35);
  for (let i = 0; i < 11; i++) { const a = -Math.PI + i * Math.PI / 10; at(0, 0, 1, () => { c.fillStyle = i % 2 ? C.deep : C.leaf; c.beginPath(); c.moveTo(0,-4); c.quadraticCurveTo(34,-19,66,4+Math.abs(5-i)*2); c.quadraticCurveTo(32,8,0,4); c.fill(); }, a); }
  circ(0,2,9,C.orange); circ(8,8,6,C.clay); circ(-7,8,6,C.clay);
}); }
function bird(x, y, s, t, f = C.ink) { const w = Math.sin(t) * 11; at(x, y, s, () => { c.fillStyle = f; c.beginPath(); c.moveTo(-26,-w); c.quadraticCurveTo(-11,-9,0,0); c.quadraticCurveTo(11,-9,26,-w); c.quadraticCurveTo(11,-1,0,6); c.quadraticCurveTo(-11,-1,-26,-w); c.fill(); }); }
function house(x, y, s, wall, roof, lit) { at(x, y, s, () => { box(-30,-38,60,38,1,wall); poly([[-37,-36],[-24,-58],[24,-58],[37,-36]], roof); box(-22,-28,13,13,1,lit || C.indigo); box(9,-28,13,13,1,lit || C.indigo); box(-6,-26,12,26,1,C.brown); }); }
function umbrella(x, y, s, f, tilt = 0) { at(x, y, s, () => { line([[0,0],[0,-92]], C.brown, 4); c.rotate(tilt * .1); c.fillStyle = f; c.beginPath(); c.moveTo(-60,-78); c.quadraticCurveTo(-46,-122,0,-126); c.quadraticCurveTo(46,-122,60,-78); for (let i = 0; i < 4; i++) c.quadraticCurveTo(45-i*30,-90,30-i*30,-78); c.fill(); circ(0,-127,4,C.ink); }); }
function glints(s, y0, y1, f, n = 16) { for (let i = 0; i < n; i++) { const y = lerp(y0, y1, rnd(i + 3)), x = (rnd(i) * s.W * 1.1 + s.t * 9 * (1 + rnd(i + 9))) % (s.W * 1.1) - s.W * .05; c.globalAlpha = .75; line([[x, y], [x + 14 + rnd(i + 5) * 34, y]], f, 2.5); } c.globalAlpha = 1; }
function ripples(s, top, f) { if (s.py < top || s.on < .05) return; c.strokeStyle = f; c.lineWidth = 2.5; for (let i = 0; i < 3; i++) { const q = (s.t * .5 + i / 3) % 1; c.globalAlpha = (1 - q) * s.on; c.beginPath(); c.ellipse(s.px, s.py, 14 + q * 92, 5 + q * 28, 0, 0, TAU); c.stroke(); } c.globalAlpha = 1; }
const near = (s, x, y, r) => s.on * clamp(1 - Math.hypot(s.px - x, s.py - y) / r);

/* ---------- the places ---------- */
/* s: W,H scene size, u drawing unit, wide (landscape), t seconds, px/py pointer, on 0..1 pointer presence */
const SCENES = {
  hero(s) {
    const { W, H, u, t } = s, sx = W * (s.wide ? .745 : .5), sy = H * (s.wide ? .5 : .63), R = Math.min(W * (s.wide ? .185 : .42), H * .36);
    at(sx, sy, 1, () => { for (let i = 0; i < 28; i++) at(0, 0, 1, () => poly([[-R*.045,-R*1.05],[0,-R*(1.2 + near(s, sx + Math.sin(i/28*TAU)*R*1.2, sy - Math.cos(i/28*TAU)*R*1.2, R)*.28)],[R*.045,-R*1.05]], i % 2 ? C.red : C.yellow), i / 28 * TAU + t * .03); });
    circ(sx, sy, R, PAT.sun);
    const hy = H * (s.wide ? .66 : .74);
    hill(s, [[-.02,.62+.1*!s.wide],[.14,.54+.12*!s.wide],[.33,.61+.1*!s.wide],[.55,.56+.12*!s.wide],[.8,.62+.09*!s.wide],[1.05,.57+.12*!s.wide]], PAT.hillFar);
    c.fillStyle = PAT.lake; c.fillRect(-2, hy, W + 4, H - hy + 9);
    c.globalAlpha = .85; for (let i = 0; i < 7; i++) { const w = R * (1 - i * .11); box(sx - w + Math.sin(t + i) * 7, hy + 8 + i * u * .42, w * 2, u * .15, 9, C.yellow); } c.globalAlpha = 1;
    for (const [fx, fy, k, d] of [[.42,.75,.85,1],[.86,.82,1.25,-1]]) {
      const x = W * fx + (s.px - W / 2) * .03 * k * s.on, y = H * (fy + .02 * !s.wide) + Math.sin(t * 1.2 + fx * 9) * 3;
      person(x - 14*u/50*k, y, u / 95 * k, { i: 1, arm: 'out', flip: d < 0 }); person(x + 20*u/50*k, y, u / 100 * k, { i: 2 });
      at(x, y, u / 50 * k, () => { c.fillStyle = C.ink; c.beginPath(); c.moveTo(-66,-15); c.quadraticCurveTo(0,8,66,-15); c.quadraticCurveTo(44,17,0,17); c.quadraticCurveTo(-44,17,-66,-15); c.fill(); line([[-52,-3],[0,6],[52,-3]], C.yellow, 3); });
    }
    hill(s, [[-.03,.86],[.12,.84],[.3,.93],[.5,1.0],[.74,.96],[1.05,.88]], PAT.green);
    palm(W * .05, H * .9, u / 58, .25 + Math.sin(t) * .04); if (s.wide) palm(W * .955, H * .94, u / 46, -.35 + Math.sin(t + 1) * .04);
    for (let i = 0; i < 6; i++) bird(sx - R + i * R * .3 + Math.sin(t * .3) * 20, sy - R * .55 - Math.abs(i - 2.5) * -9, u / 75, t * 5 + i, C.ink);
    ripples(s, hy, C.cream);
  },
  kiriri(s) {
    const { W, H, u, t } = s, low = s.wide ? 0 : .1;
    hill(s, [[-.06,.74+low*.6],[.2,.63+low],[.45,.52+low],[.72,.3+low*2.2],[1.04,.2+low*2.6]], PAT.hillDawn);
    for (let i = 0; i < 15; i++) { const f = .3 + rnd(i) * .7, y = lerp(.66, s.wide ? .29 : .52, clamp((f - .3) / .6)) + rnd(i + 4) * .1 + low * .4; i % 3 ? tree(W * f, H * y, u / 72, PAT.dark) : house(W * f, H * y, u / 60, [C.cream,C.yellow,C.pink][i % 9 / 3], C.red, C.yellow); }
    const ry = x => H * lerp(.86, .57 + low * .7, clamp(x / W, -.1, 1.1));
    poly([[-9, ry(0) - u * 1.1],[W + 9, ry(W) - u * .9],[W + 9, H + 9],[-9, H + 9]], PAT.road);
    line([[-9, ry(0) - u * 1.1],[W + 9, ry(W) - u * .9]], C.cream, 6);
    const n = Math.round(clamp(W / 13, 34, 108));
    for (let i = 0; i < n; i++) {
      const lane = i / n, sp = .8 + rnd(i) * .5, span = W + 160;
      const x = (rnd(i + 50) * span + t * sp * u * 1.15) % span - 80, y = ry(x) - u * .5 + lane * H * .3 + rnd(i + 8) * 7, k = u / 68 * (1 + lane * .75);
      person(x, y - near(s, x, y - u, u * 3.4) * u * 1.1, k, { i, run: t * (7 + sp * 2) + i * 1.7 });
    }
  },

  /* a canyon seen along its floor: the river and both walls follow the same bends, painted from far to near */
  ntahangwa(s) {
    const { W, H, u, t } = s, vx = W * (s.wide ? .7 : .56), y0 = H * (s.wide ? .53 : .5), D = H - y0, k = s.wide ? 1 : .62;
    hill(s, s.wide ? [[-.02,.58],[.36,.54],[.55,.46],[.72,.42],[.88,.46],[1.03,.41]] : [[-.02,.5],[.3,.45],[.6,.47],[1.03,.43]], PAT.hillFar);
    const bend = d => Math.sin(5.6 * Math.log(d + .1) + 2.6), mid = d => vx - W * (s.wide ? .1 : .04) * d + bend(d) * D * (.03 + .3 * k * d), half = d => D * (.035 + .56 * k * d), riv = d => mid(d) + bend(d) * half(d) * .55, rw = d => D * (.014 + .17 * k * d);
    const y = d => y0 + D * d, up = d => D * (.035 + .36 * d), out = d => D * (.02 + .3 * k * d);
    const N = 84, ds = Array.from({ length: N + 1 }, (_, i) => .015 * Math.pow(150, i / N)), items = [];
    const put = (d, f) => items.push([d, f]);
    for (let i = 0; i < 46; i++) { const d = .05 * Math.pow(16, i / 46), side = i % 2 ? 1 : -1; if (s.wide && side < 0 && d > .1) continue; const x = mid(d) + side * (half(d) + out(d) + D * d * (.12 + rnd(i) * .5)), yy = y(d) - up(d) + D * d * .02, z = u / 40 * (.26 + d * 1.1);
      put(d, () => i % 3 ? tree(x, yy, z * .8, i % 2 ? PAT.dark : PAT.green) : at(x, yy, z, () => { for (let j = -3; j < 4; j++) { const b = j * 11 + Math.sin(t + i + j) * 3, h = 118 - Math.abs(j) * 11; c.strokeStyle = j % 2 ? '#c9a93a' : '#7f9a35'; c.lineWidth = 4; c.beginPath(); c.moveTo(j * 3, 0); c.quadraticCurveTo(j * 5, -h * .7, b, -h); c.stroke(); for (let q = 0; q < 3; q++) oval(b * (.7 + q * .15), -h * (.72 + q * .14), 13, 4, j % 2 ? '#9cb443' : '#d3bd4e', j * .3 + q); } })); }
    for (let i = 0; i < 70; i++) { const d = .1 * Math.pow(11, rnd(i)), side = -Math.sign(bend(d)) || 1, x = riv(d) + side * (rw(d) * 1.1 + rnd(i + 30) * half(d) * .8), z = D * d * (.012 + rnd(i + 7) * .028); if (Math.abs(x - mid(d)) > half(d) * .93) continue;
      put(d, () => { const q = near(s, x, y(d), u * 2.6); oval(x, y(d) - q * 9, z * 1.4, z * .9, ['#6d5a55','#a8875f',C.cream,'#8b4a2b','#c9a77a'][i % 5]); }); }
    for (const [d, f, i, w] of [[.2,-.5,4,2],[.36,-.62,2],[.4,-.42,5,1]]) put(d, () => { const e = Math.sign(bend(d)); person(mid(d) + e * f * half(d), y(d), u / 100 * (.35 + d * 2), { i, wrap: w, load: w === 1 }); });
    { const d = .74, e = -Math.sign(bend(d)), x = mid(d) + e * half(d) * .52, z = u / 46; put(d, () => { poly([[x + u*.7, y(d)],[x + u*1.9, y(d) - u],[x + u*3.1, y(d)]], PAT.earth); person(x, y(d), z, { i: 1, arm: 'out', low: C.deep }); at(x + u*.6, y(d) - u * 1.35, z * .9, () => { line([[0,-14],[42,38]], C.brown, 5); poly([[34,34],[52,28],[56,52],[42,54]], C.ink); }, Math.sin(t * 2) * .16); }); }
    items.sort((a, b) => a[0] - b[0]); let n = 0;
    for (let i = 0; i < N; i++) {
      const a = ds[i], b = ds[i + 1], ya = y(a), yb = y(b) + 1.2;
      if (ya < H + 4) { poly([[mid(a)-half(a)-2,ya],[mid(a)+half(a)+2,ya],[mid(b)+half(b)+2,yb],[mid(b)-half(b)-2,yb]], PAT.sand); poly([[riv(a)-rw(a),ya],[riv(a)+rw(a),ya],[riv(b)+rw(b),yb],[riv(b)-rw(b),yb]], PAT.mud); }
      for (const e of [-1, 1]) {
        const p = d => mid(d) + e * half(d), q = d => p(d) + e * out(d), ra = y(a) - up(a), rb = y(b) - up(b) + 1.2;
        poly([[q(a),ra],[e * W * 3 + vx,ra],[e * W * 3 + vx,rb + 2],[q(b),rb]], PAT.green);
        const lit = (p(b) - p(a)) * e < (b - a) * D * .5 * k;
        poly([[p(a),ya],[q(a),ra],[q(b),rb],[p(b),yb]], lit ? PAT.ochre : PAT.clay2);
        line([[q(a),ra],[q(b),rb]], '#8e3c20', 2 + a * 5);
      }
      while (n < items.length && items[n][0] <= b) items[n++][1]();
      if (i % 3 === 0 && ya < H && a > .07) { const m = (i * .37 + t * .22) % 1, x = riv(a) + (m - .5) * rw(a) * 1.3; line([[x - rw(a) * .2, ya],[x, ya - a * 5],[x + rw(a) * .22, ya]], C.cream, 1 + a * 4); }
    }
    if (s.wide) for (const [x, y, q, w, r] of [[.33,.62,58,C.yellow,C.red],[.2,.68,46,C.pink,C.clay],[.07,.72,40,C.cream,C.red],[.29,.72,44,C.sky,C.red]]) { tree(W * x + u * 1.5, H * y - 4, u / 62); house(W * x, H * y, u / q, w, r); }
    ripples(s, H * .62, C.cream);
  },
  centre(s) {
    const { W, H, u, t } = s, top = s.wide ? .46 : .5;
    for (let i = 0; i < 9; i++) { const w = W / 7, h = u * (2.3 + rnd(i + 2) * 2.8), x = i * w - w * .5, y = H * (top + .17); if (s.wide && x < W * .5) continue; box(x, y - h, w * .94, h + H, 2, [C.cream,C.teal,C.pink,C.yellow,C.orange][i % 5]); for (let a = 0; a < 3; a++) for (let b = 0; b < 2; b++) box(x + w * (.14 + a * .27), y - h + u * (.45 + b * 1.05), w * .16, u * .55, 2, C.indigo); }
    c.fillStyle = PAT.earth; c.fillRect(-2, H * (top + .15), W + 4, H);
    for (let r = 0; r < 4; r++) {
      const y = H * (top + .27 + r * .115), k = u / 62 * (1 + r * .28), gap = 150 * k, m = Math.ceil(W / gap) + 2;
      for (let i = 0; i < m; i++) {
        const x = (i - .7 + (r % 2) * .5) * gap, q = near(s, x, y - 90 * k, u * 4), v = i * 3 + r * 5;
        person(x + gap * .42, y + 8, k * 1.05, { i: v, wrap: v, load: v % 3 === 0, flip: v % 2 });
        umbrella(x, y - q * 26, k * (1 + q * .22), PAT.wear[v % 8], Math.sin(t + v) + q * 3);
        box(x - 42 * k, y - 20 * k, 84 * k, 22 * k, 3, C.brown);
        for (let j = 0; j < 6; j++) circ(x + (j * 14 - 35) * k, y - 24 * k, 8.5 * k, [C.red,C.yellow,C.leaf,C.orange,C.cream][(v + (j >> 1)) % 5]);
      }
    }
  },
  buses(s) {
    const { W, H, u, t } = s, gy = H * .84;
    for (let i = 0; i < 7; i++) { const w = W / 5.5, h = u * (s.wide && i < 3 ? 1.7 : 2 + rnd(i + 21) * 2.2); box(i * w - w * .4, H * .64 - h, w * .95, h + H * .2, 2, [C.pink,C.cream,C.yellow,C.sky][i % 4]); box(i * w - w * .32, H * .64 - u * .9, w * .78, u * 1.4, 2, [C.leaf,C.red,C.indigo][i % 3]); }
    c.fillStyle = PAT.clay2; c.fillRect(-2, H * .69, W + 4, H * .05); c.fillStyle = '#4b4468'; c.fillRect(-2, H * .735, W + 4, H);
    for (let i = -1; i < 14; i++) box(i * u * 3.2 - (t * 24) % (u * 3.2), H * .945, u * 1.6, u * .16, 3, C.yellow);
    const n = s.wide ? 9 : 5; for (let i = 0; i < n; i++) person(W * (s.wide ? .05 : .03) + i * u * .85, H * .745 - near(s, W * .05 + i * u * .85, H * .7, u * 3) * u * .5, u / 58, { i, wrap: i % 2 ? i : undefined });
    const wheel = (x, y) => at(x, y, 1, () => { circ(0,0,17,C.ink); circ(0,0,8,C.cream); for (let i = 0; i < 4; i++) line([[0,0],[8,0]].map(([a]) => [Math.cos(t*4+i*1.57)*a, Math.sin(t*4+i*1.57)*a]), C.ink, 2); });
    const pull = (s.px - W * .5) * .1 * s.on;
    at(W * (s.wide ? .7 : .52) + pull, gy + Math.sin(t * 9) * 1.4, u / (s.wide ? 30 : 36), () => {
      box(-120,-104,232,96,16,C.cream); poly([[96,-100],[128,-54],[130,-10],[90,-10]], C.cream);
      c.save(); c.beginPath(); c.rect(-120,-50,250,24); c.clip(); c.fillStyle = PAT.dia; c.fillRect(-120,-50,250,24); c.restore();
      for (let i = 0; i < 4; i++) { box(-108 + i * 48, -92, 42, 35, 5, C.indigo); for (const k of [0, 1]) { const b = Math.sin(t * 9 + i) * 1.2; circ(-97 + i * 48 + k * 20, -70 + b, 8, SKIN[(i + k) % 4]); box(-106 + i * 48 + k * 20, -63 + b, 17, 7, 4, [C.red,C.yellow,C.teal,C.orange][(i * 2 + k) % 4]); } }
      poly([[90,-92],[101,-92],[120,-58],[90,-58]], C.sky); circ(122,-32,6,C.yellow); line([[36,-104],[36,-10]], C.ink, 1.5);
      person(26, -13, .82, { i: 2, arm: 'out', top: C.red }); wheel(-72,-6); wheel(76,-6);
    });
    at(W * (s.wide ? .36 : .4) + pull * 1.7, H * .955 + Math.sin(t * 8) * 1.2, u / (s.wide ? 34 : 38), () => {
      c.fillStyle = C.teal; c.beginPath(); c.moveTo(-92,-12); c.lineTo(-90,-42); c.quadraticCurveTo(-78,-50,-58,-50); c.lineTo(-40,-76); c.lineTo(26,-76); c.lineTo(52,-48); c.quadraticCurveTo(90,-46,94,-32); c.lineTo(95,-12); c.fill();
      poly([[-46,-50],[-33,-70],[-6,-70],[-6,-50]], C.indigo); poly([[0,-50],[0,-70],[23,-70],[41,-50]], C.indigo);
      for (const [x, i] of [[-31,0],[-15,1],[8,2],[24,3]]) { circ(x,-59,7,SKIN[i]); box(x-8,-53,16,5,2,[C.yellow,C.red,C.cream,C.orange][i]); }
      circ(88,-32,5,C.yellow); wheel(-56,-8); wheel(56,-8);
    });
  },
  lumicash(s) {
    const { W, H, u, t } = s, px = W * (s.wide ? .8 : .72), py = H * (s.wide ? .52 : .66), k = u / (s.wide ? 28 : 36);
    hill(s, [[-.05,.78],[.4,.74],[1.05,.77]], PAT.dia2);
    at(px, py, k, () => {
      box(-66,-128,132,262,20,C.ink); box(-57,-112,114,226,8,C.teal); circ(0,124,6,C.cream);
      circ(0,-40,42,PAT.sun); c.textAlign = 'center'; c.fillStyle = C.ink; c.font = '700 21px Figtree,sans-serif'; c.fillText('Cash out', 0, 36);
      for (let i = 0; i < 9; i++) box(-39 + (i % 3) * 28, 50 + (i / 3 | 0) * 20, 22, 14, 4, C.cream); c.textAlign = 'start';
    }, .08);
    const ex = lerp(W * .36, s.px, s.on * .75), ey = lerp(H * .76, Math.max(s.py, H * .5), s.on * .75);
    for (let i = 0; i < 17; i++) { const q = (t * .11 + i / 17) % 1, x = lerp(px - 40 * k, ex, q) + Math.sin(i * 2 + t) * u * .5, y = lerp(py, ey, q) - Math.sin(q * Math.PI) * u * 2.4 + Math.cos(i * 3 + t) * u * .5;
      c.globalAlpha = Math.min(1, q * 9, (1 - q) * 7); at(x, y, u / 40, () => { c.scale(1, .55 + .45 * Math.abs(Math.cos(t * 1.5 + i))); box(-34,-17,68,34,3,[C.leaf,C.red,C.indigo,C.orange][i % 4]); box(-29,-12,58,24,2,C.cream); circ(0,0,9,[C.leaf,C.red,C.indigo,C.orange][i % 4]); }, Math.sin(i * 7 + t * .8) * .6); c.globalAlpha = 1; }
    const bx = W * (s.wide ? .4 : .3), by = H * .92, z = u / 40;
    person(bx + 4 * z, by, z * 1.12, { i: 0, arm: 'out', top: C.yellow }); umbrella(bx - 34 * z, by, z * 1.55, PAT.orange, Math.sin(t));
    box(bx - 62 * z, by - 44 * z, 124 * z, 48 * z, 4, PAT.zigy); box(bx - 70 * z, by - 50 * z, 140 * z, 9 * z, 3, C.brown);
    for (const [d, i] of [[1.0,3],[1.55,4],[2.05,6]]) person(bx + d * 104 * z, by + 6, z * 1.08, { i, wrap: i % 2 ? i : undefined, flip: 1, arm: d < 1.1 ? 'out' : 0 });
  },
  lunch(s) {
    const { W, H, u, t } = s, y0 = H * (s.wide ? .3 : .5);
    c.save(); c.beginPath(); if (s.wide) { c.moveTo(W * .58, -9); c.lineTo(W * 1.0, -9); c.lineTo(W, H + 9); c.lineTo(W * .3, H + 9); } else { c.moveTo(-9, H * .53); c.lineTo(W + 9, H * .49); c.lineTo(W + 9, H + 9); c.lineTo(-9, H + 9); } c.clip(); c.fillStyle = PAT.cloth; c.fillRect(-9, -9, W + 18, H + 18); c.restore();
    const R = Math.min(s.wide ? H * .27 : W * .37, H * .27), X = W * (s.wide ? .72 : .5), Y = H * (s.wide ? .52 : .75);
    const plate = (x, y, r, f, rot) => { const q = near(s, x, y, r * 1.8); oval(x + r * .09, y + r * .12, r * 1.02, r * 1.02, '#0003'); at(x, y, r / 100 * (1 + q * .06), () => { circ(0,0,100,C.cream); c.strokeStyle = C.teal; c.lineWidth = 5; c.beginPath(); c.arc(0,0,91,0,TAU); c.stroke(); circ(0,0,79,'#f3e3c2'); f(); }, rot + (s.px - x) * .0011 * s.on); };
    plate(X, Y, R, () => {
      c.save(); c.beginPath(); c.arc(0,0,78,0,TAU); c.clip();
      oval(-34,-34,46,38,'#fffdf4'); for (let i = 0; i < 80; i++) oval(-34 + (rnd(i)-.5)*82, -34 + (rnd(i+99)-.5)*66, 5, 2, '#e6d9ba', rnd(i+3)*3);
      oval(40,-24,40,43,'#6e2417'); for (let i = 0; i < 46; i++) oval(40 + (rnd(i+7)-.5)*66, -24 + (rnd(i+44)-.5)*72, 7, 4.5, i%3 ? '#a03c23' : '#c45a33', rnd(i)*3);
      oval(-22,46,52,31,C.deep); for (let i = 0; i < 26; i++) oval(-22 + (rnd(i+17)-.5)*88, 46 + (rnd(i+74)-.5)*44, 10, 4, i%2 ? C.leaf : '#3fae5f', rnd(i)*3);
      for (let i = 0; i < 4; i++) at(38 + i * 9, 38 + i * 7, 1, () => { box(-27,-9,54,18,9,'#e8952e'); box(-20,-5,38,6,3,C.yellow); }, -.5 + i * .13);
      c.restore();
    }, .1);
    const a = s.wide ? [W * .915, H * .18, R * .46] : [W * .9, H * .57, R * .34], b = s.wide ? [W * .47, H * .85, R * .46] : [W * .12, H * .95, R * .42];
    plate(a[0], a[1], a[2], () => { for (const [x, r] of [[-30,-.5],[28,.45]]) at(x, 2, 1, () => { oval(0,0,27,45,C.deep); oval(0,0,23,41,'#9ccc4a'); oval(0,2,18,34,'#e3ea8c'); x < 0 ? circ(0,12,13,'#7a4222') : circ(0,12,12,'#c9d565'); }, r); for (let i = 0; i < 3; i++) { circ(-20 + i * 20, 57 - (i % 2) * 5, 10, C.red); circ(-20 + i * 20, 57 - (i % 2) * 5, 5, '#f27a55'); } }, .3);
    plate(b[0], b[1], b[2], () => { circ(0,0,60,C.red); circ(0,0,48,'#e8542f'); for (let i = 0; i < 9; i++) circ(Math.cos(i*2.4)*i*4.6, Math.sin(i*2.4)*i*4.6, 5, i%2 ? C.yellow : C.leaf); }, 0);
    const bx = s.wide ? W * .93 : W * .9, by = H * (s.wide ? .74 : .92), br = R * (s.wide ? .23 : .2); circ(bx + 7, by + 9, br, '#0003'); circ(bx, by, br, C.leaf); circ(bx, by, br * .55, C.yellow); for (let i = 0; i < 16; i++) circ(bx + Math.cos(i/16*TAU)*br*.55, by + Math.sin(i/16*TAU)*br*.55, br*.09, C.yellow);
    const steam = lerp(X, s.px, s.on * .18); c.globalAlpha = .55; for (let i = 0; i < 4; i++) { const p = []; for (let j = 0; j < 14; j++) p.push([steam + (i - 1.5) * R * .3 + Math.sin(j * .7 - t * 2 + i) * 9, Y - j * R * .085]); line(p, '#fff', 6); } c.globalAlpha = 1;
  },
  supermarket(s) {
    const { W, H, u, t } = s, w = Math.min(W * (s.wide ? .43 : .9), H * .85), x = s.wide ? W * .945 - w : (W - w) / 2, y = H * (s.wide ? .2 : .52), h = H * .93 - y;
    c.fillStyle = PAT.earth; c.fillRect(-2, H * .86, W + 4, H); house(W * (s.wide ? .1 : -.02), H * .88, u / 24, C.pink, C.clay); if (s.wide) house(W * .3, H * .88, u / 26, C.sky, C.red);
    box(x, y, w, h, 6, C.leaf); box(x + w * .04, y + h * .2, w * .92, h * .8, 4, '#fff1c9');
    c.save(); c.fillStyle = C.yellow; c.textAlign = 'center'; c.font = `${Math.min(w * .115, h * .14)}px Shrikhand,serif`; c.fillText('Supermarket', x + w / 2, y + h * .14); c.restore();
    const cols = 13, rows = 4, cw = w * .88 / cols, rh = h * .175, col = [C.red,C.yellow,C.teal,C.orange,C.indigo,C.leaf,C.pink,C.cream];
    for (let r = 0; r < rows; r++) { const sy = y + h * .23 + (r + 1) * rh; for (let i = 0; i < cols; i++) { const px = x + w * .06 + i * cw, k = (r * 5 + (i / 3 | 0)) % 8, j = near(s, px + cw / 2, sy - rh / 2, u * 2.4), hop = Math.abs(Math.sin(t * 8 + i)) * j * rh * .28, ph = rh * (.52 + .2 * rnd(k + r * 3));
        if (k % 3 === 0) { box(px + cw*.2, sy - ph - hop, cw * .6, ph, 5, col[k]); box(px + cw*.36, sy - ph - 7 - hop, cw * .28, 9, 2, C.ink); box(px + cw*.2, sy - ph*.6 - hop, cw*.6, ph*.3, 0, C.cream); }
        else if (k % 3 === 1) { box(px + cw*.08, sy - ph - hop, cw * .84, ph, 2, col[k]); circ(px + cw / 2, sy - ph / 2 - hop, cw * .24, C.cream); }
        else { box(px + cw*.1, sy - ph*.72 - hop, cw * .8, ph*.72, 4, col[k]); box(px + cw*.1, sy - ph*.5 - hop, cw*.8, ph*.22, 0, C.yellow); } }
      box(x + w * .04, sy, w * .92, 6, 0, C.brown); }
    const z = w / 300, tx = x + w * .54 + (s.px - x - w * .5) * .1 * s.on, ty = H * .955;
    person(tx - 92 * z, ty, z * 1.55, { i: 1, wrap: 1, arm: 'out' });
    at(tx, ty, z * 1.25, () => { line([[-48,-68],[-36,-68],[-24,-18],[40,-18]], C.ink, 5); for (let i = 0; i < 5; i++) box(-24 + i * 14, -76 - (i % 2) * 11, 13, 32, 2, col[i]); poly([[-36,-60],[52,-60],[42,-24],[-26,-24]], '#dfe7ee'); for (let i = 0; i < 6; i++) line([[-28+i*14,-60],[-20+i*11,-24]], C.ink, 1.6); line([[-32,-42],[47,-42]], C.ink, 1.6); circ(-18,-6,6.5,C.ink); circ(34,-6,6.5,C.ink); });
  },
  landfill(s) {
    const { W, H, u, t } = s, low = s.wide ? 0 : .08;
    hill(s, [[-.04,.7],[.3,.66],[.7,.67],[1.05,.7]], PAT.grass);
    hill(s, [[-.02,.82],[.25,.74+low*.4],[.5,.6+low],[.7,.4+low*1.7],[.86,.44+low*1.6],[1.02,.64]], PAT.earth);
    for (let i = 0; i < 190; i++) { const f = .3 + rnd(i) * .7, ytop = lerp(.76, .43 + low * 1.7, clamp((f - .3) / .4)) + clamp((f - .84) / .2) * .2, y = lerp(ytop + .035, .97, rnd(i + 200)), q = 9 + rnd(i + 3) * 17;
      at(W * f, H * y, u / 48, () => { if (i % 4 === 0) circ(0, 0, q * .62, [C.teal,C.cream,C.red][i % 3]); else box(-q/2,-q/2,q,q*.65,2, i % 5 ? [C.red,C.sky,C.cream,C.yellow,C.indigo,C.pink][i % 6] : PAT.wear[i % 8]); }, rnd(i + 5) * 3); }
    for (let j = 0; j < 3; j++) { const p = []; for (let i = 0; i < 16; i++) p.push([W * (.62 + j * .11) + Math.sin(i * .5 - t + j) * (4 + i * 2) + i * 7, H * (.5 + low) - i * H * .021]); c.globalAlpha = .3; line(p, '#fff', u * .42); c.globalAlpha = 1; }
    hill(s, [[-.02,.9],[.3,.88],[.6,.9],[1.02,.93]], PAT.sand);
    for (const [f, y, i] of [[.5,.88,1],[.61,.91,4],[.8,.89,2],[.9,.93,7]]) { person(W * f, H * y, u / 48, { i, wrap: i % 2 ? i : undefined, arm: i === 4 ? 'out' : 0, low: C.deep }); oval(W * f + u * .75, H * y - u * .38, u * .5, u * .58, [C.cream,C.yellow,C.sky][i % 3]); line([[W*f+u*.6,H*y-u*.9],[W*f+u*.9,H*y-u*.9]], C.ink, 3); }
    for (let i = 0; i < 13; i++) { const bx = W * (.45 + rnd(i) * .5) + Math.cos(t * .4 + i) * u * 1.3, by = H * (.24 + low * 2.4 + rnd(i + 5) * .26) + Math.sin(t * .5 + i) * u * .6, q = near(s, bx, by, u * 5); bird(bx + (bx - s.px) * q * .6, by - q * u * 1.8, u / 50, t * (4 + q * 9) + i, C.ink); }
  },
  gatumba(s) {
    const { W, H, u, t } = s, wy = H * (s.wide ? .62 : .66);
    hill(s, [[-.03,.58],[.25,.53],[.5,.57],[.75,.5],[1.03,.56]], PAT.hillFar);
    for (let i = s.wide ? 4 : 0; i < 9; i++) palm(W * (.03 + i * .125), wy + 12, u / 105 * (.8 + rnd(i) * .5), (rnd(i + 3) - .5) + Math.sin(t + i) * .05);
    c.fillStyle = PAT.flood; c.fillRect(-2, wy, W + 4, H);
    const hs = [[.12,.17*s.wide+.06*!s.wide,1.0,C.pink],[.36,.1*s.wide+.04*!s.wide,.9,C.yellow],[.58,.09,1.25,C.cream],[.86,.07,1.3,C.sky]];
    hs.forEach(([f, d, k, w], i) => { const x = W * f, y = wy + H * d, z = u / 26 * k * (s.wide ? 1 : .8), hp = near(s, x, y, u * 4);
      c.globalAlpha = .35; at(x + Math.sin(t * 1.5 + i) * 4, y, z, () => { c.scale(1, -.7); box(-30,-26,60,26,0,w); poly([[-37,-24],[-24,-46],[24,-46],[37,-24]], C.clay); }); c.globalAlpha = 1;
      c.save(); c.beginPath(); c.rect(x - 60 * z, 0, 120 * z, y); c.clip(); house(x, y + 13 * z, z, w, i % 2 ? C.clay : C.red, hp > .2 ? C.yellow : C.indigo); box(x - 30 * z, y - 5 * z, 60 * z, 5 * z, 0, '#8c5a3a'); c.restore();
      c.strokeStyle = C.cream; c.lineWidth = 3; c.beginPath(); c.ellipse(x, y + 2, 36 * z, 4 * z, 0, 0, Math.PI); c.stroke(); });
    glints(s, wy + 20, H, C.cream);
    const bx = lerp(W * .42, clamp(s.px, W * .1, W * .9), s.on * .6), by = H * .885 + Math.sin(t * 1.3) * 4, z = u / 38;
    person(bx - 48 * z, by - 2, z * 1.1, { i: 1, arm: 'out', top: C.red }); line([[bx-14*z,by-116*z],[bx-22*z,by+32*z]], C.brown, 5); person(bx + 8 * z, by + 14 * z, z, { i: 3, wrap: 2 }); person(bx + 50 * z, by + 12 * z, z * .72, { i: 5 });
    at(bx, by, z, () => { c.fillStyle = PAT.zigy; c.beginPath(); c.moveTo(-118,-20); c.quadraticCurveTo(0,8,118,-20); c.quadraticCurveTo(80,26,0,26); c.quadraticCurveTo(-80,26,-118,-20); c.fill(); });
    ripples(s, wy, C.cream);
  },
  rusizi(s) {
    const { W, H, u, t } = s, vx = W * (s.wide ? .66 : .55);
    hill(s, [[-.03,.56],[.2,.5],[.45,.55],[.7,.48],[1.03,.54]], PAT.hillFar);
    c.fillStyle = PAT.grass; c.fillRect(-2, H * .6, W + 4, H);
    c.fillStyle = PAT.lake; c.beginPath(); c.moveTo(vx, H * .6); c.bezierCurveTo(vx + u * 9, H * .67, vx - u * 13, H * .73, W * .3, H + 9); c.lineTo(W * .86, H + 9); c.bezierCurveTo(vx - u * 1, H * .78, vx + u * 14, H * .68, vx + u * 1.4, H * .6); c.fill();
    const ps = []; for (let i = 0; i < 17; i++) { const d = i / 17, x = W * ((i * .377 + .06) % 1); ps.push([x, H * lerp(.615, .93, d * d), u / lerp(125, 44, d * d), i]); }
    for (const [x, y, k, i] of ps) { if (Math.abs(x - W * .55) < W * .17 && y > H * .72) continue; const q = near(s, x, y - 130 * k, u * 5); palm(x, y, k, (rnd(i + 2) - .5) * .6 + Math.sin(t * .9 + i) * .05 + Math.sign(x - s.px) * q * .8); }
    at(W * (s.wide ? .47 : .3), H * .835, u / 52, () => { for (const x of [-26,-14,20,31]) line([[x,-34],[x,0]], '#8a4a24', 5); oval(2,-44,38,19,'#a75a2b'); line([[30,-52],[44,-78]], '#a75a2b', 13); oval(51,-82,14,8,'#a75a2b',.3); line([[44,-88],[36,-106],[45,-122]], C.ink, 3); line([[48,-89],[46,-106],[55,-120]], C.ink, 3); for (let i = 0; i < 4; i++) line([[-20+i*13,-57],[-22+i*13,-36]], C.cream, 2.5); });
    for (let i = 0; i < 34; i++) { const x = W * i / 33, y = H * 1.01, sw = Math.sin(t * 1.3 + i) * 7 + near(s, x, H * .9, u * 4) * (x < s.px ? -26 : 26); if (Math.abs(x - W * .58) < W * .13) continue; line([[x, y],[x + sw, y - u * (1.4 + rnd(i) * 1.8)]], C.deep, 4); oval(x + sw, y - u * (1.5 + rnd(i) * 1.8), 5, 15, C.clay); }
    for (let i = 0; i < 9; i++) bird(vx + Math.cos(t * .25 + i * .5) * u * 5 + i * 11, H * .4 + (s.wide ? 0 : H * .12) + Math.sin(t * .4 + i) * u, u / 58, t * 4 + i, i % 2 ? C.cream : C.ink);
    ripples(s, H * .72, C.cream);
  },
  hippos(s) {
    const { W, H, u, t } = s, wy = H * .58;
    hill(s, [[-.03,.555],[.25,.53],[.45,.545],[.7,.47+.06*!s.wide],[1.03,.42+.1*!s.wide]], PAT.dark);
    c.fillStyle = PAT.flood; c.fillRect(-2, wy, W + 4, H); glints(s, wy + 10, H, C.yellow, 22);
    const hip = (x, y, k, i) => { const q = near(s, x, y - 40 * k, 210 * k), dy = q * 62 * k + Math.sin(t * .9 + i * 2) * 5, dx = clamp((s.px - x) / W, -1, 1) * 7 * s.on, dl = clamp((s.py - y) / H, -1, 1) * 4 * s.on;
      c.save(); c.beginPath(); c.rect(x - 240 * k, 0, 480 * k, y); c.clip();
      at(x, y + dy, k, () => {
        oval(95,8,120,62,PAT.hippo); if (i === 0) at(150,-48,.9,() => { line([[-3,0],[-4,-18]],C.ink,3); line([[5,0],[5,-18]],C.ink,3); oval(0,-32,19,11,'#fff'); line([[12,-36],[20,-52],[17,-62]],'#fff',6); poly([[17,-66],[34,-61],[17,-58]],C.orange); });
        const e = Math.sin(t * 7 + i * 3) > .82 ? .4 : 0;
        for (const d of [-1, 1]) at(d * 52, -104, 1, () => { oval(0,-8,13,19,'#6d4a63'); oval(0,-6,7,11,C.pink); }, d * (.45 + e));
        oval(0,-58,67,57,PAT.hippo); for (const d of [-1, 1]) { circ(d * 37,-96,18,'#7d5672'); circ(d * 37,-97,10.5,C.cream); circ(d * 37 + dx * .55,-97 + dl * .6,6,C.ink); }
        oval(0,-14,92,48,'#8d6480'); oval(0,-24,82,32,'#9a708c'); for (const d of [-1, 1]) { oval(d * 38,-37,13,9,'#4d2f45',d * .3); for (let j = 0; j < 4; j++) circ(d * (52 + j * 9),-11 + (j % 2) * 9,2,'#4d2f45'); }
      }); c.restore();
      c.strokeStyle = C.cream; c.lineWidth = 3; for (let j = 0; j < 2; j++) { c.globalAlpha = .8 - j * .35; c.beginPath(); c.ellipse(x + 20 * k, y + 3, (118 + j * 34 + Math.sin(t + j) * 5) * k, (11 + j * 9) * k, 0, 0, Math.PI); c.stroke(); } c.globalAlpha = 1; };
    const z = Math.min(W * (s.wide ? .0016 : .0024), H * .0025);
    hip(W * (s.wide ? .86 : .82), H * (s.wide ? .66 : .67), z * .55, 1); hip(W * (s.wide ? .36 : .2), H * (s.wide ? .82 : .72), z * .62, 2); hip(W * (s.wide ? .66 : .5), H * (s.wide ? .87 : .9), z * 1.25, 0);
    ripples(s, wy, C.yellow);
  },
  intwari(s) {
    const { W, H, u, t } = s, top = s.wide ? .3 : .49, rows = 9;
    poly([[W*(s.wide?.54:-.02),H*(top+.07)],[W+9,H*(top-.02)],[W+9,H*.8],[-9,H*.8],[-9,H*(top+(s.wide?.4:.32))]], PAT.zigy);
    const n = Math.ceil(W / (u * .62)); for (let r = 0; r < rows; r++) for (let i = 0; i < n; i++) { const x = (i + (r % 2) * .5) * u * .62, y = H * (top + .09) + r * (H * (.74 - top) - H * .09) / rows; if (s.wide && x < W * .56 - r * W * .05) continue; if (!s.wide && y < H * (top + .1) - x * .04) continue; const v = i * 7 + r * 13, q = Math.max(near(s, x, y, u * 4), Math.max(0, Math.sin(t * 1.6 - i * .16) - .8) * 4), l = q * u * .5, k = u / 100;
      if (q > .25) { line([[x-7*k*2,y-l+8],[x-20*k,y-l-34*k]], SKIN[v%4], 3); line([[x+7*k*2,y-l+8],[x+20*k,y-l-34*k]], SKIN[v%4], 3); } box(x - 17*k, y - l + 8*k, 34*k, 40*k, 8*k, [C.red,C.yellow,C.cream,C.leaf,C.orange,C.pink][v % 6]); circ(x, y - l, 13*k, SKIN[v % 4]); }
    box(-9, H * .735, W + 18, H * .035, 0, C.cream); for (let i = 0; i < 12; i++) box(W * i / 11 - W * .04, H * .735, W * .06, H * .035, 0, [C.red,C.leaf,C.indigo][i % 3]);
    for (let i = 0; i < 12; i++) poly([[W*(i/12)-9,H*.77],[W*((i+1)/12)+9,H*.77],[W*((i+1)*1.5/12-.25)+9,H+9],[W*(i*1.5/12-.25)-9,H+9]], i % 2 ? '#23a052' : '#128443');
    line([[-9,H*.79],[W+9,H*.79]], C.cream, 4); c.strokeStyle = C.cream; c.lineWidth = 4; c.beginPath(); c.ellipse(W*.6,H*.93,u*4,u*1.1,0,0,TAU); c.stroke();
    const bx = lerp(W * (.6 + Math.sin(t * .7) * .22), clamp(s.px, W*.06, W*.94), s.on * .85), hop = Math.abs(Math.sin(t * 3.2)) * u * 1.3, by = H * .95;
    [[.16,.87,0],[.38,.9,1],[.58,.86,0],[.78,.92,1],[.92,.86,0]].forEach(([f, y, k], i) => { const x = lerp(W * f, bx, .22); person(x, H * y, u / 52, { i: i + 1, run: t * 8 + i, top: k ? C.red : C.cream, low: k ? C.cream : C.indigo, flip: x > bx }); });
    oval(bx, by + 7, u * .4, u * .1, '#0004'); at(bx, by - hop - u * .2, u / 90, () => { circ(0,0,34,C.cream); poly([0,1,2,3,4].map(i => [Math.sin(i*TAU/5)*14,-Math.cos(i*TAU/5)*14]), C.ink); for (let i = 0; i < 5; i++) circ(Math.sin((i+.5)*TAU/5)*29,-Math.cos((i+.5)*TAU/5)*29,5.5,C.ink); }, bx * .02);
  },
  zeimet(s) {
    const { W, H, u, t } = s, wy = H * (s.wide ? .58 : .64), sx = W * (s.wide ? .56 : .3), R = Math.min(W * .2, H * .19);
    circ(sx, wy - R * .35, R, PAT.sun);
    hill(s, [[-.03,.55+.06*!s.wide],[.2,.5+.07*!s.wide],[.42,.545+.06*!s.wide],[.64,.52+.065*!s.wide],[.85,.48+.08*!s.wide],[1.03,.53+.07*!s.wide]], '#5a2a7a');
    c.fillStyle = PAT.dusk; c.fillRect(-2, wy, W + 4, H);
    c.globalAlpha = .9; for (let i = 0; i < 10; i++) { const w = R * (1.05 - i * .07), y = wy + 8 + i * i * 1.7 + i * 9; box(sx - w + Math.sin(t * 1.3 + i) * 9 + (s.px - W/2) * .02 * i * s.on, y, w * 2, 4 + i * .7, 9, C.yellow); } c.globalAlpha = 1;
    const wet = (x, y, w, f) => { c.save(); c.beginPath(); c.rect(-99, 0, W + 200, y); c.clip(); f(); c.restore(); c.globalAlpha = .28; c.save(); c.translate(Math.sin(t + x) * 3, y * 2); c.scale(1, -1); c.beginPath(); c.rect(-99, y - H * .22, W + 200, H * .22); c.clip(); f(); c.restore(); c.globalAlpha = 1; c.strokeStyle = C.cream; c.lineWidth = 2.5; c.beginPath(); c.ellipse(x, y + 1, w + Math.sin(t * 2 + x) * 4, w * .13, 0, 0, Math.PI); c.stroke(); };
    const lamp = (x, y, k) => wet(x, y, 20 * k, () => { const q = near(s, x + 30 * k, y - 190 * k, u * 4); if (q > .02) { c.globalAlpha = q * .4; circ(x + 38 * k, y - 186 * k, 60 * k, C.yellow); c.globalAlpha = 1; } line([[x,y+20],[x,y-180*k],[x+14*k,y-194*k],[x+38*k,y-194*k]], C.ink, 6*k); box(x + 24*k, y - 196*k, 30*k, 11*k, 4, q > .1 ? C.yellow : C.cream); });
    const hut = (x, y, k) => wet(x, y, 80 * k, () => { for (const d of [-52,0,52]) line([[x+d*k,y+30],[x+d*k,y-66*k]], C.ink, 7*k); c.fillStyle = PAT.clay; c.beginPath(); c.moveTo(x-88*k,y-52*k); c.quadraticCurveTo(x-30*k,y-84*k,x,y-138*k); c.quadraticCurveTo(x+30*k,y-84*k,x+88*k,y-52*k); c.fill(); });
    const dead = (x, y, k) => wet(x, y, 20 * k, () => { line([[x,y+20],[x+4*k,y-80*k],[x-6*k,y-150*k]], C.ink, 9*k); for (const [a,b,d,e] of [[-70,4,-108,34],[-88,3,-130,-38],[-110,0,-160,24],[-128,-4,-172,-22]]) line([[x+b*k,y+a*k],[x+e*k,y+d*k]], C.ink, 5*k); });
const hx = W * (s.wide ? .76 : .55), hy = H * (s.wide ? .75 : .77), z = u / (s.wide ? 34 : 40);
    wet(hx, hy, 165 * z, () => at(hx, hy, z, () => {
      box(-150,-172,300,240,3,C.cream); box(-150,-172,60,240,0,'#f0d3b0'); box(-160,-184,320,15,3,C.red);
      box(-72,-226,144,40,4,C.ink); c.fillStyle = C.yellow; c.textAlign = 'center'; c.font = '32px Shrikhand,serif'; c.fillText('Hotel', 0, -195); c.textAlign = 'start';
      for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) { const x = -136 + i * 47, y = -152 + r * 58, q = near(s, hx + (x + 16) * z, hy + (y + 18) * z, u * 3); box(x, y, 34, 38, 3, C.indigo); if (q > .05) { c.globalAlpha = q; box(x, y, 34, 38, 3, C.yellow); c.globalAlpha = 1; } line([[x+17,y+2],[x+17,y+36]], C.cream, 2); if (r < 2) { box(x - 5, y + 34, 44, 5, 1, C.red); for (let j = 0; j < 5; j++) line([[x-3+j*10,y+22],[x-3+j*10,y+35]], C.red, 2); } }
      box(-150,-9,300,20,0,'#b98a6a');
    }));
    dead(W * (s.wide ? .5 : .1), H * .76, u / 54); lamp(W * (s.wide ? .4 : .9), H * .82, u / 56); hut(W * (s.wide ? .53 : .26), H * .92, u / 44); dead(W * .95, H * .9, u / 44);
    glints(s, wy + 30, H, C.orange, 12); ripples(s, wy, C.yellow);
  },
  mutoyi(s) {
    const { W, H, u, t } = s, ty = H * (s.wide ? .74 : .8);
    const bx = W * (s.wide ? .5 : .02), bw = W - bx; c.fillStyle = PAT.night; c.fillRect(-2, H * .55, W + 4, H);
    box(bx, H * (s.wide ? .3 : .51), bw + 9, H, 0, '#8d3150'); for (let i = 0; i < 3; i++) box(bx + bw * (.1 + i * .3), H * (s.wide ? .42 : .565), bw * .22, H * (s.wide ? .2 : .11), 6, C.yellow);
    for (let i = 0; i < 3; i++) person(bx + bw * (.21 + i * .3), H * (s.wide ? .7 : .73), u / (s.wide ? 34 : 44), { i: i + 2, wrap: i + 1 });
    const n = s.wide ? 13 : 8, y0 = H * (s.wide ? .2 : .49), sag = i => y0 + Math.sin(i / (n - 1) * Math.PI * 2.99 % Math.PI) * u * 1.1, X = i => W * (s.wide ? lerp(.44, 1.01, i / (n - 1)) : lerp(-.02, 1.02, i / (n - 1)));
    line(Array.from({ length: (n - 1) * 5 + 1 }, (_, i) => [X(i / 5), sag(i / 5)]), C.ink, 2.5);
    for (let i = 0; i < n; i++) { const q = near(s, X(i), sag(i), u * 4), x = X(i) + Math.sin(t + i) * 2; c.globalAlpha = .18 + q * .35; circ(x, sag(i) + 11, u * (.55 + q * .7), C.yellow); c.globalAlpha = 1; circ(x, sag(i) + 11, u * .17, C.cream); }
    c.fillStyle = PAT.table; c.fillRect(-9, ty, W + 18, H); box(-9, ty, W + 18, u * .3, 0, C.cream);
    const pot = (x, y, k, tall) => { const q = near(s, x, y - 60 * k, 130 * k); at(x, y, k, () => { c.save(); c.beginPath(); if (tall) { c.moveTo(-18,-128); c.quadraticCurveTo(-16,-102,-44,-72); c.quadraticCurveTo(-58,-24,-26,0); c.lineTo(26,0); c.quadraticCurveTo(58,-24,44,-72); c.quadraticCurveTo(16,-102,18,-128); } else { c.moveTo(-62,-52); c.quadraticCurveTo(-56,0,-22,0); c.lineTo(22,0); c.quadraticCurveTo(56,0,62,-52); } c.clip(); c.translate(q * 30 + t * 2 % 48, 0); c.fillStyle = PAT.pot; c.fillRect(-190, -140, 380, 150); c.restore(); if (tall) { oval(0,-128,18,5,C.indigo); c.strokeStyle = '#2356a8'; c.lineWidth = 8; c.beginPath(); c.arc(46,-84,24,-1.7,1.5); c.stroke(); } else oval(0,-52,62,11,'#2356a8'); }, Math.sin(q * 6 + t * 3) * q * .06); };
    const k = u / (s.wide ? 40 : 50), base = H * .93;
    pot(W * (s.wide ? .93 : .88), base - u * .4, k * 1.25, 1); pot(W * (s.wide ? .45 : .14), base - u * .2, k * 1.05, 0);
    at(W * (s.wide ? .69 : .51), base, k * 1.25, () => {
      oval(0,0,150,25,'#0005'); oval(0,-8,146,25,C.cream); oval(0,-11,122,19,'#2356a8'); oval(0,-13,114,16,C.cream);
      for (const [x, y, r] of [[-62,-34,-.35],[-50,-52,-.2],[-38,-70,-.05]]) at(x, y, 1, () => { c.strokeStyle = '#d99a1e'; c.lineWidth = 23; c.lineCap = 'round'; c.beginPath(); c.arc(0,-46,58,.75,2.3); c.stroke(); c.strokeStyle = C.yellow; c.lineWidth = 15; c.beginPath(); c.arc(0,-48,58,.75,2.3); c.stroke(); }, r);
      oval(34,-60,34,40,C.deep,.3); oval(30,-63,22,29,'#1c7a59',.3);
      for (const [x, y, r] of [[4,-34,24],[84,-32,22],[60,-22,19]]) { circ(x, y, r, C.red); oval(x - r*.3, y - r*.35, r*.34, r*.22, '#f58a78', -.5); for (let i = 0; i < 5; i++) at(x, y - r*.86, 1, () => oval(6,0,8,2.6,C.leaf), i * 1.26); }
      for (let i = 0; i < 7; i++) at(-88 + i * 11, -24 + (i % 2) * 5, 1, () => { oval(0,0,17,5.5,i % 2 ? C.leaf : '#3fae5f'); }, -.5 + (i % 3) * .3);
      for (const [x, y] of [[108,-26],[100,-42]]) { circ(x, y, 13, C.orange); circ(x - 4, y - 4, 4, '#ffb071'); }
    });
    for (let i = 0; i < 3; i++) { const p = []; for (let j = 0; j < 12; j++) p.push([W * (s.wide ? .69 : .51) + (i - 1) * u + Math.sin(j * .7 - t * 2 + i) * 7, base - u * 2.9 - j * u * .23]); c.globalAlpha = .4; line(p, '#fff', 5); c.globalAlpha = 1; }
  },
  teza(s) {
    const { W, H, u, t } = s, low = s.wide ? 0 : .13;
    hill(s, [[-.03,.5+low],[.2,.42+low],[.45,.46+low],[.7,.2+low*2.3],[.9,.16+low*2.5],[1.03,.24+low*2]], PAT.dark);
    for (let i = 0; i < 40; i++) { const f = .4 + (i * .618 % 1) * .62, d = rnd(i), y = lerp(.45 + low, .27 + low * 2, clamp((f - .4) / .35)) + d * .2; tree(W * f, H * y, u / 48 * (.8 + d * .5), i % 3 ? PAT.dark : PAT.green, Math.sin(t + i) * .02 + near(s, W * f, H * y - u, u * 3) * .12); }
    const mx = W * (s.wide ? .84 : .78), my = H * (.3 + low * 2), jump = near(s, mx, my, u * 4);
    at(mx, my - jump * u, u / 42, () => {
      line([[-100,30],[78,22]], C.brown, 9); c.strokeStyle = '#fff'; c.lineWidth = 11; c.lineCap = 'round'; c.beginPath(); c.moveTo(-24,16); c.quadraticCurveTo(-46,52,-30,100); c.stroke();
      oval(-6,0,30,23,C.ink,-.35); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(-32,-12); c.quadraticCurveTo(-6,2,14,-14); c.quadraticCurveTo(8,14,-4,30); c.quadraticCurveTo(-30,26,-32,-12); c.fill();
      line([[14,4],[22,26]], C.ink, 8); line([[-14,12],[2,25]], C.ink, 8);
      circ(22,-27,18,C.ink); oval(22,-22,17,14,'#fff'); oval(22,-22,11.5,13,'#3a3446'); oval(22,-14,7,5,'#5b5268'); circ(17.5,-25,2.6,C.yellow); circ(26.5,-25,2.6,C.yellow); circ(17.5,-25,1.2,C.ink); circ(26.5,-25,1.2,C.ink);
    }, Math.sin(t) * .02);
    c.globalAlpha = .8; for (let i = 0; i < 7; i++) { let x = (rnd(i) * W * 1.3 + t * 9 * (1 + rnd(i + 2))) % (W * 1.4) - W * .2; const y = H * (.36 + low + rnd(i + 6) * .17), q = near(s, x, y, u * 7); x += Math.sign(x - s.px) * q * u * 5; c.globalAlpha = .8 * (1 - q * .7); for (const [a, b] of [[-1.8,.5],[0,.85],[1.8,.55]]) oval(x + a * u, y, u * 1.9, u * b, '#f3fbee'); } c.globalAlpha = 1;
    hill(s, [[-.03,.62+low*.6],[.25,.56+low*.7],[.5,.62+low*.5],[.78,.55+low*.7],[1.03,.6+low*.5]], PAT.tea);
    hill(s, [[-.03,.74],[.3,.7],[.55,.75],[.8,.68],[1.03,.73]], PAT.tea2);
    const pick = (f, y, k, i) => { const x = W * f, q = near(s, x, H * y - u, u * 3); person(x, H * y - q * u * .3, u / k, { i, wrap: i, arm: q > .2 ? 'up' : 'out', flip: i % 2 }); at(x + (i % 2 ? 1 : -1) * 15 * u / k, H * y - 62 * u / k, u / k, () => { poly([[-14,-20],[14,-20],[10,18],[-10,18]], PAT.sand); oval(0,-20,14,5,C.leaf); }); };
    pick(.4, .75, 62, 1); pick(.62, .765, 58, 4); pick(.86, .73, 60, 3);
    hill(s, [[-.03,.87],[.25,.84],[.5,.89],[.75,.82],[1.03,.87]], PAT.tea); pick(.54, .93, 40, 2); pick(.76, .91, 42, 5);
    hill(s, [[-.03,.95],[.4,.96],[.7,.93],[1.03,.97]], PAT.tea2);
  }
};
/* sky colours, top and bottom, for each place */
const SKIES = { hero:['#f5859b','#ffc98a'], kiriri:['#ff9d7a','#ffd58a'], ntahangwa:['#ffd27a','#ffe9b0'], centre:['#8ddbe0','#d8f1dc'], buses:['#ffd23f','#ffe795'], lumicash:['#ff9f8a','#ffcdb0'], lunch:['#ffcf4a','#ffb545'], supermarket:['#9be0e4','#d9f3e6'], landfill:['#f4c98d','#fbe6bd'], gatumba:['#a7dfe0','#f4f0cf'], rusizi:['#ffd977','#ffefb8'], hippos:['#ffb35c','#ffd98f'], intwari:['#ff8f4f','#ffc168'], zeimet:['#d42a5c','#ff8a3c'], mutoyi:['#171a4f','#3a2a78'], teza:['#cfeee0','#eef8dc'] };
