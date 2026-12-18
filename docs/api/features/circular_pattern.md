# `circular_pattern`

Copies turned about an axis, with the fields of [Patterns](../topics/feature-definitions.md#patterns):

A feature definition of type `circular_pattern` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › Patterns › circular_pattern](../topics/feature-definitions.md#circular_pattern).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `axis` | value | rad |  |  | any axis reference; `quantity`; `angle` (radians, the total angle). |
| `axis2` |  |  |  | no | (optional): a second axis, `{"axis": …, "quantity": …, "angle": …, "symmetric": false}` (any axis `axis` takes; the slots `axis2.quantity` and `axis2.angle`). |
| `combine` |  |  |  |  | also takes `features` ([Patterns](../topics/feature-definitions.md#patterns)): the copies of a feature that made a new body join the body of the features where they touch it. |
| `axis_occurrence`, `axis2.occurrence` |  |  |  |  | an axis on another occurrence, for patterns of components ([Patterns of components](../topics/feature-definitions.md#patterns-of-components)). |
| `angle_step`, `size_step`, `param_steps` |  |  |  |  | (also in `axis2`), and `overrides`: [Pattern increments, boundary and overrides](../topics/feature-definitions.md#pattern-increments-boundary-and-overrides). |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "angle": 6.283185307179586,
    "axis": "z",
    "axis2": {
      "angle": 3.141592653589793,
      "axis": "x",
      "quantity": 3,
      "symmetric": true
    },
    "objects": {
      "features": [
        "F4"
      ],
      "type": "features"
    },
    "quantity": 6,
    "symmetric": false,
    "type": "circular_pattern"
  }
}
```

## In the reference

```json
{"type": "circular_pattern", "objects": {"type": "features", "features": ["F4"]},
 "axis": "z", "quantity": 6, "angle": 6.283185307179586, "symmetric": false,
 "axis2": {"axis": "x", "quantity": 3, "angle": 3.141592653589793, "symmetric": true}}
```

Copies turned about an axis, with the fields of [Patterns](../topics/feature-definitions.md#patterns):

- `axis`: any axis reference; `quantity`; `angle` (radians, the total angle). A full turn spaces the copies by angle / quantity, a partial angle by angle / (quantity − 1); `symmetric` puts them on both sides.
- `axis2` (optional): a second axis, `{"axis": …, "quantity": …, "angle": …, "symmetric": false}` (any axis `axis` takes; the slots `axis2.quantity` and `axis2.angle`). Every copy about `axis` is turned again about `axis2`: the elements are every product of the two turns, numbered about `axis` first (element = k1 + n1 · k2, the turn about the first axis applied first, as an inner pattern of a pattern of patterns), and `scale`, `scale_groups`, `scale_copies`, `scales`, `combine`, `skipped_copies` and `suppressed_elements` count them as a rectangular pattern's two directions. Left out when not given.
- `combine` also takes `features` ([Patterns](../topics/feature-definitions.md#patterns)): the copies of a feature that made a new body join the body of the features where they touch it. The `.sldprt` import asks for it on a circular pattern of the feature that made the part's first body, whose copies the file merges into that body.
- `axis_occurrence`, `axis2.occurrence`: an axis on another occurrence, for patterns of components ([Patterns of components](../topics/feature-definitions.md#patterns-of-components)).
- A copy that lands on its original or on an earlier copy is left out ([Copies that add nothing](../topics/feature-definitions.md#copies-that-add-nothing)).
- `angle_step`, `size_step` and `param_steps` (also in `axis2`), and `overrides`: [Pattern increments, boundary and overrides](../topics/feature-definitions.md#pattern-increments-boundary-and-overrides).
