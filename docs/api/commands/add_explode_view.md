# `add_explode_view`

Adds an explode view of an assembly component: steps that move occurrences apart along directions and/or turn them about axes, each after the earlier ones, with trail lines back to where they were. A view state: changes no placement, joint or timeline; one undo step that recomputes nothing.

A command of [Exploded views](../topics/exploded-views.md). Run as `{"cmd": "add_explode_view", …}`.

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

Effect: undo step `Add Explode1`; result `name`; refused: a name another view has, a component that places no components, a path not from the component, a value that is not a length or an angle

## Refusals and errors

- undo step `Add Explode1`; result `name`; refused: a name another view has, a component that places no components, a path not from the component, a value that is not a length or an angle
