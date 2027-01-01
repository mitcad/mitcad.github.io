# Parameter tables on drawings

A table of the design's parameters on a sheet: an annotation of `type` `parameter_table`, on no view. Its rows are worked out from the parameters whenever the sheet is drawn, so it follows Edit Parameters. It is kept, saved, undone, moved, copied, pasted and duplicated with its sheet, and the sheet, print, PDF, SVG, DXF and DWG draw it as every table.

```json
{"cmd": "add_drawing_annotation", "drawing": "D1", "sheet": 0, "type": "parameter_table",
 "at": [20, 250], "parameter_table": {"rows": "chosen", "parameters": ["length", "material"]},
 "table": {"columns": ["name", "value"], "title": "DATA"}}
{"cmd": "edit_drawing_annotation", "drawing": "D1", "annotation": 1,
 "parameter_table": {"rows": "all"}}
```

- `at`: its upper left corner on the sheet, mm; needed.
- `parameter_table`: which parameters it lists; what is given changes.
  - `rows`: `user` (default: the user parameters, a linked design's among them, as Edit Parameters lists them), `published` (those published in Edit Parameters; `favorites` is read as its other name), `all` (the model's own, `d1`, …, too) or `chosen`.
  - `parameters`: the chosen parameters' names, all of them. A name the design does not have is refused. Given to `add_drawing_annotation` without `rows`, they are the rows. Kept while `rows` is another one.
- `table`: the settings every table has ([Tables on drawing views](../topics/tables-on-drawing-views.md), [A table's columns and rows](../topics/tables-on-drawing-views.md#a-tables-columns-and-rows)). `columns`: `name`, `value`, `expression`, `unit`, `comment`, any of them in any order; `name`, `value`, `comment` when left out. `sort`: any of the five, shown or not; `name` when left out. `title`: `PARAMETERS` when left out or `null`, `""` for none. Tags, origin, levels and grouping are refused.
- `height`, `color` and `text_color` as another table's.

A value is written as a text's `{param:Name}` writes it: with its unit, an angle in °, a text parameter's words, the drawing's Decimal Separator. The expression is as typed. Names, units and comments sort by their words and the numbers in them (`d2` before `d10`), whatever their case; values by their size, lengths before angles, other measures, plain numbers and texts. An empty cell is last either way.

**Chosen parameters** are followed by name: a rename renames them in the table too, and a deleted one drops out of it (Undo brings it back). In a table pasted into another design, or a component's drawing copied with it, the names are that design's or the copy's, as in a text.

The `drawing` query lists it with `view` null, `parameter_table` (`rows`, `parameters`), `table`, `columns`, `available` (each `column`, `header`, `default_header`), `sort`, `rows` (how many), `cells` (a row each), `shown_title`, `default_title`, `grid`, `table_box` and `box`; its `label` is its rows, `no parameters` for none. A sheet template's `table_formats` keeps its look as `parameter_table` ([Table formats kept in the sheet template](../topics/table-formats-kept-in-the-sheet-template.md)); which parameters are listed stays each table's own.

Files: a sheet's `parameter_tables`, left out where there is none; designs saved before are read and drawn as they were.

The application: parameter-table.md.
