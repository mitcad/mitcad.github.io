# Adding constraints and dimensions to a sketch

## A constraint that replaces one it makes redundant

A new constraint the others imply in full (it raises the solve's redundant count and takes no degree of freedom away) is refused: "the new constraint would over-constrain the sketch: it takes no freedom away, the others already fix all it constrains"; a new driving dimension "the new dimension …". When it is implied only in part, `sketch.add_constraint` first removes the older constraints it makes redundant, as the user's last intent: a rectangle standing on a projected line, its bottom `horizontal` and its left corner `coincident` with the line's left end; a `coincident` of its right corner with the line's right end fixes the corner's x, which nothing else does, and its height, which the left corner and the `horizontal` already fix. The `horizontal` goes and the `coincident` is added:

- `sketch.add_constraint` removes older geometric constraints from the redundant sets the new constraint makes (the solver's diagnosis), one at a time, each only when it lowers the redundant count, until the count is back where it was before the command; the new constraint must still take at least one degree of freedom away. When that does not bring the count back, nothing is removed.
- Never removed: a dimension, a fixed entity, an `equal_spacing` and a constraint on projected geometry (the links that hold the sketch to the model). When nothing can be removed, the new constraint is added as long as it takes at least one degree of freedom away; its redundant part is listed in the `sketch` query's `redundant` and `partly_redundant`, as information (see "Rounded corners of offsets and partly implied constraints" in sketch-geometry.md). A constraint that contradicts the others (a dimension of another length) fails the solve and is refused (see [Conflicting constraints](../topics/adding-constraints-and-dimensions-to-a-sketch.md#conflicting-constraints)).
- The result lists the removed constraints in `removed` and, with their types, in `implied_removed`: `[{"constraint": "k1", "type": "horizontal"}]`. The command is one undo step: undo restores them.
- The sketch tools show it as a hint (`Horizontal removed: implied by the new Coincident`), also for a constraint a snap makes while drawing.
- The removal tries first the constraints on the new constraint's own movable geometry (its points and curves and the points of those curves, not fixed ones such as an axis or the origin), then the others, each group in id order: a Symmetry of two circles replaces the constraint that held one of the circles, not one further along the chain its position follows from.

## A constraint only checked

`sketch.add_constraint` with `"check": true` runs the same edit on a copy of the design and drops it: nothing changes, not the sketch, its solution, the undo history or the evaluated design. When the constraint would be added the answer is `{"check": true}`, with the `merged` and `implied_removed` the command would give; otherwise the command is refused with the words the plain command would give (implied by the others, a conflict, a kind of curve it does not take). With `auto` it checks the automatic addition.

The sketch's Horizontal/Vertical asks with it which direction to add ("Horizontal/Vertical in the other direction"): two points nearer to level whose heights are already held, the fixed point p1 (-10, 6) and p2 held on a fixed line along y = 0, refuse `horizontal_points` (a conflict) and take `vertical_points`, which puts p2 at (-10, 0).

## Constraints a drawing tool adds automatically

The sketch tools add the constraints the geometry they have just drawn already satisfies: an end at a circle's quadrant is held on the circle and level or plumb with its centre, a line drawn level gets `horizontal`, a line ending where it touches a circle gets `tangent`. They add them with `sketch.add_constraint` and `"auto": true`, which adds the constraint only when that is safe:

- the others do not imply it, in full or in part: the redundant count does not rise. Unlike a plain `sketch.add_constraint`, no older constraint is removed in its favour ([A constraint that replaces one it makes redundant](../topics/adding-constraints-and-dimensions-to-a-sketch.md#a-constraint-that-replaces-one-it-makes-redundant)), no Symmetry is fitted, and a `coincident` of two curve ends is refused ("a coincident of two curve ends joins them; add it as a plain constraint") instead of joining them into one point;
- the sketch still solves with it (no conflict);
- the solve moves no point and changes no radius by more than 1e-9 mm (`AUTO_CONSTRAINT_TOLERANCE`): the geometry stays as drawn.

Otherwise the command is refused and nothing changes. The message a person reads starts with `auto constraint: `; its detail says why after `auto constraint k<n>: `: `redundant`, `conflict: <the solver's reason>` or `moves p3 by 1.000e-2 mm` (the point or curve that moved most). The tools skip such a constraint without a hint and log the reason. Accepted, the result is that of any `sketch.add_constraint` (`constraints`: the new id). Order matters for a tangent: a line end first held on a circle (`coincident`) is then tangent there, at the shared point; the tools add the end holds first.

Example: a circle of radius 10 about the origin and a line from (-20, 10) to (0, 10). `coincident` of the line's end with the circle, `vertical_points` of that end and the centre, and `tangent` of the circle and the line are added; a `horizontal` of the line is then refused as `redundant` (the end above the centre on the circle and the tangent make the line level), and so is the same tangent again. A `horizontal` of a line 0.01 mm off level is refused as `moves p… by 5.000e-3 mm`, where a plain `sketch.add_constraint` would level it.

## Conflicting constraints

A sketch whose constraints and dimensions contradict each other does not solve, and its message says what cannot hold in the words the user sees, never by ids: a constraint by its type and the entities it is on ("the Equal between two lines", "the Horizontal on a line"), a dimension by its value ("the 2.00 mm distance", "the 45.00° angle"), the first three named and the rest counted ("and 4 more"); fixed entities are summarised as "projected geometry" (or "fixed geometry" when none is projected), never listed.

- A sketch that does not solve (its `error`, the timeline's): every constraint and dimension of the conflict, "conflicting constraints: the Equal between two lines, the 2.00 mm distance and 3 more can't all hold with projected geometry". The ids are the `sketch` query's `conflicts`.
- A `sketch.*` edit refused for a conflict names what blocks the change: "the Equal between two lines can't hold with the fillet". Of the constraints and dimensions of the conflict, those the user had (not fixed geometry, not what the command adds itself, such as a fillet's tangents and radius, not a dimension whose value it changes or what it activates), each is left out in turn; those whose leaving out lets the sketch solve with the least movement of the points that were there are named (up to 24 are tried; more, or none found, and all of them are named). The change is named by the command: the fillet, the chamfer, the trim, the new constraint, the new dimension, the new value, the activated constraints, … With no constraint of the user's in the conflict: "the new dimension can't hold with fixed geometry".
- The application shows the message without it and paints those constraints and dimensions, and the curves and points they are on, in the view while the message shows.
- The sentences above are the agents' text (the detail of the message); a person reads one whole message for each case ("Sketch conflict messages as whole messages" in sketch-geometry.md).

## Inactive constraints and dimensions

A sketch constraint or dimension can be inactive: kept in the sketch and shown, but left out of the solve until it is activated. An import makes the constraints and dimensions of a file's sketch that keep it off the file's geometry inactive instead of leaving every constraint out (core/import/docs/f3d.md, freecad.md); the user sees what was left out and activates or deletes it.

In the definition, an inactive constraint or dimension has `"active": false` and an optional `inactive_reason`, both written only for an inactive one:

```json
{"id": "k7", "type": "coincident", "point": "p3", "entity": "c5",
 "active": false, "inactive_reason": "not met in the imported file"}
```

- The solve leaves inactive constraints out; an inactive driving dimension keeps its parameter and value but drives nothing (its value is not checked against its range). An inactive driven one constrains nothing either way, so it still measures: its reference parameter, and what uses it, never keep a stale value. The spacing dimension of an inactive equal spacing is left out with it. Drawings leave inactive dimensions out.
- Edits keep what an inactive item asks for: Extend and Trim keep an inactive length of the line, and Extend never re-measures an inactive dimension on the end it moves (an imported one keeps the file's value); a point merge (two curve ends made coincident) that makes an inactive constraint the same as an active one keeps the active one.
- `sketch.set_active` sets the flag: `{"cmd": "sketch.set_active", "sketch": "F1", "items": ["k7", "k9"], "active": true}`; `active` false with an optional `reason`. Activating is refused, the sketch left as it was, when the sketch then does not solve (`cannot be activated: the Vertical on a line can't hold with the activated constraints`, then `[conflicts: k3]` on its last line; see [Conflicting constraints](../topics/adding-constraints-and-dimensions-to-a-sketch.md#conflicting-constraints)) or when an activated one is implied by the others (over-constraining, as `sketch.add_constraint` refuses it). One undo step, `Activate in Sketch1` or `Deactivate in Sketch1`. An equal spacing takes its spacing dimension with it either way, and activating the spacing dimension activates its equal spacing, since it applies only with it; deactivating the dimension alone leaves the equal spacing. A copy (`sketch.move` with `copy`) of an inactive constraint is inactive too.
- The `sketch` query: each constraint and dimension with its `active` and `inactive_reason` as in the definition; an inactive driving dimension's `measured` is its value. A spacing dimension the solve does not apply (its equal spacing inactive) has `"active": false` and the equal spacing's `inactive_reason` there, so that it is drawn as it acts. `unmet_inactive` (only when not empty) lists the inactive ones the solved geometry does not meet (1e-4 mm): those whose activation would move it.

The sketch view draws inactive constraints and dimensions in pink, their frames and lines dashed; the tooltip says `Not applied: <reason>`. The context menu of selected inactive ones offers **Activate**, of active ones **Deactivate**; Delete removes them as any other. For UI tests the sketch view logs where each inactive constraint's symbol is (`Constraint k1 glyph at x,y`) when the view or the sketch moves it.

Classes: the model's.
