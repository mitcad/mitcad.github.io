# `symbol_picture`

Gives a library symbol drawn about its base point as lines, fills and texts, with its extents and unit and, when asked, the outline a sketch takes of it and how much a sketch leaves out.

A query of [The Symbol Library › `symbol_picture` query](../topics/the-symbol-library.md#symbol_picture-query). Asked as `{"query": "symbol_picture", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "pixels": 64,
  "query": "symbol_picture",
  "sketch": true,
  "symbol": "mitcad:Lamp"
}
```

## In the reference

A symbol drawn about its base point.

```json
{"query": "symbol_picture", "symbol": "mitcad:Lamp", "pixels": 64,
 "sketch": true}
```

- `pixels`: how large it is painted (the fineness of its curves; 200 when left out). `sketch`: also `outline`, the lines a sketch takes of it in millimeters, and `left_out`.
- Answer: `rect` (its extents), `draw` (`lines`, `fills`, `dots`, `texts`, as the drafting view's groups) and `mm_per_unit`.
