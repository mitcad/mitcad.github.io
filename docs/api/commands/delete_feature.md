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

`deleted`: uids in timeline order; `notices` for the cut-scope exclusions it dropped ([Assembly scope for Extrude Cut](../topics/feature-definitions.md#assembly-scope-for-extrude-cut)). What a joint that goes as a dependent placed stays where it is, with what is joined to it

## Refusals and errors

- `delete_feature` refuses while other features refer to the feature (`Extrude1 is used by Fillet1; …`); with `"dependents": true` they go too (the `dependents` query lists them).

## In the reference

- `delete_feature` refuses while other features refer to the feature (`Extrude1 is used by Fillet1; …`); with `"dependents": true` they go too (the `dependents` query lists them). A cut whose `cut_scope` only excludes the feature's component or body does not refer to it: the delete goes ahead, the cut stays, and an exclusion of a body the feature made is dropped with an `info` notice. A joint that goes as a dependent (one on a face, an edge, a frame or a joint origin of what goes) leaves what it placed where it is, as `build_remove` and `delete_occurrence` do: its sides keep their pose, a move of them on the timeline taken into account, and so does every component that other joints, rigid groups, constraints and motion links join to them ([What stays when a joint goes](../topics/components-and-occurrences.md#occurrences-and-placements-in-commands)); only the joints to what goes are removed, and undo brings back the features, the joints and the occurrences' own placements. A free part of a flexible occurrence such a joint placed stays as that occurrence's own placement of it ([Flexible subassemblies](../topics/flexible-subassemblies.md)). A joint deleted by itself (its own `uid`) lets what it placed go back where it was placed. The parameters the deleted features owned go with them, also when they use each other's in expressions, whichever way; one that something left uses (a feature, another parameter's expression) becomes a user parameter with its expression and value. The same holds for features that `delete_occurrence`, `build_remove` or several commands joined by `merge_undo` delete ([Merging steps](../topics/commands.md#undo-revisions-and-the-saved-state)).

## Also described in

- [Commands › Timeline and parameters](../topics/commands.md#timeline-and-parameters)
- [Queries](../topics/queries.md)
- [What deleting several features takes](../topics/what-deleting-several-features-takes.md)
- [Feature definitions › Assembly scope for Extrude Cut](../topics/feature-definitions.md#assembly-scope-for-extrude-cut)
- [Feature definitions › Assembly scope for Extrude Cut › Whole bodies of other components in an automatic cut scope](../topics/feature-definitions.md#whole-bodies-of-other-components-in-an-automatic-cut-scope)
- [Components and occurrences › Component commands and queries › Occurrences and placements in commands](../topics/components-and-occurrences.md#occurrences-and-placements-in-commands)
- [Flexible subassemblies › Free parts of a flexible occurrence](../topics/flexible-subassemblies.md#free-parts-of-a-flexible-occurrence)
- [BUILD: profile assemblies › Joint conditions](../topics/build-profile-assemblies.md#joint-conditions)
- [Panelize › Panelize's Sheet Parts](../topics/panelize.md#panelizes-sheet-parts)
- [Deleting Build operations](../topics/deleting-build-operations.md)
