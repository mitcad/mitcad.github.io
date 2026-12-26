# Nozzle assignments of print plates

Without assignments the slicer chooses, by the project's own mode.

- **Whose:** a plate's own, or, while the design has no print plates, those of the one build that an export of bodies makes. The first plate added takes over the build's; the last plate deleted gives its own back.
- **An assignment** is `{"material", "appearance", "nozzle", "volume"}`: the material by id (or name in a command); `appearance` (an id) only when it is for that one, left out for every appearance of the material without one of its own; `nozzle` from 1 to 16; `volume`, the nozzle's volume type by the slicer's number (0 standard, the default, 1 high flow, 2 hybrid, 3 TPU high flow; at most 15). They name filaments, not slots: an export numbers its filament slots by the bodies, and both lists follow.
- **Set** with `edit_print_plate`'s `nozzles`, the whole list; `null` or `[]` clears it, and the project's own mode decides again. `plate` is left out only for the build of a design without plates, with `nozzles` alone. One undo step, `Set Nozzle Assignments of Vase` or `Clear Nozzle Assignments of Vase` (without `of` for the build). Refused: an unknown material or appearance, a filament listed twice, a number out of range.
- **Kept** in the design file as `"nozzle_assignments": [{"plate", "filaments": [assignment]}]` (`plate` left out for the build). A material deleted from the design takes its assignments along; one merged into another gives them to it.

```json
{"cmd": "edit_print_plate", "plate": "Vase", "nozzles": [{"material": "pla-white", "nozzle": 1}, {"material": "pla-red", "nozzle": 2, "volume": 1}]}
{"cmd": "edit_print_plate", "plate": "Vase", "nozzles": null}
{"cmd": "edit_print_plate", "nozzles": [{"material": "pla-white", "nozzle": 1}]}
```

The `print_plates` query gives a plate's `nozzles` (each assignment with the material's `name`, which a command does not take; the field is absent without any), the build's beside `plates`, and `printer_nozzles` when the design's printer has more than one. With `"filaments": true` each plate (the answer itself without plates) also lists the filaments it prints with, in the order of their first use, then the assigned ones nothing there prints with: `{"assignment", "name", "color", "nozzle", "volume", "printed"}`, `nozzle` and `volume` null without an assignment, `assignment` the fields that name the filament in one.

**Import.** `import_print_profile` of a Bambu Studio project reads each plate of `Metadata/model_settings.config` whose `filament_map_mode` is `Manual`: `filament_maps` (a nozzle per filament of the project) and `filament_volume_maps`; a number out of range is taken as the slicer takes it (nozzle 1, volume type 0). Into the design, with `choose`, plates that all assign alike go to the build, or to the design's one plate, in the import's undo step: `"nozzle_assignments": {"plate": id or null, "nozzles"}`. Plates that differ, a design of several plates and `choose` false change nothing and answer `{"choose": [{"number", "name", "nozzles"}], "message"}`, each `nozzles` ready to set on a plate once it is chosen; the application asks for it. Into a library only the report's `left_out` names them.

**Export.** For Bambu Studio a plate with assignments has `filament_map_mode` `Manual`, `filament_maps` and `filament_volume_maps` in its `<plate>` block, an entry per filament slot of the file; the project's own `filament_map_mode` stays, as one text. The build of a design without plates gets one `<plate>` with these and its objects (`model_instance`); without assignments it has none, as before. An export of bodies from a design with plates takes the assignments of the plates they print on when those are alike. Warnings:

- a filament printed without a nozzle beside others that have one: sent to nozzle 1;
- assignments of other filaments than the bodies print with: not sent;
- a nozzle the printer does not have;
- bodies on plates that assign differently, sent without their plates: not sent;
- another slicer: not sent, only a Bambu Studio project keeps them.

No such run has been made yet.

The sliced file's `Metadata/slice_info.config` gives each filament a `group_id`, the slicer's own number of a nozzle from 0, and each `<nozzle>` there names a number's extruder (`id`, and `extruder_id` from 1). On a printer with one nozzle per extruder a filament assigned by hand gets its nozzle's number less one, so `group_id` 0 for nozzle 1.
