# `sketch.conic`

A conic curve from start to end whose end tangents meet at the shoulder apex (an ordinary point that constraints and dimensions hold), shaped by rho between 0 and 1: 0.5 a parabola, less an elliptical arc, more a hyperbolic one. Exactly the rational quadratic Bezier of start, apex and end with middle weight rho / (1 - rho). Refused in words for rho outside (0, 1), two of the points at one place and the apex on the line through the ends.

A command of [Sketch commands › Texts in exported files](../topics/sketch-commands.md#texts-in-exported-files). Run as `{"cmd": "sketch.conic", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `apex` | string or array of number or string | mm |  | yes | The shoulder: where its end tangents meet: an existing point "p<n>", or [x, y] for a new point; a coordinate is a number (mm) or a text, an expression of parameters ("w", "w/2", "h + 3"), kept as a dimension from the sketch's origin so that the point follows the parameters (model_reference {"section": "Point coordinates as expressions"}) |
| `end` | string or array of number or string | mm |  | yes | Where it ends: an existing point "p<n>", or [x, y] for a new point; a coordinate is a number (mm) or a text, an expression of parameters ("w", "w/2", "h + 3"), kept as a dimension from the sketch's origin so that the point follows the parameters (model_reference {"section": "Point coordinates as expressions"}) |
| `sketch` | string |  |  | yes | The sketch (a planar sketch's uid) |
| `start` | string or array of number or string | mm |  | yes | Where it starts: an existing point "p<n>", or [x, y] for a new point; a coordinate is a number (mm) or a text, an expression of parameters ("w", "w/2", "h + 3"), kept as a dimension from the sketch's origin so that the point follows the parameters (model_reference {"section": "Point coordinates as expressions"}) |
| `construction` | boolean |  | `false` | no | A construction conic |
| `rho` | number or string | mm or rad |  | no | Its Rho, 0.5 by default: a number, a parameter's name or an expression (then the conic follows it): a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |

## Example

```json
{
  "apex": [
    10,
    10
  ],
  "cmd": "sketch.conic",
  "end": [
    20,
    0
  ],
  "rho": 0.7,
  "sketch": "F1",
  "start": [
    0,
    0
  ]
}
```

## Result

made (the conic, c<n>).

Notes: a conic whose end tangents meet at `apex`; `made` is the conic; one undo step `Add Conic to <sketch>`; refused in words for `rho` outside (0, 1), two of the points at one place (or one point given twice) and `apex` on the line through the ends; see [Conic curves in a sketch](../topics/sketch-commands.md#conic-curves-in-a-sketch)

## Refusals and errors

- a conic whose end tangents meet at `apex`; `made` is the conic; one undo step `Add Conic to <sketch>`; refused in words for `rho` outside (0, 1), two of the points at one place (or one point given twice) and `apex` on the line through the ends; see [Conic curves in a sketch](../topics/sketch-commands.md#conic-curves-in-a-sketch)
- Refused in words for rho outside (0, 1), two of the points at one place and the apex on the line through the ends.

## Also described in

- [Sketch commands › Conic curves in a sketch](../topics/sketch-commands.md#conic-curves-in-a-sketch)
