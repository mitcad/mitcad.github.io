# `order_parameter_group`

Puts a group's own parameters and/or its subgroups in a new form order, in one undo step that recomputes nothing; those not listed follow in their order.

A command of [Commands › Timeline and parameters](../topics/commands.md#timeline-and-parameters). Run as `{"cmd": "order_parameter_group", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `group` | string |  |  | no | The group's path; "" for the top level (the parameters of no group and the groups at the top) |
| `parameters` | array of string |  |  | no | The group's own parameters in the new order |
| `subgroups` | array of string |  |  | no | Its subgroups' own names in the new order |

## Example

```json
{
  "cmd": "order_parameter_group",
  "group": "",
  "subgroups": [
    "Size",
    "Holes"
  ]
}
```

## Result

group.

`group`
