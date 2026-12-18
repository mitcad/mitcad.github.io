# `move_history_into_component`

Moves a base feature's history into the component its bodies are in.

A command of [Moving features into components](../topics/moving-features-into-components.md). Run as `{"cmd": "move_history_into_component", …}`.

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

A design often starts in the root: sketches, extrudes and fillets made there, and components only later. The root then holds modelled bodies and components (a hybrid assembly), and Create Components from Bodies moves a body into a component without the features that made it. `move_to_component` moves the features themselves into new components placed where they were, as if they had been made there:

- **Cut scopes follow**: a moved extrusion's `cut_scope` (also a saved one of an extrusion that does not cut) takes the destination as its `context` (the component and its occurrence path) and so do its targets in the component it left; any scope's `excluded_bodies` of the bodies that went name their new place. What the component keeps stays named where it is: an automatic scope's exclusion of it, and another component's cut into it, then name both places. The same holds for an explicit `destination` and for `move_history_into_component`.
- `move_history_into_component` with `feature`, a `component_from_bodies`: the features that made its bodies go into the component it made, which then has their history (Paste New copies it), and the feature goes. Refused when one of them also works on a body that stays.

## Also described in

- [Moving features into components](../topics/moving-features-into-components.md)
- [Selection sets](../topics/selection-sets.md)
- [Decals](../topics/decals.md)
- [Construction sets](../topics/construction-sets.md)
