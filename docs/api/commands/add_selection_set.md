# `add_selection_set`

Adds a named selection set: links to bodies, components and features (sketches, construction geometry, joints) that leave them where they are. Changes no geometry, timeline or bill of materials. A name another set has is refused.

A command of [Selection sets](../topics/selection-sets.md). Run as `{"cmd": "add_selection_set", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `members` | array of object |  |  | no | Its members, each once |
| `name` | string |  |  | no | Its name; the next free SelectionSet<n> when left out |

## Example

```json
{
  "cmd": "add_selection_set",
  "members": [
    {
      "body": "F2.b0"
    },
    {
      "feature": "F1"
    }
  ],
  "name": "Favourites"
}
```

## Result

name, members (the count).

Effect: undo step `Add Selection Set Favourites`; refused when another set has the name; result `name`, `members` (the count)

## Refusals and errors

- undo step `Add Selection Set Favourites`; refused when another set has the name; result `name`, `members` (the count)
- A name another set has is refused.
