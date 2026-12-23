# LIFT ACCESS: the bike park property game

An original property board game. 40 spaces and three editions:

| Edition | Files |
|---|---|
| National (one state per park space: 26 states and B.C.) | `lift-access-board-*` |
| West (western states, plus Whistler) | `lift-access-west-board-*` |
| East (eastern states, Mont-Sainte-Anne, and Farside in Illinois on the Free Parking corner) | `lift-access-east-board-*` |

Each comes as `-20x20in.pdf` (send to a print shop: vector, no bleed), `-6000px.png` (300 dpi)
and `.svg` (editable master). Rebuild all of them with `node board-game/build.js`.

Park choices are in the `EDITIONS` list at the top of `build.js`; prices are in `COLORS`. Vertical drops, map
positions and state park counts are read from the guide's `index.html`, so they aren't typed twice.

Every board has 22 park properties. East adds Farside on a corner. National adds Alyeska on a
corner and a real park on each of the four lift lines. Peak heights share one scale per board, set
by that board's tallest park. A park with no published vertical drop shows none.

National colors are regions, and no two park spaces share a state. Deer Mountain Village (South
Dakota) is not open yet. In West and East, colors are states, ordered by open parks per state
(green most, then yellow, red, orange, pink, light blue, brown), and ties go to more vertical.
East mixes Mid-Atlantic states in one color. Snow King is not counted: its lifts don't carry bikes.

Fonts in `fonts/` are under the SIL
Open Font License. Resort names belong to their owners: ask them before selling copies.

(c) 2026 Post Millennium Renaissance. PolyForm Noncommercial 1.0.0 (see `../LICENSE`).
