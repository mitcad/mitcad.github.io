# `rounding_radius`

`rounding_radius` sets the radius of roundings the finished body has, whether a `fillet` made them or they came with an imported solid.

A feature definition of type `rounding_radius` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Radius of a body's rounding](../topics/radius-of-a-bodys-rounding.md).

## Fields

The section below describes its fields.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "body": "F1.b0",
    "faces": [
      "F2:fillet(E{F1:side0|F1:side1})"
    ],
    "radius": "9 mm",
    "type": "rounding_radius"
  }
}
```

## In the reference

`rounding_radius` sets the radius of roundings the finished body has, whether a `fillet` made them or they came with an imported solid. A rounding touches the faces along its sides, so its axis moves with its radius; those faces stay where they are.

```json
{"type": "rounding_radius", "body": "F1.b0", "faces": ["F2:fillet(E{F1:side0|F1:side1})"],
 "radius": "9 mm"}
```

| Field | Value |
|---|---|
| `body` | the body whose roundings they are |
| `faces` | one or more faces of roundings of it; each stands for its tangent chain, the roundings of the same radius that carry on smoothly from its ends |
| `radius` | the radius they get, more than 0 (a value) |

- A rounding is what the body's geometry says it is: a cylinder, a torus or a blend surface of one radius that runs smoothly into one face along each of its two sides and turns through less than a half turn from one to the other. The wall of a bore or a boss and the round end of a slot are none: a bore's or a boss's radius is `radial_dimension`'s. Faces of one cylinder or torus side by side (stored so in a file, or cut by `split_face`) are one wall and are read whole: a piece of a bore's wall is no rounding however little it turns, and a strip of a rounding stands for all its strips, which become one face with all their names.
- The feature stores the radius, not the change. Each recompute reads the rounding on the body before it, takes it away (the faces beside it grow along their surfaces until they meet, as with [`delete_face`](../topics/feature-definitions.md#delete_face)) and rounds the edge that leaves at the radius. So the radius holds when an earlier feature changes the body. A body that has the radius already goes on as it is.
- Roundings that roll along the one set (round a top's rim, over a rounded corner) and those that meet it in a corner's patch are taken away with it and made again at the radius they have. Every face keeps its name. An edge between the same two faces that was sharp stays sharp.
- The radius is read back from the result, within 1e-5 mm. A rounding that is a blend surface has no radius of its own: it is measured across the surface, within a thousandth of the radius.
- Refused, with the face as the place and the body left as it was: a face that is no such rounding (`the face is not a rounding of one radius between two faces it runs smoothly into: …`), one whose neighbors do not meet in an edge without it, a radius the neighbors leave no room for (`the neighboring faces leave no room for a rounding of this radius`; also one that would take a face away), other roundings met there that cannot be made again with it (`the rounding meets other roundings, …`), and a radius of 0 or less. A face that is gone is a lost reference, as for the other face features.
- The radius a rounding has is `measure`'s `a.circle.radius` where it is a cylinder ([Measure in the design](../topics/measure.md#measure-in-the-design)).
