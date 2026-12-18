# `sketch.set_dimension_text`

Where a dimension's value is shown.

A command of [Sketch commands](../topics/sketch-commands.md). Run as `{"cmd": "sketch.set_dimension_text", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `dimension` | string |  |  | yes | The dimension (k<n>) |
| `sketch` | string |  |  | yes | The sketch (a planar sketch's uid) |
| `text` | array of number | mm |  | yes | Where: [x, y] in mm, sketch coordinates (numbers only) |

## Example

```json
{
  "cmd": "sketch.set_dimension_text",
  "dimension": "k3",
  "sketch": "F1",
  "text": [
    10,
    12
  ]
}
```

## Result

Notes: where the value is shown; undo step `Move Dimension in Sketch1`

## Also described in

- [Sketch commands › Placed dimension values follow translated geometry](../topics/sketch-commands.md#placed-dimension-values-follow-translated-geometry)
