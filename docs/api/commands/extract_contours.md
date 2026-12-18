# `extract_contours`

Makes the contour lines of a point cloud's ground (design Z up) as sketches, one on a horizontal plane at each elevation of the interval between the ground's lowest and highest heights, from every point the cloud keeps collected into a height grid of the given cell.

A command of [Point clouds › Survey point clouds](../topics/point-clouds.md#survey-point-clouds). Run as `{"cmd": "extract_contours", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `cell` | number | mm |  | yes | The height grid's cell, mm: the analysis' resolution |
| `interval` | number | mm |  | yes | Between neighbouring elevations, mm |
| `name` | string |  |  | yes | The point cloud by its name (PointCloud1; point_clouds query) |
| `base` | number | mm |  | no | An elevation the contours pass through, mm; 0 when left out |
| `boundary` | array of array of number | mm |  | no | A polygon of the design's XY plane, mm, inside which the ground is taken; the whole cloud when left out |
| `profiles` | array of object |  |  | no | Closed sketch profiles seen from above as the boundary instead of a polygon (a profile's holes are outside it), each {"sketch": "F<n>", "region": "r{...}"} as the profiles query gives them |
| `tolerance` | number | mm |  | no | How far a thinned line may stray from the contour, mm; a quarter of the cell when left out |

## Example

```json
{
  "cell": 250,
  "cmd": "extract_contours",
  "interval": 500,
  "name": "PointCloud1"
}
```

## Result

`sketches` (`sketch`, `elevation_mm`), `lines`, `segments`, `low_mm`, `high_mm`, `points` (read in the grid), `cells`, `filled`. One undo step `Extract Contours` for all

## Also described in

- [Point clouds › Survey point clouds](../topics/point-clouds.md#survey-point-clouds)
- [Point clouds › Survey point clouds › Boundaries of sketch profiles](../topics/point-clouds.md#boundaries-of-sketch-profiles)
