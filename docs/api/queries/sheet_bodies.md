# `sheet_bodies`

Lists the sheet-metal bodies at the timeline marker with their rules, thickness, bend radius, panels and bends, and the state of their flat patterns.

A query of [Bend tables and unfold equations](../topics/bend-tables-and-unfold-equations.md). Asked as `{"query": "sheet_bodies", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "query": "sheet_bodies"
}
```

## Refusals and errors

- A fold outside the rows is refused in words, naming the range it misses ("the bend table does not reach a fold of 2 mm sheet with an inside radius of 0.5 mm bent 90°: its inside radii for 2 mm sheet run from 1 to 4 mm").
- A cell that is not a number is refused with its line ("line 3 of the bend table's CSV text has no radius").
- It is checked when the command runs, by evaluating it for a sample fold (2 mm sheet, 2 mm radius, 90°): an expression that does not read, uses another name ("the unfold equation uses “thicknes”: it may use thickness, radius and angle only") or gives no length is refused.
- A fold for which it gives 0 or less is refused in words.
- Rules of another method are refused ("the allowance is a k factor, not a bend table").

## In the reference

Two more allowance methods of `sheet_rules` (and of a fold's own `allowance` on `sheet_flange`, `sheet_bend` and `sheet_fold`), beside those of Sheet process profiles. Each gives a fold its flat length `A` at the fold's own angle; the fold engine takes the effective K-factor `(A / |angle| - r) / t` from it, as for every method, so the Flat Pattern, its DXF, `export_bend_table` (its `k_factor` and `allowance_mm` columns) and a drawing's flat pattern view follow the chosen method. The `sheet_bodies` query names it in `allowance` (`bend_table`, `equation`; `k_factor` is null), and the browser's rules row says "bend table" or "unfold equation".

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
- `csv`: a table's CSV text (the import). The header names the columns `thickness`, `radius`, `angle` and one of `allowance` and `deduction` (any order and case, `_mm`, `_deg`, ` (mm)` or ` (deg)` after the name allowed); a line per row; commas, semicolons or tabs between cells (with semicolons or tabs a decimal comma is read); empty lines and lines starting with `#` skipped. The text is read into `rows` and `values` and not kept. A cell that is not a number is refused with its line ("line 3 of the bend table's CSV text has no radius").

The rows are checked when the command runs and when the rules evaluate: at least one; finite numbers; thickness above 0, radius 0 or more, angle above 0° and below 360° (below 180° in a table of deductions); allowances above 0; no two rows of one fold with different values.

**Unfold equation.** `expression` is an expression of the parameter language (the expression rules) with three names: `thickness` and `radius` (lengths) and `angle` (the fold's angle, without its sign). Its result is the fold's flat length: a length, an angle times a length (an arc, so `angle * (radius + 0.44 * thickness)` is the K-factor 0.44 exactly), or a plain number in mm. It is checked when the command runs, by evaluating it for a sample fold (2 mm sheet, 2 mm radius, 90°): an expression that does not read, uses another name ("the unfold equation uses “thicknes”: it may use thickness, radius and angle only") or gives no length is refused. A fold for which it gives 0 or less is refused in words. Rolled (curved) faces need a K-factor with either method.

### `sheet_bend_table` query

`{"query":"sheet_bend_table"}` (MCP read-only) lists the shipped tables; with one of `rules` (sheet rules whose allowance is a bend table), `allowance` (an allowance as the rules take it, with `rows`, `preset` or `csv`: what a panel has) or `preset` (a shipped table's id) it also gives that table (the export), settled as a command would settle it:

```json
{"query":"sheet_bend_table","rules":"F1"}
{"presets":[{"id":"steel","label":"Steel","rows":264},…],
 "values":"allowance","preset":"steel","rows":[{"thickness":0.5,"radius":0.5,"angle_deg":5,"value":0.058},…],
 "csv":"thickness_mm,radius_mm,angle_deg,allowance_mm\r\n0.5,0.5,5,0.058\r\n…"}
```

Rules of another method are refused ("the allowance is a k factor, not a bend table").

### In the application

Sheet Rules (and a Face's or Contour's own rules) offer **Bend Table** and **Equation** under **Allowance** (app/COMMANDS.md).

## Also described in

- [Discard History](../topics/discard-history.md)
- [Sheet-metal command UI and Flat Pattern DXF › DXF export](../topics/sheet-metal-command-ui-and-flat-pattern-dxf.md#dxf-export)
- [Contour Flange, Convert to Sheet Metal and Perforate › Convert to Sheet Metal › Approximate development by triangulation](../topics/contour-flange-convert-to-sheet-metal-and-perforate.md#approximate-development-by-triangulation)
- [Sheet process profiles › Commands by profile](../topics/sheet-process-profiles.md#commands-by-profile)
