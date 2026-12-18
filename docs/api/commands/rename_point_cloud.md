# `rename_point_cloud`

Renames a point cloud; its deviations follow it.

A command of [Point clouds](../topics/point-clouds.md). Run as `{"cmd": "rename_point_cloud", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | yes | The point cloud by its name (PointCloud1; point_clouds query) |
| `new_name` | string |  |  | yes | Its new name |

## Example

```json
{
  "cmd": "rename_point_cloud",
  "name": "PointCloud1",
  "new_name": "Scan"
}
```

## Result

`{}`. The deviations of the cloud follow it
