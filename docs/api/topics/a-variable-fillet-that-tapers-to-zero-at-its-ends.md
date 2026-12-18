# A variable fillet that tapers to zero at its ends

A `variable` fillet set may have `start` or `end` 0 (cloud report 0 at the start, 1 mm half way, 0 at the end of an oval's curved edge). The rounding then narrows to a point on the original edge there and vanishes.

- Other sizes keep their limits.
- Around a closed chain `start` and `end` meet at one point and must be equal, so a zero there is one shared zero (`around a closed chain the start and end radii meet at the same point and must be equal`, also without `mid` radii or a `start_vertex` when one of them is 0).
- The law with a zero end is the smooth law level at both ends, given to the kernel at sixteenths of each edge besides the radii, so that its own interpolation keeps to it; round a closed chain the law runs from the start round to it level on both sides of the zero (a periodic law through a zero would drop below it on one side). A law that would still drop below zero between the radii given is refused (`the variable radius would drop below zero between the radii given: move the mid radii away from the zero end or make them more alike`).
- Where the kernel still cannot build such a rounding, the error says so in words at the contour's edges: `the variable rounding along an edge could not narrow to a point where its radius is zero: give that end a radius above zero`.
