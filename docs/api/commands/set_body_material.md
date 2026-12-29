# `set_body_material`

Sets a body's material, from the design or a library, with its appearance or keeping the body's.

A command of [Materials](../topics/materials.md). Run as `{"cmd": "set_body_material", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `uid` | string |  |  | yes | The body |
| `appearance` | one of `replace`, `keep` |  |  | no | replace: the material's appearance becomes the body's; keep: the body keeps its own; left out: replace unless set by hand |
| `appearance_id` | string |  |  | no | Instead of appearance: one of the material's appearances for the body (one it does not offer yet joins its list) |
| `expression` | string |  |  | no | Instead of material: an expression whose text names it, which it then follows (model_reference {"section": "Bindings: values from expressions"}); "" removes it |
| `library` | one of `base`, `user`, `project` |  |  | no | The material is that library's item, copied into the design (or its copy reused) in the same undo step |
| `material` | string or null |  |  | no | A built-in or design material's id (with library: that library's item); null: its component's default |
| `project` | string |  |  | no | The project's folder, when the design is in one (the project library's place) |

## Example

```json
{
  "cmd": "set_body_material",
  "material": "pla",
  "uid": "F2.b0"
}
```

```json
{
  "appearance": "keep",
  "cmd": "set_body_material",
  "material": null,
  "uid": "F2.b0"
}
```

## Result

`{}`; undo step `Set Material of Body1` (material, appearance and the material's grown list together; a library's item copied in, or the design's copy of it reused, in the same step); nothing recomputed; the body must exist at the marker

## Refusals and errors

- `uid`, `material` (a built-in id below or one of the design's materials; with `library` that library's item; null: none of its own), `appearance` (`replace`: the material's appearance becomes the body's; `keep`: the body keeps its own; left out: replace unless the body's appearance was set by hand), or `appearance_id` (instead of `appearance`, refused together: the appearance for the body, one the material offers or one that joins its list), `library` (`base`, `user`, `project`), `project`, or `expression` (a text: a material id, else the name of one material; [Bindings](../topics/bindings-values-from-expressions.md))

## Also described in

- [Bindings: values from expressions](../topics/bindings-values-from-expressions.md)
- [Bodies › New bodies take their source's material and appearance](../topics/bodies.md#new-bodies-take-their-sources-material-and-appearance)
- [Wing Structure: ribs and spars made to a wing › Bodies, components and materials](../topics/wing-structure-ribs-and-spars-made-to-a-wing.md#bodies-components-and-materials)
- [Component libraries › Materials of inserted components](../topics/component-libraries.md#materials-of-inserted-components)
- [Import and export › .f3d import with the timeline › Appearances and materials of an .f3d file](../topics/import-and-export.md#appearances-and-materials-of-an-f3d-file)
- [CAM: the stock is a material of the design](../topics/cam-the-stock-is-a-material-of-the-design.md)
- [A filament's colour is its appearance](../topics/a-filaments-colour-is-its-appearance.md)
- [Casework](../topics/casework.md)
- [Appearances](../topics/appearances.md)
- [Materials › What a body is made of](../topics/materials.md#what-a-body-is-made-of)
- [Materials › A body's appearance and its material](../topics/materials.md#a-bodys-appearance-and-its-material)
- [Materials › Material targets](../topics/materials.md#material-targets)
