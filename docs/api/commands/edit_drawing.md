# `edit_drawing`

Renames a drawing and sets the defaults of its dimensions and annotations.

A command of [Drawings in the design](../topics/drawings-in-the-design.md). Run as `{"cmd": "edit_drawing", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing: its id (D1) or name |
| `alternate_units` | one of `fractional_inches`, `feet_inches`, `mm`, `cm`, `m`, `in`, `ft`, `null` | mm |  | no | Alternate Units: the length every linear, aligned, ordinate, radius and diameter dimension of the drawing without its own format.alternate_units writes again after its own (25.4 mm / 1 in); null: off |
| `center_dimension_text` | boolean |  |  | no | Center Dimension Text: while Snap to Grid is on, a linear dimension placed, dragged or re-attached on the grid keeps its text in the middle between its extension lines, the middle of its line on the grid |
| `center_pattern` | one of `continuous`, `dashed`, `chain`, `phantom`, `null` |  |  | no | The pattern of its center marks and centerlines added by hand without their own; null: long dash dotted (a small circle's cross continuous) |
| `center_reach` | number or null | mm |  | no | How much further every end of its center marks and centerlines added by hand reaches, paper mm, -100 to 100, added to each one's own; null: 0; null sets it back to its default |
| `decimal_separator` | one of `point`, `comma` |  |  | no | Decimal Separator: the numbers the drawing writes (dimensions, tolerances, computed table cells, filled values) with a point (12.5) or a comma (12,5) |
| `decimals` | integer or null |  |  | no | The decimals of its dimensions and annotations without their own; null sets it back to its default |
| `dimension_color` | one of `red`, `yellow`, `green`, `cyan`, `blue`, `magenta`, `gray`, `null` |  |  | no | New Dimension Color: the color a dimension (linear, angle, radius, diameter, ordinate) added from now on without its own takes; dimensions there keep theirs, other annotations stay Auto; null: none, new dimensions are Auto |
| `drag_box` | boolean |  |  | no | Show Dimension Drag Box: a dimension dragged in the app shows its whole box as well as itself |
| `extension_gap` | number or null | mm |  | no | Extension Line Gap: how far every extension line of its dimensions, edge extensions and datum labels stands off what it starts from (past the tip of a center mark's arm it runs along), paper mm, 0 to 10; null: 1; null sets it back to its default |
| `extra_thick_width` | number or null | mm |  | no | Custom Line Widths' Extra Thick Line Width, paper mm, 0.05 to 2; null: 0.7; null sets it back to its default |
| `fraction_precision` | one of `2`, `4`, `8`, `16`, `32`, `64`, `null` |  |  | no | Fraction Precision: the denominator its fractions are rounded to (1/2 to 1/64 inch); null: 64 |
| `grid` | number or null | mm |  | no | Its grid's step, paper mm, 0.1 to 100; null: 5; null sets it back to its default |
| `label_height` | number or null | mm |  | no | View Label Height: the letters' height of every view's label (SECTION A-A, DETAIL B) and of its section lines' and detail circles' letters, paper mm, 1.8 to 20; null: 5; null sets it back to its default |
| `length_display` | one of `decimal`, `fractional_inches`, `feet_inches` |  |  | no | Length Display: the lengths its dimensions, hole callouts and tables write on its inch and foot sheets, as decimals (the default), fractional inches (122 1/2") or feet and fractional inches (10' 2 1/2"); metric sheets stay decimal |
| `letter_gap` | number or null | mm |  | no | How far its sections' letters stand behind their arrows on the cutting line, paper mm, 0 to 100; null: 1.5; null sets it back to its default |
| `line_widths` | one of `iso_128`, `asme_y14_2`, `custom` | mm |  | no | Line Widths: the widths of every narrow, wide and extra wide line of the drawing (views, annotations, sheet, print and every export): iso_128 0.18/0.35/0.7 mm (the default), asme_y14_2 0.3/0.6/1.2 mm (ASME Y14.2 gives the thin 0.3 and thick 0.6 mm; it has no extra-thick width, so 1.2 mm is MitCad's own, twice the thick line), custom its thin_width, thick_width and extra_thick_width; hatching and the frame keep theirs; Standard does not change it |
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

`drawing`; undo step `Rename Drawing1` (a name alone) or `Edit Drawing1`

## Refusals and errors

- On a cut sheet ([Cut sheets](../topics/cut-sheets.md)) the generic commands work on its parts as on views: `edit_drawing_view` with `place`, `move` or `rotation` (any other field is refused), `delete_drawing_view`, `edit_drawing` (its name) and `delete_drawing`; `add_drawing_view` is refused.

## In the reference

On a cut sheet ([Cut sheets](../topics/cut-sheets.md)) the generic commands work on its parts as on views: `edit_drawing_view` with `place`, `move` or `rotation` (any other field is refused), `delete_drawing_view`, `edit_drawing` (its name) and `delete_drawing`; `add_drawing_view` is refused. `export_drawing` with the cut sheet as `drawing` writes it as `export_cut_sheet` does, without labels.

## Also described in

- [Drawings in the design](../topics/drawings-in-the-design.md)
- [Drawing settings](../topics/drawing-settings.md)
- [Drawing settings › The dimensioning standard](../topics/drawing-settings.md#the-dimensioning-standard)
- [Drawing settings › Labels and letters of views](../topics/drawing-settings.md#labels-and-letters-of-views)
- [Lines of a view › Pens](../topics/lines-of-a-view.md#pens)
- [Snap to Grid](../topics/snap-to-grid.md)
- [Snap to Grid › Labels and letters moved](../topics/snap-to-grid.md#labels-and-letters-moved)
- [Annotations on drawing views › Dimensions › Linear and ordinate dimensions](../topics/annotations-on-drawing-views.md#linear-and-ordinate-dimensions)
- [Annotations on drawing views › Dimensions › A dimension's value](../topics/annotations-on-drawing-views.md#a-dimensions-value)
- [Weld symbols on drawing views](../topics/weld-symbols-on-drawing-views.md)
- [Drawing settings that annotations follow](../topics/drawing-settings-that-annotations-follow.md)
- [Centered dimension text on the grid](../topics/centered-dimension-text-on-the-grid.md)
- [Cut sheets › Cut sheet parts](../topics/cut-sheets.md#cut-sheet-parts)
- [2D drafting › Snaps and tracking › `drafting_snap`](../topics/2d-drafting.md#drafting_snap)
