# `add_fiducial`

Fiducial: an inspection item's number in a triangle, placed freely on a sheet or on a view it then moves with; the inspection table's Fiducial column gives its sheet and zone, the one the sheet's frame marks there (ISO 5457 on A sizes and custom sizes, ASME Y14.1 on ANSI sizes; without zones by the same rule). One undo step.

A command of [Inspection balloons, fiducials and inspection tables](../topics/inspection-balloons-fiducials-and-inspection-tables.md). Run as `{"cmd": "add_fiducial", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `at` | array of number | mm |  | yes | Its middle: [x, y] in sheet mm |
| `drawing` | string |  |  | yes | The drawing: its id (D1) or name |
| `item` | integer |  |  | yes | The inspection item by its number |
| `sheet` | integer |  | `0` | no | The sheet by its index |
| `view` | integer |  |  | no | The view by its id in the drawing (the drawing query lists them) |

## Example

```json
{
  "at": [
    120,
    180
  ],
  "cmd": "add_fiducial",
  "drawing": "D1",
  "item": 2,
  "sheet": 1
}
```

## Result

drawing, annotation.

`drawing`, `annotation`

## In the reference

```json
{"cmd": "add_inspection_balloons", "drawing": "D1", "annotations": [1, 2, 3, 4]}
{"cmd": "add_inspection_table", "drawing": "D1", "sheet": 1, "at": [30, 280], "own_columns": ["Gauge"]}
{"cmd": "add_fiducial", "drawing": "D1", "sheet": 0, "item": 2, "at": [85, 220], "view": 1}
{"cmd": "renumber_inspection_balloons", "drawing": "D1"}
```

**What is numbered.** A dimension or any other annotation of a view or of what is drawn on the sheet, a text, a table; not a line, an arc, a hatch or another inspection item, and none that is hidden or broken. An annotation has one balloon at most.

**A fiducial** is the number in a triangle, with no datum behind it. `add_fiducial` with a `view` keeps its place from the view's.

## Also described in

- [Inspection balloons, fiducials and inspection tables](../topics/inspection-balloons-fiducials-and-inspection-tables.md)
