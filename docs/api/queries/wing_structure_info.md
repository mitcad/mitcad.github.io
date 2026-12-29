# `wing_structure_info`

Gives a wing structure's ribs and spars, of its feature or of a definition not made yet: each rib's key, place, thickness, material, outline and openings, each spar's sizes and axis, what does not fit and where, and which ribs a lost override can go to. It checks geometric fit, not strength.

A query of [Wing Structure: ribs and spars made to a wing › What does not fit](../topics/wing-structure-ribs-and-spars-made-to-a-wing.md#what-does-not-fit). Asked as `{"query": "wing_structure_info", …}`.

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

- [Wing Structure: ribs and spars made to a wing › Bodies, components and materials](../topics/wing-structure-ribs-and-spars-made-to-a-wing.md#bodies-components-and-materials)
- [Wing Structure: ribs and spars made to a wing › What does not fit](../topics/wing-structure-ribs-and-spars-made-to-a-wing.md#what-does-not-fit)
