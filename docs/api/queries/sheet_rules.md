# `sheet_rules`

Gives the resolved fabrication rules of a sheet-metal rules feature, such as its thickness, or those of every rules feature.

A query of [Feature definitions › sheet_rules](../topics/feature-definitions.md#sheet_rules). Asked as `{"query": "sheet_rules", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "feature": "F2",
  "query": "sheet_rules"
}
```

## Refusals and errors

- A wrong value fails with `invalid sheet rule <slot>: <value>`; a Rectangular or Round bend relief without a size fails in words ([Bend reliefs](../topics/sheet-metal-bodies.md#bend-reliefs)), and a `slit` as the corner relief with `A corner relief is Rectangular, Round or Tear: the slit of a bend relief's Tear does not relieve a corner.` A `tear` bend relief is the rectangular slot of designs saved with it; commands refuse it for a relief they set ([Bend reliefs](../topics/sheet-metal-bodies.md#bend-reliefs)).
- A fold outside the rows is refused in words, naming the range it misses ("the bend table does not reach a fold of 2 mm sheet with an inside radius of 0.5 mm bent 90°: its inside radii for 2 mm sheet run from 1 to 4 mm").
- A cell that is not a number is refused with its line ("line 3 of the bend table's CSV text has no radius").
- A saved definition that still holds `csv` fails with `the bend table's CSV text has not been read into rows: enter the table again`.
- It is checked when the command runs, by evaluating it for a sample fold (2 mm sheet, 2 mm radius, 90°): an expression that does not read, uses another name ("the unfold equation uses “thicknes”: it may use thickness, radius and angle only") or gives no length is refused.
- A fold for which it gives 0 or less is refused in words.

## In the reference

Sheet Rules: the fabrication values of sheet-metal bodies. A [`sheet_face`](../topics/feature-definitions.md#sheet_face) (and every sheet feature after it) refers to an earlier rules feature; rules features may be shared across components, and editing shared rules changes all of their consumers. Rules use ordinary numeric or named parameter inputs; `allowance.k` is dimensionless, all other rule values below are lengths.

```json
{"cmd": "add_feature","def":{"type":"sheet_rules","thickness":1,
 "bend_radius":2,"allowance":{"type":"k_factor","k":0.4},
 "reference_side":"front","bend_relief":{"type":"round","width":1,"depth":3},
 "corner_relief":{"type":"rectangular","width":1,"depth":3}}}
```

| Field | Meaning |
|---|---|
| `thickness` | The sheet's thickness. |
| `bend_radius` | The inside radius of bends that do not give their own. |
| `allowance` | How bends develop: one of the [allowance methods](../topics/sheet-process-profiles.md#allowance-methods), `k_factor` (`{"type": "k_factor", "k": …}`: the neutral surface `k` of the thickness from the inside), `bend_allowance`, `bend_deduction`, `crease_table`, `kerf_bend`, `bend_table` or `equation` ([Rules: bend table and unfold equation](../topics/feature-definitions.md#rules-bend-table-and-unfold-equation)). |
| `reference_side` | `front` or `back`: with `front` a Face's material runs from sketch offset 0 to `+thickness`, with `back` from `-thickness` to 0 along the sketch normal (a Face's `thickness_side` may change it per Face). |
| `bend_relief` | `{"type", "width", "depth"}` with `rectangular`, `round` or `slit` (Tear: no material removed, its width and depth may be 0); used where a flange, bend or fold ends inside the sheet ([Bend reliefs](../topics/sheet-metal-bodies.md#bend-reliefs)). |
| `corner_relief` | `{"type", "width", "depth"}` with `rectangular`, `round` or `tear` (not `slit`); supplies the Corner Relief feature when that has no override, and the relief a Flange cuts by itself where its bend meets another bend at a corner. Corner relief uses `width` for the rectangular and round shapes; `depth` is kept in the definition (it must still be a length above the tolerance). |
| `flange_corner_relief` | Optional `true` or `false`: whether a Flange whose bend meets another bend at a corner cuts `corner_relief` there ([`sheet_corner_relief`](../topics/feature-definitions.md#sheet_corner_relief)). |
| `process` | Optional: `metal`, `board` or `laser_sheet`; left out, the component's material decides ([Sheet process profiles](../topics/sheet-process-profiles.md)). |
| `kerf` | Optional: the cutting beam's width, mm, at least 0, default 0 ([Sheet process profiles](../topics/sheet-process-profiles.md)). |
| `flute` | Optional: the board's flute, for a crease table. |
| `standard_box` | Optional: the options of the standard box the rules were made for ([`add_standard_box`](../topics/commands.md#add_standard_box)). |
| `manufacturing` | Optional: what the shop can cut and bend, for the Manufacturing Check ([Limits for the Manufacturing Check](../topics/limits-for-the-manufacturing-check.md)). |

Values: lengths must be finite and exceed the modelling tolerance, `1e-7 mm`; K must be finite in `[0,1]`; `kerf` and a `slit` bend relief's width and depth may be 0. The rule slots are `thickness`, `bend_radius`, `allowance.k`, `allowance.allowance`, `allowance.deduction`, `allowance.rows[i].thickness|allowance|deduction`, `allowance.slit_length|gap|pitch|slit_width`, `kerf` and the reliefs' `width` and `depth` (K unitless, the rest lengths). A wrong value fails with `invalid sheet rule <slot>: <value>`; a Rectangular or Round bend relief without a size fails in words ([Bend reliefs](../topics/sheet-metal-bodies.md#bend-reliefs)), and a `slit` as the corner relief with `A corner relief is Rectangular, Round or Tear: the slit of a bend relief's Tear does not relieve a corner.` A `tear` bend relief is the rectangular slot of designs saved with it; commands refuse it for a relief they set ([Bend reliefs](../topics/sheet-metal-bodies.md#bend-reliefs)).

`flange_corner_relief`: `add_feature` and `edit_feature` of `sheet_rules` set it to true unless the definition gives `false`. Rules saved without it keep their flange corners without that relief until the rules are edited. A Flange cuts the rules' corner relief at its corners with other bends only while it is true, and only when the rules' process is metal (or left out); the relief follows rule edits on recompute ([`sheet_corner_relief`](../topics/feature-definitions.md#sheet_corner_relief)). Imported designs set it to false and keep the file's corners. The walls of a flange on several edges still meet by their miters and corner gaps.

Rules make no geometry of their own; a Face's `rules` may also be an inline rules definition, which adds the rules feature with the Face ([`sheet_face`](../topics/feature-definitions.md#sheet_face)).

The `sheet_rules` query gives the rules at the marker:

```json
{"query": "sheet_rules","feature":"F2"}
```

It returns `{feature, status, version, rules}` with the resolved numeric rules (`status` `valid`, `version` hex); an unavailable rule returns `{feature, status: "unavailable"}`. Omitting `feature` returns every available rule output as an array. It is part of MCP's read-only query interface.

#### Rules: bend table and unfold equation

Two allowance methods of `sheet_rules` (and of a fold's own `allowance` on `sheet_flange`, `sheet_bend` and `sheet_fold`), beside those of the [allowance methods](../topics/sheet-process-profiles.md#allowance-methods). Each gives a fold its flat length `A` at the fold's own angle; the fold engine takes the effective K-factor `(A / |angle| - r) / t` from it, as for every method, so the Flat Pattern, its DXF, `export_bend_table` (its `k_factor` and `allowance_mm` columns) and a drawing's flat pattern view follow the chosen method. The [`sheet_bodies`](../topics/queries.md#sheet_bodies) query names it in `allowance`, and the browser's rules row says "bend table" or "unfold equation".

```json
{"type":"bend_table","values":"allowance","rows":[
  {"thickness":2,"radius":0.5,"angle_deg":90,"value":2.5},
  {"thickness":2,"radius":0.5,"angle_deg":135,"value":3.6}]}
{"type":"bend_table","preset":"steel"}
{"type":"bend_table","csv":"thickness_mm,radius_mm,angle_deg,allowance_mm\n2,0.5,90,2.5\n"}
{"type":"equation","expression":"angle * (radius + 0.44 * thickness)"}
```

**Bend table.** `rows` hold plain numbers, not parameters: `thickness` and `radius` (the inside radius) in mm, `angle_deg` the bend angle in degrees (90 for a right angle, without a sign), and `value`. `values` is `allowance` (the default, left out when written: the flat length of the fold) or `deduction` (the allowance is `2 (r + t) tan(angle / 2) - value`, for folds below 180°). A fold takes the rows' value as follows, the thickness first, then the radius, then the angle: rows whose key is the fold's (within 1e-6) narrow the table to them; else the rows of the nearest key below and above are both taken and the value is linear between them. So a fold that is a row gets that row's value exactly. A fold outside the rows is refused in words, naming the range it misses ("the bend table does not reach a fold of 2 mm sheet with an inside radius of 0.5 mm bent 90°: its inside radii for 2 mm sheet run from 1 to 4 mm"). The rules check their own thickness and bend radius at 90° (within the rows' angles) and warn with that message; the features whose folds miss the table fail with it.

A command may give, in place of `rows`:

- `preset`: a table MitCad ships, `steel`, `stainless_steel` or `aluminium`. Its rows are copied into the rules when the command runs, so a later version's tables do not change a saved design; `preset` stays as the table's name while the rows are the shipped ones, and is dropped when other rows are given. The shipped tables are allowances at 5°, 90° and 180° by the correction factor of DIN 6935 (neutral surface at `k t / 2` from the inside, `k = 0.65 + 0.5 lg(r / t)`, 1 from `r / t = 5`), to three decimals, over usual thicknesses (0.5 to 6 mm) and inside radii (0.5 to 8 mm): starting values to replace with measured ones.
- `csv`: a table's CSV text (the import). The header names the columns `thickness`, `radius`, `angle` and one of `allowance` and `deduction` (any order and case, `_mm`, `_deg`, ` (mm)` or ` (deg)` after the name allowed); a line per row; commas, semicolons or tabs between cells (with semicolons or tabs a decimal comma is read); empty lines and lines starting with `#` skipped. The text is read into `rows` and `values` and not kept. A cell that is not a number is refused with its line ("line 3 of the bend table's CSV text has no radius"). A saved definition that still holds `csv` fails with `the bend table's CSV text has not been read into rows: enter the table again`.

The rows are checked when the command runs and when the rules evaluate: at least one; finite numbers; thickness above 0, radius 0 or more, angle above 0° and below 360° (below 180° in a table of deductions); allowances above 0; no two rows of one fold with different values. The [`sheet_bend_table`](../topics/queries.md#sheet_bend_table) query lists the shipped tables and gives a table (the export).

**Unfold equation.** `expression` is an expression of the parameter language (the expression rules) with three names: `thickness` and `radius` (lengths) and `angle` (the fold's angle, without its sign). Its result is the fold's flat length: a length, an angle times a length (an arc, so `angle * (radius + 0.44 * thickness)` is the K-factor 0.44 exactly), or a plain number in mm. It is checked when the command runs, by evaluating it for a sample fold (2 mm sheet, 2 mm radius, 90°): an expression that does not read, uses another name ("the unfold equation uses “thicknes”: it may use thickness, radius and angle only") or gives no length is refused. A fold for which it gives 0 or less is refused in words. Rolled (curved) faces need a K-factor with either method.

**In the application.** Sheet Rules (and a Face's or Contour's own rules) offer **Bend Table** and **Equation** under **Allowance** (app/COMMANDS.md).

## Also described in

- [Manufacturing check](../topics/manufacturing-check.md)
- [Sheet-metal bodies](../topics/sheet-metal-bodies.md)
- [Sheet-metal bodies › Bend reliefs](../topics/sheet-metal-bodies.md#bend-reliefs)
- [Feature definitions › sheet_face](../topics/feature-definitions.md#sheet_face)
- [Feature definitions › sheet_face › Face: rules of its own](../topics/feature-definitions.md#face-rules-of-its-own)
- [Feature definitions › sheet_contour](../topics/feature-definitions.md#sheet_contour)
- [Feature definitions › sheet_contour_roll](../topics/feature-definitions.md#sheet_contour_roll)
- [Feature definitions › sheet_lofted_flange](../topics/feature-definitions.md#sheet_lofted_flange)
- [Feature definitions › sheet_convert](../topics/feature-definitions.md#sheet_convert)
- [Insert Sheet Parts › The Sheet Rules Library](../topics/insert-sheet-parts.md#the-sheet-rules-library)
- [Import and export › .f3d import with the timeline](../topics/import-and-export.md#f3d-import-with-the-timeline)
- [Import and export › .ipt import › Sheet metal and light bulbs of an .ipt history](../topics/import-and-export.md#sheet-metal-and-light-bulbs-of-an-ipt-history)
- [Panelize › Panelize's Sheet Parts](../topics/panelize.md#panelizes-sheet-parts)
