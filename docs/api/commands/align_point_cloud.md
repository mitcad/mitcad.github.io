# `align_point_cloud`

Moves a point cloud onto a body (its faces, or some of them), a mesh body or another cloud: from where it is, from picked point pairs or from its shape, refined by the best fit (iterative closest points); answers the motion and the remaining deviation. The point_cloud_alignment query takes the same fields and moves nothing.

A command of [Point clouds › Align a point cloud](../topics/point-clouds.md#align-a-point-cloud). Run as `{"cmd": "align_point_cloud", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | yes | The point cloud by its name (PointCloud1; point_clouds query) |
| `best_fit` | boolean |  | `true` | no | Refines the start by the best fit |
| `body` | string |  |  | no | The target body's uid (bodies query); or give target_cloud |
| `faces` | array of string |  |  | no | Only these faces of the body are matched; all when left out |
| `max_distance` | number | mm |  | no | Points farther than this from the target (mm) are left out; the mean distance and three standard deviations when left out |
| `max_iterations` | integer |  | `200` | no | The best fit's rounds at most |
| `max_samples` | integer |  | `20000` | no | The cloud's points matched at most (every n-th of a larger cloud) |
| `pairs` | array of object |  |  | no | Picked point pairs, at least three: a point on the cloud and its place on the target, in the design's coordinates |
| `region` | object |  |  | no | Only the cloud's points in this box take part (inside is not read) |
| `start` | one of `placed`, `shape`, `pairs` |  |  | no | Where the best fit starts: where the cloud is (default), its middle and main axes matched to the target's, or the pairs |
| `target_cloud` | string |  |  | no | Another point cloud as the target, by its name |

## Example

```json
{
  "body": "F1.b0",
  "cmd": "align_point_cloud",
  "name": "PointCloud1",
  "start": "shape"
}
```

## Result

`motion` ({`linear` row by row, `translation`}: the cloud's motion in the design), `rms_mm`, `mean_mm`, `max_mm` (the distances of the points matched, after it), `matched` and `sampled` (points), `iterations`, `converged`, `best_fit`, `pairs_rms_mm` (with pairs: their root mean square distance after the motion). The motion goes into the cloud's placement (taken into its component's coordinates), as `move_point_cloud`'s does: undo step `Align PointCloud1`, none when it moves nothing

## Also described in

- [Point clouds › Align a point cloud](../topics/point-clouds.md#align-a-point-cloud)
