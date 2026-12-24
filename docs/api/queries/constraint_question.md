# `constraint_question`

Gives whether the window asks before keeping a change that moves components off assembly constraints that hold now, and the constraint rows the last refused change would have moved off. Nothing changes.

A query of [Asking before moving components off assembly constraints](../topics/asking-before-moving-components-off-assembly-constraints.md). Asked as `{"query": "constraint_question", …}`.

## Fields

none

## Example

```json
{
  "query": "constraint_question"
}
```

## Result

`ask`; `breaks`, the rows the last command (when it was refused for them) would have moved off, in timeline order of the sets: `set`, `set_name`, `component` and `component_name` (the set's), `row` (from 1), `type` (the row's stored key, as `insert_axis`), `by` and `by_name` (the feature that moves it off, the change's new one too), `occurrences` (the moved occurrences' names from the set's component) and `paths` (their uids, `O2/O5`); `message` while there are any

## Refusals and errors

- `ask`; `breaks`, the rows the last command (when it was refused for them) would have moved off, in timeline order of the sets: `set`, `set_name`, `component` and `component_name` (the set's), `row` (from 1), `type` (the row's stored key, as `insert_axis`), `by` and `by_name` (the feature that moves it off, the change's new one too), `occurrences` (the moved occurrences' names from the set's component) and `paths` (their uids, `O2/O5`); `message` while there are any
- Gives whether the window asks before keeping a change that moves components off assembly constraints that hold now, and the constraint rows the last refused change would have moved off.

## In the reference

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

## Also described in

- [Asking before moving components off assembly constraints](../topics/asking-before-moving-components-off-assembly-constraints.md)
