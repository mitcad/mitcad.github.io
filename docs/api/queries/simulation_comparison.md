# `simulation_comparison`

Compares a flow study's kept results and its present one side by side: the parameters, the settings (those that differ are marked), every number by name with its unit and every curve, one value per result.

A query of [Simulation: parameters and kept results](../topics/simulation-parameters-and-kept-results.md). Asked as `{"query": "simulation_comparison", …}`.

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

- [Simulation: experimental](../topics/simulation-experimental.md)
- [Linked wings](../topics/linked-wings.md)
