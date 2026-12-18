# A fillet on a side cut along its seam

A cylinder, or a cylinder whose side is drafted into a cone, cut flat along the line of its side's seam (the sketch's x axis of a Cylinder) from the top down to a step: Fillet of the edge between the top and the cut face builds at any radius the two faces have room for, 0.001 mm as well.

The cut kept the piece of the seam line above the step with both of the seam's curves on the side, though the side uses it once: it bounds the side from one side only. The checker passes that, but the rounding took the piece for a seam, and its end on the side came out a whole turn away from the side's outline. Every Cut, Join and Intersect now gives such an edge the one curve of its use. An edge that two faces on the same surface use keeps both curves, one for each face.

A fillet or chamfer whose result is still not a valid solid says what the checker found, in words: "fillet produced an invalid shape: the outline of a face of the result does not close up". The checker's own names stay in the error's detail. The face is painted.

Shell and Chamfer on the same body (the reporter's second complaint: Shell failed on every face). The side keeps its seam below the step and the cut's edge on the same line above it, the three meeting at one vertex with the step's and the cut face's edges. The offsets of the step and the cut face move their corner off that line, and the geometry kernel's wall failed there ("the offset faces do not close up"). The edge between the top and the cut face chamfers.
