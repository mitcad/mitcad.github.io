# `offset_surface`

A new surface body of the faces (every face of the body when `faces` is left out; with `chain` also the faces joined to them through smooth edges) moved `distance` along their normals (the faces'…

A feature definition of type `offset_surface` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › offset_surface](../topics/feature-definitions.md#offset_surface).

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

A new surface body of the faces (every face of the body when `faces` is left out; with `chain` also the faces joined to them through smooth edges) moved `distance` along their normals (the faces' orientations applied; against them when negative; 0 copies them; any other number than a finite one is refused: `the offset distance must be a number, got …`). Faces `<feature>:offset(<face>)`. The body is not changed. So does a result with a face reaching far past the faces' box (more than 23 times the distance: one left untrimmed) or one the shape checker finds not valid; no body of unbounded faces is made. Inputs, code and tests: [Surface modelling](../topics/surface-modelling.md).
