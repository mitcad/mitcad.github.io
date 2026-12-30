# `set_component_material`

Sets a component's default material for its bodies without one of their own.

A command of [Materials](../topics/materials.md). Run as `{"cmd": "set_component_material", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `component` | string |  |  | yes | The component by uid (C0 the root) or name |
| `appearance_id` | string |  |  | no | One of the material's appearances for its bodies without one of their own; left out: the material's default |
| `library` | one of `base`, `user`, `project` |  |  | no | The material is that library's item, copied into the design (or its copy reused) in the same undo step |
| `material` | string or null |  |  | no | A material's id (with library: that library's item); null or left out: none of its own |
| `project` | string |  |  | no | The project's folder, when the design is in one (the project library's place) |

## Example

```json
{
  "cmd": "set_component_material",
  "component": "C0",
  "material": "pla"
}
```

## Result

`{}`; undo step `Set Default Material of Arm` unless nothing changes; a library's item is copied in first (or the design's copy of it reused) in the same step

## Refusals and errors

- `component` (uid, `C0` the root, or name), `material` (an id, or null: none of its own), `appearance_id` (one of the material's appearances for the component's bodies without one of their own; left out: the material's default; refused without a material), `library` (`base`, `user`, `project`: `material` is that library's item), `project`

## Also described in

- [Discard History](../topics/discard-history.md)
- [Component libraries › Materials of inserted components](../topics/component-libraries.md#materials-of-inserted-components)
- [A filament's colour is its appearance](../topics/a-filaments-colour-is-its-appearance.md)
- [Materials › A body's appearance and its material](../topics/materials.md#a-bodys-appearance-and-its-material)
- [Materials › Material targets](../topics/materials.md#material-targets)
- [The material new designs start with](../topics/the-material-new-designs-start-with.md)
