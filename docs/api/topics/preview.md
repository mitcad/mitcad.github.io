# Preview

`preview` takes an `add_feature` or `edit_feature` command and evaluates it on a copy of the document without committing it. An `add_feature`'s `component` evaluates it in that component, as `add_feature` would add it there; the active one when left out. The result:

```json
{"uid": "F5", "name": "Extrude3", "status": "ok", "error": null, "warnings": [],
 "bodies": [{"uid": "F2.b0", "name": "Body1", "changed": true}], "removed": [], "tool": true}
```

- `bodies`: all bodies at the marker after the command (`changed`: new or modified by it; a changed body with faces that keep the look of the body they came from also has `face_appearances`, as the `bodies` query's, on the previewed shape: [Faces that keep their tools' appearances](../topics/faces-that-keep-their-tools-appearances.md)); `removed`: the bodies it removes; `warnings`: what a feature that succeeded built with caveats (the `status` stays `ok`).
- A pattern adds `elements`: every element's transform as 3 rows of 4 by element number, suppressed ones too, and `element_points`: where each element is, by the same numbers ([Where a pattern's elements are](../topics/feature-definitions.md#where-a-patterns-elements-are)). A construction feature adds its `datum`. A sweep adds `sweep_path`, where its profile lies on its path ([sweep](../topics/feature-definitions.md#sweep)); a pipe too, with the number of its path's sharp corners ([pipe](../topics/feature-definitions.md#pipe)).
- A `move`, `move_occurrence` or `move_face` adds `motion`, what its motion was worked out from ([What a move's preview reports](../topics/feature-definitions.md#what-a-moves-preview-reports)).
- A command that places occurrences elsewhere (a joint, a `move_occurrence`) adds `placements`: each occurrence whose placement in the design changes, `path` (uids from the root, `O1/O4`; an occurrence inside a moved one is listed too) and `transform` (4x4, in the design), so a preview can show the bodies where it puts them.
- `instances` (when there are any): the occurrence/body pairs the command makes, each `body`, `occurrence` (uids from the root, `O1/O4`; empty in the root), `transform` (4x4, in the design) and `visible` (false in a hidden occurrence or for a hidden body); a new body has one in each occurrence of its component, at that occurrence's placement. `removed_instances`: the pairs the command takes away (`body`, `occurrence`). Every other body keeps its pairs: a display shows it where and when the `instances` query shows it, with `preview_body_shape` for a changed one.
- `preview_body_shape(uid)` returns a body as the command leaves it and `preview_tool_shape()` the extrusion before its boolean (a split's or trim's extended tool: [The extended tool of a split or trim](../topics/splits.md#the-extended-tool-of-a-split-or-trim)).
- `tool_instances` (with `tool`): where that tool is in the design. The tool is in its feature's component's coordinates, so there is one entry per occurrence of that component (one with an empty `occurrence` in the root): `occurrence` (uids from the root), `transform` (4x4, in the design) and `visible` (false in a hidden occurrence). A display draws the tool, and the app's provisional drag proxy of it, at these placements.
- An `edit_feature` preview computes the feature in its own component (not the active one) under its own uid, and when the marker is before the feature (an editor rolls it back) the feature is computed all the same, the later ones staying rolled back. With `through` (the marker the editor rolled back from) the features right after it that only place occurrences (joints, as-built joints, rigid groups, constraint sets, motion links, `move_occurrence` and `capture_position`; suppressed ones passed over) are computed too, up to `through`: an assembly's later joints and rigid groups hold in the preview as in the design, and `placements` lists the occurrences they place. The first other feature and those after it stay rolled back, so an edit's preview never recomputes later geometry.
- The next command or `clear_preview` drops the preview; committing the same command reuses its results.

## Several features in one preview

A `preview` of `add_feature` takes `more` (the application's Fillet and Chamfer on the edges of several bodies, a feature for each body): further definitions added after `def` in the same copy of the document, each as its own `add_feature` would add it (into `component` when given, the active component otherwise), and computed together, so that the report's `bodies` mark every body the batch changes and `preview_body_shape` gives each of them. Nothing is committed; OK adds them as `add_feature` commands of their own, merged into one undo step (`merge_undo`).

```json
{"cmd": "add_feature", "def": {"type": "fillet", "body": "F1.b0", "edges": ["E{F1:side1|F1:top}"], "radius": 2},
 "more": [{"type": "fillet", "body": "F2.b0", "edges": ["E{F2:side1|F2:top}"], "radius": 2}]}
```

- The report is `def`'s (`uid`, `name`), with the `warnings`, `infos` and `remarks` of every feature of the batch, and its `status` and `error` those of the first feature that does not compute. That feature's index is `failed_definition`: 0 for `def`, 1 for the first of `more`; left out when all of them compute. The application names the body of that feature in its message (`Body2: …`).
- `more` with `fit_faces` or `auto_operation` is refused; an empty `more` is the plain preview.
