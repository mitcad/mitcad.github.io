# `rename_sketch_block`

Renames a sketch block; a name another block has is refused.

A command of [Sketch commands › Texts in exported files](../topics/sketch-commands.md#texts-in-exported-files). Run as `{"cmd": "rename_sketch_block", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `block` | string |  |  | yes | The block, by its name or its number |
| `name` | string |  |  | yes | Its new name |

## Example

```json
{
  "block": "Slot",
  "cmd": "rename_sketch_block",
  "name": "Long slot"
}
```

## Result

Notes: a name another block has is refused

## Refusals and errors

- a name another block has is refused
- Renames a sketch block; a name another block has is refused.

## Also described in

- [Sketch commands › Sketch blocks](../topics/sketch-commands.md#sketch-blocks)
