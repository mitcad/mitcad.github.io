# `reverse_normal`

The surface body's faces in `faces` (every face when left out) turned over: their normals point the other way, which decides the side thicken, offset_surface and the ruled surface's normal mode go…

A feature definition of type `reverse_normal` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › reverse_normal](../topics/feature-definitions.md#reverse_normal).

## Fields

The section below describes its fields.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "body": "F3.b0",
    "faces": [],
    "type": "reverse_normal"
  }
}
```

## In the reference

```json
{"type": "reverse_normal", "body": "F3.b0", "faces": []}
```

The surface body's faces in `faces` (every face when left out) turned over: their normals point the other way, which decides the side [thicken](../topics/feature-definitions.md#thicken), [offset_surface](../topics/feature-definitions.md#offset_surface) and the ruled surface's normal mode go to. The body and the faces keep their names. A solid is refused (its normals point out of its material: `body … is a solid; Reverse Normal turns faces of surface bodies`). Inputs, code and tests: [Surface modelling](../topics/surface-modelling.md).
