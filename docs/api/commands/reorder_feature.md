# `reorder_feature`

Moves a feature to another timeline position; refused when it would come before what it depends on.

A command of [Commands › Timeline and parameters](../topics/commands.md#timeline-and-parameters). Run as `{"cmd": "reorder_feature", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `index` | integer |  |  | yes | Its new position (the number of features before it) |
| `uid` | string |  |  | yes | The feature |

## Example

```json
{
  "cmd": "reorder_feature",
  "index": 1,
  "uid": "F4"
}
```

## Refusals and errors

- `reorder_feature` refuses a position where a feature would come before something it refers to (the `can_reorder` query asks first).
- Moves a feature to another timeline position; refused when it would come before what it depends on.

## In the reference

- `reorder_feature` refuses a position where a feature would come before something it refers to (the `can_reorder` query asks first).

## Also described in

- [Values](../topics/values.md)
- [Commands › Timeline and parameters](../topics/commands.md#timeline-and-parameters)
- [Queries](../topics/queries.md)
- [Mount Component: patterns, the features of a mount](../topics/mount-component-patterns-the-features-of-a-mount.md)
- [Failed features in command results](../topics/failed-features-in-command-results.md)
- [Adding a feature in the middle of the timeline](../topics/adding-a-feature-in-the-middle-of-the-timeline.md)
