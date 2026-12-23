// (c) 2026 Post Millennium Renaissance - SPDX-License-Identifier: PolyForm-Noncommercial-1.0.0
// Builds the LIFT ACCESS board. Park facts and map shapes are read from ../index.html.
// Run:  node board-game/build.js        (needs Playwright for the PNG and PDF)
const fs = require('fs'), path = require('path');
const DIR = __dirname;
const page = fs.readFileSync(path.join(DIR, '..', 'index.html'), 'utf8');

/* ---------- data block: edit this to change a board ---------- */
const COLORS = {
  brown:  { color:'#7A4A26', ink:'#FFF8EA', prices:[60,60] },
  lblue:  { color:'#9AD7F2', ink:'#14201B', prices:[100,100,120] },
  pink:   { color:'#C2307A', ink:'#FFFFFF', prices:[140,140,160] },
  orange: { color:'#F08A24', ink:'#14201B', prices:[180,180,200] },
  red:    { color:'#C4262E', ink:'#FFFFFF', prices:[220,220,240] },
  yellow: { color:'#F7CF1D', ink:'#14201B', prices:[260,260,280] },
  green:  { color:'#17713F', ink:'#FFFFFF', prices:[300,300,320] },
  dblue:  { color:'#1D3A8F', ink:'#FFFFFF', prices:[350,400] },
};
const STATE_NAMES = { CA:'California', CO:'Colorado', ID:'Idaho', MT:'Montana', NH:'New Hampshire',
  NM:'New Mexico', NY:'New York', OR:'Oregon', UT:'Utah', VT:'Vermont', BC:'British Columbia',
  MA:'Massachusetts', ME:'Maine', NC:'North Carolina', NJ:'New Jersey', PA:'Pennsylvania', WV:'West Virginia',
  IL:'Illinois', QC:'Québec', AK:'Alaska', AR:'Arkansas', AZ:'Arizona', MI:'Michigan', MN:'Minnesota',
  ND:'North Dakota', SD:'South Dakota', TX:'Texas', VA:'Virginia', WA:'Washington', WY:'Wyoming',
  MIDATL:'Mid-Atlantic', DAK:'Dakotas', MW:'Midwest', SOUTH:'South', NENG:'New England', SW:'Southwest', NWR:'NW + Rockies' };
const LIFTC = '#4F5D66';                     // national map: states that hold a lift line
const FARSIDE = '#1F6F6F';
// Map labels for the two top properties (offsets from the pin, in board units).
const WEST_LABELS = [{ i:39, text:'WHISTLER', at:[24,3], anchor:'start' }, { i:37, text:'MAMMOTH', at:[-76,98], line:[-12,8,-72,70] }];

// Parks are [name in the guide, lines on the tile], cheapest first within a colour.
const SHARED = {                            // same on every board that has the West's big four
  orange: [['Schweitzer Mountain Bike Park',['SCHWEITZER']], ['Bald Mountain / Sun Valley',['SUN VALLEY','BALD MTN']], ['Silver Mountain Bike Park',['SILVER','MOUNTAIN']]],
  red:    [['China Peak Bike Park',['CHINA PEAK']], ['Snow Summit Bike Park',['SNOW','SUMMIT']], ['Northstar Bike Park',['NORTHSTAR']]],
  yellow: [['Brian Head Bike Park',['BRIAN HEAD']], ['Solitude Mountain Bike Park',['SOLITUDE']], ['Deer Valley Bike Park',['DEER','VALLEY']]],
  green:  [['Keystone Bike Park',['KEYSTONE']], ['Snowmass Bike Park',['SNOWMASS']], ['Trestle Bike Park',['TRESTLE']]],
  dblue:  [['Mammoth Mountain Bike Park',['MAMMOTH','MOUNTAIN']], ['Whistler Mountain Bike Park',['WHISTLER']]],
};
const EDITIONS = [
  { file:'lift-access', badge:'NATIONAL EDITION', labels:WEST_LABELS, mixed:true, spread:true,
    view:{ par:[29.5,45.5], lon0:-96, lat0:37.5, box:[345,590,1310,750] },
    states:{ brown:'DAK', lblue:'MW', pink:'SOUTH', orange:'MIDATL', red:'NENG', yellow:'SW', green:'NWR' },
    free:'Alyeska Bike Park', freeName:'ALYESKA', freePlace:'GIRDWOOD, ALASKA',
    lifts:[                                    // each lift line is a park that really has that lift
      { key:'Whitefish Bike Park', name:'WHITEFISH', lines:['THE','CHAIRLIFT'], icon:'chair' },
      { key:'Jackson Hole Mountain Resort Bike Park', name:'JACKSON HOLE', lines:['THE','GONDOLA'], icon:'gondola' },
      { key:'Mountain Creek Bike Park', name:'MOUNTAIN CREEK', lines:['THE','CABRIOLET'], icon:'cabrio' },
      { key:'Inclined Plane Trails', name:'JOHNSTOWN', lines:['THE','FUNICULAR'], icon:'funi' }],
    parks:{
      brown:  [['Deer Mountain Village Bike Park',['DEER','MOUNTAIN']], ['Frostfire Park',['FROSTFIRE']]],
      lblue:  [['Farside Bike Park @ Chestnut Mountain',['FARSIDE']], ['Boyne Mountain Bike Park',['BOYNE','MOUNTAIN']], ['Spirit Mountain Bike Park',['SPIRIT','MOUNTAIN']]],
      pink:   [['OZ Trails Bike Park',['OZ TRAILS']], ['Spider Mountain Bike Park',['SPIDER','MOUNTAIN']], ['Sugar Mountain Bike Park',['SUGAR','MOUNTAIN']]],
      orange: [['Massanutten Bike Park',['MASSANUTTEN']], ['Gore Mountain Bike Park',['GORE','MOUNTAIN']], ['Snowshoe Mountain Bike Park',['SNOWSHOE']]],
      red:    [['Sugarloaf Bike Park',['SUGARLOAF']], ['Highland Bike Park',['HIGHLAND']], ['Killington Bike Park',['KILLINGTON']]],
      yellow: [['Sunrise Bike Park',['SUNRISE']], ['Angel Fire Bike Park',['ANGEL FIRE']], ['Deer Valley Bike Park',['DEER','VALLEY']]],
      green:  [['Stevens Pass Bike Park',['STEVENS','PASS']], ['Silver Mountain Bike Park',['SILVER','MOUNTAIN']], ['Trestle Bike Park',['TRESTLE']]],
      dblue:  SHARED.dblue } },
  { file:'lift-access-west', west:true, badge:'WEST EDITION', labels:WEST_LABELS,
    view:{ par:[34,46], lon0:-113, lat0:41, box:[580,545,840,900] },
    only:['WA','OR','CA','NV','ID','MT','WY','UT','AZ','CO','NM'],
    stateLabels:[['WA',-120.2,47.3],['OR',-119.6,43.6],['CA',-121.3,37.6],['NV',-116.9,39.3],['ID',-115.2,44.9],['MT',-108.3,46.9],
      ['WY',-107.6,43],['UT',-111.6,39],['AZ',-111.8,34.3],['CO',-103.8,38.6],['NM',-105.8,33.6]],
    states:{ brown:'OR', lblue:'MT', pink:'NM', orange:'ID', red:'CA', yellow:'UT', green:'CO' },
    parks:{ ...SHARED,
      brown: [['Timberline Bike Park',['TIMBERLINE']], ['Mt. Bachelor Bike Park',['MT.','BACHELOR']]],
      lblue: [['Discovery Bike Park',['DISCOVERY']], ['Big Sky Bike Park',['BIG SKY']], ['Whitefish Bike Park',['WHITEFISH']]],
      pink:  [['Pajarito Bike Park',['PAJARITO']], ['Taos Ski Valley Bike Park',['TAOS','SKI VALLEY']], ['Angel Fire Bike Park',['ANGEL FIRE']]] } },
  { file:'lift-access-east', east:true, badge:'EAST EDITION', mixed:'lblue',
    free:'Farside Bike Park @ Chestnut Mountain', freeName:'FARSIDE', freePlace:'GALENA, ILLINOIS',   // takes the Free Parking corner
    view:{ par:[37,45], lon0:-79, lat0:41, box:[345,555,1310,790] },
    only:['ME','NH','VT','MA','RI','CT','NY','NJ','PA','DE','MD','DC','VA','WV','NC','OH','KY','TN','IN','IL','MI','WI'],
    stateLabels:[['ME',-68.9,45.4],['NY',-76,43.1],['PA',-78,40.9],['WV',-81.1,39.1],['NC',-79.2,35.5],['IL',-89.2,39.9],
      ['VA',-78.6,37.5],['OH',-82.8,40.3],['MI',-84.7,43.4]],
    labels:[{ i:39, text:'MONT-SAINTE-ANNE', at:[-24,3], anchor:'end' },
      { i:37, text:'KILLINGTON', at:[132,92], line:[12,9,104,66], anchor:'start' },
      { key:'Highland Bike Park', text:'HIGHLAND', at:[112,46], line:[10,5,92,34], anchor:'start' },
      { key:'Farside Bike Park @ Chestnut Mountain', text:'FARSIDE', at:[0,-28] }],
    states:{ brown:'MA', lblue:'MIDATL', pink:'ME', orange:'NC', red:'NY', yellow:'VT', green:'NH' },
    parks:{
      brown:  [['Jiminy Peak Bike Park',['JIMINY','PEAK']], ['Thunder Mountain Bike Park',['THUNDER','MOUNTAIN']]],
      lblue:  [['Blue Mountain Bike Park',['BLUE','MOUNTAIN']], ['Mountain Creek Bike Park',['MOUNTAIN','CREEK']], ['Snowshoe Mountain Bike Park',['SNOWSHOE']]],
      pink:   [['Saddleback Bike Park',['SADDLEBACK']], ['Mt. Abram Bike Park',['MT. ABRAM']], ['Sugarloaf Bike Park',['SUGARLOAF']]],
      orange: [['Hatley Pointe Bike Park',['HATLEY','POINTE']], ['Beech Mountain Bike Park',['BEECH','MOUNTAIN']], ['Sugar Mountain Bike Park',['SUGAR','MOUNTAIN']]],
      red:    [['Greek Peak Bike Park',['GREEK PEAK']], ['Gore Mountain Bike Park',['GORE','MOUNTAIN']], ['Plattekill Bike Park',['PLATTEKILL']]],
      yellow: [['Bolton Valley Bike Park',['BOLTON','VALLEY']], ['Mt. Snow Bike Park',['MT. SNOW']], ['Burke Mountain Bike Park',['BURKE','MOUNTAIN']]],
      green:  [['Cranmore Bike Park',['CRANMORE']], ['Loon Mountain Bike Park',['LOON','MOUNTAIN']], ['Highland Bike Park',['HIGHLAND']]],
      dblue:  [['Killington Bike Park',['KILLINGTON']], ['Mont-Sainte-Anne Bike Park',['MONT-','SAINTE-ANNE']]] } },
];

// The 40 spaces in play order from the bottom-right corner. A colour name is filled from the edition.
const RING = [
  { type:'corner', kind:'go' }, 'brown', { type:'trail' }, 'brown',
  { type:'tax', lines:['SEASON','PASS'], price:200, icon:'pass' },
  { type:'lift', lines:['THE','CHAIRLIFT'], icon:'chair' },
  'lblue', { type:'send' }, 'lblue', 'lblue',
  { type:'corner', kind:'patrol' }, 'pink', { type:'util', lines:['E-BIKE','CHARGING'], icon:'bolt' }, 'pink', 'pink',
  { type:'lift', lines:['THE','GONDOLA'], icon:'gondola' },
  'orange', { type:'trail' }, 'orange', 'orange',
  { type:'corner', kind:'tailgate' }, 'red', { type:'send' }, 'red', 'red',
  { type:'lift', lines:['THE','T-BAR'], icon:'tbar' },
  'yellow', 'yellow', { type:'util', lines:['BIKE','WASH'], icon:'drop' }, 'yellow',
  { type:'corner', kind:'yardsale' }, 'green', 'green', { type:'trail' }, 'green',
  { type:'lift', lines:['THE','FUNICULAR'], icon:'funi' },
  { type:'send' }, 'dblue', { type:'tax', lines:['CRACKED','CARBON'], price:100, icon:'crack' }, 'dblue',
];
let GROUPS, SPACES;                          // set for each edition before drawing
function setEdition(ed) {
  GROUPS = Object.fromEntries(Object.entries(COLORS).map(([g, c]) =>
    [g, { ...c, abbr:ed.states[g] || '', state:STATE_NAMES[ed.states[g]] || 'The Big Two' }]));
  const next = {};
  let liftNo = 0;
  SPACES = RING.map(r => {
    if (typeof r !== 'string') {
      if (ed.free && r.kind === 'tailgate') return { type:'corner', kind:'freeride', key:ed.free, title:ed.freeName, place:ed.freePlace };
      if (ed.lifts && r.type === 'lift') return { ...r, ...ed.lifts[liftNo++] };
      return { ...r };
    }
    const i = next[r] = (next[r] ?? -1) + 1, [key, lines] = ed.parks[r][i];
    return { type:'park', g:r, key, lines, price:COLORS[r].prices[i] };
  });
}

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
function loadFacts() {
  for (const s of SPACES.filter(s => s.key)) {
    const open = '<div class="park-name">' + s.key;
    const at = [open + '</div>', open + ' <em'].map(t => page.indexOf(t)).find(i => i >= 0) ?? -1;
    if (at < 0) {                            // a Canadian park, from the snapshot in the guide
      const o = OTHER.parks.find(p => p.name.en === s.key);
      if (!o) throw new Error('Not in the guide: ' + s.key);
      Object.assign(s, { vert:o.vertFt, vertText:o.vertFt.toLocaleString('en-US'), ll:o.coords, st:o.city.en.match(/, (\w\w)/)[1] });
      continue;
    }
    if (!COORDS[s.key]) throw new Error('No map position: ' + s.key);
    const row = page.slice(at, at + 600), shown = row.match(/class="park-vert">([^<]*)</)[1];
    const ft = shown.endsWith(' ft') ? shown.slice(0, -3) : null;
    Object.assign(s, { vert:ft && +ft.replace(/[^\d]/g, ''), vertText:ft, shown, ll:COORDS[s.key],
      st:row.match(/class="park-location">[^<]*, (\w\w)</)[1] });
  }
  MAXV = Math.max(...SPACES.filter(s => s.vert).map(s => s.vert));   // each board's tallest sets its scale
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
  cabrio: `<path d="M-50-30 50-44M0-37V-8M-30-8H30M-28-8V26q0 8 8 8h40q8 0 8-8V-8M-28 10H28"/><circle cx="-13" cy="-21" r="6"/><circle cx="14" cy="-21" r="6"/>`,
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

// Geometric peak. One vertical scale per board: MAXV feet (its tallest park) = MAXH units.
const MAXH = 92;
let MAXV;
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
    const stName = STATE_NAMES[s.st].toUpperCase();
    o += T(m, 37, stName, stName.length > 13 ? 22 : stName === 'MASSACHUSETTS' ? 24 : 27, { fill:G.ink, ls:1.5 });
    o += stack(s.lines, s.lines.length > 1 ? 86 : 100, 31);
    const soon = !s.vert && s.shown.match(/^Coming (\d{4})/), muted = { fill:'#5C665B', ls:3 };
    o += s.vert ? peak(m, 215, s.vert, G.color)
       : soon ? T(m, 172, 'COMING', 30, muted) + T(m, 205, soon[1], 34, muted)
       : T(m, 180, 'VERT', 22, muted) + T(m, 204, 'NOT LISTED', 22, muted);
    o += `<path d="M14 215H${n(W-14)}" stroke="${INK}" stroke-width="1.6"/>`;
    o += T(m, 232, s.vert ? s.vertText + ' FT VERT' : soon ? 'NOT OPEN YET' : s.shown.toUpperCase(), 13, { body:1, bold:1 });
    o += T(m, 255, '$' + s.price, 25);
  } else if (s.type === 'lift' && s.key) {
    o += stack(s.lines, 42, 33) + icon(s.icon, m, 135, 1) + T(m, 201, s.name, 21) +
      T(m, 220, STATE_NAMES[s.st].toUpperCase(), 15, { ls:1.5, fill:'#4F5D50' }) + T(m, 252, '$200', 25);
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
function corner(kind, x, y, rot, s) {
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
  } else if (kind === 'freeride') {
    const cream = { fill:PAPER, ls:2 };
    o += `<rect width="${C}" height="${C}" fill="${FARSIDE}" stroke="${INK}" stroke-width="2.5"/>`;
    o += g(T(m, 58, 'FREE RIDE', 27, { fill:PAPER, ls:5 }) + T(m, 114, s.title, 66, cream) + icon('jump', m, 154, .85, PAPER) +
      T(m, 214, s.place, 21, cream) + T(m, 238, s.vertText + ' FT VERT', 18, cream));
  } else if (kind === 'tailgate') {
    o += g(T(m, 64, 'FREE PARKING', 22, { ls:3 }) + icon('tailg', m, 126, 1.05) + T(m, 228, 'TAILGATE', 52));
  } else {
    o += g(T(m, 72, 'YARD SALE!', 46) + icon('sale', m, 132, 1.05, '#C4262E') + T(m, 204, 'GO TO', 26, { ls:3 }) + T(m, 236, 'SKI PATROL', 30, { ls:2 }));
  }
  return o + '</g>';
}

/* ---------- one whole board ---------- */
function drawBoard(ed) {
setEdition(ed); loadFacts();

/* ring of 40 spaces */
let ring = '';
SPACES.forEach((s, i) => {
  const side = Math.floor(i / 10), k = i % 10;
  if (!k) {
    const pos = [[BOARD-C, BOARD-C, -45], [0, BOARD-C, 45], [0, 0, 135], [BOARD-C, 0, -135]][side];
    ring += corner(s.kind, ...pos, s); return;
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
const view = ed.view;
const R = Math.PI / 180, p1 = view.par[0]*R, p2 = view.par[1]*R, nn = (Math.sin(p1)+Math.sin(p2))/2,
      cc = Math.cos(p1)**2 + 2*nn*Math.sin(p1), r0 = Math.sqrt(cc - 2*nn*Math.sin(view.lat0*R))/nn;
const albers = (lon, lat) => {
  const r = Math.sqrt(cc - 2*nn*Math.sin(lat*R))/nn, th = nn*(lon - view.lon0)*R;
  return [r*Math.sin(th), -(r0 - r*Math.cos(th))];
};
const rings = geo => geo.type === 'Polygon' ? geo.coordinates : geo.coordinates.flat();
const drawn = STATES.features.filter(f => ed.only ? ed.only.includes(f.id) : !['AK','HI','PR'].includes(f.id));
let bx = [1e9, 1e9, -1e9, -1e9];
const stretch = ([x, y]) => { bx = [Math.min(bx[0],x), Math.min(bx[1],y), Math.max(bx[2],x), Math.max(bx[3],y)]; };
drawn.forEach(f => rings(f.geometry).forEach(r => r.forEach(p => stretch(albers(...p)))));
const top = SPACES[39].ll; stretch(albers(top[1], top[0] + .7));
const [BOXX, BOXY, BOXW, BOXH] = view.box;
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
mid += ed.badge
  ? `<rect x="850" y="482" width="300" height="46" rx="23" fill="${INK}"/>` + T(1000, 516, ed.badge, 32, { fill:PAPER, ls:6 })
  : T(1000, 508, 'Chairlifts, gondolas and big verts. No shuttles.', 23, { body:1 });

mid += `<g mask="url(#fadeTop)"><g mask="url(#fadeRight)"><path d="${d(CANADA.geometry)}" fill="#E9E4D2" stroke="${INK}" stroke-width="1" opacity=".75"/></g></g>`;
const stateColor = {};
SPACES.forEach(s => {
  if (s.type === 'park' && s.g !== 'dblue') stateColor[s.st] = GROUPS[s.g].color;
  if (s.kind === 'freeride') stateColor[s.st] = FARSIDE;
});
SPACES.forEach(s => {                                  // states holding only a top property or a lift line
  if (s.key && !stateColor[s.st]) stateColor[s.st] = s.g === 'dblue' ? GROUPS.dblue.color : LIFTC;
});
// states that have a lift park in the guide (open or coming) but no space on this board
const onBoard = new Set(SPACES.filter(s => s.key && s.st !== 'BC').map(s => s.st));
const elsewhere = [...page.matchAll(/class="state-section" data-state="([^"]+)"/g)]
  .map(a => STATES.features.find(f => f.properties.name === a[1]).id).filter(id => !onBoard.has(id));
drawn.forEach(f => {
  const on = stateColor[f.id];
  mid += `<path d="${d(f.geometry)}" fill="${PAPER}" stroke="${INK}" stroke-width="1.3" stroke-linejoin="round"/>`;
  if (on) mid += `<path d="${d(f.geometry)}" fill="${on}" opacity=".45" stroke="${INK}" stroke-width="1.3"/>`;
  if (ed.spread && elsewhere.includes(f.id)) mid += `<path d="${d(f.geometry)}" fill="url(#hatch)" stroke="${INK}" stroke-width="1.3"/>`;
});
const pins = SPACES.filter(s => s.key && s.st !== 'AK').map(s => { const [x, y] = xy(s.ll[1], s.ll[0]); return { s, x, y, big:s.g === 'dblue' }; });
for (let it = 0; it < 80; it++) pins.forEach((a, i) => pins.slice(i + 1).forEach(b => {
  const dx = b.x - a.x, dy = b.y - a.y, dist = Math.hypot(dx, dy) || .1, min = a.big || b.big ? 25 : 17;
  if (dist >= min) return;
  const ux = dist > .1 ? dx/dist : 1, uy = dist > .1 ? dy/dist : 0, push = (min - dist)/2;
  if (!a.big) { a.x -= ux*push*(b.big ? 2 : 1); a.y -= uy*push*(b.big ? 2 : 1); }
  if (!b.big) { b.x += ux*push*(a.big ? 2 : 1); b.y += uy*push*(a.big ? 2 : 1); }
}));
pins.sort((a, b) => a.big - b.big).forEach(({ s, x, y, big }) => {
  mid += s.type === 'lift'
    ? `<rect x="${n(x-8)}" y="${n(y-8)}" width="16" height="16" fill="${INK}" stroke="${PAPER}" stroke-width="2.5"/>`
    : s.kind === 'freeride'
    ? `<path d="M${n(x)} ${n(y-16)}l16 16-16 16-16-16Z" fill="${FARSIDE}" stroke="${INK}" stroke-width="2.5"/>`
    : big
    ? `<path d="M${n(x)} ${n(y-17)}l5 11.5 12.5 1.3-9.4 8.4 2.7 12.3-10.8-6.3-10.8 6.3 2.7-12.3-9.4-8.4 12.5-1.3Z" fill="${GROUPS.dblue.color}" stroke="${PAPER}" stroke-width="2.5"/>`
    : `<circle cx="${n(x)}" cy="${n(y)}" r="8" fill="${GROUPS[s.g].color}" stroke="${INK}" stroke-width="2"/>`;
});
ed.labels.forEach(l => {
  const park = l.key ? SPACES.find(s => s.key === l.key) : SPACES[l.i], pin = pins.find(p => p.s === park);
  const [x, y] = l.key ? [pin.x, pin.y] : xy(park.ll[1], park.ll[0]);
  if (l.line) mid += `<path d="M${n(x + l.line[0])} ${n(y + l.line[1])}L${n(x + l.line[2])} ${n(y + l.line[3])}" stroke="${INK}" stroke-width="2"/>`;
  mid += T(x + l.at[0], y + l.at[1], l.text, 30, { anchor:l.anchor });
});

(ed.stateLabels || []).forEach(([a, lon, lat]) => {
  const [x, y] = xy(lon, lat); mid += T(x, y, a, 27, { ls:2, fill:stateColor[a] ? (stateColor[a] === FARSIDE ? PAPER : INK) : '#6B7468' });
});

if (ed.spread) {                             // Alaska, at its own scale
  const a1 = 55*R, a2 = 65*R, an = (Math.sin(a1)+Math.sin(a2))/2, ac = Math.cos(a1)**2 + 2*an*Math.sin(a1);
  const ak = (lon, lat) => { const r = Math.sqrt(ac - 2*an*Math.sin(lat*R))/an, th = an*(lon + 152)*R; return [r*Math.sin(th), r*Math.cos(th)]; };
  const land = rings(STATES.features.find(f => f.id === 'AK').geometry).filter(r => r.every(p => p[0] < -129));
  const all = land.flat().map(p => ak(...p)), xs = all.map(p => p[0]), ys = all.map(p => p[1]);
  const [x0, y0, x1, y1] = [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
  const box = [345, 1164, 250, 160], k = Math.min(box[2]/(x1-x0), box[3]/(y1-y0));
  const at = (lon, lat) => { const [x, y] = ak(lon, lat); return [box[0] + (x-x0)*k, box[1] + (y-y0)*k]; };
  const shape = land.map(r => 'M' + r.map(p => at(...p).map(n).join(' ')).join('L') + 'Z').join('');
  mid += `<rect x="${box[0]-16}" y="${box[1]-14}" width="${box[2]+32}" height="${box[3]+56}" rx="14" fill="#DCE6D3" stroke="${INK}" stroke-width="2"/>` +
    `<path d="${shape}" fill="${PAPER}" stroke="${INK}" stroke-width="1.3"/><path d="${shape}" fill="${FARSIDE}" opacity=".45"/>`;
  const park = SPACES.find(s => s.kind === 'freeride'), [px, py] = at(park.ll[1], park.ll[0]);
  mid += `<path d="M${n(px)} ${n(py-13)}l13 13-13 13-13-13Z" fill="${FARSIDE}" stroke="${PAPER}" stroke-width="2.5"/>` +
    T(box[0] + box[2]/2, box[1] + box[3] + 28, 'ALASKA', 26, { ls:4 });
}

// colour key
const KEY = ['green','yellow','red','orange','pink','lblue','brown'];
const parksPer = abbr => {          // open parks per state, counted from the guide
  const name = Object.values(GROUPS).find(g => g.abbr === abbr).state;
  const a = page.indexOf(`<div class="state-section" data-state="${name}"`);
  const b = page.indexOf('<div class="state-section"', a + 10);
  return (page.slice(a, b).match(/data-status="open"/g) || []).length;
};
const chip = (x, y, g) => {
  const G = GROUPS[g];
  return `<rect x="${x-78}" y="${y}" width="156" height="34" rx="5" fill="${G.color}" stroke="${INK}" stroke-width="2"/>` +
    T(x, y + 26, G.state.toUpperCase(), 25, { fill:G.ink, ls:1 }) + T(x, y + 57, ed.mixed === true || ed.mixed === g ? SPACES.filter(s => s.g === g).map(s => s.st).join(' · ') : parksPer(G.abbr) + ' PARKS', 19, { ls:2 });
};
if (ed.west) {                               // key down the right, height scale down the left
  mid += T(1575, 640, 'OPEN PARKS', 30, { ls:4 }) + T(1575, 672, 'BY STATE', 30, { ls:4 });
  KEY.forEach((g, i) => { mid += chip(1575, 700 + i * 92, g); });
  mid += T(425, 640, 'PEAK HEIGHT =', 30, { ls:3 }) + T(425, 672, 'VERTICAL DROP', 30, { ls:3 });
  [[4949, 820, GROUPS.dblue.color, 'WHISTLER 4,949 FT'], [2500, 935, '#8FA58A', '2,500 FT'], [1000, 1025, '#8FA58A', '1,000 FT']].forEach(([v, base, col, label]) => {
    mid += peak(425, base, v, col) + `<path d="M350 ${base}H500" stroke="${INK}" stroke-width="1.6"/>` + T(425, base + 30, label, 19, { ls:2 });
  });
  mid += T(425, 1102, 'ONE SCALE ON EVERY TILE', 19, { ls:2 });
} else {
  if (ed.spread) mid += T(1000, 1360, `PARKS FROM ${onBoard.size} STATES AND B.C.  ·  PEAK HEIGHT = VERTICAL DROP`, 22, { ls:3 }) +
    T(1000, 1390, 'SQUARES = LIFT LINES  ·  HATCHED STATES HAVE PARKS TOO', 22, { ls:3 });
  else mid += T(1000, 1384, 'PEAK HEIGHT ON EVERY TILE = VERTICAL DROP, ONE SCALE BOARD-WIDE', 22, { ls:3 });
  KEY.forEach((g, i) => { mid += chip(400 + i * 200, 1404, g); });
}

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
<pattern id="hatch" patternUnits="userSpaceOnUse" width="12" height="12" patternTransform="rotate(45)"><path d="M0 0V12" stroke="${INK}" stroke-width="2.5" opacity=".4"/></pattern>
<clipPath id="midclip"><rect x="${C}" y="${C}" width="${BOARD-2*C}" height="${BOARD-2*C}"/></clipPath>
<linearGradient id="gTop" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000"/><stop offset="1" stop-color="#fff"/></linearGradient>
<linearGradient id="gRight" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient>
<linearGradient id="gLeft" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000"/><stop offset="1" stop-color="#fff"/></linearGradient>
<mask id="fadeTop" maskUnits="userSpaceOnUse" x="0" y="0" width="${BOARD}" height="${BOARD}"><rect y="${BOXY-40}" width="${BOARD}" height="150" fill="url(#gTop)"/><rect y="${BOXY+110}" width="${BOARD}" height="${BOARD}" fill="#fff"/></mask>
<mask id="fadeRight" maskUnits="userSpaceOnUse" x="0" y="0" width="${BOARD}" height="${BOARD}">${ed.west || ed.east
  ? `<rect x="${BOXX-40}" width="180" height="${BOARD}" fill="url(#gLeft)"/><rect x="${BOXX+140}" width="${BOXW-280}" height="${BOARD}" fill="#fff"/><rect x="${BOXX+BOXW-140}" width="180" height="${BOARD}" fill="url(#gRight)"/>`
  : `<rect width="1500" height="${BOARD}" fill="#fff"/><rect x="1500" width="160" height="${BOARD}" fill="url(#gRight)"/>`}</mask></defs>
${mid}${ring}
<rect x="${C}" y="${C}" width="${BOARD-2*C}" height="${BOARD-2*C}" fill="none" stroke="${INK}" stroke-width="5"/>
<rect x="3" y="3" width="${BOARD-6}" height="${BOARD-6}" fill="none" stroke="${INK}" stroke-width="6"/>
</svg>`;
return svg;
}

(async () => {
  const { chromium } = require('playwright');
  const browser = await chromium.launch();
  for (const ed of EDITIONS) {
  const svg = drawBoard(ed), out = ext => path.join(DIR, ed.file + '-board' + ext);
  fs.writeFileSync(out('.svg'), svg);
  const st = SPACES.filter(s => s.key).map(s => s.st);
  console.log(ed.file, 'parks:', st.length, 'states/provinces:', new Set(st).size, 'spaces:', SPACES.length);
  const html = `<!doctype html><style>@page{size:20in 20in;margin:0}html,body{margin:0}svg{display:block;width:20in;height:20in}</style>${svg}`;
  // 20 in = 1920 CSS px; x3.125 = 6000 px = 300 dpi
  const pg = await browser.newPage({ viewport:{ width:1920, height:1920 }, deviceScaleFactor:3.125 });
  await pg.setContent(html); await pg.evaluate(() => document.fonts.ready);
  await pg.screenshot({ path:out('-6000px.png') });
  await pg.pdf({ path:out('-20x20in.pdf'), width:'20in', height:'20in', printBackground:true });
  // layout check: any text wider than its tile?
  const wide = await pg.evaluate(w => [...document.querySelectorAll('text')]
    .filter(t => t.parentNode.getAttribute('transform') && t.parentNode.querySelector(':scope > rect')?.getAttribute('height') === '266' && t.getBBox().width > w - 8)
    .map(t => t.textContent + ' ' + Math.round(t.getBBox().width)), W);
  console.log('text too wide:', wide.length ? wide : 'none');
  await pg.close();
  }
  await browser.close();
})();
