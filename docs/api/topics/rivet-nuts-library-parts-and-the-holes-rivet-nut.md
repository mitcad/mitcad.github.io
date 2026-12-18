# Rivet nuts: library parts and the Hole's Rivet Nut

Blind rivet nuts for a thread in sheet metal and in tube walls: one table in the model, read by the Hole, by the component library's generator and by the size choice for a wall.

- No standard tabulates rivet nuts: the values are MitCad's own tabulation of what makers' catalogues commonly publish (the section's `about`). A size the table lacks is refused: `no rivet nut for the screw size M3: the sizes are M4, M5, M6, M8, M10`.
- **The `hole_sizes` query**: a metric size with a rivet nut has `rivet_nut` `{"hole", "body", "flat_head": {"diameter", "height"}, "reduced_head": {…}, "grips": [{"name": "0.5-3", "min", "max", "length"}]}`; `standards.rivet_nut` names the table.
- **A hole's `rivet_nut`** `{"size": "M5"}` (the Hole's definition): names the rivet nut size its `diameter` came from; the hole is cut at its own `diameter` and `extent`. A simple hole with no `thread`, `clearance`, `press_fit` or `insert`: `a rivet nut's hole has no thread, clearance size, press fit or insert: leave out `rivet_nut` or those`, `a rivet nut's hole is a simple hole: no counterbore, countersink, counterdrill or nut pocket`. Holes without it write none.
- **The grip for a wall**: the shortest grip whose range holds the wall, within 0.01 mm (`RIVET_NUT_GRIP_TOLERANCE`), so a 40x40x2 tube's 2 mm wall takes M5's 0.5-3 grip; a wall outside every grip is refused in words: `the wall is too thick for a rivet nut M5: it is 8 mm thick, and the rivet nut grips walls 0.5 to 5.5 mm thick; choose another size or a drilled or tapped hole`.
- **The library parts** (`rivet_nut_items`): the components `rivet-nut-flat` and `rivet-nut-reduced` in MitCad's component library, rows per size, grip and material from the same table, mount frames `seat` (shaft) and `screw` (hole); docs/libraries.md, "MitCad's component library".

Mount Component's Rivet nut hole kind for tube profiles is built on this (the grip check, the hole, the library row and the screw's reach): "Mount Component: Rivet nut holes".
