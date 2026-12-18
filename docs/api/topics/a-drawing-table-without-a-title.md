# A drawing table without a title

A hole table's, a bend table's and a bill of materials' `table.title` (`add_drawing_annotation`, `edit_drawing_annotation`):

- left out, or set to `null`: the table's own title, `HOLES (mm)`, `BENDS (mm)` (the drawing's unit) or `BILL OF MATERIALS`;
- `""` (an empty text, or only spaces): **no title**. The sheet draws no title text over the table and keeps no room for one, and the SVG, PDF and DXF exports write none. The file keeps it as `"title": ""`;
- any other text: trimmed and drawn over the table.

A table's `place` is its title's upper left corner, and the grid's when it has no title. An edit that clears the title moves `place` down by the title's height and the gap under it (5.5 mm at the drawing's 3.5 mm letters, scaled with the table's own letters), and one that sets a title again on a table without one moves it back up, so the grid stays where it is on the sheet. A table added with `"title": ""` is placed by its grid's upper left corner. With `header_row` `"bottom"` (the section above) `place` is the grid's lower left corner, so clearing or setting the title moves nothing: the title only stands over the grid, or is not drawn. An edit that sets `header_row` and the title together places the table by the title it has after the edit. Designs saved before keep no `title` and draw as they did.

The `drawing` query's entry of a table gives `shown_title` (the title the sheet draws, empty when it has none) and `default_title` (the table's own); the table's panel shows `shown_title` in its Title field.

```json
{"cmd": "edit_drawing_annotation", "drawing": "D1", "annotation": 6,
 "table": {"title": ""}}
{"cmd": "edit_drawing_annotation", "drawing": "D1", "annotation": 6,
 "table": {"title": null}}
```

The application: app/COMMANDS.md.
