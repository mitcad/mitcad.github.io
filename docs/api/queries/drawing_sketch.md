# `drawing_sketch`

Tells what a sketch under a drawing view holds: its curves on the sheet with their line weights and types, points, constraints, dimensions with their true-size values, hatches, the view's scale, the freedom left and projected lines whose edges are gone.

A query of [Drawing sketches › The design sketch's commands on a drawing sketch](../topics/drawing-sketches.md#the-design-sketchs-commands-on-a-drawing-sketch). Asked as `{"query": "drawing_sketch", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "drawing": "Drawing1",
  "query": "drawing_sketch",
  "sketch": 1,
  "view": 1
}
```

```json
{
  "drawing": "Drawing1",
  "form": "sketch",
  "query": "drawing_sketch",
  "sketch": 1,
  "view": 1
}
```

## Refusals and errors

- Any other is refused in words, and so is an edit that would leave something else in the sketch.
- An offset's curves are kept as plain curves, not linked to their source: `offset` takes `"constrained": false` and is refused without it.

## In the reference

A drawing sketch keeps the design sketch's own entities, constraints and dimensions, so the design sketch's `sketch.*` commands edit it too: a command names it with `"drawing_sketch": {"drawing", "view", "sketch"}` in place of `"sketch"`, and its points are the sketch's own coordinates (true size, in mm; the `drawing_sketch` query's `map` puts them on the sheet). Each command that changes the sketch is one undo step, named as the design sketch names it with the view and the drawing after it (`Add Line to Sketch1 in view 1 of Drawing1`). Nothing of the design changes: the sketch's driving values stay as written in the sketch, and no parameter is added to the design. Projected curves stay fixed reference curves, linked to the view's edges.

```json
{"cmd": "sketch.add_line", "drawing_sketch": {"drawing": "Drawing1", "view": 1, "sketch": 1},
 "start": [5, 5], "end": [15, 6]}
{"cmd": "sketch.add_dimension", "drawing_sketch": {"drawing": "Drawing1", "view": 1, "sketch": 1},
 "dimension": {"type": "length", "line": "c3"}, "value": "10 mm"}
{"query": "drawing_sketch", "drawing": "Drawing1", "view": 1, "sketch": 1, "form": "sketch"}
```

- The commands taken are those whose results a drawing sketch keeps (points, lines, circles and arcs with their constraints and dimensions): `add_point`, `add_line`, `rectangle`, `circle`, `arc`, `polygon`, `slot`, `add_constraint` (with `check` too), `add_dimension`, `set_dimension`, `set_driven`, `set_signed`, `set_diameter`, `set_dimension_text`, `set_active`, `remove`, `set_construction`, `set_fixed`, `drag`, `move`, `scale`, `offset`, `mirror`, `trim`, `extend`, `break`, `fillet`, `chamfer`, `extend_to_meet`, `separate_point`, `add_equal_spacing`, `edit_equal_spacing`, `auto_constrain` and the outline repairs `join_open_ends`, `close_with_line`, `remove_duplicates`, `merge_regions`, `fit_lines_and_arcs`, `check` and `clean_up`, each with the same fields as on a design sketch. Any other is refused in words, and so is an edit that would leave something else in the sketch. The JSON Schemas of these commands (`model_reference {"command": "sketch.add_line"}`) list `drawing_sketch` beside `sketch`: one of the two is given.
- A repair's `place`s are in the sketch's own coordinates, `[x, y, 0]`.
- An offset's curves are kept as plain curves, not linked to their source: `offset` takes `"constrained": false` and is refused without it.
- A value a command writes by another value of the same sketch (the later corners of one `chamfer` follow the first one's) is stored as what that value says, since a drawing sketch's values have no names.
- The answer is the design sketch's, with `drawing_sketch` in place of `sketch` and the degrees of freedom left (`dof`).
- The `drawing_sketch` query with `"form": "sketch"` answers the sketch in the `sketch` query's form (its entities with their solved geometry, constraints, dimensions with their expressions and what they measure, the solve's status and notices), with `drawing_sketch`, the view's `map`, the sketch's own `frame` (the XY plane) and the `projected` curves. A drawing sketch has no regions and no profiles.

## Also described in

- [Drawing sketches](../topics/drawing-sketches.md)
- [Drawing sketches › Editing overlays of a drawing sketch](../topics/drawing-sketches.md#editing-overlays-of-a-drawing-sketch)
