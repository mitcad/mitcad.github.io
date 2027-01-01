# `use_simulation_values`

Puts the parameters' values of a kept result, or of a step of the study's last range, back into the design, and the angle and the speed of a static study's Aircraft Loads into them. Refused where the design has a parameter no more, an expression drives it now or its limits do not take the value. One undo step (none when the design has the values).

A command of [Simulation: parameters and kept results](../topics/simulation-parameters-and-kept-results.md). Run as `{"cmd": "use_simulation_values", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | yes | The study, such as a propeller, wind turbine, fan, pump, external flow (kind airflow) or aircraft (kind aerodynamics) study, or a static study |
| `result` | string |  |  | no | The kept result |
| `step` | integer |  |  | no | The step of the study's last range (simulation_range), from 1 |

## Example

```json
{
  "cmd": "use_simulation_values",
  "name": "Propeller1",
  "result": "Pitch 150"
}
```

```json
{
  "cmd": "use_simulation_values",
  "name": "Propeller1",
  "step": 3
}
```

## Result

changed. Give either result or step.

`changed`

## Refusals and errors

- Refused where the design has a parameter no more, an expression drives it now or its limits do not take the value.

## In the reference

```json
{"cmd": "set_simulation_parameters", "name": "Propeller1", "parameters": ["Pitch"]}
{"cmd": "solve_simulation_range", "name": "Propeller1",
 "parameters": [{"parameter": "Pitch", "first": "120 mm", "last": "180 mm", "steps": 5}]}
{"query": "simulation_range", "study": "Propeller1", "best_by": "efficiency"}
{"cmd": "use_simulation_values", "name": "Propeller1", "step": 4}
```

`mitcad-cli simulate <design> <study> --range "Pitch=120 mm:180 mm:5"` solves a range of a saved design whose study lists the parameter.

## Also described in

- [Simulation: parameters and kept results](../topics/simulation-parameters-and-kept-results.md)
- [Simulation: aircraft loads](../topics/simulation-aircraft-loads.md)
