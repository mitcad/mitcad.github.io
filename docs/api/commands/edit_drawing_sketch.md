# `edit_drawing_sketch`

Edits a sketch under a drawing view: the edits in order, then the sketch solved in true size. One undo step, refused as a whole when the sketch no longer solves or a new constraint contradicts or repeats the others. Points are sheet points in millimetres, or a sketch point's id (p3).

A command of [Drawing sketches](../topics/drawing-sketches.md). Run as `{"cmd": "edit_drawing_sketch", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing by uid or name |
| `sketch` | integer |  |  | yes | The sketch's number in the view (the add_drawing_sketch result's sketch) |
| `view` | integer |  |  | yes | The view's number on the drawing |
| `edits` | array of object |  |  | no | The edits, each an object with its op: line {points, construction}, circle {center, through}, arc {center, start, end}, rectangle {corners}, project {at or pick}, constraint {constraint}, dimension {dimension, value, driven, text}, set_value {dimension, value}, move {point, to}, delete {items or at}, pen {curves or at, width, pattern}, hide {curves or at, hidden}, construction {curves or at, construction}, constrain {kind, at}, dimension_at {at, value, text}, hatch {at, angle, spacing} |
| `name` | string |  |  | no | A new name for the sketch |
| `shown` | boolean |  |  | no | Draw the sketch on the sheet, or not (its eye) |

## Example

```json
{
  "cmd": "edit_drawing_sketch",
  "drawing": "Drawing1",
  "edits": [
    {
      "op": "line",
      "points": [
        [
          40,
          50
        ],
        [
          60,
          50
        ]
      ]
    },
    {
      "at": [
        [
          50,
          50
        ]
      ],
      "op": "dimension_at",
      "value": "10 mm"
    }
  ],
  "sketch": 1,
  "view": 1
}
```

```json
{
  "cmd": "edit_drawing_sketch",
  "drawing": "Drawing1",
  "shown": false,
  "sketch": 1,
  "view": 1
}
```

## Result

what was made and removed, the freedom left and warnings (a projected line whose edge the view no longer shows).

## Refusals and errors

- `edit_drawing_sketch` applies `edits` in order, solves the sketch and is one undo step; it is refused as a whole, in words, when the sketch no longer solves, when a new constraint contradicts the others or when it only repeats what they already hold.
- This is not the view's Hidden Edges and not construction; projected curves are refused;
- `hide` on a projected curve stays refused: the curve is the view's own edge, which the view draws and its annotations depend on.
- Any other is refused in words, and so is an edit that would leave something else in the sketch.
- One undo step, refused as a whole when the sketch no longer solves or a new constraint contradicts or repeats the others.

## In the reference

A view can hold parametric sketches of its own (`"sketches"` of the view in the file, each `{"id", "name", "turn", "off", "entities", "constraints", "dimensions", "links", "pens", "hidden", "hatches"}`). A drawing sketch keeps the sketch solver's curves, constraints and dimensions in **true size**: a 10 mm line is 10 in the sketch at every view scale, and the view's map (scale, position, the view's turn) is applied once when it is drawn. Line widths and hatch spacing are paper millimetres. Nothing of a drawing sketch drives the design.

```json
{"cmd": "add_drawing_sketch", "drawing": "Drawing1", "view": 1, "project": true}
{"cmd": "edit_drawing_sketch", "drawing": "Drawing1", "view": 1, "sketch": 1, "edits": [{"op": "line", "points": [[40, 50], [60, 50]]}, {"op": "dimension_at", "at": [[50, 50]], "value": "10 mm"}]}
{"cmd": "delete_drawing_sketch", "drawing": "Drawing1", "view": 1, "sketch": 1}
{"query": "drawing_sketch", "drawing": "Drawing1", "view": 1, "sketch": 1}
```

- `add_drawing_sketch` adds an empty sketch (`name` optional, `Sketch1`, `Sketch2`, … by default) and answers its `sketch` id. With `"project": true` the lines, circles and arcs the view draws are projected into it as linked reference curves (at most 400).
- `edit_drawing_sketch` applies `edits` in order, solves the sketch and is one undo step; it is refused as a whole, in words, when the sketch no longer solves, when a new constraint contradicts the others or when it only repeats what they already hold. `name` renames, `shown` hides or shows the whole sketch on the sheet (its eye).
- `delete_drawing_sketch` removes it.

Points of the edits are sheet points (mm) where they are clicked, or a point of the sketch by its id (`"p3"`). The edits (`"op"`):

- `line {points, construction}`, `circle {center, through}`, `arc {center, start, end}` (counter-clockwise), `rectangle {corners}` (four lines held horizontal and vertical);
- `project {at | pick}`: the view's edge a click at `at` picks (or a `pick` as the view's annotations take it) as a linked reference curve: fixed, never moved by hand, and refreshed from its edge each time the sketch is edited or drawn, so it follows view moves, turns and design updates. An edge the view no longer sees leaves the curve where it was and the query's `warnings` say so;
- `constraint {constraint}` and `dimension {dimension, value, driven, text}` in the sketch solver's own form; `constrain {kind, at}` (a kind of `coincident`, `horizontal`, `vertical`, `parallel`, `perpendicular`, `collinear`, `tangent`, `equal`, `concentric`) and `dimension_at {at, value, text}` (one line its length, a circle its diameter, an arc its radius, two points or a point and a line their distance, two lines their distance when parallel, else their angle) on what the clicks pick;
- `set_value {dimension, value}`: a driving value, a number (mm, or degrees for an angle) or text evaluated with the design's parameters and units (`"0.5 in"`, `"width / 2"`);
- `move {point, to}`: a point dragged, the sketch solved from there;
- `delete {items | at}`: items by id (`"p1"`, `"c2"`, a constraint's id, `"h1"` for a hatch) or what a click at `at` picks: the nearest point within 2 mm on the paper, else the nearest curve within 3 mm, else the hatch whose hatched area the click lies in (not in a hole of it; of several, the one added last). What depends on them goes with them;
- `pen {curves | at, width, pattern}`: Line Weight (`thin`, `thick`, `extra_thick`) and Line Type (`continuous`, `dashed`, `chain`, `phantom`, `dotted`, `dash_dotted`), each only where given. On a sketch curve the sketch keeps it; on a projected curve it is the view's own style of that edge, so it stays local to the view;
- `hide {curves | at, hidden}`: a sketch curve left out of the sheet while it stays a reference for constraints and a boundary of hatches (without `hidden` it toggles). This is not the view's Hidden Edges and not construction; projected curves are refused;
- `construction {curves | at, construction}`: construction curves are not drawn and bound no hatch;
- `hatch {at, angle, spacing}`: Hatch Fill of the closed area around a sheet point, as the drawing's Hatch draws it, bounded by the view's edges, what is drawn on the sheet and the sketch's own curves (hidden ones too), holes included; recomputed whenever the sketch changes.

The `drawing_sketch` query answers its curves (`"id"`, the sheet geometry, `"width"`, `"pattern"`, `"construction"`, `"reference"`, `"hidden"`; projected curves are the `"reference"` ones), points, constraints, dimensions (`"value"`, `"driven"`, `"measured"`), hatches, the view's `map`, the degrees of freedom left (`dof`) and `warnings`. The view's row in `drawing` and the Drawings panel rows list its sketches.

The sheet draws each shown sketch as a group `view-sketch` (id `V<view>S<sketch>`), so the print, PDF, SVG, DXF and DWG exports carry it; the DXF line types `DOT` and `DASHDOT` and the matching layers are added for the Dotted and Dash Dot patterns.

The application: app/COMMANDS.md.

### Editing overlays of a drawing sketch

The `drawing_sketch` query also answers what an open sketch's editing overlays draw, in sheet millimetres. Everything is mapped through the view's map and the sketch's turn point by point, so it lies right at every view scale and turn:

- `marks`, in the same form as the `constraints` of `drafting_view` (2D drafting): `symbols` (each active constraint's `kind` as the sketch names it, beside each item it holds: a point, a line's or an arc's middle, a circle's rim at 45°; a coincidence at its point only; `state` `redundant` or `conflicting`), `dynamic` (each active dimension: `constraint` and `name` its id, `kind`, `expression` the driving value as written or what a driven one measures, `text` its label, `driven`, `text_at` where its value was placed, and `shape`: `linear {a, b, angle}` for lengths and distances, `angular {center, start, sweep, reach}` for angles, arc lengths and arc angles, `round {center, radius, diameter}` for radii and diameters; other kinds are not drawn), `fully_constrained` (the outlines of the sketch's own fully constrained curves, flat `x0, y0, x1, y1, …`), `fully`, `groups` and `unmet` (1 when the sketch does not solve, with no marks).
- `free`: the ids of the sketch's own curves (projected ones aside) that its constraints and dimensions do not yet hold in place.

A label shows the measured value (up to three decimals, an angle in degrees with `°`); a driven one is in brackets, and a driving value written with names also shows what it gives (`width / 2 = 20`).

```json
{"query": "drawing_sketch", "drawing": "Drawing1", "view": 1, "sketch": 1}
→ {…, "marks": {"symbols": [{"constraint": "k1", "kind": "horizontal", "entity": "c3", "at": [150, 200]}],
               "dynamic": [{"constraint": "k2", "kind": "length", "name": "k2", "expression": "10 mm",
                            "text": "10", "driven": false,
                            "shape": {"type": "linear", "a": [140, 200], "b": [160, 200], "angle": 0}}],
               "fully": 0, "groups": 1, "unmet": 0, …},
      "free": ["c3", "c6"], …}
```

The edits the overlays send are the ones above: a dragged point is `move {point, to}`, a value edited in place is `set_value {dimension, value}`, and a picked mark deleted is `delete {items}`. `hide` on a projected curve stays refused: the curve is the view's own edge, which the view draws and its annotations depend on.

The application: app/COMMANDS.md.

### The design sketch's commands on a drawing sketch

A drawing sketch keeps the design sketch's own entities, constraints and dimensions, so the design sketch's `sketch.*` commands edit it too: a command names it with `"drawing_sketch": {"drawing", "view", "sketch"}` in place of `"sketch"`, and its points are the sketch's own coordinates (true size, in mm; the `drawing_sketch` query's `map` puts them on the sheet). Each command that changes the sketch is one undo step, named as the design sketch names it with the view and the drawing after it (`Add Line to Sketch1 in view 1 of Drawing1`). Nothing of the design changes: the sketch's driving values stay as written in the sketch, and no parameter is added to the design. Projected curves stay fixed reference curves, linked to the view's edges.

```json
{"cmd": "sketch.add_line", "drawing_sketch": {"drawing": "Drawing1", "view": 1, "sketch": 1},
 "start": [5, 5], "end": [15, 6]}
{"cmd": "sketch.add_dimension", "drawing_sketch": {"drawing": "Drawing1", "view": 1, "sketch": 1},
 "dimension": {"type": "length", "line": "c3"}, "value": "10 mm"}
{"query": "drawing_sketch", "drawing": "Drawing1", "view": 1, "sketch": 1, "form": "sketch"}
```

- The commands taken are those whose results a drawing sketch keeps (points, lines, circles and arcs with their constraints and dimensions): `add_point`, `add_line`, `rectangle`, `circle`, `arc`, `polygon`, `slot`, `add_constraint` (with `check` too), `add_dimension`, `set_dimension`, `set_driven`, `set_signed`, `set_diameter`, `set_dimension_text`, `set_active`, `remove`, `set_construction`, `set_fixed`, `drag`, `move`, `trim`, `extend`, `break`, `fillet`, `chamfer`, `extend_to_meet` and `separate_point`, each with the same fields as on a design sketch. Any other is refused in words, and so is an edit that would leave something else in the sketch. The JSON Schemas of these commands (`model_reference {"command": "sketch.add_line"}`) list `drawing_sketch` beside `sketch`: one of the two is given.
- The answer is the design sketch's, with `drawing_sketch` in place of `sketch` and the degrees of freedom left (`dof`).
- The `drawing_sketch` query with `"form": "sketch"` answers the sketch in the `sketch` query's form (its entities with their solved geometry, constraints, dimensions with their expressions and what they measure, the solve's status and notices), with `drawing_sketch`, the view's `map`, the sketch's own `frame` (the XY plane) and the `projected` curves. A drawing sketch has no regions and no profiles.
