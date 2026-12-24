# 2D drafting: Sketch Mode's Dimension on the Model tab

The Model tab's **Sketch Mode** (app/COMMANDS.md "2D drafting: Sketch Mode on the Model tab") offers the Design sketch's tools on the drawing's own model space entities: its drawing and modify tools are the drafting commands (`line`, `rectangle`, `circle`, `arc`, `trim`, `offset`, …), its constraints `geometric_constraint` with the kind given as the first step's option, and its Dimension the command **`sketch_dimension`** (Sketch Dimension) on `drafting_command_line`. No sketch object, feature or copy is made: the entities and constraints are the drawing's, saved with it, and any drafting command edits them.

`sketch_dimension` measures what is picked, as the sketch's Dimension:

1. *Select a line, a circle or an arc* (`LINE`, `CIRCLE`, `ARC`, `LWPOLYLINE`): a line or a polyline's straight segment gives its length (`aligned`), a circle its diameter (`diameter`), an arc or a polyline's arc segment its radius (`radius`). Option **Points** (`points`): the distance between two points picked (an end, a middle, a center nearest to each pick).
1. *Click where the dimension goes*: the label's place (`text_at`). After a line, a second line clicked here (a `pick` on a `LINE` or `LWPOLYLINE`) gives the angle between the two (`angular`), placed next.
1. *Value or expression*: a number in the drawing's unit (degrees for an angle) or an expression of the drawing's other dimensional constraints and the design's parameters; Enter keeps the value as drawn. A value the objects cannot take is refused in words and asked again.

```json
{"cmd": "drafting_command_line", "drawing": "D1",
 "input": {"input": "text", "text": "sketch_dimension"}}
{"cmd": "drafting_command_line", "drawing": "D1",
 "input": {"input": "pick", "handle": "2A", "at": [15, 0]}}
{"cmd": "drafting_command_line", "drawing": "D1",
 "input": {"input": "point", "at": [15, 8]}}
{"cmd": "drafting_command_line", "drawing": "D1",
 "input": {"input": "text", "text": "2*6"}}
```

The constraint it adds is a dimensional constraint as Dimensional Constraint's (`dimensional_constraint`, `DCON`), named `d1`, `ang1`, `rad1`, `dia1` as those are, but always **annotational** (`"form": "annotational"` in `drafting_constraints`), the one exception to the dynamic form `DCON` and `drafting_add_constraint` give by default: it is drawn as a dimension of the current dimension style, its label *name=value* (an expression as typed, `d1=2*6`), in the annotational constraints' tile (`constraints-<n>`) that the Model tab, the sheets' model space views (`drafting_add_viewport`, a `model_space` view of `add_drawing_view`), Print and the exported PDF draw, once per view and at the view's scale, with the true value measured in the model space. A model space view never draws the constraints' marks (geometric symbols, dynamic constraints). `drafting_edit_constraint` changes its value, expression, name, form, style or label place; undo, redo, save and open keep it as any constraint.
