# `sketch3d.add_polygon`

A plane-bound regular polygon.

A command of [3D sketch commands › Drawing in a 3D sketch](../topics/3d-sketch-commands.md#drawing-in-a-3d-sketch). Run as `{"cmd": "sketch3d.add_polygon", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `center` | string or array of number or string | mm |  | yes | Its centre: an existing point "p<n>", or [x, y, z] in the sketch's frame for a new point; a coordinate is a number (mm) or a text, an expression of parameters ("w", "w/2", "h + 3"), kept as a dimension from the sketch's origin so that the point follows the parameters (model_reference {"section": "Point coordinates as expressions"}) |
| `plane` | one of `xy`, `yz`, `zx` or object |  |  | yes | The plane the shape lies on, through its first point given: a frame plane (xy, yz or zx), or a rotated plane {"x": [x, y, z], "normal": [x, y, z]} |
| `sides` | integer |  |  | yes | Its number of sides |
| `sketch` | string |  |  | yes | The 3D sketch (its uid) |
| `vertex` | string or array of number or string | mm |  | yes | Its first corner (inscribed), or a side's middle (circumscribed: a place of numbers): an existing point "p<n>", or [x, y, z] in the sketch's frame for a new point; a coordinate is a number (mm) or a text, an expression of parameters ("w", "w/2", "h + 3"), kept as a dimension from the sketch's origin so that the point follows the parameters (model_reference {"section": "Point coordinates as expressions"}) |
| `construction` | boolean |  | `false` | no | Construction lines |
| `inscribed` | boolean |  | `true` | no | Inscribed or circumscribed |
| `radius` | number or string | mm or rad |  | no | A driving radius of its construction circle: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |

## Example

```json
{
  "center": [
    0,
    0,
    0
  ],
  "cmd": "sketch3d.add_polygon",
  "plane": "xy",
  "sides": 6,
  "sketch": "F1",
  "vertex": [
    10,
    0,
    0
  ]
}
```

## Result

`made` its sides, `corners`, `center`, `construction` (its circles), `relations`; `Add Polygon`

## Also described in

- [3D sketch commands › Drawing in a 3D sketch › Coordinates written as expressions](../topics/3d-sketch-commands.md#coordinates-written-as-expressions)
