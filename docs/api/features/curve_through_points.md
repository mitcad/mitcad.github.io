# `curve_through_points`

`curve_through_points` makes a curve feature through points taken in order, without a sketch: rails for surfaces, routes for pipes and cables.

A feature definition of type `curve_through_points` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › curve_through_points](../topics/feature-definitions.md#curve_through_points).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `form` |  |  |  | no | `spline` (the default, left out of the definition) or `straight`. |
| `points` |  |  |  |  | two or more, in the order the curve runs through them; each `{"at": <point reference>}`. |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

```json
{"type": "curve_through_points",
 "points": [{"at": "F1"}, {"at": "F2"}, {"at": "F3"}, {"at": "F4"}],
 "start": {"condition": "perpendicular", "support": "xy"},
 "end": {"condition": "tangent", "support": {"body": "F5.b0", "face": "F5:top"}}}

{"type": "curve_through_points", "form": "straight",
 "points": [{"at": "F1"}, {"at": "F2", "radius": 5}, {"at": "F3"}, {"at": "F4"}]}
```

## In the reference

`curve_through_points` makes a curve feature through points taken in order, without a sketch: rails for surfaces, routes for pipes and cables. Its points are anything a point reference resolves to: construction points (Point Offset from Plane or Face, Points from Coordinates and the others), sketch points of planar and 3D sketches (`{"sketch", "point"}`), vertices of bodies (`{"body", "vertex"}`) and fixed points (`{"point": [x, y, z]}`). The curve is made again from them on every recompute, so it follows them; later features take it as a [path](../topics/references-to-geometry.md#paths) with `{"feature": "F7"}`, as every curve feature (Sweep, Pipe, a Loft's rails and center line, Surface Sweep, Surface Loft, Pattern on Path, Project and Intersect).

```json
{"type": "curve_through_points",
 "points": [{"at": "F1"}, {"at": "F2"}, {"at": "F3"}, {"at": "F4"}],
 "start": {"condition": "perpendicular", "support": "xy"},
 "end": {"condition": "tangent", "support": {"body": "F5.b0", "face": "F5:top"}}}

{"type": "curve_through_points", "form": "straight",
 "points": [{"at": "F1"}, {"at": "F2", "radius": 5}, {"at": "F3"}, {"at": "F4"}]}
```

- `form`: `spline` (the default, left out of the definition) or `straight`.
- `points`: two or more, in the order the curve runs through them; each `{"at": <point reference>}`. Fewer than two: `pick two points or more for the curve to run through`. Two following each other at one place fail the evaluation: `two points one after the other are at the same place: …`, the place marked. A point that is gone fails it with the point's own message.
- **Spline**: one cubic B-spline through every point (one piece), with chord length parameters and a knot at each inner point, C2 throughout: the interpolation of a sketch's fit point spline. `start` and `end` are each left out for a free end (a natural end: no bending there) or `{"condition", "support"}` with `condition` `perpendicular` or `tangent` and `support` a plane (an origin or construction plane, a fixed plane) or a face of a body:
  - `perpendicular`: the curve leaves the first point (reaches the last) along the support's normal at its point nearest to the end, the normal turned the way the curve goes on (towards the next point, from the point before). The end need not lie on the support.
  - `tangent`: the end point must lie on the support (within 0.001 mm): `a tangent end's point must lie on its support: the marked end point is off the face or plane; …`. The curve leaves along the support in the direction of the next point (the one before at the end) laid into the tangent plane there; a next point straight off the support along its normal gives no direction: `the point next to the marked tangent end lies straight off its support along the normal: …`. A radius on a spline's point is refused (`a spline has no corners: corner radii belong to a straight curve`).
- **Straight**: a line between each point and the next. An inner point may have `radius` (a length, a parameter like every value; none or 0: a sharp corner): the arc of that radius tangent to both segments rounds the corner, the segments shortened by `radius · tan(turn / 2)` on that side. A radius at a point where the path runs straight on leaves it straight. Refused in words with the corner marked (`places`, points): an arc that would run past a whole segment beside it (`the radius at the marked corner does not fit: …`), two corners whose arcs together need more than the segment between them (`the radii at the two marked corners overlap: …`, both marked; arcs that use it exactly meet with no line between), a corner where the path turns straight back (`the path turns straight back at the marked point: …`). A radius at the first or last point (`the first and the last point have no corner: …`), a negative radius (`a corner radius cannot be negative: give 0 for a sharp corner`) and `start` or `end` with the straight form (`a straight curve's ends follow their segments: end conditions belong to a spline`) are refused.
- The curve is the feature's curve, its pieces `F7:curve1`, `F7:curve2`, ... in order along it (a spline one; the straight form a line per segment and an arc per rounded corner), a [curve feature's](../topics/curve-features.md); the design file keeps the definition as above (the curve is made again, never stored). The radii are parameters of the feature (slots `points.1.radius`, ...).
- A preview of a `curve_through_points` reports its curve under `curve_through_points`: `length` (mm), `closed`, `start`, `direction` (the unit tangent at the start), `end` and `pieces`; none when it failed. The panel's result line and Start, Direction and End markers read it.
