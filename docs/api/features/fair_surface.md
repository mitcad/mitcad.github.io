# `fair_surface`

The B-spline faces among `faces` (every face when left out) smoothed: each step moves the inner control points `strength` (more than 0, at most 1; default 1) of a damped bi-Laplacian step towards a…

A feature definition of type `fair_surface` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › fair_surface](../topics/feature-definitions.md#fair_surface).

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

The B-spline faces among `faces` (every face when left out) smoothed: each step moves the inner control points `strength` (more than 0, at most 1; default 1) of a damped bi-Laplacian step towards a net of less bending, for `iterations` steps (1 to 1000; default 1), none farther than `tolerance` (a parameter, mm, more than 0; no default) from where it was. The boundary row of control points stays, so the faces keep meeting their neighbours; with `keep_edges` (the default) the row next to it stays too, so they keep their tangents there. Faces of other surface types are fair already and stay as they are; a faired face must be bounded by its surface's parameter range alone. The body keeps its id and the faces their names. A solid is refused. Refused when added: `the fairing strength must be more than 0 and at most 1, got …`, `the fairing takes 1 to 1000 iterations, got …`, `the fairing tolerance must be greater than zero, got …`. The control points keep their number; [rebuild_surface](../topics/surface-sweep-exact-sides-along-a-paths-lines-and-arcs.md#rebuild_surface) fits a face with fewer.

#### Imports and tests of the surface features

The `.solidcraft` import maps SolidCraft's surface blend, boundary patch, network, match and fair to [blend_surface](../topics/feature-definitions.md#blend_surface), [boundary_surface](../topics/feature-definitions.md#boundary_surface), [match_surface](../topics/feature-definitions.md#match_surface) and [fair_surface](../topics/feature-definitions.md#fair_surface) (core/import-solidcraft/docs/solidcraft.md).
