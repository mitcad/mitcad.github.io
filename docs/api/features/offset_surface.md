# `offset_surface`

A new surface body of the faces (every face of the body when `faces` is left out; with `chain` also the faces joined to them through smooth edges) moved `distance` along their normals (the faces'…

A feature definition of type `offset_surface` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Surface modelling › offset_surface](../topics/surface-modelling.md#offset_surface).

## Fields

The section below describes its fields.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "body": "F2.b0",
    "chain": false,
    "distance": 2,
    "faces": [
      "F2:end(r{…})"
    ],
    "type": "offset_surface"
  }
}
```

## In the reference

```json
{"type": "offset_surface", "body": "F2.b0", "faces": ["F2:end(r{…})"], "distance": 2, "chain": false}
```

A new surface body of the faces (every face of the body when `faces` is left out; with `chain` also the faces joined to them through smooth edges) moved `distance` along their normals (the faces' orientations applied; against them when negative; 0 copies them). Faces `<feature>:offset(<face>)`. The body is not changed.
