# `move_to_component`

Tells what moving features into a component would do (the component, the bodies it would get and whether the design becomes a hybrid assembly), without changing anything.

A query of [Moving features into components](../topics/moving-features-into-components.md). Asked as `{"query": "move_to_component", …}`.

## Fields

as the command, without the top-level `name` and `names`

## Example

The reference has no example of it.

## Result

`component`, `name`, `everything`, `bodies` (the component's at the marker: `uid`, `name`), `hybrid_assembly`, `groups` (`bodies` with names, `features` with `uid`, `name`, `type`), `conflicts` (`feature`, `name`, `groups` (indices), `staying` bodies, `message`), `together` (the expanded groups, or null), `problems`, `destinations`, `keep_together` (the requested boolean)

## Refusals and errors

- **Conflicts:** a feature that would belong to two components, or works on a body that stays (a combine or a cut through bodies of two groups, a sketch on a face of a body that stays, a sketch two groups use), refuses the move with the reason (`Combine1 ties Body1, Body2, which would go into different components; …`), unless `"together": true` keeps such bodies in one component (a body that would stay goes along).
- A feature that stays and uses what would go, which no occurrence path can follow (a Move of occurrences about an edge of a moving body), refuses it in every case.
- The move is refused when a feature that worked fails after it, or a definition that checked no longer does.
- Refused when one of them also works on a body that stays.

## In the reference

A design often starts in the root: sketches, extrudes and fillets made there, and components only later. The root then holds modelled bodies and components (a hybrid assembly), and Create Components from Bodies moves a body into a component without the features that made it. `move_to_component` moves the features themselves into new components placed where they were, as if they had been made there:

- **Everything** (no `bodies`, `features` or `groups`): every modelled feature of `component` (default the root) goes into one new component, placed in it at the identity and grounded; the component keeps only components and the features that place or relate them (Move and Position of occurrences, joints, rigid groups, assembly constraints). A feature that makes a component (a new-component operation, Component from Bodies) goes too when it uses what goes; the component it made stays placed where it is.
- **Bodies, features, groups:** `bodies` and `features` go into one new component with the features that made those bodies; `groups` (lists of bodies) into a component each, named after the body when it is one (otherwise `Component<n>`; `name` or `names` choose). Which features go follows the last recompute (the bodies each feature set, removed or read) and the references (for features after the marker, suppressed or failed): a feature goes with the features it refers to, those that refer to it and those that work on the same bodies.
- **Conflicts:** a feature that would belong to two components, or works on a body that stays (a combine or a cut through bodies of two groups, a sketch on a face of a body that stays, a sketch two groups use), refuses the move with the reason (`Combine1 ties Body1, Body2, which would go into different components; …`), unless `"together": true` keeps such bodies in one component (a body that would stay goes along). A feature that stays and uses what would go, which no occurrence path can follow (a Move of occurrences about an edge of a moving body), refuses it in every case.
- **Nothing moves:** features keep their uids, timeline order, parameters and the topological names of what they make. References from elsewhere take the new occurrence into their paths: sketch planes and projections of other components and combines' tools ([Geometry of other components](../topics/geometry-of-other-components.md)), joint and constraint origins, Isolate, comments on the moved bodies and the drawings' recorded view bodies and picks of them; a moved feature's own links are seen from the new occurrence. The move is refused when a feature that worked fails after it, or a definition that checked no longer does.
- **Cut scopes follow**: a moved extrusion's `cut_scope` (also a saved one of an extrusion that does not cut) takes the destination as its `context` (the component and its occurrence path) and so do its targets in the component it left; any scope's `excluded_bodies` of the bodies that went name their new place. What the component keeps stays named where it is: an automatic scope's exclusion of it, and another component's cut into it, then name both places. The same holds for an explicit `destination` and for `move_history_into_component`.
- `move_history_into_component` with `feature`, a `component_from_bodies`: the features that made its bodies go into the component it made, which then has their history (Paste New copies it), and the feature goes. Refused when one of them also works on a body that stays.
- Each command is one undo step (`Move Features of Root into Component1`, `Move History into Body1`).

## Also described in

- [Curve on Face over several faces through copies, moves, saves and replacements](../topics/curve-on-face-over-several-faces-through-copies-moves-saves-and-replacements.md)
- [Construction planes moved into a component placed differently](../topics/construction-planes-moved-into-a-component-placed-differently.md)
- [Sketch profiles of other components through copies, moves, saves and replacements](../topics/sketch-profiles-of-other-components-through-copies-moves-saves-and-replacements.md)
- [Moving features into components](../topics/moving-features-into-components.md)
- [Design policy](../topics/design-policy.md)
- [Body transfers](../topics/body-transfers.md)
- [Selection sets](../topics/selection-sets.md)
- [Decals](../topics/decals.md)
- [Construction sets](../topics/construction-sets.md)
