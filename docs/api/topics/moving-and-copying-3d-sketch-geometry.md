# Moving and copying 3D sketch geometry

`sketch3d.move` moves or copies points and curves of a 3D sketch once, rigidly: by an offset, from one point to another, or turned about an axis.

```
{"cmd": "sketch3d.move", "sketch": "F1", "entities": ["c1", "c2", "p7"], "by": [0, 0, 10]}
{"cmd": "sketch3d.move", "sketch": "F1", "entities": ["c1"], "from": "p3", "to": [10, 0, 5]}
{"cmd": "sketch3d.move", "sketch": "F1", "entities": ["c1", "c2"],
 "rotate": {"axis": {"reference": {"sketch": "F1", "curve": "c9"}}, "angle": 1.5707963}}
{"cmd": "sketch3d.move", "sketch": "F1", "entities": ["c1", "c2"], "by": [0, 0, 10], "copy": true}
→ {"made": ["c21", "c22"], "entities": [...], "points": [...], "curves": [...],
   "constraints": [...], "status": {...}}
```

| Command | Fields | Result |
|---|---|---|
| `sketch3d.move` | `sketch`; `entities` (points and lines, arcs, circles and splines, `p<n>`, `c<n>`: a curve's points go with it); one of `by` ([dx, dy, dz] in the sketch's frame, mm), `from` and `to` (Point to Point: each `"p3"` or [x, y, z]) or `rotate` {`axis` (below; the sketch's Z axis when left out), `angle` (radians, right-handed about the axis)}; `copy` (default false) | one undo step `Move in 3DSketch1`, with `copy` `Copy in 3DSketch1`; the edit's `entities`, `points`, `curves`, `constraints`, `dimensions`, `parameters` and `status`; `made` (with `copy`: the copy of each entity, in order); `held` and a warning when a relation kept geometry from where the move takes it (below) |

- **Read once.** The offset, the points, the axis and the angle are read before the move and not kept: a coordinate written as an expression is refused.
- **The axis** is written as a circular pattern's ([Mirrors and patterns](../topics/3d-sketch-commands.md#mirrors-and-patterns-in-a-3d-sketch)): `{"frame": "z"}` or `{"reference": …}` (an origin or construction axis, a straight or circular edge, a face of revolution, another sketch's line), where it is at the timeline marker; also a straight line of the sketch itself, which must not be among the entities.
- **A move keeps the relations.** The points are pulled to where the move takes them as far as the relations let them, as [`sketch3d.drag`](../topics/3d-sketch-commands.md#editing-3d-sketches) pulls them. What is wholly in the moved geometry turns with it: arcs' and circles' normals, fit-point splines' end tangents, and the relations and dimensions along a direction or in a plane (an `align` to X is one to Y after a quarter turn about Z, and an `align_along` at other angles). A plane-bound arc or circle turned off the frame's axes has a free normal then, held along its turned direction (`normal_along`). A relation or dimension that cannot be written in the turned plane is refused in words, as is a turn out of the sketch plane of geometry that On Sketch Plane keeps there.
- **`held`** {`short` (mm, of the point farthest from its image), `by` (`fixed`, `link`, `sketch_plane` or `relation`), `relations` (their ids), `points`, `unturned` (arcs and circles whose normal did not turn whole)} is given when a fixed point, a link to other geometry, On Sketch Plane or a relation to geometry that stays holds a moved point; `warnings` says it in words (`the move stops 2.50 mm short: a fixed point holds the geometry`).
- **A copy** has the relations among the copied entities, turned with them, and is not bound to its originals. Dimensions, Fix, attachments, On Face, On Plane and symmetry are not copied; On Sketch Plane is, for a copy that stays in the plane.
- **Refused in words:** ellipses, elliptical arcs, texts and reference curves, as the patterns refuse them.
