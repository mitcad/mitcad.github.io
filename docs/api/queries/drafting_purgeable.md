# `drafting_purgeable`

Lists what a purge of every kind would remove from a drawing, round after round, the drawing left as it is: unused layers, line types, styles and blocks, empty groups, zero-length geometry and empty texts, each with its handle and name.

A query of [2D drafting › Purge, audit and overkill › `drafting_purgeable`](../topics/2d-drafting.md#drafting_purgeable). Asked as `{"query": "drafting_purgeable", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "drawing": "D1",
  "query": "drafting_purgeable"
}
```

## In the reference

```json
{"query": "drafting_purgeable", "drawing": "D1"}
```

- What `drafting_purge` of every kind (zero-length geometry and empty texts too) would remove, the drawing left as it is: `drawing`, `count`, `removed` as above.
