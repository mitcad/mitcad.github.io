# `material_conflicts`

Lists the bodies whose appearance was set by hand and would change with a material.

A query of [Materials](../topics/materials.md). Asked as `{"query": "material_conflicts", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `bodies` |  |  |  |  |  |
| `material` |  |  |  | no | (null: their components' default) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "bodies": [
    "F2.b0"
  ],
  "material": null,
  "query": "material_conflicts"
}
```

## Result

`bodies`: `{uid, name, appearance}` of those whose appearance was set by hand and would change: the new material does not offer it

## Also described in

- [A filament's colour is its appearance](../topics/a-filaments-colour-is-its-appearance.md)
- [Materials › A body's appearance and its material](../topics/materials.md#a-bodys-appearance-and-its-material)
