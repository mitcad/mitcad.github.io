# `copy_drawing_items`

Gives the chosen views and annotations of a drawing sheet as paste_drawing_items takes them: whole views with what is on them, annotations of views not copied, text notes, lines drawn on the sheet and the middle of their places. Nothing changes.

A query of [Duplicating drawing sheets and copying sheet items](../topics/duplicating-drawing-sheets-and-copying-sheet-items.md). Asked as `{"query": "copy_drawing_items", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` |  |  |  |  |  |
| `sheet` |  |  |  |  |  |
| `views` |  |  |  |  |  |
| `annotations` |  |  |  |  | (ids; either may be left out) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "annotations": [
    7
  ],
  "drawing": "D1",
  "query": "copy_drawing_items",
  "sheet": 0,
  "views": [
    1,
    2
  ]
}
```

## Result

`drawing`, `sheet`, `items`

`items.linked`: the linked views copied

## Refusals and errors

- An id the sheet does not have, or nothing at all, is refused.

## In the reference

```json
{"cmd": "duplicate_drawing_sheet", "drawing": "D1", "sheet": 0}
{"query": "copy_drawing_items", "drawing": "D1", "sheet": 0, "views": [1, 2], "annotations": [7]}
{"cmd": "paste_drawing_items", "drawing": "D1", "sheet": 1, "items": {"notes": [{"id": 7, "text": "NOTE", "at": [60, 60]}], "anchor": [60, 60]}, "at": [200, 150]}
```

`duplicate_drawing_sheet` inserts the copy right after the sheet, with its size, orientation, projection, units, template, title block, automatic annotations and hatching, and copies of its views, annotations, text notes and lines at the same places. A sheet named `Sheet` and digits gives the copy the first free `Sheet<n>`; another name gives `<name> Copy` (`<name> Copy 2`, … when taken).

`copy_drawing_items` gives the selected items as the design file keeps them: whole views (with their annotations, the lines, arcs, texts and hatches drawn in them and their local sections), annotations and drawn items of views not copied (`view_items`, each with its view's id), text notes (`notes`) and what is drawn on the sheet (`sketch`), with `anchor`, the middle of their places (views' places, tables' corners, notes' and drawn items' points). An id the sheet does not have, or nothing at all, is refused.

GitHub mitcad/: what `copy_drawing_items` gave (section "Duplicating drawing sheets and copying sheet items") is pasted onto a sheet of another drawing too, and views of linked designs' drawings are copied with the rest.

## Also described in

- [Duplicating drawing sheets and copying sheet items](../topics/duplicating-drawing-sheets-and-copying-sheet-items.md)
- [Pasting drawing items into another drawing or design](../topics/pasting-drawing-items-into-another-drawing-or-design.md)
