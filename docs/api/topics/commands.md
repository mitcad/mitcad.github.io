# Commands

`command` takes one command object (`{"cmd": "<name>", …}`) or an array of them. An array runs in order, each command its own undo step, and stops at the first failure (`commands[2]: …`); the result is the array of results.

Every result has `"recomputed"`: the number of features the command evaluated (results from the cache, including a preview's, are not counted), and `"error"`: the first failed feature (`"Fillet1: …"`) or null. A command that took results from the result store has `"restored"`, their number. A failed feature does not reject the command: it is skipped, and the `timeline` query shows its error. When any feature fails, the result also has `"failed_features"`: each one and whether this command added or edited it (Failed features in command results).

A command that brings a warning to a feature that was there before it says so in its result: `"warnings"` lists each warning such a feature has now and did not have before the command, as `"<feature's name>: <warning>"` in timeline order, the text the `feature` query gives (with the names, for agents), and `"warning_messages"` says the same in plain words. So `set_parameter`, `suppress_feature`, `set_marker`, `undo` and the others tell, for example, that a driven dimension split an extruded profile and the extrude kept its region as the pieces (`"Extrude1: region r{…} found as r{…} + r{…} after a change in Sketch1"`), without a look at the timeline; a warning that stays as it was is not repeated, and one that goes brings nothing. In `add_feature` and `edit_feature` they come after the feature's own warnings (which are without its name; no `"warning_messages"` there); in a sketch command after its own, in both lists. A feature the command added is left out (`add_feature` gives its own, an import reports its items). A command whose `"warnings"` say something else (an export's, a count) keeps them as they are. In every case each is also a warning among the result's `"notices"`, with the feature's uid as its `target` and its places.

## Timeline and parameters

| Command | Fields | Result |
|---|---|---|
| `add_feature` | `def`, `name` (optional), `component` (optional: a component's uid or name; the active component when left out), `after` or `index` (optional: where in the timeline, see Adding a feature in the middle of the timeline); `fit_faces` and `shared` (a thread, at the marker: its faces fitted to it in the same undo step, [Fitting the face to the thread](../topics/feature-definitions.md#fitting-the-face-to-the-thread)); `uid` (optional: the feature's uid instead of the next one, refused when a feature has it; counting goes on after the larger of the two, Scripts from the timeline); `pieces` (optional, with `uid`: what the feature remembers of the pieces of its splits, as the design file's `split_pieces`) | `uid`, `name`, `parameters` (created); with `fit_faces` `fitted` and `fit_left`; for a new-component operation placed beside a component that takes no components `placed_in`, `instead_of`, `placement_warning` (Design policy) |
| `edit_feature` | `uid`, `def` (same type) | `parameters` (created); `user_parameters` and `notes` when a value that uses its slot's own parameter kept that parameter as a user parameter ([Values](../topics/values.md)); when the edit makes a new component placed beside a component that takes no components `placed_in`, `instead_of`, `placement_warning` (Design policy) |
| `delete_feature` | `uid`, `dependents` (default false) | `deleted`: uids in timeline order; `notices` for the cut-scope exclusions it dropped ([Assembly scope for Extrude Cut](../topics/feature-definitions.md#assembly-scope-for-extrude-cut)). What a joint that goes as a dependent placed stays where it is |
| `suppress_feature` | `uid`, `suppressed` (default true), or `expression` (a condition the suppression follows; Bindings); `dependents` (default false: with `suppressed: true`, the active features that use it too, [Suppressing with the dependents](../topics/commands.md#suppressing-with-the-dependents)) | with `dependents` `suppressed`: the uids whose suppression changed, in timeline order |
| `reorder_feature` | `uid`, `index` (new timeline index) |  |
| `rename_feature` | `uid`, `name` |  |
| `rename_body` | `uid` (body), `name`; or `formula` instead of `name`: a text formula the name follows (Names by formulas) | with `formula`: `name`, the name it gives |
| `set_marker` | `position`: the number of features before the marker; `temporary` (default false); `hold_results` (default false, [A sketch edit's rolled-back results held](../topics/a-sketch-edits-rolled-back-results-held.md)) |  |
| `add_parameter` | `name`, `value` (number in mm, or an expression) or `expression`, `unit` (optional), `comment`, `min`, `max`, `step`, `strict` (Parameter limits), `group` (a path nested with `/`, made when it does not exist; Parameter groups), and the form fields of `set_parameter` but `reset` (Parameter forms), one undo step |  |
| `set_parameter` | `name`, and any of: `value` (number in mm or rad, written in the parameter's unit, or an expression; `true`/`false` for a boolean) or `expression`, `unit`, `comment`, `favorite`, `min`, `max`, `step`, `strict` (Parameter limits), `group` (a user parameter's; `""` takes it out of its group, Parameter groups), `type`, `published`, `label`, `help`, `widget`, `value_labels`, `value_pictures`, `visible_when`, `formula`, `reset` (Parameter forms); one undo step | `changed`: parameters whose values changed, the text parameters whose texts changed among them, whether `value` or `expression` was given |
| `rename_parameter` | `name`, `new_name` |  |
| `remove_parameter_name` | `name`: a dimension's or a feature's parameter (or a driven dimension's reference) | `name`: its automatic name now (the next free `d<n>`), `rewritten`: the parameters whose expressions were rewritten ([Values](../topics/values.md)) |
| `delete_parameter` | `name` (only when no feature and no other parameter uses it) |  |
| `add_parameter_group` | `group`: a path nested with `/` (`Cabinet/Doors`); the parent groups it lacks are made too (Parameter groups) | `group`: its path |
| `rename_parameter_group` | `group`, `new_group` (the whole new path) | `group`: the new path |
| `delete_parameter_group` | `group`: its parameters move to its parent group, its subgroups up a level | `moved`: the parameters that were in it |
| `set_parameter_group` | `names` (user parameters), `group` (`""`: out of their groups) | `group` |
| `set_parameter_group_properties` | `group`, any of `label`, `help`, `icon`, `collapsed`, `visible_when`, `published`, `order` (Parameter forms) | `group` |
| `order_parameter_group` | `group` (`""`: the top), `parameters` and/or `subgroups` in form order | `group` |
| `set_units` | `length`: the document's length unit (`mm`, `cm`, `m`, `in`, `ft`, …); `sketch_length_decimals` (optional): decimal places of sketch lengths by unit, 0 to 12 each (Sketch length decimal places) | `changed` |
| `group_features` | `features` (uids of a run of features next to each other in the timeline, in any order, none in a group yet), `name` (default the next free `Group<n>`) | `name` |
| `ungroup` | `name` | the features stay |
| `rename_group` | `name`, `new_name` |  |
| `recompute` | `all` (default false): every feature evaluated again from the start, without cached or stored results ([Recompute All](../topics/commands.md#recompute-all)) |  |
| `sketch.*` | see [Sketch commands](../topics/sketch-commands.md) |  |

- New features go in at the timeline marker, which moves after them (with `after` or `index`, at that place before the marker).
- `add_parameter` and `set_parameter` reject commands containing both `value` and `expression`. `set_parameter` also accepts only `unit`, `comment`, `favorite` or `group`; a unit-only edit keeps the existing expression, so `10 mm` in `cm` is still 10 mm. A unit of another kind (a length to an angle or to no unit) keeps the number instead: an expression that is one number in the old unit (`0.2 mm`, as the `parameters` query's `shown_expression` gives `0.2`) becomes that number bare, read in the new unit (`0.2` without a unit, 0.2 deg), in the same undo step, and only when no other parameter's value changes with it (else refused: "gap cannot change to Number: rim would change from 0.12 cm to 0.3 cm"); any other expression stays and is refused when it does not fit the new unit.
- Parameters copied from another document retain that document's default units for implicit units inside expressions. The `parameters` query and saved parameter record expose them as `expression_units` (`length`, `angle`). Editing the expression or applying a configuration keeps these defaults; the parameter's own `unit` still takes precedence for its dimensions. Changing the destination document's units does not reinterpret these copied expressions. Their parameter references remain editable.
- `delete_feature` refuses while other features refer to the feature (`Extrude1 is used by Fillet1; …`); with `"dependents": true` they go too (the `dependents` query lists them). A cut whose `cut_scope` only excludes the feature's component or body does not refer to it: the delete goes ahead, the cut stays, and an exclusion of a body the feature made is dropped with an `info` notice. A joint that goes as a dependent (one on a face, an edge, a frame or a joint origin of what goes) leaves what it placed where it is, as `build_remove` and `delete_occurrence` do: its sides keep their pose, a move of them on the timeline taken into account; only the joints to what goes are removed, and undo brings back the features, the joints and the occurrences' own placements. A free part of a flexible occurrence such a joint placed stays as that occurrence's own placement of it ([Flexible subassemblies](../topics/joints.md#flexible-subassemblies)). A joint deleted by itself (its own `uid`) still lets what it placed go back where it was placed.
- `reorder_feature` refuses a position where a feature would come before something it refers to (the `can_reorder` query asks first).
- Features after the marker are rolled back (not evaluated); suppressed features are skipped.
- `set_marker` with `"temporary": true` evaluates a command editor's rollback without adding an undo step, dropping redo or changing the revision. The editor must restore the original marker with the same flag before committing an edit or saving. Cancellation leaves the marker, history, revision and displayed results unchanged. Ordinary marker moves keep their existing undo behavior.
- After a command, new bodies get display names (`Body1`, `Body2`, … the next free number), which are saved.
- A timeline group stays a run: deleted features leave it, a feature added or moved between its members joins it, a member moved away leaves it (the only member takes the group along), an empty group goes. Saved as `"groups": [{"name", "features"}]`; a favourite parameter as `"favorite": true`.

### Recompute All

`{"cmd": "recompute", "all": true}` evaluates every feature again from the start of the timeline, with none of the results the memory cache or the result store holds; its result's `recomputed` counts every feature it evaluated. The results of the run become the cache; a cancelled run leaves the document, its results and its cache as they were. What the run measures anew (a driven dimension's value, a Flex item's nodes) is one undo step, `Recompute All`, when it differs from the state, and `changed` is true; otherwise there is no step and `changed` is false. A failed feature is reported as in every command (`error`, `error_notice`, `failed_features`). The application's Manage › Design › Recompute All runs it.

### Suppressing with the dependents

A suppressed feature leaves the features that use it active, and they fail: a cut whose body no longer exists at that point of the timeline. `{"cmd": "suppress_feature", "uid": "F2", "dependents": true}` suppresses the feature and every active feature the `dependents` query lists for it (those that refer to it, directly or through others), in one undo step, `Suppress Extrude1 and the features that use it` (`Suppress Extrude1` when none was active). Its result `suppressed` lists the features whose suppression changed, in timeline order; an empty list changed nothing and adds no undo step.

- A dependent whose suppression follows a condition (`expression`) is left to its condition; the feature's own condition is removed, as `suppress_feature` without `dependents` removes it.
- Dependents that were suppressed already stay so and are not listed.
- `dependents` is refused with `suppressed: false` and with `expression`: nothing records which features a suppression with the dependents took, so they are brought back one by one, or by Undo.
- Without `dependents` (or with `false`) the command does what it did before: only the feature changes, and the result is empty.

The application's timeline asks about the dependents when Suppress Features meets active ones (app/COMMANDS.md, the timeline's context menu).

### Feature names are not unique

Features may share a name: a sketch and the extrude made from it can both be named `Holder` (`add_feature`, `sketch.create` and `rename_feature` take a name in use; an empty name is refused). Default names (`Extrude3`) still skip the names in use. The model's own references, the timeline and the application go by uid; other names stay unique as before (bodies, components, parameters, annotations, drawings).

A field that takes a feature by uid or name (a script's `feature` and `sketch` expectations, `export_sketch`'s `sketch`, the `joint` of `drive_joint` (also previewed), `add_motion_link`, `add_motion_study`, `edit_motion_study`, `set_study_key` and `remove_study_key`, the `profiles` query's `sketch`) reads it so:

- the uid of an existing feature is that feature;
- a name one feature has is that feature (a field of one kind then says when it is not of that kind: `Holder is not a joint`);
- a name several features have is refused with their uids and kinds, `Holder names several features: F1 (sketch), F2 (extrude); give the uid`, unless the field takes only one kind and exactly one of them is of that kind: a `sketch` field and one sketch named Holder find that sketch.

An import that names a feature after the item of the file keeps that name, also one another feature has (before, it took the default name). A design file saves and opens features of one name; only a version 1 file, whose features refer to each other by name, still needs each name once.

## Undo, revisions and the saved state

| Command | Fields | Result |
|---|---|---|
| `undo`, `redo` |  | `label` of the step, or null |
| `begin_command` |  | `token`: an opaque string identifying a checkpoint of the current definition, revision, saved state and both history stacks |
| `restore_command` | `token` | restores that checkpoint after its scene recomputes successfully; keeps the token for retries |
| `discard_command` | `token` | releases the checkpoint without changing the current definition or history |
| `merge_undo` | `depth`: the undo depth before the action, `label`; optional `sketch_steps` (default true) | merges the undo steps after `depth` into one step named `label` (clears redo), and, unless `sketch_steps` is false, the sketch work steps they recorded into one per sketch (The work steps of a sketch); `sketch_steps: false` leaves the work steps as recorded (a whole sketch edit at Finish Sketch or Cancel Sketch); `undo_depth`. Refuses a `depth` past the last step |
| `mark_saved` |  | `revision`; the definition state is the design file's (saved or opened). No undo step, nothing recomputed |

- Undo and redo restore the whole definition (parameters, timeline, marker, body names). Cached results make them fast.
- An asynchronous frontend begins one command checkpoint before temporary marker moves or applied sketch previews. Cancel restores and then discards it; accept discards it. Restore recovers the exact preexisting redo stack, even when a command completed before cancellation reached the worker. A failed or cancelled restore changes nothing and retains the token for retry. Only one checkpoint may be active per document; stale tokens are rejected. Tokens and newly allocated revision numbers are never reused. Checkpoints are session state, absent from saved designs; finish the command before marking a saved file or replacing the document.
- One user action is often several commands (a rectangle snapped to the origin is `sketch.add_point`, `sketch.rectangle` and a `coincident` constraint; a drag a `sketch.drag` per mouse move). The caller reads `undo_depth` (`document` query) before the action, runs its commands and merges them, or undoes back to that depth to take the action back.
- Every accepted command gives the state a new revision, also one that recomputes nothing (a rename, a named view); a rejected command, a command that changes nothing, a recompute and a preview keep it. Undo and redo take back the revision of the state they restore, so undoing to the saved state is unmodified again; `merge_undo` keeps the current revision. A new command after undo gets a new revision even when it makes the same definition. `update_links` gives a new revision when it takes new bodies (no undo step).
- A new document is not `modified`. A design file read (the bridge's `load_document`) is modified until `mark_saved`, since it need not be the file it will be saved to (an imported design, recovered work). Saving (`to_json`) does not mark it saved by itself.

## Visibility and display

| Command | Fields | Result |
|---|---|---|
| `set_feature_visible` | `uid` (a sketch or a construction plane, axis or point), `visible` | undo step `Show Sketch1` / `Hide Plane1` unless nothing changes; nothing recomputed |
| `set_body_visible` | `uid`, `visible`, or `expression` (a condition; Bindings) |  |
| `set_body_material` | `uid`, `material` (a built-in id below or one of the design's materials, or null: its component's default, steel when none is set), `appearance` (`replace`: the material's appearance becomes the body's; `keep`: the body keeps its own; left out: replace unless the body's appearance was set by hand, see Materials), or `expression` (a text naming the material; Bindings) | undo step `Set Material of Body1` (material and appearance together); nothing recomputed |
| `set_body_appearance` | `uid`, `appearance` (an id of the library or the document, see [Appearances](../topics/commands.md#appearances), or null for the default look), or `expression` (a text naming the appearance; Bindings) |  |
| `set_origin_visible` | `visible`, `opening` (default false: an undo step; true: as a new design opens, with no undo step and no new revision, so the document stays as modified as it was; the application shows the origin of every new design it opens so) | the root's Origin folder shown; undo step `Show Origin` / `Hide Origin` unless nothing changes; nothing recomputed |
| `set_isolation` | `items`: `{"body": "F3.b0", "occurrence": "O1"}` (a body, in the occurrence that places it, none for the root's) or `{"occurrence": "O1/O4"}` (an occurrence by its path); none: unisolate | undo step `Isolate 2 item(s)` / `Unisolate`; an occurrence that is not there is refused |

- Body commands are undo steps (`Hide Body1`, `Show Body1`, `Set Material of Body1`, …) unless nothing changes; the body must exist at the marker. The `bodies` query and the design file list `"visible": false`, `"material"` and `"appearance"` when set, and `"appearance_set_by_hand": true` for an appearance that is not its material's. Built-in materials: `steel` (7.85 g/cm³, the default), `stainless_steel`, `cast_iron`, `aluminum`, `copper`, `brass`, `titanium`, `abs`, `pla`, `nylon`, `polycarbonate`, `glass`, `water`, `resin_standard`, and the woods and panels `wood_pine`, `wood_oak`, `wood_birch`, `plywood_birch`, `mdf_raw` (their values from the bundled dataset); a design's own materials and components' default materials are in Materials.
- Sketches and construction features: by default a sketch is hidden while a feature uses it (a profile, curves or points; suppressed features and those after the marker count too) and shown while none does; construction geometry is shown. A sketch or a 3D sketch that projects or intersects another sketch's curves or points (`sketch.project`, also with `section`, and a 3D sketch's linked projections) does not use that sketch: the source stays shown while more of its curves are picked. A light bulb set with `set_feature_visible` wins; it is kept and saved with the feature (`"visible": true` or `false`) only where it differs from the default, so showing a hidden sketch that no feature uses forgets it.
- The command that gives a sketch its first consumer or takes its last one away forgets the sketch's light bulb in its own undo step: the new extrusion's sketch hides, and shows again when that extrusion is deleted, even if it was hidden by hand meanwhile. A second consumer forgets a light bulb set by hand too, so the sketch hides again (see A sketch shown again hides with its next consumer); an edit that keeps the consumers keeps it. Deleting a feature forgets its visibility; `paste_new` and copied designs start with the defaults.
- The display state (Origin folder, isolation) is per user: the design file keeps it as `"display": {"origin": true, "isolated": [...]}` (left out when nothing is set), and a project keeps it outside the design file (Design files). Isolation lists only the items there at the marker; none left isolates nothing.
- Occurrences have `set_occurrence_visible` ([Components and occurrences](../topics/components-and-occurrences.md)).

### Transparent bodies and occurrences

| Command | Fields | Result |
|---|---|---|
| `set_body_transparent` | `uid`, `transparent` | undo step `Make Body1 Transparent` / `Make Body1 Opaque` unless nothing changes; nothing recomputed; the body must exist at the marker |
| `set_occurrence_transparent` | `occurrence` (uid, name or path, as for `set_occurrence_visible`), `transparent` | undo step `Make Bracket:1 Transparent` / `Make Bracket:1 Opaque` unless nothing changes; nothing recomputed |

- Transparency is kept like visibility: per body (in every occurrence that places it) and per occurrence, in the definition state, so it is saved with the design and undo restores it. It is independent of the light bulb: a hidden transparent body or occurrence is transparent again when it is shown. It changes no appearance or material.
- An occurrence's transparency applies to its contents, the bodies of its component and of the occurrences inside it.
- The `bodies` query lists `"transparent": true` for a body set so, the `components` query's occurrences `"transparent": true` for an occurrence set so, and the `instances` query `"transparent": true` for a placed body that is transparent itself or lies in a transparent occurrence (left out otherwise). The design file keeps `"transparent": true` on the body and on the occurrence (left out when false). A copy of an occurrence (Paste) starts opaque, as it starts shown; Paste New copies the transparency of the occurrences inside it. The design comparison lists a change as `transparent` or `opaque`.
- The application draws a transparent body as a faint shaded surface with its edges in its own appearance's colour, and a click goes through it to what lies behind (app/COMMANDS.md, "Transparent bodies and components").

### Display size of construction planes and axes

| Command | Fields | Result |
|---|---|---|
| `set_datum_display_size` | `uid` (a construction plane or axis), `size` (mm, greater than 0 and at most 1 000 000; null or left out: drawn fitted to what it is made from, or at the default size) | undo step `Resize Plane1` / `Resize Axis1` unless nothing changes; nothing recomputed |

- How large the application draws a construction plane (its square's side) or axis (its line's length): its resize handles in the 3D view send this command (app/COMMANDS.md, "Origin planes and the size of construction geometry"). Display only: the datum's plane or line, what sketches and features use, does not change. Other features, construction points among them, are refused (`Point1 has no display size: …`).
- The `datums` and `datum` queries list `"display_size"` for a datum that has one (left out otherwise); the design file keeps it on the feature (`"display_size": 40`, left out when not set), a design comparison lists it as a `display_size` change. Deleting the feature forgets it; a file with a size on another feature reads without it, a size that is not a positive number is refused.
- The `datums` and `datum` queries (and a construction feature's preview, under `datum`) give it as `drawn`:

| Field | Meaning |
|---|---|
| `source` | `fitted` (what it is made from), `display_size` (its resize handles' size) or `default` (nothing to measure) |
| `rect` | a plane's: `center`, `x_axis`, `y_axis` (unit, in the plane), `width`, `height` (mm, the margin included) |
| `segment`, `length` | an axis's: `start`, `end` (along its direction), and the distance between them |
| `size` | with `display_size` and `default`: the square's side or the line's length |

- A plane through edges or points (and one on a face without an outline, and `perpendicular_at_point`, edge-on to its face): a square over where it cuts the boxes of the bodies its references are on, else over the referenced geometry.
- An axis: along its edge's, faces', planes' or points' extent, else where it passes through their bodies' boxes.
- The margin all round: 5 % of the larger side, at least 3 mm. Nothing to measure (a `fixed` or `flange_wall` plane, an offset of an origin plane, a `fixed` axis): `default`, 100 mm about the datum's origin.
- A `display_size` draws a square of that side (a line of that length) about the middle of the fitted extent (about the origin without one); null brings the fitted extent back. Origin datums, points, joint origins and coordinate systems have no `drawn`.

### Acknowledged warnings

| Command | Fields | Result |
|---|---|---|
| `acknowledge_warnings` | `uids` (features that built with warnings), `acknowledged` (default true; false shows them again) | undo step `Acknowledge Fillet1` / `Acknowledge 3 Warnings` (`Unacknowledge …` when shown again) unless nothing changes; nothing recomputed |

- While the feature builds with that very text, the `timeline` query gives it `"acknowledged": true` (left out otherwise); its `status`, `level` and `notices` stay those of a warning, so agents still read it. The application does not paint it yellow nor count it in the warnings badge (app/COMMANDS.md, "Acknowledged warnings").
- It lapses by itself: when the feature fails, or builds with another warning text or none, it is no longer acknowledged, and the edit that recomputed forgets it in its own undo step, so the same warning coming back later shows again. Suppressed and rolled back features keep theirs.
- Refused: a feature that failed (`Fillet1 failed: an error cannot be acknowledged`), one without a warning (`Fillet1 has no warning to acknowledge`), an unknown uid. One already acknowledged, or shown again without an acknowledgement, is left as it is.
- The design file keeps it on the feature (`"acknowledged_warning": "<text>"`, left out when none); deleting the feature forgets it.

### A sketch that stays shown when a feature uses it

A planar sketch is hidden by default while a feature uses it, and the command that gives it its first consumer forgets its light bulb, so it hides in that command's undo step (see `set_feature_visible`).

- The application's bridge holds the preference for the whole process (`set_used_sketch_hiding`) and sets it on the document before each `command`; a file's import (`import_f3d` and the others, as a command or in an array) runs with the default. The CLI, scripts and the headless MCP server keep the default.
- With None, a command after which a planar sketch has its first consumer (`add_feature`, `edit_feature`, a reorder, a move into a component, any command that changes which features use it) sets its light bulb on (`visible: true`, `visible_set: true` in the `timeline` query) when the sketch was there and shown before the command, in the command's own undo step (`Add Extrude1`); undo takes it back with the feature. A sketch the command made, and one hidden before (by hand or as used already), follows the default and stays hidden. Light bulbs already set or hidden do not change when the preference changes, and the losing of the last consumer works as before: the light bulb is forgotten and the sketch is shown by default.
- The light bulb set so is saved like one set by hand (`"visible": true` on the sketch), so the design opens the same with either preference. 3D sketches stay shown with their consumers either way.

## Named views

| Command | Fields | Result |
|---|---|---|
| `add_named_view` | `name` (the next free `NamedView<n>` when left out), `eye`, `target` (points, mm), `up`, `perspective` (default false), `orthographic_faces` (default false: Perspective with Orthographic Faces, perspective but orthographic while the view looks along one of the six face directions; `perspective` then says what the view was saved in), `height` (mm of the model the view shows at the target), `replace` (default false: a name in use is refused) | `name`; undo step `Add Named View Detail` (`Change Named View Detail` when replaced) unless nothing changes |
| `rename_named_view` | `name`, `new_name` |  |
| `delete_named_view` | `name` |  |

Named views change no geometry and recompute nothing; they are saved in the design file (`"views"`, left out when there are none). The view named `Home` is the document's home view.

## Analyses

Section analyses, print analyses, draft analyses, point cloud deviations, minimum radius analyses (Minimum radius analysis), minimum distances (Minimum distance), accessibility analyses (Accessibility analysis) and interference checks (Interference checks kept in the document) kept in the document: the browser's Analysis folder; also thickness analyses (Thickness analysis, `"type": "thickness"`, default name `Thickness<n>`).

| Command | Fields | Result |
|---|---|---|
| `add_analysis` | `def`, `name` (the next free `Section<n>`, `Print<n>` for a print analysis, `Draft<n>` for a draft analysis, `Deviation<n>` for a point cloud deviation, `MinRadius<n>` for a minimum radius analysis, `MinDistance<n>` for a minimum distance, `Accessibility<n>` for an accessibility analysis or `Interference<n>` for an interference check, when left out) | `name`; undo step `Add Section1`. It is shown and the others are hidden; an interference check is never shown and leaves the others as they are |
| `edit_analysis` | `name`, `def`, `visible` (optional: true shows it and hides the others, false hides it; as it was when left out; true is refused for an interference check) | undo step `Edit Section1` unless nothing changes |
| `set_analysis_visible` | `name`, `visible` | undo step `Show Section1` / `Hide Section1` unless nothing changes; showing hides the others. Showing an interference check is refused in words, hiding it changes nothing |
| `rename_analysis` | `name`, `new_name` | undo step `Rename Section1` |
| `delete_analysis` | `name` | undo step `Delete Section1` |

A `def` is `{"type": "section", "plane": <plane reference>, "offset": mm, "flip": bool}` (`offset` default 0, `flip` default false): the bodies cut at `plane` moved by `offset` along its normal, the side the normal points to cut away; `flip` reverses the normal. The plane is a [plane reference](../topics/references-to-geometry.md) (origin plane, construction plane, planar face, fixed plane); `add_analysis` and `edit_analysis` refuse one that is no plane at the marker, and other fields than these.

An optional `occurrence` is the selected plane's UID path from the design root, for example `"O1/O3"` (empty for the root). Component-owned faces and construction planes are transformed through that path into design coordinates before applying the offset. Flip reverses only the normal, after offsetting, and leaves the physical plane in place. Without a path, older analyses infer a component's unique placement; repeated components require an explicit path. A path that does not own the referenced face or datum is refused. Fixed planes and origin planes without a path remain in design coordinates.

`{"query":"section_plane","plane":<reference>,"occurrence":"O1/O3", "offset":-5,"flip":false}` resolves the same definition without adding an analysis. It returns design-space `origin`, `normal`, and the resolved `occurrence`; the optional fields have the same defaults as an analysis.

A section can be turned by an angle about an axis: `angle` (radians, default 0, not written when 0), `axis` (a line reference: a straight edge, a sketch line, a construction axis or an origin axis) and `axis_occurrence` (the axis' UID path from the design root, as `occurrence` is the plane's; inferred and checked the same way). The picked plane is first turned rigidly by `angle` about the axis, right-handed about the axis' direction, in design coordinates after both occurrence paths; then it is moved by `offset` along the turned normal; `flip` then reverses only the normal. An axis with angle 0 leaves the plane as it is. `add_analysis` and `edit_analysis` refuse a non-zero `angle` without an `axis`, and an axis along the plane's normal; an analysis whose axis cannot be found at the marker gets the `analyses` query's `error` and cuts nothing, as a plane that cannot be found. The `section_plane` query takes the same three fields and then also returns `axis` (`{"origin", "direction"}` in design coordinates) and the resolved `axis_occurrence`. Drawing section views cut by a Section Analysis follow its angle.

The `analyses` query lists them in the order added: `name`, `type`, `visible`, the `def`'s fields, and `section`: {`origin`, `normal`} (the plane in design coordinates at the marker, offset and flip applied; the origin is the plane's origin, see [References to geometry](../topics/references-to-geometry.md)), or `error` when the plane cannot be found there (a face of a body that is gone or rolled back). A face reference follows the model by its topological name, as features' do.

A `def` of `"type": "print"` is a print analysis: its bodies, bed face and settings, and in the `analyses` query `down` (the print direction at the marker) or `error` (a body or the bed face is gone).

A `def` of `"type": "draft"` is a draft analysis (default names `Draft1`, `Draft2`, …): its bodies, pull direction, flip and angle, and in the `analyses` query `pull_direction` (the unit pull at the marker) or `error` (a body or the pull reference is gone).

A `def` of `"type": "point_cloud_deviation"` is a point cloud deviation (default names `Deviation1`, …): its cloud, body, faces, tolerance, sample count, sign and colour limit, and in the `analyses` query `error` while its cloud or body is gone.

A `def` of `"type": "minimum_distance"` is a minimum distance (default names `MinDistance1`, …): its two selections' picks and its clearance, and in the `analyses` query `error` while a picked body or component is gone.

A `def` of `"type": "accessibility"` is an accessibility analysis (default names `Accessibility1`, …): its bodies, method, direction or plane, flip, tool radius and obstacles, and in the `analyses` query `approach` (where the tool comes from at the marker) or `error` (a body, the reference or an obstacle is gone).

A `def` of `"type": "zebra"`, `"curvature"`, `"isocurve"` or `"environment"` is a surface quality analysis (default names `Zebra1`, `Curvature1`, `Isocurves1`, `Environment1`): its bodies and faces and its settings, and in the `analyses` query a Zebra's `stripe_direction`, or `error` while a body or the direction is gone.

- At most one analysis is shown at a time: one section cuts the bodies. Showing one hides the others, also in a file read with several shown (the first shown stays).
- Analyses change no geometry and recompute nothing. They are saved in the design file (`"analyses": [{"name", "visible" (only when false), "type", "plane", "occurrence" (when supplied), "offset", "flip"}]`, left out when there are none; files without it have none), and the comparison of versions lists them by name.

### A section through a pick

`plane` also takes one face or edge that places a plane, stored as the reference (with its `occurrence`) so that the section follows the model:

- **a cylindrical face** (also a conical or toroidal one: a hole, a boss, a countersink, a fillet): the plane contains the face's axis;
- **a circular edge or arc**: the plane contains the circle's axis (through its center, along its normal);
- **a straight edge**: the plane passes through the edge's midpoint, normal to the edge (its normal runs from the edge's start to its end).

For the first two the axis points along its largest component (as an [axis reference](../topics/references-to-geometry.md)) and the plane's turn about it starts at the first of the origin planes XY, XZ and YZ (of the reference's component) whose normal is at least 45 degrees from the axis: that normal, made square to the axis, is the plane's. For an axis along a model axis this is the first origin plane that contains it (XZ for a hole along Z, XY for one along X or Y); it never depends on the view. `angle` then turns the plane about that axis without an `axis` field (an `axis`, when given, is used instead); `offset` and `flip` work as for any plane. A straight edge's plane needs an `axis` for an angle, as a plane does. The `section_plane` query returns the picked axis as `axis` (without `axis_occurrence`), so that a panel can draw the Angle's ring about it. A face that is neither planar nor round about an axis, or an edge that is neither straight nor circular, is refused; an analysis whose face or edge is gone at the marker gets the `analyses` query's `error`, as a plane that cannot be found.

## Appearances

How bodies look: a physically based parameter set, a subset of OpenPBR's and the Principled BSDF's. MitCad's library is built in and read-only; a document keeps appearances of its own, saved in the design file. A body names its appearance by id (`set_body_appearance`), and single faces can have their own ([Appearances of faces](../topics/commands.md#appearances-of-faces)).

| Parameter | Range | Default |  |
|---|---|---|---|
| `base_color` | sRGB [r, g, b], 0–1 | [0.8, 0.8, 0.8] | a dielectric's diffuse colour, a metal's reflection, the tint of transmitted light |
| `metalness` | 0–1 | 0 | 1 for metals |
| `roughness` | 0–1 | 0.5 | 0 a mirror finish |
| `specular` | 0–1 | 1 | the weight of a dielectric's specular reflection |
| `transmission` | 0–1 | 0 | light going through (glass, clear plastic) |
| `ior` | 1–5 | 1.5 | index of refraction |
| `coat`, `coat_roughness` | 0–1 | 0, 0.03 | a clear coat over the base (lacquer, car paint) |
| `emission`, `emission_color` | 0–1000, sRGB | 0, [1, 1, 1] | emitted light: 1 is the colour's own radiance |
| `opacity` | 0–1 | 1 | a cut-out (glass transmits instead) |
| `texture` | `{"path", "size": [w, h] mm (default 100 x 100), "rotation" rad, "projection": "box" (default), "planar", "uv" or "grain", "data", "normal", "roughness", "metalness", "occlusion", "source", "tint"}` | none | an image for the base colour (PNG or JPEG), with the other maps of its set, where it came from and a `tint` that multiplies its colour ([Texture map sets](../topics/commands.md#texture-map-sets)), projected in the body's coordinates: `planar` along Z, `box` from the axis each point of the surface faces most; one repeat of the image is `size`, turned by `rotation` about the projection's axis. `uv` lays it by the body's own texture coordinates (a mesh body imported with them, as a glTF file's), once over 0 to 1 of each, without `size` and `rotation`; a body without them is projected as by `box`. Versions before it refuse `uv`. `grain` lays it along each face's grain: each face from a plane of its own, the image's width along the face's longest side ([Built-in wood and panel textures](../topics/commands.md#built-in-wood-and-panel-textures)); versions before it refuse `grain`. `path` is relative to the design file's folder or absolute; `data` (base64 of the image file, at most 32 MB) embeds the image in the design file ([Textures](../topics/commands.md#textures)). The rendered view draws it with all its maps, the shaded view its base colour image (by `uv` the base colour) |
| `class` | `metal`, `plastic` (General Plastic), `fdm_plastic`, `resin`, `other` | none: `other` | what it is a look of: a material's Add… and the Appearance tool offer the appearances of the material's class first. Set by the user (`null` or `other` takes it away), or on a filament's colour (`fdm_plastic`: a material's own colour, a printer profile's or a 3MF import's filament); the library's come from their ids and are never written |

| Command | Fields | Result |
|---|---|---|
| `create_appearance` | `id` (letters, digits, `_`, `-`; the next free `custom<n>` when left out), `name` (`Appearance<n>` when left out), `based_on` (a library or document appearance whose parameters it starts from; the defaults above without it), any parameters | `id`; undo step `Create Appearance Red` |
| `edit_appearance` | `id`, `name` and any parameters (`"texture": null` removes the texture) | undo step `Edit Appearance Red` unless nothing changes; the library's are refused (copy one with `based_on`) |
| `delete_appearance` | `id` | `bodies`: those that used it, which get the default look, and `faces` (`{"body", "face"}`) that used it, which get their body's, in the same undo step `Delete Appearance Red` |

- Ids are unique among the library's and the document's appearances, and names too; parameters out of range and unknown fields are refused.
- The `appearances` query lists the library's appearances in the application's order, then the document's: `id`, `name`, the parameters, `library` (true for the built-in ones), `display_color` (sRGB: the colour of the shaded view and exports; the base colour, times the texture's `tint` in linear light where it has one), `class` (its own, a library appearance's by its id, else `other`), `bodies` (the uids of bodies that use it, also those not at the marker) and `faces` (`{"body", "face"}` of faces that use it).
- Their classes: the steels, `aluminum_anodized`, `brass_polished`, `copper`, `cast_iron`, `chrome` and `gold_polished` `metal`; the `plastic_*` ones `plastic` (General Plastic); the `filament_*` ones `fdm_plastic` (FDM Plastic); the `resin_*` ones `resin`; the `wood_*`, `plywood_*` and `panel_*` ones `wood` (`wood_oak`, `wood_walnut` and `wood_maple` too, `other` before); the paints, `rubber`, the glasses and `emissive_white` `other`. An appearance of the design or a library without a `class` is `other`, as are those of the `.f3d`, `.FCStd` and `.ipt` imports.
- A body without an appearance, or with an id in neither list (an imported one), has the default look. A material carries an appearance: setting a body's material sets the body's appearance to the material's, unless the body's appearance was set by hand (one that is not its current material's) or `set_body_material` says `keep`; see Materials.
- The commands change no geometry and recompute nothing. The design file keeps the document's appearances as `"appearances": [{"id", "name", parameters...}]` (left out when there are none; parameters left out of a file are the defaults; files without it have none), and the comparison of versions lists them by id.
- The document's load warnings say so once per appearance (`appearance filament_red of this design is now filament_red_2: …`); a parameter's text that spells the old id names the library's from then on.
- **A component's unknown appearance**: a component's appearance in `component_materials` that neither the design nor the library has is dropped when the file opens, with a load warning (`component_materials[0]: there is no appearance …; the component shows its material's`); the component keeps its material.

## Appearances of faces

Faces of a body can have appearances of their own, which override the body's: a label area, a painted face, a rubber pad.

| Command | Fields | Result |
|---|---|---|
| `set_face_appearance` | `uid` (body), `faces` (topological names of faces of the body at the marker, `F2:side(c1[c4,c2])`), `appearance` (an id, or null: the faces show the body's again), or `expression` (Bindings) | undo step `Set Appearance of Face of Body1` / `Set Appearance of 2 Faces of Body1` / `Clear Appearance of Face of Body1` unless nothing changes; faces that are not there and names that are no face names are refused |
| `clear_face_appearances` | `uid` | undo step `Clear Face Appearances of Body1` unless the body has none |

- A face appearance names its face as assigned (the canonical text of the name) and follows it as features' face references do: a later feature that changes the face keeps the name, all pieces of a split face (`#k`) keep it. When a change renames the face (a sketch edit after which a side face's segment ends on another curve: `F2:side(c1[c4,c2])` becomes `F2:side(c1[c4,c5])`), the name finds the face of the same feature and role whose key has the most curves in common with it (for a side face: the same curve), as a profile's region key does; the name kept is still the one assigned. A face that is gone finds nothing and its appearance is kept for when it comes back (undo).
- The `bodies` query lists them per body as `face_appearances`: `[{"face" (as assigned), "appearance", "faces" (a name of each face it finds at the marker; empty when the face is gone)}]`, left out when there are none.
- They recompute nothing. The design file keeps them with the body's other attributes: `"face_appearances": {"F2:side(c1[c4,c2])": "paint_red"}` (left out when there are none; files without them have none); copied designs rename the feature ids in the names. The comparison of versions lists them with the body.

## Textures

An appearance's texture is an image file or an image embedded in the design file.

- `"data"` in a `create_appearance` or `edit_appearance` texture embeds the image: base64 of a PNG or JPEG file (checked by its first bytes; at most 32 MB). `path` then names the file it came from. The `appearances` query lists an embedded texture with `"embedded": true` and `"image_sha256"` (the digest of the image file) instead of its data; that form sent back keeps the embedded image (`"embedded": true` without `data` keeps the image the appearance has, or that of `based_on` for a new one; refused when there is none), so the application changes a texture's size or rotation without sending the image again. A texture without `data` and `embedded` reads its file again.
- The `appearance_image` query (`id`) gives an embedded image: `data` (base64), `format` (`png`, `jpeg`) and `sha256`.
- The design file keeps the image in the texture's `data`; the comparison of versions shows `sha256 <digest>` for it. A file with shared images or embedded maps keeps each image once instead ([Texture map sets](../topics/commands.md#texture-map-sets)).

## Texture map sets

A texture can be a full set of physically based maps, so that a design looks the same on another computer without the image files: besides the base colour image (the texture's own `path` and `data`), each of

| Map | Image |
|---|---|
| `normal` | a tangent-space normal map, OpenGL convention (green up) |
| `roughness` | roughness, grey 0 (mirror) to 1 |
| `metalness` | metalness, grey 0 (dielectric) to 1 (metal) |
| `occlusion` | ambient occlusion, grey 0 (occluded) to 1 |

is an optional object of the texture, `{"path", "data"}`, a PNG or JPEG file as the base colour's: `path` relative to the design file's folder or absolute, `data` (base64, at most 32 MB per image, each map one image) embeds it. A map left out of an `edit_appearance` texture is removed (the texture is replaced as a whole). A grey map (`roughness`, `metalness`, `occlusion`) may take its values from one colour channel of its image, `"channel": "red"`, `"green"` or `"blue"`, where an image packs several maps, as a glTF file's image of roughness (green) and metalness (blue), whose occlusion is red; without it the image's grey value counts. Versions before it refuse `channel`. The `roughness` and `metalness` maps may scale their values by a `"factor"` from 0 to 1 (glTF's `roughnessFactor` and `metallicFactor`, which multiply its image's channels); without it the map's values count as they are. Another map with a factor, or a factor outside 0 to 1, is refused (`texture: normal: only the roughness and metalness maps take a factor`, `texture: roughness: the factor must be from 0 to 1, got 1.5`). Versions before it refuse `factor`.

The base colour image's colour can be tinted: the texture's `"tint"`, sRGB `[r, g, b]` each 0 to 1 (default white, the image as it is), multiplies the image's colour in linear light, as glTF's `baseColorFactor` multiplies its `baseColorTexture`. So one grain set gives every wood: Cherry's images tinted dark brown are a walnut. `create_appearance` and `edit_appearance` set it as a field of the texture (the `appearances` query's texture sent back with it keeps the images); `based_on` and the listed texture sent back keep it; a white tint is not kept. The appearance's `base_color` keeps its meaning (the colour without the image; it does not tint the image), and its `display_color` (the shaded view without textures, exports, drawings) is the base colour times the tint in linear light. The rendered view, the shaded view, the web and glTF exports (as `baseColorFactor`) and the USDZ export (as the texture's `scale`) apply it. A component outside 0 to 1 is refused (`texture: tint: color components must be between 0 and 1, got [0.5, 1.5, 0.5]`). The design file keeps it, and the comparison of versions shows it; versions before it refuse `tint`.

```json
{"cmd": "create_appearance", "id": "walnut_grain", "name": "Wood - Walnut (grain)",
 "based_on": "wood_cherry", "roughness": 0.45,
 "texture": {"path": "wood_cherry-color.jpg", "embedded": true, "projection": "grain", "size": [800, 800],
             "normal": {"path": "wood_cherry-normal.jpg", "embedded": true},
             "roughness": {"path": "wood_cherry-roughness.jpg", "embedded": true},
             "tint": [0.36, 0.24, 0.15]}}
```

(The texture as the `appearances` query lists `wood_cherry`'s, with the tint added: `"embedded": true` keeps `based_on`'s images.)

```json
{"cmd": "create_appearance", "name": "Oak veneer", "texture": {
  "path": "oak_diff_2k.jpg", "data": "/9j/4AAQ…", "size": [300, 300],
  "normal": {"path": "oak_nor_gl_2k.png", "data": "iVBORw0K…"},
  "roughness": {"path": "oak_rough_2k.png", "data": "iVBORw0K…"},
  "source": {"id": "polyhaven", "asset": "oak_veneer_01", "resolution": "2k",
             "license": "CC0-1.0", "url": "https://polyhaven.com/a/oak_veneer_01"}}}
```

- **Embedding:** the application embeds the images of a set it takes from a texture source; a map given by `path` alone stays a file of the user's, read when the view renders.
- **Source:** `source` records where the set came from: `id` (the texture source: `polyhaven`, `folder`, …; letters, digits, `_`, `-`), `asset` (the asset's id in it), and optionally `resolution` (`2k`), `license` (an SPDX identifier, `CC0-1.0`) and `url` (the asset's web page, http or https). The model keeps and lists it; it never fetches anything.
- **Listing:** the `appearances` query lists each embedded map image as the base colour's, `{"path", "embedded": true, "image_sha256"}`, and `source` as given. That form sent back keeps the images. `"embedded": true` with `image_sha256` keeps the image of that digest the design embeds, also another appearance's (so a set is reused without sending its images again; refused when the design has none of that digest); without `image_sha256` it keeps the image of the same map of the texture it replaces (or of `based_on`).
- **`appearance_image`** takes `map` (`base_color`, the default, or a map above) and gives that image.
- **One copy per image:** an image the design embeds already (the same SHA-256) is shared, not copied: in memory, in the states undo keeps, and in the design file. The file keeps a texture's embedded image in its `data` as before while no map image is embedded and no image is embedded twice; otherwise every embedded image is kept once in the top-level `"images": [{"sha256", "data"}]` (in the order of first use) and the textures and maps refer to it by `"image": "<sha256>"`. Opening checks each image (PNG or JPEG, at most 32 MB, its digest, listed once) and refuses a reference to an image that is not there. Files without `images` and maps open as before, and a design with one embedded texture is written as before. Older versions of MitCad do not open a file with `images` or maps (an unknown field).
- The comparison of versions shows each map's image as `sha256 <digest>`.

## Built-in wood and panel textures

- **Shipped once, read at run time:** the images are files in the installation, not data inside the programs, so the application and `mitcad-cli` share one copy: `bin/textures` on Windows (beside the programs), `usr/share/mitcad/textures` in the AppImage, `Contents/Resources/textures` in the macOS bundle. Without the files the looks have no texture and show their colours.
- **Listed as embedded images:** the `appearances` query lists each image as `"embedded": true` with its `image_sha256`, as a design's embedded ones, `path` `<id>-color.jpg`, `<id>-normal.jpg`, `<id>-roughness.jpg`, and `source` `{"id": "mitcad", "asset": "<id>", "resolution": "1k", "license": "MIT"}`; `appearance_image` gives the bytes. The query lists no image data for any appearance (the images are megabytes, and the application asks often).
- **Real-world size, along the grain:** `projection` `grain`, one repeat `size` 800 × 800 mm for the woods, 1000 × 1000 mm for the plywoods' faces, 400 mm for chipboard and 600 mm for MDF and OSB. The images' grain runs along their width; `grain` lays the width along each face's longest side, so a panel's grain follows its length on its faces and long edges, whatever way the body lies; a short end takes its own longest side. The rule: u and v are the directions of the largest and the middle second moment of the face's area (exact per triangle, so the mesh does not change them), u's largest component positive, v turned so that u × v points out of the face; a face about as wide as long (the middle moment more than 0.9 of the largest) takes the longest of X, Y and Z seen in its plane (X first); a point p is at (p · u, p · v) mm, then turned by `rotation` and divided by `size` as in the other projections. The application follows the same rule; the USDZ export too.
- **Each body its own part of the images:** separate bodies of one look laid along the grain would show the same part of its images, so boards side by side read as one. Each placed body adds an offset of its own to its points' grain coordinates: up to 10 m along u and along v, from its key, the body's uid with `@` and the path of the occurrence that places it (`F3.b0`, `F3.b0@O1/O4`), by 64-bit FNV-1a mixed by MurmurHash3's final step (the low 32 bits along u, the high along v). The offset depends on nothing else, so a body keeps its part when it is drawn again, moved or the design reopened; all its faces and all maps of the set take the same offset (faces in one plane still continue each other's image), and the repeat size, rotation and grain directions stay as the appearance gives them. The shaded view, the rendered view, the web and glTF exports and the USDZ export (each placement its own texture coordinates) use the same offset.
- **The colour stays:** the appearances keep their ids, names, colours and parameters; each base colour image's mean in linear light is the appearance's colour, which stays the shaded view's colour without a texture, the colour of exports and drawings, and `display_color`.
- **Designs do not change:** a library appearance is never saved, so a design that uses one of these ids shows the textures when it opens, its file unchanged; a design's own appearance (a copy made before) keeps what it has. A copy made now (`create_appearance` with `based_on`) takes the set and embeds its three images in the design file, once each.

## Render settings

How the rendered view lights and shows the design, kept per document so a design keeps its look. Sections of fields with defaults: the four below and `output`, the final render's ([Render output](../topics/commands.md#render-output)); later sections are added the same way, and files without a section have its defaults. The user's lights are a list beside them ([Render lights](../topics/commands.md#render-lights)).

| Field | Values | Default |  |
|---|---|---|---|
| `environment.preset` | `studio`, `studio_white`, `studio_dark`, `outdoor`, `image` | `studio` | built-in light setups (procedural, no image files): `studio` soft key, fill and top lights in light grey surroundings; `studio_white` bright white surroundings, very soft light; `studio_dark` dark surroundings, a key and two rim lights; `outdoor` a clear sky and the sun; `image` an HDR image all around |
| `environment.strength` | 0–100 | 1 | a factor on all of the environment's light |
| `environment.rotation` | rad, within two turns | 0 | turns the studio's lights or the image about Z (counter-clockwise from above) |
| `environment.sun_elevation` | 0–pi/2 rad | pi/4 | `outdoor`: the sun's height above the horizon |
| `environment.sun_azimuth` | rad, within two turns | 5/4 pi | `outdoor`: where the sun is, counter-clockwise from X seen from above (5/4 pi: front left) |
| `environment.image` | a path | none | `image`: an equirectangular `.hdr` or `.exr` file, relative to the design file's folder or absolute; kept when another preset is chosen |
| `background.mode` | `view`, `color`, `environment` | `view` | behind the bodies: the view's own background (View > Environment), `background.color`, or the environment itself |
| `background.color` | sRGB [r, g, b], 0–1 | [1, 1, 1] |  |
| `ground.shadows` | bool | true | a ground that shows only the bodies' shadows (a shadow catcher); without it there is no ground |
| `ground.reflections` | bool | false | the ground is glossy and catches the bodies' reflections too (with `shadows`) |
| `ground.height` | mm | none | the ground's Z; none: under the lowest body |
| `film.exposure` | -10–10 stops | 0 | each stop doubles the light |
| `film.view_transform` | `standard`, `filmic`, `neutral` | `standard` | from light to screen colours: `standard` sRGB, brighter than white clips; `filmic` a filmic curve (soft highlights, contrast in the darks); `neutral` base colours stay as they are under white light, only highlights are compressed |

| Command | Fields | Result |
|---|---|---|
| `set_render_settings` | per section (`environment`, `background`, `ground`, `film`, `output`) an object of the fields that change; `null` gives a field its default (none for `image` and `height`) | `changed`; undo step `Change Render Settings` unless nothing changes |
| `reset_render_settings` |  | `changed`; the defaults, undo step `Reset Render Settings` unless they are already |

- Values out of range, unknown fields and sections are refused with the section's name (``ground: unknown field `depth` ``); nothing changes then.
- The commands change no geometry and recompute nothing.
- The `render_settings` query gives every section with every field (`image` and `height` only when set), and `lights`.
- The design file keeps them as `"render": {"environment": {...}, "background": {...}, "ground": {...}, "film": {...}}` when they are not the defaults (fields left out of a file are the defaults); the comparison of versions lists each changed field as a document change (`render.environment.preset studio -> outdoor`).

## Render lights

Lights of the user's own, besides the environment's: the render settings' `lights`, a list in the `render_settings` query (`[]` without any), saved with the other sections (files without it have no lights) and changed by commands of their own. Lengths in mm, angles in radians, Z up. Every light keeps every field; those of other kinds are ignored.

| Field | Values | Default |  |
|---|---|---|---|
| `id` | letters, digits, `_`, `-` | `light<n>` | what the commands name it by; cannot change |
| `name` | text | `Light<n>` |  |
| `type` | `point`, `spot`, `area`, `sun` | `point` | a point (or small ball) shining all around; a point light in a cone; a glowing rectangle or disc (soft light); parallel light from far away (no position) |
| `enabled` | bool | true | off: kept, lights nothing |
| `space` | `world`, `camera` | `world` | `camera`: `position` and `direction` are relative to the camera (x to the right, y up, z toward the viewer, from the eye): the light follows the view |
| `position` | [x, y, z] mm, within 10⁷ | [0, 0, 200] | where it is (not for `sun`) |
| `direction` | [x, y, z], not zero | [0, 0, -1] | where it shines (spot, area, sun); kept as a unit vector |
| `color` | sRGB [r, g, b], 0–1 | [1, 1, 1] |  |
| `power` | 0–10⁶ | 5 (sun 2) | point, spot, area: watts (a 5 W point light 300 mm away gives 4.4 W/m² where it falls straight, about the default studio's key light); sun: its irradiance in W/m² |
| `size` | 0–10⁶ mm | 20 | point, spot: the ball's diameter (0: hard shadows); area: the width, or the disc's diameter |
| `size_y` | 0–10⁶ mm | 20 | area: the rectangle's height |
| `shape` | `rectangle`, `disc` | `rectangle` | area |
| `spot_angle` | more than 0, at most pi | pi/4 | spot: the cone's full angle |
| `spot_blend` | 0–1 | 0.15 | spot: how softly the cone's edge fades |
| `angle` | 0–pi/2 | 0.02 | sun: its disc's angular diameter (0: hard shadows) |

| Command | Fields | Result |
|---|---|---|
| `add_render_light` | the light's fields (`type` sets the default `power`), all optional; `id` when not the next free `light<n>` | `id`; undo step `Add Light <name>` |
| `edit_render_light` | `id`, the fields that change (`null`: the field's default) | `changed`; undo step `Change Light <name>` unless nothing changes |
| `delete_render_light` | `id` | undo step `Delete Light <name>` |

- At most 64 lights; ids are unique. Values out of range, unknown fields or kinds and unknown ids are refused with the light's place (``lights.light1.power must be between 0 and 1000000, got -1``); nothing changes then. `set_render_settings` has no `lights`; `reset_render_settings` removes them with the other settings.
- The comparison of versions lists a light added or removed (`render.lights.light1 (none) -> Light1 (area)`) and its changed fields (`render.lights.light1.power 40 -> 60`).
- The model only keeps the lights; the rendered view and the final render light the design with them ("Lights").

## Render output

| Field | Values | Default |  |
|---|---|---|---|
| `output.width` | 16–16384 px | 1920 | the image's width |
| `output.height` | 16–16384 px | 1080 | the image's height with `aspect` `fixed` |
| `output.aspect` | `view`, `fixed` | `view` | `view`: as high as the view is in proportion (the command line, without a view, takes width x height); `fixed`: width x height, and the view shows the image's frame |
| `output.samples` | 1–65536 | 128 | samples per pixel (adaptive sampling can stop converged pixels earlier) |
| `output.time_limit` | 0–86400 s | 0 | stop after this long even before the samples are done; 0: no limit |
| `output.denoise` | bool | true | denoise once the samples are done |
| `output.transparent` | bool | false | an alpha channel instead of the background: only the bodies and their shadows (not for JPEG) |
| `output.format` | `png`, `png16`, `jpeg`, `exr` | `png` | PNG (8 or 16 bits) and JPEG as the view shows the render (exposure and view transform, sRGB); OpenEXR (half floats) the render's linear light without exposure and view transform, alpha premultiplied |
| `output.quality` | 1–100 | 90 | JPEG's quality |

- Width, height, samples, time limit and quality out of range are refused with the field (``output.samples must be between 1 and 65536, got 0``).
- The model only keeps these settings; the application and `mitcad-cli` render with them.

## Render shots

The cameras of the Render workspace's Frame stage: each shot a named camera that an image is rendered through, as a named view keeps one. The render settings' `shots`, a list in the `render_settings` query (`[]` without any), changed by commands of their own. Lengths in mm, Z up.

| Field | Values | Default |  |
|---|---|---|---|
| `id` | letters, digits, `_`, `-` | `shot<n>` | what the commands name it by; cannot change |
| `name` | text, unique among the shots | `Shot<n>` |  |
| `eye` | [x, y, z] mm, within 10⁷ | [0, -500, 0] | where the camera is |
| `target` | [x, y, z] mm, within 10⁷ | [0, 0, 0] | the point it looks at; not the eye |
| `up` | [x, y, z], not zero | [0, 0, 1] | upwards in the image; not along the line of sight |
| `perspective` | bool | true | a perspective projection; orthographic when false |
| `height` | more than 0, within 10⁷ mm | 200 | how much of the design the image shows: its height at the target |

| Command | Fields | Result |
|---|---|---|
| `add_render_shot` | the shot's fields, all optional (the workspace's Save Shot sends the view's camera); `id` when not the next free `shot<n>` | `id`; undo step `Add Shot <name>` |
| `edit_render_shot` | `id`, the fields that change (`null`: the field's default): `name` renames, the camera's fields move it (the workspace's Update to View) | `changed`; undo step `Rename Shot <old> to <new>` or `Change Shot <name>` unless nothing changes |
| `delete_render_shot` | `id` | undo step `Delete Shot <name>` |

- At most 256 shots; ids and names are unique. Values out of range, unknown fields, a camera that looks nowhere and unknown ids are refused with the shot's place (``shots.shot1: up must not be along the line of sight``); nothing changes then. `set_render_settings` has no `shots`, and `reset_render_settings` keeps them: they are cameras, not settings.
- They change no geometry and recompute nothing. The design file keeps them in `"render": {"shots": [...]}`, left out when there are none, so a design without shots opens in a MitCad older than; an older MitCad refuses a design with shots. The comparison of versions lists a shot added or removed (`render.shots.shot1 (none) -> Hero`) and its changed fields (`render.shots.shot1.height 80 -> 120`). Reorient turns their cameras with the design, as it turns named views.
- The application renders a shot as it renders a named view: the Render workspace's Output stage renders the current shot, and Render All Shots renders each one after the other.
