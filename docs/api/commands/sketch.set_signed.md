# `sketch.set_signed`

Kept for older scripts: every horizontal and vertical distance keeps its direction, so this leaves the dimension and its point as they are; another dimension type is refused.

A command of [Sketch commands › Texts in exported files](../topics/sketch-commands.md#texts-in-exported-files). Run as `{"cmd": "sketch.set_signed", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `dimension` | string |  |  | yes | The dimension (k<n>) |
| `drawing_sketch` | object | mm |  | yes, or `sketch` | In place of sketch: a sketch under a drawing view, which the command edits as it edits a design sketch, in the sketch's own coordinates (true size, mm), changing nothing of the design; give either sketch or drawing_sketch, not both |
| `sketch` | string |  |  | yes, or `drawing_sketch` | The sketch (a planar sketch's uid); give either sketch or drawing_sketch, not both |
| `signed` | boolean |  | `true` | no | Signed |

## Example

```json
{
  "cmd": "sketch.set_signed",
  "dimension": "k3",
  "sketch": "F1"
}
```

## Result

Notes: kept for older scripts: every horizontal and vertical distance keeps its stored direction, so the dimension, its value and its point stay as they are; another dimension type is refused (see [Signed point dimensions](../topics/kinds-of-sketch-dimensions.md#signed-point-dimensions))

## Refusals and errors

- kept for older scripts: every horizontal and vertical distance keeps its stored direction, so the dimension, its value and its point stay as they are; another dimension type is refused (see [Signed point dimensions](../topics/kinds-of-sketch-dimensions.md#signed-point-dimensions))
- Kept for older scripts: every horizontal and vertical distance keeps its direction, so this leaves the dimension and its point as they are; another dimension type is refused.

## Also described in

- [Kinds of sketch dimensions › Signed point dimensions](../topics/kinds-of-sketch-dimensions.md#signed-point-dimensions)
