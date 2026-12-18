# Blend Curve in a sketch

`sketch.blend_curve` joins the ends of two curves with a smooth spline that stays attached to them. One undo step, `Blend Curve in <sketch>`; the work step's kind is `blend_curve`.

| command | fields | result |
|---|---|---|
| `sketch.blend_curve` | `sketch`; `curve1`, `at1` [x, y]; `curve2`, `at2` [x, y] (the end of each curve nearest its pick is joined; `curve2` may be `curve1`, its two ends then joined across the gap); `continuity` (`tangent`, the default, or `curvature`) | the editing commands' fields, `made` (the spline) and `constraints` (a `tangent` or `smooth` at each end, after a `coincident` for an end held at a projected point) |

```json
{"cmd": "sketch.blend_curve", "sketch": "F1", "curve1": "c3", "at1": [9, 0],
 "curve2": "c4", "at2": [20, 11], "continuity": "curvature"}
```

- **The spline:** one Bézier span by control points, degree 3 for `tangent` and degree 5 for `curvature`, so that each end has free control points to meet its conditions. Its first and last control points are the curves' end points themselves (the existing points, not new ones beside them). The inner ones leave each end along the curve's direction outward from the end, a fifth (`curvature`) or a third (`tangent`) of the distance between the ends apart; for `curvature` the third control point from each end is set off to the side so that the blend's curvature there is the curve's. The blend so runs on from each curve smoothly, never in a cusp back over it.
- **Attached:** a `tangent` (G1) or `smooth` (G2) constraint with `at` the end point holds each joint, so when a curve moves, is dimensioned again or the sketch is edited, the solve keeps the blend joined with its continuity. A curve deleted later takes its constraint with it, as any constraint.
- **Which ends:** lines, arcs, elliptical arcs and open splines (by control points or fitted), sketch or projected. The solver holds a `tangent` or `smooth` between a spline's end and an elliptical arc's end (the spline's leg along the arc's tangent there, and for `smooth` the curvature `|A| b / |E'(t)|^3` of the arc at that end). A projected end (or a pattern's point) is held, not moved: the blend ends at a new point with a point-to-point `coincident` on it.
- **Refused in words:** a circle, an ellipse or a closed spline (no end), a curve a derived offset computes (it takes no constraints), two picks at the same end of one curve, and ends that already meet. The message names no ids; its detail does for agents.
