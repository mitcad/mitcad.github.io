# `add_drawing_sheet`

Adds a sheet with the last sheet's setup, without its views and notes.

A command of [Drawings in the design](../topics/drawings-in-the-design.md). Run as `{"cmd": "add_drawing_sheet", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing: its id (D1) or name |
| `annotations` | object |  |  | no | What the sheet works out by itself |
| `name` | string |  |  | no | Its name; default the next Sheet<n> |
| `orientation` | one of `landscape`, `portrait` |  |  | no | The sheet's orientation |
| `projection` | one of `third_angle`, `first_angle` |  |  | no | The projection method (ISO 5456-2) |
| `scale` | string or number |  |  | no | The sheet's scale: "1:2", "2:1", an architectural scale ("3/4\" = 1'") or a positive number. An empty sheet keeps it and its first base view takes it; on a sheet with views the first base view gets it, with the views at the sheet's scale, while views at a scale of their own keep theirs. "fit" for none, on a sheet without views: its first base view then fits the sheet |
| `sheet` | integer |  |  | no | Where it goes, from 0; the end when left out |
| `size` | one of `A4`, `A3`, `A2`, `A1`, `A0`, `ANSI_A`, `ANSI_B`, `ANSI_C`, `ANSI_D`, `ANSI_E` or object | mm |  | no | The sheet size: a named one, or {"width", "height"} in mm of the user's own (10 to 10 000 each way) |
| `template` | string or object or null |  |  | no | The sheet's template: a built-in one's id (iso, ansi, blank: no frame and no title block), a template's data as the drawing_templates query lists it, or "" or null for the simple title block |
| `title_block` | object |  |  | no | The title block's fields: left out, a field stays; "" clears it |
| `units` | string | mm |  | no | The sheet's length unit by its symbol (mm, in); "" for the design's |

## Example

```json
{
  "cmd": "add_drawing_sheet",
  "drawing": "D1",
  "scale": "1:2",
  "size": "A2"
}
```

## Result

drawing, sheet (its index).

`drawing`, `sheet`; undo step `Add Sheet2 to Drawing1`

## Also described in

- [Drawings in the design › A sheet's setup](../topics/drawings-in-the-design.md#a-sheets-setup)
- [Sheets](../topics/sheets.md)
- [Sheets › Sheet sizes](../topics/sheets.md#sheet-sizes)
- [Drawing templates and revisions › The component a sheet shows](../topics/drawing-templates-and-revisions.md#the-component-a-sheet-shows)
- [Views at the sheet's scale › The sheet's own scale](../topics/views-at-the-sheets-scale.md#the-sheets-own-scale)
- [Sheets and title blocks › `edit_drawing_sheet`](../topics/sheets-and-title-blocks.md#edit_drawing_sheet)
- [Table formats kept in the sheet template](../topics/table-formats-kept-in-the-sheet-template.md)
- [2D drafting: the model space on a sheet](../topics/2d-drafting-the-model-space-on-a-sheet.md)
