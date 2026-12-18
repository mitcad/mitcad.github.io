# `move_drawing_sheet`

Moves a sheet with its views and annotations to another place in its drawing; the other sheets keep their order around it. One undo step; the same place changes nothing.

A command of [Moving a drawing sheet](../topics/moving-a-drawing-sheet.md). Run as `{"cmd": "move_drawing_sheet", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing: its id (D1) or name |
| `sheet` | integer |  |  | yes | The sheet moved, from 0 |
| `to` | integer |  |  | yes | Its new place, from 0: the place it has after the move |

## Example

```json
{
  "cmd": "move_drawing_sheet",
  "drawing": "D1",
  "sheet": 2,
  "to": 0
}
```

## Result

drawing, sheet (its new place).

`drawing`, `sheet` (its new place); undo step `Move Sheet3 of Drawing1`

## Refusals and errors

- The same place is no change and no undo step; a sheet the drawing does not have (either field) is refused.

## In the reference

```json
{"cmd": "move_drawing_sheet", "drawing": "D1", "sheet": 2, "to": 0}
```

The whole sheet moves: its views, annotations and text notes, its size, template and title block; the other sheets keep their order around it (moved from 2 to 0, the sheets 0 and 1 become 1 and 2). View and annotation ids are the drawing's, so nothing that refers to them changes. The same place is no change and no undo step; a sheet the drawing does not have (either field) is refused. Undo puts the sheet back in one step, and the order is saved with the design.

## Also described in

- [Moving a drawing sheet](../topics/moving-a-drawing-sheet.md)
- [Renumbering a drawing's sheets](../topics/renumbering-a-drawings-sheets.md)
