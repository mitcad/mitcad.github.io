# `keep_drawing_model_items`

Keeps the model's annotations a view draws as the drawing's own annotations of that view, to be moved and edited without changing the model (the design's drawings only). One undo step.

A command of [The model's items in drawing views](../topics/the-models-items-in-drawing-views.md). Run as `{"cmd": "keep_drawing_model_items", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing: its id (D1) or name |
| `view` | integer |  |  | yes | The view by its id in the drawing (the drawing query lists them) |
| `names` | array of string |  |  | no | The model's annotations by the names the drawing query lists; all of the view's when left out |

## Example

```json
{
  "cmd": "keep_drawing_model_items",
  "drawing": "D1",
  "view": 1
}
```

## Result

`annotations` (the new ids), `kept`; one undo step `Keep Offset1 in Drawing1`, `Keep 3 model annotations in Drawing1`

## Refusals and errors

- Its picks are the model's picks as the view picks them: an edge by its name (with the end or middle at the measured point where there is one), a round face by its name, a planar face at the measured point on it (`on_face`), a vertex as the end of an edge there; refused (with why) for construction geometry or a whole body, for a view that does not draw it, and for a datum letter the drawing has already.

## In the reference

**Kept as the drawing's own.** `keep_drawing_model_items` makes each model annotation the view draws an annotation of that view, of the type that drew it, with its format, tolerance, letter, frame or words, and `kept_from` (the model annotation's name; a rename in the model follows it, in the same undo step), so that it is moved, dragged and edited as the drawing's own without changing the model. Its picks are the model's picks as the view picks them: an edge by its name (with the end or middle at the measured point where there is one), a round face by its name, a planar face at the measured point on it (`on_face`), a vertex as the end of an edge there; refused (with why) for construction geometry or a whole body, for a view that does not draw it, and for a datum letter the drawing has already. A kept note keeps its words as they were. A hole callout is kept as the drawing's own `hole_callout` on the same pick (Hole callouts), not as a note of its words: it follows the hole and takes Text Before, Text After and Replace Value. Files: an annotation's `kept_from`, left out when none.

## Also described in

- [The model's items in drawing views](../topics/the-models-items-in-drawing-views.md)
- [Annotations on drawing views › Hole callouts on drawing views](../topics/annotations-on-drawing-views.md#hole-callouts-on-drawing-views)
- [Annotations on drawing views › Colours, letters and hidden annotations](../topics/annotations-on-drawing-views.md#colours-letters-and-hidden-annotations)
