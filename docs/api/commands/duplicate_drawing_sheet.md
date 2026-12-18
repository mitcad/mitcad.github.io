# `duplicate_drawing_sheet`

Adds a copy of a sheet right after it: its setup and copies of its views, annotations, text notes and lines at the same places, each with a fresh id; a copied section's, detail's or datum label's letter is the next free one. Named the next free Sheet<n>, or <name> Copy for a sheet with a name of its own. Not on a cut sheet. One undo step.

A command of [Duplicating drawing sheets and copying sheet items](../topics/duplicating-drawing-sheets-and-copying-sheet-items.md). Run as `{"cmd": "duplicate_drawing_sheet", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing: its id (D1) or name |
| `sheet` | integer |  |  | yes | The sheet duplicated, from 0 |

## Example

```json
{
  "cmd": "duplicate_drawing_sheet",
  "drawing": "D1",
  "sheet": 0
}
```

## Result

drawing, sheet (the copy's place), name.

`drawing`, `sheet` (the copy's place), `name`; undo step `Duplicate Sheet1 of Drawing1`

## In the reference

```json
{"cmd": "duplicate_drawing_sheet", "drawing": "D1", "sheet": 0}
{"query": "copy_drawing_items", "drawing": "D1", "sheet": 0, "views": [1, 2], "annotations": [7]}
{"cmd": "paste_drawing_items", "drawing": "D1", "sheet": 1, "items": {"notes": [{"id": 7, "text": "NOTE", "at": [60, 60]}], "anchor": [60, 60]}, "at": [200, 150]}
```

`duplicate_drawing_sheet` inserts the copy right after the sheet, with its size, orientation, projection, units, template, title block, automatic annotations and hatching, and copies of its views, annotations, text notes and lines at the same places. A sheet named `Sheet` and digits gives the copy the first free `Sheet<n>`; another name gives `<name> Copy` (`<name> Copy 2`, … when taken).

## Also described in

- [Duplicating drawing sheets and copying sheet items](../topics/duplicating-drawing-sheets-and-copying-sheet-items.md)
