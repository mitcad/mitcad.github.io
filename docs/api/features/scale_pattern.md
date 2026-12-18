# `scale_pattern`

Copies scaled where they are (FreeCAD's Scaled transformation alone or first in a MultiTransform): element e of `quantity` is the objects scaled by 1 + (scale − 1) · e / (quantity − 1) about the…

A feature definition of type `scale_pattern` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Scale Pattern](../topics/scale-pattern.md).

## Fields

The section below describes its fields.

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

Copies scaled where they are (FreeCAD's Scaled transformation alone or first in a MultiTransform): element e of `quantity` is the objects scaled by 1 + (scale − 1) · e / (quantity − 1) about the centre of mass of the first object (a feature's tool, the first body); element 0 is the original. Otherwise a pattern whose elements do not move: `objects` (bodies, features; not faces, fillets, chamfers or sheet features), `compute`, `original_bodies`, `combine` (bodies) and `suppressed_elements` as there; copies of bodies are new bodies `<pattern>.b<k>`, faces `<pattern>:inst<e>(<face>)`. A pattern or mirror of it (patterns of patterns) places its scaled copies, so that a scale pattern and then a rectangular pattern of it give every scaled copy at every place. A factor must be positive. `scale_center`, `scales` (one run per element by default) and `skipped_copies` as for patterns.

The patterns' and the mirror's `scale` scales the copies they make instead of adding scaled ones: each copy (of an inner pattern's copies too) about its own centre by its element's (or its run's, `scale_groups`, over `scale_copies`) factor; `scales` multiply.
