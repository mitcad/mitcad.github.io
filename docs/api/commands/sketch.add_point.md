# `sketch.add_point`

A new point.

A command of [Sketch commands › Texts in exported files](../topics/sketch-commands.md#texts-in-exported-files). Run as `{"cmd": "sketch.add_point", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `at` | array of number or string | mm |  | yes | Where: [x, y]; a coordinate is a number (mm) or a text, an expression of parameters ("w", "w/2", "h + 3"), kept as a dimension from the sketch's origin so that the point follows the parameters (model_reference {"section": "Point coordinates as expressions"}) |
| `sketch` | string |  |  | yes | The sketch (a planar sketch's uid) |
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
