# Inactive constraints and dimensions

(.) A sketch constraint or dimension can be inactive: kept in the sketch and shown, but left out of the solve until it is activated. An import makes the constraints and dimensions of a file's sketch that keep it off the file's geometry inactive instead of leaving every constraint out (core/import/docs/f3d.md, freecad.md); the user sees what was left out and activates or deletes it.

In the definition, an inactive constraint or dimension has `"active": false` and an optional `inactive_reason`, both written only for an inactive one:

```json
{"id": "k7", "type": "coincident", "point": "p3", "entity": "c5",
 "active": false, "inactive_reason": "not met in the imported file"}
```

- The solve leaves inactive constraints out; an inactive driving dimension keeps its parameter and value but drives nothing (its value is not checked against its range). An inactive driven one constrains nothing either way, so it still measures: its reference parameter, and what uses it, never keep a stale value. The spacing dimension of an inactive equal spacing is left out with it. Drawings leave inactive dimensions out.
- Edits keep what an inactive item asks for: Extend and Trim keep an inactive length of the line, and Extend never re-measures an inactive dimension on the end it moves (an imported one keeps the file's value); a point merge (two curve ends made coincident) that makes an inactive constraint the same as an active one keeps the active one.
- `sketch.set_active` sets the flag: `{"cmd": "sketch.set_active", "sketch": "F1", "items": ["k7", "k9"], "active": true}`; `active` false with an optional `reason`. Activating is refused, the sketch left as it was, when the sketch then does not solve (`cannot be activated: the Vertical on a line can't hold with the activated constraints`, then `[conflicts: k3]` on its last line; see Conflicting constraints) or when an activated one is implied by the others (over-constraining, as `sketch.add_constraint` refuses it). One undo step, `Activate in Sketch1` or `Deactivate in Sketch1`. An equal spacing takes its spacing dimension with it either way, and activating the spacing dimension activates its equal spacing, since it applies only with it; deactivating the dimension alone leaves the equal spacing. A copy (`sketch.move` with `copy`) of an inactive constraint is inactive too.
- The `sketch` query: each constraint and dimension with its `active` and `inactive_reason` as in the definition; an inactive driving dimension's `measured` is its value. A spacing dimension the solve does not apply (its equal spacing inactive) has `"active": false` and the equal spacing's `inactive_reason` there, so that it is drawn as it acts. `unmet_inactive` (only when not empty) lists the inactive ones the solved geometry does not meet (1e-4 mm): those whose activation would move it.

The sketch view draws inactive constraints and dimensions in pink, their frames and lines dashed; the tooltip says `Not applied: <reason>`. The context menu of selected inactive ones offers **Activate**, of active ones **Deactivate**; Delete removes them as any other.

Classes: the model's. The sketch view logs where each inactive constraint's symbol is (`Constraint k1 glyph at x,y`) when the view or the sketch moves it.
