# `sketch3d.add_arc`

An arc, counter-clockwise about its normal.

A command of [3D sketch commands › Drawing in a 3D sketch](../topics/3d-sketch-commands.md#drawing-in-a-3d-sketch). Run as `{"cmd": "sketch3d.add_arc", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `end` | string or array of number or string | mm |  | yes | Its end: an existing point "p<n>", or [x, y, z] in the sketch's frame for a new point; a coordinate is a number (mm) or a text, an expression of parameters ("w", "w/2", "h + 3"), kept as a dimension from the sketch's origin so that the point follows the parameters (model_reference {"section": "Point coordinates as expressions"}) |
| `mode` | one of `three_point`, `center`, `tangent` |  |  | yes | three_point (through), center (center, normal or normal_axis) or tangent (from) |
| `sketch` | string |  |  | yes | The 3D sketch (its uid) |
| `start` | string or array of number or string | mm |  | yes | Its start: an existing point "p<n>", or [x, y, z] in the sketch's frame for a new point; a coordinate is a number (mm) or a text, an expression of parameters ("w", "w/2", "h + 3"), kept as a dimension from the sketch's origin so that the point follows the parameters (model_reference {"section": "Point coordinates as expressions"}) |
| `arc_length` | number or string | mm or rad |  | no | A driving arc length: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `center` | string or array of number or string | mm |  | no | center: its center: an existing point "p<n>", or [x, y, z] in the sketch's frame for a new point; a coordinate is a number (mm) or a text, an expression of parameters ("w", "w/2", "h + 3"), kept as a dimension from the sketch's origin so that the point follows the parameters (model_reference {"section": "Point coordinates as expressions"}) |
| `construction` | boolean |  | `false` | no | A construction arc |
| `end_source` | string or object |  |  | no | Attaches the end: "origin", or an object that names its kind by its keys ({"body", "vertex"}, {"body", "edge", "at"}, {"body", "face"}, {"sketch", "point"}, {"sketch", "curve", "at"}, {"feature"}), with "occurrence" (and "context") for another component's geometry |
| `from` | string |  |  | no | tangent: the curve whose end start is (c<n>) |
| `normal` | array of number |  |  | no | center: its normal: [x, y, z] in the sketch's frame (numbers only) |
| `normal_axis` | one of `x`, `y`, `z` |  |  | no | Keep Plane: the normal along this frame axis |
| `normal_sense` | one of `positive`, `negative` |  | `positive` | no | The normal's sense |
| `radius` | number or string | mm or rad |  | no | A driving radius: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `start_source` | string or object |  |  | no | Attaches the start: "origin", or an object that names its kind by its keys ({"body", "vertex"}, {"body", "edge", "at"}, {"body", "face"}, {"sketch", "point"}, {"sketch", "curve", "at"}, {"feature"}), with "occurrence" (and "context") for another component's geometry |
| `through` | array of number |  |  | no | three_point: a place it passes (no point is made there): [x, y, z] in the sketch's frame (numbers only) |
| `unlink_if_moved` | boolean |  | `false` | no | While the sketch is edited: a source that a later feature (a joint) moves relative to the sketch's component is left out and the point stays where it is given, instead of refused; notes say so |

## Example

```json
{
  "cmd": "sketch3d.add_arc",
  "end": [
    10,
    0,
    0
  ],
  "mode": "three_point",
  "sketch": "F1",
  "start": [
    0,
    0,
    0
  ],
  "through": [
    5,
    5,
    0
  ]
}
```

## Result

made, center, start, end.

`made` the arc, `center`, `start`, `end`; it runs counter-clockwise about its normal from start to end; `Add Arc`

## Also described in

- [Geometry a later feature moves](../topics/geometry-a-later-feature-moves.md)
- [3D sketch commands › Drawing in a 3D sketch › Coordinates written as expressions](../topics/3d-sketch-commands.md#coordinates-written-as-expressions)
- [3D sketch commands › Linked references of 3D sketches](../topics/3d-sketch-commands.md#linked-references-of-3d-sketches)
