# `sketch.set_spline_tangent`

The tangent of a fit point of a spline through fit points: its own tangent (direction and length, dC/ds in the chord length: 1 is about the speed of an automatic tangent), the tip of its handle dragged to a place (the tip is a third of the neighbouring stretch's chord along the tangent), or automatic again. The point stays; an inner point's two sides stay aligned. At an end a tangency holds, only the length changes; an end a smooth join holds is refused. The sketch query lists each fit point spline's handles.

A command of [Sketch commands › Tangent handles of fit point splines](../topics/sketch-commands.md#tangent-handles-of-fit-point-splines). Run as `{"cmd": "sketch.set_spline_tangent", …}`.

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

## Refusals and errors

- An equation curve is a `fitted_spline` its formulas shape: the query lists no `handles` for it, and `sketch.set_spline_tangent` refuses an own tangent on it ("an equation curve follows its formulas and has no tangent handles: change its formulas"); `sketch.edit_equation_curve` changes it.
- Where a tangent constraint holds the end, only the length along its direction counts (a tip dragged back over the point is refused).
- Refused, with the reason in words: another curve, a projected spline or one a derived offset computes, a point that is no fit point of it, a side without a tip, a tangent of no length, and an end a smooth constraint holds.
- At an end a tangency holds, only the length changes; an end a smooth join holds is refused.

## In the reference

Bezier-style handles of a `fitted_spline`. A fit point's tangent is automatic (the cubic through the points chooses it, as before) or its own: the entity's `tangents` lists those, `[{"point": "p3", "tangent": [dx, dy]}]`, each point once (left out when empty; older designs have none and keep their shape). The value is `dC/ds` in the chord length `s` (millimetres along the chords between the fit points): its direction is the curve's there, its length the tangent's influence, 1 about the speed of an automatic tangent. It does not depend on the sketch's size, so it stays as points move or the sketch scales; a copy, a pattern copy or a Move turned or mirrored turns it with the spline.

- The solver keeps that tangent at its point. An inner point's knot is doubled: the curve is C1 there (both sides aligned on the one tangent, the curvature may change) and C2 elsewhere. An end takes it instead of its natural (no curvature) condition, a closed spline's first point instead of the periodic one. The curve still passes through every fit point.
- Constraints keep acting: at an end a `tangent` constraint holds, the direction is the constraint's and only the tangent's length is kept; at an end a `smooth` constraint holds, the own tangent gives way.
- `sketch.spline` takes `tangents` (fit points only): one entry per point, `[dx, dy]` or `null` for an automatic one (Fit Point Spline sends the drags made while placing points).
- The `sketch` query adds `handles` to each solved fit point spline, one per fit point in its order: `point`, `at`, `tangent` (the solved `dC/ds`, own or automatic), `own`, `before` and `after` (the tips: the point minus or plus a third of the neighbouring stretch's chord times the tangent, its Bezier control point; an open spline's start has no `before`, its end no `after`) and `drag`: `free`, `length` (a tangent constraint holds the direction) or `held` (a smooth constraint holds the end).
- An equation curve is a `fitted_spline` its formulas shape: the query lists no `handles` for it, and `sketch.set_spline_tangent` refuses an own tangent on it ("an equation curve follows its formulas and has no tangent handles: change its formulas"); `sketch.edit_equation_curve` changes it.

`sketch.set_spline_tangent`: `sketch`, `curve` (a `fitted_spline`), `point` (one of its fit points) and one of `tangent` [dx, dy] (its own tangent), `to` [x, y] with `side` (`after`, the default, or `before`: that tip dragged to the place; the tangent is three times the tip's offset over that side's chord, negated before the point) or `automatic`: true (automatic again). One undo step, `Change Spline Tangent in <sketch>`; the application's handle drag sends one per step and merges them into one. The point stays. Where a tangent constraint holds the end, only the length along its direction counts (a tip dragged back over the point is refused). Refused, with the reason in words: another curve, a projected spline or one a derived offset computes, a point that is no fit point of it, a side without a tip, a tangent of no length, and an end a smooth constraint holds.

```json
{"cmd": "sketch.set_spline_tangent", "sketch": "F1", "curve": "c1", "point": "p3", "to": [10, 20]}
```

Converting the sketch to a 3D sketch keeps an own tangent at an open spline's start or end as a `free` end with that tangent; 3D sketch splines have tangents at their ends only, so inner fit points' own tangents become automatic there.
