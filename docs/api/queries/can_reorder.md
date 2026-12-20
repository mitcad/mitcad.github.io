# `can_reorder`

Tells whether a feature can move to a place in the timeline, and why not when it cannot.

A query of [Queries](../topics/queries.md). Asked as `{"query": "can_reorder", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `uid` |  |  |  |  |  |
| `index` |  |  |  |  |  |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "index": 1,
  "query": "can_reorder",
  "uid": "F4"
}
```

## Result

`ok`, and `error` (the reason `reorder_feature` would give) when not

## Also described in

- [Values](../topics/values.md)
- [Commands › Timeline and parameters](../topics/commands.md#timeline-and-parameters)
