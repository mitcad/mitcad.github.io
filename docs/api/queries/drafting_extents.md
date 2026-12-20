# `drafting_extents`

Gives the extents of a drawing's model space, or of a sheet's paper space: two corners round what its entities take, null for an empty space.

A query of [2D drafting: the model space on a sheet › `drafting_extents` query](../topics/2d-drafting-the-model-space-on-a-sheet.md#drafting_extents-query). Asked as `{"query": "drafting_extents", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "drawing": "D1",
  "query": "drafting_extents"
}
```

```json
{
  "drawing": "D1",
  "query": "drafting_extents",
  "sheet": 0
}
```

## In the reference

```json
{"query": "drafting_extents", "drawing": "D1"}
{"query": "drafting_extents", "drawing": "D1", "sheet": 0}
```

`extents`: two corners round what the model space's entities take (the drawing's unit), or with `sheet` (from 0) its paper space's (sheet millimetres); `null` for an empty space (or one of only infinite lines). For Plot to Sheet's Extents and a Model Space View centred on the model.
