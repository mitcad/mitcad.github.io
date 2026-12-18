# Drawing templates and revisions

A **template** is data: the frame's margins, the title block's size, lines and fields, where the projection symbol goes, and a revision table above the block. A sheet keeps a complete copy of the template it was given (`template` in the file), so a drawing looks the same wherever its design goes and a library change never changes it; a sheet without one keeps the simple title block of File › Export Drawing.

Templates come from three places:

- **user**: `drawing-templates/<id>.json` in the user's library folder, beside its materials and print profiles (`MITCAD_PRINT_LIBRARY_DIR`);
- **project**: `drawing-templates/<id>.json` in the project's library folder (`<project>/print-library`), versioned with the project.

A template file: `{"format": "mitcad-drawing-template", "id", "name", "size" (the sheet a drawing made with it starts with), "projection" (its projection method, `first_angle` or `third_angle`; ISO first, ANSI third), "margins": [left, bottom, right, top], "title_block": {"width", "height", "lines": [[x0, y0, x1, y1], …], "fields": [{"label", "text", "at": [x, y], "size": [w, h], "height"}], "projection_symbol": [x, y]}, "revision_table": {"rows": 4}}`, lengths in mm from the block's lower left corner; the id is the file's name. A field's label is written small in its cell's upper left corner, its text at the bottom, made smaller down to 2 mm and then cut when it is too wide. Names in braces in a text are filled in from the design whenever the sheet is drawn, so the block follows the design:

| Name | Value |
|---|---|
| `title` | the sheet's title (`title_block.title`), else the component's property `Title` (the root's is the design's summary, `Summary/Title`), else the component's or the design's name (the `drawing` query's `title`) |
| `name` | the component's or the design's name |
| `drawing` | the drawing's name |
| `number` | the sheet's drawing number, else the component's part number |
| `part_number`, `description` | the component's properties `Part number`, `Description`; a description without one is `Summary/Comments`, the component's, else the design's |
| `material` | the component's property `Material`, else the materials of the bodies it shows, each once: a body without its own takes the nearest default up its path from the component, then the component's and those above it where it is first placed, then the root's |
| `mass` | the component's property `Mass` (stored or its library's, not the one worked out), else the bodies the component shows, each where it is placed: their volumes (kept by shape version) times their materials' densities, in the design's mass unit |
| `author` | the sheet's (`title_block.author`), else the property `Author`, else the design's summary's `Summary/Author` |
| `date` | the sheet's, else today's |
| `scale` | the sheet's first base view's |
| `sheet`, `sheet_number`, `sheets` | `1/2`, `1`, `2` |
| `size`, `units`, `projection` | `A3` (`ANSI B`), the length unit, `THIRD ANGLE` |
| `revision` | the latest revision's letter, `-` before the first |
| `param:Name` | the design's parameter `Name` (`120 mm`, `15°`, a text parameter's text), the reference itself when the design has none ("Parameters in drawings' texts") |
| any other | a property of the drawing's component, `Key` or `Set/Key` (empty without one) |

Commands and the query:

| Command | Fields | Result |
|---|---|---|
| `add_drawing`, `add_drawing_sheet`, `edit_drawing_sheet` | `template`: a built-in one's id (`iso`, `ansi`, `blank`), a template's data as `drawing_templates` lists it (a user's or a project's), or `""`/null for the simple title block; `add_drawing` takes the template's `size` and `projection` unless they are given (not a `layout`'s projection: its views are placed by it); a new sheet takes the last sheet's template | as before |
| `add_drawing_revision` | `drawing`, `description` (needed), `letter` (the one after the latest: A, B, … without I, O, Q, then AA), `date` (today's), `author` | `revision`; undo step `Add revision A to Drawing1` |
| `edit_drawing_revision` | `drawing`, `revision` (its letter), and what changes: `letter`, `description`, `date` (`""`: today's, as for a new one), `author` (`""` clears) | undo step `Edit revision A of Drawing1` |
| `delete_drawing_revision` | `drawing`, `revision` | undo step `Delete revision A of Drawing1` |
| `save_drawing_template` | `drawing`, `sheet` (0), `library` (`user` or `project`), `name`, `id` (from the name: `Company A3` → `company-a3`), `project` (the project's folder) | `path`, `id`, `choice` (`project:company-a3`); writes the sheet's template with its size and projection method, replacing one of the id; no undo step |

The `drawing_templates` query (`project`: the project's folder) lists `templates`, each a template's data with its `library` (`builtin`, `user`, `project`) and its `choice` (`iso`, `user:<id>`, `project:<id>`), the built-in ones first, then the user's and the project's by name; and `problems` (files that are no template).

The `drawing` query gives each sheet's `template` (`id`, `name`, `library`, `choice`; null for the simple block), the drawn sheet's `title_fields` (each `label` with its `text` as drawn; the simple block's TITLE, DRAWING NO. or BODY, DATE and DRAWN BY), and the drawing's `revisions` (`letter`, `description`, `date`, `author`) and `next_revision`. A template's sheet draws `frame`, `title-block` (its lines, labels, values and the projection symbol) and, once the drawing has a revision, `revision-table` (REV, DESCRIPTION, DATE, BY: its `rows` latest revisions above the block, the latest on top); the views' area is the template's frame above its block and the revision table's whole room (its `rows` and its header, 5 mm each), kept clear from the start so that the first revision overlaps no view placed in the area (the export's hole table keeps clear of it too). Exports (PDF, SVG, DXF) write them as drawn.

Refused: an unknown built-in template, a template that is not one (an id of other than letters, digits, `-` and `_`, no name, a block of no size, a field without a cell, a revision table of other than 1 to 50 rows, margins that leave no frame or a title block that with the revision table's room does not fit in the frame of its own `size`), a sheet whose template does not fit it so (its size or orientation changed, or the template given), a revision without a description or with a letter the drawing has, saving the simple title block as a template, and a library other than `user` or `project`.

Classes: the revision commands are the model's; `save_drawing_template` and `drawing_templates` read and write library folders (file IO). Saved, undone, compared and copied with a component's drawings as the rest of a drawing.
