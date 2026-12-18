# `add_sketch_block`

Create Block: a sketch's points and curves become a named block of the design and an instance of it in place (keeping their ids); the block's own constraints and dimensions leave the sketch. Projected geometry and texts are refused.

A command of [Sketch commands › Texts in exported files](../topics/sketch-commands.md#texts-in-exported-files). Run as `{"cmd": "add_sketch_block", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `items` | array of string |  |  | yes | Its points and curves (p3, c4) |
| `sketch` | string |  |  | yes | The sketch (a planar sketch's uid) |
| `angle` | number | rad | `0` | no | Its base direction from the sketch's x axis, radians |
| `base` | array of number |  |  | no | Its base point, [x, y] in the sketch; the first item's first point when left out |
| `name` | string |  |  | no | Its name; Block<n> when left out |

## Example

```json
{
  "base": [
    10,
    0
  ],
  "cmd": "add_sketch_block",
  "items": [
    "c1",
    "c2",
    "c3",
    "c4"
  ],
  "name": "Slot",
  "sketch": "F1"
}
```

## Result

the sketch edit's fields, block, name, sketch, instance.

Notes: Create Block: the selection becomes block `name` and an instance of it in place, keeping its ids and the sketch's constraints that place it (dropped when the sketch would not solve with them); undo step `Create Block Slot`; result as a sketch edit, with `block`, `name`, `sketch`, `instance`; see [Sketch blocks](../topics/sketch-commands.md#sketch-blocks)

## Refusals and errors

- Projected geometry and texts are refused.

## Also described in

- [Sketch commands › Sketch blocks](../topics/sketch-commands.md#sketch-blocks)
