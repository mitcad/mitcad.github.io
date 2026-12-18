# A fillet carried on past its ends along the face it runs along

A `fillet` whose edge is a line between two planes, and which the geometry kernel builds ending on an end face narrower than the rounding's section, while one of the edge's faces goes on past that end, is now carried on past the end along the edge's line as far as it takes material. The case is a tooth's tip cut by a slanted facet, the facet's edge with the stem's sloping top rounded: the edge ends on the tooth's two sides, and the top goes on over the stem past them. The kernel ended the rounding on the tooth's sides. The design's stored body has it run on along the edge's line. It takes a thin sliver off the stem's top edge, which that line crosses at a slant, and dies out where its contact leaves the stem.

Past each such end it fills the space between the two planes, continued along the edge's line. That space reaches as far as the rounding's corner (between the two planes within its contact of the line) holds material past the end face's plane, in pieces that follow on from the plane, and a little further. The edge, carried on through that space, is rounded on the filled body, and the space is cut out again. The result must take more than the kernel's rounding, be the same outside the spaces, add nothing, and be one valid closed solid. Its faces are named as the kernel's rounding names them.

An end counts only where all of these hold:

- the end face is a plane facing away from the edge;
- the kernel's rounding stays on the edge's side of it;
- the edge's own line does not go on past it;
- a face the rounding runs along does go on past it;
- no straight edge past it runs in the rounding's corner parallel to the edge.

Where such a parallel edge runs there, the rounding carried on would round that edge along its length. The rounding is tried after `ended_where_run_past` and only on a rounding the kernel built at its size. `MITCAD_TRACE_END_PLANES` also traces its steps.

A stem with a top that slopes, then runs flat, carries a tooth whose tip is cut by a facet and a second tooth with a whole tip. The facet's edge with the top is rounded with 1, and the volume must be exact within 1e-6 against the same rounding made apart, on a long wedge between the two planes. The stem's top edge must be cut between the tooth and the flat top, while the stem's corner past the rounding's ends and the second tooth stay whole.
