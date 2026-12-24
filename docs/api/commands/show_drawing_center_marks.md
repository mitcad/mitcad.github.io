# `show_drawing_center_marks`

Show All Center Marks: the automatic center marks and centerlines of a view hidden one by one drawn again, one undo step; none hidden changes nothing.

A command of [Hidden lines and center marks in drawing views](../topics/hidden-lines-and-center-marks-in-drawing-views.md). Run as `{"cmd": "show_drawing_center_marks", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing: its id (D1) or name |
| `view` | integer |  |  | yes | The view by its id in the drawing (the drawing query lists them) |

## Example

```json
{
  "cmd": "show_drawing_center_marks",
  "drawing": "D1",
  "view": 1
}
```

## Result

drawing, view, shown (how many).

`drawing`, `view`, `shown` (how many); undo step `Show all center marks in view 1 of Drawing1`; none hidden changes nothing
