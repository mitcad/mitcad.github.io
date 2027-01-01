# `delete_simulation_result`

Deletes a kept result of a flow study. One undo step.

A command of [Simulation: parameters and kept results](../topics/simulation-parameters-and-kept-results.md). Run as `{"cmd": "delete_simulation_result", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | yes | The study, such as a propeller, wind turbine, fan, pump, external flow (kind airflow) or aircraft (kind aerodynamics) study, or a static study |
| `result` | string |  |  | yes | The kept result |

## Example

```json
{
  "cmd": "delete_simulation_result",
  "name": "Propeller1",
  "result": "Result 1"
}
```
