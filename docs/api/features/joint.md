# `joint`

The feature type `joint`.

A feature definition of type `joint` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Joints › Joint features › Joint feature: joint](../topics/joints.md#joint-feature-joint).

## Fields

The section below describes its fields.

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
```

- **Fields.** Named `Joint<n>`: `kind`, `slide_axis` (sliders only), `a`, `b` ([origins](../topics/joints.md#joint-origins)), `x_offset` and `y_offset` (across z), `offset` (along z), `angle` (about z), `flip`, `limits`, `position`, `start`, `offset_from`, `place`. `x_offset`, `y_offset`, `offset` and `angle` default to 0, `flip` to false.
- **`place`.** Where origin `b` lies on the flat face it names, written by Mount Component ([Mount Component on a flat face](../topics/mount-component-on-a-flat-face.md#where-it-lies)): two straight edges (`edge1`, `edge2`) or a round edge's center (`center`), `distance1` and `distance2` from them (the face's middle without either), `align` (the edge x runs along) or `toward` (the round edge x points to). Each edge is an origin of `b`'s occurrence. Left out, origin `b` is the face's own.
- **`offset_from`.** Per offset (`x_offset`, `y_offset`, `offset`), the two references it is measured between, so that 0 mm keeps two faces flush whatever the components' sizes ([Offsets measured from faces](../topics/offsets-measured-from-faces.md)). Left out, every offset is the plain value along the joint's axis, as before.
- **`x_offset`, `y_offset`.** Lengths, [values](../topics/values.md) (numbers, parameters or expressions; slots `x_offset` and `y_offset`, parameters in the parameters table like `offset`'s). Each is written to the design file only when given, and `edit_feature` changes them as any value; a joint without them has both at 0. They move origin `a` across the joint's z, so that two rails joined at their edges, each origin at its edge's middle, lie flush across the edge as well as along it. The joints the `.f3d` and other imports and BUILD make have offsets 0; `as_built_joint` and `joint_origin` have no X or Y offset.
- **Two occurrences.** The two origins must be on different occurrences (`a and b are on the same occurrence (O2)`), and at most one may be the component's own geometry (`a joint connects occurrences: a and b are both the component's own geometry`).
- **`limits`.** Per free motion of the kind, `{"min", "max", "rest", "return_on_release"}`, each optional; `min`, `max` and `rest` are [values](../topics/values.md) (parameters and expressions: a turn's slots are angles, `limits.rz.min_angle`, a slide's lengths, `limits.tz.min`). min ≤ rest ≤ max is checked when the joint is added or edited (`limits of rz: the minimum is greater than the maximum`, `limits of rz: the rest value is outside the limits`), and a parameter change that breaks it fails the joint. `return_on_release` (true or false, default false) sends the motion back to its rest value when a drag lets go; it needs a `rest` value (`limits of tz: returning on release needs a rest value`), and a constraint set's row limits do not take it ([Return to the rest value on release](../topics/joints.md#return-to-the-rest-value-on-release)).
- **`position`.** Per free motion of the kind, the value it is driven to (a [value](../topics/values.md): `position.rz.position_angle`, `position.tz.position`), within its limits (checked like `rest`: `the position of rz is outside its limits`). `drive_joint` and `drag_occurrence` set it.
- **Driven and free.** A free motion is **driven** (held at a value) by its `position`, else by its `rest` value; without either it is **free**: it moves as the joints need, stays within its limits, and otherwise stays where it is. Driven values say where a motion is, not whether it can move: degrees of freedom leave them out.
- **`start`.** Per free motion of the kind, a number (mm, radians): where the motion is when the joint places its moving side, instead of the value nearest to where that side is. The application's Joint command writes 0 for every free motion of a new joint, so that the moving side goes where its origin meets the other at the offset and angle (a cylindrical joint's offset then moves it), and `drag_occurrence` writes the values a drag leaves its free motions at. Unused for a driven motion (its `position` or `rest`), for a joint that closes a loop (the solver iterates those from where the occurrences are) and when a later joint's solve places the joint again where it holds (it starts at the values it is at there); kept within the motion's limits. A joint without it (designs saved without it, imports, `add_joint` without it) keeps its free motions nearest to where the moving side is, so that its offset along a free slide only shifts the slide's value.
