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

The reference has no example of it.

## Result

`bodies`: `{uid, name, appearance}` of those whose appearance was set by hand and would change

## In the reference

- **Appearance:** setting a body's material sets its appearance to the material's (`appearance: "replace"`), keeps the body's (`"keep"`), or, left out, replaces it unless the body's appearance was set by hand: it has one, and it is not the appearance of the material it is made of. The `bodies` query marks such a body `appearance_set_by_hand`; the application asks before replacing one (`material_conflicts`). A component's default material does not change its bodies' appearances.

## Also described in

- [Materials](../topics/materials.md)
- [A filament's colour is its appearance](../topics/a-filaments-colour-is-its-appearance.md)
