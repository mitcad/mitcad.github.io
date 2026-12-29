# `set_simulation_parameters`

Sets the design's parameters a flow study lists, in place of those it has. Refused: an unknown parameter, a text, a measured one, and one an expression drives (with what drives it). One undo step that recomputes nothing.

A command of [Simulation studies: parameters, kept results and ranges](../topics/simulation-studies-parameters-kept-results-and-ranges.md). Run as `{"cmd": "set_simulation_parameters", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | yes | The propeller, pump, external flow (kind airflow) or aircraft (kind aerodynamics) study |
| `parameters` | array of string |  |  | yes | The parameters by name, in the order they are shown; [] for none |

## Example

```json
{
  "cmd": "set_simulation_parameters",
  "name": "Propeller1",
  "parameters": [
    "Pitch",
    "Chord"
  ]
}
```

## Result

parameters.

`parameters`

## Refusals and errors

- Refused: an unknown parameter, a text, a measured one, and one an expression drives (with what drives it).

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

- [Simulation studies: parameters, kept results and ranges](../topics/simulation-studies-parameters-kept-results-and-ranges.md)
