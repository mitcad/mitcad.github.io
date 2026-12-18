# `annotations`

Lists the annotations kept in the design with their definitions and their values measured at the timeline marker, as `measurements` does.

A query of [Annotations scoped to the shown bodies and the edited feature](../topics/annotations-scoped-to-the-shown-bodies-and-the-edited-feature.md). Asked as `{"query": "annotations", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "query": "annotations"
}
```

```json
{
  "measure_hidden": true,
  "query": "annotations"
}
```

## In the reference

GitHub mitcad/: a note on another body covered the note on the body in view. Each entry of the `annotations` (and `measurements`) query now says what the model view scopes it by; nothing stored changes, and drawings (`model_items`) bring the annotations in as before.

- `features`: the features its picks name, as `["F2", "F4"]` (always there; empty for one on the origin's planes and axes alone): those of its picks, of its plane's pick and, for a frame under a dimension, of that dimension's picks (the same set that decides `rolled_back`). Rolled back ones keep it.
- Every body must be shown, each at its pick's `occurrence` (at any placement when the pick names none): a dimension across two bodies needs both, a note on one placement of a component follows that placement. A frame under a dimension follows that dimension's picks (its own pick is only an anchor). A pick without a body (an origin plane, a construction feature's datum) needs nothing. The annotation's own `visible` is independent of it.

```json
{"query": "annotations"}
→ [{"name": "Note1", "kind": "note", "visible": true, "features": ["F2"], …},
   {"name": "Note2", "kind": "note", "visible": true, "features": ["F4"],
    "geometry_hidden": true, …}]
```

The application draws in the model view only the entries without `geometry_hidden` and, while a feature's edit is open, those whose `features` hold the edited feature (as they were listed when the edit began, since the edit rolls them back) and those with no feature (app/COMMANDS.md, "Annotations scoped to the shown bodies and the edited feature").

## Also described in

- [Queries](../topics/queries.md)
- [Duplicating drawing sheets and copying sheet items](../topics/duplicating-drawing-sheets-and-copying-sheet-items.md)
- [Circles, rectangles and quadrant snaps drawn in a drawing](../topics/circles-rectangles-and-quadrant-snaps-drawn-in-a-drawing.md)
- [Measurement objects](../topics/measurement-objects.md)
- [Annotations](../topics/annotations.md)
- [Annotations › Datums and feature control frames](../topics/annotations.md#datums-and-feature-control-frames)
- [Drawings in the design](../topics/drawings-in-the-design.md)
- [Annotations on drawing views](../topics/annotations-on-drawing-views.md)
- [Tables on drawing views](../topics/tables-on-drawing-views.md)
- [Drawing defaults, sketches, patterns and turned views](../topics/drawing-defaults-sketches-patterns-and-turned-views.md)
- [Notices](../topics/notices.md)
- [The model's items in drawing views](../topics/the-models-items-in-drawing-views.md)
- [The eyes of a component's folders](../topics/the-eyes-of-a-components-folders.md)
- [Weld symbols on drawing views](../topics/weld-symbols-on-drawing-views.md)
- [Hidden views and annotations, and the sheets' contents](../topics/hidden-views-and-annotations-and-the-sheets-contents.md)
