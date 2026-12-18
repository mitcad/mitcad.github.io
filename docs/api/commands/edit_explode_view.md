# `edit_explode_view`

Changes an explode view: renames it, replaces its steps, adds, changes, removes or moves one, or turns every step's trail lines on or off.

A command of [Exploded views](../topics/exploded-views.md). Run as `{"cmd": "edit_explode_view", …}`.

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

Effect: one undo step `Edit Explode1` (`Rename Explode1` for a rename alone); nothing changed, no undo step; result `name`

## Refusals and errors

- One change of the steps a command: two of `steps`, `step`, `add_step`, `remove_step` and `move_step` together are refused in words, as is an index the view has no step for

## In the reference

In the application: Explode (the Assemble group) and the Browser's Exploded Views folder (app/COMMANDS.md "Exploded views").

## Also described in

- [Exploded views](../topics/exploded-views.md)
