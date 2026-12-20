# `import_slicer_presets`

Passed as the preset's `review` with `same_name: "update_print_settings"` to `import_slicer_presets` (the `printers` filter chooses the variants), it updates those materials: an outdated review is refused, the changed materials come back in `updated`, and appearances, physical properties, other variants and settings absent from the incoming preset stay.

A command of [Print profiles › Import from a slicer](../topics/print-profiles.md#import-from-a-slicer). Run as `{"cmd": "import_slicer_presets", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `dialect` |  |  |  |  | (`bambu_studio`, `orcaslicer`, `qidi_studio`) |
| `folder` |  |  |  |  | (the slicer's data folder, `slicer_presets`' `folder`) |
| `presets` |  |  |  |  | (`[{path, same_name, review}]`, `same_name` `copy`, `override` or `update_print_settings` with its `review`; may be empty with `merge_separate`) |
| `into` |  |  |  | no | (`design` the default, `user`, `project`) |
| `project` |  |  |  |  |  |
| `printers` |  |  |  |  | (`[{"printer", "nozzle"}]`, a nozzle null or left out for any: only the presets and variants of those printers and nozzles come in, a preset for any printer always; all when left out) |
| `merge_separate` |  |  |  |  | (merge the target's [materials kept apart](../topics/a-filaments-variants-per-printer-and-nozzle.md) first, in the same undo step) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "cmd": "import_slicer_presets",
  "dialect": "orcaslicer",
  "folder": "/slicer/data",
  "presets": [
    {
      "path": "/slicer/data/user/default/filament/Shop PLA.json",
      "same_name": "copy"
    }
  ],
  "printers": [
    {
      "nozzle": 0.4,
      "printer": "Bench X"
    }
  ]
}
```

## Result

as `import_print_profile`'s (into the design `printers`, `processes`, `materials`, each `id` and `name`; into a library `items`), the overridden items among them, with `overridden` (`kind`, `id`, `name`; in a library `version`, `path`), `copied` (`kind`, `name`, `from`: the preset's name), `updated` (with `update_print_settings`), `merged` (`[{"id", "name", "from"}]`, `from` the ids merged; with `merge_separate`), `dialect`, `into`, `report`

## Refusals and errors

- Passed as the preset's `review` with `same_name: "update_print_settings"` to `import_slicer_presets` (the `printers` filter chooses the variants), it updates those materials: an outdated review is refused, the changed materials come back in `updated`, and appearances, physical properties, other variants and settings absent from the incoming preset stay.
- `project` paths and library targets are refused.
- The live connection takes them by the same rules from the folders for designs ("Folders for designs"), its counterpart of the workspace: every source must lie in one of them with its links resolved, `..` is refused, and a relative path starts in the first folder; with no folder allowed, or a source outside them, the import is refused in words and reads nothing.
- A standalone inherited JSON file or a missing base is refused.

## In the reference

**Reviewed updates of a library's filaments.** `slicer_presets` with `into: "user"` and `review_updates: true` gives each matching filament preset an `update`: it names the destination material and lists its variants with current and incoming settings in My library and any active design copies. Passed as the preset's `review` with `same_name: "update_print_settings"` to `import_slicer_presets` (the `printers` filter chooses the variants), it updates those materials: an outdated review is refused, the changed materials come back in `updated`, and appearances, physical properties, other variants and settings absent from the incoming preset stay. The library and the active design share one undo step; an update with no differences leaves both untouched.

A 3MF project's settings into the design, and a filament preset of an installed slicer, its path as the `slicer_presets` query lists it, for one printer and nozzle:

```json
{"cmd": "import_print_profile", "path": "plates/plate.3mf", "into": "design"}
{"cmd": "import_slicer_presets", "dialect": "orcaslicer", "folder": "/slicer/data", "presets": [{"path": "/slicer/data/user/default/filament/Shop PLA.json", "same_name": "copy"}], "printers": [{"printer": "Bench X", "nozzle": 0.4}]}
```

**Headless MCP import.** `model_command` permits `import_print_profile` and `import_slicer_presets` into the design only (`into` omitted or `design`). `project` paths and library targets are refused. Source paths, including `folder`, selected presets and every inherited preset, must stay inside the configured workspace; relative paths start there. The live connection takes them by the same rules from the folders for designs ("Folders for designs"), its counterpart of the workspace: every source must lie in one of them with its links resolved, `..` is refused, and a relative path starts in the first folder; with no folder allowed, or a source outside them, the import is refused in words and reads nothing. There it is one undo step labelled `(agent)`, and the root chooses the printer and process read as Import from Slicer does. MCP reads neither installed slicer folders nor print libraries. For inherited JSON use `import_slicer_presets` with a copied data folder containing `user/<account>/` and/or `system/`; `import_print_profile` can infer this folder when its preset lies in the same layout. A standalone inherited JSON file or a missing base is refused. All array sources are checked before any entry runs, under the command memory guard. A whole call shares a limit of 4,096 file reads, 4,096 directory entries and 64 MiB of input bytes plus expanded preset snapshots, including repeated sources in an array. The package reader also bounds unpacked entries and reads archives in memory without extracting files.

## Also described in

- [Print profiles › Import from a slicer](../topics/print-profiles.md#import-from-a-slicer)
- [A filament's variants per printer and nozzle](../topics/a-filaments-variants-per-printer-and-nozzle.md)
