# `sketch3d.add_dimension`

Adds a dimension, driving or driven.

A command of [3D sketch commands › Relations and dimensions of 3D sketches](../topics/3d-sketch-commands.md#relations-and-dimensions-of-3d-sketches). Run as `{"cmd": "sketch3d.add_dimension", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `dimension` | object |  |  | yes | What it measures, as in the definition without id and value |
| `sketch` | string |  |  | yes | The 3D sketch (its uid) |
| `driven` | boolean |  | `false` | no | Only measures (takes no value) |
| `value` | number or string | mm or rad |  | no | Its value; left out: what it measures now: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |

## Example

```json
{
  "cmd": "sketch3d.add_dimension",
  "dimension": {
    "line": "c3",
    "type": "length"
  },
  "sketch": "F1",
  "value": 40
}
```

## Result

made.

`made` the dimension; a driving one's value is a parameter owned by the sketch, or the named parameter given; `Add Dimension`

## Also described in

- [Kinds of sketch constraints › Constraints and dimensions on control polygon segments](../topics/kinds-of-sketch-constraints.md#constraints-and-dimensions-on-control-polygon-segments)
- [Feature definitions › spatial_sketch › Curves, relations and dimensions of a 3D sketch](../topics/feature-definitions.md#curves-relations-and-dimensions-of-a-3d-sketch)
- [3D sketch commands › Drawing in a 3D sketch › The application's drawing tools](../topics/3d-sketch-commands.md#the-applications-drawing-tools)
- [3D sketch commands › Editing 3D sketches › Editing in the application](../topics/3d-sketch-commands.md#editing-in-the-application)
