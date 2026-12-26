# `move_to_component`

Tells what moving features into a component would do (the component, the bodies it would get and whether the design becomes a hybrid assembly), without changing anything.

A query of [Moving features and occurrences between components › Moving features into components](../topics/moving-features-and-occurrences-between-components.md#moving-features-into-components). Asked as `{"query": "move_to_component", …}`.

## Fields

as the command, without the top-level `name` and `names`: `component`, `bodies`, `features`, `groups`, `together`, `source_occurrence`, `destination`

## Example

```json
{
  "bodies": [
    "F2.b0"
  ],
  "query": "move_to_component"
}
```

## Result

`component`, `name`, `everything`, `bodies` (the component's at the marker: `uid`, `name`), `hybrid_assembly`, `groups` (`bodies` with names, `features` with `uid`, `name`, `type`), `conflicts` (`feature`, `name`, `groups` (indices), `staying` bodies, `message`), `together` (the expanded groups, or null), `problems` (with `destination`, also its refusal reason), `destinations` (one row per placed component context, the root included: `component`, `name`, `occurrence`, `path`, `parent_occurrence`, `eligible`, `reason`, `can_create`, `create_reason`), `keep_together` (the requested boolean)

## Refusals and errors

- `component`, `name`, `everything`, `bodies` (the component's at the marker: `uid`, `name`), `hybrid_assembly`, `groups` (`bodies` with names, `features` with `uid`, `name`, `type`), `conflicts` (`feature`, `name`, `groups` (indices), `staying` bodies, `message`), `together` (the expanded groups, or null), `problems` (with `destination`, also its refusal reason), `destinations` (one row per placed component context, the root included: `component`, `name`, `occurrence`, `path`, `parent_occurrence`, `eligible`, `reason`, `can_create`, `create_reason`), `keep_together` (the requested boolean)

## In the reference

A design often starts in the root: sketches, extrudes and fillets made there, and components only later. The root then holds modelled bodies and components (a hybrid assembly). `move_to_component` moves the features themselves into new components placed where they were, as if they had been made there, or into an existing component ([Choosing an existing or new destination](../topics/moving-features-and-occurrences-between-components.md#choosing-an-existing-or-new-destination)).

## Also described in

- [Design policy](../topics/design-policy.md)
- [Geometry of other components › Sketch profiles of another component › Profile links through copies, moves, saves and replacements](../topics/geometry-of-other-components.md#profile-links-through-copies-moves-saves-and-replacements)
- [Feature definitions › curve_on_face › Curve on Face carried through copies, moves, saves and replacements](../topics/feature-definitions.md#curve-on-face-carried-through-copies-moves-saves-and-replacements)
- [Feature definitions › construction_plane, construction_axis, construction_point › Construction planes moved into a component placed differently](../topics/feature-definitions.md#construction-planes-moved-into-a-component-placed-differently)
- [Construction sets](../topics/construction-sets.md)
- [Selection sets](../topics/selection-sets.md)
- [Moving features and occurrences between components › Moving features into components](../topics/moving-features-and-occurrences-between-components.md#moving-features-into-components)
- [Moving features and occurrences between components › Body transfers: body_transfer](../topics/moving-features-and-occurrences-between-components.md#body-transfers-body_transfer)
- [Links between components in copies and moves](../topics/links-between-components-in-copies-and-moves.md)
- [When components were made and copied](../topics/when-components-were-made-and-copied.md)
- [Decals](../topics/decals.md)
- [Simulation studies in copies and moves](../topics/simulation-studies-in-copies-and-moves.md)
