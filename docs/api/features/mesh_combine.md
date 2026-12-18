# `mesh_combine`

`operation`: `join` (the volume of any of them), `cut` (the target's less the tools'), `intersect` (the volume all share) or `merge` (the meshes put into one body as they are, no boolean: where they…

A feature definition of type `mesh_combine` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Mesh tools: Smooth, Combine, Offset and Shell, Align, Plane Cut › Combine](../topics/mesh-tools-smooth-combine-offset-and-shell-align-plane-cut.md#combine).

## Fields

The section below describes its fields.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "operation": "join",
    "target": "F2.b0",
    "tools": [
      "F4.b0"
    ],
    "type": "mesh_combine"
  }
}
```

## In the reference

```json
{"type": "mesh_combine", "target": "F2.b0", "tools": ["F4.b0"], "operation": "join"}
```

`operation`: `join` (the volume of any of them), `cut` (the target's less the tools'), `intersect` (the volume all share) or `merge` (the meshes put into one body as they are, no boolean: where they overlap they still do). `tools`: one or more mesh bodies, not the target, each once.

Refused: a solid that does not build, nothing left (`nothing is left: the target mesh and the tool mesh share no volume`). Information: `Joined 2 meshes: a closed mesh enclosing 14000 mm³ (triangles: 44)` (`Cut …`, `Intersected …`; a result that is not closed warns, its holes painted), `Merged 2 meshes into one body (triangles: 24)`. Default name `MeshCombine<n>`.
