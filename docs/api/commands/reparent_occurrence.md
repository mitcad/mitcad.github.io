# `reparent_occurrence`

Moves an occurrence (and others of the same parent) under another parent, staying where it is in space.

A command of [Moving features and occurrences between components › Moving an occurrence to another parent](../topics/moving-features-and-occurrences-between-components.md#moving-an-occurrence-to-another-parent). Run as `{"cmd": "reparent_occurrence", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `occurrence` | string |  |  | yes | The occurrence: occurrence ids from the root, "O1/O4"; "" the root itself |
| `parent` | string |  |  | no | The new parent's occurrence path from the root ("O1/O4"); "" or left out: the root |
| `with` | array of string |  | `[]` | no | More occurrences of the same parent that go along, by their paths from the root |

## Example

```json
{
  "cmd": "reparent_occurrence",
  "occurrence": "O3",
  "parent": "O1"
}
```

```json
{
  "cmd": "reparent_occurrence",
  "occurrence": "O1/O4",
  "with": [
    "O1/O5"
  ]
}
```

## Result

as model_reference {"section": "Moving an occurrence to another parent"} says.

`occurrence`, `component`, `path` (the new uid path), `path_name` (the names below the root), `parent` (the component), `updated` (the references that followed it), `features` (the features that place it and went with it), `moved` (each moved occurrence's `occurrence`, `component`, `path` and `path_name`, the first one first; the other fields are the first one's)

## In the reference

`reparent_occurrence` moves one occurrence, with its component and everything placed in it, under another parent: the root or a placed component. It is a hierarchy move, not a copy: the occurrence keeps its uid, number, name, light bulb and grounding, its component keeps its uid, features, bodies, parameters and history. Only its parent changes, and its own placement, to `inverse(new_parent_world) * old_parent_world * placement` so that it stays where it is in the design at the timeline marker (through the parents the old and the new way do not share; translated and rotated parents alike).

```json
{"cmd":"reparent_occurrence","occurrence":"O1/O2","parent":""}
{"cmd":"reparent_occurrence","occurrence":"O2","with":["O3","O1"],"parent":"O4"}
{"query":"reparent_occurrence","occurrence":"O1/O2","parent":""}
```

## Also described in

- [Geometry of other components › Sketch profiles of another component › Profile links through copies, moves, saves and replacements](../topics/geometry-of-other-components.md#profile-links-through-copies-moves-saves-and-replacements)
- [Feature definitions › curve_on_face › Curve on Face carried through copies, moves, saves and replacements](../topics/feature-definitions.md#curve-on-face-carried-through-copies-moves-saves-and-replacements)
- [Selection sets](../topics/selection-sets.md)
- [Interference › Interference checks kept in the document](../topics/interference.md#interference-checks-kept-in-the-document)
- [Feature definitions › move › Free move by values and its pivot](../topics/feature-definitions.md#free-move-by-values-and-its-pivot)
- [Components and occurrences](../topics/components-and-occurrences.md)
- [Components and occurrences › Free Move by values](../topics/components-and-occurrences.md#free-move-by-values)
- [Folders and order of occurrences › Folders of a component's occurrences](../topics/folders-and-order-of-occurrences.md#folders-of-a-components-occurrences)
- [Moving features and occurrences between components](../topics/moving-features-and-occurrences-between-components.md)
- [Moving features and occurrences between components › Moving an occurrence to another parent](../topics/moving-features-and-occurrences-between-components.md#moving-an-occurrence-to-another-parent)
- [Interference checks › Interference checks kept as analyses](../topics/interference-checks.md#interference-checks-kept-as-analyses)
- [Links between components in copies and moves](../topics/links-between-components-in-copies-and-moves.md)
- [Simulation studies in copies and moves](../topics/simulation-studies-in-copies-and-moves.md)
