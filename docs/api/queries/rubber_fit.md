# `rubber_fit`

Gives a rubber's constants for a nonlinear study, of a material or of values to try: fitted to a tensile test's curve, with the law drawn over the measured points, the stretches it holds for and how the other laws fit, or estimated from a Shore A hardness.

A query of [Rubber in nonlinear studies](../topics/rubber-in-nonlinear-studies.md). Asked as `{"query": "rubber_fit", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `material` |  |  |  |  | (an id of the design) or `rubber` (the object above, to try before a material has it; `poissons_ratio`) |
| `units` |  |  |  | no | (`metric`, the default: MPa; `imperial`: psi) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "material": "strip",
  "query": "rubber_fit",
  "units": "metric"
}
```

## Result

`law`, `title`, `source` (`constants`, `curve`, `shore_a`), `estimate` and `estimate_source`, `constants`, `shear_modulus`, `youngs_modulus`, `poissons_ratio`, `bulk_modulus`, `range` (the curve's lowest and highest stretch) and `holds_to` (null when not known), `deviation` (the largest from a point, a share of its stress), `measured` and `fitted` (`[stretch, stress]` points to draw), `unit`, and with a curve `laws`: each law's `deviation` or `problem`

## Refusals and errors

- Values that give no usable law are refused in the words of `edit_material`.

## In the reference

A material's `rubber` gives the law a nonlinear study calculates a body of rubber or TPU by; with it, or without, a nonlinear study with large displacements takes contacts that open and slide:

```json
{"query": "rubber_fit", "material": "strip", "units": "metric"}
```

Values that give no usable law are refused in the words of `edit_material`. The Materials window's Rubber group tries what is typed with this query.

## Also described in

- [Rubber in nonlinear studies](../topics/rubber-in-nonlinear-studies.md)
