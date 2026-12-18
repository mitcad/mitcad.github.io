# `set_point_cloud_visible`

Shows or hides a point cloud.

A command of [Point clouds](../topics/point-clouds.md). Run as `{"cmd": "set_point_cloud_visible", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | yes | The point cloud by its name (PointCloud1; point_clouds query) |
| `visible` | boolean |  |  | yes |  |

## Example

```json
{
  "cmd": "set_point_cloud_visible",
  "name": "PointCloud1",
  "visible": false
}
```

## Result

`{}`. Undo step `Show …`/`Hide …`
