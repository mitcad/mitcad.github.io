# `drafting_scales`

Lists a drawing's annotation scales (name, paper and drawing units, factor) and its current annotation scale, from which annotative text, dimensions, leaders, hatches and block references take the representation a view shows.

A query of [2D drafting › Annotation scaling › `drafting_scales`](../topics/2d-drafting.md#drafting_scales). Asked as `{"query": "drafting_scales", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "drawing": "D1",
  "query": "drafting_scales"
}
```

## In the reference

```json
{"query": "drafting_scales", "drawing": "D1"}
```

- `scales` (the list: `name`, `paper`, `drawing`, `factor`), `current` (the current annotation scale, the same fields), `own_list` (the drawing has a list of its own).

## Also described in

- [2D drafting › Annotation scaling › `drafting_annotation_scale`](../topics/2d-drafting.md#drafting_annotation_scale)
