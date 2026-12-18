# Sheet-metal command UI and Flat Pattern DXF

What the Sheet Metal commands, the browser and the export use (the application's side in app/COMMANDS.md).

## A Face with rules of its own

```json
{"cmd":"add_feature","def":{"type":"sheet_face",
 "profiles":[{"sketch":"F1","region":"r{c1[c4,c2],c2[c1,c3],c3[c2,c4],c4[c3,c1]}"}],
 "rules":{"thickness":"2 mm","bend_radius":"1 mm","allowance":{"type":"k_factor","k":0.44},
          "reference_side":"front","bend_relief":{"type":"round","width":1,"depth":2},
          "corner_relief":{"type":"round","width":1,"depth":2}}}}
```

In `add_feature` and its `preview`, a `sheet_face` whose `rules` is a rules definition (`type` `sheet_rules` may be left out) adds a `sheet_rules` feature just before the Face and the Face using it: one undo step named after the Face (`Add SheetFace1`), one recompute, the Face's `uid` and `name` and the new `rules` uid in the answer. The preview evaluates both on a copy and reports the Face. A saved Face always refers to its rules by uid; `edit_feature` takes no inline rules (editing the rules is editing their feature, which every Face using them follows).

## Picks as semantic references

```json
{"query":"sheet_reference","body":"F3.b0","face":"F3:sheet_side0(F2:sheet_curve(c2[c1,c3]))"}
{"query":"sheet_reference","body":"F3.b0","edge":"E{F3:sheet_front(0)|F3:sheet_side0(F2:sheet_curve(c2[c1,c3]))}","at":[5,10,0]}
{"query":"sheet_seam","body":"F3.b0","stationary":{"feature":"F3","slot":0},"moving":{"feature":"F3","slot":1}}
```

`sheet_reference` names what a face or edge of a sheet body picked in the view stands for. Sheet faces are named by their domains: `sheet_front(<slot>)` and `sheet_back` for a panel, `sheet_bend_front`/`sheet_bend_back` for a bend, and `sheet_side<slot>(<curve>)` (`sheet_bend_side` on a bend) for the wall along a boundary curve, whose key is `<S>:sheet_curve(<segment>)` for a sketch curve or `<G>:sheet_curve(<slot>)` for a generated one. The answer has `body` and `domain` (`{kind, id}`); a wall, or the edge between a wall and its own panel's surface, adds `boundary` (the Flange/Bend form `{panel, curve, piece?}`), `pieces` (how many pieces of the curve the panel has) and `straight`; the edge between two walls of one panel adds `corner` (the Corner Round/Chamfer form, incoming and outgoing in the contour's direction, with pieces when the curves have several) and `straight`. When a curve has several pieces, `at` (a point of the pick in the body's coordinates) chooses the nearest (and the answer's `boundary` carries the chart point `at` where the piece number alone leaves several, an edit sends the stored `boundary` with the query to keep its piece); without it `piece` is left out and the feature reports the ambiguity. The kernel joins the coplanar caps of panels that meet at a seam into one face named after one of them: on a panel's surface, an `at` outside the named panel's material that lies on another panel's surface picks that panel. A face of another kind, a domain the sheet does not have or a body that is no sheet at the marker fail. `sheet_seam` gives the two boundaries of the registered seam two panels share (a coplanar seam a Bend can fold), stationary first; none or several fail.

## The edges of stored corners

```json
{"query":"sheet_corner_edges","body":"F3.b0","corners":[{"panel":{"feature":"F6","slot":0},
 "incoming":{"type":"generated","feature":"F6","slot":53},
 "outgoing":{"type":"sketch","sketch":"F5","segment":"c2[c1,c3]"}}]}
```

`sheet_corner_edges` gives the thickness edge each corner of a `sheet_corner_round` or `sheet_corner_chamfer` (the form `sheet_reference` answers, pieces included) lies on in the body at the marker, in the corners' order: `{"body": "F3.b0", "edges": ["E{F6:sheet_bend_side0(F6:sheet_curve(40))|F6:sheet_side0(F5:sheet_curve(c2[c1,c3]))}"]}`. It is the body's edge between a wall along one of the corner's curves and another wall, of the same panel for a corner between two walls or the side of a bend for a corner beside a bend (whose tangent line to the bend has no wall), that `sheet_reference` names as that corner (the edge's middle choosing among pieces). A corner the body has no edge for is `null`: one the feature's own round or bevel took away (asked after it), or curves that no longer meet. Where the kernel lists no edge between two walls of the body, a corner between two walls is the edge named after the walls of its curves. A body that is no sheet at the marker fails, as for `sheet_reference`. The command UI asks it when it edits a Corner Round or Corner Chamfer, once the timeline is rolled back to the feature, so the view highlights the corners where the feature finds them (app/COMMANDS.md). It is an MCP read-only query.

## Sheet bodies for the browser

`{"query":"sheet_bodies"}` lists every sheet-metal body at the marker: `body`, `name`, `status`, `rules` and `rules_name`, the resolved `thickness`, `bend_radius` and `k_factor`, the numbers of `panels`, `bends` and `open` bends, and `flat_pattern`: null without an item, else its `status` (with `area` and `bends` when valid, `diagnostics` otherwise: the reason in words, as `flat_pattern` gives it), `shown`, `stationary` and `reference_side`.

## Showing the Flat Pattern

`set_flat_pattern` takes `shown` (default: as before, false for a new item): the application then shows the developed solid in place of the folded body. It is a display choice saved with the item (`flat_patterns[].shown`): an undo step labelled `Show Flat Pattern` or `Show Folded Body` that evaluates nothing again (it is not part of the evaluation's fingerprint). The solid comes from `analysis_shape` `{"shape":"flat_pattern","body":"F3.b0"}`, in the body's coordinates (the fixed panel where it is folded); null for a pattern that is not valid.

## DXF export

```json
{"cmd":"export_flat_pattern_dxf","body":"F3.b0","path":"flat.dxf",
 "units":"mm","version":"r2000","tangents":false,"reference_side":"front"}
```

Writes the body's (uid or name) Flat Pattern to a `.dxf` file: the item's settings, or those a new item would get when the body has none (its lowest panel, the panel's x axis, the front); `reference_side` views the other side for this file only. Only a valid pattern is written; an invalid, blocked or unavailable one fails with its reasons and writes nothing. The Flat Pattern's own refusals (`set_flat_pattern`, `remove_flat_pattern`) do the same (`Bracket has no Flat Pattern`, `the chosen fixed panel is not a panel of Bracket`). The drawing is made from the evaluated outline and bend lines, never from the solid: each cut contour once (no front/back duplicates), with consecutive pieces of one line or circle that chart seams split joined again (a straight edge across a bend is one `LINE`, a hole one `CIRCLE`); exact arcs, ellipses and splines are kept.

| Layer | Entities | Colour |
|---|---|---|
| `CUT_OUTER` | the exterior contour | 7 |
| `CUT_INNER` | holes and other inner contours | 6 |
| `BEND_UP` | centre lines (`u = BA/2`) of bends whose inside is on the viewed side | 3 |
| `BEND_DOWN` | centre lines of the other bends | 1 |
| `BEND_TANGENT` | with `tangents`: lines at `u = 0` and `u = BA` | 8 |

With `folds`, a pattern laid flat by triangulation also has the lines its triangles fold along on `BEND_UP` and `BEND_DOWN` ([Approximate development by triangulation](../topics/contour-flange-convert-to-sheet-metal-and-perforate.md#approximate-development-by-triangulation)). All four (five) layers are declared even when empty. Coordinates are the pattern's frame (the fixed panel's material axes on the viewed side; `back` mirrors `x`), so the drawing stays put when the body is edited, and are written in `units` (the design's length unit when left out, `mm`, `cm`, `m`, `in`, `ft` and the other units `set_units` reads; `unit` is its older name) with `$INSUNITS` and `$MEASUREMENT` set (DXF units). `version` is `r2000` (default) or `r12`. The answer has `path`, `body`, `unit` and `units` (both the unit written), `stationary`, `reference_side`, `entities`, `layers` (`name`, `entities`), `bends` (`up`, `down`) and `bounds` (in the unit). `mitcad-cli export-flat` runs it; MCP's `model_export` takes `format: "dxf"` with `flat_pattern` (the body) instead of `sketch`. The `sheet_reference`, `sheet_seam` and `sheet_bodies` queries are MCP read-only queries, and the sheet feature types and `set_flat_pattern`/`remove_flat_pattern` are MCP model commands.

## Bend table export

```json
{"cmd":"export_bend_table","body":"F3.b0","path":"bends.csv",
 "format":"csv","reference_side":"front"}
```

Writes a UTF-8 CSV or JSON file from the same evaluated Flat Pattern as the DXF export, including its fixed panel and viewed side. An explicit `reference_side` applies only to this export. The command accepts a body uid or name. Without `format`, a `.json` path selects JSON and other paths select CSV. An invalid or blocked sheet gives the Flat Pattern's refusal.

Each centre-line piece is a row. A cut-out that splits a bend gives multiple rows with the same bend id. The columns carry the body and rule names, thickness, K-factor, bend id, signed rotation from flat, direction from the viewed side, inside radius, allowance, line length, start and end coordinates, and the included angle between the two sides. Lengths are in millimetres and angles in degrees, as the names `thickness_mm` and `angle_deg` indicate. The JSON file has the number of written bends and a `rows` array whose `bend` preserves the Flat Pattern's `{feature, slot}` id. CSV uses `feature:slot` for that id. Its text fields are quoted and a leading apostrophe protects names that a spreadsheet could read as formulas. The result gives `path`, `body`, `format`, `reference_side`, `bends` (the number of distinct written bends) and `rows` (the number of line pieces). This is a file IO command.
