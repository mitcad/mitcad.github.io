# `copy_drawing_items`

Gives the chosen views and annotations of a drawing sheet as paste_drawing_items takes them: whole views with what is on them, annotations of views not copied, text notes, lines drawn on the sheet and the middle of their places. Nothing changes.

A query of [Copying and pasting drawing items](../topics/copying-and-pasting-drawing-items.md). Asked as `{"query": "copy_drawing_items", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` |  |  |  |  |  |
| `sheet` |  |  |  |  |  |
| `views` |  |  |  |  | (ids; may name linked views) |
| `annotations` |  |  |  |  | (ids), either may be left out |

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

`drawing`, `sheet`, `items` (`views`, `linked`, `view_items`, `notes`, `sketch`, `anchor`)

## Refusals and errors

- An id the sheet does not have, or nothing at all, is refused.

## In the reference

```json
{"query": "copy_drawing_items", "drawing": "D1", "sheet": 0, "views": [1, 2], "annotations": [7]}
{"cmd": "paste_drawing_items", "drawing": "D1", "sheet": 1, "items": {"notes": [{"id": 7, "text": "NOTE", "at": [60, 60]}], "anchor": [60, 60]}, "at": [200, 150]}
{"cmd": "paste_drawing_items", "drawing": "D2", "sheet": 0, "from": "D1", "items": {"notes": [{"id": 7, "text": "NOTE", "at": [60, 60]}], "anchor": [60, 60]}, "at": [200, 150]}
{"cmd": "paste_drawing_items", "drawing": "D1", "sheet": 0, "from": "D1", "other_design": true, "items": {"notes": [{"id": 7, "text": "NOTE", "at": [60, 60]}], "anchor": [60, 60]}}
```

**What is copied.** `copy_drawing_items` gives the selected items as the design file keeps them: whole views (with their annotations, the lines, arcs, texts and hatches drawn in them and their local sections), linked views ([Linked drawing views](../topics/views.md#linked-drawing-views)) under `linked`, annotations and drawn items of views not copied (`view_items`, each with its view's id), text notes (`notes`) and what is drawn on the sheet (`sketch`), with `anchor`, the middle of their places (views' places, tables' corners, notes' and drawn items' points). An id the sheet does not have, or nothing at all, is refused.

## Also described in

- [Copying and pasting drawing items](../topics/copying-and-pasting-drawing-items.md)
