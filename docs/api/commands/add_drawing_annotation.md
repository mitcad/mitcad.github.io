# `add_drawing_annotation`

Adds an annotation on a view (a dimension, center mark, datum, frame, finish, table, balloon, ...), a text note on a sheet (type text without view), a surface finish symbol of the sheet (type finish without view, with sheet and at), or a line, arc or text drawn on the sheet or in a view.

A command of [Drawing annotations' commands and queries › `add_drawing_annotation`](../topics/drawing-annotations-commands-and-queries.md#add_drawing_annotation). Run as `{"cmd": "add_drawing_annotation", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing: its id (D1) or name |
| `type` | string |  |  | yes | Its type: linear, angle, radius, diameter, ordinate, center_mark, centerline, note, datum, frame, finish, hole_table, parts_list, balloon, center_pattern, edge_extension, hole_callout, weld, bend_table, edge_break, dimension (its picks choose the type), text, line, arc, hatch (a closed area of a view), custom_table (a table filled by hand on a sheet), parameter_table (a table of the design's parameters on a sheet) or notebook_page (a page of the Notebook on a sheet) |
| `along` | one of `horizontal`, `vertical`, `aligned`, `parallel_to_edge`, `perpendicular_to_edge` |  |  | no | A linear dimension's direction; parallel_to_edge and perpendicular_to_edge measure the picks' distance projected along or square to the straight edge given as reference (an ordinate takes horizontal or vertical only) |
| `angle` | one of `45`, `135` | ° |  | no | A hatch's angle, degrees (45 when left out) |
| `angular_spacing` | boolean |  | `false` | no | On that line, how the holes are spaced: EQSP all the way round, else the angle between neighbors |
| `at` | array of number | mm |  | no | Where its dimension line or text goes; a text note's place: [x, y] in sheet mm |
| `balloons` | boolean |  | `false` | no | A parts list's balloons, one on each row's bodies the view shows |
| `color` | one of `red`, `yellow`, `green`, `cyan`, `blue`, `magenta`, `gray`, `null` |  |  | no | Its own color; null: Auto, the sheet's ink. Left out: a dimension takes the drawing's dimension_color, anything else is Auto. A line, an arc, a hatch or a text drawn in a view takes none |
| `custom_table` | object | mm |  | no | With type custom_table (on a sheet, at its upper left corner): its columns (width mm, align), rows (height mm) and cells (text, align, style); 2 x 2 empty cells, 40 mm by 8 mm, when left out (model_reference {"section": "Text styles and custom tables on drawings"}) |
| `edge_break` | object |  |  | no | An edge break symbol's type of edge (passing, undercut, either) and signed limits in the drawing's length unit (ISO 13715); an undercut's sign alone when left out (model_reference {"section": "Edge break symbols on drawing views"}) |
| `finish` | object |  |  | no | A surface finish symbol (model_reference {"section": "Annotations on drawing views"}) |
| `format` | object |  |  | no | Its value's format: prefix, decimals, own text, fit (model_reference {"section": "Annotations on drawing views"}) |
| `frame` | object |  |  | no | A feature control frame (model_reference {"section": "Annotations on drawing views"}) |
| `height` | number | mm |  | no | Its letters' height, mm |
| `hide_end` | one of `first`, `second` | mm |  | no | One end hidden, its arrow and extension line: a linear's, a diameter's or a radius's seen from the side, by the picks' order (a radius: the center's end first; a diameter seen end on: the end away from its value first); the line runs from the other arrow to the value and 2 mm past it. Both shown when left out |
| `inspection_outline` | boolean |  | `false` | no | A rounded outline around a dimension's value, its tolerance and its own texts, whatever the inspection balloons |
| `letter` | string |  |  | no | A datum label's letter |
| `notebook_page` | object | mm |  | no | With type notebook_page (on a sheet, at its frame's upper left corner): page (N1), section (a heading; the whole page when left out) and size (the frame's [width, height], mm; 90 by 60 when left out). The sheet follows the page (model_reference {"section": "Pages of the Notebook on drawings"}) |
| `on_grid` | boolean |  |  | no | While the drawing's Snap to Grid is on, a linear dimension's line through its view's grid point nearest at and its text, left in the middle, on the grid's line across the dimension line nearest the middle between its extension lines; with Center Dimension Text on too, its text in the middle and the middle of its line on the grid; as placed when left out |
| `parameter_table` | object |  |  | no | With type parameter_table (on a sheet, at its upper left corner): rows (user, the default; published; all: the model's too; chosen) and parameters (the chosen ones' names; given without rows they are the rows). The table follows the parameters (model_reference {"section": "Parameter tables on drawings"}) |
| `pattern` | one of `continuous`, `dashed`, `chain`, `phantom` |  |  | no | A line's or an arc's pattern (over pen) |
| `pen` | one of `thin`, `thick`, `extra_thick`, `hidden`, `chain` |  |  | no | A line's or an arc's pen by its older name |
| `picked_at` | array of number | mm |  | no | Where on the sheet the first pick was clicked, when picks are given as the model's picks: on a round face seen from the side, a leader's arrow goes to the outline clicked (else the first outline): [x, y] in sheet mm |
| `picks` | array of object or array | mm |  | no | What it is attached to: picks of model topology seen in the view ({"body", "occurrence", "edge" or "face", "point": start\|end\|center, "leg": on an angled section the leg it is on, from 1 after the first bend, ...}, as the drawing_pick query answers), or sheet points [x, y] (mm) where the nearest pick of the view is found |
| `pitch_circle` | boolean |  | `false` | no | A hole callout's extra line with the diameter of the circle its holes lie on (@ Ø190 PCD; Ø190 B.C. under ASME), worked out on every draw |
| `points` | array of array of number | mm |  | no | A line's two ends, an arc's center, start and end, sheet mm |
| `reference` | object or array |  |  | no | With along parallel_to_edge or perpendicular_to_edge (and only then): the straight edge of the same view whose direction the dimension measures along or square to, picked whole ({"body", "edge"}) or a sheet point [x, y] on it; kept by its topological name, so the direction follows the model and the view |
| `refs` | array of object or null |  |  | no | A line's or an arc's points in a view: one per point, the pick its click snapped to (drawing_pick with want snap: an edge's end, a straight edge's middle, a circle's center) or null; the point follows it |
| `reverse_a` | boolean |  |  | no | An angle's sector: its first line's ray from the corner away from the pick's far end (along the line's extension). Left out with reverse_b too: the sector at is in (none: towards both far ends) |
| `reverse_b` | boolean |  |  | no | An angle's sector: its second line's ray from the corner away from the pick's far end |
| `series` | one of `baseline`, `chain` |  |  | no | Linear dimensions made at once: from the first pick to each other one (baseline) or from each to the next (chain) |
| `sheet` | integer |  |  | no | A text note's, a sheet finish symbol's, a line's or an arc's sheet, from 0 (default 0) |
| `spacing` | number | mm |  | no | A hatch's spacing, paper mm, 0.5 to 20 (2.5 when left out) |
| `style` | object |  |  | no | A text's or a note's Bold, Italic and Underline (bold, italic, underline: true; Normal when left out) (model_reference {"section": "Text styles and custom tables on drawings"}) |
| `table` | object |  |  | no | A hole table's, a parts list's, a bend table's or a parameter table's settings (at: its place); split_rows, repeat_header, split_side and split_gap split a long table into blocks side by side (model_reference {"section": "Tables on drawing views"}) |
| `terminator` | one of `triangle`, `dot` |  |  | no | A datum label's terminator; by its pick when left out |
| `text` | string |  |  | no | A note's or a text's words |
| `tolerance` | object |  |  | no | Its tolerance (model_reference {"section": "Annotations on drawing views"}) |
| `view` | integer |  |  | no | The view it is on (every type but a sheet's text note, line and arc) |
| `weld` | object |  |  | no | A weld symbol's welds, sizes and tail; a fillet on the arrow side when left out (model_reference {"section": "Weld symbols on drawing views"}) |
| `width` | one of `thin`, `thick`, `extra_thick` |  |  | no | A line's or an arc's width (over pen) |

## Example

```json
{
  "at": [
    20,
    30
  ],
  "cmd": "add_drawing_annotation",
  "drawing": "D1",
  "text": "Break sharp edges",
  "type": "text"
}
```

```json
{
  "at": [
    20,
    60
  ],
  "cmd": "add_drawing_annotation",
  "drawing": "D1",
  "style": {
    "bold": true,
    "underline": true
  },
  "text": "NOTES",
  "type": "text"
}
```

```json
{
  "at": [
    30,
    120
  ],
  "cmd": "add_drawing_annotation",
  "drawing": "D1",
  "sheet": 0,
  "type": "custom_table"
}
```

## Result

the annotation's id (ids for a series).

`annotation` (its id), `annotations` (all of a series, a rectangle's four lines), `balloons` (a parts list's); undo step `Add dimension 3 to Drawing1`, `Add note 4 to Drawing1`, `Add 2 dimensions to Drawing1`

## Also described in

- [Parameters and properties in drawings › Parameters in drawings' texts](../topics/parameters-and-properties-in-drawings.md#parameters-in-drawings-texts)
- [Drawing settings](../topics/drawing-settings.md)
- [Local sections › Boundaries](../topics/local-sections.md#boundaries)
- [Line styles in drawing views](../topics/line-styles-in-drawing-views.md)
- [Lines, arcs, texts and centre patterns](../topics/lines-arcs-texts-and-centre-patterns.md)
- [Lines, arcs, texts and centre patterns › Lines, arcs and texts outside the model](../topics/lines-arcs-texts-and-centre-patterns.md#lines-arcs-and-texts-outside-the-model)
- [Lines, arcs, texts and centre patterns › A drawn line's width and pattern](../topics/lines-arcs-texts-and-centre-patterns.md#a-drawn-lines-width-and-pattern)
- [Picks on drawing views](../topics/picks-on-drawing-views.md)
- [Picks on drawing views › Edges and faces stored as splines](../topics/picks-on-drawing-views.md#edges-and-faces-stored-as-splines)
- [Snap to Grid › What `drawing_snap` snaps](../topics/snap-to-grid.md#what-drawing_snap-snaps)
- [Annotations on drawing views](../topics/annotations-on-drawing-views.md)
- [Annotations on drawing views › Dimensions › Linear and ordinate dimensions](../topics/annotations-on-drawing-views.md#linear-and-ordinate-dimensions)
- [Annotations on drawing views › Dimensions › Angles](../topics/annotations-on-drawing-views.md#angles)
- [Annotations on drawing views › Leaders and symbols](../topics/annotations-on-drawing-views.md#leaders-and-symbols)
- [Annotations on drawing views › Hole callouts on drawing views](../topics/annotations-on-drawing-views.md#hole-callouts-on-drawing-views)
- [Annotations on drawing views › Lines, arcs, texts, rectangles and hatches](../topics/annotations-on-drawing-views.md#lines-arcs-texts-rectangles-and-hatches)
- [Annotations on drawing views › Colours, letters and hidden annotations](../topics/annotations-on-drawing-views.md#colours-letters-and-hidden-annotations)
- [Edge break symbols on drawing views](../topics/edge-break-symbols-on-drawing-views.md)
- [Weld symbols on drawing views](../topics/weld-symbols-on-drawing-views.md)
- [Tables on drawing views](../topics/tables-on-drawing-views.md)
