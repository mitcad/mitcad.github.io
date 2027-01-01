# `sketch3d.add_line`

A line.

A command of [3D sketch commands › Drawing in a 3D sketch](../topics/3d-sketch-commands.md#drawing-in-a-3d-sketch). Run as `{"cmd": "sketch3d.add_line", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `end` | string or array of number or string | mm |  | yes | Its end: an existing point "p<n>", or [x, y, z] in the sketch's frame for a new point; a coordinate is a number (mm) or a text, an expression of parameters ("w", "w/2", "h + 3"), kept as a dimension from the sketch's origin so that the point follows the parameters (model_reference {"section": "Point coordinates as expressions"}) |
| `sketch` | string |  |  | yes | The 3D sketch (its uid) |
| `start` | string or array of number or string | mm |  | yes | Its start: an existing point "p<n>", or [x, y, z] in the sketch's frame for a new point; a coordinate is a number (mm) or a text, an expression of parameters ("w", "w/2", "h + 3"), kept as a dimension from the sketch's origin so that the point follows the parameters (model_reference {"section": "Point coordinates as expressions"}) |
| `axis` | one of `x`, `y`, `z` |  |  | no | Kept along this frame axis |
| `construction` | boolean |  | `false` | no | A construction line |
| `end_extension` | number or string | mm or rad |  | no | How far the line runs on past end: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `end_source` | string or object |  |  | no | Attaches the end: "origin", or an object that names its kind by its keys ({"body", "vertex"}, {"body", "edge", "at"}, {"body", "face"}, {"sketch", "point"}, {"sketch", "curve", "at"}, {"feature"}), with "occurrence" (and "context") for another component's geometry |
| `frame` | object |  |  | no | A rotated placement plane {"x", "normal"}: axis and offsets along its axes |
| `length` | number or string | mm or rad |  | no | A driving true length: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `offsets` | array of number or string or null |  |  | no | Driving signed offsets from start to end along X, Y and Z; null leaves one free |
| `sense` | one of `positive`, `negative` |  | `positive` | no | Along the axis from start to end |
| `start_extension` | number or string | mm or rad |  | no | How far the line runs on past start, which then lies on it; zero or more: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `start_source` | string or object |  |  | no | Attaches the start: "origin", or an object that names its kind by its keys ({"body", "vertex"}, {"body", "edge", "at"}, {"body", "face"}, {"sketch", "point"}, {"sketch", "curve", "at"}, {"feature"}), with "occurrence" (and "context") for another component's geometry |
| `unlink_if_moved` | boolean |  | `false` | no | While the sketch is edited: a source that a later feature (a joint) moves relative to the sketch's component is left out and the point stays where it is given, instead of refused; notes say so |

## Example

```json
{
  "axis": "x",
  "cmd": "sketch3d.add_line",
  "end": [
    40,
    0,
    0
  ],
  "length": "w",
  "sketch": "F1",
  "start": [
    0,
    0,
    0
  ],
  "start_source": "origin"
}
```

## Result

made, start, end; with an extension through, the points at start and end.

`made` the line, `start`, `end`, with an extension `through`; a new end starts where the axis and length or the offsets put it; `Add Line`

## Also described in

- [Geometry a later feature moves](../topics/geometry-a-later-feature-moves.md)
- [3D sketch commands › Drawing in a 3D sketch › Lines past their points](../topics/3d-sketch-commands.md#lines-past-their-points)
- [3D sketch commands › Drawing in a 3D sketch › Coordinates written as expressions](../topics/3d-sketch-commands.md#coordinates-written-as-expressions)
- [3D sketch commands › Drawing in a 3D sketch › Shapes and lines on a rotated plane](../topics/3d-sketch-commands.md#shapes-and-lines-on-a-rotated-plane)
- [3D sketch commands › Linked references of 3D sketches](../topics/3d-sketch-commands.md#linked-references-of-3d-sketches)
