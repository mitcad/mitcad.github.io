# `sketch3d.add_circle`

A circle with a driving radius dimension.

A command of [3D sketches: `spatial_sketch` and `sketch3d`](../topics/3d-sketches-spatial_sketch-and-sketch3d.md). Run as `{"cmd": "sketch3d.add_circle", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `center` | string or array of number or string | mm |  | yes | Its centre: an existing point "p<n>", or [x, y, z] in the sketch's frame for a new point; a coordinate is a number (mm) or a text, an expression of parameters ("w", "w/2", "h + 3"), kept as a dimension from the sketch's origin so that the point follows the parameters (model_reference {"section": "Point coordinates as expressions"}) |
| `radius` | number or string | mm or rad |  | yes | Its radius (with diameter: its diameter): a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `sketch` | string |  |  | yes | The 3D sketch (its uid) |
| `construction` | boolean |  | `false` | no | A construction circle |
| `diameter` | boolean |  | `false` | no | The dimension and radius a diameter |
| `dimension` | boolean |  | `true` | no | A driving radius dimension; false: radius is a number that only starts the solve |
| `normal` | array of number |  |  | no | Its normal: [x, y, z] in the sketch's frame (numbers only) |
| `normal_axis` | one of `x`, `y`, `z` |  |  | no | Its normal kept along this frame axis |
| `normal_sense` | one of `positive`, `negative` |  | `positive` | no | The normal's sense |
| `plane` | one of `xy`, `yz`, `zx` or object |  |  | no | The plane the shape lies on, through its first point given: a frame plane (xy, yz or zx), or a rotated plane {"x": [x, y, z], "normal": [x, y, z]} |
| `through` | array of string |  |  | no | Existing points held on it (p<n>) |

## Example

```json
{
  "center": [
    0,
    0,
    "h"
  ],
  "cmd": "sketch3d.add_circle",
  "normal_axis": "z",
  "radius": 5,
  "sketch": "F1"
}
```

## Result

`made` the circle

## Also described in

- [3D sketches: `spatial_sketch` and `sketch3d` › Plane-bound shapes of 3D sketches](../topics/3d-sketches-spatial_sketch-and-sketch3d.md#plane-bound-shapes-of-3d-sketches)
- [3D sketches: `spatial_sketch` and `sketch3d` › Shapes and lines on a rotated plane of 3D sketches](../topics/3d-sketches-spatial_sketch-and-sketch3d.md#shapes-and-lines-on-a-rotated-plane-of-3d-sketches)
- [Point coordinates as expressions in 3D sketches](../topics/point-coordinates-as-expressions-in-3d-sketches.md)
