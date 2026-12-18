# `sketch3d.add_ellipse`

A plane-bound ellipse.

A command of [3D sketches: `spatial_sketch` and `sketch3d` › Plane-bound shapes of 3D sketches](../topics/3d-sketches-spatial_sketch-and-sketch3d.md#plane-bound-shapes-of-3d-sketches). Run as `{"cmd": "sketch3d.add_ellipse", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `center` | string or array of number or string | mm |  | yes | Its centre: an existing point "p<n>", or [x, y, z] in the sketch's frame for a new point; a coordinate is a number (mm) or a text, an expression of parameters ("w", "w/2", "h + 3"), kept as a dimension from the sketch's origin so that the point follows the parameters (model_reference {"section": "Point coordinates as expressions"}) |
| `major` | string or array of number or string | mm |  | yes | The end of its major axis: an existing point "p<n>", or [x, y, z] in the sketch's frame for a new point; a coordinate is a number (mm) or a text, an expression of parameters ("w", "w/2", "h + 3"), kept as a dimension from the sketch's origin so that the point follows the parameters (model_reference {"section": "Point coordinates as expressions"}) |
| `minor_radius` | number | mm |  | yes | Where the solve starts the minor radius, mm |
| `plane` | one of `xy`, `yz`, `zx` or object |  |  | yes | The plane the shape lies on, through its first point given: a frame plane (xy, yz or zx), or a rotated plane {"x": [x, y, z], "normal": [x, y, z]} |
| `sketch` | string |  |  | yes | The 3D sketch (its uid) |
| `construction` | boolean |  | `false` | no | A construction ellipse |
| `major_value` | number or string | mm or rad |  | no | A driving major radius: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `minor_value` | number or string | mm or rad |  | no | A driving minor radius: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |

## Example

```json
{
  "center": [
    0,
    0,
    0
  ],
  "cmd": "sketch3d.add_ellipse",
  "major": [
    20,
    0,
    0
  ],
  "minor_radius": 10,
  "plane": "xy",
  "sketch": "F1"
}
```

## Result

`made` the ellipse

## Also described in

- [Point coordinates as expressions in 3D sketches](../topics/point-coordinates-as-expressions-in-3d-sketches.md)
