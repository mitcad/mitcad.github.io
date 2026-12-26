# `import_print_profile`

`import_print_profile` reads a slicer's settings, never its geometry:

A command of [Print profiles › Import from a slicer](../topics/print-profiles.md#import-from-a-slicer). Run as `{"cmd": "import_print_profile", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `path` |  |  |  |  |  |
| `dialect` |  |  |  |  |  |
| `into` |  |  |  | no | (`design` the default, `user`, `project`) |
| `project` |  |  |  |  |  |
| `choose` |  |  |  | no | (into the design: the root chooses the printer and process read; true by default) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "cmd": "import_print_profile",
  "into": "design",
  "path": "plates/plate.3mf"
}
```

## Result

into the design (one undo step `Import Print Settings plate.3mf`): `printers`, `processes` (`id`, `name`), `materials` (`id`, `name`: a name the design already holds is numbered, `PLA (2)`, `PLA (3)`, ...; `colour`: its appearance's `#RRGGBB`, or `#RRGGBBAA` for one kept with its alpha; `source`: the file it came from), `chosen`, `nozzle_assignments` (a project whose plates assign nozzles by hand: [Nozzle assignments of print plates](../topics/nozzle-assignments-of-print-plates.md)); into a library: `items` (`kind`, `id`, `name`, `version`, `path`); both `dialect` and `report`: `mapped`, `mapped_keys`, `kept`, `kept_keys`, `left_out`, `problems`, `log`

## Refusals and errors

- `project` paths and library targets are refused.
- The live connection takes them by the same rules from the folders for designs ("Folders for designs"), its counterpart of the workspace: every source must lie in one of them with its links resolved, `..` is refused, and a relative path starts in the first folder; with no folder allowed, or a source outside them, the import is refused in words and reads nothing.
- A standalone inherited JSON file or a missing base is refused.

## In the reference

`import_print_profile` reads a slicer's settings, never its geometry:

- a 3MF project: the Bambu Studio family's `Metadata/project_settings.config` (the member by the model's `Application`: `BambuStudio-`, `OrcaSlicer-`, `QIDIStudio-`; `dialect` when the file does not say), PrusaSlicer's `Metadata/Slic3r_PE.config`, or Cura's stacks under `Cura/` (the global and extruder stacks' instance containers the file carries, the nearest first, and the materials' own files for the type, maker, colour and density; values Cura works out by formulas are left out);
- a Bambu-family preset (`.json`) or exported bundle (a zip of presets), a PrusaSlicer configuration (`.ini`) or config bundle (its `print`, `filament` and `printer` sections, `inherits` within the bundle; the presets only others inherit from are left out).

A 3MF project's settings into the design, and a filament preset of an installed slicer, its path as the `slicer_presets` query lists it, for one printer and nozzle:

```json
{"cmd": "import_print_profile", "path": "plates/plate.3mf", "into": "design"}
{"cmd": "import_slicer_presets", "dialect": "orcaslicer", "folder": "/slicer/data", "presets": [{"path": "/slicer/data/user/default/filament/Shop PLA.json", "same_name": "copy"}], "printers": [{"printer": "Bench X", "nozzle": 0.4}]}
```

**Headless MCP import.** `model_command` permits `import_print_profile` and `import_slicer_presets` into the design only (`into` omitted or `design`). `project` paths and library targets are refused. Source paths, including `folder`, selected presets and every inherited preset, must stay inside the configured workspace; relative paths start there. The live connection takes them by the same rules from the folders for designs ("Folders for designs"), its counterpart of the workspace: every source must lie in one of them with its links resolved, `..` is refused, and a relative path starts in the first folder; with no folder allowed, or a source outside them, the import is refused in words and reads nothing. There it is one undo step labelled `(agent)`, and the root chooses the printer and process read as Import from Slicer does. MCP reads neither installed slicer folders nor print libraries. For inherited JSON use `import_slicer_presets` with a copied data folder containing `user/<account>/` and/or `system/`; `import_print_profile` can infer this folder when its preset lies in the same layout. A standalone inherited JSON file or a missing base is refused. All array sources are checked before any entry runs, under the command memory guard. A whole call shares a limit of 4,096 file reads, 4,096 directory entries and 64 MiB of input bytes plus expanded preset snapshots, including repeated sources in an array. The package reader also bounds unpacked entries and reads archives in memory without extracting files.

## Also described in

- [Print profiles › Import from a slicer](../topics/print-profiles.md#import-from-a-slicer)
- [Purge volumes](../topics/purge-volumes.md)
- [A filament's variants per printer and nozzle](../topics/a-filaments-variants-per-printer-and-nozzle.md)
- [Nozzle assignments of print plates](../topics/nozzle-assignments-of-print-plates.md)
