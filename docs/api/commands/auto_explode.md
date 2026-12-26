# `auto_explode`

Auto Explode: steps that move the chosen occurrences (the component's top-level ones by default) out from the assembly's centre, each along a slider or cylindrical joint's axis where one lets it slide, else along the main axis of the line from the centre to it, by its size times factor, the outermost first. Replaces the named view's steps (after them with append), or makes a new view. One undo step.

A command of [Exploded views › Explode view commands and queries](../topics/exploded-views.md#explode-view-commands-and-queries). Run as `{"cmd": "auto_explode", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `append` | boolean |  | `false` | no | After the view's steps instead of in their place |
| `component` | string |  |  | no | A new view's component (uid or name); the root when left out |
| `factor` | number |  | `1` | no | Each part moves by its size (its box's diagonal) times this |
| `name` | string |  |  | no | The view; a new one (this name, or Explode<n>) when there is none of this name |
| `occurrences` | array of string |  |  | no | The occurrences it moves, paths from the component; its top-level ones when left out |

## Example

```json
{
  "cmd": "auto_explode",
  "factor": 1.5
}
```

## Result

name, steps (the count).

`name`, `steps` (the count); undo step `Auto Explode Explode1`; see [Auto Explode](../topics/exploded-views.md#auto-explode)

## In the reference

```json
{"cmd": "add_explode_view", "name": "Apart",
 "steps": [{"occurrences": ["Lid:1"], "distance": 40, "direction": "z"},
           {"occurrences": ["Lid:1"], "angle": 90, "axis": "x"}]}
{"cmd": "edit_explode_view", "name": "Apart", "step": 0, "set": {"distance": "60 mm"}}
{"cmd": "edit_explode_view", "name": "Apart", "move_step": 1, "to": 0}
{"cmd": "auto_explode", "factor": 1.5}
```

- **Edits while a step's geometry is gone:** a step whose direction's or axis' occurrence, or a body it moves, is gone (deleted, or moved out of the view's component) does not stand in the way of the view's other edits: `edit_explode_view` (a new name, the trail lines, another step changed, added, moved or removed) and `auto_explode` with `append` are done, and the step keeps what it had.

## Also described in

- [Exploded views › Explode view commands and queries](../topics/exploded-views.md#explode-view-commands-and-queries)
- [Exploded views › Exploded views in the design file and the application](../topics/exploded-views.md#exploded-views-in-the-design-file-and-the-application)
