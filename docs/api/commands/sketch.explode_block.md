# `sketch.explode_block`

Explode Block: an instance of a sketch block becomes plain sketch geometry with its block's constraints and dimensions; it no longer follows the block.

A command of [Sketch commands › Texts in exported files](../topics/sketch-commands.md#texts-in-exported-files). Run as `{"cmd": "sketch.explode_block", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `instance` | string |  |  | yes | The instance (k<n>, the sketch query's blocks) |
| `sketch` | string |  |  | yes | The sketch (a planar sketch's uid) |

## Example

```json
{
  "cmd": "sketch.explode_block",
  "instance": "k7",
  "sketch": "F1"
}
```

## Result

Notes: Explode Block: the instance becomes plain sketch geometry with its block's constraints and dimensions; see [Sketch blocks](../topics/sketch-commands.md#sketch-blocks)

## Also described in

- [Sketch commands › Sketch blocks](../topics/sketch-commands.md#sketch-blocks)
