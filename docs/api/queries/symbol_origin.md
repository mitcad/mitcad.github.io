# `symbol_origin`

Tells which of the selected block references or sketch block instances were placed from a symbol library, with the symbol's version when placed and its latest version.

A query of [The Symbol Library › `symbol_origin` query](../topics/the-symbol-library.md#symbol_origin-query). Asked as `{"query": "symbol_origin", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "drawing": "D1",
  "handles": [
    "2C"
  ],
  "query": "symbol_origin"
}
```

## In the reference

Where placed blocks come from.

```json
{"query": "symbol_origin", "drawing": "D1", "handles": ["2C"]}
```

- `sketch` and `instances`, or `drawing`, `sheet` and `handles`.
- Answer: `placed`, one for each that was placed from a library: `handle` or `instance`, `library`, `id`, `version` (as placed), `name` and `latest` (its library's version now; null when the library has it no more).
