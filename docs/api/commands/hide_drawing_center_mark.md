# `hide_drawing_center_mark`

Hides one automatic center mark or centerline of a view, kept by the model's name of its circle's edge or its round face so it stays hidden when the model changes and while Center Marks is off. One undo step. Refused where the view's Center Marks is off or none lies at at.

A command of [Hidden lines and center marks in drawing views](../topics/hidden-lines-and-center-marks-in-drawing-views.md). Run as `{"cmd": "hide_drawing_center_mark", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing: its id (D1) or name |
| `view` | integer |  |  | yes | The view by its id in the drawing (the drawing query lists them) |
| `at` | array of number | mm |  | no | A point on the mark's or the centerline's line on the sheet: [x, y] in sheet mm |
| `body` | string |  |  | no | Instead of at: the body (F2.b0) |
| `edge` | string |  |  | no | With body: an edge of the circle a center mark marks |
| `face` | string |  |  | no | With body: a round face a centerline runs along |
| `occurrence` | string |  |  | no | With body: the occurrence path that places it (O1/O4) |
| `within` | number | mm |  | no | With at: how far from it the line may lie, sheet mm (default 1.5) |

## Example

```json
{
  "at": [
    110,
    140
  ],
  "cmd": "hide_drawing_center_mark",
  "drawing": "D1",
  "view": 1
}
```

## Result

drawing, view, mark.

`drawing`, `view`, `mark` (as kept); undo step `Hide center mark in view 1 of Drawing1`; one hidden already changes nothing

## Refusals and errors

- Refused: `hide_drawing_center_mark` on a view whose Center Marks is off, where no automatic mark lies within `within` of `at`, `at` together with names, a body without an edge or a face or with both; a cut sheet.
- Refused where the view's Center Marks is off or none lies at at.

## In the reference

```json
{"cmd": "edit_drawing_line", "drawing": "D1", "view": 1, "shown": false,
 "edges": [{"body": "F2.b0", "edge": "E{…}"}, {"body": "F2.b0", "edge": "E{…}"}]}
{"cmd": "hide_drawing_center_mark", "drawing": "D1", "view": 1, "at": [110, 140]}
{"query": "drawing_center_mark", "drawing": "D1", "view": 1, "at": [110, 140], "within": 1.5}
```

- **Centre marks.** `hide_drawing_center_mark` keeps the mark in the view's `hidden_marks` (`HiddenMark`): a centre mark by an edge of its circle (concentric circles share one mark: any of them names it), a centreline by a round face along it (the faces of a stepped shaft share one: the whole centreline goes), each of its body where its occurrence places it, so it stays hidden when the model changes and while Center Marks is off and on again. The picks, the snaps and the ends a dimension takes no longer find it. A component's copied drawing maps them, an occurrence moved takes their paths along. The `drawing` query's view gives `hidden_marks`.

Refused: `hide_drawing_center_mark` on a view whose Center Marks is off, where no automatic mark lies within `within` of `at`, `at` together with names, a body without an edge or a face or with both; a cut sheet.

## Also described in

- [Hidden lines and center marks in drawing views](../topics/hidden-lines-and-center-marks-in-drawing-views.md)
