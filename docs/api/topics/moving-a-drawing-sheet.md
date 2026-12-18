# Moving a drawing sheet

A drawing's sheets are in an order of the user's: a sheet added later can be moved to where it belongs. The order is the one the sheet tabs, the Drawings card's sheet rows, the `drawing` and `drawings` queries, the title blocks' sheet numbers (`1/3`) and `export_drawing` of all the sheets (the PDF's pages, the numbered SVG and DXF files) follow.

| Command | Fields | Result |
|---|---|---|
| `move_drawing_sheet` | `drawing`, `sheet` (the sheet moved, from 0), `to` (its place after the move, from 0) | `drawing`, `sheet` (its new place); undo step `Move Sheet3 of Drawing1` |

```json
{"cmd": "move_drawing_sheet", "drawing": "D1", "sheet": 2, "to": 0}
```

The whole sheet moves: its views, annotations and text notes, its size, template and title block; the other sheets keep their order around it (moved from 2 to 0, the sheets 0 and 1 become 1 and 2). View and annotation ids are the drawing's, so nothing that refers to them changes. The same place is no change and no undo step; a sheet the drawing does not have (either field) is refused. Undo puts the sheet back in one step, and the order is saved with the design.

In the drawing editor a sheet's tab is dragged along the bar to move it (app/COMMANDS.md, "Moving a drawing sheet by its tab").
