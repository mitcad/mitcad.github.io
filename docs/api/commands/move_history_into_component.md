# `move_history_into_component`

Moves a base feature's history into the component its bodies are in.

A command of [Moving features and occurrences between components › Moving features into components](../topics/moving-features-and-occurrences-between-components.md#moving-features-into-components). Run as `{"cmd": "move_history_into_component", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `feature` | string |  |  | yes | The feature |

## Example

```json
{
  "cmd": "move_history_into_component",
  "feature": "F3"
}
```

## Result

component, name, features.

`component`, `name`, `features`

## Refusals and errors

- Refused when one of them also works on a body that stays.

## In the reference

- **Cut scopes follow.** A moved extrusion's `cut_scope` (also a saved one of an extrusion that does not cut) takes the destination as its `context` (the component and its occurrence path) and so do its targets in the component it left; any scope's `excluded_bodies` of the bodies that went name their new place. What the component keeps stays named where it is: an automatic scope's exclusion of it, and another component's cut into it, then name both places. The same holds for an explicit `destination` and for `move_history_into_component`.
- **`move_history_into_component`** with `feature`, a `component_from_bodies`: the features that made its bodies go into the component it made, which then has their history (Paste New copies it), and the feature goes. Refused when one of them also works on a body that stays.

## Also described in

- [Construction sets](../topics/construction-sets.md)
- [Selection sets](../topics/selection-sets.md)
- [Moving features and occurrences between components › Moving features into components](../topics/moving-features-and-occurrences-between-components.md#moving-features-into-components)
- [When components were made and copied](../topics/when-components-were-made-and-copied.md)
- [Decals](../topics/decals.md)
