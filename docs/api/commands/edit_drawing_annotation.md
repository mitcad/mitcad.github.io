# `edit_drawing_annotation`

Changes an annotation; what is given changes, null sets a field back to its default.

A command of [Edge break symbols on drawing views](../topics/edge-break-symbols-on-drawing-views.md). Run as `{"cmd": "edit_drawing_annotation", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `annotation` | integer |  |  | yes | The annotation by its id |
| `drawing` | string |  |  | yes | The drawing: its id (D1) or name |
| `add_missing_balloons` | boolean |  | `false` | no | Given alone on a parts list: a balloon on each of its rows that no balloon of its view shows (hidden ones count), placed as its balloons are and clear of every balloon's circle, in one undo step; the result lists their ids (balloons) and the rows left without one (unfilled: item and reason, no_edge, other_list or no_room) |
| `along` | one of `horizontal`, `vertical`, `aligned` |  |  | no | A linear dimension's direction |
| `angle` | one of `45`, `135` | ° |  | no | A hatch's angle, degrees |
| `arrows` | one of `inside`, `outside`, `null` |  |  | no | A linear, a diameter's or an angle's arrows inside pointing out or outside pointing in; null: Auto, outside where the line or the circle is too small for two arrows |
| `at` | array of number | mm |  | no | Its dimension line or text through this point; a text note's new place: [x, y] in sheet mm |
| `color` | one of `red`, `yellow`, `green`, `cyan`, `blue`, `magenta`, `gray`, `null` |  |  | no | A dimension's, a hole callout's, a center mark's or a centerline's own color on the sheet and in the exported files; null: Auto, the sheet's ink |
| `edge_break` | object |  |  | no | An edge break symbol's type of edge and signed limits as a whole (model_reference {"section": "Edge break symbols on drawing views"}) |
| `finish` | object or null |  |  | no | A surface finish symbol; null removes it |
| `format` | object |  |  | no | What of its value's format changes (model_reference {"section": "Annotations on drawing views"}) |
| `frame` | object |  |  | no | A feature control frame (model_reference {"section": "Annotations on drawing views"}) |
| `height` | number or null | mm |  | no | Its letters' height, mm (null: the drawing's); null sets it back to its default |
| `hidden` | boolean |  |  | no | An annotation on a view hidden on the sheet (kept, not drawn, exported or printed), or shown again |
| `letter` | string |  |  | no | A datum label's letter |
| `line_offset` | number or null | mm |  | no | Its dimension line's offset, mm; null sets it back to its default |
| `move` | array of number | mm |  | no | Its line or text moved by this (a drag): [x, y] in sheet mm |
| `pattern` | one of `continuous`, `dashed`, `chain`, `phantom`, `null` |  |  | no | A line's or an arc's pattern; a center mark's or a centerline's own (null: Auto, the drawing's) |
| `pen` | one of `thin`, `thick`, `extra_thick`, `hidden`, `chain` |  |  | no | A line's or an arc's pen by its older name |
| `picks` | array of object or array | mm |  | no | What it is attached to: picks of model topology seen in the view ({"body", "occurrence", "edge" or "face", "point": start\|end\|center, ...}, as the drawing_pick query answers), or sheet points [x, y] (mm) where the nearest pick of the view is found |
| `points` | array of array of number |  |  | no | A line's or an arc's points, as when it was added |
| `reach` | object or null | mm |  | no | A center mark's or a centerline's ends, paper mm, signed (positive runs on, negative stops short, 0 where it always ended): a line's or an arc's start and end, a cross's left, right, top and bottom arms; each given changes; with linked (Link Ends) an end given moves its opposite by as much; null: all 0, not linked |
| `refs` | array of object or null |  |  | no | With points: what a line's or an arc's points refer to, one per point (a pick or null); without it a point left where it was keeps its reference and one moved drops it |
| `reverse_a` | boolean |  |  | no | An angle's sector: its first line's ray from the corner away from the pick's far end (along the line's extension) |
| `reverse_b` | boolean |  |  | no | An angle's sector: its second line's ray from the corner away from the pick's far end |
| `slide` | array of number | mm |  | no | A datum label's triangle, a frame's arrow, a finish symbol's tip, a weld symbol's arrow, or a note's or a balloon's arrowhead dragged by this: its tip slides along its pick (on a straight edge past its ends too, but a note's and a balloon's): [x, y] in sheet mm |
| `spacing` | number | mm |  | no | A hatch's spacing, paper mm, 0.5 to 20 |
| `supplementary` | boolean |  | `false` | no | An angle measures its supplementary angle (Flip to Supplementary Angle): one of its rays reversed, the one whose sector lies nearer its value; not with reverse_a or reverse_b |
| `table` | object |  |  | no | A hole table's, a parts list's or a bend table's settings (model_reference {"section": "Tables on drawing views"}) |
| `terminator` | one of `triangle`, `dot`, `null` |  |  | no | A datum label's terminator; null: by its pick |
| `text` | string |  |  | no | Its words |
| `text_offset` | array or null | mm |  | no | Its text's offset [x, y], mm; null sets it back |
| `tolerance` | object or null |  |  | no | Its tolerance; null removes it (model_reference {"section": "Annotations on drawing views"}) |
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

`Edit edge break symbol 3 of Drawing1`, `Move edge break symbol 3 of Drawing1`

undo step `Move dimension 3 of Drawing1` (a move alone) or `Edit dimension 3 of Drawing1`

`Edit weld symbol 3 of Drawing1`, `Move weld symbol 3 of Drawing1`

## Refusals and errors

- **Datum letters** are one set for the model and its drawings: a datum label of a drawing takes the first letter that neither the model's nor any drawing's datum labels have and no frame refers to (the model's `next_datum_letter`, which counts the drawings' too), and a letter in use anywhere is refused (`datum A exists: DatumA`, `datum B exists: a datum label of Drawing1`), in the model as on a drawing.

## In the reference

**Datum labels on an extension line and on a face** (ISO 5459):

- `terminator`: `"triangle"` or `"dot"` (a filled dot, 1 mm radius, the leader from its middle), given on `add_drawing_annotation` and `edit_drawing_annotation` (`null`: back to the default); left out, a dot on a face picked face on and a triangle on anything else. Only a datum label has one.
- `arrows`: a linear's, a diameter's or an angle's arrows `"inside"` or `"outside"`, set by `edit_drawing_annotation` (`null`: Auto, outside where the line or a circle's diameter is too short for two arrows); see *Dimension arrows inside or outside* in commands.md.

**Datum letters** are one set for the model and its drawings: a datum label of a drawing takes the first letter that neither the model's nor any drawing's datum labels have and no frame refers to (the model's `next_datum_letter`, which counts the drawings' too), and a letter in use anywhere is refused (`datum A exists: DatumA`, `datum B exists: a datum label of Drawing1`), in the model as on a drawing. An edit that keeps an annotation's letter is no new claim (a file where two drawings share a letter edits as before). A copy of a component (Paste New, Insert Component as a copy) gives its drawings' datum labels the next free letters where theirs are in use in the design, and their frames refer to the new letters. A datum's new letter reaches every frame that refers to its old one, in the same undo step: a model datum's (`edit_annotation` with `letter`) the model's frames and every drawing's, a drawing datum's (`edit_drawing_annotation` with `letter`) its own drawing's frames, the other drawings' and the model's. A frame, of the model or of a drawing, warns of a datum no label has only when neither the model nor any drawing has that label.

## Also described in

- [Re-attach for every annotation on a view](../topics/re-attach-for-every-annotation-on-a-view.md)
- [A drawn line on a hole's axis, its end handles, angles, and dimensions to it](../topics/a-drawn-line-on-a-holes-axis-its-end-handles-angles-and-dimensions-to-it.md)
- [Fractional inches, alternate units and architectural scales on drawings](../topics/fractional-inches-alternate-units-and-architectural-scales-on-drawings.md)
- [Moving a note's or a balloon's arrow](../topics/moving-a-notes-or-a-balloons-arrow.md)
- [Drawing annotation colors](../topics/drawing-annotation-colors.md)
- [Lines and arcs that follow their snaps, and Hatch](../topics/lines-and-arcs-that-follow-their-snaps-and-hatch.md)
- [Drawing center line ends, section letters and Drawing settings](../topics/drawing-center-line-ends-section-letters-and-drawing-settings.md)
- [Linked sketched local-section boundaries](../topics/linked-sketched-local-section-boundaries.md)
- [A drawing dimension's text on several lines](../topics/a-drawing-dimensions-text-on-several-lines.md)
- [Missing balloons of a parts list](../topics/missing-balloons-of-a-parts-list.md)
- [Linked faces followed by their names in the design, Update Link's preview and Re-attach](../topics/linked-faces-followed-by-their-names-in-the-design-update-links-preview-and-re-attach.md)
- [A side-on radius's or diameter's value dragged along its line](../topics/a-side-on-radiuss-or-diameters-value-dragged-along-its-line.md)
- [Dimension arrows inside or outside](../topics/dimension-arrows-inside-or-outside.md)
- [Surface finish symbols on an edge's extension line, square to their edge and on the sheet](../topics/surface-finish-symbols-on-an-edges-extension-line-square-to-their-edge-and-on-the-sheet.md)
- [Snap to Grid on a drawing's sheets](../topics/snap-to-grid-on-a-drawings-sheets.md)
- [Arrows that slide on a view from an angle](../topics/arrows-that-slide-on-a-view-from-an-angle.md)
- [An angle's sector](../topics/an-angles-sector.md)
- [Shaded views sent once, and a dragged balloon's preview](../topics/shaded-views-sent-once-and-a-dragged-balloons-preview.md)
- [A balloon's drag preview as its drop](../topics/a-balloons-drag-preview-as-its-drop.md)
- [A drawing table's column widths, alignment, order and headers](../topics/a-drawing-tables-column-widths-alignment-order-and-headers.md)
