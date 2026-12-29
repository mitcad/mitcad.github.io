# `save_drawing_table_format`

Save Format to Template: a Bill of Materials', a Hole Table's or a Bend Table's format (every setting but its place, its dock when docked, its letters' height) kept for its kind in its sheet's copy of its template (a sheet with the simple title block takes a copy of the ISO template first). A new table of that kind on the sheet then starts with it; save_drawing_template keeps it in the library. One undo step.

A command of [Table formats kept in the sheet template](../topics/table-formats-kept-in-the-sheet-template.md). Run as `{"cmd": "save_drawing_table_format", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `annotation` | integer |  |  | yes | The table, by its annotation id |
| `drawing` | string |  |  | yes | The drawing: its id (D1) or name |

## Example

```json
{
  "annotation": 3,
  "cmd": "save_drawing_table_format",
  "drawing": "D1"
}
```

## Result

drawing, sheet, type, format.

`drawing`, `sheet`, `type`, `format`; the table's format kept for its kind in its sheet's copy of its template (a sheet of the simple title block takes a copy of the ISO template first, as `edit_drawing_title_block` does), replacing the kind's format; undo step `Save table format to template of Sheet1 of Drawing1`

## In the reference

```json
{"cmd": "save_drawing_table_format", "drawing": "D1", "annotation": 3}
{"cmd": "apply_drawing_table_format", "drawing": "D1", "annotation": 1}
```

## Also described in

- [Table formats kept in the sheet template](../topics/table-formats-kept-in-the-sheet-template.md)
- [Inspection balloons, fiducials and inspection tables](../topics/inspection-balloons-fiducials-and-inspection-tables.md)
