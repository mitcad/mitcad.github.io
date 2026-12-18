# Pasting drawing items into another drawing or design

GitHub mitcad/: what `copy_drawing_items` gave (section "Duplicating drawing sheets and copying sheet items") is pasted onto a sheet of another drawing too, and views of linked designs' drawings are copied with the rest.

| Command or query | New fields | Result |
|---|---|---|
| query `copy_drawing_items` | `views` may name linked views | `items.linked`: the linked views copied |
| `paste_drawing_items` | `from` (the drawing copied from, the copy's `drawing`; left out: this drawing), `other_design` (true: copied from another design; default false) | as before; `views` lists the linked views' new ids too |

```json
{"cmd": "paste_drawing_items", "drawing": "D2", "sheet": 0, "from": "D1", "items": {"notes": [{"id": 7, "text": "NOTE", "at": [60, 60]}], "anchor": [60, 60]}, "at": [200, 150]}
{"cmd": "paste_drawing_items", "drawing": "D1", "sheet": 0, "from": "D1", "other_design": true, "items": {"notes": [{"id": 7, "text": "NOTE", "at": [60, 60]}], "anchor": [60, 60]}}
```

A linked view pastes as a view does: a fresh id of the drawing's views, moved with the group, the same source design, drawing, view and scale.

Into another drawing of the same design (`from` names a drawing other than `drawing`, or one no longer there) the model references (bodies, occurrences, edges, faces, linked components) still hold, but view ids are the drawing's own: a projected, section or detail view pastes only with its parent view copied with it, and annotations and lines of a view (`view_items`) only with their view, else the paste is refused in words ("copy them together to paste it into another drawing") even where the target has a view of the same id; the copies take the target's fresh view and annotation ids, section and detail letters and datum letters as within one drawing.

With `other_design` only what does not refer to the model is pasted: text notes and lines, arcs, texts and hatches drawn on the sheet with no point on a view's geometry. Views, linked views, `view_items` or a drawn item that refers to the model refuse the whole paste in words, the drawing unchanged.

In the drawing editor: app/COMMANDS.md, "Selecting, deleting, copying and pasting sheet items".
