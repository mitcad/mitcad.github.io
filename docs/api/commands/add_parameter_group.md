# `add_parameter_group`

Makes a group of user parameters, with the parent groups it lacks; a group may hold no parameter.

A command of [Commands › Timeline and parameters](../topics/commands.md#timeline-and-parameters). Run as `{"cmd": "add_parameter_group", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `group` | string |  |  | yes | Its path, nested with / (Cabinet/Doors) |

## Example

```json
{
  "cmd": "add_parameter_group",
  "group": "Cabinet/Doors"
}
```

## Result

group (its path).

`group`: its path

## Also described in

- [Parameters › Parameter groups](../topics/parameters.md#parameter-groups)
