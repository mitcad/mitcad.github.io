# `radial_dimension`

`linear_dimension` sets the distance between two parallel flat faces of one body, `radial_dimension` the radius of a bore or a boss: a size of the finished body changed without the sketch it came…

A feature definition of type `radial_dimension` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Linear and radial dimension of a body's faces](../topics/linear-and-radial-dimension-of-a-bodys-faces.md).

## Fields

The section below describes its fields.

## Example

```json
{"type": "linear_dimension", "body": "F2.b0", "fixed": "F2:start(r{c1})",
 "moved": "F2:end(r{c1})", "distance": 24}
{"type": "radial_dimension", "body": "F2.b0", "face": "F4:side(c1)", "radius": "6 mm"}
```

## In the reference

`linear_dimension` sets the distance between two parallel flat faces of one body, `radial_dimension` the radius of a bore or a boss: a size of the finished body changed without the sketch it came from, also on an imported solid.

```json
{"type": "linear_dimension", "body": "F2.b0", "fixed": "F2:start(r{c1})",
 "moved": "F2:end(r{c1})", "distance": 24}
{"type": "radial_dimension", "body": "F2.b0", "face": "F4:side(c1)", "radius": "6 mm"}
```

| Field | Value |
|---|---|
| `body` | the body whose faces they are |
| `fixed`, `moved` | two parallel flat faces of it, facing the same or opposite ways: `fixed` stays, `moved` moves along its normal, on the side of `fixed` it is on |
| `distance` | the distance between the two planes, more than 0 (a value) |
| `face` | a cylindrical face, the wall of a bore or a boss; a wall stored in halves moves whole |
| `radius` | its radius about the axis it has, more than 0 (a value) |

- The feature stores the size, not the change. Each recompute reads the size the body has before it and offsets the face by the difference, so the size holds when an earlier feature changes the body. A body that has the size already goes on as it is.
- The faces around follow along their surfaces, as with [`offset_face`](../topics/feature-definitions.md#offset_face), and the roundings beside the face stay at their radius. A flat face's tangent neighbors do not move with it: a second piece of the same plane stays where it is. Every face keeps its name.
- The size is read back from the result (within 1e-5 mm, a radius also about the same axis); a result without it is refused.
- A bore may outgrow the body's sides: it then opens through them, and the body is what the larger bore leaves. A radius that leaves nothing of the bore's wall is refused.
- Refused, with the face as the place and the body left as it was: a face that is not flat (`a selected face is not flat: …`), faces that are not parallel or lie in one plane, one face picked twice, a face that is not cylindrical, a size of 0 or less, a size the faces around do not let the face reach, and a round face that runs smoothly into faces along its sides (a rounding, the end of a slot), whose radius cannot change about its axis without moving them: change a rounding in its own feature, a slot in its sketch. A face that is gone is a lost reference, as for the other face features.
- The size a body has is `measure`'s `between.offset` of two faces and `a.circle.radius` of one ([Measure in the design](../topics/measure.md#measure-in-the-design)). The draft of the edited faces along a pull direction is the `draft_analysis` query.
