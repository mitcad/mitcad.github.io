# `material_units`

Gives the units material properties are shown in: metric or imperial, and the temperature unit.

A query of [Material properties](../topics/material-properties.md). Asked as `{"query": "material_units", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `units` |  |  |  |  | (`metric` or `imperial`: the design's when left out) |
| `temperature` |  |  |  |  | (`C` or `F`, the preferred unit when left out) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "query": "material_units",
  "temperature": "F",
  "units": "imperial"
}
```

## Result

`units`, `temperature`, `quantities` (`density`, `stress`, `temperature`, `expansion`, `conductivity`, `strain` (the elongation, %), `specific_heat`, `ratio`: each `{symbol, scale, offset}`, a value in the model's unit shown as `value * scale + offset`: psi's scale is 145.0377), `properties` (`{key, name, group, group_title, quantity, unit}` in their order), `curves` (the stress–strain curve and the S-N curve, whose `strain_name` is Cycles, each `{key, name, group, group_title, strain_name, stress_name, strain_quantity, stress_quantity, unit, max_points}`, `unit` its stresses'), `printing` (the print settings' `temperature` and `bed_temperature`: `{key, name, quantity, unit}`)
