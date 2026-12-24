# `simulation_range_estimate`

Tells before a parameter's range is solved how many steps it has and about how many seconds they take together, and refuses a range that cannot be solved in words.

A query of [Simulation studies: parameters, kept results and ranges](../topics/simulation-studies-parameters-kept-results-and-ranges.md). Asked as `{"query": "simulation_range_estimate", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `study` |  |  |  |  |  |
| `parameters` |  |  |  |  |  |
| `gpu` |  |  |  |  |  |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "parameters": [
    {
      "first": "120 mm",
      "last": "180 mm",
      "parameter": "Pitch",
      "steps": 5
    }
  ],
  "query": "simulation_range_estimate",
  "study": "Propeller1"
}
```

## Result

`steps`, `seconds`, `note`

## Refusals and errors

- Tells before a parameter's range is solved how many steps it has and about how many seconds they take together, and refuses a range that cannot be solved in words.
