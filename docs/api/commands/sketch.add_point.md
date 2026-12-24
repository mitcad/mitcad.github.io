# `sketch.add_point`

A new point.

A command of [Sketch commands › Texts in exported files](../topics/sketch-commands.md#texts-in-exported-files). Run as `{"cmd": "sketch.add_point", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `at` | array of number or string | mm |  | yes | Where: [x, y]; a coordinate is a number (mm) or a text, an expression of parameters ("w", "w/2", "h + 3"), kept as a dimension from the sketch's origin so that the point follows the parameters (model_reference {"section": "Point coordinates as expressions"}) |
| `drawing_sketch` | object | mm |  | yes, or `sketch` | In place of sketch: a sketch under a drawing view, which the command edits as it edits a design sketch, in the sketch's own coordinates (true size, mm), changing nothing of the design; give either sketch or drawing_sketch, not both |
| `sketch` | string |  |  | yes, or `drawing_sketch` | The sketch (a planar sketch's uid); give either sketch or drawing_sketch, not both |
| `fixed` | boolean |  | `false` | no | Fixed where it is |

## Example

```json
{
  "at": [
    "w/2",
    5
  ],
  "cmd": "sketch.add_point",
  "sketch": "F1"
}
```

## Also described in

- [Point coordinates as expressions](../topics/point-coordinates-as-expressions.md)
- [Commands › Undo, revisions and the saved state](../topics/commands.md#undo-revisions-and-the-saved-state)
- [Kinds of sketch dimensions › Signed point dimensions](../topics/kinds-of-sketch-dimensions.md#signed-point-dimensions)
