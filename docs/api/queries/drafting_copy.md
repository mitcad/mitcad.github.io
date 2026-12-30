# `drafting_copy`

Copies 2D drafting entities of a drawing's model space, or of a sheet's paper space, with a base point and the layers, styles and blocks they need, as a clip that drafting_paste pastes into any drawing of any design.

A query of [2D drafting › The command line's clipboard › `drafting_copy`](../topics/2d-drafting.md#drafting_copy). Asked as `{"query": "drafting_copy", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "base": [
    0,
    0
  ],
  "drawing": "D1",
  "handles": [
    "2A",
    "2B"
  ],
  "query": "drafting_copy",
  "sheet": 0
}
```

## In the reference

```json
{"query": "drafting_copy", "drawing": "D1", "sheet": 0,
 "handles": ["2A", "2B"], "base": [0, 0]}
```

- `drawing`: by id or name; `sheet` (from 0) its paper space, left out the model space. `handles`: the entities to copy, each in that space. `base`: the base point; left out, the lower left corner of their extents.
- Answer: `drawing`, `clip` (as above) and `left_out`.

## Also described in

- [2D drafting › The command line's clipboard › `drafting_paste`](../topics/2d-drafting.md#drafting_paste)
- [2D drafting › Sketch interop › `drafting_to_sketch`](../topics/2d-drafting.md#drafting_to_sketch)
