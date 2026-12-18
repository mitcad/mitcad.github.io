# `sketch.edit_equation_curve`

Edit Equation Curve: changes an equation curve's mode, formulas, range, tolerance or construction; each field left out stays as it is. Its points are placed again, as many as the tolerance needs; the start point, and the end point of an open curve, keep their ids, so geometry joined there stays joined. Refused as sketch.equation_curve refuses.

A command of [Equation curves in a sketch](../topics/equation-curves-in-a-sketch.md). Run as `{"cmd": "sketch.edit_equation_curve", …}`.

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

result: as `sketch.equation_curve`'s, without `made`

## Refusals and errors

- Refused as sketch.equation_curve refuses.

## In the reference

```json
{"cmd": "sketch.equation_curve", "sketch": "F1", "mode": "parametric",
 "x": "r*(cos(t)+t*sin(t))", "y": "r*(sin(t)-t*cos(t))", "start": 0, "end": 2}
{"cmd": "sketch.equation_curve", "sketch": "F1", "mode": "polar",
 "r": "a + b*t", "start": "0 deg", "end": "720 deg"}
{"cmd": "sketch.edit_equation_curve", "sketch": "F1", "curve": "c9", "y": "x^2/10"}
```

- **Kept joined across an edit.** `sketch.edit_equation_curve` keeps the start point's id, and an open curve's end point's, so geometry joined there stays joined; points it no longer needs are deleted with the constraints on them, unless another curve uses them (they then stay, no longer fixed).

## Also described in

- [Sketch commands › Tangent handles of fit point splines](../topics/sketch-commands.md#tangent-handles-of-fit-point-splines)
- [Equation curves in a sketch](../topics/equation-curves-in-a-sketch.md)
- [Equation curves in a sketch › Equation curve variables with a unit](../topics/equation-curves-in-a-sketch.md#equation-curve-variables-with-a-unit)
