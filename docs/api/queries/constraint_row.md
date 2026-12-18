# `constraint_row`

Tells what kinds of geometry two references are, which assembly constraint types fit them, the likeliest first, and their current offset, angle and twist.

A query of [Assembly constraints](../topics/assembly-constraints.md). Asked as `{"query": "constraint_row", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `a` |  |  |  |  |  |
| `b` |  |  |  |  | (references; `occurrence` from `component`, uids or names) |
| `a2` |  |  |  |  |  |
| `b2` |  |  |  |  |  |
| `type` |  |  |  | no | (optional) |
| `parallel` | boolean |  | `false` | no | (a center's, default false) |
| `component` |  |  |  |  | (the active one when left out) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

The reference has no example of it.

## Result

`kinds` {`a`, `b`: `point`, `plane`, `axis`, `circle`, `cylinder`, `sphere`}, `types` (those the references fit, the likeliest first: two circles an insert, a circle and a cylinder an axis insert, a cylinder or sphere with a plane, or spheres, a tangent, else an align), `type` (the first), `measures` (in the component at the marker: `offset` a's origin above b's plane or a points' distance, `angle` between the z axes, `twist` a's x axis about b's z); with `type`: `fits` and `error`, and `reference` (`a`, `a2`, `b` or `b2`) when a center's error is about one reference

## In the reference

- **Lock rotation.** An insert (either) with `lock_rotation` also holds the turn about the axis: a's x axis at `angle` about b's z axis from b's x axis. The application records the turn where the picks are (the `constraint_row` query's `twist`); without `angle` it is 0.

## Also described in

- [Assembly constraints](../topics/assembly-constraints.md)
- [Center between two faces, held parallel](../topics/center-between-two-faces-held-parallel.md)
- [Center held parallel: shared turns and ambiguous pairs](../topics/center-held-parallel-shared-turns-and-ambiguous-pairs.md)
- [Center between faces across each other](../topics/center-between-faces-across-each-other.md)
