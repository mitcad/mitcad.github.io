# `simulation_comparison`

Compares a flow study's kept results and its present one side by side: the parameters, the settings (those that differ are marked), every number by name with its unit and every curve, one value per result.

A query of [Simulation studies: parameters, kept results and ranges](../topics/simulation-studies-parameters-kept-results-and-ranges.md). Asked as `{"query": "simulation_comparison", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `study` |  |  |  |  |  |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "query": "simulation_comparison",
  "study": "Propeller1"
}
```

## Result

`present`, `rows` and the columns below

## Also described in

- [Simulation studies: experimental](../topics/simulation-studies-experimental.md)
