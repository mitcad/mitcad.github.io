# Blend Curve from the ends of curve features

An end of a [Blend Curve](../topics/blend-curve-between-sketch-curve-ends.md) may also be an end of a curve feature's curve (MitCad Cloud report a spring's pigtail joined to its main coils): a Helix Curve, an Intersection Curve, an Isoparametric Curve, a 3D Equation Curve, a Composite Curve, a Curve Through Points, another Blend Curve, a Move of curves, any feature that makes a curve, named as a path names it.

```json
{"type": "blend_curve",
 "first": {"curve": {"sketch": "F1", "curve": "c1"}, "end": "end", "continuity": "curvature"},
 "second": {"curve": {"feature": "F2"}, "end": "start", "continuity": "curvature"}}
```

- `curve` `{"feature": "F5"}`: the whole curve of a feature before the blend in its component. `start` is the free end of the curve's first piece, `end` the free end of its last (a Helix Curve with Growth, an Intersection Curve or a Composite Curve has several pieces; a piece running against the curve is taken by its other end); its point, direction outward and curvature vector come from that piece's curve, as a model edge's do. Either end may be a curve feature, a sketch curve or an edge.
- The blend refers to the feature: it follows the curve when the feature's values change (a Helix Curve's pitch or radius) and when the curve moves; a Move of curves is picked as its own feature (the moved curve), the moved feature itself still where it was. The design file keeps the end as written; Reorient Design and Replace Component take it as any other `{"feature"}` reference.
- Refused when checked: a feature that makes no curve (`a blend curve joins ends of sketch curves, model edges or curve features: pick one curve of a sketch or a 3D sketch, one edge of a body or a curve feature`, the message every other reference gets too). Failures, in words: a closed curve (one closed piece, or pieces whose start and end meet: `a closed curve has no end to blend from: pick an open curve`), a feature without a curve at the blend's point of the timeline (suppressed, removed or failed: `the curve feature of the blend's first end has no curve: it was suppressed, removed or failed`, or `… second end …`).
- The `sketch_curve_ends` query takes `{"feature"}` too and answers where the whole curve starts and ends, for the panel's End 1 and End 2 markers.
- The panel (`solid.blend_curve`, app/COMMANDS.md) takes a curve feature picked in the view, the Browser or the timeline into *Curve 1* and *Curve 2*.
