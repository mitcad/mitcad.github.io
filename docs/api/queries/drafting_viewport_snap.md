# `drafting_viewport_snap`

Gives the drafted item and its point that a click on a model space view of a sheet takes: the nearest end, middle, center or insertion point of its 2D drafting, a block reference's too, and where that lies on the sheet.

A query of [Leaders and offsets between a sheet's views › `drafting_viewport_snap` query](../topics/leaders-and-offsets-between-a-sheets-views.md#drafting_viewport_snap-query). Asked as `{"query": "drafting_viewport_snap", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "at": [
    150,
    120
  ],
  "drawing": "D1",
  "query": "drafting_viewport_snap",
  "view": 2
}
```

## Refusals and errors

- Refused for a view that shows no drafting.

## In the reference

```json
{"query": "drafting_viewport_snap", "drawing": "D1", "view": 2, "at": [150, 120]}
```

The point of the drafting a click on a model space view takes, as a link's point does: the nearest end, middle, centre, quadrant, node, crossing or insertion point of the drafting it shows (the entities of block references too, not those on a layer the view freezes) within `aperture` paper millimetres (2 when left out). Answer: `entity` (the drafted item's handle; a block reference's own for a point of its block; `null` where nothing is near), `point` (the model space point, the drawing's unit), `at` (where it is on the sheet) and `snap` (its object snap). Refused for a view that shows no drafting.

A model space view is placed by one of its points too: `anchor` (`{"model": [x, y], "at": [x, y]}`) of `drafting_add_viewport` and `drafting_edit_viewport` puts that point of the model space on that sheet point, instead of the view's middle on `place` ([the model space on a sheet](../topics/2d-drafting-the-model-space-on-a-sheet.md)). It places once: the view can be moved freely afterwards, unless an offset holds it.

The application: app/COMMANDS.md.

## Also described in

- [Leaders and offsets between a sheet's views](../topics/leaders-and-offsets-between-a-sheets-views.md)
- [2D drafting: the model space on a sheet](../topics/2d-drafting-the-model-space-on-a-sheet.md)
