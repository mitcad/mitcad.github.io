# `construction_sets`

Lists the construction sets with their members and which one is active.

A query of [Construction sets](../topics/construction-sets.md). Asked as `{"query": "construction_sets", …}`.

## Fields

No fields.

## Example

```json
{
  "query": "construction_sets"
}
```

## Result

every set in the order added: `name`, `component`, `component_name`, `active`, `members` in the order they joined: each with `kind` (`feature`, `body`), its uid (`feature` or `body`), `name` (its current name), `type` (a feature's: `sketch`, `spatial_sketch`, `construction_plane`, …), `exists` (its item, or the feature that made the body, is in the design) and `active` (false for a feature suppressed or after the timeline marker, and a body not at the marker)

## Refusals and errors

- A name listed twice and two active sets are refused; a set of a component the file does not have and a member whose item it does not have are left out when the design is read.

## In the reference

- **The design file** keeps the sets in `construction_sets` (`name`, `component` unless the root, `"active": true` on the active one, `members`), left out when there are none, so a design saved before has none and keeps its Browser as it was. A name listed twice and two active sets are refused; a set of a component the file does not have and a member whose item it does not have are left out when the design is read.

In the application: the sets' rows before each component's Bodies folder in the Browser, New Construction Set on a component's row and in the Surface tab's Construct group with Deactivate Construction Set (app/COMMANDS.md "Construction Sets").

## Also described in

- [Construction sets](../topics/construction-sets.md)
