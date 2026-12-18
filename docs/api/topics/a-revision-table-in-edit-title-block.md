# A revision table in Edit Title Block

GitHub mitcad/.

- **`revision_table`**: `{"rows": 4, "columns": [{"heading": "REV", "width": 12}, {"heading": "DESCRIPTION"}, {"heading": "DATE", "width": 24}, {"heading": "BY", "width": 28}]}`. `rows` 1 to 50 as before. `columns` is left out, or four entries for the revision's letter, its description, its date and who made it, in that order: each `heading` (written in the header row; empty writes none) and `width` (mm, more than 0 and at most 2000; left out, MitCad's: 12, the rest, 24, 28). While the description has no width it takes what the others leave of the title block's width and the table spans the block, as before; with a width the table is as wide as its columns, its right edge on the block's, and a table wider than the frame is refused by `fits` (`its revision table (… mm wide) does not fit in its frame`). A table without `columns` draws exactly as every table before (REV 12 mm, DESCRIPTION the rest, DATE 24 mm, BY 28 mm), and the file leaves the key out. Long texts are made smaller, then cut, as before. Refused by the template's check: other than four columns, a width out of range.
- **`edit_drawing_title_block`** takes `revision_table`: a table as above replaces the template's (or adds one to a template without), `null` removes it, left out it stays as it is. The block with the table's room (its rows and header, 5 mm each) must still fit in the frame (`fits`); a refusal changes nothing. One undo step with the rest of the edit (`Edit title block of Sheet1 of Drawing1`).
- **The `drawing` query**: a sheet's `template` gives its `revision_table` (null for none), and the drawn sheet gives `revision_table_layout` beside `title_block_layout`: the table the title block editor starts from (the ISO copy's for the simple block, which `edit_drawing_title_block` makes a template of its own).
- **Import Template…** (`import_drawing_template`) keeps a drawing's own headings and column widths when upright lines cut its header row into four cells (the commands-3.md section, "The revision table.").
- `save_drawing_template` writes the sheet's copy with its `revision_table` and `columns`, so a drawing made from it draws them.

```json
{"cmd": "edit_drawing_title_block", "drawing": "D1", "title_block": {"width": 180, "height": 40},
 "revision_table": {"rows": 3, "columns": [{"heading": "REV.", "width": 15}, {"heading": "CHANGE"},
   {"heading": "DATE", "width": 30}, {"heading": "APPROVED", "width": 35}]}}
{"cmd": "edit_drawing_title_block", "drawing": "D1", "title_block": {"width": 180, "height": 40},
 "revision_table": null}
```

The app: Edit Title Block's **Revision table** check box with **Revision Rows** and **Columns…** (app/COMMANDS.md, "Revision table in Edit Title Block"); Add Revision… on a sheet whose template draws no table says so.
