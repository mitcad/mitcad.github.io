# A loop through several sketches: the face's edges on the curves

A `boundary_surface` loop through curves of several sketches fills to one face whose edges are the boundary curves themselves: each edge lies on its curve, along all of it, within 0.000001 mm, with or without `g1` on the planar sketches' entries and whichever way each curve runs. The face's surface follows the edges as closely as the fill approximates it. The plate's G0 error is measured before the B-spline approximation, so it may understate the mismatch on the final surface. The edge's tolerance covers that result.

A loop whose sketches' curves ended between the two came out as a face whose edges did not share their corners; it now closes, the corners shared.
