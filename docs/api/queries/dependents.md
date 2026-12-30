# `dependents`

Lists the features that refer to a feature, directly or through others: what deleting it with its dependents deletes too. In cam, the setups, operations and nests that pick any of them: they stay, without it.

A query of [Queries](../topics/queries.md). Asked as `{"query": "dependents", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `uid` |  |  |  |  |  |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "query": "dependents",
  "uid": "F2"
}
```

## Result

`dependents`: `uid`, `name` of the features that refer to it, directly or through others, in timeline order (what `delete_feature` with `dependents` deletes too); a cut-scope exclusion is no reference, so a cut that only excludes the feature's component or body is not listed; `cam` (left out when there is none): the CAM's nests, setups and operations that pick the feature or one of those, `{"cam_nest"|"cam_setup"|"cam_operation": id, name}`, an operation also with `setup` and `setup_name`: they stay when the features are deleted, without what they picked

## Also described in

- [Commands › Timeline and parameters](../topics/commands.md#timeline-and-parameters)
- [Commands › Timeline and parameters › Suppressing with the dependents](../topics/commands.md#suppressing-with-the-dependents)
- [What deleting several features takes](../topics/what-deleting-several-features-takes.md)
- [3D sketch commands › Editing 3D sketches](../topics/3d-sketch-commands.md#editing-3d-sketches)
- [3D sketch commands › Editing 3D sketches › Editing in the application](../topics/3d-sketch-commands.md#editing-in-the-application)
- [Feature definitions › Assembly scope for Extrude Cut](../topics/feature-definitions.md#assembly-scope-for-extrude-cut)
- [Components and occurrences › Component commands and queries › Occurrences and placements in commands](../topics/components-and-occurrences.md#occurrences-and-placements-in-commands)
- [Flexible subassemblies › Free parts of a flexible occurrence](../topics/flexible-subassemblies.md#free-parts-of-a-flexible-occurrence)
- [Deleting Build operations](../topics/deleting-build-operations.md)
