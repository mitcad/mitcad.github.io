# `radial_dimension`

`linear_dimension` sets the distance between two parallel flat faces of one body, from the midpoint of a straight edge or from a vertex to a flat face, or from the midpoint of a straight edge to a…

A feature definition of type `radial_dimension` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Linear and radial dimension of a body's faces](../topics/linear-and-radial-dimension-of-a-bodys-faces.md).

## Fields

The section below describes its fields.

## Example

```json
{"type": "linear_dimension", "body": "F2.b0", "fixed": "F2:start(r{c1})",
 "moved": "F2:end(r{c1})", "distance": 24}
{"type": "linear_dimension", "body": "F1.b0", "fixed_edge": "E{F1:side3|F1:top}",
 "moved": "F1:side1", "distance": 24}
{"type": "linear_dimension", "body": "F1.b0", "fixed_vertex": "V{F1:side0|F1:side3|F1:top}",
 "moved": "F1:side1", "distance": 24}
{"type": "linear_dimension", "body": "F1.b0", "fixed_edge": "E{F1:side0|F1:top}",
 "moved_edge": "E{F1:side2|F1:top}", "distance": 24}
{"type": "radial_dimension", "body": "F2.b0", "face": "F4:side(c1)", "radius": "6 mm"}
```

## In the reference

`linear_dimension` sets the distance between two parallel flat faces of one body, from the midpoint of a straight edge or from a vertex to a flat face, or from the midpoint of a straight edge to a second straight edge of the same flat face; `radial_dimension` the radius of a bore or a boss: a size of the finished body changed without the sketch it came from, also on an imported solid.

```json
{"type": "linear_dimension", "body": "F2.b0", "fixed": "F2:start(r{c1})",
 "moved": "F2:end(r{c1})", "distance": 24}
{"type": "linear_dimension", "body": "F1.b0", "fixed_edge": "E{F1:side3|F1:top}",
 "moved": "F1:side1", "distance": 24}
{"type": "linear_dimension", "body": "F1.b0", "fixed_vertex": "V{F1:side0|F1:side3|F1:top}",
 "moved": "F1:side1", "distance": 24}
{"type": "linear_dimension", "body": "F1.b0", "fixed_edge": "E{F1:side0|F1:top}",
 "moved_edge": "E{F1:side2|F1:top}", "distance": 24}
{"type": "radial_dimension", "body": "F2.b0", "face": "F4:side(c1)", "radius": "6 mm"}
```

| Field | Value |
|---|---|
| `body` | the body whose faces they are |
| `fixed`, `moved` | two parallel flat faces of it, facing the same or opposite ways: `fixed` stays, `moved` moves along its normal, on the side of `fixed` it is on |
| `fixed_edge` or `fixed_vertex`, with `moved` | in place of `fixed`: a straight edge, measured from its midpoint, or a vertex of the body. The point stays; `moved`, a flat face at any angle to the edge, moves along its normal, on the side of the point it is on |
| `fixed_edge`, `moved_edge` | in place of the two faces: two straight edges of one flat face of it. The midpoint of `fixed_edge` stays; `moved_edge` moves, on the side of the midpoint it is on, with the flat face on its other side |
| `distance` | the distance between the two planes, from the midpoint or the vertex square to the plane of `moved`, or from the midpoint square to the line of `moved_edge` in the flat face both edges bound; more than 0 (a value) |
| `face` | a cylindrical face, the wall of a bore or a boss; a wall stored in halves moves whole |
| `radius` | its radius about the axis it has, more than 0 (a value) |

- The feature stores the size, not the change. Each recompute reads the size the body has before it and offsets the face by the difference, so the size holds when an earlier feature changes the body. A body that has the size already goes on as it is.
- The faces around follow along their surfaces, as with [`offset_face`](../topics/feature-definitions.md#offset_face), and the roundings beside the face stay at their radius. A flat face's tangent neighbors do not move with it: a second piece of the same plane stays where it is. Every face keeps its name.
- Between edges the face that moves is the one beside `moved_edge` that is not the flat face both edges bound. It may lean: the edge moves by the difference in the flat face, the face by as much of it as is along its normal. The edges need not be parallel, nor their midpoints opposite each other.
- The size is read back from the result (within 1e-5 mm, a radius also about the same axis, a distance from a midpoint or a vertex also from the same point); a result without it is refused.
- A bore may outgrow the body's sides: it then opens through them, and the body is what the larger bore leaves. A radius that leaves nothing of the bore's wall is refused.
- Refused, with the face as the place and the body left as it was: a face that is not flat (`a selected face is not flat: …`), faces that are not parallel or lie in one plane, one face picked twice, a face that is not cylindrical, a size of 0 or less, a size the faces around do not let the face reach, and a round face that runs smoothly into faces along its sides (a rounding, the end of a slot), whose radius cannot change about its axis without moving them: set a rounding's with [`rounding_radius`](../topics/radius-of-a-bodys-rounding.md) or change it in its own feature, a slot in its sketch. A face that is gone is a lost reference, as for the other face features.
- Refused between edges, with the edge or the face as the place: one edge picked twice, an edge that is not straight, two edges that do not belong to one flat face, a midpoint in line with the second edge, a second edge beside a face that is not flat (a rounding), a first edge that ends at the face that moves, whose midpoint would go with it (`… so its midpoint does not stay: …`), and a distance the faces around do not let the edge reach. An edge that is gone is a lost reference.
- Refused from a midpoint or a vertex to a face: a point in the plane of the face (`the point to measure from lies in the plane of the face to move: …`), a face that is not flat, an edge that is not straight, an edge that ends at the face that moves or a vertex that goes with it, and a distance the faces around do not let the face reach.
- Every other set of references, such as `fixed` with `moved_edge`, or two fixed ones, is refused.
- The size a body has is `measure`'s `between.offset` of two faces and `a.circle.radius` of one ([Measure in the design](../topics/measure.md#measure-in-the-design)). The draft of the edited faces along a pull direction is the `draft_analysis` query.
