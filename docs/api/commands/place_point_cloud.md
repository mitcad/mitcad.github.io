# `place_point_cloud`

Puts a point cloud into another occurrence's component, its placement kept, and/or back where it came in (reset).

A command of [Point clouds](../topics/point-clouds.md). Run as `{"cmd": "place_point_cloud", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | yes | The point cloud by its name (PointCloud1; point_clouds query) |
| `occurrence` | string |  |  | no | The occurrence path from the root (O1/O4); "" for the root |
| `reset` | boolean |  | `false` | no | Back where it came in: no placement |

## Example

```json
{
  "cmd": "place_point_cloud",
  "name": "PointCloud1",
  "reset": true
}
```

## Result

`{}`
