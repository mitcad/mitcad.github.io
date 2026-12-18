# `body_material`

Gives the material of a body where an occurrence places it, and where it comes from: the body, its component's default or the print material.

A query of [Materials](../topics/materials.md). Asked as `{"query": "body_material", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `body` |  |  |  |  |  |
| `occurrence` |  |  |  |  | (the path that places it, `O1/O4` or names) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

The reference has no example of it.

## Result

the material's fields and `source`: `body`, `component` (with `component`, whose default it is) or `default` (with `print_material`, `id` and `name` of what a slicer gets meanwhile: the print default `pla`); `appearance_set_by_hand`

also `variant` (as `print_settings`', null: the base) for a material with variants

## Also described in

- [An assembly's Volume, Area and Mass as totals of its components](../topics/an-assemblys-volume-area-and-mass-as-totals-of-its-components.md)
- [New bodies take their source's material and appearance](../topics/new-bodies-take-their-sources-material-and-appearance.md)
- [Material targets](../topics/material-targets.md)
- [Print profiles](../topics/print-profiles.md)
- [Material and process notes](../topics/material-and-process-notes.md)
- [Bodies that differ from their component](../topics/bodies-that-differ-from-their-component.md)
