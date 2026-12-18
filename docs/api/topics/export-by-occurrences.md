# Export by occurrences

A 3MF file of the occurrences chosen: 3D Print sends only the placements picked, as its STL files do, and puts each one with a print bed face on its face, also when the body is placed many times turned differently (a nut in an assembly).

- `occurrences`: per body (uid or name, among those written), the occurrences whose placements are written, each a path from the root (`O1/O4` or `Arm:1/Pin:2`; `""` the design itself, for a body of the root); an empty list writes the body's placements as the design shows them (the shown ones, all when none is). A body not listed is written as before. An occurrence that does not place the body is refused (`Body1 is not placed by Nuts:1`).
- `whole`: occurrences sent whole (a component selected), each a path; the placements in each are one object, as they are assembled.

With `on_bed` the file's objects are:

- each occurrence of `whole` (the outermost one a placement is in): one object of the placements in it, put on the bed by the rule of [Export on the bed](../topics/print-bed-faces.md) (one bed face among them turns it, several keep it as assembled);
- the placements `occurrences` picks of bodies with a usable print bed face (printed, the face planar and there), outside those: **when there are two or more**, each is an object of its own, named `Body1 (Nuts:1/Nut:2)`, turned onto its face, its lowest point on the bed and its middle over the plate's centre; one alone stays with the rest, so that bodies printed together (an inlay of another colour) turn with it as before;
- the rest: the file's own object (named after the file), as before.

The objects turned are set side by side along X, the row centred on the plate; a row wider than the printer's bed wraps into rows along Y, centred on the plate too, and objects that still do not fit on the bed give a warning (`the 10 pieces do not fit on the 256 x 256 mm bed …`, `… mm with their brims)` when brims widen them); overlaps with an object kept as designed are left to the slicer's arrange. Neighbours, in a row and between rows, lie apart by [the spacing beyond their brims](../topics/spacing-beyond-the-brims.md). Several objects are several build items of the 3MF file, each a components object of the parts' placements; the Bambu family's `model_settings.config` names each object with its parts. One object is written as before.

The result's `bed` describes the file's own object as before (`body`, `face`, `transform` and `kept` null or empty when it has none: every placement went apart) and adds `objects`, the others, each `name`, `body`, `face`, `transform` (rows as `bed`'s) and `kept`, and `on_faces`, how many placements lie on their print bed faces in all objects (the application's last line, `3 bodies on their print bed faces`). `problems` lists each face once.

```json
{"cmd": "export", "path": "nut.3mf", "bodies": ["F2.b0"], "on_bed": true, "occurrences": {"F2.b0": ["O1/O3"]}}
{"cmd": "export", "path": "nuts.3mf", "bodies": ["F2.b0"], "on_bed": true, "occurrences": {"F2.b0": []}}
{"cmd": "export", "path": "assembly.3mf", "bodies": ["F2.b0"], "on_bed": true, "occurrences": {"F2.b0": []}, "whole": ["Nuts:1"]}
```
