# `drafting_define_block`

Defines a 2D drafting block of entities of a drawing's model space or a sheet's paper space, in their draw order, with the base point its references are placed by; its attribute definitions (ATTDEF entities) become the values its references ask for. The entities become a reference of the new block (convert), stay (keep) or are removed (delete). One undo step.

A command of [2D drafting › Blocks › `drafting_define_block`](../topics/2d-drafting.md#drafting_define_block). Run as `{"cmd": "drafting_define_block", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `base` | array of number |  |  | yes |  |
| `drawing` | string |  |  | yes | The drawing, by id (D1) or name |
| `handles` | array of string |  |  | yes | The entities it is made of |
| `name` | string |  |  | yes | The block's name: unique (any case), at most 255 letters, none of < > / \ " : ; ? * \| , = ` |
| `description` | string |  |  | no | The block's description |
| `originals` | one of `convert`, `keep`, `delete` |  |  | no | What becomes of the entities; convert by default |
| `sheet` | integer |  |  | no | A sheet (from 0): its paper space; left out, the model space |

## Example

```json
{
  "base": [
    0,
    0
  ],
  "cmd": "drafting_define_block",
  "drawing": "D1",
  "handles": [
    "2A",
    "2B"
  ],
  "name": "Door",
  "originals": "convert"
}
```

## Result

drawing, block (its handle), reference (convert's).

## Refusals and errors

- Refused for entities on a locked layer unless they are kept.

## In the reference

```json
{"cmd": "drafting_define_block", "drawing": "D1", "name": "Door",
 "base": [0, 0], "handles": ["2A", "2B"], "originals": "convert"}
```

- `drawing`; `sheet` (from 0): that sheet's paper space, left out the model space; `name`: unique in any case, at most 255 letters, none of `< > / \ " : ; ? * | , =` and the backquote, not starting with `*`; `base`: the point references are placed by; `handles`: the entities, taken in their draw order; `originals`: `convert` (the default: a reference of the new block at `base` where they were, with the attributes' defaults), `keep` (they stay, the block gets copies) or `delete`; `description`.
- Refused for entities on a locked layer unless they are kept.
- One undo step, `Define the block Door in Drawing1`. Answer: `drawing`, `block` (its handle), `reference` (`convert`'s; else null).
