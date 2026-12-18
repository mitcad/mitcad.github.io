# `delete_drawing_view`

Deletes a view with the views that come from it (on a cut sheet: a part; a view of a linked design's drawing alone, its design untouched).

A command of [Drawings in the design](../topics/drawings-in-the-design.md). Run as `{"cmd": "delete_drawing_view", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing: its id (D1) or name |
| `view` | integer |  |  | yes | The view by its id in the drawing (the drawing query lists them) |

## Example

```json
{
  "cmd": "delete_drawing_view",
  "drawing": "D1",
  "view": 3
}
```

## Result

drawing, deleted (the views' ids).

`deleted`: the view and the views that come from it; undo step `Delete view 3 of Drawing1`

## Also described in

- [Drawing views oriented in their component, and linked drawing views › Linked drawing views](../topics/drawing-views-oriented-in-their-component-and-linked-drawing-views.md#linked-drawing-views)
- [Cut sheets](../topics/cut-sheets.md)
