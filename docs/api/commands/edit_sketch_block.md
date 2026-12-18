# `edit_sketch_block`

Edit Block: opens a block for an edit, in place at an instance (sketch and instance: its geometry free with the block's constraints and dimensions) or, without them, in a sketch made for the edit (its base point at the origin). What the sketch editing commands make there joins the block; finish_sketch_block ends the edit. One block is open at a time.

A command of [Sketch commands › Texts in exported files](../topics/sketch-commands.md#texts-in-exported-files). Run as `{"cmd": "edit_sketch_block", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `block` | string |  |  | yes | The block, by its name or its number |
| `instance` | string |  |  | no | The instance (k<n>) |
| `sketch` | string |  |  | no | The sketch of the instance to edit it at |

## Example

```json
{
  "block": "Slot",
  "cmd": "edit_sketch_block",
  "instance": "k6",
  "sketch": "F1"
}
```

```json
{
  "block": "Slot",
  "cmd": "edit_sketch_block"
}
```

## Result

sketch, instance.

Notes: Edit Block: opens it; result with the `sketch` it is open in and the `instance`

## Also described in

- [Sketch commands › Sketch blocks](../topics/sketch-commands.md#sketch-blocks)
