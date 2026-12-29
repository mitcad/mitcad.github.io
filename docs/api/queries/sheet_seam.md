# `sheet_seam`

Gives the two boundaries of the seam two panels of a sheet-metal body share, the stationary one first.

A query of [Queries › sheet_seam](../topics/queries.md#sheet_seam). Asked as `{"query": "sheet_seam", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "body": "F3.b0",
  "moving": {
    "feature": "F3",
    "slot": 1
  },
  "query": "sheet_seam",
  "stationary": {
    "feature": "F3",
    "slot": 0
  }
}
```

## In the reference

```json
{"query": "sheet_seam","body":"F3.b0","stationary":{"feature":"F3","slot":0},"moving":{"feature":"F3","slot":1}}
```

The two boundaries of the registered seam two panels of a sheet body share (a coplanar seam a Bend can fold), the `stationary` panel's first. No such seam, or several, fail. It is an MCP read-only query.

## Also described in

- [Sheet-metal bodies › The sheet-metal command UI](../topics/sheet-metal-bodies.md#the-sheet-metal-command-ui)
- [Queries › sheet_reference](../topics/queries.md#sheet_reference)
