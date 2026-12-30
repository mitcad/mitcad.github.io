# `drafting_delete_constraints`

Deletes constraints of a drawing's 2D drafting, one undo step: those named, and every constraint on the entities given; the entities stay.

A command of [2D drafting › Drafting constraints › `drafting_delete_constraints`](../topics/2d-drafting.md#drafting_delete_constraints). Run as `{"cmd": "drafting_delete_constraints", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing, by id (D1) or name |
| `constraints` | array of string |  |  | no | Constraints, by handle or name |
| `entities` | array of string |  |  | no | Entities whose every constraint goes, by handle |
| `sheet` | integer |  |  | no | A sheet (from 0): its paper space; left out, the model space |

## Example

```json
{
  "cmd": "drafting_delete_constraints",
  "drawing": "D1",
  "entities": [
    "2A"
  ]
}
```

## Result

drawing, removed (how many).

## In the reference

```json
{"cmd": "drafting_delete_constraints", "drawing": "D1", "entities": ["2A"]}
```

- `constraints` by handle or name, and every constraint on the `entities`; the entities stay. Answer: `removed` (how many).
