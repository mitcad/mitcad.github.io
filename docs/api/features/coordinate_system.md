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
| `origin` | a point ([geometric references](../topics/feature-definitions.md#construction_plane-construction_axis-construction_point)): a vertex, a construction point, the origin point, a sketch point, a circular edge (its center) or a straight one (its middle), a circle or an arc of a 2D or 3D sketch (its center) | required |
| `z_axis` | a direction: an edge (straight, or a circle's axis), an origin or construction axis, a sketch line, a circle or an arc of a 2D or 3D sketch (its axis), a curve feature's straight curve (`{"feature": "F4"}`, [References to geometry](../topics/references-to-geometry.md)), a plane's normal (an origin or construction plane, a planar face, another coordinate system: its Z), a cylinder's, cone's or torus's axis, or a point (a vertex, a construction point, the origin point, a sketch point, a fixed point: the direction from `origin` to it) | the component's Z |
| `x_axis` | a direction as `z_axis`, turned square to Z (projected onto the plane normal to it) | the component's X so turned (its Y when X is along Z) |
| `y_axis` | a direction as `z_axis`, given instead of `z_axis` or `x_axis`: with `x_axis` and without `z_axis`, Y is turned square to X and Z follows as X × Y; with `z_axis` (or the component's Z) and without `x_axis`, Y is turned square to Z and X follows as Y × Z | none |
| `flip_z`, `flip_x`, `flip_y` | turn that axis round and the axis that follows with it (Y with Z and X, Z with X and Y, X with Z and Y), so the frame stays right-handed | false |
| `offset` | along Z, mm (a value or expression) | 0 |
| `angle` | about Z (turns X and Y), after the flips | 0 |

```json
{"type": "coordinate_system", "origin": "F1", "x_axis": "F2", "y_axis": {"feature": "F5"}}
```

- **Directions.** A straight edge points away from the origin: from its end nearer the origin to the other one, so that edges picked at a corner run into the body. A point gives the direction from the origin to it. Any other reference keeps its own direction (a face's outward normal, an axis's direction, a circle's axis, a curve from its start to its end).
- **Its datum** is a plane with the frame (as a joint origin's): the `datum` and `datums` queries give `type` `plane`, `origin`, `x_axis`, `y_axis` and `normal` (Z). So everything that takes a plane with its frame takes it: a sketch on it (`sketch.create` with `"plane": "F5"`: the sketch's x and y along the frame's X and Y, also with `upright`, and its YZ and XZ planes as own frames: [An upright sketch frame](../topics/sketch-commands.md#an-upright-sketch-frame)), a joint's or joint origin's geometry (the frame itself), Align's plane, and another coordinate system's `z_axis` (its Z).
- It follows its references through the timeline (topological names as elsewhere): an edit or a parameter that moves the corner or turns the edges moves the frame. The references are geometry of the feature's own component, in its coordinates.
- It makes no body; it has a light bulb as construction geometry has (`set_feature_visible`; View › Show's construction hides it with the rest), and its datum is not kept in the result store. It has no path limits and no `drawn` extent.
- **Refusals**: a body for an axis (`… is not an axis, an edge or a face with an axis`); something not a point for the origin; the same reference for two axes (`… is selected twice`); all three axes (`a frame takes two of its Z, X and Y axes: leave one of them out`); a flip of the axis that follows (`Z follows from the X and Y axes: flip X or Y instead`, and the same for Y and X); a feature that makes no curve as `{"feature"}`. Evaluation fails for an X axis along Z (`the X axis is along the Z axis: pick an X axis across it`), a Y axis along X or Z, a point at the origin as an axis (`the vertex is at the frame's origin: it gives no direction, pick a point away from it`), a curve that is not one straight line, and a face neither planar nor round about an axis.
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
