# Commands

`command` takes one command object (`{"cmd": "<name>", …}`) or an array of them. An array runs in order, each command its own undo step, and stops at the first failure (`commands[2]: …`); the result is the array of results.

Every result has `"recomputed"`: the number of features the command evaluated (results from the cache, including a preview's, are not counted), and `"error"`: the first failed feature (`"Fillet1: …"`) or null. A command that took results from the result store has `"restored"`, their number. A failed feature does not reject the command: it is skipped, and the `timeline` query shows its error. When any feature fails, the result also has `"failed_features"`: each one and whether this command added or edited it ([Failed features in command results](../topics/failed-features-in-command-results.md)).

A command that brings a warning to a feature that was there before it says so in its result: `"warnings"` lists each warning such a feature has now and did not have before the command, as `"<feature's name>: <warning>"` in timeline order, the text the `feature` query gives (with the names, for agents), and `"warning_messages"` says the same in plain words. So `set_parameter`, `suppress_feature`, `set_marker`, `undo` and the others tell, for example, that a driven dimension split an extruded profile and the extrude kept its region as the pieces (`"Extrude1: region r{…} found as r{…} + r{…} after a change in Sketch1"`), without a look at the timeline; a warning that stays as it was is not repeated, and one that goes brings nothing. In `add_feature` and `edit_feature` they come after the feature's own warnings (which are without its name; no `"warning_messages"` there); in a sketch command after its own, in both lists. A feature the command added is left out (`add_feature` gives its own, an import reports its items). A command whose `"warnings"` say something else (an export's, a count) keeps them as they are. In every case each is also a warning among the result's `"notices"`, with the feature's uid as its `target` and its places.

## Timeline and parameters

| Command | Fields | Result |
|---|---|---|
| `add_feature` | `def`, `name` (optional), `component` (optional: a component's uid or name; the active component when left out), `after` or `index` (optional: where in the timeline, see [Adding a feature mid-timeline](../topics/adding-a-feature-mid-timeline.md)); `fit_faces` and `shared` (a thread, at the marker: its faces fitted to it in the same undo step, [Fitting the face to the thread](../topics/feature-definitions.md#fitting-the-face-to-the-thread)); `uid` (optional: the feature's uid instead of the next one, refused when a feature has it; counting goes on after the larger of the two, Scripts from the timeline); `pieces` (optional, with `uid`: what the feature remembers of the pieces of its splits, as the design file's `split_pieces`); `display_size` (optional, mm: a `construction_plane`'s (one side or `[width, height]`) or `construction_axis`'s drawn size, greater than 0 and at most 1 000 000; left out or null: none), `display_offset` (optional, `[x, y]` mm: how far a `construction_plane`'s drawing is moved) and `screen_size` (optional, true: Keep Screen Size; refused on another feature type before anything is added, [A construction plane's or axis's display size with its feature](../topics/feature-definitions.md#display-size-and-keep-screen-size)) | `uid`, `name`, `parameters` (created); with `fit_faces` `fitted` and `fit_left`; for New Bodies and New Components `areas` ([what each area made](../topics/new-bodies-and-new-components.md)); for a new-component operation placed beside a component that takes no components `placed_in`, `instead_of`, `placement_warning` ([Design policy](../topics/design-policy.md)); one undo step, the display size in it |
| `edit_feature` | `uid`, `def` (same type); `display_size`, `display_offset` (optional, as for `add_feature`: null clears it, left out keeps it; refused before the feature changes) and `screen_size` (optional: left out keeps it); `name` (optional: the feature's name from now on, set in the same undo step; an empty one is refused before the feature changes) | `parameters` (created); `user_parameters` and `notes` when a value that uses its slot's own parameter kept that parameter as a user parameter ([Values](../topics/values.md)); `areas` as for `add_feature`; when the edit makes a new component placed beside a component that takes no components `placed_in`, `instead_of`, `placement_warning` ([Design policy](../topics/design-policy.md)); one undo step, the edit's label (`Resize Plane1` when only the display size changes) |
| `delete_feature` | `uid`, `dependents` (default false) | `deleted`: uids in timeline order; `notices` for the cut-scope exclusions it dropped ([Assembly scope for Extrude Cut](../topics/feature-definitions.md#assembly-scope-for-extrude-cut)). What a joint that goes as a dependent placed stays where it is, with what is joined to it |
| `suppress_feature` | `uid`, `suppressed` (default true), or `expression` (a condition: suppressed while it holds, `Holes == 'No'`; [Bindings](../topics/bindings-values-from-expressions.md)); `dependents` (default false: with `suppressed: true`, the active features that use it too, [Suppressing with the dependents](../topics/commands.md#suppressing-with-the-dependents)) | with `dependents` `suppressed`: the uids whose suppression changed, in timeline order; undo step `Suppress Extrude2`, `Unsuppress Extrude2`, with an expression `Suppress Extrude2 When` (an empty one: `Clear Suppress When of Extrude2`) |
| `reorder_feature` | `uid`, `index` (new timeline index); `entries` (optional: of the timeline's entries at its new place, how many go before it; all when left out, [When components were made and copied](../topics/when-components-were-made-and-copied.md)) |  |
| `rename_feature` | `uid`, `name` |  |
| `rename_body` | `uid` (body), `name`; or `formula` instead of `name`: a text formula the name follows ([Names by formulas](../topics/names-by-formulas.md)) | with `formula`: `name`, the name it gives |
| `set_marker` | `position`: the number of features before the marker; `temporary` (default false); `hold_results` (default false, [Rolled-back results held](../topics/sketch-wide-behaviour.md#rolled-back-results-held)); `hold_placements` (default false: the results held as with `hold_results`, and the occurrences shown where they were, [Where a sketch edit shows the components](../topics/where-a-sketch-edit-shows-the-components.md)); `entries` (optional: of the timeline's entries at `position`, how many are before the marker, [When components were made and copied](../topics/when-components-were-made-and-copied.md)) |  |
| `add_parameter` | `name`, `value` (number in mm, or an expression) or `expression`, `unit` (optional), `comment`, `min`, `max`, `step`, `strict` ([Parameter limits](../topics/parameters.md#parameter-limits)), `group` (a path nested with `/`, made when it does not exist; [Parameter groups](../topics/parameters.md#parameter-groups)), and the form fields of `set_parameter` but `reset` ([Parameter forms](../topics/parameters.md#typed-parameters-and-parameter-forms)), one undo step |  |
| `set_parameter` | `name`, and any of: `value` (number in mm or rad, written in the parameter's unit, or an expression; `true`/`false` for a boolean) or `expression`, `unit`, `comment`, `favorite`, `min`, `max`, `step`, `strict` ([Parameter limits](../topics/parameters.md#parameter-limits)), `group` (a user parameter's; `""` takes it out of its group, [Parameter groups](../topics/parameters.md#parameter-groups)), `type`, `published`, `label`, `help`, `widget`, `value_labels`, `value_pictures`, `visible_when`, `formula`, `reset` ([Parameter forms](../topics/parameters.md#typed-parameters-and-parameter-forms)); one undo step | `changed`: parameters whose values changed, the text parameters whose texts changed among them, whether `value` or `expression` was given |
| `rename_parameter` | `name`, `new_name` |  |
| `remove_parameter_name` | `name`: a dimension's or a feature's parameter (or a driven dimension's reference) | `name`: its automatic name now (the next free `d<n>`), `rewritten`: the parameters whose expressions were rewritten ([Values](../topics/values.md)) |
| `delete_parameter` | `name`; refused while something uses it, naming each (the `used_by` of `parameters`): a feature, another parameter, a binding, a dimension of a drawing sketch (`parameter Reach is used by a sketch dimension of the drawing Drawing1`), a drawing's dimensional constraint (`… by a dimensional constraint of the drawing Drawing1`), … |  |
| `add_parameter_group` | `group`: a path nested with `/` (`Cabinet/Doors`); the parent groups it lacks are made too ([Parameter groups](../topics/parameters.md#parameter-groups)) | `group`: its path |
| `rename_parameter_group` | `group`, `new_group` (the whole new path) | `group`: the new path |
| `delete_parameter_group` | `group`: its parameters move to its parent group, its subgroups up a level | `moved`: the parameters that were in it |
| `set_parameter_group` | `names` (user parameters), `group` (`""`: out of their groups) | `group` |
| `set_parameter_group_properties` | `group`, any of `label`, `help`, `icon`, `collapsed`, `visible_when`, `published`, `order` ([Parameter forms](../topics/parameters.md#typed-parameters-and-parameter-forms)) | `group` |
| `order_parameter_group` | `group` (`""`: the top), `parameters` and/or `subgroups` in form order | `group` |
| `set_units` | `length`: the document's length unit (`mm`, `cm`, `m`, `in`, `ft`, …); optional, each in the same undo step: `sketch_length_decimals` (an object of length units by their symbols and their decimal places for sketch lengths, 0 to 12 each, [Sketch length decimal places](../topics/sketch-wide-behaviour.md#sketch-length-decimal-places)), `sketch_length_trim` (bool: decimal sketch lengths drop their trailing zeros), `sketch_angle_decimals` (0 to 12: sketch angles' places in degrees), `sketch_angle_trim` (bool) ([New-design sketch display](../topics/sketch-wide-behaviour.md#sketch-length-decimal-places)) | `changed`; one undo step for all of it: `Change Units to in` when the unit changes, else `Sketch Length Decimal Places` when only lengths' places change, `Sketch Angle Decimal Places` when only the angles' settings change, `Sketch Decimal Places` otherwise; none when nothing differs. Places beyond 12 are refused (`sketch lengths are shown with 0 to 12 decimal places, not 13`, `sketch angles are shown with 0 to 12 decimal places, not 13`), and a key that is no length unit (`“deg” is not a length unit`): nothing changes then, not the unit either |
| `group_features` | `features` (uids of a run of features next to each other in the timeline, in any order, none in a group yet), `name` (default the next free `Group<n>`) | `name` |
| `ungroup` | `name` | the features stay |
| `rename_group` | `name`, `new_name` |  |
| `recompute` | `all` (default false): every feature evaluated again from the start, without cached or stored results ([Recompute All](../topics/commands.md#recompute-all)) | `notices`: one information for each drawing of an older design file whose views were pinned to the bodies shown (*Drawings in the design*), when there are any; with `all`, `changed` |
| `sketch.*` | see [Sketch commands](../topics/sketch-commands.md) |  |

- New features go in at the timeline marker, which moves after them (with `after` or `index`, at that place before the marker).
- `add_parameter` and `set_parameter` reject commands containing both `value` and `expression`. `set_parameter` also accepts only `unit`, `comment`, `favorite` or `group`; a unit-only edit keeps the existing expression, so `10 mm` in `cm` stays 10 mm. A unit of another kind (a length to an angle or to no unit) keeps the number instead: an expression that is one number in the old unit (`0.2 mm`, as the `parameters` query's `shown_expression` gives `0.2`) becomes that number bare, read in the new unit (`0.2` without a unit, 0.2 deg), in the same undo step, and only when no other parameter's value changes with it (else refused: "gap cannot change to Number: rim would change from 0.12 cm to 0.3 cm"); any other expression stays and is refused when it does not fit the new unit.
- Parameters copied from another document retain that document's default units for implicit units inside expressions. The `parameters` query and saved parameter record expose them as `expression_units` (`length`, `angle`). Editing the expression or applying a configuration keeps these defaults; the parameter's own `unit` takes precedence for its dimensions. Changing the destination document's units does not reinterpret these copied expressions. Their parameter references remain editable.
- `delete_feature` refuses while other features refer to the feature (`Extrude1 is used by Fillet1; …`); with `"dependents": true` they go too (the `dependents` query lists them). A cut whose `cut_scope` only excludes the feature's component or body does not refer to it: the delete goes ahead, the cut stays, and an exclusion of a body the feature made is dropped with an `info` notice. A joint that goes as a dependent (one on a face, an edge, a frame or a joint origin of what goes) leaves what it placed where it is, as `build_remove` and `delete_occurrence` do: its sides keep their pose, a move of them on the timeline taken into account, and so does every component that other joints, rigid groups, constraints and motion links join to them ([What stays when a joint goes](../topics/components-and-occurrences.md#occurrences-and-placements-in-commands)); only the joints to what goes are removed, and undo brings back the features, the joints and the occurrences' own placements. A free part of a flexible occurrence such a joint placed stays as that occurrence's own placement of it ([Flexible subassemblies](../topics/flexible-subassemblies.md)). A joint deleted by itself (its own `uid`) lets what it placed go back where it was placed. The parameters the deleted features owned go with them, also when they use each other's in expressions, whichever way; one that something left uses (a feature, another parameter's expression) becomes a user parameter with its expression and value. The same holds for features that `delete_occurrence`, `build_remove` or several commands joined by `merge_undo` delete ([Merging steps](../topics/commands.md#undo-revisions-and-the-saved-state)).
- `reorder_feature` refuses a position where a feature would come before something it refers to (the `can_reorder` query asks first).
- Features after the marker are rolled back (not evaluated); suppressed features are skipped.
- `set_marker` with `"temporary": true` evaluates a command editor's rollback without adding an undo step, dropping redo or changing the revision. The editor must restore the original marker with the same flag before committing an edit or saving. Cancellation leaves the marker, history, revision and displayed results unchanged. Ordinary marker moves keep their existing undo behavior.
- After a command, new bodies get display names (`Body1`, `Body2`, … the next free number), which are saved. After an `add_feature` or `edit_feature` (sent itself, not run by another command), a new body that would get a `Body<n>` and is the only body of its component takes the component's name instead (New Component named Bracket, then an Extrude in it, makes the body Bracket), unless the component is the root, still has a default `Component<n>` name, is named by a formula, is linked (or in a linked design) or a library part, the body is a `base` or `derived_part` body, or another body has the name. Opening a design, Recompute All, Update Link, imports, links and the copy commands (Paste New, Make Unique) name new bodies `Body<n>` as before; the name comes and goes with the command's undo step. A second body in the component takes the next free `Body<n>`. A solid weld's bead is named `WeldBody<n>` instead, numbered with the other bodies (`Body1`, `Body2`, `WeldBody3`, `Body4`), and never takes the component's name.
- A timeline group stays a run: deleted features leave it, a feature added or moved between its members joins it, a member moved away leaves it (the only member takes the group along), an empty group goes. Saved as `"groups": [{"name", "features"}]`; a favourite parameter as `"favorite": true`.

### Recompute All

`{"cmd": "recompute", "all": true}` evaluates every feature again from the start of the timeline, with none of the results the memory cache or the result store holds; its result's `recomputed` counts every feature it evaluated. The results of the run become the cache; a cancelled run leaves the document, its results and its cache as they were. What the run measures anew (a driven dimension's value, a Flex item's nodes) is one undo step, `Recompute All`, when it differs from the state, and `changed` is true; otherwise there is no step and `changed` is false. A failed feature is reported as in every command (`error`, `error_notice`, `failed_features`). The application's Manage › Design › Recompute All runs it.

### Suppressing with the dependents

A suppressed feature leaves the features that use it active, and they fail: a cut whose body no longer exists at that point of the timeline. `{"cmd": "suppress_feature", "uid": "F2", "dependents": true}` suppresses the feature and every active feature the `dependents` query lists for it (those that refer to it, directly or through others), in one undo step, `Suppress Extrude1 and the features that use it` (`Suppress Extrude1` when none was active). Its result `suppressed` lists the features whose suppression changed, in timeline order; an empty list changed nothing and adds no undo step.

- A dependent whose suppression follows a condition (`expression`) is left to its condition; the feature's own condition is removed, as `suppress_feature` without `dependents` removes it.
- Dependents that were suppressed already stay so and are not listed.
- `dependents` is refused with `suppressed: false` and with `expression`: nothing records which features a suppression with the dependents took, so they are brought back one by one, or by Undo.
- Without `dependents` (or with `false`) only the feature changes, and the result is empty.

The application's timeline asks about the dependents when Suppress Features meets active ones (app/COMMANDS.md, the timeline's context menu).

### Feature names are not unique

Features may share a name: a sketch and the extrude made from it can both be named `Holder` (`add_feature`, `sketch.create` and `rename_feature` take a name in use; an empty name is refused). Default names (`Extrude3`) skip the names in use. The model's own references, the timeline and the application go by uid; other names are unique (bodies, components, parameters, annotations, drawings).

A field that takes a feature by uid or name (a script's `feature` and `sketch` expectations, `export_sketch`'s `sketch`, the `joint` of `drive_joint` (also previewed), `add_motion_link`, `add_motion_study`, `edit_motion_study`, `set_study_key` and `remove_study_key`, the `profiles` query's `sketch`) reads it so:

- the uid of an existing feature is that feature;
- a name one feature has is that feature (a field of one kind then says when it is not of that kind: `Holder is not a joint`);
- a name several features have is refused with their uids and kinds, `Holder names several features: F1 (sketch), F2 (extrude); give the uid`, unless the field takes only one kind and exactly one of them is of that kind: a `sketch` field and one sketch named Holder find that sketch.

An import that names a feature after the item of the file keeps that name, also one another feature has. A design file saves and opens features of one name; only a version 1 file, whose features refer to each other by name, needs each name once.

## Undo, revisions and the saved state

A command that changes the design is one undo step, each command of an array its own ([Commands](../topics/commands.md)); the commands that make no step say so. Undo and redo walk these steps; a caller merges the steps of one action into one, and a frontend keeps a checkpoint while a command is in progress.

| Command | Fields | Result |
|---|---|---|
| `undo` | optional `keep_redo` (default true) | `label`: the label of the step taken back, or null when there is none. The state before the step becomes the state again and the step goes on the redo stack. With `keep_redo: false` the step is dropped instead of kept for `redo`, and the redo steps already there stay: an action taken back as if it had not been made (the Browser's eye swipe cancelled with Esc) |
| `redo` |  | `label`: the label of the step brought back, or null when there is none. The step's state becomes the state again and the state it replaces goes back on the undo stack |
| `merge_undo` | `depth` (the undo depth before the action, at most the current depth), `label`; optional `sketch_steps` (default true) | `undo_depth`. The undo steps after `depth` become one step named `label`, and the redo steps are dropped; with no step after `depth` nothing changes. The state and its revision stay, unless the merge drops a parameter that a deletion among the steps left (below). Unless `sketch_steps` is false, the sketch work steps the merged commands recorded become one per sketch ([The work steps of a sketch](../topics/sketch-wide-behaviour.md#the-work-steps-of-a-sketch)); `false` leaves them as recorded (a whole sketch edit of several tools, at Finish Sketch or Cancel Sketch, keeps a work step per tool). A `depth` past the last step is refused: `undo depth 5 is past the last step (3)` |
| `begin_command` |  | `token`: an opaque string naming a checkpoint of the current definition, its revision, the saved state and both undo and redo stacks. Refused while another checkpoint is active |
| `restore_command` | `token` | the checkpoint restored after its state computes; the token stays valid for retries. A stale or unknown token is refused |
| `discard_command` | `token` | the checkpoint released, the definition and the undo and redo stacks unchanged. A stale or unknown token is refused |
| `mark_saved` | optional `names_replaced` (default false) | `revision`; the definition state is the design file's (saved or opened). No undo step, nothing recomputed. With `names_replaced: true` it is the state an opening left, in which names of linked designs took the place of names of the file (`update_links`' `names_replaced`): it stays `modified`, and the `document` query says `names_replaced: true` until the next change or save |

**Undo and redo:**

- They restore the whole definition (parameters, timeline, marker, body names) with its revision. A step that changes nothing evaluation reads (a rename, an activation, an empty component made) keeps the results; another evaluates its timeline from the first feature that changed, the features before it keeping their results.
- The library files a step's command wrote are restored with it (undo writes them back as they were, redo as the command left them). A file that cannot be written leaves the step where it was, and the command fails with the error.
- The components' Assembly Pose of the session belongs to no step: undo and redo leave it as it is (Assembly Pose).
- A step whose state cannot be computed (an error, or a cancel: `the computation was canceled`) leaves the design and both stacks as they were, and the command fails with the error (Progress and cancellation).
- **Under a project's enforced design policy** ([Design policy](../topics/design-policy.md)), a step that changes the root's policy is held by the same rule as a change: a step whose root would not fit, would not be at least as strict as the current root and would not be nearer to the allowed presets is refused, the design and both stacks staying as they are: `The project's design policy allows only designs of the Assembly or Component presets: undoing this step would allow sketches in the root, which the Assembly preset does not.` (`redoing this step` for a redo; with `This design does not match the policy yet, so only steps toward it or back to how it was are taken.` for a design that does not match). A design that did not match from the start may go back to how it was: the document keeps the root's policy it had when it came under the policy (the same policy given again keeps it, a changed one or none starts again from the root as it is), and a step to a root within that one is taken. Steps toward the policy and steps that leave the root's policy alone are taken; outside a project, under a soft policy and while an importer suspends the checks nothing is held.
- While a design is edited in place, undo and redo take only the steps made in the mode: the design's earlier steps are not taken (`label` null) and come back when the mode ends (Edit in Place).
- The `document` query ([Queries](../topics/queries.md)) gives the labels of the steps `undo` and `redo` would take (`undo`, `redo`; null for none, and while a design is edited in place for a step made before the mode), `redo_revision` (the revision of the state `redo` brings back, which no other state had: it tells two redo steps with the same label apart) and `undo_depth` (the number of undo steps). `pose_undo` and `pose_redo` tell of a drag's pose that the application's Undo or Redo takes first ([The history of drag poses](../topics/the-history-of-drag-poses.md)).
- Over MCP, `undo` and `redo` run alone, not in a `model_command` array.

**Merging steps.** One user action is often several commands (a rectangle snapped to the origin is `sketch.add_point`, `sketch.rectangle` and a `coincident` constraint; a drag a `sketch.drag` per mouse move). The caller reads `undo_depth` (`document` query) before the action, runs its commands and merges them with `merge_undo`, or undoes back to that depth to take the action back. The library files the merged steps wrote go with the merged step. MCP's live server makes each `model_command` call one undo step by itself. Features that several of the merged steps deleted (the selected features deleted together, a command each) went together: the own parameter of one that a step left as a user parameter only because a feature deleted by a later step used it goes at the merge, and the state gets a new revision then.

**Command checkpoints.** An asynchronous frontend begins one checkpoint before temporary marker moves or applied sketch previews. Cancel restores and then discards it; accept discards it. Restore brings back the exact redo stack there was, also when a command completed before the cancel reached the worker. A failed or cancelled restore changes nothing and keeps the token for a retry. Only one checkpoint may be active per document. Tokens and the revision numbers given out meanwhile are never used again. Checkpoints are session state, absent from saved designs; finish the command before marking a saved file or replacing the document.

**Revisions and the saved state:**

- Every accepted command gives the state a new revision, also one that recomputes nothing (a rename, a named view); a rejected command, a command that changes nothing, a recompute and a preview keep it. Undo and redo take back the revision of the state they restore, so undoing to the saved state is unmodified again; `merge_undo` keeps the current revision, unless it drops such a parameter. A new command after undo gets a new revision even when it makes the same definition. `update_links` gives a new revision when it takes new bodies (no undo step).
- A new document is not `modified`. A design file read (the bridge's `load_document`) is modified until `mark_saved`, because it need not be the file it will be saved to (an imported design, recovered work). Saving (`to_json`) does not mark it saved by itself.
- A design that only its opening changed (`mark_saved` with `names_replaced`) is `modified`, as its file has the old names. Nobody edited it, and opening the file again changes it the same way. An undo back to that state is so again, and `changes_since_saved` counts the steps from it.
- Classes (Classes of commands and queries): `undo`, `redo` and `merge_undo` are model commands; `undo` or `redo` is file IO when the state it restores has a sketch text whose font file is not stored in the design (computing it reads the font). `mark_saved` is file IO; `begin_command`, `restore_command` and `discard_command` are internal (the application's own).

## reorient_design

Reorient Design turns the whole design by 90, 180 or 270 degrees about the origin's X, Y or Z axis, for a design started on the wrong origin plane. One undo step, `Reorient Design`:

```json
{"cmd": "reorient_design", "axis": "x", "degrees": 90}
{"cmd": "reorient_design", "plane": "xz"}
→ {"turn": "90 degrees about X", "matrix": [[1, 0, 0], [0, 0, -1], [0, 1, 0]],
   "features": ["Sketch1", "Plane1", "Sketch3"], "moves": ["Move1"],
   "occurrences": [], "views": 1, "analyses": 0, "lights": 0}
```

- `axis` (`x`, `y`, `z`) with `degrees` (90, 180, 270; -90 is 270), counter-clockwise looking against the axis; or `plane` (`xz`, `yz`): the turn that takes that origin plane's frame onto XY's (XZ: 90 about X, YZ: 270 about Y). `xy` and other turns of nothing are refused.
- The result: `turn` (in words), `matrix` (the rotation's rows), the `features` whose definitions it rewrote, the `moves` it added, `occurrences` whose placements it turned, and the counts of turned named `views` (with the Render workspace's shots), section `analyses` and `lights`.

### What Reorient Design rewrites

The turn is a rewrite of the definitions, not a move. Every component that is not linked from another file turns in its own coordinates, so that its origin planes are where the turned design wants them:

- References to the origin's planes and axes become their turned counterparts: the origin datum the turn takes them onto, frame and sense included (XZ turned 90 about X is XY), else the fixed plane or axis there (XY turned 90 about X faces -Y: `{"origin": [0, 0, 0], "normal": [0, -1, 0], "x_axis": [1, 0, 0]}`; the Z axis runs along -Y). Fixed planes, axes, points and paths turn, and so do the positions and directions definitions keep (a hole's points, a split's direction, picks of surface features, a Move's and a Move Face's matrix, construction geometry given by coordinates, joint frame overrides, an Isoparametric Curve's At Point point).
- A Move's or a Move Component's x, y and z go with their axes; a value of an axis the turn reverses is negated (its own dimension parameter; one that other values or features use refuses the command). A free move by values keeps its values and gets turned `axes` and pivot ([Free move by values and its pivot](../topics/feature-definitions.md#free-move-by-values-and-its-pivot)).
- An Emboss's Along Axis and Around count along its face's axis made to point towards +Z of the component (else +Y, else +X): where the turn takes that direction to the other sense (a rod along +Z turned to lie along -Y counts along +Y), both are negated as a Move's values are.
- A sketch on an origin plane goes onto the origin plane the turn takes its plane onto, with its own frame (`frame`) set so that its geometry turns with the design, not mirrored. A sketch on a face or a construction plane keeps its plane; where the plane's frame follows the model axes (a face's x axis is the model's X projected) its own frame is set from the turned design's evaluation so that it stays turned with the design. A sketch that only solves in its turned frame (a projected line that a constraint keeps vertical lies horizontal while its plane's frame is not yet corrected) gives no frame to correct by; its frame is then read from the turned design up to it with its constraints and dimensions left out.
- A 3D sketch turns as a planar sketch does: on an origin plane it goes onto the plane the turn takes that one onto, with the own `frame` that turns its points (they keep their places in the sketch, `at`, and turn in the design, `position`); on another plane its own frame is corrected from the turned design. Its mirrors' and patterns' references (`{"reference": …}`) are rewritten as the body features' are (an origin plane or axis becomes the one the turn takes it onto, `"x"` turned 90 degrees about Z is `"y"`, or the fixed plane or axis there with its sense; the sketch's own frame axes, `{"frame": …}`, turn with it), so each copy stays with its original.
- An imported body (a base feature) gets a Move right after it that turns its bodies about the origin, named by their own ids (a body kept after Find Repeated Parts took copies out keeps its number, `F1.b2` in the second place). A base feature that joins, cuts or intersects is refused; one without bodies, which only removes the bodies it replaces, gets no Move. A body the kernel's checker finds invalid (an imported shell that is not connected) turns as it is.
- The pieces of split faces (`F2:side(c1[c4,c2])#1`) and the edges numbered between the same two faces (`E{…}#1`) are numbered by the kernel in a geometric order, which the turn changes: references to them (also inside other names, `F5:fillet(E{…#1…})`) are renamed after the turned design's numbers, each piece to the one where the turn takes it (its box; an edge's middle), feature by feature.
- A body's own grain direction and direction down onto the print bed turn with the body, so that they run along the same edges of it ([Directions of a moved body](../topics/directions-of-a-moved-body.md)).
- Occurrences' placements turn in both coordinates they join (`R · T · R⁻¹`; an occurrence of a linked component `R · T`), so a component placed at the identity stays there; joints, constraints and links between components follow from them.
- Named views, section analyses' planes and the lights placed in the design (not those that follow the camera) turn; what split features remember of their pieces turns with them. Image references' planes turn as section analyses' do, and comments' free points (`at`, in their components' coordinates) and last known places turn with the design; comments on faces, edges and bodies follow their targets by name. Other topics' entries say how the turn treats their own objects.
- Faces, edges and bodies keep their names; nothing else is renamed.

### Reorient Design's check and refusals

The command computes the turned design and refuses it, naming them, when a feature that built would fail (a Move it adds too), or a body (its bounding box and centre of mass) or an occurrence would not be where the turn takes it; the document is then as it was. Rules of the model axes that a definition cannot carry (a cylinder's axis pointing along its largest component, a joint frame's default x axis) can make a design refuse a turn so. The refusal says where:

- a feature with its component and error: `Reorient Design cannot turn the design: Fillet3 (in Part) would fail: …`, an added Move after the base feature it turns: `Move1 (after Base1, in leg) would fail: …`;
- a body with its component, the first feature after which it is not its old self turned (a Move added after a base feature counts with it) and how far: `Reorient Design cannot turn the design exactly: Body17 of leg (made by Base1) departs from the turn after Extrude2: its centre is 412.000 mm and its box up to 500.000 mm from where the turn takes it`.

The application previews it on a command checkpoint (`begin_command`, `restore_command` for each choice, `discard_command` on OK) and logs the bodies' boxes afterwards (Reorient Design in the app).

## clone_body

Makes a clone of a body at the timeline marker as a component of its own: Move/Copy's copy that does not move, followed by Component from Bodies on the copy, in one undo step.

| Command | Fields | Result |
|---|---|---|
| `clone_body` | `body` (it must exist at the timeline marker, in a component that can be changed) | `feature` (the copy step, a `move` with `copy` and the identity), `body` (the clone, `<feature>.b0`), `body_name`, `component_feature` (the `component_from_bodies` step), `component`, `name`, `occurrence`; undo step `Clone Body1` |

```json
{"cmd": "clone_body", "body": "F2.b0"}
```

- Both steps go in at the marker, in the body's own component, whichever component is active; the new component is made inside it, placed where the body is (the identity), with one occurrence, and named after the clone (`Body2`; a taken name gets ` (1)`, as Create Components from Bodies names it). A new component of a component that takes none goes beside it as a new-component feature's does (the design policy).
- The copy reads the source as the timeline leaves it at the copy step: a change of a step before it changes both bodies; a step after it on one of them (a feature on the source in its component, or on the clone in the new one) changes that body only. With the marker rolled back, the source's later steps stay the source's.
- A copy that does not build (the body is not there at that step, its shape failed) is refused, `the body could not be copied at this step of the timeline`, and nothing stays. A body the marker does not reach: `the body does not exist at the timeline marker`.
- The design file stores the two steps as they are (`move` and `component_from_bodies`); nothing else is saved.
- [`body_timeline`](../topics/queries.md#body_timeline) lists the steps that make and change the source and the clone.

## paste_bodies

Pastes bodies that [`copy_bodies`](../topics/queries.md#copy_bodies) gave, from this design or another, as independent bodies: one base feature at the timeline marker in the active component.

| Command | Fields | Result |
|---|---|---|
| `paste_bodies` | `bodies` (as `copy_bodies` gave them), `source` (a label) | `feature` (the new base feature), `feature_name`, `bodies` (one per copied body, in their order), `names`, `component` (the active one); undo step `Paste Screw` or `Paste 2 Bodies` |

```json
{"cmd": "paste_bodies", "source": "Hardware", "bodies": [{"name": "Screw", "brep": {"format": "occt", "compression": "zlib", "size": 4211, "data": "eJ…"}}]}
```

- **What it makes.** One [base](../topics/feature-definitions.md#base) feature with a body of each copied body (no link, no history; its `source` is the copied design's name, a label only). The copied design's coordinates are the active component's, so the bodies keep their placement relative to one another. Each body takes its name (`Screw (2)` when a body of the design has that name already, so no body there changes its name); its material and appearances, and the filament materials of its painted faces, come into the design as a linked design's do ([Materials of inserted components](../topics/component-libraries.md#materials-of-inserted-components)): a built-in or library one, and one the design already has equal to it, are used as they are; another one comes in with a free id and name. Its own [grain direction](../topics/a-bodys-grain-direction.md) and its [print orientation](../topics/a-bodys-print-orientation.md) come with it: a direction runs along the same edge of the pasted body as in the copied design, a print bed face is the same face of it. A body given without `grain`, `print_bed_face` and `print_down` has none of its own. One undo step. The bodies are ordinary bodies: Move, Combine and the other features take them. A wing with `reference` is only a reference here too (out of the mass and the parts list) while a body of its structure, with the same `wing`, is among `bodies`; without one it counts as any body.
- **Refused** in words, nothing changed: nothing to paste (`nothing was copied to paste: copy bodies or components first`), an active component that cannot change (a linked one, the assembly around a design edited in place: their own refusals), a body without its shape data (one kept in a project's store only: `a copied body has no shape data: copy the bodies again`) and data that is no body (`a copied body could not be read: copy the bodies again`).
- In the application: Copy on body and component rows of the Browser and on bodies and components selected in the view, Paste on the active component's row or over empty space in the view, in any design window (app/COMMANDS.md, "Copy and Paste of bodies between designs"). A copy of chosen parts with their history is `insert_component` with `link: false` and `parts` ([A copy of chosen parts of a design](../topics/bodies.md#a-copy-of-chosen-parts-of-a-design)); components with their history go with [`paste_components`](../topics/components-copied-into-another-design.md).

## sheet_flange_profile

Makes a flange's profile sketch on the wall where the flange puts it (Edit Profile in the Flange panel), or moves the plane of the profile a definition names onto the wall. The sketch is the flange's `profile` ([sheet_flange](../topics/feature-definitions.md#sheet_flange), its profile sketch).

```json
{"cmd": "sheet_flange_profile",
 "def":{"type":"sheet_flange","body":"F3.b0",
        "boundary":{"panel":{"feature":"F3","slot":0},
                    "curve":{"type":"sketch","sketch":"F2","segment":"c2[c1,c3]"}},
        "angle":1.5707963267948966,"length":{"mode":"tangent","value":15},
        "position":"inside"}}
```

`def` is a `sheet_flange` definition as `add_feature` takes it (its values may be expressions), read against the sheet at the timeline marker (while a Flange is edited the marker stands just before it). The command adds a hidden `flange_wall` construction plane on the wall and a sketch on it (`Plane1`, `Sketch2`), both at the marker, before the flange, in one undo step `Add Sketch2 as a flange's profile`. The sketch holds the wall the flange's length and width give: a rectangle over the part of the boundary the bend covers, its two corners on the bend line fixed there, its sides vertical, its far side horizontal and its length along the wall a dimension (a flange without a wall starts with 10 mm). A width from the middle that passes the boundary's ends gives the wall as the flange builds it: the side on the bend line over the boundary, and beside it each overhang, stepped out at its root (the width's `root`, or the bend relief's depth) and reaching past the end up to the wall's length; 8 lines with both overhangs, 6 with one, each side but the one on the bend line vertical or horizontal, the wall's length the distance from the bend line to the far side. Unchanged, it gives the flange as it was. (An overhang with a root of 0 runs along the bend line past the boundary, which a profile does not take: such a sketch is refused until its overhangs are stepped up from the bend line.)

For a `def` that has a `profile` already, the command makes that profile's plane a `flange_wall` plane (a fixed plane of an older design) with its stored frame where the definition's angle, radius and position put the wall, in one undo step `Move Plane1 onto the flange's wall`; nothing when it is such a plane there already. A sketch that is not on a fixed or `flange_wall` plane of its own is refused. Once the flange is in the timeline, the plane follows the flange as it is there.

Result: `{"sketch":"F5","plane":"F4","added":2}` (`added`: the features it put before the flange, 0 when it moved the plane). The flange then names the sketch: `"profile":"F5"`.

## set_flat_pattern

Creates or changes a sheet-metal body's Flat Pattern item ([Flat Pattern items](../topics/flat-pattern.md#flat-pattern-items)). An MCP model command.

```json
{"cmd": "set_flat_pattern","body":"F3.b0","stationary":{"feature":"F3","slot":0},
 "x_axis":{"type":"panel_x"},"reference_side":"front"}
{"cmd": "set_flat_pattern","body":"F3.b0","shown":true}
```

Arguments: `body` (uid or name), and any of `stationary` (the fixed panel), `x_axis` (`{"type":"panel_x"}`), `reference_side` (`front` or `back`, Seen From) and `shown` (show the developed solid in place of the folded body). Omitted fields keep their previous values; a new item fixes the body's first panel, the panel's own x axis and the front side, and is not shown. Where the fixed panel's feature gives the sheet no panel any more, a `set_flat_pattern` without `stationary` fixes the sheet's first panel. A call that gives `stationary`, `x_axis` or `reference_side` (Edit Flat Pattern's OK) gives the item the frame of the Seen From side (`seen_side`) and moves what its drawings' Flat Pattern views keep with the blank in the same undo step; one that gives only `shown` (Show Flat Pattern) keeps the frame and carries nothing ([Seen From and the drawing's frame](../topics/flat-pattern.md#seen-from-and-the-drawings-frame)). On a lofted flange's or a contour roll's sheet, `face` (a face name) is the face picked as the Fixed Face: the blank lies in the plane touching it (see [The Flat Pattern by the picked face](../topics/sheet-process-profiles.md#the-flat-pattern-by-the-picked-face)); a call with `stationary` and no `face` drops the face kept, one with neither keeps it.

Setting the same values again is no undo step; each change is one undo step (`Edit Flat Pattern`, or `Show Flat Pattern` / `Show Folded Body` for `shown`) that recomputes nothing. Refused for a body that has no sheet state at the marker and for a panel the sheet does not have. The refusals a person reads name the body as the browser does, never by its uid (`the chosen fixed panel is not a panel of Bracket`).

## remove_flat_pattern

Removes a sheet-metal body's Flat Pattern item; the body then develops with the settings a new item would get. An MCP model command.

```json
{"cmd": "remove_flat_pattern","body":"F3.b0"}
```

One undo step that recomputes nothing. A body without an item is refused in words, the body named as the browser names it (`Bracket has no Flat Pattern`).

## set_bend_order

Sets the order a press brake makes a sheet's bends in, or makes it automatic again ([Bend Order](../topics/flat-pattern.md#bend-order)). An MCP model command.

```json
{"cmd": "set_bend_order", "body": "F3.b0", "bends": [{"feature": "F6", "slot": 0}, {"feature": "F4", "slot": 0}], "first": 1}
{"cmd": "set_bend_order", "body": "F3.b0", "automatic": true}
```

The bends given take the numbers from `first` (1 when left out) on, in the order given; the other bends keep their order around them (one bend with `first` moves it to that number). The whole order in force is kept, with a new Flat Pattern item's settings when the body has none. `automatic: true` takes the order away (nothing to do when the body has no item). One undo step (`Bend Order`, `Automatic Bend Order`); the same order again is none. The answer is `bend_order`: `[{"number": 1, "bend": {...}}, …]`, the order in force.

Refused in words: a pick that is no bend with a line on the Flat Pattern, a bend picked twice, a `first` that leaves the picks no room (`the first number of the picked bends is from 1 to 3: the sheet's bends are numbered up to 4`), no bends without `automatic`, `automatic` with bends or `first`, and a body that is no sheet or whose Flat Pattern cannot be made (the Flat Pattern's refusal).

## add_flat_pack

```json
{"cmd": "add_flat_pack","body":"F1.b0","thickness":6,"finger_width":15,"width":1000,"height":600}
```

Turns a box solid into the six plates of a laser-cut box: the [flat_pack](../topics/feature-definitions.md#flat_pack) feature and a cut sheet with its plates nested (`add_cut_sheet` with `nest`), one undo step "Flat Pack". `body` and `thickness` are needed; `inside`, `finger_width` and `clearance` are the feature's; `width`, `height` and `kerf` (0 to 10 mm) are the cut sheet's, as [`add_cut_sheet`](../topics/cut-sheets.md) takes them (the plates have no Sheet Rules, so without `kerf` the cut sheet says that it needs one). The answer has the feature's `uid`, its `bodies`, the cut sheet's `drawing` and its `warnings`. A refused Flat Pack leaves nothing. In the application, Flat Pack is offered for laser sheet only ([sheet_process](../topics/queries.md#sheet_process)).

## add_standard_box

```json
{"cmd": "add_standard_box","style":"fefco_0201","length":300,"width":200,"height":150,
 "board":"c_flute"}
```

A refused box leaves nothing. The answer names the `rules`, `outline`, `creases`, `face`, `body` and `folds` (and `component`, below). In the application, Standard Box is offered for board only ([sheet_process](../topics/queries.md#sheet_process)).

**Options.** `style`, `length`, `width` and `height` are needed; the sizes are inside sizes, mm. `board` is one of the [sheet_process](../topics/queries.md#sheet_process) query's `boards`: `folding_carton` (0.5 mm), `e_flute`, `b_flute`, `c_flute`, `bc_flute` (corrugated board, BC double wall), `polypropylene_3`, `polypropylene_4` and `polypropylene_5` (corrugated polypropylene, 3, 4 and 5 mm); its thickness, flute and crease deduction are taken unless `thickness`, `flute` or `deduction` are given (the deductions are starting values: calibrate them from a folded sample). Without a board `thickness` is needed and the deduction defaults to the thickness. `radius` (the creases' inside radius) defaults to an eighth of the thickness, `glue_flap` to 30 mm, `tuck` to a third of the height, at most 20 mm (a folder's: below), `tabs` (0 to 12, a folder's locking tabs on each turned over wall) to the style's. `"folded": false` leaves the blank flat with its creases. With `"component": true` the box is made in a new component of its own, activated (`FEFCO 0201 Box`, `ECMA A20 Carton`, `FEFCO 0203 Box`, `FEFCO 0206 Box`, `FEFCO 0421 Box`, `FEFCO 0426 Box`, `FEFCO 0427 Box`, `FEFCO 0470 Box`, `FEFCO 0471 Box`): a component to save into a library; the answer names it as `component`. The options are kept in the rules (`standard_box`: the style, sizes, board and the rest but `folded` and `component`), so the box is a component with options that [edit_standard_box](../topics/commands.md#edit_standard_box) changes.

**Slotted boxes and the tuck end carton.**

- `fefco_0201`, the regular slotted box: four flaps at each end, each half the width deep less the thickness.
- `ecma_a20`, the reverse tuck end carton: a closing panel with its tuck at the top of one long side and at the bottom of the other, dust flaps on the short sides (its tuck and lock flaps).
- `fefco_0203`, the full overlap slotted box: every flap is drawn the width deep, so that each long panel's flap covers the whole end. It is built the width less the thickness deep, as meeting flaps stop a thickness short of the middle; the short panels' flaps, which the drawing also gives the width deep, are kept to half the length less the thickness where the width is more than half the length, so that they do not overlap each other.
- `fefco_0206`, the slotted box whose short panels' flaps meet at the middle (half the length deep less the thickness) under long panels' flaps that overlap fully (the width deep less the thickness).

In a full overlap box (0203, 0206) the long panels' flaps lie one over the other: the second long panel's (the last, beside the glue flap) creases lie a thickness and a seam gap further out than the first's, its flap outermost.

The blank (`blank`): the four side panels along x (short, long, short, long) and the glue flap after the last. Creases fold at their middle, so two creases are a wall's straight plus one allowance apart; the long panels' end creases lie a thickness further out than the short panels', so their flaps fold over the short panels'; the glue flap folds under the first panel's free edge and touches it inside; slots between the flaps are a thickness wider than the creases' strips. The slots reach half a crease strip into the band, and the walls' creases run past the blank at both ends, through the slots, so the whole side past a wall's crease folds with it. The folds run: the short panels' flaps, then the long panels' (a stack outermost first, tucks before their closing panels; of a full overlap box the first long panel's before the second's), the glue flap, then the walls from the far end, so that each crease lies on the flat remainder of the blank's panel when it folds and no earlier bend's seam lies past a crease's near tangent along its line (a fold refuses that).

Sheets that lie against each other in the folded box keep a seam gap (a tenth of the thickness, at least 0.05 mm), as a sheet body holds no two walls touching over a face: the long panels' flaps over the short panels', the glue flap inside the first panel, a tuck inside its wall. The first panel's flaps keep half a slot off its free edge, the glue flap and its crease a thickness clear of the flaps' creases, and a tuck end's dust flaps clear of the tucks. Flaps that touch each other or a panel (the glue flap, a tuck inside the opposite wall) build.

**Folders** (FEFCO 04): a base W by L with walls on its sides and a lid hinged on the back wall; no glue flap.

- `fefco_0421`: the end walls turned over into the box and locked by tabs into slots in the base, the front and back walls' dust flaps (half the width deep less the thickness) folded between the end walls' layers, the lid with a tuck inside the front wall.
- `fefco_0427`: the 0421 with ears on the lid, folded down inside the end walls, and a front flap as deep as the box with ears inside the lid's.
- `fefco_0426`: the front wall turned over and locked by tabs into slots along the front of the base, the end walls single with corner flaps that fold between the front wall's layers and inside the back wall, the lid with ears and a front flap as deep as the box.
- `fefco_0470`: the end walls hung on the back wall's ends, each with a floor flap lying on the base and turned over with a tab into a slot in the floor flap, the front wall's end flaps (the width deep) between the end walls' layers, the lid with a tuck.
- `fefco_0471`: the 0470 with a front flap as deep as the box with ears.

Where the FEFCO drawings leave room, a folder is read so: `length`, `width` and `height` are the usable inside, inside a double wall's inner layer; a turned over wall is two square creases with the wall's top between them (the drawings' double crease), its layers a thickness and two seam gaps apart for the flaps between them, the inner layer's free edge a seam gap above the base (or the floor flap) with its tabs reaching half the thickness into their slots, each slot the tab with a seam gap round it. A wall's `tabs` (default 2; 3 for 0426, 1 for 0470 and 0471; at most what leaves each tab twice the thickness wide) split it into `2 tabs + 1` equal parts, the tabs on every second from the first. `tuck` is the lid's tuck or front flap depth below the lid (default a third of the height, at most 20 mm, for 0421 and 0470; the height less the thickness for the front flaps), refused where it would reach the base. The lid spans the inside from the back wall to the front flap (inside the front wall), its ears a thickness and a gap inside the end walls, a front flap's ears another thickness and gap in; the drawings' rounded ear and flap corners are cut as chamfers; corner flaps and floor flaps are the height deep, at most half the length (a floor flap at most the width); the 0471 front flap's ears keep clear of the inner end walls in the blank, so on a box taller than it is wide they cover the flap's lower part. Every panel keeps a radius and a seam gap clear of the bends and walls it lies beside.

A folder's blank is a tree of panels on the base: each panel's crease lies half a crease strip out from its parent's edge, on a tongue as wide as the crease, and the panel is as wide as its crease, so that past a crease's ends no material lies in its strip. A crease spans exactly its panel's root and its parent's tongue, so that along the fold's stationary tangent line the parent's material is the tongue's cut alone (a parent edge on that line within the crease would come in more stretches than the strip's one: "the material along its stationary tangent line comes in 3 stretches"). A panel with side flaps is half a seam gap wider at its root on each such side, out to just past its strip, so that those flaps' seams, which lie on its body's sides, fall inside the band that folds with it and not on the band's edge, where the fold's cut would meet them edge on and lose them ("sheet port boundary is missing"). The folds run leaves first (each crease on the flat remainder when it folds), in an order worked out from the blank: a fold comes after the folds whose seams would otherwise lie past its near tangent along its line's extent, and after those whose flat panels lie in its strip, on its moving side or on the lines through its ends. Sizes whose blank would run onto itself or leave a panel no room are refused in words.

## edit_standard_box

```json
{"cmd": "edit_standard_box","rules":"F1","height":200}
```

Makes a standard box's rules (`rules`, needed), blank outline and creases again from its options ([add_standard_box](../topics/commands.md#add_standard_box)) with those given changed (null takes an option away), one undo step "Edit Standard Box". The box's Face and Folds name the same curves and follow. The rules, the sketches, the Face and the Folds it keeps are edited together and the box is built again once.

- Options that give the blank other lines within the style (another number of a folder's `tabs`) are taken too: the outline and creases sketches are made again with the new lines; the Face is edited to name the new outline's region, keeping its panel slot 0 and body `.b0` through its `panel_slots` (its key changes with the number of lines); a Fold whose crease the new blank does not have is deleted (refused in words when a later feature uses it); a new crease gets a Fold after the box's last; the box's later features stay where their references survive.
- A flat box (made with `"folded": false`, no Folds) is edited the same way: its creases sketch, the one `add_standard_box` made after the outline, is made again with the new creases, so the flat blank and its drawing show the new box's crease lines, and it stays flat (no Folds are added).
- Another `style` is refused: "another style changes the shape of the box's blank: make the box again". A refused edit changes nothing and leaves no Redo step: the undo and redo steps stay as they were.

The answer has the box's `rules`, `outline`, `creases`, `face` and `folds`.

## add_glue_flap

A **Glue Flap** is a Flange whose wall is tapered, as glue flaps are:

```json
{"cmd": "add_glue_flap","taper":15,"inset":2,"def":{"type":"sheet_flange","body":"F3.b0",
 "boundary":{"panel":{"feature":"F3","slot":0},"curve":{"type":"sketch","sketch":"F2","segment":"c6[c5,c7]"}},
 "angle":1.5707963267948966,"length":{"mode":"tangent","value":30},"position":"inside"}}
```

`def` is a [sheet_flange](../topics/feature-definitions.md#sheet_flange) definition. `add_glue_flap` makes the flange's profile sketch on its wall ([sheet_flange_profile](../topics/commands.md#sheet_flange_profile)), turns its rectangle into a trapezoid (its root along the edge `inset`, default 0, in from each end, its sides slanting in by `taper` degrees, default 15, 0 to 60) and adds the flange with that `profile`, one undo step "Glue Flap". The answer has the flange's `uid` and its `profile`. A taper and inset that leave no flap are refused in words; a refused glue flap leaves nothing, not its profile's plane and sketch either. In the application, Glue Flap is offered for board only ([sheet_process](../topics/queries.md#sheet_process)).

## nest_cut_sheet

```json
{"cmd": "nest_cut_sheet","drawing":"CutSheet1","gap":5}
```

Nests every part of the cut sheet `drawing` with [Nest Parts](../topics/nest-parts.md#a-nests-layout)' engine (`add_cut_sheet` with `"nest": true` does the same): the parts largest first, by their true outlines, each on the first sheet where it fits at its lowest, then leftmost place, also inside the holes of others.

| Field |  |
|---|---|
| `drawing` | the cut sheet |
| `gap` | the room between the parts, mm or an expression, not negative; left out as it was nested last, 5 mm the first time |
| `edge` | the room from the sheet's edges; left out the same as a `gap` given, else as it was nested last |
| `sheets` | the most sheets there are, at least 1; left out: as many as needed. An offcut is not counted |

What is packed is the path of each part's cut ([its kerf](../topics/cut-sheets.md#kerf-compensation-on-cut-sheets)), so `gap` and `edge` are the material left between two cuts and beside the sheet's edges: parts `gap` 5 cut with a kerf of 1.5 lie 6.5 mm apart, and a wide kerf never cuts into the neighbor.

A part with a grain (its own `grain`, else a BUILD panel's) turns only so that it runs along the sheet's `grain`; the others take any quarter turn. A cut sheet with an `offcut` fills it first; its further sheets are whole ones of `width` × `height`.

**Further sheets.** Parts that do not fit on the sheet go on to further cut sheets of the same size, kerf and settings, made in the same undo step beside it (`CutSheet2`, `CutSheet3`, …, or the sheet's own name with a number); each part keeps its id. None is left past the edge: a part larger than an empty sheet refuses the nesting (`A component is larger than the sheet, with its grain and the room from the edges: make the sheet larger.`), and so do parts that need more than `sheets` (`The components need more sheets than there are: allow more sheets or make them larger.`). A part whose outline cannot be worked out keeps its place. In the application's job a nesting that takes long shows how far it has come, and Cancel leaves the design as it was.

The answer: `drawing`, `sheets` (this one first, then the further ones, each `{"drawing", "name", "parts", "used"}`: how many parts it has and how much of it they cover, 0 to 1) and all their `warnings`. One undo step, "Nest the components of CutSheet1". What the layout was nested with is kept, and `cut_sheet` says when it is [out of date](../topics/cut-sheets.md#a-cut-sheets-lengths). A layout saved in a design stays as it is until it is nested again.
