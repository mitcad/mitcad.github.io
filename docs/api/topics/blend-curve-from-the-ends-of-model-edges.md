# Blend Curve from the ends of model edges

An end of a [Blend Curve](../topics/blend-curve-between-sketch-curve-ends.md) may be an end of a model edge besides a sketch curve's (GitHub mitcad/a 3D curve between the ends of two edges of two solids, tangent to them, as a loft's rail between the solids): a straight or curved edge of a solid or a surface body, by its topological name, in a placed component too.

```json
{"type": "blend_curve",
 "first": {"curve": {"body": "F1.b0", "edge": "E{F1:bottom|F1:side0}"}, "end": "end", "continuity": "curvature"},
 "second": {"curve": {"body": "F7.b0", "edge": "E{F7:bottom|F7:side0}"}, "end": "start"},
 "links": {"F7.b0": {"source": "O1"}}}
```

- `curve` `{"body", "edge"}`: one edge; `end` its start or end in the direction of its curve (the `sketch_curve_ends` query tells which is which); one end may be an edge and the other a sketch curve. The edge's feature must come before the blend.
- The end's point, its direction outward (the edge's tangent) and its curvature vector come from the edge's curve at that end (lines, circles and ellipses exactly, other curves as the kernel's B-spline of the edge), as for a 3D sketch's curve. The edge is found again on every recompute by its name, a renamed one followed as other edge references are, so the blend moves with the edge's end and stays tangent to it when a dimension of the body changes.
- `links` (optional, as an Isoparametric Curve's): for an edge of another component's body, `{body: {"source", "target"}}`, the occurrence it was picked at and where the blend's component is seen; the body is read in its component and moved into the blend's coordinates by the placements at the blend's point of the timeline. A link to a body that is no edge end's is refused. Moving, copying, reparenting and saving features as a component carry the links as they carry an Isoparametric Curve's.
- Failures, in words without names or ids (the agents' detail names them): an edge the body no longer has (`the edge of the blend's first end is no longer on its body: pick the end again`, or `… second end …`), a name that now finds several edges (`the edge of the blend's first end is now several edges: pick the end again`), a body without a result (`the body of the blend's first end has no result: it was suppressed, removed or failed`) and a closed edge, a whole circle or a closed spline (`a closed curve has no end to blend from: pick an open curve`).
- The `sketch_curve_ends` query takes an edge as `curve` (`{"body", "edge"}`) and answers where its curve starts and ends in its body's component's coordinates.
