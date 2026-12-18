# `sketch.equation_curve`

Equation Curve: a curve given by formulas in the design's expression language with its parameters, drawn as a fit point spline through fixed points the formulas place, as many as keep it within the tolerance (at most 200; a warning names the deviation reached). Inside a formula the variable (x of an explicit curve, t otherwise) is a plain number unless variable_unit makes it a length or an angle: x in the design's length unit, a polar curve's t in radians, and sin, cos and tan take plain numbers in radians; a formula gives a length or a plain number in the length unit. The points follow the parameters the formulas name before every solve; other curves may share its end points. A curve that returns to its start is closed and smooth there. Refused in words: a formula that does not read or names an unknown parameter, a value that is not finite inside the range, an empty or reversed range, a profile curve that crosses itself (a construction one gets a warning).

A command of [Equation curves in a sketch](../topics/equation-curves-in-a-sketch.md). Run as `{"cmd": "sketch.equation_curve", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `end` | number or string | mm or rad |  | yes | The end of the range, greater than the start: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `sketch` | string |  |  | yes | The sketch (a planar sketch's uid) |
| `start` | number or string | mm or rad |  | yes | The start of the range: an explicit curve's x (a length), a polar curve's angle, a parametric curve's t (a plain number, or what variable_unit makes it): a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `construction` | boolean |  | `false` | no | Construction geometry (left out of profiles) |
| `mode` | one of `explicit`, `parametric`, `polar` |  |  | no | explicit (the default): y of x; parametric: x and y of t; polar: r of the angle t |
| `r` | string |  |  | no | A polar curve's r(t) |
| `tolerance` | number | mm |  | no | How far the spline may be from the formulas, mm (0.01 when left out) |
| `variable_unit` | one of `none`, `length`, `angle` | mm or rad |  | no | What the variable is inside the formulas and the range: none (the default) a plain number; length (an explicit x or a parametric t) a length, so t^2 / (10 mm) is a length and the range reads as lengths (numbers mm); angle (a parametric or polar t) an angle, the range as angles (numbers radians) |
| `x` | string |  |  | no | A parametric curve's x(t) |
| `y` | string |  |  | no | An explicit curve's y(x), a parametric curve's y(t) |

## Example

```json
{
  "cmd": "sketch.equation_curve",
  "end": 2,
  "mode": "parametric",
  "sketch": "F1",
  "start": 0,
  "x": "r*(cos(t)+t*sin(t))",
  "y": "r*(sin(t)-t*cos(t))"
}
```

```json
{
  "cmd": "sketch.equation_curve",
  "end": 10,
  "sketch": "F1",
  "start": -10,
  "y": "x^2/20"
}
```

## Result

the editing commands' fields, made (the curve), curve, points, point_count, closed, deviation (mm), capped.

result: the editing commands' fields, `made` (the curve), `curve`, `points` (its points in order), `point_count`, `closed`, `deviation` (the largest distance of the spline from the formulas found, mm), `capped` (the points reached the most a curve takes with the deviation still above the tolerance)

## Refusals and errors

- Refused in words: a formula that does not read or names an unknown parameter, a value that is not finite inside the range, an empty or reversed range, a profile curve that crosses itself (a construction one gets a warning).

## In the reference

```json
{"cmd": "sketch.equation_curve", "sketch": "F1", "mode": "parametric",
 "x": "r*(cos(t)+t*sin(t))", "y": "r*(sin(t)-t*cos(t))", "start": 0, "end": 2}
{"cmd": "sketch.equation_curve", "sketch": "F1", "mode": "polar",
 "r": "a + b*t", "start": "0 deg", "end": "720 deg"}
{"cmd": "sketch.edit_equation_curve", "sketch": "F1", "curve": "c9", "y": "x^2/10"}
```

## Also described in

- [Equation curves in a sketch](../topics/equation-curves-in-a-sketch.md)
