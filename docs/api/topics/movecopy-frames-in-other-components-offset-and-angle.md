# Move/Copy frames in other components, offset and angle

A frame of `frame_to_frame` ("Coordinate System to Coordinate System; moved feature curves") may be picked through an occurrence of another component, and takes an offset and an angle:

- **Occurrence paths.** Each reference of a frame may have its path beside it, as Point to Point's points have (`from_occurrence`, "move, align, scale"): `coordinate_system_occurrence`, `origin_occurrence`, `z_axis_occurrence`, `x_axis_occurrence`, an absolute occurrence path (`"O1/O4"`, `""` the root), left out for geometry of the feature's own component. A reference with a path is read in the component the path ends in, where that occurrence places it now, and taken into the feature's component's coordinates through its occurrence on the move's picked paths, as a point of Point to Point is; a straight edge still points away from the frame's origin. So a body moved onto a frame on a body of another component follows when that body's size changes or its occurrence moves. Construction geometry, sketches and coordinate systems a reference names must be in the component its path ends in, else the move is refused (`CoordinateSystem1 is in Base, not in …`). The paths are kept as the move's other picked paths are: Copy and Paste of a component, Make Component and the replacement of a component follow them, and a design they reference (`referenced_occurrences`). Save as Component fixes a frame with a reference outside the saved component where the frame is at the timeline marker: its `coordinate_system` becomes a fixed plane with its X (`{"origin", "normal", "x_axis"}`, accepted as a frame for this), its flips folded in, its offset and angle kept. A frame of a point and axes with references inside the saved component too keeps those, and only the ones outside are fixed ("Save as Component: a Move/Copy frame's own references stay parametric").
- **`offset` and `angle`** (values or expressions, mm and radians; left out: 0), as a `coordinate_system` feature's: after the flips, `offset` moves the frame's origin along its Z and `angle` turns its X and Y about Z, right-handed; on a frame picked whole and on one defined from a point and axes alike. Their slots are `transform.from_offset`, `transform.from_angle`, `transform.to_offset` and `transform.to_angle` (an angle of more than one turn is warned about, as a Rotate's).

```json
{"type": "move", "bodies": ["F4.b0"],
 "transform": {"type": "frame_to_frame",
   "from": {"origin": {"body": "F4.b0", "vertex": "V{…}"}, "offset": 5},
   "to": {"origin": {"body": "F2.b0", "vertex": "V{…}"}, "origin_occurrence": "O1",
          "z_axis": {"body": "F2.b0", "face": "F2:end(…)"}, "z_axis_occurrence": "O1",
          "angle": "90 deg"}}}
```
