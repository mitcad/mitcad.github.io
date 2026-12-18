# `rename_group`

Renames a timeline group.

A command of [Commands › Timeline and parameters](../topics/commands.md#timeline-and-parameters). Run as `{"cmd": "rename_group", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | yes | The timeline group by its name |
| `new_name` | string |  |  | yes | Its new name |

## Example

```json
{
  "cmd": "rename_group",
  "name": "Base",
  "new_name": "Housing"
}
```
