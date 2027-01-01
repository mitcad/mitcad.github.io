# Drawing settings

`edit_drawing` sets the drawing's settings (Drawing settings in the application; `add_drawing` takes `decimals`, `text_height`, `standard` and `dimension_color`). They are kept in the drawing's `defaults` in the file, each left out while unset, so that a drawing without them draws as their defaults say; the `drawing` query gives each under its name (null while unset, where a default is named). Every change is one undo step (`Edit Drawing1`).

| Setting | Values | What |
|---|---|---|
| `decimals` | 0 to 6; `null` none | the decimals of every dimension without its own `format.decimals` (that one wins; clearing it takes the drawing's again), and of the retrieved sketch dimensions; without either, as many as a value needs, up to three |
| `text_height` | paper mm, more than 0 and at most 100; `null` none | the letters' height of every annotation without its own `height` (dimensions, leaders, datum labels, frames, finish symbols, balloons, tables, whose cells and rows grow with them; text notes and texts); without either 3.5 mm |
| `standard` | `iso` (the default), `asme` | the dimensioning standard ([below](../topics/drawing-settings.md#the-dimensioning-standard)) |
| `center_pattern` | `continuous`, `dashed`, `chain`, `phantom`; `null` | the pattern of the centre marks and centrelines added by hand whose own is Auto; `null`: long dash dotted ([Centre marks' and centrelines' ends](../topics/lines-arcs-texts-and-centre-patterns.md#centre-marks-and-centrelines-ends-and-pattern)) |
| `center_reach` | paper mm, -100 to 100; `null`: 0 | added to every end of those centre marks and centrelines |
| `letter_gap` | paper mm, 0 to 100; `null`: 1.5 | how far a section's letters stand behind their arrows ([Labels and letters of views](../topics/drawing-settings.md#labels-and-letters-of-views)) |
| `sections_along_line` | bool | new section views are made with `bounded` true when `add_drawing_view` leaves `bounded` out ([Section views](../topics/section-views.md)) |
| `drag_box` | bool | Show Dimension Drag Box, read by the application: a dimension dragged shows its whole box as well as itself |
| `extension_gap` | paper mm, 0 to 10; `null`: 1 | Extension Line Gap (*Extension Line Gap* in drawing-annotations.md); outside the range refused (`an extension line's gap is 0 to 10 mm`) |
| `decimal_separator` | `point` (the default), `comma` | Decimal Separator ([below](../topics/drawing-settings.md#the-decimal-separator)) |
| `grid`, `snap_grid` | paper mm, 0.1 to 100 (`null`: 5); bool | the sheet's grid and Snap to Grid ([Snap to Grid](../topics/snap-to-grid.md)) |
| `label_height` | paper mm, 1.8 to 20; `null`: 5 | View Label Height ([Labels and letters of views](../topics/drawing-settings.md#labels-and-letters-of-views)) |
| `paper_units` | a length unit; `null` or `""` none | Paper Units ([below](../topics/drawing-settings.md#paper-units)) |
| `line_widths` | `iso_128` (0.18, 0.35, 0.7 mm; the default), `asme_y14_2` (ASME Y14.2's thin 0.3 and thick 0.6 mm; the standard has no extra-thick width, so MitCad's own 1.2 mm, twice the thick line), `custom` with `thin_width`, `thick_width`, `extra_thick_width` (paper mm, 0.05 to 2, refused in words outside; `null` ISO 128's; kept while another set is chosen) | Line Widths: the widths of every narrow, wide and extra wide line of the drawing; hatching (0.13) and the frame (0.5) keep theirs, and `standard` does not change them. The `drawing` query answers `line_widths`, the three Custom widths and `widths` (the three it draws with). What follows them: *Line Widths* in drawing-annotations.md |
| `length_display`, `fraction_precision` | `decimal` (the default), `fractional_inches`, `feet_inches`; 2, 4, 8, 16, 32 or 64 (`null` and left out: 64; another refused: `a fraction precision is 1/2, 1/4, 1/8, 1/16, 1/32 or 1/64 inch`) | Length Display and Fraction Precision: how every sheet whose units are `in` or `ft` writes lengths (a metric sheet stays decimal); the `drawing` query answers both (`fraction_precision` always a number). What follows them: *Fractional inches* in drawing-annotations.md |
| `alternate_units` | `fractional_inches`, `feet_inches`, `mm`, `cm`, `m`, `in`, `ft`; `null`: off (the default) | Alternate Units: the length of every dimension (linear, aligned, ordinate, radius, diameter, those retrieved from sketches too) written a second time in this unit, `25.4 mm / 1 in`, a fraction at the drawing's Fraction Precision; a dimension's own `format.alternate_units` wins, `off` for none. Not for angles, a Replace Value text, Limits or a thread's designation. How it is written: *A dimension's value* in [drawing-annotations.md](../topics/annotations-on-drawing-views.md#a-dimensions-value) |
| `dimension_color` | `red`, `yellow`, `green`, `cyan`, `blue`, `magenta`, `gray`; `null` none | New Dimension Color: the `color` a dimension (`linear`, `angle`, `radius`, `diameter`, `ordinate`) added without its own is stored with; dimensions there keep theirs, and every other annotation, a hole callout too, stays Auto. `null`: new dimensions are Auto. *New dimensions' colour* in [drawing-annotations.md](../topics/annotations-on-drawing-views.md#colours-letters-and-hidden-annotations) |

```json
{"cmd": "edit_drawing", "drawing": "D1", "decimals": 1, "text_height": 2.5}
{"cmd": "edit_drawing", "drawing": "D1", "decimal_separator": "comma"}
{"cmd": "edit_drawing", "drawing": "D1", "paper_units": "in"}
{"cmd": "edit_drawing", "drawing": "D1", "paper_units": null}
{"cmd": "edit_drawing", "drawing": "D1", "dimension_color": "blue"}
{"cmd": "edit_drawing", "drawing": "D1", "alternate_units": "in"}
```

A value out of its range or not one of its values is refused in words. `add_drawing_annotation` and `edit_drawing_annotation` take `height` for every annotation (`null`: the drawing's again). File: the drawing's `defaults` (`decimals`, `text_height`, `standard`, …) and an annotation's `height`, each left out when none.

## The dimensioning standard

A drawing's dimensions are written to ISO 129-1 (`iso`, the default) or ASME Y14.5 (`asme`); the model's 3D annotations keep ISO 129-1. `add_drawing` takes `standard`; left out, the template's (the built-in ANSI template's is `asme`, ISO's `iso`; [Drawing templates and revisions](../topics/drawing-templates-and-revisions.md)), else `iso`. `edit_drawing` takes `standard`: every dimension of the drawing follows. The `drawing` query gives `standard`; the file the drawing's `defaults.standard`, left out for `iso`, so a file without it opens as ISO. A template's optional `standard` is what a drawing made with it starts with, as its `projection`; `save_drawing_template` keeps the drawing's.

- **ASME layout.** Linear, aligned, angular and ordinate values (their tolerances with them) are written horizontal, reading from the bottom of the sheet: a linear's or an aligned one's in a break of its dimension line, an angle's in a break of its arc, centred there; an ordinate's beyond its line's end. A value that does not fit between the feet (its box and the text gap on each side) goes beyond the line's end, past an arrow, the line run on to it (a short upright one on an elbow; one that fits with no room for the arrows beside it keeps its place and has the arrows outside); an angle's outside the arc. The text offset keeps its meaning: along the line (the way ISO's text reads) and across it; the break follows the text while it sits on the line, and a text moved past an end has the line run on to it. Placing and dragging (`placed_at`, `moved`) are as under ISO, except that a value drawn past the line's end starts its drag from there. Radius, diameter of a circle seen end on and leader texts stay horizontal on a shoulder. The same layout serves the drawing editor and every export (PDF, SVG, DXF, DWG), and the retrieved sketch dimensions and the export's automatic overall dimensions of a kept drawing.
- **ASME values in inches.** When the sheet's length unit is the inch, values have no unit after them (the title block's units field names it) and no zero before the decimal point: `.44`, deviations `+.005`/`-.005`, `±.002`. Millimetre values under ASME keep their leading zero, and so do the values of ISO drawings.

## The decimal separator

`decimal_separator` (Drawing settings › Decimal Separator): the numbers the drawing writes, with a decimal point (`12.5`, `point`) or a decimal comma (`12,5`, `comma`). Another value is refused. The `drawing` query answers it as `decimal_separator` (`point` when the drawing has none).

With `comma`, every number the drawing writes itself takes a comma, on the sheet (`drawing` query: the groups' texts, the annotations' `label`, the `title_fields`), in print and in `export_drawing` (PDF, SVG, DXF, DWG):

- dimension values and their tolerances (symmetric, deviations, limits, a fit's deviations), angles, a feature control frame's zone, the model's annotations a view brings in, the sketch dimensions a view retrieves, hole callouts (`value_text`);
- the cells MitCad works out in its tables: a parts list's number properties (a mass, an area, a volume) and its material values, a hole table's sizes and positions, a bend table's angles and radii; a table sorted by such a column orders `2,5` before `12,5` (`compare_cells`);
- the scale in a view's default label (a detail's, or a view's that is not at the sheet's; also in the views' `label` of the `drawing` query, and a detail's in that of the `drawings` query), a Flat Pattern's bend notes;
- an edge break symbol's limits (`±0,05`, `+0,3` over `-0,1`) and a weld symbol's sizes, lengths and gaps (`a4,5`, `s8,5`, `2×12,5 (37,5)`, by AWS A2.4 `10 (8,5)`); a weld's tail text stays as typed;
- the values filled into notes, texts in views and on the sheet, and title block fields: `{param:Name}` numbers, a mass worked out or stored as a number, `{scale}`, a property whose value is a number.

Text a person typed keeps its points: a note's or a dimension's own words (`before`, `after`, `replace`, `prefix`), a text parameter, a property stored as text, a title block field's own words, revision rows. The model's own annotations and measurements, the parameters, CSV exports and number input are not affected.

## Paper units

`paper_units`: the length unit (`mm`, `cm`, `m`, `um`, `in`, `ft`, `mil` or another symbol of the length table, as a sheet's `units`) the application shows and takes its Drawing settings' paper lengths in (`text_height`, `center_reach`, `letter_gap`, `label_height`, `extension_gap`, `grid`), on every sheet of the drawing. `null` or `""` takes it away: the application then follows the shown sheet's `units`, the design's length unit when that has none. An unknown unit is refused (`unknown length unit “furlong”`).

It changes nothing the model does: the paper lengths stay in paper mm in the commands, the queries and the file, and the sheets' `units`, the drawn sheet, its snapping, print and every export are the same with any Paper Units.

## Labels and letters of views

**View Label Height.** `label_height`: the letters' height of every view's label (a section's `SECTION A-A`, a detail's `DETAIL B (2:1)`, any other view's) and of the letters its section lines and detail circles write, paper mm, 1.8 to 20; `null` takes the default, 5 mm. A value out of range is refused: `a view label's letters are 1.8 to 20 mm high`. The `drawing` query gives `label_height` (`null` while unset).

- A label's baseline stands `4 + label_height` mm under its view's box (9 mm at 5 mm): the tops of its letters stay 4 mm under the view at any height. A label dragged (`label_move`, `label_offset`) keeps its offset, measured from there.
- A section line's two letters are as high as the label. Each stands behind its arrow by the drawing's `letter_gap` plus half of what its height differs from 5 mm, its baseline under that point by 0.35 times its height (1.75 mm at 5 mm); a letter dragged (`letter_move`) keeps its offset from there. A detail circle's letter is as high too.
- The `drawing` query's `label_box` and `letter_boxes`, which a drag moves, are as high as the letters; prints and every export (PDF, SVG, DXF, DWG) draw the sheet's groups, so they show the same heights.
- The drawing's `text_height` (dimensions, notes, tables) and the title block's texts do not depend on it.

**A section's letters.** A section view's two letters on its parent's cutting line move each on its own: `edit_drawing_view`'s `letter_move: {"end": 0|1, "by": [dx, dy]}` (0 the letter at the line's start, 1 at its end; sheet mm; drags add up) and `letter_reset: 0|1` (Reset Label Position). Each is stored in the section view as `letter_offsets: [[x, y], [x, y]]`, its offset from where it stands behind its own arrow (left out while both are zero), so it follows the line when the parent moves or its scale changes; Look the Other Way (`flip`) swaps the two, so each stays with its own arrow, which is then at the line's other end. The line, the arrows and the other letter stay; the view's own caption (`label_offset`) is separate. The undo steps are `Move a letter of view <id> of <drawing>` and `Reset a letter of view <id> of <drawing>`. A detail's one letter and an auxiliary view's are `end` 0 ([Snap to Grid](../topics/snap-to-grid.md), [Auxiliary views](../topics/views.md#auxiliary-views)); any other view is refused (`only a section, a detail or an auxiliary view has a letter to move`), and `end` 1 on a detail or an auxiliary view (`a detail has one letter, the first`). A file is refused whose view keeps letter offsets and is not a section, a detail or an auxiliary view (`only a section view has letters on a cutting line`), or whose detail or auxiliary view has a second offset (`a detail has one letter`, `an auxiliary view has one letter`). The `drawing` query lists each section view's `letter_offsets` and, on the sheet drawn, its `letter_boxes` (each letter's box on the sheet, the line's start's first) for a drag. Print and every export draw the same composed sheet.

**A half section** is a section limited to its line (`bounded`) from an outside edge of the view to its symmetry axis: the cut goes only there, so the section view shows one half cut and the other as it is; the Section View tool's Half Section sets it up ([Section views](../topics/section-views.md)).

**A dimension's drag preview.** `drawing_snap` of a dimension's `move` answers `preview: {"group", "box"}`, the dimension laid out where it goes (snapped, or free with `free`), as it does for a hole callout.

The panel: app/COMMANDS.md.

The application's sheet panel (nothing selected) has the drawing's *Decimals* and *Text Height*; an annotation's panel its *Text Height* (empty: the drawing's) (app/COMMANDS.md, *Drawings*).
