# `simulation_parameters`

Gives the design's parameters a study lists, such as a propeller, wind turbine, fan, pump, external flow or aircraft study, with their values now, their limits, and why one cannot be changed.

A query of [Simulation: parameters and kept results](../topics/simulation-parameters-and-kept-results.md). Asked as `{"query": "simulation_parameters", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `study` |  |  |  |  |  |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "query": "simulation_parameters",
  "study": "Propeller1"
}
```

## Result

`parameters`: `name`, `value`, `text`, `min`, `max`, `problem`
