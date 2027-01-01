# `change_simulation_parameters`

Changes parameters a flow study lists: the ordinary parameter edit, so the design itself changes and the study's results are out of date. One undo step for all of them (none when nothing changes).

A command of [Simulation: parameters and kept results](../topics/simulation-parameters-and-kept-results.md). Run as `{"cmd": "change_simulation_parameters", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | yes | The study, such as a propeller, wind turbine, fan, pump, external flow (kind airflow) or aircraft (kind aerodynamics) study, or a static study |
| `values` | object |  |  | yes | The new value of each parameter by its name |

## Example

```json
{
  "cmd": "change_simulation_parameters",
  "name": "Propeller1",
  "values": {
    "Pitch": "160 mm"
  }
}
```

## Result

changed (the parameters whose values changed, those that follow among them).

`changed`
