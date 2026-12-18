# Construction points offset from a face and at coordinates

Both are construction points as the others are: Flex items attach nodes to them (`on`), Hole and the parts placed by a pick take them as points, and a 3D sketch links its points to them (below).

**`face_offset`** (Construct › Point Offset from Plane or Face): a base point on an origin plane, a construction plane or a face, moved `offset` (mm, either sign; `definition.offset`) along the normal there.

- On a plane or a planar face the base is `at`, a placement's face form (Placement by picked geometry): `face` at `offset1` and `offset2` (`definition.at.offset1`, `…offset2`) from the lines `edge1` and `edge2`, on an origin plane from its own axes; `near` gives the lines' sides on a plane. The base is where a hole's By Pick of the same `at` puts the hole (the `place_frame` query's `origin`), the normal its `axis`; `flip` turns the normal round, `align` turns nothing on a point, and `at` takes no `offset` of its own (the point's `offset` is the distance from the plane).
- On a curved face (or any face or plane) `face` with `near`, the point picked in the feature's component's coordinates: the base is the face's point nearest to `near` and the normal the face's outward normal there (a plane stands for its whole plane, as everywhere). The base follows the face as long as `near` finds it.
- Exactly one of `at` and `face` with `near`: anything else is refused, as is an `at` that is not a point on a plane or a planar face.

```json
{"type": "construction_point", "definition": {"type": "face_offset", "offset": 5,
  "at": {"face": {"body": "F1.b0", "face": "F1:top"},
         "edge1": {"body": "F1.b0", "edge": "E{F1:side0|F1:top}"}, "offset1": 10,
         "edge2": {"body": "F1.b0", "edge": "E{F1:side3|F1:top}"}, "offset2": 15}}}
{"type": "construction_point", "definition": {"type": "face_offset", "offset": -10,
  "face": {"body": "F1.b0", "face": "F1:side(c2)"}, "near": [60, 20, 40]}}
```

**`coordinates`** (Construct › Points from Coordinates): `x`, `y` and `z` (mm; `definition.x`, `…y`, `…z`) from the origin of `frame` along its axes. `frame` is `"origin"`, the component's own origin and axes, or a frame of a plane datum: a Coordinate System, a joint origin, an origin or construction plane, a planar face (its origin, its x and y axes, its normal as z). An axis or anything else is refused. Each point is a feature of its own with its own `frame` and values; the panel's OK adds its rows as one undo step (`merge_undo`). Reorient Design turns the values of points in the component's own frame with its axes, as a Move's X, Y and Z.

```json
{"type": "construction_point", "definition": {"type": "coordinates", "frame": "origin",
  "x": 10, "y": -5, "z": 0}}
{"type": "construction_point", "definition": {"type": "coordinates", "frame": "F4",
  "x": "run_x", "y": 0, "z": 7.5}}
```

**A 3D sketch's linked point at a construction point**: the source `{"datum": "F7"}` (with `link` or `occurrence` for another component's, as the other sources) attaches a point of a 3D sketch to a construction point (`sketch3d.add_point`, `add_line`'s `start_source` and `end_source`, and the others that take sources). It is a point (`kind` `point` in the sketch's `references`), takes no `at`, and is found again on every evaluation, so that a route made of the sketch's lines follows the point when it moves and a Pipe along the route is made again along it. A source that names anything but a construction point is refused. Converted to a planar sketch, it becomes the projection of the point.
