# `edit_material`

Changes the given fields of the design's material (or, with library, that library's item).

A command of [Materials](../topics/materials.md). Run as `{"cmd": "edit_material", …}`.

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

- id is needed; dataset and based_on are refused.

## Example

```json
{
  "appearance": null,
  "cmd": "edit_material",
  "density": 1.24,
  "id": "custom1"
}
```

## Result

{} (with library: version, path, warnings).

undo step `Edit Material Acme PETG` unless nothing changes; a built-in one is refused (`create_material` with `based_on`, or with its id, makes one the design can change)

`version` (the library's new one; the old one when nothing changed), `path`; one undo step for the file and the design's copies

as `edit_material`

as there

## Refusals and errors

- `Print Filament` is the material's (`edit_material`): `set_property` refuses it.
- `version` and `origin` are the library's own and refused.
- A *default* that is none of these (a slicer import or an older version wrote the item without it) refuses only a change that names it (`appearance`): `edit_material` and `create_material` with a `library` (a rename, a density, print settings, a Duplicate of the item) and `merge_materials` go on.
- undo step `Edit Material Acme PETG` unless nothing changes; a built-in one is refused (`create_material` with `based_on`, or with its id, makes one the design can change)

## In the reference

**The `Print` property sets.** On a component (`C0` the root: the design's), an occurrence or a body ([Properties](../topics/properties.md)):

- `Print Filament` is the material's (`edit_material`): `set_property` refuses it.
- **Edited in its library.** `edit_material` and `edit_print_profile` with `library` read that library's item, apply the change key by key on top of its newest version (so an older copy never overwrites newer keys) and write it as the next version. The design's copies of it take the same change; a copy that had the library's version is then at the new one, an older copy stays older. The file and the copies are one undo step (`Edit Material Acme PETG`, `Edit Process Draft`): undo and redo write the file back too, unless another design saved it since (then it stays as it is). An edit to the values the library's newest version has already (another design made them, this one kept its own) writes no file and keeps the version; the design's copies that differ still take it, as an undo step of its own. `version` and `origin` are the library's own and refused.

**An installed slicer's presets**. The user presets of the Bambu-family slicers installed (Bambu Studio, OrcaSlicer, QIDI Studio), read straight from their data folders, never changed: `%APPDATA%\<key>` on Windows, `~/Library/Application Support/<key>` on macOS, `$XDG_CONFIG_HOME/<key>` (else `~/.config/<key>`) on Linux and a Flatpak's `~/.var/app/<id>/config/<key>`, `<key>` `BambuStudio`, `OrcaSlicer` or `QIDIStudio`; a slicer is installed when its folder has `user/`, or `system/` and an app config (below) whose `models` enables a printer. Its presets are `user/<account>/{machine,process,filament}/*.json` (`default` without an account). After them come the slicer's own presets the user enabled there (`system`), read from `system/<vendor>/{machine,process,filament}/` as the slicer's app config `<key>.conf` says: the printers whose model and nozzle are in its `models` (`{vendor, model, nozzle_diameter}`), the processes for one of them (`compatible_printers`), and the filaments named in its `filaments` (with a printer model's `default_materials` when none listed suits one of its printers) that suit one of them, each kind by name in any case; only presets meant to be chosen (`instantiation` not `false`), never the bases, and none without an app config. A preset's `inherits` is filled in from the user's own presets of its account and the slicer's `system/` presets (those of its vendor folder first), up the chain, the nearer value winning; a base that is missing stays named and the report says so (as for a preset file). The templates a preset includes (`include`, a two-extruder printer's machine G-code, a filament's values per nozzle variant) are filled in too, found by name as the bases are, each preset of the chain with its templates under its own values and over its base's, a later template's over an earlier one's, a template's own templates and base under its values; templates not found are reported as left out ("the values … takes from its templates …"), never as a complete import, and templates that include each other in a loop or nest deeper than 8 are the import's error. Every key comes through the chain, the filament's colour and temperatures as much as the rest. A ticked preset whose kind and name the target has (`same`) either overrides that item (`same_name: override`: into a library its next version, as `edit_print_profile` / `edit_material` with `library`; into the design the design's item of that name; a filament's appearance with it) or comes in as a copy under the next free name (`copy`, the default: `Fine 2`, `Fine 3`, ...); two of one name in one import make the second a copy. New items get ids no library has for their kind, version 1. Into the design the whole import is one undo step `Import Presets of Bambu Studio`, the overrides with it; it chooses nothing.

- **A material's appearances.** A [material](../topics/materials.md) keeps its default `appearance` and `appearances`: the others it offers, in their order (PLA Basic: Bright Green, then Black, White, Translucent Blue). The `materials` query gives each material's `appearances`: every one it offers, its default first (the default alone without a list, none without an appearance). `create_material` and `edit_material` take `appearances`, every appearance it offers in order, in the place of its list: the default stays when it is among them, else the first is the default (none for an empty list); each must exist. `appearance` alone makes one of the list the default (the old default staying in the list), or replaces the default with another one as before; with `appearances` too, it is the default and the list keeps the others. `library_items` gives a material row's `appearances` too.
- **No colour of its own.** A material keeps no `filament_colour`: the export writes the colour of the appearance a body prints with, and a colour the material sets is never written. One from before becomes an appearance of its list: when a design file loads, when a library's item or an import comes into the design, and when `create_material` or `edit_material` sets it. An appearance of its list of that colour is used, else a new plastic appearance of the design (`<name> color`, as an import's). Set by `create_material` or `edit_material` without an `appearance`, it becomes the default (the colour is what is to print; the old default stays in the list); with an `appearance` in the same command, and from a file, a library's item or an import, it is the default only when the material has none, so that a design keeps the look it showed. The key is then gone. A slicer import makes every filament's appearance itself.
- **A library's material** keeps its whole list: its file carries every appearance of the list that is not the library's, the default's in `appearance` as before and the others in `appearances` (in the list's order; left out when there are none, so a material of one appearance is written as before). `save_to_print_library`, `create_material` and `edit_material` with a `library` carry them from the design (or from the item duplicated). Inserting the item into a design (`copy_from_print_library`, a `library` named by `set_body_material` or `set_component_material`, `update_from_print_library`, `create_material` based on it) brings the whole list: a carried appearance the design does not have is added; one the design has of the same id and look is used; one of the same id and another look comes under a free id (`translucent_blue_1`) in its place of the list, and counts as the same when a newer version is compared. Another of the list that is neither the library's nor carried nor the design's is left out. A *default* that is none of these (a slicer import or an older version wrote the item without it) refuses only a change that names it (`appearance`): `edit_material` and `create_material` with a `library` (a rename, a density, print settings, a Duplicate of the item) and `merge_materials` go on. When it is the material's own color, `<id>_colour` of its id or of the one it was copied from (`based_on`), its `-` and `/` as `_` (`generic-tpu-bbl-a1m` → `generic_tpu_bbl_a1m_colour`), it is made again as an import makes it (the library's white plastic in the material's filament color: its own `filament_colour`, else a slicer's `default_filament_colour` it keeps, else the neutral gray `#BFBFBF`; named `<name> color`, an FDM plastic's look) and the file carries it from then on (a design copy showing it gets it too); another id stays the default, carried by none, and the answer's `warnings` names it (`material generic-tpu: there is no appearance lost_look; kept as its default`). `library_items` gives a library material row's `carried_appearances` (`id`, `name`, `base_color`, `display_color`), so that its appearances are named and coloured before the design has them.

## Also described in

- [Print profiles](../topics/print-profiles.md)
- [A filament's colour is its appearance](../topics/a-filaments-colour-is-its-appearance.md)
- [Material properties](../topics/material-properties.md)
- [Sheet process profiles](../topics/sheet-process-profiles.md)
- [Sheet process profiles › Marks, profile layers and Flat Pack editing](../topics/sheet-process-profiles.md#marks-profile-layers-and-flat-pack-editing)
