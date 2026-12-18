# `dependents`

Lists the features that refer to a feature, directly or through others: what deleting it with its dependents deletes too.

A query of [Queries](../topics/queries.md). Asked as `{"query": "dependents", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `uid` |  |  |  |  |  |

The fields as the reference lists them; a blank Required means it does not say.

## Example

The reference has no example of it.

## Result

`dependents`: `uid`, `name` of the features that refer to it, directly or through others, in timeline order (what `delete_feature` with `dependents` deletes too); a cut-scope exclusion is no reference, so a cut that only excludes the feature's component or body is not listed

## Also described in

- [Feature definitions › extrude › Assembly scope for Extrude Cut](../topics/feature-definitions.md#assembly-scope-for-extrude-cut)
- [Commands › Timeline and parameters](../topics/commands.md#timeline-and-parameters)
- [Commands › Timeline and parameters › Suppressing with the dependents](../topics/commands.md#suppressing-with-the-dependents)
- [Joints › Flexible subassemblies](../topics/joints.md#flexible-subassemblies)
- [3D sketches: `spatial_sketch` and `sketch3d`](../topics/3d-sketches-spatial_sketch-and-sketch3d.md)
