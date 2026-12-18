# `edit_drawing`

Renames a drawing and sets the defaults of its dimensions and annotations.

A command of [Drawings in the design](../topics/drawings-in-the-design.md). Run as `{"cmd": "edit_drawing", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing: its id (D1) or name |
| `center_pattern` | one of `continuous`, `dashed`, `chain`, `phantom`, `null` |  |  | no | The pattern of its center marks and centerlines added by hand without their own; null: long dash dotted (a small circle's cross continuous) |
| `center_reach` | number or null | mm |  | no | How much further every end of its center marks and centerlines added by hand reaches, paper mm, -100 to 100, added to each one's own; null: 0; null sets it back to its default |
| `decimal_separator` | one of `point`, `comma` |  |  | no | Decimal Separator: the numbers the drawing writes (dimensions, tolerances, computed table cells, filled values) with a point (12.5) or a comma (12,5) |
| `decimals` | integer or null |  |  | no | The decimals of its dimensions and annotations without their own; null sets it back to its default |
| `drag_box` | boolean |  |  | no | Show Dimension Drag Box: a dimension dragged in the app shows its whole box as well as itself |
| `extension_gap` | number or null | mm |  | no | Extension Line Gap: how far every extension line of its dimensions, edge extensions and datum labels stands off what it starts from (past the tip of a center mark's arm it runs along), paper mm, 0 to 10; null: 1; null sets it back to its default |
| `extra_thick_width` | number or null | mm |  | no | Custom Line Widths' Extra Thick Line Width, paper mm, 0.05 to 2; null: 0.7; null sets it back to its default |
| `fraction_precision` | one of `2`, `4`, `8`, `16`, `32`, `64`, `null` |  |  | no | Fraction Precision: the denominator its fractions are rounded to (1/2 to 1/64 inch); null: 64 |
| `grid` | number or null | mm |  | no | Its grid's step, paper mm, 0.1 to 100; null: 5; null sets it back to its default |
| `label_height` | number or null | mm |  | no | View Label Height: the letters' height of every view's label (SECTION A-A, DETAIL B) and of its section lines' and detail circles' letters, paper mm, 1.8 to 20; null: 5; null sets it back to its default |
| `length_display` | one of `decimal`, `fractional_inches`, `feet_inches` |  |  | no | Length Display: the lengths its dimensions, hole callouts and tables write on its inch and foot sheets, as decimals (the default), fractional inches (122 1/2") or feet and fractional inches (10' 2 1/2"); metric sheets stay decimal |
| `letter_gap` | number or null | mm |  | no | How far its sections' letters stand behind their arrows on the cutting line, paper mm, 0 to 100; null: 1.5; null sets it back to its default |
| `line_widths` | one of `iso_128`, `asme_y14_2`, `custom` | mm |  | no | Line Widths: the widths of every narrow, wide and extra wide line of the drawing (views, annotations, sheet, print and every export): iso_128 0.18/0.35/0.7 mm (the default), asme_y14_2 0.3/0.6/1.2 mm, custom its thin_width, thick_width and extra_thick_width; hatching and the frame keep theirs; Standard does not change it |
| `name` | string |  |  | no | Its new name |
| `paper_units` | string or null | mm |  | no | Paper Units: the length unit (mm, cm, m, in, ft, um, mil) the application shows and takes its Drawing settings' paper lengths in on every sheet; they stay stored in paper mm and nothing drawn, printed or exported changes; null: the shown sheet's Units; null sets it back to its default |
| `sections_along_line` | boolean |  |  | no | New section views cut only along their line (bounded) unless the command says otherwise |
| `snap_grid` | boolean |  |  | no | Snap to Grid: views placed or dragged snap their place to the sheet's grid, annotations on a view to their view's grid (drawing_snap tells where) |
| `standard` | one of `iso`, `asme` |  |  | no | The dimensioning standard: iso (ISO 129-1, values along their dimension lines) or asme (ASME Y14.5, values horizontal in a break of the line; inch values without a leading zero or the unit); every dimension of the drawing follows |
| `text_height` | number or null | mm |  | no | The letters' height of its annotations without their own, mm; null sets it back to its default |
| `thick_width` | number or null | mm |  | no | Custom Line Widths' Thick Line Width, paper mm, 0.05 to 2; null: 0.35; null sets it back to its default |
| `thin_width` | number or null | mm |  | no | Custom Line Widths' Thin Line Width, paper mm, 0.05 to 2; null: 0.18; null sets it back to its default |

## Example

```json
{
  "cmd": "edit_drawing",
  "decimals": 1,
  "drawing": "D1",
  "name": "Bracket"
}
```

```json
{
  "cmd": "edit_drawing",
  "drawing": "D1",
  "standard": "asme"
}
```

## Result

drawing.

undo step `Rename Drawing1`

## Also described in

- [A thread's lines and Edit Line's pens; a drawing's Line Widths](../topics/a-threads-lines-and-edit-lines-pens-a-drawings-line-widths.md)
- [Fractional inches, alternate units and architectural scales on drawings](../topics/fractional-inches-alternate-units-and-architectural-scales-on-drawings.md)
- [Drawing center line ends, section letters and Drawing settings](../topics/drawing-center-line-ends-section-letters-and-drawing-settings.md)
- [Edge break symbols on drawing views](../topics/edge-break-symbols-on-drawing-views.md)
- [A drawing's Decimal Separator](../topics/a-drawings-decimal-separator.md)
- [Snap to Grid on a drawing's sheets](../topics/snap-to-grid-on-a-drawings-sheets.md)
- [A drawing's View Label Height](../topics/a-drawings-view-label-height.md)
- [Extension Line Gap and extension lines from a marked center](../topics/extension-line-gap-and-extension-lines-from-a-marked-center.md)
- [A drawing's Paper Units](../topics/a-drawings-paper-units.md)
- [Drawing defaults, sketches, patterns and turned views](../topics/drawing-defaults-sketches-patterns-and-turned-views.md)
- [Cut sheets](../topics/cut-sheets.md)
- [Drawings: the dimensioning standard](../topics/drawings-the-dimensioning-standard.md)
- [Weld symbols on drawing views](../topics/weld-symbols-on-drawing-views.md)
