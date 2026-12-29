# `paste_drawing_items`

Pastes the items a copy_drawing_items query gave onto a sheet of a drawing, each with a fresh id: moved by offset, or with their anchor at at; in place when neither is given. A view needs its parent view and an annotation its view, copied with it or (in the drawing copied from) on that sheet. From another design only text notes and lines not attached to the model. Not on a cut sheet. One undo step.

A command of [Copying and pasting drawing items](../topics/copying-and-pasting-drawing-items.md). Run as `{"cmd": "paste_drawing_items", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing: its id (D1) or name |
| `items` | object |  |  | yes | The items as copy_drawing_items gave them: views, linked, view_items, notes, sketch and anchor |
| `sheet` | integer |  |  | yes | The sheet pasted onto, from 0 |
| `at` | array of number | mm |  | no | Where the group's anchor goes: [x, y] in sheet mm |
| `from` | string |  |  | no | The drawing copied from, as the copy's drawing; default this drawing |
| `offset` | array of number | mm |  | no | Instead of at: how far the group moves from where it was: [x, y] in sheet mm |
| `other_design` | boolean |  | `false` | no | The items were copied from another design |

## Example

```json
{
  "at": [
    200,
    150
  ],
  "cmd": "paste_drawing_items",
  "drawing": "D1",
  "items": {
    "anchor": [
      60,
      60
    ],
    "notes": [
      {
        "at": [
          60,
          60
        ],
        "id": 7,
        "text": "NOTE"
      }
    ]
  },
  "sheet": 1
}
```

## Result

drawing, sheet, views and annotations (the new ids).

`drawing`, `sheet`, `views` (the new ids, the linked views' among them), `annotations` (the new ids); undo step `Paste 3 items into Drawing1`

## Refusals and errors

- An id the sheet does not have, or nothing at all, is refused.
- Within one drawing, a view whose parent view, or an annotation whose view, is neither copied with it nor on the sheet pasted on is refused in words, the drawing unchanged.

## In the reference

```json
{"query": "copy_drawing_items", "drawing": "D1", "sheet": 0, "views": [1, 2], "annotations": [7]}
{"cmd": "paste_drawing_items", "drawing": "D1", "sheet": 1, "items": {"notes": [{"id": 7, "text": "NOTE", "at": [60, 60]}], "anchor": [60, 60]}, "at": [200, 150]}
{"cmd": "paste_drawing_items", "drawing": "D2", "sheet": 0, "from": "D1", "items": {"notes": [{"id": 7, "text": "NOTE", "at": [60, 60]}], "anchor": [60, 60]}, "at": [200, 150]}
{"cmd": "paste_drawing_items", "drawing": "D1", "sheet": 0, "from": "D1", "other_design": true, "items": {"notes": [{"id": 7, "text": "NOTE", "at": [60, 60]}], "anchor": [60, 60]}}
```

**What is copied.** `copy_drawing_items` gives the selected items as the design file keeps them: whole views (with their annotations, the lines, arcs, texts and hatches drawn in them and their local sections), linked views ([Linked drawing views](../topics/views.md#linked-drawing-views)) under `linked`, annotations and drawn items of views not copied (`view_items`, each with its view's id), text notes (`notes`) and what is drawn on the sheet (`sketch`), with `anchor`, the middle of their places (views' places, tables' corners, notes' and drawn items' points). An id the sheet does not have, or nothing at all, is refused.

**Pasting.** `paste_drawing_items` adds the copies with fresh ids, moved by `offset` or by `at` less `anchor`; annotations on a view and what is drawn in it keep their place on their view, tables and what is on the sheet move. What refers to an item copied with it follows the copy: a projected, section or detail view's parent, a pick's center pattern or centerline, a local section's lines. Model references stay, so the copies follow the design as the originals do. A copied section's or detail's letter becomes the drawing's next free one, and a copied datum label's letter the design's next free datum letter, the frames copied with it referring to the new one. A linked view pastes as a view does: a fresh id of the drawing's views, moved with the group, the same source design, drawing, view and scale. Within one drawing, a view whose parent view, or an annotation whose view, is neither copied with it nor on the sheet pasted on is refused in words, the drawing unchanged. A cut sheet is neither copied from nor pasted onto.

## Also described in

- [Copying and pasting drawing items](../topics/copying-and-pasting-drawing-items.md)
- [Views moved to another sheet](../topics/views-moved-to-another-sheet.md)
