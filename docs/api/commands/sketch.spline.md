# `sketch.spline`

A spline through its points, or with degree by its control points.

A command of [Sketch commands › Texts in exported files](../topics/sketch-commands.md#texts-in-exported-files). Run as `{"cmd": "sketch.spline", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `points` | array of string or array of number or string |  |  | yes | Its points in order |
| `sketch` | string |  |  | yes | The sketch (a planar sketch's uid) |
| `closed` | boolean |  | `false` | no | Fit points only: closed and smooth through the first point |
| `construction` | boolean |  | `false` | no | A construction spline |
| `degree` | integer |  |  | no | A B-spline by these control points; left out: a cubic through them |
| `tangents` | array of array of number or null |  |  | no | Fit points only: each point's own tangent [dx, dy] (dC/ds in the chord length, 1 about the speed of an automatic one), or null for an automatic one |

## Example

```json
{
  "cmd": "sketch.spline",
  "points": [
    [
      0,
      0
    ],
    [
      10,
      5
    ],
    [
      "w",
      0
    ]
  ],
  "sketch": "F1"
}
```

## Result

Notes: without `degree` a cubic through the points (a `fitted_spline`); with it, a B-spline with these control points; `closed` (fit points only, at least three): the cubic runs on from the last point back to the first and is smooth (C2) through it; `tangents` (fit points only): each point's own tangent `[dx, dy]` or `null` ([Tangent handles of fit point splines](../topics/sketch-commands.md#tangent-handles-of-fit-point-splines)); the result's `inputs` has `points` and, for an open spline, `start` and `end`: the points at the curve's own two ends (its first and last fit or control point), for a closed spline neither

## Also described in

- [Point coordinates as expressions](../topics/point-coordinates-as-expressions.md)
- [Sketch commands › Tangent handles of fit point splines](../topics/sketch-commands.md#tangent-handles-of-fit-point-splines)
