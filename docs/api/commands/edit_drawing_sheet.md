# `edit_drawing_sheet`

Changes a sheet's setup; what is given changes.

A command of [Sheets and title blocks › `edit_drawing_sheet`](../topics/sheets-and-title-blocks.md#edit_drawing_sheet). Run as `{"cmd": "edit_drawing_sheet", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing: its id (D1) or name |
| `annotations` | object |  |  | no | What the sheet works out by itself |
| `name` | string |  |  | no | Its new name |
| `orientation` | one of `landscape`, `portrait` |  |  | no | The sheet's orientation |
| `projection` | one of `third_angle`, `first_angle` |  |  | no | The projection method (ISO 5456-2) |
| `scale` | string or number |  |  | no | The sheet's scale: "1:2", "2:1", an architectural scale ("3/4\" = 1'") or a positive number. An empty sheet keeps it and its first base view takes it; on a sheet with views the first base view gets it, with the views at the sheet's scale, while views at a scale of their own keep theirs. "fit" for none, on a sheet without views: its first base view then fits the sheet |
| `sheet` | integer |  |  | no | The sheet, from 0; the first when left out |
| `size` | one of `A4`, `A3`, `A2`, `A1`, `A0`, `ANSI_A`, `ANSI_B`, `ANSI_C`, `ANSI_D`, `ANSI_E` or object | mm |  | no | The sheet size: a named one, or {"width", "height"} in mm of the user's own (10 to 10 000 each way) |
| `template` | string or object or null |  |  | no | The sheet's template: a built-in one's id (iso, ansi, blank: no frame and no title block), a template's data as the drawing_templates query lists it, or "" or null for the simple title block |
| `title_block` | object |  |  | no | The title block's fields: left out, a field stays; "" clears it |
| `units` | string | mm |  | no | The sheet's length unit by its symbol (mm, in); "" for the design's |

## Example

```json
{
  "cmd": "edit_drawing_sheet",
  "drawing": "D1",
  "orientation": "portrait",
  "sheet": 0,
  "title_block": {
    "number": "100-01"
  }
}
```

## Result

drawing, sheet.

`drawing`, `sheet`; undo step `Edit Sheet1 of Drawing1`

## In the reference

```json
{"cmd": "edit_drawing_sheet", "drawing": "D1", "title_block": {"properties": {"Checked By": "JD"}}}
{"cmd": "edit_drawing_sheet", "drawing": "D1", "template": "blank"}
```

## Also described in

- [Drawings in the design › A sheet's setup](../topics/drawings-in-the-design.md#a-sheets-setup)
- [Sheets](../topics/sheets.md)
- [Sheets › Sheet sizes](../topics/sheets.md#sheet-sizes)
- [Drawing templates and revisions › The component a sheet shows](../topics/drawing-templates-and-revisions.md#the-component-a-sheet-shows)
- [Drawing templates and revisions › Templates without frame or title block](../topics/drawing-templates-and-revisions.md#templates-without-frame-or-title-block)
- [Drawing templates and revisions › Import Template…: a template read from a file](../topics/drawing-templates-and-revisions.md#import-template-a-template-read-from-a-file)
- [Drawing templates and revisions › Tests of templates and revisions](../topics/drawing-templates-and-revisions.md#tests-of-templates-and-revisions)
- [How views are projected › Projected once, inside the command](../topics/how-views-are-projected.md#projected-once-inside-the-command)
- [Views at the sheet's scale › The sheet's own scale](../topics/views-at-the-sheets-scale.md#the-sheets-own-scale)
- [Sheets and title blocks › `edit_drawing_sheet`](../topics/sheets-and-title-blocks.md#edit_drawing_sheet)
- [Table formats kept in the sheet template](../topics/table-formats-kept-in-the-sheet-template.md)
