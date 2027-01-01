# `sketch_curve_ends`

Gives where a curve of a sketch or a 3D sketch starts and ends in space, as a Blend Curve takes its ends.

A query of [Sketch queries](../topics/sketch-queries.md). Asked as `{"query": "sketch_curve_ends", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `curve` |  |  |  |  | a planar or a 3D sketch's curve `{"sketch", "curve"}`, a model edge `{"body", "edge"}`, an open edge of a surface body `{"body", "free_edges"}` or a curve feature's whole curve `{"feature"}`, for a… |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "curve": {
    "curve": "c3",
    "sketch": "F1"
  },
  "query": "sketch_curve_ends"
}
```

## Result

`start`, `end`: where the curve starts and ends at the timeline marker, `[x, y, z]` in the coordinates of its sketch's (or body's, or feature's) component, as a Blend Curve takes its ends (for the panels' End 1 and End 2 markers); refused as the blend is for a closed curve, another reference or a curve gone from its sketch; with `at` on a curve in several runs apart the ends of the run there and its `run`, or `no_ends`; with `run` where that run's ends are now ([One run of a curve in several, as an end](../topics/curves-in-several-runs.md#one-run-of-a-curve-in-several-as-an-end)); see [blend_curve](../topics/feature-definitions.md#blend_curve)

## Refusals and errors

- `start`, `end`: where the curve starts and ends at the timeline marker, `[x, y, z]` in the coordinates of its sketch's (or body's, or feature's) component, as a Blend Curve takes its ends (for the panels' End 1 and End 2 markers); refused as the blend is for a closed curve, another reference or a curve gone from its sketch; with `at` on a curve in several runs apart the ends of the run there and its `run`, or `no_ends`; with `run` where that run's ends are now ([One run of a curve in several, as an end](../topics/curves-in-several-runs.md#one-run-of-a-curve-in-several-as-an-end)); see [blend_curve](../topics/feature-definitions.md#blend_curve)

## Also described in

- [Feature definitions › blend_curve](../topics/feature-definitions.md#blend_curve)
- [Feature definitions › blend_curve › Blend Curve from the ends of model edges](../topics/feature-definitions.md#blend-curve-from-the-ends-of-model-edges)
- [Feature definitions › blend_curve › Blend Curve from open edges of surface bodies](../topics/feature-definitions.md#blend-curve-from-open-edges-of-surface-bodies)
- [Feature definitions › blend_curve › Blend Curve from the ends of curve features](../topics/feature-definitions.md#blend-curve-from-the-ends-of-curve-features)
- [Projections › Projecting an open edge of a surface body](../topics/projections.md#projecting-an-open-edge-of-a-surface-body)
