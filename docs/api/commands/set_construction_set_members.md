# `set_construction_set_members`

Adds items to a construction set (each leaves the set it was in) and takes others out of it; the items stay in the design.

A command of [Construction sets](../topics/construction-sets.md). Run as `{"cmd": "set_construction_set_members", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | yes | The set |
| `add` | array of object |  |  | no | Items to add |
| `remove` | array of object |  |  | no | Items to take out |

## Example

```json
{
  "add": [
    {
      "feature": "F3"
    }
  ],
  "cmd": "set_construction_set_members",
  "name": "Guides"
}
```

```json
{
  "cmd": "set_construction_set_members",
  "name": "Guides",
  "remove": [
    {
      "body": "F7.b0"
    }
  ]
}
```

## Result

name, members (the count).

Effect: `add` puts items into the set (each out of the set it was in), `remove` takes items out (a member removed need not be in the design any more); refused: a feature that is not a sketch or construction geometry (`Extrude1 is not a sketch or construction geometry`), an item of another component (`Sketch3 is not in Rail`); undo step `Change Construction Set Guides`; result `name`, `members` (the count)

## Refusals and errors

- `add` puts items into the set (each out of the set it was in), `remove` takes items out (a member removed need not be in the design any more); refused: a feature that is not a sketch or construction geometry (`Extrude1 is not a sketch or construction geometry`), an item of another component (`Sketch3 is not in Rail`); undo step `Change Construction Set Guides`; result `name`, `members` (the count)

## In the reference

In the application: the sets' rows before each component's Bodies folder in the Browser, New Construction Set on a component's row and in the Surface tab's Construct group with Deactivate Construction Set (app/COMMANDS.md "Construction Sets").

## Also described in

- [Construction sets](../topics/construction-sets.md)
