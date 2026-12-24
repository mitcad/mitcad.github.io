# `sketch.arc`

An arc, counter-clockwise unless clockwise.

A command of [Sketch commands › Texts in exported files](../topics/sketch-commands.md#texts-in-exported-files). Run as `{"cmd": "sketch.arc", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing_sketch` | object | mm |  | yes, or `sketch` | In place of sketch: a sketch under a drawing view, which the command edits as it edits a design sketch, in the sketch's own coordinates (true size, mm), changing nothing of the design; give either sketch or drawing_sketch, not both |
| `mode` | one of `three_point`, `center`, `tangent`, `normal` |  |  | yes | three_point (start, through, end), center (center, start, end, clockwise), tangent (from, end, curve) or normal (from, end, toward, curve) |
| `sketch` | string |  |  | yes, or `drawing_sketch` | The sketch (a planar sketch's uid); give either sketch or drawing_sketch, not both |
| `center` | string or array of number or string | mm |  | no | center: its centre: an existing point "p<n>", or [x, y] for a new point; a coordinate is a number (mm) or a text, an expression of parameters ("w", "w/2", "h + 3"), kept as a dimension from the sketch's origin so that the point follows the parameters (model_reference {"section": "Point coordinates as expressions"}) |
| `clockwise` | boolean |  | `false` | no | center: clockwise |
| `construction` | boolean |  | `false` | no | A construction arc |
| `curve` | string |  |  | no | tangent, normal: the curve it continues at from (c<n>); default: of the curves ending there, the one leaving nearest the way to end |
| `end` | string or array of number or string | mm |  | no | Its end; center mode: the direction of the end, a position [x, y] of numbers: an existing point "p<n>", or [x, y] for a new point; a coordinate is a number (mm) or a text, an expression of parameters ("w", "w/2", "h + 3"), kept as a dimension from the sketch's origin so that the point follows the parameters (model_reference {"section": "Point coordinates as expressions"}) |
| `from` | string or array of number | mm |  | no | tangent, normal: the end point of a curve it continues; tangent with curve: also a point or a position partway along that line, arc, circle or ellipse, held on it (normal: a point id only): an existing point "p<n>", or [x, y] in mm (numbers: it is read once and cannot follow parameters) |
| `start` | string or array of number or string | mm |  | no | Its start: an existing point "p<n>", or [x, y] for a new point; a coordinate is a number (mm) or a text, an expression of parameters ("w", "w/2", "h + 3"), kept as a dimension from the sketch's origin so that the point follows the parameters (model_reference {"section": "Point coordinates as expressions"}) |
| `through` | string or array of number or string | mm |  | no | three_point: a point it passes; a position makes no point (numbers only), an existing point is held on it: an existing point "p<n>", or [x, y] for a new point; a coordinate is a number (mm) or a text, an expression of parameters ("w", "w/2", "h + 3"), kept as a dimension from the sketch's origin so that the point follows the parameters (model_reference {"section": "Point coordinates as expressions"}) |
| `toward` | array of number | mm |  | no | normal: the side the arc leaves to: [x, y] in mm, sketch coordinates (numbers only) |

## Example

```json
{
  "cmd": "sketch.arc",
  "end": [
    10,
    0
  ],
  "mode": "three_point",
  "sketch": "F1",
  "start": [
    0,
    0
  ],
  "through": [
    5,
    5
  ]
}
```

## Result

made (the arc), inputs (the point at each point input as written; center mode: end is the arc's end point).

Notes: `tangent` adds a tangent constraint; `normal` leaves `from` square to its curve: it holds the arc's centre on the line with a `coincident`, or adds a construction line from the circular arc's centre to `from` that the new arc is tangent to; refused from a spline or an ellipse and for an `end` straight across from `from`

## Refusals and errors

- `tangent` adds a tangent constraint; `normal` leaves `from` square to its curve: it holds the arc's centre on the line with a `coincident`, or adds a construction line from the circular arc's centre to `from` that the new arc is tangent to; refused from a spline or an ellipse and for an `end` straight across from `from`

## Also described in

- [References between the entries of a command array](../topics/references-between-the-entries-of-a-command-array.md)
- [Point coordinates as expressions](../topics/point-coordinates-as-expressions.md)
- [Sketch commands › Midpoint lines and normal arcs](../topics/sketch-commands.md#midpoint-lines-and-normal-arcs)
- [Tangent arcs from a point where curves meet](../topics/tangent-arcs-from-a-point-where-curves-meet.md)
- [Tangent arcs from partway along a curve](../topics/tangent-arcs-from-partway-along-a-curve.md)
