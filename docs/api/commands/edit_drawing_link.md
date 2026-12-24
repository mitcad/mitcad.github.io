# `edit_drawing_link`

Changes a leader or an offset between a sheet's views, one undo step (Edit Linked Leader, Edit Offset): a new first or second point, a leader's text (empty takes it away), an offset's axis or distance; the offset's view moves to hold it. Refused in words for an offset whose view cannot move along its axis, one another offset holds there already, or whose first point would move with its view. Result as add_drawing_link's.

A command of [Leaders and offsets between a sheet's views › `edit_drawing_link`](../topics/leaders-and-offsets-between-a-sheets-views.md#edit_drawing_link). Run as `{"cmd": "edit_drawing_link", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing, by id (D1) or name |
| `link` | integer |  |  | yes | The leader or offset, by its id |
| `axis` | one of `x`, `y` |  |  | no | An offset's axis on the sheet |
| `distance` | number | mm |  | no | An offset's distance from the first point to the second along its axis, signed, in the first point's space: the drafting's unit on a model space view, model millimetres on a design view, paper millimetres on the sheet |
| `first` | object |  |  | no | A new first point |
| `second` | object |  |  | no | A new second point |
| `text` | string |  |  | no | A leader's text at its second end; an empty one takes it away |

## Example

```json
{
  "cmd": "edit_drawing_link",
  "distance": 1200,
  "drawing": "D1",
  "link": 1
}
```

```json
{
  "cmd": "edit_drawing_link",
  "drawing": "D1",
  "link": 2,
  "text": "Valve"
}
```

## Refusals and errors

- Refused as `add_drawing_link` is, and for an axis or a distance of a leader, a text of an offset.
- Refused in words for an offset whose view cannot move along its axis, one another offset holds there already, or whose first point would move with its view.

## In the reference

```json
{"cmd": "edit_drawing_link", "drawing": "D1", "link": 1, "distance": 1200}
{"cmd": "edit_drawing_link", "drawing": "D1", "link": 2, "text": ""}
```

`first`, `second` (picked again), a leader's `text` (an empty one takes it away), an offset's `axis` and `distance`; at least one. The view moves to hold the offset as edited. One undo step, `Edit Linked Leader` or `Edit Offset`. Refused as `add_drawing_link` is, and for an axis or a distance of a leader, a text of an offset.
