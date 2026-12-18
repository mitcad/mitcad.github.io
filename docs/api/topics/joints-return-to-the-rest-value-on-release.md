# Joints: return to the rest value on release

A joint's `limits` take `return_on_release` per free motion (default false): the motion follows a drag within its limits, and when the drag lets go (`drag_occurrence`) it goes back to its `rest` value instead of keeping where the drag left it, like a spring-loaded slide. It needs a `rest` value (`limits of tz: returning on release needs a rest value` otherwise); a constraint set's row limits do not take it.

```json
{"cmd": "add_joint", "kind": "slider", "a": {"occurrence": "Plunger:1", "geometry": {"point": [0, 0, 0]}},
 "b": {"geometry": {"point": [0, 0, 0]}},
 "limits": {"tz": {"min": 0, "max": "40 mm", "rest": 0, "return_on_release": true}}}
```

- `joint_drag` (the preview while the pointer moves) is unchanged: the motion follows the drag within its limits. The `joints` query's `limits` give `"return_on_release": true` for such a motion.
- `drag_occurrence` keeps no `position` for a motion that returns and the drag moved off its driven value (by more than 1e-6), and takes away a `position` the joint had for it (one left by an earlier drag or `drive_joint`), so the motion is at its `rest` value; a flexible occurrence's own position for it is taken away the same way. A motion the drag did not move keeps its position. The answer's `values` give the rest value for it.
- A drag that moved nothing but such motions leaves every occurrence's own placement as it was, and its answer has no `placements`; when no position had to be taken away it changes nothing and makes no undo step. A drag that also moved other joints keeps their values, their starts and the placements as before, and an occurrence a feature before the marker places may then stay where it was as well as go where the drag left it.
- `drive_joint` and Animate Joint are unchanged: a position given to such a motion holds it there until a drag moves it.
- Without `return_on_release` a drag keeps where it leaves the motion, as before.
