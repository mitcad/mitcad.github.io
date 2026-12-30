# `drafting_properties`

Gives the properties 2D drafting entities share (layer, color, line type, line weight, line type scale, transparency; null where they differ) and, for one entity, its own geometry values as the drawing shows them and its color, line type and line weight as drawn.

A query of [2D drafting › Layers, line types and the Properties palette › `drafting_properties`](../topics/2d-drafting.md#drafting_properties). Asked as `{"query": "drafting_properties", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "drawing": "D1",
  "handles": [
    "2A"
  ],
  "query": "drafting_properties",
  "sheet": 0
}
```

## In the reference

```json
{"query": "drafting_properties", "drawing": "D1", "sheet": 0, "handles": ["2A"]}
```

- `count` (the entities found), `handles` (theirs, the handles not found in the space left out), `type` (their DXF type when they share one), and the properties they share, null where they differ: `layer` (its name), `color` with `color_name`, `linetype` (`ByLayer`, `ByBlock` or its name), `lineweight` with `lineweight_name`, `linetype_scale`, `transparency`; `locked` (one is on a locked layer).
- For one entity also `handle`, `drawn` (`rgb`, `linetype`, `lineweight_name` as drawn, by layer resolved) and `geometry`: rows of `key`, `label`, `kind` (`length`, `angle`, `sweep`, `area`, `number`, `point`, `text`), `value`, `shown` (in the drawing's formats, as it can be typed again) and `editable`. A line has `start`, `end`, `length` (editable along its direction), `angle`, `delta_x`, `delta_y`; a circle `center`, `radius`, `diameter`, `circumference`, `area`; an arc `center`, `radius`, `start_angle`, `end_angle`, `total_angle`, `arc_length`; an ellipse `center` and its radii; a point `at`; a polyline `vertices`, `width`, `length` and, closed, `area`; a construction line or ray `base`, `angle`; a text `text`, `at`, `height`, `rotation` (a multiline text also `width`); a block reference `at`, `rotation`, `scale_x`, `scale_y`.
- `selected`, `types`, `rows` (every type's own rows), `transparency_name` and plot styles: "The Properties palette by entity kind" below.

## Also described in

- [2D drafting › Layers, line types and the Properties palette › `drafting_set_properties`](../topics/2d-drafting.md#drafting_set_properties)
- [2D drafting: defaults of new entities](../topics/2d-drafting-defaults-of-new-entities.md)
