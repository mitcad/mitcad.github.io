# `delete_parameter_group`

Deletes a group of user parameters: its parameters move to its parent group (out of any group at the top) and its subgroups up a level; no parameter is deleted.

A command of [Commands › Timeline and parameters](../topics/commands.md#timeline-and-parameters). Run as `{"cmd": "delete_parameter_group", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `group` | string |  |  | yes | The group's path |

## Example

```json
{
  "cmd": "delete_parameter_group",
  "group": "Cabinet"
}
```

## Result

moved (the parameters that were in it).

`moved`: the parameters that were in it

## Also described in

- [Parameters › Parameter groups](../topics/parameters.md#parameter-groups)
