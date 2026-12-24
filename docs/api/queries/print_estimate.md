# `print_estimate`

Estimates what printing bodies takes: volumes, filament length and mass, and cost.

A query of [Print analysis](../topics/print-analysis.md). Asked as `{"query": "print_estimate", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `bodies` |  |  |  |  | the `estimate` fields (`enabled` taken and ignored) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "bodies": [
    "F2.b0"
  ],
  "query": "print_estimate"
}
```

## Result

`volume`, `area` (mm³, mm²), `shell_volume`, `infill_volume`, `filament_volume` (mm³), `mass` (g), `length` (m of filament), `cost` (or `null` without a price), `material` (its name; the names of several, comma-separated), `material_id` (`null` for several), `density` (g/cm³; of several, the filament's mean), and `bodies`: the same per body with `body` and `name`

## Also described in

- [Infill Zones: infill_zones](../topics/infill-zones-infill_zones.md)
- [Materials › What a body is made of](../topics/materials.md#what-a-body-is-made-of)
- [Simulation studies: print strength](../topics/simulation-studies-print-strength.md)
