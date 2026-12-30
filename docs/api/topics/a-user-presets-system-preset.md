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

## Object values in a slicer's project

The Bambu Studio family reads some process values from an object of the 3MF project alone, for all its parts, and drops them on a part without a message. `export` with `bambu_studio`, `orcaslicer` or `qidi_studio` writes a value that the file's parts do not all share where its slicer reads it, in `Metadata/model_settings.config`:

- **On the `<object>`**, once: the supports, brim, raft, layer height, line width, seam position, wall generator and the family's other keys of an object (a list per slicer). In OrcaSlicer also the accelerations and jerks, which Bambu Studio and QIDI Studio keep once for the whole project.
- **In the project**, `project_settings.config`, and on no object or part: the values the slicer keeps once for the whole project (in the same file, a list per slicer): the first layer's height, line width and speeds, the travel speed, the resolution, the skirt, the prime tower and others, and in Bambu Studio and QIDI Studio every acceleration and jerk.
- **On the `<part>`**: every other value (`wall_loops`, `wall_sequence`, most speeds).

A value every part of the file shares is the project's, in `project_settings.config`, and on no object. An object is a print plate's item (each copy one of its own), a piece on the print bed, or the whole file when it has one object.

Bodies of one object (an occurrence's, or every body of a file with one object) that print with different values of such a key, or of which only some have one, cannot keep them: the object gets none, and the slicer uses the project's value or its default. The bodies stay one object, and their other values and the other objects are written. A warning names the objects, with the keys in `warnings` and `warning_keys` and the same in words in `warning_messages`: `brim_type: the bodies of Kit print with different values, and the slicer keeps one value for a whole object: …`. Objects with the same keys share one warning.

Bodies of one file that differ in a value of the whole project, or of which only some have one, cannot keep it either: the project gets the first body's, whose process it names too, and none when the first body has none, so that the slicer uses its own. One warning has all such keys: `outer_wall_acceleration: the bodies print with different values, and the slicer keeps one value for the whole project: …`. Bodies on separate plates keep their values with `"plates": "file_per_plate"`. The bed surface, and a plate's `spiral_mode` and `print_sequence`, have rules of their own. The names of the presets (`print_settings_id`) are the project's alone, without a warning.

No such run has been made yet.
