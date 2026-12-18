# Contour Flange along chains and loops of edges

Follows [Contour Flange on an edge](../topics/contour-flange-on-an-edge.md): a `sheet_contour_flange` whose section has several lines runs along all its edges (`boundary` and `boundaries`, a chain or a loop connected at their ends), every wall and bend of the section mitred at each corner, and takes Flange's per-corner options.

```json
{"type":"sheet_contour_flange","body":"F3.b0",
 "boundary":{"panel":{"feature":"F3","slot":0},"curve":{"type":"sketch","sketch":"F2","segment":"c2[c1,c3]"}},
 "boundaries":[{"panel":{"feature":"F3","slot":0},"curve":{"type":"sketch","sketch":"F2","segment":"c1[c4,c2]"}},
               {"panel":{"feature":"F3","slot":0},"curve":{"type":"sketch","sketch":"F2","segment":"c3[c2,c4]"}}],
 "sketch":"F4","curves":["c1","c4"],"corner_gap":1,
 "corner_miters":[{"edges":[0,1],"miter":"earlier_runs_past"}]}
```

- The section is drawn on the first edge (`boundary`), as on one edge; each further edge gets the same bends and walls, set back from the edge as the first edge's are.
- **Mitred at every corner.** Each step (a line's bend and the wall after it) is cut at a corner as a flange's one wall on several edges is (A flange on several edges): `bisect` on the plane bisecting the corner, half the `corner_gap` (none: the thickness) off it on each side; a wall cut square to its surfaces where the plane meets the surface that reaches further, a bend ending square where all its material clears the plane. The same section on two edges of one face meets on that plane, so the later walls (a lip running outwards over the corner, a return) are cut on it too, past the edges' ends where they reach out. A later bend also stays within the walls on either side of it, so both carry it whole; a wall's far end beyond the bend after it is free.
- **Miter and shape per corner.** `miter` for all corners, or `corner_miters` (the Contour Flange panel's Corners list, as Flange's): `[{"edges":[a,b],"miter":"earlier_runs_past"}]`, `a` and `b` the edges' indices (0 the `boundary`, 1 the first of `boundaries`), with an optional `shape` (`miter`, `trim_to_bend`, `weld_gap`). Where one wall runs past the other, each step's walls do so (the earlier edge's to the other's outer surface, the other's ending the gap short of its inner surface). Walls of a later step that lie in one plane (the outward lips of a hat section) can meet only on the bisecting plane, and are bisected at such a corner whatever its miter or shape; Trim to Bend and the rules' corner relief at flange corners open the first bends, at the face, as Flange's.
- **Ids.** The bends of the `k`-th of `n` edges are the feature's bend slots `k + n s` for the section's step `s`, its walls the panel slots of the same numbers (curves `100` per slot as a flange's: the root `53`, the far end that carries the next bend `51`, the far end beside that bend `54` and `57`), so the first step keeps a flange on several edges' ids. The corner gap between the walls of each step is recorded, for a later flange on their edges.
- **Refused in words,** the sheet left as it was: a corner whose walls in one plane would touch (a Corner Gap of 0 with lips in one plane: `Walls of the flange that lie in one plane need a Corner Gap above 0 where they meet`); a corner gap that leaves no room for a further bend, or leaves a wall short of the bend after it; a corner of `corner_miters` naming edges the feature does not have, or edges that do not meet; the refusals of a flange on several edges and of a contour flange on an edge.
