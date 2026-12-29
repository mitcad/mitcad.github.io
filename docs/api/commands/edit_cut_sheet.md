# `edit_cut_sheet`

Renames a cut sheet and changes its material, its kerf and its cutting settings. The parts stay where they are: a sheet nested before says that it is out of date until it is nested again.

A command of [Cut sheets](../topics/cut-sheets.md). Run as `{"cmd": "edit_cut_sheet", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The cut sheet: its id (D1) or name |
| `cutting` | object |  |  | no | The plasma torch's settings of the cut sheet's grbl program; add_cut_sheet: each left out takes its default, edit_cut_sheet: each left out stays as it is |
| `grain` | one of `width`, `height` |  |  | no | Which way the material's grain runs; along the width by default |
| `height` | number or string | mm |  | no | The material's height; mm or an expression |
| `kerf` | number or string or null | mm |  | no | The width the cut takes away, mm (0 to 10; 0: none) or an expression, for every part; null: From Rules, each part's own Sheet Rules' kerf. Outer outlines are cut half of it outside, holes half of it inside |
| `name` | string |  |  | no | Its new name |
| `offcut` | object or null |  |  | no | The offcut the first sheet is cut from: a closed sketch profile without holes; null for a whole sheet; further sheets are width by height |
| `width` | number or string | mm |  | no | The material's width; mm or an expression |

## Example

```json
{
  "cmd": "edit_cut_sheet",
  "drawing": "D1",
  "width": 1220
}
```

## Result

undo step `Rename CutSheet1` or `Edit CutSheet1`

## Also described in

- [Cut sheets › Kerf compensation on cut sheets](../topics/cut-sheets.md#kerf-compensation-on-cut-sheets)
- [Cut sheets › Cutting a cut sheet with a plasma torch](../topics/cut-sheets.md#cutting-a-cut-sheet-with-a-plasma-torch)
