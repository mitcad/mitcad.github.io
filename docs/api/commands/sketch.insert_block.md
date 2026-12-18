# `sketch.insert_block`

Insert Block: an instance of one of the design's sketch blocks, a rigid copy that follows every edit of the block, placed and turned by constraints and dimensions on its points and curves (its base point, its direction line).

A command of [Sketch commands › Texts in exported files](../topics/sketch-commands.md#texts-in-exported-files). Run as `{"cmd": "sketch.insert_block", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `block` | string |  |  | yes | The block, by its name or its number |
| `sketch` | string |  |  | yes | The sketch (a planar sketch's uid) |
| `angle` | number | rad |  | no | Its turn from the sketch's x axis, radians (0 when left out) |
| `at` | string or array of number | mm |  | no | Where its base point goes; the origin when left out: an existing point "p<n>", or [x, y] in mm (numbers: it is read once and cannot follow parameters) |

## Example

```json
{
  "angle": 0.5,
  "at": [
    60,
    0
  ],
  "block": "Slot",
  "cmd": "sketch.insert_block",
  "sketch": "F1"
}
```

## Result

the editing commands' fields, block, name, instance (k<n>).

Notes: Insert Block: an instance, its base point at `at`; refused into the block being edited or a block that holds it; the editing commands' fields, `block`, `name`, `instance`; see [Sketch blocks](../topics/sketch-commands.md#sketch-blocks)

## Refusals and errors

- Insert Block: an instance, its base point at `at`; refused into the block being edited or a block that holds it; the editing commands' fields, `block`, `name`, `instance`; see [Sketch blocks](../topics/sketch-commands.md#sketch-blocks)

## Also described in

- [Sketch commands › Sketch blocks](../topics/sketch-commands.md#sketch-blocks)
