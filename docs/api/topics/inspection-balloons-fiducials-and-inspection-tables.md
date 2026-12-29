# Inspection balloons, fiducials and inspection tables

An inspection report on the drawing: inspection balloons number its dimensions and annotations, an inspection table lists them with cells to fill in by hand, and fiducials show an item's number elsewhere on a sheet. They are annotations of their sheet, not of a view, with ids from the drawing's annotations' ids.

| Command | Fields | Result |
|---|---|---|
| `add_inspection_balloons` | `drawing`, `annotations` (ids, on any of the drawing's sheets) | `drawing`, `balloons` (each `annotation`, `item`, `of`, `sheet`): a balloon beside each annotation on its own sheet, numbered on in the order given. One that has a balloon keeps it; refused when all of them have. One undo step |
| `renumber_inspection_balloons` | `drawing` | `drawing`, `renumbered` (how many numbers changed), `removed` (the balloons and fiducials taken away): the balloons whose annotation was deleted go with their fiducials, the others are numbered from 1 without gaps in their order. One undo step; none when nothing changes |
| `add_fiducial` | `drawing`, `sheet` (0), `item` (an inspection item's number), `at`, `view` (optional: the view it moves with) | `drawing`, `annotation` |
| `add_inspection_table` | `drawing`, `sheet` (0), `at` (its upper left corner), `table` (settings, as [every table's](../topics/tables-on-drawing-views.md)), `own_columns`, `sign_off` (true) | `drawing`, `annotation`; it starts with the format its sheet's template keeps for inspection tables |

```json
{"cmd": "add_inspection_balloons", "drawing": "D1", "annotations": [1, 2, 3, 4]}
{"cmd": "add_inspection_table", "drawing": "D1", "sheet": 1, "at": [30, 280], "own_columns": ["Gauge"]}
{"cmd": "add_fiducial", "drawing": "D1", "sheet": 0, "item": 2, "at": [85, 220], "view": 1}
{"cmd": "renumber_inspection_balloons", "drawing": "D1"}
```

**What is numbered.** A dimension or any other annotation of a view or of what is drawn on the sheet, a text, a table; not a line, an arc, a hatch or another inspection item, and none that is hidden or broken. An annotation has one balloon at most.

**A balloon** is a number in a hexagon on a short leader from its annotation, placed clear of the sheet's texts and other balloons, and keeps its place relative to the annotation. It is hidden with its annotation. When the annotation is deleted or broken, the balloon is `broken` and its row's dimension shows `?`. Deleting a balloon takes its fiducials along; deleting a view or a sheet takes the balloons and the fiducials on it.

**A fiducial** is the number in a triangle, with no datum behind it. `add_fiducial` with a `view` keeps its place from the view's.

**`edit_drawing_annotation`** moves them (`at`, `move`), sets `height`, `color` and `text_color`, a table's `table`, and takes `inspection`:

| Field of `inspection` | Of | Meaning |
|---|---|---|
| `cells` | a balloon | what is typed for its item in the tables, by the columns' keys: `{"name": "Width", "own:Gauge": "Caliper"}`; `null` or a blank text clears one |
| `own_columns` | a table | the names of its own columns, all of them in their order |
| `sign_off` | a table | the final sign-off row, on or off |

**The table** has a row for each inspection balloon of the drawing, whatever sheet it is on, by default in the order of the numbers. Its columns:

| Column | Header | Cell |
|---|---|---|
| `item` | Item Number | the number |
| `name` | Name | typed |
| `dimension` | Dimension | a dimension's value as its sheet writes it, without its tolerance; a hole callout's lines. Of another annotation: typed, else a note's or a text's words |
| `tolerance` | Tolerance | the dimension's tolerance as its sheet writes it (`±0.05`, `H7`), a feature control frame's; else typed |
| `fiducial` | Fiducial | the sheet and zone of each of the item's fiducials (`Sheet1 B2`) |
| `inspected_value`, `inspection_date`, `inspector` | Inspected Value, Inspection Date, Inspector | blank, for the inspector |
| `own:<name>` | the name | typed; a column named in `own_columns` |

The typed cells are the balloon's, so that they stay with their item however the table is sorted, and every table of the drawing shows them; a cell the annotation writes itself takes no text. The sign-off row under the rows has cells labelled Serial Number, Purchase Order, Company Name, Signatory, Date-Time and Signature.

**The zone** in the Fiducial column is the field that the frame of the fiducial's sheet marks there, by the rule of [A sheet's zones](../topics/a-sheets-zones.md): ISO 5457 on the A sizes and a size of its own (letters from the top down, numbers from the left), ASME Y14.1 on the ANSI sizes (letters from the bottom up, numbers from the right). On a sheet without `zones` the same fields are counted over the whole sheet, whatever its margins. The column follows `zones`, the sheet's size and orientation, and the fiducial, each time the table is drawn.

**The `drawing` query** lists them among the drawn sheet's annotations with `view` null: `inspection_balloon` (`item`, `of`, `offset`, `cells`), `fiducial` (`item`, `balloon`, `at`, `on_view`) and `inspection_table` (`columns`, `available`, `own_columns`, `sign_off`, `cells`, `items`: each row's `item`, `balloon`, `sheet`, `broken` and `box`; `typed_cells`: the cells that take a text, each `balloon`, `item`, `column`, `text` and `box`). The drawing's `inspection` lists its items over all sheets: `item`, `balloon`, `sheet`, `of`, `name`, and `lost` when the annotation is gone.

**Its format in the sheet template.** `save_drawing_table_format` and `apply_drawing_table_format` ([Table formats](../topics/table-formats-kept-in-the-sheet-template.md)) take an inspection table; the template keeps the format as `inspection_table`, with its `own_columns` and `sign_off`.

**The PDF's fields.** `export_drawing` writes the blank cells to fill in by hand (the inspector's three columns, own columns' cells with nothing typed, the sign-off row) as text fields of the PDF's form over their cells, and the Signature cell as an unsigned signature field. `"fillable_fields": false` (true when left out) writes a plain PDF. The other formats and the print draw the cells empty; a drawing without an inspection table has no form.

The application: inspection-balloons.md.
