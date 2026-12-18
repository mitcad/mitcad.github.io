# `create_material`

Adds a material to the design (or, with library, to that library).

A command of [Materials](../topics/materials.md). Run as `{"cmd": "create_material", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `appearance` | string or null |  |  | no | Its default appearance's id (null: none) |
| `appearances` | array of string |  |  | no | Every appearance it offers, in order, in the place of its list |
| `based_on` | string or object |  |  | no | create_material only: the material whose fields it starts from: an id of the design's (or a built-in one), or a library's item {"library": "base" \| "user" \| "project", "id"} (Duplicate) |
| `class` | one of `metal`, `plastic`, `fdm_plastic`, `resin`, `wood`, `other` |  |  | no | Its class |
| `dataset` | string |  |  | no | create_material only: the bundled material dataset's entry it starts from (aluminum/6061/t6) |
| `density` | number | g/cm³ |  | no | Density, g/cm³ |
| `filament` | object |  |  | no | Print Filament values by key in the key map's JSON form (model_reference {"query": "print_keys"}); in edit_material a key's null removes it |
| `id` | string |  |  | no | create: its id (the next free custom<n> when left out); edit: the material changed (needed: the API refuses an edit without it) |
| `library` | one of `user`, `project` |  |  | no | user or project: the command works on that library's item instead of the design's material (base is read-only) |
| `name` | string |  |  | no | Its name (Material <n> when left out on create) |
| `origin` | object or null |  |  | no | The library item it was copied from, {library, id, version, declined} (null: none) |
| `project` | string |  |  | no | The project's folder, when the design is in one (the project library's place) |
| `properties` | object |  |  | no | Mechanical and thermal properties given (a null takes one away; model_reference {"section": "Material properties"}) |
| `reference` | object or null |  |  | no | Where its values came from (null takes it away) |
| `sheet_process` | one of `metal`, `board`, `laser_sheet`, `null` |  |  | no | The sheet process its sheet parts default to; null: its class's |
| `slicer` | object |  |  | no | A slicer's own keys by slicer id ({"<slicer>": {"<key>": value}}); a key's null removes it |
| `variant` | object |  |  | no | One variant set (made when missing; a filament key's null removed) or removed (remove: true), after variants |
| `variants` | array of object |  |  | no | Every variant (values for one printer and nozzle), in the place of those it has |
| `version` | integer or null |  |  | no | The library version it was copied at (null: none) |

## Example

```json
{
  "class": "wood",
  "cmd": "create_material",
  "density": 0.65,
  "name": "Walnut"
}
```

```json
{
  "cmd": "create_material",
  "dataset": "aluminum/6061/t6"
}
```

## Result

id (with library also library, version, path, warnings).

`id`; undo step `Create Material Acme PETG` (with a library item's appearance, one step)

`id`, `library`, `version` (1), `path`; the file's undo step

as `create_material`

as there

## Refusals and errors

- A *default* that is none of these (a slicer import or an older version wrote the item without it) refuses only a change that names it (`appearance`): `edit_material` and `create_material` with a `library` (a rename, a density, print settings, a Duplicate of the item) and `merge_materials` go on.

## In the reference

- **Made in a library.** `create_material` and `create_print_profile` with `library` (`user` or `project`) write a new item file (version 1) and change nothing in the design: from `based_on` (an item of the design, a built-in material, or a library's item `{library, id}`: Duplicate) or empty (a material of 1 g/cm³; a profile needs its `kind`). The name is `<name> (copy)` (then `(copy 2)`, ...) after the item it is based on, else `Material 1`, `Printer 1`, `Process 1` (then `… 2`), free among the libraries' and the design's names; the id is the name's (`acme-petg-copy`) when not given, free among the libraries' items. A material's appearance that is not one of MitCad's goes with it into the file. The file is an undo step of its own (`Create Material Material 1`): undo removes it. The print managers make them in the library the user chooses with these commands, on the open design's model or, with no design open, on an empty design of their own, so that the empty window does not change.
- **A material's appearances.** A [material](../topics/materials.md) keeps its default `appearance` and `appearances`: the others it offers, in their order (PLA Basic: Bright Green, then Black, White, Translucent Blue). The `materials` query gives each material's `appearances`: every one it offers, its default first (the default alone without a list, none without an appearance). `create_material` and `edit_material` take `appearances`, every appearance it offers in order, in the place of its list: the default stays when it is among them, else the first is the default (none for an empty list); each must exist. `appearance` alone makes one of the list the default (the old default staying in the list), or replaces the default with another one as before; with `appearances` too, it is the default and the list keeps the others. `library_items` gives a material row's `appearances` too.
- **No colour of its own.** A material keeps no `filament_colour`: the export writes the colour of the appearance a body prints with, and a colour the material sets is never written. One from before becomes an appearance of its list: when a design file loads, when a library's item or an import comes into the design, and when `create_material` or `edit_material` sets it. An appearance of its list of that colour is used, else a new plastic appearance of the design (`<name> color`, as an import's). Set by `create_material` or `edit_material` without an `appearance`, it becomes the default (the colour is what is to print; the old default stays in the list); with an `appearance` in the same command, and from a file, a library's item or an import, it is the default only when the material has none, so that a design keeps the look it showed. The key is then gone. A slicer import makes every filament's appearance itself.
- **A library's material** keeps its whole list: its file carries every appearance of the list that is not the library's, the default's in `appearance` as before and the others in `appearances` (in the list's order; left out when there are none, so a material of one appearance is written as before). `save_to_print_library`, `create_material` and `edit_material` with a `library` carry them from the design (or from the item duplicated). Inserting the item into a design (`copy_from_print_library`, a `library` named by `set_body_material` or `set_component_material`, `update_from_print_library`, `create_material` based on it) brings the whole list: a carried appearance the design does not have is added; one the design has of the same id and look is used; one of the same id and another look comes under a free id (`translucent_blue_1`) in its place of the list, and counts as the same when a newer version is compared. Another of the list that is neither the library's nor carried nor the design's is left out. A *default* that is none of these (a slicer import or an older version wrote the item without it) refuses only a change that names it (`appearance`): `edit_material` and `create_material` with a `library` (a rename, a density, print settings, a Duplicate of the item) and `merge_materials` go on. When it is the material's own color, `<id>_colour` of its id or of the one it was copied from (`based_on`), its `-` and `/` as `_` (`generic-tpu-bbl-a1m` → `generic_tpu_bbl_a1m_colour`), it is made again as an import makes it (the library's white plastic in the material's filament color: its own `filament_colour`, else a slicer's `default_filament_colour` it keeps, else the neutral gray `#BFBFBF`; named `<name> color`, an FDM plastic's look) and the file carries it from then on (a design copy showing it gets it too); another id stays the default, carried by none, and the answer's `warnings` names it (`material generic-tpu: there is no appearance lost_look; kept as its default`). `library_items` gives a library material row's `carried_appearances` (`id`, `name`, `base_color`, `display_color`), so that its appearances are named and coloured before the design has them.

## Also described in

- [Print profiles](../topics/print-profiles.md)
- [A filament's colour is its appearance](../topics/a-filaments-colour-is-its-appearance.md)
- [Material properties](../topics/material-properties.md)
- [Sheet process profiles](../topics/sheet-process-profiles.md)
