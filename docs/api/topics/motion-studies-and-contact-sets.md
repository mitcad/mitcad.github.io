# Motion studies and contact sets

Both are definition state, not timeline features: saved in the design file (`motion_studies`, `contact_sets`, left out when there are none), changed by undoable commands that recompute nothing, deleted with what they name (a study's keys of a joint that is deleted or loses the motion; a set's occurrences that are gone), and moved with an occurrence that moves to another parent.

```json
{"motion_studies": [{"name": "Open", "steps": 40, "keys": [
   {"joint": "F7", "motion": "tz", "points": [[0, 0], [40, 12.5]]},
   {"joint": "F8", "motion": "rz", "points": [[10, 0], [40, 1.5708]]}]}],
 "contact_sets": [{"name": "Contact1", "occurrences": ["O2", "O3/O5"]},
                  {"name": "Stops", "occurrences": ["O1", "O2"], "suppressed": true}]}
```

## Motion studies, contact sets and contact

- **Motion study:** a name, `steps` (1 to 100 000) and keys: per joint (or as-built joint) and one of its free motions (a cylindrical joint's `tz` and `rz` each), `points` `[step, value]` sorted by step, values in millimetres or radians. A motion's value at a step is linear between the points around it, the first point's before the first, the last's after the last. Steps outside `0..steps` are allowed. A key may name a flexible occurrence (`occurrence`): the joint, one that moves inside it as `drive_joint` with `occurrence` takes it, is keyed for that occurrence alone. A joint motion is keyed once per occurrence; a key without points, with a point that is not finite or with points out of step order is refused.
- **Contact set:** a name, two or more occurrence paths from the root (each once; the root is not one), `suppressed`. Its bodies are the visible bodies placed in the design whose instance paths start with one of the paths (a body belongs to the innermost one); the pairs checked are bodies of different occurrences of one set, once each however many sets hold them.
- Pairs that already pass through each other where a motion starts are left out (parts can move apart). Shapes are those at the marker: a feature whose body depends on placements is not built again while the joints move.
- **Motions that stop at contact:** `drive_joint`, `drag_occurrence` and the `joint_drag` query, `play_study`, and the [previews](../topics/motion-studies-and-contact-sets.md#motion-previews). A motion is sampled from where it starts (Drive Joint and a study's straight path: every 5° of a turn and 1 mm of a slide, at most 64 samples; a drag: every 2 mm of the grabbed point, at most 16; a study's playback: every step), each sample the document's state with the joints driven there and recomputed (the joints solved as Drive Joint solves them, so constraints and other joints follow), and at the first sample with a contact the step before it is bisected 14 times: the motion stops at the last state without one. Values are held within the joints' limits. Without contact sets nothing is sampled.
- **A stopped motion's answer** has `contact`: `set`, `bodies` (each `body`, `name`, `occurrence` (path name), `path`), `fraction` (how far it went, 0 to 1; not for drags) and `message` (`stopped at contact: Pin (Pin:1) and Wall (Wall:1) in Contact1`). `drive_joint` also gives the message in `warnings` (a panel shows it) and keeps the value where it stopped as the joint's position (a number, not the expression given).

## Motion study and contact set commands and queries

| Command | Fields | Result |
|---|---|---|
| `add_motion_study` | `name` (`Study<n>` when left out; unique), `steps` (default 100), `keys` (default none; each `joint` (uid or name), `motion`, `points` `[[step, value], …]`, a value a number in mm or radians or an expression in the motion's unit, `"90 deg"`; `occurrence`: a flexible occurrence the joint is keyed for alone, uid, name or path) | `name`; undo step `Add Study1` |
| `edit_motion_study` | `name` (required), `new_name`, `steps`, `keys` (all of them, replacing its own) | `name` (the new one); undo step `Edit Study1`; a change that changes nothing is no undo step |
| `delete_motion_study` | `name` | `{}`; undo step `Delete Study1` |
| `set_study_key` | `study`, `joint`, `motion`, `step` (all required), `occurrence` (a flexible occurrence the joint is keyed for alone), `value` (where the joint is at the marker when left out, for the occurrence when one is given: Add Key) | `joint`, `motion`, `step`, `value`, `occurrence` (when given); a point at the same step is replaced; undo step `Key Joint1 in Study1` (`Key Joint1 of Hinge:1 in Study1` for an occurrence) |
| `remove_study_key` | `study`, `joint`, `motion` (all required), `occurrence`, `step` (without it the whole key) | `{}`; a key left without points goes; a key or point that is not there is refused; undo step `Remove Key in Study1` |
| `play_study` | `study`, `step` (both required) | `values` (per joint uid, per motion), `flexible` (when keys for flexible occurrences are played: per occurrence uid, joint uid and motion), `fraction`, `contact` (when a contact stopped it), `study`, `step`; the keyed joints driven from where they are straight to their values at the step, stopping at the first contact, and kept: one undo step `Play Study1` |
| `add_contact_set` | `name` (`Contact<n>` when left out; unique), `occurrences` (required: paths from the root by uids or names, or one occurrence placed once), `suppressed` (default false) | `name`; undo step `Add Contact1` |
| `edit_contact_set` | `name` (required), `new_name`, `occurrences` (all, replacing them), `suppressed` | `name` (the new one); undo steps `Suppress Contact1`, `Unsuppress Contact1`, `Edit Contact1`; a change that changes nothing is no undo step |
| `delete_contact_set` | `name` | `{}`; undo step `Delete Contact1` |

| Query | Fields | Result |
|---|---|---|
| `motion_studies` |  | an array: each study's `name`, `steps`, `keys` (`joint`, `joint_name`, `motion`, `points`; `occurrence` and `occurrence_name` of a key for a flexible occurrence) |
| `study_values` | `study`, `step` (finite) | `study`, `step`, `values` per joint uid and motion at the step; `flexible` per occurrence uid, joint uid and motion |
| `contact_sets` |  | an array: each set's `name`, `occurrences` (`path`, `name`), `suppressed` |
| `contact_check` |  | `overlaps`: the pairs of the active sets that pass through each other at the marker (`set`, `volume`, `bodies`) |

- **Keys for a flexible occurrence** are refused when the occurrence is not flexible (`… is not flexible: make it Flexible to key … in it alone`) or the joint does not move inside it.
- **An occurrence placed several times** must be given by its path from the root in a contact set (`… is placed in several places: give its path from the root`).
- The `.solidcraft` import maps the file's contact sets and motion studies onto these ([.solidcraft import](../topics/import-and-export.md#solidcraft-import)).

## Motion previews

Previews (`preview`, changing nothing but the preview; the report has the preview's `placements` and `values`, `fraction`, `contact`):

- `{"cmd": "play_study", "study", "step", "from"}`: the study at `step`, along the study from step `from` (the application's playback, frame by frame), else from where the joints are.
- `{"cmd": "drive_joint", "joint", "values": {"tx": 12}, "from": {"tx": 8}}`: the joint driven to the values from `from` (Animate Joint's frames while a contact set applies; without one they come from the `joint_poses` query, [Animate Joint's frames](../topics/joints.md#animate-joints-frames)), else from where it is. A `drive_joint` preview with `occurrence` (a joint driven for a flexible occurrence alone) is previewed as any command.
- The same with `"as_command": true` and no `from`: the drive as the `drive_joint` command keeps it (Drive Joint's panel), from where the joint is, refused where the command is and with the command's `warnings` only. The report has the joint's `values`, its `frames` (as the `joints` query) and the `contact` that stopped it.
