# `dependents`

Lists the features that refer to a feature, directly or through others: what deleting it with its dependents deletes too.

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

`dependents`: `uid`, `name` of the features that refer to it, directly or through others, in timeline order (what `delete_feature` with `dependents` deletes too); a cut-scope exclusion is no reference, so a cut that only excludes the feature's component or body is not listed

## Also described in

- [Commands › Timeline and parameters](../topics/commands.md#timeline-and-parameters)
- [Commands › Timeline and parameters › Suppressing with the dependents](../topics/commands.md#suppressing-with-the-dependents)
- [3D sketch commands › Editing 3D sketches](../topics/3d-sketch-commands.md#editing-3d-sketches)
- [3D sketch commands › Editing 3D sketches › Editing in the application](../topics/3d-sketch-commands.md#editing-in-the-application)
- [Feature definitions › Assembly scope for Extrude Cut](../topics/feature-definitions.md#assembly-scope-for-extrude-cut)
- [Flexible subassemblies › Free parts of a flexible occurrence](../topics/flexible-subassemblies.md#free-parts-of-a-flexible-occurrence)
