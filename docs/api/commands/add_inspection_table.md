# `add_inspection_table`

Inspection Table: one row per inspection balloon of the drawing, on whatever sheet: its item, name, dimension, tolerance, fiducials, and blank cells to fill in by hand (fields of the exported PDF's form), with a final sign-off row. Starts with the format its sheet's template keeps. One undo step.

A command of [Inspection balloons, fiducials and inspection tables](../topics/inspection-balloons-fiducials-and-inspection-tables.md). Run as `{"cmd": "add_inspection_table", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `at` | array of number | mm |  | yes | Its upper left corner: [x, y] in sheet mm |
| `drawing` | string |  |  | yes | The drawing: its id (D1) or name |
| `own_columns` | array of string |  |  | no | The names of its own columns |
| `sheet` | integer |  | `0` | no | The sheet by its index |
| `sign_off` | boolean |  | `true` | no | The final sign-off row: Serial Number, Purchase Order, Company Name, Signatory, Date-Time, Signature |
| `table` | object |  |  | no | Its settings: columns (item, name, dimension, tolerance, fiducial, inspected_value, inspection_date, inspector, own:<name>), sort, descending, title, column_formats, row_height, header_row, header_style, split_rows, dock (model_reference {"section": "Inspection balloons, fiducials and inspection tables"}) |

## Example

```json
{
  "at": [
    20,
    280
  ],
  "cmd": "add_inspection_table",
  "drawing": "D1",
  "own_columns": [
    "Gauge"
  ],
  "sheet": 1
}
```

## Result

drawing, annotation.

`drawing`, `annotation`; it starts with the format its sheet's template keeps for inspection tables

## In the reference

```json
{"cmd": "add_inspection_balloons", "drawing": "D1", "annotations": [1, 2, 3, 4]}
{"cmd": "add_inspection_table", "drawing": "D1", "sheet": 1, "at": [30, 280], "own_columns": ["Gauge"]}
{"cmd": "add_fiducial", "drawing": "D1", "sheet": 0, "item": 2, "at": [85, 220], "view": 1}
{"cmd": "renumber_inspection_balloons", "drawing": "D1"}
```

**What is numbered.** A dimension or any other annotation of a view or of what is drawn on the sheet, a text, a table; not a line, an arc, a hatch or another inspection item, and none that is hidden or broken. An annotation has one balloon at most.

## Also described in

- [Inspection balloons, fiducials and inspection tables](../topics/inspection-balloons-fiducials-and-inspection-tables.md)
