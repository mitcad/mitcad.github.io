# Drawing templates and revisions

Sheet templates and revision tables of drawings. A **template** is data: the frame's margins, the title block's size, lines, fields and images, where the projection symbol goes, and a revision table above the block. A sheet keeps a complete copy of the template it was given (`template` in the file), so a drawing looks the same wherever its design goes and a library change never changes it; a sheet without one keeps the simple title block of File › Export Drawing.

Templates come from three places:

- **user**: `drawing-templates/<id>.json` in the user's library folder, beside its materials and print profiles (`MITCAD_PRINT_LIBRARY_DIR`);
- **project**: `drawing-templates/<id>.json` in the project's library folder (`<project>/print-library`), versioned with the project.

A template file: `{"format": "mitcad-drawing-template", "id", "name", "size" (the sheet a drawing made with it starts with, a name or a size of its own, [Sheet sizes](#sheet-sizes)), "projection" (its projection method, `first_angle` or `third_angle`; ISO first, ANSI third), "standard" (`iso` or `asme`), "dimension_color" (the New Dimension Color a drawing made with it starts with, [Drawing settings](#drawing-settings); left out for none, as in the built-in and the imported templates), "margins": [left, bottom, right, top], "show_frame", "show_title_block" (both true when left out, below), "zones" (false when left out, [A sheet's zones](#a-sheets-zones)), "title_block": {"width", "height", "lines": [[x0, y0, x1, y1], …] (a line of a Width, Pattern or Pattern Scale of its own an object, [Title block lines' Width and Pattern](#title-block-lines-width-and-pattern)), "fields": [{"label", "text", "at": [x, y], "size": [w, h], "height"}], "images" (below), "projection_symbol": [x, y]}, "revision_table": {"rows": 4}}`, lengths in mm from the block's lower left corner; the id is the file's name. A template file may be 16 MB. A field's label is written small in its cell's upper left corner, its text at the bottom, made smaller down to 2 mm and then cut when it is too wide. Names in braces in a text are filled in from the design whenever the sheet is drawn, so the block follows the design:

| Name | Value |
|---|---|
| `title` | the sheet's title (`title_block.title`), else the component's property `Title` (the root's is the design's summary, `Summary/Title`), else the component's or the design's name (the `drawing` query's `title`) |
| `name` | the component's or the design's name |
| `drawing` | the drawing's name |
| `number` | the sheet's drawing number, else the component's part number |
| `part_number`, `description` | the component's properties `Part number`, `Description`; a description without one is `Summary/Comments`, the component's, else the design's |
| `part_name`, `sheet_part_number` | the name and the property `Part number` of the component the sheet's views show ([The component a sheet shows](../topics/drawing-templates-and-revisions.md#the-component-a-sheet-shows)); a property so named goes first |
| `material` | the component's property `Material`, else the materials of the bodies it shows, each once: a body without its own takes the nearest default up its path from the component, then the component's and those above it where it is first placed, then the root's |
| `mass` | the component's property `Mass` (stored or its library's, not the one worked out), else the bodies the component shows, each where it is placed: their volumes (kept by shape version) times their materials' densities, in the design's mass unit |
| `author` | the sheet's (`title_block.author`), else the property `Author`, else the design's summary's `Summary/Author` |
| `date` | the sheet's, else today's |
| `scale` | the sheet's first base view's |
| `sheet`, `sheet_number`, `sheets` | `1/2`, `1`, `2` |
| `size`, `units`, `projection` | `A3` (`ANSI B`; a size of its own `500 x 300 mm`), the length unit, `THIRD ANGLE` |
| `revision` | the latest revision's letter, `-` before the first |
| `param:Name` | the design's parameter `Name` (`120 mm`, `15°`, a text parameter's text), the reference itself when the design has none (Parameters in drawings' texts) |
| any other | a property of the drawing's component, `Key` or `Set/Key` (empty without one) |

### The component a sheet shows

`{part_name}` and `{sheet_part_number}` follow the sheet, where `{name}` and `{part_number}` are the drawing's component's on every sheet. Each view of the sheet that is not hidden shows a component by the rule of its notes' properties ([Properties in drawings' notes and texts](../topics/parameters-and-properties-in-drawings.md#properties-in-drawings-notes-and-texts), `view_component`): an occurrence's, the one that holds every body of the view or Flat Pattern, the drawing's for the whole; a derived view its base view's. When all show the same component, in whichever occurrences, the two names are its name (the drawing's component's as `{name}`) and its `Part number`, empty without one. They are empty when the views show different components, when one cannot be told (a view that is not drawn; a view of a linked design's drawing) and on a sheet without views. A value of that name of the sheet, the template's own property or the drawing's component's property goes first, as for any other name: designs and templates could have one before the names came. Such a property of a template or a sheet is kept and edited; `edit_drawing_title_block` adds none. Notes and texts show the same values.

Code: `sheet_component` and `title_lookup`, `SHEET_COMPONENT_NAMES`.

**Choosing a template.** `add_drawing`, `add_drawing_sheet` and `edit_drawing_sheet` take `template`: a built-in one's id (`iso`, `ansi`, `blank`), a template's data as `drawing_templates` lists it (a user's or a project's, or one `import_drawing_template` answers, without its `choice`), or `""`/null for the simple title block. `add_drawing` takes the template's `size`, `projection`, `standard` and `dimension_color` unless they are given (not the projection with a `layout`, whose views are placed by the layout's projection); a new sheet takes the last sheet's template, and a template given to a sheet of a drawing there changes none of the drawing's settings.

**Revisions and saving a template:**

| Command | Fields | Result |
|---|---|---|
| `add_drawing_revision` | `drawing`, `description` (needed), `letter` (the one after the latest: A, B, … without I, O, Q, then AA), `date` (`YYYY-MM-DD`; today's), `author`; `revision` is refused | `revision`; undo step `Add revision A to Drawing1` |
| `edit_drawing_revision` | `drawing`, `revision` (its letter), and what changes: `letter`, `description`, `date` (`""`: today's, as for a new one), `author` (`""` clears) | undo step `Edit revision A of Drawing1` |
| `delete_drawing_revision` | `drawing`, `revision` | undo step `Delete revision A of Drawing1` |
| `save_drawing_template` | `drawing`, `sheet` (0), `library` (`user` or `project`), `name`, `id` (from the name: `Company A3` → `company-a3`), `project` (the project's folder) | `path`, `id`, `choice` (`project:company-a3`); writes the sheet's template with its size and projection method and the drawing's `standard` and `dimension_color`, replacing one of the id; no undo step |

The `drawing_templates` query (`project`: the project's folder) lists `templates`, each a template's data with its `library` (`builtin`, `user`, `project`) and its `choice` (`iso`, `user:<id>`, `project:<id>`), the built-in ones first, then the user's and the project's by name, `show_frame` and `show_title_block` in the data when false, `zones` when true; and `problems` (files that are no template).

The `drawing` query gives each sheet's `template` (`id`, `name`, `library`, `choice`, `show_frame`, `show_title_block`, `zones`; null for the simple block), the drawn sheet's `title_fields` (each `label` with its `text` as drawn; the simple block's TITLE, DRAWING NO. or BODY, DATE and DRAWN BY; empty without a title block), `frame` (its corners), `title_box` (the block's corners on the sheet) and `title_block_layout` (the block; the ISO template's for the simple block), and the drawing's `revisions` (`letter`, `description`, `date`, `author`) and `next_revision`. A template's sheet draws `frame`, `title-block` (its images, lines, labels, values and the projection symbol) and, once the drawing has a revision, `revision-table` (REV, DESCRIPTION, DATE, BY by default: its `rows` latest revisions above the block, the latest on top). The views' area is within the template's frame, above its block and the revision table's whole room (its `rows` and its header, 5 mm each), kept clear from the start so that the first revision overlaps no view placed in the area (the export's hole table keeps clear of it too). A table with `"place": "frame_top_right"` is drawn in the frame's upper right corner instead ([The revision table's place](../topics/the-revision-tables-place.md)). Exports (PDF, SVG, DXF, DWG) write them as drawn.

Refused: an unknown built-in template, a template that is not one (an id of other than letters, digits, `-` and `_`, no name, a block of no size, a field without a cell, an image that is none, a revision table of other than 1 to 50 rows, margins that leave no frame while the frame is drawn, or a title block that with the revision table's room does not fit in the frame of its own `size`), a sheet whose template does not fit it so (its size or orientation changed, or the template given), a revision without a description or with a letter the drawing has, saving the simple title block as a template, and a library other than `user` or `project`.

Classes: the revision commands and `edit_drawing_title_block` are the model's; `save_drawing_template`, `import_drawing_template` and `drawing_templates` read and write library folders (file IO). Templates and revisions are saved, undone, compared and copied with a component's drawings as the rest of a drawing.

## Templates without frame or title block

A template has two options, `show_frame` and `show_title_block`, both true when left out; the file leaves them out while they are true, so a template or design without them reads with both on. (The key `title_block` is the block's layout, so the options have names of their own.)

- `show_frame: false` leaves the `frame` group out; the margins still bound the views' area, and margins that leave no frame are not refused.
- `show_title_block: false` leaves out the `title-block` group, its fields (the `drawing` query's `title_fields` is empty) and the `revision-table`; the template's checks skip the block's size and whether the block with the revision table's room fits in the frame. The template keeps its `title_block` layout (still required; Blank's is an empty 180 x 36 mm block), which the title block editor starts from when the block is put back. The sheet's own title, drawing number, author and date stay in the design (the sheet's `title_block`) and show again with a template that has a block.
- The views' area without a block reaches down to the frame's bottom, and the views keep 4 mm off the frame's lines only where they are drawn, so a Blank sheet's views use the whole sheet within its margins (on A3, 10 to 410 by 10 to 287 mm).
- Exports (PDF, SVG, DXF, DWG) write the sheet as drawn: without the groups left out.

```json
{"cmd": "add_drawing", "size": "A3", "template": "blank"}
{"cmd": "edit_drawing_sheet", "drawing": "D1", "template": "blank"}
{"cmd": "edit_drawing_title_block", "drawing": "D1", "title_block": {"width": 180, "height": 36},
 "show_frame": true, "show_title_block": true}
```

## Images in the title block

A template's `title_block.images`: `[{"at": [x, y], "size": [w, h], "data": "<base64>"}]`, mm from the block's lower left corner, the file a PNG, JPEG or SVG image of 4 MB at most (known by its bytes: the PNG and JPEG signatures, an SVG's root element). The sheet's copy of the template keeps them, so a drawing carries its logo wherever its design goes. An image is drawn whole in its box, its proportions kept (a PNG's and a JPEG's pixels, an SVG's `viewBox`, else its `width` and `height`), in the box's middle, under the block's lines and texts. The `drawing` query's `title-block` group has it as `{"image": "<base64>", "format": "png", "at": [x, y], "size": [w, h]}` (the fitted box on the sheet).

The exports:

- SVG: an `<image>` with the file as a data URL.
- PDF: a PNG decoded (any colour type, bit depth and interlacing) as an image with its transparency as a soft mask, a JPEG as it is, each file once per document.
- An SVG image in PDF, DXF and DWG goes in as its paths, read with usvg (CSS, `use`, transforms and shapes resolved): in a PDF as vector paths fitted in its box as the sheet draws it, its fills and strokes in their colours (a gradient as its mean colour), opacities as transparency, strokes' widths, caps, joins and dashes, clip paths; in DXF and DWG as lines (curves flattened within 0.01 mm) on a layer per colour and line weight, `IMAGE_<colour index>_<weight>` (the nearest colour index of the colour on white paper, 7 for black), a fill as its path's closed outline, a stroke on the weight nearest its width. Masks and filters of an SVG image are not applied, and DXF and DWG draw its paths without its clip paths.
- An SVG image's text goes in as the outlines of its glyphs, filled and stroked as its paths: laid out by usvg in the first font of its `font-family` the computer has (the system's fonts, read once per run, and the bundled Droid Sans, embedded in the model as sketch text embeds it in the geometry), else in Droid Sans, which is also every generic family (`sans-serif`, `serif`, `monospace`, `cursive`, `fantasy`) and the font of text that names none, so that such text has the same outlines on every machine; a character the font lacks comes from another font of the computer that has it.
- A PNG or JPEG image in DXF and DWG (which hold no raster image), and an SVG file usvg cannot read in any of the three, is its outline.

The export's `warnings` say what is left out or drawn otherwise: `a DXF file holds no raster images: the title block's PNG and JPEG images are written as their outlines`; `an SVG image of the title block cannot be read: the PDF file has its outline`; for text in fonts the computer does not have `the title block's SVG images name fonts this computer does not have (Corporate Sans): the PDF file draws their text in Droid Sans` (each `font-family` list as the file names it, several with `; ` between); for characters no font of the computer has `the text of the title block's SVG images has characters no font on this computer has: the DWG file cannot draw them`; for pictures inside an SVG image `the pictures inside the title block's SVG images are left out of the DXF file`. Refused: an image of no box, one that is no image, larger than 4 MB or no base64.

## The title block edited on the sheet

The application's title block editor (app/COMMANDS.md, *The title block editor*) edits a sheet's block in place with `edit_drawing_title_block` ([its entry](../topics/sheets-and-title-blocks.md#edit_drawing_title_block)):

```json
{"cmd": "add_drawing", "size": {"width": 500, "height": 300}, "template": "iso"}
{"cmd": "edit_drawing_title_block", "drawing": "D1", "title_block": {"width": 180, "height": 36,
  "lines": [[0, 18, 180, 18], [0, 30, 50, 30]],
  "fields": [{"label": "STOCK", "text": "{material}", "at": [0, 30], "size": [50, 6], "height": 2.5}],
  "images": [{"at": [2, 2], "size": [30, 12], "data": "iVBORw0KGgo…"}]}}
```

## Import Template…: a template read from a file

`import_drawing_template` makes a sheet template from a file: a DWG or DXF drawing of a template's sheet, or a template file (`.f2t`) that holds such a drawing in a zip archive. The model reads the drawing, maps it into the template data and either answers it (`save` false) or saves it to the user's or the project's library, as `save_drawing_template` writes a sheet's template.

| Field | Meaning |
|---|---|
| `path` | the file read (64 MB at most) |
| `name` | the template's name; the file's name without its extension when left out |
| `library` | `user` or `project`; needed to save |
| `project` | the project's folder, when the design is in one |
| `save` | true (default): written to `library`; false: checked only, nothing written |

Result: `{id, template, notes, properties}` and, when saved, `path` and `choice` (`project:company-a3`). `id` is made from the name as `save_drawing_template` makes it, with `-2`, `-3`, … when a template file of that library or a built-in template has it already: an import never replaces a template. `template` is the template's data as `drawing_templates` lists it (with `choice` when saved); `add_drawing` and `edit_drawing_sheet` take it (without `choice`) as their `template`. `notes` say in words what the drawing has that the template does not keep and what was assumed; `properties` are the linked names the title block does not know, which show the component's property of that name. The command changes no design: no undo step.

What the drawing gives:

- **The sheet and the frame.** The outermost closed rectangle of the drawing's lines (a side closed when its lines leave at most a hundredth of it open, at least 1 mm). A second closed rectangle inside it, at least half its width and height, makes the outer one the sheet's edge and the inner one the frame (`margins`); else the rectangle is the frame and the sheet is the smallest named size that holds it with at most 60 mm to spare on a side, the frame in its middle (a note says so; a size of its own 10 mm larger all round when no named size does). A sheet within 1.5 mm of a named size (either way) takes its name, else it is a size of its own (10 mm to 10 m a side). No closed rectangle: the drawing is a title block alone, and the template draws no frame (`show_frame` false). Lengths are taken in the drawing's units, millimetres when it has none.
- **The title block.** The largest closed rectangle with the frame's lower right corner, at most 60 % of the frame's height and without a revision table's header in it; with none, the box of what lies in the frame's lower half. Neither: the template draws no title block, and a note says so. Its straight lines become `title_block.lines` (its outline is drawn anyway), in mm from its lower left corner, to a thousandth of a mm.
- **Fields.** Each text of the block belongs to the cell its lines close round it (a text on a line gets a cell round itself); a cell's texts make one field, read from the top down. A text in angle brackets, square brackets, braces or `%<…>%` is **linked**: a name the title block knows shows that value (title or part name: `{title}`; part number; drawing number, dwg no: `{number}`; description; material; mass or weight; drawn by, author, designer, created by: `{author}`; date; scale; sheet; size or format; rev or revision: `{revision}`; units; projection; name, design name or file name: `{name}`; drawing name: `{drawing}`), any other name the component's property of that name (`<Checked By>` → `{Checked By}`). A cell with such a known label alone (`SCALE`) is that label over its value; a label (known, or any text above a linked one) over linked texts is the field's `label`, the rest its `text`; any other text is **fixed**, kept as written. The value's letters (`height`) are the tallest of its texts.
- **The revision table.** A row with a `REV` (`REVISION`) text and a `DESCRIPTION` text beside it makes `revision_table`: its rows are the lines the drawing's table has above the block, one above another at most 15 mm apart, less its header (1 to 50; 4 when the table is not above the block, and a note says it becomes MitCad's own above the block). The drawing's own table is drawn by MitCad's: when upright lines cut its header row into four cells, `REV` in the first and `DESCRIPTION` in the second, the cells' texts become the table's `columns`' headings and their widths its widths (the description's left out: it takes the rest; A revision table in Edit Title Block); any other header gets MitCad's REV, DESCRIPTION, DATE and BY, and a note says so (Edit Title Block's Columns… changes them).
- **Projection and standard.** `FIRST ANGLE` or `THIRD ANGLE` written in the drawing sets `projection`, else third angle on an ANSI sheet and first angle on any other; `standard` is `asme` on an ANSI sheet, `iso` on any other.

Refused, in words, nothing written: a file that cannot be opened or read, one larger than 64 MB, a file that is no DWG or DXF drawing and holds none ("Export the template as a DWG or DXF drawing and import that file."), an archive whose files hold no such drawing (its title block in a form MitCad does not know), a damaged archive, a damaged DWG or DXF drawing, a binary DXF, a drawing with no lines, a sheet too small or too large, a frame and block that make no template fitting its sheet (the template's check), no name, and saving without a library or to a library other than `user` or `project`.

## Tests of templates and revisions
