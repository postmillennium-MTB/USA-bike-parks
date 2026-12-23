# LIFT ACCESS: the bike park property game

An original property board game. 40 spaces, 22 bike parks.

| File | Use |
|---|---|
| `lift-access-board-20x20in.pdf` | Send this to a print shop (vector, 20 x 20 in, no bleed) |
| `lift-access-board-6000px.png` | 300 dpi image for previews or photo-style printing |
| `lift-access-board.svg` | Editable vector master |
| `build.js` | Rebuilds all three: `node board-game/build.js` |

Park choices and prices are in the `SPACES` list at the top of `build.js`. Vertical drops, map
positions and state park counts are read from the guide's `index.html`, so they aren't typed twice.

Color order follows the number of open parks per state: green (most), then yellow, red, orange,
pink, light blue, brown. Dark blue is Whistler and Mammoth. Fonts in `fonts/` are under the SIL
Open Font License. Resort names belong to their owners: ask them before selling copies.

(c) 2026 Post Millennium Renaissance. PolyForm Noncommercial 1.0.0 (see `../LICENSE`).
