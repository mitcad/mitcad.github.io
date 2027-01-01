# `add_drawing`

Adds a drawing to a component's Drawings folder with one sheet, or the sheets an export lays out (layout).

A command of [Drawings in the design](../topics/drawings-in-the-design.md). Run as `{"cmd": "add_drawing", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `annotations` | object |  |  | no | What the sheet works out by itself |
| `component` | string |  |  | no | The component (uid or name); the root's when left out |
| `decimals` | integer |  |  | no | The decimals of its dimensions and annotations without their own |
| `dimension_color` | one of `red`, `yellow`, `green`, `cyan`, `blue`, `magenta`, `gray`, `null` |  |  | no | New Dimension Color: the color of dimensions added without their own; the template's when left out, null for none |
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

`drawing`, `name`, `component`, `sheets` (how many), `warnings`; undo step `Add Drawing1`

## In the reference

`exported` numbers the drawings `add_drawing` laid out from a `layout`, in the order they were made (1, 2, …; 0 for the others): File › Export Drawing offers the highest one first and writes it as it is. A drawing is never laid out again: what was made on it by hand stays.

## Also described in

- [Drawings in the design](../topics/drawings-in-the-design.md)
- [Drawings in the design › A sheet's setup](../topics/drawings-in-the-design.md#a-sheets-setup)
- [Drawing settings](../topics/drawing-settings.md)
- [Drawing settings › The dimensioning standard](../topics/drawing-settings.md#the-dimensioning-standard)
- [Sheets › Sheet sizes](../topics/sheets.md#sheet-sizes)
- [Drawing templates and revisions › The component a sheet shows](../topics/drawing-templates-and-revisions.md#the-component-a-sheet-shows)
- [Drawing templates and revisions › Templates without frame or title block](../topics/drawing-templates-and-revisions.md#templates-without-frame-or-title-block)
- [Drawing templates and revisions › The title block edited on the sheet](../topics/drawing-templates-and-revisions.md#the-title-block-edited-on-the-sheet)
- [Drawing templates and revisions › Import Template…: a template read from a file](../topics/drawing-templates-and-revisions.md#import-template-a-template-read-from-a-file)
- [Drawing templates and revisions › Tests of templates and revisions](../topics/drawing-templates-and-revisions.md#tests-of-templates-and-revisions)
- [Shop drawings](../topics/shop-drawings.md)
- [Views › Out-of-date views](../topics/views.md#out-of-date-views)
- [Lines of a view › Hidden edges in isometric views](../topics/lines-of-a-view.md#hidden-edges-in-isometric-views)
- [Exporting drawings](../topics/exporting-drawings.md)
- [The scale that fits the sheet](../topics/the-scale-that-fits-the-sheet.md)
- [Sheets and title blocks › `edit_drawing_sheet`](../topics/sheets-and-title-blocks.md#edit_drawing_sheet)
- [Text styles and custom tables on drawings](../topics/text-styles-and-custom-tables-on-drawings.md)
- [Table formats kept in the sheet template](../topics/table-formats-kept-in-the-sheet-template.md)
- [2D drafting › Plotting › `drafting_page_setup`](../topics/2d-drafting.md#drafting_page_setup)
