# `move_point_cloud`

Moves a point cloud in its component, after its placement: turned (rotate), then moved (translate).

A command of [Point clouds](../topics/point-clouds.md). Run as `{"cmd": "move_point_cloud", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | yes | The point cloud by its name (PointCloud1; point_clouds query) |
| `rotate` | object |  |  | no | A turn about an axis, counter-clockwise looking against it |
| `translate` | array of number | mm |  | no | The move along x, y and z, mm |

## Example

```json
{
  "cmd": "move_point_cloud",
  "name": "PointCloud1",
  "rotate": {
    "angle": 90,
    "axis": [
      0,
      0,
      1
    ]
  },
  "translate": [
    0,
    0,
    5
  ]
}
```

## Result

`{}`. Undo step `Move PointCloud1`; a motion that moves nothing is none

## Also described in

- [Point clouds › Align a point cloud](../topics/point-clouds.md#align-a-point-cloud)
