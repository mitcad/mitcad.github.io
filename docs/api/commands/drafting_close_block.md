# `drafting_close_block`

Closes the 2D drafting block edited in place: saved, its working entities and those drawn since it opened become the block's entities and every reference follows; or discarded. Either way they leave the space. One undo step.

A command of [2D drafting › Blocks › `drafting_close_block`](../topics/2d-drafting.md#drafting_close_block). Run as `{"cmd": "drafting_close_block", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing, by id (D1) or name |
| `save` | boolean |  |  | no | Save the changes (the default), or discard them |

## Example

```json
{
  "cmd": "drafting_close_block",
  "drawing": "D1",
  "save": true
}
```

## Result

drawing, block, saved.

## Refusals and errors

- `save` (the default) puts the working entities into the block, mapped back, and every reference follows; refused, with the edit still open, for a reference of the block itself among them (directly or through another block).

## In the reference

```json
{"cmd": "drafting_close_block", "drawing": "D1", "save": true}
```

- `save` (the default) puts the working entities into the block, mapped back, and every reference follows; refused, with the edit still open, for a reference of the block itself among them (directly or through another block). `"save": false` discards them.
- One undo step. Answer: `drawing`, `block`, `saved`.
