# `cut_sheet`

Gives a cut sheet: the parts laid out on it with their counts and outlines, and its warnings.

A query of [Cut sheets](../topics/cut-sheets.md). Asked as `{"query": "cut_sheet", …}`.

## Fields

The reference's text below describes its fields.

## Example

The reference has no example of it.

## Refusals and errors

- Refused: a body without a planar face (`Body1 has no planar face to lie on`), a face that is not a planar face of its body, a body that shows nothing along the face's normal, a face with several bodies, a count of 0 or over 1000, a material of no size or over 100 m, and a cut sheet's views, sheets, notes, templates or revisions (`CutSheet1 is a cut sheet: it holds parts only, on one sheet`).
- The generic drawing commands work on a cut sheet's parts as on views: `edit_drawing_view` with `place`, `move` or `rotation` (any other field is refused), `delete_drawing_view`, `edit_drawing` (its name), `delete_drawing`; `add_drawing_view` is refused.
- A part that cannot be worked out is left out (a warning says why); a cut sheet with no part to write is refused.
- How a part is worked out: its body where its occurrence places it in the cut sheet's component; the face's plane; the kernel's projection along the face's normal, sharp, tangent and silhouette edges, visible and hidden alike (along the normal the walls are seen edge-on, where the hidden-line removal may call a disc's or a ring's rims hidden, and a disc from an extrude of several regions was refused on macOS); then, in Rust, the lines are split where they cross or end on each other, the regions they bound are asked once each whether the body lies behind them (a line of sight across the body), and the lines with material on one side only are followed into loops, pieces of one line or circle joined again.

## In the reference

A cut sheet is a drawing of its own kind in a Drawings folder: it collects flat parts at 1:1 on a sheet of material and writes their outlines as DXF or SVG for cutting (a laser, a water jet, a plasma cutter). It has no title block, frame, scale, dimensions, hole table, hidden or tangent lines: only the edges to cut. It is kept with the design's drawings (`drawings` lists it with `"kind": "cut_sheet"`, the others `"drawing"`), is copied and deleted with its component as they are, and follows the model: its outlines are worked out whenever they are asked for.

A **part** is a body seen along the normal of one of its planar faces, from outside the body: its largest planar face unless one is chosen (of faces as large, the one facing up most: +Z, then +Y, then +X). Its outline is the body's silhouette along that normal: the outer boundary of its whole extent and the holes and cut-outs that go through it, so a through hole is one inner loop however many faces its wall has, and a blind hole or a pocket is none. Each part has an id (from 1, unique on the cut sheet), a `place`, where the middle of its outline's box lies on the sheet (millimetres from the sheet's lower left corner), and a `rotation` about that middle (degrees counter-clockwise), so a part that grows or shrinks stays where it was put. A count adds that many parts (2 × Rib 3: two parts of the same body). Parts are moved and turned by hand, or nested by `nest_cut_sheet` ([Cut sheets: kerf compensation and nesting](../topics/sheet-process-profiles.md#cut-sheets-kerf-compensation-and-nesting)). A part whose body (or the occurrence placing it) is gone stays on the sheet, marked as missing; one whose face is gone or no longer planar says why.

| Command | Fields | Result |
|---|---|---|
| `add_cut_sheet` | `component` (uid or name; the root when left out), `name` (the next free `CutSheet<n>`), `width`, `height` (the material, mm; 600 × 300), `bodies` (parts to start with, below), `count` (1) | `drawing`, `name`, `component`, `parts` (their ids), `warnings`; undo step `Add CutSheet1` |
| `edit_cut_sheet` | `drawing`, `name`, `width`, `height` | undo step `Rename CutSheet1` or `Edit CutSheet1` |
| `add_cut_sheet_parts` | `drawing`, `bodies`, `face` (a planar face of the one body given; its largest when left out), `count` (1 to 1000), `at` (where the first one's middle goes; each in a free place of the sheet when left out, in rows from the top left 5 mm apart, beside the sheet when none is left) | `parts`, `warnings`; undo step `Add part 3 to CutSheet1` or `Add 4 parts to CutSheet1` |
| `edit_cut_sheet_part` | `drawing`, `part`, `place` or `move` (`[dx, dy]`), `rotation` (degrees) or `turn` (degrees more: 90 a quarter turn left, -90 right), `face` (null: the largest) | undo step `Move part 3 of CutSheet1`, `Turn part 3 of CutSheet1` or `Edit part 3 of CutSheet1` |
| `delete_cut_sheet_parts` | `drawing`, `parts` (ids) | `deleted`; undo step `Delete part 3 of CutSheet1` or `Delete 2 parts of CutSheet1` |
| `export_cut_sheet` | `drawing`, `path`, `format` (`dxf` or `svg`; from the extension when left out), `labels` (false), `units` (a DXF file's length unit; the design's when left out, DXF units) | `path`, `format`, `parts` (written), `outer`, `inner` (loops written), `labels`, `width`, `height`, `units` (a DXF file's unit; null for SVG), `warnings` |

A body in `bodies` is its uid or name (`"F2.b0"`, `"Rib 3"`), or `{"body", "occurrence"}` with the occurrence that places it (a path from the cut sheet's component, `"O2/O5"`); left out, wherever it is shown. Refused: a body without a planar face (`Body1 has no planar face to lie on`), a face that is not a planar face of its body, a body that shows nothing along the face's normal, a face with several bodies, a count of 0 or over 1000, a material of no size or over 100 m, and a cut sheet's views, sheets, notes, templates or revisions (`CutSheet1 is a cut sheet: it holds parts only, on one sheet`).

The generic drawing commands work on a cut sheet's parts as on views: `edit_drawing_view` with `place`, `move` or `rotation` (any other field is refused), `delete_drawing_view`, `edit_drawing` (its name), `delete_drawing`; `add_drawing_view` is refused. `export_drawing` with the cut sheet as `drawing` writes it as `export_cut_sheet` does, without labels.

**Warnings** (the query's and the commands' `warnings`): `part 2 (Rib 3) overlaps part 3 (Rib 3)` (their material overlaps; touching is no overlap, nor a part inside another's hole), `part 4 (Rib 5) leaves the sheet`, `part 5 (F9.b0) is missing: the body F9.b0 is gone`, and `part 6 (Body2): …` for a part that cannot be worked out.

The `cut_sheet` query (`drawing`, `geometry` (true)) gives `drawing`, `name`, `component`, `component_name`, `kind`, `width`, `height`, `warnings`, `counts` (each body, occurrence and face once: `body`, `name`, `face`, `occurrence`, `count`, `parts`) and `parts`: `id`, `body`, `body_name`, `occurrence`, `face` (the face it is seen along), `own_face` (chosen rather than the largest), `faces` (the body's planar faces with their `area`, mm²), `place`, `rotation`, `size` (its outline's box before it is turned), `box` (on the sheet; a 30 mm box about its place when it is not worked out), `outer` and `inner` (its loops), `missing`, `error`, `off_sheet`, `overlaps` (the parts it overlaps), and with `geometry` its `loops` on the sheet: `{"outer", "pieces"}`, the pieces end to end with the material on their left (outer boundaries counter-clockwise, inner loops clockwise): `{"line": [a, b]}`, `{"arc": {"center", "radius", "start", "sweep"}}` (radians; a positive sweep counter-clockwise, a whole circle ±2 pi), `{"polyline": points}`, `{"spline": {"degree", "knots", "poles", "weights"}}` (from the piece's start to its end; `weights` empty when not rational). A part also gives `splines`: the B-splines of its outline on the sheet, as the pieces' `spline`.

The `drawing` query of a cut sheet draws it for the application: its `kind` (`cut_sheet`), one sheet of the material's `width` and `height` whose `views` are the parts (`type` `part`, `id`, `place`, `rotation`, `label` (the body's name), `box`, `broken` and `error` when it is not worked out, and the query's fields of a part), its `warnings`, and with `geometry` its `groups`: a `view` group `part-<id>` of each part's outline (pen `thick`) and a `view-label` group of its name.

**B-splines.** The kernel's projection gives a B-spline or Bézier edge as its B-spline (its degree, full knot vector, poles and weights, cut to the edge's range), and another curve that is no line or circle (an ellipse, an offset curve, ...) as a B-spline within 1e-6 mm, each with a polyline of it within the view's deflection (drawings draw, cut and pick that polyline). A cut sheet keeps such a curve as the curve it is: split where other lines meet it and joined again (the crossings and ends found on the curve itself), turned and moved by its poles, and cut to a part of its range by knot insertion. Lines and arcs of a polyline stay a polyline.

**The files.** DXF (R2000, 1:1, in the design's length unit unless `units` names another): outer boundaries on the layer `CUT_OUTER`, inner loops on `CUT_INNER` (the Flat Pattern's names, *DXF export* of Sheet-metal), lines as `LINE`, arcs as `ARC`, whole circles as `CIRCLE`, B-splines as `SPLINE`s with their own degree, knots, control points and weights (weights only when they differ), a polyline (from the polygonal projection) as a `SPLINE` of degree 1 through its points; with `labels` each part's name as `TEXT` on `LABEL` at the middle of its box (5 mm high, smaller on small parts). SVG (the material's size in millimetres, `viewBox` in millimetres, y down from the top): a layer (`<g id="CUT_OUTER">`, `inkscape:label`) of the outer boundaries (red) and one of the inner loops (`CUT_INNER`, blue), each loop one closed `<path>` (`data-part` its part's id) of lines (`L`), arcs (`A`) and, for a non-rational B-spline of degree 3 or less, its Bézier pieces as cubic Béziers (`C`, exactly; a quadratic raised to a cubic, degree 1 as lines); a rational B-spline or one of a higher degree as lines within 0.0001 mm; with `labels` a layer `LABEL` of the names as `<text>`. A part that cannot be worked out is left out (a warning says why); a cut sheet with no part to write is refused.

How a part is worked out: its body where its occurrence places it in the cut sheet's component; the face's plane; the kernel's projection along the face's normal, sharp, tangent and silhouette edges, visible and hidden alike (along the normal the walls are seen edge-on, where the hidden-line removal may call a disc's or a ring's rims hidden, and a disc from an extrude of several regions was refused on macOS); then, in Rust, the lines are split where they cross or end on each other, the regions they bound are asked once each whether the body lies behind them (a line of sight across the body), and the lines with material on one side only are followed into loops, pieces of one line or circle joined again. The result is kept in the document's drawing cache by the body's shape version, its placement and the face chosen. Overlaps and parts off the sheet are found on the loops flattened (arcs in steps of 2°).

Example:

```json
[{"cmd": "add_cut_sheet", "width": 600, "height": 300,
  "bodies": ["Rib 3", "Spar"], "count": 2},
 {"cmd": "edit_cut_sheet_part", "drawing": "CutSheet1", "part": 2, "turn": 90},
 {"cmd": "export_cut_sheet", "drawing": "CutSheet1", "path": "ribs.dxf", "labels": true}]
```

Classes: the commands and the query are the model's, `export_cut_sheet` writes a file; MCP's `model_export` takes `cut_sheet` (and `labels`) to write one as DXF or SVG.

## Also described in

- [Tears on the cut sheet and in Flat Pattern views](../topics/tears-on-the-cut-sheet-and-in-flat-pattern-views.md)
- [Arrows that slide on a view from an angle](../topics/arrows-that-slide-on-a-view-from-an-angle.md)
- [Bill of Materials kinds and the Sheet Metal list](../topics/bill-of-materials-kinds-and-the-sheet-metal-list.md)
