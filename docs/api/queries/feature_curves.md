# `feature_curves`

Lists the curves of the Intersection Curve features before the timeline marker, as polylines.

A query of [Queries › feature_curves](../topics/queries.md#feature_curves). Asked as `{"query": "feature_curves", …}`.

## Fields

none

## Example

```json
{
  "query": "feature_curves"
}
```

## Result

`[{"uid", "name", "points"}]` in timeline order: each [curve feature](../topics/curve-features.md) before the timeline marker that evaluated (an Intersection, Helix, Equation, Isoparametric, Blend, Composite Curve, a Curve on Face, an Offset Curve, a Curve Through Points, a Silhouette Curve, a Reference Edges, a cosmetic weld, a Move of curves), its curve as one polyline in its component's coordinates ([Drawn curves follow their shape](../topics/curve-features.md#drawn-curves-follow-their-shape)); a curve whose pieces do not all join also has `polylines`, one for each run of pieces that join, which the view draws instead. A curve that a Move before the marker moved without a copy is not listed: it is drawn where the Move put it, as the Move's own curve

## Also described in

- [Feature definitions › blend_curve](../topics/feature-definitions.md#blend_curve)
- [Feature definitions › reference_faces, reference_edges › What a reference makes](../topics/feature-definitions.md#what-a-reference-makes)
- [Feature definitions › intersection_curve](../topics/feature-definitions.md#intersection_curve)
- [Feature definitions › equation_curve](../topics/feature-definitions.md#equation_curve)
- [Feature definitions › isoparametric_curve](../topics/feature-definitions.md#isoparametric_curve)
- [Curve features](../topics/curve-features.md)
- [Curve features › Drawn curves follow their shape](../topics/curve-features.md#drawn-curves-follow-their-shape)
- [Curves in several runs](../topics/curves-in-several-runs.md)
- [Feature definitions › move › Moved feature curves](../topics/feature-definitions.md#moved-feature-curves)
- [Feature definitions › weld](../topics/feature-definitions.md#weld)
