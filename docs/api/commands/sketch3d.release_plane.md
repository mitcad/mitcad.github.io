# `sketch3d.release_plane`

Frees plane-bound arcs' and circles' normals.

A command of [3D sketch commands › Relations and dimensions of 3D sketches](../topics/3d-sketch-commands.md#relations-and-dimensions-of-3d-sketches). Run as `{"cmd": "sketch3d.release_plane", …}`.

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

the normal starts along its axis and is free from then on; `Release Plane`

## Also described in

- [3D sketch commands › Turning a planar sketch into a 3D sketch](../topics/3d-sketch-commands.md#turning-a-planar-sketch-into-a-3d-sketch)
