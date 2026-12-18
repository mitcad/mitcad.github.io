# `move_drawing_sheet`

Moves a sheet with its views and annotations to another place in its drawing; the other sheets keep their order around it. One undo step; the same place changes nothing.

A command of [Sheets](../topics/sheets.md). Run as `{"cmd": "move_drawing_sheet", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing: its id (D1) or name |
| `sheet` | integer |  |  | yes | The sheet moved, from 0 |
| `to` | integer |  |  | yes | Its new place, from 0: the place it has after the move |

## Example

```json
{
  "cmd": "move_drawing_sheet",
  "drawing": "D1",
  "sheet": 2,
  "to": 0
}
```

## Result

drawing, sheet (its new place).

`drawing`, `sheet` (its new place); undo step `Move Sheet3 of Drawing1`

## In the reference

A drawing's sheets are in an order of the user's, numbered from 0. The order is the one the sheet tabs, the Drawings card's sheet rows, the `drawing` and `drawings` queries, the title blocks' sheet numbers (`1/3`) and `export_drawing` of all the sheets (the PDF's pages, the numbered SVG and DXF files) follow. A sheet is added with `add_drawing_sheet`, changed with `edit_drawing_sheet` and deleted with `delete_drawing_sheet` ([Drawings in the design](../topics/drawings-in-the-design.md)); these commands move, rename and copy whole sheets:

```json
{"cmd": "move_drawing_sheet", "drawing": "D1", "sheet": 2, "to": 0}
{"cmd": "renumber_drawing_sheets", "drawing": "D1"}
{"cmd": "duplicate_drawing_sheet", "drawing": "D1", "sheet": 0}
```

A cut sheet is neither duplicated, copied from nor pasted onto ([Copying and pasting drawing items](../topics/copying-and-pasting-drawing-items.md)).

## Also described in

- [Sheets](../topics/sheets.md)
- [Sheets › Moving a sheet](../topics/sheets.md#moving-a-sheet)
