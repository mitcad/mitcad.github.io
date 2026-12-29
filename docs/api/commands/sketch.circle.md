# `sketch.circle`

A circle.

A command of [Sketch commands › Texts in exported files](../topics/sketch-commands.md#texts-in-exported-files). Run as `{"cmd": "sketch.circle", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing_sketch` | object | mm |  | yes, or `sketch` | In place of sketch: a sketch under a drawing view, which the command edits as it edits a design sketch, in the sketch's own coordinates (true size, mm), changing nothing of the design; give either sketch or drawing_sketch, not both |
| `mode` | one of `center`, `two_point`, `three_point`, `two_tangent`, `three_tangent` |  |  | yes | center (center, radius), two_point (a, b: a diameter), three_point (a, b, c), two_tangent (lines [2], radius, near), three_tangent (lines [3]) |
| `sketch` | string |  |  | yes, or `drawing_sketch` | The sketch (a planar sketch's uid); give either sketch or drawing_sketch, not both |
| `a` | string or array of number or string | mm |  | no | A point it passes; an existing point is held on it: an existing point "p<n>", or [x, y] for a new point; a coordinate is a number (mm) or a text, an expression of parameters ("w", "w/2", "h + 3"), kept as a dimension from the sketch's origin so that the point follows the parameters (model_reference {"section": "Point coordinates as expressions"}) |
| `b` | string or array of number or string | mm |  | no | A point it passes: an existing point "p<n>", or [x, y] for a new point; a coordinate is a number (mm) or a text, an expression of parameters ("w", "w/2", "h + 3"), kept as a dimension from the sketch's origin so that the point follows the parameters (model_reference {"section": "Point coordinates as expressions"}) |
| `c` | string or array of number or string | mm |  | no | A point it passes: an existing point "p<n>", or [x, y] for a new point; a coordinate is a number (mm) or a text, an expression of parameters ("w", "w/2", "h + 3"), kept as a dimension from the sketch's origin so that the point follows the parameters (model_reference {"section": "Point coordinates as expressions"}) |
| `center` | string or array of number or string | mm |  | no | center: the center: an existing point "p<n>", or [x, y] for a new point; a coordinate is a number (mm) or a text, an expression of parameters ("w", "w/2", "h + 3"), kept as a dimension from the sketch's origin so that the point follows the parameters (model_reference {"section": "Point coordinates as expressions"}) |
| `construction` | boolean |  | `false` | no | A construction circle |
| `lines` | array of string |  |  | no | The lines it touches (c<n>) |
| `near` | array of number | mm |  | no | two_tangent: which of the solutions: [x, y] in mm, sketch coordinates (numbers only) |
| `radius` | number | mm |  | no | The radius, mm (a number: dimension it afterwards) |

## Example

```json
{
  "center": [
    "w/2",
    0
  ],
  "cmd": "sketch.circle",
  "mode": "center",
  "radius": 5,
  "sketch": "F1"
}
```

## Result

Notes: tangent constraints for the tangent modes

## Also described in

- [Point coordinates as expressions](../topics/point-coordinates-as-expressions.md)
