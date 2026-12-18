# Drags start where the components are shown

`joint_drag` and `drag_occurrence` start from the placements at the marker, the pose the design shows. When a joint or constraint row the drag holds (those in effect in the component the drag is solved in) does not hold there, for example a slider whose side a later alignment moved off it, or alignments that contradict each other, the drag solver would jump to another pose of the joints at the first move, before any travel. Such a drag is refused before it moves anything, naming the joints and rows that do not hold:

```json
{"query": "joint_drag", "occurrence": "Cap:1", "point": [1, 0, 7.584], "target": [1, 0, 7.584]}
```

refused with `Cap:1 cannot be dragged: Joint1, Constraint1 row 1 (align) and Constraint3 row 1 (align) do not hold together where the components are, so the drag would make them jump; edit or suppress one of them` (one name: `… Joint1 does not hold where the components are … edit or suppress what conflicts with it`). The check asks the solver for a drag without travel (the grabbed point pulled to itself) only when a relation does not hold, and refuses when that drag would move an occurrence by more than 0.01 mm or 1e-5 in its rotation's entries (the model's geometric tolerance): rounding of a joint that holds to a few micrometres does not refuse. `drag_occurrence` refuses with the same text, with no undo step and nothing moved.

A successful `drag_occurrence` keeps what its preview showed: after the recompute in timeline order, every occurrence the drag moved (also one no `move_occurrence` or `capture_position` places) must be where the drag left it, within the same tolerance, else the drag is refused atomically (no undo step, every placement and feature as before), naming the joints and rows on the moved occurrences that do not hold: `Cap:1 was not moved: recomputed in timeline order, Joint1 would not hold, and Cap:1 would not stay where the drag leaves it`. Motions that return on release (`return_on_release`) are exempt: they put what they move at their rest values instead. Joint limits, contact stops, cancellation and the drag's single undo step are unchanged.

Command scripts (`mitcad-cli run`) can expect such refusals: `{"expect": {"query": {...}, "error_contains": "…"}}` (without `"feature"`) expects the query refused with that text, and `{"expect": {"command": {...}, "error_contains": "…"}}` the command refused with it, no undo step made and every occurrence where it was.

The app's drag preview shows the refusal in the status bar, as other refused drags (app/COMMANDS.md, "Drags start where the components are shown").
