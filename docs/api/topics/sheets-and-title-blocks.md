# Sheets and title blocks

## `edit_drawing_sheet`

| Command | Fields | Result |
|---|---|---|
| `edit_drawing_sheet` | `drawing`, `sheet` (0), and the fields to change: `name`, `size`, `orientation`, `scale` ([The sheet's own scale](../topics/views-at-the-sheets-scale.md#the-sheets-own-scale)), `projection`, `title_block` (`title`, `number`, `author`, `date`, `properties`), `units`, `annotations`, `template` | `drawing`, `sheet`; undo step `Edit Sheet1 of Drawing1` |

The fields are the sheet's as `add_drawing` and `add_drawing_sheet` take them ([Drawings in the design](../topics/drawings-in-the-design.md)): `size` (`A4` … `A0`, `ANSI_A` … `ANSI_E`, or `{"width", "height"}` in mm, each side 10 to 10 000 mm: [Drawing templates of one's own](../topics/drawing-templates-and-revisions.md)), `orientation` (`landscape`, `portrait`), `projection` (`third_angle`, `first_angle`: a change turns the sheet's views, which are worked out inside the command), `units` (a length unit symbol; `""` the design's), `annotations` (`{"dimensions", "hole_table", "sketch_dimensions"}`, File › Export Drawing's automatic annotations), `template` (a built-in one's id, `iso`, `ansi`, `blank`, a template's data as `drawing_templates` or Import Template… gives it, or `""`/null for the simple title block: [Drawing templates and revisions](../topics/drawing-templates-and-revisions.md)). The `title_block`'s `title`, `number` (the drawing number), `author` (`DRAWN BY`) and `date`; `""` clears a field. Its `properties` are the values of the template's own properties: an object of names and values, each name given set, an empty value clearing it, the names not given kept; a name refused by the template's check (below) is refused. `add_drawing_sheet` takes the same, a new sheet starting with the last sheet's values.

```json
{"cmd": "edit_drawing_sheet", "drawing": "D1", "title_block": {"properties": {"Checked By": "JD"}}}
{"cmd": "edit_drawing_sheet", "drawing": "D1", "template": "blank"}
```

## `edit_drawing_title_block`

| Command | Fields | Result |
|---|---|---|
| `edit_drawing_title_block` | `drawing`, `sheet` (0), `title_block`: the whole block as a template has it (`width`, `height`, `lines`, `fields`, `images`, `projection_symbol`); `show_frame`, `show_title_block`, `zones` ([A sheet's zones](../topics/a-sheets-zones.md)) (as they are when left out); `revision_table` (its rows and columns, null for none; as it is when left out); `properties` (the template's own properties, replacing its list; as they are when left out) | `drawing`, `sheet`; undo step `Edit title block of Sheet1 of Drawing1`; nothing changed is no undo step |

It replaces the title block of the sheet's copy of its template; a sheet of the simple title block gets a copy of the ISO template (`id` `custom`, `name` `Custom`, without its size and projection method) around the block given, which `save_drawing_template` can then save. Refused as a template is (a field without a cell, an image that is none) and when the block with the revision table's room does not fit in the sheet's frame. A sheet whose template has no title block is refused unless the command puts the block back (`Sheet1 of Drawing1 has no title block: its template Blank leaves it out (show_title_block true puts it back)`). The template's title block, its images, `show_frame` and `show_title_block`: [Drawing templates of one's own](../topics/drawing-templates-and-revisions.md). The `drawing` query's drawn sheet gives what the editor edits: `frame` (its corners), `title_box` (the block's corners on the sheet), `title_block_layout` (the block; the ISO template's for the simple block) and `revision_table_layout` (the table the editor starts from, the ISO copy's for the simple block); a sheet's `template` gives its `revision_table` (null for none) and `properties`.

**A field's alignment and label.** A template's field (`title_block.fields[]`) has `align`: `left` (the default), `center` or `right`: where the field's label and value sit across its cell (left: 1.5 mm off the cell's left edge; center: in the cell's middle; right: 1.5 mm off its right edge; the `title-block` group's text items get the anchor `start`, `middle` or `end`, so the sheet and every export draw them the same), and `label_height`: the label's height of capitals, mm (2 when left out; more than 0); the label stays 1.5 mm under the cell's top. Both are left out of the file at their defaults.

**The template's own properties** (`properties`, left out while empty): `[{"name": "Checked By", "default": "QA"}, {"name": "Customer"}]` (`default` left out while empty). A field's `{Checked By}` shows the sheet's value, else the template's default, else the component's property of that name. Names are matched without their case and the spaces around them. Refused (`check`): an empty name, one with a brace, two of one name, a name a field fills in by itself (`TITLE_NAMES`: `title`, `name`, `drawing`, `number`, `part_number`, `part_name`, `sheet_part_number` (these two are kept in a template that had them), `description`, `author`, `date`, `scale`, `sheet`, `sheet_number`, `sheets`, `size`, `units`, `projection`, `revision`, `release`, `material`, `mass`) and a `param:` name. `drawing_templates` lists them in a template's data; `save_drawing_template` keeps them (not the sheet's values).

**The revision table** (`revision_table`): `{"rows": 4, "columns": [{"heading": "REV", "width": 12}, {"heading": "DESCRIPTION"}, {"heading": "DATE", "width": 24}, {"heading": "BY", "width": 28}]}`. `rows` 1 to 50. `columns` is left out, or four entries for the revision's letter, its description, its date and who made it, in that order: each `heading` (written in the header row; empty writes none) and `width` (mm, more than 0 and at most 2000; left out, the default: 12, the rest, 24, 28). While the description has no width it takes what the others leave of the title block's width and the table spans the block; with a width the table is as wide as its columns, its right edge on the block's, and a table wider than the frame is refused by `fits` (`its revision table (… mm wide) does not fit in its frame`). A table without `columns` draws REV 12 mm, DESCRIPTION the rest, DATE 24 mm, BY 28 mm, and the file leaves the key out. Long texts are made smaller, then cut. Refused by the template's check: other than four columns, a width out of range. Given, a table replaces the template's (or adds one to a template without), `null` removes it; the block with the table's room (its rows and header, 5 mm each) must still fit in the frame (`fits`); a refusal changes nothing. Its `place`, above the block or in the frame's upper right corner, and what a refusal says would fit: [The revision table's place](../topics/the-revision-tables-place.md). Import Template… keeps a drawing's own headings and column widths when upright lines cut its header row into four cells; `save_drawing_template` writes the sheet's copy with its `revision_table` and `columns`, so a drawing made from it draws them. The application: Edit Title Block's **Revision table** check box with **Revision Rows** and **Columns…** (app/COMMANDS.md, "Revision table in Edit Title Block"); Add Revision… on a sheet whose template draws no table says so.

```json
{"cmd": "edit_drawing_title_block", "drawing": "D1", "title_block": {"width": 180, "height": 36,
  "fields": [{"label": "CHECKED BY", "text": "{Checked By}", "at": [0, 30], "size": [50, 6],
              "align": "center", "label_height": 1.8}]},
 "properties": [{"name": "Checked By", "default": "QA"}]}
{"cmd": "edit_drawing_title_block", "drawing": "D1", "title_block": {"width": 180, "height": 40},
 "revision_table": {"rows": 3, "columns": [{"heading": "REV.", "width": 15}, {"heading": "CHANGE"},
   {"heading": "DATE", "width": 30}, {"heading": "APPROVED", "width": 35}]}}
{"cmd": "edit_drawing_title_block", "drawing": "D1", "title_block": {"width": 180, "height": 40},
 "revision_table": null}
```

Classes: the model's.
