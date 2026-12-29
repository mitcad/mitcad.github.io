# `rename_feature`

Renames a feature.

A command of [Commands › Timeline and parameters](../topics/commands.md#timeline-and-parameters). Run as `{"cmd": "rename_feature", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | yes | Its new name |
| `uid` | string |  |  | yes | The feature |

## Example

```json
{
  "cmd": "rename_feature",
  "name": "Base",
  "uid": "F2"
}
```

## Also described in

- [Commands › Timeline and parameters › Feature names are not unique](../topics/commands.md#feature-names-are-not-unique)
- [The name a feature takes by default](../topics/the-name-a-feature-takes-by-default.md)
