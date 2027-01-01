# `blend_curve`

`blend_curve` makes a 3D curve that joins an end of one curve to an end of another, Tangent (G1) or Curvature (G2) continuous at each end, each end with its own choice.

A feature definition of type `blend_curve` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › blend_curve](../topics/feature-definitions.md#blend_curve).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `first`, `second` |  |  |  | no | the blend's two ends, each `curve`, `end` (`start` or `end`, the default, in the direction of the curve) and `continuity` (`tangent`, the default, or `curvature`). |
| `links` |  |  |  | no | (optional): for an edge of another component's body, see [Blend Curve from the ends of model edges](../topics/feature-definitions.md#blend-curve-from-the-ends-of-model-edges). |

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

`blend_curve` makes a 3D curve that joins an end of one curve to an end of another, Tangent (G1) or Curvature (G2) continuous at each end, each end with its own choice. Each end is an end of a sketch curve (of a planar or a 3D sketch), of a model edge, of an open edge of a surface body or of a curve feature's curve, in any mix; the two may be in different sketches or bodies and skew in space, and one curve's two ends may be joined too.

```json
{"type": "blend_curve",
 "first": {"curve": {"sketch": "F1", "curve": "c3"}, "end": "end", "continuity": "curvature"},
 "second": {"curve": {"sketch": "F2", "curve": "c3"}, "end": "start", "continuity": "tangent"}}
```

- `first`, `second`: the blend's two ends, each `curve`, `end` (`start` or `end`, the default, in the direction of the curve) and `continuity` (`tangent`, the default, or `curvature`). `curve` is one of:
  - `{"sketch", "curve"}`: one curve of a planar sketch or a 3D sketch, any open curve (a line, an arc, an elliptical arc, a spline; construction curves too);
  - `{"body", "edge"}`: one edge of a body, by its topological name ([Blend Curve from the ends of model edges](../topics/feature-definitions.md#blend-curve-from-the-ends-of-model-edges));
  - `{"body", "free_edges"}`: an open edge of a surface body ([Blend Curve from open edges of surface bodies](../topics/feature-definitions.md#blend-curve-from-open-edges-of-surface-bodies));
  - `{"feature"}`: the whole curve of a curve feature ([Blend Curve from the ends of curve features](../topics/feature-definitions.md#blend-curve-from-the-ends-of-curve-features)).
- `links` (optional): for an edge of another component's body, see [Blend Curve from the ends of model edges](../topics/feature-definitions.md#blend-curve-from-the-ends-of-model-edges).
- Refused when checked: another reference, or a feature that makes no curve (`a blend curve joins ends of sketch curves, model edges or curve features: pick one curve of a sketch or a 3D sketch, one edge of a body or a curve feature`, the one message for every such reference); one end of one curve twice (`both picks are at the same end of the curve: pick near the two ends to join`).
- **The curve.** It leaves the first end along its curve's direction outward and arrives at the second running on into its curve. It is one Bézier span (clamped knots, no weights), the construction of the Sketch tab's Blend Curve ([Blend Curve in a sketch](../topics/sketch-commands.md#blend-curve-in-a-sketch)) in space (`blend_control_space`): of degree 3 when both ends are Tangent, its inner control points on the end tangents a third of the distance between the ends along them; else of degree 5, its legs a fifth of the distance, and at a Curvature end its third control point `1.25 s² K` off the tangent (`K` the curve's curvature vector at the end, `s` the leg), which gives the blend that curvature vector there (on a line: none); at a Tangent end of a degree-5 blend it lies on the tangent.
- **The ends.** An end of a planar sketch's curve is found as the sketch's blend finds it and taken into space by the sketch's frame; an end of a 3D sketch's curve from the curve's first two derivatives at its end (lines, conics, helices and rational B-splines exactly); an edge's, an open edge's and a curve feature's from its curve, as their subsections say.
- **Recompute.** The curve is made again from its sources on each recompute: it follows a source curve that moves, and an edited choice or end. Failures, in words without names or ids (the agents' detail names them): a curve deleted from its sketch (the sketch's edit is not refused for it: `the curve of the blend's first end is no longer in its sketch: pick the end again`, or `… second end …`), a sketch without a result (`the sketch of the blend's first end has no result: it was suppressed, removed or failed`), a closed curve (`a closed curve has no end to blend from: pick an open curve`), an end without a direction (`the curve has no direction at its end to blend from`) and ends that meet within 1e-6 mm (`the ends already meet: Blend Curve joins ends with a gap between them`).
- **What it makes.** The curve is the feature's curve (`F5:curve1`), as a Helix Curve's is: the `feature_curves` query lists it, the view draws it in the Construction folder with a light bulb, it is a [path](../topics/references-to-geometry.md#paths) as `{"feature": "F5"}` (Sweep, Pipe, a loft rail, Pattern on Path, a construction plane or point along a path), and Project and Intersect take it in a later sketch. The design file keeps the definition as written.
- **Where the ends are.** The `sketch_curve_ends` query answers where a curve of any of these forms starts and ends, as the blend takes them (the query's row: [Sketch queries](../topics/sketch-queries.md)):

```json
{"query": "sketch_curve_ends", "curve": {"sketch": "F1", "curve": "c3"}}
```

- **The panel.** The Solid tab's Blend Curve (`solid.blend_curve`, app/COMMANDS.md) picks the end nearer the click and marks it; it takes a sketch curve, an edge, an open edge picked in the view or selected before the command and a curve feature picked in the view, the Browser or the timeline into *Curve 1* and *Curve 2*.

#### Blend Curve from the ends of model edges

An end may be an end of a model edge: a straight or curved edge of a solid or a surface body, by its topological name, in a placed component too (a curve between the ends of two edges of two solids, tangent to them, as a loft's rail between the solids).

```json
{"type": "blend_curve",
 "first": {"curve": {"body": "F1.b0", "edge": "E{F1:bottom|F1:side0}"}, "end": "end", "continuity": "curvature"},
 "second": {"curve": {"body": "F7.b0", "edge": "E{F7:bottom|F7:side0}"}, "end": "start"},
 "links": {"F7.b0": {"source": "O1"}}}
```

- `curve` `{"body", "edge"}`: one edge; `end` its start or end in the direction of its curve (the `sketch_curve_ends` query tells which is which). The edge's feature must come before the blend.
- The end's point, its direction outward (the edge's tangent) and its curvature vector come from the edge's curve at that end (lines, circles and ellipses exactly, other curves as the kernel's B-spline of the edge), as for a 3D sketch's curve. The edge is found again on every recompute by its name, a renamed one followed as other edge references are, so the blend moves with the edge's end and stays tangent to it when a dimension of the body changes.
- `links` (optional, as an Isoparametric Curve's): for an edge of another component's body, `{body: {"source", "target"}}`, the occurrence it was picked at and where the blend's component is seen; the body is read in its component and moved into the blend's coordinates by the placements at the blend's point of the timeline. A link to a body that is no edge end's is refused. Moving, copying, reparenting and saving features as a component carry the links as they carry an Isoparametric Curve's.
- Failures, in words without names or ids: an edge gone from the body (`the edge of the blend's first end is no longer on its body: pick the end again`, or `… second end …`), a name that finds several edges (`the edge of the blend's first end is now several edges: pick the end again`), a body without a result (`the body of the blend's first end has no result: it was suppressed, removed or failed`) and a closed edge, a whole circle or a closed spline (`a closed curve has no end to blend from: pick an open curve`).
- `sketch_curve_ends` of an edge answers where its curve starts and ends in its body's component's coordinates.

#### Blend Curve from open edges of surface bodies

An end may be an end of an open edge of a surface body: an edge of one face only, which has no name of its own, picked as a Composite Curve's free edge is, by its opening and a point on it.

```json
{"type": "blend_curve",
 "first": {"curve": {"body": "F2.b0", "free_edges": {"opening": {"faces": ["F2:side(c1)"]}, "at": [[10, 0, 10]]}},
           "end": "end", "continuity": "curvature"},
 "second": {"curve": {"body": "F4.b0", "free_edges": {"opening": {"faces": ["F4:side(c1)"]}, "at": [[50, 0, 10]]}},
            "end": "start"}}
```

- `curve` `{"body", "free_edges"}`: `free_edges` an `openings` entry of the surface features (`opening`, optional `faces`, `at`); its point (in the coordinates of the body's component, as the view names a free edge by its middle; one point written bare, `[x, y, z]`, is read too) picks the opening's edge nearest it, which must be one edge (an entry without a point: the opening's only edge). `end` is the edge's start or end in the direction of its curve, as for a named edge.
- The edge is found again on every recompute, so the blend follows the surface when it changes; its end's point, direction outward and curvature vector come from its curve as a named edge's do. Reorient Design turns the point.
- `links`: a free edge of another component's body is linked as a named edge is; its point stays in that component's coordinates and is moved with the body.
- Failures, in words: an edge gone from the surface where the end was picked (`the open edge of the blend's first end is no longer on its surface: pick the end again`, or `… second end …`), an entry that picks several edges (`the open edges of the blend's first end are several edges: pick one edge near the end to join`), a closed one (`a closed curve has no end to blend from: pick an open curve`).
- `sketch_curve_ends` takes such a `curve` too and answers where the edge starts and ends.
- Blend Surface between two surfaces' open edges picks single free edges the same way (its sides' `openings` entries with a point each); its panel starts with Whole Opening off, so that a click on an open edge takes that edge (app/COMMANDS.md).

#### Blend Curve from the ends of curve features

An end may be an end of a curve feature's curve (a spring's pigtail joined to its main coils): a Helix Curve, an Intersection Curve, an Isoparametric Curve, a 3D Equation Curve, a Composite Curve, a Curve Through Points, another Blend Curve, a Move of curves, any feature that makes a curve, named as a [path](../topics/references-to-geometry.md#paths) names it.

```json
{"type": "blend_curve",
 "first": {"curve": {"sketch": "F1", "curve": "c1"}, "end": "end", "continuity": "curvature"},
 "second": {"curve": {"feature": "F2"}, "end": "start", "continuity": "curvature"}}
```

- `curve` `{"feature": "F5"}`: the whole curve of a feature before the blend in its component. `start` is the free end of the curve's first piece, `end` the free end of its last (a Helix Curve with Growth, an Intersection Curve or a Composite Curve has several pieces; a piece running against the curve is taken by its other end); its point, direction outward and curvature vector come from that piece's curve, as a model edge's do.
- `run` (optional): of a curve in several runs apart (an Intersection Curve of a plane lengthwise through a tube) the run that `end` is an end of, so that each of the free ends of its open runs can be joined ([One run of a curve in several, as an end](../topics/curves-in-several-runs.md#one-run-of-a-curve-in-several-as-an-end)). Without it `start` is the first run's start and `end` the last run's end.
- The blend refers to the feature: it follows the curve when the feature's values change (a Helix Curve's pitch or radius) and when the curve moves; a Move of curves is picked as its own feature (the moved curve), the moved feature itself still where it was. The design file keeps the end as written; Reorient Design and Replace Component take it as any other `{"feature"}` reference.
- Refused when checked: a feature that makes no curve (the message every other reference gets, above). Failures, in words: a closed curve (one closed piece, or pieces whose start and end meet: `a closed curve has no end to blend from: pick an open curve`), a feature without a curve at the blend's point of the timeline (suppressed, removed or failed: `the curve feature of the blend's first end has no curve: it was suppressed, removed or failed`, or `… second end …`).
- `sketch_curve_ends` takes `{"feature"}` too and answers where the whole curve starts and ends; with `at`, a place on the curve, the ends of the run there and its `run`.
