# `rename_parameter_group`

Renames a group of user parameters: its subgroups and the parameters in them follow. Refused when another group has the new path.

A command of [Commands › Timeline and parameters](../topics/commands.md#timeline-and-parameters). Run as `{"cmd": "rename_parameter_group", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `group` | string |  |  | yes | The group's path |
| `new_group` | string |  |  | yes | Its whole new path (Cabinet/Fronts) |

## Example

```json
{
  "cmd": "rename_parameter_group",
  "group": "Cabinet/Doors",
  "new_group": "Cabinet/Fronts"
}
```

## Result

group (the new path).

`group`: the new path

## Refusals and errors

- Refused when another group has the new path.

## Also described in

- [Parameters › Parameter groups](../topics/parameters.md#parameter-groups)
