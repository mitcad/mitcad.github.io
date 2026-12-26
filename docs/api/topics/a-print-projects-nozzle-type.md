# A print project's nozzle type

The slicer lays the file's keys over its built-in defaults, whose nozzle type is undefined (a nozzle of hardness 0); a key the file leaves out is not always filled from the printer's installed preset (the slicer's command line left it at the default), and a filament whose `required_nozzle_HRC` is above 0 is then reported on every plate as harder than the nozzle. Bambu Studio up to 02.08.03 reads the key; from 02.08.04.57 on it is an obsolete key the loader drops, and its printer presets do not have it. The key stays written when the design's printer or the preset has it.

- A printer that keeps `nozzle_type` (in its kept block, `raw`, or its Bambu Studio keys, `slicer`) writes its own.
- A printer that does not (one imported from a preset that did not have it) gets the value of Bambu Studio's own preset of the printer, found among the installed slicers' data folders as for its extruders (`printer_settings_id`, else the profile's name, the kept block's preset or its base, else its `printer_model`), as the preset gives it (an entry per nozzle variant). It is the preset's value, so the printer's entry of `different_settings_to_system` does not name it.
- Neither, and a filament needs a harder nozzle than 0: a warning with the key `nozzle_type` ("the printer's settings do not say its nozzle type, …: import the printer from the slicer again"), only when no installed preset of the printer is found. A preset found without the key is a slicer version that does not read it: no key and no warning.

OrcaSlicer and QIDI Studio projects are not changed.

Whether the slicer then slices that design is a diagnosis script run by hand where Bambu Studio is installed, not a ctest (a fresh export sliced by the slicer's command line, up to 45 minutes; it compares the slicer's own records with the export: each plate's bed surface, objects and their places, filaments and nozzles).

An imported project's own `filament_map` (a list) and `filament_map_mode` (one text) are kept and written back:

- `filament_map` (an extruder per filament, from 1), `filament_volume_map` (each filament's nozzle volume type, by number) and `filament_nozzle_map`: the slicer fills in a missing list, and in its automatic modes it chooses each filament's extruder and nozzle itself. A plate's own lists go before them ([Nozzle assignments of print plates](../topics/nozzle-assignments-of-print-plates.md)).
- `filament_map_mode` (`Auto For Flush`, `Auto For Match`, `Manual`, `Nozzle Manual` or `Default`): `Auto For Flush` when missing, so no extruder is claimed that the design does not name.
- `extruder_ams_count` (a text per extruder, `<slots>#<units>` joined by `|`, as `1#0|4#1`): the command line writes its own in the automatic modes on a printer of two extruders.
- A plate's own bed surface (`bed_type` in `model_settings.config`, named as `curr_bed_type` names it): a plate without one takes the project's, and MitCad has one per project.

`filament_self_index` is not left out: without it the slicer takes one entry, 1, finds no nozzle values for the second filament and reports that on every plate.
