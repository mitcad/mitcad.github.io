# Hidden lines and center marks in drawing views

A view can leave out single lines, the lines of a body or of a component's bodies, and single automatic centre marks and centrelines (in a knurled or busy area, a few centrelines among many), and draw lines in a color of their own; several edges take one choice at once. These are the view's [line styles](../topics/line-styles-in-drawing-views.md), kept by the model's names, so they follow the model; no layers. Lines are left out, colored and edited several at once with `edit_drawing_line`'s `shown`, `color` and `edges` ([Line styles in drawing views](../topics/line-styles-in-drawing-views.md)).

| Command | Fields | Result |
|---|---|---|
| `show_drawing_lines` | `drawing`, `view` | `drawing`, `view`, `shown` (how many choices drew their lines again); undo step `Show all lines in view 1 of Drawing1`; none left out changes nothing |
| `hide_drawing_center_mark` | `drawing`, `view`; `at` (a sheet point on the mark's arms or on the centreline as drawn, its gaps too) with `within` (sheet mm, default 1.5), or `body` (with `occurrence`) and `edge` (a circle the mark marks) or `face` (a round face the centreline runs along) | `drawing`, `view`, `mark` (as kept); undo step `Hide center mark in view 1 of Drawing1`; one hidden already changes nothing |
| `show_drawing_center_marks` | `drawing`, `view` | `drawing`, `view`, `shown` (how many); undo step `Show all center marks in view 1 of Drawing1`; none hidden changes nothing |

| Query | Fields | Result |
|---|---|---|
| `drawing_center_mark` | `drawing`, `view`, `at`, `within` (as `hide_drawing_center_mark`'s) | `drawing`, `view`, `mark`: what `hide_drawing_center_mark` would keep, null where the view draws no automatic mark there or its Center Marks is off (the menu's Hide) |

```json
{"cmd": "edit_drawing_line", "drawing": "D1", "view": 1, "shown": false,
 "edges": [{"body": "F2.b0", "edge": "E{…}"}, {"body": "F2.b0", "edge": "E{…}"}]}
{"cmd": "hide_drawing_center_mark", "drawing": "D1", "view": 1, "at": [110, 140]}
{"query": "drawing_center_mark", "drawing": "D1", "view": 1, "at": [110, 140], "within": 1.5}
```

- **Lines left out.** A choice with `shown: false` (written only when false) leaves the lines of what it names out of the view: its visible lines and its hidden ones (the dashed lines of a view with Hidden Edges that lie on the edge, or the body's), on the sheet, in print and in the PDF, SVG, DXF and DWG files, and the picks see the view's lines without them; the view's box, its other lines and the other views stay as they were. An edge's choice wins over its body's, so one edge of a body left out can be drawn again. The `drawing` query's view gives `lines_hidden`, how many of its choices leave lines out (the panel's count).
- **Colors.** `color` draws the visible lines in one of the annotations' colors (left out for Auto); the sheet gives each color's lines of a view a group of their own after the view's group, `class` `view-lines` with the view's `id` and the group's `color` (`#ff0000`); the PDF, SVG and print draw them in it, and the DXF and DWG put them on layers of their own, `VIEW_LINES_<COLOR>_<pen's layer>` (`VIEW_LINES_RED_VISIBLE`), in the color's index with the pen's line type and weight, as a colored annotation's.
- **Several edges.** `edges` gives each listed edge the same fields in one undo step (`Edit lines in view 1 of Drawing1`); with `reset`, each choice goes.
- **Back again.** `show_drawing_lines` (*Show All Lines*) sets every choice of the view shown; `reset` of a body's or an occurrence's choice (*Reset to View Style* of Its Body or Its Component) also draws again the lines of the edges (and bodies) it covers that were left out.
- **Centre marks.** `hide_drawing_center_mark` keeps the mark in the view's `hidden_marks` (`HiddenMark`): a centre mark by an edge of its circle (concentric circles share one mark: any of them names it), a centreline by a round face along it (the faces of a stepped shaft share one: the whole centreline goes), each of its body where its occurrence places it, so it stays hidden when the model changes and while Center Marks is off and on again. The picks, the snaps and the ends a dimension takes no longer find it. A component's copied drawing maps them, an occurrence moved takes their paths along. The `drawing` query's view gives `hidden_marks`.

Refused: `hide_drawing_center_mark` on a view whose Center Marks is off, where no automatic mark lies within `within` of `at`, `at` together with names, a body without an edge or a face or with both; a cut sheet.

The application: Edit Line… (*Show line*, *Color*, several edges picked with Ctrl+click), Hide on an automatic centre mark's menu, and the view panel's *Show All Lines* and *Show All Center Marks* (app/COMMANDS.md, "Hidden lines and center marks in drawing views").
