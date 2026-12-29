# Cut sheets

A cut sheet is a drawing of its own kind in a Drawings folder: it collects flat parts at 1:1 on a sheet of material and writes their outlines as DXF or SVG for cutting (a laser, a water jet, a plasma cutter), or a plasma torch's program ([below](../topics/cut-sheets.md#cutting-a-cut-sheet-with-a-plasma-torch)). It has no title block, frame, scale, dimensions, hole table, hidden or tangent lines: only the edges to cut. It is kept with the design's drawings (`drawings` lists it with `"kind": "cut_sheet"`, the others `"drawing"`), is copied and deleted with its component as they are, and follows the model: its outlines are worked out whenever they are asked for.

| Command | Fields | Result |
|---|---|---|
| `add_cut_sheet` | `component` (uid or name; the root when left out), `name` (the next free `CutSheet<n>`), `width`, `height` (the material; 600 × 300 mm), `grain` (`width`, the default, or `height`: which way the material's grain runs), `offcut` (`{"sketch", "region"}`: a closed sketch profile the sheet is cut from; `width` and `height` are then the further sheets'), `bodies` (parts to start with, below), `count` (1), `flat` (the bodies' Flat Patterns, [below](../topics/cut-sheets.md#flat-pattern-parts-marks-and-tears)), `kerf` (0 to 10 mm, 0 for none; null or left out: From Rules, [below](../topics/cut-sheets.md#kerf-compensation-on-cut-sheets)), `nest` (place the parts by [`nest_cut_sheet`](../topics/commands.md#nest_cut_sheet)'s nesting, those that do not fit on further cut sheets), `gap`, `edge` and `sheets` (as `nest_cut_sheet`'s), `cutting` (the plasma torch's settings, each field left out its default) | `drawing`, `name`, `component`, `parts` (their ids), `sheets` (as `nest_cut_sheet`'s), `warnings`; undo step `Add CutSheet1` |
| `edit_cut_sheet` | `drawing`, `name`, `width`, `height`, `grain`, `offcut` (null: a whole sheet), `kerf` (0: none; null: From Rules), `cutting` (the torch's settings that change; the others stay) | undo step `Rename CutSheet1` or `Edit CutSheet1` |
| `add_cut_sheet_parts` | `drawing`, `bodies`, `face` (a planar face of the one body given; its largest when left out), `count` (1 to 1000), `at` (where the first one's middle goes; each in a free place of the sheet when left out, the highest, then leftmost, 5 mm between the cuts, beside the sheet when none is left), `flat`, `marks` | `parts`, `warnings`; undo step `Add component 3 to CutSheet1` or `Add 4 components to CutSheet1` |
| `edit_cut_sheet_part` | `drawing`, `part`, `place` or `move` (`[dx, dy]`), `rotation` (degrees) or `turn` (degrees more: 90 a quarter turn left, -90 right), `face` (null: the largest), `marks` (in place of the part's), `grain` (`length`, `width` or `free`; null: a BUILD panel's own, else free) | undo step `Move component 3 of CutSheet1`, `Turn component 3 of CutSheet1` or `Edit component 3 of CutSheet1` |
| `delete_cut_sheet_parts` | `drawing`, `parts` (ids) | `deleted`; undo step `Delete component 3 of CutSheet1` or `Delete 2 components of CutSheet1` |
| `export_cut_sheet` | `drawing`, `path`, `format` (`dxf` or `svg`; from the extension when left out), `labels` (false), `units` (a DXF file's length unit; the design's when left out, [DXF units](../topics/import-and-export.md#the-length-unit-of-dxf-files)) | `path`, `format`, `parts` (written), `outer`, `inner` (loops written), `labels`, `width`, `height`, `units` (a DXF file's unit; null for SVG), `bends`, `kerf`, `kerf_from_rules`, `kerf_notes`, `warnings` |
| `post_cut_sheet` | `drawing`, `path`, `cutting` and `kerf` in place of the cut sheet's (nothing kept) | the `cut_sheet_cutting` answer without the paths, with `path` and `lines`; writes the plasma program ([below](../topics/cut-sheets.md#cutting-a-cut-sheet-with-a-plasma-torch)); no undo step |

| Query | Fields | Result |
|---|---|---|
| `cut_sheet` | `drawing`, `geometry` (true) | the cut sheet and its parts ([below](../topics/cut-sheets.md#the-cut_sheet-query)) |
| `cut_sheet_cutting` | `drawing`, `cutting` and `kerf` to try in place of the cut sheet's (nothing kept), `geometry` (true) | the plasma torch's cutting paths and what keeps the sheet from being cut ([below](../topics/cut-sheets.md#cutting-a-cut-sheet-with-a-plasma-torch)) |

Classes: the commands but `export_cut_sheet` and `post_cut_sheet` and the queries are the model's; `export_cut_sheet` and `post_cut_sheet` write a file. MCP's `model_export` takes `cut_sheet` (and `labels`) to write one as DXF or SVG.

```json
[{"cmd": "add_cut_sheet", "width": 600, "height": 300,
  "bodies": ["Rib 3", "Spar"], "count": 2},
 {"cmd": "edit_cut_sheet_part", "drawing": "CutSheet1", "part": 2, "turn": 90},
 {"cmd": "export_cut_sheet", "drawing": "CutSheet1", "path": "ribs.dxf", "labels": true}]
```

## Cut sheet parts

A **part** is a body seen along the normal of one of its planar faces, from outside the body: its largest planar face unless one is chosen (of faces as large, the one facing up most: +Z, then +Y, then +X). Its outline is the body's silhouette along that normal: the outer boundary of its whole extent and the holes and cut-outs that go through it, so a through hole is one inner loop however many faces its wall has, and a blind hole or a pocket is none. Each part has an id (from 1, unique on the cut sheet), a `place`, where the middle of its outline's box lies on the sheet (millimetres from the sheet's lower left corner), and a `rotation` about that middle (degrees counter-clockwise), so a part that grows or shrinks stays where it was put. A count adds that many parts (2 × Rib 3: two parts of the same body). Parts are moved and turned by hand, or nested by `nest_cut_sheet` ([Cut sheets: kerf compensation and nesting](../topics/commands.md#nest_cut_sheet)). A part whose body (or the occurrence placing it) is gone stays on the sheet, marked as missing; one whose face is gone or not planar says why. A part, its face and the sketches marked on it follow the model as a drawing's picks do: an occurrence moved to another parent, a component copied with its cut sheet, replaced, saved as a design with a link in its place, or its history discarded.

A body in `bodies` is its uid or name (`"F2.b0"`, `"Rib 3"`), or `{"body", "occurrence", "count", "grain"}` with the occurrence that places it (a path from the cut sheet's component, `"O2/O5"`; left out, wherever it is shown), its own count (the command's `count` when left out) and its grain (as `edit_cut_sheet_part`'s). Refused: a body without a planar face (`Body1 has no planar face to lie on`), a face that is not a planar face of its body, a body that shows nothing along the face's normal, a face with several bodies, a count of 0 or over 1000, a material of no size or over 100 m, a kerf outside 0 to 10 mm (`the kerf must be from 0 to 10 mm, got 12`), and a cut sheet's views, sheets, notes, templates or revisions (`CutSheet1 is a cut sheet: it holds parts only, on one sheet`).

The generic drawing commands work on a cut sheet's parts as on views: `edit_drawing_view` with `place`, `move` or `rotation` (any other field is refused), `delete_drawing_view`, `edit_drawing` (its name), `delete_drawing`; `add_drawing_view` is refused. `export_drawing` with the cut sheet as `drawing` writes it as `export_cut_sheet` does, without labels.

**Warnings** (the query's and the commands' `warnings`): `component 2 (Rib 3) overlaps component 3 (Rib 3)` (their material overlaps; touching is no overlap, nor a part inside another's hole), `component 4 (Rib 5) leaves the sheet`, `component 5 (F9.b0) is missing: the body F9.b0 is gone`, and `component 6 (Body2): …` for a part that cannot be worked out.

## Flat Pattern parts, marks and tears

- **Flat Pattern parts.** `add_cut_sheet` and `add_cut_sheet_parts` take `"flat": true`: each body's part is then its Flat Pattern instead of a face's silhouette (`flat` in the file's part and in the queries): its developed blank from the body's own Flat Pattern settings and side, its outline (each region's exterior and holes, pieces of one line or circle joined again) as cut edges on `CUT_OUTER` and `CUT_INNER`, and its bends' centre lines on `BEND_UP` and `BEND_DOWN` as the Flat Pattern's DXF has them (in the SVG, layers of open paths). A flat part takes no `face` (refused in `add_cut_sheet_parts` and `edit_cut_sheet_part`). Adding a body whose pattern cannot be developed is refused with the reason; a flat part whose body is gone or whose pattern cannot be developed stays on the sheet with a warning (`component 2 (Body1): ...`), as a missing part does. `export_cut_sheet` answers `bends` too. Example: [Bill of Materials kinds and the Sheet Metal list](../topics/bills-of-materials.md).
- **Marks.** A part takes `marks` (`add_cut_sheet_parts` with the parts, `edit_cut_sheet_part` in place of the part's): `[{"sketch":"F9","kind":"engrave"}]`, `kind` `engrave` or `score`. Each sketch's curves and text outlines (construction curves left out) are laid on the part along the face it is seen along (on a Flat Pattern part, in its fixed panel's plane, mirrored for a back view) and placed with it; `export_cut_sheet` writes them on the part's profile's engrave and score layers and as SVG layers. A Flat Pattern part's bend lines take its profile's bend layers, and a kerf bend's slits are cut on `CUT_INNER` in place of its line; the layers of each profile are in [Marks, profile layers and Flat Pack editing](../topics/sheet-process-profiles.md#marks-and-profile-layers).
- **Tears.** A Tear bend relief's slit (the type `slit`) is one cut line. A flat part's outline is closed across each slit's mouth: the slit's sides and its 0.00001 mm bottom are left out, the outline runs on across the mouth, and a loop with a curve that is no line or circle is closed so too. Each tear is an open cut line of the part (after a kerf bend's slits; `tears` counts them), cut once: on the inner cut layer of `export_cut_sheet`'s DXF. Only a notch the relief's clearance wide is a tear: Rectangular and Round bend reliefs, corner reliefs and Legacy Tear Slot reliefs are cut as their outlines are. A Flat Pattern view draws tears too ([Tear slits in Flat Pattern views](../topics/tear-slits-in-flat-pattern-views.md)).

## Kerf compensation on cut sheets

The **kerf** is the width the cut takes away. A cut sheet has its own, one value for every part, or takes it **From Rules**: each part is then cut with the `kerf` of its own body's [Sheet Rules](../topics/sheet-process-profiles.md). `add_cut_sheet` without `kerf` (or with null) and `edit_cut_sheet` with `"kerf": null` choose From Rules; a number or an expression is the sheet's own, 0 for none. A cut sheet saved without From Rules keeps its number, or none, and its files stay as they were. The files, the plasma program, the nesting and the queries take each part's kerf from one place (`part_kerf`).

The queries of a cut sheet, `cut_sheet_cutting` and `export_cut_sheet` answer `kerf` (the one kerf of all parts, mm; null when they differ), `kerf_from_rules` and `kerf_notes`, what there is to know about it, each `{"kind", "message", "parts"}`:

| `kind` | When |
|---|---|
| `different` | From Rules, and the parts' rules have different kerfs: each is cut with its own, but one cut has one width |
| `not_set` | From Rules, and a part's rules set no kerf (0): it is written without compensation, and the plasma program is refused with the note's words |
| `no_rules` | From Rules, and a part has no Sheet Rules (a plate cut as a face, a plate of Flat Pack): the same |
| `not_the_rules` | the sheet's own kerf is not the one in its parts' rules |

`export_cut_sheet` and the plasma torch's paths move each loop's path half the kerf away from the material, outer loops out and holes in: each piece moved along its normals, a line as a line and an arc as an arc about its centre, its radius grown or shrunk by half the kerf (so a circle stays a circle for the DXF, the SVG and the program's `G2` and `G3`); polylines, B-splines and an arc curving into the material no wider than half the kerf as the lines of their points (within their deflection); where two lines meet the corner is mitred, a mitre longer than four times the offset bevelled; where an arc meets another piece at a corner the path turns about the corner outside it on an arc of half the kerf, or both end where they cross inside it. So the beam leaves each part at its size.

**Slits no wider than the kerf.** A slit (two parallel sides and round ends) no wider than the kerf is cut in one pass: moved half the kerf in, its two sides would fall on each other. `export_cut_sheet` writes each such slit once, as its centre line from the centre of one round end to the other's, on `CUT_INNER` in the DXF and in the `SLITS` layer of the SVG, as a kerf bend's slits are. One that runs out of the part goes to the part's edge, and the outline is closed across its mouth. A wider slit is a hole (or a notch of the outline) and compensated.

## The `cut_sheet` query

`cut_sheet` (`drawing`, `geometry` (true)) gives `drawing`, `name`, `component`, `component_name`, `kind`, `width`, `height` (of the material, an offcut's box), `warnings`, `kerf`, `kerf_from_rules` and `kerf_notes` ([above](../topics/cut-sheets.md#kerf-compensation-on-cut-sheets)), `grain`, `offcut` and `sheet_size` (with an offcut: the further sheets' size), `spacing` and `edge` (as it was asked to be nested; left out when never given), `expressions` (the lengths of `width`, `height`, `kerf`, `spacing` and `edge` that are expressions, as typed), `used` (how much of the material the parts cover, 0 to 1), `nested` (whether it is known what the layout was nested with), `out_of_date` (why it is out of date, in words; [below](../topics/cut-sheets.md#a-cut-sheets-lengths)), `counts` (each body, occurrence and face once: `body`, `name`, `face`, `occurrence`, `count`, `parts`) and `parts`: `id`, `body`, `body_name`, `occurrence`, `face` (the face it is seen along), `own_face` (chosen rather than the largest), `faces` (the body's planar faces with their `area`, mm²), `place`, `rotation`, `grain`, `kerf` (mm) and `size` (its outline's box before it is turned), `box` (on the sheet; a 30 mm box about its place when it is not worked out), `outer` and `inner` (its loops), `missing`, `error`, `off_sheet`, `overlaps` (the parts it overlaps), a flat part's `flat` and `bends` (their count), and with `geometry`:

- `loops` on the sheet: `{"outer", "pieces"}`, the pieces end to end with the material on their left (outer boundaries counter-clockwise, inner loops clockwise): `{"line": [a, b]}`, `{"arc": {"center", "radius", "start", "sweep"}}` (radians; a positive sweep counter-clockwise, a whole circle ±2 pi), `{"polyline": points}`, `{"spline": {"degree", "knots", "poles", "weights"}}` (from the piece's start to its end; `weights` empty when not rational);
- `splines`: the B-splines of its outline on the sheet, as the pieces' `spline`;
- a flat part's `bend_lines` (`[{"line": [a, b], "up"}]` on the sheet);
- `cut_lines` (`[{"line": [a, b], "length"}]` on the sheet: a kerf bend's slits, the tears and straight Cut marks).

The `drawing` query of a cut sheet draws it for the application: its `kind` (`cut_sheet`), one sheet of the material's `width` and `height` whose `views` are the parts (`type` `part`, `id`, `place`, `rotation`, `label` (the body's name), `box`, `broken` and `error` when it is not worked out, and the query's fields of a part), its `warnings`, the material's, the kerf's and the nesting's fields of the `cut_sheet` query, the torch's settings as `cutting`, and with `geometry` its `groups`: a `view` group `part-<id>` of each part's outline (pen `thick`) and a `view-label` group of its name. With `cutting_paths` (false) it adds the [cutting paths](../topics/cut-sheets.md#cutting-a-cut-sheet-with-a-plasma-torch).

## A cut sheet's lengths

`width`, `height`, `kerf`, `gap` and `edge` are numbers of mm or expressions of the design's parameters (`"stock"`, `"tool + 2 mm"`), kept as given and worked out whenever they are used. They are listed by [`parameter_uses`](../topics/parameter-commands-and-queries.md#where-used-of-a-parameter) as `the cut sheet CutSheet1`, follow a parameter's change and its new name, and refuse to have it deleted (`parameter stock is used by the cut sheet CutSheet1`), as the values of CAM do.

Nothing moves by itself. A nested cut sheet keeps what it was nested with (`nested` in the file: the material's box, the spacing, the edge clearance, each part's size and kerf), and `out_of_date` says what is another size since: `The sheet's size has changed since its components were nested.`, `The spacing has changed since the components were nested.`, `A component has another size than when it was nested.`, `The kerf has changed since the components were nested.` `nest_cut_sheet` with the `drawing` alone nests it again with its lengths as they are now. An older layout was kept without this: `nested` is false and it is never out of date until it is nested again.

The file has the new fields (`kerf_from_rules`, `spacing`, `edge`, `grain`, `offcut`, `nested`) only when they are used.

## How a cut sheet part is worked out

Its body where its occurrence places it in the cut sheet's component; the face's plane; the kernel's projection along the face's normal, sharp, tangent and silhouette edges, visible and hidden alike (along the normal the walls are seen edge-on, where the hidden-line removal may call a disc's or a ring's rims hidden); then, in Rust, the lines are split where they cross or end on each other, the regions they bound are asked once each whether the body lies behind them (a line of sight across the body), and the lines with material on one side only are followed into loops, pieces of one line or circle joined again. The result is kept in the document's drawing cache by the body's shape version, its placement and the face chosen. Overlaps and parts off the sheet are found on the loops flattened (arcs in steps of 2°).

**B-splines.** The kernel's projection gives a B-spline or Bézier edge as its B-spline (its degree, full knot vector, poles and weights, cut to the edge's range), and another curve that is no line or circle (an ellipse, an offset curve, ...) as a B-spline within 1e-6 mm, each with a polyline of it within the view's deflection (drawings draw, cut and pick that polyline). A cut sheet keeps such a curve as the curve it is: split where other lines meet it and joined again (the crossings and ends found on the curve itself), turned and moved by its poles, and cut to a part of its range by knot insertion. Lines and arcs of a polyline stay a polyline.

## Cut sheet files in DXF and SVG

- **DXF** (R2000, 1:1, in the design's length unit unless `units` names another): outer boundaries on the layer `CUT_OUTER`, inner loops on `CUT_INNER` (the Flat Pattern's names, *DXF export* of Sheet-metal), lines as `LINE`, arcs as `ARC`, whole circles as `CIRCLE`, B-splines as `SPLINE`s with their own degree, knots, control points and weights (weights only when they differ), a polyline (from the polygonal projection) as a `SPLINE` of degree 1 through its points; with `labels` each part's name as `TEXT` on `LABEL` at the middle of its box (5 mm high, smaller on small parts).
- **SVG** (the material's size in millimetres, `viewBox` in millimetres, y down from the top): a layer (`<g id="CUT_OUTER">`, `inkscape:label`) of the outer boundaries (red) and one of the inner loops (`CUT_INNER`, blue), each loop one closed `<path>` (`data-part` its part's id) of lines (`L`), arcs (`A`) and, for a non-rational B-spline of degree 3 or less, its Bézier pieces as cubic Béziers (`C`, exactly; a quadratic raised to a cubic, degree 1 as lines); a rational B-spline or one of a higher degree as lines within 0.0001 mm; with `labels` a layer `LABEL` of the names as `<text>`.
- A part that cannot be worked out is left out (a warning says why); a cut sheet with no part to write is refused.

## Cutting a cut sheet with a plasma torch

Sheet-metal Flat Patterns nested on a cut sheet and cut with a plasma torch on a grbl 1.1 controller (*Sheet cutting*, says why this cutter and controller).

With `"flat": true`, `"nest": true` and each body's `count`, `add_cut_sheet` lays sheet-metal parts with their copies out at once, on further cut sheets of the same size when one does not hold them:

```json
{"cmd": "add_cut_sheet", "flat": true, "width": 2500, "height": 1250,
 "kerf": 1.5, "nest": true, "gap": 6,
 "bodies": [{"body": "F3.b0", "count": 2}, {"body": "F6.b0", "count": 1}]}
```

**The torch's settings** are kept with the cut sheet (`cutting` in the file; the defaults when left out) and given by the `drawing` query of a cut sheet as `cutting`: `feed` (mm/min, 2000), `pierce_height` (mm, 3.8), `pierce_delay` (s, 0.5), `cut_height` (mm, 1.5), `travel_height` (mm, 10), `lead_in` (the longest lead-in, mm, 4), `units` (`millimetres` or `inches`) and `line_numbers` (false). `add_cut_sheet` takes `cutting` (each field left out its default); `edit_cut_sheet` takes `cutting` with the fields that change (the others stay), one undo step `Edit CutSheet1`. Refused in words: a feed of 0 or over 100000 mm/min, a cut height of 0 or less, a pierce height below the cut height, a travel height not above the pierce height or over 1000 mm, a pierce delay outside 0 to 60 s, a lead-in outside 0 to 100 mm (`The pierce height must not be below the cut height.`), and an unknown field.

Each is cut with the part on the torch's right (outer boundaries clockwise, holes counter-clockwise). The torch pierces in the scrap off the middle of the loop's edge nearest to it (an arc's middle, a whole circle's point opposite its start), along the edge's normal, `lead_in` away or half the way to the next path the normal meets or to the sheet's edge when that is nearer (a small hole is pierced in its middle), and runs straight onto the loop. Bend lines and engraved and scored marks are never cut.

The answer: `drawing`, `name`, `ready` (no problem), `problems` (`{"message", "parts"}`: what keeps the sheet from being cut, in words without names, ids or coordinates, and the parts it concerns), `process` (`plasma`), `controller` (`grbl 1.1`), `settings`, `kerf`, `kerf_from_rules` and `kerf_notes` ([kerf compensation](../topics/cut-sheets.md#kerf-compensation-on-cut-sheets)), `cuts` (`order` from 1, `part`, `outer`, `pierce`, `start` (where the lead-in meets the loop), `lead_in` and `length` (mm; an arc's length along it), `arcs` (how many of its edges are cut as arcs, `G2`/`G3`; a whole circle two), with `geometry` the `path` from `start` round to `start` in the direction cut, its arcs as points along them), `pierces`, `holes`, `cut_length` (the loops and lead-ins, mm), `travel_length` (the moves with the arc off from the work zero and back, mm), `arc_time` (s: the cuts at the feed and the pierce delays; the moves across depend on the machine) and `left_out` (`bend_lines`, `marks`). The problems:

| Problem | When |
|---|---|
| `Two components overlap: move them apart.` | the parts' material overlaps (the layout's warning) |
| `Two components lie closer together than the kerf: leave more room between them.` | the parts' paths, moved half the kerf out, overlap |
| `A component reaches past the edge of the sheet: move it onto the sheet or make the material larger.` | a part leaves the sheet |
| `A component has a hole or notch narrower than the kerf: the torch cannot cut it to size. Make it wider or the kerf smaller.` | a point of a path comes nearer than half the kerf to an edge of its part (its lines and arcs measured exactly) |
| `A component's body is gone: …`, `A component's outline cannot be worked out: …`, `A component has no outline to cut.` | a part that is not worked out |
| `A component has a kerf bend's slits, which a plasma torch cannot cut: …` | a Flat Pattern part with a kerf bend |
| `A component has a Tear bend relief's slits, which a plasma torch cannot cut: export the cut sheet as DXF for a laser instead, or choose a Rectangular or Round relief.` | a Flat Pattern part with a Tear bend relief |
| `No kerf is set in the Sheet Rules of a component: …`, `A component has no Sheet Rules to take the kerf from: …` | From Rules, and the rules give none ([kerf compensation](../topics/cut-sheets.md#kerf-compensation-on-cut-sheets)) |
| `The cut sheet has no component to cut: …` | no part |
| the settings' refusals | settings out of range |

The `drawing` query takes `cutting_paths` (false): a cut sheet's answer then has `cutting_paths` (the query's answer without the paths) and, with `geometry`, a group of class `cut-path` (id `cut-paths`) over the parts: each move across from the work zero, between loops and back as a `hidden` line, each lead-in and loop `thin`, each pierce point a circle of 0.6 mm with its place in the order beside it.

```json
[{"query": "cut_sheet_cutting", "drawing": "CutSheet1", "geometry": false},
 {"cmd": "edit_cut_sheet", "drawing": "CutSheet1", "cutting": {"feed": 3000}},
 {"cmd": "post_cut_sheet", "drawing": "CutSheet1", "path": "sheet.nc"}]
```
