# `recompute_times`

Lists how long each feature the last recompute evaluated took, in timeline order, and their sum.

A query of [Queries](../topics/queries.md). Asked as `{"query": "recompute_times", …}`.

## Fields

No fields.

## Example

```json
{
  "query": "recompute_times"
}
```

## Result

the features the last recompute evaluated (cache hits left out), in timeline order: `uid`, `name`, `type`, `ms` (wall time of its evaluation); and `ms`, their sum
