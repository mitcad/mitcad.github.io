# `sketch.explode_block`

Explode Block: an instance of a sketch block becomes plain sketch geometry with its block's constraints and dimensions; it no longer follows the block.

A command of [Sketch blocks](../topics/sketch-blocks.md). Run as `{"cmd": "sketch.explode_block", …}`.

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

Notes: Explode Block

## In the reference

- **Explode Block** (`sketch.explode_block`) turns an instance into plain sketch geometry with its block's constraints and dimensions; nested instances stay instances. Its base point and direction line go unless the sketch's constraints use them.

## Also described in

- [Sketch blocks](../topics/sketch-blocks.md)
