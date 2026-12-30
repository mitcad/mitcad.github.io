# `drafting_command_line`

Gives the design's drafting command line one input, as a person types it in a drawing: input text starts a command by its id, name or alias (line, l) or answers the running command's prompt (a point 10,5 or @20<45, a distance, an option's name, U to take back the last value); point, option, enter, cancel (Esc), back and repeat give the rest. A command typed now starts in the drawing's model space, or with sheet in that sheet's paper space, or with sheet and view in the model space through that model space viewport; a running one goes on in its own. Typed coordinates are read in the place's current UCS (ucs command); * before them gives world coordinates. Each command that changes the drawing is one undo step when it ends.

A command of [2D drafting: Dimension on the Model tab](../topics/2d-drafting-dimension-on-the-model-tab.md). Run as `{"cmd": "drafting_command_line", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing, by id (D1) or name |
| `input` | object |  |  | yes | One input: {input: text, text} typed text; {input: point, at: [x, y]} a clicked point in the space's unit; {input: pick, handle, at} an entity picked at a point (a modify command's object); {input: selection, handles}; {input: option, id}; {input: enter}; {input: cancel}; {input: back}; {input: repeat} |
| `base` | string |  |  | no | The design's folder, from which External References and Attach External Reference read drawing files. File IO: MCP refuses it; leave it out |
| `clipboard` | object |  |  | no | A clip for PasteClip, given before the input: what drafting_copy or a copy in another design gave |
| `sheet` | integer |  |  | no | A sheet (from 0): a command typed now starts in its paper space; left out, in the drawing's model space |
| `shown` | array of array of number |  |  | no | What the view shows of the space, two opposite corners: the window View's Save saves |
| `unsaved` | array of string |  |  | no | Drawing files open in the app with changes not saved, which Edit Reference refuses; the app gives them |
| `view` | integer |  |  | no | A model space viewport of the sheet, by its view's id: a command typed now runs in the model space through it, in its UCS |

## Example

```json
{
  "cmd": "drafting_command_line",
  "drawing": "D1",
  "input": {
    "input": "text",
    "text": "line"
  }
}
```

```json
{
  "cmd": "drafting_command_line",
  "drawing": "D1",
  "input": {
    "input": "text",
    "text": "@40,0"
  }
}
```

```json
{
  "cmd": "drafting_command_line",
  "drawing": "D1",
  "input": {
    "at": [
      20,
      15
    ],
    "input": "point"
  },
  "sheet": 0
}
```

## Result

command (the running one), prompt (ask, prompt, options, default, base), message (why an input was refused), ended ("finished" or "cancelled"), report (what a measure or List reports: rows of key, name, shown value and value), clipboard (the clip a copy that ended gave, for drafting_paste), drawing, undo (the label of the step a command that ended made), history (the lines this input added to the command history: the prompt with its answer, what the line said), undo_request (what U, Undo or Redo typed asks: {action: undo, steps} or {action: redo}; run undo that many times, or redo).

## Refusals and errors

- A value the objects cannot take is refused in words and asked again.
- Result: command (the running one), prompt (ask, prompt, options, default, base), message (why an input was refused), ended ("finished" or "cancelled"), report (what a measure or List reports: rows of key, name, shown value and value), clipboard (the clip a copy that ended gave, for drafting_paste), drawing, undo (the label of the step a command that ended made), history (the lines this input added to the command history: the prompt with its answer, what the line said), undo_request (what U, Undo or Redo typed asks: {action: undo, steps} or {action: redo}; run undo that many times, or redo).

## In the reference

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

## Also described in

- [2D drafting › The command line as a JSON command › `drafting_command_line`](../topics/2d-drafting.md#drafting_command_line)
- [2D drafting › Texts, multileaders, tables and text styles](../topics/2d-drafting.md#texts-multileaders-tables-and-text-styles)
- [2D drafting › Measure, inquiry and the clipboard](../topics/2d-drafting.md#measure-inquiry-and-the-clipboard)
- [2D drafting › Dynamic blocks and external references › `drafting_set_visibility_state`](../topics/2d-drafting.md#drafting_set_visibility_state)
- [2D drafting › Dynamic block values › `drafting_set_dynamic_value`](../topics/2d-drafting.md#drafting_set_dynamic_value)
- [2D drafting › Command line history, Undo and variables](../topics/2d-drafting.md#command-line-history-undo-and-variables)
- [2D drafting › Layer delete, merge and states › `drafting_all_layers`](../topics/2d-drafting.md#drafting_all_layers)
- [2D drafting › Drafting regions › `drafting_region_boolean`](../topics/2d-drafting.md#drafting_region_boolean)
- [2D drafting › Edit Spline › `drafting_edit_spline`](../topics/2d-drafting.md#drafting_edit_spline)
- [2D drafting › Edit Polyline › `drafting_edit_polyline`](../topics/2d-drafting.md#drafting_edit_polyline)
- [2D drafting › References clipped, opened and edited › `drafting_close_xref_edit`](../topics/2d-drafting.md#drafting_close_xref_edit)
- [2D drafting › Drafting named views › `drafting_named_views`](../topics/2d-drafting.md#drafting_named_views)
- [2D drafting: a dimension by clicking the line](../topics/2d-drafting-a-dimension-by-clicking-the-line.md)
- [2D drafting: a block from a list or a file](../topics/2d-drafting-a-block-from-a-list-or-a-file.md)
- [2D drafting: Quick Select and Image Adjust](../topics/2d-drafting-quick-select-and-image-adjust.md)
