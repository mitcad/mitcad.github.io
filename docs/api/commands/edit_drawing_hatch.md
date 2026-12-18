# `edit_drawing_hatch`

A section's hatching of a body or an occurrence on the sheet of a view: its angle, its spacing, or not sectioned (drawn whole, unhatched); the same in every view of the sheet. A field given as null goes back to the sheet's own; reset removes the choice. Not on a cut sheet.

A command of [Section hatching per body](../topics/section-hatching-per-body.md). Run as `{"cmd": "edit_drawing_hatch", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing: its id (D1) or name |
| `view` | integer |  |  | yes | The view by its id in the drawing (the drawing query lists them) |
| `angle` | one of `45`, `135`, `null` | ° |  | no | The hatch lines' direction, degrees; null: the sheet's own |
| `at` | array of number | mm |  | no | A point on the view: the body whose cut face (else edge) a click there picks: [x, y] in sheet mm |
| `body` | string |  |  | no | Instead of at: the body (F2.b0) |
| `occurrence` | string |  |  | no | The occurrence path that places the body (O1/O4); alone, every body it places |
| `of` | one of `body`, `component` |  |  | no | What of the body picked at at: the body (the default) or its occurrence |
| `reset` | boolean |  | `false` | no | The sheet's own hatching again: the choice removed |
| `sectioned` | boolean or null |  |  | no | False: not sectioned, drawn whole; true: cut, also where its library says not; null sets it back to its default |
| `spacing` | number or null | mm |  | no | Between the hatch lines, paper mm, 0.5 to 20; null sets it back to its default |

## Example

```json
{
  "body": "F6.b0",
  "cmd": "edit_drawing_hatch",
  "drawing": "D1",
  "sectioned": false,
  "view": 2
}
```

```json
{
  "angle": 135,
  "at": [
    251.5,
    118.0
  ],
  "cmd": "edit_drawing_hatch",
  "drawing": "D1",
  "spacing": 4,
  "view": 2
}
```

## Result

`drawing`, `sheet`, `hatch` (the choice as kept; null after a reset or when nothing is left chosen); undo step `Edit hatching on Sheet1 of Drawing1` or `Reset hatching on Sheet1 of Drawing1`

## Refusals and errors

- Refused in words: a spacing out of range (`the hatch spacing is 0.5 to 20 mm on the sheet`), another angle (`a hatch's angle is 45 or 135 degrees, not 60`), `of: component` on a body in no component, what the view does not show, a point on no body, a cut sheet.

## In the reference

```json
{"cmd": "edit_drawing_hatch", "drawing": "D1", "view": 2, "body": "F6.b0", "sectioned": false}
{"cmd": "edit_drawing_hatch", "drawing": "D1", "view": 2, "at": [251.5, 118.0], "angle": 135, "spacing": 4}
{"cmd": "edit_drawing_hatch", "drawing": "D1", "view": 2, "body": "F4.b0", "angle": null}
{"query": "drawing_hatch", "drawing": "D1", "view": 2, "at": [251.5, 118.0]}
```

Refused in words: a spacing out of range (`the hatch spacing is 0.5 to 20 mm on the sheet`), another angle (`a hatch's angle is 45 or 135 degrees, not 60`), `of: component` on a body in no component, what the view does not show, a point on no body, a cut sheet.

## Also described in

- [Section hatching per body](../topics/section-hatching-per-body.md)
