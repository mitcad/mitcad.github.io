# `patch`

A `patch` whose loop meets faces at `g1` or `g2`, and the corner patches of fillets and chamfers (setback and blend corners, and the patches that close the pieces of a face a dressup leaves between…

A feature definition of type `patch` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Patch and the corner patches keep their tangency at sharp turns](../topics/patch-and-the-corner-patches-keep-their-tangency-at-sharp-turns.md).

## Fields

The section below describes its fields.

## Example

The reference has no example of it.

## In the reference

A `patch` whose loop meets faces at `g1` or `g2`, and the corner patches of fillets and chamfers (setback and blend corners, and the patches that close the pieces of a face a dressup leaves between its own faces), fill their loop with a plate surface that is approximated by a B-spline surface. That approximation was checked for distance only: next to a sharp turn of a tangent boundary (two tangent edges meeting in line and bending opposite ways) the filled face's normal turned from the face beside the edge by up to 0.02 rad, while the plate itself stays tangent. A filling that keeps its tangency is approximated as before.
