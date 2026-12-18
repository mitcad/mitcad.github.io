# A loop over the edges of several bodies

A `boundary_surface` loop (`boundary`) may take chains of edges of several bodies, surfaces and solids, each an entry of its own with its own `continuity` (the surfaces round a hole, trimmed and swept on their own, filled without stitching them first, tangent to some and only touching others):

```json
{"type": "boundary_surface", "boundary": [
   {"body": "F5.b0", "openings": [{"opening": {"faces": ["F5:side(c3)"]}, "at": [[10, 0, 15]]}]},
   {"sketch": "F6", "curves": ["c5", "c6"]},
   {"body": "F2.b0", "openings": [{"opening": {"faces": ["F2:side(c3)"]}, "at": [[10, 0, 5]]}],
    "continuity": "g1"}]}
```

The model reads each entry as before (Chains of edges); a loop with two chains of edges or more is joined by the kernel. An end with no other chain's end that near is refused: `boundary surface: the loop does not close: there is a gap between two of its boundary edges`, both ends painted as the failure's places, and for agents `boundary N ends 0.05 mm from boundary M, more than 0.01 mm` (1-based, in the loop's order). Loops with one chain of edges (with or without sketch curves) and loops of sketch curves alone are joined as before; a closed chain among others is left to the filling. The bodies are not changed.

Separate surfaces round a hole often lie edge on edge: a side of the hole is then a part of a longer free edge that runs on along a neighbouring surface, and another chain ends on that edge, not at its end (the reported design: three of the hole's six sides). Stitch splits such edges where the others meet them; the fill does the same first (`cut_at_joins`, as a loop of sketch curves is cut): an end of a chain that lies on another chain within 0.01 mm, not at its end, cuts that chain there, and each chain keeps its part between its two joins (its ends that meet other ends or lie on others, and the places others end on it); the parts beyond are left out. The parts keep their edges' curves on their faces, so G1 and G2 still follow those faces. A chain with fewer than two joins is the gap above; one with more could close the loop more than one way and is refused: `boundary surface: the loop could close more than one way: more than two boundary edges meet one of them`, the places painted, and for agents `boundary N is met at M places; a loop meets each boundary at two`.

Boundary Surface's G2 along edges reaches the filling as its order 2 (`order_of`): the filling hands its continuity on as the plate's order 0, 1 or 2, and `GeomAbs_G2` (3) was refused (`BRepFill : The continuity is not G0 G1 or G2`); Patch's mapping is.

The panel (app/COMMANDS.md, "Boundary Surface over the edges of several bodies") makes one entry of each body's picks and opens every loop whose chains of edges are one entry per body.

Unchanged: networks (`u`, `v`), loops of one body's chain or of sketch curves, Patch, Stitch and Blend Surface.
