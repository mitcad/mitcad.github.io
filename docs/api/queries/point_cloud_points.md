# `point_cloud_points`

Gives the points of a point cloud as base64 data, with their transform into the design and their colors.

A query of [Point clouds](../topics/point-clouds.md). Asked as `{"query": "point_cloud_points", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` |  |  |  |  |  |
| `max_points` |  |  |  |  | (at least 1: the points thinned further, every n-th) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "max_points": 10000,
  "name": "PointCloud1",
  "query": "point_cloud_points"
}
```

## Result

`name`, `count` (the points given), `cloud_count` (the cloud's points), `step` (every `step`-th point given), `points` (base64 of little-endian 32-bit floats, x, y, z per point from the origin; a full import's display sample), `linear` and `translation` (the transform into the design, the origin included), `colors` (base64 of r, g, b bytes per point, or null)
