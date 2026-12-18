# Symmetry about a center: imports, drags and 3D sketches

Follow-up of [Symmetry about a center point](../topics/symmetry-about-a-center-point.md); the commands are as there.

- The `.FCStd` import turns a Symmetric of two points about a point into a `symmetric` constraint with that point as its `axis`, with no helper geometry (before: a construction line between the two points held at its middle by a Midpoint). The old mapping stays only where the center is joined to one of the two points, which a Symmetry about a center refuses.
- Two arcs a half turn apart: an arc's end (without `radii` also its start) is held by its direction from the center, now as the wrapped oriented angle to the turned direction. It has no solution at the opposite direction, so a drag that turns one arc's end by more than a quarter turn at once no longer flips the other arc's end to the far side of its circle.
- `sketch3d.convert` keeps a Symmetry about a point as an in-plane relation of the sketch plane (listed in `kept` and `in_plane`): the pairs stay a half turn apart about the center when the 3D sketch's points are dragged, and `sketch3d.convert_to_2d` gives the same `symmetric` constraints back. A Symmetry about a line's or an arc's midpoint (`c4:mid`) is refused as every relation on a midpoint is: "hold a point there with Midpoint before the conversion".
