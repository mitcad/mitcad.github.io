# `rectangular_pattern`

A grid of copies along one to three directions, with the fields of [Patterns](../topics/feature-definitions.md#patterns):

A feature definition of type `rectangular_pattern` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › Patterns › rectangular_pattern](../topics/feature-definitions.md#rectangular_pattern).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `direction1`, `direction2` |  |  |  | no | (optional), `direction3` (optional): each `{"axis": …, "quantity": q, "distance": d, "symmetric": false}` (the slots `direction1.quantity`, `direction2.distance`, …). |
| `distance` |  |  |  |  | is signed (a spacing, or an extent by `distance_type`): a negative one puts the copies against its axis, and a symmetric direction then has the copies of the positive distance (an even quantity's… |
| `layout` |  |  |  | no | `"grid"` (default, not saved) or `"two_sided"` (below). |
| `distance_type` |  |  |  |  | `"to_object"`: each direction's extent is measured between two objects (below). |
| `inner_elements`, `cell_names` |  |  |  |  | as in [Patterns](../topics/feature-definitions.md#patterns). |
| `combine` |  |  |  |  | with features is refused (`combine applies to bodies and patterns of bodies only`). |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "direction1": {
      "axis": "x",
      "distance": 20,
      "quantity": 3
    },
    "direction2": {
      "axis": "y",
      "distance": 20,
      "quantity": 2
    },
    "direction3": {
      "axis": "z",
      "distance": 10,
      "quantity": 2
    },
    "distance_type": "spacing",
    "objects": {
      "features": [
        "F4"
      ],
      "type": "features"
    },
    "type": "rectangular_pattern"
  }
}
```

## In the reference

```json
{"type": "rectangular_pattern", "objects": {"type": "features", "features": ["F4"]},
 "direction1": {"axis": "x", "quantity": 3, "distance": 20},
 "direction2": {"axis": "y", "quantity": 2, "distance": 20},
 "direction3": {"axis": "z", "quantity": 2, "distance": 10},
 "distance_type": "spacing"}
```

A grid of copies along one to three directions, with the fields of [Patterns](../topics/feature-definitions.md#patterns):

- `direction1`, `direction2` (optional), `direction3` (optional): each `{"axis": …, "quantity": q, "distance": d, "symmetric": false}` (the slots `direction1.quantity`, `direction2.distance`, …). `axis` is any axis reference. The elements are the product of the quantities, numbered along direction 1 first: element = k1 + n1 · k2 (+ n1 · n2 · k3 with a third direction), and `scale`, `scale_groups`, `scale_copies`, `scales`, `combine`, `skipped_copies` and `suppressed_elements` count them so. A direction left out is not saved.
- `distance` is signed (a spacing, or an extent by `distance_type`): a negative one puts the copies against its axis, and a symmetric direction then has the copies of the positive distance (an even quantity's extra element on the other side). Zero is refused when there are copies; a spacing or extent whose direction has no distance is refused (`direction 1 has no distance`).
- `layout`: `"grid"` (default, not saved) or `"two_sided"` (below).
- `distance_type` `"to_object"`: each direction's extent is measured between two objects (below).
- `inner_elements`, `cell_names`: as in [Patterns](../topics/feature-definitions.md#patterns).
- `combine` with features is refused (`combine applies to bodies and patterns of bodies only`).
- Each direction's `distance_step`, `size_step` and `param_steps`, and `boundary` and `overrides`: [Pattern increments, boundary and overrides](../topics/feature-definitions.md#pattern-increments-boundary-and-overrides).

**Two sides.** With `"layout": "two_sided"` the copies are two runs that start at the original and share it, `direction1`'s elements and then `direction2`'s, each with its own `quantity` (the original included) and `distance` (a spacing, or an extent from the original to the run's last copy), and no copy at a combination of the two:

```json
{"type": "rectangular_pattern", "objects": {"type": "features", "features": ["F4"]},
 "direction1": {"axis": {"type": "origin", "axis": "y"}, "quantity": 3, "distance": 25},
 "direction2": {"axis": {"type": "origin", "axis": "y"}, "quantity": 3, "distance": -30},
 "distance_type": "spacing", "compute": "optimized", "layout": "two_sided"}
```

- The example's elements are at 0, 25 and 50 mm along Y and at 30 and 60 mm against it. As a `grid`, two runs along one axis in opposite directions with different spacings also give copies at the sums of the steps (25 − 30 = −5 mm), which overlap the original's neighbours.
- Elements are numbered 0 the original, 1 … q1 − 1 along `direction1`, then q1 … q1 + q2 − 2 along `direction2`; `suppressed_elements`, `skipped_copies`, the scales and the preview's `elements` and `element_points` count them so. With `cell_names`, `direction1`'s copies keep their `inst<k>` names (k their step) and `direction2`'s are named by their cells, `copy0.<j>`, so they keep their names when `direction1`'s quantity changes. Each direction's `quantity` and `distance` are parameters of their own.
- Refused by `add_feature` and `edit_feature`: no `direction2` (`a two-sided pattern needs a second direction`), a `direction3` (`a two-sided pattern has no third direction`), a symmetric direction (`the directions of a two-sided pattern cannot be symmetric`).

**To an object.** With `"distance_type": "to_object"`, along each direction the extent is measured on every recompute from an object of the original to an object to pattern to, so the copies follow both when the design changes:

```json
{"type": "rectangular_pattern", "objects": {"type": "features", "features": ["F4"]},
 "direction1": {"axis": "x", "quantity": 5,
                "from": {"body": "F2.b0", "face": "F4:side(c2[c1,c3])"},
                "to": {"body": "F2.b0", "face": "F2:side(c2[c1,c3])"}, "offset": 0},
 "direction2": {"axis": "y", "quantity": 3, "symmetric": true,
                "from": {"sketch": "F3", "point": "p1"}, "to": "F7"},
 "distance_type": "to_object"}
```

- Each direction has `from` and `to` and no `distance`; `offset` (a length parameter, `direction1.offset`, …) is optional, 0 when left out. `from` and `to` are references: a planar face or a plane (an origin, construction or fixed plane) at right angles to the direction (within a cosine of 1 − 10⁻⁶), or a point (a vertex, an edge's middle or a circular edge's centre, a sketch point, a construction or origin point, a fixed point, the origin of a joint origin or a mount frame). A plane stands at its distance along the direction, a point at its projection on it. Each direction has its own objects. A pattern of components picks them on any occurrence with `from_occurrence` and `to_occurrence` ([Patterns of components](../topics/feature-definitions.md#patterns-of-components)).
- The distance D runs along the direction's axis from `from` to `to` (negative: against it). The last copy's `from` lands `offset` before `to` (past it with a negative offset): the step is sign(D) · (|D| − offset) / (quantity − 1). With `symmetric` the outermost copies on both sides lie at that distance, the step sign(D) · (|D| − offset) / ⌊quantity / 2⌋ (with an odd quantity both sides reach it; with an even one the side before the original, which has one copy more). A quantity of 1 makes no copy.
- The step is the only change: element numbering, `layout` (`two_sided` included), `suppressed_elements`, the scales and `cell_names` work as for a spacing.
- Refused by `add_feature` and `edit_feature`: a direction without `from` (`direction 1 has no face, edge or point to measure from`), without `to` (`direction 1 has no object to pattern to`) or with a `distance` (`direction 1 patterns to an object and has no distance of its own`); a spacing or extent whose direction has `from`, `to`, `offset` or their occurrences; an object that is not a face, a plane, an edge or a point (an axis, a body, sketch curves).
- The pattern fails, its message in words and the object's place painted, when an object is no longer in the design (`direction 1, the object to pattern to is no longer in the design`: its body or feature deleted or suppressed), when a face or plane is not at right angles to the direction or a face is not planar, when `from` already lies level with `to` (`the object to measure from already lies level with the object to pattern to`), and when the offset is as long as the distance or longer (`the offset is as long as the distance to the object to pattern to, or longer`).

**One element of an earlier pattern.** `inner_elements` picks the inner pattern's elements to repeat ([Patterns](../topics/feature-definitions.md#patterns)):

```json
{"type": "rectangular_pattern", "objects": {"type": "features", "features": ["F5"]},
 "direction1": {"axis": "y", "quantity": 2, "distance": 15},
 "distance_type": "spacing", "inner_elements": [1]}
```
