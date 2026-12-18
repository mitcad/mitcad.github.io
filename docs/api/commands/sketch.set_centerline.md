# `sketch.set_centerline`

Makes lines centre lines or not.

A command of [Sketch commands › Texts in exported files](../topics/sketch-commands.md#texts-in-exported-files). Run as `{"cmd": "sketch.set_centerline", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `lines` | array of string |  |  | yes | The lines (c<n>) |
| `sketch` | string |  |  | yes | The sketch (a planar sketch's uid) |
| `centerline` | boolean |  | `true` | no | Centre lines |

## Example

```json
{
  "cmd": "sketch.set_centerline",
  "lines": [
    "c3"
  ],
  "sketch": "F1"
}
```

## Result

Notes: makes the lines centre lines or not
