# `edit_explode_view`

Changes an explode view: renames it, replaces its steps, adds, changes, removes or moves one, or turns every step's trail lines on or off.

A command of [Exploded views › Explode view commands and queries](../topics/exploded-views.md#explode-view-commands-and-queries). Run as `{"cmd": "edit_explode_view", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | yes | The view |
| `add_step` | object |  |  | no | A step added |
| `at` | integer |  |  | no | Where add_step goes (an index from 0); the end when left out |
| `move_step` | integer |  |  | no | The index of a step moved to to |
| `new_name` | string |  |  | no | Its new name |
| `remove_step` | integer |  |  | no | The index of a step removed |
| `set` | object |  |  | no | What of the step changes (what is left out stays) |
| `step` | integer |  |  | no | The index (from 0) of the step set changes |
| `steps` | array of object |  |  | no | Every step, replacing its own |
| `to` | integer |  |  | no | Where move_step goes |
| `trails` | boolean |  |  | no | Every step's trail lines on or off |

## Example

```json
{
  "cmd": "edit_explode_view",
  "name": "Apart",
  "set": {
    "distance": "60 mm"
  },
  "step": 0
}
```

```json
{
  "cmd": "edit_explode_view",
  "move_step": 1,
  "name": "Apart",
  "to": 0
}
```

## Result

name.

`name`; one undo step `Edit Explode1` (`Rename Explode1` for a rename alone); nothing changed, no undo step. One change of the steps a command: two of `steps`, `step`, `add_step`, `remove_step` and `move_step` together are refused in words, as is an index the view has no step for

## Refusals and errors

- One change of the steps a command: two of `steps`, `step`, `add_step`, `remove_step` and `move_step` together are refused in words, as is an index the view has no step for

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

- [Exploded views › Explode view steps](../topics/exploded-views.md#explode-view-steps)
- [Exploded views › Explode view commands and queries](../topics/exploded-views.md#explode-view-commands-and-queries)
- [Exploded views › Exploded views in the design file and the application](../topics/exploded-views.md#exploded-views-in-the-design-file-and-the-application)
