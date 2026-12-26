# `move_to_component`

Move Features into a Component: bodies (with the features that make them) or features go into one new component, or each group into its own.

A command of [Moving features and occurrences between components › Moving features into components](../topics/moving-features-and-occurrences-between-components.md#moving-features-into-components). Run as `{"cmd": "move_to_component", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `bodies` | array of string |  |  | no | The bodies to move (body uids, F2.b0) |
| `component` | string |  |  | no | The component: its uid (C2; C0 the root) or name |
| `destination` | object |  |  | no | An explicit destination: an existing component seen at an occurrence path, or a new component under a parent seen at its occurrence path |
| `features` | array of string |  |  | no | Instead of bodies: the features to move (F3) |
| `groups` | array of array of string |  |  | no | Instead: groups of bodies, a component of each |
| `name` | string |  |  | no | The new component's name (one component) |
| `names` | array of string |  |  | no | The components' names, one per group |
| `source_occurrence` | string |  |  | no | Where the bodies are seen; default the first path to their component: occurrence ids from the root, "O1/O4"; "" the root itself |
| `together` | boolean |  | `false` | no | Bodies a feature ties go into one component |

## Example

```json
{
  "bodies": [
    "F2.b0"
  ],
  "cmd": "move_to_component",
  "name": "Bracket"
}
```

```json
{
  "cmd": "move_to_component",
  "groups": [
    [
      "F2.b0"
    ],
    [
      "F4.b0"
    ]
  ],
  "names": [
    "Base",
    "Lid"
  ]
}
```

```json
{
  "bodies": [
    "F2.b0"
  ],
  "cmd": "move_to_component",
  "destination": {
    "kind": "new",
    "name": "Pin",
    "parent": "C1",
    "parent_occurrence": "O1"
  }
}
```

## Result

components (component, occurrence, name, bodies, features each; created with an explicit destination). The move_to_component query previews it.

`components`: per new component `component`, `occurrence`, `name`, `bodies`, `features`; with `destination` one entry, its `occurrence` the full occurrence path from the root (empty for the root), and `created`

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
- [Moving features and occurrences between components › Moving features into components › Choosing an existing or new destination](../topics/moving-features-and-occurrences-between-components.md#choosing-an-existing-or-new-destination)
- [Moving features and occurrences between components › Body transfers: body_transfer](../topics/moving-features-and-occurrences-between-components.md#body-transfers-body_transfer)
- [Links between components in copies and moves](../topics/links-between-components-in-copies-and-moves.md)
- [When components were made and copied](../topics/when-components-were-made-and-copied.md)
- [Decals](../topics/decals.md)
- [Simulation studies in copies and moves](../topics/simulation-studies-in-copies-and-moves.md)
