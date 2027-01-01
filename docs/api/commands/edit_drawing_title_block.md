# `edit_drawing_title_block`

Sets a sheet's title block as the title block editor leaves it: its size, lines, fields and images, kept in the sheet's copy of its template, whether the template draws its frame and its title block, and its revision table.

A command of [Sheets and title blocks › `edit_drawing_title_block`](../topics/sheets-and-title-blocks.md#edit_drawing_title_block). Run as `{"cmd": "edit_drawing_title_block", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing: its id (D1) or name |
| `title_block` | object | mm |  | yes | The title block in the frame's lower right corner, mm from its lower left corner (model_reference {"section": "The title block edited on the sheet"}) |
| `properties` | array of object |  |  | no | The template's own properties, replacing its list; as they are when left out. Each is filled in per sheet (title_block.properties of add_drawing_sheet and edit_drawing_sheet) and shown by a field's {Name}; a name is not one a field fills in by itself (title, author, …), has no brace and is not taken twice |
| `revision_table` | object or null | mm |  | no | The template's revision table, drawn once the drawing has a revision; null removes it, as it is when left out. Its rows and its header (5 mm each) must fit in the frame above the block, or in the frame's upper right corner without overlapping what the block draws |
| `sheet` | integer |  |  | no | The sheet, from 0 (default 0) |
| `show_frame` | boolean |  |  | no | Whether the sheet's template draws its frame; as it is when left out |
| `show_title_block` | boolean |  |  | no | Whether the sheet's template draws its title block, its fields and the revision table; as it is when left out. A sheet without a title block is refused unless this is true |
| `table_formats` | object | mm |  | no | The template's tables' formats by kind, replacing them ({} for none); as they are when left out. Each is a table's settings as the drawing query lists them, without place, with height (its letters', mm). A new table of that kind on the sheet starts with it |
| `zones` | boolean |  |  | no | Whether the sheet's template marks its frame with zones, letters and numbers along the edges that name the fields of the sheet (ISO 5457 on A sizes and custom sizes, ASME Y14.1 on ANSI sizes); none without the frame; as it is when left out |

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

`drawing`, `sheet`; undo step `Edit title block of Sheet1 of Drawing1`; nothing changed is no undo step

## In the reference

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

## Also described in

- [Parameters and properties in drawings › Parameters in drawings' texts](../topics/parameters-and-properties-in-drawings.md#parameters-in-drawings-texts)
- [Drawing templates and revisions › The component a sheet shows](../topics/drawing-templates-and-revisions.md#the-component-a-sheet-shows)
- [Drawing templates and revisions › Templates without frame or title block](../topics/drawing-templates-and-revisions.md#templates-without-frame-or-title-block)
- [Drawing templates and revisions › The title block edited on the sheet](../topics/drawing-templates-and-revisions.md#the-title-block-edited-on-the-sheet)
- [Drawing templates and revisions › Tests of templates and revisions](../topics/drawing-templates-and-revisions.md#tests-of-templates-and-revisions)
- [Views › Hidden views](../topics/views.md#hidden-views)
- [Title block lines' Width and Pattern](../topics/title-block-lines-width-and-pattern.md)
- [A sheet's zones](../topics/a-sheets-zones.md)
- [Drawing annotations' commands and queries › `drawing`](../topics/drawing-annotations-commands-and-queries.md#drawing)
- [Sheets and title blocks › `edit_drawing_title_block`](../topics/sheets-and-title-blocks.md#edit_drawing_title_block)
- [Text styles and custom tables on drawings](../topics/text-styles-and-custom-tables-on-drawings.md)
- [Table formats kept in the sheet template](../topics/table-formats-kept-in-the-sheet-template.md)
- [The revision table's place](../topics/the-revision-tables-place.md)
