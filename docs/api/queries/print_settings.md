# `print_settings`

Gives the print settings that apply to a body, an occurrence or a component, level by level, the nearest first, and the printer, process and filament that result.

A query of [Print profiles](../topics/print-profiles.md). Asked as `{"query": "print_settings", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `body` |  |  |  |  | (uid or name) with `occurrence` (the path that places it), or `occurrence` (a path), or `component`, the root's when none is given |

The fields as the reference lists them; a blank Required means it does not say.

## Example

The reference has no example of it.

## Result

`levels` (`owner`, `level`, `name`: nearest first), `printer` and `process`: `profile` (`id`, `name`, `owner`, `level`, `owner_name`: the nearest chosen) and `values`, `filament`: `material` (`id`, `name`) and `values`; each value `key`, `name`, `value`, `text`, `unit`, `from` (`property`: `owner`, `level`, `owner_name`; `profile`: `profile`, `profile_name`, `owner`, `level`, `owner_name`; `material`: `material`, `material_name`); `slicer`: each slicer key's `slicer`, `key`, `value` and where it comes from

`filament` also gives `variant` (`{"printer", "nozzle", "label", "match"}`, `label` "Bench X, 0.4 mm nozzle", `match` `exact` or `printer`; null: the base) and `variants` (how many the material has); a value the variant gives is marked with its `variant` (its label)

## Refusals and errors

- A value out of the range a dialect takes (Bambu Studio's -1 for "automatic" in `raft_first_layer_expansion`, `tree_support_wall_count`, which OrcaSlicer refuses; the key map's `range` of the dialect key) is left out of that dialect's file, and the slicer keeps its default, with a warning.

## In the reference

**Export.** `export` of a 3MF with `dialect` (`bambu_studio`, `orcaslicer`, `qidi_studio`, `prusaslicer`, `cura`; 3MF) writes each body's effective settings (`print_settings` of its placements written, a part per group that prints alike: below): the printer and process values every part shares as the project's, the others per part, a filament slot per distinct material in the order of first use (more materials than the printer's filament slots is a warning). The result adds `dialect`, `filaments` (each part's slot from 1) and `warnings` (values a slicer does not take). A value out of the range a dialect takes (Bambu Studio's -1 for "automatic" in `raft_first_layer_expansion`, `tree_support_wall_count`, which OrcaSlicer refuses; the key map's `range` of the dialect key) is left out of that dialect's file, and the slicer keeps its default, with a warning.

- **Resolution.** What a body prints with ([Print profiles](../topics/print-profiles.md), `print_settings`, the export) takes the material's values with the variant its printer picks over them: the variant of the printer and its nozzle (`match` `exact`), else one of the printer for any nozzle, else the printer's of the nearest nozzle (`printer`), else none (the base). The printer profile's names (its printer model, its name and its slicers' preset names, each also without the nozzle) and its `nozzle_diameter` (else the nozzle its name says) are what is matched, in any case and spacing.

## Also described in

- [Print profiles](../topics/print-profiles.md)
- [A filament's variants per printer and nozzle](../topics/a-filaments-variants-per-printer-and-nozzle.md)
- [Material and process notes](../topics/material-and-process-notes.md)
- [A filament's colour is its appearance](../topics/a-filaments-colour-is-its-appearance.md)
- [A body's own print values from the Make tab](../topics/a-bodys-own-print-values-from-the-make-tab.md)
- [Print plates](../topics/print-plates.md)
