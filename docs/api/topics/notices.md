# Notices

*Error*: the result is missing, the work stopped; *warning*: it ran, but something is wrong in the result or left out (never how it was built: a fillet built as rings, with the faces' cut-outs cleared, or with the kernel's own tangent chains warns only where its result is faulty); *info*: a neutral fact. Success, hints and progress are the application's own; states (suppressed, rolled back, inactive, hidden, pending, driven) are no level.

**Places**. A notice's `message` says what is wrong in the design's terms and names no face, edge or vertex by its topological name (`E{…}`, `F4:side(…)`, `V{…}`), which the user sees nowhere: "The fillet hangs 0.06 mm past the edge of the face beside it. Check the result." The places it is about are its `places`, each one of

- `{"kind": "face" | "edge" | "vertex", "body": "F2.b0", "name": …}`: a face, an edge or a vertex of a body by its topological name (`body` left out where it is not known);
- `{"kind": "point", "at": [x, y, z]}`: a point (millimetres, in the body's component);
- `{"kind": "segment", "from": [x, y, z], "to": [x, y, z]}`: a straight line between two points, in the same coordinates;
- `{"kind": "box", "min": […], "max": […]}`: a small box;
- `{"kind": "region", "sketch": "F1", "name": "r{…}"}`: a region of a sketch by its key (`sketch` left out where it is not known), which the application paints as the profile.

Agents find and select them by those names; the application paints them in the view while the pointer is over the notice. A message the model builds with topological names or region keys in it has them taken out into its `places`, each named in the text by its kind instead ("the fillet of an edge", "at a vertex", "faces" for a list, "has no profile"). A reference a sketch change renamed reads "an edge found again after a change in Sketch1. MitCad used the edge it found in its place; Auto Fix in the feature's context menu writes that edge into the feature and clears this warning" ("a region found as 2 regions …" for a split region; the second sentence says what MitCad did and how the warning goes), its old and new names its places; a feature's references of one kind a change in one sketch renamed are one notice, "2 edges found again after a change in Sketch1. …". A face whose pieces are one face again and an edge on a renumbered piece give that reason in place of the sketch ([Names after a sketch change](../topics/identities-and-names.md#names-after-a-sketch-change)). Such a notice also names the references as the feature stores them, one place each, in its `picks` (`{"kind": "region", "sketch": "F1", "name": "r{…}"}` for a profile; left out for every other notice): a command panel marks those picks of its inputs with the notice's level. The places the geometry gives with its warnings come after them, and names without a body are of the body those give or the feature sets. The `error` of a feature and the `warnings` and `infos` arrays keep the model's own text; the logs too.

- **Features.** The `timeline` and `feature` queries, and the `joints` query's joints, links, constraint sets and rigid groups, give a feature's `level` (null when it has nothing to say) and its `notices` (when any), from one function (`feature_level`, `feature_notices`): failed an error (its error), built with warnings a warning (one notice per warning; one for the references of a kind a change in one sketch renamed), built with infos information (one notice per info), an import note information, then its remarks information (listed in its `remarks` too, and not counted in its `level`, so a feature with remarks alone has a null level). An import note or infos alone do not make the status `warning`: the feature is `ok` with the `info` level. `error` carries only a failure, never the warnings or the import note.

```json
{"uid": "F4", "name": "Rim", "status": "warning", "error": null,
 "level": "warning",
 "notices": [{"level": "warning",
              "message": "The fillet runs onto a face beside it and leaves an edge there, 53 degrees between the faces. Check the result.",
              "target": "F4",
              "places": [{"kind": "face", "body": "F1.b0", "name": "F4:fillet(E{F1:top|F3:side0})"},
                         {"kind": "face", "body": "F1.b0", "name": "F2:fillet(E{F1:side0|F1:top})"},
                         {"kind": "edge", "body": "F1.b0", "name": "E{F2:fillet(E{F1:side0|F1:top})|F4:fillet(E{F1:top|F3:side0})}"},
                         {"kind": "point", "at": [30.0, 0.55, 19.7]}]}]}
```

A preview's result (`preview`) gives its warnings as such notices too, without `target`, and a failed preview's error first; its information after them, as `info` notices (its `infos` keep the model's own text; the line about an own parameter OK will keep as a user parameter is the same in both, as it quotes the user's names); then its remarks, as `info` notices with their places, their messages in its `remarks`.

- **Command and query results.** A result with `warnings` lists them in `notices` as warnings too (in the command and query dispatch and for the bridge's imports); notices a result gives itself come first. The `warnings` key stays beside them for readers of that key; new readers read `notices`.
- **Imports.** The `import_f3d`, `import_fcstd`, `import_ifc` and `import_solidcraft` results have `notices` from their items' outcomes (one per outcome that is a warning or an error, with a count, the worst first), then the report's warnings:

| Import | Information | Warning | Error |
|---|---|---|---|
| `.f3d` (replay) | parametric | partial, fallback, skipped |  |
| FreeCAD | body, component, occurrence, included, parametric | partial, fallback, skipped |  |
| IFC | parametric, stored, mesh, mixed, occurrence, component, axes, cut | partial, not imported | failed |
| SolidCraft | parametric, skipped (nothing to bring in) | partial, unmapped | failed |

The other imports' `warnings` are warnings.

The `import_ipt`, `import_iam`, `import_rvt` and `import_dwg` results (and their reports) have `notices` the same way, then the report's warnings:

| Import | Information | Warning | Error |
|---|---|---|---|
| `.ipt` bodies (`BodyOutcome`) | imported | a solid that is not valid | not built |
| `.iam` files (`FileOutcome`) | part replayed, part as its stored bodies (asked, or no history), sub-assembly placed | a part's replay that fell back to its stored bodies, a file not found (its component empty), a sub-assembly that contains itself | a part not imported |
| `.rvt` elements | features, parts, mesh, reference body | box | not built |
| `.dwg` entities (`EntityOutcome`) | taken, 2D entities left out by design | a 3D entity left out, a body that is not valid | a body not built |

An `.ipt` part replayed with its history has the replay's notices (as `.f3d`) with its bodies'; the watchdog's notes are warnings. An `.iam` import's placements that do not agree with the displayed ones and parts' bodies outside their stored range boxes are warnings with their counts; an `.rvt` import's elements of the kinds built as features that came in otherwise, its walls' missing openings and its links whose models were not found are warnings too.

- **Annotations.** A broken annotation is a warning: its entry in the `annotations` and `drawing` queries has `level` `warning` and a `notices` entry about it, its `error` the reason; one laid out with a caveat (`warning`) likewise.
- **Sheet metal.** The `sheet_state` query's `notices`: what invalidated the sheet an error, what blocks it a warning, each about its feature.
- **Sketches.** The `sketch` query's `notices`: a solve that did not converge or conflicting constraints (its `error`) an error, redundant constraints a warning per offset, pattern and the sketch's own (`An offset: 2 dimensions follow from the others`, `Redundant: 1 constraint follows from the others`; also in its `warnings`, with their entities in `warning_entities`, and the ids in `redundant`), a redundant constraint that still takes freedom away information about it (its `target` the constraint: `the Symmetry partly repeats the others; it still removes one degree of freedom`), unmet inactive constraints information (`Inactive constraints the geometry does not meet: k5`); the sketch's warnings as warnings.
