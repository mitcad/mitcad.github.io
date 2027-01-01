# `rename_simulation_result`

Gives a kept result of a flow study another name. One undo step.

A command of [Simulation: parameters and kept results](../topics/simulation-parameters-and-kept-results.md). Run as `{"cmd": "rename_simulation_result", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | yes | The study, such as a propeller, wind turbine, fan, pump, external flow (kind airflow) or aircraft (kind aerodynamics) study, or a static study |
| `new_name` | string |  |  | yes | Its new name, free in the study |
| `result` | string |  |  | yes | The kept result |

## Example

```json
{
  "cmd": "rename_simulation_result",
  "name": "Propeller1",
  "new_name": "Pitch 150",
  "result": "Result 1"
}
```

## Result

result (the name).

`result`
