# `add_explode_view`

Adds an explode view of an assembly component: steps that move occurrences apart along directions and/or turn them about axes, each after the earlier ones, with trail lines back to where they were. A view state: changes no placement, joint or timeline; one undo step that recomputes nothing.

A command of [Exploded views › Explode view commands and queries](../topics/exploded-views.md#explode-view-commands-and-queries). Run as `{"cmd": "add_explode_view", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `component` | string |  |  | no | The assembly component (uid or name); the root when left out |
| `name` | string |  |  | no | Its name, unique; default Explode<n> |
| `steps` | array of object |  | `[]` | no | Its steps in order |

## Example

```json
{
  "cmd": "add_explode_view",
  "name": "Apart",
  "steps": [
    {
      "direction": "z",
      "distance": 40,
      "occurrences": [
        "Lid:1"
      ]
    },
    {
      "angle": 90,
      "axis": "x",
      "occurrences": [
        "Lid:1"
      ]
    }
  ]
}
```

## Result

name.

`name`; undo step `Add Explode1`; refused: a name another view has, a component that places no components, a path not from the component, a value that is not a length or an angle

## Refusals and errors

- `name`; undo step `Add Explode1`; refused: a name another view has, a component that places no components, a path not from the component, a value that is not a length or an angle

## In the reference

```json
{"cmd": "add_explode_view", "name": "Apart",
 "steps": [{"occurrences": ["Lid:1"], "distance": 40, "direction": "z"},
           {"occurrences": ["Lid:1"], "angle": 90, "axis": "x"}]}
{"cmd": "edit_explode_view", "name": "Apart", "step": 0, "set": {"distance": "60 mm"}}
{"cmd": "edit_explode_view", "name": "Apart", "move_step": 1, "to": 0}
{"cmd": "auto_explode", "factor": 1.5}
```

## Also described in

- [Exploded views › Explode view commands and queries](../topics/exploded-views.md#explode-view-commands-and-queries)
