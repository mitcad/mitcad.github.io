# A table's header row at the bottom and its headers' style

A hole table's, a parts list's and a bend table's settings (`table` of `add_drawing_annotation` and `edit_drawing_annotation`, beside `column_formats` and `row_height`, [A table's columns and rows](../topics/tables-on-drawing-views.md#a-tables-columns-and-rows)) take where the header row lies and how the column headers are lettered, kept in the annotation's `table`, saved with the drawing and given back in the `drawing` query's entry (`table`):

```json
{"cmd": "edit_drawing_annotation", "drawing": "D1", "annotation": 7,
 "table": {"header_row": "bottom",
           "header_style": {"bold": true, "underline": true}}}
```

- **`header_row`**: `top` (the default, left out when saved) or `bottom`. On top the table hangs from its `place`, its upper left corner (its title's), as before. At the bottom the header is the table's lowest row and the body rows stand above it in their order, item 1 right over the header; `place` is the grid's lower left corner, so rows added grow the table upward and its bottom edge stays put (a bill of materials on a title block). The title stays above the top row. An edit that puts the header row on the other side moves `place` so that the grid's lower left corner stays where the sheet draws it (with the grid of the sheet as it is drawn before the edit; a table that cannot be drawn keeps its place); `at` or `move` in the same edit place it after that. A table added with `bottom` is placed by `at` as its lower left corner.
- **`header_style`**: `bold`, `italic`, `underline` (each false by default and left out; all false: left out as a whole), for every header cell of the table. What is given changes (`{"bold": true}` keeps the others); another key is refused.
- An underlined header has a thin line under each of its lines, as wide as its letters and aligned with them (a tenth of an em under the baseline), so every writer keeps it.
- **Exports.** SVG: `font-weight="bold"`, `font-style="italic"`. PDF: the standard Helvetica-Bold (`/F5`), Helvetica-Oblique (`/F6`) and Helvetica-BoldOblique (`/F7`) beside `/F1`, named only when used; a bold text's East Asian letters are filled and outlined (their fonts have no bold face every reader has), italic ones stay upright. DXF and DWG: a text style per face, `Bold` (`arialbd.ttf`), `Italic` (`ariali.ttf`), `BoldItalic` (`arialbi.ttf`), listed only when used; a full-width text keeps its script's style.
- **Unchanged** without the keys: the header on top, `place` the upper left corner, regular header texts; a design saved without them reads and writes the same.

The application: app/COMMANDS.md.
