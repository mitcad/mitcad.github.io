# `sketch.set_construction`

Makes curves construction curves or ordinary ones.

A command of [Sketch commands](../topics/sketch-commands.md). Run as `{"cmd": "sketch.set_construction", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `curves` | array of string |  |  | yes | The curves (c<n>) |
| `sketch` | string |  |  | yes | The sketch (a planar sketch's uid) |
| `construction` | boolean |  | `true` | no | Construction |

## Example

```json
{
  "cmd": "sketch.set_construction",
  "curves": [
    "c3"
  ],
  "sketch": "F1"
}
```

## Also described in

- [Offset's Maintain Source Construction Mode](../topics/offsets-maintain-source-construction-mode.md)
- [Offset's Constrain to Source and Geometry Type](../topics/offsets-constrain-to-source-and-geometry-type.md)
