# `drawing_snap`

Tells where a drawing annotation being placed or dragged, a view being dragged, or a point clicked or dragged on the sheet would snap (to the spacing of the dimensions beside it, or to the drawing's grid while its Snap to Grid is on), without changing anything.

A query of [Dimension spacing](../topics/dimension-spacing.md). Asked as `{"query": "drawing_snap", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `command` |  |  |  |  | an `add_drawing_annotation` with its `at`, or an `edit_drawing_annotation` with its `move` |
| `free` |  |  |  |  | (false): placed as given, only the result's description |

The fields as the reference lists them; a blank Required means it does not say.

## Example

The reference has no example of it.

## Result

`at` (a new one) or `move` (a drag): the snapped place, or the one given; `snapped`; `line_offset` and `text_offset` that place gives; `family` and `beyond` (its distance as its family measures it, when it has one); when snapped `spacing`, `multiple` and `from` (the dimension the spacing came from). A note's, a datum label's or a frame's drag (*Leader angles*, below): `move`, `snapped`, `text_offset`, and when snapped `angle`. What else is no dimension (a table, a line drawn outside the model; a note's placing click) gets the place given and `"snapped": false`. Another command is refused

## Refusals and errors

- Another command is refused

## In the reference

A dimension placed on a drawing's view, or dragged, snaps to the spacing of the dimension placed before it in the drawing and to multiples of it, so that dimensions stacked beside a view lie evenly apart; no grid and no setting. The `drawing_snap` query works it out; the commands still place exactly where they are told, so the application asks it with the command its click or drag would run and runs that command with the answer's place.

**Leader angles**. A drag of a note's text, a datum label's square or a feature control frame (`edit_drawing_annotation` with `move`) snaps in `drawing_snap` so that its leader runs at a multiple of 45 degrees (0, 45, 90, … 315, counter-clockwise from the sheet's x) when it would run within 4 degrees of one, its length kept: a note's leader from its arrow to its shoulder, a frame's from its arrow to the side of the frame it leaves, a datum's from its triangle's apex to the side of its square it meets (*Annotations on drawing views*). `free`: as dragged. The answer's `angle` is the snapped one. A hole callout's drag also returns `preview` when the callout can be drawn. Its `group` has the same items as in the drawing's `groups` and its `box` gives the bounds in sheet millimetres. The group is laid out after applying the answer's `move`, with or without a snap.

## Also described in

- [Snap to Grid: labels, letters, Line, Arc, Break and Detail View](../topics/snap-to-grid-labels-letters-line-arc-break-and-detail-view.md)
- [Breaks in line with the parent](../topics/breaks-in-line-with-the-parent.md)
- [Drawing center line ends, section letters and Drawing settings](../topics/drawing-center-line-ends-section-letters-and-drawing-settings.md)
- [An ordinate's placing preview](../topics/an-ordinates-placing-preview.md)
- [A side-on radius's or diameter's value dragged along its line](../topics/a-side-on-radiuss-or-diameters-value-dragged-along-its-line.md)
- [Snap to Grid on a drawing's sheets](../topics/snap-to-grid-on-a-drawings-sheets.md)
- [Snap to Grid: a new linear dimension's text on its view's grid](../topics/snap-to-grid-a-new-linear-dimensions-text-on-its-views-grid.md)
- [Auto on the two outlines of a round face: its diameter](../topics/auto-on-the-two-outlines-of-a-round-face-its-diameter.md)
- [An angle's sector](../topics/an-angles-sector.md)
- [Shaded views sent once, and a dragged balloon's preview](../topics/shaded-views-sent-once-and-a-dragged-balloons-preview.md)
- [A balloon's drag preview as its drop](../topics/a-balloons-drag-preview-as-its-drop.md)
- [Annotations on drawing views](../topics/annotations-on-drawing-views.md)
- [Dimension spacing](../topics/dimension-spacing.md)
- [Dimensions chosen by their picks](../topics/dimensions-chosen-by-their-picks.md)
- [A drawn line's own edge, the hovered body and the preview's value](../topics/a-drawn-lines-own-edge-the-hovered-body-and-the-previews-value.md)
- [ASME values past a line's end dragged from where they are](../topics/asme-values-past-a-lines-end-dragged-from-where-they-are.md)
- [A drawing's own hole callouts](../topics/a-drawings-own-hole-callouts.md)
