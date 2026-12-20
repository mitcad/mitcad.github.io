# `point_cloud_alignment`

Tells where aligning a point cloud would move it, without moving it.

A query of [Point clouds › Align a point cloud](../topics/point-clouds.md#align-a-point-cloud). Asked as `{"query": "point_cloud_alignment", …}`.

## Fields

as `align_point_cloud`

## Example

```json
{
  "body": "F2.b0",
  "faces": [
    "F2:end(r{c1})"
  ],
  "name": "PointCloud1",
  "query": "point_cloud_alignment",
  "start": "shape"
}
```

## Result

the same; the cloud stays where it is
