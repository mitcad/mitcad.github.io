# `sketch.fillet`

A tangent arc with a radius dimension at a corner, or at several corners.

A command of [Sketch commands](../topics/sketch-commands.md). Run as `{"cmd": "sketch.fillet", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `radius` | number or string | mm or rad |  | yes | The radius: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `sketch` | string |  |  | yes | The sketch (a planar sketch's uid) |
| `a` | string |  |  | no | A curve of the corner (c<n>) |
| `b` | string |  |  | no | The other curve |
| `curves` | array of string |  |  | no | Several corners: where two of these lines end together |
| `points` | array of string |  |  | no | Several corners: these corner points (p<n>) |

## Example

```json
{
  "a": "c1",
  "b": "c2",
  "cmd": "sketch.fillet",
  "radius": 3,
  "sketch": "F1"
}
```

## Result

Notes: a tangent arc with a radius dimension; lines and arcs keep the old corner as a point on their underlying curve (Fillets at corners of arcs), and a length dimension of either line becomes a distance to it, while its Midpoint, midpoint references and Equal length move to the line's full side between the kept corners (Sketch Chamfer and Fillet keep midpoints and equal lengths); a conic is trimmed to its exact piece with Coincident and Tangent at the join; several corners: one arc each, one radius dimension and the others Equal to the first (Rounded rectangles and fillets of several corners)

## Also described in

- [Feature definitions › sketch](../topics/feature-definitions.md#sketch)
- [Sketch Fillet at elliptical arcs](../topics/sketch-fillet-at-elliptical-arcs.md)
- [Sketch Chamfer at several corners at once](../topics/sketch-chamfer-at-several-corners-at-once.md)
- [Sketch Chamfer and Fillet keep midpoints and equal lengths](../topics/sketch-chamfer-and-fillet-keep-midpoints-and-equal-lengths.md)
- [Rounded rectangles and fillets of several corners](../topics/rounded-rectangles-and-fillets-of-several-corners.md)
- [Fillets at corners of arcs](../topics/fillets-at-corners-of-arcs.md)
