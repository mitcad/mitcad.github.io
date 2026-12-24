# `sketch.polygon`

A regular polygon of joined lines on a construction circle.

A command of [Sketch commands › Texts in exported files](../topics/sketch-commands.md#texts-in-exported-files). Run as `{"cmd": "sketch.polygon", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `center` | string or array of number or string | mm |  | yes | Its centre: an existing point "p<n>", or [x, y] for a new point; a coordinate is a number (mm) or a text, an expression of parameters ("w", "w/2", "h + 3"), kept as a dimension from the sketch's origin so that the point follows the parameters (model_reference {"section": "Point coordinates as expressions"}) |
| `drawing_sketch` | object | mm |  | yes, or `sketch` | In place of sketch: a sketch under a drawing view, which the command edits as it edits a design sketch, in the sketch's own coordinates (true size, mm), changing nothing of the design; give either sketch or drawing_sketch, not both |
| `sides` | integer |  |  | yes | Its number of sides |
| `sketch` | string |  |  | yes, or `drawing_sketch` | The sketch (a planar sketch's uid); give either sketch or drawing_sketch, not both |
| `vertex` | string or array of number or string | mm |  | yes | Its first corner (inscribed), or a side's middle (circumscribed: a position of numbers): an existing point "p<n>", or [x, y] for a new point; a coordinate is a number (mm) or a text, an expression of parameters ("w", "w/2", "h + 3"), kept as a dimension from the sketch's origin so that the point follows the parameters (model_reference {"section": "Point coordinates as expressions"}) |
| `construction` | boolean |  | `false` | no | Construction lines |
| `inscribed` | boolean |  | `true` | no | Inscribed (vertex is a corner) or circumscribed |

## Example

```json
{
  "center": [
    0,
    0
  ],
  "cmd": "sketch.polygon",
  "sides": 6,
  "sketch": "F1",
  "vertex": [
    10,
    0
  ]
}
```

## Result

Notes: joined lines that stay a regular polygon (four degrees of freedom: placement, orientation, size): inscribed, equal sides with the corners on a construction circle; circumscribed, the sides tangent to a construction circle and the corners on a second construction circle around the same centre point (the first circle is the one through `vertex`). A polygon in a stored design keeps the constraints it was stored with; `sides` outside 3–256 is refused

## Refusals and errors

- A polygon in a stored design keeps the constraints it was stored with; `sides` outside 3–256 is refused

## Also described in

- [Point coordinates as expressions](../topics/point-coordinates-as-expressions.md)
