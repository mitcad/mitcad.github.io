# A Flat Pattern view's Flip

A Flat Pattern view (commands-2.md, "Flat Pattern views") may show its blank seen from the other side of the body's Seen From: `"flipped": true` in its subject, given when it is placed or set with `edit_drawing_view`.

```json
{"cmd": "add_drawing_view", "drawing": "D1", "type": "base",
 "subject": {"type": "flat_pattern", "body": "F3.b0", "flipped": true},
 "at": [300, 150], "scale": "1:1"}
{"cmd": "edit_drawing_view", "drawing": "D1", "view": 2, "flipped": false}
```

- Off unless set; the design file writes it only when it is on, so a drawing written before it opens following the body's Seen From. `flipped` false follows it again. `edit_drawing_view` with `flipped` on any other view is refused in words ("only a Flat Pattern view can be flipped"). (The section's `flip`, which turns a section round, is another field.)
- The view looks along that frame (its stored direction is set with the edit and is the frame's whenever the sheet is drawn), its bend lines take the other pen, their notes and a Bend Table on the view say UP and DOWN the other way; each bend keeps its id, number in the bend order, angle and radius. A pick of a bend line keeps its bend. The `drawing` query, the sheet and an exported drawing take the same evaluation.
- The `drawing` query's `flat_pattern` entry has `flipped` and `seen_from` (`front` or `back`: the side the view shows).
- Nothing else changes: the body's Flat Pattern item (its Seen From, fixed face, x axis and bend order), the `bend_table` query, `export_flat_pattern_dxf`, Export Bend Table, cut sheets and other views. Each side's evaluation is kept apart in the model's Flat Pattern cache (keyed by body and side), so a flipped view does not evaluate the blank again each time it is drawn and does not push the body's own side out.
