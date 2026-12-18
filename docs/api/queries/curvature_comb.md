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
| `limit` | value | mm |  |  | (mm, above 0) |
| `read` |  |  |  |  | (`{"item", "at"}`) |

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

`scale` (the one used), `teeth`, `inflections` (how many in all), `smallest`, `limit` (echoed), `reading`, `combs`: one per curve, in the items' order: {`item` (its index), `kind` (`sketch_curve`, `edge` or `geometry`), `closed`, `straight`, `undefined`, `length` (mm), `max_curvature` (1/mm), `min_radius` (mm; null when straight), `tightest`, `under` (with `limit`), `teeth`: [{`t` (the curve's parameter), `point`, `tip` ([x, y, z]), `curvature`, `under` (with `limit`)}], `inflections`: [{`t`, `point`}]}, or {`item`, `error`} for an item that cannot be combed

## In the reference

```json
{"query": "curvature_comb", "teeth": 2, "items": [{"sketch": "F2", "curve": "c27"}]}
→ {"combs": [{"item": 0, "kind": "sketch_curve", "straight": false, "undefined": false,
              "tightest": {"t": 0.41, "point": [-40.2, 17.3, 8.6], "curvature": 0.071, "radius": 14.1}, …}], …}
```

**Kept as an analysis** (`add_analysis`, `edit_analysis`; files): `{"type": "curvature_comb", "curves": [...], "teeth": 50, "size": 1, "limit": 5}`, named `CurvatureComb<n>`: `curves` sketch curves (`{"sketch", "curve"}`, of 2D or 3D sketches) and edges (`{"body", "edge"}`), each with its `occurrence` when its component is placed more than once; `teeth` (2 to 1000) and `size` (above 0) left out of files at their defaults, `limit` left out when none. It is drawn while shown (one shown at a time, as every drawn analysis); the `analyses` query's `error` says, in words, how many of its curves are not in the design at the timeline marker (a sketch not computed there or without the curve, a body without the edge, an occurrence that no longer places its component). A reorientation keeps it; moving an occurrence into another component rewrites its curves' occurrence paths.

In the application: Inspect › Curvature Comb for picked sketch curves and edges, and sketch mode's Curvature comb option (app/COMMANDS.md "Curvature Comb").

## Also described in

- [Analyses](../topics/analyses.md)
- [Curvature comb](../topics/curvature-comb.md)
