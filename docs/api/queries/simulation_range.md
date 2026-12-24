# `simulation_range`

Gives a flow study's last range of a parameter: each finished step's values, numbers and curves or its failure in words, how far it came, and the best step by a number you name (highest or lowest).

A query of [Simulation studies: parameters, kept results and ranges](../topics/simulation-studies-parameters-kept-results-and-ranges.md). Asked as `{"query": "simulation_range", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `study` |  |  |  |  |  |
| `best_by` |  |  |  |  |  |
| `goal` |  |  |  |  | (`highest`, `lowest`) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "best_by": "efficiency",
  "query": "simulation_range",
  "study": "Propeller1"
}
```

## Result

`solved`, `current`, `ended`, `steps`, `range`, `rows`, `best` and the columns below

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
