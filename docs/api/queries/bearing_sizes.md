# `bearing_sizes`

Lists the printable bearing sizes, or those that fit a shaft or a hole of a diameter with a clearance.

A query of [Printable bearings](../topics/printable-bearings.md). Asked as `{"query": "bearing_sizes", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `fit` | value | mm |  |  | (`bore` for a shaft, `outside` for a hole) with `diameter` and `clearance` (0.5 mm), or neither |
| `series` |  |  |  | no | (optional) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "clearance": 0.5,
  "diameter": 8,
  "fit": "bore",
  "query": "bearing_sizes"
}
```

## Result

`sizes`: `designation`, `series`, `bore`, `outside_diameter`, `width`, `flange` (`diameter`, `thickness`, or null); with `fit` those within `clearance` of `diameter`, the nearest first
