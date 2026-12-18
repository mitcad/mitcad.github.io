# `filament_changes`

Gives the filament changes at print heights of a print plate or of the design.

A query of [Filament changes at print heights](../topics/filament-changes-at-print-heights.md). Asked as `{"query": "filament_changes", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `plate` |  |  |  |  | (id or name; the design's own schedule when left out) |
| `trial` |  |  |  |  | (an event not in the schedule: [a trial event](../topics/filament-changes-at-print-heights.md#a-trial-event)) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "query": "filament_changes"
}
```

```json
{
  "query": "filament_changes",
  "trial": {
    "at": "F5",
    "kind": "pause"
  }
}
```

## Result

`plate` (`{id, name}` or null), `inherited` (the plate takes the design's), `layer_height`, `first_layer_height` (the plate's process), `changes`: `[{height, kind, material, appearance, message, material_name, color, boundary, print_z, layer}]` (`boundary` the layer boundary it happens at, `print_z` what the slicer gets, `layer` that layer's number from 1; `left_out` for the earlier of two on one boundary; `error` for an unknown material), `notes`, `schedules`: `[{plate, name, events}]` of the whole design; with `trial` also `trial`: `{height, place, body, warning}`

## In the reference

**Export** (`export` of a 3MF with a `dialect`; the result's `filament_changes` lists each event written: `{plate, height, print_z, layer, kind, material}`, `plate` from 0 in the design's plates' order):

- A change is a colour change (`type` 0, M600 from the printer profile) of the plate's extruder (`extruder` 1 in a project of one filament) with the filament's `color`; a pause is `type` 1 with its message as `extra`. A colour change keeps the first filament's settings: a warning says so when the two differ in type or temperatures.
- Their G-code export leaves colour changes out, so a change is a filament change (`type` 2) to the filament's own slot (`extruder` from 1), which the export adds to the project's filaments, in `MultiAsSingle` mode; a pause is `type` 1. A change to the filament already printing changes nothing there: left out with a warning (a pause stops for a new spool).
  - *Prime tower off.* When every plate's parts print with one filament (the second filament slot is only the manual change's), the project's `enable_prime_tower` is written `0` (and named in the process's `different_settings_to_system`), with a warning when the design had turned it on. With it on, the slicers build a tower for every plate of two filaments at the project's `wipe_tower_x` / `wipe_tower_y` (per plate; their defaults are a corner of their own printers' beds, and the export does not know the tower's depth, which they compute from the purge volumes): on a printer of another bed it falls outside the printable area, and Bambu Studio and QIDI Studio stop with -104 ("G-code outside of the printable area"). A manual change needs no tower: the printer purges the old filament in its own filament-change G-code, and the tower's other layers would only print waste. A project with a plate whose parts print with several filaments keeps the slicer's tower.
  - *Filament count.* The slicers count a project's filaments by its `filament_diameter` list (OrcaSlicer's `ToolOrdering`: `num_filaments = filament_diameter.size()`), and with one entry they take a filament change as a colour change, whose G-code their export leaves out (`emit_custom_gcode_per_print_z`: "inserting color gcode is removed"): a real OrcaSlicer run wrote no change. So a project of several filament slots always has `filament_diameter` with an entry per slot (1.75, their default, where no slot sets it). With two, a `MultiAsSingle` change becomes a tool change of that layer (`ToolOrdering`'s `custom_tool_changes`), which runs the printer's `change_filament_gcode` and writes `T<n>`.
  - *Filament change G-code.* For such manual changes (the prime tower off) on a printer without a `change_filament_gcode` of its own, the export writes `{if previous_extruder > -1}{if previous_extruder != next_extruder}M600{endif}{endif}`, with a warning: M600 (Marlin's filament change, PrusaSlicer's default colour change) at each change, not at the print's first filament, for which the slicers run the same G-code with `previous_extruder` -1. The slicers still write the tool change `T<n>`, which a printer of one extruder ignores or reports. A printer's own G-code stays. The M600 is written only where the change G-code that counts is the file's (the rule of the relative extrusion reset below): the printer names no system preset of the export's own slicer (no preset name, or only a name another member of the family has), or its printer block (one kept from an imported project included) lists `change_filament_gcode` in `different_settings_to_system`. A printer that names a preset of the export's own slicer and does not list it keeps the key to that preset (for a printer of several extruders or a filament changer, its own tool change): it is not written or listed, and there is no warning.
  - *Relative extrusion.* Every Bambu-family export (with changes or without): with `use_relative_e_distances` on (the slicers' default when the printer does not say) and no line resetting E (`G92 E0`) in `before_layer_change_gcode` or `layer_change_gcode`, the export adds `G92 E0` as the last line of `before_layer_change_gcode` (where the family's own printer profiles keep it), writes `use_relative_e_distances` `1` when the printer did not say, and names both in the printer's `different_settings_to_system`. Relative E stays, as the prime tower needs it; a printer with relative E off is left as it is. This is done only where the layer G-code that counts is the file's: the printer names no system preset of the export's own slicer (no preset name, or only a name another member of the family has, which this slicer may lack and then uses its built-in defaults), or its printer block (one kept from an imported project included) lists `before_layer_change_gcode` or `layer_change_gcode` in `different_settings_to_system`. A printer that names a preset of the export's own slicer and does not list either keeps both keys and `use_relative_e_distances` to that preset: none of them is written or listed by this step, so the slicer does not report modified G-code the design never set.
- **PrusaSlicer** is not changed by these: it writes a colour change (M600 from its printer profile) and no second filament.
- **Cura** keeps no such events in a project (they are post-processing scripts of the machine's settings): nothing is written, and a warning names each event's layer and height to add in Cura (Extensions, Post Processing: Filament Change or Pause at Height).
- **Without a dialect** nothing is written, with a warning.

```json
{"cmd": "set_filament_changes", "changes": [
  {"height": 10, "material": "pla_two", "appearance": "blue_pla"},
  {"height": 4, "kind": "pause", "message": "Insert the magnets"}]}
{"query": "filament_changes"}
→ {"plate": null, "inherited": false, "layer_height": 0.2, "first_layer_height": 0.2,
   "changes": [{"height": 4.0, "kind": "pause", "message": "Insert the magnets",
                "boundary": 4.0, "print_z": 4.2, "layer": 21, ...},
               {"height": 10.0, "kind": "change", "material": "pla_two",
                "appearance": "blue_pla", "material_name": "PLA Two", "color": "#0000FF",
                "boundary": 10.0, "print_z": 10.2, "layer": 51, ...}], ...}
```

## Also described in

- [Filament changes at print heights](../topics/filament-changes-at-print-heights.md)
- [Filament changes at print heights › Filament changes at planes and faces](../topics/filament-changes-at-print-heights.md#filament-changes-at-planes-and-faces)
- [Filament changes at print heights › A trial event](../topics/filament-changes-at-print-heights.md#a-trial-event)
