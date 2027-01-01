# USA Bike Parks — README

The US lift-served bike parks guide: a single `index.html` (no build step; Leaflet is
inlined, fonts come from Google Fonts) embedded by iframe on
postmillenniumrenaissance.com and in Pinkbike articles. Deploy by replacing
`index.html` in the `postmillennium-MTB/USA-bike-parks` repo via GitHub's web UI.

Last update: December 2026.

## Current state

| | |
|---|---|
| Parks | 101 across 30 states: 92 open, 3 coming (announced / under construction), 6 closed |
| Loam Pass | 43 parks flagged (checked against loampass.com, Dec 3, 2026) |
| Map | Real US state-boundary polygons baked into the file — no tile server, no API key |
| Views | Map (with road-trip mode), Stats, Mountain (six styles: Spike map, Summit crown, Classic, Ridgeline, Region columns, Region mosaic) |
| Scope | Lift-access, downhill-oriented riding only: a chairlift, gondola or funicular carries bikes up to dedicated downhill trails (pump tracks, skills parks and shuttle-only operations are excluded) |
| File size | ~1 MB (most of it inlined Leaflet, the ~75 KB of state flags, the state-boundary data and the ~177 KB US + Canada highway network) |

Maintainer conventions — how to add, close and retire parks, the scope rule, the
contrast standard and the shared Mountain chart — live in `CLAUDE.md`. This is one of
four sister guides (USA, Canada, New Zealand, Europe); what they share, and how to keep it
in step, is under "Sister guides" below.

This file is the running log of changes, newest sections near the bottom of
"What changed".

---

## Closed parks

<!-- CLOSED-PARKS:BEGIN -->
**Closed parks stay on record** (Jon's rule, December 2026). A park that closes keeps its card,
marked Closed, and gets a row here with the date, what closed and a source. Rows are never deleted:
a park that reopens or changes its name moves to the last table. `tools/check-closed-parks.py`
runs on GitHub after every change and fails if a park goes missing from these tables or from the
guide. The check reports the problem; it can't stop a change made directly on `main`, so fix a red
result when it appears.

### Closed or paused, still on the guide

| Park | Location | Status | Since | What closed | Coming back? | Source |
|---|---|---|---|---|---|---|
| China Peak Bike Park | Lakeshore, CA | Closed for good | After summer 2026, announced June 2026 | The lift-served bike park | No | [Singletracks](https://www.singletracks.com/mtb-trails/2026-continues-to-be-rough-on-resorts-as-another-bike-park-closes/) |
| Dodge Ridge Bike Park | Pinecrest, CA | Closed | Summer 2026; last ran in 2025 | The bike park | No date given | [Dodge Ridge](https://summer.dodgeridge.com/mountain-biking/) |
| Mt. Hood Skibowl Bike Park | Government Camp, OR | Closed | May 2022 | All bike operations, after a lawsuit verdict | No sign of it | [BikePortland, May 6, 2022](https://bikeportland.org/2022/05/06/mt-hood-skibowl-suspends-bike-operations-due-to-lawsuit-verdict-353341), [Singletracks](https://www.singletracks.com/mtb-trails/behind-the-lawsuit-that-forced-oregons-mt-hood-skibowl-bike-park-to-close/) |
| Plattekill Bike Park | Roxbury, NY | Closed | By July 2023; exact date not found | Lift-served biking | No sign of it | [Storm Skiing podcast with the owners, 2023](https://www.stormskiing.com/p/podcast-140-plattekill-owners-danielle), [Trailforks: closed as of March 22, 2025](https://www.trailforks.com/region/plattekill-bike-park/) |
| Powder Mountain Bike Park | Eden, UT | Closed | Last ran summer 2023; paused February 2024 | Lift-served biking only; some trails are still open to pedal | No date given | [Powder Mountain, 2024](https://powdermountain.com/blog/lift-accessed-mountain-bike-operations), [2026 update](https://powdermountain.com/blog/2026-operations-update) |
| Kelly Canyon Bike Park | Ririe, ID | Closed | Summer 2023; a 2022 season was planned | Lift-served biking, which began in summer 2019. Its card was taken off on October 12, 2026 as unconfirmed and restored in December 2026 | No date given | [Ski Idaho, May 2023](https://www.skiidaho.us/news/2023-summer-release), [May 2026](https://www.skiidaho.us/news/idaho-ski-areas-summer-guide), [July 2026](https://skiidaho.us/news/idaho-biking-35) |
| Inclined Plane Trails | Johnstown, PA | Paused | December 2026 | The funicular, after a boulder shifted | Expected spring 2027 | [Inclined Plane](https://www.inclinedplane.org/faq/) |
| Marquette Mountain Bike Park | Marquette, MI | Paused | Summer 2026 | General riding, during a chairlift replacement | No date given | [Marquette Mountain](https://www.marquettemountain.com/summer-closures-lift-upgrades/) |
| Mountain High Bike Park | Wrightwood, CA | Paused | Summer 2026 | The bike park, after a fire and a flood | Expected summer 2027 | [Mountain High](https://mthigh.com/site/connect/blog/authors/john_mccolly/mountain-biking-on-hold-summer-26) |
| Pajarito Bike Park | Los Alamos, NM | Paused | Summer 2026 | Lift-served biking, during snowmaking work | No date given | [Pajarito, July 2026](https://www.pajarito.ski/gm-summer-update/) |
| Telluride Bike Park | Telluride, CO | Paused | Summer 2026 | The downhill bike park, for lift work | 2027, dates not announced | [Telluride](https://tellurideskiresort.com/bike-park) |

### Closed, no card on the guide

| Park | Location | Since | What closed | Source |
|---|---|---|---|---|
| Little Switzerland | Slinger, WI | April 2023 | The bike park, over insurance | [SAM](https://www.saminfo.com/little-switzerland-puts-the-brakes-on-bike-park/) |
| The Rock Bike Park | Franklin, WI | About 2015 | Lift-served downhill riding | Named in the guide's Wisconsin note; closing date not sourced |
| Sunday River | Newry, ME | Not recorded | Lift-served biking | Noted in the July 2026 review below; source not recorded |
| Wisp Resort | McHenry, MD | Not recorded | The lift-served downhill park | Noted in the July 2026 review below; source not recorded |

### Reopened, renamed or removed

| Park | What happened |
|---|---|
| Bald Mountain Bike Park @ Sun Valley | Renamed Bald Mountain / Sun Valley |
| Summit Bike Park at Snoqualmie Pass | Renamed Summit Bike Park — Snoqualmie Pass |

<!-- CLOSED-PARKS:END -->

## How park cards are written

The standard for all four PMR park guides (USA, Canada, New Zealand and Europe), set by the
author in December 2026. It applies to new and rewritten cards; older cards here keep their
text until they are next rewritten.

**Voice.** The author's own, "redfoxrun" (their Pinkbike handle): plain, short, data-first
sentences that say what is not known. Never invent ride experiences, and never write as if the
author rode somewhere unless they say so.

**What makes a park different.** Cover what applies and skip what doesn't:

- the nearest big city, and how far it is in a straight line
- **Funiculars and easyLOOP systems: call them out in almost every case.** Funiculars above all,
  because they are relatively unique. An easyLOOP is a tow hook that lets a drag lift pull bikes
  by the stem. Mention any other lift only when it's worth knowing about
- a well-known racer from the town or the area
- bike and component makers, and notable residents, near the park, in the state, or
  elsewhere in the USA. Not every park will have one, so leave this out when nothing fits
- races, festivals and local history or geography

**Sources.** Every claim needs one that can be checked. If there is none, leave the claim out.
In this guide they are listed per park in the `sources/` folder, one file per region, with a
"Not confirmed" line for what the check could not settle. Update the park's entry there whenever
its card changes.

## Sister guides

This guide is one of four PMR lift-served bike park guides. Each one is its own repo
with its own single `index.html`, and each links to the other three from the
"Other bike parks:" flag row under its title.

| Guide | Repo | Live page |
|---|---|---|
| USA | `postmillennium-MTB/USA-bike-parks` | postmillenniumrenaissance.com/parks-us/ |
| Canada | `postmillennium-MTB/Canada-mtb-parks` | postmillenniumrenaissance.com/parks-ca/ |
| New Zealand | `postmillennium-MTB/kiwi` | postmillenniumrenaissance.com/kiwi/ |
| Europe | `postmillennium-MTB/euro` | postmillenniumrenaissance.com/euro/ |

Nothing is shared at runtime. These blocks are copied into every guide and must stay
identical:

- **Mountain tab styles:** everything between `MOUNTAIN TAB STYLES (shared)` and
  `END MOUNTAIN TAB STYLES` (the icon grid and every chart but Classic), and its styles
  between `MOUNTAIN STYLE GRID CSS (shared)` and `END MOUNTAIN STYLE GRID CSS`. Each guide
  sets its own frames, colours, groups and data hooks in the `var MV = {...}` object just
  above the script block, never inside it.
- **Classic peak chart:** `function renderPeakChart`. Each guide only supplies the items.
- **"Other bike parks:" flag row:** the styles between `SISTER GUIDES ROW STYLES (shared)`
  and `END SISTER GUIDES ROW STYLES`, and the markup between `SISTER GUIDES ROW (shared)`
  and `END SISTER GUIDES ROW`. Each guide sets the five `--sg-*` colours and hides its own
  flag outside the block. The flags are drawn inline, so they need no image files.
- **`tools/check-shared.py`**, the script that compares all of the above.

The rule: change a shared block in all four guides or in none. After a change, run
`python3 -I tools/check-shared.py` from any one repo with the other three cloned next to
it, or add `--github` to compare what is on GitHub. It prints OK for each block or shows
the lines that drifted. A new feature that every guide should get belongs in a shared
block, with the per-guide settings kept outside it.

**Same inclusion rule in all four, and the same "What counts?" list:**

- Chairlifts: yes
- Gondolas: yes
- Surface lifts (drag lifts such as T-bars and platters, marked with the Surface Lift badge): yes
- Funiculars: yes
- easyLOOPsystem (a tow hook that lets a drag lift pull bikes by the stem): yes, with its own badge in Europe and Canada
- Shuttles: no

A park is in when one of the "yes" lifts carries bikes up to dedicated downhill trails. Pump
tracks and skills parks are out, whatever the operator calls them, and so is shuttle-only
riding (a park that is mostly lift-served and shuttles one lower section stays in). Each guide
states the rule on the page (USA and Canada in the footer, in French too in Canada; New Zealand
and Europe in the note above the map), so a change to the rule goes into all four.

The USA and Canada guides also share the cross-border road-trip data. Their `tools/`
folders are identical: `install-road-network.py` writes the same `NA_ROADS` road network
into both pages, and `sync-other-parks.js` copies each country's parks into the other
guide's road trips.

**Possible later move:** keep one master copy of each shared block and have a small
script copy it into the four pages before upload. That ends the hand copying, but it adds
a build step to a workflow that today is "replace `index.html` in GitHub's web UI". Not
done yet; until then the drift check is the safeguard.

---

## What changed

### 1. Pie slice → jumps to that state
Clicking a slice (or a legend row) in the "Parks by State" pie now scrolls
the page to that state's section, opens it, and briefly flashes it so it's
obvious what happened. Works with mouse click and with tap on touch (a tap
that doesn't turn into a scrub-drag counts as a jump).

### 2. Map / Stats / Mountain tabs
Added the same three-tab structure as the Canadian tool, same icons:

- **Map** — every park with a known location, pinned on a Leaflet map of
  real US state boundaries (baked-in vector data, no tile server, no API
  key, no external request of any kind) with clustering. Click a pin for
  vertical drop, a link to the resort site, and a "Details ↓" link that jumps
  to the full card below. Region-jump buttons (West / Rockies / Midwest /
  Northeast / South / whole country) sit above the map.
- **Stats** — every park with a published vertical drop, sorted by vertical
  (default), name, or state, with animated bar rows and four summary cards
  (biggest, median, average, combined). Parks with no published vertical are
  visibly excluded rather than guessed at — see "Known data issues" below.
- **Mountain** — vertical drop in six styles, picked from an icon grid (two rows of
  three) and remembered on the device. Every style but Classic shows each park with a
  published vertical that passes the search box and filter buttons, on one shared scale.
  - **Spike map** (default): a tilted map with a spike rising from each park.
  - **Summit crown:** a ring of peaks, one per park, grouped by region.
  - **Classic:** pick any number of parks and see their vertical drops as a skyline.
    "Biggest 5," "Surprise me," and "Add Five" give quick starts.
  - **Ridgeline:** one ridge per region, north at the back; each peak is a park, placed
    west to east. Alaska has its own strip at the left, off that scale. Scrolls sideways
    on phones.
  - **Region columns:** a dot per park in a column per region, with a bar at the median.
  - **Region mosaic:** a tile per park sized by its vertical, grouped by region. Resorts
    don't all measure vertical the same way, and the chart says so. A switch above it offers
    three by-state views as well (this guide only): **State** (one block per state), **Nested**
    (regions split into states) and **Bars** (one bar per state, a segment per park, longest
    first). Region is the default, and the choice is remembered on the device.

Leaflet 1.9.4 and Leaflet.markercluster 1.5.3 are inlined in full (copied out
of the Canadian tool's file) so this stays a single self-contained HTML file.

### 3. Centering fixed
The root cause: `<main>` had `max-width:1400px; margin:0 auto`, but the
header, legend, pie bar, and filter bar had no such constraint — so on a wide
screen those bands stretched edge-to-edge while their *contents* sat flush
left, and only the park grid below looked centered. Added a shared `.wrap`
class (same 1400px column) around the contents of each band. The colored
bands themselves still run full-width; only what's inside them is now
aligned to the same column as everything else.

### 4. Reset button
Sits to the right of the filter pills (Filter: All / New / Open / Loam Pass).
Clears the active filter back to "All," empties the search box, clears any
pinned pie selection, collapses any expanded park cards, and scrolls back to
top.

### 5. "States without bike parks" note
Same structure and cable-car glyph as the Canadian tool's "Provinces with no
lift-served parks" note, placed at the bottom of the Map/Stats/Mountain
section. The list of states-without-parks is **derived from the page's own
markup** (`document.querySelectorAll('.state-section')`), not hardcoded — add
a new state section to the park list and this note updates itself
automatically.

The Alabama/Cloudmont paragraph is written as a case for what the site could
support (two surface lifts, ~150 ft vertical under an 1,800 ft summit, near
year-round season, ~2 hrs from Atlanta, ~90 min from Huntsville, Spider
Mountain TX as a scale comparison) and is explicitly tagged **Speculative**
with a one-line disclaimer that no park has been announced — matching the
"this is fan fiction" framing in the source Pinkbike post. It links out to
that post rather than asserting anything as fact.

The same cable-car icon is reused above the state list itself (a small
"States" section header), per your request to match the icon used before
"Provinces" and before the Map/Stats/Mountain tab labels.

### 6. Canada cross-link
Moved from its own bar into a small card next to the Two Wheeled Wanderer
credit, right under the header — same "riding north of the border?" text,
now with no subtext (the "28 lift-served parks..." line was removed per your
request). Click it to go to the Canadian tool. (Replaced in December 2026 by the
"Other bike parks:" flag row; see the last entry below.)

### 7. "Add Five" on the Mountain tab
Sits between "Surprise me" and "Clear." Adds five more random parks to
whatever's already selected (rather than replacing the selection), so you
can build up a comparison incrementally. Respects the existing 8-park cap —
if adding would push past 8, the oldest-selected park drops off first, same
rule the individual chip-toggle already used.

### 8. "Map" link on every park card
Each park card now has a second link next to the resort site link, using the
map icon you provided. Clicking it switches to the Map tab, flies to that
park specifically, unclusters it if needed, and opens its popup — landing
you on the exact same information a moment later, just via the map.

One judgment call worth flagging: the Canadian tool's cards link out to each
resort's *own* trail-map page (Trailforks, resort PDF, etc.) — a real URL
per park. This USA list has no such per-park data, and I didn't want to
invent or guess 87 external map links with no way to verify they're correct
or still live. So this "Map" link points into the interactive Map tab
already built this round instead of an external site. If you'd rather have
real per-park trail-map URLs like the Canadian cards, send them over (or
point me at where to find them) and I'll wire those in instead — it's a
small change once the data exists.

### 8a. Favorite, share and copy buttons on every park card (December 2026)
Each card's links row now has the same three buttons as the Patent Atlas and
the other PMR park guides: a heart that saves the park to Favorites (kept in
this browser only, under `pmr-us-parks-favorites`), share (copies a link that
opens the guide at that park, `#park=<slug>`) and copy (the park's name, town,
vertical drop and trail miles, with the link). Once a park is saved, a
**Favorites** filter button appears beside the others. On a phone the buttons
show when the card is opened, like the website and Map links.

### 9. Not changed
Per your instruction, no mountain/skyline graphic sits behind the hero title
block ("LIFT-SERVED BIKE PARKS IN THE USA / Chairlift & gondola-served
downhill parks..."). That header is untouched aside from being wrapped in the
new centering column.

### 10. Six parks added (July 2026 review)

A review against Singletracks coverage and resort sources surfaced six
lift-served parks missing from the base list. Header now reads "Updated
July 2026" and the park count pill reads 93 (was "85+").

| Park | State | Vertical | Notes |
|---|---|---|---|
| Grand Targhee Bike Park | WY | 2,200 ft | 17 mi lift-served, Shoshone + Dreamcatcher lifts. The largest omission. |
| Windham Mountain Bike Park | NY | 1,600 ft | **Members only** — see below |
| Plattekill Bike Park | NY | 1,100 ft | 11 trails, Eastern States Cup venue |
| Massanutten Bike Park | VA | 1,080 ft | Creekside + Peak Express lifts; vertical per Trailforks |
| Hatley Pointe Bike Park | NC | 700 ft | Opens Aug 1 2026, tagged New |
| Brighton Bike Park | UT | *not published* | Majestic + Crest 6 lifts |

State counts updated: Wyoming 2→3, New York 3→5, Virginia 1→2,
North Carolina 2→3, Utah 7→8. Still 30 states, so the
"states without bike parks" note is unchanged at 20 states.

**New "Members" tag.** Windham rebranded as Windham Mountain Club and
restricted bike park access to members and guests on qualifying lodging
packages. It's listed for completeness with a purple **Members** tag, a
matching legend entry, an "Access: Members & lodging guests only" stat, and
a bolded note that it is not open to the general public.

**Brighton has no vertical figure on purpose.** *(Superseded October 2026 — see "Brighton vertical drop added".)* No source publishes a
bike-park vertical for Brighton (its 4 flow trails run off two lifts, not the
full 1,745 ft ski vertical), so rather than invent a number the Vertical Drop
stat is omitted — which means Brighton is automatically excluded from the
ranked Stats and Mountain views. The on-page disclosure now reads "87 of 93
parks ranked · 6 publish no vertical drop and are left out rather than
guessed at."

### Checked and deliberately NOT added

- **Sunday River (ME)** — no longer offers lift-served MTB.
- **Wisp Resort (MD)** — XC and trail riding remain, but the dedicated
  lift-served downhill park is no longer operational. Maryland therefore
  stays on the states-without list.
- **Tyrol Basin / Granite Peak (WI)** — scenic chairlift rides only, no bike
  park. Wisconsin's absence is genuine, not an oversight.
- **Seven Springs (PA)** — no evidence of a currently operating lift-served
  park; Blue Mountain is described as Pennsylvania's premier lift-served park.
- **Telluride** — already correctly marked (`data-status="closed"`, Closed
  tag, "Closed 2026 / Reopens 2027", explanatory note). No change needed.

### 11. Banner image, mountain overhaul, map hover, 1990s theme

**Header pattern (tiled).** The artwork is a *surface pattern*, not a banner
image, so it's now a repeating CSS background across the whole upper band —
same approach as the Viscosity Ledger's hero: a `.header-pattern` layer
(`z-index:0`) tiled behind everything, a `.header-scrim` gradient
(`z-index:1`) over it to keep the title readable, and the header content on
top (`z-index:2`). The earlier `<img>` version is gone — it letterboxed into
the middle of the band with empty space either side, which is what you saw.

> **A new file is required: `moose-pattern-tile.jpg` (198 KB).** Commit it to
> the repo root alongside `index.html`.
>
> **Why a new file rather than the original PNG:** the source image does not
> tile seamlessly. Measured edge discontinuity was ~8× the interior baseline,
> so repeating it directly would show visible seams. Autocorrelation found the
> true horizontal repeat at **1406px** of the source's 2760px width, so the
> tile is cut to exactly that one period — its wrap seam now measures 10.1
> against an interior baseline of 6.9, i.e. seamless. Also downscaled and
> JPEG'd, taking 7.99 MB to 198 KB.
>
> If you don't commit it, the header still renders correctly — just with the
> gradient and no pattern. A missing CSS background fails silently, so there's
> no broken-image icon.

**One caveat on the source artwork:** it's one complete *horizontal* repeat but
only a partial *vertical* one (top and bottom edges don't meet). So the CSS
uses `background-repeat:repeat-x` with `background-size:auto 100%` — the tile
scales to the band's height and repeats only sideways, which means a vertical
seam can never appear regardless of how tall the header gets. On mobile
(≤768px), where the header stacks taller, it switches to full `repeat` at a
fixed 460px height. If you ever get a properly seamless vertical repeat from
the original design file, this can become a plain `repeat` at a fixed size.

`moose-skulls-web.jpg` (0.39 MB, the full optimised image) is still included in
case you want the whole illustration somewhere else, but it is no longer
referenced by the tool.

**Mountain tab — cap removed.** "Add Five" now keeps adding until every park
with a published vertical is on the skyline (87 of 93). The old 8-park limit
is gone from both the button and individual chip clicks. The button disables
itself once everything is added and re-enables as soon as you remove one.

**Counter.** Reads `<strong>30</strong> / 87 added`, matching the Canadian
tool's wording. The denominator is parks with a published vertical, not all 93.

**Click a peak to remove it.** Each peak is now a clickable `<g>` with a
pointer cursor and a hover state (fills with the accent colour, brightens its
labels). This mirrors the Canadian tool's behaviour.

**Hover shows the full name.** Each peak carries an SVG `<title>` reading
`Park Name — State · 2,200 ft · click to remove`. This matters because on-chart
labels truncate at 15 characters and disappear entirely once many peaks are
added — hover always gives the untruncated name. Map pins also got hover
tooltips (Leaflet `bindTooltip`) showing name and vertical, so you no longer
have to click a pin to identify it.

**West-to-east ordering.** Borrowed from the Canadian tool: peaks sort by
longitude rather than click order, so the chart's shape tracks the country's
— California on the left, New England on the right.

**Adaptive peak width.** With the cap gone, up to 87 peaks can be on screen.
Peak width steps down as more are added (118 → 82 → 58 → 40px), name labels
drop out below 70px and state labels below 58px, with hover carrying the
information instead. The stage scrolls horizontally.

**On replicating the Canadian mountain widget:** you asked whether it'd be
easier to port it wholesale. Having compared them — no. The Canadian version
renders peaks as HTML divs with per-province colours, a `hexToRgba` helper,
and bilingual/metric label formatting; porting it would mean bringing all of
that across, inventing a 50-state colour scheme, and ending up with two
different visual languages between the two tools. The four behaviours you
wanted were ~40 lines against the existing SVG. So the *behaviour* is now
replicated, and two good ideas were borrowed (longitude ordering, the counter),
but the rendering stayed SVG.

**Theme 142 → 1990s.** Fitting, since 142mm *was* the old standard. Charcoal
and slate greys (`--sky:#1e1e24`, `--forest:#2d2d38`) with hot neon pink as
the primary accent (`--dirt:#ff2e93`), aqua highlights (`--warn:#2ff0d6`), and
the tag colours repainted to lime (`--new:#a3f53f`), coral (`--closed:#ff6b5c`)
and pastel purple (`--loam:#b47cff`) — Memphis / Trapper Keeper territory.

Two details worth knowing:
- Several orange washes were hardcoded rather than themed (the header glow,
  the Two Wheeled Wanderer credit background, map cluster bubbles). These are
  now retinted for 142 specifically. *The same hardcoding still affects themes
  150 and 148* — pre-existing, not addressed here, but worth a look sometime.
- **Text on the neon fills is dark, not white.** White on the lime "New" tag
  measured 1.34:1 contrast (illegible); white on aqua 1.44:1. Switching to
  `#1a1a20` puts all five neon fills between 5:1 and 12.9:1. This applies only
  to theme 142.

### 12. Peak elevation as a separate metric from vertical drop

> **No longer on the page (December 2026).** Peak elevation is now kept only in this README: see
> "Vertical drop is the one size metric" for the decision and the current record. This section is history.

**The Mountain High / Dodge Ridge bug is fixed — and it turned out to affect
both parks the same way.** Independently confirmed by roughly a dozen sources
including each resort's own site:

| Park | Was showing | Now shows |
|---|---|---|
| Mountain High | Vertical Drop: 8,200 ft *(summit, mislabeled)* | **Vertical Drop: 1,600 ft** &nbsp;+&nbsp; **Peak Elevation: 8,200 ft** |
| Dodge Ridge | Vertical Drop: 7,400 ft *(wrong on both counts)* | **Vertical Drop: 1,600 ft** &nbsp;+&nbsp; **Peak Elevation: 8,200 ft** |

Dodge Ridge's old figure (7,400 ft) wasn't a mislabeled summit like Mountain
High's — it was simply incorrect. Every source checked agrees on 8,200 ft
summit / 1,600 ft vertical for **both** parks, which is a genuine coincidence
(they're different mountains) rather than a data error.

**Every park card can now carry two separate stats**: `Vertical Drop` (how far
the lift-served trails descend — the figure already in use throughout) and
`Peak Elevation` (how tall the mountain is — new). These are genuinely
different things and were being conflated. A resort can have a modest bike
park partway up an enormous mountain (Jackson Hole: 2,500+ ft of trail on a
mountain that tops out much higher), or the reverse.

**Coverage: 39 of 93 parks now have a sourced peak elevation.** This is a
solid first pass, not a complete one — see the exact list and sourcing notes
below. The remaining 54 aren't estimated; they simply don't show a Peak
Elevation stat.

<details>
<summary>Full list of the 39 parks with sourced peak elevation, and where the figures came from</summary>

**Newly added this round (37 parks)**, sourced from Wikipedia's
"Comparison of [state] ski resorts" tables, individual resort Wikipedia
infoboxes, and resort websites, cross-checked against multiple sources where
more than one was readily available:

Colorado (12): Trestle/Winter Park 12,060 &middot; Keystone 12,408 &middot; Vail 11,570 &middot;
Snowmass 12,510 &middot; Steamboat 10,568 &middot; Crested Butte 12,162 &middot; Telluride 13,150 &middot;
Granby Ranch 9,202 &middot; Beaver Creek 11,440 &middot; Copper Mountain 12,441 &middot; Powderhorn 9,850 &middot;
Purgatory 10,822

California (7, incl. the 2 corrections above): Mammoth 11,053 &middot; Northstar 8,610 &middot;
Snow Summit 8,174 &middot; China Peak 8,709 &middot; Woodward Tahoe (Boreal) 7,700 &middot;
Mountain High 8,200 &middot; Dodge Ridge 8,200

Utah (6): Deer Valley 9,570 &middot; Solitude 10,488 &middot; Sundance 8,250 &middot; Brian Head 11,307 &middot;
Snow Basin 9,350 &middot; Brighton 10,750

Vermont (5): Killington 4,241 &middot; Burke 3,267 &middot; Mt. Snow 3,600 &middot; Bolton Valley 3,150 &middot;
Stratton 3,940

New Hampshire (3): Mount Sunapee 2,743 &middot; Loon 3,065 &middot; Waterville Valley 4,004

New York (2): Windham 3,100 &middot; Plattekill 3,500

Wyoming (1): Grand Targhee 9,862

Virginia (1): Massanutten ~2,922 — **lower confidence**: this is Massanutten
Mountain's highest point per Wikipedia, not independently confirmed as the
bike park's specific lift-top elevation.

**Already present before this round (2 parks, untouched):** Sunrise Bike Park
(AZ) and Angel Fire Bike Park (NM), both listed as "Elevation: Starts at
X ft." (Sunrise changed to a summit figure in December 2026; Angel Fire's 10,677 ft
already is the summit.)

**One other lower-confidence figure:** Brian Head shows 11,307 ft, derived
from base (9,600 ft) + vertical (1,707 ft) because the same Wikipedia article
contradicts itself with a "10,920 ft" figure elsewhere in the infobox: the
11,307 ft figure is the one that's internally consistent.

</details>

**Not covered, by state:** every park in AK, AR, AZ (has elevation via the
pre-existing "starts at" field), CT, IL, MA, MI, MN, MT, ND, NJ, NM (Angel Fire
has it), NV, ND, OH, OK, PA, SD, TX, WA, WV, and the remaining parks in CA
(Snow Valley), UT (Woodward Park City, Powder Mountain), NH (Cranmore,
Highland), NY (Greek Peak, HoliMont, Gore Mountain), CO (Mighty Argo — not a
mountain resort), and WY (Jackson Hole, Snow King).

**A full sweep of the remaining ~54 parks is a reasonable follow-up** if you
want complete coverage — it's the same Wikipedia-comparison-table approach,
just more of it.

### 13. "Peak" added to the Stats sort

> **No longer on the page (December 2026).** Peak elevation is now kept only in this README: see
> "Vertical drop is the one size metric" for the decision and the current record. This section is history.

Sort order is now **Vertical, Peak, Name, State** as requested. Sorting by
Peak ranks the same list (parks with a published vertical drop) by summit
elevation instead; parks with no peak elevation on file drop to the bottom,
sorted alphabetically rather than being hidden or guessed at. A line above
the sort buttons discloses coverage: "38 of 87 have a published peak/summit
elevation." (38, not 39 — Brighton has a peak elevation but no vertical drop,
so it doesn't appear in this vertical-drop-based ranked list at all; its peak
elevation is still visible on its own card.) Each row's subtitle now shows
peak elevation inline when available: "Telluride, CO &middot; peak 13,150 ft."

### 14. Three follow-up fixes from your screenshot

> **No longer on the page (December 2026).** Peak elevation is now kept only in this README: see
> "Vertical drop is the one size metric" for the decision and the current record. The Peak-sort parts of this section
> are history.

**The confusing Peak-sort display is fixed.** You were right to flag this —
sorting by Peak was reordering the list correctly, but the big number and bar
length kept showing Vertical Drop regardless of sort mode. So Telluride
(genuinely the #1 peak at 13,150 ft) sorted to the top, while its bar and big
value still read "1,243 ft" — the *vertical* figure — making it look broken
even though the ranking itself wasn't. Now whichever metric you're sorting by
is what's shown big, and the other one moves to the subtitle:

- **Sort: Peak** &rarr; big value + bar = peak elevation; subtitle reads
  "Telluride, CO &middot; vertical 1,243 ft"
- **Sort: Vertical / Name / State** &rarr; big value + bar = vertical drop
  (as before); subtitle reads "Mammoth Lakes, CA &middot; peak 11,053 ft" when
  a peak figure exists

**Peak sort order was already correct** — b.peakFt - a.peakFt is descending,
and Telluride's 13,150 ft genuinely is the highest of the 39 sourced peaks.
It only *looked* wrong because of the display bug above: the first bar wasn't
the longest bar on screen, which reads as "not sorted" even when the order is
right. Worth flagging since it explains why Silver Mountain, ID also looks
surprising at the top of the *Vertical* sort — its 3,400 ft is a real, sourced
figure, genuinely bigger than Jackson Hole's.

**Parks with no peak elevation, when sorted by Peak**, now show a muted
italic "no peak data" instead of silently displaying nothing or (worse) a
number that isn't the one you asked to sort by. Their subtitle still shows
their real vertical drop, so nothing is hidden, just not conflated.

**Mountain tab now discloses its exclusions.** You asked directly: yes, the
same 6 parks with no published vertical drop (Sugarloaf, Lee Canyon, Deer
Mountain Village, Snoqualmie Summit, Snow King, and Brighton) are left out of
the Mountain tab, same as Stats — the skyline can't plot a bar with no height.
That was already true but undisclosed; there's now a line under the picker:
"6 parks with no published vertical drop can't be plotted here and aren't in
the 87 above — same parks left out of Stats, for the same reason."

### 15. Breckenridge Bike Park added (Colorado, 94th park)

Confirmed via breckenridge.com: bikes are hauled on the Colorado SuperChair
from the Peak 8 base, with 12 named trails (1 green, 8 blue, 3 black) across
Peaks 7 and 8, roughly 25 miles combined.

**Vertical Drop is deliberately the SuperChair's own rise (1,325 ft), not
Breckenridge's full ski vertical (3,398 ft).** This is the same mistake
already fixed once this session for Mountain High and Dodge Ridge, so it got
checked carefully here too: the bike lift only reaches Vista Haus at 11,059 ft
(base 9,734 ft), not the resort's true 12,998 ft summit reached by other
lifts the bike park doesn't use. Using the full ski vertical would have
overstated the park by more than 2,000 ft. Peak Elevation (12,998 ft) is
still the resort's actual summit, same convention as every other park.

State count: Colorado 13 &rarr; 14. Total: 93 &rarr; 94 parks.

### 16. Bluewood Bike Park added (Washington, 95th park, under construction)

Ski Bluewood, near Dayton in the Blue Mountains of southeast Washington, is
building the state's third lift-served bike park — after Summit at
Snoqualmie Pass and Stevens Pass — in a part of the state (east of the
Cascades, including the quarter-million-person Tri-Cities area) that
otherwise has no lift-served riding within a couple hours. Sourced directly
from Singletracks' Aug 25, 2026 article (interview with Bluewood Marketing
Director Will Weisz) and Bluewood's own Aug 18, 2026 GM update letter, both
supplied by the user after the initial add — this entry replaces an earlier
version built from secondhand search snippets, one of which turned out to
be wrong (see correction below).

Four top-to-bottom trails (~1,100 ft descent, green/blue) are under
construction with Craig Piefer of Tamarack Trail Works — Green Giant is
already taking shape, with three more planned. Soft opening could be up to
six trails; once phase one is done the network totals 20+ miles, with
10+ trails and a beginner pump track (its own conveyor lift) planned
long-term. The bike park depends on a new high-speed quad replacing the
original 1979 Skyline Express fixed-grip triple. Per the GM letter, the
delay is shipping delays on lift hardware (gearbox and tower components
arrived; haul rope expected within two weeks of the letter; bull wheels not
until mid-September 2026) — not a lift-broker dispute, which was an
unrelated detail an earlier web search pulled in and got attributed to this
lift by mistake. Installation is now planned for after the 2026-27 ski
season, targeting completion September/early October 2027, with a bike
trail preview that fall and full lift-served operations (rentals, lessons)
in summer 2028.

Marked `data-status="coming"`, same convention as Deer Mountain Village and
Trails at Mena, since neither the lift nor the trails are open yet.

State count: Washington 2 &rarr; 3. Total: 94 &rarr; 95 parks.

---

### Inclined Plane Trails (Johnstown, PA) added

The Johnstown Inclined Plane funicular &mdash; the world's steepest
(70.9% grade) &mdash; reopened September 10, 2026 after a 6-year
rehabilitation, again serving as uplift for the Inclined Plane Trails: ~4
miles across 14 mostly downhill-only/primary trails on the hillside above
town. A funicular is a fixed lift, so this fits the guide's lift-access
scope the same way Schweitzer's chairlift-plus-shuttle row does. Stackhouse
Park, a few blocks away in the same city, was considered and excluded: its
own site and the Inclined Plane's own site describe it as a separate
hiking-only park with no lift or mountain biking.

Source: [Singletracks, Sept 28, 2026](https://www.singletracks.com/mtb-trails/the-worlds-steepest-funicular-is-open-for-mountain-bikers-in-johnstown-pennsylvania-again/),
confirmed by [inclinedplane.org/hiking-biking](https://www.inclinedplane.org/hiking-biking/).

State count: Pennsylvania 1 &rarr; 2. Total: 95 &rarr; 96 parks.

---

### Blue Mountain Bike Park (Palmerton, PA) tagged Loam Pass

Loam Pass announced Blue Mountain as one of three new destinations for 2027
(rideable on a 2026 pass). The row now carries `data-loam="true"` and the
Loam tag, plus an e-Bikes: No stat (the Loam Pass listing states e-bikes are
not allowed). Header "Updated" date and the footer's "Loam Pass data current
as of" line moved to October 2026. No park or state count change.

Source: Loam Pass "3 New Loam Destinations" email (Oct 8, 2026) and
loampass.com/Destination/Blue-Mountain-Bike-Park. Not changed, pending
confirmation with the park: the Loam listing gives 1,082 ft of vertical (this
guide has 1,072 ft) and Fri&ndash;Sun hours (this guide has Thurs&ndash;Sun).

---

### Marquette Mountain Bike Park (MI) marked closed for 2026

The resort's own pages say the downhill bike park, flow trails and all trail
access are closed for summer 2026 while a new lift is built; the trails are
getting zero maintenance and are off-limits. The lift ran only for select
events (e.g. the Marquette Fall Enduro, Oct 2&ndash;3). Same pattern as
Telluride: `class="park-row closed"`, `data-status="closed"`, Closed tag,
Status: Closed 2026, and a note. No Reopens stat, because no reopening date
has been announced. The park link now points at the resort's closure page.
Row stays in the list (Loam tag unchanged). No count change.

Update (Dec 2026): Reopens stat "2027 (expected)" added and the note now says
"Expected to re-open for 2027; verify on the resort's website" (per Jon). The
Loam tag was removed in the December Loam Pass check, since Loam no longer lists it.

Source: marquettemountain.com/summer-closures-lift-upgrades/ and
marquettemountain.com/the-mountain/lift-terrain-status-spring/ (supplied by
Jon, Oct 2026).

---

### Detroit Mountain Bike Park (MN) stats updated from Trailforks

Trail Miles 15 &rarr; 18 and a note. Vertical Drop stays 164 ft (resort
vertical, base 1,443 ft to summit 1,607 ft, which matches Trailforks);
Trailforks also lists 255 ft of total trail vertical, noted but not used as
the headline figure. Open question: Trailforks' 39 trails / 18 miles may
include pedal-access trails, not only lift-served ones.

Source: trailforks.com/region/detroit-mountain-recreation-area-23381/
(supplied by Jon).

---

### Saddleback (Rangeley, ME) added

South Branch Quad chairlift, so it fits the guide's lift-access scope. Specs
are from the resort's own mountain-biking page: nearly 4 miles of trails,
8 miles from Rangeley village, beginner-friendly with Bronco as the new
black-diamond trail. Added through the Telluride/Brighton conventions:
the vertical slot shows "6 downhill trails" and the row is left out of the
Stats ranking, because the resort's only figure is "1,800 total vertical
feet", which reads as a combined number rather than one run's vertical drop.
It is quoted in the note instead. Tagged New because the first downhill
trails opened fall 2021 with lift service after; not confirmed against a
dated press release.

Map pin is the Rangeley town centre, about 8 miles from the resort; see
"Coordinates are estimates" below.

Source: saddlebackmaine.com/mountain-biking/ (supplied by Jon).

State count: Maine 2 &rarr; 3. Total: 96 &rarr; 97 parks.

**Considered and left out:** Dry Hill (NY) &mdash; no evidence of a bike park.
Kelly Canyon (ID) &mdash; it opened lift-served biking in 2019 and a Visit Idaho
guide describes it, but current operation could not be confirmed (one report
mentions a summer closed for lift work, there has been an ownership change,
and nothing found is dated 2026). Held until skikelly.com or the resort
confirms 2026 lift-served riding. The Singletracks Feb 2025 article is about
Forest Service trails near the resort, not the resort's lifts.

---

### Mountain chart rebuilt (October 2026)

The Mountain tab now draws the skyline with a shared renderer (`renderPeakChart`,
identical in the Canada guide). It is drawn at 1:1 pixel scale, so labels are the
same size at 5 parks as at 90, and picks a label style by how much width each peak
gets: names under the peak (wide), names and values turned 90° (medium), or no
printed labels with hover/tap only (dense). Hovering or keyboard-focusing a peak
floats its name above it; on touch the first tap shows the name and a second tap
removes the peak. A peak that was just added shimmers once. The chart backdrop has
a soft horizon glow and a quiet texture.

### Colour schemes revised for contrast (October 2026)

Every theme was re-solved numerically under a "legible if printed or saved as a PDF"
standard: main text ≥ 11.5:1, secondary ≥ 9:1, muted ≥ 7:1, links ≥ 7:1, control
borders ≥ 3:1. The accent has two tokens: `--dirt` as a fill (white text on it ≥ 6:1)
and `--link` as text and borders. Closed park rows are dimmed only slightly and get a
dashed border, a cue that survives grayscale. A built-in print palette prints every
theme on white; there is deliberately no print button. Audit result: zero text below
4.5:1 on any theme and body text ≥ 7:1; the only items under 7:1 are the white-on-fill
pills (6:1).

### Two-layer page texture (October 2026)

The page has two faded texture layers from the PMR texture catalogue, designed in the
texture studio: `crowe-1884-14685` (US Design Patent 14,685, Eugene A. Crowe, 1884; the
patent has long expired) at 136px fading left to right, and `us-d268339` (US Design
Patent 268,339) at 64px fading right to left, each inked in the current theme's
accent. Both are hidden in print. At fully inked pixels the texture lowers muted text to
about 5.9–6.9:1; main text stays above 10:1. The credit lines in the footer are
required.

### Park City Mountain added (December 2026)

Lift-served downhill riding without a formal bike park. Bike haul (Crescent Express, Red Pine
Gondola), the e-bike ban, the 3 in. tire limit and the downhill-directional trails are from the
resort's 2025 summer trail map, the latest it publishes. June 13, 2026 bike haul opening: Vail
Resorts and KPCW (via search). Crescent Express vertical (1,743 ft): third-party lift listings
(Wikipedia, skiresort.info). No lift-served trail mileage is published, so the card shows none.

### California and Nevada audit (December 2026)

China Peak is closed for good (2026 was its last season) and Dodge Ridge did not open in 2026, so
both rows are marked closed. Mountain High paused biking for 2026 and says it aims to return, so it
stays open with a "2026 Season: Closed" line. Snow Summit, Snow Valley, Mammoth, Northstar and
Woodward Tahoe got mileage, lift, season or e-bike fixes from the resorts and 2026 news coverage.
Lee Canyon's vertical went from 1,000+ ft to ~710 ft (Trailforks); the higher figure is the whole
ski area's. All of it was read through web search results, not the pages themselves.

Dodge Ridge: the 1,600 ft vertical and 8,200 ft peak were removed. They look like ski-area figures:
older resort and trail-listing pages put the top of the bike lift (Chair 3) near 7,400 ft, well below
an 8,200 ft peak, and no bike-park vertical is published. A gap is better than a wrong number, so the
card shows none, and the park stays out of the vertical ranking and the Mountain tab until a real
figure turns up.

Looked at and not added: Heavenly (its gondola started taking bikes in August 2026, but the riding
connects to public trails rather than a downhill park) and Mt. Shasta Ski Park (lift-served biking is
listed on Trailforks; no confirmed 2026 lift operation).

### Brighton vertical drop added (October 2026)

Brighton (UT) now shows a Vertical Drop of 2,494 ft, sourced from Pinkbike's DH Bike Parks Guide, so it joins the Stats and Mountain views. The note flags that this exceeds the resort's 1,745 ft winter ski vertical. Excluded-from-rankings count: 5 → 4.

*(Superseded December 2026: 2,494 ft matched Solitude's whole-mountain ski vertical, so Brighton now shows
~1,200 ft, the rise of the Crest 6 lift from a third-party listing. Solitude changed from 2,494 ft to ~650 ft,
the rise of its bike-haul lift.)*

---

### Footer wording unified with the Canada guide (October 2026)

Both guides now share the same footer: Last update: October 2026; base list from Two
Wheeled Wanderer (Becky Timbers); Loam Pass note; verify-with-the-park note; the
approximate-figures and scope sentence ("Inclusion requires chairlift or gondola access
for bikes; shuttle-only parks excluded"); sources; texture credit.

### Road-trip mode on the Map tab (November 2026)

**Plan a road trip** (above the map) turns the map into a sketch pad for one stroke,
with a finger or a mouse. Let go and the line snaps to real highways. The page then shows:

- the snapped route (solid line) over your sketch (dashed), with a shaded corridor;
- every park inside that corridor as a numbered square, numbered in the order you reach it;
- a list below the map: road miles for the trip, the main highways ("via I-94 → I-80 →
  I-90"), and for each park the trip mile where you reach it and how far it sits off the route;
- "Parks within" 10 / 25 / 50 / 100 / 150 mi, or Auto (about 4% of the trip, 25–100 mi);
- tick "Stop" on up to 9 parks, then **Open in Google Maps** for turn-by-turn directions
  (a plain link, no API key).

**How the snapping works.** The file now carries its own highway network, `US_ROADS`:
interstates, other expressways and US routes from Natural Earth's public-domain 1:10m
roads. That's about 263,000 km of road, rounded and simplified to ~144 KB. Snapping is
a shortest-path search where each road's length is inflated the further it strays from
your sketch, and US routes cost 20% more than interstates. The route keeps the shape
you drew but runs on roads people actually drive. As with the state boundaries, nothing
is fetched from any server, so there is no routing service to pay for or lose.
`tools/build-road-network.py` rebuilds the data, and its defaults reproduce the
shipped string exactly.

**Limits, stated on the page.** Road miles come from a simplified map, so they are
roughly ±10%. "Off route" is straight-line distance, not drive time. Routes never cross
into Canada (Detroit → Buffalo goes around Lake Erie). Only US parks are listed. Drawing
needs a pointer (finger, mouse or pen); there is no keyboard-only way to draw a route yet.

**Colour.** The route uses `--warn` on a `--sky` casing (≥ 8:1 on every surface in all four
themes and print). Pin numbers are ≥ 8:1, and all list text is ≥ 7:1. Theme 142's sketch line
is violet (`--loam`) instead of white: its cyan route and a white sketch fall to OKLab ΔE 6.2
under protanopia, and violet holds ΔE ≥ 22 in every colour-vision type. Normal map pins are
hidden in trip mode (Clear brings them back), so the route colour never sits next to them.

**Engine update (same week).** Start and finish now attach to the nearest point *along* a
road rather than the nearest junction. Junctions on long rural stretches can be 70+ km apart,
so trips used to begin or end well away from where you drew. A line drawn back to its start
is treated as a loop (split at its farthest point and routed out and back). The engine is now
shared byte-for-byte with the Canada guide, which got road-trip mode next.

**Review fixes (November 2026).** A hands-on review of both guides led to these changes:
- Alaska's state highways were added, so Alyeska and Hilltop are reachable.
- A sharp corner in a drawing is now a must-visit point. Previously a drawn detour could be cut short when no road followed the drawn leg.
- Clear messages now explain lines drawn over water, lines that end across the border (with a link to the Canada guide), places with no road link inside the US, and lines that are too short. The minimum is now 20 km of distance, not 40 screen pixels, so regional trips work once you zoom in.
- Park dots stay visible while you draw.
- Numbered pins that would overlap merge into one "4–8" badge. It splits when you zoom in or click it, and clicking a park's name zooms until its own pin shows.
- Start/Finish labels sit beside the route ends, under the pins and inside the map.
- On phones the controls fit on one row.
- Changing the distance no longer wipes the on-screen instructions.

**Add to my trip (November 2026).** After you draw a route, every other park stays on the map
as a dot. Tap a dot (or tick "Stop" on a listed park) and the route is re-planned through that
park, and it becomes a Google Maps stop. Remove it from its pin, or untick it, and the route goes back.

**Cross-border trips (November 2026).** Road trips now cross into Canada where the highways do
(Seattle → Whistler, Detroit → Ontario, Calgary ↔ Montana, Montréal ↔ Vermont, the Alaska
Highway). Canadian parks along a route are listed and pinned, tagged "Canada" and linked to the
Canada guide, and can be added to the trip like any other. Both guides share one US + Canada
road network and carry a snapshot of each other's parks, refreshed by
`tools/sync-other-parks.js`. A drawn loop is now followed all the way round: any stretch of the
line the route would otherwise cut across becomes a place to visit. The US map also shows
Canada's outline behind the states.

**Park access roads (November 2026).** Natural Earth has the highways but not the last stretch
of road up to many resorts. CO-135 from Gunnison to Crested Butte isn't in it at all, and
neither is US-26 over Mt. Hood, so 47 parks in the two guides sat 15–50 km from any road a trip
could use, and a trip could not end at them. `tools/fetch-park-access.py` now asks the public
OSRM router (OpenStreetMap roads) once for the real drive from each of those parks to the
nearest highway, up to three roads out in different directions (Mt. Hood: Portland, Hood
River, central Oregon), and saves 51 roads to `tools/park-access.geojson`, which
`tools/build-road-network.py` adds to `NA_ROADS`. That's +2.5 KB, still baked into the file
with nothing fetched when the page loads. Every park is now within 14 km of a routable road.
Credit in the footer: © OpenStreetMap contributors (ODbL).

**Open idea: a separate Routes tab.** Road-trip mode lives inside the Map tab for now
(Jon's call, November 2026). A dedicated fourth tab stays on the table, e.g. once the
feature grows (city dropdowns for keyboard users, a share link, Canada routes). The move is
mostly cut-and-paste: the snapping engine (`rt*`) knows nothing about the page, and the UI
(`trip*`) only touches `#tripDrawBtn`, `#tripCorr`, `#tripClearBtn`, `#tripHint` and
`#tripResults`. The one real decision is the map. Either the Routes tab gets its own Leaflet
map (simplest, but a second copy of the state layer in memory), or the existing `#usMap`
moves between panels when the tab switches.

---

### Loam Pass flags checked against loampass.com (December 2026)

Compared every row against the destination list on loampass.com (81 destinations
in all, read Dec 3, 2026; the site is selling the 2027 pass and says the 2026 pass
is no longer available). 27 &rarr; 41 parks flagged.

- **Added (16):** Sunrise (AZ, listed as Sunrise Peak Resort), Granby Ranch,
  Powderhorn, Brighton, Powder Ridge, Sugarloaf, Saddleback, Greek Peak, Bolton
  Valley, Bryce, Massanutten, Whitefish, Timberline, Brundage, Grand Targhee,
  Silver Mountain.
- **Removed (2):** Dodge Ridge (no longer listed; its old Loam page returns 404)
  and Marquette Mountain (no longer listed; the row stays closed for 2026).
- **Lift-served Loam destinations that were missing:** Taos Ski Valley and Granite
  Gorge, now added (see the next entry).
- **Out of scope (shuttle or pedal access, no lift):** Kissing Bridge, Luise&ntilde;o,
  Vailocity, Shepherd Mountain, Howler, WildSide, Windrock, Legacy, Kingdom Trails
  and the shuttle companies.

Only the Loam flag and tag changed; no stats, notes or park counts. Footer
"Last update" moved to December 2026.

Source: loampass.com/Destinations and the per-resort pages under
loampass.com/Destination/.

### Taos Ski Valley (NM) and Granite Gorge (NH) added (December 2026)

Both are lift-served Loam Pass destinations that weren't in the guide.

- **Granite Gorge Bike Park, Keene NH:** open, New (reopened 2022), Loam. 525 ft,
  8 trails, ~2 miles, Sat&ndash;Sun May&ndash;Oct. The resort confirms lift access ("if
  the park is open, the lift is running") and has no on-site rentals.
- **Taos Ski Valley Bike Park, NM:** open, Loam. 1,992 ft, 12 trails, ~11 miles,
  June&ndash;Sept. (First added as closed: the resort's biking page says "The Bike
  Park is closed for the Summer 26 season", but that means the 2026 season has
  ended, not that it didn't run. Corrected by Jon, Dec 2026.)

Coordinates from OpenStreetMap (Nominatim). Vertical, trail count and miles are
Loam Pass's figures; Trailforks blocked automated access, so they aren't
cross-checked there. State counts: New Hampshire 5 &rarr; 6, New Mexico 2 &rarr; 3.
Total: 97 &rarr; 99 parks.

Markup fix (Dec 2026): when these two rows were first inserted, the parks just
above them (Cranmore, Pajarito) lost their closing `</div>`, which ended up inside
the new row's header. The page still rendered, but the rows were nested wrongly.
Repaired; every state section now has matching open/close tags and all 99 rows parse
as separate rows.

Access roads: both parks were 17&ndash;20 km from the road-trip network, so
`tools/fetch-park-access.py` added three OpenStreetMap roads (Granite Gorge: NH-9
and NH-12; Taos: NM-150) and `NA_ROADS` was rebuilt in both guides (54 access
roads, ~177 KB). NM-68 (Espa&ntilde;ola&ndash;Taos) was missing from Natural Earth, so trips from
Albuquerque or Santa Fe to Taos or Angel Fire detoured via I-25 and Cimarron
Canyon (~520 km). Fixed by adding NM-68 as a 55th access road (OpenStreetMap via
OSRM, 76.8 km from Taos to the network near Espa&ntilde;ola): Albuquerque &rarr; Taos
is now 239 km, &rarr; Angel Fire 240 km, Santa Fe &rarr; Taos 137 km.

Sources: granitegorge.com/bike-park/, skitaos.com/biking,
loampass.com/Destination/GraniteGorge, loampass.com/Destination/TaosSkiValley.

### Link previews, map-pin lookup and a link to the Canada guide (December 2026)

- **Link previews.** The page now has a description, a canonical link to
  postmillenniumrenaissance.com/parks-us/, and Open Graph / Twitter tags, so a shared
  github.io link shows a title, a line of text and the PMR icon instead of a bare URL.
  The favicon tags were also missing from this page (the files were in the repo); they are
  now linked with relative paths, as in the Canada guide.
- **Map pins survive a status rename.** `COORDS` is now keyed by the park's name without any
  trailing bracketed note, and `coordsFor()` strips that note before looking it up. Before,
  renaming "Bluewood Bike Park (Under Construction)" to "Bluewood Bike Park" when it opens
  would have dropped it from the map and road trips with no warning. A row with no entry now
  logs a console warning naming the park. Keys changed: Bluewood, Deer Mountain Village,
  Trails at Mena.
- **Link to the Canada guide** in the footer, to its PMR site page.
- Current-state table above refreshed (counts, file size).

### Mountain tab: Spike map and Summit crown (December 2026)

- **Spike map zoom.** Zoom with a pinch, the + and − buttons or Ctrl + scroll; once zoomed, drag to move around. Zoomed in, the spikes keep their size and spread apart, so a crowded cluster can be told apart. The same zoom code runs in all four guides.
- **Spike map is now the default Mountain view.** A tilted map of the country with a
  spike rising from each park; spike height is the park's vertical drop, coloured by
  region. Frame buttons switch between Lower 48 (default), The West, The East and
  Alaska, and a Tilt slider changes the angle. Tap a spike to see the park, then
  "Open park in the list" jumps to its row.
- **Summit crown** (Style setting): a ring of peaks, one per park, grouped by region
  west to east (Alaska, Pacific Coast, Mountain West, Midwest, South, Northeast), or
  sorted tallest first. Tap a peak to show its park in the middle.
- **Classic** keeps the original pick-your-parks skyline exactly as it was.
- Both new views show the 95 of 99 parks that publish a vertical drop (a + marks a
  published minimum), all on one scale, and they follow the search box and filter
  buttons. The style choice is remembered on the device.
- Built from the Europe guide's version; the same code block runs in the Canada and New
  Zealand guides (see `CLAUDE.md`).

### Mountain tab: Ridgeline, Region columns and Region mosaic (December 2026)

- Three more styles, brought over from the Europe guide and moved into the shared block,
  so all four guides have them. The three Style buttons became an icon grid.
- Alaska sits in its own strip on the Ridgeline; on one scale it left half the chart empty.
- The same release measured the new text in all four themes; the selected button was
  too faint in two of them and was fixed.

### "Other bike parks:" flag row and a shared-code check (December 2026)

- **Flag row.** "Riding north of the border?" is replaced by "Other bike parks:" with
  Canada, Europe and New Zealand flags, each linking to that guide's PMR page. The same
  row is in all four guides (each hides its own flag). The flags are drawn inline, so
  they show on Windows, where the old emoji flag showed as two letters.
- **Drift check.** `tools/check-shared.py` compares the blocks the four guides share
  (Mountain tab, Classic chart, flag row) and reports any copy that drifted. The New
  Zealand and Europe Mountain code had drifted and was brought back in line. See
  "Sister guides" above.

### Funiculars named in the inclusion rule (December 2026)

- **"What counts?"** The footer now reads "Inclusion requires chairlift, gondola or
  funicular access for bikes, with dedicated downhill trails to ride back down;
  shuttle-only parks excluded." Funiculars already counted in practice (Johnstown's
  Inclined Plane Trails); the rule now says so. The same wording is in the Canada guide
  (in French too), and the New Zealand and Europe guides say the same above their maps.
  No park was left out of this guide because its lift is a funicular, so the park list is
  unchanged.

### State flags on the park cards (December 2026)

- Each park card now shows its state's flag in the bottom-right corner, next to the
  website and Map links, 36 px tall to match the country badges in the Europe guide.
- Picking a park in the Mountain tab's Region mosaic shows the same flag on the card under
  the chart. The shared Mountain code offers the hook (`MV.emblem`); each guide decides what
  to put there.
- The mosaic's by-state views hang off a second hook, `MV.views` (a style can offer several
  drawings behind a switch). The three drawings are this guide's own, just above `var MV`.
  On a phone the thinnest segments in Bars are narrow to tap; State and Nested are easier.
- The flags are the current official ones from Wikimedia Commons ("Flag of <State>.svg";
  Minnesota and Utah show their 2024 flags), shrunk to 96 px tall WebP images and stored
  inside the page in `STATE_FLAGS` (just after `ALL_STATES`), one per state,
  so the page still makes no outside requests. They add about 75 KB.
- Many state flags are a seal on a blue field. At card size they read as "blue flag with a
  seal" and look alike: Idaho, Maine, Michigan, New Hampshire, New York, North Dakota,
  Pennsylvania, Vermont and Virginia. The state name is in each flag's tooltip and in the
  section heading above the cards.
- A park in a state with no flag entry simply shows no flag; add the state to
  `STATE_FLAGS` when the first park there is added.

### Deer Valley trail miles corrected (December 2026)

Trail Miles 70 &rarr; "Nearly 60 miles", the figure on the resort's own mountain biking page
(read Dec 24, 2026). No other Deer Valley figure changed.

Source: deervalley.com/things-to-do/activities/mountain-biking

### Size figures checked on every park (December 2026)

Vertical drop, trail miles and peak elevation were compared with each resort's own pages, then with lift
heights and independent listings where the resort publishes nothing. 20 parks changed (below), 57 held on
at least one figure with nothing against them, and 18 could not be confirmed and were left as they were.
The rule for vertical is unchanged: how far the lift-served trails descend, not the ski area's figure.
Stevens Pass, Cranmore, Boyne Mountain and Snoqualmie were too high under that rule.

| Park | Change | Source |
|---|---|---|
| Sunrise Bike Park | drop 1,325 ft &rarr; 1,500 ft; elevation Starts at 11,100 ft &rarr; Starts at 10,700 ft | sunrise.ski scenic lift page: base 9,200 ft, top 10,700 ft |
| Mammoth Mountain Bike Park | drop 3,100 ft &rarr; 3,000 ft | Resort bike page: 3,000 vertical feet, top of the gondola to the Village |
| Snow Valley Bike Park | drop 1,041 ft &rarr; ~840 ft | Resort trail stats: highest start 7,576 ft, lowest finish 6,740 ft |
| Mountain High Bike Park | miles 2 mi &rarr; ~7 miles | Resort page trail lengths: 2.4 + 0.22 + 3.2 + 1 + 0.5 miles |
| Beaver Creek Bike Park | miles 46 miles XC &rarr; 50 miles (mostly multi-use) | Vail Resorts summer tip sheet: 50 miles of mountain biking |
| Schweitzer Mountain Bike Park | drop 1,548 ft &rarr; 1,700 ft | Resort bike page: trails descend 1,700 ft to the Village |
| Brundage Mountain Bike Park | drop 1,555 ft &rarr; 1,800 ft; miles 26 miles &rarr; 30+ miles | Resort bike page: 1,800 ft total bike park vertical, 30+ miles |
| Mt. Abram Bike Park | drop 415 ft &rarr; 1,037 ft; miles 19 miles &rarr; 8.5 miles | Singletracks: 1,000 ft, 8.5 miles; Wikipedia: Way Back Machine lift 1,037 ft |
| Marquette Mountain Bike Park | drop 650 ft &rarr; 540 ft | Resort summer stats page: vertical drop 540 ft |
| Boyne Mountain Bike Park | drop ~500 ft &rarr; 438 ft | Resort stats page: Mountain Express 438 ft; its bike page names that lift |
| Loon Mountain Bike Park | miles 11 miles &rarr; 15+ miles | Resort bike page: 15+ miles, 1,000 vertical feet |
| Cranmore Bike Park | drop ~1,200 ft &rarr; ~545 ft | New England Ski History: South Quad 545 ft; Conway Daily Sun 2019: park runs on the South Quad, 500-600 ft |
| HoliMont Bike Park | miles 10 miles &rarr; 14+ miles | Resort bike page: more than 14 miles |
| Sugar Mountain Bike Park | drop 1,131 ft &rarr; 1,200 ft | Resort bike lift page: up 1,200 ft to the 5,300 ft peak |
| Woodward Park City | drop 728 ft &rarr; ~350 ft | skiresort.com: Hot Laps rises 106 m (348 ft) |
| Burke Mountain Bike Park | miles 21 mi + Kingdom Trails &rarr; 25 miles + Kingdom Trails | VermontBiz 2026 season notice: 24 trails across 25 miles. VERTICAL NEEDS JON'S CALL: 2,115 ft is from the summit; the bike chairlift (Sherburne Express) rises 563 ft |
| Massanutten Bike Park | elevation 3,281 ft &rarr; 2,922 ft | DCSki: summit 2,922 ft |
| Stevens Pass Bike Park | drop ~1,800 ft &rarr; ~1,000 ft | skiresort.com: Hogsback Express rises 307 m (1,007 ft); 1,800 ft is the ski figure |
| Summit Bike Park — Snoqualmie Pass | drop 1,447 ft &rarr; 1,000 ft; miles 10 miles (11 trails) &rarr; 11+ miles (14+ trails) | Resort: 1,000 ft of vertical; over 11 miles, 14+ trails; Silver Fir lift 313 m (1,027 ft) |
| Grand Targhee Bike Park | miles 17 miles lift-served &rarr; 18 miles lift-served | Resort summer stats: 15.2 + 2.8 downhill miles |

### Vertical drop is the one size metric (December 2026)

Jon's decision, December 24, 2026: 96 of 100 parks have a vertical drop and only 40 have a peak elevation,
so readers see vertical drop only, and peak elevation is tracked here instead.

- **Vertical Drop is what the bike lifts reach, even when the resort advertises more.** The card's note
  gives the advertised figure where it differs.
- **Peak elevation is not shown on the page.** The "Peak Elevation" card line, the Stats tab's Peak sort,
  its coverage line and the "peak" subtitles were removed. Don't add them back; add new figures to the
  table below.
- **"Trails Start At" stays on two cards** (Sunrise and Angel Fire). It tells riders how high they start and
  isn't a size figure. Numbers inside card notes were also left alone.

#### Peak elevation record

40 parks. "Bike high point" is the highest place the bike lift or trails reach, where known. Blank means it
was never looked up, not that it equals the summit. "Section 12" means Wikipedia comparison tables, the
resort's Wikipedia page or the resort's site; which one was not recorded per park.

| Park | Summit | Bike high point | Source |
|---|---|---|---|
| Angel Fire Bike Park | 10,677 ft | 10,677 ft | On the card since the first version; original source not recorded |
| Beaver Creek Bike Park | 11,440 ft |  | Section 12 |
| Bolton Valley Bike Park | 3,150 ft |  | Section 12 |
| Breckenridge Bike Park | 12,998 ft | 11,059 ft | Section 15: breckenridge.com. Bike high point: Vista Haus, top of the Colorado SuperChair |
| Brian Head Bike Park | 11,307 ft |  | Wikipedia page for the resort, rechecked December 2026: 11,307 ft is Brian Head Peak; the ski lifts top out at 10,920 ft |
| Brighton Bike Park | 10,750 ft |  | Section 12 |
| Burke Mountain Bike Park | 3,267 ft |  | Section 12 |
| China Peak Bike Park | 8,709 ft |  | Section 12 |
| Copper Mountain Bike Park | 12,441 ft |  | Section 12 |
| Crested Butte Bike Park | 12,162 ft |  | Section 12 |
| Deer Valley Bike Park | 9,570 ft | ~9,400 ft | Section 12. Bike high point: skiresort.com lift tops (2,865 m) |
| Granby Ranch Bike Park | 9,202 ft |  | Section 12 |
| Grand Targhee Bike Park | 9,862 ft |  | Section 12 |
| Keystone Bike Park | 12,408 ft | 11,640 ft | Wikipedia page for the resort, rechecked December 2026. Bike high point: Dercum summit, September 2026 audit |
| Killington Bike Park | 4,241 ft |  | Section 12 |
| Loon Mountain Bike Park | 3,065 ft |  | Section 12 |
| Mammoth Mountain Bike Park | 11,053 ft |  | Section 12 |
| Massanutten Bike Park | 2,922 ft |  | DCSki, December 2026; also Wikipedia |
| Mount Sunapee Bike Park | 2,743 ft | ~1,660 ft | Section 12. Bike high point: South Peak lift top (SnowBrains) |
| Mountain High Bike Park | 8,200 ft | 7,892 ft | Wikipedia page for the resort, rechecked December 2026 (East Resort). Bike high point: Trailforks highest trailhead, confirmed by Jon; this is the figure the card showed |
| Mt. Snow Bike Park | 3,600 ft |  | Section 12 |
| Northstar Bike Park | 8,610 ft |  | Section 12 |
| Plattekill Bike Park | 3,500 ft |  | Section 12 |
| Powderhorn Bike Park | 9,850 ft |  | Section 12 |
| Purgatory Bike Park | 10,822 ft |  | Section 12 |
| Snow Basin Bike Park | 9,350 ft |  | Section 12 |
| Snow Summit Bike Park | 8,174 ft |  | Wikipedia page for the resort, rechecked December 2026 |
| Snowmass Bike Park | 12,510 ft |  | Section 12 |
| Solitude Mountain Bike Park | 10,488 ft |  | Section 12 |
| Steamboat Bike Park | 10,568 ft |  | Section 12 |
| Stratton Mountain Bike Park | 3,940 ft |  | Section 12 |
| Summit Bike Park — Snoqualmie Pass | 5,420 ft (Alpental) | 4,093 ft | Wikipedia page for the resort, rechecked December 2026. Alpental is a separate mountain across the pass. Bike high point: highest trailhead, confirmed by Jon; this is the figure the card showed |
| Sundance Bike Park | 8,250 ft |  | Section 12 |
| Sunrise Bike Park | 11,100 ft | 10,700 ft | Wikipedia page for the resort, rechecked December 2026 (its trail section says 11,000 ft for Apache Peak). Bike high point: sunrise.ski scenic lift page |
| Telluride Bike Park | 13,150 ft |  | Section 12 |
| Trestle Bike Park | 12,060 ft | 10,810 ft | Wikipedia page for the resort, rechecked December 2026 (Winter Park). Bike high point: September 2026 audit, the zone the bike lift serves |
| Vail Bike Park | 11,570 ft |  | Section 12 |
| Waterville Valley Bike Park | 4,004 ft |  | Section 12 |
| Windham Mountain Bike Park | 3,100 ft |  | Section 12 |
| Woodward Bike Park Tahoe | 7,700 ft |  | Section 12 |

#### Drops settled the same day

| Park | Change | Source |
|---|---|---|
| Deer Valley Bike Park | drop 3,000 ft &rarr; ~2,200 ft | skiresort.com: Silver Lake, Sterling and Homestake lifts span 2,195 to 2,865 m; the resort advertises up to 3,000 ft |
| Burke Mountain Bike Park | drop 2,115 ft &rarr; 563 ft | newenglandskihistory.com: Sherburne Express rises 563 ft. The resort's 2,115 ft is from the summit, reached by weekend shuttle van or the toll road (skiburke.com/bike-park) |
| Saddleback Bike Park | drop added: 346 ft | newenglandskihistory.com: South Branch Quad rises 346 ft, the only bike chairlift. The resort page gives both 1,000 and 1,800 ft |

## How the data flows

The state/park list in the HTML (`<div class="state-section" data-state="...">`)
remains the single source of truth, exactly as before. On page load, a small
script (`buildParks()`) reads that markup once and builds an in-memory `PARKS`
array — the Map, Stats, and Mountain views all read from that array, not from
a separate dataset. **Practically: add or edit a park in the existing
state-section markup, and it automatically appears (or updates) in the pie
chart, the map, stats, and mountain views** — nothing else needs touching,
*except* for the one thing markup can't supply: coordinates (see below).

---

### All 100 cards rewritten (December 2026)

Every card note was rewritten to "How park cards are written" and its facts re-sourced; see
`sources/`. Size figures that moved: Taos 1,992 to ~1,220 ft, Sundance 2,147 to ~1,290 ft,
Mountain Creek 1,040 to 846 ft, Waterville Valley 858 to 584 ft, Spirit Mountain 678 to 562 ft,
Pine Mountain ~500 to ~362 ft, Chestnut 475 to 403 ft, Bryce ~500 to ~440 ft, Plattekill 1,100
to ~1,056 ft. Most use the rise of the lift that carries bikes, because the old figure was the
ski hill's. Dodge Ridge gained a drop (~795 ft). Mt. Hood Skibowl, Powder Mountain and
Plattekill were marked Closed. Still unconfirmed: the drops at Woodward Tahoe, Giants Ridge and
Detroit Mountain.

### Kelly Canyon restored as Closed (December 2026)

Kelly Canyon Bike Park (Ririe, ID) is back on the guide, marked Closed, under the rule that closed parks
stay on record. Ski Idaho's yearly summer releases date the closure: a bike season planned for 2022, the
resort shut for the summers of 2023 and 2024, and no lift-served biking in 2026. Idaho 6 &rarr; 7 parks,
total 100 &rarr; 101.

### Closed parks and the 2027 season (December 2026)

Jon's decision, December 29, 2026: closed parks stay in the drop ranking, the averages and the park
total for now. The closed cards say "2027 Season: May stay closed, stay tuned", except China Peak,
whose owner has closed it for good. **Recheck every closed and paused park in early May 2027**, once
resorts have announced their summer plans, then update or remove that line and settle the ranking.

### 13 cards rewritten after the voice review (December 31, 2026)

Boyne Mountain, Hatley Pointe, Powder Ridge, Marquette, Mt. Bachelor, Jackson Hole, Trestle, Vail,
Woodward Tahoe, Breckenridge, Snow King, Pine Mountain and Mt. Hood Skibowl were reworded to sound like
the author. Breckenridge's opinion lines and Trestle's opening line are unchanged. New sources are in
`sources/`. Three corrections: Jackson Hole's "21 trails" now sits under "Trails", not "Trail Miles"; its
Teton Pass sentence no longer dates the agreement to 2004; and Trestle's drop-down gives the Colorado
Freeride Festival as 2012 to 2017 instead of saying it still runs. No vertical drop, status or pin changed.

## Known data issues — please review

### Coordinates are estimates, not sourced
Your original file had no latitude/longitude anywhere, so a `COORDS` lookup
table (keyed by exact park name) was built from general knowledge of each
resort's location — resort base area where known, town center otherwise.
All 99 parks in the current list have a coordinate and pin successfully, but
these are **approximate, not surveyed**. Worth a spot-check on the more
obscure ones:

- Frostfire Park (Walhalla, ND)
- Deer Mountain Village Bike Park (Under Development) (Lead, SD)
- Trails at Mena (Under Construction) (Mena, AR)
- Farside Bike Park @ Chestnut Mountain (Galena, IL)
- Discovery Bike Park (Phillipsburg, MT)

If a park's name changes in the markup, its `COORDS` key must be updated to
match exactly, or it'll silently lose its pin (it'll still show up correctly
everywhere else — pie chart, filters, stats if it has a vertical). A missing
match doesn't break anything; the park is simply not one of the pins shown
on the map.

### Vertical-drop figures that were wrong are now fixed
Mountain High (968 ft) and Dodge Ridge (1,600 ft) previously fell back to summit
elevations and topped the Stats ranking; both now carry a real "Vertical Drop" stat.

### Parks excluded from Stats/Mountain (correctly)
These publish no vertical-drop figure that reads as a single run's drop, and are
deliberately left out of the ranked views rather than having a number invented for
them. This is disclosed on-page ("X of 99 parks ranked · N publish no vertical drop and
are left out rather than guessed at"):

- Deer Mountain Village Bike Park (Under Development) (SD) — "Coming 2027"
- Bluewood Bike Park (Under Construction) (WA)
- Snow King Mountain (WY) — explicitly "NO lift bike access currently"

Brighton Bike Park (UT) was in this list until October 2026. Since December 2026 it carries
~1,200 ft, the rise of the Crest 6 lift from a third-party listing, and the card says so.

If any of these get a real vertical drop added later, they will automatically join the
ranked views.

---

## File structure (for reference)

```
index.html
├── <style>
│   ├── Leaflet + MarkerCluster CSS (inlined, ~16KB)
│   └── existing theme system + new CSS (centering, credit-row + shared flag row,
│       tabs, map, stats, mountain, park-links-row/map link, reset button,
│       note, section head)
├── <header> — wrapped in .wrap for centering; credit-row holds the
│              shared "Other bike parks:" flag row; otherwise unchanged
├── legend, pie bar/panel — wrapped in .wrap
├── filter bar — reset button added
├── view-section — Map / Stats / Mountain tabs + no-parks note
├── <main> — section heading + existing state-section park list
│             (untouched structure — still the data source)
└── <script>
    ├── Leaflet + MarkerCluster JS (inlined, ~180KB)
    └── existing accordion/filter/theme/pie code, followed by:
        COORDS table, ALL_STATES list, buildParks(), MAP_ICON_SVG +
        injectMapLinks() (per-card Map link), jumpToState/Park/MapFor,
        toggleView, map init, stats render, mountain render (incl.
        addFiveMtn), renderNoParkNote, resetAll, pie-click handlers
```

File size: ~925 KB (it was 162KB before the map was added — the increase is the
inlined Leaflet + MarkerCluster libraries, which keep the map single-file and
dependency-free, plus the baked-in US state-boundary data, the two texture masks and the
US + Canada road network).

Later additions to the file: `US_STATES_GEO` (state polygons, replacing the raster tile
map), the shared `renderPeakChart` block, the `.texture` / `.texture-2` layers and their
two inlined masks, the solved theme tokens, and the `PRINT / SAVE-AS-PDF PALETTE`
`@media print` block.

---

## Testing performed

*The notes below describe the original build. Since then, each round of changes has
been checked in a real browser: every theme loaded and every visible text node
measured for contrast, the Mountain tab's hover/tap/keyboard behaviour exercised at
several park counts, and print emulation checked for the white palette.*

The built file was executed in a real DOM (jsdom) to check for runtime
errors, and to verify: all parks parse into the `PARKS` array; every park has
a coordinate; Stats/Mountain correctly exclude parks with no vertical;
sorting works in both directions; the pie-click jump lands on the correct
state section; Reset actually clears filters/search/selection; the credit
row shows both cards with the Canada card stripped to just its link text;
Add Five appends without duplicating and respects the 8-park cap; every
mapped park's card got a working Map link using the specified icon, which
switches tabs and opens that park's popup; and the header still has no
mountain graphic behind it. 61 automated checks were run — 59 passed; the 2
failures are the pre-existing Mountain High / Dodge Ridge vertical-drop data
issue documented above, not bugs introduced by this round of changes.

## Icons

When the guide needs a new icon, look in these sets first, in this order, so new icons match the line style of the ones already here (24 px grid, 2 px stroke, round ends, `currentColor`):

- **Lucide** (lucide.dev, ISC License): the first choice; most of this guide's icons come from it.
- **Tabler Icons** (tabler.io/icons, MIT License): when Lucide has nothing suitable. The Europe guide's Eiffel Tower mark is Tabler's `building-eiffel-tower`.
- **Google Material Symbols** (fonts.google.com/icons, Apache License 2.0): when neither has it. Pick the Outlined style at a weight close to the 2 px stroke.

Paste the icon into the file as inline SVG (nothing loaded from the network) and keep a one-line comment naming the set, the icon and its license.

## License

© 2026 Post Millennium Renaissance. All rights reserved. Patent documents and third-party images are not covered.

Earlier copies: versions of this repository published before this notice were offered under the PolyForm Noncommercial License 1.0.0. Copies already obtained under that license keep the rights it gave them. See [LICENSE](LICENSE).

Facts, figures and quotations taken from third-party studies and sources remain the property of their authors. This notice covers only this project's own code, selection and arrangement of material, and original text. Third-party components keep their own licenses.
