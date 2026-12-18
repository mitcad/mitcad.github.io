# `sketch3d.set_construction`

Makes curves construction curves or ordinary ones.

A command of [3D sketch commands › Relations and dimensions of 3D sketches](../topics/3d-sketch-commands.md#relations-and-dimensions-of-3d-sketches). Run as `{"cmd": "sketch3d.set_construction", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `curves` | array of string |  |  | yes | The curves (c<n>) |
| `sketch` | string |  |  | yes | The 3D sketch (its uid) |
| `construction` | boolean |  | `true` | no | Construction |

## Example

```json
{
  "cmd": "sketch3d.set_construction",
  "curves": [
    "c3"
  ],
  "sketch": "F1"
}
```

## Result

`Construction`
