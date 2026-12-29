# `duplicate_drawing_sheet`

Adds a copy of a sheet right after it: its setup and copies of its views, annotations, text notes and lines at the same places, each with a fresh id; a copied section's, detail's or datum label's letter is the next free one. Named the next free Sheet<n>, or <name> Copy for a sheet with a name of its own. Not on a cut sheet. One undo step.

A command of [Sheets](../topics/sheets.md). Run as `{"cmd": "duplicate_drawing_sheet", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing: its id (D1) or name |
| `sheet` | integer |  |  | yes | The sheet duplicated, from 0 |

## Example

```json
{
  "cmd": "duplicate_drawing_sheet",
  "drawing": "D1",
  "sheet": 0
}
```

## Result

drawing, sheet (the copy's place), name.

`drawing`, `sheet` (the copy's place), `name`; undo step `Duplicate Sheet1 of Drawing1`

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
- [Sheets › Duplicating a sheet](../topics/sheets.md#duplicating-a-sheet)
- [Views moved to another sheet](../topics/views-moved-to-another-sheet.md)
- [Assembly instructions](../topics/assembly-instructions.md)
