# `remove_sketch_block`

Deletes a sketch block; refused while it has instances in sketches or in other blocks.

A command of [Sketch blocks](../topics/sketch-blocks.md). Run as `{"cmd": "remove_sketch_block", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `block` | string |  |  | yes | The block, by its name or its number |

## Example

```json
{
  "block": "Slot",
  "cmd": "remove_sketch_block"
}
```

## Result

Notes: refused in words while it has instances in sketches or blocks

## Refusals and errors

- refused in words while it has instances in sketches or blocks
- Deletes a sketch block; refused while it has instances in sketches or in other blocks.
