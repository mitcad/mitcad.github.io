# `draft_silhouette`

Gives the silhouette curve feature that the bodies and the pull direction of a draft analysis start, or why there is none.

A query of [Silhouette Curve from a draft analysis](../topics/silhouette-curve-from-a-draft-analysis.md). Asked as `{"query": "draft_silhouette", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `bodies` |  |  |  |  | (at least one) |
| `pull` |  |  |  |  |  |
| `occurrence` |  |  |  |  |  |
| `flip` |  |  |  |  | as a draft analysis has them |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "bodies": [
    "F2.b0",
    "F4.b0"
  ],
  "flip": true,
  "query": "draft_silhouette"
}
```

## Result

`left_out`: the bodies that are no solids, such as mesh bodies, and either `component` and `definition`, or `reason`

## In the reference

`draft_silhouette` tells which [`silhouette_curve`](../topics/editing-curves-in-a-3d-sketch.md#silhouette_curve) the bodies and the pull of a [draft analysis](../topics/draft-analysis.md) start. The analysis colors triangles; the curve is computed on the exact faces, so the analysis' `angle` and `refinement` have no part in it. The query changes nothing and reads no mesh.

```json
{"query": "draft_silhouette", "bodies": ["F2.b0", "F4.b0"], "flip": true}
{"component": "C0", "left_out": ["F4.b0"],
 "definition": {"type": "silhouette_curve", "bodies": ["F2.b0"], "direction": "z", "flip": true}}
```

## Also described in

- [Silhouette Curve from a draft analysis](../topics/silhouette-curve-from-a-draft-analysis.md)
