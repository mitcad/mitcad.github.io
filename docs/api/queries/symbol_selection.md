# `symbol_selection`

Gives what a selection of a sketch or a drawing would be as a symbol: its base point, its picture, how much of it cannot go into a symbol and the block's name when it is one block.

A query of [The Symbol Library › `symbol_selection` query](../topics/the-symbol-library.md#symbol_selection-query). Asked as `{"query": "symbol_selection", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "drawing": "D1",
  "handles": [
    "2A",
    "2B"
  ],
  "query": "symbol_selection"
}
```

## In the reference

What a selection would be as a symbol, as Export as Symbol starts with.

```json
{"query": "symbol_selection", "drawing": "D1", "handles": ["2A", "2B"]}
```

- `sketch` and `items`, or `drawing`, `sheet` and `handles`; `base`: the base point (when left out the selection's middle, or its block's own); `pixels` as above.
- Answer: `base`, `rect` and `draw` about it, `left_out` (what cannot be in a symbol) and `name` (its block's when the selection is one block, else null).
