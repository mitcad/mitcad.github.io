# `edit_print_profile`

Changes the given fields of the design's profile (or, with library, that library's item).

A command of [Print profiles](../topics/print-profiles.md). Run as `{"cmd": "edit_print_profile", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `based_on` | string or object |  |  | no | create_print_profile only: the profile whose fields it starts from: a design profile's id, or a library's item {"library": "base" \| "user" \| "project", "id"} (Duplicate) |
| `choose` | boolean |  |  | no | create_print_profile in the design: the design (the root) chooses it in the same undo step |
| `id` | string |  |  | no | create: its id (from its name, else printer<n> or process<n>, when left out); edit: the profile changed (needed: the API refuses an edit without it) |
| `kind` | one of `printer`, `process` |  |  | no | create_print_profile: what it sets (when not based on one); with library: which of the library's two items of the id |
| `library` | one of `user`, `project` |  |  | no | user or project: the command works on that library's item instead of the design's profile |
| `name` | string |  |  | no | Its name (Printer <n> or Process <n> when left out on create) |
| `origin` | object or null |  |  | no | The library item it was copied from, {library, id, version, declined} (null: none) |
| `project` | string |  |  | no | The project's folder, when the design is in one (the project library's place) |
| `slicer` | object |  |  | no | A slicer's own keys by slicer id ({"<slicer>": {"<key>": value}}); a key's null removes it |
| `values` | object |  |  | no | Print Printer or Print Process values by key in the key map's JSON form (layer_height; model_reference {"query": "print_keys"}); in edit_print_profile a key's null removes it |
| `version` | integer or null |  |  | no | The library version it was copied at (null: none) |

- id is needed; based_on and choose are create_print_profile's.

## Example

```json
{
  "cmd": "edit_print_profile",
  "id": "process1",
  "values": {
    "layer_height": 0.16
  }
}
```

## Result

{} (with library: version, path).

undo step `Edit Printer Bench printer` (`Edit Process ...`) unless nothing changes; the kind and id cannot change

`version` (the library's new one; the old one when nothing changed), `path`; one undo step for the file and the design's copies

## Refusals and errors

- `version` and `origin` are the library's own and refused.

## In the reference

- **Edited in its library.** `edit_material` and `edit_print_profile` with `library` read that library's item, apply the change key by key on top of its newest version (so an older copy never overwrites newer keys) and write it as the next version. The design's copies of it take the same change; a copy that had the library's version is then at the new one, an older copy stays older. The file and the copies are one undo step (`Edit Material Acme PETG`, `Edit Process Draft`): undo and redo write the file back too, unless another design saved it since (then it stays as it is). An edit to the values the library's newest version has already (another design made them, this one kept its own) writes no file and keeps the version; the design's copies that differ still take it, as an undo step of its own. `version` and `origin` are the library's own and refused.

**An installed slicer's presets**. The user presets of the Bambu-family slicers installed (Bambu Studio, OrcaSlicer, QIDI Studio), read straight from their data folders, never changed: `%APPDATA%\<key>` on Windows, `~/Library/Application Support/<key>` on macOS, `$XDG_CONFIG_HOME/<key>` (else `~/.config/<key>`) on Linux and a Flatpak's `~/.var/app/<id>/config/<key>`, `<key>` `BambuStudio`, `OrcaSlicer` or `QIDIStudio`; a slicer is installed when its folder has `user/`, or `system/` and an app config (below) whose `models` enables a printer. Its presets are `user/<account>/{machine,process,filament}/*.json` (`default` without an account). After them come the slicer's own presets the user enabled there (`system`), read from `system/<vendor>/{machine,process,filament}/` as the slicer's app config `<key>.conf` says: the printers whose model and nozzle are in its `models` (`{vendor, model, nozzle_diameter}`), the processes for one of them (`compatible_printers`), and the filaments named in its `filaments` (with a printer model's `default_materials` when none listed suits one of its printers) that suit one of them, each kind by name in any case; only presets meant to be chosen (`instantiation` not `false`), never the bases, and none without an app config. A preset's `inherits` is filled in from the user's own presets of its account and the slicer's `system/` presets (those of its vendor folder first), up the chain, the nearer value winning; a base that is missing stays named and the report says so (as for a preset file). The templates a preset includes (`include`, a two-extruder printer's machine G-code, a filament's values per nozzle variant) are filled in too, found by name as the bases are, each preset of the chain with its templates under its own values and over its base's, a later template's over an earlier one's, a template's own templates and base under its values; templates not found are reported as left out ("the values … takes from its templates …"), never as a complete import, and templates that include each other in a loop or nest deeper than 8 are the import's error. Every key comes through the chain, the filament's colour and temperatures as much as the rest. A ticked preset whose kind and name the target has (`same`) either overrides that item (`same_name: override`: into a library its next version, as `edit_print_profile` / `edit_material` with `library`; into the design the design's item of that name; a filament's appearance with it) or comes in as a copy under the next free name (`copy`, the default: `Fine 2`, `Fine 3`, ...); two of one name in one import make the second a copy. New items get ids no library has for their kind, version 1. Into the design the whole import is one undo step `Import Presets of Bambu Studio`, the overrides with it; it chooses nothing.

## Also described in

- [Print profiles](../topics/print-profiles.md)
