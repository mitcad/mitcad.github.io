# Print bed face chosen

A piece kept as assembled because two or more print bed faces apply to it can be put on one of them: 3D Print asks the user which, and the export turns the piece onto the face named. `export` with `on_bed` (3MF, STL and OBJ) takes:

- `bed_face`: `{"body", "occurrence"}`, or a list of them, one per piece: the body (uid or name) and the occurrence of its placement (`O1/O4` or `Arm:1/Pin:2`; `""` or left out for the design itself). The piece that placement is in (the file's own object, or an object of [Export by occurrences](../topics/import-and-export.md#export-by-occurrences)) turns so that the face's outward normal at that placement points straight down, its lowest point on the bed and its middle over the plate's centre, as for a single bed face, whatever the automatic rule says; the bodies keep their places to each other. A body whose print orientation is a direction is named the same way, and its direction points down. `bed.body` and `bed.face` (or the object's) name it, `kept` is empty and `on_faces` counts the placements of that body turned alike. Refused: a body not written (`Body1 is not among the bodies written`), without a print bed face (`Body2 has no print bed face`) or with one that cannot lie on the bed (its reason), a placement not written (`Body1 is not written where Nuts:1 places it`), two faces in one piece (`the print bed faces of Body1 in Pair:1 and Body2 in Pair:1 are chosen for one piece; choose one`), and without `on_bed`.
- `plan`: true gives only how the bodies would lie, before anything is written: the result's `bed` as the export would give it (a 3MF piece's `transform` is its turn alone, without the move onto the bed), and no file is written or meshed (only the automatic orientation meshes the faces of a piece without a usable bed face, coarsely). Without `on_bed` it is refused.

The result's `bed`, and each of its `objects`, has `choices`: the faces a piece kept as assembled for several bed faces could lie on, one per placement (a body placed twice turned differently has two), each `body`, `name`, `face` (as assigned; null for a direction), `occurrence` (uids, as `bed_face` takes it) and `occurrence_name`; empty when the piece turns onto a face or has none or one.

```json
{"cmd": "export", "path": "pair.3mf", "bodies": ["F2.b0", "F3.b0"], "on_bed": true, "plan": true, "whole": ["Pair:1"]}
→ {"bed": {"kept": ["F2.b0", "F3.b0"], "choices": [
     {"body": "F2.b0", "name": "Body1", "face": "F2:end(…)", "occurrence": "O1", "occurrence_name": "Pair:1"},
     {"body": "F3.b0", "name": "Body2", "face": "F3:side(…)", "occurrence": "O1", "occurrence_name": "Pair:1"}], …}, …}
{"cmd": "export", "path": "pair.3mf", "bodies": ["F2.b0", "F3.b0"], "on_bed": true, "whole": ["Pair:1"],
 "bed_face": {"body": "F3.b0", "occurrence": "Pair:1"}}
```
