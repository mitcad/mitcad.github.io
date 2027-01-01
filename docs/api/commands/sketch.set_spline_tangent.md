# `sketch.set_spline_tangent`

The tangent of a fit point of a spline through fit points: its own tangent (direction and length, dC/ds in the chord length: 1 is about the speed of an automatic tangent), the tip of its handle dragged to a place (the tip is a third of the neighboring stretch's chord along the tangent), or automatic again. The point stays; an inner point's two sides stay aligned. At an end a tangency holds, only the length changes; an end a smooth join holds is refused. The sketch query lists each fit point spline's handles.

A command of [Sketch commands › Texts in exported files](../topics/sketch-commands.md#texts-in-exported-files). Run as `{"cmd": "sketch.set_spline_tangent", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `curve` | string |  |  | yes | The fit point spline (c<n>) |
| `point` | string |  |  | yes | Its fit point (p<n>) |
| `sketch` | string |  |  | yes | The sketch (a planar sketch's uid) |
| `automatic` | boolean |  | `false` | no | The tangent automatic again |
| `side` | one of `before`, `after` |  | `after` | no | With to: the tip before the point or after it |
| `tangent` | array of number |  |  | no | Its own tangent [dx, dy]: dC/ds in the chord length |
| `to` | array of number | mm |  | no | Where the handle's tip is dragged to: [x, y] in mm, sketch coordinates (numbers only) |

## Example

```json
{
  "cmd": "sketch.set_spline_tangent",
  "curve": "c3",
  "point": "p2",
  "sketch": "F1",
  "to": [
    12,
    8
  ]
}
```

## Result

Notes: one undo step `Change Spline Tangent in <sketch>`; the point stays; refused for an equation curve, a projected or derived offset's spline, a point that is no fit point of the curve, a side without a tip, a tangent of no length, an end a `smooth` constraint holds and a handle whose length and direction its dimensions or relations hold (its `drag` is `fixed`); a `turn` handle keeps its length, a `length` one its direction; see [Tangent handles of fit point splines](../topics/sketch-commands.md#tangent-handles-of-fit-point-splines)

## Refusals and errors

- one undo step `Change Spline Tangent in <sketch>`; the point stays; refused for an equation curve, a projected or derived offset's spline, a point that is no fit point of the curve, a side without a tip, a tangent of no length, an end a `smooth` constraint holds and a handle whose length and direction its dimensions or relations hold (its `drag` is `fixed`); a `turn` handle keeps its length, a `length` one its direction; see [Tangent handles of fit point splines](../topics/sketch-commands.md#tangent-handles-of-fit-point-splines)
- At an end a tangency holds, only the length changes; an end a smooth join holds is refused.

## Also described in

- [Sketch commands › Tangent handles of fit point splines](../topics/sketch-commands.md#tangent-handles-of-fit-point-splines)
- [Auto Constrain of a sketch › Auto Constrain holds every fit point tangent](../topics/auto-constrain-of-a-sketch.md#auto-constrain-holds-every-fit-point-tangent)
- [Feature definitions › sweep › Sweep corners and varied sweeps](../topics/feature-definitions.md#sweep-corners-and-varied-sweeps)
