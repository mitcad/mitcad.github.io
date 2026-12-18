# `finish_sketch_block`

Finish Block: the open block's geometry becomes the block and every instance follows (constraints on removed geometry are reported in warnings), or with cancel the block stays as it was. A sketch made for the edit goes.

A command of [Sketch blocks](../topics/sketch-blocks.md). Run as `{"cmd": "finish_sketch_block", …}`.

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

## In the reference

- **Edit Block** opens the block: in place (`sketch` and `instance`), its geometry free, the block's constraints and dimensions in the sketch (a turned instance has the block's horizontals and verticals parallel and perpendicular to its direction line; its horizontal and vertical alignments and distances are left out, said in a warning), or, without them, in a sketch made for the edit ("Block Slot", on XY, the base point at the origin). Everything drawn while it is open joins the block; `finish_sketch_block` takes the open geometry, with the constraints and dimensions between it, as the block (instances of other blocks among it nest), and every instance follows; `cancel` leaves the block as it was. A sketch made for the edit goes when it ends. One block is open at a time.

## Also described in

- [Sketch blocks](../topics/sketch-blocks.md)
