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

undo step `Set Default Material of Arm` unless nothing changes; a library's item is copied in first (or the design's copy of it reused) in the same step

`{}`; one undo step `Set Default Material of Arm`

## Refusals and errors

- **A component's appearance.** `set_component_material` takes `appearance_id` too: the appearance of the component's default material that its bodies without one of their own print with (left out: the material's default; refused without a material).
- A *default* that is none of these (a slicer import or an older version wrote the item without it) refuses only a change that names it (`appearance`): `edit_material` and `create_material` with a `library` (a rename, a density, print settings, a Duplicate of the item) and `merge_materials` go on.

## In the reference

- **A component's appearance.** `set_component_material` takes `appearance_id` too: the appearance of the component's default material that its bodies without one of their own print with (left out: the material's default; refused without a material). The design file keeps it in the component's `component_materials` entry (`appearance`). A file whose entry names an appearance neither the design nor the library has (edited by hand) still opens: that appearance is dropped, the component keeps its material and shows the material's appearance, and `load_warnings` says so (`component_materials[0]: there is no appearance no_such_look; the component shows its material's`). The `materials` query gives a material's `component_appearances` (`{"C2": "plastic_black"}`, only the components that chose one).
- **Outside the list.** An appearance a body gets outside the list of the design's material it is made of joins that list for the design, in the same undo step: `set_body_appearance` (the Appearance command; not an `expression`), `set_body_material` and `set_component_material` with an `appearance_id`. A built-in material cannot change in a design: its list stays, and the body's appearance counts as set by hand. The model's own `set_body_appearance` (imports) adds nothing.
- **A library's material** keeps its whole list: its file carries every appearance of the list that is not the library's, the default's in `appearance` as before and the others in `appearances` (in the list's order; left out when there are none, so a material of one appearance is written as before). `save_to_print_library`, `create_material` and `edit_material` with a `library` carry them from the design (or from the item duplicated). Inserting the item into a design (`copy_from_print_library`, a `library` named by `set_body_material` or `set_component_material`, `update_from_print_library`, `create_material` based on it) brings the whole list: a carried appearance the design does not have is added; one the design has of the same id and look is used; one of the same id and another look comes under a free id (`translucent_blue_1`) in its place of the list, and counts as the same when a newer version is compared. Another of the list that is neither the library's nor carried nor the design's is left out. A *default* that is none of these (a slicer import or an older version wrote the item without it) refuses only a change that names it (`appearance`): `edit_material` and `create_material` with a `library` (a rename, a density, print settings, a Duplicate of the item) and `merge_materials` go on. When it is the material's own color, `<id>_colour` of its id or of the one it was copied from (`based_on`), its `-` and `/` as `_` (`generic-tpu-bbl-a1m` → `generic_tpu_bbl_a1m_colour`), it is made again as an import makes it (the library's white plastic in the material's filament color: its own `filament_colour`, else a slicer's `default_filament_colour` it keeps, else the neutral gray `#BFBFBF`; named `<name> color`, an FDM plastic's look) and the file carries it from then on (a design copy showing it gets it too); another id stays the default, carried by none, and the answer's `warnings` names it (`material generic-tpu: there is no appearance lost_look; kept as its default`). `library_items` gives a library material row's `carried_appearances` (`id`, `name`, `base_color`, `display_color`), so that its appearances are named and coloured before the design has them.

## Also described in

- [Material targets](../topics/material-targets.md)
- [Component libraries › Materials of inserted components](../topics/component-libraries.md#materials-of-inserted-components)
- [Print profiles](../topics/print-profiles.md)
- [A filament's colour is its appearance](../topics/a-filaments-colour-is-its-appearance.md)
