// (c) 2026 Post Millennium Renaissance - SPDX-License-Identifier: PolyForm-Noncommercial-1.0.0
// Builds the LIFT ACCESS board. Park facts and map shapes are read from ../index.html.
// Run:  node board-game/build.js        (needs Playwright for the PNG and PDF)
const fs = require('fs'), path = require('path');
const DIR = __dirname;
const page = fs.readFileSync(path.join(DIR, '..', 'index.html'), 'utf8');

/* ---------- data block: edit this to change the board ---------- */
const GROUPS = {
  brown:  { color:'#7A4A26', ink:'#FFF8EA', state:'New York',      abbr:'NY' },
  lblue:  { color:'#9AD7F2', ink:'#14201B', state:'Vermont',       abbr:'VT' },
  pink:   { color:'#C2307A', ink:'#FFFFFF', state:'New Hampshire', abbr:'NH' },
  orange: { color:'#F08A24', ink:'#14201B', state:'Idaho',         abbr:'ID' },
  red:    { color:'#C4262E', ink:'#FFFFFF', state:'California',    abbr:'CA' },
  yellow: { color:'#F7CF1D', ink:'#14201B', state:'Utah',          abbr:'UT' },
  green:  { color:'#17713F', ink:'#FFFFFF', state:'Colorado',      abbr:'CO' },
  dblue:  { color:'#1D3A8F', ink:'#FFFFFF', state:'The Big Two',   abbr:''   },
};
// [group, name in the guide, lines on the tile, price]
const P = (g, key, lines, price) => ({ type:'park', g, key, lines, price });
// The 40 spaces in play order, starting at the bottom-right corner.
const SPACES = [
  { type:'corner', kind:'go' },
  P('brown','Plattekill Bike Park',['PLATTEKILL'],60),
  { type:'trail' },
  P('brown','Windham Mountain Bike Park',['WINDHAM','MOUNTAIN'],60),
  { type:'tax', lines:['SEASON','PASS'], price:200, icon:'pass' },
  { type:'lift', lines:['THE','CHAIRLIFT'], icon:'chair' },
  P('lblue','Mt. Snow Bike Park',['MT. SNOW'],100),
  { type:'send' },
  P('lblue','Burke Mountain Bike Park',['BURKE','MOUNTAIN'],100),
  P('lblue','Killington Bike Park',['KILLINGTON'],120),
  { type:'corner', kind:'patrol' },
  P('pink','Cranmore Bike Park',['CRANMORE'],140),
  { type:'util', lines:['E-BIKE','CHARGING'], icon:'bolt' },
  P('pink','Loon Mountain Bike Park',['LOON','MOUNTAIN'],140),
  P('pink','Highland Bike Park',['HIGHLAND'],160),
  { type:'lift', lines:['THE','GONDOLA'], icon:'gondola' },
  P('orange','Schweitzer Mountain Bike Park',['SCHWEITZER'],180),
  { type:'trail' },
  P('orange','Bald Mountain / Sun Valley',['SUN VALLEY','BALD MTN'],180),
  P('orange','Silver Mountain Bike Park',['SILVER','MOUNTAIN'],200),
  { type:'corner', kind:'tailgate' },
  P('red','China Peak Bike Park',['CHINA PEAK'],220),
  { type:'send' },
  P('red','Snow Summit Bike Park',['SNOW','SUMMIT'],220),
  P('red','Northstar Bike Park',['NORTHSTAR'],240),
  { type:'lift', lines:['THE','T-BAR'], icon:'tbar' },
  P('yellow','Brian Head Bike Park',['BRIAN HEAD'],260),
  P('yellow','Solitude Mountain Bike Park',['SOLITUDE'],260),
  { type:'util', lines:['BIKE','WASH'], icon:'drop' },
  P('yellow','Deer Valley Bike Park',['DEER','VALLEY'],280),
  { type:'corner', kind:'yardsale' },
  P('green','Keystone Bike Park',['KEYSTONE'],300),
  P('green','Snowmass Bike Park',['SNOWMASS'],300),
  { type:'trail' },
  P('green','Trestle Bike Park',['TRESTLE'],320),
  { type:'lift', lines:['THE','FUNICULAR'], icon:'funi' },
  { type:'send' },
  P('dblue','Mammoth Mountain Bike Park',['MAMMOTH','MOUNTAIN'],350),
  { type:'tax', lines:['CRACKED','CARBON'], price:100, icon:'crack' },
  P('dblue','Whistler Mountain Bike Park',['WHISTLER'],400),
];

/* ---------- facts from the guide (never typed by hand) ---------- */
function grab(name) {                      // a "const NAME = {...};" literal in index.html
  const i = page.indexOf('const ' + name + ' = {'); if (i < 0) throw new Error('no ' + name);
  let j = page.indexOf('{', i), d = 0, q = null, k = j;
  for (; k < page.length; k++) {
    const c = page[k];
    if (q) { if (c === '\\') k++; else if (c === q) q = null; continue; }
    if (c === '/' && page[k+1] === '/') { k = page.indexOf('\n', k); continue; }
    if (c === '/' && page[k+1] === '*') { k = page.indexOf('*/', k) + 1; continue; }
    if (c === '"' || c === "'") q = c; else if (c === '{') d++; else if (c === '}' && !--d) break;
  }
  return (0, eval)('(' + page.slice(j, k + 1) + ')');
}
const COORDS = grab('COORDS'), STATES = grab('US_STATES_GEO'), CANADA = grab('CA_OUTLINE_GEO'),
      OTHER = grab('OTHER_PARKS');
for (const s of SPACES.filter(s => s.type === 'park')) {
  if (s.key.startsWith('Whistler')) {
    const w = OTHER.parks.find(p => p.name.en === s.key);
    Object.assign(s, { vert:w.vertFt, vertText:w.vertFt.toLocaleString('en-US'), ll:w.coords, st:'BC' });
  } else {
    const at = page.indexOf('<div class="park-name">' + s.key + '</div>');
    if (at < 0 || !COORDS[s.key]) throw new Error('Not in the guide: ' + s.key);
    const v = page.slice(at, at + 600).match(/class="park-vert">([^<]+) ft</)[1];
    Object.assign(s, { vert:+v.replace(/[^\d]/g, ''), vertText:v, ll:COORDS[s.key], st:GROUPS[s.g].abbr || 'CA' });
  }
}

/* ---------- drawing helpers ---------- */
const INK = '#14201B', PAPER = '#F6F0DF', PAPER2 = '#ECE3CA';
const BOARD = 2000, C = 266, W = (BOARD - 2 * C) / 9;
const n = v => Math.round(v * 100) / 100;
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const T = (x, y, s, size, o = {}) =>
  `<text x="${n(x)}" y="${n(y)}" font-family="${o.body ? 'DMS' : 'Bebas'}" font-size="${size}" fill="${o.fill || INK}" text-anchor="${o.anchor || 'middle'}"${o.bold ? ' font-weight="700"' : ''}${o.ls ? ` letter-spacing="${o.ls}"` : ''}>${esc(s)}</text>`;

const ICONS = {   // drawn in a 100x80 box, centred on 0,0
  chair:  `<path d="M-50-32 50-44" /><path d="M0-38V-2H-24V16H24V-2H0M-24 16v12M24 16v12M-30 30h60"/>`,
  gondola:`<path d="M-50-30 50-44"/><path d="M0-37V-20"/><rect x="-30" y="-20" width="60" height="52" rx="14"/><path d="M-30 2h60M0-20V2"/>`,
  tbar:   `<path d="M-50-40 50-40"/><path d="M0-40V22M-30 22h60"/><circle cx="-34" cy="22" r="4"/><circle cx="34" cy="22" r="4"/>`,
  funi:   `<path d="M-48 36 48-12"/><path d="M-30 14V-18L26-46V-14Z"/><path d="M-30-2 26-30M-2-32v32"/><circle cx="-20" cy="18" r="6"/><circle cx="18" cy="-1" r="6"/>`,
  bolt:   `<path d="M8-40-24 6H-2L-8 40 24-8H2Z"/>`,
  drop:   `<path d="M-10-36C2-16 14-2 14 10a24 24 0 0 1-48 0C-34-2-22-16-10-36ZM28-34c6 10 12 16 12 23a12 12 0 0 1-24 0c0-7 6-13 12-23ZM30 12c4 7 8 11 8 16a8 8 0 0 1-16 0c0-5 4-9 8-16Z"/>`,
  pass:   `<rect x="-26" y="-36" width="52" height="72" rx="7"/><path d="M-9-26H9M-15 18 0-8 15 18Z"/>`,
  crack:  `<g transform="rotate(-32)"><path d="M-48-13H48V13H-48Z"/><path d="M5-13-9-3 7 3-5 13"/></g><path d="M16 20l6 12M30 14l12 8"/>`,
  jump:   `<g transform="translate(6 -10) rotate(-14)"><circle cx="-26" cy="8" r="16"/><circle cx="26" cy="8" r="16"/><path d="M-26 8H-4L-12-14H14L-4 8M-26 8-12-14M14-14 26 8M14-14 11-25h10M-19-18h13"/></g><path d="M-50 40Q-30 38-20 24V40M-50 40H50"/>`,
  shovel: `<g transform="rotate(38)"><path d="M-11-42H11V-29H-11ZM0-29V8"/><path d="M-18 8H18V23Q17 37 0 46Q-17 37-18 23Z" fill="#14201B"/></g>`,
  tailg:  `<path d="M-44-6H30V22H-44ZM30-6l12 12 4 16H30"/><circle cx="-24" cy="26" r="9"/><circle cx="28" cy="26" r="9"/><path d="M-30-6-18-32H4L14-6"/>`,
  cross:  `<path d="M-10-34H10V-10H34V10H10V34H-10V10H-34V-10H-10Z"/>`,
  sale:   `<circle cx="-30" cy="16" r="18"/><path d="M-30-2v36M-46 7l32 18M-46 25l32-18" stroke-width="2.5"/><circle cx="32" cy="-18" r="18"/><path d="M32-36v36M16-27l32 18M16-9l32-18" stroke-width="2.5"/><path d="M-6 12 16 4 14 34ZM-24-30l16 6M-10-40l6 10M34 20l12 6M28 34l6 8"/>`,
};
const icon = (name, x, y, s = 1, col = INK, sw = 5) =>
  `<g transform="translate(${n(x)} ${n(y)}) scale(${s})" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${ICONS[name]}</g>`;

// Geometric peak. One vertical scale board-wide: MAXV feet = MAXH units.
const MAXV = 4949, MAXH = 92;
function peak(cx, base, vert, color) {
  const h = vert / MAXV * MAXH, half = 58, top = base - h;
  let trail = `M${n(cx)} ${n(top + 3)}`;
  const turns = Math.max(2, Math.round(h / 14));
  for (let i = 1; i <= turns; i++) {
    const y = top + h * i / (turns + .35), x = cx + (i % 2 ? -1 : 1) * half * ((y - top) / h) * .45;
    trail += ` L${n(x)} ${n(y)}`;
  }
  return `<path d="M${n(cx-half)} ${base}L${n(cx)} ${n(top)}V${base}Z" fill="${color}"/>` +
    `<path d="M${n(cx)} ${n(top)}L${n(cx+half)} ${base}H${n(cx)}Z" fill="${INK}" opacity=".82"/>` +
    `<path d="M${n(cx-half)} ${base}L${n(cx)} ${n(top)}L${n(cx+half)} ${base}Z" fill="none" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>` +
    (h > 14 ? `<path d="${trail}" fill="none" stroke="${PAPER}" stroke-width="2" stroke-linejoin="round"/>` : '');
}

/* ---------- one edge tile, drawn upright: band (inner edge) at the top ---------- */
function tile(s) {
  const m = W / 2;
  let o = `<rect width="${n(W)}" height="${C}" fill="${PAPER}" stroke="${INK}" stroke-width="2.5"/>`;
  const stack = (lines, y, size) => lines.map((l, i) => T(m, y + i * size * .98, l, size)).join('');
  if (s.type === 'park') {
    const G = GROUPS[s.g], big = s.g === 'dblue';
    o += `<rect width="${n(W)}" height="56" fill="${G.color}" stroke="${INK}" stroke-width="2.5"/>`;
    const stName = big ? { CA:'CALIFORNIA', BC:'BRITISH COLUMBIA' }[s.st] : G.state.toUpperCase();
    o += T(m, 37, stName, stName.length > 13 ? 22 : 27, { fill:G.ink, ls:1.5 });
    o += stack(s.lines, s.lines.length > 1 ? 86 : 100, 31);
    o += peak(m, 215, s.vert, G.color);
    o += `<path d="M14 215H${n(W-14)}" stroke="${INK}" stroke-width="1.6"/>`;
    o += T(m, 232, s.vertText + ' FT VERT', 13, { body:1, bold:1 });
    o += T(m, 255, '$' + s.price, 25);
  } else if (s.type === 'lift') {
    o += stack(s.lines, 42, 33) + icon(s.icon, m, 147, 1.2) + T(m, 221, 'LIFT LINE', 17, { ls:3 }) + T(m, 252, '$200', 25);
  } else if (s.type === 'util') {
    o += stack(s.lines, 42, 33) + icon(s.icon, m, 147, 1.15) + T(m, 252, '$150', 25);
  } else if (s.type === 'tax') {
    o += stack(s.lines, 42, 33) + icon(s.icon, m, 147, 1.05) + T(m, 228, 'PAY', 20, { ls:3 }) + T(m, 254, '$' + s.price, 27);
  } else if (s.type === 'send') {
    o += stack(['SEND IT'], 46, 36) + `<circle cx="${n(m)}" cy="146" r="62" fill="#F08A24"/>` + icon('jump', m, 146, 1.1) + T(m, 248, 'DRAW A CARD', 17, { ls:1.5 });
  } else if (s.type === 'trail') {
    o += stack(['TRAIL','FUND'], 42, 33) + `<circle cx="${n(m)}" cy="152" r="58" fill="#9DBB7A"/>` + icon('shovel', m, 150, 1.05) + T(m, 248, 'DRAW A CARD', 17, { ls:1.5 });
  }
  return o;
}

/* ---------- corners (read on the diagonal, facing the player) ---------- */
function corner(kind, x, y, rot) {
  let o = `<g transform="translate(${x} ${y})"><rect width="${C}" height="${C}" fill="${PAPER2}" stroke="${INK}" stroke-width="2.5"/>`;
  const m = C / 2, g = inner => `<g transform="rotate(${rot} ${m} ${m})">${inner}</g>`;
  if (kind === 'go') {
    o += g(T(m, 52, 'COLLECT $200', 25, { ls:1 }) + T(m, 148, 'DROP IN', 84) + T(m, 182, 'AS YOU PASS', 20, { ls:4 }) +
      `<path d="M194 200H82V188L48 212 82 236V224H194Z" fill="#C4262E" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`);
  } else if (kind === 'patrol') {
    // Patrol box sits in the inner corner; the outer L is for riders just watching.
    o += `<rect x="66" width="200" height="200" fill="#F08A24" stroke="${INK}" stroke-width="2.5"/>`;
    o += `<g transform="rotate(45 166 100)">${T(166, 57, 'SKI', 34, { ls:2 })}${icon('cross', 166, 100, .85, INK, 6)}${T(166, 166, 'PATROL', 34, { ls:2 })}</g>`;
    o += `<g transform="rotate(90 33 100)">${T(33, 111, 'JUST', 32, { ls:4 })}</g>` + T(166, 243, 'SPECTATING', 32, { ls:2 });
  } else if (kind === 'tailgate') {
    o += g(T(m, 64, 'FREE PARKING', 22, { ls:3 }) + icon('tailg', m, 126, 1.05) + T(m, 228, 'TAILGATE', 52));
  } else {
    o += g(T(m, 72, 'YARD SALE!', 46) + icon('sale', m, 132, 1.05, '#C4262E') + T(m, 204, 'GO TO', 26, { ls:3 }) + T(m, 236, 'SKI PATROL', 30, { ls:2 }));
  }
  return o + '</g>';
}

/* ---------- ring of 40 spaces ---------- */
let ring = '';
SPACES.forEach((s, i) => {
  const side = Math.floor(i / 10), k = i % 10;
  if (!k) {
    const pos = [[BOARD-C, BOARD-C, -45], [0, BOARD-C, 45], [0, 0, 135], [BOARD-C, 0, -135]][side];
    ring += corner(s.kind, ...pos); return;
  }
  const t = [
    () => `translate(${n(BOARD - C - k*W)} ${BOARD - C})`,
    () => `translate(${C} ${n(BOARD - C - k*W)}) rotate(90)`,
    () => `translate(${n(C + k*W)} ${C}) rotate(180)`,
    () => `translate(${BOARD - C} ${n(C + k*W)}) rotate(-90)`,
  ][side]();
  ring += `<g transform="${t}">${tile(s)}</g>`;
});

/* ---------- centre: title, map, card decks, key ---------- */
// Albers equal-area conic (lower 48)
const R = Math.PI / 180, p1 = 29.5*R, p2 = 45.5*R, nn = (Math.sin(p1)+Math.sin(p2))/2,
      cc = Math.cos(p1)**2 + 2*nn*Math.sin(p1), r0 = Math.sqrt(cc - 2*nn*Math.sin(37.5*R))/nn;
const albers = (lon, lat) => {
  const r = Math.sqrt(cc - 2*nn*Math.sin(lat*R))/nn, th = nn*(lon + 96)*R;
  return [r*Math.sin(th), -(r0 - r*Math.cos(th))];
};
const rings = geo => geo.type === 'Polygon' ? geo.coordinates : geo.coordinates.flat();
const lower48 = STATES.features.filter(f => !['AK','HI','PR'].includes(f.id));
let bx = [1e9, 1e9, -1e9, -1e9];
const stretch = ([x, y]) => { bx = [Math.min(bx[0],x), Math.min(bx[1],y), Math.max(bx[2],x), Math.max(bx[3],y)]; };
lower48.forEach(f => rings(f.geometry).forEach(r => r.forEach(p => stretch(albers(...p)))));
const whist = SPACES[39].ll; stretch(albers(whist[1], whist[0] + .7));
const BOXX = 345, BOXY = 590, BOXW = 1310, BOXH = 750;
const sc = Math.min(BOXW/(bx[2]-bx[0]), BOXH/(bx[3]-bx[1]));
const ox = BOXX + (BOXW - (bx[2]-bx[0])*sc)/2, oy = BOXY + (BOXH - (bx[3]-bx[1])*sc)/2;
const xy = (lon, lat) => { const [x, y] = albers(lon, lat); return [ox + (x-bx[0])*sc, oy + (y-bx[1])*sc]; };
const dense = r => r.flatMap((a, i) => {      // split long edges so borders bend with the projection
  const b = r[(i + 1) % r.length], k = Math.ceil(Math.max(Math.abs(b[0]-a[0]), Math.abs(b[1]-a[1])) / .5) || 1;
  return Array.from({ length:k }, (_, j) => [a[0] + (b[0]-a[0])*j/k, a[1] + (b[1]-a[1])*j/k]);
});
const d = geo => rings(geo).map(r => 'M' + dense(r).map(p => xy(...p).map(n).join(' ')).join('L') + 'Z').join('');

let mid = `<rect x="${C}" y="${C}" width="${BOARD-2*C}" height="${BOARD-2*C}" fill="#DCE6D3"/>`;
// contour-line texture
let topo = '';
[[520,470,16],[1520,900,20],[700,1560,17],[1380,1620,12]].forEach(([cx, cy, num], h) => {
  for (let i = 1; i <= num; i++) {
    let p = '';
    for (let a = 0; a <= 72; a++) {
      const t = a/72*2*Math.PI, r = i*27*(1 + .16*Math.sin(3*t + h + i*.11) + .09*Math.sin(5*t - h*2 + i*.07));
      p += (a ? 'L' : 'M') + n(cx + r*Math.cos(t)) + ' ' + n(cy + r*.8*Math.sin(t));
    }
    topo += `<path d="${p}Z" stroke-width="${i % 5 ? 1 : 2.2}"/>`;
  }
});
mid += `<g clip-path="url(#midclip)" fill="none" stroke="#17713F" opacity=".17">${topo}</g>`;

mid += T(1000, 392, 'LIFT ACCESS', 142, { ls:8 });
mid += `<path d="M560 417H1440" stroke="${INK}" stroke-width="5"/>`;
mid += T(1000, 463, 'THE BIKE PARK PROPERTY GAME', 40, { ls:10 });
mid += T(1000, 508, 'Chairlifts, gondolas and big verts. No shuttles.', 23, { body:1 });

mid += `<g mask="url(#fadeTop)"><g mask="url(#fadeRight)"><path d="${d(CANADA.geometry)}" fill="#E9E4D2" stroke="${INK}" stroke-width="1" opacity=".75"/></g></g>`;
const stateColor = {};
Object.values(GROUPS).forEach(g => { if (g.abbr) stateColor[g.abbr] = g.color; });
lower48.forEach(f => {
  const on = stateColor[f.id];
  mid += `<path d="${d(f.geometry)}" fill="${PAPER}" stroke="${INK}" stroke-width="1.3" stroke-linejoin="round"/>`;
  if (on) mid += `<path d="${d(f.geometry)}" fill="${on}" opacity=".45" stroke="${INK}" stroke-width="1.3"/>`;
});
const pins = SPACES.filter(s => s.type === 'park').map(s => { const [x, y] = xy(s.ll[1], s.ll[0]); return { s, x, y, big:s.g === 'dblue' }; });
for (let it = 0; it < 80; it++) pins.forEach((a, i) => pins.slice(i + 1).forEach(b => {
  const dx = b.x - a.x, dy = b.y - a.y, dist = Math.hypot(dx, dy) || .1, min = a.big || b.big ? 25 : 17;
  if (dist >= min) return;
  const ux = dist > .1 ? dx/dist : 1, uy = dist > .1 ? dy/dist : 0, push = (min - dist)/2;
  if (!a.big) { a.x -= ux*push*(b.big ? 2 : 1); a.y -= uy*push*(b.big ? 2 : 1); }
  if (!b.big) { b.x += ux*push*(a.big ? 2 : 1); b.y += uy*push*(a.big ? 2 : 1); }
}));
pins.sort((a, b) => a.big - b.big).forEach(({ s, x, y, big }) => {
  mid += big
    ? `<path d="M${n(x)} ${n(y-17)}l5 11.5 12.5 1.3-9.4 8.4 2.7 12.3-10.8-6.3-10.8 6.3 2.7-12.3-9.4-8.4 12.5-1.3Z" fill="${GROUPS.dblue.color}" stroke="${PAPER}" stroke-width="2.5"/>`
    : `<circle cx="${n(x)}" cy="${n(y)}" r="8" fill="${GROUPS[s.g].color}" stroke="${INK}" stroke-width="2"/>`;
});
{ const [wx, wy] = xy(whist[1], whist[0]);
  mid += T(wx + 24, wy + 3, 'WHISTLER', 30, { anchor:'start' });
  const m = SPACES[37].ll, [mx, my] = xy(m[1], m[0]);
  mid += `<path d="M${n(mx-12)} ${n(my+8)}L${n(mx-72)} ${n(my+70)}" stroke="${INK}" stroke-width="2"/>` + T(mx - 76, my + 98, 'MAMMOTH', 30); }

// colour key
const KEY = [['green',14],['yellow',8],['red',8],['orange',6],['pink',6],['lblue',5],['brown',5]];
const parksPer = abbr => {          // open parks per state, counted from the guide
  const name = Object.values(GROUPS).find(g => g.abbr === abbr).state;
  const a = page.indexOf(`<div class="state-section" data-state="${name}"`);
  const b = page.indexOf('<div class="state-section"', a + 10);
  return (page.slice(a, b).match(/data-status="open"/g) || []).length;
};
mid += T(1000, 1384, 'PEAK HEIGHT ON EVERY TILE = VERTICAL DROP, ONE SCALE BOARD-WIDE', 22, { ls:3 });
KEY.forEach(([g], i) => {
  const x = 400 + i * 200, G = GROUPS[g], count = parksPer(G.abbr);
  mid += `<rect x="${x-78}" y="1404" width="156" height="34" rx="5" fill="${G.color}" stroke="${INK}" stroke-width="2"/>`;
  mid += T(x, 1430, G.state.toUpperCase(), 25, { fill:G.ink, ls:1 }) + T(x, 1461, count + ' PARKS', 19, { ls:2 });
});

// card decks (3.5 x 2.25 in cards)
const deck = (x, title, sub, col, ic) =>
  `<rect x="${x}" y="1490" width="360" height="232" rx="16" fill="${col}" stroke="${INK}" stroke-width="3" stroke-dasharray="14 8"/>` +
  icon(ic, x + 180, 1558, 1.15) + T(x + 180, 1656, title, 60, { ls:3 }) + T(x + 180, 1696, sub, 21, { ls:3 });
mid += deck(450, 'SEND IT', 'CARDS', '#F6B46F', 'jump') + deck(1190, 'TRAIL FUND', 'CARDS', '#B9D09B', 'shovel');
mid += T(1000, 1600, '©2026', 24) + T(1000, 1628, 'POST MILLENNIUM', 24, { ls:2 }) + T(1000, 1656, 'RENAISSANCE', 24, { ls:2 });

/* ---------- assemble ---------- */
const b64 = f => fs.readFileSync(path.join(DIR, 'fonts', f)).toString('base64');
const face = (fam, w, f) => `@font-face{font-family:'${fam}';font-weight:${w};src:url(data:font/woff2;base64,${b64(f)}) format('woff2')}`;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${BOARD} ${BOARD}" width="20in" height="20in">
<!-- (c) 2026 Post Millennium Renaissance. PolyForm Noncommercial 1.0.0. Fonts: Bebas Neue and DM Sans (SIL OFL). -->
<defs><style>${face('Bebas', 400, 'bebas-neue-latin-400-normal.woff2')}${face('DMS', 400, 'dm-sans-latin-400-normal.woff2')}${face('DMS', 700, 'dm-sans-latin-700-normal.woff2')}</style>
<clipPath id="midclip"><rect x="${C}" y="${C}" width="${BOARD-2*C}" height="${BOARD-2*C}"/></clipPath>
<linearGradient id="gTop" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000"/><stop offset="1" stop-color="#fff"/></linearGradient>
<linearGradient id="gRight" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient>
<mask id="fadeTop" maskUnits="userSpaceOnUse" x="0" y="0" width="${BOARD}" height="${BOARD}"><rect y="${BOXY-40}" width="${BOARD}" height="150" fill="url(#gTop)"/><rect y="${BOXY+110}" width="${BOARD}" height="${BOARD}" fill="#fff"/></mask>
<mask id="fadeRight" maskUnits="userSpaceOnUse" x="0" y="0" width="${BOARD}" height="${BOARD}"><rect width="1500" height="${BOARD}" fill="#fff"/><rect x="1500" width="160" height="${BOARD}" fill="url(#gRight)"/></mask></defs>
${mid}${ring}
<rect x="${C}" y="${C}" width="${BOARD-2*C}" height="${BOARD-2*C}" fill="none" stroke="${INK}" stroke-width="5"/>
<rect x="3" y="3" width="${BOARD-6}" height="${BOARD-6}" fill="none" stroke="${INK}" stroke-width="6"/>
</svg>`;
fs.writeFileSync(path.join(DIR, 'lift-access-board.svg'), svg);
console.log('parks on board:', SPACES.filter(s => s.type === 'park').length, 'spaces:', SPACES.length);

(async () => {
  const { chromium } = require('playwright');
  const browser = await chromium.launch();
  const html = `<!doctype html><style>@page{size:20in 20in;margin:0}html,body{margin:0}svg{display:block;width:20in;height:20in}</style>${svg}`;
  // 20 in = 1920 CSS px; x3.125 = 6000 px = 300 dpi
  const pg = await browser.newPage({ viewport:{ width:1920, height:1920 }, deviceScaleFactor:3.125 });
  await pg.setContent(html); await pg.evaluate(() => document.fonts.ready);
  await pg.screenshot({ path:path.join(DIR, 'lift-access-board-6000px.png') });
  await pg.pdf({ path:path.join(DIR, 'lift-access-board-20x20in.pdf'), width:'20in', height:'20in', printBackground:true });
  // layout check: any text wider than its tile?
  const wide = await pg.evaluate(w => [...document.querySelectorAll('text')]
    .filter(t => t.parentNode.getAttribute('transform') && t.parentNode.querySelector(':scope > rect')?.getAttribute('height') === '266' && t.getBBox().width > w - 8)
    .map(t => t.textContent + ' ' + Math.round(t.getBBox().width)), W);
  console.log('text too wide:', wide.length ? wide : 'none');
  await browser.close();
})();
