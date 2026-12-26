# Queries

`{"query": "<name>", …}`; the result is JSON. Bodies are those at the timeline marker.

| Query | Fields | Result |
|---|---|---|
| `document` |  | `features`, `marker`, `bodies` (count), `undo`, `redo` (labels or null), `redo_revision` (the revision of the state Redo brings back, which no other state had, or null), `undo_depth`, `units` {`length`, `angle`, `length_display` ([Fractional inch display and input](../topics/values.md#fractional-inch-display-and-input)), `sketch_length_decimals` (the places of sketch lengths in the design's unit), `sketch_length_decimals_by_unit` (the places of every length unit by its symbol, 4 for one without a choice), `sketch_length_trim`, `sketch_angle_decimals`, `sketch_angle_trim` (`set_units`)}, `warnings` (what loading the file changed, such as renamed parameters), `revision`, `modified` (not the state last marked saved), `display` {`origin`, `isolated`}; with components `components`, `occurrences` (counts), `active_component` |
| `timeline` |  | `marker`, `entries` and `marker_entries` (when any: when components were made and copied, [When components were made and copied](../topics/when-components-were-made-and-copied.md)), `groups` (when any: `name`, `features` in timeline order, `folded` true for one the timeline shows folded at first, a frame along sketch lines' ([A frame along sketch lines](../topics/a-frame-along-sketch-lines.md))) and `features`: `uid`, `name`, `type`, `suppressed`, `status` (`ok`, `warning`, `error`, `suppressed`, `rolled_back`, `pending` before the first recompute), `error` (only the error of a failed feature; null otherwise), `level` (`error`, `warning`, `info` for an import note alone, or null), `acknowledged` (true for a warning the user acknowledged, left out otherwise; see [Acknowledged warnings](../topics/acknowledged-warnings.md)) and `notices` (when any: the error, the warnings and the import note with their levels; see [Notices](../topics/notices.md)), `import` (what the importer said about it, when it did: a fallback, a partial item, a placeholder; see [The import's outcomes on the timeline](../topics/import-and-export.md#the-imports-outcomes-on-the-timeline)), `component` (when not the root), `made_component` (for a feature that makes a component, a new-component operation or Component from Bodies: that component, which its bodies are in; the timeline marks the feature in its colour; see [Features that follow an operation change](../topics/features-that-follow-an-operation-change.md)), for a sketch before the marker `dof` (0 when fully constrained) and `project_again` (how many of its linked projections [Project Again](../topics/projections.md#project-again) repairs; left out when none), for a sketch or construction feature `visible` and `visible_set` (its light bulb was set), for a feature that uses sketches `sketches` (their uids in timeline order: profiles, paths, guides, curves or points it refers to, also while it is suppressed or after the marker; the browser lists the feature under each), for a [curve feature](../topics/curve-features.md) `curve_feature` (true; left out otherwise) |
| `feature` | `uid`, `brief` (optional, false: a sketch's `def` without what it draws, see [A sketch's brief definition](../topics/a-sketchs-brief-definition.md)) | `uid`, `name`, `type`, `suppressed`, `status`, `error` (only a failure), `level`, `notices` (when any), `visible`, `visible_set`, `warnings` (when any; also as notices), `import` (the import note, when any), `missing_profiles` (when any: the `profiles` references of its definition that no region of their sketch shares a curve with any more, `{"sketch", "region"}`; an edit panel leaves them out), `def` (parameters by name) |
| `parameters` |  | `name`, `expression`, `unit` (`""` for unitless), `value` (mm or rad), `text` (the value in its unit, `"12.5 mm"`), `number_text` (the same without the unit, `"12.5"`; a text parameter's text), `shown_expression` (the expression as the parameters table shows it: the number alone when the expression is one literal in the parameter's own unit, `"10"` for `10 mm` in a millimeter parameter, else the expression as written), `comment`, `kind` (`user`, `model`, `reference`: a driven dimension's, read-only, `linked`: a linked skeleton's, read-only), `owner` (the feature of a model or reference parameter), `dependencies` (names its expression and its limits use), `favorite` and `published`, `type`, and when set `published_own`, `type_set`, the form fields, `overridden` ([Parameter forms](../topics/parameters.md#typed-parameters-and-parameter-forms)), `group` (a user parameter's group, only when it is in one; [Parameter groups](../topics/parameters.md#parameter-groups)); for a user parameter something uses `used_by` (what keeps `delete_parameter` from deleting it, in words: features, bindings, CAM setups and operations, `a sketch dimension of the drawing <name>` and `a dimensional constraint of the drawing <name>` (of a component's drawing with ` in <component>`), `the rule <name>`, `the configurations`, and the parameters whose expressions use it, a feature's as `d1 of the feature Extrude1`); with limits also `limits`, `unclamped`, `unclamped_text`, `unclamped_number_text` (without the unit), `limited`, `limit_message`, `limit_references`, and `intrinsic` for a feature's own limits ([Parameter limits](../topics/parameters.md#parameter-limits)); for a driven dimension of a linked projection of a linked design's circle or arc `source_parameter` and `source_component` (the parameter that drives that curve there and the linked component's name; [The linked parameter beside a driven dimension](../topics/the-linked-parameter-beside-a-driven-dimension.md)); for a `linked` one `source_parameter`, `source_component` and `source_gone`, and `group` under the component's name ([The user parameters of a linked skeleton](../topics/the-user-parameters-of-a-linked-skeleton.md)) |
| `parameter_groups` |  | `groups`: every group of user parameters, a parent before its subgroups, in the order they were made: `path`, `name` (its own), `parent` (`""` at the top), `parameters` (the names in it, not in its subgroups), its form fields ([Parameter groups](../topics/parameters.md#parameter-groups)); `order`: the top level's |
| `form` | none: the design's own form; or `values` alone: the design's own form with these values tried, as the `configure` command takes them (`null`: the formula back); or `component` (or `occurrence`): an inserted component's, with optional `parameters` (values to try, as `set_component_parameters` takes them; null: the row's value) and `config` (a row of its source to try instead of its own); or `library` and `values` (as `insert_component`'s `parameters`): a library part's before it is inserted ([Options of inserted components](../topics/options-of-inserted-components.md)) | the design's form: `fields`, `sections`, `rows`, `row`, `problems` ([Parameter forms](../topics/parameters.md#typed-parameters-and-parameter-forms)); with `values` the form they would give, with the cascade's `moves` and `refused` (the rule that refuses them, or null) as `configure` answers them, without computing the design; a component's: the source's form in the component's values, a bound field `driven` with `bound` and `parameter`, and `parameters`, `config`, `row`, `designation`, `error`, `variants`; a library part's: the form with `moves`, `refused`, `library`, `rev`, `component`. Nothing changes |
| `evaluate` | `expression`, `kind`: `length` (default), `angle` or `unitless`; `parameter` (optional, [Parameter limits](../topics/parameters.md#parameter-limits)) | `value` (mm or rad), `text` (in the document's unit, `"40 mm"`), `references` (parameter names used), `expression` (with decimal points: `"d1 * 1,5"` gives `"d1 * 1.5"`); with `parameter` also `limited`, `limited_value`, `limited_text` |
| [appearances](../topics/appearances.md) |  | the library's and the document's appearances: its entry in [Appearances](../topics/appearances.md) |
| `appearance_image` | `id`, `map` (`base_color` default, `normal`, `roughness`, `metalness`, `occlusion`) | an embedded image of an appearance's texture set: `data` (base64), `format`, `sha256` ([Textures](../topics/appearances.md#textures), [Texture map sets](../topics/appearances.md#texture-map-sets)) |
| `render_settings` |  | the document's render settings, every section and field ([Render settings](../topics/render-settings.md)) |
| `bodies` | `properties`, `volumes`, `versions`, `bbox`, `bbox_known` | `uid`, `name`, `component` (when not the root's), `visible`, `material`, `appearance`, `face_appearances` ([Appearances of faces](../topics/appearances.md#appearances-of-faces)) (when set), `print_appearance` ([Print appearances](../topics/print-appearances.md)) (when it has one), `kind` (`solid`, `sheet`: a surface body, faces or open shells without a closed solid, `mesh`, `empty`; for every body, by which the Browser draws a body's icon; none from a kernel that cannot tell), `mesh`: true for a mesh body ([Mesh bodies in surface operations](../topics/feature-definitions.md#mesh-bodies-in-surface-operations)); with `"properties": true` also `volume`, `area`, `center`, `bbox` {`min`, `max`} (in the component's coordinates), `faces`, `edges` (counts); with `"volumes": true` only `volume` (cheaper); with `"versions": true` also `version`, the shape's version as 32 hexadecimal digits, which changes whenever the body's shape does (MCP's command results list the bodies a command changed); with `"bbox": true` also `bbox` without the other properties (the boxes in MCP's `changes`), measured beside each other, except for the bodies `bbox_known` names ({uid: version}) at their current versions (MCP's snapshot after a command measures only the bodies it added or changed) |
| `profiles` | `hashes`, `sketch` (optional: a sketch's uid or name, as [Feature names are not unique](../topics/commands.md#feature-names-are-not-unique) reads it; only that sketch's regions; a name or uid no sketch has is refused), `measures` (optional: each region's `area` and `center`; MCP asks for them), `point` (optional, `[u, v]` in sketch coordinates: only the region that holds it) | `sketch`, `sketch_name`, `component` (the sketch's component, `C0` for the root's; the profile commands take a region by themselves only of the active component), `region`, `consumed` (an extrude uses it), `face_bounded`: true when an implicit supporting-face boundary participates; `outline` (whether the region is in its sketch's outline set, false for a hole's disc; left out for a face-bounded region and for a sketch whose closed curves cross) and `curves_cross` (true on every region of a sketch whose closed curves cross, see [The outline set](../topics/profiles.md#the-outline-set)); with `"hashes": true` also `hash` (16 hex digits of the region's geometry and sketch frame: the same while the profile's face would be the same); with `"measures": true` also `area` (mm², the outer loop less the holes, exact on its curves: lines, arcs, circles, ellipses, elliptical arcs and splines) and `center` (its centre of area, `[u, v]`, exact too); `point` decides on the curves themselves (a point 1e-6 mm inside a curved edge is found), see [Exact profile measures](../topics/profiles.md#exact-profile-measures) |
| `faces` | `body`; `geometry`, filters `surface`, `min_area`, `max_area`, `normal`, `normal_tolerance`, and `offset`, `limit` ([Faces and edges with geometry](../topics/queries.md#faces-and-edges-with-geometry)) | per face: `names`, `surface` (`plane`, `cylinder`, …), `area`; with `"geometry": true` also its surface's geometry and `bbox`; with a filter, `offset` or `limit` an object: `total`, `offset`, `faces` (each also with `index`) |
| `edges` | `body`; `geometry`, filters `curve`, `min_length`, `max_length`, `radius`, `between`, and `offset`, `limit` ([Faces and edges with geometry](../topics/queries.md#faces-and-edges-with-geometry)) | per edge: `name`, `curve` (`line`, `circle`, …), `length`; with `"geometry": true` also its curve's geometry and `bbox`; with a filter, `offset` or `limit` an object: `total`, `offset`, `edges` (each also with `index`) |
| `dependents` | `uid` | `dependents`: `uid`, `name` of the features that refer to it, directly or through others, in timeline order (what `delete_feature` with `dependents` deletes too); a cut-scope exclusion is no reference, so a cut that only excludes the feature's component or body is not listed |
| `can_reorder` | `uid`, `index` | `ok`, and `error` (the reason `reorder_feature` would give) when not |
| `threads` | `cosmetic` (optional, false: only the cosmetic threads, the ones the view draws; a modelled thread is in the geometry, and its faces are not measured then); `linked` (optional, false: the cosmetic threads of linked bodies and library components instead of the design's own, [The threads of linked bodies](../topics/modeled-threads-of-a-library-component.md#the-threads-of-linked-bodies)) with `bodies` (optional: of these bodies only) | threads on the bodies (thread features and tapped holes): `feature`, `name`, `body`, `face`, `standard`, `designation`, `class`, `right_handed`, `modeled`, `major_diameter`, `minor_diameter`, `pitch`, a multi-start thread's `starts` and `lead`, a tapped hole's thread along part of its wall its `depth` (mm from the hole's start: its offset and length, as the hole's callout gives it; the drawing sheet's hole callouts write it), and from the face `internal`, `radius`, `start`, `end` (points on the axis where the thread begins and ends; a cosmetic thread's end chamfers move them to where their cones meet the cylinder). A modelled thread whose crest lies on its face leaves pieces of the face between its grooves, and the face at the marker is measured. A modelled thread feature whose crest lies off its face (a class's diameters, a radial clearance) takes or covers all of the face along its part, leaving nothing of it (over the whole face) or only what lies outside the part, which does not show where the thread runs: it is listed with the face measured on the body before the feature, as long as the faces it made from it are on the body, and its end chamfers move `start` and `end` to where their cones meet the crest. A tapped hole's modelled thread whose crest lies off its wall (a radial clearance) is listed on the wall as the hole measured it before cutting the thread, as long as the thread's faces made from it are on the body. A tapped hole's cosmetic thread is listed on every copy of its wall too, whatever feature made the copy: a mirror or a pattern (of the hole, of faces or of bodies), a `move` with `copy` or a `derive` (so on a mirrored component's body too), through copies of copies (`F7:inst1(F3:hole0.wall)`): under the hole's `feature` with the copy's `body` and `face`, its size, class, hand and part as the hole's, measured on the copy's wall from the copy's start; a modelled one's copies are in the geometry and are not listed. A copy a pattern scales (a Size per Step's) is listed at the size it is built with: the size of the thread's series at or below its major diameter times the copy's factor (an M10 hole's copies at 90 %: M9x1.25, M8x1.25, M7x1), with that size's `designation`, diameters and `pitch`, a custom thread's major diameter times the factor at its pitch, named `<major>x<pitch>`; a thread with no size that small is not listed on that copy (the pattern makes no such copy of a hole). Copies that are not scaled are listed at the hole's size. A cosmetic thread feature is listed on the copies of its faces the same way (`F6:inst1(F4:side(c1))`): under the thread's `feature` with the copy's `body` and `face`, its size, class, hand, part and end chamfers as the thread's, measured on the copy from the copy's own end, for the copies of a mirror or pattern whose features include the thread (or a mirror or pattern that does), of a mirror or pattern of bodies or faces after the thread, and of a `move` with `copy` or a `derive` after it (so on a mirrored component's body too), through copies of copies; a copy made without the thread (its feature mirrored alone, the body mirrored, moved or derived before the thread) is listed under no thread. A copy that a thread feature threads itself (a hole's wall's too) is listed under that feature only, and so are the copies made of it after that feature. Copies are listed in the order of their names |
| `thread_sizes` | `standard` (`iso_metric`, `unified`, `whitworth`, `npt`, `tyre_valve`, `forming_screw`, `trapezoidal`, `iso_taper`, `iso_parallel` or `custom`; all when left out) | `standards`, ISO metric first, then Unified, Whitworth (bolt sizes, then the pipe sizes `G 1/4`), NPT, tyre valve, forming screw and trapezoidal threads (`Tr8x1.5`, the preferred pitch first), ISO 7-1's taper threads (`R`, `Rc`) and its parallel internal ones (`Rp`, `"internal_only": true`: for holes only), and last `custom` (`"custom": true`, no sizes and no classes; its size is given): `standard`, `title` (the thread type's name), `default` (true for ISO metric), `sizes` (smallest first: `size` as the table names it, `10`, `1/4`, `#10`; `major_diameter` mm; `designations`, the coarse pitch or UNC first, each one `thread` and `hole` accept), `classes_external`, `classes_internal`, `default_class_external` (6g, 2A, Medium, Standard, 7e), `default_class_internal` (6H, 2B, Medium, Standard, 7H); a taper pipe thread's size also `tap_drill` (mm: the minor diameter of the internal thread its effective length into it, NPT's L2 and ISO 7-1's gauge length); a size whose designations name the side (ISO 7-1's taper threads) also `designations_external` (a shaft's: `R 1/4`) and `designations_internal` (a hole's: `Rc 1/4`) |
| `thread_chamfer` | `designation`, `standard` (`iso_metric` when left out), `internal` (false when left out); for `custom` `major` and `pitch` instead of `designation` | the size's default end chamfer ([thread](../topics/feature-definitions.md#thread)): `diameter` (mm, from the size table), `angle` (45, degrees to the axis) |
| `named_views` |  | in the order added: `name`, `eye`, `target`, `up`, `perspective` (when true), `orthographic_faces` (when true), `height`, `display_state` (the [Display State](../topics/display-states.md) the view brings, when set) |
| `recompute_times` |  | the features the last recompute evaluated (cache hits left out), in timeline order: `uid`, `name`, `type`, `ms` (wall time of its evaluation); and `ms`, their sum |
| `changes_since_saved` |  | `known` (the state last marked saved is on the undo or redo stack, or is this one), `steps`: oldest first, the labels of the undo steps made since (`Change d3`), or `Undo <label>` for those undone since, leaving out those that changed only the display state; empty when nothing else changed or not known (never saved, a step dropped by a new command after undo) |
| `report` |  | `timeline` and `bodies` with properties; with components also `components` and `instances` (with properties) |

Other queries: `sketch` ([Sketch queries](../topics/sketch-queries.md)), analysis, [components](../topics/components-and-occurrences.md#component-commands-and-queries), `dxf_info` (DXF), `cache` ([Caches](../topics/caches.md)), `tangent_chains` ([Tangent chains](../topics/queries.md#tangent-chains)), `placement_features` ([The features that insert, move or join picks](../topics/queries.md#the-features-that-insert-move-or-join-picks)), `discard_history` ([Discard History](../topics/discard-history.md)), `feature_inputs` ([Feature inputs](../topics/feature-inputs.md)), `policy`, `policies`, `sketch_supports` ([Design policy](../topics/design-policy.md)), `project_policy` ([A project's design policy and own presets](../topics/design-policy.md#a-projects-design-policy-and-own-presets)), `measurements` and `annotations` ([Measurement objects](../topics/measurement-objects.md), [Annotations](../topics/annotations.md)).

- `evaluate` reads the expression as a value slot of that kind does: a bare number takes the document's unit of the kind (`"90"` as an angle is 90 degrees); a result of the wrong dimensions, a syntax error or an unknown name rejects the query with the reason.
- With `MITCAD_LOG_TIMING=1` each step also writes a line on standard error as it ends, `Timing script steps[i] <command>: <ms> ms, processor <ms> ms` (the processor time of all the process's threads during the step), after the `Timing evaluate` lines of the features it evaluated, and the script a line `Timing script steps: started` before its first step.

## Faces and edges with geometry

The `faces` and `edges` queries tell where each face and edge is, in the body's component's coordinates, mm and radians:

```json
{"query": "faces", "body": "F2.b0", "geometry": true, "surface": "cylinder",
 "max_area": 500, "offset": 0, "limit": 50}
{"query": "faces", "body": "F2.b0", "normal": [0, 0, 1], "normal_tolerance": 0.001}
{"query": "edges", "body": "F2.b0", "geometry": true, "curve": "circle", "min_length": 30}
```

- `"geometry": true` adds each item's geometry and its `bbox` {`min`, `max`} (the tight axis-aligned box; null for a face without geometry or a degenerate edge). A face on a plane has `origin` (the plane's point nearest to the model origin) and `normal` (out of the material); on a cylinder or a cone `origin` (the axis point nearest to the face's centre), `axis` (pointing along its largest component) and `radius` (a cone's at `origin`, with `half_angle`); on a sphere `center` and `radius`; on a torus `center`, `axis`, `major_radius` and `minor_radius`; on other surfaces (B-splines that lie on none of these) only the box. An edge has `start` and `end`; a circle or an arc also `center`, `radius` and `normal` (it runs counter-clockwise about the normal from `start` to `end`, the same point for a full circle).
- Filters: faces by `surface` (the type `surface` names), `min_area` and `max_area` (mm²), `normal` (planar faces whose outward normal is that direction, of any length, within `normal_tolerance` radians, default 1e-6); edges by `curve`, `min_length` and `max_length` (mm). Edges also by `radius` (circles and arcs of that radius within 1e-4 mm) and `between` (one or two surface types, `["cylinder", "sphere"]`, the types of the two faces the edge lies between, in either order; one type: at least one of its faces of it). All given filters apply together.
- With a filter, `offset` or `limit` the answer is an object: `total` (the number of items that match), `offset`, and `faces` or `edges`, the matching items from `offset` on, at most `limit` of them, each with its `index` in the body's face or edge order. Without them it is the array of every item. A large body (hundreds of faces of holes) is read in pages this way; a modelled thread's (thousands of turns, about 16 000 faces) must be over MCP, whose answer in one piece with geometry passes its 8 MiB response limit.
- So an MCP pick (`ui_select`, `ui_command`'s selection inputs) of such a face or edge without a `geometry` field, whose type the application reads from these queries, is taken as round. Only faces and edges stored as those types are tested: all of them where a filter asks for the type (`surface`, `normal`, `curve`, `radius`, `between`'s faces), otherwise only the answer's page. A face found on none of the surfaces is known by its shape afterwards, so asking again about a body of many free-form faces is quick. A kernel that cannot read them leaves the stored types.

## Tangent chains

`{"query": "tangent_chains", "body": "F2.b0"}` gives the tangent chains of a body at the timeline marker: what a pick takes with Tangent Chain on, so that the application's hover can show it before the click.

| Query | Fields | Result |
|---|---|---|
| `tangent_chains` | `body`; `faces` (default false); `edge` or `face` (optional) | `body` alone: `kind` `edges`, `chains`: the groups of two or more edges (names) that a fillet or chamfer with a tangent chain rounds together when one of them is selected. With `faces: true`: `kind` `faces`, `chains`: the groups of two or more faces (each by its first name) that a shell, draft, replace face or offset face with a tangent chain takes together. With `edge` (or `face`): `chain`, the chain that holds the edge (face), or the edge (face) alone, and `count`, its length. An edge or face the body lacks is an error; a missing edge's error lists existing edges that share a face with it ([Suggestions for an edge that is not found](../topics/identities-and-names.md#suggestions-for-an-edge-that-is-not-found)) |

- Every edge and face is in at most one chain; one in none stands alone.
- An edge chain is the dressups' own (`fillet`, `chamfer`): an edge continues into every edge that meets it end to end in the same direction (within 0.01 rad) and lies between faces at an angle, and on from those, until the chain closes or stops. It stops where the edges turn, as the fillet's contour does, and where a concave edge meets a convex one. A rounding with a variable radius, an asymmetric one or one of curvature continuous (G2) cross-sections follows the geometry kernel's own chain instead, which can be shorter (it also stops at a vertex where a third sharp edge meets). An edge between tangent faces (no dressup rounds it) is in no chain.
- Where a face beside an edge has no normal at a point the rule looks at (a surface of revolution on its axis, an earlier rounding that narrows to a point at a vertex), the normal's limit along the edge is taken there. Each edge at a vertex is weighed on its own: one the rule still cannot weigh is left out of the chain at that vertex, while the other edges there are weighed as usual, and the query and the dressups' selections give no error for it. An edge picked by itself is still rounded.
- A face chain is the faces connected through smooth edges (the faces meet at less than 0.001 rad along the whole edge), as the face tools grow their selections.
- The chains are worked out for the whole body at once, so a client asks once per body and looks each hovered item up; the application does so per command run (app/COMMANDS.md, `withHoverChain`).

## The features that insert, move or join picks

Nothing changes.

| Query | Fields | Result |
|---|---|---|
| `placement_features` | `picks`: each `occurrence` (a path from the root; `""` or left out for the root) and optionally `body` | `features`: the uids of the features that insert, move or join one of the picks, each once, in Timeline order (below); `entries`: the occurrences among the picks that have a Timeline entry, in Timeline order |

```json
{"query": "placement_features",
 "picks": [{"occurrence": "O1/O4", "body": "F2.b0"}, {"occurrence": "O2"}]}
→ {"features": ["F5", "F9", "F12"], "entries": ["O2"]}
```

- **`picks`**: each an `occurrence` path from the root (`""` or left out for the root) and optionally a `body` seen through it. A body picked in a placed component stands for that occurrence too.
- **`features`**: every feature that matches one of the picks, each once, in Timeline order (suppressed and rolled-back features too). A feature matches a pick when it is:
  - an **insertion** of the picked occurrence: the feature that made its component (a new-component operation, Component from Bodies), the base feature of a linked component, or the pattern whose copy the occurrence is;
  - a **Move/Copy** of the picked body (`move` with the body in `bodies`; shared by every occurrence of the body's component), or a Move/Copy (`move_occurrence`) or **Capture Position** of the picked occurrence;
  - a **joint** or **as-built joint** with either side on the picked occurrence or on an occurrence inside it, a joint with a side on the picked body's own geometry (a side without an occurrence), or a **rigid group** with the picked occurrence among its members.
- **Paths**: a feature stores its occurrence paths from its own component down. Such a path names a pick when the pick's path is an occurrence of the feature's component followed by the stored path. So a feature of a component placed several times applies to each of its occurrences, and a feature of the root names one placement by its full path, also through repeated nested subassemblies (`O1/O4` and `O2/O4` are told apart).
- **`entries`**: the picked occurrences that a Timeline entry stands for ([When components were made and copied](../topics/when-components-were-made-and-copied.md)): made empty, pasted, or inserted as a copy with its history. The last occurrence of a pick's path alone: neither a sibling's entry nor that of the subassembly it is in. Such a placement has no insertion among the `features`; its other features still match.
- An unknown occurrence matches nothing.

## sketch3d

| Query | Fields | Result |
|---|---|---|
| `sketch3d` | `uid`; `path` (optional: {`curves`, `chain`, `reversed`}, a route, below) | `uid`, `name`, `type` (`spatial_sketch`), `support`, `frame` {`origin`, `x_axis`, `y_axis`, `normal`} (null when the support was not found), `points` [{`id`, `at` (local, solved), `position` (component), `determined`, `on_sketch_plane`}], `curves` (as in the definition, with `plane_bound`, `determined` and `geometry`: a line's `start`, `end`, `length`; an arc's or circle's `normal`, `radius` and an arc's `sweep` and `length`; an ellipse's `major`, `minor` and `normal`; a spline's `degree`, `knots`, `weights`, `control_points`, and an open fit-point spline's `end_tangents` [start, end] (C'(t), where its tangent handles are); a reference curve's, as found from its source before the solve, also when it failed: `kind` `line` (`start`, `end`), `conic` (`center`, `normal`, `x_axis`, `major`, `minor`, `start`, `end`, `closed`), `bspline` (`degree`, `poles`, `weights`, `knots`) or `helix` (`center`, `axis`, `x_axis`, `radius`, `pitch`, `start`, `end`), local coordinates), `constraints` (as in the definition, with `in_plane`, a tangency's solved `sense`, an attachment's `target` as found before the solve, `redundant`), `dimensions` (as in the definition with `value` the parameter's name, `driven`, `expression`, `measured`, `in_plane`, `redundant`), `references` (the [linked reference records](../topics/3d-sketch-commands.md#linked-references-of-3d-sketches)), `chains` (below), `evaluated`, `status` {`dof`, `fully_constrained`, `determined` {`points`, `lines`, `curves`}, `redundant`, `measured` {`k3`: value}} (null when it did not solve), `warnings`; when there are any: `patterns` ([Mirrors and patterns](../topics/3d-sketch-commands.md#mirrors-and-patterns-in-a-3d-sketch)), `texts` [{…, `id`, `plane` (`XY`, `YZ`, `ZX` or `rotated`), `outline` or `outline_error`}] (a text that follows parameters with the text and numbers they give now), `failure` (below), `planar` (the records a converted sketch keeps in the plane); when it has a planar view: `regions` (the profile regions' keys) and `plane_curves` (its curves in its sketch plane); when it solved: `flat` (whether `sketch3d.convert_to_2d` can turn it into 2D), `off_plane` and `off_plane_messages` (what lies out of the plane, when anything does); with `path`: `route` |

```json
{"query": "sketch3d", "uid": "F3",
 "path": {"curves": ["c6", "c3"], "chain": false, "reversed": false}}
```

- **`failure`** gives a failed evaluation's `kind` (`definition`, `support`, `reference`, `value`, `conflict`, `not_converged`, `invalid_geometry`), `message` (plain words), `detail` (the same with the ids, names and points, when it says more), `places` (a source's vertex, edge or face, when it has one), `constraints` and `entities` (the sketch's own places, by id).
- **`chains`** lists what chain selection finds: [{`curves` (an open chain's in order from the free end of the end curve with the smaller id, a closed one's from its smallest curve, a branched one's in id order), `closed`, `branches` (the points where three or more meet, when any), `path` (the typed path that takes the chain whole, for an open or closed one without branches)}]; a curve without ends (a circle, an ellipse, a closed spline) is a closed chain of its own; construction curves and reference curves are in none.
- **`route`** (with `path`): how a Pipe would run along those curves of the sketch (`chain` and `reversed` as in the typed path, both optional), found from the sketch's joints as the recompute finds it: {`curves` (in order along the path), `forward` (for each, whether the path runs along its own direction), `start`, `end` (the points the path starts and ends at; null for a closed curve), `closed` (it ends where it starts)}, or {`error`, `message`, `places`} with the reason a Pipe along them would fail or be refused: `error` for agents with the ids and points (`the path branches at p2 (40.000000, 0.000000, 0.000000): c3, c5 and c8 meet there`, `c9 does not join the others: ...`, `c7 is a closed curve: ...`, `3DSketch1 has no curve c99`), `message` the same in plain words (`the path branches at a point: 3 curves meet there`) and `places` the points it is about, when it has them. A uid that is no 3D sketch gives `{"error": "F3 is not a 3D sketch"}` as the route.

The curvature comb analysis takes a 3D sketch's curves as its items (construction-measure.md, "Curvature comb").

## feature_curves

| Query | Fields | Result |
|---|---|---|
| `feature_curves` | none | `[{"uid", "name", "points"}]` in timeline order: each [curve feature](../topics/curve-features.md) before the timeline marker that evaluated (an Intersection, Helix, Equation, Isoparametric, Blend, Composite Curve, a Curve on Face, an Offset Curve, a Curve Through Points, a Reference Edges, a cosmetic weld, a Move of curves), its curve as one polyline in its component's coordinates ([Drawn curves follow their shape](../topics/curve-features.md#drawn-curves-follow-their-shape)); a curve whose pieces do not all join also has `polylines`, one for each run of pieces that join, which the view draws instead. A curve that a Move before the marker moved without a copy is not listed: it is drawn where the Move put it, as the Move's own curve |

It reads the results only: no geometry is computed.

## copy_bodies

Copies bodies and occurrences of the design as data that [`paste_bodies`](../topics/commands.md#paste_bodies) pastes into this design or another.

| Query | Fields | Result |
|---|---|---|
| `copy_bodies` | `bodies` (each `{"body": "F2.b0", "occurrence": "O1/O4"}`: a body where it is shown; `occurrence` empty or left out for a body of the root), `occurrences` (occurrence paths, uids or names: their visible bodies) | `source` (the design's name), `count`, `names` (the bodies' names), `bodies` (each `name`, `brep` (its shape placed in the design's coordinates, the B-rep data as a base feature writes it), `mesh`, `material` and `material_appearance` (the material the design gives it and its default appearance there, as definitions), `appearance` (its own appearance or its component's, as a definition), `face_appearances` (painted faces by their place among the body's faces)) |

```json
{"query": "copy_bodies", "bodies": [{"body": "F1.b0"}], "occurrences": ["O1"]}
```

- **What it takes.** Each chosen body where it is shown (a hidden one too), and the visible bodies of each chosen occurrence (with those of the occurrences inside it), each once, as they are placed at the timeline marker (the evaluated placements), in the order chosen. The design does not change.
- **Kept anywhere.** The answer holds the shapes' data and the definitions of their materials and appearances, so it can be kept (the application puts it on the system clipboard) and pasted into this design or another, also after the design copied from changed or closed; nothing refers back to it.
- **Refused** in words: nothing chosen (`choose the bodies or components to copy`), a body or an occurrence the design does not have at the marker, and a choice that shows no body (`what is chosen shows no bodies to copy: show the bodies to copy first`).

## body_timeline

The steps of the timeline that make and may change a body, with what they use.

| Query | Fields | Result |
|---|---|---|
| `body_timeline` | `body` | `body`, `name`, `features` (feature uids in timeline order), `component` (the component the body is in after the last of them) |

```json
{"query": "body_timeline", "body": "F4.b0"}
```

It lists, over the whole timeline (also after the marker): the step that made the body; every later step that may change it, classified by definition as a recompute's final bodies classify them (the bodies a step names, any body of its component, any body at all), following the body into the component a `component_from_bodies` on it makes; and, step by step backwards, what each of those uses (its referenced features: a sketch, construction geometry, the creator of a body it reads with that body's own steps before it), in any component. After [`clone_body`](../topics/commands.md#clone_body) the source's list holds the copy step (it names the source); the clone's holds the source's steps through the copy, the copy and the component step. A body that no step made is refused. The application's timeline filter on a body (Show in Timeline Only on a body's row) shows these steps and the joints that place the body's component.

## welds

Lists the design's [weld](../topics/feature-definitions.md#weld) features in timeline order with their totals (the welds that are built).

```json
{"query": "welds"}
```

```json
{"count": 1, "length": 200.0, "volume": 2500.0, "mass": 0.019625,
 "welds": [{"uid": "F3", "name": "Weld1", "kind": "fillet", "side": "arrow", "bead": "solid",
            "process": "135", "size": 5.0, "leg2": 5.0, "penetration": 0.0, "corner": 90.0,
            "body": "F2.b0", "other": "F1.b0",
            "parts": ["Body2", "Body1"], "status": "ok", "joints": 2,
            "edges": ["E{F2:side0|F2:side1}", "E{F2:side1|F2:side2}"], "welds": 2, "spots": 0,
            "all_around": false, "length": 200.0, "section": 12.5, "volume": 2500.0,
            "material": "Steel", "mass": 0.019625}]}
```

A row's `status` is `ok`, `error` (with the `error` a person reads), `suppressed` or `rolled_back`; a weld not built has no joints, length, volume or mass. `length` is the welds' total length along their joint edges (mm, spots 0), `section` the bead's section (mm², a spot's nugget's round section), `volume` the filler metal's (mm³: a solid bead's as the kernel measures it, a cosmetic one's its section along its length and round its corners; spot and stake welds lay none), `mass` the filler's (kg) of the density of the first part's material (steel when it has none), `all_around` whether the joint edges close a loop. A fillet's row has its second leg `leg2` and its `penetration` (also where the definition leaves them out) and, when built, the `corner` it lies in (degrees between the parts' faces); a groove's its bevel angles `bevel1` and `bevel2`, their sum `angle` (degrees), its root gaps `root_gap1` and `root_gap2` on the two sides of the joint and their sum `root_gap` (mm), an intermittent weld's its `weld_length` and `pitch`, a spot weld's its `pitch`.

`parts_list` and `build_cut_list` take `"welds": true`: their answers then carry the same rows as `welds` beside their own (the Bill of Materials' and the cut list's exports list the welds after their tables).

## sheet_state

```json
{"query": "sheet_state","body":"F3.b0"}
```

One sheet body's state at the marker: the state's `schema` and `algorithm` version numbers, `body`, `owner`, `status`, hex `version` and `shape_generation`, `rules`, `rules_version`, the reference-frame `panels` projection, the authoritative `charts`, `bends`, `joins`, `opened` and curve `lineage`, `invalidated`, `blockers`, textual `diagnostics` and `notices`, and when present `opened_panels`, `overlays`, `gaps` and `approximation`. Omitting `body` returns an array of every current sheet entry. A missing or unavailable body returns `{body, status: "unavailable"}`; a state that does not match the body's geometry or owner adds the diagnostic `sheet state does not match current geometry`.

- `panels`: each has `id: {feature, slot}`, a component-local sketch `frame`, and `region.loops`, each with named exact curve segments.
- `charts`: a tagged panel or bend domain id, exact bounded material curves and a plane or cylinder embedding. A plane's `front_to_back_sign` is `positive` or `negative`; it is independent of chart winding and stays explicit when a bend is opened by the geometry primitives. The developed chart of an opened bend keeps its chart coordinates: `u` along the neutral strip from its stationary-side tangent line (`u = 0`) to the moving side (`u = BA`), `v` along the axis.
- `bends`: a bend's `folded_embedding` is its cylinder while folded and, while it is open, the cylinder that refolding would build while holding its `u = 0` side. A kerf bend's record carries its slit lattice (`lattice`; [Kerf bends](../topics/sheet-process-profiles.md#kerf-bends-living-hinges)).
- `opened`: each bend open in the evaluated sheet, with the Unfold that opened it (`by`) and its fixed panel (`stationary`).
- `gaps`: the sheet's corner gaps, each with the two panels on either side (`panels`: the face that holds the kept material and the wall, or a corner's two walls), the corner's line in the folded sheet (`line`) and the gap (`width`). Convert to Sheet Metal records one at each rip (the rip's edge), a flange on several edges one at each corner between its walls (the line in the corner's bisecting plane along the walls from where their roots meet), and Corner Seam and an Extrude Join ripped from a wall record theirs. A later flange on several edges mitres its walls across a recorded gap (finding corners across it: [`sheet_flange`](../topics/feature-definitions.md#sheet_flange)), and the Flat Pattern develops the face with the gap. A state without `gaps` (saved by an older version) reads as one with none; such a design records them when it is recomputed, its geometry the same.
- `overlays`: the material changes the domains cannot hold, by `type`: a `change` (an ordinary fillet or chamfer, `{"feature", "type": "change", "placement", "removed"}`, [Ordinary features on a sheet body](../topics/sheet-metal-bodies.md#ordinary-features-on-a-sheet-body)), a `straight` Straight [`sheet_cut`](../topics/feature-definitions.md#sheet_cut) through a bend or an inclined panel, a `punch` ([`sheet_punch`](../topics/feature-definitions.md#sheet_punch)) and a `bead` ([`sheet_bead`](../topics/feature-definitions.md#sheet_bead)). Punch and bead overlays keep the developed form; a Straight cut's overlay and a `change` overlay block Unfold, Refold, Fold, Bend, Perforate and the Flat Pattern. An overlay carried to a copy of the body names the body it was made on as `source`.
- `status` is `valid`, `invalid` after an operation without a sheet adapter, or `blocked` when a failed operation kept geometry but stops it being used as valid material. Invalidity takes precedence when both causes exist; `blockers` still reports every responsible failed feature.
- `invalidated` names the first operation that took the sheet meaning away; later operations on the invalid body do not replace it.
- `diagnostics` are the messages of `invalidated` and the blockers; `notices` gives them with their levels: what invalidated the sheet an error, what blocks it a warning, each about its feature.

Feature previews additionally report `sheet_states` from the preview result; querying the committed document does not publish the preview. It is part of MCP's read-only query interface.

## sheet_bodies

```json
{"query": "sheet_bodies"}
```

Every sheet-metal body at the marker, for the browser's Sheet Metal folder: `body`, `name`, `status`, `rules` and `rules_name`, the resolved `thickness`, `bend_radius`, `allowance` (the rules' allowance method's type, such as `k_factor`, `bend_table` or `equation`), `k_factor` (null for a method other than a K-factor), `process` and `kerf`, the numbers of `panels`, `bends` and `open` bends, and `flat_pattern`: null without a Flat Pattern item, else its `status` (with `area` and `bends` when valid, `diagnostics` otherwise: the reason in words, as [`flat_pattern`](../topics/queries.md#flat_pattern) gives it), `shown`, `stationary`, `reference_side` and `face` (the face picked as the Fixed Face on a lofted flange or a contour roll, else null). For a sheet laid flat by triangulation ([`sheet_convert`](../topics/feature-definitions.md#sheet_convert) with `development` `triangulated`) it gives the Flat Pattern's `approximation` (`method`, `triangles`, `edges`, `across`, `seam`, `holes`) without the `folds`. The browser's rules row names the allowance method ("bend table", "unfold equation"). It is an MCP read-only query.

## sheet_reference

```json
{"query": "sheet_reference","body":"F3.b0","face":"F3:sheet_side0(F2:sheet_curve(c2[c1,c3]))"}
{"query": "sheet_reference","body":"F3.b0","edge":"E{F3:sheet_front(0)|F3:sheet_side0(F2:sheet_curve(c2[c1,c3]))}","at":[5,10,0]}
```

What a face or edge of a sheet body picked in the view stands for, in the form the sheet features store (faces named by their domains: [Sheet-metal bodies](../topics/sheet-metal-bodies.md); the boundary form: [Boundary references](../topics/sheet-metal-bodies.md#boundary-references)). Arguments: `body`, `face` or `edge`, optional `at` (a point of the pick in the body's coordinates) and optional `boundary` (a stored reference on the same wall, which an edit loads). On a contour roll `blank_at` (`[x, y]`, a point of its blank) instead of `face` and `edge` asks where that point lies on the body.

- The answer has `body` and `domain` (`{kind, id}`). Only the walls along a contour roll with a section of arcs alone have no `domain`: they answer `wall` and the arc the roll runs along as `bend` ([picking an arc](../topics/insert-sheet-parts.md#unfold-and-refold-of-chosen-arcs-of-a-contour-roll)).
- A front or back face of a lofted flange on one of its folds (picked with `at` within the bend's lines, or beside a sharp fold), or of a contour roll on an arc of its profile, adds `fold` (`{feature, slot}`): the bend as the Flat Pattern numbers it, which a Sheet Cut's `open_bends` takes. That name as a bend's face (`F5:sheet_bend_front(0)`) answers the lofted flange's or the roll's panel with the same `fold`, and where the bend lies on the body (an edit loads a Sheet Cut's Across Bends so): a roll's arc as `face`, the front face of the piece of the roll's section it turns (`<F>:side(c<k>)`), a lofted flange's fold as `at`, a point of its front on the fold's line where the blank has material (its middle first, then points nearer its ends). That face, or a front face picked at that point, answers the same `fold`.
- A wall, or the edge between a wall and its own panel's surface, adds `boundary` (the Flange/Bend form `{panel, curve, piece?}`), `pieces` (how many pieces of the curve the panel has) and `straight`. For a straight boundary the answer gives its `axial` start and end, from which a flange's `width` (`middle`, `before`, `after`) is measured.
- A wall picked with `at` (a point picked on a straight edge) also answers how far along the edge it lies as `along` (0 at its start, 1 at its end as the face's outline runs), and gives the straight boundary's ends in its own direction as `line` (`{"start": [x, y, z], "end": [x, y, z]}`, on the face's front surface). A Rip's `single_point` `at` takes `along` ([`sheet_rip`](../topics/feature-definitions.md#sheet_rip)).
- The edge between two walls of one panel adds `corner` (the Corner Round/Chamfer form, incoming and outgoing in the contour's direction, with pieces when the curves have several) and `straight`.
- The edge between a panel's wall and a bend's side (`E{F6:sheet_bend_side0(…)|F6:sheet_side0(…)}`) answers the panel's corner between that wall and its tangent line to the bend.
- The edge between the side walls of two different panels whose names give no corner (a wall's side named after another panel whose side lies in one plane with it, as the far corner of a channel's second flange) is found by where the edge runs, as an edge named after an ordinary feature is: the panel corner whose thickness edge it is.
- **An edge in several pieces.** When a curve has several pieces, `at` chooses the nearest, and the answer's `boundary` carries `at` (the middle of the picked piece, a point of the panel's chart) only where the piece number alone leaves several pieces (a flange's edge in several pieces: [`sheet_flange`](../topics/feature-definitions.md#sheet_flange)). With no point picked, a given `boundary` chooses the piece (the answer's `boundary` is the stored one) or the query refuses a stored piece that is gone (`the selected piece of the sheet's edge is no longer there: select the edge again`); without either, `piece` is left out, `straight` says whether the pieces are all straight (so the Flange's own refusal reaches the panel), and the feature reports the ambiguity.
- **Joined caps.** The kernel joins the coplanar caps of panels that meet at a seam into one face named after one of them (on a flat sheet of several panels in one plane the whole front is one face). On a panel's surface, an `at` outside the named panel's material that lies on another panel's surface picks that panel. The edge between a panel's wall and such a face answers the wall's boundary, as for the edge between the wall and its own panel's surface (the panel named by the cap and the wall's panel lie in one plane), `straight` for a straight one.
- An edge an ordinary feature named (a thickness edge at a panel corner) is named by where it runs: the corner whose vertex it joins on the front and back surfaces. A straight edge such a feature named on a panel's front or back surface (the outline of material a Join added to a panel in its plane) is the boundary it runs along: the answer of a picked wall (`boundary`, `pieces`, `straight`, `axial`) with its `domain` and the `surface` it lies on (`front`, `back`), when exactly one straight boundary piece of the panels' charts holds both its ends. A planar face such a feature named, with `at`, is the panel whose surface holds that point on its material (`domain`).
- A [sheet_lofted_flange](../topics/feature-definitions.md#sheet_lofted_flange)'s front and back faces (`<F>:lofted_front(<i>)`, `<F>:lofted_back(<i>)`, one for each region of the transition) are its one panel, `{"kind": "panel", "id": {"feature": "<F>", "slot": 0}}`. A [sheet_contour_roll](../topics/feature-definitions.md#sheet_contour_roll)'s faces named after its section's front and back curves (`<F>:side(c<k>)`, `k` from 1 to the profile's pieces `m` and from `m + 2` to `2m + 1`) are the roll's panel; the lines across the section's ends and the roll's start and end are no surface and fail. So Sheet Cut's and [set_flat_pattern](../topics/commands.md#set_flat_pattern)'s `stationary` come from a pick of either body's face; the Flat Pattern keeps the chart's own layout.
- A face of another kind, a domain the sheet does not have, or a body that is no sheet at the marker fail.

It is an MCP read-only query.

## sheet_seam

```json
{"query": "sheet_seam","body":"F3.b0","stationary":{"feature":"F3","slot":0},"moving":{"feature":"F3","slot":1}}
```

The two boundaries of the registered seam two panels of a sheet body share (a coplanar seam a Bend can fold), the `stationary` panel's first. No such seam, or several, fail. It is an MCP read-only query.

## sheet_corner_edges

```json
{"query": "sheet_corner_edges","body":"F3.b0","corners":[{"panel":{"feature":"F6","slot":0},
 "incoming":{"type":"generated","feature":"F6","slot":53},
 "outgoing":{"type":"sketch","sketch":"F5","segment":"c2[c1,c3]"}}]}
```

The thickness edge each corner of a `sheet_corner_round` or [`sheet_corner_chamfer`](../topics/feature-definitions.md#sheet_corner_chamfer) (the form [`sheet_reference`](../topics/queries.md#sheet_reference) answers, pieces included) lies on in the body at the marker, in the corners' order: `{"body": "F3.b0", "edges": ["E{F6:sheet_bend_side0(F6:sheet_curve(40))|F6:sheet_side0(F5:sheet_curve(c2[c1,c3]))}"]}`. It is the body's edge between a wall along one of the corner's curves and another wall, of the same panel for a corner between two walls, or the side of a bend for a corner beside a bend (whose tangent line to the bend has no wall), that `sheet_reference` names as that corner (the edge's middle choosing among pieces). A corner the body has no edge for is `null`: one the feature's own round or bevel took away (asked after it), or curves that do not meet. Where the kernel lists no edge between two walls of the body, a corner between two walls is the edge named after the walls of its curves. A body that is no sheet at the marker fails, as for `sheet_reference`. The command UI asks it when it edits a Corner Round or Corner Chamfer, once the timeline is rolled back to the feature, so the view highlights the corners where the feature finds them (app/COMMANDS.md). It is an MCP read-only query.

## sheet_flange_corners

The corners a flange on several edges would have, for the Flange panel's per-corner Miter and Corner Shape ([sheet_flange](../topics/feature-definitions.md#sheet_flange), several edges).

```json
{"query": "sheet_flange_corners","body":"F3.b0",
 "edges":[{"panel":{"feature":"F3","slot":0},"curve":{"type":"sketch","sketch":"F2","segment":"c1[c4,c2]"}},
          {"panel":{"feature":"F3","slot":0},"curve":{"type":"sketch","sketch":"F2","segment":"c2[c1,c3]"}}]}
```

`edges` are the boundaries as the definition gives them (`boundary`, then `boundaries`), on the sheet at the timeline marker. The answer is `{"body": …, "corners": [{"edges": [0, 1], "at": [x, y, z]}, …]}`: each pair of the edges that meet, by their indices, and the corner's point (the middle of the two ends on the front surface; across a recorded corner gap, where the two edges' lines come closest). Edges that meet none of the others have no corner, nor have edges of one face that run on from each other in one line: their run is one edge, named by its first index, and its ends meet the others; more than two edges at one corner are refused in words (`More than two of the flange's edges meet at one corner; …`). The panel takes a picked corner (an edge or a vertex) as the corner nearest the pick.

## contour_roll_join

```json
{"query": "contour_roll_join", "sketch": "F5", "curves": ["c6"]}
```

Which sheet body a [sheet_contour_roll](../topics/feature-definitions.md#sheet_contour_roll) with this profile (`sketch`, `curves`) would join: `{"body": "F3.b0"}`, or `{"body": null}` when the profile is not one line or lies along no free straight edge of a flat face of a valid sheet, on the edge's end face from one end of the edge to the other (a sheet of a contour roll or a lofted flange is not offered). The Contour Roll panel asks it when the profile is picked and gives the roll that `body`.

## flat_pattern

The Flat Pattern of a sheet-metal body as evaluated at the marker ([Flat Pattern](../topics/flat-pattern.md)). An MCP read-only query.

```json
{"query": "flat_pattern","body":"F3.b0"}
```

Omitting `body` lists every item. Every bend is developed while the fixed panel stays where it is, seen from the item's Seen From side ([Seen From and the drawing's frame](../topics/flat-pattern.md#seen-from-and-the-drawings-frame)).

**A valid answer** has `status: "valid"`, the source `sheet_version`, `stationary`, `x_axis`, `reference_side`, `thickness`, the 3D `frame` of the drawing on the viewed surface in the body's coordinates (`origin`, `x_axis`, `y_axis`, `normal`; its normal away from the material), `regions` (the union of all developed charts: one closed material region, exterior loop first, then holes, as exact bounded curves), the developed `area`, the developed solid's `volume`, 2D `bounds`, `domains` (`domain` and `to_flat`, each chart's isometry into the drawing), `bends`, `settings` (the item's, its kept `bend_order` among them) and `bend_order`. Each bend has `bend`, signed `angle`, `radius`, `k_factor`, `allowance`, `direction` (`up` when its inside is on the viewed side, otherwise `down`), `centerlines` at `u = BA/2` and `tangents` at `u = 0` and `u = BA`, each line clipped to the bend's remaining material; a kerf bend's also has `slits`, the slits in place of reliefs ([Kerf bends](../topics/sheet-process-profiles.md#kerf-bends-living-hinges)). `bend_order` is `{"set": false, "bends": [{"number": 1, "bend": {"feature": "F5", "slot": 0}}, …], "automatic": [{"feature": "F5", "slot": 0}, …]}`: `set` whether an order is kept, `bends` the order in force with numbers, `automatic` the sheet's bends in their automatic order (also while an order is set; empty for a sheet without bends).

A valid answer also has:

- `tears`: each Tear bend relief's slit as one cut line `{start, end, length}`, from the middle of its mouth on the outline to the middle of its bottom, in flat coordinates (a notch of the outline whose bottom is the Tear clearance long between two sides square to it). The outline and its area keep the notch as the body has it. The blank of a fold whose bend ends at a line torn by a slit is the blank less the slits' Tear clearance.
- `forms`: one per punch (`feature`, `form`, `"component"` for a component's form, `flat`, `direction` `up` when the forms stand out of the viewed side, `points`, and `curves` as lines, arcs and circles in flat coordinates); empty without forms ([sheet_punch](../topics/feature-definitions.md#sheet_punch)).
- `beads`: `feature`, `direction`, `outline` and `centerlines` as lines and arcs in flat coordinates ([sheet_bead](../topics/feature-definitions.md#sheet_bead)).
- `approximation`, for a sheet laid flat by triangulation ([sheet_convert](../topics/feature-definitions.md#sheet_convert) with `development` `triangulated`): `method` (`triangulation`), `triangles`, `edges` (the largest difference, mm, of a length along the pattern's edges from the faces'), `across` (of a length across it: the faces' lines between the edges, the straight lines between them, the diagonals not laid), `seam` (opened at a seam), `holes` (the number of holes laid out) and `folds` (`start`, `end` in flat coordinates and `angle` in degrees, positive folded towards the side seen: where two triangles meet at 0.01° or more; kept only where there is material). A pattern split where its strip's edges meet is two fans touching at a point: the Flat Pattern builds a blank of each fan and shows them together, and its `area` and `volume` are both fans'.

**Other answers.** A sheet without a body or sheet state at the marker gives `status: "unavailable"`; an invalid sheet, a stale or inconsistent development, a self-overlap or a developed solid that does not build gives `invalid`; a later failure that blocks the sheet gives `blocked`. They return `diagnostics` and no `regions`, so nothing can be exported from them. For an invalid or blocked sheet the one diagnostic says why in words, as a sheet feature on that sheet does: the feature that took the sheet meaning away by its name, its reason and what can be done, without internal ids:

- a change that only removed material points to Sheet Cut (`this body is no longer sheet metal: Extrude2 changed it in a way its sheet metal cannot hold (the cut keeps the cutter's walls, …); to cut across bends, use Sheet Cut instead`); so does a change without a sheet-metal form, such as a Scale;
- one that added material points to the sheet's features that add it (`… (it adds material where it crosses a bend); to add material to sheet metal, use Face, Flange or Extend instead`);
- an import's fallback, the body its file stores in place of an item the import could not rebuild (a base feature that replaces the body), says so, why that body is no sheet and that the feature's import note gives the import's reason (`this body is no longer sheet metal: the import could not rebuild Flange5 and took the body the file stores for it, which its sheet metal cannot hold (the file's body adds material outside the sheet's flat faces); the feature's import note says why it was not rebuilt; to unfold the finished part, convert it with Convert to Sheet Metal`); where the feature carries the import's note (`Stands in for Flange4 (sheet walls … pass through each other. …)`), the diagnostic names the import's own reason from it instead, the first item's reason in its brackets, its first sentence (`this body is no longer sheet metal: the import could not rebuild Flange4 (sheet walls Flange4 (bend) and Flange4 (bend 4) pass through each other) and took the body the file stores for it, which its sheet metal cannot hold (the file's body adds material outside the sheet's flat faces); to unfold the finished part, convert it with Convert to Sheet Metal`); without a note (a base feature made by a script) it points to the note. A sheet feature's refusal on such a body is its own;
- the feature that failed on a blocked sheet (`this body's sheet metal is blocked: Move1 failed on it`).

The browser's Flat Pattern row shows that diagnostic. The sheet's stored diagnostics with the features' ids are its `causes` (`feature`, `message`), for agents. Every other diagnostic is in words too: the body is "this body", the walls a failed development names are named by their features as the timeline names them (`SheetFlange3`, `SheetFlange3 (wall 2)`, `SheetFlange1 (bend)`), the feature of an overlay by its name; the same diagnostics with the ids (`body F3.b0 has no Flat Pattern`, `panel F6 slot 0 does not develop flat: …`) are its `details`, given only where they differ.

## flat_point

Maps between a Flat Pattern's drawing and its body. An MCP read-only query.

```json
{"query": "flat_point","body":"F3.b0","flat":[2.8,10]}
{"query": "flat_point","body":"F3.b0","model":[3.5,10,-0.5]}
```

With `flat`, a drawing position, it answers the point of the body (`model`, on the front surface); with `model`, a point of the body inside its material, the drawing position (`flat`). Both answers have the `domain`, its `chart` coordinates and the material `depth` from the front surface. A point outside the material fails. On a sheet laid flat by triangulation ([sheet_convert](../topics/feature-definitions.md#sheet_convert) with `development` `triangulated`) a pattern point has no place on the body: `flat` is refused (`the pattern is laid flat approximately, by triangulation: its points have no exact place on the body`). The DXF export and what the command UI asks follow the same mapping.

## bend_table

The bend table of a sheet's Flat Pattern without a file. An MCP read-only query.

```json
{"query": "bend_table", "body": "F3.b0"}
```

Arguments: `body`, and optional `reference_side` (`front` or `back`, for this answer only). It answers what [export_bend_table](../topics/flat-pattern.md#bend-table-export) writes in JSON: `bends` and `rows`, in the [bend order](../topics/flat-pattern.md#bend-order), each row with `order`, its bend's number. An invalid or blocked sheet gives the Flat Pattern's refusal.

## sheet_bend_table

The bend tables MitCad ships, and the table of a rules feature or an allowance, for the Bend Table allowance method of [sheet_rules](../topics/feature-definitions.md#sheet_rules). An MCP read-only query.

```json
{"query": "sheet_bend_table","rules":"F1"}
{"presets":[{"id":"steel","label":"Steel","rows":264},…],
 "values":"allowance","preset":"steel","rows":[{"thickness":0.5,"radius":0.5,"angle_deg":5,"value":0.058},…],
 "csv":"thickness_mm,radius_mm,angle_deg,allowance_mm\r\n0.5,0.5,5,0.058\r\n…"}
```

Without arguments it lists the shipped tables (`presets`: `id`, `label`, `rows`). With one of `rules` (sheet rules whose allowance is a bend table), `allowance` (an allowance as the rules take it, with `rows`, `preset` or `csv`: what a panel has) or `preset` (a shipped table's id) it also gives that table (the export: `values`, `preset`, `rows`, `csv`), settled as a command would settle it. Rules of another method are refused (`the allowance is a k factor, not a bend table`).

## sheet_process

```json
{"query": "sheet_process","component":"C0"}
```

`component` is optional (the active one when left out; MCP read-only). The answer gives the profile of the component's newest sheet rules at the marker (suppressed rules left out), else of its material, and the commands the profiles filter:

```json
{"component":"C0","rules":"F1","process":"board","label":"Board","source":"rules",
 "commands":[{"command":"sheet.corner_relief","available":false,
   "reason":"Corner reliefs are for metal sheet; this part's sheet rules are for board."},
  {"command":"sheet.glue_flap","available":true}, …],
 "boards":[{"id":"c_flute","name":"Corrugated C flute 4 mm","thickness":4,"flute":"C","deduction":4}, …]}
```

- `rules` is null when the component has no sheet rules; then every command is available.
- `source` is `rules` (the rules name their `process`), `material` (the material's or its class's profile) or `default` (metal).
- `commands`: each filtered command with `available`, and when it is not available the `reason` in words, as the disabled command's tooltip shows it ("Finger joints are for laser-cut sheet (plywood, MDF, acrylic); this part's sheet rules are for board."). Filtered: Corner Relief and Hem (metal); Glue Flap, Standard Box and Export Die Line (board); Finger Joint, T-Nut Slot, Kerf Bend and Flat Pack (laser sheet). The other sheet commands are offered for every profile.
- `boards`: the board profile's boards (`id`, `name`, `thickness`, `flute`, `deduction`), which [add_standard_box](../topics/commands.md#add_standard_box)'s `board` names.

Each sheet body's profile, allowance method and kerf: the [sheet_bodies](../topics/queries.md#sheet_bodies) query. The profiles themselves: [Sheet process profiles](../topics/sheet-process-profiles.md).
