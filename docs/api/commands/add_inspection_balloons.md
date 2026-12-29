# `add_inspection_balloons`

Inspection Balloon: numbers dimensions and other annotations on any of the drawing's sheets for an inspection report, each with its item number in a hexagon on a short leader; the numbers run on over the whole drawing in the order given. An annotation that has one keeps it. One undo step.

A command of [Inspection balloons, fiducials and inspection tables](../topics/inspection-balloons-fiducials-and-inspection-tables.md). Run as `{"cmd": "add_inspection_balloons", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `annotations` | array of integer |  |  | yes | The dimensions and annotations by their annotation ids, in the order to number them |
| `drawing` | string |  |  | yes | The drawing: its id (D1) or name |

## Example

```json
{
  "annotations": [
    3,
    4,
    7
  ],
  "cmd": "add_inspection_balloons",
  "drawing": "D1"
}
```

## Result

drawing, balloons (annotation, item, of, sheet).

`drawing`, `balloons` (each `annotation`, `item`, `of`, `sheet`): a balloon beside each annotation on its own sheet, numbered on in the order given. One that has a balloon keeps it; refused when all of them have. One undo step

## Refusals and errors

- One that has a balloon keeps it; refused when all of them have.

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
