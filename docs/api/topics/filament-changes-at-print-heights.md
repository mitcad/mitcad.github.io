# Filament changes at print heights

: a schedule of print heights and what happens there on a single extruder: a manual **change** to another filament (a material with one of its appearances) or a **pause** (for inserts, magnets, nuts). The design keeps it, the 3MF export writes it into the slicer's project, and `model_render` and the USDZ export can show it as print colours. The design's geometry is never cut or changed for it.

- **Scope: a plate.** A manual change swaps the one filament loaded, so it changes the whole layer of every object on the plate. The design's own schedule (no `plate`) is that of an export of bodies and of every [print plate](../topics/print-plates.md) without one of its own; a plate may have its own (`plate`), which is deleted with the plate. Below the first event every part on the plate must print with one filament (one material and appearance): a plate whose parts print with several is a conflict, which the export reports, writing none of that plate's events (several filaments at once are a multi-material print: give the bodies their materials).
- **Heights** are millimetres above the print bed (JSON numbers, whatever the design's length unit), the bed's Z after the export's turn (a print bed face, the automatic orientation) and drop, not the design's Z: in a 3MF each object is measured from its own lowest point, where the slicer lays it; a plate's top is its tallest object's. An export that does not put the bodies on the bed (no `on_bed`) measures each object as it is written, from its lowest point, as a slicer that drops it onto the bed prints it.
- **Layers.** An event happens at a layer boundary: its height moves to the nearest top of a layer (the plate's process: `first_layer_height`, then `layer_height`, 0.2 mm each when unset; a tie upwards), never within the first layer, which always prints with the plate's own filament (the bodies' material and appearance). The slicer gets the top of the first layer printed after it (`print_z`), which it assigns to that very layer. Variable layer heights are not known to the design.
- **Left out, with a warning:** an event at or above the plate's top, the earlier of two events on one layer boundary, a change to a material the design no longer has, every event of a plate in conflict.
- **Limits:** heights above 0 and at most 2000 mm, one event per height, at most 64 events per schedule; a change names a material (and optionally one of the design's appearances; the material's default when left out) and no message; a pause names no material and may carry a message of one line, at most 120 characters.

| Command | Fields | Result |
|---|---|---|
| `set_filament_changes` | `plate` (a print plate's id or name; the design's own schedule when left out); `changes`: the whole schedule, `[{height, kind, material, appearance, message}]` (or `at` and `body` in place of `height`: [at planes and faces](../topics/filament-changes-at-print-heights.md#filament-changes-at-planes-and-faces)) (`kind` `change`, the default, or `pause`); `[]` takes it away (a plate then prints with the design's) | `{"changes"}`, the schedule as kept (sorted upwards); undo step `Set Filament Changes`, `Set Filament Changes of Short`, or `Clear Filament Changes…`, which recomputes nothing; none when nothing changes. Refused: an unknown plate, material or appearance, a height out of range, two events at one height, a change without a material, a pause with one, a message on a change |

| Query | Fields | Result |
|---|---|---|
| `filament_changes` | `plate` (id or name; the design's own schedule when left out), `trial` (an event not in the schedule: [a trial event](../topics/filament-changes-at-print-heights.md#a-trial-event)) | `plate` (`{id, name}` or null), `inherited` (the plate takes the design's), `layer_height`, `first_layer_height` (the plate's process), `changes`: `[{height, kind, material, appearance, message, material_name, color, boundary, print_z, layer}]` (`boundary` the layer boundary it happens at, `print_z` what the slicer gets, `layer` that layer's number from 1; `left_out` for the earlier of two on one boundary; `error` for an unknown material), `notes`, `schedules`: `[{plate, name, events}]` of the whole design; with `trial` also `trial`: `{height, place, body, warning}` |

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

The slicer emits its printer profile's own filament change and pause code; the export writes printer G-code only for the Bambu family's manual changes on a printer without filament change G-code of its own or of its own slicer's preset (M600, above) and the `G92 E0` of relative extrusion.

**Print colours** (opt in): `model_render`'s `print_colors: true` and the `export` of a USDZ with `print_colors: true` draw each placement in the colours of the filaments it prints with by height, in place of the appearances: the schedule of the plate the body prints on (the design's without plates), its own filament below the first change, measured along its print direction (away from its print bed face, else +Z) from its own lowest point, its triangles cut at the layer boundaries of the changes (edges drawn there). Both use the same cuts; USDZ writes the first band as the mesh's material and each other band as a subset `PrintColor_<n>` with a material `print color rrggbb`. Pauses change no colour. Other formats refuse `print_colors`.

The design file keeps the schedules as `"filament_changes": [{"plate", "changes": [...]}]` (`plate` left out for the design's own), left out when there are none.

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

## Filament changes at planes and faces

: an event's place is either a `height` (as above) or `at` a plane: a construction plane (`"F5"`), an origin plane (`"xy"`, `"xz"`, `"yz"`) or a planar face of a body (`{"body": "F2.b0", "face": "F2:end(…)"}`), by the model's usual references (a face found again after edits, as other references are). Its height is worked out whenever it is asked for, so it follows the model: a change at the top of a base stays there when the base gets thicker, at a construction plane when its offset changes.

- **Measured from a body**: along the print direction (the bed's normal after the export's turn) from the lowest point of the body it is measured from to the plane. That body is the face's own for a face; for a plane the one the event names (`body`), else the plate's first body (a print plate's first item; the design's first printed body as the design places them for the design's own schedule, in an export the first body written on the plate). In an export each object is measured from its own lowest point, as the slicer lays it on the bed; the query and the print colours measure the body's first shown placement in the design, turned by its print bed face (else as designed). A construction plane of the body's own component, or of the root, is taken where that component and the body's placement put it.
- **Left out, with a warning in words** (the plate's warnings, the query's `warning`, the export's `warnings`), never moved: a plane or face that is not level in the print orientation (*the filament change at Plane3 is not level in the print orientation, so it is left out*: after the automatic orientation picked another bed face, for example), one that is gone or no longer flat, one at or below the bottom of its body, a plane of another component than the body (but the root's), a body not printed on the plate.
- **Several objects on a plate**: the change is the plate's, written once at the height of the body it is measured from, on that layer for every object. When another object of the plate stood at another level in the design (an export on the bed lays each piece on the bed itself), the export says so once per plate: *Plate 1: the filament changes at planes and faces are measured from Body1, and other objects of the plate stand at other levels: each change happens on the same layer for all of them*.
- **Auto Fix**: a face an edit renamed is found again under its new name (as a feature's reference is), and the query's row says so (`found_as`); [`auto_fix`](../topics/auto-fix.md) of every feature (no `features`) writes the names found into the schedules, in its one undo step (`Auto Fix Filament Changes` when no feature changes), counted in its result's `filament_faces` and message (`the face of a filament change found again`).
- **Whole sentences**: each warning and refusal is one sentence for each kind of event (a change, a pause) and place (a height, a plane by its name, a face of a body), so that each translates whole; the place is never a phrase put into another sentence.
- **Validation**: an event has a `height` or an `at`, not both; `body` only with `at` (a face's own body for a face); `at` must be a plane or a planar face at the timeline marker when it is set, and a named body a solid or mesh body; one event per plane or face (and body). Events at heights come first, upwards, then those at planes and faces in their order.
- **Texts** name planes by their names in the timeline and the browser (`Plane3`, an origin plane `XY`) and faces by their bodies (`a face of Body1`), never by topological names or coordinates; a face's `places` give agents and the hover the face.

| Field | In | Meaning |
|---|---|---|
| `at` | `set_filament_changes` events, the file | The plane or face (a reference) instead of `height` |
| `body` | the same | The body an event at a plane is measured from (none: the plate's first) |
| `height` | `filament_changes` rows | The height used: given, or worked out (null when left out) |
| `source` | `filament_changes` rows, the export's `filament_changes` | `height`, `plane` or `face` |
| `place` | `filament_changes` rows | Where it is, in words (`10 mm`, `Plane3`, `a face of Body1`) |
| `at`, `body`, `places` | `filament_changes` rows; `at`, `body` in the export's events | The reference, the body measured from, a face's place |
| `left_out`, `warning` | `filament_changes` rows | Left out, and why in words |
| `found_as` | `filament_changes` rows | A face an edit renamed, by the name it is found as (Auto Fix writes it) |
| `event` | `filament_changes` rows | The event as the schedule keeps it (to edit and set again) |
| `start`, `choices` | the `filament_changes` result | The filament the plate starts with (its first body's `{material, appearance, name}`) and what a change can change to: each of the design's own materials in each appearance it offers, `{material, appearance, name, color}` (Send to Slicer's rows) |

| Query | Fields | Result |
|---|---|---|
| `filament_change_preview` | `bodies` (uids; every shown printed body when left out) | What Send to Slicer draws over the view while its Filament changes section is open: `bands` (`[{color: "#RRGGBB", triangles: [x, y, z, …]}]`, nine numbers per triangle, design mm: each shown placement cut at its plate's layer boundaries in the colours it prints with, as `print_colors`), `rings` (six numbers per segment: where each change's boundary crosses the placement), `notes` (events left out) |

```json
{"cmd": "set_filament_changes", "changes": [
  {"at": "F5", "material": "pla_two", "appearance": "blue_pla"},
  {"at": {"body": "F2.b0", "face": "F2:end(r{c1[c4,c2],c2[c1,c3],c3[c2,c4],c4[c3,c1]})"},
   "kind": "pause", "message": "Insert the nuts"}]}
{"query": "filament_changes"}
→ {"changes": [{"height": 12.0, "source": "plane", "at": "F5", "body": "F2.b0",
                "place": "Plane1", "boundary": 12.0, "print_z": 12.2, "layer": 61, ...},
               {"height": 40.0, "source": "face", "place": "a face of Body1",
                "places": [{"kind": "face", "body": "F2.b0", "name": "F2:end(…)"}],
                "left_out": true, ...}], ...}
```

## A trial event

The `filament_changes` query also takes `trial`, one event as `set_filament_changes` takes it, which is not in the schedule (Filament Change's plane or face picked, before its OK): the result's `trial` is `{height, place, body, warning}`, where it would be on the plate (`plate`; the design's schedule when left out), measured as the schedule's own events are: `height` above the print bed (null when it would be left out, then with its `warning` in words), `place` in words and, at a plane or face, the `body` it is measured from. Nothing changes.

```json
{"query": "filament_changes", "trial": {"at": "F5", "kind": "pause"}}
→ {"changes": [...], "trial": {"height": 15.0, "place": "Plane1", "body": "F2.b0"}, ...}
```
