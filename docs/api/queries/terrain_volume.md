# `terrain_volume`

Measures the volumes of a point cloud's ground above and below a datum elevation inside a boundary, from every point the cloud keeps collected into a height grid of the given cell, with the area measured. Nothing changes.

A query of [Point clouds › Survey point clouds](../topics/point-clouds.md#survey-point-clouds). Asked as `{"query": "terrain_volume", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` |  |  |  |  | (the cloud) |
| `cell` | value | mm |  |  | (mm) |
| `datum` | value | mm |  |  | (mm, 0), `boundary` or `profiles` (as `extract_contours`'s) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "cell": 500,
  "name": "Survey",
  "profiles": [
    {
      "region": "r{c1[c4,c2],c2[c1,c3],c3[c2,c4],c4[c3,c1]}",
      "sketch": "F4"
    }
  ],
  "query": "terrain_volume"
}
```

## Result

`above_mm3` (cut: heights above the datum times the cell's area), `below_mm3` (fill), `net_mm3`, `area_mm2`, `cells`, `empty_cells` (inside the boundary without a height, left out), `filled_cells`, `low_mm`, `high_mm`, `points`, `name`

## Also described in

- [Point clouds › Survey point clouds › Boundaries of sketch profiles](../topics/point-clouds.md#boundaries-of-sketch-profiles)
