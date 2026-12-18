# `nest_cut_sheet`

Places every part of a cut sheet by simple automatic nesting: each turned so its longer side lies along the sheet's width, in rows from the lower left corner, the tallest first.

A command of [Sheet process profiles › Cut sheets: kerf compensation and nesting](../topics/sheet-process-profiles.md#cut-sheets-kerf-compensation-and-nesting). Run as `{"cmd": "nest_cut_sheet", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The cut sheet: its id (D1) or name |
| `gap` | number | mm |  | no | The room between parts and from the edges, mm; 5 when left out |

## Example

```json
{
  "cmd": "nest_cut_sheet",
  "drawing": "D1",
  "gap": 5
}
```

## Result

drawing, warnings.

## In the reference

`add_cut_sheet` and `edit_cut_sheet` take `kerf` (mm, 0 to 10; 0 or left out: none); the `drawing` query of a cut sheet gives it. `export_cut_sheet` moves each loop's path half the kerf away from the material, outer loops out and holes in (each piece moved along its normals, a line as a line and an arc as an arc about its centre, other curves as the lines of their points; where two lines meet the corner is mitred, a mitre longer than four times the offset bevelled; where an arc meets another piece the path turns about the corner outside it or both end where they cross inside it), so the beam leaves each part at its size.

```json
{"cmd":"nest_cut_sheet","drawing":"CutSheet1","gap":5}
```

`nest_cut_sheet` (and `add_cut_sheet` with `"nest": true`) places every part by simple automatic nesting: each turned so that its longer side lies along the sheet's width when it fits so, then in rows from the sheet's lower left corner, the tallest first, `gap` (default 5 mm) apart and from the edges. Parts that do not fit on the sheet are warned about as before. One undo step, "Nest the parts of CutSheet1".

## Also described in

- [Cut sheets](../topics/cut-sheets.md)
- [Cutting a cut sheet with a plasma torch](../topics/cutting-a-cut-sheet-with-a-plasma-torch.md)
