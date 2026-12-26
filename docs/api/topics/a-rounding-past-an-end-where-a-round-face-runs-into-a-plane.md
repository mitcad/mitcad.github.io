# A rounding past an end where a round face runs into a plane

A selected edge with Tangent Chain off can end where the material rises before its rounding: a leg stands out under a tube and is joined to the tube's flat end by a rounding of 10, and the leg's inner edge, to be rounded with 1, ends where that rounding begins. The ball cannot stop there. It turns up along the edge that goes on, between the rounding of 10 and the tube's bore, though that edge is not selected.

That edge ends in turn where the rounding of 10 runs tangentially into the plane of the tube's end. The ball rolls on past that point between the bore and the cylinder of the rounding of 10, which is continued past its face, outside the body, and the plane cuts the rounding off: it thins out along the bore's circle and ends where the ball's contact on the bore comes down to the plane. The circle itself is not rounded.

A `fillet` tries this after the kernel's own ends at the selected edges and before the endings over the whole chain (the run-out would taper over the curve, which is not the ball's rounding), where every such end lies past a selected edge's own end and the edge's other face there is a cylinder. Along a flat face (a slot's top edge into its rounded end) the run-out stays the ending, and this way is only the last one, where no other builds. The faces past the selected edge's end are pieces of its rounding (`F4:fillet(E{…})#0`, `#1`). It holds for convex edges with constant radii and Tangent Chain off, for any number of such ends in one fillet, where

- the edges run on into at most four others, each rising before the last, up to a vertex where three edges meet;
- the round face there is a concave cylinder, the face beyond it a plane, and the edge's other face a plane or cylinder square to that plane;
- nothing else of the body stands in the space beside the edge between the plane and the cylinder continued.

Otherwise the fillet ends, or is refused in words, as before. The result must be one closed valid solid no larger than the body before.

Code: `fill_tangent_ends`, `over_tangent_ends`; `MITCAD_DRESSUP_TRACE` says why such an end was not built.
