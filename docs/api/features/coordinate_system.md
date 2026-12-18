# `coordinate_system`

`coordinate_system` is construction geometry: a frame with its origin at a point and its axes along edges, axes or faces, for sketches, joints, Align and exports.

A feature definition of type `coordinate_system` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › coordinate_system](../topics/feature-definitions.md#coordinate_system).

## Fields

The section below describes its fields.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "angle": "0 deg",
    "flip_x": false,
    "flip_z": false,
    "offset": "0 mm",
    "origin": {
      "body": "F2.b0",
      "vertex": "V{F2:end(r{…})|F2:side(c1[c4,c2])|F2:side(c2[c1,c3])}"
    },
    "type": "coordinate_system",
    "x_axis": {
      "body": "F2.b0",
      "edge": "E{F2:side(c1[c4,c2])|F2:side(c2[c1,c3])}"
    },
    "z_axis": {
      "body": "F2.b0",
      "edge": "E{F2:end(r{…})|F2:side(c1[c4,c2])}"
    }
  }
}
```

## In the reference

`coordinate_system` is construction geometry: a frame with its origin at a point and its axes along edges, axes or faces, for sketches, joints, Align and exports. It is named `CoordinateSystem1`, `CoordinateSystem2`, ...

```json
{"type": "coordinate_system",
 "origin": {"body": "F2.b0", "vertex": "V{F2:end(r{…})|F2:side(c1[c4,c2])|F2:side(c2[c1,c3])}"},
 "z_axis": {"body": "F2.b0", "edge": "E{F2:end(r{…})|F2:side(c1[c4,c2])}"},
 "x_axis": {"body": "F2.b0", "edge": "E{F2:side(c1[c4,c2])|F2:side(c2[c1,c3])}"},
 "flip_z": false, "flip_x": false, "offset": "0 mm", "angle": "0 deg"}
```

| Field | Takes | Default |
|---|---|---|
| `origin` | a point ([geometric references](../topics/feature-definitions.md#construction_plane-construction_axis-construction_point)): a vertex, a construction point, the origin point, a sketch point, a circular edge (its center) or a straight one (its middle) | required |
| `z_axis` | a direction: an edge (straight, or a circle's axis), an origin or construction axis, a sketch line, a plane's normal (an origin or construction plane, a planar face, another coordinate system: its Z), a cylinder's, cone's or torus's axis | the component's Z |
| `x_axis` | a direction as `z_axis`, turned square to Z (projected onto the plane normal to it) | the component's X so turned (its Y when X is along Z) |
| `flip_z`, `flip_x` | turn that axis round; Y follows (the frame stays right-handed) | false |
| `offset` | along Z, mm (a value or expression) | 0 |
| `angle` | about Z (turns X and Y), after the flips | 0 |

- **Directions.** A straight edge points away from the origin: from its end nearer the origin to the other one, so that edges picked at a corner run into the body. Any other reference keeps its own direction (a face's outward normal, an axis's direction, a circle's axis).
- **Its datum** is a plane with the frame (as a joint origin's): the `datum` and `datums` queries give `type` `plane`, `origin`, `x_axis`, `y_axis` and `normal` (Z). So everything that takes a plane with its frame takes it: a sketch on it (`sketch.create` with `"plane": "F5"`: the sketch's x and y along the frame's X and Y), a joint's or joint origin's geometry (the frame itself), Align's plane, and another coordinate system's `z_axis` (its Z).
- It follows its references through the timeline (topological names as elsewhere): an edit or a parameter that moves the corner or turns the edges moves the frame. The references are geometry of the feature's own component, in its coordinates.
- It makes no body; it has a light bulb as construction geometry has (`set_feature_visible`; View › Show's construction hides it with the rest), and its datum is not kept in the result store. It has no path limits and no `drawn` extent.
- **Refusals**: a point, a vertex or a body for an axis (`origin is a point, which gives no direction for an axis`; `… is not an axis, an edge or a face with an axis`); something not a point for the origin; the same reference for both axes (`… is selected twice`). Evaluation fails for an X axis along Z (`the X axis is along the Z axis: pick an X axis across it`) and for a face neither planar nor round about an axis.
- Move/Copy takes a coordinate system whole as a frame to move from or to ([Coordinate System to Coordinate System; moved feature curves](../topics/feature-definitions.md#coordinate-system-to-coordinate-system)).

#### Exports in a frame

`export`'s `coordinates` takes `{"frame": <coordinate system>}` (its uid or name, [Feature names are not unique](../topics/commands.md#feature-names-are-not-unique)): the bodies are written where the design shows them, taken into the frame: a point at the frame's origin is written at (0, 0, 0), one along its X at (d, 0, 0).

```json
{"cmd": "export", "path": "for-cam.step", "coordinates": {"frame": "CoordinateSystem1"}}
```

- STEP, IGES, BRep and OBJ: each placement the kernel writes ([Coordinates and placements of exports](../topics/import-and-export.md#coordinates-and-placements-of-exports)) is the design's placement followed by the move into the frame, so a body of the root is a placed instance of its part in a STEP file, as a moved component's body is; the geometry itself is not changed. STL and 3MF place their meshes the same way.
- A coordinate system of a component is taken where the component's first occurrence places it (where the view shows it).
- Refused: a feature that is no coordinate system (`Sketch1 is not a coordinate system`), a name no feature has (`there is no coordinate system Nowhere`), one without a frame at the marker (rolled back, suppressed or failed: `CoordinateSystem1 has no frame at the timeline marker`), a USDZ file (`a USDZ file keeps the design's coordinates`), and the bodies on the print bed (`on_bed`, `plates`, `plan`: `bodies are put on the print bed from the design's coordinates, not in a coordinate system`).
- `mitcad-cli export … --coordinates <coordinate system>` sends it.
