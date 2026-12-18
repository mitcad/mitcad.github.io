# Project far from the sketch's origin

`sketch.project` (and every path that goes through other sketches' curves, Intersection Curves, the automatic face outline, the bodies' references that snaps and dimensions materialize), Project Again and the following of linked projections decide whether two projected curves or points are the same by the size of the projected geometry, not by its distance from the sketch's origin. The tolerance is the relative one each step had (`SAME` = 1e-7 for repeats and joins, `MATCH` = 1e-6 for following, 1e-6 for Project Again's supports) of the diagonal of the box around the geometry (at least 1 mm), plus a floating-point allowance of 1e-11 of its distance from the origin. Now:

- a line is a point when it is shorter than 1e-7 of its own length (seen end on), plus the allowance;
- the ends of a projection's curves share a point within 1e-9 of the largest curve's size plus the allowance (far from the origin the ends of curves that meet differ by more than 1e-9 of their size);
- a spline is seen edge on within 1e-9 of its size plus the allowance;
- the face outline's own point tolerance (`kSamePoint`) has the same allowance of the points' distance from the model origin.

A face's outline projected again is left out whole, each curve with a warning that it is in the sketch already: `join_existing` weighs the curves the same as one in the sketch together, so a curve's neighbours that are left out too no longer count as curves that would make three end at one point (one at a time, every curve counted them and the outline came in twice, at the origin too). A twin whose neighbours stay keeps its own line as before (a face beside a face projected before).

For geometry around the origin the tolerances stay about what they were; for small geometry some way from the origin they are smaller than before (they were a share of that distance).
