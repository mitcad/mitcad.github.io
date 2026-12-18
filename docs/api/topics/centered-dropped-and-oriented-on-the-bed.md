# Centered, dropped and oriented on the bed

Send to Slicer puts every piece on the plate: a body without a print bed face is written on the plate, not where the design has it. `export` with `on_bed` (3MF, STL and OBJ) takes, each `true` when left out and refused without `on_bed` (but `center` of a 3MF with a `dialect`, below):

- `center`: the middle of each piece's box over the plate's center (the design's printer's `bed_shape`, else (128, 128)); false keeps its X and Y.
- `drop`: each piece's lowest point onto the bed (z = 0); false keeps its Z.
- `auto_orient`: a piece without a usable print bed face (none, or only faces that are gone or not planar, which are reported all the same) is turned onto the face the automatic orientation finds; false leaves it as the design has it (−Z down). A body's own print bed face, one chosen in `bed_face`, and the several faces of a piece kept as assembled ([Print bed face chosen](../topics/print-bed-face-chosen.md)) always come first: the automatic face is computed again on every export and never stored.

A 3MF with a slicer's `dialect` but without `on_bed` is centred too: its whole build moved alike in X and Y so that the box of its bodies is over the plate's center, their arrangement and heights as designed. A slicer's project keeps its objects where the file puts them, in the bed's coordinates, and the design's origin is no place on the bed: a box from the origin would lie at the bed's corner, its skirt or brim outside the printable area, which Bambu Studio and QIDI Studio refuse. `center: false` (allowed without `on_bed` only with a `dialect`) keeps the design's X and Y; the print plates' files keep their plates' places.

`center` and `drop` apply after the turn to every piece: turned onto a face, oriented automatically, kept as assembled or as designed; the bodies of a piece keep their places to each other. The 3MF objects of [Export by occurrences](../topics/import-and-export.md#export-by-occurrences) are set side by side along X only while `center` is on, [beyond their brims](../topics/spacing-beyond-the-brims.md). A piece neither turned nor moved has no `transform`; with `plan` the transform is the turn alone (null for a piece not turned).

**The automatic orientation** looks at the piece as a whole, its printed bodies' faces where its placements put them (the kernel's `face_meshes` at the `low` refinement):

- candidates are the named planar faces whose plane supports the piece's convex hull: every vertex lies on the plane or on its inner side, so the piece lies on it without going below; coplanar faces are one candidate, named by the largest; curved faces and a mesh body's triangles are none;
- each candidate is scored (smaller is better, each term without a unit): the overhang area after the turn (triangles facing down within 45° of straight down, those on the bed left out) over the whole area, weight 1; minus the contact area with the bed over the whole area, weight 0.5; plus the height after the turn over the box's diagonal, weight 0.1;
- scores within 1e-9 are alike: the face whose normal is nearest to −Z in the design wins (a piece already lying well keeps its orientation), then the face listed first;
- no candidate: the piece stays as the design has it.

The result's `bed` (and each of its `objects`) adds `auto` (true when the face is the automatic orientation's, not a print bed face; such a face does not count in `on_faces`) and `occurrence` and `occurrence_name` (the placement whose face lies on the bed, as in `choices`; null without a face), and `bed` adds `center` and `drop` as used. A problem's warning then drops `printed as in the design`.

```json
{"cmd": "export", "path": "print.3mf", "bodies": ["F2.b0"], "on_bed": true}
→ {"bed": {"body": "F2.b0", "name": "Body1", "face": "F2:start(…)", "auto": true,
           "occurrence": "", "occurrence_name": "", "center": true, "drop": true,
           "transform": [[1, 0, 0, 98], [0, 1, 0, 108], [0, 0, 1, 0]], "plate": [128, 128], …}, …}
{"cmd": "export", "path": "print.stl", "bodies": ["F2.b0"], "on_bed": true,
 "center": false, "drop": false, "auto_orient": false}
```
