# `drawing_center_mark`

Tells which automatic center mark or centerline of a drawing view lies at a point on the sheet, named as the view keeps it hidden.

A query of [Hidden lines and center marks in drawing views](../topics/hidden-lines-and-center-marks-in-drawing-views.md). Asked as `{"query": "drawing_center_mark", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` |  |  |  |  |  |
| `view` |  |  |  |  |  |
| `at` |  |  |  |  |  |
| `within` |  |  |  |  | (as `hide_drawing_center_mark`'s) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "at": [
    110,
    140
  ],
  "drawing": "D1",
  "query": "drawing_center_mark",
  "view": 1,
  "within": 1.5
}
```

## Result

`drawing`, `view`, `mark`: what `hide_drawing_center_mark` would keep, null where the view draws no automatic mark there or its Center Marks is off (the menu's Hide)

## In the reference

```json
{"cmd": "edit_drawing_line", "drawing": "D1", "view": 1, "shown": false,
 "edges": [{"body": "F2.b0", "edge": "E{…}"}, {"body": "F2.b0", "edge": "E{…}"}]}
{"cmd": "hide_drawing_center_mark", "drawing": "D1", "view": 1, "at": [110, 140]}
{"query": "drawing_center_mark", "drawing": "D1", "view": 1, "at": [110, 140], "within": 1.5}
```

## Also described in

- [Hidden lines and center marks in drawing views](../topics/hidden-lines-and-center-marks-in-drawing-views.md)
