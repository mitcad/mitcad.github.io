# `sketch3d.add_spline`

A spline through its points, or with degree by its control points.

A command of [3D sketch commands › Drawing in a 3D sketch](../topics/3d-sketch-commands.md#drawing-in-a-3d-sketch). Run as `{"cmd": "sketch3d.add_spline", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `points` | array of string or array of number or string |  |  | yes | Its points in order |
| `sketch` | string |  |  | yes | The 3D sketch (its uid) |
| `closed` | boolean |  | `false` | no | Fit points only: periodic through the first point |
| `construction` | boolean |  | `false` | no | A construction spline |
| `degree` | integer |  |  | no | A B-spline by these control points; left out: a cubic through them |
| `ends` | array of one of `natural`, `free` |  |  | no | An open fit-point spline's end conditions [start, end] |

## Example

```json
{
  "cmd": "sketch3d.add_spline",
  "points": [
    [
      0,
      0,
      0
    ],
    [
      10,
      5,
      2
    ],
    [
      20,
      0,
      "h"
    ]
  ],
  "sketch": "F1"
}
```

## Result

made, spline_points.

`made` the spline, `spline_points` its points in order; a fit-point spline's hidden control points are the solver's, not addressable; `Add Spline`

## Also described in

- [3D sketch commands › Drawing in a 3D sketch › Coordinates written as expressions](../topics/3d-sketch-commands.md#coordinates-written-as-expressions)
