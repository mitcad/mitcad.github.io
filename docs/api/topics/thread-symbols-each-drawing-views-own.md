# Thread Symbols: each drawing view's own

MitCad Cloud report 1841: an isometric drawing view drew a cosmetic thread's symbol on its cylinder (crest and root lines inside the hole and a partial root arc at its mouth), which on a shaded picture reads as stray lines; the reporter asked for a per-view switch, on for flat views and off for isometric or shaded ones.

- The rules that already left the convention out stay: a cross-section, a Flat Pattern's blank. The threads' data (the `threads` query, dimensions and Hole Callout on a thread, hole tables) does not depend on it. No warning of a thread whose face does not fit it comes from a view with the flag off, as the view draws no thread there.
- **`add_drawing_view`** takes `thread_symbols` (bool); left out, a new view starts with it off when it is isometric (a base view along an isometric direction, a view projected at a corner, a detail of one) or shaded (its own or its parent's), on otherwise. It is worked out once, when the view is added: a later style, orientation or parent edit leaves it as it is.
- **`edit_drawing_view`** takes `thread_symbols` (bool): the view's own, its parent, children and other views keep theirs; one undo step as any view edit. Refused for a linked view and a cut sheet's part as their other view fields are.
- **The `drawing` query** lists each view's `thread_symbols`, and for a drawn view `threaded`: whether it sees a thread its symbols draw (one of its bodies' threads, not in a cross-section or a Flat Pattern's blank), on or off; the view's panel offers the setting only then.
- **Unchanged**: a design file written before reads every view with it on, so its sheets, shaded and isometric views included, draw as they did; an export without a drawing (`export_drawing` with `options`) lays its views out with it on, as before. File › Print and the PDF, SVG, DXF and DWG exports draw each view as the sheet does (`draw_sheet`).

```json
{"cmd": "add_drawing_view", "drawing": "D1", "type": "base", "direction": "iso", "at": [330, 220],
 "thread_symbols": true}
{"cmd": "edit_drawing_view", "drawing": "D1", "view": 4, "thread_symbols": false}
```
