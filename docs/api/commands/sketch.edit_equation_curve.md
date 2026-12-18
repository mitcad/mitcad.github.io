# `sketch.edit_equation_curve`

Edit Equation Curve: changes an equation curve's mode, formulas, range, tolerance or construction; each field left out stays as it is. Its points are placed again, as many as the tolerance needs; the start point, and the end point of an open curve, keep their ids, so geometry joined there stays joined. Refused as sketch.equation_curve refuses.

A command of [Sketch commands › Texts in exported files](../topics/sketch-commands.md#texts-in-exported-files). Run as `{"cmd": "sketch.edit_equation_curve", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `curve` | string |  |  | yes | The equation curve (c<n>, the sketch query's equations) |
| `sketch` | string |  |  | yes | The sketch (a planar sketch's uid) |
| `construction` | boolean |  | `false` | no | Construction geometry (left out of profiles) |
| `end` | number or string | mm or rad |  | no | The end of the range: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `mode` | one of `explicit`, `parametric`, `polar` |  |  | no | explicit: y of x; parametric: x and y of t; polar: r of the angle t |
| `r` | string |  |  | no | A polar curve's r(t) |
| `start` | number or string | mm or rad |  | no | The start of the range: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `tolerance` | number | mm |  | no | How far the spline may be from the formulas, mm |
| `variable_unit` | one of `none`, `length`, `angle` |  |  | no | What the variable is: none a plain number, length or angle (as sketch.equation_curve's) |
| `x` | string |  |  | no | A parametric curve's x(t) |
| `y` | string |  |  | no | An explicit curve's y(x), a parametric curve's y(t) |

## Example

```json
{
  "cmd": "sketch.edit_equation_curve",
  "curve": "c9",
  "sketch": "F1",
  "y": "x^2/10"
}
```

## Result

as sketch.equation_curve's.

Notes: one undo step `Edit Equation Curve in <sketch>`; result as `sketch.equation_curve`'s, without `made`; the start point keeps its id (an open curve's end point too); see [Equation curves in a sketch](../topics/sketch-commands.md#equation-curves-in-a-sketch)

## Refusals and errors

- Refused as sketch.equation_curve refuses.

## Also described in

- [Sketch-wide behaviour › The work steps of a sketch](../topics/sketch-wide-behaviour.md#the-work-steps-of-a-sketch)
- [Sketch commands › Tangent handles of fit point splines](../topics/sketch-commands.md#tangent-handles-of-fit-point-splines)
- [Sketch commands › Equation curves in a sketch](../topics/sketch-commands.md#equation-curves-in-a-sketch)
- [Sketch commands › Equation curves in a sketch › Equation curve variables with a unit](../topics/sketch-commands.md#equation-curve-variables-with-a-unit)
