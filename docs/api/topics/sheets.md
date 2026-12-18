# Sheets

A drawing's sheets are in an order of the user's, numbered from 0. The order is the one the sheet tabs, the Drawings card's sheet rows, the `drawing` and `drawings` queries, the title blocks' sheet numbers (`1/3`) and `export_drawing` of all the sheets (the PDF's pages, the numbered SVG and DXF files) follow. A sheet is added with `add_drawing_sheet`, changed with `edit_drawing_sheet` and deleted with `delete_drawing_sheet` ([Drawings in the design](../topics/drawings-in-the-design.md)); these commands move, rename and copy whole sheets:

| Command | Fields | Result |
|---|---|---|
| `move_drawing_sheet` | `drawing`, `sheet` (the sheet moved, from 0), `to` (its place after the move, from 0) | `drawing`, `sheet` (its new place); undo step `Move Sheet3 of Drawing1` |
| `renumber_drawing_sheets` | `drawing` | `drawing`, `renamed` (how many names changed); undo step `Renumber Sheets of Drawing1` |
| `duplicate_drawing_sheet` | `drawing`, `sheet` | `drawing`, `sheet` (the copy's place), `name`; undo step `Duplicate Sheet1 of Drawing1` |

```json
{"cmd": "move_drawing_sheet", "drawing": "D1", "sheet": 2, "to": 0}
{"cmd": "renumber_drawing_sheets", "drawing": "D1"}
{"cmd": "duplicate_drawing_sheet", "drawing": "D1", "sheet": 0}
```

A cut sheet is neither duplicated, copied from nor pasted onto ([Copying and pasting drawing items](../topics/copying-and-pasting-drawing-items.md)).

## Sheet sizes

Wherever a sheet size is given (a sheet's `size` in `add_drawing`, `add_drawing_sheet`, `edit_drawing_sheet`, a template's `size`, `export_drawing`'s `sheet`, the design file) it is a name (`A4` … `A0`, `ANSI_A` … `ANSI_E`) or a size of its own, `{"width": 500, "height": 300}` in mm, each side 10 to 10 000 mm. A sheet of its own size lies as given: its `orientation` turns nothing. A template of such a size brings it to a new drawing as a named one does, and `save_drawing_template` keeps it. The `drawing` query's sheet `size` is the name, or `custom` with the sheet's `width` and `height`; the `drawings` query, the title block's `{size}` and the simple block's SHEET cell name it `500 x 300 mm`. Exports are written at that size (the PDF's page, the SVG's `width` and `height`, the DWG's paper). Refused: a side out of range (`a sheet of its own size is 10 to 10000 mm each way`), an object with other fields than `width` and `height`, an unknown name.

## Moving a sheet

`move_drawing_sheet` moves the whole sheet: its views, annotations and text notes, its size, template and title block; the other sheets keep their order around it (moved from 2 to 0, the sheets 0 and 1 become 1 and 2). View and annotation ids are the drawing's, so nothing that refers to them changes. The same place is no change and no undo step; a sheet the drawing does not have (either field) is refused. Undo puts the sheet back in one step, and the order is saved with the design. In the drawing editor a sheet's tab is dragged along the bar to move it (app/COMMANDS.md, "Moving a drawing sheet by its tab").

## Renumbering sheets

A default sheet name is `Sheet` followed by digits only (`Sheet3`, `Sheet12`); after sheets are moved such names may not follow the order (`Sheet3`, `Sheet1`, `Sheet2`). `renumber_drawing_sheets` renames each sheet with a default name `Sheet<n>`, `n` its place in the drawing from 1; a sheet with any other name keeps it, and its place still counts (`Sheet4`, `Assembly`, `Sheet1` become `Sheet1`, `Assembly`, `Sheet3`). Only names change: the order, the views, annotations, notes, templates and title blocks stay, and the title blocks' sheet numbers, which follow the places, are the same. One undo step; when every default name already matches, `renamed` is 0 and there is no change and no undo step. A drawing that is not there is refused. In the drawing editor: app/COMMANDS.md, "Renumber Sheets".

## Duplicating a sheet

`duplicate_drawing_sheet` inserts the copy right after the sheet, with its size, orientation, projection, units, template, title block, automatic annotations and hatching, and copies of its views, annotations, text notes and lines at the same places, with fresh ids and letters as a paste gives them ([Copying and pasting drawing items](../topics/copying-and-pasting-drawing-items.md)). A sheet named `Sheet` and digits gives the copy the first free `Sheet<n>`; another name gives `<name> Copy` (`<name> Copy 2`, … when taken). The copy is edited and deleted without the source. In the drawing editor: app/COMMANDS.md, "Duplicate Sheet, box selection, Copy and Paste on drawing sheets".
