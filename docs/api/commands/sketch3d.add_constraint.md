# `sketch3d.add_constraint`

Adds a relation.

A command of [3D sketch commands › Relations and dimensions of 3D sketches](../topics/3d-sketch-commands.md#relations-and-dimensions-of-3d-sketches). Run as `{"cmd": "sketch3d.add_constraint", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `constraint` | object |  |  | yes | A relation as in the definition, without id: coincident, fix, attach, align, point_on, midpoint, tangent, equal, normal_align, on_sketch_plane, parallel, perpendicular, symmetric, concentric, curvature, on_plane; model_reference {"command": "sketch3d.add_constraint"} gives their fields |
| `sketch` | string |  |  | yes | The 3D sketch (its uid) |

## Example

```json
{
  "cmd": "sketch3d.add_constraint",
  "constraint": {
    "a": "p1",
    "b": "p4",
    "type": "coincident"
  },
  "sketch": "F1"
}
```

## Result

made.

`made` the relation (the On Sketch Plane relation it joined); `in_plane` and `in_frame` relations are a converted sketch's and the shapes' only and refused; `Add Constraint`

## Refusals and errors

- `made` the relation (the On Sketch Plane relation it joined); `in_plane` and `in_frame` relations are a converted sketch's and the shapes' only and refused; `Add Constraint`

## Also described in

- [Kinds of sketch constraints › Constraints and dimensions on control polygon segments](../topics/kinds-of-sketch-constraints.md#constraints-and-dimensions-on-control-polygon-segments)
- [Feature definitions › spatial_sketch › Curves, relations and dimensions of a 3D sketch](../topics/feature-definitions.md#curves-relations-and-dimensions-of-a-3d-sketch)
- [3D sketch commands › Drawing in a 3D sketch › Shapes and lines on a rotated plane](../topics/3d-sketch-commands.md#shapes-and-lines-on-a-rotated-plane)
- [3D sketch commands › Linked references of 3D sketches](../topics/3d-sketch-commands.md#linked-references-of-3d-sketches)
- [3D sketch commands › Editing 3D sketches › Editing in the application](../topics/3d-sketch-commands.md#editing-in-the-application)
