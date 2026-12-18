# Renumbering a drawing's sheets

After a drawing's sheets are moved (`move_drawing_sheet`), their default names no longer follow their order (`Sheet3`, `Sheet1`, `Sheet2`). `renumber_drawing_sheets` numbers them again.

| Command | Fields | Result |
|---|---|---|
| `renumber_drawing_sheets` | `drawing` | `drawing`, `renamed` (how many names changed); undo step `Renumber Sheets of Drawing1` |

```json
{"cmd": "renumber_drawing_sheets", "drawing": "D1"}
```

A default name is `Sheet` followed by digits only (`Sheet3`, `Sheet12`). Each sheet with one is renamed `Sheet<n>`, `n` its place in the drawing from 1; a sheet with any other name keeps it, and its place still counts (`Sheet4`, `Assembly`, `Sheet1` become `Sheet1`, `Assembly`, `Sheet3`). Only names change: the order, the views, annotations, notes, templates and title blocks stay, and the title blocks' sheet numbers, which follow the places, are the same. One undo step; when every default name already matches, `renamed` is 0 and there is no change and no undo step. A drawing that is not there is refused.

In the drawing editor: app/COMMANDS.md, "Renumber Sheets".
