# `selection_sets`

Lists the selection sets with their members.

A query of [Selection sets](../topics/selection-sets.md). Asked as `{"query": "selection_sets", …}`.

## Fields

No fields.

## Example

```json
{
  "query": "selection_sets"
}
```

## Result

every set in the order added: `name`, `members`: each with `kind` (`body`, `component`, `feature`), its reference (`body` or `feature`), `occurrence` (the path, `""` in the root), `path_name` (`Arm:1/Pin:2`, when placed by an occurrence), `component` (the component it is in), `name` (its current name: the body's, the feature's, the occurrence's), `type` (a feature's type: `sketch`, `extrude`, `joint`, …), `exists` (its item is in the design) and `active` (false for a feature suppressed or after the timeline marker, and a body that is not at the marker)

## Refusals and errors

- **The design file** keeps the sets in `selection_sets` (`name`, `members` as above, with uids), left out when there are none; a member whose item the file does not have is left out when the design is read, a name listed twice is refused.

## In the reference

- **The design file** keeps the sets in `selection_sets` (`name`, `members` as above, with uids), left out when there are none; a member whose item the file does not have is left out when the design is read, a name listed twice is refused.

## Also described in

- [Selection sets](../topics/selection-sets.md)
