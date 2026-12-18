# Coordinate System to Coordinate System; moved feature curves

A move's `transform` (`move`, `move_occurrence`, `move_face`; see "move, align, scale") may be `frame_to_frame`: the rigid motion that takes the start frame `from` onto the target frame `to`, its origin onto the target's origin and its X, Y and Z along the target's (a point at (x, y, z) in the start frame goes to (x, y, z) in the target frame). Each frame is either

- `coordinate_system`: a frame picked whole, the datum of a Coordinate System, a joint origin or a construction plane (`"F5"`), an origin plane (`"xy"`, its X and Y and normal) or a derived part's mount frame; or
- `origin` with optional `z_axis` and `x_axis`, read as a `coordinate_system` feature reads them ("coordinate_system"): `origin` a point (a vertex, a construction, origin or sketch point, a circular edge's center), `z_axis` and `x_axis` an edge, an axis, a plane's or flat face's normal or a round face's axis, a straight edge pointing away from the origin, X turned square to Z, either left out for the component's own;

and `flip_z`, `flip_x` (false by default, left out of the definition) turn that axis round after it is found, Y following, so that the frame stays right-handed. The frames are geometry of the feature's component, in its coordinates, or picked through an occurrence of another component ("Move/Copy frames in other components, offset and angle", which also adds a frame's `offset` and `angle`), so the move follows when the geometry they are made of changes: a body moved onto a frame on another body's face follows that body's size.

```json
{"type": "move", "bodies": ["F4.b0"],
 "transform": {"type": "frame_to_frame",
   "from": {"origin": {"body": "F4.b0", "vertex": "V{…}"}},
   "to": {"origin": {"body": "F2.b0", "vertex": "V{…}"},
          "z_axis": {"body": "F2.b0", "face": "F2:end(…)"},
          "x_axis": {"body": "F2.b0", "edge": "E{…}"}, "flip_x": true}}}
```

Refused when the definition is checked, in words: a frame given both ways (`the start frame is either a coordinate system or a point with axes, not both`) or not at all (`the start frame is not given: …`), a `coordinate_system` with `z_axis` or `x_axis` (`… takes its axes from its coordinate system: leave its own axes out`), a `coordinate_system` that is not a frame (an axis, a point, a face: `the target frame: it has no axes of its own: pick a coordinate system, a joint origin or a construction plane`), and the checks of a Coordinate System's references. The feature fails when evaluated with the frame named, for example `the target frame: the X axis is along the Z axis: pick an X axis across it`. A preview reports no `motion` for it (nothing to drag).

**Moved feature curves.** A `move` takes `curves` beside `bodies`: the uids of earlier features of its component that make a 3D curve (a Helix Curve, an Intersection Curve, an Isoparametric Curve, a Blend Curve, a Reference Edges, a cosmetic weld). `bodies` may then be empty (or left out); without curves at least one body is still needed. The curves are moved by the same transform (any motion, not only `frame_to_frame`) and are the move's own curve, as a curve feature's: later features take it as `{"feature": "<move>"}` (a Pipe's path, a projection), its pieces named `<move>:curve1`, … in the listed curves' order, and the move makes a curve (`makes_curve`, a light bulb, the `feature_curves` query). Without `copy`, the `feature_curves` query no longer lists a curve the move moved (while the move is before the marker and evaluates), so the view draws it only where the move put it; with `copy` both are listed. A feature that names the original curve still takes it where it was. Refused: a feature that makes no curve (`one of the curves to move is a feature that makes no curve: …`), a curve listed twice; a curve of another component fails the feature, as a path of one does.

```json
{"type": "move", "bodies": [], "curves": ["F3"], "copy": true,
 "transform": {"type": "frame_to_frame", "from": {"origin": "origin"},
               "to": {"coordinate_system": "F5", "flip_z": true}}}
```
