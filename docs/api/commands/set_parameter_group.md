# `set_parameter_group`

Moves user parameters into a group in one undo step (the group made when it does not exist), or out of their groups with "".

A command of [Commands › Timeline and parameters](../topics/commands.md#timeline-and-parameters). Run as `{"cmd": "set_parameter_group", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `names` | array of string |  |  | yes | The user parameters |
| `group` | string |  |  | no | The group's path; empty for none |

## Example

```json
{
  "cmd": "set_parameter_group",
  "group": "Cabinet",
  "names": [
    "width",
    "depth"
  ]
}
```

## Result

group.

`group`

## Also described in

- [Parameters › Parameter groups](../topics/parameters.md#parameter-groups)
- [A linked skeleton's parameters](../topics/a-linked-skeletons-parameters.md)
