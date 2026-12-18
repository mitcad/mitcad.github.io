# `blend_curve`

`blend_curve` makes a 3D curve that joins an end of one sketch curve to an end of another, Tangent (G1) or Curvature (G2) continuous at each end, each end with its own choice (GitHub mitcad/two lines…

A feature definition of type `blend_curve` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Blend Curve between sketch curve ends](../topics/blend-curve-between-sketch-curve-ends.md).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `first`, `second` |  |  |  | no | the blend's two ends, each `curve` (one curve of a planar sketch or a 3D sketch, any open curve: a line, an arc, an elliptical arc, a spline; construction curves too; or one edge of a body, Blend… |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "first": {
      "continuity": "curvature",
      "curve": {
        "curve": "c3",
        "sketch": "F1"
      },
      "end": "end"
    },
    "second": {
      "continuity": "tangent",
      "curve": {
        "curve": "c3",
        "sketch": "F2"
      },
      "end": "start"
    },
    "type": "blend_curve"
  }
}
```

## In the reference

`blend_curve` makes a 3D curve that joins an end of one sketch curve to an end of another, Tangent (G1) or Curvature (G2) continuous at each end, each end with its own choice (GitHub mitcad/two lines of two 3D sketches joined smoothly in model space). The curves may be in two sketches, planar or 3D, and skew in space; one curve's two ends may be joined too.

```json
{"type": "blend_curve",
 "first": {"curve": {"sketch": "F1", "curve": "c3"}, "end": "end", "continuity": "curvature"},
 "second": {"curve": {"sketch": "F2", "curve": "c3"}, "end": "start", "continuity": "tangent"}}
```

- `first`, `second`: the blend's two ends, each `curve` (one curve of a planar sketch or a 3D sketch, any open curve: a line, an arc, an elliptical arc, a spline; construction curves too; or one edge of a body, [Blend Curve from the ends of model edges](../topics/blend-curve-from-the-ends-of-model-edges.md)), `end` (`start` or `end`, the default, in the curve's own direction) and `continuity` (`tangent`, the default, or `curvature`). Another reference than one sketch curve or one edge, or a feature that is no sketch, is refused (`a blend curve joins ends of sketch curves or model edges: pick one curve of a sketch or a 3D sketch, or one edge of a body`); one end of one curve twice is refused (`both picks are at the same end of the curve: pick near the two ends to join`).
- The curve leaves the first end on along its curve's direction outward and arrives at the second running on into its curve. It is one Bézier span (clamped knots, no weights), the Sketch tab's Blend Curve's construction (Blend Curve in a sketch) in space (`blend_control_space`): of degree 3 when both ends are Tangent, its inner control points on the end tangents a third of the distance between the ends along them; else of degree 5, its legs a fifth of the distance, and at a Curvature end its third control point `1.25 s² K` off the tangent (`K` the curve's curvature vector at the end, `s` the leg), which gives the blend that curvature vector there (on a line: none); at a Tangent end of a degree-5 blend it lies on the tangent. An end of a planar sketch's curve is found as the sketch's blend finds it and taken into space by the sketch's frame; an end of a 3D sketch's curve from the curve's first two derivatives at its end (lines, conics, helices and rational B-splines exactly).
- The curve is made again from the sketches on each recompute: it follows a source curve that moves, and an edited choice or end. A curve deleted from its sketch (the sketch's edit is not refused for it) fails the blend (`the curve of the blend's first end is no longer in its sketch: pick the end again`, or `… second end …`); so does a sketch without a result (`the sketch of the blend's first end has no result: it was suppressed, removed or failed`), a closed curve (`a closed curve has no end to blend from: pick an open curve`), an end without a direction (`the curve has no direction at its end to blend from`) and ends that meet within 1e-6 mm (`the ends already meet: Blend Curve joins ends with a gap between them`). The messages a person reads name no ids; the agents' detail does.
- The curve is the feature's curve (`F5:curve1`), as a Helix Curve's is: the `feature_curves` query lists it, the view draws it in the Construction folder with a light bulb, it is a path as `{"feature": "F5"}` (Sweep, Pipe, a loft rail, Pattern on Path, a construction plane or point along a path), and Project and Intersect take it in a later sketch. The design file keeps the definition as above.

| Query | Fields | Answer |
|---|---|---|
| `sketch_curve_ends` | `curve` (`{"sketch", "curve"}`, a planar or a 3D sketch's; an edge `{"body", "edge"}`, an open edge of a surface body `{"body", "free_edges"}`, a curve feature's curve `{"feature"}`) | `start`, `end`: where the curve starts and ends at the timeline marker, `[x, y, z]` in its sketch's component's coordinates, as a Blend Curve takes its ends; refused as the blend is for a closed curve, another reference or a curve the sketch no longer has |

```json
{"query": "sketch_curve_ends", "curve": {"sketch": "F1", "curve": "c3"}}
```

The Solid tab's Blend Curve picks the end nearer the click with it and marks it.
