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
- [3D Equation Curve](../topics/3d-equation-curve.md)
- [CAM: setups, operations and machines](../topics/cam-setups-operations-and-machines.md)
