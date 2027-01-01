# `print_thickness`

Finds where bodies are thinner than a minimum wall thickness for printing, and the thinnest place of each body.

A query of [Print analysis](../topics/print-analysis.md). Asked as `{"query": "print_thickness", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `bodies` |  |  |  |  |  |
| `minimum` |  |  |  |  | (0.8) |
| `deviation` |  |  |  |  |  |
| `triangles` |  |  |  |  | (true; false: the summary only) |
| `max_triangles` |  |  |  |  | (at most this many pieces per body) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "bodies": [
    "F2.b0"
  ],
  "minimum": 0.8,
  "query": "print_thickness",
  "triangles": false
}
```

## Result

`minimum`, `bodies`: [{`body`, `name`, `thinnest` (mm, or `null` when no ray met the other side: an open mesh), `at` (the point of the thinnest wall on the surface, or `null`), `to` (the point on its other side), `regions` (connected groups of the thin pieces), `thin_triangles` (how many pieces), `triangles` (where the walls are under the minimum, as above: a thin triangle of the mesh whole, or the thin pieces of one thin only in part; left out with `"triangles": false`), `truncated` (true when `max_triangles` left some out)}], `thinnest`, `at`, `regions`, `thin_triangles` (and `truncated`) of all of them. Over MCP `triangles` is false unless the query gives it

## In the reference

- **Cancellation:** run inside a model job (the job's `RecomputeMonitor`, Progress and cancellation), `print_overhangs` and `print_thickness` check the job between bodies and the rays check it every 256 triangles; a canceled one is rejected with `the computation was canceled` and keeps nothing. Without a job (`mitcad-cli`) they run to the end.

## Also described in

- [Long live queries as model jobs](../topics/long-live-queries-as-model-jobs.md)
- [Thickness analysis](../topics/thickness-analysis.md)
- [Manufacturing check](../topics/manufacturing-check.md)
- [Print analysis](../topics/print-analysis.md)
