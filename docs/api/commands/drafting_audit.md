# `drafting_audit`

Finds what is wrong in a drawing (entities on missing layers or with missing line types, styles or blocks, invalid geometry, blocks holding themselves, references to missing entities, constraints on them, missing layer 0 or current entries, a next handle in use) and fixes it as one undo step; fix false only reports.

A command of [2D drafting › Purge, audit and overkill › `drafting_audit`](../topics/2d-drafting.md#drafting_audit). Run as `{"cmd": "drafting_audit", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing, by id (D1) or name |
| `fix` | boolean |  |  | no | Whether to fix what is found; left out, true; false changes nothing |

## Example

```json
{
  "cmd": "drafting_audit",
  "drawing": "D1",
  "fix": false
}
```

```json
{
  "cmd": "drafting_audit",
  "drawing": "D1"
}
```

## Result

drawing, count, fixed, found (per defect its count, name in words, handles, left unfixed), message.

## In the reference

```json
{"cmd": "drafting_audit", "drawing": "D1", "fix": false}
```

- Finds what is wrong in the drawing and, with `fix` (true when left out), fixes it; `fix: false` changes nothing. What it finds, by its id in `found`, and how it fixes it:
  - `handle_seed`: the next handle already given out; moved past every handle;
  - `missing_layer_zero`: layer 0 made again;
  - `missing_current`: a current layer, text style or dimension style that does not exist; layer 0 and the `Standard` styles (made when missing) become current;
  - `self_holding_block`: blocks holding themselves, through others or directly; the references closing the circle are erased;
  - `invalid_geometry`: a coordinate that is no number, a negative radius, a polyline without vertices, a line through no direction, a reference scaled by zero; erased;
  - `missing_block`, `missing_image`: references to a block, images to a definition that does not exist; erased (a dimension's, table's or multileader's block dropped and drawn from its definition);
  - `missing_layer`: moved to layer 0; `missing_linetype`: by layer; `missing_text_style`, `missing_dim_style`: the current one; `missing_style` (multilines, multileaders, tables): the `Standard` one or the first, left when there is none;
  - `missing_entry_of_entry`: layers and styles naming an entry that does not exist; `Continuous`, the current text style, by layer, no block;
  - `missing_entity`: references to entities that do not exist (a group's members, a hatch's boundary objects, a leader's annotation); dropped; `lost_constraint`: constraints on them, deleted.
- Answer: `drawing`, `count`, `fixed`, `found` (per defect: `count`, `name` in words, as the command line's report shows it, `handles` of what has it, at most 100, `left` unfixed), `message` (`Audit found 2 defects and fixed them.`). Undo label `Audit Drawing1`.
