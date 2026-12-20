# Text styles and custom tables on drawings

**Styles.** A text's `style` is an object of `bold`, `italic` and `underline`, each `true` or left out; all left out (`{}`) is Normal, and a Normal style is left out of the file, so every design and template before reads, draws and writes as it did. It applies to the whole text, label, value or cell. It is kept on:

- a **text** on the sheet (`add_drawing_annotation` `"type": "text"` without `view`) and a text in a view (with `view`): `style`;
- a **note** (`"type": "note"`, its leader's text): `style`;
- a **title block field** of a template (`title_block.fields[]` of `edit_drawing_title_block`, `add_drawing`'s `template`, `save_drawing_template`): `style` for its value, `label_style` for its label;
- a **custom table's cell** (below).

`add_drawing_annotation` takes `style`; `edit_drawing_annotation` takes `style` as a whole (`null`: Normal), one undo step (`Edit note 4 of Drawing1`). Anything else given a style is refused (`only a note, a text, a title block field or a table's cell has a style of its own`), a surface finish symbol too.

How it is drawn: **Bold** and **Italic** are the font's faces. The `drawing` query's text items carry `"bold": true` and `"italic": true` (left out when regular) and their `width` measured in that face (Helvetica Bold's widths for bold; italic is as wide as upright); the PDF writes the Latin runs in Helvetica-Bold, Helvetica-Oblique or Helvetica-BoldOblique (`/F5`, `/F6`, `/F7`, added only when used), the SVG `font-weight="bold"` and `font-style="italic"`, the DXF and the DWG a text style of the face (`Bold`: `arialbd.ttf`, `Italic`: `ariali.ttf`, `BoldItalic`: `arialbi.ttf`; a text with Hangul, kana or ideographs keeps its script's style). **Underline** is a thin line (`thin` pen) under each line of the text, Helvetica's underline position (0.1 em) below its baseline, as long as the text is wide in its face: a line item of the text's group, so the sheet, the print and every export draw the same line. A note's shoulder is as long as its lines in their face. These are the faces and the underline a table's `header_style` draws ([A table's header row at the bottom and its headers' style](../topics/a-tables-header-row-at-the-bottom-and-its-headers-style.md)); a bold text's East Asian letters are outlined in the PDF as a header's are.

**Custom tables.** `"type": "custom_table"` adds a table filled by hand on a sheet (`sheet`, `at`: its upper left corner, mm; `height`: its cells' letters, the drawing's when left out). Without `custom_table` it has 2 rows and 2 columns of empty cells, 40 mm wide and 8 mm high; `custom_table` gives the whole table in its file form:

```json
{"cmd": "add_drawing_annotation", "drawing": "D1", "sheet": 0, "type": "custom_table",
 "at": [30, 150],
 "custom_table": {"columns": [{"width": 50}, {"width": 25, "align": "right"}],
                  "rows": [{"height": 8, "cells": [{"text": "LENGTH", "style": {"bold": true}},
                                                     {"text": "120"}]},
                           {"height": 8, "cells": [{"text": "WIDTH"}, {"text": "45.5"}]}]}}
```

A column has its `width` (mm on the sheet, up to 1500) and `align` (`left`, the default, `center`, `right`); a row its `height` and one cell per column; a cell its `text` (lines split at `\n`, up to 2000 characters), its own `align` (its column's when left out) and its `style`. A table has 1 to 200 rows and columns. It is a text note of its sheet with a `table` (as a surface finish symbol of the sheet is one): it moves by `move` and `at` (`Move table 7 of Drawing1`), takes `height`, copies, pastes and deletes as a note does; a `text` or a `style` of its own is refused.

`edit_drawing_annotation`'s `custom_table_edit` changes it in one undo step: first at most one of `insert_row`, `insert_column` (the new row's or column's index: before the one there, the count adds one after the last; it takes its neighbour's height, or width and alignment, its cells empty), `remove_row` or `remove_column` (the last row and the last column stay); then `columns` (`[{"index", "width", "align"}]`), `rows` (`[{"index", "height"}]`) and `cells` (`[{"row", "column", "text", "align", "style"}]`, `align` `null`: the column's, `style` `null`: Normal), by the indices after the change. The undo labels say what changed: `Add a row to table 7 of Drawing1`, `Remove a column of …`, `Edit table 7 of Drawing1`. Refused in words: two changes of rows or columns at once, a cell, row or column the table has not, a width or a height that is no length.

```json
{"cmd": "edit_drawing_annotation", "drawing": "D1", "annotation": 7,
 "custom_table_edit": {"insert_row": 2, "rows": [{"index": 2, "height": 10}],
                       "cells": [{"row": 2, "column": 0, "text": "HEIGHT"}]}}
```

Laid out (`custom-table` group, `A<id>`): its border and its cells' lines in the drawing's thin line; each cell's lines stacked as a note's (1.6 times the text height apart), their block in the middle of the row, 1.5 mm off the cell's left or right edge or in its middle; a text keeps the table's text height and runs over a cell too narrow for it until its column is widened. The `drawing` query's entry has `type` `custom_table`, the stored `table`, `label` (its first texts), `columns` (the column indices as texts) and `grid` (`x`: the columns' borders left to right, `y`: the rows' borders top to bottom, `top`, `bottom`), which a drag of a column's or a row's border takes.

The application: app/COMMANDS.md.
