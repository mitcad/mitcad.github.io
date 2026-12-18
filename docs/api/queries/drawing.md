# `drawing`

Gives a drawing: its sheets with their views, annotations and title block, and on request the views' drawn geometry.

A query of [Drawings in the design](../topics/drawings-in-the-design.md). Asked as `{"query": "drawing", …}`.

## Fields

The reference's text below describes its fields.

## Example

The reference has no example of it.

## Refusals and errors

- `export_drawing` with `drawing` writes one (*Drawings*); `mitcad-cli export-drawing <design> <out> --drawing D1 [--sheet N]` too (the sheet from 1; the options that lay out a new drawing are refused with it).

## In the reference

| Command | Fields | Result |
|---|---|---|
| `add_drawing` | `component` (uid or name; the root when left out), `name` (the next free `Drawing<n>`), the first sheet's `size`, `orientation`, `projection`, `title_block`, `units`, `annotations` (below), `layout` (instead of an empty sheet: `export_drawing`'s fields without `path` and `format`, laid out as the export lays them out; the root's only) | `drawing`, `name`, `component`, `sheets`, `warnings`; undo step `Add Drawing1` |
| `edit_drawing` | `drawing`, `name` | undo step `Rename Drawing1` |
| `delete_drawing` | `drawing` | undo step `Delete Drawing1` |
| `add_drawing_sheet` | `drawing`, `sheet` (where it goes; the end), `name` (`Sheet<n>`), and the sheet's fields; the others are the last sheet's (not its views, linked views, text notes and what is drawn on it) | `sheet`; undo step `Add Sheet2 to Drawing1` |
| `edit_drawing_sheet` | `drawing`, `sheet` (0), and the fields to change | undo step `Edit Sheet1 of Drawing1` |
| `delete_drawing_sheet` | `drawing`, `sheet`; refused for the last one | undo step `Delete Sheet2 of Drawing1` |
| `add_drawing_view` | `drawing`, `sheet` (0), `type`, and the fields of its type (below) | `view`; undo step `Add view 3 to Drawing1` |
| `edit_drawing_view` | `drawing`, `view`, and what changes (below) | undo step `Move view 3 of Drawing1` (a move alone) or `Edit view 3 of Drawing1` |
| `delete_drawing_view` | `drawing`, `view` | `deleted`: the view and the views that come from it; undo step `Delete view 3 of Drawing1` |

**The views' projections in answers**. A drawing command (above, and the annotation, revision and template commands) and the `drawing` query answer with `projections` when their work asked for any view's projection: one entry per view, `{"view": 1, "bodies": 1, "ms": 2252.7, "cached": false, "polygonal": false}`: how many bodies the view shows (a view of the design: the bodies it recorded, shown in the 3D view when it was placed), whether the kernel projected them (`cached` false, its milliseconds) or the projection came from the document's projection cache (`cached` true, the lookup's milliseconds), and whether the projection was made from a triangulation (`polygonal`: the quick path, `exact` above, or the `polygonal` style) instead of the exact edges, for some of its bodies at least. A move projects nothing: the cache's key is the bodies' shape versions and placements and the view's direction and style, never its place on the sheet; a projection made from a triangulation is kept by the view's scale too (its lines follow it), so a new scale projects such a view again, never an exact one. The application writes one line of each to its log (`Drawing projection of view 1: 1 bodies, 2252.7 ms, projected exactly`, `…, projected from a triangulation`, or `…, from the cache`).

**Projected once, inside the command**. A view added or edited is projected at the scale it keeps inside its command: `add_drawing_view`, `edit_drawing_view` (all but a move or a label's move) and `edit_drawing_sheet` (when its projection method turns views) work their sheet out before they keep it, so the `drawing` query after them takes every view from the cache, and the work is the command's job in the application (its progress after 400 ms, its Cancel). A base view's scale that fits the sheet (`"fit"`, left out, or `"parent"` on a base view) comes from the boxes of its bodies seen along it, not from a projection: the view is projected once, at that scale (only a kernel without bodies' boxes projects it first to measure it). For tests the job's delay (the application's `MITCAD_TEST_RECOMPUTE_DELAY_MS=add_drawing_view=3000`) holds each projection that long, ending early on a cancel.

The `drawings` query lists the drawings: `drawing`, `name`, `component`, `component_name`, `exported`, `sheets` (`name`, `size`, `views`: their count). `exported` numbers the drawings `add_drawing` laid out from a `layout`, in the order they were made (1, 2, …; 0 for the others): File › Export Drawing offers the highest one first and writes it as it is. A drawing is never laid out again: what was made on it by hand stays.

Groups: `view` (`id` `view-front`, … by its direction, `view-section`, `view-detail`, else `view-V<id>`), `view-label`, `section-line`, `detail-circle`, the automatic annotations' groups, `frame`, `title-block`. Each view drawn names the `group` of its lines (`view-front`, the application draws them scaled while a new scale is worked out).

Classes: the commands and both queries are the model's. `export_drawing` with `drawing` writes one (*Drawings*); `mitcad-cli export-drawing <design> <out> --drawing D1 [--sheet N]` too (the sheet from 1; the options that lay out a new drawing are refused with it).

## Also described in

- [Thread Symbols: each drawing view's own](../topics/thread-symbols-each-drawing-views-own.md)
- [Snap to Grid: labels, letters, Line, Arc, Break and Detail View](../topics/snap-to-grid-labels-letters-line-arc-break-and-detail-view.md)
- [Breaks in line with the parent](../topics/breaks-in-line-with-the-parent.md)
- [A thread's lines and Edit Line's pens; a drawing's Line Widths](../topics/a-threads-lines-and-edit-lines-pens-a-drawings-line-widths.md)
- [Fractional inches, alternate units and architectural scales on drawings](../topics/fractional-inches-alternate-units-and-architectural-scales-on-drawings.md)
- [Properties in drawings' notes and texts](../topics/properties-in-drawings-notes-and-texts.md)
- [A revision table in Edit Title Block](../topics/a-revision-table-in-edit-title-block.md)
- [Section hatching per body](../topics/section-hatching-per-body.md)
- [Bend Order](../topics/bend-order.md)
- [Moving a drawing sheet](../topics/moving-a-drawing-sheet.md)
- [Drawing annotation colors](../topics/drawing-annotation-colors.md)
- [Lines and arcs that follow their snaps, and Hatch](../topics/lines-and-arcs-that-follow-their-snaps-and-hatch.md)
- [Material targets](../topics/material-targets.md)
- [Export Drawing Pack](../topics/export-drawing-pack.md)
- [Drawing center line ends, section letters and Drawing settings](../topics/drawing-center-line-ends-section-letters-and-drawing-settings.md)
- [Local sections of drawing views](../topics/local-sections-of-drawing-views.md)
- [Local section boundaries](../topics/local-section-boundaries.md)
- [Linked sketched local-section boundaries](../topics/linked-sketched-local-section-boundaries.md)
- [A drawing dimension's text on several lines](../topics/a-drawing-dimensions-text-on-several-lines.md)
- [Out-of-date views](../topics/out-of-date-views.md)
