# `fair_surface`

The B-spline faces among `faces` (every face when left out) smoothed: each step moves the inner control points `strength` (more than 0, at most 1) of a damped bi-Laplacian step towards a net of less…

A feature definition of type `fair_surface` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Surface modelling › fair_surface](../topics/surface-modelling.md#fair_surface).

## Fields

The section below describes its fields.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "body": "F6.b0",
    "faces": [
      "F6:boundary"
    ],
    "iterations": 1,
    "keep_edges": true,
    "strength": 1,
    "tolerance": 0.1,
    "type": "fair_surface"
  }
}
```

## In the reference

```json
{"type": "fair_surface", "body": "F6.b0", "faces": ["F6:boundary"], "strength": 1, "iterations": 1,
 "keep_edges": true, "tolerance": 0.1}
```

The B-spline faces among `faces` (every face when left out) smoothed: each step moves the inner control points `strength` (more than 0, at most 1) of a damped bi-Laplacian step towards a net of less bending, for `iterations` steps (1 to 1000), none farther than `tolerance` (a parameter, mm, more than 0) from where it was. The boundary row of control points stays, so the faces keep meeting their neighbours; with `keep_edges` (the default) the row next to it stays too, so they keep their tangents there. Faces of other surface types are fair already and stay as they are; a faired face must be bounded by its surface's parameter range alone. The body keeps its id and the faces their names. A solid is refused.

The `.solidcraft` import maps SolidCraft's surface blend, boundary patch, network, match and fair to these (core/import-solidcraft/docs/solidcraft.md).
