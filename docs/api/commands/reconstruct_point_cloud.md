# `reconstruct_point_cloud`

Builds a closed mesh of a point cloud (normals estimated, a signed distance from their tangent planes meshed) as a new mesh body in the cloud's component.

A command of [Point clouds › Reconstruct a mesh from a point cloud](../topics/point-clouds.md#reconstruct-a-mesh-from-a-point-cloud). Run as `{"cmd": "reconstruct_point_cloud", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | yes | The point cloud by its name (PointCloud1; point_clouds query) |
| `detail` | integer |  | `64` | no | Cubes of the grid along the cloud's longest side |
| `neighbors` | integer |  | `12` | no | The nearest points a normal is estimated of |

## Example

```json
{
  "cmd": "reconstruct_point_cloud",
  "detail": 64,
  "name": "PointCloud1"
}
```

## Result

`feature`, `body`, `body_name`, `points` (used), `vertices`, `triangles`, `cell_mm`, `shells`, `dropped_shells` (away from the points), `small_shells` (bubbles under four cubes across), `closed` (every edge shared by two triangles, once each way), `volume_mm3`, `mean_deviation_mm` and `max_deviation_mm` (the cloud's points' distances from the mesh, of at most 20 000). Undo step `Reconstruct PointCloud1`
