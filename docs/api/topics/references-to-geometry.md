# References to geometry

Every feature or query that takes a plane, an axis, a point, a face, a body or sketch curves takes it in one form (`GeomRef`):

| JSON | Meaning |
|---|---|
| `"xy"`, `"xz"`, `"yz"` | origin planes; frames XY: x = +X, y = +Y; XZ: x = +X, y = -Z (normal +Y); YZ: x = -Z, y = +Y (normal +X) |
| `"x"`, `"y"`, `"z"`, `"origin"` | origin axes and point |
| `"F5"` | the datum (plane, axis or point) of construction feature F5; a joint origin's is a frame: a plane, an axis (its z axis through its origin) or a point (its origin), whichever is wanted, as a mount frame below |
| `{"body": "F2.b0", "face": "F2:end(r{c5})"}` | a face; a plane when planar (outward normal), an axis when a cylinder, cone or torus |
| `{"body": "F2.b0", "edge": "E{…\|…}"}` | an edge; an axis (straight: along the edge's curve; circular: through the centre) or a point (a circle's centre, a line's middle) |
| `{"body": "F2.b0", "vertex": "V{…\|…\|…}"}` | a vertex; a point |
| `{"body": "F2.b0"}` | a body (a face feature's tool) |
| `{"sketch": "F1", "curve": "c4"}` | a sketch curve; a line is an axis from its start to its end, a circle or an arc (where an axis is wanted: pattern, align, move) the axis through its centre normal to the sketch, and where a point is wanted its centre (of a 3D sketch too). `"curves": ["c1", "c3"]` several, neither all (a face feature's tool; open curves too) |
| `{"sketch": "F1", "point": "p3"}` | a sketch point |
| `{"origin": [x, y, z], "normal": [x, y, z], "x_axis": [x, y, z]}` | a fixed plane (`x_axis` optional) |
| `{"origin": [x, y, z], "direction": [x, y, z]}` | a fixed axis |
| `{"point": [x, y, z]}` | a fixed point |
| `{"mount": "F7:mount(end_b)"}` | a derived part's mount frame: a plane, an axis (its z) or a point (its origin); of another component with a `datum_links` link of the part ([Geometry of other components](../topics/feature-definitions.md#geometry-of-other-components)) |
| `{"feature": "F4"}` | a curve feature's curve as a line: where a line or an axis is wanted (a construction plane's, axis's or point's `line`, `line1`, `line2` or `edge`, a coordinate system's axes), taken when its curve is one straight piece (a Curve Through Points of two points made Straight, a Composite Curve or a Move of one line), from its start to its end. A curve of several pieces or a curved one is refused when the feature computes ("CurveThroughPoints3 is not one straight line"); a feature that makes no curve when it is added |

- Frames: an origin plane has the frame above. A planar face and a fixed plane without `x_axis` have the model origin projected onto the plane as origin and the model X axis projected as x axis (Y when the plane faces ±X), with the face's outward normal; sketches on faces, mirror planes, primitives and extents to faces all use it.
- The axes of cylinders, cones, tori and circular edges point along their largest component (+Z for a hole along Z).
- A face name may name the pieces of a split face when they lie on one surface; an edge or vertex name must name one (`#k`).
- Older files' forms with a `"type"` (`{"type": "origin_plane", "plane": "yz", "offset": d}`, `{"type": "origin", …}`, `{"type": "plane" | "face"

| "edge" | "vertex" | "construction" | "fixed" | "sketch_curve" | "line" |
|---|---|---|---|---|---|
| "body" | "sketch", …}`; a face without `body` means the feature's own |

body) are read and saved in the forms above.

## Paths

A path (of a sweep, a pipe or a path pattern, a sweep's guide rail, a loft's centre line or rails, a rib's or web's curves, a construction plane or point along a path) is a `PathRef`:

| JSON | Meaning |
|---|---|
| `{"sketch": "F1", "curves": ["c1", "c4"]}` | curves of a sketch (any order), joined end to end |
| `{"sketch": "F1", "curves": ["c1"], "chain": true}` | also every curve joined to them end to end (construction curves only when listed) |
| `{"sketch": "F1", "curve": "c1"}` | one curve; a circle starts at its `start_angle` (the sketch x axis by default) and runs counter-clockwise |
| `"reversed": true` (with `curves` or `curve`) | the same curves, the other way (a 3D sketch turned back into 2D keeps its paths' direction this way) |
| `{"body": "F2.b0", "edges": ["E{…}", …]}` | connected edges of a body, in order; each name must name one edge |
| `{"body": "F2.b0", "openings": [{"opening": {…}, "at": [[x, y, z]]}]}` | free edges of a surface body, with or without named `edges` ([Free edges as paths](../topics/surface-modelling.md#free-edges-as-paths)): sweeps, pipes, loft rails, path patterns, and construction planes and points along a path |
| `{"start": [x, y, z], "end": [x, y, z]}` | a fixed line |
| `{"helix": {"center": [x, y, z], "axis": [x, y, z], "x_axis": [x, y, z], "radius": r, "pitch": p, "start_angle": a, "end_angle": b}}` | a fixed helix: the points `center + r (cos t x + sin t (axis × x)) + p t / 2π axis` (`x` is `x_axis` made square to the axis) for `t` from `start_angle` to `end_angle` (radians, either way round: the path runs from the first to the second); `p`, the rise per turn counter-clockwise about the axis, is negative for a left-handed helix |
| `{"fixed_curves": [{"type": "line", "start": [x, y, z], "end": [x, y, z]}, {"type": "conic", "center", "normal", "x_axis", "major", "minor", "start", "end", "closed"}, {"type": "spline", "degree": d, "poles": [[x, y, z], …], "weights": [w, …], "knots": [k, …]}]}` | fixed curves in model space, joined end to end: lines, circle or ellipse arcs (`center + major cos t x_axis + minor sin t (normal × x_axis)` for `t` from `start` to `end`), B-splines (`weights` left out: not rational; the full knot vector, `poles + degree + 1` knots, never decreasing); the FreeCAD import's edges that lie in no plane, a conical helix as its file stores it. Not a construction plane's or point's path, nor a path pattern's |
| `{"feature": "F5"}` | the curve of an Intersection Curve before the feature, in its component, or with a construction feature's `datum_links` in another ([Intersection Curve](../topics/feature-definitions.md#intersection_curve)); every path takes it, and ribs' and webs' curves when it lies in one plane; a curve in several separate runs is refused ([Curves in several runs](../topics/curves-in-several-runs.md)) |

A Pipe's or Sweep's path (and a sweep's guide rails and auxiliary curve) may also be curves of a 3D sketch: `{"spatial_sketch": "F3", "curves": ["c3", "c6"], "reversed": false}`, with `"chain": true` for chain selection ([Pipe and Sweep along 3D sketch curves](../topics/feature-definitions.md#3d-sketch-curves-as-paths)); a loft's centre line and rails and the other paths do not take it.

A Sweep's `path` alone may also be connected curves of several sources: `{"joined": [{"sketch": "F1", "curve": "c8"}, {"feature": "F3"}, {"body": "F2.b0", "edge": "E{…}"}], "chain": false}`, the picks a [Composite Curve](../topics/feature-definitions.md#composite_curve) takes, joined by its rules and refused in its words where they branch, overlap or leave a gap; `chain` as there.

A path runs from the free end of the first listed curve or edge when it ends the chain, else along the first listed curve's own direction (a closed chain from that curve's start); `"reversed": true` runs it the other way. A path may not branch or have gaps; a closed curve is a path by itself. A path pattern's path is a sketch line, arc or circle, a chain of sketch lines and arcs (`{"sketch": "F1", "curves": ["c1", "c2"]}`), connected edges of a body (with the pattern's `tangent_chain`), or a fixed line.
