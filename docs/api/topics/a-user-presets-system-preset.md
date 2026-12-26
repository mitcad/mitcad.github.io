# A user preset's system preset

A slicer lays a project's process, filaments and printer over its **system** presets: for each block the project names the system preset it is based on and, in the Bambu Studio family, the keys that differ from it; every other key takes the system preset's value. A preset of the user's own is no system preset. Named as its own base, the slicer shows it as modified, and saving it there lost what it inherited.

**Import.** A profile or material made of a user preset keeps in `user_presets`, by slicer id and the preset's name:

| Field | Meaning |
|---|---|
| `inherits` | the system preset it is based on, past the user presets between; left out when it names none or the import did not find it |
| `own` | the slicer's keys the preset sets itself, those of the user presets between too |
| `values`, `slicer` | the values and the slicer's own keys it came in with: what the design's are compared with |

A user preset is one under the slicer's `user/` folder, a file elsewhere whose `from` is not `system`, or that inherits and has no `instantiation`; a section of a PrusaSlicer config bundle the user exported (without `[vendor]`) that has an `inherits`; and a PrusaSlicer preset's own `.ini`, which is read as its one layer, named after its file unless it says its name. PrusaSlicer's keep `inherits` alone. Imports over an existing item (`same_name: override`) and merges of a filament's presets carry them. The queries do not list them. Designs and library files from before have none and load as they are: import the preset again to keep its system preset.

**Export.** An entry counts while the item still names that preset for the slicer (`printer_settings_id`, `print_settings_id`, `filament_settings_id`); the names written stay the user preset's.

- `inherits_group` (PrusaSlicer's `inherits_cummulative`) names the system preset, or nothing when it is not known, never the user preset itself.
- `different_settings_to_system` lists the preset's own keys and those written with another value than the preset came in with, the slicer's own keys too. The colour and the density an import gives a filament whose preset has none are not changes.
- Every key written is listed when the system preset is not known, and when another member of the family lends the preset's name: its system preset of that name may hold other values.
- A user printer preset with a known system preset counts as a preset of the slicer's own for the relative extrusion reset and the filament change G-code ([Filament changes at print heights](../topics/filament-changes-at-print-heights.md)); without one the file's G-code counts.

A system preset chosen or typed directly is its own base and lists every key written, and a printer read from a 3MF project keeps the base and the keys of that project.
