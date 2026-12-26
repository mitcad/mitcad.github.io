# `reparent_occurrence`

Tells what moving an occurrence to another parent would do (the occurrences that move with it and the joints and groups that hold them), without changing anything.

A query of [Moving features and occurrences between components › Moving an occurrence to another parent](../topics/moving-features-and-occurrences-between-components.md#moving-an-occurrence-to-another-parent). Asked as `{"query": "reparent_occurrence", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `occurrence` |  |  |  | no | optionally `parent` and `with`, as the command's |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "occurrence": "O1/O2",
  "parent": "",
  "query": "reparent_occurrence"
}
```

## Result

`occurrence`, `name`, `path`, `path_name` (`Root/Assembly:1/Part:1`), `component`, `component_name`, `parent`, `parent_path`, `grounded` (of the first occurrence), `occurrences` (every occurrence that moves: `occurrence`, `name`, `path`, `path_name`), `rigid_group` (the other members of the rigid groups that hold them, and of the groups that hold those, in the same form), `contents` (`occurrences`: the paths placed in it below it, each from its moved occurrence when several move; `components`, `bodies`, `features`: counts), `problems` (why the occurrence cannot move at all), `destinations` (every placement of the root and of each component: `component`, `name`, `occurrence`, `path`, `parent_occurrence`, `current`, `eligible`, `reason`, `reasons`); with `parent` also `plan`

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
