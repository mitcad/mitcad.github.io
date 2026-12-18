# `delete_parameter`

Deletes a user parameter no expression uses.

A command of [Commands › Timeline and parameters](../topics/commands.md#timeline-and-parameters). Run as `{"cmd": "delete_parameter", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | yes | The parameter by its name |

## Example

```json
{
  "cmd": "delete_parameter",
  "name": "w"
}
```

## Also described in

- [Queries](../topics/queries.md)
- [Feature definitions › equation_curve](../topics/feature-definitions.md#equation_curve)
- [CAM: setups, operations and machines › Values, ids and messages](../topics/cam-setups-operations-and-machines.md#values-ids-and-messages)
- [Optimize Design: unused resources](../topics/optimize-design-unused-resources.md)
