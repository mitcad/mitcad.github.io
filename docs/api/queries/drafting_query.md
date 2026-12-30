# `drafting_query`

Lists the 2D drafting entities of a drawing's model space, or of a sheet's paper space, inside a window, or with crossing also those it crosses, as the design file keeps them: only those of given types or on a layer if asked, a page at a time with the total count.

A query of [2D drafting › Model space and paper spaces › `drafting_query`](../topics/2d-drafting.md#drafting_query). Asked as `{"query": "drafting_query", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "drawing": "D1",
  "query": "drafting_query",
  "window": [
    [
      0,
      0
    ],
    [
      100,
      50
    ]
  ]
}
```

## Refusals and errors

- Filters and pages: `types` (DXF types, `["LINE", "ARC"]`, without case) and `layer` (by name or handle; refused in words for a layer the drawing lacks) keep only those; `offset` (from 0) and `limit` give a page of what matches.

## In the reference

```json
{"query": "drafting_query", "drawing": "D1", "window": [[0, 0], [100, 50]]}
```

- The space's `entities` inside the window (two opposite corners), in draw order; with `"crossing": true` also those the window crosses.
- Filters and pages: `types` (DXF types, `["LINE", "ARC"]`, without case) and `layer` (by name or handle; refused in words for a layer the drawing lacks) keep only those; `offset` (from 0) and `limit` give a page of what matches. With any of them the answer also has `total` (how many match) and `offset`. MCP's `model_query` gives at most 500 entities unless `limit` is given (Drafting by agents and mitcad-cli).
