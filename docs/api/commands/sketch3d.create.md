# `sketch3d.create`

Adds a 3D sketch at the timeline marker.

A command of [3D sketch commands › Drawing in a 3D sketch](../topics/3d-sketch-commands.md#drawing-in-a-3d-sketch). Run as `{"cmd": "sketch3d.create", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | no | Its name; default the next 3DSketch<n> |
| `support` | string or object |  |  | no | What its frame follows: xy (the default), xz, yz, a construction plane "F5" or a planar face {"face", "body"} |

## Example

```json
{
  "cmd": "sketch3d.create"
}
```

```json
{
  "cmd": "sketch3d.create",
  "name": "Route",
  "support": "xz"
}
```

## Result

uid, name.

`uid`, `name` (`3DSketch1`)

## Also described in

- [Feature definitions › spatial_sketch › Support, frame and values of a 3D sketch](../topics/feature-definitions.md#support-frame-and-values-of-a-3d-sketch)
- [3D sketch commands](../topics/3d-sketch-commands.md)
