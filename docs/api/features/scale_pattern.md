# `scale_pattern`

Copies scaled where they are: element e of `quantity` is the objects scaled by 1 + (scale − 1) · e / (quantity − 1) about the centre of mass of the first object (a feature's tool, the first body);…

A feature definition of type `scale_pattern` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › Patterns › scale_pattern](../topics/feature-definitions.md#scale_pattern).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `objects` |  |  |  |  | bodies or features; not faces, fillets, chamfers or sheet features. |
| `quantity`, `scale` |  |  |  |  | (a factor; it must be positive). |
| `compute`, `original_bodies`, `combine`, `combine_any` |  |  |  |  | (bodies) and `suppressed_elements` as for patterns; copies of bodies are new bodies `<pattern>.b<k>`, faces `<pattern>:inst<e>(<face>)`. |
| `scale_center`, `scale_about`, `scales` |  |  |  | no | (one run per element by default) and `skipped_copies` as for patterns. |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

```json
{"type": "scale_pattern", "objects": {"type": "features", "features": ["F4"]},
 "quantity": 3, "scale": 1.5, "compute": "identical"}
{"type": "scale_pattern", "objects": {"type": "bodies", "bodies": ["F2.b0"]},
 "quantity": 2, "scale": 0.5, "combine": false}
```

## In the reference

```json
{"type": "scale_pattern", "objects": {"type": "features", "features": ["F4"]},
 "quantity": 3, "scale": 1.5, "compute": "identical"}
{"type": "scale_pattern", "objects": {"type": "bodies", "bodies": ["F2.b0"]},
 "quantity": 2, "scale": 0.5, "combine": false}
```

Copies scaled where they are: element e of `quantity` is the objects scaled by 1 + (scale − 1) · e / (quantity − 1) about the centre of mass of the first object (a feature's tool, the first body); element 0 is the original. Otherwise a [pattern](../topics/feature-definitions.md#patterns) whose elements do not move:

- `objects`: bodies or features; not faces, fillets, chamfers or sheet features.
- `quantity`, `scale` (a factor; it must be positive).
- `compute`, `original_bodies`, `combine` and `combine_any` (bodies) and `suppressed_elements` as for patterns; copies of bodies are new bodies `<pattern>.b<k>`, faces `<pattern>:inst<e>(<face>)`.
- `scale_center`, `scale_about`, `scales` (one run per element by default) and `skipped_copies` as for patterns.

A pattern or mirror of a scale pattern places its scaled copies, so a scale pattern and then a rectangular pattern of it give every scaled copy at every place. The `scale` of the other patterns and of a mirror scales the copies they make instead of adding scaled ones: each copy (of an inner pattern's copies too) about its own centre by its element's (or its run's) factor; `scales` multiply. A scale pattern keeps every copy.
