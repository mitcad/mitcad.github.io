# `delete_drawing_link`

Removes a leader or an offset between a sheet's views, one undo step (Delete Linked Leader, Delete Offset); the views stay where they are.

A command of [Leaders and offsets between a sheet's views › `delete_drawing_link`](../topics/leaders-and-offsets-between-a-sheets-views.md#delete_drawing_link). Run as `{"cmd": "delete_drawing_link", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing, by id (D1) or name |
| `link` | integer |  |  | yes | The leader or offset, by its id |

## Example

```json
{
  "cmd": "delete_drawing_link",
  "drawing": "D1",
  "link": 1
}
```

## Result

drawing, sheet, deleted (its id).

## In the reference

```json
{"cmd": "delete_drawing_link", "drawing": "D1", "link": 1}
```

Removes it; the views stay where they are. One undo step, `Delete Linked Leader` or `Delete Offset`. Answer: `drawing`, `sheet`, `deleted`.
