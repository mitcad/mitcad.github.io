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

```json
{
  "body": "F2.b0",
  "query": "body_material"
}
```

## Result

the material's fields and `source`: `body` (with `made_from`, the body whose material it is, when the body takes the material of the body it was made from), `component` (with `component`, whose default it is) or `default` (the built-in default's fields, steel, which stands for a density only: the body has no material; with `print_material`, `id` and `name` of what a slicer gets meanwhile: the print default `pla`); `appearance_set_by_hand`; for a material with variants `variant` (as `print_settings`' `filament` gives it, null: the base)

## Also described in

- [Physical Properties › Volume, Area and Mass of a component](../topics/physical-properties.md#volume-area-and-mass-of-a-component)
- [Bodies › New bodies take their source's material and appearance](../topics/bodies.md#new-bodies-take-their-sources-material-and-appearance)
- [Bodies › Bodies that differ from their component](../topics/bodies.md#bodies-that-differ-from-their-component)
- [CAM: the stock is a material of the design](../topics/cam-the-stock-is-a-material-of-the-design.md)
- [Print profiles › Export to a slicer](../topics/print-profiles.md#export-to-a-slicer)
- [A filament's variants per printer and nozzle](../topics/a-filaments-variants-per-printer-and-nozzle.md)
- [Bodies that differ from their component](../topics/bodies-that-differ-from-their-component.md)
- [Materials › A body's appearance and its material](../topics/materials.md#a-bodys-appearance-and-its-material)
- [Materials › Material targets](../topics/materials.md#material-targets)
- [Material and process notes](../topics/material-and-process-notes.md)
- [What a material cuts like](../topics/what-a-material-cuts-like.md)
