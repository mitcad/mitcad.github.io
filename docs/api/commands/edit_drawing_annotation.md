# `edit_drawing_annotation`

Changes an annotation; what is given changes, null sets a field back to its default.

A command of [Drawing annotations' commands and queries › `edit_drawing_annotation`](../topics/drawing-annotations-commands-and-queries.md#edit_drawing_annotation). Run as `{"cmd": "edit_drawing_annotation", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `annotation` | integer |  |  | yes | The annotation by its id |
| `drawing` | string |  |  | yes | The drawing: its id (D1) or name |
| `add_missing_balloons` | boolean |  | `false` | no | Given alone on a parts list: a balloon on each of its rows that no balloon of its view shows (hidden ones count), placed as its balloons are and clear of every balloon's circle, in one undo step; the result lists their ids (balloons) and the rows left without one (unfilled: item and reason, no_edge, other_list or no_room) |
| `along` | one of `horizontal`, `vertical`, `aligned`, `parallel_to_edge`, `perpendicular_to_edge` |  |  | no | A linear dimension's direction; parallel_to_edge and perpendicular_to_edge measure the picks' distance projected along or square to the straight edge given as reference (an ordinate takes horizontal or vertical only) |
| `angle` | one of `45`, `135` | ° |  | no | A hatch's angle, degrees |
| `angular_spacing` | boolean |  |  | no | On that line, how the holes are spaced: EQSP all the way round, else the angle between neighbors |
| `arrows` | one of `inside`, `outside`, `null` |  |  | no | A linear, a diameter's or an angle's arrows inside pointing out or outside pointing in; null: Auto, outside where the line or the circle is too small for two arrows |
| `at` | array of number | mm |  | no | Its dimension line or text through this point; a text note's new place: [x, y] in sheet mm |
| `center_text` | boolean |  | `false` | no | Center Text: a linear dimension's text back in the middle between its extension lines, and the middle of its line on the grid while Snap to Grid and Center Dimension Text are on |
| `color` | one of `red`, `yellow`, `green`, `cyan`, `blue`, `magenta`, `gray`, `null` |  |  | no | An annotation's, a text's, a surface finish symbol's or a table's own color on the sheet and in the exported files (its lines, arrows and grid; its texts too while text_color is left out); null: Auto, the sheet's ink. A line, an arc, a hatch or a text drawn in a view takes none |
| `custom_table_edit` | object |  |  | no | A custom table's change in one undo step: insert_row, insert_column, remove_row or remove_column (one, by index), then columns [{index, width, align}], rows [{index, height}] and cells [{row, column, text, align (null: the column's), style (null: Normal)}] (model_reference {"section": "Text styles and custom tables on drawings"}) |
| `edge_break` | object |  |  | no | An edge break symbol's type of edge and signed limits as a whole (model_reference {"section": "Edge break symbols on drawing views"}) |
| `finish` | object or null |  |  | no | A surface finish symbol; null removes it |
| `format` | object |  |  | no | What of its value's format changes (model_reference {"section": "Annotations on drawing views"}) |
| `frame` | object |  |  | no | A feature control frame (model_reference {"section": "Annotations on drawing views"}) |
| `height` | number or null | mm |  | no | Its letters' height, mm (null: the drawing's); null sets it back to its default |
| `hidden` | boolean |  |  | no | An annotation on a view hidden on the sheet (kept, not drawn, exported or printed), or shown again |
| `hide_end` | one of `first`, `second`, `null` |  |  | no | One end hidden, its arrow and extension line: a linear's, a diameter's or a radius's seen from the side, by the picks' order (the drawing query's end_names names them as the sheet shows them); null: both shown again |
| `inspection` | object |  |  | no | An inspection balloon's cells typed in the tables by the columns' keys ({name: Shaft bore}; null clears one: name, dimension and tolerance where the annotation writes none, own:<column>); or an inspection table's own_columns (all their names) and sign_off (the final sign-off row) (model_reference {"section": "Inspection balloons and tables"}) |
| `inspection_outline` | boolean |  |  | no | A rounded outline around a dimension's value, its tolerance and its own texts, whatever the inspection balloons |
| `letter` | string |  |  | no | A datum label's letter |
| `line_offset` | number or null | mm |  | no | Its dimension line's offset, mm; null sets it back to its default |
| `move` | array of number | mm |  | no | Its line or text moved by this (a drag): [x, y] in sheet mm |
| `notebook_page` | object | mm |  | no | What changes of a page of the Notebook on a sheet: page, section (null: the whole page) and size (the frame's [width, height], mm); its words are changed with edit_page (model_reference {"section": "Pages of the Notebook on drawings"}) |
| `on_grid` | boolean |  | `false` | no | With move, at or picks: while the drawing's Snap to Grid and Center Dimension Text are on, a linear dimension keeps its text in the middle between its extension lines, the middle of its line on its view's grid; a move clearly beyond an extension line keeps the text there |
| `parameter_table` | object |  |  | no | Which parameters a parameter table lists: rows (user, published, all or chosen) and parameters (the chosen ones' names, all of them) (model_reference {"section": "Parameter tables on drawings"}) |
| `pattern` | one of `continuous`, `dashed`, `chain`, `phantom`, `null` |  |  | no | A line's or an arc's pattern; a center mark's or a centerline's own (null: Auto, the drawing's) |
| `pen` | one of `thin`, `thick`, `extra_thick`, `hidden`, `chain` |  |  | no | A line's or an arc's pen by its older name |
| `picks` | array of object or array | mm |  | no | What it is attached to: picks of model topology seen in the view ({"body", "occurrence", "edge" or "face", "point": start\|end\|center, "leg": on an angled section the leg it is on, from 1 after the first bend, ...}, as the drawing_pick query answers), or sheet points [x, y] (mm) where the nearest pick of the view is found |
| `pitch_circle` | boolean |  |  | no | A hole callout's extra line with the diameter of the circle its holes lie on (@ Ø190 PCD; Ø190 B.C. under ASME) |
| `points` | array of array of number |  |  | no | A line's or an arc's points, as when it was added |
| `reach` | object or null | mm |  | no | A center mark's or a centerline's ends, paper mm, signed (positive runs on, negative stops short, 0 where it always ended): a line's or an arc's start and end, a cross's left, right, top and bottom arms; each given changes; with linked (Link Ends) an end given moves its opposite by as much; null: all 0, not linked |
| `rectangle` | array of array of number | mm |  | no | Given on any side of a rectangle drawn with type rectangle: its first and third corner on the sheet, mm; all four sides drawn anew along the sheet's axes in one step, each keeping its id and pen; with refs alone (four, one per corner, in a view) |
| `reference` | object or array |  |  | no | A new reference edge with along parallel_to_edge or perpendicular_to_edge: a straight edge of the same view, picked whole ({"body", "edge"}) or a sheet point [x, y] on it; along set to horizontal, vertical or aligned drops the one it has |
| `refs` | array of object or null |  |  | no | With points: what a line's or an arc's points refer to, one per point (a pick or null); without it a point left where it was keeps its reference and one moved drops it |
| `reverse_a` | boolean |  |  | no | An angle's sector: its first line's ray from the corner away from the pick's far end (along the line's extension) |
| `reverse_b` | boolean |  |  | no | An angle's sector: its second line's ray from the corner away from the pick's far end |
| `slide` | array of number | mm |  | no | A datum label's triangle, a frame's arrow, a finish symbol's tip, a weld symbol's arrow, or a note's or a balloon's arrowhead dragged by this: its tip slides along its pick (on a straight edge past its ends too, but a note's and a balloon's): [x, y] in sheet mm |
| `spacing` | number | mm |  | no | A hatch's spacing, paper mm, 0.5 to 20 |
| `style` | object or null |  |  | no | A text's or a note's Bold, Italic and Underline as a whole (bold, italic, underline: true); null: Normal (model_reference {"section": "Text styles and custom tables on drawings"}) |
| `supplementary` | boolean |  | `false` | no | An angle measures its supplementary angle (Flip to Supplementary Angle): one of its rays reversed, the one whose sector lies nearer its value; not with reverse_a or reverse_b |
| `table` | object |  |  | no | A hole table's, a parts list's, a bend table's or a parameter table's settings; split_rows, repeat_header, split_side and split_gap split a long table into blocks side by side (model_reference {"section": "Tables on drawing views"}) |
| `terminator` | one of `triangle`, `dot`, `null` |  |  | no | A datum label's terminator; null: by its pick |
| `text` | string |  |  | no | Its words |
| `text_align` | one of `left`, `center`, `right`, `null` |  |  | no | A note's Alignment: where its lines stand in its text's box; null: Auto, at its leader's end |
| `text_color` | one of `auto`, `red`, `yellow`, `green`, `cyan`, `blue`, `magenta`, `gray`, `null` |  |  | no | Its texts' color apart from its lines (a table's cells' texts): auto for the sheet's ink or a color; null: Same as Color. Not on a center mark, a centerline or an edge extension, which write no text |
| `text_offset` | array or null | mm |  | no | Its text's offset [x, y], mm; null sets it back |
| `text_width` | number or null | mm |  | no | A note's Width, paper mm, 5 to 1500: its lines are broken between words to fit it; null: as wide as its text; null sets it back to its default |
| `tolerance` | object or null |  |  | no | Its tolerance; null removes it (model_reference {"section": "Annotations on drawing views"}) |
| `type` | one of `dimension`, `linear`, `angle`, `radius`, `diameter` |  |  | no | With picks, re-attached: a linear, angle, radius or diameter dimension's new type; dimension lets its picks choose it as a new one's (one circle its diameter, one arc its radius, one straight edge its length, two edges not parallel an angle, any other two a linear one); the settings the new type has stay |
| `view` | integer |  |  | no | With picks, re-attached: the view of its sheet the picks are on; another than its own moves the annotation to it in the same step (its id and settings kept) |
| `weld` | object |  |  | no | A weld symbol's welds, sizes and tail as a whole (model_reference {"section": "Weld symbols on drawing views"}) |
| `width` | one of `thin`, `thick`, `extra_thick` |  |  | no | A line's or an arc's width |

## Example

```json
{
  "annotation": 3,
  "cmd": "edit_drawing_annotation",
  "drawing": "D1",
  "move": [
    5,
    0
  ]
}
```

```json
{
  "annotation": 4,
  "cmd": "edit_drawing_annotation",
  "drawing": "D1",
  "height": null,
  "text": "2x"
}
```

```json
{
  "add_missing_balloons": true,
  "annotation": 6,
  "cmd": "edit_drawing_annotation",
  "drawing": "D1"
}
```

## Result

`drawing`, `annotation`, a slide's `warning`, `add_missing_balloons`' `balloons` and `unfilled`; undo step `Move dimension 3 of Drawing1` (a move alone) or `Edit dimension 3 of Drawing1`

## In the reference

```json
{"cmd": "edit_drawing_annotation", "drawing": "D1", "annotation": 3,
 "type": "dimension", "picks": [{"body": "F2.b0", "edge": "E{F2:side0|F2:end}"}]}
{"cmd": "edit_drawing_annotation", "drawing": "D1", "annotation": 5, "view": 2,
 "picks": [{"body": "F2.b0", "edge": "E{F2:side1|F2:end}"}]}
```

## Also described in

- [Update Link's preview and Re-attach](../topics/update-links-preview-and-re-attach.md)
- [Drawing settings](../topics/drawing-settings.md)
- [Views › Hidden views](../topics/views.md#hidden-views)
- [Local sections › Linked sketched boundaries](../topics/local-sections.md#linked-sketched-boundaries)
- [Line styles in drawing views](../topics/line-styles-in-drawing-views.md)
- [Shaded drawing views › A dragged balloon's preview](../topics/shaded-drawing-views.md#a-dragged-balloons-preview)
- [Lines, arcs, texts and centre patterns › Lines, arcs and texts outside the model](../topics/lines-arcs-texts-and-centre-patterns.md#lines-arcs-and-texts-outside-the-model)
- [Lines, arcs, texts and centre patterns › A drawn line's width and pattern](../topics/lines-arcs-texts-and-centre-patterns.md#a-drawn-lines-width-and-pattern)
- [Lines, arcs, texts and centre patterns › Centre marks' and centrelines' ends and pattern](../topics/lines-arcs-texts-and-centre-patterns.md#centre-marks-and-centrelines-ends-and-pattern)
- [Snap to Grid › What `drawing_snap` snaps](../topics/snap-to-grid.md#what-drawing_snap-snaps)
- [Annotations on drawing views](../topics/annotations-on-drawing-views.md)
- [Annotations on drawing views › Dimensions › Angles](../topics/annotations-on-drawing-views.md#angles)
- [Annotations on drawing views › Dimensions › Arrows inside or outside](../topics/annotations-on-drawing-views.md#arrows-inside-or-outside)
- [Annotations on drawing views › Leaders and symbols](../topics/annotations-on-drawing-views.md#leaders-and-symbols)
- [Annotations on drawing views › Hole callouts on drawing views](../topics/annotations-on-drawing-views.md#hole-callouts-on-drawing-views)
- [Annotations on drawing views › Centre marks, centrelines and extensions](../topics/annotations-on-drawing-views.md#centre-marks-centrelines-and-extensions)
- [Annotations on drawing views › Lines, arcs, texts, rectangles and hatches](../topics/annotations-on-drawing-views.md#lines-arcs-texts-rectangles-and-hatches)
- [Annotations on drawing views › Colours, letters and hidden annotations](../topics/annotations-on-drawing-views.md#colours-letters-and-hidden-annotations)
- [Edge break symbols on drawing views](../topics/edge-break-symbols-on-drawing-views.md)
- [Weld symbols on drawing views](../topics/weld-symbols-on-drawing-views.md)
