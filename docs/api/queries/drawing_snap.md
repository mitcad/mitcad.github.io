# `drawing_snap`

Tells where a drawing annotation being placed or dragged, a view being dragged, or a point clicked or dragged on the sheet would snap (to the spacing of the dimensions beside it, or to the drawing's grid while its Snap to Grid is on), without changing anything.

A query of [Drawing annotations' commands and queries › `drawing_snap`](../topics/drawing-annotations-commands-and-queries.md#drawing_snap). Asked as `{"query": "drawing_snap", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `command` |  |  |  |  | an `add_drawing_annotation` with its `at`, an `edit_drawing_annotation` with its `move`, an `add_drawing_view` with its `at` or an `edit_drawing_view` with its `move` or its `arrow_move` (Snap to… |
| `free` |  |  |  |  | (false): placed as given, only the result's description |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "point": {
    "at": [
      232.4,
      177.1
    ],
    "drawing": "D1",
    "slide": [
      0,
      1
    ]
  },
  "query": "drawing_snap"
}
```

## Result

`at` (a new one) or `move` (a drag): the snapped place, or the one given; `snapped`; what that place gives (below)

## Refusals and errors

- Both a `command` and a `point` are refused (`drawing_snap snaps a command or a point, not both`), as are another command, a point that is not two numbers and a view the drawing does not have.

## In the reference

The commands place exactly where they are told; the application asks `drawing_snap` with the command its click or drag would run and runs that command with the answer's place. Both a `command` and a `point` are refused (`drawing_snap snaps a command or a point, not both`), as are another command, a point that is not two numbers and a view the drawing does not have. Class: the model's.

## Also described in

- [Drawing settings › Labels and letters of views](../topics/drawing-settings.md#labels-and-letters-of-views)
- [Shaded drawing views › A dragged balloon's preview](../topics/shaded-drawing-views.md#a-dragged-balloons-preview)
- [Picks on drawing views › Where a Break's clicks snap](../topics/picks-on-drawing-views.md#where-a-breaks-clicks-snap)
- [Snap to Grid › What `drawing_snap` snaps](../topics/snap-to-grid.md#what-drawing_snap-snaps)
- [Snap to Grid › Labels and letters moved](../topics/snap-to-grid.md#labels-and-letters-moved)
- [A point that slides along a line to the grid](../topics/a-point-that-slides-along-a-line-to-the-grid.md)
- [Annotations on drawing views](../topics/annotations-on-drawing-views.md)
- [Annotations on drawing views › Dimensions › Dimensions chosen by their picks](../topics/annotations-on-drawing-views.md#dimensions-chosen-by-their-picks)
- [Annotations on drawing views › Dimensions › Linear and ordinate dimensions](../topics/annotations-on-drawing-views.md#linear-and-ordinate-dimensions)
- [Annotations on drawing views › Dimensions › Angles](../topics/annotations-on-drawing-views.md#angles)
- [Annotations on drawing views › Dimensions › Radii and diameters](../topics/annotations-on-drawing-views.md#radii-and-diameters)
- [Annotations on drawing views › Dimensions › ASME layout](../topics/annotations-on-drawing-views.md#asme-layout)
- [Annotations on drawing views › Hole callouts on drawing views](../topics/annotations-on-drawing-views.md#hole-callouts-on-drawing-views)
- [Edge break symbols on drawing views](../topics/edge-break-symbols-on-drawing-views.md)
- [Drawing annotations' commands and queries › `edit_drawing_annotation`](../topics/drawing-annotations-commands-and-queries.md#edit_drawing_annotation)
- [Drawing annotations' commands and queries › `drawing_snap`](../topics/drawing-annotations-commands-and-queries.md#drawing_snap)
- [Linear dimensions parallel or perpendicular to an edge](../topics/linear-dimensions-parallel-or-perpendicular-to-an-edge.md)
- [A dimension's end hidden, and a radius's half](../topics/a-dimensions-end-hidden-and-a-radiuss-half.md)
- [Tables docked to the frame and the title block](../topics/tables-docked-to-the-frame-and-the-title-block.md)
- [Notes and balloons on what is drawn on the sheet, and drags that snap](../topics/notes-and-balloons-on-what-is-drawn-on-the-sheet-and-drags-that-snap.md)
