# `wing_structure_info`

Gives a wing structure's parts, of its feature or of a definition not made yet: each rib's place, outline and openings, each spar's axis, its edge stock, skins, joints and control surfaces, what does not fit and where, and which ribs a lost override can go to. It checks geometric fit, not strength.

A query of [Wing Structure: ribs and spars › What does not fit](../topics/wing-structure-ribs-and-spars.md#what-does-not-fit). Asked as `{"query": "wing_structure_info", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `uid` |  |  |  |  | a Wing Structure, or `def`, a definition not made yet, with both, `uid` is the feature that `def` edits |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "query": "wing_structure_info",
  "uid": "F2"
}
```

## Result

Answer: `counts`, `sides`, `ribs`, `spars`, `findings`, `unresolved` and `note`, below; for values that make no structure only `error`, a sentence, with `error_detail` and `places` where there are some, and `spars` (ids), `ribs` (the ids of rib groups) and `rib` (a rib's key) where it is about one of those. Nothing changes in the design

## In the reference

```json
{"query": "wing_structure_info", "uid": "F2"}
```

## Also described in

- [Wing Structure: ribs and spars › Bodies, components and materials](../topics/wing-structure-ribs-and-spars.md#bodies-components-and-materials)
- [Wing Structure: ribs and spars › What does not fit](../topics/wing-structure-ribs-and-spars.md#what-does-not-fit)
- [Wing edges, skins, joints › Joints](../topics/wing-edges-skins-joints.md#joints)
- [Wing edges, skins, joints › Control surfaces](../topics/wing-edges-skins-joints.md#control-surfaces)
- [Wing edges, skins, joints › More findings](../topics/wing-edges-skins-joints.md#more-findings)
