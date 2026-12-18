# `boundary_surface`

A new surface body of one face `<feature>:boundary`.

A feature definition of type `boundary_surface` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Surface modelling › boundary_surface](../topics/surface-modelling.md#boundary_surface).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `boundary` | value | mm |  | no | a closed loop of curves in order (one closed chain, or chains end to end), filled (`BRepOffsetAPI_MakeFilling`). |
| `guides` |  |  |  |  | (with `boundary` only): sketch curves, or curve features' curves, inside the loop that the face runs through without being bounded or split by them; see [Guide curves of a loop](../topics/guide-curves-of-a-loop.md). |
| `u` |  |  |  |  | (two or more) and `v` (none, or two or more): a network. |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

```json
{"type": "boundary_surface", "boundary": [
   {"sketch": "F1", "curves": ["c1", "c2"], "continuity": "g1"},
   {"body": "F3.b0", "openings": [{"opening": {"faces": ["F3:side(c1)"]}}], "continuity": "g1"}]}
{"type": "boundary_surface", "u": [{"sketch": "F1", "curves": ["c1"]}, {"point": [5, 5, 10]}]}
{"type": "boundary_surface", "u": [{"sketch": "F1", "curves": ["c1"]}, {"sketch": "F1", "curves": ["c3"]}],
 "v": [{"sketch": "F1", "curves": ["c2"]}, {"sketch": "F1", "curves": ["c4"]}]}
```

## In the reference

```json
{"type": "boundary_surface", "boundary": [
   {"sketch": "F1", "curves": ["c1", "c2"], "continuity": "g1"},
   {"body": "F3.b0", "openings": [{"opening": {"faces": ["F3:side(c1)"]}}], "continuity": "g1"}]}
{"type": "boundary_surface", "u": [{"sketch": "F1", "curves": ["c1"]}, {"point": [5, 5, 10]}]}
{"type": "boundary_surface", "u": [{"sketch": "F1", "curves": ["c1"]}, {"sketch": "F1", "curves": ["c3"]}],
 "v": [{"sketch": "F1", "curves": ["c2"]}, {"sketch": "F1", "curves": ["c4"]}]}
```

A new surface body of one face `<feature>:boundary`. Each curve is a chain of sketch curves (`sketch`, `curves`, `chain`), a chain of edges ([Chains of edges](../topics/surface-modelling.md#chains-of-edges)), the curve of a curve feature (`feature`: in `u` and `v`, Network curves of curve features; in a loop and among its guides too, whole at G0: Fill a Loop through curve features) or a `point`, one of them.

- `boundary`: a closed loop of curves in order (one closed chain, or chains end to end), filled (`BRepOffsetAPI_MakeFilling`). Each meets the face beside its edges, or along sketch curves the sketch's plane, with its `continuity` (`g0`, the default, `g1`, `g2`). No points. See [A loop through several sketches](../topics/a-loop-through-several-sketches.md); chains of edges of several bodies, each with its own continuity, close the loop where their ends lie within 0.01 mm: see A loop over the edges of several bodies.
- `guides` (with `boundary` only): sketch curves, or curve features' curves, inside the loop that the face runs through without being bounded or split by them; see [Guide curves of a loop](../topics/guide-curves-of-a-loop.md).
- `u` (two or more) and `v` (none, or two or more): a network. Without `v` the surface is lofted through `u` in order, the first or the last of which may be a point (a cone-like patch); with `v` it runs through every curve each way (`GeomFill_Gordon`: a Coons patch of two each way), every `u` crossing every `v`; curves that run on past the outer crossing curves are cut back to their crossings first, and a pair that does not meet is named in the failure's detail (see [A network whose curves run on past their crossings](../topics/a-network-whose-curves-run-on-past-their-crossings.md)). No points with `v`. The outer curves (the first and the last of `u`, and of `v` when given) may meet a face with their `continuity` (`g1`, `g2`): edges the face beside them (`face` where an edge lies between two), sketch curves and a feature's curve the face `to_face` names (`{"body", "face"}`, a face of a solid or a surface body along the curve); see A network meeting faces along its outer curves. An inner curve has no continuity.
- Refused: both forms, a curve of none or several kinds, a point in a loop or among crossing curves, one crossing curve, a feature that makes no curve, a continuity on an inner curve of a network, a network's sketch curve or feature's curve with `g1` or `g2` but no `to_face`, a `to_face` with `g0`, on edges, in a loop or on a guide; in a loop, a feature's curve with a continuity, listed twice, or both a boundary curve and a guide.
