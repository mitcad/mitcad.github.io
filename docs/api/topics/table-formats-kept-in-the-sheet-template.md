# Table formats kept in the sheet template

A sheet template keeps, besides its frame, title block and revision table, the format a new table of each kind starts with on its sheets: `table_formats`, keyed `parts_list` (a Bill of Materials), `hole_table`, `bend_table`, `inspection_table` ([Inspection balloons and tables](../topics/inspection-balloons-and-tables.md)) and `parameter_table` ([Parameter tables on drawings](../topics/parameter-tables-on-drawings.md)). A format is a table's settings (`table` of the `drawing` query's annotation) without `place`, with `height` (its letters', paper mm; the drawing's when left out): the columns and their order, `sort`, `descending`, `title`, `column_formats`, `row_height`, `header_row`, `header_style`, `split_rows`, `repeat_header`, `split_side`, `split_gap`, a bill of materials' `levels` and `group_identical`, a hole table's `tags` and `origin`, and its `dock` when the table was docked (a free table's place is not kept). Left out of a template while it has none, so older template files read and write as before; a format with a `place`, an unknown field or settings its kind refuses makes the template invalid (`its hole_table format: …`). A Custom Table holds cells, not a format, and has none.

```json
{"table_formats": {"parts_list": {
  "columns": ["description", "item", "quantity", "name"],
  "column_formats": {"quantity": {"align": "center", "header": "QTD"},
                     "description": {"width": 50, "header": "DESCRIÇÃO"}},
  "row_height": 8, "header_row": "bottom", "header_style": {"bold": true},
  "dock": {"outline": "title_block", "at": "top"}, "height": 3}}}
```

| Command | Fields | Result |
|---|---|---|
| `save_drawing_table_format` | `drawing`, `annotation` (a Bill of Materials, a Hole Table, a Bend Table, an Inspection Table or a Parameter Table) | `drawing`, `sheet`, `type`, `format`; the table's format kept for its kind in its sheet's copy of its template (a sheet of the simple title block takes a copy of the ISO template first, as `edit_drawing_title_block` does), replacing the kind's format; undo step `Save table format to template of Sheet1 of Drawing1` |
| `apply_drawing_table_format` | `drawing`, `annotation` | `drawing`, `annotation`; the table takes the template's format for its kind, every setting and its letters' height (a column format the template lacks cleared), its rows from its own view; it keeps its place, its header row put on the other side keeping its grid's lower left corner as Header Row does, and is docked only when the format is; undo step `Apply template format to Bill of Materials 3 of Drawing1`. Refused when the sheet's template keeps no format for its kind ("the sheet's template keeps no format for a Bill of Materials: …") |

```json
{"cmd": "save_drawing_table_format", "drawing": "D1", "annotation": 3}
{"cmd": "apply_drawing_table_format", "drawing": "D1", "annotation": 1}
```

- **New tables.** `add_drawing_annotation` of a `parts_list`, `hole_table` or `bend_table` on a sheet whose template keeps a format for its kind starts the table with it, placed `at` (a docked format's place worked out from its dock), with the format's `height` unless `height` is given; its `table` settings then change what they give (the tools send only the options changed from their defaults, so Rows, Group identical parts, Origin and Tags left alone keep the format's). A format whose widths or row height its letters do not fit is refused ("the sheet template's format for a parts list does not fit its text: …"). A property column the design lacks shows empty cells.
- **The template.** `save_drawing_template` writes the formats with the rest of the sheet's template; `drawing_templates` lists them; a template chosen in `add_drawing`, `add_drawing_sheet` or `edit_drawing_sheet` brings them. The `drawing` query's sheet `template` gives `table_formats` (`{}` for none). `edit_drawing_title_block` takes `table_formats`, replacing them (`{}` for none), as they are when left out.
- **Unchanged.** Tables already on a sheet keep their settings when its template's formats change or another template is chosen, until `apply_drawing_table_format`. The built-in ISO, ANSI and Blank templates keep no formats.

The application: app/COMMANDS.md.
