# Duplicating drawing sheets and copying sheet items

| Command or query | Fields | Result |
|---|---|---|
| `duplicate_drawing_sheet` | `drawing`, `sheet` | `drawing`, `sheet` (the copy's place), `name`; undo step `Duplicate Sheet1 of Drawing1` |
| query `copy_drawing_items` | `drawing`, `sheet`, `views`, `annotations` (ids; either may be left out) | `drawing`, `sheet`, `items` |
| `paste_drawing_items` | `drawing`, `sheet`, `items`, `at` or `offset` (sheet mm; neither: in place) | `drawing`, `sheet`, `views`, `annotations` (the new ids); undo step `Paste 3 items into Drawing1` |

```json
{"cmd": "duplicate_drawing_sheet", "drawing": "D1", "sheet": 0}
{"query": "copy_drawing_items", "drawing": "D1", "sheet": 0, "views": [1, 2], "annotations": [7]}
{"cmd": "paste_drawing_items", "drawing": "D1", "sheet": 1, "items": {"notes": [{"id": 7, "text": "NOTE", "at": [60, 60]}], "anchor": [60, 60]}, "at": [200, 150]}
```

`duplicate_drawing_sheet` inserts the copy right after the sheet, with its size, orientation, projection, units, template, title block, automatic annotations and hatching, and copies of its views, annotations, text notes and lines at the same places. A sheet named `Sheet` and digits gives the copy the first free `Sheet<n>`; another name gives `<name> Copy` (`<name> Copy 2`, … when taken).

`copy_drawing_items` gives the selected items as the design file keeps them: whole views (with their annotations, the lines, arcs, texts and hatches drawn in them and their local sections), annotations and drawn items of views not copied (`view_items`, each with its view's id), text notes (`notes`) and what is drawn on the sheet (`sketch`), with `anchor`, the middle of their places (views' places, tables' corners, notes' and drawn items' points). An id the sheet does not have, or nothing at all, is refused.

`paste_drawing_items` adds the copies with fresh ids, moved by `offset` or by `at` less `anchor`; annotations on a view and what is drawn in it keep their place on their view, tables and what is on the sheet move. What refers to an item copied with it follows the copy: a projected, section or detail view's parent, a pick's center pattern or centerline, a local section's lines. Model references stay, so the copies follow the design as the originals do. A copied section's or detail's letter becomes the drawing's next free one, and a copied datum label's letter the design's next free datum letter, the frames copied with it referring to the new one. A view whose parent view, or an annotation whose view, is neither copied with it nor on the sheet pasted on is refused in words, the drawing unchanged; a cut sheet is neither duplicated, copied from nor pasted onto.

In the drawing editor: app/COMMANDS.md, "Duplicate Sheet, box selection, Copy and Paste on drawing sheets".
