# The work steps of a sketch

A sketch records which use of a tool made which of its points, curves, constraints, dimensions and texts: sketch mode lists these work steps in the timeline's place, one cell per step (app/COMMANDS.md, "The sketch's work steps in the timeline's place").

- **Recording.** Every `sketch.*` command whose edit makes items records them as one step: its `id` (`s<n>`, one more than the largest in the sketch), its `kind` (the command's name without `sketch.`: `rectangle`, `add_line`, `project`, `fillet`, `add_constraint`, `add_dimension`, `add_text`, `paste`, `import_svg`, …; `intersect` for a `sketch.project` with `section`) and the ids of the items, texts (`t<n>`) among them. The command's answer names it: `"step": "s3"`. A command that makes nothing (a drag, a new value) records none. `sketch.explode_text`'s new curves and points are a step `explode_text`.
- **Changed items.** Items a later command changes stay with the step that made them. A `sketch.trim` or `sketch.extend` is a step of its own all the same, also when it only shortens or lengthens its `curve`: the step names that curve as `changed` (and holds what it made, a piece or a constraint, as its own). A changed curve deleted later leaves the step that changed it too.
- **One go.** `merge_undo` makes the steps recorded after its `depth` one step per sketch, as it makes their undo steps one: what sketch mode's tools and command panels run as several commands (a projected edge chain, a line and the constraints its snaps add, an axis or a body edge made for a pick, a trim dragged across several curves) is one step. It keeps the first one's id; its kind is the first that is not `project`, `axis` or `add_point` (what a tool makes for its inputs), else the first one's. That is for one tool's commands: a whole sketch edit of several tools, which Finish Sketch and Cancel Sketch make one undo step, is merged with `sketch_steps: false` and keeps each tool's step as recorded (a Rectangle, an Offset and a Rectangular Pattern stay three steps when the sketch is edited again). Steps already merged in a saved design stay merged.
- **Deletes, undo and redo.** Deleted items leave their step, and a step left with none goes. The steps are part of the sketch's definition, so undo and redo bring them back with the items.
- **Not geometry.** Two definitions that differ only in their steps are equal, and the steps are no part of the definition's fingerprint: a merge of steps evaluates nothing again.
- **Without steps.** A design saved before the steps were recorded, an import (`.f3d`, FreeCAD, `.ipt`, …), and a sketch added whole with `add_feature`, have none; an `.svg` or `.dxf` inserted with `sketch.import_svg` or `sketch.import_dxf` is one step. The `sketch` query lists each point, curve, constraint and dimension no step holds as a step of its own, without `id` and `kind` (a text no step holds is not listed). Nothing is migrated: such a sketch's later edits record their own steps beside its items.
- **Stored.** The sketch's definition has them as `steps`: `[{"id": 2, "kind": "rectangle", "entities": ["c1", "p5", …], "constraints": ["k1", …]}]` (`constraints` holds its constraints and dimensions; `texts` its texts; `changed` the points and curves it changed that are another step's); left out when there are none.

The `sketch` query's `steps` lists them in the order they were made: each recorded step where its first item comes in [the order](../topics/the-order-of-a-sketchs-items.md), after every recorded step made before it (a step that made no point, curve, constraint or dimension, a text's or a trim that only shortened a curve, comes before the next recorded step, or last), each item no step holds where it comes. Each has its `items` (made or changed) in that order, then its texts; a step that changed curves also `changed`:

```json
"steps": [
  {"id": "s1", "kind": "project", "items": ["p1", "p2", "c3", "p4", "c5"]},
  {"id": "s2", "kind": "rectangle", "items": ["c6", "p10", "p11", "k1", "…"]},
  {"id": "s3", "kind": "trim", "items": ["c3"], "changed": ["c3"]},
  {"id": "s4", "kind": "add_text", "items": ["t20"]},
  {"items": ["p21"]}
]
```
