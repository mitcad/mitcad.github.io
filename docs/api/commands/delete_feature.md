# `delete_feature`

Deletes a feature.

A command of [Commands › Timeline and parameters](../topics/commands.md#timeline-and-parameters). Run as `{"cmd": "delete_feature", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `uid` | string |  |  | yes | The feature |
| `dependents` | boolean |  | `false` | no | Also delete the features that depend on it |

## Example

```json
{
  "cmd": "delete_feature",
  "uid": "F3"
}
```

```json
{
  "cmd": "delete_feature",
  "dependents": true,
  "uid": "F1"
}
```

## Result

deleted (uids in timeline order).

`deleted`: uids in timeline order; `notices` for the cut-scope exclusions it dropped ([Assembly scope for Extrude Cut](../topics/feature-definitions.md#assembly-scope-for-extrude-cut)). What a joint that goes as a dependent placed stays where it is

## Refusals and errors

- `delete_feature` refuses while other features refer to the feature (`Extrude1 is used by Fillet1; …`); with `"dependents": true` they go too (the `dependents` query lists them).

## In the reference

- `delete_feature` refuses while other features refer to the feature (`Extrude1 is used by Fillet1; …`); with `"dependents": true` they go too (the `dependents` query lists them). A cut whose `cut_scope` only excludes the feature's component or body does not refer to it: the delete goes ahead, the cut stays, and an exclusion of a body the feature made is dropped with an `info` notice. A joint that goes as a dependent (one on a face, an edge, a frame or a joint origin of what goes) leaves what it placed where it is, as `build_remove` and `delete_occurrence` do: its sides keep their pose, a move of them on the timeline taken into account; only the joints to what goes are removed, and undo brings back the features, the joints and the occurrences' own placements. A free part of a flexible occurrence such a joint placed stays as that occurrence's own placement of it ([Flexible subassemblies](../topics/joints.md#flexible-subassemblies)). A joint deleted by itself (its own `uid`) still lets what it placed go back where it was placed.

## Also described in

- [Feature definitions › extrude › Assembly scope for Extrude Cut](../topics/feature-definitions.md#assembly-scope-for-extrude-cut)
- [Commands › Timeline and parameters](../topics/commands.md#timeline-and-parameters)
- [Queries](../topics/queries.md)
- [Joints › Flexible subassemblies](../topics/joints.md#flexible-subassemblies)
- [Panelize's Sheet Parts](../topics/panelizes-sheet-parts.md)
- [Whole bodies of other components in an automatic cut scope](../topics/whole-bodies-of-other-components-in-an-automatic-cut-scope.md)
- [BUILD: profile assemblies › Joint conditions](../topics/build-profile-assemblies.md#joint-conditions)
