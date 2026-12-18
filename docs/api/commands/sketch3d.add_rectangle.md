# `sketch3d.add_rectangle`

A plane-bound rectangle.

A command of [3D sketches: `spatial_sketch` and `sketch3d` › Plane-bound shapes of 3D sketches](../topics/3d-sketches-spatial_sketch-and-sketch3d.md#plane-bound-shapes-of-3d-sketches). Run as `{"cmd": "sketch3d.add_rectangle", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `mode` | one of `two_point`, `center`, `three_point` |  |  | yes | two_point (a, b), center (center, corner) or three_point (a, b, c) |
| `plane` | one of `xy`, `yz`, `zx` or object |  |  | yes | The plane the shape lies on, through its first point given: a frame plane (xy, yz or zx), or a rotated plane {"x": [x, y, z], "normal": [x, y, z]} |
| `sketch` | string |  |  | yes | The 3D sketch (its uid) |
| `a` | string or array of number or string | mm |  | no | A corner: an existing point "p<n>", or [x, y, z] in the sketch's frame for a new point; a coordinate is a number (mm) or a text, an expression of parameters ("w", "w/2", "h + 3"), kept as a dimension from the sketch's origin so that the point follows the parameters (model_reference {"section": "Point coordinates as expressions"}) |
| `b` | string or array of number or string | mm |  | no | A corner: an existing point "p<n>", or [x, y, z] in the sketch's frame for a new point; a coordinate is a number (mm) or a text, an expression of parameters ("w", "w/2", "h + 3"), kept as a dimension from the sketch's origin so that the point follows the parameters (model_reference {"section": "Point coordinates as expressions"}) |
| `c` | array of number |  |  | no | three_point: a place on the opposite side: [x, y, z] in the sketch's frame (numbers only) |
| `center` | string or array of number or string | mm |  | no | center: the centre: an existing point "p<n>", or [x, y, z] in the sketch's frame for a new point; a coordinate is a number (mm) or a text, an expression of parameters ("w", "w/2", "h + 3"), kept as a dimension from the sketch's origin so that the point follows the parameters (model_reference {"section": "Point coordinates as expressions"}) |
| `construction` | boolean |  | `false` | no | Construction lines |
| `corner` | string or array of number or string | mm |  | no | center: a corner: an existing point "p<n>", or [x, y, z] in the sketch's frame for a new point; a coordinate is a number (mm) or a text, an expression of parameters ("w", "w/2", "h + 3"), kept as a dimension from the sketch's origin so that the point follows the parameters (model_reference {"section": "Point coordinates as expressions"}) |
| `height` | number or string | mm or rad |  | no | A driving length of the second side: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `width` | number or string | mm or rad |  | no | A driving length of the first side: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |

## Example

```json
{
  "a": [
    0,
    0,
    "h"
  ],
  "b": [
    20,
    10,
    "h"
  ],
  "cmd": "sketch3d.add_rectangle",
  "mode": "two_point",
  "plane": "xy",
  "sketch": "F1"
}
```

## Result

made, corners, center, construction, relations.

`made` the four lines counter-clockwise about the plane's axis from the lower left corner (in the plane's own first and second axis), `corners` the four points, `center` (a centre rectangle's), `construction` (its diagonal), `relations`

## Also described in

- [Point coordinates as expressions in 3D sketches](../topics/point-coordinates-as-expressions-in-3d-sketches.md)
