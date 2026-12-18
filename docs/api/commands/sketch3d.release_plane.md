# `sketch3d.release_plane`

Frees plane-bound arcs' and circles' normals.

A command of [3D sketches: `spatial_sketch` and `sketch3d`](../topics/3d-sketches-spatial_sketch-and-sketch3d.md). Run as `{"cmd": "sketch3d.release_plane", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `curves` | array of string |  |  | yes | The curves (c<n>) |
| `sketch` | string |  |  | yes | The 3D sketch (its uid) |

## Example

```json
{
  "cmd": "sketch3d.release_plane",
  "curves": [
    "c4"
  ],
  "sketch": "F1"
}
```

## Result

`Release Plane`: the normal starts along its axis and is free from then on

## Also described in

- [3D sketches: `spatial_sketch` and `sketch3d` › Turning a planar sketch into a 3D sketch](../topics/3d-sketches-spatial_sketch-and-sketch3d.md#turning-a-planar-sketch-into-a-3d-sketch)
