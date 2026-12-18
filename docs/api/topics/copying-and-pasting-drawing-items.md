# Copying and pasting drawing items

A group of a sheet's views and annotations is copied with a query and pasted with a command, onto a sheet of the same drawing, of another drawing of the design, or of another design.

| Query | Fields | Result |
|---|---|---|
| `copy_drawing_items` | `drawing`, `sheet`, `views` (ids; may name linked views), `annotations` (ids); either may be left out | `drawing`, `sheet`, `items` (`views`, `linked`, `view_items`, `notes`, `sketch`, `anchor`) |

| Command | Fields | Result |
|---|---|---|
| `paste_drawing_items` | `drawing`, `sheet`, `items` (as `copy_drawing_items` gave them), `at` or `offset` (sheet mm; neither: in place), `from` (the drawing copied from, the copy's `drawing`; left out: this drawing), `other_design` (true: copied from another design; default false) | `drawing`, `sheet`, `views` (the new ids, the linked views' among them), `annotations` (the new ids); undo step `Paste 3 items into Drawing1` |

```json
{"query": "copy_drawing_items", "drawing": "D1", "sheet": 0, "views": [1, 2], "annotations": [7]}
{"cmd": "paste_drawing_items", "drawing": "D1", "sheet": 1, "items": {"notes": [{"id": 7, "text": "NOTE", "at": [60, 60]}], "anchor": [60, 60]}, "at": [200, 150]}
{"cmd": "paste_drawing_items", "drawing": "D2", "sheet": 0, "from": "D1", "items": {"notes": [{"id": 7, "text": "NOTE", "at": [60, 60]}], "anchor": [60, 60]}, "at": [200, 150]}
{"cmd": "paste_drawing_items", "drawing": "D1", "sheet": 0, "from": "D1", "other_design": true, "items": {"notes": [{"id": 7, "text": "NOTE", "at": [60, 60]}], "anchor": [60, 60]}}
```

**What is copied.** `copy_drawing_items` gives the selected items as the design file keeps them: whole views (with their annotations, the lines, arcs, texts and hatches drawn in them and their local sections), linked views ([Linked drawing views](../topics/views.md#linked-drawing-views)) under `linked`, annotations and drawn items of views not copied (`view_items`, each with its view's id), text notes (`notes`) and what is drawn on the sheet (`sketch`), with `anchor`, the middle of their places (views' places, tables' corners, notes' and drawn items' points). An id the sheet does not have, or nothing at all, is refused.

**Pasting.** `paste_drawing_items` adds the copies with fresh ids, moved by `offset` or by `at` less `anchor`; annotations on a view and what is drawn in it keep their place on their view, tables and what is on the sheet move. What refers to an item copied with it follows the copy: a projected, section or detail view's parent, a pick's center pattern or centerline, a local section's lines. Model references stay, so the copies follow the design as the originals do. A copied section's or detail's letter becomes the drawing's next free one, and a copied datum label's letter the design's next free datum letter, the frames copied with it referring to the new one. A linked view pastes as a view does: a fresh id of the drawing's views, moved with the group, the same source design, drawing, view and scale. Within one drawing, a view whose parent view, or an annotation whose view, is neither copied with it nor on the sheet pasted on is refused in words, the drawing unchanged. A cut sheet is neither copied from nor pasted onto.

**Into another drawing of the same design** (`from` names a drawing other than `drawing`, or one that is gone) the model references (bodies, occurrences, edges, faces, linked components) still hold, but view ids are the drawing's own: a projected, section or detail view pastes only with its parent view copied with it, and annotations and lines of a view (`view_items`) only with their view, else the paste is refused in words ("copy them together to paste it into another drawing") even where the target has a view of the same id; the copies take the target's fresh view and annotation ids, section and detail letters and datum letters as within one drawing.

**From another design** (`other_design`) only what does not refer to the model is pasted: text notes and lines, arcs, texts and hatches drawn on the sheet with no point on a view's geometry. Views, linked views, `view_items` or a drawn item that refers to the model refuse the whole paste in words, the drawing unchanged.

In the drawing editor: app/COMMANDS.md, "Duplicate Sheet, box selection, Copy and Paste on drawing sheets" and "Selecting, deleting, copying and pasting sheet items".
