# `sketch3d.add_line`

A line.

A command of [3D sketches: `spatial_sketch` and `sketch3d`](../topics/3d-sketches-spatial_sketch-and-sketch3d.md). Run as `{"cmd": "sketch3d.add_line", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `end` | string or array of number or string | mm |  | yes | Its end: an existing point "p<n>", or [x, y, z] in the sketch's frame for a new point; a coordinate is a number (mm) or a text, an expression of parameters ("w", "w/2", "h + 3"), kept as a dimension from the sketch's origin so that the point follows the parameters (model_reference {"section": "Point coordinates as expressions"}) |
| `sketch` | string |  |  | yes | The 3D sketch (its uid) |
| `start` | string or array of number or string | mm |  | yes | Its start: an existing point "p<n>", or [x, y, z] in the sketch's frame for a new point; a coordinate is a number (mm) or a text, an expression of parameters ("w", "w/2", "h + 3"), kept as a dimension from the sketch's origin so that the point follows the parameters (model_reference {"section": "Point coordinates as expressions"}) |
| `axis` | one of `x`, `y`, `z` |  |  | no | Kept along this frame axis |
| `construction` | boolean |  | `false` | no | A construction line |
| `end_source` | string or object |  |  | no | Attaches the end: "origin", or an object that names its kind by its keys ({"body", "vertex"}, {"body", "edge", "at"}, {"body", "face"}, {"sketch", "point"}, {"sketch", "curve", "at"}, {"feature"}), with "occurrence" (and "context") for another component's geometry |
| `frame` | object |  |  | no | A rotated placement plane {"x", "normal"}: axis and offsets along its axes |
| `length` | number or string | mm or rad |  | no | A driving true length: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `offsets` | array of number or string or null |  |  | no | Driving signed offsets from start to end along X, Y and Z; null leaves one free |
| `sense` | one of `positive`, `negative` |  | `positive` | no | Along the axis from start to end |
| `start_source` | string or object |  |  | no | Attaches the start: "origin", or an object that names its kind by its keys ({"body", "vertex"}, {"body", "edge", "at"}, {"body", "face"}, {"sketch", "point"}, {"sketch", "curve", "at"}, {"feature"}), with "occurrence" (and "context") for another component's geometry |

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

made, start, end.

`made` the line, `start`, `end`; a new end starts where the axis and length or the offsets put it

## Also described in

- [3D sketches: `spatial_sketch` and `sketch3d` › Linked references of 3D sketches](../topics/3d-sketches-spatial_sketch-and-sketch3d.md#linked-references-of-3d-sketches)
- [3D sketches: `spatial_sketch` and `sketch3d` › Points on faces of 3D sketches](../topics/3d-sketches-spatial_sketch-and-sketch3d.md#points-on-faces-of-3d-sketches)
- [3D sketches: `spatial_sketch` and `sketch3d` › Shapes and lines on a rotated plane of 3D sketches](../topics/3d-sketches-spatial_sketch-and-sketch3d.md#shapes-and-lines-on-a-rotated-plane-of-3d-sketches)
- [Point coordinates as expressions in 3D sketches](../topics/point-coordinates-as-expressions-in-3d-sketches.md)
