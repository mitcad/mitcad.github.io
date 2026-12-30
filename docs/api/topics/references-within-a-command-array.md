# References within a command array

MCP's `model_command` runs an array of commands in order as one undo step ("Command arrays"). A later entry uses what an earlier one made without predicting its ids:

- An entry names its result with `"as": "<name>"`: a letter or `_`, then letters, digits, `_` or `-`, at most 64 characters, each name once in an array. The name is no field of the command: it is left out before the command runs. A single command may have one too; it changes nothing.
- A later entry takes a value of that result with `{"ref": "<name>.<path>"}` wherever it takes a value: an id (a sketch's `"sketch"`, a curve, a feature's `uid`), a point input, an item of a list. The path is the result's keys and list indexes joined by dots: `sk.uid`, `l1.made.0` (the line), `rect.entities.4`, `body.uid`. The value takes the reference's place as it is (a text, a number, a list or an object).
- **Inside a text.** A `ref` text with `<name.path>` in it gives the text with each of them replaced by its value, which has to be a text or a number: `{"ref": "<a.part>:mount(end_b)"}` is `F7:mount(end_b)` when entry `a` placed the derived part `F7`. Several may stand in one text. Only a `ref` is read so: a `<` in any other text of a command is just that.
- **Points at the inputs.** A drawing command's result has `inputs`, the point at each point input as written ([Sketch commands](../topics/sketch-commands.md)); a first key the result lacks is looked up there, so `l1.end` is `l1.inputs.end`, and `outline.points.0` is a spline's first point. They are the ends as the caller wrote them, whatever the stored orientation: arcs are stored counter-clockwise, so a clockwise arc's definition (`start`, `end`) and the `sketch` query's `geometry` run from the `end` written to the `start` written, but `a1.start` is still the point at the `start` written and `a1.end` the point at the `end` written. A centre-mode arc's `end` is a direction (a position only), and its `inputs.end` is the end point the arc made on that side, so `a1.end` is the arc's end in every mode and either turning direction. An open spline's `start` and `end` are the points at the curve's own two ends: `outline.start` and `outline.end` join a following curve to them, for a spline through fit points and for one by control points with a `degree` alike (its first and last control points, where the curve ends; the inner ones are not on it). A closed spline has no ends and records neither, so `outline.end` is refused as a path the result lacks. An input where the command makes no point of its own (an arc's `through`) is `null`.

What is checked:

- **Before any entry runs** (for each name in a reference inside a text too): a reference that is not `{"ref": "<name>.<path>"}` alone with a path, a malformed name or one given twice, a reference to a name no entry has, to its own entry or to a later one, and a reference as `cmd`. The array is refused with nothing run: `applied` false, `entry` the entry, `undone` 0, the error naming the reference (`commands[5]: {"ref": "a1.end"}: “a1” is entry 6, which runs after this one: …`). A print import takes no references: it reads its sources before the array runs.
- **Right before its entry:** a path the result lacks (the error lists the keys it has and its `inputs`), `null`, and a value of the wrong kind: not a point (`"p<n>"` or `[x, y]`) in a drawing command's point input, not a text in a sketch command's `sketch`. The entry is refused, and as for any refused entry the entries before it are undone and nothing of the array stays (`applied` false, `entry`, `undone`). The command a reference makes is checked again as MCP checks every command, so a reference cannot make one that MCP refuses (a file read).
- Elsewhere the command checks the value as it checks any: a curve id where a constraint takes a point is refused by the constraint.

**Refused and failed entries.** A refused entry (a reference, a field, a sketch that would no longer solve) undoes the whole array. An entry whose added or edited feature fails is applied: the array stops after it (`stopped_at`), and the entries before it and the failed feature stay in the timeline (edit it, or undo); `results` has the result of each entry that ran, `ran` how many. Entries without `as` and references run as they are, and ids written out (`"F1"`, `"p3"`) are taken as they are.

**When one array is enough, and when a query is needed.** One array holds a sketch, its curves joined by references, the constraints and dimensions on them (by `made`, `entities` and `inputs`) and features whose references are made in the array or picked by geometry: a profile by a point inside it (`{"sketch": {"ref": "sk.uid"}, "point": [u, v]}`), a fillet's edges by a filter. A query is still needed for topology the array cannot name ahead: the faces and edges of a body built in it (their names come from the modelling history; query `faces` or `edges`, or pick them by a filter), a profile no point picks alone, and to check the result. Region keys and edge names from an earlier run are no plan for a design made the first time: they hold only where the same steps made the same geometry.

A plate w × h (60 × 40) with its bottom left corner at the origin, a top side that sags 10 mm inwards (a clockwise arc of radius 50), fully constrained, extruded by t, in one array; changing w or h afterwards moves the corners they drive ([Point coordinates as expressions](../topics/point-coordinates-as-expressions.md)):

```json
[{"cmd": "add_parameter", "name": "w", "value": 60},
 {"cmd": "add_parameter", "name": "h", "value": 40},
 {"cmd": "add_parameter", "name": "t", "value": 5},
 {"cmd": "sketch.create", "as": "sk"},
 {"cmd": "sketch.add_line", "sketch": {"ref": "sk.uid"}, "as": "l1",
  "start": ["0", "0"], "end": ["w", 0]},
 {"cmd": "sketch.add_line", "sketch": {"ref": "sk.uid"}, "as": "l2",
  "start": {"ref": "l1.end"}, "end": ["w", "h"]},
 {"cmd": "sketch.arc", "sketch": {"ref": "sk.uid"}, "as": "a1", "mode": "three_point",
  "start": {"ref": "l2.end"}, "through": [30, 30], "end": [0, "h"]},
 {"cmd": "sketch.add_line", "sketch": {"ref": "sk.uid"}, "as": "l3",
  "start": {"ref": "a1.end"}, "end": {"ref": "l1.start"}},
 {"cmd": "sketch.add_constraint", "sketch": {"ref": "sk.uid"},
  "constraint": {"type": "horizontal", "line": {"ref": "l1.made.0"}}},
 {"cmd": "sketch.add_constraint", "sketch": {"ref": "sk.uid"},
  "constraint": {"type": "vertical", "line": {"ref": "l3.made.0"}}},
 {"cmd": "sketch.add_dimension", "sketch": {"ref": "sk.uid"},
  "dimension": {"type": "radius", "curve": {"ref": "a1.made.0"}}},
 {"cmd": "add_feature", "as": "body",
  "def": {"type": "extrude", "profiles": [{"sketch": {"ref": "sk.uid"}, "point": [30, 10]}],
          "extent": {"type": "distance", "distance": "t"}, "operation": "new_body"}}]
```

The arc's `end` is written before `l3` exists, so `l3` starts at `{"ref": "a1.end"}`, the point at (0, h), although the arc is stored from there to (w, h); `l3` closes the outline on `{"ref": "l1.start"}`. The dimension's result has `"status": {"dof": 0, …}`.
