# Trim Walls to Bend corners; the `.f3d` round, tear and unmitred flange corners

**`sheet_flange`: `corner_shape` `trim_walls_to_bend`.** At a corner of a flange on several edges (`boundaries`; also in `corner_miters[].shape`):

- the walls are not mitred: each wall, and its bend, keeps to the panel's side of the plane through the other bend's tangent line on the panel, square to the panel. At a square corner each wall and its bend end square at the other bend's tangent line, so neither wall reaches into the corner and the zone where the two bends would cross, with the square beyond it up to the edges' ends, stays open;
- the panel beside each bend is cut back to its tangent line up to the edge's end, as at a mitred corner, so the panel's corner goes with the open zone (in the Flat Pattern a square notch at each corner);
- the miter and the `corner_gap` are not used; the rules' corner relief at flange corners is not cut there (a Corner Relief feature on the two bends still is).

Refused in words: a corner that is not two edges of one flat face whose bends leave it on either side of the corner (`Trim Walls to Bend needs a corner of two edges of one flat face whose bends leave the face on either side of the corner; choose another shape for that corner.`), a later step of a section (`A Trim Walls to Bend corner is for a flange with one bend on each edge; choose another shape for that corner.`), and the refusals of a flange on several edges. The Flange panel's **Corner Shape** offers it as *Trim Walls to Bend*.

**The `.f3d` import** of a flange on several edges whose edges meet end to end (core/import/docs/f3d-sheet-metal.md): with the miter option, the rule's round corner relief is the flange's `trim_to_bend` and a `sheet_corner_relief` of the two bends (the rules' `round`, a disc of four thicknesses about the bends' centre lines' crossing, developed through the face, both bends and both walls), the rule's tear its `diagonal` with the default Corner Gap; without the miter option and with the rule's trim to bend, one flange with `trim_walls_to_bend` corners (before: one `sheet_flange` per edge). Each was checked against the file's stored body after the flange.
