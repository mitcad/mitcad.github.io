# `add_constraint_set`

Adds a constraint set: rows that hold occurrences against each other.

A command of [Assembly constraints › Constraint set commands and queries](../topics/assembly-constraints.md#constraint-set-commands-and-queries). Run as `{"cmd": "add_constraint_set", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `rows` | array of object |  |  | yes |  |
| `component` | string |  |  | no | The component (uid or name) it goes into; the active component when left out |
| `name` | string |  |  | no | Its name |

## Example

```json
{
  "cmd": "add_constraint_set",
  "rows": [
    {
      "a": {
        "geometry": "xy",
        "occurrence": "Bracket:1"
      },
      "b": {
        "geometry": "xy"
      },
      "offset": 5,
      "type": "align"
    }
  ]
}
```

## Result

uid, name, parameters, state, solved.

`uid`, `name`, `parameters`, `state`, `solved`; a new warning of the set (a row a later feature moves off) with the result
