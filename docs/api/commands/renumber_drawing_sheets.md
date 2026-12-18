# `renumber_drawing_sheets`

Renames each sheet named Sheet and digits to Sheet and its place in the drawing, from 1; other names stay and their places count. One undo step; none when every default name already matches.

A command of [Renumbering a drawing's sheets](../topics/renumbering-a-drawings-sheets.md). Run as `{"cmd": "renumber_drawing_sheets", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing: its id (D1) or name |

## Example

```json
{
  "cmd": "renumber_drawing_sheets",
  "drawing": "D1"
}
```

## Result

drawing, renamed (how many names changed).

`drawing`, `renamed` (how many names changed); undo step `Renumber Sheets of Drawing1`

## Refusals and errors

- A drawing that is not there is refused.

## In the reference

After a drawing's sheets are moved (`move_drawing_sheet`), their default names no longer follow their order (`Sheet3`, `Sheet1`, `Sheet2`). `renumber_drawing_sheets` numbers them again.

```json
{"cmd": "renumber_drawing_sheets", "drawing": "D1"}
```

A default name is `Sheet` followed by digits only (`Sheet3`, `Sheet12`). Each sheet with one is renamed `Sheet<n>`, `n` its place in the drawing from 1; a sheet with any other name keeps it, and its place still counts (`Sheet4`, `Assembly`, `Sheet1` become `Sheet1`, `Assembly`, `Sheet3`). Only names change: the order, the views, annotations, notes, templates and title blocks stay, and the title blocks' sheet numbers, which follow the places, are the same. One undo step; when every default name already matches, `renamed` is 0 and there is no change and no undo step. A drawing that is not there is refused.

## Also described in

- [Renumbering a drawing's sheets](../topics/renumbering-a-drawings-sheets.md)
