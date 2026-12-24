# `sketch.set_dimension_text`

Where a dimension's value is shown.

A command of [Sketch commands › Texts in exported files](../topics/sketch-commands.md#texts-in-exported-files). Run as `{"cmd": "sketch.set_dimension_text", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `dimension` | string |  |  | yes | The dimension (k<n>) |
| `drawing_sketch` | object | mm |  | yes, or `sketch` | In place of sketch: a sketch under a drawing view, which the command edits as it edits a design sketch, in the sketch's own coordinates (true size, mm), changing nothing of the design; give either sketch or drawing_sketch, not both |
| `sketch` | string |  |  | yes, or `drawing_sketch` | The sketch (a planar sketch's uid); give either sketch or drawing_sketch, not both |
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

Notes: where the value is shown; undo step `Move Dimension in Sketch1`. A placed value moves with its geometry in drags and moves (see [Placed dimension values follow translated geometry](../topics/kinds-of-sketch-dimensions.md#placed-dimension-values-follow-translated-geometry))

## Also described in

- [Kinds of sketch dimensions › Placed dimension values follow translated geometry](../topics/kinds-of-sketch-dimensions.md#placed-dimension-values-follow-translated-geometry)
