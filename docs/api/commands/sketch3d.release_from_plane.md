# `sketch3d.release_from_plane`

Takes points out of the On Sketch Plane relation.

A command of [3D sketches: `spatial_sketch` and `sketch3d`](../topics/3d-sketches-spatial_sketch-and-sketch3d.md). Run as `{"cmd": "sketch3d.release_from_plane", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `points` | array of string |  |  | yes | The points (p<n>) |
| `sketch` | string |  |  | yes | The 3D sketch (its uid) |

## Example

```json
{
  "cmd": "sketch3d.release_from_plane",
  "points": [
    "p2"
  ],
  "sketch": "F1"
}
```

## Result

their elevation groups (coincident points, a plane-bound curve's points) leave the On Sketch Plane relation, which goes when it is empty; `released`: the representatives taken out

## Also described in

- [3D sketches: `spatial_sketch` and `sketch3d` › Turning a planar sketch into a 3D sketch](../topics/3d-sketches-spatial_sketch-and-sketch3d.md#turning-a-planar-sketch-into-a-3d-sketch)
