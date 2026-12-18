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

`deleted`: features; `notices` for the cut-scope exclusions it dropped. What a joint that goes with it placed stays where it is, a move of it on the timeline taken into account

## Also described in

- [Feature definitions › extrude › Assembly scope for Extrude Cut](../topics/feature-definitions.md#assembly-scope-for-extrude-cut)
- [Commands › Timeline and parameters](../topics/commands.md#timeline-and-parameters)
- [Components and occurrences](../topics/components-and-occurrences.md)
- [Joints › Commands and queries](../topics/joints.md#commands-and-queries)
- [Joints › Flexible subassemblies](../topics/joints.md#flexible-subassemblies)
- [Assembly constraints](../topics/assembly-constraints.md)
- [An assembly's datums and patterns of components › Release a copy from its pattern](../topics/an-assemblys-datums-and-patterns-of-components.md#release-a-copy-from-its-pattern)
- [BUILD: profile assemblies › Joint conditions](../topics/build-profile-assemblies.md#joint-conditions)
