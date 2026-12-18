# Network curves of curve features

GitHub mitcad/. A `boundary_surface` network's `u` and `v` take, beside sketch curves, edges and points, the curve of a feature that makes one (a Blend Curve, an Intersection Curve, a Helix Curve, an Isoparametric Curve, a Curve on Face, an Offset Curve, a Composite Curve, ...), named as a path names it, one entry per curve:

```json
{"type": "boundary_surface",
 "u": [{"body": "F2.b0", "edges": ["E{F2:side(c18)|F2:side(c1)}"]},
       {"body": "F3.b0", "edges": ["E{F3:side(c18)|F3:side(c1)}"]}],
 "v": [{"feature": "F11"}, {"feature": "F12"}]}
```

- The feature refers to each such feature (`references`): it is evaluated after it and made again when it changes. Each is read as its curve's pieces in order along it and given to the kernel as one curve; pieces that do not join end to end (within the join tolerance of their size) are refused in words ("a curve of the network is not one continuous curve"), the agents' detail naming the feature and its pieces. A network runs through its curves (G0), so no plane goes with such a curve.
- Refused: a `feature` beside sketch curves, edges or a point in one entry (`a boundary curve is sketch curves, a body's edges, a feature's curve or a point, one of them`); a feature that makes no curve (a person reads that a curve of the network is a feature that makes no curve, agents which feature).
- A failure of the network names a feature's curve in its agents' legend as `the curve of BlendCurve1` (A network whose curves run on past their crossings).
