# `add_drawing`

Adds a drawing to a component's Drawings folder with one sheet, or the sheets an export lays out (layout).

A command of [Drawings in the design](../topics/drawings-in-the-design.md). Run as `{"cmd": "add_drawing", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `annotations` | object |  |  | no | What the sheet works out by itself |
| `component` | string |  |  | no | The component (uid or name); the root's when left out |
| `decimals` | integer |  |  | no | The decimals of its dimensions and annotations without their own |
| `layout` | object |  |  | no | export_drawing's options and bodies: its sheets laid out as File > Export Drawing does (the root's drawings only) (model_reference {"section": "Drawings in the design"}) |
| `name` | string |  |  | no | Its name; default the next Drawing<n> |
| `orientation` | one of `landscape`, `portrait` |  |  | no | The sheet's orientation |
| `projection` | one of `third_angle`, `first_angle` |  |  | no | The projection method (ISO 5456-2) |
| `size` | one of `A4`, `A3`, `A2`, `A1`, `A0`, `ANSI_A`, `ANSI_B`, `ANSI_C`, `ANSI_D`, `ANSI_E` or object | mm |  | no | The sheet size: a named one, or {"width", "height"} in mm of the user's own (10 to 10 000 each way) |
| `standard` | one of `iso`, `asme` |  |  | no | The dimensioning standard: iso (ISO 129-1, values along their dimension lines) or asme (ASME Y14.5, values horizontal in a break of the line; inch values without a leading zero or the unit); the template's when left out (ANSI's asme), else iso |
| `template` | string or object or null |  |  | no | The sheet's template: a built-in one's id (iso, ansi, blank: no frame and no title block), a template's data as the drawing_templates query lists it, or "" or null for the simple title block |
| `text_height` | number | mm |  | no | The letters' height of its annotations without their own, mm |
| `title_block` | object |  |  | no | The title block's fields: left out, a field stays; "" clears it |
| `units` | string | mm |  | no | The sheet's length unit by its symbol (mm, in); "" for the design's |

## Example

```json
{
  "cmd": "add_drawing",
  "name": "Bracket",
  "projection": "first_angle",
  "size": "A3"
}
```

```json
{
  "cmd": "add_drawing",
  "size": {
    "height": 300,
    "width": 500
  },
  "template": "iso",
  "title_block": {
    "author": "MK",
    "title": "Bracket"
  }
}
```

## Result

drawing, name, warnings.

`drawing`, `name`, `component`, `sheets`, `warnings`; undo step `Add Drawing1`

as before

## In the reference

The `drawings` query lists the drawings: `drawing`, `name`, `component`, `component_name`, `exported`, `sheets` (`name`, `size`, `views`: their count). `exported` numbers the drawings `add_drawing` laid out from a `layout`, in the order they were made (1, 2, …; 0 for the others): File › Export Drawing offers the highest one first and writes it as it is. A drawing is never laid out again: what was made on it by hand stays.

## Also described in

- [Out-of-date views](../topics/out-of-date-views.md)
- [Shop drawings of the wooden parts](../topics/shop-drawings-of-the-wooden-parts.md)
- [Import Template…: a drawing template read from a file](../topics/import-template-a-drawing-template-read-from-a-file.md)
- [Hidden edges in isometric views](../topics/hidden-edges-in-isometric-views.md)
- [Drawings](../topics/drawings.md)
- [Drawings in the design](../topics/drawings-in-the-design.md)
- [Drawing defaults, sketches, patterns and turned views](../topics/drawing-defaults-sketches-patterns-and-turned-views.md)
- [Drawing templates of one's own: sizes, images and the title block](../topics/drawing-templates-of-ones-own-sizes-images-and-the-title-block.md)
- [Drawings: the dimensioning standard](../topics/drawings-the-dimensioning-standard.md)
