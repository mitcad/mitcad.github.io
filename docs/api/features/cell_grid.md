# `cell_grid`

Vents, grilles and lightening patterns in one feature: the closed profiles of a sketch filled with cells of one shape, a size and a web between them, kept out of the keep-outs, and cut out of the bodies in one operation.

A feature definition of type `cell_grid` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Cell Grid](../topics/cell-grid.md).

## Fields

The section below describes its fields.

## Example

```json
{"type": "cell_grid", "profiles": [{"sketch": "F2", "region": "r{c1[c4,c2],c2[c1,c3],c3[c2,c4],c4[c3,c1]}"}],
 "size": "8 mm", "web": "2 mm", "depth": "4 mm"}
{"type": "cell_grid", "profiles": [{"sketch": "F2", "region": "r{c5}"}], "shape": "polygon", "sides": 8,
 "rows": "square", "size": 6, "web": 1.5, "through_all": true, "direction": "symmetric",
 "angle": "15 deg", "anchor": {"sketch": "F2", "point": "p9"}, "clip": "snap", "margin": 1,
 "targets": ["F1.b0"]}
{"type": "cell_grid", "profiles": [{"sketch": "F2", "region": "r{c1[c4,c2],c2[c1,c3],c3[c2,c4],c4[c3,c1]}"}],
 "keepouts": [{"sketch": "F5", "region": "r{c1}"}], "keepout_clip": "free",
 "size": 6, "web": 2, "depth": 4}
```

## In the reference

```json
{"type": "cell_grid", "profiles": [{"sketch": "F2", "region": "r{c1[c4,c2],c2[c1,c3],c3[c2,c4],c4[c3,c1]}"}],
 "size": "8 mm", "web": "2 mm", "depth": "4 mm"}
{"type": "cell_grid", "profiles": [{"sketch": "F2", "region": "r{c5}"}], "shape": "polygon", "sides": 8,
 "rows": "square", "size": 6, "web": 1.5, "through_all": true, "direction": "symmetric",
 "angle": "15 deg", "anchor": {"sketch": "F2", "point": "p9"}, "clip": "snap", "margin": 1,
 "targets": ["F1.b0"]}
{"type": "cell_grid", "profiles": [{"sketch": "F2", "region": "r{c1[c4,c2],c2[c1,c3],c3[c2,c4],c4[c3,c1]}"}],
 "keepouts": [{"sketch": "F5", "region": "r{c1}"}], "keepout_clip": "free",
 "size": 6, "web": 2, "depth": 4}
```

Vents, grilles and lightening patterns in one feature: the closed profiles of a sketch filled with cells of one shape, a size and a web between them, kept out of the keep-outs, and cut out of the bodies in one operation. The application's command is Cell Grid in SOLID › Create, after Hole (app/COMMANDS.md).

- **The field**: `profiles`, regions of one sketch (a planar one: a sketch on a curved face is refused as in Revolve). Their distinct loops nest: a point is in the field when an odd number of them encloses it, so an outer loop is a field, a loop inside it a keep-out (a region's hole, a boss, a screw hole, a label) and a loop inside that a field again. A region and the region filling its hole picked together are the same field as the first alone (the hole's loop and the filling region's outline are one loop). Lines are exact; arcs, circles, ellipses and splines are followed within 0.0001 mm, every clearance measured with the curve's bulge past its chord, so that a cell never comes closer than asked.
- **The cells**: `shape` `hexagon` (the default), `square`, `triangle`, `circle` or `polygon` (`sides`, a whole number from 3 to 64, default 8), each of inscribed diameter `size` (at least 0.001 mm), `web` (at least 0.001 mm) between neighbours. The lattice, `p = size + web`: cell `(i, j)` at `(i p sqrt(3) / 2, i p / 2 + j p)` for hexagons (a flat top at angle 0) and for circles and polygons in `rows: staggered` (the default), at `(i p, j p)` for squares and for `rows: square`; triangles of `t = size / 2 + web / 2` at `(i sqrt(3) t, 3 j t)`, pointing down and `t` higher where `i + j` is odd. A polygon (a flat side at the bottom) has as its pitch its width across each neighbour's direction plus the web, so that neighbours keep the web. The lattice is turned by `angle` about the `anchor` and placed with cell `(0, 0)`'s centre on it: `anchor` is a point (a sketch point, a vertex, a construction point, a fixed point) projected onto the sketch plane, the sketch's origin by default. Two fields with the same anchor, angle, shape, size and web share one lattice, so a grid split over two parts lines up.
- **Edge cells** (`clip`): `whole` (the default) keeps the cells inside the field, each at least `margin` (default 0, not negative) from every edge of the field and its keep-outs; `snap` makes a cell an edge crosses the largest piece of it cut along the cell's own lines that fits as a whole cell does (a hexagon: the 5/6 left by a corner cut between every second corner, a half between opposite corners, or a corner triangle; a square: a half across its middle or a diagonal half; triangles, circles and polygons have none, so their edge cells are left out); `free` trims a cell an edge crosses to the field as drawn (the cells' tool intersected with the field's prism), leaving out a piece smaller than 1% of a cell, and keeps no margin (a margin with `free` is refused).
- **Keep-out profiles** (`keepouts`): regions of one sketch in the field's plane (the field's sketch or another, its normal either way, within 0.0001 mm), each kept clear as drawn whatever the nesting, also where it crosses the field's edges: a point is in the field when an odd number of the field's loops encloses it and no keep-out region holds it (a keep-out region's own hole is not kept clear). All share the field's lattice. Refused: keep-outs of two sketches (`the keep-out profiles must come from one sketch`), in another plane (`the keep-out profiles must lie in the plane of the field's profiles`), a region picked in both lists (`a region is picked both as a profile and as a keep-out profile`), keep-outs over the whole field (`the keep-out profiles cover the whole field`).
- **The keep-outs' edge cells** (`keepout_clip`; none: as `clip`): `whole`, `snap` or `free` for every keep-out's edges, the loops nested in the field at an odd depth and the keep-out profiles; the other edges keep `clip`. A cell an edge of a `whole` kind crosses is left out; else one a `snap` kind crosses becomes the largest snapped piece that only edges of a `free` kind still cross; a cell or piece only `free` edges cross is trimmed (at keep-out profiles the trimmed tool is also cut by their prism, swept from their own sketch, its faces `<feature>:side(s<sketch>.c<n>[…])`). The margin is kept from the edges whose mode is not `free`; it is refused only when both modes are `free`.
- **The cut**: `depth` (> 0) or `through_all` (through every target, from the cells' box); `direction` `negative` (the default: against the sketch normal, into the body a sketch on its face lies on), `positive` or `symmetric` (the depth to each side). `targets`: the bodies cut; none: every body the cells reach. All cells are swept as one extrusion of their outlines, the tool, and the targets are cut once: the bodies keep their ids and the input shapes are not changed. A listed target the cells do not reach is a warning (`the cells do not reach body F4.b0`).
- **Names**: side `k` of cell `(i, j)` is swept from curve `c<n>`, `n = 2^30 + k + 128 (2048 I + J)` with `I = (i + 1024) mod 2048` and `J = (j + 1024) mod 2048`; the line a snapped piece is cut along is side
  1. A cell's faces are `<feature>:side(c<n>[c<before>,c<after>])` (a circle's `<feature>:side(c<n>)`), its floor `<feature>:end(r{…})`; a fillet on a cell's edge follows edits that keep the cell (a larger plate, a larger field). Cell `(0, 0)`'s side 0 of a hexagon: `F3:side(c1342308352[c1342308357,c1342308353])`. A trimmed cell's faces along the field's edges are the field's prism's, `<feature>:side(c1[c4,c2])`.
- **The count**: at most 1000 cells (a plate of about 700 hexagons is one feature); more are refused with the count (`the grid has <n> cells, more than the 1000 one Cell Grid cuts: use larger cells or a smaller field`; a field that would hold over 4000 by its area: `the grid would have about 6928 cells, …`), and a field whose box spans over 200000 lattice positions is refused before planning. A refused grid fails as a whole: no cell is cut. The preview's and the feature's remark (`remarks`, the panel's message) gives the count and the open area: `61 cells, open area 3380.96 mm² (56.3% of the field)`, `81 cells (61 whole, 20 snapped), …`, `85 cells (61 whole, 24 trimmed), …`.
- **Refusals in words**: `the web between cells must be greater than zero, got 0`, `the cell size must be at least 0.001 mm, got …`, `a polygon cell has 3 to 64 sides, a whole number, got 2.5`, `the cells' depth must be greater than zero, got -1`, `the margin must not be negative, got …`, `no cell of size 70 mm fits in the field: use smaller cells, a thinner web or margin, or trimmed edge cells`, `the field's loop is not closed: c2[c1,c3] and c3[c2,c4] lie 0.5 mm apart`, `the profiles enclose no area to fill with cells`.

Values are parameters: `size`, `web`, `depth`, `angle`, `margin` and `sides` (unitless). The `.solidcraft` import maps the file's cell grids to it.

| Cells | Size | Edge Cells | Keep-Out Edge Cells | Cells by the lattice |
|---|---|---|---|---|
| about 700 | 6 | Whole | Trimmed | 752 |
| about 700 | 6 | Snapped | Trimmed | 716 to 862 |
| about 700 | 6 | Trimmed | Whole | 822 |
| about 1000 | 4.88 | Whole | Trimmed | 993 |
| about 1000 | 5.4 | Snapped | Trimmed | 829 to 985 |
| about 1000 | 5.2 | Trimmed | Whole | 986 |

first in the model (run by `mitcad-cli run --open <plate> --timings --answers <answers.json>`: `Timing steps[i] preview cell_grid`, `add_feature`/`edit_feature`, `recompute`; the previews' remarks in the answers), with the guards (size 1.7, about 3660 cells by the area: planned and refused with its count, the plate left uncut; size 1.4, about 4330: refused before planning; two squares of 10 whose box spans 198370 lattice positions planned and cut, 203280 refused), then through the panel in the application (`MITCAD_LOG_TIMING=1`: the `Timing worker` lines and `Recomputed <n> feature(s) in <t> ms`). The outputs and `summary.txt` go to `build/cell-grid-timing/`, or to the folder `CELL_GRID_TIMING_OUT` names. The numbers are a release build's (`UI_APP=build/rel/app/mitcad tools/cell-grid-timing.sh`): a debug build's model is several times slower.
