# `edit_drawing_sheet`

Changes a sheet's setup; what is given changes.

A command of [Title block fields: align, label height, template properties](../topics/title-block-fields-align-label-height-template-properties.md). Run as `{"cmd": "edit_drawing_sheet", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing: its id (D1) or name |
| `annotations` | object |  |  | no | What the sheet works out by itself |
| `name` | string |  |  | no | Its new name |
| `orientation` | one of `landscape`, `portrait` |  |  | no | The sheet's orientation |
| `projection` | one of `third_angle`, `first_angle` |  |  | no | The projection method (ISO 5456-2) |
| `sheet` | integer |  |  | no | The sheet, from 0; the first when left out |
| `size` | one of `A4`, `A3`, `A2`, `A1`, `A0`, `ANSI_A`, `ANSI_B`, `ANSI_C`, `ANSI_D`, `ANSI_E` or object | mm |  | no | The sheet size: a named one, or {"width", "height"} in mm of the user's own (10 to 10 000 each way) |
| `template` | string or object or null |  |  | no | The sheet's template: a built-in one's id (iso, ansi, blank: no frame and no title block), a template's data as the drawing_templates query lists it, or "" or null for the simple title block |
| `title_block` | object |  |  | no | The title block's fields: left out, a field stays; "" clears it |
| `units` | string | mm |  | no | The sheet's length unit by its symbol (mm, in); "" for the design's |

## Example

```json
{
  "cmd": "edit_drawing_sheet",
  "drawing": "D1",
  "orientation": "portrait",
  "sheet": 0,
  "title_block": {
    "number": "100-01"
  }
}
```

## Result

drawing, sheet.

as before

undo step `Edit Sheet1 of Drawing1`

as before

## Refusals and errors

- `edit_drawing_sheet`'s (and `add_drawing_sheet`'s) `title_block` takes `properties`: each name given is set, an empty value clears it, the names not given are kept; a name refused as above is refused.

## In the reference

A sheet's values: the sheet's `title_block` has `properties`, an object of names and values (left out while empty). `edit_drawing_sheet`'s (and `add_drawing_sheet`'s) `title_block` takes `properties`: each name given is set, an empty value clears it, the names not given are kept; a name refused as above is refused. A new sheet starts with the last sheet's values, as with its title.

```json
{"cmd": "edit_drawing_title_block", "drawing": "D1", "title_block": {"width": 180, "height": 36,
  "fields": [{"label": "CHECKED BY", "text": "{Checked By}", "at": [0, 30], "size": [50, 6],
              "align": "center", "label_height": 1.8}]},
 "properties": [{"name": "Checked By", "default": "QA"}]}
{"cmd": "edit_drawing_sheet", "drawing": "D1", "title_block": {"properties": {"Checked By": "JD"}}}
```

**Projected once, inside the command**. A view added or edited is projected at the scale it keeps inside its command: `add_drawing_view`, `edit_drawing_view` (all but a move or a label's move) and `edit_drawing_sheet` (when its projection method turns views) work their sheet out before they keep it, so the `drawing` query after them takes every view from the cache, and the work is the command's job in the application (its progress after 400 ms, its Cancel). A base view's scale that fits the sheet (`"fit"`, left out, or `"parent"` on a base view) comes from the boxes of its bodies seen along it, not from a projection: the view is projected once, at that scale (only a kernel without bodies' boxes projects it first to measure it). For tests the job's delay (the application's `MITCAD_TEST_RECOMPUTE_DELAY_MS=add_drawing_view=3000`) holds each projection that long, ending early on a cancel.

## Also described in

- [Import Template…: a drawing template read from a file](../topics/import-template-a-drawing-template-read-from-a-file.md)
- [Title block fields: align, label height, template properties](../topics/title-block-fields-align-label-height-template-properties.md)
- [Drawings in the design](../topics/drawings-in-the-design.md)
- [Drawing templates of one's own: sizes, images and the title block](../topics/drawing-templates-of-ones-own-sizes-images-and-the-title-block.md)
