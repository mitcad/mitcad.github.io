# `minimum_distance`

Gives the minimum distance between two selections, where it is and whether it keeps a clearance.

A query of [Minimum distance](../topics/minimum-distance.md). Asked as `{"query": "minimum_distance", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` |  |  |  |  | (a kept minimum distance), or `first`, `second` and `clearance` as above (a definition not kept: the application's panel before OK) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "clearance": 6,
  "first": [
    {
      "body": "F2.b0"
    }
  ],
  "query": "minimum_distance",
  "second": [
    {
      "occurrence": "O1"
    }
  ]
}
```

## Result

`distance` (mm, 0 where the selections touch or one lies inside the other), `points` ([the closest point on the first selection, the one on the second], design coordinates), `touching` (closer than 1e-6 mm), `inside`, `first` and `second` (the picks the points lie on: `pick`, the index of the selection's pick it comes from, its `body`, `face`, `edge`, `vertex`, `occurrence`, and the body's `name`), `pairs` (the pairs of picks), `measured` (the pairs measured); with a clearance `clearance` and `within_clearance` (true when the distance is less than the clearance)

## Also described in

- [Feature definitions › measured_parameter](../topics/feature-definitions.md#measured_parameter)
- [Analyses](../topics/analyses.md)
