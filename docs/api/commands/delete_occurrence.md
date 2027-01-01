# `delete_occurrence`

Deletes an occurrence (with its component when it was the last).

A command of [Components and occurrences › Component commands and queries](../topics/components-and-occurrences.md#component-commands-and-queries). Run as `{"cmd": "delete_occurrence", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `occurrence` | string |  |  | yes | The occurrence: its uid (O3), name (Bracket:1) or path from the root (O1/O4) |

## Example

```json
{
  "cmd": "delete_occurrence",
  "occurrence": "O2"
}
```

## Result

deleted (features); notices for the cut-scope exclusions it dropped.

`deleted`: features; `notices` for the cut-scope exclusions it dropped. What a joint that goes with it placed stays where it is, with what is joined to it, a move of it on the timeline taken into account ([What stays when a joint goes](../topics/components-and-occurrences.md#occurrences-and-placements-in-commands))

## Also described in

- [Commands › Timeline and parameters](../topics/commands.md#timeline-and-parameters)
- [Feature definitions › Assembly scope for Extrude Cut](../topics/feature-definitions.md#assembly-scope-for-extrude-cut)
- [Splits › Mirrored asymmetric components](../topics/splits.md#mirrored-asymmetric-components)
- [Components and occurrences](../topics/components-and-occurrences.md)
- [Components and occurrences › Component commands and queries › Occurrences and placements in commands](../topics/components-and-occurrences.md#occurrences-and-placements-in-commands)
- [Assembly datums and patterns › Release a copy from its pattern](../topics/assembly-datums-and-patterns.md#release-a-copy-from-its-pattern)
- [Joints › Joint commands and queries](../topics/joints.md#joint-commands-and-queries)
- [Assembly constraints › How constraint sets recompute](../topics/assembly-constraints.md#how-constraint-sets-recompute)
- [Rigid groups › How rigid groups hold](../topics/rigid-groups.md#how-rigid-groups-hold)
- [Flexible subassemblies › Free parts of a flexible occurrence](../topics/flexible-subassemblies.md#free-parts-of-a-flexible-occurrence)
- [Remove Component: remove_component](../topics/remove-component-remove_component.md)
- [BUILD: profile assemblies › Joint conditions](../topics/build-profile-assemblies.md#joint-conditions)
- [Deleting Build operations](../topics/deleting-build-operations.md)
