# `composite_curve`

`composite_curve` joins existing curves of several sources end to end into one curve feature: curves of planar and 3D sketches, named and free edges of one body or several, and whole curve features…

A feature definition of type `composite_curve` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › composite_curve](../topics/feature-definitions.md#composite_curve).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `curves` |  |  |  |  | the picks in the order picked, each a curve of a sketch or a 3D sketch (`{"sketch", "curve"}`), a named edge of a body (`{"body", "edge"}`), free edges of a surface body by their opening as a path's… |
| `reversed` |  |  |  |  | runs the chain the other way; a closed chain keeps its start. |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "chain": false,
    "curves": [
      {
        "curve": "c3",
        "sketch": "F2"
      },
      {
        "feature": "F3"
      },
      {
        "body": "F1.b0",
        "edge": "E{F1:bottom|F1:side0}"
      }
    ],
    "reversed": false,
    "type": "composite_curve"
  }
}
```

## In the reference

`composite_curve` joins existing curves of several sources end to end into one curve feature: curves of planar and 3D sketches, named and free edges of one body or several, and whole curve features (an Intersection, Helix, Blend, Isoparametric or 3D Equation Curve, another Composite Curve, any feature that makes a curve). Later features take it as a [path](../topics/references-to-geometry.md#paths) with `{"feature": "F7"}`, as every curve feature: Sweep's path, guide rail and second rail, Pipe's path, a Loft's rails and center line, Pattern on Path, a construction plane or point along a path, and Project and Intersect in a sketch, each with its own checks.

```json
{"type": "composite_curve",
 "curves": [{"sketch": "F2", "curve": "c3"},
            {"feature": "F3"},
            {"body": "F1.b0", "edge": "E{F1:bottom|F1:side0}"}],
 "chain": false, "reversed": false}
```

- `curves`: the picks in the order picked, each a curve of a sketch or a 3D sketch (`{"sketch", "curve"}`), a named edge of a body (`{"body", "edge"}`), free edges of a surface body by their opening as a path's `openings` entry picks them (`{"body", "free_edges": {"opening", "faces", "at"}}`) or a whole curve feature (`{"feature"}`: all of its pieces, in its own order). Picks of one sketch, one body or one feature make one source. Empty: `pick the curves to join`; the same pick twice: `a curve is picked more than once: remove the repeated pick`; a feature that is no sketch or makes no curve: `a composite curve joins sketch curves, edges and curve features: …`. Whether a sketch still has a curve, or a body an edge, is the evaluation's, as for a Blend Curve.
- A curve feature adds nothing. A piece reached twice within its source is taken once. It never looks into another source.
- `reversed`: runs the chain the other way; a closed chain keeps its start.
- The pieces are checked before they are joined, each refusal in words with the place marked (`places`, points): the same piece twice by what it is (the sketch and curve, the body and edge, the feature and its piece) or by its geometry, also through a nested Composite Curve or a chained pick (`the same curve is taken more than once: remove the repeated pick`); a closed piece among others (`a closed curve can only be a composite curve by itself: …`); two pieces where two or more points inside one lie on the other (`two of the curves overlap at the marked place: …`; one such point is a crossing, which is no join and is left to the feature that uses the curve); an end within the join tolerance of two points where ends meet that are apart (`ends of the curves lie too close together at the marked point to tell which of them join`); three or more ends at a point (`the curves do not make one chain: three or more of them meet at the marked point`); a gap wider than the join tolerance (`the curves do not make one chain: there is a gap between them at the marked ends`, the two nearest free ends marked; separate closed loops: `… they make separate loops`). Nothing is bridged, trimmed, split or smoothed: each piece keeps its geometry and only turns as the chain runs; sharp corners stay.
- The chain runs as every path does ([Paths](../topics/references-to-geometry.md#paths)): from the free end of the first piece of the first pick when that piece ends the chain, else along that piece's own direction; a closed chain from that piece's start. A chained pick keeps its seed as its first piece, a curve feature its own first piece. The chain is joined again on every recompute, so the same picks give the same start and direction, also after saving and opening.
- A source that is gone fails the feature: `a picked sketch curve is gone: it was deleted from its sketch, or the sketch was suppressed or failed; pick the curves again`, `a picked edge is no longer on its body: pick the edges again` (the edge marked), `a picked free edge is no longer on its body: …`, `a picked curve feature has no curve: it was suppressed, removed or failed`, `the body of a picked edge has no result: …`. The messages a person reads name no ids or coordinates; the agents' detail does. Edges of bodies of other components are not taken (the feature's own component's, as a path's edges).
- The curve is the feature's curve, its pieces `F7:curve1`, `F7:curve2`, ... in order along it ([Curve features](../topics/curve-features.md)); the design file keeps the definition as above (the curve is joined again, never stored). The 3D Equation Curve each piece comes from (the curve itself, a Move of it or a sketch curve projected from it) is kept with the curve, so that a Sweep's or a Pipe's path or a Loft's rail along the composite refuses a self-crossing equation curve's piece as it refuses the curve itself.
- A preview of a `composite_curve` reports its chain under `composite_curve`: `length` (mm, along its pieces), `closed`, `start`, `direction` (the unit tangent at the start), `end` and `pieces`; none when the chain failed. The panel's result line and Start, Direction and End markers read it.
