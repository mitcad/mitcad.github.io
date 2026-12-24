# Asking before moving components off assembly constraints

A constraint set places its components where it is in the timeline, and a later placement may move them off it by design ([Constraint rows a later feature moves off](../topics/assembly-constraints.md#constraint-rows-a-later-feature-moves-off)). The application asks before such a change is kept: while the document asks, a change whose result would move a row off that holds now is refused before anything changes (the design, its results, undo and redo stay as they were), and the rows are kept for the question. Off in a new document: scripts, the command line, MCP's headless server and importers are never asked, and keep every change as before.

**Which changes.** Every change that is computed and kept goes through the same check after the movement level and the design policies ([Movement levels of components](../topics/movement-levels-of-components.md)), which refuse first: a new or edited Move of occurrences, a parameter edit a Move's value follows, Capture Position, `set_occurrence_transform`, moves of nested occurrences (a row of the root on parts of a subassembly) and the members a rigid group takes along. A row is asked about when it holds before the change at the marker, does not hold after it, a later placement moved it off (its `moved_off_by`), and its set's definition is the same in both. Never asked: a move along a direction the row leaves free or of both sides together (the row still holds), a row that did not hold before (moved off already, failed) or one the change puts back, a set the change adds or edits, a placement kept before that the change only brings back (the marker rolled forward past it, the feature no longer suppressed), a copy, a pose, a preview, `drive_joint` (motion along a joint), undo, redo and reopening.

| Command | Fields | Result |
|---|---|---|
| `set_constraint_questions` | `ask` (true: refuse such a change until it is confirmed) | the query's answer; no undo step, not saved (Internal: the application's) |
| `break_constraints` | `command`: the change asked about, one command object (not an array, not another `break_constraints`) | the command's own answer; kept as that command, one undo step, the sets warning as before (Internal: the user's Continue) |

| Query | Fields | Result |
|---|---|---|
| `constraint_question` | none | `ask`; `breaks`, the rows the last command (when it was refused for them) would have moved off, in timeline order of the sets: `set`, `set_name`, `component` and `component_name` (the set's), `row` (from 1), `type` (the row's stored key, as `insert_axis`), `by` and `by_name` (the feature that moves it off, the change's new one too), `occurrences` (the moved occurrences' names from the set's component) and `paths` (their uids, `O2/O5`); `message` while there are any |

The refusal says it in words, without names: "Keeping this change would move components off 2 rows of assembly constraints that hold now: a constraint does not follow the moves after it. Confirm the change to keep it anyway." The rows are forgotten at the next command.

The two profiles of the example in [Constraint rows a later feature moves off](../topics/assembly-constraints.md#constraint-rows-a-later-feature-moves-off), lined up by Constraint1 and held apart by Constraint2: the Move below is refused with that message, the query names both sets, and `break_constraints` keeps it.

```json
{"cmd": "set_constraint_questions", "ask": true}
{"cmd": "add_feature", "component": "Frame",
 "def": {"type": "move_occurrence", "occurrences": ["O3"],
         "transform": {"type": "translate_xyz", "x": 145, "y": -200, "z": 0}}}
{"query": "constraint_question"}
→ {"ask": true, "message": "This change moves components off 2 rows of assembly constraints that hold now.",
   "breaks": [{"set": "F4", "set_name": "Constraint1", "row": 1, "type": "align",
               "component": "C1", "component_name": "Frame", "by": "F6", "by_name": "Move2",
               "occurrences": ["Second:1"], "paths": ["O3"]}, …]}
{"cmd": "break_constraints", "command": {"cmd": "add_feature", "component": "Frame", "def": {…}}}
→ {"uid": "F6", "name": "Move2", …}
```

The application tells the document to ask (app/COMMANDS.md, "Asking before moving components off assembly constraints") and shows the question; Continue sends `break_constraints`.
