# `drafting_erase`

Erases entities of a drawing's model space, or with sheet of that sheet's paper space, by their handles, in one undo step. Refused for a handle the space lacks.

A command of [2D drafting › Model space and paper spaces › `drafting_erase`](../topics/2d-drafting.md#drafting_erase). Run as `{"cmd": "drafting_erase", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing, by id (D1) or name |
| `handles` | array of string |  |  | yes | The entities' handles (hexadecimal digits) |
| `sheet` | integer |  |  | no | A sheet (from 0): its paper space; left out, the drawing's model space |

## Example

```json
{
  "cmd": "drafting_erase",
  "drawing": "D1",
  "handles": [
    "2A"
  ]
}
```

## Result

drawing, erased.

## Refusals and errors

- One undo step; refused, with nothing erased, for a handle the space lacks.
- Refused for a handle the space lacks.

## In the reference

```json
{"cmd": "drafting_erase", "drawing": "D1", "sheet": 0, "handles": ["2A", "2B"]}
```

- One undo step; refused, with nothing erased, for a handle the space lacks. Answer: `drawing`, `erased`.
