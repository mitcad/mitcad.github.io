# `drafting_edit_block`

Opens a 2D drafting block for editing in place: its entities are copied into the space where a reference shows them (reference), or at the block's own coordinates (block), to edit with every drafting command; the reference is hidden and the rest of the space faded until drafting_close_block. One block at a time. One undo step.

A command of [2D drafting › Blocks › `drafting_edit_block`](../topics/2d-drafting.md#drafting_edit_block). Run as `{"cmd": "drafting_edit_block", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing, by id (D1) or name |
| `block` | string |  |  | no | The block, by name or handle, instead of a reference |
| `reference` | string |  |  | no | An entity's handle, hexadecimal |
| `sheet` | integer |  |  | no | A sheet (from 0): its paper space; left out, the model space |

## Example

```json
{
  "cmd": "drafting_edit_block",
  "drawing": "D1",
  "reference": "2C"
}
```

## Result

drawing, editing.

## Refusals and errors

- Refused while another block is being edited.

## In the reference

```json
{"cmd": "drafting_edit_block", "drawing": "D1", "reference": "2C"}
```

- `reference`: a block reference of the space, its block opened where it shows it; or `block` (by name or handle), opened at the block's own coordinates. Refused while another block is being edited.
- One undo step, `Edit the block Door in place`. Answer: `drawing`, `editing` (`block`, `paper`, `reference`, `placement` as `[a, b, c, d, e, f]` (x' = a x + c y + e, y' = b x + d y + f), `working`: the copies' handles, `first_new`: entities from this handle on drawn since belong to the block).
