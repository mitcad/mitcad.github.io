# `filter_point_cloud`

Makes a new point cloud of a cloud's points without its outliers and noise and cropped by a box or a lasso; the cloud it came from is kept, hidden.

A command of [Point cloud tools › Filter](../topics/point-cloud-tools.md#filter). Run as `{"cmd": "filter_point_cloud", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | yes | The point cloud by its name (PointCloud1; point_clouds query) |
| `crop_box` | object |  |  | no | A crop by a box in the design's coordinates |
| `keep_shown` | boolean |  | `false` | no | The cloud it came from stays shown |
| `lasso` | object |  |  | no | A crop by a lasso: a polygon on a plane facing the viewer, the points seen inside it along normal |
| `new_name` | string |  |  | no | The new cloud's name; '<name> Filtered' when left out |
| `radius` | object | mm |  | no | Outliers by radius: points with fewer than neighbors others within radius mm |
| `smooth` | object |  |  | no | Noise: each point moved onto the plane of its nearest points |
| `statistical` | object |  |  | no | Statistical outliers: points whose neighbors are farther than the cloud's mean by more than ratio standard deviations |

## Example

```json
{
  "cmd": "filter_point_cloud",
  "name": "PointCloud1",
  "statistical": {
    "neighbors": 16,
    "ratio": 2.0
  }
}
```

## Result

`name` (the new cloud's), `count`, `from` (the cloud's points), `cropped`, `statistical`, `radius` (points each took out), `smoothed` (points moved), `largest_move_mm`. Undo step `Filter PointCloud1`

## Also described in

- [Survey point clouds](../topics/survey-point-clouds.md)
