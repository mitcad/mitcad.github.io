# `add_drawing_annotation`

Adds an annotation on a view (a dimension, centre mark, datum, frame, finish, table, balloon, ...), a text note on a sheet (type text without view), a surface finish symbol of the sheet (type finish without view, with sheet and at), or a line, arc or text drawn on the sheet or in a view.

A command of [Edge break symbols on drawing views](../topics/edge-break-symbols-on-drawing-views.md). Run as `{"cmd": "add_drawing_annotation", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing: its id (D1) or name |
| `type` | string |  |  | yes | Its type: linear, angle, radius, diameter, ordinate, center_mark, centerline, note, datum, frame, finish, hole_table, parts_list, balloon, center_pattern, edge_extension, hole_callout, weld, bend_table, edge_break, dimension (its picks choose the type), text, line, arc or hatch (a closed area of a view) |
| `along` | one of `horizontal`, `vertical`, `aligned` |  |  | no | A linear dimension's direction |
| `angle` | one of `45`, `135` | ° |  | no | A hatch's angle, degrees (45 when left out) |
| `at` | array of number | mm |  | no | Where its dimension line or text goes; a text note's place: [x, y] in sheet mm |
| `balloons` | boolean |  | `false` | no | A parts list's balloons, one on each row's bodies the view shows |
| `edge_break` | object |  |  | no | An edge break symbol's type of edge (passing, undercut, either) and signed limits in the drawing's length unit (ISO 13715); an undercut's sign alone when left out (model_reference {"section": "Edge break symbols on drawing views"}) |
| `finish` | object |  |  | no | A surface finish symbol (model_reference {"section": "Annotations on drawing views"}) |
| `format` | object |  |  | no | Its value's format: prefix, decimals, own text, fit (model_reference {"section": "Annotations on drawing views"}) |
| `frame` | object |  |  | no | A feature control frame (model_reference {"section": "Annotations on drawing views"}) |
| `height` | number | mm |  | no | Its letters' height, mm |
| `letter` | string |  |  | no | A datum label's letter |
| `on_grid` | boolean |  |  | no | While the drawing's Snap to Grid is on, a linear dimension's line through its view's grid point nearest at and its text, left in the middle, on the grid's line across the dimension line nearest the middle between its extension lines; as placed when left out |
| `pattern` | one of `continuous`, `dashed`, `chain`, `phantom` |  |  | no | A line's or an arc's pattern (over pen) |
| `pen` | one of `thin`, `thick`, `extra_thick`, `hidden`, `chain` |  |  | no | A line's or an arc's pen by its older name |
| `picked_at` | array of number | mm |  | no | Where on the sheet the first pick was clicked, when picks are given as the model's picks: on a round face seen from the side, a leader's arrow goes to the outline clicked (else the first outline): [x, y] in sheet mm |
| `picks` | array of object or array | mm |  | no | What it is attached to: picks of model topology seen in the view ({"body", "occurrence", "edge" or "face", "point": start\|end\|center, ...}, as the drawing_pick query answers), or sheet points [x, y] (mm) where the nearest pick of the view is found |
| `points` | array of array of number | mm |  | no | A line's two ends, an arc's centre, start and end, sheet mm |
| `refs` | array of object or null |  |  | no | A line's or an arc's points in a view: one per point, the pick its click snapped to (drawing_pick with want snap: an edge's end, a straight edge's middle, a circle's center) or null; the point follows it |
| `reverse_a` | boolean |  |  | no | An angle's sector: its first line's ray from the corner away from the pick's far end (along the line's extension). Left out with reverse_b too: the sector at is in (none: towards both far ends) |
| `reverse_b` | boolean |  |  | no | An angle's sector: its second line's ray from the corner away from the pick's far end |
| `series` | one of `baseline`, `chain` |  |  | no | Linear dimensions made at once: from the first pick to each other one (baseline) or from each to the next (chain) |
| `sheet` | integer |  |  | no | A text note's, a sheet finish symbol's, a line's or an arc's sheet, from 0 (default 0) |
| `spacing` | number | mm |  | no | A hatch's spacing, paper mm, 0.5 to 20 (2.5 when left out) |
| `table` | object |  |  | no | A hole table's, a parts list's or a bend table's settings (at: its place) (model_reference {"section": "Tables on drawing views"}) |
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
  "along": "horizontal",
  "at": [
    120,
    170
  ],
  "cmd": "add_drawing_annotation",
  "drawing": "D1",
  "picks": [
    [
      100,
      150
    ],
    [
      140,
      150
    ]
  ],
  "type": "linear",
  "view": 1
}
```

```json
{
  "cmd": "add_drawing_annotation",
  "drawing": "D1",
  "points": [
    [
      10,
      10
    ],
    [
      60,
      10
    ]
  ],
  "type": "line",
  "width": "thick"
}
```

## Result

the annotation's id (ids for a series).

`annotation`; one undo step `Add edge break symbol 3 to Drawing1`

`annotation` (its id), `annotations` (all of a series); undo step `Add dimension 3 to Drawing1`, `Add note 4 to Drawing1`, `Add 2 dimensions to Drawing1`

`annotation`; one undo step `Add weld symbol 3 to Drawing1`

## In the reference

**Datum labels on an extension line and on a face** (ISO 5459):

- `terminator`: `"triangle"` or `"dot"` (a filled dot, 1 mm radius, the leader from its middle), given on `add_drawing_annotation` and `edit_drawing_annotation` (`null`: back to the default); left out, a dot on a face picked face on and a triangle on anything else. Only a datum label has one.

## Also described in

- [A drawn line on a hole's axis, its end handles, angles, and dimensions to it](../topics/a-drawn-line-on-a-holes-axis-its-end-handles-angles-and-dimensions-to-it.md)
- [Fractional inches, alternate units and architectural scales on drawings](../topics/fractional-inches-alternate-units-and-architectural-scales-on-drawings.md)
- [Properties in drawings' notes and texts](../topics/properties-in-drawings-notes-and-texts.md)
- [Bend Order](../topics/bend-order.md)
- [Drawing picks on edges and faces stored as splines](../topics/drawing-picks-on-edges-and-faces-stored-as-splines.md)
- [Lines and arcs that follow their snaps, and Hatch](../topics/lines-and-arcs-that-follow-their-snaps-and-hatch.md)
- [Drawing picks take only what the view draws](../topics/drawing-picks-take-only-what-the-view-draws.md)
- [Drawing picks: hidden and tangent lines only where the view draws them](../topics/drawing-picks-hidden-and-tangent-lines-only-where-the-view-draws-them.md)
- [An ordinate's placing preview](../topics/an-ordinates-placing-preview.md)
- [Local section boundaries](../topics/local-section-boundaries.md)
- [Drawing picks: a round face only where the view draws it](../topics/drawing-picks-a-round-face-only-where-the-view-draws-it.md)
- [A drawing dimension's text on several lines](../topics/a-drawing-dimensions-text-on-several-lines.md)
- [Surface finish symbols on an edge's extension line, square to their edge and on the sheet](../topics/surface-finish-symbols-on-an-edges-extension-line-square-to-their-edge-and-on-the-sheet.md)
- [A symbol's arrow on the outline clicked](../topics/a-symbols-arrow-on-the-outline-clicked.md)
- [Snap to Grid on a drawing's sheets](../topics/snap-to-grid-on-a-drawings-sheets.md)
- [Snap to Grid: a new linear dimension's text on its view's grid](../topics/snap-to-grid-a-new-linear-dimensions-text-on-its-views-grid.md)
- [Arrows that slide on a view from an angle](../topics/arrows-that-slide-on-a-view-from-an-angle.md)
- [An angle's sector](../topics/an-angles-sector.md)
- [A thread's lines as a dimension's pick](../topics/a-threads-lines-as-a-dimensions-pick.md)
- [Circles, rectangles and quadrant snaps drawn in a drawing](../topics/circles-rectangles-and-quadrant-snaps-drawn-in-a-drawing.md)
