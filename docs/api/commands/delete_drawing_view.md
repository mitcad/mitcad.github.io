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

`drawing`, `deleted`: the view and the views that come from it; undo step `Delete view 3 of Drawing1`

## Refusals and errors

- On a cut sheet ([Cut sheets](../topics/cut-sheets.md)) the generic commands work on its parts as on views: `edit_drawing_view` with `place`, `move` or `rotation` (any other field is refused), `delete_drawing_view`, `edit_drawing` (its name) and `delete_drawing`; `add_drawing_view` is refused.

## In the reference

On a cut sheet ([Cut sheets](../topics/cut-sheets.md)) the generic commands work on its parts as on views: `edit_drawing_view` with `place`, `move` or `rotation` (any other field is refused), `delete_drawing_view`, `edit_drawing` (its name) and `delete_drawing`; `add_drawing_view` is refused. `export_drawing` with the cut sheet as `drawing` writes it as `export_cut_sheet` does, without labels.

## Also described in

- [Drawings in the design](../topics/drawings-in-the-design.md)
- [Views](../topics/views.md)
- [Views › Linked drawing views](../topics/views.md#linked-drawing-views)
- [Views moved to another sheet](../topics/views-moved-to-another-sheet.md)
- [Cut sheets › Cut sheet parts](../topics/cut-sheets.md#cut-sheet-parts)
