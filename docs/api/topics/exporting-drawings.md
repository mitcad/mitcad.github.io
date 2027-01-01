# Exporting drawings

`export_drawing` writes the bodies at the marker as a drawing on a sheet, or a drawing kept in the design as it is (`drawing`), as a PDF, SVG, DXF or DWG file. Without `drawing` it draws orthographic views with hidden lines removed, the overall sizes of the views, the diameters of round holes, a hole table with their threads and a title block.

```json
{"cmd":"export_drawing","path":"plate.pdf","bodies":["F2.b0"],
 "sheet":"A3","orientation":"landscape","scale":"fit","projection":"third_angle",
 "views":["front","top","right","iso"],"hidden_lines":true,
 "section":{"analysis":"Section1"},"title":"Plate","date":"2026-10-20"}
```

| Field | Default | What |
|---|---|---|
| `path` |  | the file; its extension (`.pdf`, `.svg`, `.dxf`, `.dwg`) gives the format |
| `format` | by the extension | `pdf`, `svg`, `dxf` or `dwg` |
| `bodies` | the shown bodies | uids or names; each where the design shows it (every placement of a component's body) |
| `sheet` | `A4` | `A4` … `A0` (ISO 216), `ANSI_A` … `ANSI_E` |
| `orientation` | `landscape` | or `portrait` |
| `scale` | `fit` | `fit`: the largest ISO 5455 scale (50:1 … 1:1000) at which the views fit ([The scale that fits the sheet](../topics/the-scale-that-fits-the-sheet.md)); or `"1:2"`, `"2:1"`, a number (paper per model length) |
| `projection` | `third_angle` | or `first_angle` (ISO 5456-2) |
| `views` | `["front","top","right"]` | any of `front` (from -Y), `top` (from +Z), `right` (from +X), `iso` (from the front, right and above); Z is up |
| `section` | none | a section view: `{"analysis": "<Section Analysis>"}` (where it cuts) or `{"origin": [x,y,z], "normal": [x,y,z]}`; what lies on the normal's side goes, the view looks against the normal |
| `hidden_lines` | false | hidden edges dashed (not in the section views; the isometric view is laid out without them, [Hidden edges in isometric views](../topics/lines-of-a-view.md#hidden-edges-in-isometric-views)) |
| `tangent_edges` | false | edges between faces that meet smoothly, thin |
| `dimensions` | true | the width and height of each orthographic view, and one callout per hole size (`4x Ø6.6 THRU`, `CBORE Ø11 DEPTH 6.8`, a tapped hole by its thread; a thread along part of the wall with its own depth and the drill's size and depth on the line below, `M6x1 10` then `Ø4.92 15`) |
| `sketch_dimensions` | false | the distances, lengths, radii and diameters of the sketches whose plane faces a view square on, in that view; distances from a line and linear diameters only with a tolerance ([which kinds](../topics/kinds-of-sketch-dimensions.md#tolerances-of-dimensions)) |
| `hole_table` | true | the holes each view shows end on, tagged per view (`A1`, `A2`, … `B1`), with X and Y from the view's lower left corner, size, depth and thread |
| `units` | the design's length unit | the unit of the values (`mm`, `in`, …), and of a DXF file's coordinates: the sheet in that unit of paper (DXF units); with `drawing` only the DXF file's unit (each sheet's own, else the design's, when left out) |
| `title` | `Untitled` | the design's name in the title block |
| `date` | today (UTC) | the date in the title block |
| `per_body` | false | a sheet per body: pages of one PDF, or SVG, DXF and DWG files `<name>-2.svg`, … |
| `exact` | true | exact edges; false: from a triangulation (quicker on large bodies). Some bodies are projected from a triangulation either way: [Exact and triangulated views](../topics/how-views-are-projected.md#exact-and-triangulated-views) |
| `drawing` | none | a drawing kept in the design (`D1` or its name, [Drawings in the design](../topics/drawings-in-the-design.md)), written as it is: its sheets, views and title blocks; the fields above are then its own and refused, except `title` (where its sheets have none) and `units` (a DXF file's unit) |
| `sheet` | all | with `drawing`: one sheet's index (0 the first) |

Without `drawing` the export lays out a temporary drawing from the fields above (`auto_drawing`: each view a base view in the grid below, the section a section view without a parent) and draws it as a kept one is drawn, so the two give the same file; `add_drawing` with `layout` keeps such a drawing in the design (File › Export Drawing).

**The sheet** (ISO 5457): a frame 20 mm from the left edge and 10 mm from the others, the title block (ISO 7200) at the bottom right with the title, the bodies, the scale, the units, the date, the sheet, the projection method and its symbol; the hole table at the top right. Views go into a grid by the projection method (third angle: the top view above the front view, the right view on its right, the isometric view top right, the section right of the right view; first angle the other way), aligned with each other, each with room for its dimensions; the views are centred in what the title block and the table leave. Lines: the [Pens](../topics/lines-of-a-view.md#pens). Dimensions after ISO 129 (30° closed filled arrowheads, text 3.5 mm above the dimension line, reading from below or from the right); text in Helvetica (sans serif, as ISO 3098).

**Holes.** A hole is coaxial cylindrical faces with the material all round outside them: the narrowest is its drilled wall, a wider cylinder or a cone that meets it on the side it opens to its counterbore or countersink; an end is closed when material lies on the axis within twice its diameter beyond it. A view shows a hole end on when it looks along the axis from the side it opens to (a hole open at both ends from either side).

**Files.** SVG in millimetres (`width="420mm"`), a `<g class="…">` per group: `view` (`id="view-front"`, `view-top`, `view-right`, `view-iso`, `view-section`), `dimension`, `sketch-dimension`, `hole-tag`, `hole-table`, `hole-row` (`id` the tag), `hole-datum`, `section-line`, `view-label`, `frame`, `title-block`. PDF 1.4, a page per sheet, the standard Helvetica font in WinAnsi encoding (`Ø`, `°`), uncompressed. DXF (R2000) in paper of the file's length unit (`units`, else the sheet's, else the design's: an inch design's sheet in inches of paper, its texts and dashes scaled with it), a layer per kind of line: `VISIBLE`, `HIDDEN`, `THIN`, `HATCH`, `SECTION_LINE`, `FRAME`, `EXTRA_THICK` (lines and arcs drawn with the `extra_thick` pen), lines and arcs drawn by hand with a width and a pattern that has no layer of those on `HIDDEN_THICK` (`thick` and `dashed`), `HIDDEN_EXTRA_THICK` (`extra_thick` and `dashed`), `SECTION_LINE_THICK` (`thick` and `chain`) and `SECTION_LINE_EXTRA_THICK` (`extra_thick` and `chain`; a thin dashed one stays on `HIDDEN`, a thin chain one on `SECTION_LINE`, a continuous one on `THIN`, `VISIBLE` or `EXTRA_THICK`), the phantom pens on `PHANTOM`, `PHANTOM_THICK` and `PHANTOM_EXTRA_THICK`, and `TEXT`; each layer carries its pen's line type and line weight ([Line styles in drawing views](../topics/line-styles-in-drawing-views.md)), and arrowheads are outlines. DWG (R2000, `AC1015`) holds what the DXF file holds in paper millimetres, on the same layers, written by MitCad's own writer (README): lines, arcs, circles and single-line texts (a text of several lines as a text per line) in model space, the sheet as the layout's paper and limits; texts in code page 1252, other characters as `\U+XXXX`.

**The answer:** `path`, `format`, `files`, `sheets`, `pages` (of a PDF; 1 otherwise), `sheet`, `orientation`, `scale` (`"1:1"`, of the first sheet) and `scales`, `views` (per sheet), `bodies` and `body_names` (each body drawn once), `placements` (the placements drawn over the sheets written, each body once per occurrence path that places it: a component placed 100 times adds its bodies once to `bodies` and 100 times to `placements`; a laid-out drawing draws each body at every placement the 3D view shows, a hidden occurrence's left out), `dimensions`, `holes`, `hole_table_rows`, `units` (of the values), `file_units` (DXF: the first file's length unit), `polygonal` (a view came from a triangulation) and `warnings` (a view that shows nothing, views that do not fit at the given scale, rows the table had no room for, holes that could not be found).

Refused: an unknown format, unit, view or sheet, no views, a listed body that is not at the marker, an unknown Section Analysis, no bodies to draw.

File IO; MCP's `model_export` writes one with `format: "pdf"` or `"svg"` (or `"dxf"` with `drawing`), the options in `drawing`; `mitcad-cli export-drawing` runs it (`mitcad-cli export-drawing <design> <out> --drawing D1 [--sheet N]` writes a kept drawing).
