# `drafting_quick_select_choices`

Gives what Quick Select offers in a drawing's model space or a sheet's paper space for the choices made so far: how many entities are selected, the object types there, the chosen type's properties, the operators that compare the chosen property and the values it can be chosen from.

A query of [2D drafting: the Quick Select and Image Adjust dialogs › `drafting_quick_select_choices` query](../topics/2d-drafting-the-quick-select-and-image-adjust-dialogs.md#drafting_quick_select_choices-query). Asked as `{"query": "drafting_quick_select_choices", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "drawing": "D1",
  "property": "layer",
  "query": "drafting_quick_select_choices",
  "scope": "space",
  "type": "CIRCLE"
}
```

## In the reference

```json
{"query": "drafting_quick_select_choices", "drawing": "D1",
 "scope": "space", "type": "CIRCLE", "property": "layer"}
```

- `drawing`, `sheet` (its paper space; left out, the model space) as `drafting_select`; `scope` (`space`, the default, or `selection`), `type` (a DXF type; left out or `multiple`, every type) and `property` (left out, or one the type has not: the type's first) as Quick Select's `filter` has them.
- Answer: `drawing`; `selected` (how many entities are selected in the space: *Current Selection* is offered when there are some); `scope`; `types` (the object types of the space or the selection, each `type` and `name` as the Properties palette names it); `type` (the type chosen, null for every type); `properties` (`id`, `label`: the common ones, the type's name or style, its own values); `property` (the one chosen); `operators` (`id`, `label`: those that compare it); `values` (the texts the value can be chosen from, each as Quick Select reads it: the drawing's layers; `ByLayer`, `ByBlock` and the line types; the line weights `ByLayer`, `ByBlock`, `Default` and the standard weights in millimeters; the colors `ByLayer`, `ByBlock`, the standard colors by name and the other colors the entities of the type there have; a transparency's `ByLayer` and `ByBlock`; a block reference's blocks, a hatch's patterns, an image's files; the type's styles; empty where the value is typed: numbers, texts, points, more than 1 000 values).
- It changes nothing and makes no undo step.

## Also described in

- [2D drafting: the Quick Select and Image Adjust dialogs](../topics/2d-drafting-the-quick-select-and-image-adjust-dialogs.md)
