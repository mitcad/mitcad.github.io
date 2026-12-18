# `add_drawing_sheet`

Adds a sheet with the last sheet's setup, without its views and notes.

A command of [Drawings in the design](../topics/drawings-in-the-design.md). Run as `{"cmd": "add_drawing_sheet", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing: its id (D1) or name |
| `annotations` | object |  |  | no | What the sheet works out by itself |
| `name` | string |  |  | no | Its name; default the next Sheet<n> |
| `orientation` | one of `landscape`, `portrait` |  |  | no | The sheet's orientation |
| `projection` | one of `third_angle`, `first_angle` |  |  | no | The projection method (ISO 5456-2) |
| `sheet` | integer |  |  | no | Where it goes, from 0; the end when left out |
| `size` | one of `A4`, `A3`, `A2`, `A1`, `A0`, `ANSI_A`, `ANSI_B`, `ANSI_C`, `ANSI_D`, `ANSI_E` or object | mm |  | no | The sheet size: a named one, or {"width", "height"} in mm of the user's own (10 to 10 000 each way) |
| `template` | string or object or null |  |  | no | The sheet's template: a built-in one's id (iso, ansi, blank: no frame and no title block), a template's data as the drawing_templates query lists it, or "" or null for the simple title block |
| `title_block` | object |  |  | no | The title block's fields: left out, a field stays; "" clears it |
| `units` | string | mm |  | no | The sheet's length unit by its symbol (mm, in); "" for the design's |

## Example

```json
{
  "cmd": "add_drawing_sheet",
  "drawing": "D1",
  "size": "A2"
}
```

## Result

drawing, sheet (its index).

`sheet`; undo step `Add Sheet2 to Drawing1`

as before

## Also described in

- [Title block fields: align, label height, template properties](../topics/title-block-fields-align-label-height-template-properties.md)
- [Drawing templates of one's own: sizes, images and the title block](../topics/drawing-templates-of-ones-own-sizes-images-and-the-title-block.md)
