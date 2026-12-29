# `solve_simulation_range`

Solves a flow study over a range of one or two of the parameters it lists, on a copy of the design: the design, its undo history and the study's present result stay as they are. The steps are solved one at a time, the first parameter the slower one; ask simulation_range_estimate first for how many and how long. A step that cannot be made or solved is a row with its failure in words.

A command of [Simulation studies: parameters, kept results and ranges](../topics/simulation-studies-parameters-kept-results-and-ranges.md). Run as `{"cmd": "solve_simulation_range", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | yes | The propeller, pump, external flow (kind airflow) or aircraft (kind aerodynamics) study |
| `parameters` | array of object |  |  | yes | The range of one or two of the study's parameters, at most 200 steps in all |
| `cache` | string |  |  | no | A results folder: each step's results are taken from it when it has them and written to it (writes files) |
| `gpu` | boolean |  | `true` | no | Whether an external flow may be solved on the GPU; false: the CPU only |

## Example

```json
{
  "cmd": "solve_simulation_range",
  "name": "Propeller1",
  "parameters": [
    {
      "first": "120 mm",
      "last": "180 mm",
      "parameter": "Pitch",
      "steps": 5
    }
  ]
}
```

## Result

study, ended ("done" or "cancelled"), steps, and per finished step the numbers and curves in the shape of simulation_comparison; simulation_range gives them again with the best step.

as `simulation_range`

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
- [Simulation studies: experimental](../topics/simulation-studies-experimental.md)
- [Simulation studies: whose results they are](../topics/simulation-studies-whose-results-they-are.md)
