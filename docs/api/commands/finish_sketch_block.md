# `finish_sketch_block`

Finish Block: the open block's geometry becomes the block and every instance follows (constraints on removed geometry are reported in warnings), or with cancel the block stays as it was. A sketch made for the edit goes.

A command of [Sketch commands › Texts in exported files](../topics/sketch-commands.md#texts-in-exported-files). Run as `{"cmd": "finish_sketch_block", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `cancel` | boolean |  | `false` | no | Leave the block as it was |

## Example

```json
{
  "cmd": "finish_sketch_block"
}
```

## Result

Notes: Finish Block: the open block taken (every instance follows; `warnings` count lost constraints) or left as it was

## Also described in

- [Sketch commands › Sketch blocks](../topics/sketch-commands.md#sketch-blocks)
