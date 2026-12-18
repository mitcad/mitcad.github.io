# `delete_point_cloud`

Deletes a point cloud; a deviation of it then says it is gone.

A command of [Point clouds](../topics/point-clouds.md). Run as `{"cmd": "delete_point_cloud", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | yes | The point cloud by its name (PointCloud1; point_clouds query) |

## Example

```json
{
  "cmd": "delete_point_cloud",
  "name": "PointCloud1"
}
```

## Result

`{}`. A deviation of it then says that it is gone
