# `mesh_repair`

A new mesh body repaired, in this order:

A feature definition of type `mesh_repair` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Mesh tools for reverse engineering › Repair](../topics/mesh-tools-for-reverse-engineering.md#repair).

## Fields

The section below describes its fields.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "body": "F2.b0",
    "max_hole": 10,
    "tolerance": 0.01,
    "type": "mesh_repair"
  }
}
```

## In the reference

```json
{"type": "mesh_repair", "body": "F2.b0", "tolerance": 0.01, "max_hole": 10}
```

A new mesh body repaired, in this order:

1. **Weld:** vertices within `tolerance` (mm, 0 to 1; 0 welds none) of a vertex kept before them are that vertex (the nearest).
1. Triangles left with two corners the same go (without area), and of triangles on the same three vertices all but the first (lying on another).
1. **Manifold:** at an edge of more than two triangles the two largest stay; a vertex where separate fans of triangles touch becomes one vertex per fan.
1. **Orient:** the triangles are turned to agree with their neighbours across every edge, a closed shell outwards, an open surface the way most of its area already faced. A piece that cannot be oriented (a one-sided surface) is oriented from its largest triangle, and across each edge where it then turns over onto its other side the smaller of the two triangles is removed; the rest is oriented again, the holes left are filled in step 5, and every closed shell is then turned outwards. A piece still left one-sided is left as it was, with a warning.
1. **Holes** up to `max_hole` across (mm; the diagonal of the box of the hole's rim) are filled: ears clipped in the rim's plane, or a fan to its centre where no ear is free (at most 4096 edges round). A rim that passes a corner twice is filled as the loops it makes there. No new triangle lies on an edge the mesh has, also not between corners at the same points as that edge's (copies of a corner that step 3 separated, which a later weld joins again; otherwise the mesh became non-manifold after a second Repair or in Convert Mesh). Without `max_hole` no hole is filled.

Information, in words, a line for each kind of repair (each a whole message for one and for several): `Welded 478 vertices to others`, `Removed 1 triangle lying on another`, `Turned 1 triangle to face the same way as its neighbors`, `Removed 3 triangles where the surface turned over onto its other side`, `Filled 1 hole in the mesh`, `1 hole larger than the size to fill was left open`, or `the mesh needed no repair`; the pieces that cannot be oriented are the warning's (`2 pieces of the mesh could not be oriented …`). Default name `Repair<n>`.
