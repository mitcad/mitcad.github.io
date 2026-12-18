# `point_cloud_points`

Gives the points of a point cloud as base64 data, with their transform into the design and their colors.

A query of [Point clouds](../topics/point-clouds.md). Asked as `{"query": "point_cloud_points", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` |  |  |  |  |  |

The fields as the reference lists them; a blank Required means it does not say.

## Example

The reference has no example of it.

## Result

`name`, `count`, `points` (base64 of little-endian 32-bit floats, x, y, z per point from the origin), `linear` and `translation` (the transform into the design, the origin included), `colors` (base64 of r, g, b bytes per point, or null)

## Also described in

- [Survey point clouds](../topics/survey-point-clouds.md)
