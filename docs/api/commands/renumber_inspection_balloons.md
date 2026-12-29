# `renumber_inspection_balloons`

Renumber Inspection Balloons: the drawing's inspection items numbered from 1 without gaps in the order of their numbers; a balloon whose dimension or annotation was deleted is taken away first, with its row and its fiducials. One undo step, none when nothing changes.

A command of [Inspection balloons, fiducials and inspection tables](../topics/inspection-balloons-fiducials-and-inspection-tables.md). Run as `{"cmd": "renumber_inspection_balloons", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing: its id (D1) or name |

## Example

```json
{
  "cmd": "renumber_inspection_balloons",
  "drawing": "D1"
}
```

## Result

drawing, renumbered (how many), removed (their ids).

`drawing`, `renumbered` (how many numbers changed), `removed` (the balloons and fiducials taken away): the balloons whose annotation was deleted go with their fiducials, the others are numbered from 1 without gaps in their order. One undo step; none when nothing changes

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
