# `drafting_explode`

Explodes 2D drafting block references into their blocks' entities, placed where the references show them, every copy of an array, keeping the look: an entity on layer 0 goes onto the reference's layer and by-block properties become the reference's; attribute values become texts. One undo step.

A command of [2D drafting › Blocks › `drafting_explode`](../topics/2d-drafting.md#drafting_explode). Run as `{"cmd": "drafting_explode", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing, by id (D1) or name |
| `handles` | array of string |  |  | yes | The block references |
| `sheet` | integer |  |  | no | A sheet (from 0): its paper space; left out, the model space |

## Example

```json
{
  "cmd": "drafting_explode",
  "drawing": "D1",
  "handles": [
    "2C"
  ]
}
```

## Result

drawing, handles (the new entities).

## Refusals and errors

- Refused for an entity that is no block reference, a reference on a locked layer, or one scaled unequally whose block has shapes it cannot keep.

## In the reference

```json
{"cmd": "drafting_explode", "drawing": "D1", "handles": ["2C"]}
```

- Block references become their blocks' entities, placed where they show them, every copy of an array (at most 10 000 copies), in the reference's place in the draw order with new handles, keeping the look: an entity on layer `0` goes onto the reference's layer, by-block properties become the reference's. The attributes' visible values and constant attribute definitions become texts; the other attribute definitions are left out. A nested reference stays a reference (explode it again).
- Refused for an entity that is no block reference, a reference on a locked layer, or one scaled unequally whose block has shapes it cannot keep. One undo step. Answer: `drawing`, `handles` (the new entities).
