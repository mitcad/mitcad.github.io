# `set_body_material`

Sets a body's material, from the design or a library, with its appearance or keeping the body's.

A command of [Commands › Visibility and display](../topics/commands.md#visibility-and-display). Run as `{"cmd": "set_body_material", …}`.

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

undo step `Set Material of Body1` (material and appearance together); nothing recomputed

as `set_component_material` with a library; see Visibility and display

`expression`: a text: a material id, else the name of one material

Undo step: `Set Material of Body1`

`{}`; one undo step `Set Material of Body1` (with the material's list when it grows)

## Refusals and errors

- **A body's appearance.** A body has a material and one of its appearances: `set_body_material` takes `appearance_id`, the appearance for the body (Material ▸ PLA Basic ▸ Black), in the place of `appearance` (`replace` or `keep`, refused together).
- A *default* that is none of these (a slicer import or an older version wrote the item without it) refuses only a change that names it (`appearance`): `edit_material` and `create_material` with a `library` (a rename, a density, print settings, a Duplicate of the item) and `merge_materials` go on.

## In the reference

- **A body's appearance.** A body has a material and one of its appearances: `set_body_material` takes `appearance_id`, the appearance for the body (Material ▸ PLA Basic ▸ Black), in the place of `appearance` (`replace` or `keep`, refused together). Without it, `replace` (and the default unless the body's appearance was set by hand) keeps the body's appearance when the new material offers it, else gives the material's default. An appearance is set by hand when the material the body is made of does not offer it; `material_conflicts` lists the bodies whose appearance was set by hand and the new material does not offer.
- **Outside the list.** An appearance a body gets outside the list of the design's material it is made of joins that list for the design, in the same undo step: `set_body_appearance` (the Appearance command; not an `expression`), `set_body_material` and `set_component_material` with an `appearance_id`. A built-in material cannot change in a design: its list stays, and the body's appearance counts as set by hand. The model's own `set_body_appearance` (imports) adds nothing.
- **A library's material** keeps its whole list: its file carries every appearance of the list that is not the library's, the default's in `appearance` as before and the others in `appearances` (in the list's order; left out when there are none, so a material of one appearance is written as before). `save_to_print_library`, `create_material` and `edit_material` with a `library` carry them from the design (or from the item duplicated). Inserting the item into a design (`copy_from_print_library`, a `library` named by `set_body_material` or `set_component_material`, `update_from_print_library`, `create_material` based on it) brings the whole list: a carried appearance the design does not have is added; one the design has of the same id and look is used; one of the same id and another look comes under a free id (`translucent_blue_1`) in its place of the list, and counts as the same when a newer version is compared. Another of the list that is neither the library's nor carried nor the design's is left out. A *default* that is none of these (a slicer import or an older version wrote the item without it) refuses only a change that names it (`appearance`): `edit_material` and `create_material` with a `library` (a rename, a density, print settings, a Duplicate of the item) and `merge_materials` go on. When it is the material's own color, `<id>_colour` of its id or of the one it was copied from (`based_on`), its `-` and `/` as `_` (`generic-tpu-bbl-a1m` → `generic_tpu_bbl_a1m_colour`), it is made again as an import makes it (the library's white plastic in the material's filament color: its own `filament_colour`, else a slicer's `default_filament_colour` it keeps, else the neutral gray `#BFBFBF`; named `<name> color`, an FDM plastic's look) and the file carries it from then on (a design copy showing it gets it too); another id stays the default, carried by none, and the answer's `warnings` names it (`material generic-tpu: there is no appearance lost_look; kept as its default`). `library_items` gives a library material row's `carried_appearances` (`id`, `name`, `base_color`, `display_color`), so that its appearances are named and coloured before the design has them.

## Also described in

- [Commands › Appearances](../topics/commands.md#appearances)
- [Import and export › .f3d import with the timeline › Appearances and materials of the file](../topics/import-and-export.md#appearances-and-materials-of-the-file)
- [Casework](../topics/casework.md)
- [New bodies take their source's material and appearance](../topics/new-bodies-take-their-sources-material-and-appearance.md)
- [Copies of patterned features take their source's material](../topics/copies-of-patterned-features-take-their-sources-material.md)
- [Material targets](../topics/material-targets.md)
- [Component libraries › Materials of inserted components](../topics/component-libraries.md#materials-of-inserted-components)
- [Print profiles](../topics/print-profiles.md)
- [A filament's colour is its appearance](../topics/a-filaments-colour-is-its-appearance.md)
