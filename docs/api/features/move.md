# `move`

A move moves bodies, and with `copy` moves copies of them, by a rigid motion; it also moves the 3D curves of earlier features.

A feature definition of type `move` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › move](../topics/feature-definitions.md#move).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `bodies` |  |  |  |  | the bodies to move, of the feature's component. |
| `transform` |  |  |  |  | the motion ([Motions of a move](../topics/feature-definitions.md#motions-of-a-move)). |
| `copy` | boolean |  | `false` | no | (default false): the moved copies are new bodies `<move>.b<j>` with faces `<move>:inst1(<face>)`, the originals stay; a copy that does not move is a copy and paste. |
| `curves` |  |  |  |  | uids of earlier features of its component that make a 3D curve, moved by the same transform ([Moved feature curves](../topics/feature-definitions.md#moved-feature-curves)). |
| `context` |  |  |  | no | (optional): the absolute path of the occurrence of the feature's component the move is seen at (`"O7"`). |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "bodies": [
      "F2.b0"
    ],
    "copy": false,
    "transform": {
      "type": "translate_xyz",
      "x": 10,
      "y": 5,
      "z": 0
    },
    "type": "move"
  }
}
```

## In the reference

A move moves bodies, and with `copy` moves copies of them, by a rigid motion; it also moves the 3D curves of earlier features.

```json
{"type": "move", "bodies": ["F2.b0"], "copy": false,
 "transform": {"type": "translate_xyz", "x": 10, "y": 5, "z": 0}}
```

- `bodies`: the bodies to move, of the feature's component. May be empty (or left out) when `curves` has curves; without curves at least one body is needed.
- `transform`: the motion ([Motions of a move](../topics/feature-definitions.md#motions-of-a-move)).
- `copy` (default false): the moved copies are new bodies `<move>.b<j>` with faces `<move>:inst1(<face>)`, the originals stay; a copy that does not move is a copy and paste. Without `copy` a moved body keeps its id and face names, and its own grain direction and direction down onto the print bed turn with it ([Directions of a moved body](../topics/directions-of-a-moved-body.md)).
- `curves`: uids of earlier features of its component that make a 3D curve, moved by the same transform ([Moved feature curves](../topics/feature-definitions.md#moved-feature-curves)).
- `context` (optional): the absolute path of the occurrence of the feature's component the move is seen at (`"O7"`). Points and axes picked in other components are taken into the feature's component through it when none of their paths passes through an occurrence of that component ([Points and axes picked in other components](../topics/feature-definitions.md#points-and-axes-picked-in-other-components)); numbers and the component's own geometry do not depend on it. Omitted, or when the path no longer ends in an occurrence of that component: its first occurrence. Move/Copy and Move Face write it when the first body or face was picked at another occurrence than the component's first. It does not keep the occurrence from being deleted.

A rotation and a translation (a `move`, an `align`) place the body as a location on its own shape: its faces keep their geometry and the display meshes they have, so the view meshes nothing again, and the body before the move is not changed. A mirror or a scale makes a transformed copy. `move_occurrence` moves occurrences by the same motions ([move_occurrence](../topics/feature-definitions.md#move_occurrence)), and `move_face` moves faces by them.

#### Motions of a move

`transform` is one of:

- `{"type": "free", "matrix": [[r00, r01, r02, tx], [r10, …], [r20, …]]}`: a rotation and a translation, in the feature's component's coordinates (the `.f3d` import's moves give one). Move/Copy's panel keeps it unchanged while its values are as loaded and writes `free_values` once one changes.
- `free_values`: a free move kept as its distances and angles ([Free move by values and its pivot](../topics/feature-definitions.md#free-move-by-values-and-its-pivot)).
- `translate_xyz` (`x`, `y`, `z`): along the component's axes.
- `translate_along` (`axis`, `distance`, optional `axis_occurrence`): along an axis (an edge's own direction).
- `rotate` (`axis`, `angle`, optional `axis_occurrence`): about an axis, right-handed.
- `point_to_point` (`from`, `to`, optional `from_occurrence`, `to_occurrence`, `along`, `origin`): takes `from` onto `to` ([Point to Point along one axis](../topics/feature-definitions.md#point-to-point-along-one-axis)); with `"origin": "middle"` from the middle of what moves, without `from` ([A move's points and its middle](../topics/a-moves-points-and-its-middle.md)).
- `point_to_position` (`point`, `x`, `y`, `z`, optional `point_occurrence`): takes `point` to the position.
- `frame_to_frame` (`from`, `to`): takes a start frame onto a target frame ([Coordinate System to Coordinate System](../topics/feature-definitions.md#coordinate-system-to-coordinate-system)).

Distances, angles and coordinates are value slots: a number, a parameter's name or an expression. The `*_occurrence` fields say in which occurrence a point or an axis was picked ([Points and axes picked in other components](../topics/feature-definitions.md#points-and-axes-picked-in-other-components)); they are written only when set.

#### Point to Point along one axis

`point_to_point` takes `along`: `all` (the default, left out of the definition: the whole motion), `x`, `y` or `z`, the axes of the move's component (the component that holds the moved bodies; for a `move_occurrence` the parent of the moved occurrences). With an axis the move keeps only that component of `to - from`, the others exactly 0: a cylinder taken from a vertex or its round bottom edge (the circle's centre) to a block's top corner with `"along": "z"` is lowered or raised onto the top's level without moving sideways, and several bodies moved to one face's level stay where they are in X and Y. A copy follows the same rule; `move_face` takes it alike. Any other word is refused when the definition is read. A preview's `motion` reports the points as resolved (the app keeps the axis itself).

```json
{"type": "move", "bodies": ["F2.b0"],
 "transform": {"type": "point_to_point", "along": "z",
   "from": {"body": "F2.b0", "edge": "E{F2:bottom|F2:side0}"},
   "to": {"body": "F1.b0", "vertex": "V{F1:side1|F1:side2|F1:top}"}}}
```

#### Points and axes picked in other components

A point or an axis of a motion may be geometry of another component, picked where an occurrence shows it: `from_occurrence`, `to_occurrence`, `point_occurrence` or `axis_occurrence` beside the reference is that occurrence's absolute path from the root (`"O1/O4"`; `""` the root), as `pattern_at_points` gives its points' occurrences. `move`, `move_occurrence` and `move_face` take them alike:

```json
{"type": "move_occurrence", "occurrences": ["O2"],
 "transform": {"type": "point_to_point",
   "from": {"body": "F2.b0", "vertex": "V{…}"}, "from_occurrence": "O2",
   "to": {"body": "F2.b0", "vertex": "V{…}"}, "to_occurrence": "O1"}}
```

- The reference is resolved in the component the path ends in (a vertex of its body, a sketch point or construction point of it), placed where the occurrence puts it at the feature's point of the timeline, and taken into the coordinates of the feature's component through the occurrence of that component that the first of the move's paths (`from_occurrence`, `to_occurrence`, `point_occurrence`, `axis_occurrence`, in that order) passes through; else through the occurrence a `move_occurrence` records in `parent_occurrence` ([move_occurrence](../topics/feature-definitions.md#move_occurrence)), a `move` or a `move_face` in `context`; else through its first occurrence. A part moved in a parent component used twice, with its point picked through the second occurrence of the parent (`"from_occurrence": "O7/O3"`, O7 that occurrence), lands on the picked target where that occurrence shows it; the parent's other occurrences show the same new placement in the parent.
- A root-level point or axis (`""`) of a move that works in a deeper component (a part picked inside a sub-assembly moves in its parent) is written with the root path, so that it is read in the design's coordinates; without a path it would be read as geometry of the move's own component.
- So two copies of one component are told apart, and the move follows when either occurrence moves later. A point on an occurrence the feature itself moves is where it was before this motion.
- Sketches and construction geometry must be in the component the path ends in (`Sketch1 is in B, not in Root`); a path that leads nowhere fails the feature.
- Without an occurrence a reference is in the feature's component's coordinates, and a body of another component fails the feature (`body F2.b0 (from Extrude1) belongs to Part; …`).
- Moving an occurrence a path runs through to another parent is refused.

#### Coordinate System to Coordinate System

`frame_to_frame` is the rigid motion that takes the start frame `from` onto the target frame `to`: its origin onto the target's origin and its X, Y and Z along the target's (a point at (x, y, z) in the start frame goes to (x, y, z) in the target frame). `move`, `move_occurrence` and `move_face` take it. Each frame is either

- `coordinate_system`: a frame picked whole: the datum of a Coordinate System, a joint origin or a construction plane (`"F5"`), an origin plane (`"xy"`, its X and Y and normal) or a derived part's mount frame; or
- `origin` with optional `z_axis` and `x_axis`, read as a [coordinate_system](../topics/feature-definitions.md#coordinate_system) feature reads them: `origin` a point (a vertex, a construction, origin or sketch point, a circular edge's center, a sketch circle's center), `z_axis` and `x_axis` an edge, an axis, a plane's or flat face's normal, a round face's axis, a sketch circle's axis, a curve feature's straight curve (`{"feature": "F4"}`) or a point, the direction from `origin` to it (a straight edge pointing away from the origin), X turned square to Z, either left out for the component's own (a frame of Move takes no `y_axis`);

and takes

- `flip_z`, `flip_x` (false by default, left out of the definition): turn that axis round after it is found, Y following, so that the frame stays right-handed;
- `offset` and `angle` (values or expressions, mm and radians; left out: 0), as a `coordinate_system` feature's: after the flips, `offset` moves the frame's origin along its Z and `angle` turns its X and Y about Z, right-handed, on a frame picked whole and on one defined from a point and axes alike. Their slots are `transform.from_offset`, `transform.from_angle`, `transform.to_offset` and `transform.to_angle` (an angle of more than one turn is warned about, as a Rotate's);
- occurrence paths beside its references, as Point to Point's points have them: `coordinate_system_occurrence`, `origin_occurrence`, `z_axis_occurrence`, `x_axis_occurrence` (absolute, `""` the root), left out for geometry of the feature's own component. A reference with a path is read in the component the path ends in, where that occurrence places it, and taken into the feature's component's coordinates through its occurrence on the move's picked paths, as a point of Point to Point is; a straight edge still points away from the frame's origin. Construction geometry, sketches and coordinate systems a reference names must be in the component its path ends in, else the move is refused (`CoordinateSystem1 is in Base, not in …`).

The frames follow the geometry they are made of: a body moved onto a frame on another body's face follows that body's size, and its occurrence when it is picked through one.

```json
{"type": "move", "bodies": ["F4.b0"],
 "transform": {"type": "frame_to_frame",
   "from": {"origin": {"body": "F4.b0", "vertex": "V{…}"}},
   "to": {"origin": {"body": "F2.b0", "vertex": "V{…}"},
          "z_axis": {"body": "F2.b0", "face": "F2:end(…)"},
          "x_axis": {"body": "F2.b0", "edge": "E{…}"}, "flip_x": true}}}
```

```json
{"type": "move", "bodies": ["F4.b0"],
 "transform": {"type": "frame_to_frame",
   "from": {"origin": {"body": "F4.b0", "vertex": "V{…}"}, "offset": 5},
   "to": {"origin": {"body": "F2.b0", "vertex": "V{…}"}, "origin_occurrence": "O1",
          "z_axis": {"body": "F2.b0", "face": "F2:end(…)"}, "z_axis_occurrence": "O1",
          "angle": "90 deg"}}}
```

Refused when the definition is checked, in words: a frame given both ways (`the start frame is either a coordinate system or a point with axes, not both`) or not at all (`the start frame is not given: …`), a `coordinate_system` with `z_axis` or `x_axis` (`… takes its axes from its coordinate system: leave its own axes out`), a `coordinate_system` that is not a frame (an axis, a point, a face: `the target frame: it has no axes of its own: pick a coordinate system, a joint origin or a construction plane`; the face [Replace Component](../topics/replace-component.md) marks a frame without a counterpart with is taken, and the move fails on it until it is given another), and the checks of a Coordinate System's references. The feature fails when evaluated with the frame named, for example `the target frame: the X axis is along the Z axis: pick an X axis across it`. A preview reports no `motion` for it (nothing to drag).

The occurrence paths are kept as the move's other picked paths are: Copy and Paste of a component, Make Component and the replacement of a component follow them, and so does a design they reference (`referenced_occurrences`). Save as Component fixes a frame reference outside the saved component where the frame is at the timeline marker: a `coordinate_system` becomes a fixed plane with its X (`{"origin", "normal", "x_axis"}`, accepted as a frame for this), its flips folded in, its offset and angle kept; a frame of a point and axes keeps its references inside the saved component and fixes only the ones outside ([Save as Component](../topics/saving-a-component-as-a-design.md)).

#### Free move by values and its pivot

`free_values` is a free move kept as its distances and angles, so that a parameter or an expression in them stays and a change of the parameter moves again (Move/Copy's and Move Face's Free Move give it). `move`, `move_occurrence` and `move_face` take it.

```json
{"type": "move", "bodies": ["F2.b0"],
 "transform": {"type": "free_values", "x": "dist", "y": 0, "z": "dist / 10",
               "x_angle": 0, "y_angle": 0, "z_angle": "90 deg",
               "pivot": [30, 20, 10]}}
{"type": "move_occurrence", "occurrences": ["O1"],
 "transform": {"type": "free_values", "x": 5, "y": 0, "z": 0,
               "x_angle": 0, "y_angle": 0, "z_angle": "90 deg",
               "pivot": [100, 0, 0], "pivot_kind": "component_origin"}}
{"type": "move", "bodies": ["F2.b0"],
 "transform": {"type": "free_values", "x": 0, "y": 0, "z": 0,
               "x_angle": 0, "y_angle": 0, "z_angle": "90 deg",
               "pivot_kind": "point", "pivot_point": "F3"}}
```

- `x`, `y`, `z` (mm) and `x_angle`, `y_angle`, `z_angle` (radians, or a text with a unit) are value slots (`transform.x`, `transform.x_angle`, …), each a number, a parameter's name or an expression, registered and resolved as `translate_xyz`'s values are.
- The motion is `p -> A R Aᵀ (p - pivot) + pivot + A (x, y, z)` with `R = Rz Ry Rx`: turned about X, then Y, then Z (right-handed, about the pivot), then moved, as the panel's handles show it.
- `pivot` (optional, the origin when left out) is in the coordinates of the feature's component, as a `free` matrix is.
- `pivot_kind`: what the panel's **Pivot** chose, so that Move/Copy's and Pose Component's panel opens with it again: `middle` (the default, left out when written), `component_origin` or `point`. With `middle` the panel writes the middle of what moves, where the feature finds it, as `pivot`; with `component_origin` the origin of the first moved occurrence where it is placed in the feature's component (for bodies the origin of the feature's component).
- With `point`, `pivot_point` is the pivot: a point reference as Point to Point's `from` (a vertex, a construction or sketch point, the origin, a circular edge for its center), with `pivot_point_occurrence` when it was picked in another component's occurrence. The model resolves it where the feature finds it, so the move follows the point when it moves; `pivot` is not used. Save as Component freezes a point of another component as the fixed point there, as it does Point to Point's points.
- `axes` (optional, the rows of a rotation, the identity when left out) is written only when the coordinates under the feature are turned: Reorient Design and a move of the occurrence into another component (`reparent_occurrence`) turn the pivot and the axes and keep the values and their parameters, so the motion stays the one they gave.
- Refused in words: `a free move's axes must be a rotation`, `a free move about a point needs its pivot point` (`point` without `pivot_point`) and `a free move has a pivot point only when it turns about a point` (`pivot_point` with another kind).
- A `move_occurrence` of several occurrences by `free_values` is a Move by values and cannot be split by `reparent_occurrence`, as `translate_xyz` cannot.
- Move Face's Free Move has no Pivot: its panel edits only a free move about the middle.

#### Moved feature curves

A `move` takes `curves` beside `bodies`: the uids of earlier features of its component that make a 3D curve (a Helix Curve, an Intersection Curve, an Isoparametric Curve, a Blend Curve, a Reference Edges, a cosmetic weld). The curves are moved by the same transform (any motion) and are the move's own curve, as a curve feature's: later features take it as `{"feature": "<move>"}` (a Pipe's path, a projection), its pieces named `<move>:curve1`, … in the listed curves' order, and the move makes a curve (a light bulb, the `feature_curves` query). Without `copy`, the `feature_curves` query does not list a curve the move moved (while the move is before the marker and evaluates), so the view draws it only where the move put it; with `copy` both are listed. A feature that names the original curve takes it where it was. Refused: a feature that makes no curve (`one of the curves to move is a feature that makes no curve: …`), a curve listed twice; a curve of another component fails the feature, as a path of one does.

```json
{"type": "move", "bodies": [], "curves": ["F3"], "copy": true,
 "transform": {"type": "frame_to_frame", "from": {"origin": "origin"},
               "to": {"coordinate_system": "F5", "flip_z": true}}}
```

#### What a move's preview reports

A preview of a `move` or `move_occurrence` whose motion is a `rotate`, `point_to_point` or `point_to_position` adds `motion`: what the motion was worked out from, in the feature's component's coordinates: `{"type": "rotate", "origin": [x, y, z], "direction": [x, y, z]}` (the axis it turns right-handed about, a unit direction), `{"type": "point_to_point", "from": [...], "to": [...]}` or `{"type": "point_to_position", "point": [...]}`; a `free_values` motion about a picked point reports `{"type": "free_pivot", "pivot": [x, y, z]}` for the panel's handles. The app's drag of the angle or the position moves the shown bodies by it without asking the model again, about the same axis as the result. A `move_face` reports it alike, from the same resolution of its `transform`, and so does a preview that failed after its motion was worked out (a motion that moves nothing, faces that cannot follow it), so that the app's Rotate ring keeps turning about the model's axis. A `frame_to_frame` motion reports none.
