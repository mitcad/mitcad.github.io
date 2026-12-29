# `min_radius_analysis`

Finds the faces of bodies whose radius of curvature is smaller than a limit, such as places a cutter cannot reach.

A query of [Minimum radius analysis](../topics/minimum-radius-analysis.md). Asked as `{"query": "min_radius_analysis", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `bodies` |  |  |  |  | `faces` as above (every body at the marker but a [reference wing](../topics/wing-structure-ribs-and-spars-made-to-a-wing.md) when both are empty or left out) |
| `limit` | value | mm |  |  | (mm; none when left out) |
| `deviation` | value | mm |  |  | (mm, the marked faces' mesh; the 3MF export's 0.03 when left out) |
| `triangles` |  |  |  |  | (true; false: the numbers only) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "bodies": [
    "F2.b0"
  ],
  "limit": 1,
  "query": "min_radius_analysis",
  "triangles": false
}
```

## Result

`smallest` (mm, the smallest radius of all, null when no face bends), `at` (where it is, design coordinates), `body`, `body_name`, `face` (its face's name), `limit`, `under_count` and `under_area` (the faces under the limit, their exact area in mm²), `bodies`: [{`body`, `name`, `faces` (how many were analysed), `smallest`, `at`, `face`, `under_count`, `under_faces` (their names), `under_area`, `triangles`: the marked faces' triangles [[x, y, z, x, y, z, x, y, z], …]}]

## Also described in

- [Long live queries as model jobs](../topics/long-live-queries-as-model-jobs.md)
