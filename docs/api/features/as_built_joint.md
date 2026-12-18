# `as_built_joint`

The feature type `as_built_joint`.

A feature definition of type `as_built_joint` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Joints › Feature definitions](../topics/joints.md#feature-definitions).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `joint` |  |  | `to 0 and false` | no | (named `Joint<n>`): `kind`, `slide_axis` (sliders only), `a`, `b`, `offset` (along z, a length), `angle` (about z), `flip`, `limits`, `position`, `start`; `offset`, `angle` and `flip` default to 0 and false. |
| `limits` |  |  |  | no | per free motion of the kind, `{"min", "max", "rest"}`, each optional and a value (parameters and expressions: a turn's slots are angles, `limits.rz.min_angle`, a slide's lengths, `limits.tz.min`).… |
| `position` |  |  |  |  | per free motion of the kind, the value it is driven to (a [value](../topics/values.md): `position.rz.position_angle`, `position.tz.position`), within its limits (checked like `rest`). |
| `start` | value | mm or rad |  |  | per free motion of the kind, a number (mm, radians): where the motion is when the joint places its moving side, instead of the value nearest to where that side is. |
| `as_built_joint` |  |  |  | no | (`AsBuiltJoint<n>`): two occurrence paths `a` and `b` joined where they are: `relative` is `a`'s placement in `b`'s coordinates when it was made (rows of a rotation and a translation;… |
| `joint_origin` |  |  |  |  | (`JointOrigin<n>`): construction geometry of its component, a frame on `geometry` (as an origin's) with `frame_override`, then moved by `angle` about and `offset` along its z axis and turned over by `flip`. |
| `rigid_group` |  |  |  |  | (`RigidGroup<n>`): two or more occurrences placed in the feature's component (uids, `"O3"`), or two or more parts of one Flexible placement in it (paths through it, `"O1/O4"`, all with the same chain… |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

```json
{"type": "joint", "kind": "revolute",
 "a": {"occurrence": "O2", "geometry": {"body": "F4.b0", "face": "F4:start(r{…})"}},
 "b": {"occurrence": "O1", "geometry": {"body": "F2.b0", "face": "F2:end(r{…})"}},
 "offset": 0, "angle": 0, "flip": true,
 "limits": {"rz": {"min": "-90 deg", "max": "90 deg", "rest": "30 deg"}},
 "position": {"rz": "45 deg"}}
{"type": "joint", "kind": "cylindrical", "a": {…}, "b": {…}, "offset": 300,
 "start": {"tz": 0, "rz": 0}}
{"type": "as_built_joint", "kind": "revolute", "a": "O2", "b": "O1",
 "origin": {"occurrence": "O2", "geometry": "F9"},
 "relative": [[1, 0, 0, 100], [0, 1, 0, 0], [0, 0, 1, 0]], "limits": {}}
{"type": "joint_origin", "geometry": {"body": "F2.b0", "face": "F2:end(r{…})"},
 "frame_override": {"origin": [5, 5, 10]}, "offset": 0, "angle": 0, "flip": false}
{"type": "rigid_group", "occurrences": ["O2", "O3"]}
```

## In the reference

```json
{"type": "joint", "kind": "revolute",
 "a": {"occurrence": "O2", "geometry": {"body": "F4.b0", "face": "F4:start(r{…})"}},
 "b": {"occurrence": "O1", "geometry": {"body": "F2.b0", "face": "F2:end(r{…})"}},
 "offset": 0, "angle": 0, "flip": true,
 "limits": {"rz": {"min": "-90 deg", "max": "90 deg", "rest": "30 deg"}},
 "position": {"rz": "45 deg"}}
{"type": "joint", "kind": "cylindrical", "a": {…}, "b": {…}, "offset": 300,
 "start": {"tz": 0, "rz": 0}}
{"type": "as_built_joint", "kind": "revolute", "a": "O2", "b": "O1",
 "origin": {"occurrence": "O2", "geometry": "F9"},
 "relative": [[1, 0, 0, 100], [0, 1, 0, 0], [0, 0, 1, 0]], "limits": {}}
{"type": "joint_origin", "geometry": {"body": "F2.b0", "face": "F2:end(r{…})"},
 "frame_override": {"origin": [5, 5, 10]}, "offset": 0, "angle": 0, "flip": false}
{"type": "rigid_group", "occurrences": ["O2", "O3"]}
```

- `joint` (named `Joint<n>`): `kind`, `slide_axis` (sliders only), `a`, `b`, `offset` (along z, a length), `angle` (about z), `flip`, `limits`, `position`, `start`; `offset`, `angle` and `flip` default to 0 and false. The two origins must be on different occurrences, and at most one may be the component's own geometry.
- `limits`: per free motion of the kind, `{"min", "max", "rest"}`, each optional and a [value](../topics/values.md) (parameters and expressions: a turn's slots are angles, `limits.rz.min_angle`, a slide's lengths, `limits.tz.min`). min ≤ rest ≤ max is checked when the joint is added or edited, and a parameter change that breaks it fails the joint. `return_on_release` (true/false) sends the motion back to its rest value when a drag lets go.
- `position`: per free motion of the kind, the value it is driven to (a [value](../topics/values.md): `position.rz.position_angle`, `position.tz.position`), within its limits (checked like `rest`). `drive_joint` and `drag_occurrence` set it.
- A free motion is **driven** (held at a value) by its `position`, else by its `rest` value; without either it is **free**: it moves as the joints need, stays within its limits, and otherwise stays where it is. Driven values say where a motion is, not whether it can move: degrees of freedom leave them out.
- `start`: per free motion of the kind, a number (mm, radians): where the motion is when the joint places its moving side, instead of the value nearest to where that side is. The application's Joint command writes 0 for every free motion of a new joint, so that the moving side goes where its origin meets the other at the offset and angle (a cylindrical joint's offset then moves it), and `drag_occurrence` writes the values a drag leaves its free motions at. Unused for a driven motion (its `position` or `rest`), for a joint that closes a loop (the solver iterates those from where the occurrences are) and when a later joint's solve places the joint again where it holds (it starts at the values it is at there); kept within the motion's limits. A joint without it (older designs, imports, `add_joint` without it) keeps its free motions nearest to where the moving side is, so that its offset along a free slide only shifts the slide's value.
- `as_built_joint` (`AsBuiltJoint<n>`): two occurrence paths `a` and `b` joined where they are: `relative` is `a`'s placement in `b`'s coordinates when it was made (rows of a rotation and a translation; `add_as_built_joint` records it; without it the joint takes the placements as they are at its point of the timeline). `origin` (optional, an origin as above) is the frame of the free motions, `b`'s coordinates without it; an origin on `a`'s side is taken where the recorded relation puts it. The joint holds when `a`'s displacement from where the recorded relation puts it is the kind's motions in that frame (values 0 at the recorded relation). Same kinds, limits and position.
- `joint_origin` (`JointOrigin<n>`): construction geometry of its component, a frame on `geometry` (as an origin's) with `frame_override`, then moved by `angle` about and `offset` along its z axis and turned over by `flip`. Its datum is a plane with that frame (the `datums` query; a sketch can be placed on it); joints use it as `"F9"`. It has a light bulb like construction geometry. With `mount` it is a mount frame of the part (Mount frames); its `pitch`, `cells` and `footprint` are numbers or values of the parameters.
- `rigid_group` (`RigidGroup<n>`): two or more occurrences placed in the feature's component (uids, `"O3"`), or two or more parts of one Flexible placement in it (paths through it, `"O1/O4"`, all with the same chain of Flexible placements: Rigid groups on the parts of Flexible placements), that move as one from its point of the timeline: the joints after it move them together, and a `move_occurrence` of one member moves the others by the same motion (`capture_position` sets each occurrence it lists). A group with a grounded member stays where it is: a move of another member fails (`Base:1 is grounded`). `relative` (rows of a rotation and a translation per member after the first, in the first member's coordinates; recorded at the marker when the group is added or its members change) holds the members there from the group's point on, also when the joints before it moved them apart (Rigid Groups hold where they were made).
- Joint features recompute nothing of the bodies and are never written to the result store.
