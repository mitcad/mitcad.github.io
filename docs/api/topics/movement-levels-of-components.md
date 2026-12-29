# Movement levels of components

How kept changes may move components is limited from two sides: the design policy's **`movement`** of the component that holds the moved occurrence ([Design policy](../topics/design-policy.md)), and the window's level that the application gives the document. Both take three values, strictest last:

| Policy `movement` | Window level | What is kept |
|---|---|---|
| `free` (the default) | `full` | every move |
| `joints` | `joints` | moves along joints, assembly constraints and rigid groups |
| `play` | `play` | no move of a component at all |

**The policy's setting.** `movement` is a string beside the nine booleans (`set_policy`, `create_component`'s `policy`, own presets, a project's design policy): `{"movement": "joints"}`; `full` is read as `free`, anything else is refused ("`movement` must be free, joints or play"). A policy's JSON leaves it out while `free`; the `policy` query always reports it (`"policy": {"movement": "free", …}`). The built-in presets do not set it: `preset_name` ignores it (a Hybrid root with `joints` is still `hybrid`), and `set_policy` with a built-in `preset` keeps the component's movement; an own preset brings its own. A project's design policy holds it as the other settings: `within` and `beyond` order it (`free` allows more than `joints`, `joints` more than `play`), and an enforced project policy refuses a looser movement for the root in words ("components in the root moved freely").

**What is refused** (a model check, not a policy violation, so `new_violations` does not list it):

- with `joints` or `play`: a new Move/Copy (`MoveOccurrence`) or Capture Position of a component that was placed before the step, an edit of an existing one (its definition or the values of its parameters), `set_occurrence_transform` of such a component (one at a time in `set_occurrence_transforms`), and a `drag_occurrence` that would write the placement of a component that no joint, assembly constraint or rigid group holds;
- with `play` also every drag and `drive_joint`, along joints too.

A component placed by the step just before (an insertion or a paste followed by its placement) is still being placed: its Move or placement is kept. The poses (`pose_occurrence`, `set_assembly_pose`, `reset_assembly_pose`, `pose_by_move`, `pose_occurrences`, `undo_pose`, `redo_pose`) change no design and are never refused by the movement; the application refuses posing at the `joints` level itself. Let It Hang writes no placement and is not limited.

The component that holds the moved occurrence decides: a subassembly's own `joints` limits its components, the root's those placed in the root. The message says which limit refused, in words: "The design's policy lets its components move only along their joints, assembly constraints and rigid groups. Its Movement setting in Design Policy… allows more.", "The policy of the component that holds it …", or the window's level ("The Mode is Joints: … Choose Full under Mode to move this component freely."). A drag adds "The drag would move a component that no joint holds." first. Suspended policies (`policy_suspended`) refuse nothing.

**Existing moves stay.** Moves and Captured Positions that a component holds while its movement is not `free` are listed by the `policy` query under `"movement": {"value": "joints", "count": 1, "items": [{"type", "uid", "name", "component", "component_name", "others"}]}` and counted in `policies`' violation counts; nothing removes them, and they recompute unchanged.

**The window's level.** The application gives it with an Internal command, which an external client cannot send; the query reads it:

| Command | Fields | Result |
|---|---|---|
| `set_movement_level` | `level`: `play`, `joints` or `full` (`free` an alias); another value is refused ("unknown movement level `fast` (play, joints or full)") | the query's answer; no undo step, not saved |

| Query | Fields | Result |
|---|---|---|
| `movement_level` | none | `level` (the window's: `play`, `joints` or `full`; `full` in a new document), `movement` (the root's policy setting), `highest` (the highest level that setting allows) |

```json
{"cmd": "set_movement_level", "level": "joints"}
{"query": "movement_level"}
→ {"level": "joints", "movement": "free", "highest": "full"}
```

The application keeps the level at or below `highest` and a read-only window at `play`; the model checks only what it is given.
