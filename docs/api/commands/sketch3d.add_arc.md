# `sketch3d.add_arc`

An arc, counter-clockwise about its normal.

A command of [3D sketches: `spatial_sketch` and `sketch3d`](../topics/3d-sketches-spatial_sketch-and-sketch3d.md). Run as `{"cmd": "sketch3d.add_arc", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `end` | string or array of number or string | mm |  | yes | Its end: an existing point "p<n>", or [x, y, z] in the sketch's frame for a new point; a coordinate is a number (mm) or a text, an expression of parameters ("w", "w/2", "h + 3"), kept as a dimension from the sketch's origin so that the point follows the parameters (model_reference {"section": "Point coordinates as expressions"}) |
| `mode` | one of `three_point`, `center`, `tangent` |  |  | yes | three_point (through), center (center, normal or normal_axis) or tangent (from) |
| `sketch` | string |  |  | yes | The 3D sketch (its uid) |
| `start` | string or array of number or string | mm |  | yes | Its start: an existing point "p<n>", or [x, y, z] in the sketch's frame for a new point; a coordinate is a number (mm) or a text, an expression of parameters ("w", "w/2", "h + 3"), kept as a dimension from the sketch's origin so that the point follows the parameters (model_reference {"section": "Point coordinates as expressions"}) |
| `arc_length` | number or string | mm or rad |  | no | A driving arc length: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `center` | string or array of number or string | mm |  | no | center: its centre: an existing point "p<n>", or [x, y, z] in the sketch's frame for a new point; a coordinate is a number (mm) or a text, an expression of parameters ("w", "w/2", "h + 3"), kept as a dimension from the sketch's origin so that the point follows the parameters (model_reference {"section": "Point coordinates as expressions"}) |
| `construction` | boolean |  | `false` | no | A construction arc |
| `end_source` | string or object |  |  | no | Attaches the end: "origin", or an object that names its kind by its keys ({"body", "vertex"}, {"body", "edge", "at"}, {"body", "face"}, {"sketch", "point"}, {"sketch", "curve", "at"}, {"feature"}), with "occurrence" (and "context") for another component's geometry |
| `from` | string |  |  | no | tangent: the curve whose end start is (c<n>) |
| `normal` | array of number |  |  | no | center: its normal: [x, y, z] in the sketch's frame (numbers only) |
| `normal_axis` | one of `x`, `y`, `z` |  |  | no | Keep Plane: the normal along this frame axis |
| `normal_sense` | one of `positive`, `negative` |  | `positive` | no | The normal's sense |
| `radius` | number or string | mm or rad |  | no | A driving radius: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `start_source` | string or object |  |  | no | Attaches the start: "origin", or an object that names its kind by its keys ({"body", "vertex"}, {"body", "edge", "at"}, {"body", "face"}, {"sketch", "point"}, {"sketch", "curve", "at"}, {"feature"}), with "occurrence" (and "context") for another component's geometry |
| `through` | array of number |  |  | no | three_point: a place it passes (no point is made there): [x, y, z] in the sketch's frame (numbers only) |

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

`made` the arc, `center`, `start`, `end`; it runs counter-clockwise about its normal from start to end

## Also described in

- [3D sketches: `spatial_sketch` and `sketch3d` › Linked references of 3D sketches](../topics/3d-sketches-spatial_sketch-and-sketch3d.md#linked-references-of-3d-sketches)
- [3D sketches: `spatial_sketch` and `sketch3d` › Points on faces of 3D sketches](../topics/3d-sketches-spatial_sketch-and-sketch3d.md#points-on-faces-of-3d-sketches)
- [Point coordinates as expressions in 3D sketches](../topics/point-coordinates-as-expressions-in-3d-sketches.md)
