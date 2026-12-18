# `mesh_section`

A mesh body's section by a sketch's plane as the sketch's lines, arcs and circles; with count, a series of parallel sections, a new sketch each.

A command of [Mesh tools for reverse engineering › Mesh sections into sketches](../topics/mesh-tools-for-reverse-engineering.md#mesh-sections-into-sketches). Run as `{"cmd": "mesh_section", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `body` | string |  |  | yes | The mesh body (F2.b0) |
| `count` | integer |  |  | no | Sections in all (default 1) |
| `plane` | string or object |  |  | no | Instead of sketch: a new sketch on this plane: xy, xz, yz, a construction plane "F4" or a planar face {"face", "body"} |
| `sketch` | string |  |  | no | Into this sketch; or plane |
| `spacing` | number | mm |  | no | mm between neighbouring sections along the first sketch's normal (not 0 with count above 1) |
| `tolerance` | number | mm |  | no | How far a curve may lie from the section's points, mm (more than 0, at most 10; default 0.05) |

- sketch or plane, one of the two.

## Example

```json
{
  "body": "F2.b0",
  "cmd": "mesh_section",
  "count": 3,
  "plane": "F4",
  "spacing": 2
}
```

```json
{
  "body": "F2.b0",
  "cmd": "mesh_section",
  "sketch": "F5"
}
```

## Result

sketches, names, curves, lines, arcs, circles, missed.

`sketches` (uids, the first first), `names`, `curves`, `lines`, `arcs`, `circles`, `missed`

## Refusals and errors

- Refused: a body that is no mesh body (`Mesh Section cuts mesh bodies …`; a sketch's Intersect cuts solids and surfaces), a mesh body after the sketch or in another component, a first plane that does not cut the mesh.

## In the reference

`mesh_section` cuts a mesh body by a sketch's plane and puts the section into the sketch as its own lines, arcs and circles; with `count` it makes a series of parallel sections, a sketch each:

```json
{"cmd": "mesh_section", "body": "F2.b0", "plane": "F4", "tolerance": 0.05, "count": 3, "spacing": 2}
{"cmd": "mesh_section", "body": "F2.b0", "sketch": "F5"}
```

- `sketch`: the first section goes into it (its plane, in its frame); or `plane` (as `sketch.create` names one: `xy`, a construction plane `"F4"`, `{"face": …, "body": …}`): a new sketch on it in the active component.
- `tolerance`: how far a curve may lie from the section's points. `count` sections in all; `spacing` between neighbours along the first sketch's normal. The further sketches lie on XY of the first one's component in a frame of their own moved along the normal (they do not follow the first one's plane); a plane of the series that misses the mesh makes no sketch (`missed`).
- The cut: each triangle the plane crosses gives a segment between the two edges it crosses; segments that share an edge join into polylines, closed ones counter-clockwise. A vertex lying in the plane counts as just above it.
- The fit: a closed polyline of 8 or more points within the tolerance of one circle is that circle. Otherwise it is cut into runs from its sharpest corner on, each as long as a straight line between its ends or an arc through its ends (its centre on their bisector, fitted to the points between) stays within the tolerance of every point; an arc is taken where it runs half as far again as the line and bulges at least half the tolerance from its chord. A closed polyline's last and first curves are one where they are the same line or arc.
- The curves are the sketch's own (not linked to the mesh; they stay when it changes, as an inserted drawing's do), neighbouring curves sharing their end points. One undo step for all (`Mesh Section`, `Mesh Sections`); a failure takes back what was made. Refused: a body that is no mesh body (`Mesh Section cuts mesh bodies …`; a sketch's Intersect cuts solids and surfaces), a mesh body after the sketch or in another component, a first plane that does not cut the mesh.

## Also described in

- [Feature definitions › Mesh bodies in surface operations](../topics/feature-definitions.md#mesh-bodies-in-surface-operations)
- [Mesh tools for reverse engineering › Mesh sections into sketches](../topics/mesh-tools-for-reverse-engineering.md#mesh-sections-into-sketches)
