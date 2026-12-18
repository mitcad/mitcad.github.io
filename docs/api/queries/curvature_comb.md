# `curvature_comb`

Gives the curvature combs of curves and edges: their teeth for drawing them, each curve's tightest bend and smallest radius, the portions under a radius limit, and the radius at a picked place.

A query of [Curvature comb](../topics/curvature-comb.md). Asked as `{"query": "curvature_comb", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `items` |  |  |  |  | (below) |
| `teeth` |  |  |  |  | (per curve, 2 to 1000; 50) |
| `scale` | value | mm |  |  | (mm per 1/mm; left out: the longest tooth of all the combs is `size` times a quarter of the diagonal of the box round the teeth's points) |
| `size` |  |  |  |  | (1, above 0) |
| `in_sketch` |  |  |  |  | (false) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "items": [
    {
      "curve": "c27",
      "sketch": "F2"
    }
  ],
  "query": "curvature_comb",
  "teeth": 2
}
```

## Result

`scale` (the one used), `teeth`, `inflections` (how many in all), `combs`: one per curve, in the items' order: {`item` (its index), `kind` (`sketch_curve`, `edge` or `geometry`), `closed`, `straight`, `length` (mm), `max_curvature` (1/mm), `min_radius` (mm; null when straight), `teeth`: [{`t` (the curve's parameter), `point`, `tip` ([x, y, z]), `curvature`}], `inflections`: [{`t`, `point`}]}, or {`item`, `error`} for an item that cannot be combed

## In the reference

In the application: Inspect › Curvature Comb for picked sketch curves and edges, and sketch mode's Curvature comb option (app/COMMANDS.md "Curvature Comb").

## Also described in

- [Curvature comb: 3D sketch curves, tightest bends, a radius limit and a reading](../topics/curvature-comb-3d-sketch-curves-tightest-bends-a-radius-limit-and-a-reading.md)
- [Undefined curvature in the curvature comb](../topics/undefined-curvature-in-the-curvature-comb.md)
- [Curvature comb](../topics/curvature-comb.md)
