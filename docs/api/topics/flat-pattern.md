# Flat Pattern

A sheet-metal body's Flat Pattern is its developed blank: every bend developed while one panel stays where it is. The [set_flat_pattern](../topics/commands.md#set_flat_pattern) and [remove_flat_pattern](../topics/commands.md#remove_flat_pattern) commands keep its settings, the [flat_pattern](../topics/queries.md#flat_pattern) and [flat_point](../topics/queries.md#flat_point) queries read it, [set_bend_order](../topics/commands.md#set_bend_order) and [bend_table](../topics/queries.md#bend_table) give the order its bends are made in, and the exports below write it to files. To develop a sheet in the timeline itself, use [sheet_unfold](../topics/feature-definitions.md#sheet_unfold) and [sheet_refold](../topics/feature-definitions.md#sheet_refold).

## Flat Pattern items

A Flat Pattern is a derived document item, one per sheet-metal body, saved in the design file (`flat_patterns`). It is not a timeline feature and never a body: body lists, occurrences and physical properties do not see it, and all occurrences of a component share it. It is evaluated on demand at the timeline marker from the body's current sheet state, so edits made after it was set are included. Repeated queries reuse the evaluation while the sheet state, the rules, the settings and the algorithm stay the same.

Its settings (`FlatPatternDef`):

| Field | Meaning |
|---|---|
| `stationary` | the panel that stays fixed and defines the 2D frame (`{"feature","slot"}`) |
| `x_axis` | `{"type":"panel_x"}`, the fixed panel's own material x axis (the one value) |
| `reference_side` | Seen From: `front` (default) or `back`, the material surface the drawing looks at |
| `shown` | the application shows the developed solid in place of the folded body (a display choice, written only when true) |
| `bend_order` | the bends in the order they are made, first first; left out while the order is automatic ([Bend Order](../topics/flat-pattern.md#bend-order)) |
| `seen_side` | the frame looks from the Seen From side ([Seen From and the drawing's frame](../topics/flat-pattern.md#seen-from-and-the-drawings-frame)); written only when true |

A body without an item develops with the settings a new item would get: its first (lowest) panel, the panel's x axis and the front side. Where the fixed panel's feature gives the sheet no panel any more (the sheet made again, such as by Convert to Sheet Metal on the body an import's fallback stored), the item develops from the sheet's first panel. `shown` and `bend_order` are not part of the evaluation (its fingerprint leaves them out): the developed blank, its bend lines and its DXF file are the same with any order or none, shown or not.

Paste New and inserting a copy of a design copy the items of the copied bodies, split pieces `F<cut>.b<k>` included, with their settings and the fixed panel's feature mapped to its copy; each copy has its own item. A component copied as bodies (made from bodies, or linked) has no sheet state and no item.

The browser's Flat Pattern row of a sheet shows the item and, for a pattern that is not valid, the diagnostic that says why ([flat_pattern](../topics/queries.md#flat_pattern)).

## Seen From and the drawing's frame

`reference_side` (Seen From) names the material surface the drawing looks at, and the drawing looks at it from outside the sheet. The drawing is in the fixed panel's material coordinates (its chart), so it does not move with the body and does not depend on which bends the timeline has opened. Its `frame` lies on the named surface with its normal away from the material, and the outline, the bend lines, the forms and the Flat Pattern views are drawn as seen along it; up bends (inside on the viewed side) rise towards the eye. Whichever panel is fixed, the blank of the same side is the same way round. A Face's material lies along its sketch's normal (front on the sketch, back at `+thickness`), so a Face's Flat Pattern seen from the front is seen from below the sketch, mirrored against the sketch as drawn; from the back it is the sketch as drawn. The chart is mirrored (`x -> -x`) where the eye looks against the front frame's normal (`mirrors_chart`).

An item carries `seen_side: true`. An item without it (saved by an older version) keeps its frame: the fixed panel's front frame, on the back surface with its x axis reversed for `back`, so a design opened again draws, exports and cuts as it did. Any [set_flat_pattern](../topics/commands.md#set_flat_pattern) that gives `stationary`, `x_axis` or `reference_side` (Edit Flat Pattern's OK) sets `seen_side`; one that gives only `shown` (Show Flat Pattern) keeps the item's frame. A body without an item takes `seen_side` as a new item does. Where an edit changes the frame of such an item (a Face fixed), its drawings' Flat Pattern views lay the blank mirrored and carry what they keep with it, as for another fixed panel ([What is drawn in a Flat Pattern view follows its blank](../topics/flat-pattern-views.md#what-a-view-keeps-follows-its-blank)): details' circles, breaks, annotations, drawn items and local sections, mirrored onto the same features, in the same undo step. Turning such an item from its front to its back mirrors its views twice (the Seen From's turn and the frame's), so their picture and contents stay. A Flat Pattern view has no views projected or cut from it (the drawing's check refuses them: "a Flat Pattern view has no projected or section views"), so its details are all that share its coordinates and follow its blank.

Cut sheets' and die lines' marks (`MarkFrame`) are laid in the frame's coordinates as they are, without turning them over again.

## Showing the Flat Pattern

With `shown` true the application shows the developed solid in place of the folded body. The solid comes from `analysis_shape` `{"shape":"flat_pattern","body":"F3.b0"}`, in the body's coordinates (the fixed panel where it is folded); null for a pattern that is not valid. A sheet shown flat shows its punched forms on the viewed surface. Showing and hiding is an undo step labelled `Show Flat Pattern` or `Show Folded Body` that evaluates nothing again.

## Bend Order

The order a press brake makes a sheet's bends in, numbered from 1, kept with the sheet's Flat Pattern item (`bend_order`, left out while the order is automatic). Only the bends with a line on the Flat Pattern are numbered (those the bend table lists).

- **Automatic order** (no order set): from the outside in, the bend whose line lies farthest from the middle of the blank's bounds first (the distance from that point to the line through each piece of the bend's centre line, the farthest piece's); bends as far out (within 0.01 mm) by the length of their lines, the shorter first, then by id. It does not depend on the viewed side.
- **A set order** lists bends; the order in force is its bends that the sheet still has, in its order, then the others in their automatic order. So a bend removed later is passed over and the others close up, and a bend added later takes the next number.

[set_bend_order](../topics/commands.md#set_bend_order) sets or clears it; the [flat_pattern](../topics/queries.md#flat_pattern) query's `bend_order` and the [bend_table](../topics/queries.md#bend_table) query give it; the bend table export, a Flat Pattern view's bend notes and a drawing's bend table follow it.

In the application the Bend Order panel numbers the bend lines of a sheet shown flat with the automatic order while *Automatic Order* is checked, before OK (app/COMMANDS.md).

## Bend notes and bend tables on drawings

A Flat Pattern view's bend notes start with the bend's number (`1: UP 90° `number`. The bend table on a drawing view (`bend_table`), a row per bend in the bend order: [Tables on drawing views](drawing-annotations.md#tables-on-drawing-views). Code: `drawing_flat.rs` (`bend_numbers`). (`bend_numbers`), `tables_def.rs` (`BEND_COLUMNS`, `check_bends`).

## DXF export

```json
{"cmd": "export_flat_pattern_dxf","body":"F3.b0","path":"flat.dxf",
 "units":"mm","version":"r2000","tangents":false,"reference_side":"front"}
```

Writes the body's (uid or name) Flat Pattern to a `.dxf` file: the item's settings, or those a new item would get when the body has none (its lowest panel, the panel's x axis, the front); `reference_side` views the other side for this file only. Only a valid pattern is written; an invalid, blocked or unavailable one fails with its reasons and writes nothing. The refusal a person reads names the body as the browser does, or says "this body" or "this sheet" when it has no name at the marker, never by its uid: `the Flat Pattern of Bracket is invalid: this body is no longer sheet metal: Scale1 changed it …`; its detail for agents (the text after the error's `[placed: …]` line) has the body's uid, the reasons with their ids and each cause as `[F5: …]`.

The drawing is made from the evaluated outline and bend lines, never from the solid: each cut contour once (no front/back duplicates), with consecutive pieces of one line or circle that chart seams split joined again (a straight edge across a bend is one `LINE`, a hole one `CIRCLE`); exact arcs, ellipses and splines are kept.

| Layer | Entities | Colour |
|---|---|---|
| `CUT_OUTER` | the exterior contour | 7 |
| `CUT_INNER` | holes and other inner contours | 6 |
| `BEND_UP` | centre lines (`u = BA/2`) of bends whose inside is on the viewed side | 3 |
| `BEND_DOWN` | centre lines of the other bends | 1 |
| `BEND_TANGENT` | with `tangents`: lines at `u = 0` and `u = BA` | 8 |

More on these layers and on layers of their own:

- **Tear slits**: the DXF closes the contour across each Tear notch's mouth and draws the slit's line on the contour's cut layer, so the slit is cut once; the cut sheet and a Flat Pattern view draw it so too ([Tears on the cut sheet and in Flat Pattern views](../topics/cut-sheets.md#flat-pattern-parts-marks-and-tears)).
- **Kerf bends**: a kerf bend's slits are written on `CUT_INNER` ([Kerf bends](../topics/sheet-process-profiles.md#kerf-bends-living-hinges)).
- **Forms and beads**: punched forms on the layer `FORM` (as each punch's `flat` setting says; no such layer without forms) and beads on `BEAD` ([sheet_punch](../topics/feature-definitions.md#sheet_punch), [sheet_bead](../topics/feature-definitions.md#sheet_bead)).
- **Triangulated patterns**: with `"folds": true`, a pattern laid flat by triangulation also has the lines its triangles fold along on `BEND_UP` and `BEND_DOWN` (the approximate development of [sheet_convert](../topics/feature-definitions.md#sheet_convert)).
- **Process profiles**: a sheet with a process profile is written on the profile's layers (metal `CUT_OUTER`, `CUT_INNER`, `BEND_UP`, `BEND_DOWN`; board `CUT`, `CREASE`, `CREASE_REVERSE`; laser sheet `CUT_OUTER`, `CUT_INNER`, `SCORE`, `ENGRAVE`; [Output layers](../topics/sheet-process-profiles.md#output-layers)); the die line export is under [Die lines](../topics/sheet-process-profiles.md#die-lines).

The layers of the table are declared even when empty. Coordinates are the pattern's frame ([Seen From and the drawing's frame](../topics/flat-pattern.md#seen-from-and-the-drawings-frame)), so the drawing stays put when the body is edited, and are written in `units` (the design's length unit when left out; `mm`, `cm`, `m`, `in`, `ft` and the other units `set_units` reads; `unit` is an older name of it) with `$INSUNITS` and `$MEASUREMENT` set ([DXF units](../topics/import-and-export.md#the-length-unit-of-dxf-files)). `version` is `r2000` (default) or `r12`. The answer has `path`, `body`, `unit` and `units` (both the unit written), `stationary`, `reference_side`, `entities`, `layers` (`name`, `entities`), `bends` (`up`, `down`) and `bounds` (in the unit). `mitcad-cli export-flat` runs it; MCP's `model_export` takes `format: "dxf"` with `flat_pattern` (the body) instead of `sketch`. It is a file IO command.

## Bend table export

```json
{"cmd": "export_bend_table","body":"F3.b0","path":"bends.csv",
 "format":"csv","reference_side":"front"}
```

Writes a UTF-8 CSV or JSON file from the same evaluated Flat Pattern as the DXF export, including its fixed panel and viewed side. An explicit `reference_side` applies only to this export. The command accepts a body uid or name. Without `format`, a `.json` path selects JSON and other paths select CSV. An invalid or blocked sheet gives the Flat Pattern's refusal.

Each centre-line piece is a row, in the sheet's [bend order](../topics/flat-pattern.md#bend-order). A cut-out that splits a bend gives multiple rows with the same bend id. The columns carry the body and rule names, thickness, K-factor, bend id, signed rotation from flat, direction from the viewed side, inside radius, allowance, line length, start and end coordinates, the included angle between the two sides, and last `order`, the bend's number in the bend order. Lengths are in millimetres and angles in degrees, as the names `thickness_mm` and `angle_deg` indicate; the `k_factor` and `allowance_mm` columns follow the rules' allowance method. The JSON file has the number of written bends and a `rows` array whose `bend` preserves the Flat Pattern's `{feature, slot}` id. CSV uses `feature:slot` for that id. Its text fields are quoted and a leading apostrophe protects names that a spreadsheet could read as formulas. The result gives `path`, `body`, `format`, `reference_side`, `bends` (the number of distinct written bends) and `rows` (the number of line pieces). It is a file IO command; the [bend_table](../topics/queries.md#bend_table) query gives the same rows without a file.
