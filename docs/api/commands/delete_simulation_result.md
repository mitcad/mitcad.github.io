# `delete_simulation_result`

Deletes a kept result of a flow study. One undo step.

A command of [Simulation studies: parameters, kept results and ranges](../topics/simulation-studies-parameters-kept-results-and-ranges.md). Run as `{"cmd": "delete_simulation_result", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | yes | The propeller, pump, external flow (kind airflow) or aircraft (kind aerodynamics) study |
| `result` | string |  |  | yes | The kept result |

## Example

```json
{
  "cmd": "delete_simulation_result",
  "name": "Propeller1",
  "result": "Result 1"
}
```
