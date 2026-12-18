# `edit_cut_sheet`

Renames a cut sheet and changes its material's size.

A command of [Cut sheets](../topics/cut-sheets.md). Run as `{"cmd": "edit_cut_sheet", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The cut sheet: its id (D1) or name |
| `cutting` | object |  |  | no | The plasma torch's settings of the cut sheet's grbl program; add_cut_sheet: each left out takes its default, edit_cut_sheet: each left out stays as it is |
| `height` | number | mm |  | no | The material's height, mm |
| `kerf` | number | mm |  | no | The cutting beam's width, mm (0 to 10; 0: none) |
| `name` | string |  |  | no | Its new name |
| `width` | number | mm |  | no | The material's width, mm |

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

- [Sheet process profiles › Kerf compensation of cut sheets](../topics/sheet-process-profiles.md#kerf-compensation-of-cut-sheets)
- [Cut sheets › Kerf compensation on cut sheets](../topics/cut-sheets.md#kerf-compensation-on-cut-sheets)
- [Cut sheets › Cutting a cut sheet with a plasma torch](../topics/cut-sheets.md#cutting-a-cut-sheet-with-a-plasma-torch)
