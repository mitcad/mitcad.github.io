# `sketch_curve_ends`

Gives where a curve of a sketch or a 3D sketch starts and ends in space, as a Blend Curve takes its ends.

A query of [Blend Curve between sketch curve ends](../topics/blend-curve-between-sketch-curve-ends.md). Asked as `{"query": "sketch_curve_ends", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `curve` |  |  |  |  | (`{"sketch", "curve"}`, a planar or a 3D sketch's; an edge `{"body", "edge"}`, an open edge of a surface body `{"body", "free_edges"}`, a curve feature's curve `{"feature"}`) |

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

Answer: `start`, `end`: where the curve starts and ends at the timeline marker, `[x, y, z]` in its sketch's component's coordinates, as a Blend Curve takes its ends; refused as the blend is for a closed curve, another reference or a curve the sketch no longer has

## Refusals and errors

- `start`, `end`: where the curve starts and ends at the timeline marker, `[x, y, z]` in its sketch's component's coordinates, as a Blend Curve takes its ends; refused as the blend is for a closed curve, another reference or a curve the sketch no longer has

## In the reference

```json
{"query": "sketch_curve_ends", "curve": {"sketch": "F1", "curve": "c3"}}
```

The Solid tab's Blend Curve picks the end nearer the click with it and marks it.

## Also described in

- [Blend Curve between sketch curve ends](../topics/blend-curve-between-sketch-curve-ends.md)
- [Blend Curve from the ends of model edges](../topics/blend-curve-from-the-ends-of-model-edges.md)
- [Blend Curve from open edges of surface bodies](../topics/blend-curve-from-open-edges-of-surface-bodies.md)
- [Project and Blend Curve take open edges of surface bodies](../topics/project-and-blend-curve-take-open-edges-of-surface-bodies.md)
- [Blend Curve from the ends of curve features](../topics/blend-curve-from-the-ends-of-curve-features.md)
