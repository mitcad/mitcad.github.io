# `edit_drawing_title_block`

Sets a sheet's title block as the title block editor leaves it: its size, lines, fields and images, kept in the sheet's copy of its template, whether the template draws its frame and its title block, and its revision table.

A command of [Title block fields: align, label height, template properties](../topics/title-block-fields-align-label-height-template-properties.md). Run as `{"cmd": "edit_drawing_title_block", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing: its id (D1) or name |
| `title_block` | object | mm |  | yes | The title block in the frame's lower right corner, mm from its lower left corner (model_reference {"section": "Drawing templates of one's own: sizes, images and the title block"}) |
| `properties` | array of object |  |  | no | The template's own properties, replacing its list; as they are when left out. Each is filled in per sheet (title_block.properties of add_drawing_sheet and edit_drawing_sheet) and shown by a field's {Name}; a name is not one a field fills in by itself (title, author, …), has no brace and is not taken twice |
| `revision_table` | object or null | mm |  | no | The template's revision table above the title block, drawn once the drawing has a revision; null removes it, as it is when left out. Its rows and its header (5 mm each) must fit in the frame above the block |
| `sheet` | integer |  |  | no | The sheet, from 0 (default 0) |
| `show_frame` | boolean |  |  | no | Whether the sheet's template draws its frame; as it is when left out |
| `show_title_block` | boolean |  |  | no | Whether the sheet's template draws its title block, its fields and the revision table; as it is when left out. A sheet without a title block is refused unless this is true |

## Example

```json
{
  "cmd": "edit_drawing_title_block",
  "drawing": "D1",
  "title_block": {
    "height": 40,
    "lines": [
      [
        0,
        20,
        180,
        20
      ],
      [
        90,
        0,
        90,
        20
      ]
    ],
    "width": 180
  }
}
```

## Result

as before

`drawing`, `sheet`; undo step `Edit title block of Sheet1 of Drawing1`; nothing changed is no undo step

## Refusals and errors

- `edit_drawing_title_block` sets the options when given; a sheet whose template has no title block is refused unless the command puts the block back (`Sheet1 of Drawing1 has no title block: its template Blank leaves it out (show_title_block true puts it back)`).

## In the reference

```json
{"cmd": "edit_drawing_title_block", "drawing": "D1", "title_block": {"width": 180, "height": 36,
  "fields": [{"label": "CHECKED BY", "text": "{Checked By}", "at": [0, 30], "size": [50, 6],
              "align": "center", "label_height": 1.8}]},
 "properties": [{"name": "Checked By", "default": "QA"}]}
{"cmd": "edit_drawing_sheet", "drawing": "D1", "title_block": {"properties": {"Checked By": "JD"}}}
```

```json
{"cmd": "add_drawing", "size": {"width": 500, "height": 300}, "template": "iso"}
{"cmd": "edit_drawing_title_block", "drawing": "D1", "title_block": {"width": 180, "height": 36,
  "lines": [[0, 18, 180, 18], [0, 30, 50, 30]],
  "fields": [{"label": "STOCK", "text": "{material}", "at": [0, 30], "size": [50, 6], "height": 2.5}],
  "images": [{"at": [2, 2], "size": [30, 12], "data": "iVBORw0KGgo…"}]}}
```

Classes: `edit_drawing_title_block` is the model's.

- `edit_drawing_title_block` sets the options when given; a sheet whose template has no title block is refused unless the command puts the block back (`Sheet1 of Drawing1 has no title block: its template Blank leaves it out (show_title_block true puts it back)`).

```json
{"cmd": "add_drawing", "size": "A3", "template": "blank"}
{"cmd": "edit_drawing_sheet", "drawing": "D1", "template": "blank"}
{"cmd": "edit_drawing_title_block", "drawing": "D1", "title_block": {"width": 180, "height": 36},
 "show_frame": true, "show_title_block": true}
```

## Also described in

- [A revision table in Edit Title Block](../topics/a-revision-table-in-edit-title-block.md)
- [Title block fields: align, label height, template properties](../topics/title-block-fields-align-label-height-template-properties.md)
- [Drawing templates of one's own: sizes, images and the title block](../topics/drawing-templates-of-ones-own-sizes-images-and-the-title-block.md)
- [Parameters in drawings' texts](../topics/parameters-in-drawings-texts.md)
- [Hidden views and annotations, and the sheets' contents](../topics/hidden-views-and-annotations-and-the-sheets-contents.md)
