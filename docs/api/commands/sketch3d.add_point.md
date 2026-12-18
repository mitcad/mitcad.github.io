# `sketch3d.add_point`

A new point.

A command of [3D sketches: `spatial_sketch` and `sketch3d`](../topics/3d-sketches-spatial_sketch-and-sketch3d.md). Run as `{"cmd": "sketch3d.add_point", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `at` | array of number or string | mm |  | yes | Where: [x, y, z]; a coordinate is a number (mm) or a text, an expression of parameters ("w", "w/2", "h + 3"), kept as a dimension from the sketch's origin so that the point follows the parameters (model_reference {"section": "Point coordinates as expressions"}) |
| `sketch` | string |  |  | yes | The 3D sketch (its uid) |
| `fixed` | boolean |  | `false` | no | Fixed where it is |
| `source` | string or object |  |  | no | Attached to a source point, or put on a source curve or face: "origin", or an object that names its kind by its keys ({"body", "vertex"}, {"body", "edge", "at"}, {"body", "face"}, {"sketch", "point"}, {"sketch", "curve", "at"}, {"feature"}), with "occurrence" (and "context") for another component's geometry |

## Example

```json
{
  "at": [
    "w",
    0,
    "h"
  ],
  "cmd": "sketch3d.add_point",
  "sketch": "F1"
}
```

## Result

made.

`made` the point

## Also described in

- [Construction points offset from a face and at coordinates](../topics/construction-points-offset-from-a-face-and-at-coordinates.md)
- [3D sketches: `spatial_sketch` and `sketch3d` › Linked references of 3D sketches](../topics/3d-sketches-spatial_sketch-and-sketch3d.md#linked-references-of-3d-sketches)
- [3D sketches: `spatial_sketch` and `sketch3d` › Points on faces of 3D sketches](../topics/3d-sketches-spatial_sketch-and-sketch3d.md#points-on-faces-of-3d-sketches)
- [Point coordinates as expressions in 3D sketches](../topics/point-coordinates-as-expressions-in-3d-sketches.md)
