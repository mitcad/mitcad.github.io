# `simulation_parameters`

Gives the design's parameters a propeller, pump, external flow or aircraft study lists, with their values now, their limits, and why one cannot be changed.

A query of [Simulation studies: parameters, kept results and ranges](../topics/simulation-studies-parameters-kept-results-and-ranges.md). Asked as `{"query": "simulation_parameters", …}`.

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
