# `surface_analysis`

Gives a surface quality analysis of the faces of bodies, such as zebra stripes or curvature, as colored meshes for the view and its numbers.

A query of [Surface quality analyses](../topics/surface-quality-analyses.md). Asked as `{"query": "surface_analysis", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `analysis` |  |  |  |  | (a definition as above with its `type`; a kept one as the `analyses` query lists it, its `name`, `visible`, `error` and `stripe_direction` left) |
| `deviation` | value | mm |  |  | (mm; the 3MF export's 0.03 when left out) |
| `geometry` |  |  |  |  | (true; false: the numbers only) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "analysis": {
    "bodies": [
      "F2.b0"
    ],
    "direction": "z",
    "stripes": 12,
    "type": "zebra",
    "width": 0.5
  },
  "geometry": false,
  "query": "surface_analysis"
}
```

## Result

`type`, and per type: **zebra** `direction` (unit), `stripes`, `width`, `bodies`: [{`body`, `name`, `faces` (count), `triangles`: {`dark`, `light`: [[x, y, z × 3], …]}, `dark_area`, `light_area` (mm²), `dark_triangles`, `light_triangles`}], and the four totals; **curvature** `kind`, `unit` (`1/mm^2` or `1/mm`), `limit` (given, else the largest magnitude), `automatic`, `bodies`: [{`body`, `name`, `faces`, `triangles`, `mesh`: {`positions` (x, y, z after each other), `indices` (three per triangle), `values` (per vertex, null for none)}, `min`, `min_at`, `max`, `max_at`}], `triangles`, `min`, `min_at`, `max`, `max_at`; **isocurve** `count`, `curvature`, `bodies`: [{`body`, `name`, `count` (curves), `points`, `curves`: [{`face` (its index among those analysed), `along` (`u` or `v`), `at` (0 to 1), `points`, `normals` (flat), `curvatures` (1/mm, null for none)}], `min`, `min_at`, `max`, `max_at`}], `curves`, `points`, the extremes, and with `curvature` `limit` and `automatic`; **environment** `image`, `bodies`: [{`body`, `name`, `faces`, `triangles`, `mesh`: {`positions`, `normals`, `indices`}}], `triangles`
