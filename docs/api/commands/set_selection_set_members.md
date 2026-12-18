# `set_selection_set_members`

Changes a selection set's members: members replaces them all, then add adds those not in it yet and remove takes those out.

A command of [Selection sets](../topics/selection-sets.md). Run as `{"cmd": "set_selection_set_members", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | yes | The set |
| `add` | array of object |  |  | no | Members to add |
| `members` | array of object |  |  | no | All its members; left out: those it has |
| `remove` | array of object |  |  | no | Members to take out |

## Example

```json
{
  "add": [
    {
      "occurrence": "O1"
    }
  ],
  "cmd": "set_selection_set_members",
  "name": "Favourites"
}
```

```json
{
  "cmd": "set_selection_set_members",
  "name": "Favourites",
  "remove": [
    {
      "body": "F2.b0"
    }
  ]
}
```

## Result

name, members (the count).

Effect: `members` replaces them, then `add` adds those not in it yet and `remove` takes those out (a member removed need not be in the design any more); undo step `Change Selection Set Favourites`; result `name`, `members` (the count)

## In the reference

In the application: the Browser's Selection Sets folder, Create Selection Set in the row and view menus (app/COMMANDS.md "Selection Sets").

## Also described in

- [Selection sets](../topics/selection-sets.md)
