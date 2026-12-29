# `delete_drawing_sheet`

Deletes a sheet with its views; a drawing keeps one sheet at least.

A command of [Drawings in the design](../topics/drawings-in-the-design.md). Run as `{"cmd": "delete_drawing_sheet", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing: its id (D1) or name |
| `sheet` | integer |  |  | yes | The sheet, from 0 |

## Example

```json
{
  "cmd": "delete_drawing_sheet",
  "drawing": "D1",
  "sheet": 1
}
```

## Result

drawing.

`drawing`, and `deleted`: the views on other sheets that came from the sheet's views and go with them, left out when there are none; undo step `Delete Sheet2 of Drawing1`

## Refusals and errors

- `drawing`, `sheet`; refused for a drawing's last sheet

## Also described in

- [Sheets](../topics/sheets.md)
- [Views moved to another sheet](../topics/views-moved-to-another-sheet.md)
