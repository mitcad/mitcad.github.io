# Line styles in drawing views

| Command | Fields | Result |
|---|---|---|
| `edit_drawing_line` | `drawing`, `view`; what: `body`, `occurrence`, `edge` (as a pick names them: an edge of a body by its topological name, a body alone, or an `occurrence` alone: every body it and its occurrences place), or `at` (a sheet point on the view: the edge a click there picks, `drawing_pick`'s `"want": "edge"`) with `of` (`edge` (default), `body`, `component`: the occurrence that places the picked body); `width` (`thin`, `thick`, `extra_thick`) and `pattern` (`continuous`, `dashed`, `chain`, `phantom`), one or both (a new choice starts wide and continuous, an existing one keeps the part not given); or `reset: true` | `drawing`, `view`, `line` (the choice as kept, null after a reset); undo step `Edit line in view 1 of Drawing1` or `Reset line in view 1 of Drawing1`; a reset of what has no choice changes nothing |

```json
{"cmd": "edit_drawing_line", "drawing": "D1", "view": 1, "body": "F2.b0",
 "edge": "E{F2:end(r{…})|F2:side(c1[c4,c2])}", "width": "thick", "pattern": "phantom"}
```

**The long dash double dotted pattern.** Every pattern choice takes `phantom` (ISO 128 type 05, the phantom line: 12, 1.5, 0.5, 1.5, 0.5, 1.5 mm), the lines and arcs drawn by hand too (`add_drawing_annotation`, `edit_drawing_annotation`; [Lines, arcs, texts, centre patterns and edge extensions](../topics/lines-arcs-texts-centre-patterns-and-edge-extensions.md)), written as `width` and `pattern` in files. Pens of the `drawing` query: `phantom`, `phantom_thick`, `phantom_extra_thick`.

**What wins.** An edge's choice wins over its body's, a body's over its occurrence's, and a deeper occurrence's over the one it lies in. A body is named where `occurrence` places it (a path from the drawing's component; its own placement when left out), as a pick's is. Only the visible lines change: hidden lines keep the view's dashes. A view's choices are its own: its projected, section and detail views do not take them.

**Following the model.** An edge is kept by its body and its topological name. When the view is drawn the edge is found again by its name, seen as the view sees it (a line, or a circle or an arc end on or from the side; another curve by its two ends), and its body's projected lines that lie on it (within 0.001 mm, or the view's deflection when it is projected from a triangulation) take its pen: the kernel's hidden-line removal keeps no edge names. So the choice follows the edge when the model changes. A choice whose edge is gone, or whose body or occurrence the view does not show, is kept and is a warning of the view (`the edge E{…} of F2.b0 is gone: its line style is kept`, `the view no longer shows the body F4.b0: its line style is kept`; the sheet's `view 1: …`).

**The query, files and exports.** The `drawing` query's view gives `lines`, its choices in their file form (`body`, `occurrence`, `edge`, `width`, `pattern`); `drawing_pick` takes `"want": "edge"` (an edge, whole, whatever its curve). Files: a view's `lines`, left out when empty; a component's copied drawing maps their bodies, occurrences and edges, and an occurrence moved to another parent takes their paths along, as annotations' picks. The sheet, the PDF and SVG files and print draw a chosen line with its width's line width and its pattern's dashes. A DWG file's layers carry the same: each layer's weight (the flags' line weight index, the default only for a layer without one), the drawing's own line types with their dashes in the `LTYPE` table and each layer pointing at its line type. Both files turn line weight display on (`$LWDISPLAY` 1 in an R2000 DXF, the header flag in the DWG), so the weights show when the file is opened.

Refused: `at` together with `body`, `occurrence` or `edge`; `of` without `at`; no edge at `at`; `of` `component` for a body in no component of the view; an edge without its body; neither a body nor an occurrence; a body, occurrence or edge the view does not show or the body has not; no width or pattern (and no reset); a width or pattern with `reset`; a cut sheet.

The application: Edit Line… in a projected edge's menu (app/COMMANDS.md, "Drawings").
